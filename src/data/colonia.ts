/**
 * Edição sazonal. Preencha apenas dados confirmados.
 * Deixe null ou lista vazia quando a edição ainda não estiver definida.
 * inscricaoUrl, se existir, deve ser https.
 * edicoesAnteriores só recebem fotografias reais do Núcleo.
 */
export type ColoniaEditionPhoto = {
  title: string;
  image: string;
  alt: string;
};

export const colonia = {
  tema: null as string | null,
  apresentacao: null as string | null,
  datas: null as string | null,
  horarios: null as string | null,
  faixaEtaria: null as string | null,
  programacao: [
    'Oficinas criativas e artísticas',
    'Experiências científicas',
    'Atividades sensoriais',
    'Culinária infantil',
    'Jogos e brincadeiras dirigidas',
    'Contação de histórias',
    'Atividades de movimento',
    'Dinâmicas de socialização',
    'Experiências de criatividade e imaginação',
    'Jiu-jitsu kids',
    'Capoeira kids',
    'Funcional kids',
  ],
  recreativas: [] as string[],
  educativas: [] as string[],
  artisticas: [] as string[],
  modalidades: null as string | null,
  investimento: null as string | null,
  vagas: null as string | null,
  inscricaoUrl: null as string | null,
  edicoesAnteriores: [] as ColoniaEditionPhoto[],
};

export const coloniaIntro = [
  'As férias são uma oportunidade especial para experimentar coisas novas, fazer amizades, explorar a criatividade e aprender brincando.',
  'A Colônia de Férias do Núcleo San’Galo de Desenvolvimento oferece uma programação de atividades lúdicas, educativas e recreativas, planejadas para proporcionar experiências significativas durante o período de recesso escolar.',
];

export const coloniaBlocks = [
  {
    title: 'Brincar também é desenvolver!',
    text: 'Por meio das brincadeiras e experiências, as crianças têm oportunidades de exercitar habilidades importantes, como comunicação, criatividade, cooperação, resolução de problemas, autonomia e interação social.',
  },
  {
    title: 'Um ambiente de acolhimento e diversão',
    text: 'Nossa proposta une diversão, intencionalidade pedagógica e respeito às particularidades de cada criança. Cada edição conta com uma programação própria, organizada de acordo com a faixa etária, o período e as atividades propostas.',
  },
];

export const coloniaClosing = [
  'Prepare-se para viver novas experiências!',
  'Entre em contato para conhecer as próximas edições, programação, faixa etária, datas e condições de inscrição.',
  'Férias com experiências que ficam na memória!',
];
