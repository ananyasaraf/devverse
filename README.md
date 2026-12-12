# DEVVERSE – Explore My Digital Universe
A 3D portfolio: drive a car between six districts (Welcome, About, Skills, Projects, Experience, Contact).
Stack: Next.js 14 (App Router), React, TypeScript, three.js, React Three Fiber, Drei, Tailwind, Framer Motion, Zustand, Lucide.

## Run
`npm install` → `npm run dev` (dev) · `npm run build && npm run start` (production)

## Customize
Edit `src/data/portfolio.ts` (all placeholders). Add a project by adding an object to `projects`.
Put your resume at `public/resume.pdf`. District layout: `stops in `src/lib/layout.ts` (each has a distance along the road).

## Deploy
Push to GitHub and import in Vercel (no config needed).

## Notes
Vehicle uses a lightweight kinematic model (no Rapier). Models are procedural; no GLB assets or audio files are included yet.
If WebGL is missing or the scene errors, a plain accessible portfolio is shown.
