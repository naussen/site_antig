-- LOCAL TEST ONLY. Refuses any server other than loopback port65439.
DO $$BEGIN
  ASSERT inet_server_addr() = '127.0.0.1'::inet AND inet_server_port()=65439;
  ASSERT to_regprocedure('public.review_law_version(uuid)') IS NULL;
  ASSERT to_regprocedure('public.publish_law_version(uuid)') IS NULL;
  ASSERT to_regprocedure('private.has_legis_permission(text)') IS NULL;
  ASSERT NOT has_function_privilege('anon','public.import_law_version(jsonb,text,uuid)','EXECUTE');
  ASSERT NOT has_function_privilege('authenticated','public.import_law_version(jsonb,text,uuid)','EXECUTE');
  ASSERT has_function_privilege('service_role','public.import_law_version(jsonb,text,uuid)','EXECUTE');
  ASSERT (SELECT count(*) FROM public.law_versions WHERE status='draft')=0;
  ASSERT NOT EXISTS (SELECT 1 FROM test_published_before b JOIN public.law_versions v USING(id) WHERE to_jsonb(b)<>to_jsonb(v));
  ASSERT NOT EXISTS (SELECT 1 FROM test_laws_before b JOIN public.laws l USING(id) WHERE l.current_version_id<>b.current_version_id);
  ASSERT NOT EXISTS (SELECT 1 FROM test_fragments_before b LEFT JOIN public.legal_fragments f USING(id) WHERE f.id IS NULL OR f.official_text IS DISTINCT FROM b.official_text OR f.stable_key<>b.stable_key);
END; $$;
CREATE TEMP TABLE test_payload AS SELECT $payload${"schema_version": "pro-legis.official-law-version.v1", "import_kind": "official_law_version", "law": {"slug": "test-automatic-publication", "acronym": null, "name": "Teste exclusivamente local", "law_type": "law", "jurisdiction": "BR", "official_source_url": "https://example.test/local-only"}, "version": {"version_label": "Teste local", "effective_from": null, "effective_until": null, "source_url": "https://example.test/local-only", "raw_source_hash": "sha256:aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa", "canonicalization": "pro-legis.fragment-lines.v1", "canonical_content_hash": "sha256:12ac586aed0945d602c9a0adf9268b9aa97b4791b28e1219d94c09afcdfa751f", "checked_at": "2026-11-28T00:00:00Z", "coverage": {"kind": "complete_article", "root_stable_key": "test-automatic-publication", "textual_fragments": 1}}, "fragments": [{"stable_key": "test-automatic-publication", "parent_stable_key": null, "fragment_type": "book", "reference": "Teste local", "order_index": 0, "official_text": null}, {"stable_key": "test-automatic-publication.art-1", "parent_stable_key": "test-automatic-publication", "fragment_type": "article", "reference": "Art. 1º", "order_index": 1, "official_text": null}, {"stable_key": "test-automatic-publication.art-1.caput", "parent_stable_key": "test-automatic-publication.art-1", "fragment_type": "caput", "reference": "Art. 1º, caput", "order_index": 2, "official_text": "Texto exclusivamente de teste local."}]}$payload$::jsonb AS body;
DO $$DECLARE r record; before_count integer; vid uuid; bad jsonb; fid uuid;
BEGIN
  SELECT count(*) INTO before_count FROM public.law_versions;
  SELECT * INTO r FROM public.import_law_version((SELECT body FROM test_payload),'local-test',gen_random_uuid());
  ASSERT r.was_created;
  vid:=r.imported_version_id;
  ASSERT (SELECT status='published' AND published_at IS NOT NULL AND reviewed_by IS NULL AND published_by IS NULL FROM public.law_versions WHERE id=vid);
  ASSERT (SELECT status='published' AND current_version_id=vid FROM public.laws WHERE id=r.imported_law_id);
  ASSERT (SELECT count(*) FROM public.law_versions)=before_count+1;
  SELECT * INTO r FROM public.import_law_version((SELECT body FROM test_payload),'local-test',gen_random_uuid());
  ASSERT NOT r.was_created;
  ASSERT (SELECT count(*) FROM public.law_versions)=before_count+1;
  SELECT id INTO fid FROM public.legal_fragments WHERE law_version_id=vid AND official_text IS NOT NULL LIMIT 1;
  PERFORM public.import_law_flashcards(jsonb_build_object('schema_version','pro-legis.editorial-enrichment.v1','import_kind','editorial_enrichment','law_slug','test-automatic-publication','canonical_content_hash',(SELECT canonical_content_hash FROM public.law_versions WHERE id=vid),'signals','[]'::jsonb,'flashcards',jsonb_build_array(jsonb_build_object('legal_fragment_stable_key','test-automatic-publication.art-1.caput','statement_markdown','Afirmação de teste local.','correct_answer',true,'explanation_markdown','Explicação local.','content_hash','sha256:'||repeat('b',64)))),'local-test',gen_random_uuid());
  ASSERT (SELECT status='published' FROM public.law_flashcards WHERE legal_fragment_id=fid);
  BEGIN
    UPDATE public.law_versions SET version_label='Mutação indevida' WHERE id=vid;
    RAISE EXCEPTION 'published mutation was accepted';
  EXCEPTION WHEN object_not_in_prerequisite_state THEN NULL;
  END;
  BEGIN
    UPDATE public.legal_fragments SET official_text='Mutação indevida' WHERE id=fid;
    RAISE EXCEPTION 'fragment mutation was accepted';
  EXCEPTION WHEN object_not_in_prerequisite_state THEN NULL;
  END;
  bad:=jsonb_set((SELECT body FROM test_payload),'{law,slug}','"test-atomic-failure"'::jsonb);
  bad:=jsonb_set(bad,'{fragments,2,parent_stable_key}','"missing-parent"'::jsonb);
  BEGIN
    PERFORM public.import_law_version(bad,'local-test',gen_random_uuid());
    RAISE EXCEPTION 'invalid parent was accepted';
  EXCEPTION WHEN foreign_key_violation THEN NULL;
  END;
  ASSERT NOT EXISTS(SELECT 1 FROM public.laws WHERE slug='test-atomic-failure');
  ASSERT (SELECT count(*) FROM public.law_versions WHERE status IN('draft','reviewed'))=0;
END; $$;
SET ROLE authenticated;
SET test.has_access='true';
DO $$BEGIN ASSERT (SELECT count(*) FROM public.laws)=3; END; $$;
SET test.has_access='false';
DO $$BEGIN ASSERT (SELECT count(*) FROM public.laws)=0; ASSERT (SELECT count(*) FROM public.legal_fragments)=0; END; $$;
SET request.jwt.claim.sub='00000000-0000-0000-0000-000000000001';
DO $$BEGIN ASSERT (SELECT count(*) FROM public.user_law_progress)=1; END; $$;
SET request.jwt.claim.sub='00000000-0000-0000-0000-000000000002';
DO $$BEGIN ASSERT (SELECT count(*) FROM public.user_law_progress)=0; END; $$;
RESET ROLE;
SELECT 'local integration checks passed' AS result;
