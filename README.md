# Enactus Berlin OEW 2026

A Promptheus showcase. Independent build of the One Enactus Weekend 2026
event site for Enactus Berlin e.V. Content is sourced from
enactusberlin.de/oew and restructured into an editorial narrative.

- **Live:** https://enactus-oew.hylox.org
- **Stack:** Next.js 16 App Router, Tailwind v4, Motion (React), next-themes
- **Fonts:** Fraunces (variable), Instrument Serif, JetBrains Mono
- **Hosting:** Werkbank (187.77.66.133), PM2 `enactus-oew`, port 3037

See `DESIGN.md` for the design decisions and the reasoning behind them.

## Local development

```bash
npm install
npm run dev       # dev server on http://localhost:3000
npm run build
npm start         # prod server on port 3037
```

## Deploy to Werkbank

The server runs under PM2 as `enactus-oew` on port 3037. Nginx reverse
proxies `enactus-oew.hylox.org` to it and certbot terminates TLS.

First time setup on the server:

```bash
ssh root@187.77.66.133
cd /home
git clone https://github.com/promptheus-cloud/enactus-oew.git
cd enactus-oew
npm ci
npm run build
pm2 start npm --name enactus-oew -- start
pm2 save
```

Subsequent deploys:

```bash
ssh root@187.77.66.133 "cd /home/enactus-oew && git pull && npm ci && npm run build && pm2 restart enactus-oew"
```

### Nginx

Config lives at `/etc/nginx/sites-available/enactus-oew.hylox.org` and
proxies to `127.0.0.1:3037`. Certbot handles SSL with auto renew.

### DNS

`enactus-oew.hylox.org` is covered by the `*.hylox.org` wildcard A record
pointing at 187.77.66.133.

## Content source

Copy was written fresh based on the content at
https://enactusberlin.de/oew. Nothing was copied verbatim. Structure,
voice and layout are original to this showcase. For an update to the
canonical event copy, edit `content/site.ts`.
