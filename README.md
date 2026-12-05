# Product Toolbox

The thoughts and tools [Patrick Bagley](https://github.com/Patrickjbagley) relies on as a product
manager, published as a small static site.

**Site:** https://patrickjbagley.github.io/ProductManagementToolbox/

The published site lives in [`docs/`](docs) and is served by GitHub Pages from the `main` branch.
Much of the content started life in this repository's
[wiki](https://github.com/Patrickjbagley/ProductManagementToolbox/wiki).

## Structure

| Path | What it is |
| --- | --- |
| `docs/index.html` | Home |
| `docs/toolbox.html` | Toolbox index — the template card grid |
| `docs/thoughts.html` | Thoughts feed — one card per post |
| `docs/about.html` | About |
| `docs/thoughts/*.html` | Individual posts |
| `docs/roadmap-philosophy.html`, `prioritization.html`, `lean-experiment-starter-pack.html`, `story-writing.html`, `mvps.html` | The templates |
| `docs/assets/` | `style.css`, `theme.js` (dark-mode toggle), and images |

## Updating the site

Every page is plain static HTML with no build step — edit a file and the change is live on the next
push. A few things to know:

- **Shared markup is duplicated per page.** The header/nav and footer are copied into each file, so a
  nav change means editing every page.
- **Adding a template:** copy an existing template page, then add it to the `card-grid` in
  `docs/toolbox.html` and to the `dropdown-menu` in every page's nav.
- **Adding a post:** copy an existing page in `docs/thoughts/`, then add a `thought-card` to
  `docs/thoughts.html`. If it's the newest post, also update the "Currently thinking about…" card on
  `docs/index.html`, which is a copy of the same markup.
- **Images** are committed to `docs/assets/images/` rather than hotlinked, so nothing breaks when an
  external URL expires. Resize before committing — the headshot is 300×300 at ~19KB.
- `docs/.nojekyll` tells GitHub Pages to serve the files as-is rather than running them through Jekyll.
