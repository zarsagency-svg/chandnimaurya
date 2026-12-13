# Chandni Maurya — A Little Moonlight 🌙

A little universe of moonlight, memories and friendship — a single-page interactive birthday/friendship experience built for **Chandni Maurya**.

**Live:** https://chandnimaurya.pages.dev

## Stack

- React 19 + TypeScript
- Vite 7 (single-file build via `vite-plugin-singlefile`)
- Tailwind CSS 4
- Framer Motion

## Local development

```bash
npm install
npm run dev      # start dev server
npm run build    # production build → dist/
```

## Deployment

Hosted on **Cloudflare Pages** (project: `chandnimaurya`).

```bash
npm run build
npx wrangler pages deploy dist --project-name chandnimaurya --branch main
```

## Structure

```
src/
├── App.tsx                 # page composition
├── content.ts              # all copy / letters / wishes data
├── components/
│   ├── Hero.tsx            # opening "moonlight" hero
│   ├── Navigation.tsx      # floating nav
│   ├── StorySections.tsx   # memory chapters
│   ├── OpenWhen.tsx        # "open when…" letter cards
│   ├── WishStudio.tsx      # interactive wish composer
│   ├── Constellation.tsx   # night-sky constellation
│   ├── SurpriseGate.tsx    # guarded surprise reveal
│   ├── Finale.tsx          # closing scene
│   └── Visuals.tsx         # ambient visuals
├── lib/
│   ├── keepsake.ts         # keepsake download helpers
│   └── useMoonlightMusic.ts# ambient audio hook
└── index.css               # theme tokens + global styles
```
