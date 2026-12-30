const CONNECTORS = new Set(["de", "da", "do", "das", "dos"]);

// Variações explícitas evitam radicalização: "auditoria" não é "auditor".
const WORD_VARIANTS = new Map([
  ["auditora", "auditor"], ["auditores", "auditor"], ["auditoras", "auditor"],
  ["fiscais", "fiscal"],
  ["tecnica", "tecnico"], ["tecnicos", "tecnico"], ["tecnicas", "tecnico"],
  ["analistas", "analista"],
  ["judiciaria", "judiciario"], ["judiciarios", "judiciario"], ["judiciarias", "judiciario"],
  ["judicial", "judiciario"], ["judiciais", "judiciario"],
  ["juiza", "juiz"], ["juizes", "juiz"], ["juizas", "juiz"],
  ["delegada", "delegado"], ["delegados", "delegado"], ["delegadas", "delegado"],
  ["agentes", "agente"],
  ["policial", "policia"], ["policiais", "policia"],
]);

const CAREERS = [
  ["auditor", "fiscal"],
  ["tecnico", "judiciario"],
  ["analista", "judiciario"],
  ["juiz", "direito"],
  ["delegado", "policia"],
  ["agente", "policia"],
];

/** @param {string | number | null} value */
function words(value) {
  return String(value ?? "")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLocaleLowerCase("pt-BR")
    .match(/[\p{L}\p{N}]+/gu)
    ?.filter((word) => !CONNECTORS.has(word))
    .map((word) => WORD_VARIANTS.get(word) ?? word) ?? [];
}

/**
 * Filtra provas já agrupadas e completas, sem filtrar suas questões.
 * Termos são cumulativos nos metadados; carreiras compostas devem constar no cargo.
 * @template {{ institution: string, position: string, board: string, year: number | null, notebook?: string | number | null }} T
 * @param {T[]} exams
 * @param {string} query
 * @returns {T[]}
 */
export function searchExams(exams, query) {
  const terms = new Set(words(query));
  if (terms.size === 0) return exams;
  const careers = CAREERS.filter((career) => career.every((word) => terms.has(word)));

  return exams.filter((exam) => {
    const position = words(exam.position);
    // Não combina "Auditor de Controle" com "Secretaria Fiscal", por exemplo.
    if (!careers.every(([first, second]) => position.some((word, index) =>
      word === first && position[index + 1] === second))) return false;

    const metadata = new Set([
      ...position, ...words(exam.institution), ...words(exam.board), ...words(exam.year), ...words(typeof exam.notebook === "string" ? exam.notebook : null),
    ]);
    return [...terms].every((term) => metadata.has(term));
  });
}
