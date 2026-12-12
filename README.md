# Spectra 2027: Responsive College Event Portal

A responsive website for a college festival, built with **HTML5, CSS3 and JavaScript** only (no frameworks).

**Author:** Vaishnavi Tiwari, B.Tech CSE (AI & ML), ABES Engineering College

> Event names, dates and contacts are sample data. Edit `js/data.js` to change them.

## Pages

| Page | File | Features |
|---|---|---|
| Homepage | `index.html` | Countdown timer, announcement ticker, featured events, announcements |
| Events | `events.html` | Event cards, category filter, search, Day 1/2/3 schedule tabs |
| Registration | `register.html` | Form validation, teammate boxes for team events, confirmation ticket |
| Gallery | `gallery.html` | Photo grid, category filter, full-screen lightbox |
| Contact | `contact.html` | Contact details, message form, FAQ |

## Folder Structure

```
spectra-portal/
├── index.html, events.html, register.html, gallery.html, contact.html
├── css/style.css     All styles (mobile-first)
└── js/
    ├── data.js       All content (events, schedule, announcements, gallery)
    ├── script.js     Shared: mobile menu + createEventCard()
    ├── home.js       Homepage
    ├── events.js     Events page
    ├── register.js   Registration page
    ├── gallery.js    Gallery page
    └── contact.js    Contact page
```

## How It Works

1. `data.js` stores all content as arrays of objects.
2. Each page loads `data.js`, `script.js` and its own JS file.
3. The page's JS file loops through the data with `forEach`, builds HTML with template strings, and puts it on the page with `innerHTML`.
4. Buttons and inputs use `addEventListener` to react to clicks and typing.

## Responsive Breakpoints

| Width | Layout |
|---|---|
| Below 600px | One column, hamburger menu |
| 600px and above | Two-column cards and form |
| 900px and above | Full navbar, three-column cards, four-column gallery |

## Run Locally

Open `index.html` in any browser.

## Host on GitHub Pages

1. Create a public repository named `spectra-event-portal` and upload all files.
2. Go to **Settings → Pages**, choose branch `main` and folder `/ (root)`, then click **Save**.
3. The site goes live at `https://<your-username>.github.io/spectra-event-portal/`.
