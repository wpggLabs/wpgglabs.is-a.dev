# wpggLabs

Independent product lab website for `wpggLabs.is-a.dev`.

## Stack

- Next.js 16 app router
- React 19
- Tailwind CSS v4
- Framer Motion

## Local development

```bash
npm run dev
```

Open `http://localhost:3000`.

## Validation

```bash
npm run lint
npm run build
```

## Content

- Homepage sections live in `src/components/sections/`.
- Product data lives in `src/data/projects.ts`.
- Stack and activity data live in `src/data/stack.ts`.
- Privacy policies use `src/app/privacy/[slug]` with content in `src/content/privacy/*`; terms remain under `src/app/terms/*`.
