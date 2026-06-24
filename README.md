# Portfolio — Oussama Abid

Portfolio personnel d'**Oussama Abid**, étudiant ingénieur en **IA / Data Science** (recherche d'une alternance).
Site bilingue **Français / Anglais** avec vitrine de projets en cas d'études, démos 3D / shaders légères.

Built with **Vue 3**, **TypeScript**, and **Vite**. Motion via **GSAP** and **Lenis**, 3D via **three.js**, audio via **Howler**. GLSL is compiled through **vite-plugin-glsl**.

## Scripts

| Command        | Description                          |
| -------------- | ------------------------------------ |
| `npm run dev`   | Dev server on port **3000** (`strictPort`) |
| `npm run build` | `vue-tsc` then production bundle to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run typecheck` | Typecheck only (`vue-tsc -b`) |

## Content

- **Projets** : `src/content/projects/{en,fr}/<slug>.ts` — textes, tags, médias, liens. Les slugs doivent correspondre à `projectIds` dans `src/content/projects/index.ts`.
- **Previews / listing** : `src/content/projects/previews/`.
- **Tags** : variantes et libellés dans `src/components/tagVariants.ts` (couleurs dans `Tag.vue`).
- **Textes (i18n)** : `src/i18n/messages/namespaces/common/{fr,en}.json`.
- **Visuels des projets** : voir [`MEDIA.md`](./MEDIA.md) pour savoir où déposer tes images.

## Stack (high level)

- Vue 3 (`<script setup>`), SCSS with shared mixins (`src/assets/styles/`)
- i18n helpers under `src/i18n/`
- WebGL / GLSL under `src/three/` where applicable

## Credits & Attribution

This portfolio is **adapted by Oussama Abid** from the open-source portfolio template
**originally created and designed by David Heckhoff**.

If you use this project or substantial parts of its source code as a base for your own portfolio or work, attribution must be preserved.

Please keep:

- existing credit comments in the source code
- this attribution section in the README
- a visible reference to the original project/repository in derivative works

Original portfolio:
-> https://david-hckh.com

Commercial reuse or redistribution of substantial portions of this project without permission is prohibited.
