# Design system

The site's UI is built on the [Helios Design System](https://helios.hashicorp.design/) (HDS), HashiCorp's open-source design system, using its official design tokens and icons. It doesn't use the Ember components: every component is native HTML and CSS in Astro, built from Helios component tokens and specs.

HashiCorp branding is out of scope: no HashiCorp logos, product marks, or brand icons (`hashicorp`, `terraform`, …) appear on the site.

## Dependencies

| Package | Version | License | Used for |
|---|---|---|---|
| `@hashicorp/design-system-tokens` | `6.0.1` (exact) | MPL-2.0 | CSS custom properties (`--hds-*`), typography and color helper classes, source of the generated theme file |
| `@hashicorp/flight-icons` | `5.3.0` (exact) | MPL-2.0 | Icons, inlined as SVG at build time |

Both are pinned to exact versions because the generated theme file (below) and the contrast tests depend on specific token values. Neither has runtime dependencies or an `exports` map, so deep imports of their CSS and SVG files work in Vite/Astro. Both are build-time only: the shipped site contains CSS and inline SVG, no JavaScript from either package.

`@hashicorp/design-system-components` (Ember) is deliberately not installed. Its SCSS was used as the reference for component specs.

### Upgrading

1. Bump the exact version in `package.json` and `npm install`.
2. Read the package CHANGELOG for renamed or removed tokens (6.0.0 renamed every token from `--token-*` to `--hds-*`).
3. `npm run tokens:themes` to regenerate `src/styles/hds-themes.css`.
4. `npm test`: fails if the generated file is stale or any contrast pair drops below WCAG AA.
5. `npm run build` and check both themes.

## Stylesheet layout

`src/styles/global.css` is the single entry point, imported by `Base.astro` and the resume page. Layers in order:

| File | Contents |
|---|---|
| `tokens.css` | Imports official HDS tokens (`dist/products/css/tokens.css`), then declares the `--site-*` scale |
| `hds-themes.css` | **Generated.** Per-theme values for HDS color and shadow tokens |
| `themes.css` | `color-scheme` wiring and the `--site-color-*` / `--site-focus-ring-*` aliases |
| `typography.css` | Official HDS typography and color helper classes, heading defaults, `.site-typography-*` extensions, `.prose` |
| `base.css` | Box-sizing reset, page canvas, links, focus, skip link, reduced motion |
| `utilities.css` | Layout primitives |
| `components.css` | Shared components (below) |

Page- and component-specific layout stays in each `.astro` file's scoped `<style>`.

## Token integration

There are two namespaces:

- `--hds-*`: official Helios tokens. Never redefine what one means. Only `hds-themes.css` changes their values, per theme.
- `--site-*`: portfolio extensions, for needs Helios has no token for. Every `--site-color-*` alias points at an `--hds-*` token, so it themes automatically.

Rules for components:

1. Use semantic tokens (`--hds-foreground-color-*`, `--hds-surface-color-*`, `--hds-page-color-*`, `--hds-border-color-*`), or component tokens (`--hds-button-*`, `--hds-form-control-*`, `--hds-tag-*`, …) when implementing the matching Helios component.
2. Don't use core palette tokens (`--hds-core-color-*`). They don't change with the theme. The one exception is the modal backdrop, which mirrors the Helios overlay (`neutral-700` at 60%) and is the same in both themes.
3. No raw color values outside `tokens.css` and `hds-themes.css`. `npm test` enforces this for every `.css` file and `.astro` style block under `src/`.

### Semantic mapping

| Need | Token |
|---|---|
| Page background | `--hds-page-color-primary` |
| Alternating section band, footer | `--site-color-band-surface` → `--hds-page-color-faint` |
| Cards, dialogs, dropdowns | `--hds-surface-color-primary` (`--site-color-card-surface`) |
| Modal header, quiet panels | `--hds-surface-color-faint` |
| Headings, emphasized text | `--hds-foreground-color-strong` |
| Body text | `--hds-foreground-color-primary` |
| Muted text (meta, descriptions) | `--hds-foreground-color-faint` |
| Links, primary actions, current-page indicator | `--hds-foreground-color-action` (`-hover`, `-active`) |
| Hover / pressed surfaces | `--hds-surface-color-interactive-hover` / `-active` |
| Dividers | `--site-color-divider` → `--hds-border-color-primary` |
| Focus ring (controls) | `--site-focus-ring-control`: 3px `--hds-focus-color-action-external` |
| Focus ring (text links) | `--site-focus-ring-link`: Link::Inline outline |
| Elevation | `--hds-elevation-*` / `--hds-surface-*-box-shadow` (`none` in dark, per HDS) |
| Selected filter chip | `--hds-surface-color-high-contrast` + `--hds-foreground-color-high-contrast` |
| Code blocks | `--hds-code-block-*` (dark in every theme, as in HDS CodeBlock) |

## Theme architecture

Helios documents two visual languages ([Theming](https://helios.hashicorp.design/foundations/theming)):

- **Classic** (the `default` theme): the standard Helios look. System fonts, `#1060ff` action blue. **Light only.**
- **Carbonized** (`light` / `dark` / `system`): the IBM Carbon visual language, IBM Plex fonts, with light (`cds-g0`/`g10`) and dark (`cds-g90`/`g100`) modes.

This site uses classic Helios. Because classic has no dark mode, the dark theme takes the **official HDS `dark` theme values** (`cds-g100`) for color and shadow tokens only. Classic typography, radii, sizes, and spacing apply in both themes. Every dark value is copied verbatim from the package, none is invented.

How it works:

1. `tokens.css` puts the classic (light) values on `:root`.
2. `scripts/hds-themes.mjs` reads the classic bundle and the `.hds-theme-dark` rules in `themed-tokens/with-css-selectors/tokens.css`, resolves `var()` aliases to literal values, keeps the color and shadow tokens of the groups the site uses where light and dark differ, and writes `src/styles/hds-themes.css` with:
   - `[data-theme="light"]`: classic values (lets a subtree opt back into light)
   - `[data-theme="dark"]`: HDS dark values
   - `@media (prefers-color-scheme: dark) { :root:not([data-theme]) { … } }`: system preference
3. `src/components/ThemeScript.astro` runs inline at the top of `<head>`. If `localStorage.theme` is `light` or `dark`, it sets `data-theme` on `<html>` before first paint (no flash) and syncs `<meta name="theme-color">`. With no saved choice it does nothing, and CSS follows the OS, including live OS changes.
4. The header `ThemeSwitcher` follows the [Helios theme selection pattern](https://helios.hashicorp.design/patterns/theme-selection): a "Theme" dropdown with System (monitor), Light (sun), and Dark (moon) checkmark items. Choosing System clears the stored value. Choices sync across tabs. Without JavaScript the switcher is hidden and the OS preference applies.
5. Local themes work like `Hds::ThemeContext`: put `data-theme="light"` or `"dark"` on any element. The resume sheet uses `data-theme="light"` so it stays paper-white, matching the PDF.

`--site-*` aliases are declared on `:root, [data-theme]`, because custom properties resolve `var()` where they are declared. Redeclaring them in each theme scope is what makes them correct inside a nested theme (HDS does the same for its computed aliases).

Dark mode never uses CSS inversion or filters.

`localStorage` key and values (`theme`: `light` | `dark`) are unchanged from the previous site, so earlier choices carry over. The previous default was always light; the new default is the OS preference.

## Typography

- **Font stacks**: `--hds-typography-font-stack-text` / `-display` (system UI fonts: SF Pro, Segoe UI, …) and `--hds-typography-font-stack-code` (`ui-monospace`, Menlo, Consolas). No web fonts are loaded.
- **Weights**: 400 regular, 500 medium, 600 semibold, 700 bold, through `--hds-typography-font-weight-*`.
- **Headings** follow the Helios mapping:

  | Element | Style | Weight |
  |---|---|---|
  | `h1` | Display 500 (30/38) | bold |
  | `h2` | Display 400 (24/32) | semibold |
  | `h3` | Display 300 (18/24) | semibold |
  | `h4` | Display 200 (16/24) | semibold |
  | `h5`, `h6` | Display 100 (13/18) | medium |

  When an element needs a different look than its level, keep the semantic tag and add an official helper class (`.hds-typography-display-200`, `.hds-font-weight-semibold`, …). Never pick a heading level for its size.
- **Body**: Body 300 (16/24) is the page default. Body 200 (14/20) is for secondary text, meta, nav, and form labels. Body 100 (13/18) is for small print.
- **Code**: Code 200 in blocks, `0.875em` inline.

### Portfolio typography extensions

| Class / token | Value | Why |
|---|---|---|
| `.site-typography-display-600` | 30px below `md`, 36px from `md`; line-height 1.2; bold | Home page hero only. Helios stops at 30px (Display 500), which is too small for a single landing-page statement. Deliberately just one step up. |
| `.site-typography-lede` | Display 300 size (18px), line-height 28px, regular, faint | Introductory paragraph under page titles |
| `.site-typography-label` | Body 100, semibold, uppercase, 0.04em tracking | Small group labels ("Areas of focus") |
| `.prose` | 17px / 30px, max `70ch` | Long-form reading. Helios body styles are tuned for dense product UI (Body 200 is its default); articles need a larger size and looser leading. |
| `.prose pre` | Code 200 size, line-height 22px | Helios code styles are set for single-line UI code; multi-line blocks need more leading. |

## Spacing and layout

Helios has no global spacing tokens. `Layout::Flex` and `Layout::Grid` accept a fixed set of gaps: 0, 4, 8, 12, 16, 24, 32, 48 (px). The site's scale is that set, plus two page-level steps:

`--site-space-{0,4,8,12,16,24,32,48,64,96}` (named in px, defined in rem)

Use only these. Optical alignments that depend on line heights are written as `calc()` from typography tokens (see the timeline), not as magic numbers.

Breakpoints are the [Helios breakpoints](https://helios.hashicorp.design/foundations/breakpoints): `sm` 480px, `md` 768px, `lg` 1088px, `xl` 1440px. Media queries are mobile-first (`min-width`), and the values are written out because custom properties can't be used in media queries.

| Token | Value |
|---|---|
| `--site-container-width` | 68rem (1088px, the `lg` breakpoint) |
| `--site-container-narrow-width` | 45rem (720px reading column) |
| `--site-gutter` | 16 → 24 (`md`) → 32 (`lg`) |
| `--site-section-space` | 48 → 64 (`lg`) |

Primitives (`utilities.css`):

| Class | Use |
|---|---|
| `.container`, `.container--narrow` | Centered page width with gutters |
| `.section`, `.section--band` | Vertical rhythm; consecutive sections get a divider. A band is a full-bleed faint background. |
| `.page-body` | Top and bottom padding for inner pages |
| `.stack`, `.stack--{4…48}` | Vertical flex stack |
| `.cluster`, `.cluster--{4…48}` | Wrapping horizontal group |
| `.grid`, `.grid--2/3/4` | One column, then 2 at `md`, then 3 or 4 at `lg` |
| `.divider`, `.list-reset`, `.visually-hidden` | Helpers |

## Component conventions

Shared components live in `src/styles/components.css` as global classes, because client scripts and Markdown also render this markup. Astro wrappers in `src/components/ui/` produce the right markup:

| Helios component | Classes | Astro wrapper |
|---|---|---|
| Button (primary, secondary; medium, large) | `.button .button--primary/--secondary .button--large`, `.button-set` | `ui/Button.astro` (`<a>` with `href`, else `<button>`) |
| Link::Inline | plain `<a>` (primary), `.link-secondary` | — |
| Link::Standalone | `.link-standalone`, `--secondary`, `--large`; wrap text in `<span>` | — |
| Tag (static, link, dismissible) | `.tag`, `a.tag`, `button.tag`, `.tag-list`; pressed: `[aria-pressed="true"]` or `.is-selected` | — |
| BadgeCount | `.badge-count`, `--inverted` | — |
| Badge (neutral, highlight, success) | `.badge`, `.badge--highlight`, `.badge--success` | `projects/ProjectStatus.astro` |
| IconTile (neutral) | `.icon-tile` | — |
| Card::Container (base) | `.card` | — |
| Dropdown (checkmark items) | `.dropdown`, `__content`, `__title`, `__item`, `__check` | `ui/ThemeSwitcher.astro` |
| Modal | `<dialog class="modal">` with `__header`, `__title`, `__description`, `__body`, `__footer` | — (behavior: `src/lib/modal.ts`) |
| DismissButton | `.dismiss-button` | — |
| Form::Field / TextInput / Textarea / Error | `.form-field`, `.form-label`, `.form-control`, `.form-error` | — |
| Alert (inline, critical) | `.alert` | — |
| Icon | `.icon`, `.icon--24` | `ui/Icon.astro` |
| PageHeader | `.page-header` | `ui/PageHeader.astro` |
| — (section title block) | `.section-header` | `ui/SectionHeader.astro` |
| Tabs (visual only) | header nav, `/writing` categories | — |

Project components (`src/components/projects/`) are compositions of the components above: `ProjectCard` (Card + IconTile + Badge + Tags), `ProjectGrid` (grid primitive; one project renders as a single wide card), `ProjectStatus` (Badge), `ProjectMetadata` (description list), `ProjectLinks` (Link::Standalone with an `external-link` icon), `ProjectHeader` (PageHeader), and `FeaturedProjects` (home section). The case-study page uses `layouts/Project.astro` with the shared `.prose` styles.

Home page capability blocks ("What I do") are deliberately unframed (IconTile, heading, paragraph) so they don't look like the project cards that follow, and they carry no tags or lists.

Conventions:

- **States.** Hover, active, focus-visible, and disabled use the matching Helios component tokens. `:focus-visible` always shows a ring: 3px `--hds-focus-color-action-external` for controls (offset 2px on primary buttons, 0 on secondary buttons and inputs, as in HDS), and the 2px Link::Inline outline for text links.
- **Icons** are decorative (`aria-hidden`). The control carries the accessible name. To add one, import its `-16` and `-24` SVGs in `ui/Icon.astro`.
- **Interactive state is in ARIA.** Pressed and expanded state use `aria-pressed` / `aria-expanded`, and CSS styles those attributes, so markup, scripts, and styles can't disagree.
- **Navigation** reads like Helios Tabs: a 3px `--hds-tabs-indicator-height` bar in the action color marks `aria-current="page"`. Below `md` the links collapse behind a menu button (a disclosure: `aria-expanded`, Escape closes and returns focus) and open as a vertical list with the indicator on the leading edge; the single-row header is sticky. Without JavaScript the button stays hidden and the links wrap.

## Accessibility

Target is WCAG 2.2 AA.

- `npm test` checks contrast for every text and non-text token pair the site uses, in both themes (4.5:1 text, 3:1 UI).
- Skip link, landmarks (`header`, `nav`, `main`, `footer`), visible focus on every control, native `<dialog>` with `showModal()` (inert background, Escape closes, focus returns to the opener), the theme switcher closes on Escape and returns focus, and `prefers-reduced-motion` disables transitions.
- Form controls use 16px text so iOS doesn't zoom on focus.

## Deviations from HDS

| Deviation | Reason |
|---|---|
| Dark theme = HDS `dark` (Carbon `cds-g100`) color and shadow values combined with classic geometry and typography | Classic Helios is light-only. These are the only official dark values; mixing in Carbon type (IBM Plex) would split the visual language between themes. |
| Elevation shadows are `none` in dark | Comes directly from the HDS dark tokens; cards rely on surface layering instead |
| Placeholder text uses `--hds-foreground-color-faint` | Official dark placeholder (`rgba(244,244,244,.4)` on `#262626`) is 3.45:1. Identical to the official value in light. |
| Tag link hover/active surfaces use `--hds-surface-color-interactive-hover/-active` | Official dark hover (`#d0e2ff` on `#0053ff`) is 4.35:1. Identical to the official values in light. |
| Timeline marker ring uses `--hds-foreground-color-faint`, not a border token | `--hds-border-color-strong` is 2.13:1 on white, below the 3:1 non-text minimum |
| Body 300 as the page default (Helios: Body 200) | Reading-oriented site, not a data-dense product UI |
| Form controls at Body 300 (40px tall; Helios: Body 200, 36px) | Prevents iOS focus zoom |
| `.site-typography-display-600`, `.prose` sizes, code-block leading | See typography extensions |
| `--site-space-64/96`, container widths | Helios has no page-level spacing or layout tokens |
| Native `::backdrop` for modals instead of a separate overlay element | `showModal()` already makes the page inert; same color as the Helios overlay |
| Light site header (Helios AppHeader is dark) | A portfolio, not product chrome; avoids imitating HashiCorp product UI |
| Category filters and nav styled as Tabs but built as `aria-pressed` buttons and `aria-current` links | They filter and navigate, so tab semantics would be wrong |

## Browser support

Matches Helios: last two versions of Chrome, Edge, Firefox, and Safari. Uses `color-mix()`, `:has()`, `text-wrap`, and native `<dialog>`.
