# Converting HTML Profile Card to JSX

## Overview

This project takes a simple HTML user profile card and converts it into a React functional component using JSX. The original Vite + TypeScript starter was converted into a React application.
https://youtu.be/R69_kWKwYq4
## What Was Done

1. **Installed React dependencies** — added `react`, `react-dom`, their TypeScript types, and `@vitejs/plugin-react`.

2. **Created the `UserProfile` component** (`src/UserProfile.tsx`) — converted the HTML snippet to valid JSX:
   - Replaced `class` with `className`
   - Ensured all elements are properly self-closed (e.g. `<img />`)
   - Wrapped everything in a single parent `<div>`
   - Replaced static content with props (`name`, `email`, `photoUrl`) using JSX expressions

3. **Added styling** (`src/UserProfile.css`) — a clean card layout with rounded photo, drop shadow, and a styled email button.

4. **Updated project config** — added `"jsx": "react-jsx"` to `tsconfig.json`, created `vite.config.ts` with the React plugin, and pointed `index.html` to the new `main.tsx` entry file.

## How to Run

```bash
# Install dependencies
npm install

# Start the dev server
npm run dev
```

Then open the URL shown in your terminal (usually `http://localhost:5173`).

## Build for Production

```bash
npm run build
npm run preview
```
