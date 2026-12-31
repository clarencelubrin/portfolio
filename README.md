<div align="center">

# clarence.lubrin

<sub>Portfolio of Clarence Lubrin. Projects are folders on a desktop that you can drag around, hover and open.</sub>

[![Live: clarencelubrin.vercel.app](https://img.shields.io/badge/live-clarencelubrin.vercel.app-black.svg?logo=vercel)](https://clarencelubrin.vercel.app)
![Language: TypeScript](https://img.shields.io/badge/language-TypeScript-3178C6.svg?logo=typescript&logoColor=white)
![React 19](https://img.shields.io/badge/react-19-61DAFB.svg?logo=react&logoColor=black)
![Vite 6](https://img.shields.io/badge/vite-6-646CFF.svg?logo=vite&logoColor=white)

</div>

This is the source of my portfolio site, a single-page app written in React and TypeScript. The home page is a dotted desktop with a note that lists my projects and one draggable folder per project. Each folder holds up to three screenshots that fan out while you hold it.

The goal is a portfolio that shows the work before it describes it. The site has two routes: the desktop at `/`, and a case study of the UPLB AMIS redesign at `/portfolio/amis`.

## Requirements

| Package | Needed for |
|---|---|
| Node.js 18, 20 or 22+ | running Vite 6 |
| Yarn 1.22 | installing the packages (`packageManager` in `package.json`) |

## Setup

### 1. Clone the repository

```bash
git clone https://github.com/clarencelubrin/portfolio.git
```

```bash
cd portfolio
```

### 2. Install the packages

```bash
yarn install
```

## Build

Run the development server with hot reload.
```
yarn dev
```

Build for production. This type-checks the project and writes the site to `dist/`.
```
yarn build
```

Preview the production build locally.
```
yarn preview
```

Run the linter.
```
yarn lint
```

## Deployment

The site is deployed on Vercel from the `main` branch. `vercel.json` rewrites every path
to `/`, so opening `/portfolio/amis` directly still loads the app.

## Built with

- [React](https://react.dev) and [React Router](https://reactrouter.com)
- [Vite](https://vite.dev) with the SWC plugin
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide](https://lucide.dev) icons
- [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono)
