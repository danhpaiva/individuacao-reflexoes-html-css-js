# Individuação — Reflexões sobre autoconhecimento

[![Deploy](https://github.com/SEU-USUARIO/individuacao-reflexoes-html-css-js/actions/workflows/deploy.yml/badge.svg)](https://github.com/SEU-USUARIO/individuacao-reflexoes-html-css-js/actions/workflows/deploy.yml)
[![CI](https://github.com/SEU-USUARIO/individuacao-reflexoes-html-css-js/actions/workflows/ci.yml/badge.svg)](https://github.com/SEU-USUARIO/individuacao-reflexoes-html-css-js/actions/workflows/ci.yml)

Um site estático minimalista e introspectivo que explora o conceito junguiano de individuação através de perguntas reflexivas sobre identidade, autenticidade e aceitação.

## 🌓 Conceito

> "Você não é o centro do universo — e isso é profundamente libertador."

Este projeto é uma experiência de leitura editorial que convida à reflexão sobre as diferentes facetas que compõem nossa identidade: quem tentamos parecer e quem realmente somos.

Inspirado pelo vídeo ["Você não é o centro do universo (e isso é libertador)"](https://www.youtube.com/@laetitia) da criadora de conteúdo laetitia, o site apresenta perguntas que nos convidam a integrar essas partes, em vez de rejeitá-las.

## ✨ Características

### Design
- **Estética editorial minimalista** com amplo respiro visual
- **Duas paletas de cores alternáveis**:
  - **Modo Claro**: tons stone suaves e confortáveis
  - **Modo Escuro**: cinza escuro profundo com toques dourados
- **Tipografia refinada** via Google Fonts:
  - `Lexend` para títulos e perguntas (moderna e otimizada para legibilidade)
  - `Inter` para textos de apoio e navegação (sans-serif clean)
- **Layout 100% responsivo** com design mobile-first

### Funcionalidades
- **Alternância de tema** (Claro/Escuro) com persistência em `localStorage`
- **Respeita preferências do sistema** (`prefers-color-scheme`)
- **Animações sutis de fade-in** com `Intersection Observer`
- **Suporte a `prefers-reduced-motion`** para acessibilidade
- **Semântica HTML5** com tags apropriadas (`header`, `main`, `section`, `blockquote`, `footer`)
- **Contraste de cores acessível** e foco visível para navegação por teclado

### Tecnologias
- **HTML5** semântico
- **CSS3** com variáveis customizadas (`:root`) e `clamp()` para tipografia fluida
- **Vanilla JavaScript** (ES6+) sem dependências externas
- **Google Fonts** (única dependência externa)
- **Zero build step** — abra o `index.html` e está pronto

## 📂 Estrutura

```
individuacao-reflexoes-html-css-js/
├── src/
│   ├── css/
│   │   └── style.css       # Estilos e paletas de cores
│   └── js/
│       └── script.js       # Lógica de tema e animações
├── index.html              # Estrutura e conteúdo
├── .gitignore              # Ignora arquivos de IA e temporários
├── LICENSE                 # Licença MIT
└── README.md               # Este arquivo
```

## 🚀 Como usar

### Localmente
1. Clone o repositório:
   ```bash
   git clone https://github.com/seu-usuario/individuacao-reflexoes-html-css-js.git
   cd individuacao-reflexoes-html-css-js
   ```

2. Abra o `index.html` diretamente no navegador:
   - **Duplo clique** no arquivo, ou
   - Use um servidor local:
     ```bash
     # Python 3
     python -m http.server 8000
     
     # Node.js (npx)
     npx serve
     ```

3. Acesse `http://localhost:8000` no navegador.

### GitHub Pages
Este site é compatível com GitHub Pages e funciona em subdiretórios:

1. Faça push para o GitHub
2. Vá em **Settings** → **Pages**
3. Selecione a branch (`main` ou `develop`) e pasta raiz (`/`)
4. Aguarde alguns minutos e acesse: `https://seu-usuario.github.io/individuacao-reflexoes-html-css-js/`

## 🎨 Paletas de cores

### Modo Claro - Esperança e Renovação
Paleta inspirada na natureza, com tons verdes suaves que transmitem esperança, crescimento e renovação.

- Fundo: `#fafdf9` (branco esverdeado leve)
- Fundo secundário: `#f0f7f4` (verde muito claro)
- Texto: `#1e3a2f` (verde escuro natural)
- Texto secundário: `#5a7c6e` (verde médio sereno)
- Bordas: `#d4e5de` (verde claro suave)
- Destaque: `#4a9d7f` (verde jade esperançoso)
- Hover: `#3d8268` (jade escuro)

### Modo Escuro - Calma e Esperança
Paleta suave com tons verde-azulados que trazem leveza e esperança, sem o peso do preto puro.

- Fundo: `#1a2420` (verde escuro suave) com gradiente para `#0f1a16`
- Fundo secundário: `#243329` (verde escuro médio)
- Texto: `#e8f2ed` (branco esverdeado)
- Texto secundário: `#a8c4b8` (verde claro suave)
- Bordas: `#2d3f35` (verde escuro)
- Destaque: `#6ec9a8` (verde água brilhante)
- Hover: `#8dd9bd` (verde menta luminoso)

## 🧘 Reflexões incluídas

- Quem você se esforça para parecer?
- E quem você teme ser?
- O que você faz quando ninguém está olhando?
- Quais partes de você nunca aparecem em público?
- Sua carreira reflete quem você é — ou quem você acha que deveria ser?
- O que você consome para parecer interessante?
- Você permite descanso sem produtividade?
- Suas opiniões são realmente suas — ou emprestadas para pertencer?
- Você consegue errar sem desmoronar?

### Fechamento
> Acolha as duas partes que vivem em você: a que quer brilhar e a que prefere se esconder. A persona e a sombra. Nenhuma delas é o problema.

> Você não precisa ser perfeito — só inteiro.

## 🛠️ Personalização

### Alterar cores
Edite as variáveis CSS no arquivo `src/css/style.css`:

```css
:root {
  --bg-color: #f5f5f4;
  --text-color: #292524;
  --accent-color: #78716c;
  /* ... */
}
```

### Adicionar novas reflexões
No `index.html`, adicione novos blocos dentro de `<section class="reflections">`:

```html
<article class="reflection-block fade-in">
  <blockquote class="question">
    Sua nova pergunta aqui?
  </blockquote>
</article>
```

### Alterar tipografia
Substitua as fontes do Google Fonts no `<head>` do `index.html` e atualize as variáveis no `src/css/style.css`:

```css
--font-serif: 'Sua-Fonte-Serif', serif;
--font-sans: 'Sua-Fonte-Sans', sans-serif;
```

## 📄 Licença

Este projeto é de código aberto e está disponível sob a licença MIT. Sinta-se livre para usar, modificar e distribuir.

## 🙏 Créditos

- **Conceito e conteúdo**: Inspirado pelo trabalho de [laetitia](https://www.youtube.com/@laetitia)
- **Conceito junguiano**: Carl Gustav Jung (individuação, persona e sombra)
- **Tipografia**: [Google Fonts](https://fonts.google.com/) (Cormorant Garamond e Inter)

---

**Feito com reflexão e código** ✨
