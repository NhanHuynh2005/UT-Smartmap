<div align="center">

<img src="docs/logo.svg" alt="UT SmartMap logo" width="96" height="96">

# UT SmartMap

**Time-aware walking directions for the University of Toledo Main Campus.**
Routes change with the clock: when a building closes, the map stops sending you through it.

[![Open the live map](https://img.shields.io/badge/Open%20the%20live%20map-003e7e?style=for-the-badge&logo=googlemaps&logoColor=white)](https://nhanhuynh2005.github.io/UT-Smartmap/)

![Built with ArcGIS Pro](https://img.shields.io/badge/data-ArcGIS%20Pro-2C7AC3?style=flat-square)
![Plain HTML and JavaScript](https://img.shields.io/badge/site-HTML%20%2B%20JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Hosted on GitHub Pages](https://img.shields.io/badge/hosted%20on-GitHub%20Pages-222222?style=flat-square&logo=github)
![10 languages](https://img.shields.io/badge/languages-10-ffd200?style=flat-square)
![Works offline](https://img.shields.io/badge/works-offline-003e7e?style=flat-square)
![No tracking or cookies](https://img.shields.io/badge/privacy-no%20tracking-2ea44f?style=flat-square)

</div>

---

## Contents

- [Why UT SmartMap](#why-ut-smartmap)
- [Features](#features)
- [Screenshots](#screenshots)
- [How it works](#how-it-works)
- [Privacy](#privacy)
- [Languages](#languages)
- [Project files](#project-files)
- [Updating the map](#updating-the-map)
- [Credits and data sources](#credits-and-data-sources)

---

## Why UT SmartMap

Most campus maps show where buildings are, but not **whether you can walk through them right now**.
At 8 PM a shortcut through a building may be locked; on a winter break every building may be closed.
UT SmartMap knows each building's hours and the university calendar, so the route it gives you is one you can actually walk **at the time you're walking**.

> **Not an official University of Toledo service.** This is a student GIS project by **Nhan Huynh**, Data Analytics, The University of Toledo.

---

## Features

### Finding your way

| | Feature | What it does |
|:-:|---|---|
| 🕒 | **Routes that follow the clock** | Uses the current campus time (Eastern Time) by default. Closed buildings are avoided; the route shows the detour they cause. |
| 📅 | **University calendar** | On days when offices are closed, every building is treated as closed. Break days without classes keep normal hours. |
| 🔎 | **Search buildings, residences and rooms** | Type a name, a building code or a room number (for example *Room 1010*). The list shows every place, grouped, with a quick way to clear it. |
| 🗺️ | **Route options** | Pick from up to three other ways to walk, or drag the route line to pass through a place you choose. A dashed line keeps showing the fastest path. |
| 📌 | **Stops along the way** | Going to several classes? Add stops between A and B, drag them on the map, and share the whole route with a link. |
| 🏢 | **Prefer indoors** | Cold or rain? Choose how many extra minutes you'll accept to walk more of the way inside open buildings. |
| 🏛️ | **Building cards** | Click a building to see its code and today's hours, open the full week with *More hours*, and set it as your start or destination. |

### On the move

| | Feature | What it does |
|:-:|---|---|
| 📍 | **Live location tracking** | Follow your position as you walk. The route and minutes update, and the map tells you when you arrive. |
| 🗣️ | **Step-by-step and spoken directions** | Every turn written out, read aloud on request, and announced as you walk with voice guidance. |
| 🧭 | **Compass and map rotation** | North, east, south or west up, two-finger twist, or let your phone's compass face the map your way. |
| 📶 | **Works without internet** | After your first visit, the map, routes and building hours keep working with no connection. You can also add it to your home screen like an app. |
| 📱 | **Works on phones** | Bottom-sheet menu, large touch targets, pinch to zoom, drag A, B or any stop to an exact door. Click a point to highlight it, then click a building to move it there. |

### Make it yours

| | Feature | What it does |
|:-:|---|---|
| 🌐 | **10 languages** | English, Tiếng Việt, 日本語, हिन्दी, नेपाली, 简体中文, 한국어, العربية, Español, Français. |
| 🌍 | **Time zones** | Campus time is the default. Visiting or planning from far away? Show every time in your own time zone. |
| 🌗 | **Light and dark mode** | Follows your device, or pick light or dark yourself. The choice carries across open tabs. |
| 🛰️ | **Two backgrounds** | A clean *Simple* map or *Satellite* imagery. |
| ♿ | **Accessible by design** | Keyboard friendly, screen-reader labels, colour-blind-safe colours, and *reduced motion* respected (movement stops, but buttons still show feedback). |
| 🆕 | **Updates panel** | A public "What's new" log, one entry per day, in every language. |

---

## Screenshots

<p align="center">
  <img src="docs/desktop.png" alt="UT SmartMap on a computer: the directions panel with step-by-step directions, and the campus map with the walking route" width="900"><br>
  <sub><b>On a computer</b>: route, minutes, detours and step-by-step directions beside the map.</sub>
</p>

<table align="center">
  <tr>
    <td align="center" width="50%">
      <img src="docs/phone-tracking.png" alt="Live tracking on a phone, with the next turn shown at the bottom of the map" width="280"><br>
      <sub><b>Live tracking</b>: your position, the route ahead and the next turn.</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/phone-vietnamese.png" alt="UT SmartMap on a phone in Vietnamese" width="280"><br>
      <sub><b>Your language</b>: the whole interface in Tiếng Việt.</sub>
    </td>
  </tr>
</table>

---

## How it works

```mermaid
flowchart LR
    A[ArcGIS Pro project<br/>paths, buildings, hours] -->|export_for_website.py| B[campus.json]
    C[University calendar] --> D[calendar.json]
    E[Translations] --> F[i18n/*.json]
    J[engine.js<br/>routing] --> G
    K[app.js<br/>map and panel] --> G
    B & D & F --> G[build_site.py]
    G --> H[index.html<br/>one self-contained page]
    G --> L[sw.js + manifest + icons<br/>offline and install]
    H & L --> I[GitHub Pages]
```

1. **The data comes from ArcGIS Pro.** The walking network (outdoor and indoor paths), building outlines and opening hours are exported to `campus.json`. Each path's `Walk_time` is its length at **1.22 m/s (4.0 ft/s)**, the walking speed used in traffic engineering for pedestrians (Knoblauch et al., 1996).
2. **Everything is built into one page.** `build_site.py` puts the data, the calendar, the routing engine, the page code and the translations into a single `index.html`. No server or database is needed. It also writes `sw.js`, a small helper that saves a copy of the site on your device so it keeps working offline.
3. **Your browser finds the route.** When you choose a start, destination and time, the page:
   - Works out which buildings are closed at that moment (or on that calendar day),
   - Blocks the paths inside them,
   - Finds the fastest route with **Dijkstra's algorithm**, using real walking minutes.
4. **It matches ArcGIS Pro.** Presidents Hall → University Hall at 20:30 comes out at **1,185 m and 16.2 minutes** on the website and **1,186 m** in the ArcGIS Pro network.

---

## Privacy

- 🔒 **No accounts, cookies or analytics.** The page doesn't record who visits.
- 📍 **Your location never leaves your phone.** Live tracking only runs while you switch it on, and your position is never sent, saved or put in a link.
- 🧭 **The compass reading stays on your device** as well.
- 📶 **The offline copy is only the website itself** (the page and its icons), saved by your browser. Nothing about you is stored in it.
- 🛰️ **Satellite photos** come from Esri, which, like any website, can see your IP address. The default *Simple* map loads nothing from outside.
- 🛡️ The page runs with a strict browser security policy that blocks it from contacting any server, and it only remembers small preferences (language, base map, light or dark mode) on your own device.

---

## Languages

English · Tiếng Việt · 日本語 · हिन्दी · नेपाली · 简体中文 · 한국어 · العربية · Español · Français

The page picks your device's language automatically, and you can switch with the 🌐 globe button.
**Building names stay in English** so they match the signs on campus.

> 💬 **Native speakers welcome!** If a translation sounds unnatural, open an issue or edit the matching file in `src/i18n/` (for example `src/i18n/ne.json`).

---

## Project files

### The website (top folder)

These are the files GitHub Pages serves. Keep all of them together, next to each other.

| File | Purpose |
|---|---|
| `index.html` | The website, with the data, routing and translations built in. |
| `sw.js` | The offline helper (service worker). Saves a copy of the site on your device. |
| `manifest.webmanifest` | Lets people add SmartMap to their home screen like an app. |
| `icon-32.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png` | App and browser-tab icons. |

### The source (`src/` folder)

| File | Purpose |
|---|---|
| `export_for_website.py` | Runs in ArcGIS Pro and exports the campus data to `campus.json`. |
| `build_site.py` | Builds the website files from everything below. |
| `page_template.html` | Layout and styles. |
| `app.js` | The page code: map drawing, clicks, directions panel, tracking and voice. |
| `engine.js` | The routing engine (same rules as the ArcGIS Pro network). |
| `test_engine.js` | Quick check that the routing engine gives the expected routes. |
| `sw_template.js`, `manifest.webmanifest`, `icons/` | Templates for the offline helper, the app manifest and the icons. |
| `campus.json` | The campus data exported from ArcGIS Pro. |
| `calendar.json` | University closure days. Update once a year. |
| `updates.json` | The public "What's new" log. |
| `i18n/*.json` | The interface text in each language. |

---

## Updating the map

```bash
# 1. In ArcGIS Pro: run export_for_website.py  ->  campus.json (put it in src/)
# 2. On your computer, in the src/ folder:
python build_site.py
# 3. Upload the website files from src/site/ to the top folder of this repository
#    (index.html, sw.js, manifest.webmanifest and the five icons), replacing the old ones.
#    If you changed any source file, upload it to src/ as well.
```

The live site updates a minute or two after the upload. Visitors who are online always get the newest version; the offline copy refreshes on their next visit.

---

## Credits and data sources

- **Campus data and walking network:** Nhan Huynh, built in ArcGIS Pro.
- **Walking speed:** Knoblauch, R. L., Pietrucha, M. T., and Nitzburg, M. (1996). Field studies of pedestrian walking speed and start-up time. *Transportation Research Record*, 1538, 27-34.
- **University calendars:** [UToledo Academic Calendar](https://www.utoledo.edu/offices/provost/calendar/) and [HR Holiday Calendar](https://www.utoledo.edu/depts/hr/work-life-harmony/docs/holiday-calendar.pdf).
- **Satellite imagery:** Source: Esri, Maxar, Earthstar Geographics, and the GIS User Community.
- **Typeface:** [Poppins](https://fonts.google.com/specimen/Poppins) via Google Fonts.

<div align="center">

---

Made with ☕ and a lot of walking across Main Campus. **Go Rockets!** 🚀

</div>
