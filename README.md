# joshualowrance.com

Personal site and resume for Joshua Lowrance. Static [Astro](https://astro.build) site with one lazily loaded [three.js](https://threejs.org) scene, served by unprivileged nginx from a container.

| Host | Serves |
|---|---|
| `joshualowrance.com` | The site |
| `resume.joshualowrance.com` | The resume (`/resume`) at the root |
| `www.joshualowrance.com`, `lowranceworks.com`, `www.lowranceworks.com` | 301 to `https://joshualowrance.com` |

```sh
npm install
npm run dev     # http://localhost:4321
```

See [docs/DEVELOPMENT.MD](docs/DEVELOPMENT.MD) for content, the resume PDF, and container testing.
