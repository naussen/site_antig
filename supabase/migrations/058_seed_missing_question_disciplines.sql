-- =============================================================================
-- Migration 058: cadastra 6 disciplinas canonicas de concursos ausentes
--
-- Escopo:
-- - insere de forma idempotente em public.disciplines (slug, name, status)
--   as 6 disciplinas faltantes identificadas nas questoes retidas;
-- - NAO cria linhas vazias em public.topics para nao poluir /dashboard;
-- - valida pos-insert que todas as 6 existem com status = 'active' e nomes exatos.
-- =============================================================================

BEGIN;

INSERT INTO public.disciplines (slug, name, status)
VALUES
  ('historia', 'História', 'active'),
  ('ciencias-atuariais', 'Ciências Atuariais', 'active'),
  ('direito-digital', 'Direito Digital', 'active'),
  ('direito-urbanistico', 'Direito Urbanístico', 'active'),
  ('legislacao-do-ministerio-publico', 'Legislação Institucional do Ministério Público', 'active'),
  ('financas-corporativas', 'Finanças Corporativas', 'active')
ON CONFLICT (slug) DO NOTHING;

DO $$
DECLARE
  expected_count CONSTANT INTEGER := 6;
  actual_count INTEGER;
  missing_list TEXT;
BEGIN
  WITH expected(slug, name) AS (
    VALUES
      ('historia', 'História'),
      ('ciencias-atuariais', 'Ciências Atuariais'),
      ('direito-digital', 'Direito Digital'),
      ('direito-urbanistico', 'Direito Urbanístico'),
      ('legislacao-do-ministerio-publico', 'Legislação Institucional do Ministério Público'),
      ('financas-corporativas', 'Finanças Corporativas')
  )
  SELECT
    count(*) FILTER (WHERE d.id IS NOT NULL AND d.status = 'active' AND d.name = e.name)::INTEGER,
    string_agg(e.slug, ', ' ORDER BY e.slug) FILTER (WHERE d.id IS NULL OR d.status <> 'active' OR d.name <> e.name)
  INTO actual_count, missing_list
  FROM expected AS e
  LEFT JOIN public.disciplines AS d
    ON d.slug = e.slug;

  IF actual_count <> expected_count OR missing_list IS NOT NULL THEN
    RAISE EXCEPTION 'Migration 058 falhou na validacao das 6 disciplinas ativas (encontradas: %, divergentes/ausentes: %).',
      actual_count,
      COALESCE(missing_list, 'nenhuma');
  END IF;
END;
$$;

NOTIFY pgrst, 'reload schema';

COMMIT;
