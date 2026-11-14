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
  programacao: [] as string[],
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
  'A Colônia de Férias do Núcleo San’Galo é uma programação sazonal, com atividades recreativas, educativas e artísticas.',
  'Cada edição tem tema, datas, horários e condições de inscrição próprios. Esses dados são publicados nesta página somente quando a equipe os confirma. Não há datas nem valores fictícios.',
];
