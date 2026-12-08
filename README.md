<h1 align="center">Babatunde Awo | Portfolio</h1>

<p align="center">A fast, responsive, installable portfolio built with plain HTML, CSS and JavaScript.</p>

<p align="center">
  <a href="https://github.com/babatundeawo/portfolio-website/actions/workflows/deploy.yml"><img alt="Deploy status" src="https://github.com/babatundeawo/portfolio-website/actions/workflows/deploy.yml/badge.svg"></a>
</p>

<p align="center">
  <a href="https://babatundeawo.github.io/portfolio-website/">Live site</a> ·
  <a href="https://github.com/babatundeawo/portfolio-website/issues">Report an issue</a>
</p>

## About

This is the personal portfolio of Babatunde Awo, a web developer in training. It introduces who I am, what I'm learning, the projects I've built and how to get in touch.

## Features

- Home, About, Skills, Projects, Resume and Contact sections
- Project filter by technology
- Light and dark themes that follow your device and remember your choice
- Installable on Android and iPhone, and works offline
- Resume download button (placeholder file until a real resume is added)
- Contact form with validation that opens your email app
- Keyboard accessible, with visible focus and reduced-motion support
- No third-party requests: fonts and icons are self-hosted

## How to use it

Open the live site. On Android Chrome, choose Install when prompted. On iPhone Safari, tap Share, then Add to Home Screen.

## Tech stack

HTML5, CSS3, vanilla JavaScript, a hand-written service worker, and GitHub Pages deployed with GitHub Actions.

## Project structure

```
index.html              Main page
style.css               Design tokens and styles
script.js               Theme, menu, filter, form and install logic
theme-init.js           Sets the theme before first paint
sw.js                   Offline support and safe updates
manifest.webmanifest    Install details
offline.html, 404.html  Offline and not-found pages
resume.pdf              Placeholder resume
assets/                 Fonts, icons, social image
docs/                   Deployment and customising guides
.github/                Deploy workflow and Dependabot
```

## Credits

- Fonts: [Bricolage Grotesque](https://github.com/ateliertriay/bricolage) and [Inter](https://rsms.me/inter/), both under the SIL Open Font License 1.1, via Fontsource.
- Icons and artwork are original SVG and PNG made for this project.

See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) and [docs/CUSTOMIZING.md](docs/CUSTOMIZING.md) for maintenance guides.
