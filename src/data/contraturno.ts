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
  subtitle:
    'Muito além das tarefas escolares: um espaço para aprender, desenvolver e conquistar autonomia.',
  intro: [
    'Cada criança possui seu próprio ritmo de aprendizagem. Algumas precisam de mais tempo, outras de estratégias diferentes e muitas se beneficiam de um acompanhamento mais próximo para desenvolver suas habilidades.',
    'O Contraturno Escolar do Núcleo San’Galo de Desenvolvimento foi pensado para oferecer acompanhamento pedagógico em um ambiente acolhedor, organizado e estimulante.',
    'Nossa proposta é complementar a experiência escolar, favorecendo a aprendizagem, a autonomia e o desenvolvimento de habilidades importantes para a vida acadêmica.',
  ],
  individualidade:
    'Entendemos que aprender não é apenas reproduzir conteúdos. É desenvolver estratégias, construir conhecimentos, experimentar possibilidades e conquistar independência. Por isso, nosso acompanhamento considera as necessidades e o nível de aprendizagem de cada criança.',
  indicado:
    'Crianças em idade escolar que precisam de acompanhamento pedagógico complementar, apoio nas atividades escolares ou estímulos direcionados ao desenvolvimento de habilidades acadêmicas.',
  comoFunciona:
    'O serviço é organizado em modalidades de frequência semanal, com acompanhamento pedagógico em horários previamente definidos. Entre em contato para conhecer a disponibilidade de vagas, os horários e as modalidades.',
  closing:
    'Um lugar onde aprender também pode ser uma experiência positiva. Consulte nossas condições de matrícula pelo WhatsApp.',
  topics: [
    { title: 'Acompanhamento das atividades escolares', text: '' },
    { title: 'Apoio à alfabetização e ao letramento', text: '' },
    { title: 'Desenvolvimento da leitura e da escrita', text: '' },
    { title: 'Atividades de raciocínio lógico-matemático', text: '' },
    { title: 'Estímulo às habilidades cognitivas', text: '' },
    { title: 'Organização da rotina de estudos', text: '' },
    { title: 'Desenvolvimento da autonomia', text: '' },
    { title: 'Atividades pedagógicas planejadas', text: '' },
  ],
  periods: [
    {
      id: 'manha',
      title: 'Contraturno no período da manhã',
      text: 'Turma do período da manhã, com horários próprios desta faixa do dia. Vagas, horários e modalidades são informados pela equipe no contato.',
      practical: emptyPractical(),
      fotos: [] as { src: string; alt: string }[],
    },
    {
      id: 'tarde',
      title: 'Contraturno no período da tarde',
      text: 'Turma do período da tarde, com horários próprios desta faixa do dia. Vagas, horários e modalidades são informados pela equipe no contato.',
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
