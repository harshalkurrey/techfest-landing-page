# Techfest, IIT Bombay — Landing Page

A fan-made, original landing page concept inspired by Techfest, IIT Bombay — Asia's largest science and technology festival. Built with plain HTML5, CSS3 and vanilla JavaScript only.

## Run it

No build step required. Just open `index.html` in any modern browser, or serve the folder:

```bash
npx serve .
# or
python3 -m http.server 8000
```

## Structure

```
techfest-landing-page/
├── index.html      # Markup for all sections
├── style.css       # Design tokens, layout, components, responsive rules
├── script.js       # Mobile nav, scroll reveal, counters, scrollspy
└── assets/
    └── favicon.svg # Brand mark used as the site favicon
```

## Features

- Sticky, scrollspy-enabled navbar with a mobile hamburger menu
- Animated CSS "orbit" hero visual (no images, no 3D libraries)
- Scroll-reveal animations and animated stat counters via `IntersectionObserver`
- Fully responsive from desktop down to small mobile screens
- Dark, glassmorphism-influenced visual style with a cyan/violet accent system
- Verified public facts only (footfall, event count, years running, etc.) — no invented statistics

## Notes

This is an independent, unofficial concept project built for a web-development exercise. It is not affiliated with or endorsed by Techfest or IIT Bombay. Official information: [techfest.org](https://techfest.org).
