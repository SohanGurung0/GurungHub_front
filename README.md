# GurungHub Frontend – Site Project

## Overview
This is the main Next.js application that recreates the itch.io UI using Tailwind CSS and the design system defined in `DESIGN_SYSTEM.md`.

## Development
cd "e:/Antiii/Online shop/GurungHub_Frontend/site"
npm install        # install dependencies (run once)
npm run dev        # start the dev server at http://localhost:3000

## Build & Lint
```
npm run build      # production build
npm run lint       # lint the codebase
```

## Project Structure
- `src/app/` – Next.js App Router pages.
- `src/components/` – Reusable UI components (Header, Sidebar, GameCard, etc.).
- `src/data/` – Mock data for games.
- `src/styles/` – Tailwind configuration and design tokens.

## Notes
- Tailwind config (`tailwind.config.js`) extends the design tokens from `DESIGN_SYSTEM.md`.
- All UI components follow the visual guidelines for typography, colors, spacing, and interaction.
