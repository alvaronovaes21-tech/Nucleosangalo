import { site } from '../data/site';

export function whatsappLink(message: string): string {
  const url = new URL(site.whatsappUrl);
  url.searchParams.set('text', message);
  return url.toString();
}

export const messages = {
  header: 'Olá, gostaria de falar com o Núcleo San’Galo de Desenvolvimento.',
  contact: 'Olá, gostaria de entrar em contato com o Núcleo San’Galo de Desenvolvimento.',
  services: 'Olá, gostaria de conhecer os serviços do Núcleo San’Galo de Desenvolvimento.',
  contraturno: 'Olá, quero conhecer o contraturno escolar do Núcleo San’Galo de Desenvolvimento.',
  colonia:
    'Olá, gostaria de informações sobre a inscrição na colônia de férias do Núcleo San’Galo de Desenvolvimento.',
  cursos: 'Olá, gostaria de informações sobre cursos e eventos do Núcleo San’Galo de Desenvolvimento.',
  service(title: string): string {
    return `Olá, gostaria de informações sobre ${title} no Núcleo San’Galo de Desenvolvimento.`;
  },
};
