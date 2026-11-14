import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const dist = 'dist';
const failures = [];
const warnings = [];

function walk(dir, acc = []) {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) walk(path, acc);
    else acc.push(path);
  }
  return acc;
}

function note(list, message) {
  if (!list.includes(message)) list.push(message);
}

if (!existsSync(dist)) {
  console.error('[nucleo-sangalo] Pasta dist/ ausente.');
  process.exit(1);
}

if (existsSync('CNAME') && existsSync('public/CNAME')) {
  if (!readFileSync('CNAME').equals(readFileSync('public/CNAME'))) {
    note(failures, 'CNAME e public/CNAME estão diferentes.');
  }
}

const sourceCname = 'public/CNAME';
const publishedCname = join(dist, 'CNAME');
if (!existsSync(sourceCname)) {
  if (existsSync(publishedCname)) {
    note(failures, 'dist/CNAME existe sem public/CNAME.');
  } else {
    console.log('[nucleo-sangalo] Nenhum public/CNAME. Nenhum domínio próprio para copiar.');
  }
} else {
  const expected = readFileSync(sourceCname);
  if (!existsSync(publishedCname) || !readFileSync(publishedCname).equals(expected)) {
    note(failures, 'public/CNAME não foi copiado igual para dist/CNAME.');
  } else {
    console.log('[nucleo-sangalo] CNAME copiado para dist/CNAME.');
  }
}

if (!existsSync(join(dist, '_headers'))) {
  note(failures, 'public/_headers não foi copiado para dist/.');
}
if (!existsSync(join(dist, 'index.html'))) note(failures, 'dist/index.html ausente.');
if (!existsSync(join(dist, '404.html'))) {
  note(failures, 'dist/404.html ausente. O GitHub Pages procura esse arquivo na raiz publicada.');
}

const indexHtml = existsSync(join(dist, 'index.html')) ? readFileSync(join(dist, 'index.html'), 'utf8') : '';
const assetMatch = indexHtml.match(/(?:href|src)="([^"]*\/_astro\/[^"]+)"/);
if (!assetMatch) note(failures, 'dist/index.html não referencia CSS ou JavaScript de /_astro/.');
const prefix = assetMatch ? assetMatch[1].slice(0, assetMatch[1].indexOf('_astro/')) : '/';
console.log(`[nucleo-sangalo] Prefixo dos arquivos publicados: ${prefix}`);

const files = walk(dist);
const textFiles = files.filter((file) => /\.(html|css|js|txt|xml|svg)$/i.test(file));
const rootAttr = /(?:href|src|poster)\s*=\s*(["'])(\/(?!\/)[^"']*)\1/g;
const cssUrl = /url\(\s*(["']?)(\/(?!\/)[^"')]+)\1\s*\)/g;

function publishedFile(urlPath) {
  const clean = urlPath.split('?')[0]?.split('#')[0] ?? urlPath;
  if (prefix !== '/' && !clean.startsWith(prefix)) return null;
  const rest = prefix === '/' ? clean.replace(/^\//, '') : clean.slice(prefix.length);
  if (rest === '' || rest.endsWith('/')) return join(dist, rest, 'index.html');
  return join(dist, rest);
}

for (const file of textFiles) {
  const text = readFileSync(file, 'utf8');
  const rel = relative(dist, file).replaceAll('\\', '/');
  if (text.includes('localhost')) note(failures, `${rel} contém localhost.`);

  const values = [];
  if (prefix !== '/') {
    for (const match of text.matchAll(rootAttr)) values.push(match[2]);
    if (file.endsWith('.css')) {
      for (const match of text.matchAll(cssUrl)) values.push(match[2]);
    }
  }

  for (const value of values) {
    if (!value.startsWith(prefix)) {
      note(failures, `${rel} usa ${value} sem o prefixo ${prefix}`);
      continue;
    }
    const target = publishedFile(value);
    if (!target) continue;
    const page = value.split('?')[0].split('#')[0].endsWith('/');
    if (!existsSync(target)) {
      const message = `${rel} aponta para ${value}, e ${relative(dist, target).replaceAll('\\', '/')} não existe.`;
      if (page || value.includes('/_astro/')) note(failures, message);
      else note(warnings, message);
    }
  }
}

const robotsPath = join(dist, 'robots.txt');
if (!existsSync(robotsPath)) {
  note(failures, 'dist/robots.txt ausente.');
} else {
  const robots = readFileSync(robotsPath, 'utf8');
  const sitemapLine = robots.match(/^Sitemap:\s*(\S+)/m);
  if (!sitemapLine) {
    note(failures, 'robots.txt não indica o sitemap.');
  } else {
    let sitemapPath = '';
    try {
      sitemapPath = new URL(sitemapLine[1]).pathname;
    } catch {
      note(failures, `Sitemap inválido em robots.txt: ${sitemapLine[1]}`);
    }
    if (sitemapPath) {
      if (prefix !== '/' && !sitemapPath.startsWith(prefix)) {
        note(failures, `Sitemap fora da base publicada: ${sitemapLine[1]}`);
      }
      const sitemapFile = publishedFile(sitemapPath);
      if (!sitemapFile || !existsSync(sitemapFile)) {
        note(failures, `O sitemap indicado em robots.txt não está em dist: ${sitemapLine[1]}`);
      }
    }
  }
}

for (const file of files.filter((item) => item.endsWith('.xml'))) {
  const text = readFileSync(file, 'utf8');
  const rel = relative(dist, file).replaceAll('\\', '/');
  for (const match of text.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const loc = match[1];
    if (!loc.startsWith('https://')) note(failures, `${rel} tem endereço sem https: ${loc}`);
    if (prefix !== '/' && !loc.includes(prefix)) note(failures, `${rel} tem endereço sem ${prefix}: ${loc}`);
  }
}

for (const warning of warnings) console.warn(`[nucleo-sangalo] Aviso: ${warning}`);
if (failures.length > 0) {
  for (const failure of failures) console.error(`[nucleo-sangalo] ${failure}`);
  process.exit(1);
}

console.log('[nucleo-sangalo] Build estático conferido para o GitHub Pages.');
