/** Normaliza caminhos para a comparação do menu e para URLs canônicas. */
export function normalizePath(pathname: string): string {
  let path = pathname.split('?')[0]?.split('#')[0] ?? '/';
  if (path.endsWith('/index.html')) {
    path = path.slice(0, -'index.html'.length);
  } else if (path.endsWith('.html')) {
    path = `${path.slice(0, -'.html'.length)}/`;
  }
  if (path === '') path = '/';
  if (path !== '/' && !path.endsWith('/')) path += '/';
  return path;
}

/** Prefixo de publicação. Nos testes em Node, sem Vite, permanece `/`. */
function basePrefix(): string {
  const env = import.meta.env;
  const raw = env && typeof env.BASE_URL === 'string' ? env.BASE_URL : '/';
  if (raw === '' || raw === '/') return '/';
  return raw.endsWith('/') ? raw : `${raw}/`;
}

/** Caminho de arquivo em `public/`, sem acrescentar barra final. */
export function asset(path: string): string {
  if (!path.startsWith('/') || path.startsWith('//')) return path;
  const base = basePrefix();
  if (base === '/') return path;
  if (path.startsWith(base) || path === base.slice(0, -1)) return path;
  return `${base}${path.slice(1)}`;
}

function withoutBase(pathname: string): string {
  const base = basePrefix();
  if (base === '/') return pathname;
  if (pathname === base || pathname === base.slice(0, -1)) return '/';
  if (pathname.startsWith(base)) return normalizePath(`/${pathname.slice(base.length)}`);
  return pathname;
}

export function isActive(currentPathname: string, href: string): boolean {
  const current = withoutBase(normalizePath(currentPathname));
  const target = withoutBase(normalizePath(href));
  if (target === '/') return current === '/';
  return current === target || current.startsWith(target);
}

/** Garante barra final antes de um eventual hash e aplica a base de publicação. */
export function url(path: string): string {
  const hashIndex = path.indexOf('#');
  const hash = hashIndex >= 0 ? path.slice(hashIndex) : '';
  let pathname = hashIndex >= 0 ? path.slice(0, hashIndex) : path;
  if (pathname === '' || pathname === '/') pathname = '/';
  else if (!pathname.endsWith('/')) pathname += '/';
  return `${asset(pathname)}${hash}`;
}
