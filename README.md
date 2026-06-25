# Bandon Supply — Website

A premium, fully static multi-page site (plain HTML / CSS / JS, no build step, no
dependencies). Identity: **"Built for the South Coast"** — cool sea-fog surfaces, deep
basalt and Pacific spruce-teal, one warm cedar-amber accent, a coastal builder's-yard
mood. Display type Oswald (condensed), body Hanken Grotesk, tags Spline Sans Mono.
Built for **Bandon Supply, Inc.**, the family-owned do-it-yourself center and Outdoor
Living & Rental Center, just off Highway 101 in Bandon, Oregon.

> Note: this is **Bandon Supply, Inc.** (bandonsupply.com, owners Tom & Sarah
> Stadelman). It is **not** the separate "Bandon Ace Hardware" store on Oregon Ave.
> All facts, photos and the Facebook link here belong to Bandon Supply only.

## Structure (11 pages)
```
bandon-supply/
├── index.html              Home
├── about.html              Our Story (Tom & Sarah Stadelman, 1998, Ms. Kitty)
├── building-supply.html    Do-It-Yourself Center — all DIY departments (anchored sections)
├── outdoor-rental.html     Outdoor Living & Rental Center — lawn, garden, feed, power equip
├── rentals.html            Rental Equipment — full fleet list + reserve
├── services.html           Roofing, custom cabinets, paint matching, repair, delivery
├── visit.html              Hours (both stores), map, directions, contact form
├── privacy.html            Privacy Policy
├── terms.html              Terms of Use
├── accessibility.html      Accessibility statement (WCAG 2.1 AA)
├── 404.html                Friendly not-found page
└── assets/
    ├── css/styles.css      one stylesheet, design tokens at the top
    ├── js/main.js          one script (nav, mega menu, scroll reveal, open-now,
    │                       lightbox, contact form)
    └── img/                21 web-optimized images (see "Images" below)
```

## Deploy
It's static. Point Netlify (or any host) at this folder. No `npm`, no build command.
`netlify.toml` sets caching headers, security headers and the 404 fallback.
Locally: `npx serve bandon-supply -l 5757`.

## ✅ Before launch — confirm / replace
1. **Store hours.** The old Weebly site listed three slightly different versions of the
   hours. This site uses: **DIY Center** Mon–Fri 7:30–5:00, Sat 8:30–4:00, Sun closed;
   **Rental Center** Mon–Fri 8:00–5:00, Sat 9:00–4:00, Sun closed. The "open now"
   indicator in the header/footer follows the DIY Center hours (`schedule` in
   `assets/js/main.js`). **Please confirm both stores' current hours** and update the
   Visit page, footer, home, and the `schedule` if they have changed.
2. **Contact form.** In `assets/js/main.js`, set `FORM_ENDPOINT` to the store's
   Formspree form id (https://formspree.io) and set `FALLBACK_EMAIL` (currently a
   placeholder, `info@bandonsupply.com` — their real inbox was hidden by the old site).
   Until then, the form opens a pre-filled email so no message is lost.
3. **Photos.** The interior/department/yard shots and **Ms. Kitty** are the store's own
   real photos (downloaded from the old site, which is HTTP-only, so they are hosted
   locally here rather than hot-linked). The **hero, coast, kitchen-cabinets, decking and
   garden** images are bespoke, license-clean placeholders generated to match the brand;
   each is commented in the HTML. Swap in a real storefront / drone / yard photo for the
   hero when you have one.
4. **Map pin.** The embedded map (OpenStreetMap) is centered on the geocoded Fillmore
   Ave SE location (43.1153, -124.4078). Confirm the exact rooftop coordinates if you
   want the pin precise. The address text and the "Get directions" links always use the
   exact street address, so directions are correct regardless.
5. **Domain / Open Graph.** `canonical` and `og:image` use `https://www.bandonsupply.com`.
   Confirm the final HTTPS domain; `og:image` must resolve to an absolute URL on launch.
6. **Optional.** A real favicon/logo file (the header uses a clean built-in wordmark +
   roof-over-waves mark), analytics (GA4), the real public email, and any extra social
   links (only the main Facebook page is linked today; there is also a separate Outdoor
   Living & Rental Center Facebook page if you want to add it).

## Images (assets/img/)
- **Real store photos (their own):** `fasteners`, `hardware`, `tools`, `tools-wall`,
  `paint` (PPG Voice of Color station), `roofing` (Owens Corning color wall), `windows`
  (Milgard warehouse), `electrical`, `yard`, `workwear`, `boots`, `cubcadet`, `feed`,
  `rental`, `mskitty`.
- **Brand-matched placeholders (generated, swap when real photos are available):**
  `hero`, `coast`, `cabinets`, `decking`, `garden`.

## Accessibility
Built to WCAG 2.1 AA: skip link, semantic landmarks and heading order, descriptive alt
text on every meaningful image, labeled form fields, a keyboard-operable menu and focus
management, visible focus rings, `prefers-reduced-motion` honored, AA color contrast
(all text pairs verified), and a no-JS-safe layout. See `accessibility.html`.

## Verified facts used (do not alter without confirming)
Bandon Supply, Inc. · family owned, **founded 1998** by **Tom & Sarah Stadelman** ·
1120 Fillmore Ave SE, Bandon, OR 97411 · (541) 347-2662 (DIY Ext. 1, Rental Ext. 3) ·
fax (541) 347-1602 · two stores under one roof: the Do-It-Yourself Center and the
Outdoor Living & Rental Center · ~8 employees, 170+ years combined experience ·
"we service what we sell" · one of the largest stocking **Owens Corning** dealers on the
Oregon coast · **PPG Paints / Voice of Color** color matching · **Cub Cadet** &
**Husqvarna** full-line dealer + small-engine repair (also Briggs & Stratton, Kohler) ·
custom cabinets (Homecrest, Schrock, Decora, ProSelect) · certified **Milgard** dealer ·
sole authorized **Western Interlock** dealer on the southern coast · large delivery
fleet · special orders · **Ms. Kitty**, the yard cat · founder's father Francis
Stadelman opened the area's first lumber yard in 1978 (now Hennick's Home Center) ·
facebook.com/100063537610643
