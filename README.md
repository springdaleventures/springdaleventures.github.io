# springdaleventures.com

Static site for Springdale Ventures on GitHub Pages. No build step.

## Where things are
- Home: `index.html`. Other pages: `about/index.html`, `portfolio/index.html`, `team/index.html`, `contact/index.html`, `privacy/index.html`.
- Design: `assets/site.css`. Menu and portfolio filters: `assets/site.js`.
- Old addresses: `/brands/` forwards to `/portfolio/`, and links like `/#team` forward to `/team/`.
- If the repository has a `CNAME` file, keep it. It holds the custom domain.

## Editing
- Text: edit the page's `index.html` on GitHub (pencil icon).
- Header and footer are repeated in every page, so change them in each one.
- Add a brand: in `portfolio/index.html`, copy an `<article class="pcard" ...>` line, then change the name, link, description, logo, `data-fund`, `data-cat` and `data-exit` (1 if exited). Add it to the `ItemList` near the top of the file and update the brand count. Logos are `assets/b_<name>.png`, black on transparent.
- Change a team member: update both the visible text and the `application/ld+json` block at the top of `team/index.html`.
- After a real content change, update that page's `<lastmod>` date in `sitemap.xml`.
