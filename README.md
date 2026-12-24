# joshualowrance.com

Personal site and resume for Joshua Lowrance. Static [Astro](https://astro.build) site, served by the `joshualowrance-com` Cloudflare Worker (static assets only). The custom domain is set in `wrangler.jsonc`; DNS and redirects live in [`lowranceworks/dnscontrol-config`](https://github.com/lowranceworks/dnscontrol-config). The nginx container image reproduces the same routing and is still published to GHCR.

| Host | Serves |
|---|---|
| `joshualowrance.com` | The site |
| `joshualowrance.com/resume` | The resume |
| `resume.joshualowrance.com` | Short address for the resume: 301 to `https://joshualowrance.com/resume` |
| `www.joshualowrance.com`, `lowranceworks.com`, `www.lowranceworks.com` | 301 to `https://joshualowrance.com` |

```sh
npm install
npm run dev     # http://localhost:4321
```

See [docs/DEVELOPMENT.MD](docs/DEVELOPMENT.MD) for content, the resume PDF, hosting, and container testing.
