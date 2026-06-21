# Franzyn — Creative Portfolio

A premium, production-ready portfolio for **Franzyn Tan** — Graphic Designer ·
Social Media Manager · Architecture Student. Built with React 18, Vite, Tailwind
CSS, React Router v6, and Framer Motion.

**Theme:** wine-red + warm cream editorial look (matching the Canva design), with
the fonts **Great Vibes** (the script "Creative" wordmark), **Playfair Display**
(italic section headings), and **Montserrat** (body + labels). Includes a
a filterable masonry work grid, and animated project modals.

---

## 🚀 How to run this project

You need **Node.js 18+** installed.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (opens http://localhost:5173)
npm run dev

# 3. Build for production
npm run build

# 4. Preview the production build locally
npm run preview
```

---

## 🎨 How to customize

Almost everything is data-driven — you rarely need to touch the components.

### 1. Your details, name & links
Edit **`src/data/site.js`**:
- `name`, `fullName`, `initials`, `roles`, `tagline`, `location`, `email`
- `socials` — your Instagram, Behance, LinkedIn, Dribbble, etc.
- `resumeUrl` — link to your CV/résumé PDF
- `navLinks` — the navbar items

### 2. Use your exact photos  ⭐
Save your three photos in **`public/photos/`** with these exact file names —
they'll appear automatically (until then, a neutral placeholder shows):

| File | Where it shows |
|---|---|
| `public/photos/cover.jpg` | Hero / cover (you with the cocktail glass) |
| `public/photos/about.jpg` | About Me (seated, cream dress) |
| `public/photos/education.jpg` | Education (standing, leopard top) |

That's it — no code changes needed. (See `public/photos/README.txt`.)

### 3. Featured projects
Edit **`src/data/projects.js`**. Each project has a `cover`, a `gallery`,
`results` metrics, `tags`, and `categories`. To use your own images:
- Put files in **`public/work/`** and reference them as `'/work/name.jpg'`, **or**
- Keep the `picsum.photos` placeholders (stable seeds) while you gather assets.

The filter bar is generated from the `categories` array at the top of the file —
a project shows up under any category listed in its `categories`.

### 4. Skills, experience & education
- **`src/data/skills.js`** — the three discipline columns + the tools grid
- **`src/data/experience.js`** — work history and education cards

### 5. Colors, fonts & theme
- **`tailwind.config.js`** — the palette and fonts:
  - `ink` / `wine` = the wine red (`#6d1116`), `cream` = warm off-white,
    `terra` = the antique-gold accent, `stone` = dusty-rose muted text.
  - Fonts: `script` (Great Vibes), `display` (Playfair Display), `sans` (Montserrat).
- **`index.html`** — the Google Fonts `<link>` if you change typefaces.
- **`src/index.css`** — base styles, buttons (`.btn-primary`), `.eyebrow`,
  `.display`, `.script`, and the section system.
- Sections alternate **wine** and **cream** backgrounds. The wine theme is
  locked on via `class="dark"` on `<html>` in `index.html`.

### 6. Make the contact form actually send
The form currently opens the visitor's mail client (`mailto:`). For real
submissions without a backend, wire up a service in **`src/sections/Contact.jsx`**
inside `onSubmit`:

- **Formspree** — POST `form` to `https://formspree.io/f/your-id`
- **EmailJS** — `emailjs.send(serviceId, templateId, form, publicKey)`

---

## 📦 Deploying

This is a static site — deploy the `dist/` folder anywhere.

**Vercel / Netlify (easiest):**
1. Push this folder to a GitHub repo.
2. Import it on [vercel.com](https://vercel.com) or [netlify.com](https://netlify.com).
3. Framework preset: **Vite**. Build command: `npm run build`. Output: `dist`.

> Because the app uses client-side routing (React Router), add a catch-all
> rewrite so deep links work:
> - **Vercel** → already handled by the Vite preset.
> - **Netlify** → add a `public/_redirects` file containing: `/*  /index.html  200`
> - **GitHub Pages** → set `base: '/<repo-name>/'` in `vite.config.js`.

---

## 🗂 Project structure

```
src/
├── components/      Navbar, Footer, ProjectCard, ProjectModal, Dots, Photo, …
├── sections/        Hero, About, Skills, Work, Experience, Education, Contact
├── pages/           Home, NotFound
├── data/            site, projects, skills, experience  ← edit these
├── App.jsx          Routes + layout
├── main.jsx         App entry (Router)
└── index.css        Tailwind layers + design system
```

---

## ✨ Features

- Fixed responsive navbar with an animated mobile menu
- Animated hero with portrait, role card, and a scrolling marquee
- Filterable **masonry** work grid with smooth layout animations
- Beautiful project **modal** (gallery, metrics, meta) with Framer Motion
- Timeline-style experience + education cards
- Validated contact form with success state + social links
- Locked wine-red theme for a consistent, premium look
- Accessible: skip link, focus rings, keyboard-closable modal, reduced-motion support
- Fast: lazy-loaded images, no heavy UI libraries

Built with intent. Make it yours.
