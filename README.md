# Núcleo San’Galo de Desenvolvimento

Site institucional em Astro, com uma página por assunto e conteúdo editável em arquivos.

## Começar

```bash
npm install
npm run dev
```

O site abre em `http://localhost:4321/Nucleosangalo/`.

```bash
npm test
npm run build
npm run preview
```

## Antes de publicar

O build estático usa `https://alvaronovaes21-tech.github.io/Nucleosangalo/`. O workflow `.github/workflows/deploy.yml` publica a branch `main` no GitHub Pages.

Não há domínio próprio no repositório. Quando existir, defina `SITE_URL` com o endereço HTTPS, sem barra no final, e crie `public/CNAME` só com o domínio, sem `https://`. O Astro copia esse arquivo para a pasta publicada e a base volta a ser `/`.

O passo a passo de conteúdo, fotografias, formulário, painel futuro e segurança está em `docs/operacao-e-seguranca.md`.
