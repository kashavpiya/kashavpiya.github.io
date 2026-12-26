# piyakashav.xyz

Source code for my personal website and portfolio at **[piyakashav.xyz](https://piyakashav.xyz)**, built with **React**, **Vite**, and **Tailwind CSS**, and deployed via GitHub Pages.

## Tech Stack

- **Framework:** React 18 + Vite 5
- **Styling:** Tailwind CSS 3 + PostCSS + Autoprefixer
- **Routing & Motion:** React Router v7 + Framer Motion
- **Interactive Maps:** Leaflet + `react-leaflet` + `react-leaflet-cluster`
- **Contact Form:** EmailJS (`@emailjs/browser`)
- **Deployment:** `gh-pages`

## Local Development

```bash
npm install
npm run dev
```

## Build & Deploy

```bash
npm run build     # Production build into dist/
npm run preview   # Preview the production build locally
npm run deploy    # Build and publish dist/ to GitHub Pages
```

## Project Structure

```text
index.html          # Vite HTML entry
src/                # React components, pages, and styles
public/             # Static assets served as-is
vite.config.js      # Vite configuration
tailwind.config.js  # Tailwind CSS configuration
```
