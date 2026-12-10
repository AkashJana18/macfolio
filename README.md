# Macfolio

A desktop-style portfolio for Akash Jana, a Solana and Rust engineer. It boots
into a fake macOS desktop with a Finder of current projects, a PDF resume
viewer, a photo gallery, an articles browser, and a working terminal.

Live: [akash-macfolio.vercel.app](https://akash-macfolio.vercel.app)

![Macfolio preview](public/og.jpg)

## What you can do in it

- Browse six current projects in Finder, each with a write-up, screenshot, live
  link, and source link.
- Open `Resume.pdf` in a real PDF viewer and download it.
- Run `help`, `about`, `skills`, `projects`, `open projects`, and
  `sudo hire akash` in the terminal.
- Read recent writing in the Articles window.
- Switch between light and dark wallpapers.

The site is built for tablet and desktop screens. On phones it shows a short
fallback card with the resume, canonical portfolio, GitHub, and email.

## Stack

- React 19 and Vite 7
- Tailwind CSS 4
- Zustand for window state
- GSAP for the welcome animation
- react-pdf for the resume viewer

## Run locally

```bash
npm install
npm run dev
```

```bash
npm run build
npm run preview
npm run lint
```

## Content

All projects, articles, tech stack, and about copy live in
[`src/constants/index.js`](src/constants/index.js). Screenshots live in
`public/images/projects/` and the resume lives at `public/files/Akash-Jana-Resume.pdf`.

## Links

- Canonical portfolio: [akashjana.tech](https://akashjana.tech)
- Next.js portfolio: [akashjana.vercel.app](https://akashjana.vercel.app)
- GitHub: [github.com/AkashJana18](https://github.com/AkashJana18)
- LinkedIn: [linkedin.com/in/akashjana](https://linkedin.com/in/akashjana)
- Email: [akashjana663@gmail.com](mailto:akashjana663@gmail.com)

## License

Personal project. The copy, images, and resume are not licensed for reuse.
Code structure is free to learn from.
