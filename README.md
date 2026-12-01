# Protapi — 3D Bag Portfolio

Interactive 3D portfolio featuring a leather bag with craft "tattoos", a full Projects & Live Websites showcase, custom categories, and a built-in **Full-Access Admin Studio** with direct live GitHub Pages publishing.

## Live Website
- **Portfolio**: [https://protapi7.github.io/protapi-portfolio/](https://protapi7.github.io/protapi-portfolio/)

## Key Features
- **Interactive 3D Bag**: Rotate and explore craft tattoos (`Programmer`, `Designer`, `Photographer`, `Videographer`, `Painter`, plus any custom categories you add).
- **Linked GitHub Live Websites**: Every program/project links directly to its live GitHub Pages URL and source repository, visible both inside the bag craft panel and in the **Projects** showcase modal.
- **Full-Access Admin Studio**:
  - Open via the **Admin** button in the top bar or by visiting `#admin`.
  - **Default Login**: username `admin`, password `protapi2026` (change it anytime inside **Admin → Live Publish & Security**).
  - **Projects Manager**: Add, edit, delete, upload compressed cover images, and **1-click Sync from GitHub** to import any repository with a live GitHub Pages site.
  - **Categories & Bag Tattoos**: Add new portfolio categories, adjust their 3D bag tattoo position (`az`, `h`) and icon live.
  - **Site, Theme, About & Contact**: Customize brand name, hero headline, light/dark color palette, and direct contact links (Email, WhatsApp, Instagram, GitHub).
  - **Live Publish to GitHub**: Enter a GitHub Personal Access Token (stored only in your own browser) to commit `data/portfolio.json` straight to `main`, updating the live site globally.

## Files
- `index.html` — main layout, Showcase modal, and Admin Studio
- `css/style.css` — themeable light/dark styles and responsive modals
- `js/main.js` — Three.js 3D bag scene, dynamic renderer, GitHub sync & Admin CMS
- `js/data.js` — 3D bag geometry & textures
- `data/portfolio.json` — all editable portfolio content, categories, and projects
