# Sean Villanueva — Portfolio

Personal portfolio of **Sean Warren M. Villanueva**, a fourth-year BSIS student and aspiring web developer from Santa Maria, Bulacan, Philippines.

**Live site:** https://my-portfolio-eta-azure-52.vercel.app/

<!-- Add a screenshot of the site here, for example: ![Portfolio screenshot](docs/screenshot.png) -->

## About

A single-page portfolio that showcases the **Pharxmaco** drugstore POS, inventory, and sales forecasting system I built as a team project, along with my education, toolkit, and contact details.

## Features

- Scroll-driven 3D hero and intro animation, with a pause button and support for reduced-motion settings
- Interactive walkthrough of the pharmacy system (point of sale, inventory, transaction history)
- Sales forecasting preview and a short case study of the project
- Responsive layout for desktop and mobile
- Accessible navigation: skip link, keyboard support, and labelled landmarks
- Downloadable résumé (PDF)

## Tech stack

Next.js, React, TypeScript, Three.js, GSAP, lucide-react, and custom CSS. Hosted on Vercel.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

## Build

```bash
npm run build
npm start
```

## Project structure

```text
app/          Pages, global styles, and helper modules (profile data lives in app/lib/portfolio-profile.ts)
components/   UI sections (hero, project walkthrough, forecast preview, about, footer)
public/       Static files, including the résumé in public/downloads/
```

## Editing the content

Most text and links (name, contact details, GitHub link, résumé path, project details, extra projects, screenshots) are in `app/lib/portfolio-profile.ts`.

## The Pharxmaco project

Built with PHP, CodeIgniter 4, MySQL, HTML, CSS, JavaScript, and jQuery/AJAX. Live demo: https://silver-fly-191014.hostingersite.com/

## Contact

- Email: villanuevasean0918@gmail.com
- GitHub: https://github.com/wakasa18
