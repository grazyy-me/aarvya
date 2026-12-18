<p align="center">
  <img src="docs/images/banner.png" alt="AARVYA — premium animated saree e-commerce website" width="100%">
</p>

<h1 align="center">AARVYA — By S&amp;A</h1>

<p align="center">
  A premium, animated saree e-commerce website — cinematic silk intro, editorial collections,
  bilingual (English / తెలుగు), and a complete front-end shopping flow.
</p>

<p align="center">
  <a href="https://grazyy-me.github.io/aarvya/"><b>Live demo</b></a> ·
  <a href="#features">Features</a> ·
  <a href="#made-using">Made using</a> ·
  <a href="#run-locally">Run locally</a> ·
  <a href="#deploy">Deploy</a>
</p>

<p align="center">
  <img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white">
  <img alt="CSS3" src="https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white">
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-ES%20Modules-F7DF1E?logo=javascript&logoColor=black">
  <img alt="GSAP" src="https://img.shields.io/badge/GSAP-ScrollTrigger-88CE02?logo=greensock&logoColor=black">
  <img alt="WebGL" src="https://img.shields.io/badge/WebGL-silk%20shader-990000?logo=webgl&logoColor=white">
  <img alt="No build step" src="https://img.shields.io/badge/build-none-5A1210">
</p>

---

## Overview

**AARVYA** is a luxury storefront for handloom and designer sarees. It opens with a
cinematic intro — the circular AARVYA seal appears, florals drift in, and a WebGL Banarasi
silk drape sweeps across the screen to reveal the hero — then flows through editorial
sections into a full shopping experience: collections, colour browsing, product galleries,
cart, wishlist, accounts and checkout.

It is a **fully static site**: plain HTML, CSS and JavaScript modules, no framework and no
build step. Open it with any static server or host it free on GitHub Pages.

## Features

**Experience**
- Cinematic intro: logo reveal → floating florals → real-time **WebGL silk drape** (vertex
  ripples + sheen shading) → staggered hero reveal → logo docks into the header
- Smooth scrolling (Lenis) and scroll-triggered editorial reveals (GSAP ScrollTrigger)
- Hover / tap **spotlight** on cards, keyboard accessible
- **English ↔ తెలుగు** language switch with a crossfade and no layout jump (choice remembered)
- Fully responsive — custom phone layouts, swipe rails and a full-screen menu
- `prefers-reduced-motion` respected; `?static` URL flag renders everything settled

**Landing sections**
1. **Hero** — "Sarees woven with Culture"
2. **New Arrivals** — four colour stories with pagination
3. **Sarees by Origin** — Tulip, Kota Doria, Mangalagiri, Lotus Embroidery, Partywear
4. **Shop by Color** — seven colour capsules with progress bar
5. **Best Sellers** — arch-topped staircase of five favourites
6. **Contact** — details, validated form, quote panel and Hyderabad location map

**Shop (front-end commerce)**
- 25 products across 7 collections with full galleries
- New Arrivals, Collections, Shop by Color and Best Sellers listing pages with filters
- Product pages: gallery with swipe, dots and thumbnails, details, Add to Bag, Wishlist, Buy Now
- Full-screen **search** (name, colour, type, description — both languages)
- **Cart** with quantity steppers and totals, **wishlist** (no login needed)
- **Sign up / log in**, **checkout** gated by login, Hyderabad-pincode delivery check,
  order review, confirmation and **account** page with past orders
- Journey-aware **Back** button and history that remembers filters and scroll position

> **Note:** shop data (accounts, cart, orders) is stored in the visitor's browser
> (`localStorage`). There is no server or payment gateway yet — orders are test orders.
> See [Roadmap](#roadmap).

## Made using

| Area | Technology |
|---|---|
| Markup & styles | HTML5, CSS3 (custom properties, grid, clip-path masks, scroll-snap) |
| Logic | Vanilla JavaScript — native ES modules, no framework, no bundler |
| Animation | [GSAP](https://gsap.com) + ScrollTrigger, [Lenis](https://lenis.darkroom.engineering) smooth scroll |
| 3D / graphics | Raw **WebGL** shader for the silk drape; canvas-drawn logo, silk texture and florals; hand-built SVG decor |
| Typography | Google Fonts — Cormorant, Cormorant Garamond, Great Vibes, Jost, Noto Serif Telugu |
| Photography | [Unsplash](https://unsplash.com) (free licence), served from the Unsplash CDN — see [CREDITS.md](CREDITS.md) |
| State | `localStorage` / `sessionStorage` (cart, wishlist, auth prototype, orders, journey trail) |
| Dev server | Python `http.server` with caching disabled (`tools/serve.py`) |

## Run locally

Requires Python 3 (or any static file server).

```bash
git clone https://github.com/grazyy-me/aarvya.git
cd aarvya
python tools/serve.py
```

Open **http://localhost:4174**.

> Opening `index.html` directly from the file system will not work — ES modules need to be
> served over `http://`. Photos load from the Unsplash CDN, so an internet connection is needed.

## Deploy

**GitHub Pages:** repository → **Settings → Pages** → *Deploy from a branch* → branch
`main`, folder `/ (root)` → **Save**. The site goes live at
`https://grazyy-me.github.io/aarvya/` within a minute or two. All paths are relative, so the
sub-path just works.

It also deploys as-is to **Vercel**, **Netlify** or **Cloudflare Pages** (no build command,
output directory = project root).

## Project structure

```
index.html              landing page (intro, hero, sections 2–5, contact)
new-arrivals.html       listing — filter by colour & collection
collections.html        sarees by origin → per-collection listing
color.html              shop by colour board → colour results
best-sellers.html       best sellers listing
product.html            product detail (?p=<id>)
cart.html · wishlist.html · login.html · signup.html
checkout.html · order.html · account.html
contact.html            redirects to index.html#contact

css/
  base.css              brand colour tokens, reset
  intro.css · hero.css  intro experience, header and hero
  section2–5.css        landing sections
  contact.css           contact section
  commerce.css          shop pages, search overlay, toasts

js/
  main.js               landing entry point (sections, i18n, scroll, intro)
  intro.js              intro choreography (GSAP)
  fabric.js             WebGL silk drape
  scroll.js             Lenis + ScrollTrigger wiring
  section2–5.js         landing section data + reveals
  spotlight.js          shared card hover/select interaction
  contact.js            contact form + brand contact config
  i18n.js               English / Telugu dictionary + switching
  media.js              every photograph in one place (slots → CDN URLs)
  products.js           product catalogue — the single source of product truth
  store.js              cart, wishlist, auth prototype, address, orders
  commerce.js           shared header + all shop pages
  search.js · trail.js  search overlay · journey-aware Back
  vendor/               gsap · ScrollTrigger · lenis

assets/img/
  logo.png              AARVYA seal
  fabric-tex.jpg        Banarasi silk texture for the drape
  florals/              intro flower sprites
  decor/                gold line-art, blossoms, leaves, lotus, bowls, map, leaf shadows

docs/                   build notes and README images
tools/serve.py          no-cache dev server
```

## Customising

- **Photos** — every image slot is named in `js/media.js` (`SLOTS` for the landing page,
  `PRODUCT_PHOTOS` for products). Point any slot at a local file such as
  `'assets/img/hero.jpg'` to use your own shoot.
- **Products & prices** — edit `js/products.js`. Prices marked `priceConfirmed: false` show an
  "indicative price" note.
- **Text & translations** — `js/i18n.js` (English and Telugu side by side).
- **Contact details** — the `BRAND` object in `js/contact.js`.
- **Delivery area** — `DELIVERY` in `js/store.js` (currently Hyderabad / Secunderabad pincodes).
- **Colours** — tokens in `css/base.css`.

## Roadmap

- [ ] Backend API (Node.js + Express + MongoDB) for products, users and orders
- [ ] Secure server-side authentication (JWT)
- [ ] Admin dashboard — add/edit products, upload photos, manage orders
- [ ] Payments via Razorpay (UPI / cards)
- [ ] Order confirmation emails
- [ ] Stock / availability tracking and real reviews
- [ ] Product videos

## Build notes

A detailed stage-by-stage log of how every section, animation and shop flow was built lives in
[docs/BUILD-NOTES.md](docs/BUILD-NOTES.md).

## Credits

- Photography from [Unsplash](https://unsplash.com) — photographers listed in [CREDITS.md](CREDITS.md)
- Logo, silk texture, florals and decorative artwork created for this project
- [GSAP](https://gsap.com) and [Lenis](https://github.com/darkroomengineering/lenis) (bundled in `js/vendor/` under their own licences)

---

<p align="center">Made by <a href="https://github.com/grazyy-me">grazyy-me</a></p>
