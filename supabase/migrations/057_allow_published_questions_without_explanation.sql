BEGIN;

CREATE OR REPLACE FUNCTION private.validate_published_question(p_question_id UUID)
RETURNS VOID
LANGUAGE plpgsql
SET search_path = ''
AS $$
DECLARE
  current_type TEXT;
  current_status TEXT;
  option_count INTEGER;
  primary_discipline_count INTEGER;
BEGIN
  SELECT question.question_type, question.status
  INTO current_type, current_status
  FROM public.questions AS question
  WHERE question.id = p_question_id;

  IF NOT FOUND OR current_status <> 'published' THEN
    RETURN;
  END IF;

  SELECT count(*) FILTER (WHERE relation.is_primary), count(*)
  INTO primary_discipline_count, option_count
  FROM public.question_discipline_relations AS relation
  WHERE relation.question_id = p_question_id;

  IF primary_discipline_count <> 1 OR option_count < 1 THEN
    RAISE EXCEPTION 'published question must have exactly one primary discipline';
  END IF;

  IF NOT EXISTS (
    SELECT 1
    FROM public.question_discipline_relations AS relation
    JOIN public.disciplines AS discipline ON discipline.id = relation.discipline_id
    WHERE relation.question_id = p_question_id
      AND relation.is_primary = true
      AND discipline.status = 'active'
  ) THEN
    RAISE EXCEPTION 'published question primary discipline must be active';
  END IF;

  SELECT count(*) INTO option_count
  FROM public.question_options AS option
  WHERE option.question_id = p_question_id;

  IF (current_type = 'true_false' AND option_count <> 2)
     OR (current_type = 'multiple_choice' AND option_count NOT BETWEEN 2 AND 10) THEN
    RAISE EXCEPTION 'published question has an invalid option count';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM public.question_answer_keys AS answer_key
    WHERE answer_key.question_id = p_question_id
  ) THEN
    RAISE EXCEPTION 'published question must have an answer key';
  END IF;

  IF EXISTS (
    SELECT 1 FROM public.question_explanations AS explanation
    WHERE explanation.question_id = p_question_id
      AND explanation.status = 'published'
      AND btrim(explanation.body_markdown) = ''
  ) THEN
    RAISE EXCEPTION 'published question explanation must not be empty';
  END IF;

  IF EXISTS (
    SELECT 1
    FROM public.question_topic_relations AS question_topic
    WHERE question_topic.question_id = p_question_id
      AND NOT EXISTS (
        SELECT 1
        FROM public.topic_discipline_relations AS topic_discipline
        JOIN public.question_discipline_relations AS question_discipline
          ON question_discipline.discipline_id = topic_discipline.discipline_id
         AND question_discipline.question_id = p_question_id
        WHERE topic_discipline.topic_id = question_topic.topic_id
      )
  ) THEN
    RAISE EXCEPTION 'related topic must share a discipline with the question';
  END IF;
END;
$$;

REVOKE ALL ON FUNCTION private.validate_published_question(UUID) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION private.validate_published_question(UUID) TO service_role;

CREATE OR REPLACE FUNCTION public.get_question_answer(p_question_id UUID)
RETURNS JSONB
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  result JSONB;
BEGIN
  IF auth.uid() IS NULL OR NOT private.has_active_content_access() THEN
    RAISE EXCEPTION 'active content access required' USING ERRCODE = '42501';
  END IF;

  SELECT jsonb_build_object(
    'correct_option_id', answer_key.correct_option_id,
    'explanation_markdown', explanation.body_markdown
  )
  INTO result
  FROM public.questions AS question
  JOIN public.question_answer_keys AS answer_key ON answer_key.question_id = question.id
  LEFT JOIN public.question_explanations AS explanation
    ON explanation.question_id = question.id AND explanation.status = 'published'
  WHERE question.id = p_question_id
    AND question.status = 'published';

  IF result IS NULL THEN
    RAISE EXCEPTION 'question not found' USING ERRCODE = 'P0002';
  END IF;

  RETURN result;
END;
$$;

REVOKE ALL ON FUNCTION public.get_question_answer(UUID) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_question_answer(UUID) TO authenticated;

NOTIFY pgrst, 'reload schema';

COMMIT;
