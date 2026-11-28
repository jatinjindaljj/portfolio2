# Jatin Jindal — Portfolio

A Next.js portfolio built as a static site, ready to deploy on Vercel.

## Local development

Use Node.js 24 and npm:

```bash
npm ci
npm run dev
```

Open http://localhost:3000. The development server uses `.next-dev` so production builds do not overwrite its files.

## Production build

```bash
npm run build
```

The site is exported to `out/`. Images and videos are served from `public/`; no image optimization server, API keys, or environment variables are required. `next start` does not serve static exports; preview `out/` with a static HTTP server.

## Deploy on Vercel

1. Import `jatinjindaljj/portfolio2` from GitHub into Vercel.
2. Select the `master` branch and leave **Root Directory** at the repository root (`.`). The repository already contains the contents of `jatin-portfolio` at its root.
3. Use the **Next.js** framework preset. `vercel.json` sets the install command to `npm ci` and build command to `npm run build`. Leave **Output Directory** at its framework default with **Override disabled**. Vercel handles the static export automatically; setting this field to `out` causes a missing `routes-manifest.json` error.
4. Deploy. No environment variables are needed. Subsequent pushes to the production branch trigger deployments when the Git integration is enabled.

Node.js 24 is pinned in `package.json`. Build output, dependencies, and local Vercel configuration are excluded from Git.

References: [Vercel build configuration](https://vercel.com/docs/builds/configure-a-build), [Node.js versions](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions).
