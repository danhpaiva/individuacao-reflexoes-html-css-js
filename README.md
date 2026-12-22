# Individuação — Reflexões sobre Autoconhecimento

<p>
  <a href="https://github.com/danhpaiva/individuacao-reflexoes-html-css-js/actions/workflows/ci.yml"><img src="https://github.com/danhpaiva/individuacao-reflexoes-html-css-js/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://github.com/danhpaiva/individuacao-reflexoes-html-css-js/actions/workflows/deploy.yml"><img src="https://github.com/danhpaiva/individuacao-reflexoes-html-css-js/actions/workflows/deploy.yml/badge.svg" alt="Deploy"></a>
  <a href="https://danhpaiva.github.io/individuacao-reflexoes-html-css-js/"><img src="https://img.shields.io/badge/demo-GitHub%20Pages-4a9d7f?style=flat-square&amp;labelColor=1e3a2f&amp;logo=github&amp;logoColor=white" alt="GitHub Pages"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/licen%C3%A7a-MIT-4a9d7f?style=flat-square&amp;labelColor=1e3a2f" alt="Licença MIT"></a>
</p>

<p>
  <img src="https://img.shields.io/badge/HTML5-sem%C3%A2ntico-4a9d7f?style=flat-square&amp;labelColor=1e3a2f" alt="HTML5 semântico">
  <img src="https://img.shields.io/badge/CSS3-modular-4a9d7f?style=flat-square&amp;labelColor=1e3a2f" alt="CSS3 modular">
  <img src="https://img.shields.io/badge/JavaScript-vanilla-4a9d7f?style=flat-square&amp;labelColor=1e3a2f" alt="JavaScript vanilla">
  <img src="https://img.shields.io/badge/depend%C3%AAncias-zero-4a9d7f?style=flat-square&amp;labelColor=1e3a2f" alt="Zero dependências">
  <img src="https://img.shields.io/badge/privacidade-localStorage-4a9d7f?style=flat-square&amp;labelColor=1e3a2f" alt="Privacidade em localStorage">
  <img src="https://img.shields.io/badge/tema-claro%20%2F%20escuro-4a9d7f?style=flat-square&amp;labelColor=1e3a2f" alt="Tema claro e escuro">
</p>

Site estático minimalista e introspectivo sobre o conceito junguiano de **individuação**, construído com HTML5, CSS3 e Vanilla JavaScript — sem frameworks, bundlers ou etapas de build.

> "Você não é o centro do universo. E isso é profundamente libertador."

Inspirado pelo vídeo [Você não é o centro do universo (e isso é libertador)](https://www.youtube.com/watch?v=oRYGzRXYNwg), de [laetitia](https://www.youtube.com/@laetitia).

---

## Sumário

- [Sobre o projeto](#sobre-o-projeto)
- [Recursos e arquitetura](#recursos-e-arquitetura)
- [Estrutura de arquivos](#estrutura-de-arquivos)
- [Como executar](#como-executar)
- [Paletas de cores](#paletas-de-cores)
- [Reflexões incluídas](#reflexões-incluídas)
- [Personalização](#personalização)
- [CI/CD](#cicd)
- [Licença](#licença)
- [Créditos](#créditos)

---

## Sobre o projeto

O projeto oferece uma experiência de leitura editorial serena, com amplo respiro visual e foco no texto. A página reúne perguntas que convidam à auto-observação e à integração das diferentes facetas que nos compõem — aceitando o que mostramos ao mundo e o que preferimos manter em silêncio.

## Recursos e arquitetura

### Interface e design
- **Hero de abertura com presença**, luz ambiente sutil em CSS (gradientes radiais orgânicos sem imagens externas) e convite discreto para iniciar a leitura.
- **Indicador de progresso de leitura** no topo do cabeçalho (`scaleX` via `requestAnimationFrame`).
- **Jornada em 3 atos** (*Espelho e sombra*, *A superfície* e *Permitir-se inteiro*) com numeração editorial (`01`–`09`).
- **Diário privado em `localStorage`**: campo de reflexão expansível por pergunta com pista opcional (*"Precisa de uma pista?"*), aviso de que não existe resposta certa, salvamento automático (com horário), sincronização entre abas, guia pós-escrita (*"E agora?"*), síntese final opcional e resumo com opções de copiar, baixar `.txt` e limpar tudo (confirmação em duas etapas, sem `window.confirm`).
- **Modo Foco**: experiência em tela cheia exibindo uma pergunta por vez, com o mesmo diário sincronizado, indicadores de progresso clicáveis, foco aprisionado no diálogo e navegação por `←` / `→` e `Esc`.
- **Pausa guiada de respiração (`4 · 4 · 6`) e nota de cuidado**: exercício opcional de encerramento (3 ciclos, ~42s, respeitando `prefers-reduced-motion`) e aviso acolhedor deixando claro que a página não substitui psicoterapia, com link para apoio gratuito (**CVV — 188 / cvv.org.br**).
- **Arquitetura modular em CSS** separada em tokens (`tokens.css`), base (`base.css`) e seções (`sections.css`), carregados em paralelo sem `@import`.
- **Dois temas alternáveis** (Claro e Escuro) com paletas suaves em tons de verde, persistência em `localStorage`, `color-scheme` nativo e respeito a `prefers-color-scheme`.
- **Aplicação do tema antes do primeiro paint** via CSS/JS crítico mínimo inline no `<head>`, evitando flash visual sem requisições extras bloqueantes.
- **Tipografia fluida** com `clamp()` via Google Fonts (`Lexend` para títulos e perguntas; `Inter` para textos de apoio), carregada de forma não bloqueante.
- **Layout responsivo e pronto para impressão** (`@media print` oculta controles para salvar as reflexões como PDF limpo).

### Acessibilidade e performance
- HTML5 semântico (`header`, `main`, `section`, `article`, `blockquote`, `footer`).
- Link `skip-to-content`, classe `visually-hidden`, estados de foco centralizados (`:focus-visible`), `aria-pressed` no alternador de tema e `aria-live="polite"` no rótulo do tema.
- Suporte a `prefers-reduced-motion` e `prefers-contrast: high`.
- Animações de revelação com `IntersectionObserver` progressivo: blocos já visíveis no carregamento aparecem imediatamente, blocos abaixo da dobra revelam-se na rolagem, `will-change` é aplicado apenas durante animação ativa ou `:hover`, e há fallback automático para ausência de `IntersectionObserver` ou JS desabilitado.
- Scripts clássicos com `defer` (compatíveis tanto com GitHub Pages quanto com abertura direta via `file://`).

## Estrutura de arquivos

```text
individuacao-reflexoes-html-css-js/
├── .github/
│   └── workflows/
│       ├── ci.yml          # Validação de estrutura, sintaxe JS e HTML básico
│       └── deploy.yml      # Deploy automático para GitHub Pages
├── src/
│   ├── css/
│   │   ├── tokens.css      # Variáveis :root, tema escuro, tipografia e espaçamentos
│   │   ├── base.css        # Reset, foco acessível, skip-to-content e utilitários
│   │   └── sections.css    # Header, hero, reflexões, rodapé e responsividade
│   └── js/
│       ├── theme.js        # Tema claro/escuro, localStorage, matchMedia e theme-color
│       ├── progress.js     # Barra de progresso de leitura no cabeçalho
│       ├── reveal.js       # IntersectionObserver com fallback e reduced-motion
│       ├── journal.js      # Diário privado, auto-save, resumo, exportação e limpeza
│       ├── focus.js        # Modo foco em tela cheia com navegação por teclado
│       ├── breath.js       # Pausa guiada de respiração (4 · 4 · 6)
│       └── main.js         # Inicialização via DOMContentLoaded
├── index.html              # Markup semântico e conteúdo das reflexões
├── .gitignore              # Ignora arquivos temporários, IDEs e diretórios de IA
├── LICENSE                 # Licença MIT
└── README.md               # Documentação do projeto
```

## Como executar

### Localmente

1. Clone o repositório:
   ```bash
   git clone https://github.com/danhpaiva/individuacao-reflexoes-html-css-js.git
   cd individuacao-reflexoes-html-css-js
   ```
2. Abra `index.html` diretamente no navegador **ou** inicie um servidor HTTP local:
   ```bash
   # Python 3
   python -m http.server 8000

   # Node.js
   npx serve
   ```
3. Caso utilize servidor local, acesse `http://localhost:8000`.

### GitHub Pages

O projeto utiliza exclusivamente caminhos relativos e já conta com workflow de publicação em `.github/workflows/deploy.yml`.

1. No repositório do GitHub, acesse **Settings → Pages**.
2. Defina a fonte de publicação como **GitHub Actions**.
3. Faça push para `main` (ou execute o workflow manualmente via `workflow_dispatch`).

URL padrão após o deploy: `https://danhpaiva.github.io/individuacao-reflexoes-html-css-js/`

## Paletas de cores

Os valores abaixo correspondem aos tokens definidos em `src/css/tokens.css`.

### Modo Claro

| Token | Cor | Uso |
| --- | --- | --- |
| `--bg-color` | `#fafdf9` | Fundo principal |
| `--bg-secondary` | `#f0f7f4` | Fundo secundário |
| `--text-color` | `#1e3a2f` | Texto principal |
| `--text-secondary` | `#5a7c6e` | Texto de apoio |
| `--border-color` | `#d4e5de` | Bordas e divisores |
| `--accent-color` | `#4a9d7f` | Destaque e `theme-color` |
| `--accent-hover` | `#3d8268` | Estado hover de destaque |
| `--accent-light` | `#e8f5f0` | Realce suave de blocos e botões |

### Modo Escuro

| Token | Cor | Uso |
| --- | --- | --- |
| `--bg-color` | `#161f1c` | Fundo principal (gradiente `#1a2420` → `#0e1613`) |
| `--bg-secondary` | `#1e2a25` | Fundo secundário |
| `--text-color` | `#e8f2ed` | Texto principal |
| `--text-secondary` | `#a8c4b8` | Texto de apoio |
| `--border-color` | `#2b3c34` | Bordas e divisores |
| `--accent-color` | `#6ec9a8` | Destaque |
| `--accent-hover` | `#8dd9bd` | Estado hover de destaque |
| `--accent-light` | `rgba(110, 201, 168, 0.08)` | Realce suave de blocos e botões |

## Reflexões incluídas

### Ato I · Espelho e sombra
- **01.** Quem você se esforça para parecer?
- **02.** E quem você teme ser?
- **03.** O que você faz quando ninguém está olhando?

### Ato II · A superfície
- **04.** Quais partes de você nunca aparecem em público?
- **05.** Sua carreira reflete quem você é, ou quem você acha que deveria ser?
- **06.** O que você consome para parecer interessante?

### Ato III · Permitir-se inteiro
- **07.** Você permite descanso sem produtividade?
- **08.** Suas opiniões são realmente suas, ou emprestadas para pertencer?
- **09.** Você consegue errar sem desmoronar?

### Encerramento

> Acolha as duas partes que vivem em você: a que quer brilhar e a que prefere se esconder. Nenhuma delas é o problema.
>
> Você não precisa ser perfeito. Só inteiro.

## Personalização

### Alterar cores e tokens
Edite os tokens em `src/css/tokens.css`:

```css
:root {
  --bg-color: #fafdf9;
  --text-color: #1e3a2f;
  --accent-color: #4a9d7f;
}

[data-theme="dark"] {
  --bg-color: #161f1c;
  --text-color: #e8f2ed;
  --accent-color: #6ec9a8;
}
```

### Adicionar novas reflexões
Inclua um novo bloco dentro de `<section class="reflections">` em `index.html`:

```html
<article class="reflection-block">
  <blockquote class="question">
    Sua nova pergunta aqui?
  </blockquote>
</article>
```

### Alterar tipografia
Substitua a importação do Google Fonts em `index.html` e ajuste `--font-serif` e `--font-sans` em `src/css/tokens.css`.

## CI/CD

- **CI** (`.github/workflows/ci.yml`): executado em `push` e `pull_request` nas branches `main` e `develop`; verifica presença dos arquivos obrigatórios, sintaxe JavaScript (`node --check`), estrutura básica do HTML, referências de assets e idioma `pt-BR`.
- **Deploy** (`.github/workflows/deploy.yml`): publica o site estático automaticamente no GitHub Pages em `push` na branch `main`, ou sob demanda (`workflow_dispatch`).

## Licença

Distribuído sob a [Licença MIT](LICENSE). Copyright © 2026 Daniel Paiva.

## Créditos

- **Inspiração**: vídeo [Você não é o centro do universo (e isso é libertador)](https://www.youtube.com/watch?v=oRYGzRXYNwg), de [laetitia](https://www.youtube.com/@laetitia).
- **Base conceitual**: Carl Gustav Jung (individuação, persona e sombra).
- **Tipografia**: [Google Fonts](https://fonts.google.com/) (`Lexend` e `Inter`).
