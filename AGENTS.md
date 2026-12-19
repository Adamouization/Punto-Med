# Punto Med agent guide

## Run and validate

- From the repository root, use Node.js 24 LTS with npm (no version pin is checked in). Run `npm ci` to install from `package-lock.json`. No `.env` file or credentials are needed to run the site locally.
- `npm run dev` serves the site at `http://localhost:3000`. Run `npm run lint` for the Next.js ESLint checks and `npm run build` for compilation, type checking, and route generation. Use `npm run start` after a successful build to preview production output; stop the dev server first so the commands don't share `.next/` or port 3000.
- There is no test script, test suite, or checked-in CI workflow. Smoke-test changed routes in a browser at mobile and desktop widths. For project edits, check both `/work` and the detail page, plus the home page's project cards. For the home video, check playback and clipping on both sides of Tailwind's `md` breakpoint: `StylizedVideo` uses a CSS-clipped video on mobile and SVG `foreignObject` on desktop.
- The contact form (`src/components/custom/ContactForm.tsx`) and footer newsletter (`src/components/Footer.tsx`) use live Formspree endpoints even on localhost. Check rendering and native validation without sending a live submission; mock requests to exercise submission states.

## Where to edit

- This is a Next.js 16 App Router site using React 19, TypeScript, Tailwind CSS 3, and MDX. The dev and build scripts use Turbopack; reference MDX plugins by path or package name in `next.config.mjs` so the loader can import them. Edit page content and route metadata under `src/app/`. The navigation labels “Our Services” and “Our Projects” point to `/process` and `/work` respectively.
- `src/app/layout.tsx` sets global metadata, loads Tailwind, and mounts Google Analytics via `@next/third-parties/google`; `src/components/custom/GoogleTagManager.tsx` is unused. Edit the shared header/navigation in `src/components/RootLayout.tsx` and footer links in `src/components/Footer.tsx`.
- Projects live in `src/app/work/<slug>/page.mdx`. Follow an existing entry: export `caseStudy` with a `YYYY-MM` date. The MDX plugin `src/lib/mdx/work-layout.mjs` injects `src/app/work/wrapper.tsx`; don't add a separate default export. `src/lib/mdx.ts` discovers entries and sorts them newest first for `/work`, the home cards, and related projects.
- Reuse shared UI in `src/components/` and site-specific variants in `src/components/custom/`. Use `src/styles/` and `tailwind.config.ts` for shared styles. Imported images live in `src/images/` or beside their MDX; files addressed by URL, such as `/video_products.mp4`, live in `public/`.

## Conventions and generated files

- Use the `@/` alias for `src/` imports and keep pages server components unless they need client-side behavior. Follow nearby code and `prettier.config.js` (single quotes, no semicolons, Tailwind class sorting); format only what you change.
- This repo uses the ESLint CLI and `eslint.config.mjs` (`eslint-config-next/core-web-vitals`). Keep ESLint on major 9 while the plugins bundled by `eslint-config-next` require it. The existing `@next/next/next-script-for-ga` warning comes from the unused `GoogleTagManager.tsx`.
- Next.js supplies Sharp for image optimization. The npm install-script policy denies `fsevents`: its macOS package ships a prebuilt binary and does not need to run an install script.
- Don't edit or commit generated `.next/`, `next-env.d.ts`, or `*.tsbuildinfo`; `node_modules/`, `out/`, and `build/` are also ignored. Keep `package-lock.json` tracked and update it with dependency changes.
