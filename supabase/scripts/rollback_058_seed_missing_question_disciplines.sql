-- Rollback condicional e seguro da Migration 058.
-- Remove as 6 disciplinas inseridas somente se nao houver vinculos em
-- public.question_discipline_relations (nem em public.topic_discipline_relations).

BEGIN;

DO $$
DECLARE
  linked_questions_count INTEGER;
  linked_topics_count INTEGER;
BEGIN
  SELECT count(*)::INTEGER
  INTO linked_questions_count
  FROM public.question_discipline_relations AS qdr
  JOIN public.disciplines AS d
    ON d.id = qdr.discipline_id
  WHERE d.slug IN (
    'historia',
    'ciencias-atuariais',
    'direito-digital',
    'direito-urbanistico',
    'legislacao-do-ministerio-publico',
    'financas-corporativas'
  );

  IF linked_questions_count > 0 THEN
    RAISE EXCEPTION 'Rollback 058 bloqueado: existem % vinculos em public.question_discipline_relations para as 6 disciplinas. Remova ou reclassifique os vinculos antes do rollback.',
      linked_questions_count;
  END IF;

  SELECT count(*)::INTEGER
  INTO linked_topics_count
  FROM public.topic_discipline_relations AS tdr
  JOIN public.disciplines AS d
    ON d.id = tdr.discipline_id
  WHERE d.slug IN (
    'historia',
    'ciencias-atuariais',
    'direito-digital',
    'direito-urbanistico',
    'legislacao-do-ministerio-publico',
    'financas-corporativas'
  );

  IF linked_topics_count > 0 THEN
    RAISE EXCEPTION 'Rollback 058 bloqueado: existem % vinculos em public.topic_discipline_relations para as 6 disciplinas.',
      linked_topics_count;
  END IF;
END;
$$;

DELETE FROM public.disciplines
WHERE slug IN (
  'historia',
  'ciencias-atuariais',
  'direito-digital',
  'direito-urbanistico',
  'legislacao-do-ministerio-publico',
  'financas-corporativas'
)
  AND status = 'active';

DELETE FROM supabase_migrations.schema_migrations
WHERE version = '058';

NOTIFY pgrst, 'reload schema';

COMMIT;
