export const navigation = [
  { href: '/', label: 'Início' },
  { href: '/quem-somos/', label: 'Quem somos' },
  { href: '/equipe/', label: 'Equipe' },
  { href: '/especialidades/', label: 'Especialidades' },
  { href: '/contraturno-escolar/', label: 'Contraturno' },
  { href: '/colonia-de-ferias/', label: 'Colônia de férias' },
  { href: '/estrutura/', label: 'Estrutura' },
  { href: '/conteudos/', label: 'Conteúdos' },
  { href: '/contato/', label: 'Contato' },
] as const;

/** O menu principal fica mais curto. Cursos continua no rodapé e na própria página. */
export const footerNavigation = [
  ...navigation.slice(0, 8),
  { href: '/cursos-e-eventos/', label: 'Cursos e eventos' },
  navigation[8],
] as const;
