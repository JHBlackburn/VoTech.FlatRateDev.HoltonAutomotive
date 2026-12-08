# Development Workflow

Unless the user explicitly instructs otherwise, start each new task on a new
branch from the latest `origin/main`.

At the end of each completed request:

1. Run the relevant local verification checks.
2. Commit the changes and push the working branch to `origin`.
3. Open a pull request against `main`, or update the existing PR for follow-up changes.
4. Check that Vercel successfully deploys the pushed branch as a preview.
5. Return both the pull request link and the Vercel preview link, with the verification results.

Do not merge the pull request or deploy to production unless the user asks for that separately.

# Deployment Rules for React Router + Vercel

This project uses React Router v7 with Vite and may use framework mode / SSR.

Do not assume the Vercel output directory is `dist`.

Before changing deployment config:
1. Inspect `package.json`, `vite.config.*`, `react-router.config.*`, and `vercel.json`.
2. Run `npm run build`.
3. Inspect the actual generated output folders.
4. Make Vercel match the real output.

For SSR React Router apps on Vercel:
- Use `@vercel/react-router`.
- Include `vercelPreset()` in `react-router.config.ts`.
- Do not hardcode `"outputDirectory": "dist"` in `vercel.json`.
- Prefer Vercel's React Router framework support and keep `vercel.json` minimal.

For static SPA React Router apps:
- Confirm `ssr: false`.
- Confirm the actual static output folder.
- Use the actual generated folder, usually `build/client`, unless the app is plain Vite and truly emits `dist`.

The recurring failure to avoid:

`Error: No Output Directory named "dist" found after the Build completed.`
