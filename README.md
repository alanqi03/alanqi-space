# Personal website

Static site (plain HTML/CSS/JS — no build step) ready for GitHub Pages.

## Structure

```
index.html        intro page (centered content)
projects.html     projects list
blog.html         blog index
css/style.css     all styling (edit the :root variables to re-theme)
js/main.js        mobile nav toggle
assets/           avatar.svg (placeholder) + resume.pdf (add your own)
.nojekyll         tells GitHub Pages to serve files as-is
```

## Fill in your content

Search the HTML files for `EDIT:` comments and `yourusername` / `Your Name`
placeholders. Specifically:

- **index.html** — name, photo, Currently/Previously, the three bullet
  sections, and all social/resume links.
- **projects.html / blog.html** — duplicate a `.card` block per entry.
- **Photo** — drop your image in `assets/` and point `.avatar` at it
  (e.g. `src="assets/avatar.jpg"`).
- **Resume** — add `assets/resume.pdf` (delete `assets/resume-README.txt`).

## Preview locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy to GitHub Pages

1. Create a repo and push these files:
   ```bash
   git init
   git add .
   git commit -m "Initial site"
   git branch -M main
   git remote add origin https://github.com/yourusername/yourrepo.git
   git push -u origin main
   ```
   > Tip: naming the repo `yourusername.github.io` serves it at the root URL.
2. On GitHub: **Settings → Pages → Build and deployment**.
   Set **Source: Deploy from a branch**, **Branch: `main` / `/ (root)`**, Save.
3. Wait ~1 minute; your site is live at `https://yourusername.github.io/`
   (or `https://yourusername.github.io/yourrepo/`).

## Custom domain (Spaceship) — when you're ready

1. Create a file named `CNAME` (no extension) in this folder containing just
   your domain, e.g. `alanqi.com`.
2. In **Spaceship DNS**, add these records:

   | Type  | Host | Value                     |
   |-------|------|---------------------------|
   | A     | @    | 185.199.108.153           |
   | A     | @    | 185.199.109.153           |
   | A     | @    | 185.199.110.153           |
   | A     | @    | 185.199.111.153           |
   | CNAME | www  | yourusername.github.io    |

3. In **GitHub → Settings → Pages → Custom domain**, enter your domain and
   enable **Enforce HTTPS** once the certificate is issued.

DNS can take up to a few hours to propagate.
