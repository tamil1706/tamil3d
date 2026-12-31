# Muthu Tamilarasan — Immersive 3D Developer Portfolio

Built with React, TypeScript, Vite, Tailwind CSS v4, Three.js (`@react-three/fiber` & `@react-three/drei`), GSAP ScrollTrigger, Framer Motion, and Lenis.

## Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Drop-in Hero Portrait Video (Google Flow / Runway)

The portfolio currently showcases your **authentic** portrait photograph (`public/assets/muthu-portrait.jpg`) inside an interactive 3D glass holographic frame with parallax depth and cinematic lighting — no artificial face was generated.

When you generate your looping portrait animation in Google Flow or Runway:
1. Export it as MP4 (`hero-portrait.mp4`) and optionally WebM (`hero-portrait.webm`).
2. Place the file(s) inside `public/media/`.
3. Open `src/data/portfolio.ts` and change:
   ```ts
   portraitVideoEnabled: true,
   ```
The hero automatically crossfades from your real poster image into the looping video, and gracefully falls back to the photo if the video fails to load or on reduced-motion preferences.

## Optional Silent Contact Form Delivery

By default, submitting the contact form opens the visitor's email client pre-filled to `tamilarasan380150@gmail.com` (works zero-backend on Netlify/Vercel).

To enable silent form submission, add `.env.local` (or hosting env vars):
- **Web3Forms**: `VITE_WEB3FORMS_KEY=your_access_key`
- **Custom endpoint / Formspree**: `VITE_CONTACT_ENDPOINT=https://formspree.io/f/your_id`
