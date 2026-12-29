export const OPEN_GUIDES = {
  acts: {
    path: "/guias/atos-administrativos",
    name: "Atos administrativos",
    title: "Atos administrativos: anulação e revogação",
    description: "Compare anulação, revogação e convalidação na Lei 9.784/1999. Revise o prazo de decadência e resolva duas questões comentadas para concursos.",
    subject: "Direito Administrativo",
  },
  rights: {
    path: "/guias/direitos-fundamentais",
    name: "Direitos fundamentais",
    title: "Direitos fundamentais: reunião e associação",
    description: "Revise o art. 5º da Constituição com exemplos de reunião e associação. Distinga aviso, autorização e decisão judicial em duas questões comentadas.",
    subject: "Direito Constitucional",
  },
  taxes: {
    path: "/guias/principios-tributarios",
    name: "Princípios tributários",
    title: "Princípios tributários: anterioridade e noventena",
    description: "Entenda legalidade, isonomia e irretroatividade. Compare a anterioridade do IR e do IPI e treine com duas questões comentadas para concursos.",
    subject: "Direito Tributário",
  },
};

export const OPEN_GUIDE_PATHS = Object.values(OPEN_GUIDES).map(guide => guide.path);
