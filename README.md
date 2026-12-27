# Harsh Jindal | Portfolio

Personal portfolio built with Next.js 16 and React 19, exported as a static site.

## Editing content

All details live in `src/config/portfolio.js`. The resume link is `resumeLink` in the same file. Icons for skills are mapped in `src/config/skillIcons.js`.

## Project structure

```
public/          static assets served as is
src/
  app/           page (all sections), layout, styles and tab icon
  components/    Dock, SmartLink and the development-only toolbar
  config/        site content (portfolio.js) and skill icons
```

## Running locally

```bash
npm install
npm run dev    # http://localhost:3000
npm run build  # static output in out/
```
