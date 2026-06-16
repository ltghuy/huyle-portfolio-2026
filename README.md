# Huy Le — Portfolio 2026

Interactive side-scrolling portfolio of Le Tran Gia Huy. The visitor "rides" across six
hand-drawn, paper-craft scenes (Vĩnh Long → Cần Thơ → Sài Gòn/Hội An → Đà Nẵng/Huế →
Hà Nội → a farewell beach), with a day/night sky that tracks the rider and parallax depth.

Built with **Next.js 15 (App Router) · React 19 · TypeScript**.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (static export of /)
npm start        # serve the production build
npm run typecheck
```

## Project structure

```
src/
  app/
    layout.tsx          Root layout + metadata
    page.tsx            Mounts <PortfolioApp/> inside #root
    globals.css         All styling (was vn-styles.css)
  PortfolioApp.tsx      The App shell: scroll/parallax/celestial logic, fixed rider sprite
  scenes/               One file per scene (HeroScene, AboutScene, … ContactScene) + barrel
  components/
    elements/           ~130 reusable SVG paper-craft components, grouped by theme + barrel
    goodbye/            The beach farewell scene, split into sub-components + barrel
    hoian.tsx           Hội An scene components
  types/
    react-css.d.ts      Allows CSS custom properties (--var) in inline style objects
```

### Conventions

- **`@/*`** path alias maps to `src/*`.
- Components are organized into themed modules (`nature`, `buildings`, `vehicles`, …),
  each kept under the repo's 1200-line file limit, re-exported through an `index.ts` barrel.
- The SVG art modules carry a `// @ts-nocheck` header: they are machine-generated drawing
  code where every type complaint is a benign number-into-SVG-string coercion. The
  application logic (`PortfolioApp.tsx`, `src/app/`, scene composition) is fully type-checked
  under `strict` mode.

## History & migration

This project began as a Claude Design handoff: HTML/CSS/JS prototypes that loaded React 18
and Babel from a CDN and shared one global scope (no `import`/`export`). It was restructured
into the Next.js + TypeScript app above — converted to ES modules, split into themed files
under the 1200-line limit, and made SSR-safe.
