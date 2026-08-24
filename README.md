# VibeFlow — AI Video Content Dashboard

A production-quality React + TypeScript MVP for the AI Video Content Dashboard coding challenge.

## Stack
- React + Vite
- TypeScript
- Tailwind CSS
- Recharts
- Lucide React

## Run

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Architecture

UI → service layer → mock API/data

AI Studio → aiService → mock AI provider

The service boundaries are intentionally isolated so real REST/AI providers can replace the mock implementations later without rewriting the UI.
