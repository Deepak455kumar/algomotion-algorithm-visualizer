# AlgoMotion Deployment Guide (Vercel Static Hosting)

AlgoMotion `v0.1.0` is a pure client-side static Vite + React application requiring **no backend server, database, or secret API keys**.

---

## 1. Vercel Configuration

Use the following standard Vite static settings when importing the repository into Vercel:

| Setting | Value |
| :--- | :--- |
| **Framework Preset** | `Vite` |
| **Root Directory** | `./` |
| **Install Command** | `npm ci` |
| **Build Command** | `npm run build` |
| **Output Directory** | `dist` |

Because navigation between **Home**, **Sorting Lab**, **Learn**, and **About** is managed via client-side state at the root URL (`/`), no custom server rewrite rules are required for deep routes in `v0.1.0`.

---

## 2. Optional Environment Variable

AlgoMotion avoids misleading placeholder repository links. By default, when no repository URL is configured, clicking the header **GitHub** button displays a local build notice.

Once you publish your repository to GitHub, you can optionally configure:

```env
VITE_GITHUB_URL=https://github.com/<your-username>/algomotion-algorithm-visualizer
```

When set to a valid `https://github.com/<owner>/<repo>` URL at build time, the header **GitHub** pill automatically renders as an external link (`target="_blank" rel="noopener noreferrer"`).

---

## 3. Local Production Preview Checklist

Before publishing or deploying, verify the static build locally:

```bash
# Clean install and run unit tests
npm ci
npm test

# Build static production assets into dist/
npm run build

# Run browser E2E suite against the production preview server
npm run test:e2e

# Optionally preview manually in your browser
npm run preview
```
