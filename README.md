# Pelveon

Premium landing page for Pelveon, a technology studio designing and engineering custom digital products.

## Stack

- React 19 + Vite
- Plain CSS (no CSS framework)
- Framer Motion
- Self-hosted Inter and Fraunces variable fonts
- Graphik and GT Super font stacks with those bundled fallbacks

## Scripts

| Command           | Description                  |
| ----------------- | ---------------------------- |
| `npm run dev`     | Start the development server |
| `npm run build`   | Build for production         |
| `npm run preview` | Preview the production build |
| `npm run lint`    | Run Oxlint                   |

## Structure

```
src/
  components/
    Navbar.jsx            Navigation and Let's Talk CTA
    Hero.jsx              Hero copy, headline and CTAs
    Typewriter.jsx        Looping ghost-typewriter wordmark
    HeroVisual.jsx        Floating composition stage
    BrowserShowcase.jsx   Website interface preview
    SaasShowcase.jsx      SaaS platform preview
    MobileShowcase.jsx    Mobile application preview
    Icon.jsx              Shared stroke icon set
  App.jsx                 Page composition
  App.css                 Stage, mockup and art-direction styles
  index.css               Tokens, reset and page lighting
  main.jsx                Application entry point
```
