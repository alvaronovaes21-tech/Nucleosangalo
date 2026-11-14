import { url } from '../lib/paths';

export type CategoryId = 'saude' | 'aprendizagem' | 'educacao' | 'formacao';

export const categories: { id: CategoryId; title: string; text: string }[] = [
  {
    id: 'saude',
    title: 'Saúde e desenvolvimento psicológico',
    text: 'Atendimentos e avaliação ligados ao cuidado psicológico e ao desenvolvimento.',
  },
  {
    id: 'aprendizagem',
    title: 'Aprendizagem e desenvolvimento pedagógico',
    text: 'Serviços psicopedagógicos e pedagógicos para o percurso de aprendizagem.',
  },
  {
    id: 'educacao',
    title: 'Educação e atividades complementares',
    text: 'Contraturno escolar e colônia de férias, cada um com página própria.',
  },
  {
    id: 'formacao',
    title: 'Formação e desenvolvimento profissional',
    text: 'Supervisão, capacitação e atividades formativas anunciadas quando houver edição.',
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
  audience: string;
  howItWorks: string[];
};

export type ServiceLink = ServiceBase & {
  kind: 'link';
  href: string;
};

export type Service = ServicePage | ServiceLink;

const page = (
  data: Omit<ServicePage, 'kind'>,
): ServicePage => ({ kind: 'page', ...data });

export const services: Service[] = [
  page({
    slug: 'atendimento-psicologico-infantil',
    title: 'Atendimento psicológico infantil',
    category: 'saude',
    summary: 'Acolhimento psicológico de crianças, em diálogo com a família.',
    description: [
      'O atendimento psicológico infantil faz parte da frente de saúde e desenvolvimento do Núcleo San’Galo. É um espaço de escuta da criança e de conversa com quem cuida dela.',
      'A frequência, a duração e a condução de cada processo são definidas pela profissional responsável. Esta página não publica um protocolo fechado nem uma lista de quadros clínicos.',
    ],
    objectives: [
      'Acolher a criança e a família.',
      'Compreender a demanda que motivou a busca pelo atendimento.',
      'Orientar, com a equipe, os próximos passos possíveis.',
    ],
    audience:
      'Crianças e suas famílias. A adequação do atendimento é avaliada no contato inicial. Este site não faz triagem clínica.',
    howItWorks: [
      'O contato inicial é informativo, pelo WhatsApp ou pela página de contato.',
      'A equipe explica como o atendimento acontece e o que é necessário para começar.',
      'Horários e investimento não estão publicados porque ainda serão definidos pelo Núcleo.',
    ],
  }),
  page({
    slug: 'atendimento-psicologico-adulto',
    title: 'Atendimento psicológico adulto',
    category: 'saude',
    summary: 'Atendimento psicológico para adultos que buscam um espaço de escuta e cuidado.',
    description: [
      'O atendimento psicológico adulto integra a frente de saúde e desenvolvimento do Núcleo.',
      'O processo é individual e combinado com a profissional. O site não descreve uma abordagem única, um número de sessões nem indicações clínicas específicas.',
    ],
    objectives: [
      'Oferecer um espaço de escuta ao adulto.',
      'Compreender o pedido trazido pela pessoa.',
      'Esclarecer o formato do acompanhamento antes do início.',
    ],
    audience: 'Adultos. A indicação do atendimento é conversada diretamente com a equipe.',
    howItWorks: [
      'A pessoa entra em contato pelo WhatsApp ou pela página de contato.',
      'A equipe informa disponibilidade e o modo de início do atendimento.',
      'Condições práticas que ainda não foram definidas pelo Núcleo não aparecem nesta página.',
    ],
  }),
  page({
    slug: 'avaliacao-neuropsicologica',
    title: 'Avaliação neuropsicológica',
    category: 'saude',
    summary: 'Avaliação neuropsicológica conduzida pela equipe do Núcleo.',
    description: [
      'A avaliação neuropsicológica é um dos serviços de saúde e desenvolvimento.',
      'Instrumentos, etapas, prazos e forma de devolutiva dependem da demanda e da definição da profissional. O site não promete resultado de avaliação nem descreve condições clínicas atendidas.',
    ],
    objectives: [
      'Apresentar o serviço de avaliação neuropsicológica.',
      'Esclarecer, no contato, se a avaliação é o caminho indicado.',
      'Informar etapas e prazos diretamente com a equipe.',
    ],
    audience:
      'Pessoas para as quais a equipe indicar a avaliação, após o contato inicial. Não há lista pública de condições atendidas.',
    howItWorks: [
      'O primeiro contato serve para a equipe compreender o pedido.',
      'Se a avaliação for o serviço adequado, a profissional explica as etapas.',
      'Prazos e investimento são informados nesse contato, não nesta página.',
    ],
  }),
  page({
    slug: 'orientacao-parental',
    title: 'Orientação parental',
    category: 'saude',
    summary: 'Orientação para mães, pais e responsáveis sobre desenvolvimento e convivência.',
    description: [
      'A orientação parental é um espaço para quem cuida de crianças e adolescentes e busca apoio para compreender situações do desenvolvimento, da convivência e da rotina.',
      'Não substitui o atendimento da criança ou do adulto quando a equipe entender que outro serviço é mais adequado.',
    ],
    objectives: [
      'Acolher dúvidas de mães, pais e responsáveis.',
      'Conversar sobre rotina, convivência e desenvolvimento.',
      'Indicar outros serviços do Núcleo quando fizer sentido.',
    ],
    audience:
      'Mães, pais e responsáveis. A participação de outras pessoas da família é definida com a equipe.',
    howItWorks: [
      'O contato inicial apresenta a demanda, sem envio de laudos pelo site.',
      'A equipe explica o formato dos encontros.',
      'A continuidade é combinada caso a caso.',
    ],
  }),
  page({
    slug: 'atendimento-psicopedagogico',
    title: 'Atendimento psicopedagógico',
    category: 'aprendizagem',
    summary: 'Atendimento voltado à aprendizagem e ao percurso escolar.',
    description: [
      'O atendimento psicopedagógico integra a frente de aprendizagem do Núcleo.',
      'O trabalho é definido a partir da demanda de cada estudante. Esta página não descreve um método exclusivo nem lista dificuldades de aprendizagem como condição de entrada.',
    ],
    objectives: [
      'Acolher a queixa relacionada à aprendizagem.',
      'Compreender o percurso escolar com a família.',
      'Organizar um plano de acompanhamento com a profissional.',
    ],
    audience:
      'Estudantes e suas famílias. A faixa etária atendida será informada pela equipe.',
    howItWorks: [
      'A família entra em contato e descreve, de forma breve, o motivo do pedido.',
      'A equipe indica se o atendimento psicopedagógico responde a essa demanda.',
      'Frequência e condições práticas são informadas fora deste texto.',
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
      'O prazo de devolutiva não está publicado porque depende de cada processo.',
    ],
  }),
  page({
    slug: 'acompanhamento-pedagogico',
    title: 'Acompanhamento pedagógico',
    category: 'aprendizagem',
    summary: 'Apoio pedagógico para organizar os estudos e sustentar a aprendizagem.',
    description: [
      'O acompanhamento pedagógico é um serviço de aprendizagem. O contraturno escolar, atividade complementar com página própria, não se confunde automaticamente com este atendimento.',
      'A equipe indica qual formato responde melhor a cada pedido. Horários e valores não estão publicados.',
    ],
    objectives: [
      'Apoiar a organização dos estudos.',
      'Acompanhar atividades pedagógicas conforme a necessidade do estudante.',
      'Manter diálogo com a família sobre o percurso.',
    ],
    audience: 'Estudantes que buscam apoio pedagógico. A faixa etária é informada pela equipe.',
    howItWorks: [
      'A família apresenta o pedido pelo WhatsApp ou pela página de contato.',
      'A equipe esclarece a diferença, no caso concreto, entre acompanhamento e contraturno.',
      'O início depende de disponibilidade, informada diretamente.',
    ],
  }),
  {
    kind: 'link',
    slug: 'contraturno-escolar',
    title: 'Contraturno escolar',
    category: 'educacao',
    summary: 'Período complementar à escola, com proposta pedagógica e turmas de manhã e de tarde.',
    href: '/contraturno-escolar/',
  },
  {
    kind: 'link',
    slug: 'colonia-de-ferias',
    title: 'Colônia de férias',
    category: 'educacao',
    summary: 'Programação sazonal, com atividades recreativas, educativas e artísticas.',
    href: '/colonia-de-ferias/',
  },
  page({
    slug: 'supervisao-clinica-individual',
    title: 'Supervisão clínica individual',
    category: 'formacao',
    summary: 'Supervisão clínica individual para profissionais.',
    description: [
      'A supervisão clínica individual é um espaço de formação em serviço para profissionais que desejam discutir sua prática.',
      'O Núcleo não publica, neste site, carga horária reconhecida por conselho, certificado ou valor. Essas condições, quando existirem, serão informadas pela equipe.',
    ],
    objectives: [
      'Oferecer um espaço reservado para a discussão da prática profissional.',
      'Apoiar a reflexão técnica de quem atende.',
      'Esclarecer formato e condições no contato.',
    ],
    audience:
      'Profissionais que buscam supervisão. A formação de origem exigida, se houver, será informada pela equipe e não está definida nesta página.',
    howItWorks: [
      'O profissional entra em contato e apresenta o interesse pela supervisão.',
      'A equipe explica o formato individual.',
      'Não há turma ou valor publicados enquanto o Núcleo não os definir.',
    ],
  }),
  page({
    slug: 'supervisao-clinica-em-grupo',
    title: 'Supervisão clínica em grupo',
    category: 'formacao',
    summary: 'Supervisão clínica em grupo para profissionais.',
    description: [
      'A supervisão em grupo reúne profissionais para discussão técnica da prática, em formato coletivo.',
      'Vagas, encontros e investimento não estão publicados. Não há calendário aberto nesta página.',
    ],
    objectives: [
      'Propiciar discussão da prática entre profissionais.',
      'Organizar um espaço de estudo e reflexão.',
      'Informar a composição do grupo quando houver turma.',
    ],
    audience:
      'Profissionais interessados em supervisão coletiva. O perfil de cada grupo é definido quando uma turma for aberta.',
    howItWorks: [
      'Consulte também a agenda de Cursos e eventos.',
      'Se não houver turma publicada, não há inscrição aberta.',
      'Dúvidas sobre uma futura turma podem ser enviadas pelo WhatsApp.',
    ],
  }),
  page({
    slug: 'formacao-e-capacitacao',
    title: 'Formação e capacitação de profissionais',
    category: 'formacao',
    summary: 'Formações e capacitações anunciadas quando houver turma confirmada.',
    description: [
      'Esta frente reúne cursos, palestras, workshops, mentorias e outras atividades de formação profissional.',
      'Cada edição confirmada entra na agenda de Cursos e eventos. Enquanto a agenda estiver vazia, não há data nem inscrição aberta.',
    ],
    objectives: [
      'Divulgar atividades de formação quando forem confirmadas.',
      'Apresentar público, formato e condições de cada edição.',
      'Separar a apresentação institucional do calendário.',
    ],
    audience:
      'Profissionais e pessoas interessadas nas atividades anunciadas. O público específico vem na ficha de cada edição.',
    howItWorks: [
      'Acompanhe a página de Cursos e eventos.',
      'Agenda vazia significa que não há turma com inscrição aberta.',
      'Pedidos de informação seguem pelo WhatsApp.',
    ],
  }),
  page({
    slug: 'cursos',
    title: 'Cursos',
    category: 'formacao',
    summary: 'Cursos de formação, publicados somente quando houver edição confirmada.',
    description: [
      'Cursos são atividades formativas com percurso próprio, diferentes de uma palestra avulsa ou de um workshop.',
      'Nome, descrição, público, formato, data, horário e investimento serão informados na ficha da edição. Nenhum desses dados é inventado aqui.',
    ],
    objectives: [
      'Explicar o lugar dos cursos na formação oferecida pelo Núcleo.',
      'Direcionar a pessoa à agenda atual.',
      'Receber pedidos de informação pelo WhatsApp.',
    ],
    audience: 'O público de cada curso é definido na edição, não de forma genérica nesta página.',
    howItWorks: [
      'Abra a agenda de Cursos e eventos.',
      'Na ausência de fichas publicadas, não há curso com inscrição aberta.',
      'A equipe pode ser consultada pelo WhatsApp.',
    ],
  }),
  page({
    slug: 'palestras',
    title: 'Palestras',
    category: 'formacao',
    summary: 'Palestras sobre desenvolvimento, aprendizagem e prática profissional.',
    description: [
      'Palestras são encontros de divulgação e estudo, com tema e duração próprios de cada convite.',
      'Não há palestra com data marcada neste site enquanto a agenda estiver vazia.',
    ],
    objectives: [
      'Apresentar o formato de palestra.',
      'Publicar somente eventos confirmados.',
      'Informar local ou meio, horário e inscrição na ficha da edição.',
    ],
    audience: 'O público é definido em cada palestra.',
    howItWorks: [
      'Verifique a agenda.',
      'Use o WhatsApp para perguntar sobre uma palestra ainda não publicada.',
      'Não envie dados de saúde nesse contato.',
    ],
  }),
  page({
    slug: 'workshops',
    title: 'Workshops',
    category: 'formacao',
    summary: 'Encontros práticos de curta duração, anunciados a cada edição.',
    description: [
      'Workshops são atividades pontuais, em geral mais práticas do que uma palestra.',
      'Tema, duração e condições só aparecem quando o Núcleo confirmar uma edição.',
    ],
    objectives: [
      'Reservar um formato próprio para encontros práticos.',
      'Evitar a divulgação de turmas que ainda não existem.',
      'Concentrar a inscrição na ficha do evento ou no WhatsApp.',
    ],
    audience: 'Definido em cada workshop.',
    howItWorks: [
      'A agenda reúne as edições confirmadas.',
      'Sem edição publicada, não há vagas abertas.',
      'A consulta pode ser feita pelo WhatsApp.',
    ],
  }),
  page({
    slug: 'mentorias',
    title: 'Mentorias',
    category: 'formacao',
    summary: 'Mentorias de desenvolvimento profissional, em formato a combinar.',
    description: [
      'Mentorias são acompanhamentos formativos mais próximos, individuais ou em pequeno grupo, conforme a edição.',
      'O formato não está fixado nesta página. Cada mentoria publicada trará público, encontros e condições.',
    ],
    objectives: [
      'Apresentar a mentoria como frente de formação.',
      'Combinar o formato somente quando houver uma edição real.',
      'Manter valores e datas fora do ar até a confirmação.',
    ],
    audience: 'Profissionais interessados, com o perfil detalhado em cada mentoria.',
    howItWorks: [
      'Consulte a agenda de Cursos e eventos.',
      'Se não houver mentoria listada, o contato pelo WhatsApp é apenas informativo.',
      'A equipe responde sobre a possibilidade de uma próxima edição.',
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
    text: 'Atendimento psicológico infantil e adulto.',
    href: url('/especialidades#saude'),
  },
  {
    title: 'Neuropsicologia',
    text: 'Avaliação neuropsicológica.',
    href: url('/especialidades/avaliacao-neuropsicologica'),
  },
  {
    title: 'Psicopedagogia',
    text: 'Atendimento e avaliação psicopedagógica.',
    href: url('/especialidades#aprendizagem'),
  },
  {
    title: 'Pedagogia',
    text: 'Acompanhamento do desenvolvimento pedagógico e da aprendizagem.',
    href: url('/especialidades#aprendizagem'),
  },
  {
    title: 'Orientação parental',
    text: 'Espaço de orientação para mães, pais e responsáveis.',
    href: url('/especialidades/orientacao-parental'),
  },
  {
    title: 'Acompanhamento pedagógico',
    text: 'Apoio para organizar e sustentar os estudos.',
    href: url('/especialidades/acompanhamento-pedagogico'),
  },
  {
    title: 'Supervisão clínica',
    text: 'Supervisão individual e em grupo para profissionais.',
    href: url('/especialidades#formacao'),
  },
  {
    title: 'Formação profissional',
    text: 'Cursos, palestras, workshops e mentorias.',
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
