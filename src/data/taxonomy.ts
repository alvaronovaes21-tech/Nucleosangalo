export const articleCategories = [
  'Desenvolvimento infantil',
  'Neurodiversidade',
  'Aprendizagem',
  'Comportamento',
  'Parentalidade',
  'Saúde mental',
] as const;

export const eventFormats = [
  'Curso',
  'Palestra',
  'Workshop',
  'Mentoria',
  'Capacitação',
  'Formação',
] as const;

export type ArticleCategory = (typeof articleCategories)[number];
export type EventFormat = (typeof eventFormats)[number];
