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

export function isActive(currentPathname: string, href: string): boolean {
  const current = normalizePath(currentPathname);
  const target = normalizePath(href);
  if (target === '/') return current === '/';
  return current === target || current.startsWith(target);
}

/** Garante barra final antes de um eventual hash. */
export function url(path: string): string {
  const hashIndex = path.indexOf('#');
  const hash = hashIndex >= 0 ? path.slice(hashIndex) : '';
  let pathname = hashIndex >= 0 ? path.slice(0, hashIndex) : path;
  if (pathname === '' || pathname === '/') return `/${hash}`;
  if (!pathname.endsWith('/')) pathname += '/';
  return `${pathname}${hash}`;
}
