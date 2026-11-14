export type GalleryItem = {
  id: string;
  title: string;
  image: string | null;
  alt: string | null;
};

export const spaces: GalleryItem[] = [
  { id: 'recepcao', title: 'Recepção', image: null, alt: null },
  { id: 'salas', title: 'Salas de atendimento', image: null, alt: null },
  { id: 'consultorios', title: 'Consultórios', image: null, alt: null },
  { id: 'pedagogicos', title: 'Espaços pedagógicos', image: null, alt: null },
  { id: 'aprendizagem', title: 'Ambientes de aprendizagem', image: null, alt: null },
  { id: 'instalacoes', title: 'Demais instalações', image: null, alt: null },
];
