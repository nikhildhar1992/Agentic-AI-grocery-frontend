# Grocery Price Compass - Phase 1 Frontend Foundation

This project is a **React + TypeScript Progressive Web App (PWA)** starter for a future Grocery Price Comparison and Agentic AI platform.

Phase 1 intentionally focuses on the frontend architecture only.

## Scope (Phase 1)

Included:

- React + TypeScript app shell
- React Router multi-page navigation
- Responsive top navigation with mobile menu
- PWA support (manifest + service worker registration)
- Mock comparison experience with local data only
- ESLint + Prettier setup

Not included yet:

- AI features
- MCP integrations
- Authentication
- Grocery store integrations
- Backend APIs

## Tech Stack

- React
- TypeScript
- Vite
- React Router
- vite-plugin-pwa
- ESLint
- Prettier

## Project Structure

```text
src/
  app/
  routes/
  layouts/
  pages/
    Home/
    Compare/
    History/
    Settings/
  components/
    common/
    layout/
  services/
  hooks/
  types/
  utils/
  assets/
```

## Local Development

### 1) Install dependencies

```bash
npm install
```

### 2) Start the dev server

```bash
npm run dev
```

### 3) Build for production

```bash
npm run build
```

### 4) Preview the production build

```bash
npm run preview
```

### 5) Lint and formatting checks

```bash
npm run lint
npm run format:check
```

To auto-format:

```bash
npm run format
```

## Notes

- All comparison data is mock data under `src/services/mockComparisonData.ts`.
- The app is installable as a PWA with configured metadata and icons.
