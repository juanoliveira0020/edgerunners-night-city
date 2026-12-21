# Cyberpunk: Edgerunners — Night City

Site multipágina (fã-projeto, sem spoilers) para atrair novos espectadores para a 1ª temporada de **Cyberpunk: Edgerunners**.

## Stack
React 19 · Vite · React Router (HashRouter, compatível com GitHub Pages) · Framer Motion (parallax, reveal, barra de progresso) · Lenis (scroll suave) · ESLint · Husky + lint-staged + commitlint (Conventional Commits) · GitHub Actions (deploy).

## Páginas
`/` Início · `/personagens` · `/personagens/:slug` · `/episodios` · `/night-city` · `/assistir` (FAQ + compartilhar) · 404

## Rodando
```bash
npm install
npm run dev      # desenvolvimento
npm run build    # produção (dist/)
npm run lint
npm run art      # regenera as ilustrações SVG de Night City (public/images)
```

## Estrutura
```
src/
  components/  Hero, Navbar, Footer, CharacterCard, Faq, Reveal, ...
  pages/       Home, Personagens, Personagem, Episodios, NightCity, Assistir, NotFound
  data/        characters, episodes, themes, parallels, site (FAQ, links)
  hooks/       useTitle, useAsset
  styles/      global.css (tokens + base), pages.css
scripts/       generate-art.mjs
```

## Imagens oficiais
As ilustrações da cidade são originais (geradas por script). Os retratos dos personagens usam um monograma neon até você adicionar a arte oficial, respeitando os direitos autorais:
coloque `public/images/characters/<slug>.jpg` (ex.: `david-martinez.jpg`, `lucy.jpg`) e ela cobre o monograma automaticamente.

## Publicar no GitHub Pages
1. Crie um repositório vazio no GitHub (ex.: `edgerunners-night-city`).
2. ```bash
   git remote add origin https://github.com/juanoliveira0020/edgerunners-night-city.git
   git push -u origin main
   ```
3. Em **Settings → Pages**, escolha **Source: GitHub Actions**. O workflow `.github/workflows/deploy.yml` faz build e deploy a cada push na `main`.
4. O site ficará em `https://juanoliveira0020.github.io/edgerunners-night-city/`.

Se o nome do repositório for outro, nada muda: o workflow usa o nome do repo como `BASE_PATH`.

## Créditos
Cyberpunk: Edgerunners © CD PROJEKT RED, Studio Trigger e Netflix. Projeto de fã, sem fins lucrativos.
