-- User decision 2026-11-28: imports publish atomically; no editorial approval.
-- Preserve authorization, immutable versions, technical audit and personal data.
BEGIN;
SELECT pg_advisory_xact_lock(hashtextextended('pro-legis:import-publication', 0));
LOCK TABLE public.laws, public.law_versions, public.legal_fragments, public.law_flashcards
  IN SHARE ROW EXCLUSIVE MODE;

DROP TRIGGER IF EXISTS enforce_law_version_workflow ON public.law_versions;
DROP TRIGGER IF EXISTS enforce_law_flashcard_workflow ON public.law_flashcards;
DROP TRIGGER IF EXISTS enforce_topic_legal_relation_draft ON public.topic_legal_fragment_relations;
DROP FUNCTION IF EXISTS private.enforce_law_version_workflow();
DROP FUNCTION IF EXISTS private.enforce_law_flashcard_workflow();
DROP FUNCTION IF EXISTS private.enforce_fragment_child_draft();

-- Retain legacy reviewer fields only as historical provenance. Their presence
-- no longer gates publication and no human review is fabricated for automation.
DO $constraints$
DECLARE c record;
BEGIN
  FOR c IN SELECT conname FROM pg_constraint
    WHERE conrelid = 'public.law_versions'::regclass AND contype = 'c'
      AND (pg_get_constraintdef(oid) ~ 'reviewed_by|reviewed_at|published_by|published_at|rejection_reason')
  LOOP
    EXECUTE format('ALTER TABLE public.law_versions DROP CONSTRAINT %I', c.conname);
  END LOOP;
END;
$constraints$;
ALTER TABLE public.laws ALTER COLUMN status SET DEFAULT 'published';
ALTER TABLE public.law_versions ALTER COLUMN status SET DEFAULT 'published';
ALTER TABLE public.law_flashcards ALTER COLUMN status SET DEFAULT 'published';

ALTER TABLE public.legis_editorial_audit RENAME TO legis_import_audit;
ALTER TABLE public.legis_import_audit RENAME COLUMN approved_hash TO content_hash;
COMMENT ON TABLE public.legis_import_audit IS 'Technical import/publication audit; historical editorial records retained';

CREATE OR REPLACE FUNCTION private.protect_published_law_version()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
  IF OLD.status IN ('published', 'rejected') THEN
    RAISE EXCEPTION 'final_law_versions_are_immutable' USING ERRCODE = '55000';
  END IF;
  RETURN CASE WHEN TG_OP = 'DELETE' THEN OLD ELSE NEW END;
END; $$;
REVOKE ALL ON FUNCTION private.protect_published_law_version() FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION private.protect_published_flashcard()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
  IF TG_OP <> 'INSERT' AND OLD.status IN ('published', 'rejected') THEN
    RAISE EXCEPTION 'final_flashcards_are_immutable' USING ERRCODE = '55000';
  END IF;
  RETURN CASE WHEN TG_OP = 'DELETE' THEN OLD ELSE NEW END;
END; $$;
REVOKE ALL ON FUNCTION private.protect_published_flashcard() FROM PUBLIC, anon, authenticated;

-- Publish completed historical imports without changing their official text,
-- keys or hashes. A current published pointer is never replaced by backfill.
UPDATE public.law_versions AS v
SET status = 'published', published_at = coalesce(published_at, now()),
    version_label = regexp_replace(v.version_label, ' — (rascunho.*|extração parcial para revisão)$', ' — cobertura parcial')
WHERE v.status IN ('draft', 'reviewed')
  AND EXISTS (SELECT 1 FROM public.legal_fragments f WHERE f.law_version_id = v.id);
UPDATE public.law_flashcards AS c SET status = 'published'
WHERE c.status IN ('draft', 'reviewed')
  AND EXISTS (SELECT 1 FROM public.legal_fragments f JOIN public.law_versions v ON v.id = f.law_version_id
    WHERE f.id = c.legal_fragment_id AND v.status = 'published');
UPDATE public.laws AS l SET current_version_id = newest.id, status = 'published'
FROM (
  SELECT DISTINCT ON (law_id) id, law_id FROM public.law_versions
  WHERE status = 'published' ORDER BY law_id, created_at DESC, id
) newest
WHERE l.id = newest.law_id AND l.current_version_id IS NULL AND l.status <> 'archived';

CREATE TRIGGER protect_published_law_version BEFORE UPDATE OR DELETE ON public.law_versions
  FOR EACH ROW EXECUTE FUNCTION private.protect_published_law_version();
CREATE TRIGGER protect_published_flashcard BEFORE UPDATE OR DELETE ON public.law_flashcards
  FOR EACH ROW EXECUTE FUNCTION private.protect_published_flashcard();

-- The existing fragment guard remains: fragments are assembled in a transaction
-- and become immutable when that same transaction publishes the version.
CREATE OR REPLACE FUNCTION public.import_law_version(
  import_payload JSONB,
  import_integration_id TEXT,
  import_correlation_id UUID
)
RETURNS TABLE(imported_law_id UUID, imported_version_id UUID, was_created BOOLEAN)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  target_law_id UUID;
  target_version_id UUID;
  fragment JSONB;
  target_parent_id UUID;
BEGIN
  PERFORM pg_advisory_xact_lock(hashtextextended('pro-legis:import-publication', 0));
  IF import_payload ->> 'schema_version' <> 'pro-legis.official-law-version.v1'
     OR import_payload ->> 'import_kind' <> 'official_law_version'
     OR btrim(COALESCE(import_integration_id, '')) = '' THEN
    RAISE EXCEPTION 'invalid_official_import_contract' USING ERRCODE = '22023';
  END IF;

  INSERT INTO public.laws (
    slug, acronym, name, law_type, jurisdiction, official_source_url, status
  ) VALUES (
    import_payload #>> '{law,slug}',
    import_payload #>> '{law,acronym}',
    import_payload #>> '{law,name}',
    import_payload #>> '{law,law_type}',
    import_payload #>> '{law,jurisdiction}',
    import_payload #>> '{law,official_source_url}', 'draft'
  ) ON CONFLICT (slug) DO NOTHING
  RETURNING id INTO target_law_id;

  IF target_law_id IS NULL THEN
    SELECT id INTO target_law_id
    FROM public.laws
    WHERE slug = import_payload #>> '{law,slug}';
  END IF;

  SELECT id INTO target_version_id
  FROM public.law_versions
  WHERE law_id = target_law_id
    AND canonical_content_hash = import_payload #>> '{version,canonical_content_hash}';

  IF target_version_id IS NOT NULL THEN
    INSERT INTO public.legis_import_audit (
      actor_kind, integration_id, action, object_type, object_id,
      previous_status, new_status, content_hash, result, correlation_id
    ) VALUES (
      'automation', import_integration_id, 'import_noop', 'law_version', target_version_id,
      'published', 'published', import_payload #>> '{version,canonical_content_hash}',
      'success', import_correlation_id
    );
    RETURN QUERY SELECT target_law_id, target_version_id, false;
    RETURN;
  END IF;

  INSERT INTO public.law_versions (
    law_id, version_label, effective_from, effective_until, source_url,
    raw_source_hash, canonicalization, canonical_content_hash,
    checked_at, coverage, status
  ) VALUES (
    target_law_id,
    import_payload #>> '{version,version_label}',
    NULLIF(import_payload #>> '{version,effective_from}', '')::date,
    NULLIF(import_payload #>> '{version,effective_until}', '')::date,
    import_payload #>> '{version,source_url}',
    import_payload #>> '{version,raw_source_hash}',
    import_payload #>> '{version,canonicalization}',
    import_payload #>> '{version,canonical_content_hash}',
    (import_payload #>> '{version,checked_at}')::timestamptz,
    import_payload #> '{version,coverage}',
    'draft'
  ) RETURNING id INTO target_version_id;

  FOR fragment IN SELECT value FROM jsonb_array_elements(import_payload -> 'fragments')
  LOOP
    target_parent_id := NULL;
    IF fragment ->> 'parent_stable_key' IS NOT NULL THEN
      SELECT id INTO target_parent_id
      FROM public.legal_fragments
      WHERE law_version_id = target_version_id
        AND stable_key = fragment ->> 'parent_stable_key';
      IF target_parent_id IS NULL THEN
        RAISE EXCEPTION 'parent_fragment_must_precede_child' USING ERRCODE = '23503';
      END IF;
    END IF;

    INSERT INTO public.legal_fragments (
      law_version_id, stable_key, parent_id, fragment_type,
      reference, order_index, official_text
    ) VALUES (
      target_version_id,
      fragment ->> 'stable_key',
      target_parent_id,
      fragment ->> 'fragment_type',
      fragment ->> 'reference',
      (fragment ->> 'order_index')::integer,
      fragment ->> 'official_text'
    );
  END LOOP;

  UPDATE public.law_versions SET status = 'published', published_at = now()
  WHERE id = target_version_id;
  UPDATE public.laws SET current_version_id = target_version_id, status = 'published'
  WHERE id = target_law_id;

  INSERT INTO public.legis_import_audit (
    actor_kind, integration_id, action, object_type, object_id,
    new_status, content_hash, result, correlation_id
  ) VALUES (
    'automation', import_integration_id, 'import', 'law_version', target_version_id,
    'published', import_payload #>> '{version,canonical_content_hash}',
    'success', import_correlation_id
  );

  RETURN QUERY SELECT target_law_id, target_version_id, true;
END;
$$;

CREATE OR REPLACE FUNCTION public.import_law_flashcards(
  import_payload JSONB,
  import_integration_id TEXT,
  import_correlation_id UUID
)
RETURNS TABLE(imported_count INTEGER)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  target_version_id UUID;
  target_fragment_id UUID;
  card JSONB;
  inserted_total INTEGER := 0;
BEGIN
  IF import_payload ->> 'schema_version' <> 'pro-legis.editorial-enrichment.v1'
     OR import_payload ->> 'import_kind' <> 'editorial_enrichment'
     OR jsonb_array_length(import_payload -> 'signals') <> 0
     OR btrim(COALESCE(import_integration_id, '')) = '' THEN
    RAISE EXCEPTION 'invalid_flashcard_import_contract' USING ERRCODE = '22023';
  END IF;

  SELECT version.id INTO target_version_id
  FROM public.law_versions AS version
  JOIN public.laws AS law ON law.id = version.law_id
  WHERE law.slug = import_payload ->> 'law_slug'
    AND version.canonical_content_hash = import_payload ->> 'canonical_content_hash'
    AND version.status = 'published';

  IF target_version_id IS NULL THEN
    RAISE EXCEPTION 'published_law_version_not_found' USING ERRCODE = 'P0002';
  END IF;

  FOR card IN SELECT value FROM jsonb_array_elements(import_payload -> 'flashcards')
  LOOP
    SELECT id INTO target_fragment_id
    FROM public.legal_fragments
    WHERE law_version_id = target_version_id
      AND stable_key = card ->> 'legal_fragment_stable_key';
    IF target_fragment_id IS NULL THEN
      RAISE EXCEPTION 'flashcard_fragment_not_found' USING ERRCODE = '23503';
    END IF;

    INSERT INTO public.law_flashcards (
      legal_fragment_id, card_type, statement_markdown, correct_answer,
      explanation_markdown, content_hash, status
    ) VALUES (
      target_fragment_id, 'true_false', card ->> 'statement_markdown',
      (card ->> 'correct_answer')::boolean,
      card ->> 'explanation_markdown', card ->> 'content_hash', 'published'
    ) ON CONFLICT (legal_fragment_id, content_hash) DO NOTHING;
    inserted_total := inserted_total + CASE WHEN FOUND THEN 1 ELSE 0 END;
  END LOOP;

  INSERT INTO public.legis_import_audit (
    actor_kind, integration_id, action, object_type, object_id,
    new_status, content_hash, result, correlation_id
  ) VALUES (
    'automation', import_integration_id, 'import_flashcards', 'law_version', target_version_id,
    'published', import_payload ->> 'canonical_content_hash', 'success', import_correlation_id
  );

  RETURN QUERY SELECT inserted_total;
END;
$$;


-- Old import names remain compatibility aliases, with identical automatic
-- publication semantics. They no longer create an externally visible draft.
CREATE OR REPLACE FUNCTION public.import_law_version_draft(import_payload JSONB, import_integration_id TEXT, import_correlation_id UUID)
RETURNS TABLE(imported_law_id UUID, imported_version_id UUID, was_created BOOLEAN)
LANGUAGE sql SECURITY DEFINER SET search_path = '' AS $$
  SELECT * FROM public.import_law_version($1, $2, $3);
$$;
CREATE OR REPLACE FUNCTION public.import_law_flashcards_draft(import_payload JSONB, import_integration_id TEXT, import_correlation_id UUID)
RETURNS TABLE(imported_count INTEGER)
LANGUAGE sql SECURITY DEFINER SET search_path = '' AS $$
  SELECT * FROM public.import_law_flashcards($1, $2, $3);
$$;
REVOKE ALL ON FUNCTION public.import_law_version(JSONB,TEXT,UUID) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.import_law_flashcards(JSONB,TEXT,UUID) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.import_law_version_draft(JSONB,TEXT,UUID) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.import_law_flashcards_draft(JSONB,TEXT,UUID) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.import_law_version(JSONB,TEXT,UUID) TO service_role;
GRANT EXECUTE ON FUNCTION public.import_law_flashcards(JSONB,TEXT,UUID) TO service_role;
GRANT EXECUTE ON FUNCTION public.import_law_version_draft(JSONB,TEXT,UUID) TO service_role;
GRANT EXECUTE ON FUNCTION public.import_law_flashcards_draft(JSONB,TEXT,UUID) TO service_role;

-- All readers use the published corpus. No editor-specific visibility remains.
ALTER POLICY laws_select_allowed ON public.laws USING
  (status = 'published' AND (SELECT private.has_active_content_access()));
ALTER POLICY law_versions_select_allowed ON public.law_versions USING
  (status = 'published' AND (SELECT private.has_active_content_access()));
ALTER POLICY legal_fragments_select_allowed ON public.legal_fragments USING (
  EXISTS (SELECT 1 FROM public.law_versions v WHERE v.id = legal_fragments.law_version_id
    AND v.status = 'published' AND (SELECT private.has_active_content_access())));
ALTER POLICY topic_legal_relations_select_allowed ON public.topic_legal_fragment_relations USING (
  EXISTS (SELECT 1 FROM public.legal_fragments f JOIN public.law_versions v ON v.id=f.law_version_id
    WHERE f.id=topic_legal_fragment_relations.legal_fragment_id AND v.status='published'
      AND (SELECT private.has_active_content_access())));
ALTER POLICY law_flashcards_select_allowed ON public.law_flashcards USING (
  law_flashcards.status='published' AND EXISTS (
    SELECT 1 FROM public.legal_fragments f JOIN public.law_versions v ON v.id=f.law_version_id
    WHERE f.id=law_flashcards.legal_fragment_id AND v.status='published'
      AND (SELECT private.has_active_content_access())));

DROP FUNCTION public.review_law_version(UUID);
DROP FUNCTION public.publish_law_version(UUID);
DROP FUNCTION private.can_read_legis_drafts();
DROP FUNCTION private.has_legis_permission(TEXT);

INSERT INTO public.legis_import_audit
(actor_kind,integration_id,action,object_type,object_id,new_status,result,reason)
SELECT 'system','migration-054','automatic_publication_enabled','law_version',id,'published','success',
  'Owner requested removal of editorial workflow on 2026-11-28; no editorial review claimed'
FROM public.law_versions WHERE status='published';
COMMENT ON TABLE public.law_versions IS 'Immutable official versions; technical import publishes atomically without editorial approval';
NOTIFY pgrst, 'reload schema';
COMMIT;
