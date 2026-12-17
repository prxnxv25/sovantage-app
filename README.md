# SOVantage brand website

Single page React and Vite site based on the SOVantage Capability Overview. It retains the earlier site's smooth scrolling, scroll-triggered text reveals, cursor-responsive Three.js particle morphs, and responsive menu, with a redesigned card-based interface. The website wordmark is text only. `public/sovantage-logo.png` is the supplied logo with a transparent background for reuse outside the site.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`.

## Project map

- `src/App.jsx` — page sections and interactions
- `src/content.js` — copy derived from the capability deck and existing site contact details
- `src/hooks.js` — scrolling, reveal and active-section behaviour
- `src/three/` — particle forms and shaders
- `src/styles.css` — responsive layout, palette and motion
- `public/sovantage-logo.png` — supplied SOVantage logo
