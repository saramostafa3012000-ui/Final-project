# Sara Mostafa — Front End Developer Portfolio

A personal portfolio website built with pure HTML, CSS (Tailwind), and JavaScript. No frameworks or build tools required — just open in a browser.

---

## Project Structure

```
├── index.html        # Home page (hero, skills, featured projects)
├── about.html        # About page (bio, skills, education)
├── projects.html     # Full projects listing
├── contact.html      # Contact form + info
└── JS/
    └── main.js       # Shared JavaScript for all pages
```

---

## Pages

| Page | Description |
|------|-------------|
| `index.html` | Landing page with hero section, skills grid, and 3 featured projects |
| `about.html` | Bio, technical skills, education, tools, and languages |
| `projects.html` | Full grid of 6 projects with tech tags and links |
| `contact.html` | Contact form with validation + direct contact info |

---

## Features

- Dark / Light mode toggle — persisted via `localStorage`
- Active nav link highlighting based on current page
- Contact form with client-side validation (name, email regex, message)
- Smooth scroll for anchor links
- Fully responsive layout using Tailwind CSS utility classes

---

## Tech Stack

| Technology | Usage |
|------------|-------|
| HTML5 | Page structure and semantics |
| Tailwind CSS (CDN) | Styling and responsive layout |
| Font Awesome 6 | Icons |
| Google Fonts (Inter + Space Grotesk) | Typography |
| Vanilla JavaScript (ES6+) | Theme toggle, form handling, nav state |

> No npm, no build step. Tailwind is loaded via CDN.

---

## JavaScript — `JS/main.js`

All pages share a single JS file. It runs after `DOMContentLoaded` and handles:

- `initTheme()` — reads `localStorage` and applies dark/light class to `<html>`
- `toggleTheme()` — switches theme and updates the moon/sun icon
- `setActiveNavLink()` — highlights the current page link in the nav
- Contact form submission — validates inputs, simulates send with a 1.5s delay, then resets the form
- `showFormMessage()` — displays success/error feedback below the form
- Smooth scroll — intercepts `<a href="#...">` clicks

---

## How to Run

No setup needed. Just open `index.html` in any browser.

```bash
# Or serve locally with any static server, e.g.:
npx serve .
```

---

## Contact

- Email: saramostafa3012000@gmail.com
- LinkedIn: [linkedin.com/in/sara-mostafa-b3a553343](https://www.linkedin.com/in/sara-mostafa-b3a553343/)
- Location: Cairo, Egypt

---

© 2025 Sara Mostafa
