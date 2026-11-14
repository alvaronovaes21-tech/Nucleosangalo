/**
 * Somente dados informados pelo Núcleo. Campos sem conteúdo ficam nulos.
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

export const team: TeamMember[] = [
  {
    id: 'tamara',
    name: 'Tâmara San’Galo',
    nameNote: null,
    role: 'Psicóloga e pedagoga',
    blurb:
      'Psicóloga e pedagoga, com pós-graduação em neuropsicologia, psicopedagogia e análise do comportamento. Atua com desenvolvimento infantil, neurodiversidade, avaliação e intervenção.',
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
    experience: null,
    areas: ['Desenvolvimento infantil', 'Neurodiversidade', 'Avaliação', 'Intervenção'],
    approach: null,
    bio: null,
  },
  {
    id: 'raquel',
    name: 'Raquel',
    nameNote: 'Nome completo a incluir',
    role: 'Profissional responsável',
    blurb:
      'Profissional responsável pelo Núcleo. Formação, registro e apresentação serão publicados quando forem fornecidos.',
    photo: null,
    photoAlt: null,
    formations: [],
    registration: null,
    experience: null,
    areas: [],
    approach: null,
    bio: null,
  },
  {
    id: 'dart',
    name: 'Dart',
    nameNote: 'Nome completo a incluir',
    role: 'Profissional responsável',
    blurb:
      'Profissional responsável pelo Núcleo. Formação, registro e apresentação serão publicados quando forem fornecidos.',
    photo: null,
    photoAlt: null,
    formations: [],
    registration: null,
    experience: null,
    areas: [],
    approach: null,
    bio: null,
  },
];
