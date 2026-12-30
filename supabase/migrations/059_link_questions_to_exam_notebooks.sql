BEGIN;

CREATE TABLE public.question_exam_notebooks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  source_key text NOT NULL UNIQUE CHECK (source_key ~ '^[a-z0-9][a-z0-9._:-]{0,199}$'),
  institution text NOT NULL CHECK (char_length(btrim(institution)) BETWEEN 1 AND 200),
  position_name text CHECK (char_length(btrim(position_name)) BETWEEN 1 AND 200),
  exam_board text CHECK (char_length(btrim(exam_board)) BETWEEN 1 AND 100),
  exam_year integer CHECK (exam_year BETWEEN 1900 AND 2100),
  notebook_label text NOT NULL CHECK (char_length(btrim(notebook_label)) BETWEEN 1 AND 100)
);

CREATE TABLE public.question_exam_occurrences (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  notebook_id uuid NOT NULL REFERENCES public.question_exam_notebooks(id) ON DELETE RESTRICT,
  question_id uuid NOT NULL REFERENCES public.questions(id) ON DELETE RESTRICT,
  question_number integer NOT NULL CHECK (question_number > 0),
  UNIQUE (notebook_id, question_number),
  UNIQUE (question_id, notebook_id)
);

CREATE INDEX question_exam_occurrences_notebook_cursor_idx
  ON public.question_exam_occurrences (notebook_id, id);

ALTER TABLE public.question_exam_notebooks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.question_exam_occurrences ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.question_exam_notebooks, public.question_exam_occurrences
  FROM PUBLIC, anon, authenticated;

CREATE FUNCTION public.list_question_exam_occurrences(
  p_after_id uuid DEFAULT NULL,
  p_notebook_id uuid DEFAULT NULL
)
RETURNS TABLE (
  occurrence_id uuid,
  notebook_id uuid,
  question_id uuid,
  question_number integer,
  institution text,
  position_name text,
  exam_board text,
  exam_year integer,
  notebook_label text
)
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  IF auth.uid() IS NULL OR NOT private.has_active_content_access() THEN
    RAISE EXCEPTION 'active content access required' USING ERRCODE = '42501';
  END IF;

  RETURN QUERY
  SELECT occurrence.id, notebook.id, question.id, occurrence.question_number,
    notebook.institution, notebook.position_name, notebook.exam_board,
    notebook.exam_year, notebook.notebook_label
  FROM public.question_exam_occurrences AS occurrence
  JOIN public.question_exam_notebooks AS notebook ON notebook.id = occurrence.notebook_id
  JOIN public.questions AS question ON question.id = occurrence.question_id
  WHERE question.status = 'published'
    AND (p_after_id IS NULL OR occurrence.id > p_after_id)
    AND (p_notebook_id IS NULL OR notebook.id = p_notebook_id)
    AND NOT EXISTS (
      SELECT 1 FROM public.user_question_preferences AS preference
      WHERE preference.user_id = auth.uid()
        AND preference.question_id = question.id
        AND preference.hidden_at IS NOT NULL
    )
  ORDER BY occurrence.id
  LIMIT 500;
END;
$$;

REVOKE ALL ON FUNCTION public.list_question_exam_occurrences(uuid, uuid)
  FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.list_question_exam_occurrences(uuid, uuid)
  TO authenticated;

COMMIT;
