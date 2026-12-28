# MODARCH STUDIO — Website

A premium, fully static architecture & design studio website for **MODARCH STUDIO**
(Ranchi, Jharkhand, India). Built with hand-written **HTML5, CSS3 and vanilla
JavaScript** — no frameworks, no build step, no backend. It deploys by simply
uploading this folder.

---

## 1. Quick preview (local)

Because the pages load local fonts, images and scripts, open the site through a
local web server (not by double-clicking `index.html`, which can block some
assets under the `file://` protocol).

From inside this `MODARCH/` folder:

```bash
# Python 3 (preinstalled on macOS / Linux)
python3 -m http.server 8080
# then open http://localhost:8080
```

or, if you use Node:

```bash
npx serve .
```

---

## 2. Project structure

```
MODARCH/
├── index.html            Home
├── work.html             Selected works / portfolio (with category filters)
├── studio.html           Studio / About (philosophy, capabilities, methodology, founder)
├── services.html         Services
├── contact.html          Contact
├── projects/             One page per project
│   ├── skyland.html
│   ├── dr-jssh-hospital.html
│   ├── ginni-estate.html
│   ├── mumbai-commercial.html
│   ├── green-view-heights.html
│   ├── tiles-showroom.html
│   ├── flora-hospital.html
│   └── aanadam.html
├── css/
│   ├── style.css         Design system + components
│   ├── animations.css    Reveals, loader, transitions (reduced-motion safe)
│   └── responsive.css    Laptop / tablet / mobile layouts
├── js/
│   ├── navigation.js     Header, full-screen menu, cursor, back-to-top
│   ├── animations.js     Loader, scroll reveals, split-text, parallax, page transitions
│   └── main.js           Work filtering + contact form
├── assets/
│   ├── images/<project>/ Optimised WebP (full + `-m` medium variants)
│   ├── fonts/            Space Grotesk + Manrope (WOFF2, self-hosted)
│   └── icons/favicon.svg
├── data/
│   ├── projects.json     Editable project database (source of truth copy)
│   └── manifest.json     Image manifest (filenames + dimensions)
└── README.md
```

---

## 3. Deploying

The site is 100% static and works on any static host.

### Cloudflare Pages
1. Push this `MODARCH/` folder to a Git repository (GitHub/GitLab), **or** use
   *Direct Upload*.
2. In the Cloudflare dashboard → **Workers & Pages → Create → Pages**.
3. Connect the repo (or drag-and-drop the folder for Direct Upload).
4. **Build settings:** Framework preset = *None*. Build command = *(leave empty)*.
   Build output directory = `/` (or the folder you uploaded).
5. Deploy. No environment variables or build step are required.

### GitHub Pages
1. Create a repository and push the contents of this `MODARCH/` folder to it
   (so `index.html` sits at the repo root, or inside `/docs`).
2. Repo **Settings → Pages**.
3. Source = *Deploy from a branch*; Branch = `main`, folder = `/ (root)`
   (or `/docs` if you placed the files there).
4. Save. Your site publishes at `https://<user>.github.io/<repo>/`.

> If you deploy into a sub-path (e.g. GitHub Pages project sites), the internal
> links are all **relative**, so they continue to work without changes.

After deploying, update the placeholder domain in the page `<head>` tags
(`https://modarchstudio.com`) to your real domain for correct canonical/OG URLs
— see section 4.

---

## 4. Editing content

All project facts come from the **official project database**. To change them:

- **Project copy, specs, status, categories, cover & gallery order:**
  edit the matching page in `projects/`. `data/projects.json` is a readable copy
  of the same data for reference.
- **Studio email / phone / social / address:** the real details are already set (email `contact@modarchstudio.co.in`, phone `+91 92416 63763`, Instagram, YouTube). They appear in the footer,
  contact page and menu. Search-and-replace the placeholders:
  - `contact@modarchstudio.co.in`
  - `+91 92416 63763`
  - `https://www.instagram.com/mod.archstudio` and YouTube `https://youtube.com/@modarchstudioranchi`
  - `https://modarchstudio.co.in` (placeholder domain used for canonical + Open Graph URLs — change to your live domain)
- **Founder / Partners:** on `index.html` and `studio.html`, look for the
  `id="founder"` section. The two founding partners (Ar. Saket Sagar, Ar. Ankit Kumar) are listed with
  their designation. To add portraits later, drop an `<img>` into each `.partner`.
- **Add a project:** create a new `projects/<slug>.html` (copy an existing one),
  drop its images in `assets/images/<slug>/`, and add a card to `work.html`
  (and, if desired, `index.html`).

---

## 5. Fonts & licensing

Self-hosted WOFF2, both under the **SIL Open Font License 1.1** (free for
commercial use):
- **Space Grotesk** (display headings)
- **Manrope** (body / UI)

No external font CDN is required.

---

## 6. Images

- All project photographs were optimised to **WebP** (a full-size and a smaller
  `-m` variant per image) and are referenced with `srcset` for responsive loading.
- Your original source folders are untouched.
- **Note — files that could not be used:**
  - `05 Green View Heights/GVH (7).jpeg` and `GVH (12).jpeg` were **empty (0 bytes)**.
  - `04 Mumbai Commercial/Santa Cruz (3).jpg` was **truncated / corrupt** and could
    not be read. Re-export any of these and drop the new WebP into the matching
    `assets/images/<project>/` folder if you'd like them included.

---

## 7. Accessibility & performance

- Semantic HTML, skip-link, focus-visible outlines, ARIA on the menu.
- All motion respects `prefers-reduced-motion`.
- Lazy-loaded images, preloaded hero + fonts, no render-blocking third parties.

---

© MODARCH STUDIO. Site design & build delivered as an editable static project.
