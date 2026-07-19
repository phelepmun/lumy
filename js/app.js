/* =========================================================================
   LUMY — App shell: reusable components, state, interactions
   Vanilla JS, no build step. Injects shared UI + wires cart/wishlist.
   ========================================================================= */
(function () {
  "use strict";
  const D = window.LUMY;
  const CFG = D.CONFIG;
  const money = (n) => CFG.currency + Number(n).toFixed(0);
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const productById = (id) => D.PRODUCTS.find((p) => p.id === id);
  const swatchHex = (name) => D.COLOURS[name] || "#B39F8C";

  /* ---------- Icons (inline SVG, stroke = currentColor) ---------- */
  const I = {
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 20s-7-4.6-9.3-9C1 8 3 4.5 6.5 4.5c2 0 3.2 1 3.9 2 .7-1 1.9-2 3.9-2C17.8 4.5 20 8 18.3 11 16 15.4 12 20 12 20Z"/></svg>',
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M6 8h12l1 12H5L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.7 4.8-1.3A10 10 0 1 0 12 2Zm5.7 14.2c-.2.7-1.4 1.3-1.9 1.4-.5.1-1.1.1-1.8-.1-.4-.1-1-.3-1.7-.6-3-1.3-4.9-4.3-5.1-4.5-.1-.2-1.2-1.5-1.2-2.9 0-1.4.7-2 1-2.3.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.4 0 .6l-.4.6c-.2.2-.3.4-.1.7.2.3.9 1.4 1.9 2.3 1.3 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l.8-1c.2-.2.4-.2.6-.1l1.9.9c.3.1.4.2.5.3.1.3.1.7-.1 1.4Z"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m6 6 12 12M18 6 6 18"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    star: '<svg viewBox="0 0 24 24"><path d="m12 3 2.6 5.5 6 .8-4.4 4.2 1.1 6L12 16.9 6.7 19.5l1.1-6L3.4 9.3l6-.8L12 3Z"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    left: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
    right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    chevron: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m6 9 6 6 6-6"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 5v14M5 12h14"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m5 12 5 5 9-11"/></svg>',
    truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M3 7h11v8H3zM14 10h4l3 3v2h-7z"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3Z"/><path d="m9 12 2 2 4-4"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 22s7-6 7-12a7 7 0 1 0-14 0c0 6 7 12 7 12Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 12a8 8 0 0 1 14-5l2 2M20 12a8 8 0 0 1-14 5l-2-2"/><path d="M18 4v5h-5M6 20v-5h5"/></svg>',
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="6" cy="12" r="2.4"/><circle cx="18" cy="6" r="2.4"/><circle cx="18" cy="18" r="2.4"/><path d="m8 11 8-4M8 13l8 4"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M9 15a4 4 0 0 1 0-6l2-2a4 4 0 0 1 6 6l-1 1"/><path d="M15 9a4 4 0 0 1 0 6l-2 2a4 4 0 0 1-6-6l1-1"/></svg>',
    leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 20c0-8 6-14 16-14 0 10-6 16-16 14Z"/><path d="M4 20c4-6 8-8 12-9"/></svg>',
    feather: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M20 4C10 4 6 10 5 19l-1 1M13 8 6 15M20 4c0 6-3 10-9 11"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19"/></svg>',
    scissors: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="6" cy="6" r="2.4"/><circle cx="6" cy="18" r="2.4"/><path d="M8 8l12 8M8 16 20 8"/></svg>',
    droplet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 3s6 5.5 6 10a6 6 0 0 1-12 0c0-4.5 6-10 6-10Z"/></svg>',
    palette: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 3a9 9 0 0 0 0 18c1.5 0 2-1 2-2s-.5-1.5 0-2 1.5 0 2 0a3 3 0 0 0 3-3 8 8 0 0 0-9-9Z"/><circle cx="8" cy="10" r="1"/><circle cx="12" cy="7" r="1"/><circle cx="16" cy="10" r="1"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r="1" fill="currentColor" stroke="none"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 3c.3 2.3 1.7 3.9 4 4.2v3c-1.5 0-2.9-.4-4-1.1v6.4A6.5 6.5 0 1 1 13.5 9v3.2a3.3 3.3 0 1 0 2.3 3.1V3H16Z"/></svg>',
    zoom: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M11 8v6M8 11h6"/></svg>',
  };
  D.I = I;

  const stars = (r) => '<span class="review__stars">' + Array.from({length:5},(_,i)=>`<span style="color:${i<Math.round(r)?'var(--champagne)':'var(--line)'}">${I.star}</span>`).join("") + "</span>";

  /* ---------- Placeholder image renderer ---------- */
  function ph(grad, label, extraClass = "", mark = true) {
    const [c1, c2] = grad || ["#C9B9A8", "#8A7261"];
    return `<div class="ph ${extraClass}" style="--c1:${c1};--c2:${c2}" role="img" aria-label="${label}">
      ${label ? `<span class="ph__label">${label}</span>` : ""}
      ${mark ? `<span class="ph__mark">LUMY</span>` : ""}
    </div>`;
  }
  D.ph = ph;

  /* Real image if the product has one, else brand gradient placeholder */
  function pimg(src, label, extraClass = "") {
    return `<img class="ph pimg ${extraClass}" src="${src}" alt="${label}" loading="lazy" decoding="async">`;
  }
  D.pimg = pimg;

  /* ---------- State (localStorage) ---------- */
  const store = {
    get(k, f) { try { return JSON.parse(localStorage.getItem("lumy_" + k)) ?? f; } catch { return f; } },
    set(k, v) { localStorage.setItem("lumy_" + k, JSON.stringify(v)); },
  };
  let cart = store.get("cart", []);      // [{id, colour, size, qty}]
  let wish = store.get("wish", []);      // [id]
  const saveCart = () => { store.set("cart", cart); syncBadges(); };
  const saveWish = () => { store.set("wish", wish); syncBadges(); renderWishState(); };

  D.cart = { add, get: () => cart };
  function add(id, colour, size, qty = 1) {
    const p = productById(id); if (!p) return;
    colour = colour || p.colours[0];
    size = size || p.sizes[0];
    const ex = cart.find((l) => l.id === id && l.colour === colour && l.size === size);
    if (ex) ex.qty += qty; else cart.push({ id, colour, size, qty });
    saveCart(); renderCart(); openDrawer("cart");
    toast(`${p.name} added to your bag`);
  }
  function toggleWish(id) {
    const p = productById(id);
    const i = wish.indexOf(id);
    if (i > -1) { wish.splice(i, 1); toast(`Removed from wishlist`); }
    else { wish.push(id); toast(`${p.name} saved to wishlist`); }
    saveWish();
  }
  D.toggleWish = toggleWish;

  /* ---------- Toast ---------- */
  let toastWrap;
  function toast(msg) {
    if (!toastWrap) { toastWrap = document.createElement("div"); toastWrap.className = "toast-wrap"; document.body.appendChild(toastWrap); }
    const t = document.createElement("div"); t.className = "toast"; t.innerHTML = `${I.check}<span>${msg}</span>`;
    toastWrap.appendChild(t);
    setTimeout(() => { t.style.opacity = "0"; t.style.transition = "opacity .3s"; setTimeout(() => t.remove(), 300); }, 2600);
  }
  D.toast = toast;

  /* ---------- WhatsApp helpers ---------- */
  function waUrl(text) { return `https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(text)}`; }
  D.waUrl = waUrl;
  function waProduct(p, colour) {
    const url = `${location.origin}${location.pathname.replace(/[^/]*$/, "")}product.html?id=${p.id}`;
    return waUrl(`Hi LUMY, saya perlukan bantuan pilih warna atau material.\n\nProduct: ${p.name}${colour ? `\nColour: ${colour}` : ""}\nPrice: ${money(p.price)}\n${url}`);
  }
  D.waProduct = waProduct;

  /* ---------- Product card ---------- */
  function card(p) {
    const badge = p.badge ? `<span class="badge badge--${p.badge.toLowerCase()}">${p.badge}</span>` : "";
    const sw = p.colours.slice(0, 4).map((c) => `<span class="swatch" style="background:${swatchHex(c)}" title="${c}"></span>`).join("")
      + (p.colours.length > 4 ? `<span class="swatch more">+${p.colours.length - 4}</span>` : "");
    const isW = wish.includes(p.id);
    return `<article class="card reveal" data-id="${p.id}">
      <div class="card__media">
        <a href="product.html?id=${p.id}" aria-label="${p.name}">
          ${p.images && p.images[0]
            ? pimg(p.images[0], p.name, "ph--main") + pimg(p.images[0], p.name + " — styled", "ph--hover")
            : ph(p.grad, p.name, "ph--main") + ph([p.grad[1], p.grad[0]], p.name + " — styled", "ph--hover")}
        </a>
        <div class="card__badges">${badge}</div>
        <button class="card__wish ${isW ? "is-active" : ""}" data-wish="${p.id}" aria-pressed="${isW}" aria-label="Save ${p.name} to wishlist">${I.heart}</button>
        <div class="card__quick"><button class="btn btn--light btn--block" data-add="${p.id}">Quick Add — ${money(p.price)}</button></div>
      </div>
      <div class="card__body">
        <a href="product.html?id=${p.id}"><h3 class="card__name">${p.name}</h3></a>
        <p class="card__fabric">${p.fabric}</p>
        <div class="card__row">
          <span class="card__price">${money(p.price)}</span>
          <span class="card__rating">${I.star} ${p.rating.toFixed(1)} <span class="muted">(${p.reviews})</span></span>
        </div>
        <div class="swatches">${sw}</div>
      </div>
    </article>`;
  }
  D.card = card;

  /* ---------- Shared chrome (header, drawers, footer, WA) ---------- */
  const navLinks = [
    ["New", "shop.html?sort=new"], ["Bawal", "shop.html?cat=Bawal"], ["Shawl", "shop.html?cat=Shawl"],
    ["Instant", "shop.html?cat=Instant"], ["Collections", "shop.html"], ["LUMY Essentials", "shop.html"],
    ["The LUMY Story", "story.html"],
  ];
  function headerHTML(active) {
    const links = navLinks.map(([t, h]) => {
      const cur = active === t ? ' aria-current="page"' : "";
      return `<a href="${h}"${cur}>${t}</a>`;
    }).join("");
    return `
    <div class="announce" aria-live="off"><div class="announce__track" id="announce"></div></div>
    <header class="header" id="header"><div class="wrap header__inner">
      <button class="icon-btn burger" data-drawer="mnav" aria-label="Open menu">${I.menu}</button>
      <a class="brand" href="index.html">LUMY</a>
      <nav class="nav" aria-label="Primary">${links}</nav>
      <div class="header__actions">
        <button class="icon-btn" data-drawer="search" aria-label="Search">${I.search}</button>
        <a class="icon-btn" href="account.html" aria-label="Account">${I.user}</a>
        <button class="icon-btn" data-drawer="wish" aria-label="Wishlist">${I.heart}<span class="count" id="wishCount">0</span></button>
        <button class="icon-btn" data-drawer="cart" aria-label="Shopping bag">${I.bag}<span class="count" id="cartCount">0</span></button>
      </div>
    </div></header>`;
  }

  function footerHTML() {
    const cols = [
      ["Shop", [["New Arrivals","shop.html?sort=new"],["Bawal","shop.html?cat=Bawal"],["Shawl","shop.html?cat=Shawl"],["Instant","shop.html?cat=Instant"],["LUMY Essentials","shop.html"]]],
      ["LUMY", [["The LUMY Story","story.html"],["Fabric Guide","story.html#fabric"],["Product Care","story.html#care"],["Contact","story.html#contact"]]],
      ["Help", [["Delivery & Returns","story.html#delivery"],["FAQs","story.html#faq"],["Privacy","story.html#privacy"],["Terms","story.html#terms"]]],
    ];
    const colHTML = cols.map(([h, items]) => `<div class="footer__col"><h4>${h}</h4>${items.map(([t, u]) => `<a href="${u}">${t}</a>`).join("")}</div>`).join("");
    return `<footer class="footer"><div class="wrap">
      <div class="footer__top">
        <div class="footer__brand">
          <a class="brand" href="index.html">LUMY</a>
          <p>Grace, made worth wearing. Premium tudung designed in Kemaman for every graceful moment.</p>
          <div class="footer__social">
            <a class="icon-btn" href="${CFG.instagram}" aria-label="Instagram" target="_blank" rel="noopener">${I.ig}</a>
            <a class="icon-btn" href="${CFG.tiktok}" aria-label="TikTok" target="_blank" rel="noopener">${I.tiktok}</a>
            <a class="icon-btn" href="${waUrl("Hi LUMY!")}" aria-label="WhatsApp" target="_blank" rel="noopener">${I.wa}</a>
          </div>
        </div>
        ${colHTML}
      </div>
      <div class="footer__bottom">
        <span>© ${new Date().getFullYear()} LUMY · Kemaman, Terengganu, Malaysia</span>
        <span>Prices displayed in MYR (RM)</span>
      </div>
    </div></footer>`;
  }

  function drawersHTML() {
    return `
    <div class="overlay" id="overlay"></div>
    <aside class="drawer mnav" id="drawer-mnav" aria-label="Menu" aria-hidden="true">
      <div class="drawer__head"><h3>Menu</h3><button class="icon-btn" data-close aria-label="Close">${I.close}</button></div>
      <div class="drawer__body">
        <a href="shop.html?sort=new">New</a>
        <a href="shop.html?cat=Bawal">Bawal</a>
        <a href="shop.html?cat=Shawl">Shawl</a>
        <a href="shop.html?cat=Instant">Instant</a>
        <a href="shop.html">Collections</a>
        <a href="story.html">The LUMY Story</a>
        <div class="mnav__sub">
          <a href="account.html">Account</a>
          <a href="${waUrl("Hi LUMY!")}" target="_blank" rel="noopener">WhatsApp</a>
        </div>
      </div>
    </aside>
    <aside class="drawer" id="drawer-search" aria-label="Search" aria-hidden="true">
      <div class="drawer__head"><h3>Search</h3><button class="icon-btn" data-close aria-label="Close">${I.close}</button></div>
      <div class="drawer__body">
        <input id="searchInput" class="newsletter__form" style="width:100%;padding:.9rem 1.2rem;border:1px solid var(--line);border-radius:100px;background:#fff" placeholder="Search tudung, fabric, colour…" aria-label="Search products" autocomplete="off">
        <div id="searchResults" style="margin-top:1.2rem;display:grid;gap:.8rem"></div>
      </div>
    </aside>
    <aside class="drawer" id="drawer-wish" aria-label="Wishlist" aria-hidden="true">
      <div class="drawer__head"><h3>Wishlist</h3><button class="icon-btn" data-close aria-label="Close">${I.close}</button></div>
      <div class="drawer__body" id="wishBody"></div>
    </aside>
    <aside class="drawer" id="drawer-cart" aria-label="Shopping bag" aria-hidden="true">
      <div class="drawer__head"><h3>Your Bag</h3><button class="icon-btn" data-close aria-label="Close">${I.close}</button></div>
      <div class="drawer__body" id="cartBody"></div>
      <div class="drawer__foot" id="cartFoot" hidden>
        <div class="summary-row"><span>Subtotal</span><span id="cartSubtotal"></span></div>
        <div class="summary-row muted" id="shipRow"><span>Delivery</span><span></span></div>
        <div class="summary-row total"><span>Total</span><span id="cartTotal"></span></div>
        <a class="btn btn--primary btn--block btn--lg" href="checkout.html" style="margin-top:1rem">Checkout</a>
        <a class="btn btn--wa btn--block" id="cartWa" style="margin-top:.6rem" target="_blank" rel="noopener">${I.wa} Order via WhatsApp</a>
      </div>
    </aside>`;
  }

  /* ---------- Drawer open/close ---------- */
  let lastFocus = null;
  function openDrawer(name) {
    const d = $("#drawer-" + name); if (!d) return;
    lastFocus = document.activeElement;
    $("#overlay").classList.add("open");
    d.classList.add("open"); d.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    const f = d.querySelector("input, button, a"); if (f) setTimeout(() => f.focus(), 120);
    if (name === "cart") renderCart();
    if (name === "wish") renderWish();
  }
  function closeDrawers() {
    $$(".drawer").forEach((d) => { d.classList.remove("open"); d.setAttribute("aria-hidden", "true"); });
    $("#overlay").classList.remove("open");
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  D.openDrawer = openDrawer;

  /* ---------- Cart render ---------- */
  function lineMedia(p) { return `<div class="line-item__media">${p.images && p.images[0] ? pimg(p.images[0], p.name) : ph(p.grad, "", "", false)}</div>`; }
  function renderCart() {
    const body = $("#cartBody"), foot = $("#cartFoot"); if (!body) return;
    if (!cart.length) {
      body.innerHTML = `<div class="drawer__empty">${I.bag}<p>Your bag is empty.</p><a class="btn btn--ghost" href="shop.html" style="margin-top:1rem">Start shopping</a></div>`;
      foot.hidden = true; return;
    }
    body.innerHTML = cart.map((l, i) => {
      const p = productById(l.id); if (!p) return "";
      return `<div class="line-item">
        ${lineMedia(p)}
        <div class="line-item__info">
          <b>${p.name}</b>
          <span>${l.colour} · ${l.size}</span>
          <div class="line-item__price">${money(p.price * l.qty)}</div>
          <div class="qty"><button data-qty="${i}" data-delta="-1" aria-label="Decrease">–</button><span>${l.qty}</span><button data-qty="${i}" data-delta="1" aria-label="Increase">+</button></div>
        </div>
        <button class="line-item__remove" data-remove="${i}">Remove</button>
      </div>`;
    }).join("");
    const sub = cart.reduce((s, l) => s + productById(l.id).price * l.qty, 0);
    const free = sub >= CFG.freeShipThreshold;
    $("#cartSubtotal").textContent = money(sub);
    $("#shipRow").querySelector("span:last-child").textContent = free ? "Complimentary" : "Calculated at checkout";
    $("#cartTotal").textContent = money(sub);
    const list = cart.map((l) => `${productById(l.id).name} (${l.colour}, ${l.size}) ×${l.qty}`).join("\n");
    $("#cartWa").href = waUrl(`Hi LUMY, saya nak order:\n\n${list}\n\nSubtotal: ${money(sub)}`);
    foot.hidden = false;
  }
  function renderWish() {
    const body = $("#wishBody"); if (!body) return;
    if (!wish.length) { body.innerHTML = `<div class="drawer__empty">${I.heart}<p>No saved pieces yet.</p><a class="btn btn--ghost" href="shop.html" style="margin-top:1rem">Explore LUMY</a></div>`; return; }
    body.innerHTML = wish.map((id) => {
      const p = productById(id); if (!p) return "";
      return `<div class="line-item">
        ${lineMedia(p)}
        <div class="line-item__info"><b>${p.name}</b><span>${p.fabric}</span><div class="line-item__price">${money(p.price)}</div>
        <button class="btn btn--light" style="margin-top:.5rem;padding:.5rem 1rem;font-size:.78rem" data-add="${p.id}">Add to bag</button></div>
        <button class="line-item__remove" data-wish="${p.id}">Remove</button>
      </div>`;
    }).join("");
  }

  /* ---------- Badges + wish state ---------- */
  function syncBadges() {
    const c = cart.reduce((s, l) => s + l.qty, 0);
    const w = wish.length;
    const cc = $("#cartCount"), wc = $("#wishCount");
    if (cc) { cc.textContent = c; cc.classList.toggle("show", c > 0); }
    if (wc) { wc.textContent = w; wc.classList.toggle("show", w > 0); }
  }
  function renderWishState() {
    $$("[data-wish]").forEach((b) => {
      if (!b.classList.contains("card__wish")) return;
      const on = wish.includes(b.dataset.wish);
      b.classList.toggle("is-active", on); b.setAttribute("aria-pressed", on);
    });
  }

  /* ---------- Announcement rotator ---------- */
  function initAnnounce() {
    const el = $("#announce"); if (!el) return;
    const items = ["Complimentary Malaysia Delivery Above RM150", "Designed with Grace in Kemaman", "Easy Returns Within 7 Days"];
    el.innerHTML = items.map((t, i) => `<span class="announce__item${i === 0 ? " is-active" : ""}">${t}</span>`).join("");
    const spans = $$(".announce__item", el); let i = 0;
    if (spans.length < 2) return;
    setInterval(() => { spans[i].classList.remove("is-active"); i = (i + 1) % spans.length; spans[i].classList.add("is-active"); }, 3800);
  }

  /* ---------- Header scroll ---------- */
  function initHeaderScroll() {
    const h = $("#header"); if (!h) return;
    const forceSolid = document.body.dataset.solidHeader === "true";
    const onScroll = () => h.classList.toggle("is-solid", forceSolid || window.scrollY > 40);
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Search ---------- */
  function initSearch() {
    const input = $("#searchInput"), out = $("#searchResults"); if (!input) return;
    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      if (!q) { out.innerHTML = ""; return; }
      const res = D.PRODUCTS.filter((p) => (p.name + p.fabric + p.category + p.colours.join(" ")).toLowerCase().includes(q));
      out.innerHTML = res.length ? res.map((p) => `<a class="line-item" href="product.html?id=${p.id}" style="text-decoration:none">
        ${lineMedia(p)}<div class="line-item__info"><b>${p.name}</b><span>${p.fabric}</span><div class="line-item__price">${money(p.price)}</div></div></a>`).join("")
        : `<p class="muted">No matches for "${input.value}". Try "bawal", "satin" or a colour.</p>`;
    });
  }

  /* ---------- Reveal on scroll ---------- */
  function initReveal() {
    const els = $$(".reveal");
    if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("in")); return; }
    const io = new IntersectionObserver((ents) => ents.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 });
    els.forEach((e) => io.observe(e));
  }
  D.initReveal = initReveal;

  /* ---------- Global click / key delegation ---------- */
  function initEvents() {
    document.addEventListener("click", (e) => {
      const t = e.target.closest("[data-drawer],[data-close],[data-add],[data-wish],[data-qty],[data-remove],#overlay,[data-share],[data-copy]");
      if (!t) return;
      if (t.id === "overlay" || t.hasAttribute("data-close")) { closeDrawers(); return; }
      if (t.dataset.drawer) { openDrawer(t.dataset.drawer); return; }
      if (t.dataset.add) { const c = t.dataset.colour, s = t.dataset.size; add(t.dataset.add, c, s); return; }
      if (t.dataset.wish !== undefined && t.dataset.wish !== "") { toggleWish(t.dataset.wish); renderWish(); return; }
      if (t.dataset.qty !== undefined) { const i = +t.dataset.qty, d = +t.dataset.delta; cart[i].qty += d; if (cart[i].qty < 1) cart.splice(i, 1); saveCart(); renderCart(); return; }
      if (t.dataset.remove !== undefined) { cart.splice(+t.dataset.remove, 1); saveCart(); renderCart(); return; }
      if (t.dataset.share) { doShare(t.dataset.share, t.dataset.title || "LUMY"); return; }
      if (t.dataset.copy) { navigator.clipboard?.writeText(t.dataset.copy).then(() => toast("Link copied")); return; }
    });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeDrawers(); });
  }
  function doShare(url, title) {
    if (navigator.share) { navigator.share({ title, url }).catch(() => {}); }
    else { navigator.clipboard?.writeText(url).then(() => toast("Link copied to share")); }
  }
  D.doShare = doShare;

  /* ---------- Mount shared chrome ---------- */
  D.mountChrome = function (active) {
    const head = document.getElementById("app-header");
    if (head) head.innerHTML = headerHTML(active);
    const foot = document.getElementById("app-footer");
    if (foot) foot.innerHTML = footerHTML();
    document.body.insertAdjacentHTML("beforeend", drawersHTML());
    document.body.insertAdjacentHTML("beforeend",
      `<a class="wa-float" href="${waUrl("Hi LUMY, saya perlukan bantuan pilih warna atau material.")}" target="_blank" rel="noopener" aria-label="Chat with LUMY on WhatsApp">${I.wa}</a>`);
    initAnnounce(); initHeaderScroll(); initSearch(); initEvents();
    syncBadges(); renderWishState();
  };

  D.ready = function (fn) { if (document.readyState !== "loading") fn(); else document.addEventListener("DOMContentLoaded", fn); };
})();
