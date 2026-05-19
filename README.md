# LEARN Lab Website

Initial static site for the **LEARN Lab** (Learning, Empowering & Advancing Research on Novel Interactions) at SFU.

## Stack

- [Vite](https://vitejs.dev/) — dev server & build
- [Tailwind CSS v4](https://tailwindcss.com/) — styling
- [Embla Carousel](https://www.embla-carousel.com/) — publications carousel (with a live demo panel on the home page)
- JSON files in `src/data/` — content (no CMS)

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

Build for production:

```bash
npm run build
npm run preview
```

## Editing content

| File | Purpose |
|------|---------|
| `src/data/site.json` | Lab name, tagline, intro, contact, nav |
| `src/data/publications.json` | Papers (`featured: true` shows on home carousel) |
| `src/data/team.json` | People (`category`: `pi`, `postdoc`, `phd`, `msc`) |
| `src/data/teaching.json` | Courses and programs |

## Images

Place assets under `public/images/`:

- `hero-lab.jpg` — hero background (or update `heroImage` in `site.json`)
- `publications/*.jpg` — paper thumbnails
- `team/*.jpg` — headshots (`image: null` shows initials placeholder)

Until real images are added, SVG placeholders are used.

## Carousel demo (home page)

A floating **Carousel demo** panel lets you toggle options live for team review:

- Slides visible (1 / 2 / 3)
- Align, loop, drag-free, autoplay & delay
- Show/hide arrows and dots

Remove `demoMode: true` in `src/js/main.js` before launch.

## Pages

- `/` — Home (hero, intro, publications carousel, team preview)
- `/publications.html` — All publications
- `/people.html` — Full team listing
- `/teaching.html` — Courses & programs
