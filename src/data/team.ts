/**
 * Textos e perfis informados pelo Núcleo.
 * Fotos: caminho local em /images/equipe/ e texto alternativo real.
 */
export type TeamMember = {
  id: string;
  name: string;
  nameNote: string | null;
  role: string;
  blurb: string;
  photo: string | null;
  photoAlt: string | null;
  formations: { label: string; items: string[] }[];
  registration: string | null;
  experience: string | null;
  areas: string[];
  approach: string | null;
  bio: string | null;
};

export const teamSection = {
  subtitle: 'Profissionais diferentes, um propósito em comum.',
  intro: [
    'Nosso trabalho é construído a partir da integração de conhecimentos e experiências profissionais.',
    'Acreditamos que o desenvolvimento humano exige um olhar atento às diferentes dimensões da vida. Por isso, reunimos profissionais com formações complementares, que compartilham o compromisso com a qualidade técnica, a ética e o cuidado individualizado.',
  ],
  closingTitle: 'Nosso compromisso',
  closing:
    'Mais do que reunir diferentes especialidades, buscamos construir um trabalho pautado na responsabilidade, no respeito e na compreensão de que cada pessoa tem seu próprio percurso de desenvolvimento. É essa integração de conhecimentos que fortalece nossa proposta de cuidado.',
};

export const team: TeamMember[] = [
  {
    id: 'tamara',
    name: 'Tâmara San’Galo',
    nameNote: null,
    role: 'Psicóloga | Pedagoga | Neuropsicóloga',
    blurb:
      'Psicóloga desde 2017 e pedagoga, com pós-graduações em Neuropsicologia, Psicopedagogia e Análise do Comportamento.',
    photo: null,
    photoAlt: null,
    formations: [
      { label: 'Formação', items: ['Psicologia', 'Pedagogia'] },
      {
        label: 'Pós-graduações',
        items: ['Neuropsicologia', 'Psicopedagogia', 'Análise do Comportamento'],
      },
    ],
    registration: null,
    experience:
      'Psicóloga desde 2017, com experiência no acompanhamento de crianças e pessoas neurodivergentes, nas interfaces entre saúde, comportamento, desenvolvimento e aprendizagem.',
    areas: [
      'Psicologia infantil e atendimento psicológico adulto',
      'Avaliação neuropsicológica',
      'Orientação parental',
      'Intervenção comportamental',
      'Acompanhamento do desenvolvimento infantil',
      'Supervisão clínica',
      'Formação e capacitação profissional',
    ],
    approach:
      'Avaliação, intervenção, acompanhamento e orientação, considerando as necessidades individuais e as potencialidades de cada pessoa.',
    bio: 'Psicóloga desde 2017 e pedagoga, com pós-graduações em Neuropsicologia, Psicopedagogia e Análise do Comportamento. Possui experiência no acompanhamento de crianças e pessoas neurodivergentes, com atuação nas interfaces entre saúde, comportamento, desenvolvimento e aprendizagem. Sua prática profissional envolve avaliação, intervenção, acompanhamento e orientação, considerando as necessidades individuais e as potencialidades de cada pessoa.',
  },
  {
    id: 'raquel',
    name: 'Raquel Gomes',
    nameNote: null,
    role: 'Pedagoga | Psicopedagoga',
    blurb:
      'Pedagoga, pós-graduada em Psicopedagogia Clínica e Institucional, com formação complementar em Ludopedagogia.',
    photo: null,
    photoAlt: null,
    formations: [
      { label: 'Formação', items: ['Pedagogia'] },
      { label: 'Pós-graduações', items: ['Psicopedagogia Clínica e Institucional'] },
      {
        label: 'Formação complementar',
        items: [
          'Ludopedagogia',
          'Comunicação Aumentativa e Alternativa (CAA)',
          'ABA na prática',
          'Manejo do comportamento',
          'Acompanhamento terapêutico',
        ],
      },
    ],
    registration: null,
    experience:
      'Atuação direcionada à aprendizagem e ao desenvolvimento infantil, com estratégias que respeitam as particularidades de cada criança e favorecem a construção de habilidades.',
    areas: [
      'Intervenção pedagógica',
      'Intervenção psicopedagógica',
      'Desenvolvimento infantil',
      'Habilidades de aprendizagem',
      'Estratégias pedagógicas individualizadas',
      'Acompanhamento do processo de aprendizagem',
    ],
    approach:
      'Estratégias que respeitam as particularidades de cada criança e favorecem a construção de habilidades.',
    bio: 'Pedagoga, pós-graduada em Psicopedagogia Clínica e Institucional, com formação complementar em Ludopedagogia. Possui cursos de aperfeiçoamento em Comunicação Aumentativa e Alternativa (CAA), ABA na prática, manejo do comportamento e acompanhamento terapêutico. Sua atuação é direcionada à aprendizagem e ao desenvolvimento infantil, com estratégias que respeitam as particularidades de cada criança e favorecem a construção de habilidades.',
  },
  {
    id: 'dart',
    name: 'Dart Sangalo',
    nameNote: null,
    role: 'Pedagoga | Especialista em Alfabetização e Educação Inclusiva',
    blurb:
      'Pedagoga, com formação em Coordenação Pedagógica, especialização em alfabetização e alfabetização de pessoas com deficiência e pós-graduação em Psicopedagogia.',
    photo: null,
    photoAlt: null,
    formations: [
      { label: 'Formação', items: ['Pedagogia', 'Coordenação Pedagógica'] },
      {
        label: 'Especialização',
        items: ['Alfabetização', 'Alfabetização de pessoas com deficiência'],
      },
      { label: 'Pós-graduações', items: ['Psicopedagogia'] },
      { label: 'Formação complementar', items: ['Aplicadora ABA', 'Aplicadora PODD'] },
    ],
    registration: null,
    experience:
      'Atuação em alfabetização e no desenvolvimento de habilidades cognitivas, sociais, emocionais e acadêmicas, com orientação e capacitação de profissionais para práticas pedagógicas inclusivas.',
    areas: [
      'Alfabetização',
      'Alfabetização de pessoas com deficiência',
      'Intervenção psicopedagógica',
      'Práticas pedagógicas inclusivas',
      'Desenvolvimento de habilidades cognitivas, sociais e acadêmicas',
      'Comunicação e recursos de apoio',
      'Orientação e capacitação profissional',
    ],
    approach:
      'Alfabetização e desenvolvimento de habilidades cognitivas, sociais, emocionais e acadêmicas, considerando as necessidades e potencialidades individuais.',
    bio: 'Pedagoga, com formação em Coordenação Pedagógica, especialização em alfabetização e alfabetização de pessoas com deficiência e pós-graduação em Psicopedagogia. Possui formação como aplicadora ABA e aplicadora PODD, com conhecimentos voltados à comunicação, ao desenvolvimento de habilidades e às práticas inclusivas. Sua atuação contempla a alfabetização e o desenvolvimento de habilidades cognitivas, sociais, emocionais e acadêmicas, considerando as necessidades e potencialidades individuais. Também atua na orientação e capacitação de profissionais, contribuindo para o fortalecimento de práticas pedagógicas inclusivas.',
  },
];
