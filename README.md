# Building a Sustainable Internet Final Project

A static, zero-JavaScript Astro site on the sustainability issues of data centers and possible solutions.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs static files to dist/
```

## Edit content

Each page is a Markdown file in `src/pages/`:

| File | Page |
|---|---|
| `index.astro` | Homepage (stats and section cards) |
| `energy.md` | Energy |
| `water.md` | Water |
| `hidden-impacts.md` | Heat, noise, light, construction, land, housing |
| `metrics.md` | PUE, WUE, what's missing |
| `case-studies.md` | Places / case studies |
| `solutions.md` | Policy, design, planning, what you can do |
| `about.md` | How the site was built + sources |

Shared layout, navigation and all styles are in `src/layouts/Base.astro`.
To add a page, create `src/pages/new-page.md` with the same frontmatter and add it to the `nav` list in `Base.astro`.

Reusable HTML blocks you can drop into any Markdown page:

```html
<div class="stats">
  <div class="stat"><b>Big number</b><span>What it means</span><small>Source</small></div>
</div>

<div class="grid">
  <div class="card"><span class="tag win">Policy</span><h3>Title</h3><p>Text</p></div>
</div>

<p class="callout">A highlighted takeaway.</p>
```

Stat colors: `stat` (rust), `stat water` (blue) or `stat good` (green).
Tag colors: `energy`, `water`, `heat`, `noise`, `land`, `community` or `win`.
