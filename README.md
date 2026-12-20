# Kelestia

**Kelestia — The Unknown Multiverse.** *A Universe of Its Own.*

Live domain: [https://kelestia.party](https://kelestia.party)

This is a static Next.js prologue. It has no database, authentication, server APIs, or auto-playing sound. Display headings use Cinzel, with Cormorant Garamond as a companion serif, and body text uses Manrope. The font files are bundled with the site. Environment artwork carries the experience. A lightweight WebGL overlay adds drifting dust and distant shooting stars on the arrival; if WebGL is unavailable or reduced motion is preferred, the artwork remains as a static fallback.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Content

Public copy lives in typed files under `src/data/`:

| File | What it controls |
| --- | --- |
| `src/data/site.ts` | Name, tagline, Discord invite, and brand asset paths |
| `src/data/art.ts` | Environment, planet, crystal, effect, and symbol paths |
| `src/data/prologue.ts` | Section anchors, unseen observations, and fragment passages |
| `src/data/preface.ts` | Grounded preface copy |
| `src/data/glimpses.ts` | Glimpse explorer facets |
| `src/data/dispatches.ts` | Field-note dispatches |
| `src/data/faq.ts` | Before You Step In questions |
| `src/data/legal.ts` | Terms and privacy copy |

### Discord invite

Change `discordInvite` in `src/data/site.ts`. The current official invite is `https://discord.gg/kelestia`.

The gathering-place page lives at `/discord`. Its whisper copy lives in `src/data/discord.ts`.

Site terms live at `/terms`. The privacy policy lives at `/privacy`. Both pages use the contact address `hello@krithiv.dev`.

### Artwork

The official Kelestia crest lives at:

- `public/assets/branding/logo.png`
- `public/favicon.ico`
- `public/favicon-32x32.png`
- `public/apple-touch-icon.png`

Keep the crest’s proportions, colours, geometry, and transparent background unchanged. Render it with `object-contain` so the star spire and crystal pendant stay intact.

Environment and accent artwork lives under `public/assets/`:

- `environments/` — arrival, something exists, the unseen, galaxy, horizon, and invitation
- `planets/` — ringed planet and distant moon surface textures
- `crystals/` — floating crystal accents
- `effects/` — nebula glow and starlight dust overlays
- `symbols/` — celestial sigils used with screen blending

## Static export

```bash
npm run typecheck
npm run build
```

The production export is written to `out/`. Preview it locally with:

```bash
npx serve out
```

## Deployment

### Static hosting

Upload the contents of `out/` to any static host. Configure the host to serve `index.html` for `/`, `discord/index.html` for `/discord`, `terms/index.html` for `/terms`, and `privacy/index.html` for `/privacy`.

### Netlify

`netlify.toml` builds with `npm run build` and publishes the `out/` directory.

### Docker

```bash
docker build -t kelestia-site .
docker run --rm -p 8080:80 kelestia-site
```

The image builds the Next.js export and serves `out/` with Nginx.

## Project structure

```text
src/app/            The prologue, Discord, terms, privacy, sitemap, and robots
src/components/     Navigation, sections, artwork, and the starfield
src/data/           Site, artwork, and prologue content
public/assets/      Official crest and generated celestial artwork
```
