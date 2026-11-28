# Portfólio de Lucas Martins

Site de portfólio estático e multilíngue (Español · Português · English), feito com **React + Vite + TypeScript**, pronto para o **GitHub Pages**.
Todo o conteúdo (textos, projetos, links, idiomas) fica em arquivos **JSON** na pasta `src/content/`. Para atualizar o site não é preciso mexer no código.

> Estado: **versão para revisão. Nada foi publicado.**

## Índice
1. [Executar localmente](#1-executar-localmente)
2. [Publicar no GitHub Pages](#2-publicar-no-github-pages)
3. [Atualizar textos](#3-atualizar-textos)
4. [Alterar imagens](#4-alterar-imagens)
5. [Adicionar novos projetos](#5-adicionar-novos-projetos)
6. [Editar links](#6-editar-links)
7. [Atualizar traduções](#7-atualizar-traduções)
8. [Publicar novas versões](#8-publicar-novas-versões)
9. [Substituir o currículo em PDF](#9-substituir-o-currículo-em-pdf)
10. [Domínio personalizado (futuro)](#10-domínio-personalizado-futuro)
11. [Privacidade, indexação e segurança](#11-privacidade-indexação-e-segurança)
12. [Estrutura do projeto](#12-estrutura-do-projeto)

---

## 1. Executar localmente
Requisitos: **Node.js 20+** e **pnpm** (`npm i -g pnpm`).

```powershell
pnpm install
pnpm dev          # http://localhost:5173 (atualiza ao salvar)
pnpm build        # verifica os tipos e gera a pasta dist/
pnpm preview      # abre o build de produção em http://localhost:4173
```

## 2. Publicar no GitHub Pages
1. Crie um repositório no GitHub (por exemplo `portfolio`) e envie este projeto:
   ```powershell
   git init
   git add .
   git commit -m "Portfólio: primeira versão"
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/portfolio-web.git
   git push -u origin main
   ```
2. No GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. O workflow `.github/workflows/deploy.yml` roda a cada `push` na `main` e publica em
   `https://SEU-USUARIO.github.io/portfolio-web/`.
4. Se o repositório se chamar `SEU-USUARIO.github.io`, o site fica na raiz: em `deploy.yml`, troque `VITE_BASE` por `/`.

O site usa rotas com `#` (por exemplo `#/p/dubqia`), por isso não depende de configuração de servidor e não dá erro 404 ao recarregar.

**Imagens de compartilhamento (LinkedIn, InfoJobs):** depois de saber o endereço final, confirme `VITE_SITE_URL` (o workflow já o calcula; para builds locais, edite `.env.production`).
As imagens estão em `public/images/share/` (`og-image.png` 1200×630 e `og-square.png` 1200×1200) e não contêm telefone nem endereço.

## 3. Atualizar textos
Edite os arquivos de `src/content/` (cada texto tem as chaves `es`, `pt` e `en`):

| Arquivo | O que controla |
|---|---|
| `profile.json` | nome, título, cidade, foto, frase de apresentação, "Sobre mim", tempo de experiência, idiomas, caminhos dos CVs, e-mail |
| `experience.json` | experiência profissional (empresa, cargo, período, tarefas, tecnologias) |
| `education.json` | formação; `future` está pronto para cursos/certificações/mestrado (aparece como **planejado**) |
| `skills.json` | habilidades por categoria (`professional`, `learning`, `ownProject`) |
| `projects.json` | todos os projetos e as categorias do filtro |
| `socialLinks.json` | e-mail, LinkedIn, GitHub, site do DubQIA e outros |
| `themeSettings.json` | temas, cores de destaque e idioma/tema padrão |
| `ui.json` | textos da interface: menus, botões, rodapé |

**Tempo de experiência:** altere `experienceDuration` em `profile.json` (e `period` em `experience.json`).

## 4. Alterar imagens
- **Foto profissional:** coloque o arquivo em `public/images/` (por exemplo `public/images/foto.jpg`) e preencha `"photo": "images/foto.jpg"` em `profile.json`. Sem foto, aparece um avatar com as iniciais.
- **Capturas de projetos:** guarde em `public/images/<projeto>/`. Use dois tamanhos: o grande (até ~1800 px) e uma miniatura `-sm` (~720 px), para carregar rápido.
- **Capturas do Power BI:** os originais (sem difuminar) ficam em `_fonte/powerbi/`, **fora do Git** (`.gitignore`). O script `_fonte/preparar_imagens.py` gera as cópias públicas **desfocando nomes de pessoas, clientes, fornecedores e placas**. Ao incluir uma captura nova, revise o que ela mostra antes de publicar.
- **Capturas do DubQIA:** vêm da demonstração com dados fictícios.

## 5. Adicionar novos projetos
Em `src/content/projects.json`, copie um bloco de `projects` e altere:

```json
{
  "id": "meu-projeto",          // único, sem espaços (aparece na URL #/p/meu-projeto)
  "order": 5,                   // posição
  "visible": true,              // false = oculta
  "status": "inDevelopment",    // published | inDevelopment | planned
  "categories": ["web"],        // bi, powerbi, saas, automation, web
  "title": { "es": "…", "pt": "…", "en": "…" },
  "summary": { "es": "…", "pt": "…", "en": "…" },
  "description": { "es": "…", "pt": "…", "en": "…" },
  "tech": ["React", "TypeScript"],
  "cover": "images/meu-projeto/capa.jpg",
  "coverSmall": "images/meu-projeto/capa-sm.jpg",
  "gallery": [ { "src": "images/meu-projeto/1.jpg", "small": "images/meu-projeto/1-sm.jpg", "caption": { "es": "…", "pt": "…", "en": "…" } } ],
  "links": [ { "label": { "es": "Ver código", "pt": "Ver código", "en": "View code" }, "url": "https://github.com/…" } ]
}
```
Sem `cover`, o cartão mostra um espaço reservado ("Imagem pendente"). Campos opcionais: `privacyNote`, `implemented`/`planned` (listas de recursos) e `dashboards` (como no projeto Power BI).

**Já incluídos:** `bi-focco` (4 dashboards Power BI), `dubqia` (destaque), `dubqia-bancas` (**oculto**, em desenvolvimento, sem capturas) e `cobranza-whatsapp` (**oculto** até haver documentação e imagens).

## 6. Editar links
`src/content/socialLinks.json`: cada link tem `url` e `display`. **Se `url` estiver vazio, o link não aparece** (é o caso do GitHub até você informar o endereço). Para adicionar outro, copie um bloco e troque `id`, `label` e `url`.

## 7. Atualizar traduções
- Textos do conteúdo: campos `es`, `pt`, `en` em cada JSON.
- Textos da interface: `src/content/ui.json`.
- O idioma inicial é o espanhol (`defaultLanguage` em `themeSettings.json`); a escolha do visitante fica salva no navegador.
- Não há tradução automática: todas as traduções são texto fixo, revisáveis por você.

## 8. Publicar novas versões
Edite os arquivos, confira com `pnpm build` e envie:
```powershell
git add .
git commit -m "Atualiza projetos"
git push
```
O GitHub Actions publica sozinho em 1–2 minutos.

## 9. Substituir o currículo em PDF
1. Coloque os PDFs em `public/cv/` (por exemplo `CV_Lucas_Martins_ES.pdf`, `..._PT.pdf`, `..._EN.pdf`).
2. Em `profile.json`, preencha **somente os idiomas que existem**:
   ```json
   "cv": { "es": "cv/CV_Lucas_Martins_ES.pdf", "pt": null, "en": null }
   ```
   `null` esconde o botão desse idioma.
3. **Atenção:** o PDF publicado é público e contém **telefone e cidade** (sem o endereço da rua). Qualquer pessoa com o link pode baixá-lo; se mudar de número, atualize o arquivo.

## 10. Domínio personalizado (futuro)
1. Compre o domínio e, em **Settings → Pages → Custom domain**, informe-o.
2. Aponte o DNS conforme o GitHub indica (registros `A` ou `CNAME`).
3. Com domínio na raiz, defina `VITE_BASE: /` em `deploy.yml` e `VITE_SITE_URL: https://www.seudominio.com`.

## 11. Privacidade, indexação e segurança
- O site é **somente leitura**: não há login, painel de administração, backend, senhas nem tokens. Quem edita é o proprietário, pelo repositório.
- Para **desencorajar** a indexação há `<meta name="robots" content="noindex, nofollow">` em `index.html` e `Disallow: /` em `public/robots.txt`. **Isso não torna o site privado**: qualquer pessoa com o link pode abri-lo. Para permitir buscadores, remova a meta tag e use `Allow: /` no `robots.txt`.
- Não é publicado o endereço residencial (rua). O CV em PDF traz telefone, e-mail e cidade, por decisão do proprietário. O site mostra e-mail e LinkedIn como contato.
- As capturas do Power BI passaram por desfoque de nomes e placas. A autorização de uso das imagens da Focco deve ser confirmada por você.

## 12. Estrutura do projeto
```
src/content/      ← conteúdo editável (JSON)
src/*.tsx         ← componentes (Layout, Sections, Projects, lib de idiomas/temas)
src/styles.css    ← temas (Dark GitHub, Dark Blue, Light) e estilos
public/images/    ← imagens (powerbi, dubqia, share)
public/cv/        ← PDFs do currículo
_fonte/           ← material de origem e script de preparação de imagens (originais ficam fora do Git)
.github/workflows/deploy.yml ← deploy automático
```
