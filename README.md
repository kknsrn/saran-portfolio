# Saran B — Developer Portfolio

Personal portfolio built with the MERN stack: a dark, animated React front end and an Express + MongoDB API.

**🔗 Live:** https://saran-portfolio-zros.onrender.com

## Features

- Animated hero with typewriter roles, a code-editor card and stats
- Aurora gradient background, cursor spotlight, scroll progress bar and a floating nav that highlights the active section
- Projects loaded from MongoDB (`/api/projects`) with filter tabs, 3D tilt and pointer-tracking glow — with a built-in fallback so the page never renders empty
- Scroll-linked experience timeline, skills grid and an infinite tech marquee
- Contact form saved to MongoDB with Zod validation, rate limiting and a honeypot against bots
- Admin-only endpoint to read messages (`Authorization: Bearer <ADMIN_KEY>`)
- Respects `prefers-reduced-motion`; fully responsive with a mobile menu

## Tech stack

React 18 · Vite · Framer Motion · Node.js · Express · MongoDB · Mongoose · Zod · Jest · Supertest · Vitest · GitHub Actions · Render

## Run locally

```bash
npm run install:all
cp server/.env.example server/.env   # set MONGO_URI and ADMIN_KEY
npm run dev:server                   # API on :5000
npm run dev:client                   # site on :5173
```

## Read contact messages

```bash
curl -H "Authorization: Bearer $ADMIN_KEY" https://<your-site>/api/messages
```

## Tests

```bash
npm test
```
