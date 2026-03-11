# GuestServ Website

Marketing site for GuestServ, built with Next.js.

## Development

Install dependencies and run locally:

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deploy to Netlify

This project includes `netlify.toml` and `@netlify/plugin-nextjs` for Next.js support.

1. In Netlify, choose **Add new site** > **Import an existing project**.
2. Connect this GitHub repo.
3. Build command: `npm run build`
4. Publish directory: `.next`
5. Deploy.

Optional CLI deploy commands:

```bash
npm run deploy:netlify
npm run deploy:netlify:prod
```
