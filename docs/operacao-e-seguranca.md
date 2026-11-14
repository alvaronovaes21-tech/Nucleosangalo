# Operação, conteúdo e segurança

Este documento descreve como atualizar o site do Núcleo San’Galo de Desenvolvimento e o que precisa existir antes da publicação definitiva. Não há painel administrativo: senha fixa não foi criada, e nenhuma credencial fica no código.

## Onde editar

Altere apenas informações confirmadas. Deixe `null`, lista vazia ou `draft: true` quando o dado ainda não existir.

| Assunto | Arquivo |
| --- | --- |
| Nome, WhatsApp, mapa, logo, e-mail, Instagram, endereço, foto do banner | `src/data/site.ts` |
| História, missão, visão, valores, propósito e textos de atuação | `src/data/institucional.ts` |
| Equipe | `src/data/team.ts` |
| Serviços | `src/data/services.ts` |
| Contraturno | `src/data/contraturno.ts` |
| Colônia de férias | `src/data/colonia.ts` |
| Ambientes | `src/data/estrutura.ts` |
| Depoimentos autorizados | `src/data/testimonials.ts` |
| Perguntas frequentes | `src/data/faq.ts` |
| Artigos | `src/content/artigos/*.md` |
| Cursos e eventos | `src/content/eventos/*.md` |

O menu fica em `src/data/navigation.ts`. As mensagens iniciais do WhatsApp ficam em `src/lib/whatsapp.ts`.

## Fotografias e logotipo

Coloque arquivos reais em:

- `public/images/logo.svg` ou `.webp`
- `public/images/equipe/`
- `public/images/estrutura/`
- `public/images/atividades/`
- `public/images/conteudos/`

Depois aponte o caminho local no dado correspondente, por exemplo `logo: '/images/logo.svg'`. Use nomes simples, sem espaços. Toda foto publicada precisa de texto alternativo descrevendo a imagem real.

Se o arquivo do logotipo já trouxer o nome por extenso, defina `logoIncludesWordmark: true`.

Não use fotografia de outro lugar como se fosse do Núcleo. Enquanto o arquivo não existir, o site mostra um espaço reservado.

Para imagens grandes, prefira WebP com largura máxima de 1600 px. O componente só publica caminho local e descrição preenchida.

## Artigos

Crie um arquivo `.md` em `src/content/artigos/`. O padrão `draft` é `true`: o texto não entra no ar até alguém mudar para `false` depois da revisão profissional.

O arquivo `modelo-interno.md` é só um exemplo de formato. Mantenha `draft: true` ou apague-o quando houver um artigo real. Ele não deve ser publicado.

```yaml
---
title: "Título revisado pela equipe"
description: "Resumo em até 220 caracteres, sem promessa clínica."
pubDate: 2026-11-13
category: "Aprendizagem"
draft: true
cover: "/images/conteudos/capa.webp"
coverAlt: "Descrição real da capa"
---
```

Comece o texto em título de nível 2. Não publique orientação clínica sem revisão das profissionais. Categorias aceitas: Desenvolvimento infantil, Neurodiversidade, Aprendizagem, Comportamento, Parentalidade, Saúde mental.

## Cursos e eventos

Crie um arquivo `.md` em `src/content/eventos/`, também com `draft: true` até a edição estar confirmada. `modelo-interno.md` segue a mesma regra: é um modelo e não representa um evento real.

```yaml
---
title: "Nome real da edição"
description: "Descrição curta para mecanismos de busca."
summary: "Resumo que aparece no card."
audience: "Público desta edição"
format: "Workshop"
dateLabel: "12 de julho de 2027"
timeLabel: "9h às 12h"
investment: "Valor confirmado"
extra: "Informação adicional confirmada"
registrationUrl: "https://endereco-seguro-da-inscricao"
draft: true
---

Texto descritivo da edição.
```

Formatos aceitos: Curso, Palestra, Workshop, Mentoria, Capacitação, Formação. O link de inscrição precisa começar com `https://`. Se não houver link, a página oferece o WhatsApp.

Não invente data, horário ou valor. Se o campo ficar de fora, a página mostra “A confirmar”.

## Depoimentos

O tipo dos depoimentos só aceita item com `authorized: true`. Sem autorização expressa, o depoimento não entra no arquivo.

## Formulário

A interface está em `/contato/`. Ela valida os campos no navegador e **não envia, não grava e não registra** os dados. A função prevista para o futuro endpoint está em `src/server/receive-contact.ts`: mesmo um contato válido recebe o status `unavailable`.

Não ligue o formulário a um banco, planilha ou serviço externo sem configuração e autorização. Quando isso for feito, o endpoint precisa:

1. rodar só em HTTPS;
2. repetir a validação de `src/lib/contact-validation.ts` no servidor;
3. rejeitar HTML, serviço fora da lista e o campo oculto de robô;
4. usar consulta parametrizada se houver banco, nunca concatenar texto em SQL;
5. gravar só os campos previstos, sem dados de saúde;
6. exigir token CSRF e cookie `Secure`, `HttpOnly` e `SameSite`;
7. limitar tentativas por IP e por telefone, em janela de tempo;
8. restringir a leitura dos contatos a pessoas autenticadas;
9. não escrever nome, telefone ou mensagem em log;
10. definir prazo de retenção e rotina de exclusão;
11. responder erro genérico, sem devolver o conteúdo enviado.

Enquanto isso, o botão de WhatsApp é o único canal ativo. O número usado é exatamente `https://wa.me/557199917090`. A localização usa exatamente `https://maps.app.goo.gl/qU2beiFKcEQeUybs7`.

## Painel futuro

O painel não foi construído porque não há serviço de autenticação autorizado. Quando houver, a administração deve:

- autenticar no servidor, com senha armazenada só como hash forte (argon2id);
- usar sessão em cookie `HttpOnly`, `Secure` e `SameSite`;
- não colocar senha, token ou chave no repositório nem no JavaScript público;
- separar pelo menos o papel de quem edita conteúdo e o de quem lê contatos;
- registrar auditoria sem copiar o corpo das mensagens;
- limitar tentativas de login.

Até lá, a atualização é feita nos arquivos desta pasta e publicada em um novo build.

## Medidas já presentes

- Páginas estáticas, sem banco e sem chave secreta.
- Conteúdo Markdown é renderizado pelo processador padrão, que descarta HTML cru. Não escreva `<script>` nem HTML no artigo; use a sintaxe Markdown.
- Imagens e links de inscrição só são publicados se o caminho ou o endereço forem seguros.
- Política de segurança de conteúdo gerada no build.
- Cabeçalhos sugeridos em `public/_headers` para hospedagem compatível: `nosniff`, referrer, anti-frame, permissões e HSTS.
- Formulário com `method="dialog"`, sem ação de rede, e validação que não ecoa os dados.
- Política de Privacidade em `/politica-de-privacidade/`, alinhada ao funcionamento atual e pendente de revisão jurídica.

## O que falta antes do ar

1. No GitHub Pages, o endereço padrão é `https://alvaronovaes21-tech.github.io/Nucleosangalo/` enquanto `SITE_URL` estiver vazio. Domínio próprio: `SITE_URL` em HTTPS, arquivo `public/CNAME` e DNS; depois um novo build.
2. Certificado HTTPS e redirecionamento de HTTP para HTTPS no provedor.
3. Confirmar os cabeçalhos de segurança no provedor escolhido. O GitHub Pages não aplica `public/_headers`; a política de conteúdo inserida no HTML continua valendo.
4. Backup automático da hospedagem e de futuras bases de contato.
5. Revisão jurídica da Política de Privacidade.
6. E-mail do encarregado, CNPJ, razão social e endereço, se forem publicar esses dados.
7. Logotipo, fotografias, biografias, registros profissionais e textos oficiais.
8. Backend do formulário, se o Núcleo decidir recebê-lo. Não ative o envio antes dos controles da seção “Formulário”.
9. Trocar a imagem provisória `public/og.png`, se quiserem uma arte oficial de compartilhamento. Ela não é o logotipo.

## O que não fazer

- Não publicar artigo clínico sem revisão.
- Não preencher CRP, currículo, preço, horário ou história com suposição.
- Não colocar depoimento sem autorização.
- Não usar `target="_blank"` em link interno.
- Não gravar dados de família no navegador nem em log.
