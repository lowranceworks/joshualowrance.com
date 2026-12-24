# Platforms archive

The `/platforms` section was removed from the site. Its case studies and the
code that rendered them are kept here, outside the build, in case any of it is
wanted again. Code files carry a `.txt` suffix so `astro check` ignores them.

- `content/` — the case studies (Markdown)
- `pages/` — `src/pages/platforms/index.astro` and `[slug].astro`
- `components/` — `PlatformList.astro` and `Diagram.astro`
- `status.ts` — case-study status labels (was `src/data/status.ts`)
- `collection-schema.ts` — the `platforms` collection schema from `src/content.config.ts`

To restore, drop the `.txt` suffix, move each file back to its original path, add the collection back
to `src/content.config.ts`, and restore the `.status` styles in
`src/styles/global.css` from Git history.
