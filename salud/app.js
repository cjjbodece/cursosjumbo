/* ════════════════════════════════════════════════════════════
   Carlos Jumbo · Nature's Sunshine Ecuador — interactividad
   ════════════════════════════════════════════════════════════ */
"use strict";

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const money = (n) => `$${n.toFixed(2)}`;
const waLink = (msg) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

/* ── Estado del carrito (persistente) ─────────────────── */
let cart = JSON.parse(localStorage.getItem("nsp-cart") || "{}");
const saveCart = () => localStorage.setItem("nsp-cart", JSON.stringify(cart));

let activeFilter = "todos";
let searchTerm = "";

/* ════════════ NAV ════════════ */
const nav = $("#nav");
addEventListener("scroll", () => nav.classList.toggle("is-scrolled", scrollY > 40), { passive: true });

const navToggle = $("#nav-toggle");
const navLinks = $("#nav-links");
navToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", open);
});
navLinks.addEventListener("click", () => navLinks.classList.remove("is-open"));

/* ════════════ MARQUEE (duplicar para loop infinito) ════════════ */
const marquee = $("#marquee-track");
marquee.innerHTML += marquee.innerHTML;

/* ════════════ CONTADORES HERO ════════════ */
const animateCount = (el) => {
  const target = +el.dataset.count;
  const dur = 1600, t0 = performance.now();
  const tick = (t) => {
    const p = Math.min((t - t0) / dur, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};

/* ════════════ SISTEMAS GRID ════════════ */
const sistemasGrid = $("#sistemas-grid");
sistemasGrid.innerHTML = Object.entries(SYSTEMS).map(([key, s]) => {
  const count = PRODUCTS.filter(p => p.systems.includes(key)).length;
  return `
  <button class="sistema-card reveal-up" style="--c:${s.color}" data-sys="${key}">
    <span class="sistema-card__emoji">${s.emoji}</span>
    <h3>${s.name}</h3>
    <p>${s.desc}</p>
    <span class="sistema-card__count">${count} productos</span>
  </button>`;
}).join("");

sistemasGrid.addEventListener("click", (e) => {
  const card = e.target.closest(".sistema-card");
  if (!card) return;
  setFilter(card.dataset.sys);
  $("#catalogo").scrollIntoView({ behavior: "smooth" });
});

/* ════════════ FILTROS ════════════ */
const filtros = $("#filtros");
filtros.innerHTML =
  `<button class="filtro is-active" data-sys="todos" style="--c:var(--sun)">✦ Todos</button>` +
  Object.entries(SYSTEMS).map(([key, s]) =>
    `<button class="filtro" data-sys="${key}" style="--c:${s.color}">${s.emoji} ${s.name}</button>`
  ).join("");

filtros.addEventListener("click", (e) => {
  const btn = e.target.closest(".filtro");
  if (btn) setFilter(btn.dataset.sys);
});

function setFilter(sys) {
  activeFilter = sys;
  $$(".filtro").forEach(f => f.classList.toggle("is-active", f.dataset.sys === sys));
  renderProducts();
}

/* ════════════ BUSCADOR ════════════ */
$("#buscador").addEventListener("input", (e) => {
  searchTerm = e.target.value.trim().toLowerCase();
  renderProducts();
});

/* ════════════ RENDER PRODUCTOS ════════════ */
const grid = $("#productos-grid");

const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

function visibleProducts() {
  return PRODUCTS.filter(p => {
    const okSys = activeFilter === "todos" || p.systems.includes(activeFilter);
    const okSearch = !searchTerm || norm(p.name).includes(norm(searchTerm)) || norm(p.desc).includes(norm(searchTerm));
    return okSys && okSearch;
  });
}

function productCard(p, i) {
  const sys = SYSTEMS[p.systems[0]];
  const chips = p.systems.map(k => `<span>${SYSTEMS[k].emoji} ${SYSTEMS[k].name}</span>`).join("");
  const precio = p.price != null
    ? `<div class="producto__precio"><small>PVP</small>${money(p.price)}</div>`
    : `<div class="producto__precio producto__precio--consultar">Consultar precio 💬</div>`;
  return `
  <article class="producto" style="--c:${sys.color};--i:${i % 8}" data-id="${p.id}">
    ${p.star ? `<span class="producto__star">★ FAVORITO</span>` : ""}
    <div class="producto__top js-detalle" data-id="${p.id}">
      <img class="producto__img" src="assets/productos/${p.id}.webp" alt="${p.name} Nature's Sunshine" loading="lazy" />
    </div>
    <div class="producto__sys">${chips}</div>
    <h3 class="producto__nombre js-detalle" data-id="${p.id}">${p.name}</h3>
    <p class="producto__desc">${p.desc}</p>
    <div class="producto__bottom">
      ${precio}
      <button class="producto__add js-add" data-id="${p.id}" aria-label="Agregar ${p.name} al carrito">+</button>
    </div>
  </article>`;
}

let cardObserver;
function renderProducts() {
  const list = visibleProducts();
  grid.innerHTML = list.map(productCard).join("");
  $("#productos-vacio").hidden = list.length > 0;

  cardObserver?.disconnect();
  cardObserver = new IntersectionObserver((entries) => {
    entries.forEach((en, idx) => {
      if (en.isIntersecting) {
        setTimeout(() => en.target.classList.add("is-visible"), (idx % 6) * 70);
        cardObserver.unobserve(en.target);
      }
    });
  }, { threshold: .08 });
  $$(".producto", grid).forEach(card => cardObserver.observe(card));
}

grid.addEventListener("click", (e) => {
  const add = e.target.closest(".js-add");
  if (add) { addToCart(add.dataset.id); return; }
  const det = e.target.closest(".js-detalle");
  if (det) openModal(det.dataset.id);
});

/* ════════════ MODAL DETALLE ════════════ */
const modal = $("#modal");
const modalCard = $("#modal-card");

function openModal(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  const sys = SYSTEMS[p.systems[0]];
  const chips = p.systems.map(k => `<span>${SYSTEMS[k].emoji} ${SYSTEMS[k].name}</span>`).join("");
  const precio = p.price != null
    ? `<div class="modal__precio">${money(p.price)} <small>PVP · IVA incluido</small></div>`
    : `<div class="modal__precio" style="font-size:1.2rem;font-style:italic">Precio bajo consulta 💬</div>`;
  modalCard.style.setProperty("--c", sys.color);
  modalCard.innerHTML = `
    <button class="modal__close" id="modal-close" aria-label="Cerrar">✕</button>
    <div class="modal__img-wrap"><img src="assets/productos/${p.id}.webp" alt="${p.name}" /></div>
    <div class="modal__body">
      <div class="modal__sys">${chips}</div>
      <h3>${p.name}</h3>
      ${p.code ? `<div class="modal__code">Código ${p.code}</div>` : `<div class="modal__code"></div>`}
      <p>${p.desc}</p>
      ${precio}
      <button class="btn btn--sun btn--full js-add" data-id="${p.id}">Agregar al carrito 🛒</button>
    </div>`;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}
function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
}
modal.addEventListener("click", (e) => {
  if (e.target.closest("#modal-close") || e.target.id === "modal-backdrop") closeModal();
  const add = e.target.closest(".js-add");
  if (add) { addToCart(add.dataset.id); closeModal(); }
});
addEventListener("keydown", (e) => { if (e.key === "Escape") { closeModal(); closeDrawer(); } });

/* ════════════ CARRITO ════════════ */
const drawer = $("#drawer");
const overlay = $("#drawer-overlay");

function addToCart(id, qty = 1) {
  cart[id] = (cart[id] || 0) + qty;
  saveCart(); updateBadge(); renderDrawer();
  const p = PRODUCTS.find(x => x.id === id);
  toast(`🌿 ${p.name} agregado al pedido`);
}
function setQty(id, qty) {
  if (qty <= 0) delete cart[id]; else cart[id] = qty;
  saveCart(); updateBadge(); renderDrawer();
}

function updateBadge() {
  const n = Object.values(cart).reduce((a, b) => a + b, 0);
  const badge = $("#cart-badge");
  badge.hidden = n === 0;
  badge.textContent = n;
}

function cartEntries() {
  return Object.entries(cart)
    .map(([id, qty]) => ({ p: PRODUCTS.find(x => x.id === id), qty }))
    .filter(x => x.p);
}

function renderDrawer() {
  const items = cartEntries();
  const box = $("#drawer-items");
  if (!items.length) {
    box.innerHTML = `<div class="drawer__vacio"><span>🧺</span>Tu carrito está vacío.<br/>¡La naturaleza te espera!</div>`;
  } else {
    box.innerHTML = items.map(({ p, qty }) => `
      <div class="cart-item">
        <img class="cart-item__img" src="assets/productos/${p.id}.webp" alt="" />
        <div>
          <div class="cart-item__nombre">${p.name}</div>
          <div class="cart-item__precio">${p.price != null ? money(p.price) + " c/u" : "precio por consultar"}</div>
          <div class="cart-item__qty">
            <button data-act="menos" data-id="${p.id}" aria-label="Quitar uno">−</button>
            <b>${qty}</b>
            <button data-act="mas" data-id="${p.id}" aria-label="Agregar uno">+</button>
          </div>
        </div>
        <button class="cart-item__del" data-act="del" data-id="${p.id}" aria-label="Eliminar">🗑</button>
      </div>`).join("");
  }
  const total = items.reduce((a, { p, qty }) => a + (p.price || 0) * qty, 0);
  $("#drawer-total").textContent = money(total);
}

$("#drawer-items").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-act]");
  if (!btn) return;
  const { act, id } = btn.dataset;
  if (act === "mas") setQty(id, (cart[id] || 0) + 1);
  if (act === "menos") setQty(id, (cart[id] || 0) - 1);
  if (act === "del") setQty(id, 0);
});

function openDrawer() {
  renderDrawer();
  drawer.hidden = false; overlay.hidden = false;
  requestAnimationFrame(() => { drawer.classList.add("is-open"); overlay.classList.add("is-open"); });
  document.body.style.overflow = "hidden";
}
function closeDrawer() {
  drawer.classList.remove("is-open"); overlay.classList.remove("is-open");
  setTimeout(() => { drawer.hidden = true; overlay.hidden = true; }, 400);
  document.body.style.overflow = "";
}
$("#btn-cart").addEventListener("click", openDrawer);
$("#drawer-close").addEventListener("click", closeDrawer);
overlay.addEventListener("click", closeDrawer);

/* ════════════ CHECKOUT WHATSAPP ════════════ */
$("#btn-checkout").addEventListener("click", () => {
  const items = cartEntries();
  if (!items.length) { toast("Tu carrito está vacío 🌱"); return; }
  let msg = `¡Hola ${CONSULTANT_NAME}! 👋 Quiero hacer este pedido desde ${SITE_URL}:\n\n`;
  let total = 0;
  items.forEach(({ p, qty }) => {
    if (p.price != null) {
      msg += `▪ ${qty} × ${p.name} — ${money(p.price * qty)}\n`;
      total += p.price * qty;
    } else {
      msg += `▪ ${qty} × ${p.name} — (consultar precio)\n`;
    }
  });
  if (total > 0) msg += `\n*Total estimado: ${money(total)}*\n`;
  msg += `\nQuedo atento(a) para coordinar pago y entrega. ¡Gracias! 🌿`;
  open(waLink(msg), "_blank");
});

/* ════════════ ENLACES WHATSAPP GENÉRICOS ════════════ */
$$(".js-wa").forEach(a => a.addEventListener("click", (e) => {
  e.preventDefault();
  open(waLink(a.dataset.msg || "Hola 👋"), "_blank");
}));

/* ════════════ TOAST ════════════ */
let toastTimer;
function toast(text) {
  const t = $("#toast");
  t.textContent = text;
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.hidden = true; }, 2400);
}

/* ════════════ REVEAL ON SCROLL ════════════ */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(en => {
    if (en.isIntersecting) {
      en.target.classList.add("is-visible");
      if (en.target.dataset.count) animateCount(en.target);
      revealObserver.unobserve(en.target);
    }
  });
}, { threshold: .12 });
$$(".reveal-up, [data-count]").forEach(el => revealObserver.observe(el));

/* ════════════ PARALLAX SUAVE EN HERO (desktop) ════════════ */
const stage = $(".hero__stage");
if (matchMedia("(pointer:fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  $(".hero").addEventListener("mousemove", (e) => {
    const r = stage.getBoundingClientRect();
    const dx = (e.clientX - r.left - r.width / 2) / r.width;
    const dy = (e.clientY - r.top - r.height / 2) / r.height;
    stage.style.transform = `rotateY(${dx * 7}deg) rotateX(${dy * -6}deg)`;
    stage.style.transformStyle = "preserve-3d";
  });
  $(".hero").addEventListener("mouseleave", () => { stage.style.transform = ""; });
}

/* ════════════ INIT ════════════ */
$("#anio").textContent = new Date().getFullYear();
renderProducts();
updateBadge();
