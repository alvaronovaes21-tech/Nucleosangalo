# Núcleo San’Galo de Desenvolvimento

Site institucional em Astro, com uma página por assunto e conteúdo editável em arquivos.

## Começar

```bash
npm install
npm run dev
```

O site abre em `http://localhost:4321/`.

```bash
npm test
npm run build
npm run preview
```

## Antes de publicar

O domínio configurado é `nucleosangalo.com.br`, nos arquivos `CNAME` e `public/CNAME`. O build usa `https://nucleosangalo.com.br/` e o workflow `.github/workflows/deploy.yml` publica a branch `main` no GitHub Pages.

O Astro copia `public/CNAME` para a pasta publicada. `SITE_URL` só é necessário para substituir esse domínio.

O passo a passo de conteúdo, fotografias, formulário, painel futuro e segurança está em `docs/operacao-e-seguranca.md`.
