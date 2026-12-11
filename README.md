# Moutia Laarfaoui — portfolio

A responsive Next.js App Router portfolio using Tailwind CSS, React Three Fiber, Drei, and Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Personalize

- Replace the concept cards in `src/app/page.tsx` with real projects and links.
- Update the example contact address and social links in `src/app/page.tsx`.
- The hero portrait uses `public/moutia-laarfaoui-cutout.png`; the original is preserved as `public/moutia-laarfaoui-original.png`.


Contact submissions use a prefilled mailto: message addressed to moutialaarfaoui@gmail.com. Visitors need a configured email app to send it.

## Deploy to GitHub Pages

The `Deploy portfolio to GitHub Pages` workflow builds and deploys the static export whenever you push to `main`.

In the repository settings, open **Pages** and set **Build and deployment → Source** to **GitHub Actions**. The portfolio will be published at `https://moutialaarfaoui-star.github.io/my-portfolio/`.