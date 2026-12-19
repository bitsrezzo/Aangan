# Aangan Foundation
A fictional foundation demo with AI-generated images and illustrative stories.

## View the demo
Extract the entire archive. With Node.js installed, double-click Open Aangan.cmd on Windows or run node serve.cjs and open http://127.0.0.1:3278. The production export in out includes local fonts, scripts and photos. No install is needed for preview.

## Edit
Use Node.js 22.12 or newer. Run npm ci then npm run dev. Edit app/page.tsx and app/globals.css. Run npm run build to regenerate out. Serve out at the root of a static host.

## Motion
The carousel responds to arrows, progress segments and horizontal swipes. Lenis runs on the GSAP ticker. ScrollTrigger drives the hero parallax, staggered reveals and river zoom. The system reduced motion preference disables smooth scrolling and transitions on load.
