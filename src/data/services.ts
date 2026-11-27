import { url } from '../lib/paths';

export type CategoryId = 'saude' | 'aprendizagem' | 'educacao' | 'formacao';

export type Category = {
  id: CategoryId;
  title: string;
  text: string;
  intro?: string[];
  closing?: string[];
};

export const categories: Category[] = [
  {
    id: 'saude',
    title: 'Saúde e desenvolvimento',
    text: 'Cuidado especializado para compreender, acolher e desenvolver.',
    intro: [
      'A saúde emocional, o comportamento e o desenvolvimento estão profundamente conectados.',
      'No Núcleo San’Galo de Desenvolvimento, oferecemos serviços voltados à compreensão das necessidades individuais, ao fortalecimento das habilidades e à promoção da saúde e da qualidade de vida.',
      'Nossa atuação considera a história, as características e o contexto de cada pessoa, com intervenções fundamentadas e acompanhamento individualizado.',
    ],
    closing: [
      'Promover um cuidado responsável, individualizado e fundamentado, considerando a pessoa em sua integralidade.',
      'Entre em contato para conhecer nossos atendimentos e verificar a disponibilidade de horários.',
    ],
  },
  {
    id: 'aprendizagem',
    title: 'Aprendizagem e desenvolvimento pedagógico',
    text: 'Aprender é um processo. Cada conquista merece ser valorizada.',
    intro: [
      'A aprendizagem acontece de diferentes maneiras e em diferentes ritmos.',
      'No Núcleo San’Galo de Desenvolvimento, trabalhamos para compreender as necessidades de cada pessoa e desenvolver estratégias que favoreçam a construção do conhecimento, a autonomia e a confiança no processo de aprender.',
    ],
    closing: [
      'Não trabalhamos apenas para que a criança alcance uma resposta correta ou conclua uma atividade. Trabalhamos para que ela desenvolva habilidades, conquiste autonomia e construa uma relação mais positiva com a aprendizagem.',
      'Conheça nossas possibilidades de acompanhamento.',
    ],
  },
  {
    id: 'educacao',
    title: 'Educação e atividades complementares',
    text: 'Contraturno escolar e colônia de férias, cada um com página própria.',
  },
  {
    id: 'formacao',
    title: 'Formação e desenvolvimento profissional',
    text: 'Conhecimento que transforma a prática.',
    intro: [
      'A atuação profissional exige atualização constante, aprofundamento teórico e desenvolvimento de habilidades práticas.',
      'No Núcleo San’Galo de Desenvolvimento, acreditamos que investir na formação de profissionais é também contribuir para a qualidade dos serviços oferecidos à sociedade.',
      'Por isso, desenvolvemos experiências formativas voltadas à ampliação do conhecimento e ao aprimoramento das práticas em saúde, educação e desenvolvimento humano.',
    ],
    closing: [
      'Aprender, compartilhar e evoluir. Nosso compromisso é aproximar conhecimento e prática, contribuindo para uma atuação profissional mais consciente, responsável e qualificada.',
      'Conheça nossa agenda de cursos, supervisões e capacitações.',
    ],
  },
];

type ServiceBase = {
  slug: string;
  title: string;
  category: CategoryId;
  summary: string;
};

export type ServicePage = ServiceBase & {
  kind: 'page';
  description: string[];
  objectives: string[];
  objectivesLabel?: string;
  audience: string;
  howItWorks: string[];
};

export type ServiceLink = ServiceBase & {
  kind: 'link';
  href: string;
};

export type Service = ServicePage | ServiceLink;

const page = (data: Omit<ServicePage, 'kind'>): ServicePage => ({ kind: 'page', ...data });

const psicologia =
  'O atendimento psicológico oferece um espaço de escuta, acolhimento e acompanhamento, considerando os aspectos emocionais, comportamentais e relacionais. O trabalho é desenvolvido de acordo com as necessidades de cada pessoa, respeitando sua individualidade e seu momento de vida.';

const supervisao =
  'Um espaço de reflexão, orientação e aprimoramento da prática profissional. A supervisão oferece suporte para análise de casos, discussão de estratégias de intervenção, planejamento de objetivos e desenvolvimento do raciocínio clínico.';

const palestrasEWorkshops =
  'Encontros formativos destinados a instituições, equipes, escolas e profissionais interessados em ampliar conhecimentos sobre saúde, educação, inclusão e desenvolvimento humano.';

const temasFormacao = [
  'Neurodiversidade',
  'Análise do Comportamento',
  'Acompanhamento Terapêutico',
  'Manejo de comportamentos desafiadores',
  'Desenvolvimento infantil',
  'Inclusão e práticas educacionais',
  'Estratégias de intervenção',
];

export const services: Service[] = [
  page({
    slug: 'atendimento-psicologico-infantil',
    title: 'Atendimento psicológico infantil',
    category: 'saude',
    summary: 'Espaço de escuta, acolhimento e acompanhamento para crianças.',
    description: [
      psicologia,
      'Público atendido nesta modalidade: crianças. O atendimento psicológico do Núcleo também é oferecido a adultos.',
    ],
    objectives: [
      'Oferecer um espaço de escuta, acolhimento e acompanhamento.',
      'Considerar os aspectos emocionais, comportamentais e relacionais.',
      'Respeitar a individualidade e o momento de vida de cada pessoa.',
    ],
    audience: 'Crianças.',
    howItWorks: [
      'O contato inicial é feito pelo WhatsApp ou pela página de contato.',
      'A equipe apresenta o atendimento e verifica a disponibilidade de horários.',
      'O trabalho segue de acordo com as necessidades, a individualidade e o momento de vida de cada criança.',
    ],
  }),
  page({
    slug: 'atendimento-psicologico-adulto',
    title: 'Atendimento psicológico adulto',
    category: 'saude',
    summary: 'Espaço de escuta, acolhimento e acompanhamento para adultos.',
    description: [
      psicologia,
      'Público atendido nesta modalidade: adultos. O atendimento psicológico do Núcleo também é oferecido a crianças.',
    ],
    objectives: [
      'Oferecer um espaço de escuta, acolhimento e acompanhamento.',
      'Considerar os aspectos emocionais, comportamentais e relacionais.',
      'Respeitar a individualidade e o momento de vida de cada pessoa.',
    ],
    audience: 'Adultos.',
    howItWorks: [
      'O contato inicial é feito pelo WhatsApp ou pela página de contato.',
      'A equipe apresenta o atendimento e verifica a disponibilidade de horários.',
      'O trabalho segue de acordo com as necessidades, a individualidade e o momento de vida de cada pessoa.',
    ],
  }),
  page({
    slug: 'avaliacao-neuropsicologica',
    title: 'Avaliação neuropsicológica',
    category: 'saude',
    summary: 'Investigação das habilidades cognitivas e do perfil cognitivo e comportamental.',
    description: [
      'A avaliação neuropsicológica busca investigar o funcionamento de diferentes habilidades cognitivas, como atenção, memória, linguagem, funções executivas, raciocínio e aprendizagem.',
      'Por meio de entrevistas, instrumentos padronizados, observações e procedimentos técnicos adequados, busca-se compreender o perfil cognitivo e comportamental da pessoa avaliada.',
      'O processo pode contribuir para a investigação de dificuldades cognitivas, comportamentais e de aprendizagem, auxiliando na compreensão das necessidades e no planejamento de intervenções.',
    ],
    objectives: [
      'Investigar habilidades como atenção, memória, linguagem, funções executivas, raciocínio e aprendizagem.',
      'Compreender o perfil cognitivo e comportamental da pessoa avaliada.',
      'Contribuir para a compreensão das necessidades e para o planejamento de intervenções.',
    ],
    audience:
      'Pessoas para as quais a avaliação neuropsicológica for o caminho indicado, a partir do contato com a equipe.',
    howItWorks: [
      'O processo pode reunir entrevistas, instrumentos padronizados, observações e procedimentos técnicos adequados.',
      'O contato inicial, pelo WhatsApp ou pela página de contato, esclarece a demanda.',
      'A equipe informa as etapas e a disponibilidade de horários.',
    ],
  }),
  page({
    slug: 'orientacao-parental',
    title: 'Orientação parental',
    category: 'saude',
    summary: 'Suporte às famílias na compreensão do comportamento e do desenvolvimento dos filhos.',
    description: [
      'A orientação parental oferece suporte às famílias na compreensão do comportamento e do desenvolvimento dos filhos.',
      'Por meio de encontros orientados, são discutidas estratégias para lidar com desafios cotidianos, fortalecer vínculos, estabelecer rotinas e favorecer o desenvolvimento de habilidades.',
    ],
    objectives: [
      'Apoiar famílias na compreensão do comportamento e do desenvolvimento dos filhos.',
      'Discutir estratégias para desafios cotidianos.',
      'Fortalecer vínculos, rotinas e o desenvolvimento de habilidades.',
    ],
    audience: 'Mães, pais e responsáveis.',
    howItWorks: [
      'Os encontros são orientados e dedicados à compreensão do comportamento e do desenvolvimento dos filhos.',
      'A família entra em contato pelo WhatsApp ou pela página de contato.',
      'A equipe informa o formato dos encontros e a disponibilidade de horários.',
    ],
  }),
  page({
    slug: 'neurodiversidade-e-desenvolvimento-infantil',
    title: 'Neurodiversidade e desenvolvimento infantil',
    category: 'saude',
    summary:
      'Estratégias individualizadas para comunicação, autonomia, interação social, aprendizagem e participação.',
    description: [
      'Compreendemos que cada criança apresenta características, ritmos e necessidades próprias.',
      'Nossa atuação considera as particularidades do desenvolvimento e busca construir estratégias individualizadas que favoreçam a comunicação, a autonomia, a interação social, a aprendizagem e a participação nos diferentes ambientes.',
    ],
    objectives: [
      'Considerar as características, os ritmos e as necessidades de cada criança.',
      'Construir estratégias individualizadas.',
      'Favorecer a comunicação, a autonomia, a interação social, a aprendizagem e a participação nos diferentes ambientes.',
    ],
    audience: 'Crianças, com acompanhamento que considera o desenvolvimento de cada uma.',
    howItWorks: [
      'O contato inicial apresenta as necessidades da criança, pelo WhatsApp ou pela página de contato.',
      'A equipe constrói estratégias individualizadas a partir das características, do ritmo e do contexto de cada criança.',
      'Horários e formato do acompanhamento são confirmados pela equipe.',
    ],
  }),
  page({
    slug: 'atendimento-psicopedagogico',
    title: 'Psicopedagogia',
    category: 'aprendizagem',
    summary: 'Compreensão dos processos de aprendizagem e estratégias individualizadas.',
    description: [
      'A psicopedagogia busca compreender os processos de aprendizagem, identificando fatores que podem interferir no desenvolvimento das habilidades acadêmicas e na relação da pessoa com o conhecimento.',
      'O acompanhamento envolve estratégias individualizadas, respeitando as características e necessidades de cada indivíduo.',
    ],
    objectivesLabel: 'Pode contemplar',
    objectives: [
      'Dificuldades de leitura e escrita',
      'Dificuldades relacionadas à matemática',
      'Organização e estratégias de estudo',
      'Desenvolvimento de habilidades cognitivas relacionadas à aprendizagem',
      'Construção de autonomia no processo de aprender',
    ],
    audience: 'Pessoas em acompanhamento dos processos de aprendizagem, e suas famílias.',
    howItWorks: [
      'O acompanhamento parte da compreensão dos processos de aprendizagem de cada pessoa.',
      'A família ou a pessoa interessada entra em contato pelo WhatsApp ou pela página de contato.',
      'A equipe combina as estratégias e a disponibilidade de horários.',
    ],
  }),
  page({
    slug: 'avaliacao-psicopedagogica',
    title: 'Avaliação psicopedagógica',
    category: 'aprendizagem',
    summary: 'Avaliação do percurso de aprendizagem, com devolutiva combinada com a família.',
    description: [
      'A avaliação psicopedagógica observa como o estudante aprende e quais condições cercam esse percurso.',
      'Documentos, etapas e formato da devolutiva são informados pela equipe. O site não publica hipóteses diagnósticas nem modelos de laudo.',
    ],
    objectives: [
      'Entender a demanda de aprendizagem.',
      'Explicar à família como a avaliação será conduzida.',
      'Combinar a devolutiva e os encaminhamentos possíveis.',
    ],
    audience:
      'Estudantes cuja família busca compreender o percurso de aprendizagem. A indicação é conversada no contato inicial.',
    howItWorks: [
      'O contato inicial distingue avaliação e atendimento, quando essa diferença importar.',
      'A profissional apresenta as etapas antes do início.',
      'O prazo de devolutiva é informado pela equipe, porque depende de cada processo.',
    ],
  }),
  page({
    slug: 'acompanhamento-pedagogico',
    title: 'Intervenção pedagógica',
    category: 'aprendizagem',
    summary: 'Desenvolvimento de habilidades acadêmicas no nível de aprendizagem de cada criança.',
    description: [
      'A intervenção pedagógica é direcionada ao desenvolvimento e ao fortalecimento de habilidades acadêmicas, considerando o nível de aprendizagem e as necessidades educacionais de cada criança.',
      'São utilizadas atividades e estratégias planejadas para favorecer a evolução das competências escolares.',
    ],
    objectives: [
      'Desenvolver e fortalecer habilidades acadêmicas.',
      'Considerar o nível de aprendizagem e as necessidades educacionais de cada criança.',
      'Favorecer a evolução das competências escolares com atividades e estratégias planejadas.',
    ],
    audience: 'Crianças em acompanhamento do desenvolvimento de habilidades acadêmicas.',
    howItWorks: [
      'As atividades são planejadas de acordo com o nível de aprendizagem e as necessidades educacionais de cada criança.',
      'O contato é feito pelo WhatsApp ou pela página de contato.',
      'A equipe informa como o acompanhamento acontece e a disponibilidade de horários.',
    ],
  }),
  page({
    slug: 'alfabetizacao',
    title: 'Alfabetização',
    category: 'aprendizagem',
    summary: 'Construção das habilidades de leitura e escrita, no ritmo de cada criança.',
    description: [
      'A alfabetização é uma etapa fundamental do desenvolvimento.',
      'Nosso trabalho busca favorecer a construção das habilidades de leitura e escrita, respeitando o ritmo de aprendizagem e utilizando estratégias adequadas às necessidades de cada criança.',
    ],
    objectives: [
      'Favorecer a construção das habilidades de leitura e escrita.',
      'Respeitar o ritmo de aprendizagem de cada criança.',
      'Utilizar estratégias adequadas às necessidades de cada criança.',
    ],
    audience: 'Crianças em processo de alfabetização.',
    howItWorks: [
      'O trabalho favorece a leitura e a escrita com estratégias adequadas ao ritmo de cada criança.',
      'O contato é feito pelo WhatsApp ou pela página de contato.',
      'A equipe informa o formato do acompanhamento e a disponibilidade de horários.',
    ],
  }),
  page({
    slug: 'educacao-inclusiva',
    title: 'Educação inclusiva',
    category: 'aprendizagem',
    summary: 'Estratégias individualizadas, recursos de acessibilidade e práticas inclusivas.',
    description: [
      'Acreditamos que todas as pessoas devem ter oportunidades de aprendizagem e participação.',
      'Por isso, valorizamos estratégias pedagógicas individualizadas, recursos de acessibilidade e práticas inclusivas que considerem as diferentes formas de comunicação, interação e aprendizagem.',
    ],
    objectives: [
      'Favorecer oportunidades de aprendizagem e participação.',
      'Valorizar estratégias pedagógicas individualizadas e recursos de acessibilidade.',
      'Considerar as diferentes formas de comunicação, interação e aprendizagem.',
    ],
    audience: 'Pessoas que se beneficiam de práticas pedagógicas inclusivas e de recursos de acessibilidade.',
    howItWorks: [
      'As estratégias consideram as diferentes formas de comunicação, interação e aprendizagem.',
      'O contato é feito pelo WhatsApp ou pela página de contato.',
      'A equipe apresenta as possibilidades de acompanhamento e a disponibilidade de horários.',
    ],
  }),
  {
    kind: 'link',
    slug: 'contraturno-escolar',
    title: 'Contraturno escolar',
    category: 'educacao',
    summary:
      'Acompanhamento pedagógico para aprender, desenvolver habilidades e conquistar autonomia.',
    href: '/contraturno-escolar/',
  },
  {
    kind: 'link',
    slug: 'colonia-de-ferias',
    title: 'Colônia de férias',
    category: 'educacao',
    summary: 'Férias para brincar, descobrir, criar e desenvolver.',
    href: '/colonia-de-ferias/',
  },
  page({
    slug: 'supervisao-clinica-individual',
    title: 'Supervisão clínica individual',
    category: 'formacao',
    summary: 'Supervisão individual para análise de casos, estratégias e raciocínio clínico.',
    description: [supervisao, 'Modalidades: supervisão individual e supervisão em grupo. Esta página apresenta a supervisão individual.'],
    objectives: [
      'Oferecer suporte para análise de casos.',
      'Discutir estratégias de intervenção.',
      'Apoiar o planejamento de objetivos e o desenvolvimento do raciocínio clínico.',
    ],
    audience: 'Profissionais. Modalidade: supervisão individual.',
    howItWorks: [
      'A supervisão oferece suporte para análise de casos, discussão de estratégias, planejamento de objetivos e raciocínio clínico.',
      'O profissional entra em contato pelo WhatsApp ou pela página de contato.',
      'A equipe informa o formato individual e a disponibilidade.',
    ],
  }),
  page({
    slug: 'supervisao-clinica-em-grupo',
    title: 'Supervisão clínica em grupo',
    category: 'formacao',
    summary: 'Supervisão em grupo para análise de casos, estratégias e raciocínio clínico.',
    description: [supervisao, 'Modalidades: supervisão individual e supervisão em grupo. Esta página apresenta a supervisão em grupo.'],
    objectives: [
      'Oferecer suporte para análise de casos em grupo.',
      'Discutir estratégias de intervenção.',
      'Apoiar o planejamento de objetivos e o desenvolvimento do raciocínio clínico.',
    ],
    audience: 'Profissionais. Modalidade: supervisão em grupo.',
    howItWorks: [
      'A supervisão em grupo reúne profissionais para reflexão, orientação e aprimoramento da prática.',
      'O profissional entra em contato pelo WhatsApp ou pela página de contato.',
      'A equipe informa o formato do grupo e a disponibilidade.',
    ],
  }),
  page({
    slug: 'formacao-e-capacitacao',
    title: 'Cursos e capacitações',
    category: 'formacao',
    summary:
      'Formações para profissionais e estudantes aprofundarem conhecimentos e competências práticas.',
    description: [
      'Oferecemos formações voltadas a profissionais e estudantes interessados em aprofundar conhecimentos e desenvolver competências para a atuação prática.',
    ],
    objectivesLabel: 'Temas',
    objectives: temasFormacao,
    audience:
      'Profissionais e estudantes interessados em aprofundar conhecimentos e desenvolver competências para a atuação prática.',
    howItWorks: [
      'As formações são anunciadas na agenda de Cursos e eventos quando a edição está confirmada.',
      'Tema, público e condições de cada turma constam da ficha publicada.',
      'Informações também podem ser pedidas pelo WhatsApp.',
    ],
  }),
  page({
    slug: 'cursos',
    title: 'Cursos',
    category: 'formacao',
    summary: 'Cursos de formação para a atuação em saúde, educação e desenvolvimento humano.',
    description: [
      'Os cursos integram as formações do Núcleo, voltadas a profissionais e estudantes que desejam aprofundar conhecimentos e desenvolver competências para a atuação prática.',
      'Cada edição confirmada é publicada na agenda de Cursos e eventos.',
    ],
    objectivesLabel: 'Temas',
    objectives: temasFormacao,
    audience:
      'Profissionais e estudantes interessados em aprofundar conhecimentos e desenvolver competências para a atuação prática.',
    howItWorks: [
      'Acompanhe a agenda de Cursos e eventos.',
      'Nome, público, formato, data, horário e investimento constam da ficha de cada edição confirmada.',
      'A equipe pode ser consultada pelo WhatsApp.',
    ],
  }),
  page({
    slug: 'mentorias',
    title: 'Mentorias profissionais',
    category: 'formacao',
    summary: 'Orientação para o desenvolvimento de competências específicas da atuação profissional.',
    description: [
      'Experiências direcionadas ao desenvolvimento de competências específicas, com orientação e aprofundamento de temas relacionados à atuação profissional.',
    ],
    objectives: [
      'Desenvolver competências específicas da atuação profissional.',
      'Oferecer orientação e aprofundamento de temas relacionados à prática.',
    ],
    audience: 'Profissionais interessados em desenvolver competências específicas.',
    howItWorks: [
      'Cada mentoria é direcionada ao desenvolvimento de competências específicas.',
      'O interesse é apresentado pelo WhatsApp ou pela página de contato.',
      'A equipe informa formato e disponibilidade.',
    ],
  }),
  page({
    slug: 'palestras',
    title: 'Palestras',
    category: 'formacao',
    summary: 'Encontros formativos para instituições, equipes, escolas e profissionais.',
    description: [palestrasEWorkshops],
    objectives: [
      'Ampliar conhecimentos sobre saúde, educação, inclusão e desenvolvimento humano.',
      'Destinar os encontros a instituições, equipes, escolas e profissionais.',
    ],
    audience: 'Instituições, equipes, escolas e profissionais.',
    howItWorks: [
      'Os encontros são destinados a instituições, equipes, escolas e profissionais.',
      'Edições confirmadas entram na agenda de Cursos e eventos.',
      'Dúvidas podem ser enviadas pelo WhatsApp.',
    ],
  }),
  page({
    slug: 'workshops',
    title: 'Workshops',
    category: 'formacao',
    summary: 'Encontros formativos para instituições, equipes, escolas e profissionais.',
    description: [palestrasEWorkshops],
    objectives: [
      'Ampliar conhecimentos sobre saúde, educação, inclusão e desenvolvimento humano.',
      'Destinar os encontros a instituições, equipes, escolas e profissionais.',
    ],
    audience: 'Instituições, equipes, escolas e profissionais.',
    howItWorks: [
      'Os encontros são destinados a instituições, equipes, escolas e profissionais.',
      'Edições confirmadas entram na agenda de Cursos e eventos.',
      'Dúvidas podem ser enviadas pelo WhatsApp.',
    ],
  }),
];

const slugs = new Set<string>();
for (const service of services) {
  if (slugs.has(service.slug)) throw new Error(`Slug duplicado: ${service.slug}`);
  slugs.add(service.slug);
}

export const servicePages = services.filter((service): service is ServicePage => service.kind === 'page');

export function getServicePage(slug: string | undefined): ServicePage | undefined {
  return servicePages.find((service) => service.slug === slug);
}

export function serviceHref(service: Service): string {
  if (service.kind === 'link') return url(service.href);
  return url(`/especialidades/${service.slug}`);
}

export function relatedServices(slug: string): ServicePage[] {
  const current = getServicePage(slug);
  if (!current) return [];
  return servicePages.filter((service) => service.category === current.category && service.slug !== slug).slice(0, 3);
}

export const homeHighlights: { title: string; text: string; href: string }[] = [
  {
    title: 'Psicologia',
    text: 'Atendimento psicológico para crianças e adultos.',
    href: url('/especialidades#saude'),
  },
  {
    title: 'Neuropsicologia',
    text: 'Avaliação neuropsicológica.',
    href: url('/especialidades/avaliacao-neuropsicologica'),
  },
  {
    title: 'Psicopedagogia',
    text: 'Compreensão dos processos de aprendizagem e estratégias individualizadas.',
    href: url('/especialidades/atendimento-psicopedagogico'),
  },
  {
    title: 'Intervenção pedagógica',
    text: 'Desenvolvimento de habilidades acadêmicas no nível de cada criança.',
    href: url('/especialidades/acompanhamento-pedagogico'),
  },
  {
    title: 'Orientação parental',
    text: 'Suporte às famílias na compreensão do comportamento e do desenvolvimento.',
    href: url('/especialidades/orientacao-parental'),
  },
  {
    title: 'Alfabetização',
    text: 'Construção das habilidades de leitura e escrita, no ritmo de cada criança.',
    href: url('/especialidades/alfabetizacao'),
  },
  {
    title: 'Supervisão clínica',
    text: 'Supervisão individual e em grupo para profissionais.',
    href: url('/especialidades#formacao'),
  },
  {
    title: 'Formação profissional',
    text: 'Cursos, mentorias, palestras e workshops.',
    href: url('/cursos-e-eventos'),
  },
];

export function contactServiceOptions(): { value: string; label: string; category: string }[] {
  const grouped = services.map((service) => ({
    value: service.slug,
    label: service.title,
    category: categories.find((item) => item.id === service.category)?.title ?? 'Serviços',
  }));
  return [
    ...grouped,
    ...[
      { value: 'ainda-nao-sei', label: 'Ainda não defini o serviço', category: 'Outros' },
      { value: 'outro', label: 'Outro assunto', category: 'Outros' },
    ],
  ];
}
