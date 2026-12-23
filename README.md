# Pages & Pastries 🧁📚

Haripur's first **women-only book & manga lounge** and **female home-bakery delivery platform** — a responsive, Pinterest-cozy web app MVP.

> 100% By Women, For Women • Haripur

Order fresh homemade desserts from Haripur's female home-bakers paired with your favorite novels & manga, while we build Haripur's first niqab-friendly safe-space book café.

---

## ✨ Features

- **Sticky pastel navbar** with the matcha + book logo and a "Join as Home Baker" CTA.
- **Interactive hero** — a layered, sunlit photo collage (strawberry cupcake, stacked books/manga, iced matcha) with cursor-driven 3D tilt and Framer Motion floating. Upgrades to a live `<model-viewer>` 3D model when configured.
- **Home-Baked Treats menu** with category filter tabs, real food photography, 3D hover-lift cards, and a pre-filled "Order via WhatsApp" button per item.
- **Book & Manga combo boxes** with Rent (7 days) / Buy toggles, a manga-volume picker, and WhatsApp ordering.
- **Home-chef partnership section** explaining the zero-investment model, plus an interactive registration modal with validation and a success state.
- **Phase 2 café teaser** for the women-only lounge, with a VIP waitlist that accepts a WhatsApp number or email and shows an instant confirmation badge.
- **Footer** with brand story, socials, Haripur delivery zones, and the project prototype tag.
- Graceful image fallback — any photo that fails to load swaps to a pastel gradient + emoji, so cards never show a broken image.

## 🛠 Tech Stack

- **React 18** + **Vite 5**
- **Tailwind CSS 3** (custom cream / blush / sage / cocoa palette)
- **Framer Motion** for animation
- **lucide-react** icons
- **@google/model-viewer** for the optional 3D hero
- Imagery from [Unsplash](https://unsplash.com)

## 🎨 Palette

| Token   | Hex       | Use                    |
| ------- | --------- | ---------------------- |
| `cream` | `#FFFDF9` | Background primary     |
| `blush` | `#FCE7F3` | Accent / pink surfaces |
| `sage`  | `#D1FAE5` | Accent / green surfaces|
| `cocoa` | `#4A3525` | Text & borders         |
| `line`  | `#F3E8E2` | Soft card borders      |

Headings use **Playfair Display**; body text uses **Plus Jakarta Sans**.

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm

### Install

```bash
npm install
```

### Environment variables

Copy the example file and fill in your values:

```bash
cp .env.example .env
```

| Variable               | Required | Description                                                        |
| ---------------------- | -------- | ------------------------------------------------------------------ |
| `VITE_WHATSAPP_NUMBER` | Yes      | WhatsApp number in international format, digits only (e.g. `923001234567`). Powers every "Order via WhatsApp" link. |
| `VITE_MODEL_URL`       | No       | URL to a `.glb` model. When set, the hero shows an interactive 3D `<model-viewer>` instead of the photo collage. |

### Run the dev server

```bash
npm run dev
```

Then open http://localhost:5173/.

> **Note on the folder name:** the `&` in the "Pages & Pasties" folder path breaks npm's `.bin` command shim on Windows, so `npm run dev` / `npm run build` can fail with a "module not found" error. Either rename the folder to remove the `&`, or run Vite directly:
>
> ```bash
> node "./node_modules/vite/bin/vite.js" --host
> ```

### Build for production

```bash
npm run build      # or: node "./node_modules/vite/bin/vite.js" build
npm run preview    # preview the production build locally
```

Output is written to `dist/`.

## 📁 Project Structure

```
src/
├── App.jsx                 # Composes all sections + the baker modal
├── main.jsx                # React entry point
├── index.css               # Tailwind layers + base styles
├── data.js                 # Products, boxes, images, WhatsApp helper, constants
└── components/
    ├── Navbar.jsx           # Sticky navigation + mobile menu
    ├── Logo.jsx             # Matcha + book SVG emblem
    ├── Hero.jsx             # Photo collage / 3D showcase
    ├── Menu.jsx             # Treats menu + filter tabs
    ├── Boxes.jsx            # Book & manga combo boxes
    ├── Partnership.jsx      # Home-baker partnership section
    ├── BakerModal.jsx       # Registration modal form
    ├── Cafe.jsx             # Phase 2 café teaser + waitlist
    ├── Footer.jsx           # Footer
    ├── TiltCard.jsx         # Reusable 3D tilt wrapper
    └── SmartImage.jsx       # Image with pastel fallback
```

## 📦 Scripts

| Command           | Description                       |
| ----------------- | --------------------------------- |
| `npm run dev`     | Start the Vite dev server         |
| `npm run build`   | Build for production into `dist/` |
| `npm run preview` | Preview the production build      |

## 📝 Notes

- This is a front-end prototype — the baker registration form and café waitlist show confirmation states but are not wired to a backend.
- Menu and box prices are placeholder values for the prototype.

---

_Digital Marketing Project Prototype · © 2026 Pages & Pastries, Haripur_
