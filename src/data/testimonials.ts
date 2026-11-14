/**
 * Depoimentos só entram neste array com autorização expressa.
 * O tipo impede publicar um item marcado como não autorizado.
 */
export type Testimonial = {
  id: string;
  quote: string;
  author: string;
  detail: string | null;
  authorized: true;
};

export const testimonials: Testimonial[] = [];
