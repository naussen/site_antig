-- E6: registro por slug e URL, com acesso administrativo pelo banco.
BEGIN;

-- Sucede 054_legis_publish_on_import.sql. Preserva as linhas de auditoria e o acervo existentes.
-- Mantém um erro explícito também para SQL legado executado pelo proprietário.
CREATE OR REPLACE FUNCTION public.import_law_version(
  import_payload jsonb, import_integration_id text, import_correlation_id uuid
)
RETURNS TABLE(imported_law_id uuid, imported_version_id uuid, was_created boolean)
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
  RAISE EXCEPTION 'legis_automatic_publication_disabled' USING ERRCODE = '42501';
END;
$$;

CREATE OR REPLACE FUNCTION public.import_law_flashcards(
  import_payload jsonb, import_integration_id text, import_correlation_id uuid
)
RETURNS TABLE(imported_count integer)
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
  RAISE EXCEPTION 'legis_automatic_publication_disabled' USING ERRCODE = '42501';
END;
$$;

REVOKE ALL ON FUNCTION public.import_law_version(jsonb, text, uuid) FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON FUNCTION public.import_law_flashcards(jsonb, text, uuid) FROM PUBLIC, anon, authenticated, service_role;
REVOKE INSERT, UPDATE, DELETE, TRUNCATE ON public.laws, public.law_versions,
  public.legal_fragments, public.law_flashcards FROM service_role;

ALTER TABLE public.laws ALTER COLUMN status SET DEFAULT 'draft';
ALTER TABLE public.law_versions ALTER COLUMN status SET DEFAULT 'draft';
ALTER TABLE public.law_flashcards ALTER COLUMN status SET DEFAULT 'draft';

CREATE OR REPLACE FUNCTION private.enforce_law_version_workflow()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  IF TG_OP = 'DELETE' THEN
    IF OLD.status <> 'draft' THEN
      RAISE EXCEPTION 'only_draft_law_versions_can_be_deleted' USING ERRCODE = '55000';
    END IF;
    RETURN OLD;
  END IF;

  IF OLD.status = 'published' OR OLD.status = 'rejected' THEN
    RAISE EXCEPTION 'final_law_versions_are_immutable' USING ERRCODE = '55000';
  END IF;

  IF NOT (
    (OLD.status = 'draft' AND NEW.status IN ('draft', 'reviewed', 'rejected'))
    OR (OLD.status = 'reviewed' AND NEW.status IN ('published', 'rejected'))
  ) THEN
    RAISE EXCEPTION 'invalid_law_version_transition' USING ERRCODE = '23514';
  END IF;

  IF OLD.status <> 'draft' AND ROW(
    NEW.law_id, NEW.version_label, NEW.effective_from, NEW.effective_until,
    NEW.source_url, NEW.raw_source_hash, NEW.canonicalization,
    NEW.canonical_content_hash, NEW.checked_at, NEW.coverage
  ) IS DISTINCT FROM ROW(
    OLD.law_id, OLD.version_label, OLD.effective_from, OLD.effective_until,
    OLD.source_url, OLD.raw_source_hash, OLD.canonicalization,
    OLD.canonical_content_hash, OLD.checked_at, OLD.coverage
  ) THEN
    RAISE EXCEPTION 'reviewed_law_version_content_is_immutable' USING ERRCODE = '55000';
  END IF;

  RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION private.enforce_law_version_workflow() FROM PUBLIC, anon, authenticated;

CREATE TRIGGER enforce_law_version_workflow
  BEFORE UPDATE OR DELETE ON public.law_versions
  FOR EACH ROW EXECUTE FUNCTION private.enforce_law_version_workflow();

CREATE OR REPLACE FUNCTION private.enforce_law_flashcard_workflow()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  target_fragment_id UUID;
  version_status TEXT;
BEGIN
  target_fragment_id := CASE WHEN TG_OP = 'DELETE' THEN OLD.legal_fragment_id ELSE NEW.legal_fragment_id END;

  SELECT version.status INTO version_status
  FROM public.legal_fragments AS fragment
  JOIN public.law_versions AS version ON version.id = fragment.law_version_id
  WHERE fragment.id = target_fragment_id;

  IF TG_OP = 'INSERT' THEN
    IF version_status <> 'draft' OR NEW.status <> 'draft' THEN
      RAISE EXCEPTION 'flashcards_must_be_imported_as_draft' USING ERRCODE = '55000';
    END IF;
    RETURN NEW;
  END IF;

  IF TG_OP = 'DELETE' THEN
    IF version_status <> 'draft' OR OLD.status <> 'draft' THEN
      RAISE EXCEPTION 'only_draft_flashcards_can_be_deleted' USING ERRCODE = '55000';
    END IF;
    RETURN OLD;
  END IF;

  IF ROW(NEW.legal_fragment_id, NEW.card_type, NEW.statement_markdown,
         NEW.correct_answer, NEW.explanation_markdown, NEW.content_hash)
     IS DISTINCT FROM
     ROW(OLD.legal_fragment_id, OLD.card_type, OLD.statement_markdown,
         OLD.correct_answer, OLD.explanation_markdown, OLD.content_hash) THEN
    IF version_status <> 'draft' OR OLD.status <> 'draft' OR NEW.status <> 'draft' THEN
      RAISE EXCEPTION 'reviewed_flashcard_content_is_immutable' USING ERRCODE = '55000';
    END IF;
    RETURN NEW;
  END IF;

  IF NOT (
    (version_status = 'draft' AND OLD.status = 'draft' AND NEW.status IN ('draft', 'reviewed'))
    OR (version_status = 'reviewed' AND OLD.status = 'reviewed' AND NEW.status = 'published')
  ) THEN
    RAISE EXCEPTION 'invalid_flashcard_transition' USING ERRCODE = '23514';
  END IF;

  RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION private.enforce_law_flashcard_workflow() FROM PUBLIC, anon, authenticated;

CREATE TRIGGER enforce_law_flashcard_workflow
  BEFORE INSERT OR UPDATE OR DELETE ON public.law_flashcards
  FOR EACH ROW EXECUTE FUNCTION private.enforce_law_flashcard_workflow();

CREATE OR REPLACE FUNCTION private.has_legis_permission(required_permission TEXT)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT
    COALESCE((SELECT auth.jwt() -> 'app_metadata' ->> 'role'), '') = 'admin'
    AND COALESCE((SELECT auth.jwt() ->> 'aal'), '') = 'aal2'
    AND COALESCE(
      (SELECT auth.jwt() -> 'app_metadata' -> 'legis_permissions'),
      '[]'::jsonb
    ) ? required_permission;
$$;

REVOKE ALL ON FUNCTION private.has_legis_permission(TEXT) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION private.has_legis_permission(TEXT) TO authenticated;

CREATE OR REPLACE FUNCTION private.can_read_legis_drafts()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT private.has_legis_permission('legis.review')
    OR private.has_legis_permission('legis.publish');
$$;

REVOKE ALL ON FUNCTION private.can_read_legis_drafts() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION private.can_read_legis_drafts() TO authenticated;

CREATE OR REPLACE FUNCTION public.import_law_version_draft(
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
      'draft', 'draft', import_payload #>> '{version,canonical_content_hash}',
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

  INSERT INTO public.legis_import_audit (
    actor_kind, integration_id, action, object_type, object_id,
    new_status, content_hash, result, correlation_id
  ) VALUES (
    'automation', import_integration_id, 'import', 'law_version', target_version_id,
    'draft', import_payload #>> '{version,canonical_content_hash}',
    'success', import_correlation_id
  );

  RETURN QUERY SELECT target_law_id, target_version_id, true;
END;
$$;

CREATE OR REPLACE FUNCTION public.import_law_flashcards_draft(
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
    AND version.status = 'draft';

  IF target_version_id IS NULL THEN
    RAISE EXCEPTION 'draft_law_version_not_found' USING ERRCODE = 'P0002';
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
      card ->> 'explanation_markdown', card ->> 'content_hash', 'draft'
    ) ON CONFLICT (legal_fragment_id, content_hash) DO NOTHING;
    inserted_total := inserted_total + CASE WHEN FOUND THEN 1 ELSE 0 END;
  END LOOP;

  INSERT INTO public.legis_import_audit (
    actor_kind, integration_id, action, object_type, object_id,
    new_status, content_hash, result, correlation_id
  ) VALUES (
    'automation', import_integration_id, 'import_flashcards', 'law_version', target_version_id,
    'draft', import_payload ->> 'canonical_content_hash', 'success', import_correlation_id
  );

  RETURN QUERY SELECT inserted_total;
END;
$$;

CREATE OR REPLACE FUNCTION public.review_law_version(target_version_id UUID)
RETURNS VOID LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE target_hash TEXT;
BEGIN
  IF NOT private.has_legis_permission('legis.review') THEN
    RAISE EXCEPTION 'legis_review_forbidden' USING ERRCODE = '42501';
  END IF;
  SELECT canonical_content_hash INTO target_hash FROM public.law_versions
  WHERE id = target_version_id AND status = 'draft' FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'law_version_not_draft' USING ERRCODE = 'P0001'; END IF;
  UPDATE public.law_flashcards SET status = 'reviewed'
  WHERE legal_fragment_id IN (SELECT id FROM public.legal_fragments WHERE law_version_id = target_version_id)
    AND status = 'draft';
  UPDATE public.law_versions SET status = 'reviewed', reviewed_by = (SELECT auth.uid()),
    reviewed_at = now(), rejection_reason = NULL WHERE id = target_version_id;
  INSERT INTO public.legis_import_audit (actor_user_id, actor_kind, action, object_type,
    object_id, previous_status, new_status, content_hash, result)
  VALUES ((SELECT auth.uid()), 'human', 'review', 'law_version', target_version_id,
    'draft', 'reviewed', target_hash, 'success');
END; $$;

CREATE OR REPLACE FUNCTION public.publish_law_version(target_version_id UUID)
RETURNS VOID LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE target_law_id UUID; target_reviewer UUID; target_hash TEXT;
BEGIN
  IF NOT private.has_legis_permission('legis.publish') THEN
    RAISE EXCEPTION 'legis_publish_forbidden' USING ERRCODE = '42501';
  END IF;
  SELECT law_id, reviewed_by, canonical_content_hash INTO target_law_id, target_reviewer, target_hash
  FROM public.law_versions WHERE id = target_version_id AND status = 'reviewed' FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'law_version_not_reviewed' USING ERRCODE = 'P0001'; END IF;
  IF target_reviewer = (SELECT auth.uid()) THEN
    RAISE EXCEPTION 'reviewer_cannot_publish' USING ERRCODE = '42501';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.legal_fragments WHERE law_version_id = target_version_id) THEN
    RAISE EXCEPTION 'law_version_has_no_fragments' USING ERRCODE = '23514';
  END IF;
  UPDATE public.law_flashcards SET status = 'published'
  WHERE legal_fragment_id IN (SELECT id FROM public.legal_fragments WHERE law_version_id = target_version_id)
    AND status = 'reviewed';
  UPDATE public.law_versions SET status = 'published', published_by = (SELECT auth.uid()),
    published_at = now() WHERE id = target_version_id;
  UPDATE public.laws SET current_version_id = target_version_id, status = 'published'
  WHERE id = target_law_id;
  INSERT INTO public.legis_import_audit (actor_user_id, actor_kind, action, object_type,
    object_id, previous_status, new_status, content_hash, result)
  VALUES ((SELECT auth.uid()), 'human', 'publish', 'law_version', target_version_id,
    'reviewed', 'published', target_hash, 'success');
END; $$;

ALTER POLICY laws_select_allowed ON public.laws TO authenticated
  USING (
    (status = 'published' AND (SELECT private.has_active_content_access()))
    OR (SELECT private.can_read_legis_drafts())
  );

ALTER POLICY law_versions_select_allowed ON public.law_versions TO authenticated
  USING (
    (status = 'published' AND (SELECT private.has_active_content_access()))
    OR (SELECT private.can_read_legis_drafts())
  );

ALTER POLICY legal_fragments_select_allowed ON public.legal_fragments TO authenticated
  USING (
    EXISTS (
      SELECT 1
      FROM public.law_versions AS version
      WHERE version.id = legal_fragments.law_version_id
        AND (
          (version.status = 'published' AND (SELECT private.has_active_content_access()))
          OR (SELECT private.can_read_legis_drafts())
        )
    )
  );

ALTER POLICY topic_legal_relations_select_allowed ON public.topic_legal_fragment_relations TO authenticated
  USING (
    EXISTS (
      SELECT 1
      FROM public.legal_fragments AS fragment
      JOIN public.law_versions AS version ON version.id = fragment.law_version_id
      WHERE fragment.id = topic_legal_fragment_relations.legal_fragment_id
        AND (
          (version.status = 'published' AND (SELECT private.has_active_content_access()))
          OR (SELECT private.can_read_legis_drafts())
        )
    )
  );

ALTER POLICY law_flashcards_select_allowed ON public.law_flashcards TO authenticated
  USING (
    EXISTS (
      SELECT 1
      FROM public.legal_fragments AS fragment
      JOIN public.law_versions AS version ON version.id = fragment.law_version_id
      WHERE fragment.id = law_flashcards.legal_fragment_id
        AND (
          (
            law_flashcards.status = 'published'
            AND version.status = 'published'
            AND (SELECT private.has_active_content_access())
          )
          OR (SELECT private.can_read_legis_drafts())
        )
    )
  );

REVOKE ALL ON FUNCTION public.review_law_version(uuid), public.publish_law_version(uuid)
  FROM PUBLIC, anon, service_role;
GRANT EXECUTE ON FUNCTION public.review_law_version(uuid), public.publish_law_version(uuid)
  TO authenticated;
REVOKE ALL ON FUNCTION public.import_law_flashcards_draft(jsonb, text, uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.import_law_flashcards_draft(jsonb, text, uuid) TO service_role;

CREATE TABLE private.legis_official_sources (
  slug text NOT NULL,
  source_url text NOT NULL CHECK (source_url LIKE 'https://%'),
  name text NOT NULL,
  law_type text NOT NULL,
  jurisdiction text NOT NULL,
  PRIMARY KEY (slug, source_url)
);
REVOKE ALL ON private.legis_official_sources FROM PUBLIC, anon, authenticated, service_role;
INSERT INTO private.legis_official_sources (slug, source_url, name, law_type, jurisdiction)
SELECT slug, official_source_url, name, law_type, jurisdiction FROM public.laws
ON CONFLICT DO NOTHING;

ALTER TABLE public.law_versions
  ADD COLUMN import_guard jsonb;

-- A chamada anterior continua interna. Clientes privilegiados usam a nova entrada.
REVOKE ALL ON FUNCTION public.import_law_version_draft(jsonb, text, uuid) FROM PUBLIC, anon, authenticated, service_role;

CREATE FUNCTION public.import_guarded_law_version_draft(
  import_payload jsonb,
  import_integration_id text,
  import_correlation_id uuid,
  expected_current_version_id uuid,
  expected_current_fragments jsonb,
  collected_at timestamptz,
  expected_fragment_count integer,
  source_base64 text,
  editorial_warnings jsonb
)
RETURNS TABLE(imported_law_id uuid, imported_version_id uuid, was_created boolean)
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  candidate_law jsonb := import_payload -> 'law';
  candidate_version jsonb := import_payload -> 'version';
  candidate_fragments jsonb := import_payload -> 'fragments';
  candidate_slug text := candidate_law ->> 'slug';
  candidate_hash text := candidate_version ->> 'canonical_content_hash';
  current_law public.laws%ROWTYPE;
  baseline_fragments jsonb;
  result record;
  existing_version public.law_versions%ROWTYPE;
  warnings jsonb := editorial_warnings;
BEGIN
  IF (import_payload ->> 'schema_version') IS DISTINCT FROM 'pro-legis.official-law-version.v1'
     OR (import_payload ->> 'import_kind') IS DISTINCT FROM 'official_law_version'
     OR (candidate_version ->> 'canonicalization') IS DISTINCT FROM 'pro-legis.fragment-lines.v1'
     OR (candidate_version #>> '{coverage,kind}') IS DISTINCT FROM 'complete_law'
     OR jsonb_typeof(candidate_fragments) IS DISTINCT FROM 'array'
     OR jsonb_array_length(candidate_fragments) NOT BETWEEN 1 AND 100000
     OR jsonb_array_length(candidate_fragments) IS DISTINCT FROM expected_fragment_count
     OR jsonb_typeof(editorial_warnings) IS DISTINCT FROM 'array'
     OR btrim(coalesce(import_integration_id, '')) = '' OR import_correlation_id IS NULL
     OR collected_at IS NULL OR collected_at > statement_timestamp()
     OR (candidate_version ->> 'checked_at')::timestamptz IS NULL
     OR (candidate_version ->> 'checked_at')::timestamptz > collected_at
     OR ((candidate_version ->> 'effective_until')::date < (collected_at AT TIME ZONE 'UTC')::date
         AND NOT (editorial_warnings ? 'repeal_requires_review'))
     OR (candidate_version ->> 'effective_until')::date < (candidate_version ->> 'effective_from')::date THEN
    RAISE EXCEPTION 'legis_incomplete_or_invalid_package' USING ERRCODE = '22023';
  END IF;

  IF source_base64 IS NULL OR source_base64 = '' OR
     ('sha256:' || encode(sha256(decode(source_base64, 'base64')), 'hex'))
       IS DISTINCT FROM (candidate_version ->> 'raw_source_hash')
     OR (SELECT 'sha256:' || encode(sha256(convert_to(string_agg(
           (f ->> 'stable_key') || chr(9) || coalesce(f ->> 'official_text', '') || chr(10),
           '' ORDER BY n), 'UTF8')), 'hex')
         FROM jsonb_array_elements(candidate_fragments) WITH ORDINALITY AS rows(f, n))
       IS DISTINCT FROM candidate_hash
     OR EXISTS (
       SELECT 1 FROM jsonb_array_elements(candidate_fragments) f
       WHERE regexp_replace(f ->> 'official_text', '\(\*{2,}\)', '', 'g') ~* '<[[:space:]]*/?[a-z][^>]*>|\*\*'
          OR (f ->> 'official_text') IS NOT NFC NORMALIZED
     ) THEN
    RAISE EXCEPTION 'legis_hash_mismatch' USING ERRCODE = '22023';
  END IF;

  IF (SELECT count(*) FROM jsonb_array_elements(candidate_fragments) f WHERE f ->> 'official_text' IS NOT NULL)
       IS DISTINCT FROM (candidate_version #>> '{coverage,textual_fragments}')::bigint
     OR NOT EXISTS (
       SELECT 1 FROM jsonb_array_elements(candidate_fragments) f
       WHERE f ->> 'stable_key' = candidate_version #>> '{coverage,root_stable_key}'
     ) THEN
    RAISE EXCEPTION 'legis_coverage_mismatch' USING ERRCODE = '22023';
  END IF;

  IF (SELECT count(DISTINCT f ->> 'stable_key') FROM jsonb_array_elements(candidate_fragments) f)
       <> jsonb_array_length(candidate_fragments) THEN
    RAISE EXCEPTION 'legis_duplicate_fragment' USING ERRCODE = '23505';
  END IF;

  IF EXISTS (
    WITH fragments AS (
      SELECT f ->> 'stable_key' AS key, f, position
      FROM jsonb_array_elements(candidate_fragments) WITH ORDINALITY AS rows(f, position)
    )
    SELECT 1 FROM fragments child LEFT JOIN fragments parent ON parent.key = child.f ->> 'parent_stable_key'
    WHERE child.f ->> 'parent_stable_key' IS NOT NULL AND (
      parent.key IS NULL OR parent.position >= child.position OR
      (parent.f ->> 'order_index')::integer > (child.f ->> 'order_index')::integer
    )
  ) THEN
    RAISE EXCEPTION 'legis_invalid_hierarchy' USING ERRCODE = '23514';
  END IF;

  -- Serializa as importações, inclusive o primeiro rascunho de um slug.
  PERFORM pg_advisory_xact_lock(hashtextextended('pro-legis:official-import', 0));
  SELECT * INTO current_law FROM public.laws WHERE slug = candidate_slug FOR UPDATE;

  IF current_law.current_version_id IS DISTINCT FROM expected_current_version_id
     OR EXISTS (
       SELECT 1 FROM public.law_versions v WHERE v.id = current_law.current_version_id
       AND v.published_at > collected_at
     ) THEN
    RAISE EXCEPTION 'legis_current_changed' USING ERRCODE = '40001';
  END IF;

  IF current_law.id IS NOT NULL AND
     ROW(current_law.name, current_law.law_type, current_law.jurisdiction)
       IS DISTINCT FROM ROW(candidate_law ->> 'name', candidate_law ->> 'law_type', candidate_law ->> 'jurisdiction') THEN
    RAISE EXCEPTION 'legis_identity_mismatch' USING ERRCODE = '23514';
  END IF;
  IF EXISTS (
    SELECT 1 FROM public.laws l WHERE l.slug <> candidate_slug
      AND lower(l.name) = lower(candidate_law ->> 'name')
      AND lower(l.law_type) = lower(candidate_law ->> 'law_type')
      AND lower(l.jurisdiction) = lower(candidate_law ->> 'jurisdiction')
  ) THEN
    RAISE EXCEPTION 'legis_duplicate_identity' USING ERRCODE = '23505';
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM private.legis_official_sources s
      WHERE (s.slug, s.name, s.law_type, s.jurisdiction, s.source_url) =
        (candidate_slug, candidate_law ->> 'name', candidate_law ->> 'law_type',
         candidate_law ->> 'jurisdiction', candidate_law ->> 'official_source_url')
  ) OR NOT EXISTS (
    SELECT 1 FROM private.legis_official_sources s
      WHERE s.slug = candidate_slug AND s.source_url = candidate_version ->> 'source_url'
  ) THEN
    RAISE EXCEPTION 'legis_source_unregistered' USING ERRCODE = '23514';
  END IF;

  SELECT * INTO existing_version FROM public.law_versions v
  WHERE v.law_id = current_law.id AND v.canonical_content_hash = candidate_hash FOR UPDATE;
  IF existing_version.status = 'rejected'
     OR (existing_version.status = 'published' AND existing_version.id <> current_law.current_version_id) THEN
    RAISE EXCEPTION 'legis_historical_or_rejected_content' USING ERRCODE = '23514';
  END IF;

  -- Compara a base usada na simulação com os campos que o hash v1 não cobre.
  SELECT jsonb_agg(jsonb_build_object(
    'stable_key', f.stable_key, 'parent_stable_key', p.stable_key,
    'fragment_type', f.fragment_type, 'reference', f.reference,
    'order_index', f.order_index, 'official_text', f.official_text
  ) ORDER BY f.stable_key COLLATE "C") INTO baseline_fragments
  FROM public.legal_fragments f
  LEFT JOIN public.legal_fragments p ON p.id = f.parent_id
  WHERE f.law_version_id = expected_current_version_id;
  IF baseline_fragments IS DISTINCT FROM expected_current_fragments THEN
    RAISE EXCEPTION 'legis_baseline_mismatch' USING ERRCODE = '40001';
  END IF;

  -- Os alertas de remoção e hierarquia também são calculados no banco.
  IF expected_current_version_id IS NOT NULL THEN
    WITH previous AS (
      SELECT f ->> 'stable_key' AS key, f FROM jsonb_array_elements(baseline_fragments) f
    ), proposed AS (
      SELECT f ->> 'stable_key' AS key, f FROM jsonb_array_elements(candidate_fragments) f
    )
    SELECT warnings
      || CASE WHEN bool_or(proposed.key IS NULL) AND NOT (warnings ? 'fragment_loss')
              THEN '["fragment_loss"]'::jsonb ELSE '[]'::jsonb END
      || CASE WHEN bool_or(proposed.key IS NOT NULL AND
           ROW(previous.f -> 'parent_stable_key', previous.f -> 'fragment_type',
               previous.f -> 'reference', previous.f -> 'order_index') IS DISTINCT FROM
           ROW(proposed.f -> 'parent_stable_key', proposed.f -> 'fragment_type',
               proposed.f -> 'reference', proposed.f -> 'order_index'))
           AND NOT (warnings ? 'hierarchy_changed')
              THEN '["hierarchy_changed"]'::jsonb ELSE '[]'::jsonb END
    INTO warnings FROM previous LEFT JOIN proposed USING (key);
  END IF;

  IF existing_version.id IS NULL THEN
    SELECT * INTO result FROM public.import_law_version_draft(
      import_payload, import_integration_id, import_correlation_id
    );
  ELSE
    SELECT current_law.id AS imported_law_id, existing_version.id AS imported_version_id,
      false AS was_created INTO result;
  END IF;
  IF NOT result.was_created AND EXISTS (
    SELECT 1 FROM public.legal_fragments f
    LEFT JOIN public.legal_fragments p ON p.id = f.parent_id
    WHERE f.law_version_id = result.imported_version_id
    HAVING jsonb_agg(jsonb_build_object(
      'stable_key', f.stable_key, 'parent_stable_key', p.stable_key,
      'fragment_type', f.fragment_type, 'reference', f.reference,
      'order_index', f.order_index, 'official_text', f.official_text
    ) ORDER BY f.stable_key COLLATE "C") IS DISTINCT FROM (
      SELECT jsonb_agg(fragment ORDER BY (fragment ->> 'stable_key') COLLATE "C")
      FROM jsonb_array_elements(candidate_fragments) fragment
    )
  ) THEN
    RAISE EXCEPTION 'legis_same_hash_different_structure' USING ERRCODE = '23514';
  END IF;
  IF NOT result.was_created AND (
    ROW(existing_version.effective_from, existing_version.effective_until)
      IS DISTINCT FROM ROW((candidate_version ->> 'effective_from')::date, (candidate_version ->> 'effective_until')::date)
    OR (existing_version.status IN ('draft', 'reviewed')
      AND ROW(existing_version.source_url, existing_version.raw_source_hash, existing_version.coverage)
        IS DISTINCT FROM ROW(candidate_version ->> 'source_url', candidate_version ->> 'raw_source_hash',
          candidate_version -> 'coverage'))
  ) THEN
    RAISE EXCEPTION 'legis_same_hash_different_metadata' USING ERRCODE = '23514';
  END IF;
  IF result.was_created OR existing_version.status = 'draft' THEN
    UPDATE public.law_versions SET import_guard = jsonb_build_object(
      'current_version_id', expected_current_version_id,
      'collected_at', collected_at, 'schema_version', import_payload ->> 'schema_version',
      'coverage_warnings', warnings
    ) WHERE id = result.imported_version_id;
  ELSIF existing_version.status = 'reviewed' AND (
    existing_version.import_guard IS NULL OR
    (existing_version.import_guard ->> 'current_version_id')::uuid IS DISTINCT FROM expected_current_version_id
  ) THEN
    RAISE EXCEPTION 'legis_stale_or_legacy_draft' USING ERRCODE = '40001';
  END IF;
  IF NOT result.was_created THEN
    INSERT INTO public.legis_import_audit (
      actor_kind, integration_id, action, object_type, object_id, previous_status,
      new_status, content_hash, result, correlation_id
    ) VALUES (
      'automation', import_integration_id, 'import_noop', 'law_version', existing_version.id,
      existing_version.status, existing_version.status, candidate_hash, 'success', import_correlation_id
    );
  END IF;
  RETURN QUERY SELECT result.imported_law_id, result.imported_version_id, result.was_created;
END;
$$;

REVOKE ALL ON FUNCTION public.import_guarded_law_version_draft(jsonb, text, uuid, uuid, jsonb, timestamptz, integer, text, jsonb)
  FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.import_guarded_law_version_draft(jsonb, text, uuid, uuid, jsonb, timestamptz, integer, text, jsonb)
  TO service_role;

CREATE FUNCTION private.enforce_legis_import_baseline()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  current_id uuid;
BEGIN
  IF OLD.status <> 'draft' AND OLD.import_guard IS DISTINCT FROM NEW.import_guard THEN
    RAISE EXCEPTION 'legis_reviewed_evidence_is_immutable' USING ERRCODE = '55000';
  END IF;
  IF NEW.status IN ('reviewed', 'published') AND OLD.status IS DISTINCT FROM NEW.status THEN
    SELECT current_version_id INTO current_id FROM public.laws WHERE id = OLD.law_id FOR UPDATE;
    IF OLD.import_guard IS NULL
       OR current_id IS DISTINCT FROM (OLD.import_guard ->> 'current_version_id')::uuid THEN
      RAISE EXCEPTION 'legis_stale_or_legacy_draft' USING ERRCODE = '40001';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION private.enforce_legis_import_baseline() FROM PUBLIC, anon, authenticated;
CREATE TRIGGER enforce_legis_import_baseline
  BEFORE UPDATE ON public.law_versions FOR EACH ROW
  EXECUTE FUNCTION private.enforce_legis_import_baseline();

COMMENT ON TABLE public.law_versions IS 'Versões oficiais imutáveis após publicação humana com auditoria';
NOTIFY pgrst, 'reload schema';
COMMIT;
