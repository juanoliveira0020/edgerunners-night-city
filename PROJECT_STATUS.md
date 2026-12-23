# Status
**Objetivo:** site de fã imersivo sobre a 1ª temporada de Cyberpunk: Edgerunners, com a Lua como eixo.
**Stack:** React 19, Vite, react-router-dom, GitHub Pages (`.github/workflows/deploy.yml`).
**Identidade:** amarelo #FCEE0A, ciano #21E6F5, magenta #FF2A7A, noite #07040F; Big Shoulders Display + Chakra Petch.
**Feito:** nova home (hero, Night City, David, equipe, cyberware, Lua, paralelos, encerramento), Lua em canvas (`components/Moon.jsx`), textos em `data/story.js`, estilos em `styles/edge.css`.
**Testes:** build, lint e Playwright em 9 larguras (320 a 1920 px): overflow, imagens, menu, rolagem, equipe e controle de cyberware. Fontes do Google bloqueadas no teste.
**Pendente:** imagens licenciadas dos personagens; redesenhar as páginas internas; remover CSS antigo não usado em `global.css`; dividir `Home.jsx` em componentes; medir performance (Lighthouse); conferir cartões de /personagens em 320 px.
**Comandos:** `npm ci && npm run dev`; `npm run lint && npm run build`.
**Próxima tarefa:** redesenhar `/personagens` e as fichas na linguagem de `edge.css`.
