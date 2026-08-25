# Portfolio — Dominik Kralj

Personal portfolio site. Live at
**[portifolio.kraljdominik97.workers.dev](https://portifolio.kraljdominik97.workers.dev)**.

## Stack

- **Next.js 16** (App Router, Turbopack) + **React 19**
- **Chakra UI v3** with a custom theme — tokens in `src/styles/theme/`
- **Resend** for contact-form delivery, via a single API route
- **Cloudflare Workers**, built with [`@opennextjs/cloudflare`](https://opennext.js.org/cloudflare)

## Local development

```bash
npm install
npm run dev          # http://localhost:3000
```

The contact form needs a Resend key. Create `.env.local`:

```
RESEND_API_KEY=re_...
```

## Preview the real Workers runtime

`next dev` runs on Node; production runs on **workerd**, which behaves
differently. To exercise the actual runtime locally:

```bash
cp .env.local .dev.vars   # wrangler reads .dev.vars, not .env.local
npm run preview           # opennextjs-cloudflare build && wrangler dev
```

## Deploying

The repo is connected to Cloudflare Workers Builds — **pushing to `main`
deploys**. The dashboard must be configured with:

| Setting | Value |
|---|---|
| Build command | `npx opennextjs-cloudflare build` |
| Deploy command | `npx opennextjs-cloudflare deploy` |

`RESEND_API_KEY` lives in **Workers → portifolio → Settings → Variables and
Secrets**, and must be of type **Secret**. Plain-text vars set in the dashboard
are deleted on the next deploy, because `keep_vars` defaults to `false` and
`wrangler.jsonc` is the source of truth.

To deploy by hand instead:

```bash
npx wrangler login
npm run deploy
```

## Layout

```
src/
  app/           routes, metadata, icons, OG image, /api/contact
  components/    one component per section
  content/site.ts  all copy and project data
  styles/theme/  tokens, semantic tokens, recipes
```

Content lives in `src/content/site.ts` — editing copy or adding a project
should not require touching a component.

## Known gaps

- `/api/contact` has no rate limiting. It is public and can burn the Resend
  quota; needs a Cloudflare WAF rule or Rate Limiting binding.
- No CSP. Emotion injects inline styles at runtime, so a useful policy needs
  nonces threaded through the Chakra provider.
