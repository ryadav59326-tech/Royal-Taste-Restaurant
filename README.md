# 🍽️ Royal Taste Restaurant Website

A premium, fully responsive restaurant website built with **React + Vite + Tailwind CSS v3**.

## ✨ Features

- **Hero Section** – Full-bleed parallax hero with animated entrance
- **Navbar** – Sticky, transparent→solid on scroll, dark mode toggle, mobile hamburger
- **About** – Restaurant story, achievement stats, chef profiles
- **Menu** – 16 dishes across 4 categories with live filter tabs
- **Gallery** – 9-image masonry grid with keyboard-navigable lightbox
- **Table Booking** – Full-featured form with client-side validation + success state
- **Testimonials** – Auto-playing slider with manual controls, star ratings
- **Contact** – Contact form + info cards + Google Maps embed
- **Footer** – Social links, quick links, hours, copyright
- **Dark / Light Mode** – System-aware, persisted in localStorage
- **Scroll Animations** – IntersectionObserver-powered reveal effects
- **Back to Top Button** – Appears after 400px scroll
- **Loading Spinner** – Branded intro loader
- **SEO** – Meta tags, OG tags, semantic HTML

## 🚀 Quick Start

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # Production build → dist/
npm run preview   # Preview production build
```

## 📁 Folder Structure

```
src/
├── components/
│   ├── Navbar.jsx        # Navigation bar
│   ├── Hero.jsx          # Hero section
│   ├── About.jsx         # About + chefs
│   ├── Menu.jsx          # Menu with filter
│   ├── Gallery.jsx       # Gallery + lightbox
│   ├── Booking.jsx       # Table reservation form
│   ├── Testimonials.jsx  # Reviews slider
│   ├── Contact.jsx       # Contact form + map
│   ├── Footer.jsx        # Site footer
│   ├── LoadingSpinner.jsx
│   └── BackToTop.jsx
├── context/
│   └── ThemeContext.jsx  # Dark/light mode
├── data/
│   └── restaurantData.js # All menu, gallery, review data
├── hooks/
│   └── useScrollReveal.js # Scroll animation hook
├── App.jsx
├── main.jsx
└── index.css             # Tailwind + custom utilities
```

## 🎨 Design Tokens

| Token      | Value     | Use |
|------------|-----------|-----|
| Burgundy   | `#8B1A1A` | Primary CTA, badges |
| Gold       | `#C9A84C` | Accents, dividers, hover |
| Charcoal   | `#1C1917` | Dark backgrounds, body |
| Ivory      | `#FAF7F2` | Light backgrounds |
| Cream      | `#F5EDD6` | Alternate light sections |

**Typography**: Playfair Display (display) + Inter (body) — both from Google Fonts.

## 🌐 Deployment

**Vercel (recommended):**
```bash
npm run build
# Deploy dist/ folder on vercel.com
```
