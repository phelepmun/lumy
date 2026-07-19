# LUMY — Premium Tudung & Scarves

A complete, production-quality ecommerce storefront for **LUMY**, a premium Malay tudung
and scarf brand designed in Kemaman, Terengganu.

> **Positioning:** *Premium yang berbaloi.* **Tagline:** *Grace, Made Worth Wearing.*

Built as a fast, dependency-free static site (HTML + CSS + vanilla JS) with a clean,
component-driven architecture that ports directly to Next.js / Shopify / WooCommerce later.

---

## Run the site

No build step and no Node required. Serve the folder over HTTP (needed so the pages can
load `js/data.js` etc.):

```bash
cd lumy
python3 -m http.server 8777
# then open http://localhost:8777
```

Any static server works (`npx serve`, VS Code Live Server, Nginx, Netlify, Vercel, GitHub Pages).
Opening the HTML files directly with `file://` will **not** work because of module/script paths —
always serve over HTTP.

---

## Pages

| File | Purpose |
|------|---------|
| `index.html` | Homepage — all 14 sections (hero, trust, Kemaman Edit, value, moments, bestsellers, story, styling guides, UGC, newsletter) |
| `shop.html` | Collection / listing with filters, sorting, load-more, mobile bottom-sheet filters. Accepts `?cat=`, `?occasion=`, `?sort=`, `?collection=` |
| `product.html?id=…` | Product detail — gallery + zoom, swatches, sizes, accordions, reviews, related, recently viewed, sticky mobile buy bar |
| `story.html` | Brand story + Fabric Guide, Care, Delivery & Returns, FAQ, Contact, Privacy, Terms (anchored `#fabric`, `#care`, `#delivery`, `#faq`, `#contact`, `#privacy`, `#terms`) |
| `checkout.html` | Guest checkout, Malaysian address format, delivery/payment placeholders, promo codes, shareable order confirmation |
| `account.html` | Sign-in placeholder, order tracking placeholder, wishlist |

Shared chrome (announcement bar, header + mega nav, cart/wishlist/search drawers, mobile nav,
WhatsApp float, footer) is injected on every page by `js/app.js` — edit it once, it updates everywhere.

---

## Project structure

```
lumy/
├── index.html · shop.html · product.html · story.html · checkout.html · account.html
├── css/styles.css        # Full design system: tokens, components, responsive, reduced-motion
├── js/
│   ├── data.js           # ← SINGLE SOURCE OF TRUTH: products, reviews, guides, config
│   └── app.js            # Reusable components + cart/wishlist state + interactions
├── assets/
│   ├── favicon.svg
│   └── og-lumy.svg       # Open Graph share image
├── sitemap.xml · robots.txt
└── README.md
```

---

## How to customise

### 1. Products, prices, colours, copy
Everything lives in **`js/data.js`**.

- **Add / edit a product:** copy an object in `LUMY.PRODUCTS`. Fields: `id` (used in the URL),
  `name`, `price` (MYR, number), `category` (`Bawal`/`Shawl`/`Instant`), `fabric`, `material`,
  `pattern`, `opacity`, `occasion[]`, `rating`, `reviews`, `badge` (`New`/`Bestseller`/`Limited` or omit),
  `stock`, `love[]`, `measurements[][]`, `colours[]`, `sizes[]`, `grad` (two hex colours for the placeholder).
- **Colours:** add new swatch names + hex values to `LUMY.COLOURS`.
- **Reviews** are sample data (`LUMY.REVIEWS`, flagged by `LUMY.REVIEWS_PLACEHOLDER`). Replace with real ones at launch.
- **Config** (`LUMY.CONFIG`): WhatsApp number, Instagram/TikTok URLs, free-shipping threshold, currency.

### 2. Contact details & social links
In `js/data.js → LUMY.CONFIG`:
```js
whatsapp: "60123456789",   // ← replace with LUMY's real number (no +, no spaces)
instagram: "https://instagram.com/lumyofficial",
tiktok: "https://tiktok.com/@lumyofficial",
```
The email `hello@lumy.com.my` appears in `story.html` (Contact section) — update it there.

### 3. Real photography
The site ships with **brand-styled placeholder imagery** (taupe gradient cards with the piece
name + LUMY watermark) so nothing looks broken. To use real photos, replace the `D.ph(...)`
placeholder calls with `<img>` tags, or extend the product data with an `images[]` array and
update `D.card` / the product gallery in `product.html`. All image rendering funnels through the
`ph()` helper in `js/app.js`, so it's a contained change. Keep images ~3:4 for cards and gallery.

### 4. Domain / SEO
The live domain is set to `https://www.lumy.com.my/` in the `<link rel="canonical">` tags,
Organization JSON-LD, `sitemap.xml`, and `robots.txt`. If the domain changes, update it in those places.

---

## What's real vs. placeholder (important)

To keep the site honest, the following are clearly **not yet connected** and are labelled as such in the UI:

- **Payments** (FPX / card / e-wallet) — UI only, no gateway.
- **Shipping rates & order tracking** — illustrative values.
- **Accounts / sign-in** — no backend; the form warns not to enter a real password.
- **Newsletter** — captured client-side only, not sent anywhere.
- **Reviews & UGC gallery** — sample content, labelled as samples.
- **Stock "Only X left"** — driven by the real `stock` number in `data.js`, not fake urgency.

There are **no** fake sales, fake countdowns, fake customer counts, awards, or certifications.

---

## Features included

- Cart & wishlist with `localStorage` persistence (survive page loads), badges, slide-in drawers
- Product filters (style, material, colour, plain/printed, opacity, occasion, price, availability),
  sorting, load-more, mobile bottom-sheet filters
- Product page: image views + hover zoom, colour/size selection, quantity, Add to Bag / Buy Now,
  WhatsApp enquiry (auto-fills product + colour + link), accordions, related, recently viewed, sticky mobile buy bar
- WhatsApp: floating button + per-product enquiry + cart "Order via WhatsApp" (pre-fills the order)
- Share/copy-link on styling guides and the order confirmation (uses the native Web Share API where available)
- Guest checkout with Malaysian address fields (Poskod, Negeri dropdown), promo codes (`LUMY10`, `KEMAMAN`),
  shareable order confirmation
- SEO: unique titles/descriptions, Organization + Product JSON-LD, Open Graph, sitemap, semantic headings
- Accessibility: skip link, focus-visible states, ARIA labels, `aria-current`, keyboard-operable drawers (Esc to close),
  descriptive alt text, `prefers-reduced-motion` support
- Restrained motion: fade-up reveals, slow image hover-scale, sliding drawers, gentle header transition

---

## Porting to a framework later

- `js/data.js` maps 1:1 to a CMS collection or Shopify products API.
- Each shared component in `js/app.js` (`headerHTML`, `footerHTML`, `card`, drawers) becomes a React/Vue component.
- `css/styles.css` tokens (the `:root` block) map directly to Tailwind theme values or CSS variables.
- Cart/wishlist logic (`localStorage`) swaps for a store/context + real cart API.

---

© LUMY · Kemaman, Terengganu, Malaysia · Prices in MYR
