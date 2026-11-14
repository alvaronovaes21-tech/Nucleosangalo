export type PracticalInfo = {
  faixaEtaria: string | null;
  horarios: string | null;
  modalidades: string | null;
  investimento: string | null;
  matricula: string | null;
  inscricao: string | null;
};

const emptyPractical = (): PracticalInfo => ({
  faixaEtaria: null,
  horarios: null,
  modalidades: null,
  investimento: null,
  matricula: null,
  inscricao: null,
});

export const contraturno = {
  intro: [
    'O contraturno escolar é o período complementar à escola, dedicado ao acompanhamento das atividades escolares e ao desenvolvimento de habilidades acadêmicas.',
    'A proposta reúne organização dos estudos, leitura e escrita, alfabetização, raciocínio e autonomia. A rotina de cada turma será detalhada quando horários e grupos estiverem definidos.',
  ],
  indicado:
    'É indicado para estudantes cujas famílias buscam um espaço acompanhado, no contraturno da escola, para organizar os estudos e desenvolver habilidades acadêmicas. A faixa etária atendida será publicada quando o Núcleo a definir.',
  topics: [
    {
      title: 'Acompanhamento das atividades escolares',
      text: 'Apoio à organização das tarefas encaminhadas pela escola, no ritmo de cada estudante.',
    },
    {
      title: 'Organização dos estudos',
      text: 'Orientação para planejar o tempo, separar materiais e criar uma rotina de estudo.',
    },
    {
      title: 'Leitura e escrita',
      text: 'Práticas de leitura e de produção de texto integradas à rotina do contraturno.',
    },
    {
      title: 'Alfabetização',
      text: 'Atividades de alfabetização para quem está nesse percurso, conduzidas pela equipe pedagógica.',
    },
    {
      title: 'Raciocínio',
      text: 'Situações de raciocínio ligadas aos conteúdos e aos desafios do cotidiano escolar.',
    },
    {
      title: 'Autonomia',
      text: 'Incentivo à autonomia na organização pessoal e na condução das próprias atividades.',
    },
    {
      title: 'Habilidades acadêmicas',
      text: 'Desenvolvimento de habilidades que sustentam a aprendizagem escolar, conforme o percurso de cada grupo.',
    },
  ],
  periods: [
    {
      id: 'manha',
      title: 'Contraturno no período da manhã',
      text: 'Turma do período da manhã. A rotina segue a proposta pedagógica do contraturno, com horários próprios desta faixa do dia.',
      practical: emptyPractical(),
      fotos: [] as { src: string; alt: string }[],
    },
    {
      id: 'tarde',
      title: 'Contraturno no período da tarde',
      text: 'Turma do período da tarde. A rotina segue a proposta pedagógica do contraturno, com horários próprios desta faixa do dia.',
      practical: emptyPractical(),
      fotos: [] as { src: string; alt: string }[],
    },
  ],
};

export const practicalLabels: { key: keyof PracticalInfo; label: string }[] = [
  { key: 'faixaEtaria', label: 'Faixa etária' },
  { key: 'horarios', label: 'Horários' },
  { key: 'modalidades', label: 'Modalidades' },
  { key: 'investimento', label: 'Investimento' },
  { key: 'matricula', label: 'Condições de matrícula' },
  { key: 'inscricao', label: 'Processo de inscrição' },
];
