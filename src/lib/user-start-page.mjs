export const START_PAGE_RESUMOS = "resumos";
export const START_PAGE_QUESTIONS = "questoes";
export const START_PAGE_LEGIS = "legis";
export const START_PAGE_NOTES = "notas";
export const START_PAGE_SETTINGS = "configuracoes";

const DEFAULT_START_PATH = "/resumos/dashboard";
const START_PAGE_PATHS = {
  [START_PAGE_RESUMOS]: DEFAULT_START_PATH,
  [START_PAGE_QUESTIONS]: "/resumos/dashboard/questoes",
  [START_PAGE_LEGIS]: "/legis",
  [START_PAGE_NOTES]: "/dashboard/notas",
  [START_PAGE_SETTINGS]: "/dashboard/configuracoes",
};

/**
 * @param {unknown} selection
 * @returns {{ startModule: "resumos" | "questoes" | "legis" | "notas" | "configuracoes", startDiscipline: null }}
 */
export function parseStartPageSelection(selection) {
  if (typeof selection === "string" && Object.hasOwn(START_PAGE_PATHS, selection)) {
    return { startModule: selection, startDiscipline: null };
  }

  return { startModule: START_PAGE_RESUMOS, startDiscipline: null };
}

/**
 * @param {{ start_module?: unknown, start_discipline?: unknown } | null | undefined} preferences
 * @param {{ pro_start_page?: unknown } | null} [metadata]
 * @returns {string}
 */
export function resolveUserStartPath(preferences, metadata) {
  // Questões usa metadados para manter compatibilidade com o contrato do banco.
  if (metadata?.pro_start_page === START_PAGE_QUESTIONS) {
    return START_PAGE_PATHS[START_PAGE_QUESTIONS];
  }
  const startModule = preferences?.start_module;
  if (typeof startModule === "string" && Object.hasOwn(START_PAGE_PATHS, startModule)) {
    return START_PAGE_PATHS[startModule];
  }

  return DEFAULT_START_PATH;
}
