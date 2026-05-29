# ChinaTravelStatus

Structured travel information dashboard for foreigners visiting China.

Repository: https://github.com/liqilabs/chinatravelstatus

## Local Development

```bash
npm run dev
```

Open http://localhost:3000.

## Verification

```bash
npm run test
npm run lint
npm run build
```

`npm run build` verifies the Next.js application build. Cloudflare Workers deployment uses the OpenNext build below.

## Cloudflare Workers Deployment

This project deploys as a Cloudflare Worker through OpenNext for Cloudflare.

Local deploy:

```bash
npm run deploy
```

Local Cloudflare runtime preview:

```bash
npm run preview
```

Cloudflare Workers Builds should use these commands:

| Trigger | Branches | Build command | Deploy command |
| --- | --- | --- | --- |
| Production | `main` | `npx opennextjs-cloudflare build` | `npx wrangler deploy` |
| Non-production | all except `main` | `npx opennextjs-cloudflare build` | `npx wrangler versions upload` |

Do not use `npm run build` or `pnpm run build` as the Workers build command; those run the plain Next.js build and do not generate `.open-next/worker.js`.
