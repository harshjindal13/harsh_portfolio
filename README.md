# Harsh Jindal | Portfolio

Personal portfolio built with Next.js 16 and React 19, exported as a static site.

## Editing content

All details live in `src/config/portfolio.js`. The resume link is `resumeLink` in the same file. Icons for skills are mapped in `src/config/skillIcons.js`.

## Project structure

```
public/              static assets served as is
src/
  app/               layout, page and tab icon
  components/
    layout/          Navbar, Footer
    sections/        one component per page section
    ExternalLink.js  link that opens in a new tab
    ScrollReveal.js  fade-in on scroll
  config/            site content (portfolio.js) and skill icons
  styles/            one stylesheet per area, imported in app/layout.js
```

## Running locally

```bash
npm install
npm run dev    # http://localhost:3000
npm run build  # static output in out/
```
