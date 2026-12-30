/**
 * @param {unknown} value
 * @returns {"filtros" | "provas"}
 */
export function parseQuestionsHome(value) {
  return value === "provas" ? "provas" : "filtros";
}
