# Pranav's Website

Personal portfolio built with React + Vite.

## Run it

```sh
npm install
npm run dev      # local dev server at http://localhost:5173
npm run build    # production build into dist/
npm run preview  # serve the production build
```

## Editing content

All text lives in `src/content.js` — profile, about, projects, songs, and thoughts.
Replace `src/assets/hero.png` with your own photo.

## Structure

- `src/App.jsx` — header, tab navigation (URL hash: `#about`, `#projects`, `#songs`, `#thoughts`)
- `src/components/Sections.jsx` — one component per section
- `src/index.css` — all styles (light/dark follow system setting)
