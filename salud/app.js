/* ════════════════════════════════════════════════════════════
   Carlos Jumbo · Nature's Sunshine Ecuador — interactividad v2
   ════════════════════════════════════════════════════════════ */
"use strict";

const CFG = window.NSP_CONFIG || {};
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const money = (n) => `$${Number(n || 0).toFixed(2)}`;
const waLink = (msg) => `https://wa.me/${CFG.WHATSAPP_CONSULTANT || WHATSAPP}?text=${encodeURIComponent(msg)}`;
const norm = (s) => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

function escHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* ── Estado del carrito (persistente) ─────────────────── */
let cart = JSON.parse(localStorage.getItem("nsp-cart") || "{}");
const saveCart = () => localStorage.setItem("nsp-cart", JSON.stringify(cart));

let activeFilter = "todos";
let searchTerm = "";
let activeOrder = null;

function syncOverlayState() {
  const anyOpen =
    !$("#drawer").hidden ||
    !$("#modal").hidden ||
    !$("#checkout-modal").hidden ||
    !$("#advisor-panel").hidden;
  document.body.classList.toggle("has-overlay", anyOpen);
  document.body.style.overflow =
    (!$("#drawer").hidden || !$("#modal").hidden || !$("#checkout-modal").hidden) ? "hidden" : "";
}

/* ════════════ NAV ════════════ */
const nav = $("#nav");
addEventListener("scroll", () => nav.classList.toggle("is-scrolled", scrollY > 40), { passive: true });

const navToggle = $("#nav-toggle");
const navLinks = $("#nav-links");
navToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(open));
});
navLinks.addEventListener("click", () => navLinks.classList.remove("is-open"));

/* ════════════ MARQUEE & STATS ════════════ */
const marquee = $("#marquee-track");
marquee.innerHTML += marquee.innerHTML;
$("#stat-products-count").dataset.count = String(PRODUCTS.length);

const animateCount = (el) => {
  const target = +el.dataset.count;
  const dur = 1600;
  const t0 = performance.now();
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
  const count = PRODUCTS.filter((p) => p.systems.includes(key)).length;
  return `
  <button type="button" class="sistema-card reveal-up" style="--c:${s.color}" data-sys="${key}">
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

/* ════════════ FILTROS & BUSCADOR ════════════ */
const filtros = $("#filtros");
filtros.innerHTML =
  `<button type="button" class="filtro is-active" data-sys="todos" style="--c:var(--sun)">✦ Todos</button>` +
  Object.entries(SYSTEMS).map(([key, s]) =>
    `<button type="button" class="filtro" data-sys="${key}" style="--c:${s.color}">${s.emoji} ${s.name}</button>`
  ).join("");

filtros.addEventListener("click", (e) => {
  const btn = e.target.closest(".filtro");
  if (btn) setFilter(btn.dataset.sys);
});

function setFilter(sys) {
  activeFilter = sys;
  $$(".filtro").forEach((f) => f.classList.toggle("is-active", f.dataset.sys === sys));
  renderProducts();
}

$("#buscador").addEventListener("input", (e) => {
  searchTerm = e.target.value.trim();
  renderProducts();
});

/* ════════════ RENDER PRODUCTOS ════════════ */
const grid = $("#productos-grid");

function visibleProducts() {
  const q = norm(searchTerm);
  return PRODUCTS.filter((p) => {
    const okSys = activeFilter === "todos" || p.systems.includes(activeFilter);
    const okSearch = !q || norm(p.name).includes(q) || norm(p.desc).includes(q) || norm(p.code).includes(q);
    return okSys && okSearch;
  });
}

function productVisual(p, sys) {
  if (p.noImg) {
    return `<div class="producto__emblem" style="--c:${sys.color}">
      <span class="producto__emblem-emoji">${sys.emoji}</span>
      <span class="producto__emblem-sku">${escHtml(p.code || "NSP")}</span>
    </div>`;
  }
  return `<img class="producto__img" src="assets/productos/${p.id}.webp" alt="${escHtml(p.name)} Nature's Sunshine" loading="lazy" />`;
}

function productCard(p, i) {
  const sys = SYSTEMS[p.systems[0]];
  const chips = p.systems.map((k) => `<span>${SYSTEMS[k].emoji} ${SYSTEMS[k].name}</span>`).join("");
  const precio = p.price != null
    ? `<div class="producto__precio"><small>PVP · IVA inc.</small>${money(p.price)}</div>`
    : `<div class="producto__precio producto__precio--consultar">Consultar precio 💬</div>`;
  return `
  <article class="producto" style="--c:${sys.color};--i:${i % 8}" data-id="${p.id}">
    ${p.star ? `<span class="producto__star">★ FAVORITO</span>` : ""}
    <div class="producto__top js-detalle" data-id="${p.id}">
      ${productVisual(p, sys)}
    </div>
    <div class="producto__sys">${chips}</div>
    <h3 class="producto__nombre js-detalle" data-id="${p.id}">${escHtml(p.name)}</h3>
    ${p.code ? `<div class="producto__code">Cód. ${escHtml(p.code)}</div>` : ""}
    <p class="producto__desc">${escHtml(p.desc)}</p>
    <div class="producto__bottom">
      ${precio}
      <button type="button" class="producto__add js-add" data-id="${p.id}" aria-label="Agregar ${escHtml(p.name)} al carrito">+</button>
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
        setTimeout(() => en.target.classList.add("is-visible"), (idx % 6) * 55);
        cardObserver.unobserve(en.target);
      }
    });
  }, { threshold: .08 });
  $$(".producto", grid).forEach((card) => cardObserver.observe(card));
}

grid.addEventListener("click", (e) => {
  const add = e.target.closest(".js-add");
  if (add) { addToCart(add.dataset.id); return; }
  const det = e.target.closest(".js-detalle");
  if (det) openModal(det.dataset.id);
});

/* ════════════ MODAL DETALLE PRODUCTO ═══════════ */
const modal = $("#modal");
const modalCard = $("#modal-card");

function openModal(id) {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) return;
  const sys = SYSTEMS[p.systems[0]];
  const chips = p.systems.map((k) => `<span>${SYSTEMS[k].emoji} ${SYSTEMS[k].name}</span>`).join("");
  const precio = p.price != null
    ? `<div class="modal__precio">${money(p.price)} <small>PVP · IVA incluido</small></div>`
    : `<div class="modal__precio" style="font-size:1.2rem;font-style:italic">Precio bajo consulta 💬</div>`;
  modalCard.style.setProperty("--c", sys.color);
  modalCard.innerHTML = `
    <button type="button" class="modal__close" id="modal-close" aria-label="Cerrar">✕</button>
    <div class="modal__img-wrap">${productVisual(p, sys)}</div>
    <div class="modal__body">
      <div class="modal__sys">${chips}</div>
      <h3>${escHtml(p.name)}</h3>
      <div class="modal__code">${p.code ? `Código ${escHtml(p.code)}` : "Consultar disponibilidad"}${p.regSan ? ` · Reg. San. ARCSA: ${escHtml(p.regSan)}` : ""}</div>
      <p>${escHtml(p.desc)}</p>
      ${p.usage ? `<div class="modal__usage"><strong>Modo de uso:</strong> ${escHtml(p.usage)}</div>` : ""}
      ${precio}
      <button type="button" class="btn btn--sun btn--full js-add" data-id="${p.id}">Agregar al carrito 🛒</button>
    </div>`;
  modal.hidden = false;
  syncOverlayState();
}

function closeModal() {
  modal.hidden = true;
  syncOverlayState();
}

modal.addEventListener("click", (e) => {
  if (e.target.closest("#modal-close") || e.target.id === "modal-backdrop") closeModal();
  const add = e.target.closest(".js-add");
  if (add) { addToCart(add.dataset.id); closeModal(); }
});

/* ════════════ CARRITO ════════════ */
const drawer = $("#drawer");
const overlay = $("#drawer-overlay");

function addToCart(id, qty = 1) {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) return;
  cart[id] = (cart[id] || 0) + qty;
  saveCart();
  updateBadge();
  renderDrawer();
  toast(`🌿 ${p.name} agregado al pedido`);
}

function setQty(id, qty) {
  if (qty <= 0) delete cart[id];
  else cart[id] = Math.min(qty, 50);
  saveCart();
  updateBadge();
  renderDrawer();
}

function updateBadge() {
  const n = Object.values(cart).reduce((a, b) => a + b, 0);
  const badge = $("#cart-badge");
  badge.hidden = n === 0;
  badge.textContent = n;
}

function cartEntries() {
  return Object.entries(cart)
    .map(([id, qty]) => ({ p: PRODUCTS.find((x) => x.id === id), qty }))
    .filter((x) => x.p && x.qty > 0);
}

function renderDrawer() {
  const items = cartEntries();
  const box = $("#drawer-items");
  if (!items.length) {
    box.innerHTML = `<div class="drawer__vacio"><span>🧺</span>Tu carrito está vacío.<br/>¡La naturaleza te espera!</div>`;
  } else {
    box.innerHTML = items.map(({ p, qty }) => {
      const sys = SYSTEMS[p.systems[0]];
      const thumb = p.noImg
        ? `<div class="cart-item__emblem">${sys.emoji}</div>`
        : `<img class="cart-item__img" src="assets/productos/${p.id}.webp" alt="" />`;
      return `
      <div class="cart-item">
        ${thumb}
        <div>
          <div class="cart-item__nombre">${escHtml(p.name)}</div>
          <div class="cart-item__precio">${p.price != null ? money(p.price) + " c/u" : "precio por consultar"}</div>
          <div class="cart-item__qty">
            <button type="button" data-act="menos" data-id="${p.id}" aria-label="Quitar uno">−</button>
            <b>${qty}</b>
            <button type="button" data-act="mas" data-id="${p.id}" aria-label="Agregar uno">+</button>
          </div>
        </div>
        <button type="button" class="cart-item__del" data-act="del" data-id="${p.id}" aria-label="Eliminar">🗑</button>
      </div>`;
    }).join("");
  }
  const total = items.reduce((a, { p, qty }) => a + (p.price || 0) * qty, 0);
  const hasQuote = items.some(({ p }) => p.price == null);
  $("#drawer-total").textContent = money(total);
  $("#drawer-nota").textContent = hasQuote
    ? "Incluye producto(s) sin precio publicado: te confirmo el valor antes de que transfieras. Si pides por WhatsApp, no pagas nada todavía."
    : "Precios oficiales PVP con IVA. Si pides por WhatsApp, te escribo para confirmar disponibilidad, total y entrega; no pagas nada todavía.";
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
  drawer.hidden = false;
  overlay.hidden = false;
  requestAnimationFrame(() => {
    drawer.classList.add("is-open");
    overlay.classList.add("is-open");
  });
  syncOverlayState();
}

function closeDrawer() {
  if (drawer.hidden) return;
  drawer.classList.remove("is-open");
  overlay.classList.remove("is-open");
  setTimeout(() => {
    drawer.hidden = true;
    overlay.hidden = true;
    syncOverlayState();
  }, 320);
}

$("#btn-cart").addEventListener("click", openDrawer);
$("#drawer-close").addEventListener("click", closeDrawer);
overlay.addEventListener("click", closeDrawer);

/* ════════════ CHECKOUT POR WHATSAPP DIRECTO ════════════ */
function buildWhatsAppOrderText(items, orderMeta = null) {
  let msg = orderMeta
    ? `Hola Carlos, confirmo mi orden *${orderMeta.orderId}* desde ${CFG.SITE_URL}:\n\n`
    : `Hola Carlos, quiero hacer este pedido:\n\n`;
  let total = 0;
  items.forEach(({ p, qty }) => {
    const sku = p.code ? ` (${p.code})` : "";
    if (p.price != null) {
      msg += `▪ ${qty} × ${p.name}${sku} — ${money(p.price * qty)}\n`;
      total += p.price * qty;
    } else {
      msg += `▪ ${qty} × ${p.name}${sku} — (consultar precio)\n`;
    }
  });
  if (total > 0) msg += `\n*Total PVP: ${money(total)}*\n`;
  if (orderMeta) {
    msg += `\nCliente: ${orderMeta.cliente} (CI/RUC: ${orderMeta.cedulaRuc})`;
    msg += `\nEntrega: ${orderMeta.ciudad} — ${orderMeta.direccion}`;
    if (orderMeta.banco) msg += `\nTransferencia: ${orderMeta.banco} · Comprobante: ${orderMeta.comprobante}`;
  } else {
    msg += `\nMi nombre es: \nEstoy en (ciudad): `;
  }
  return msg;
}

$("#btn-checkout").addEventListener("click", () => {
  const items = cartEntries();
  if (!items.length) { toast("Tu carrito está vacío 🌱"); return; }
  open(waLink(buildWhatsAppOrderText(items)), "_blank", "noopener");
});

/* ════════════ MODAL CHECKOUT COMPLETO ════════════ */
const checkoutModal = $("#checkout-modal");

function generateOrderId() {
  const d = new Date();
  const yy = String(d.getFullYear()).slice(-2);
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `NSP-${yy}${mm}${dd}-${rand}`;
}

function setCheckoutTab(tab) {
  $$("[data-co-tab]").forEach((b) => {
    const active = b.dataset.coTab === tab;
    b.classList.toggle("is-active", active);
    b.setAttribute("aria-selected", String(active));
  });
  $("#co-panel-direct").hidden = tab !== "direct";
  $("#co-panel-nsp").hidden = tab !== "nsp";
}

function renderCheckoutSummary(items) {
  const total = items.reduce((a, { p, qty }) => a + (p.price || 0) * qty, 0);
  const rows = items.map(({ p, qty }) => `
    <div class="co-summary__row">
      <span>${qty} × ${escHtml(p.name)} ${p.code ? `<small>(${escHtml(p.code)})</small>` : ""}</span>
      <strong>${p.price != null ? money(p.price * qty) : "Por cotizar"}</strong>
    </div>`).join("");
  $("#checkout-summary").innerHTML = `${rows}
    <div class="co-summary__total">
      <span>Total PVP estimado</span>
      <span>${money(total)}</span>
    </div>`;
}

function renderBankBox() {
  const b = CFG.BANK_TRANSFER || {};
  const isReady = Boolean(b.ready);
  const rows = [
    { label: "Banco", val: b.bankName || "PENDIENTE_CONFIGURAR", copy: false },
    { label: "Tipo de cuenta", val: b.accountType || "Ahorros / Corriente", copy: false },
    { label: "Número de cuenta", val: b.accountNumber || "PENDIENTE_CONFIGURAR", copy: isReady },
    { label: "Titular", val: b.holderName || "Carlos Xavier Jumbo García", copy: false },
    { label: "Cédula / RUC", val: b.holderId || "PENDIENTE_CONFIGURAR", copy: isReady },
    { label: "Correo confirmación", val: b.notifyEmail || "carlosjumbo7@gmail.com", copy: true }
  ];
  $("#co-bank-box").innerHTML = `
    <h4>Paso 1: Datos para tu transferencia bancaria</h4>
    <div class="co-bank-grid">
      ${rows.map((r) => `
        <div class="co-bank-row">
          <div><small>${r.label}</small><strong>${escHtml(r.val)}</strong></div>
          ${r.copy ? `<button type="button" class="co-copy-btn" data-copy-val="${escHtml(r.val)}">Copiar</button>` : ""}
        </div>`).join("")}
    </div>
    <div class="co-bank-tip">
      <strong>Importante para agilizar tu verificación:</strong> en el campo <em>"Correo del beneficiario"</em> de tu banco coloca <code>carlosjumbo7@gmail.com</code> y en el concepto escribe tu código de orden.
    </div>`;
}

function openCheckoutModal() {
  const items = cartEntries();
  if (!items.length) {
    toast("Agrega al menos un producto al carrito 🌱");
    return;
  }
  closeDrawer();
  renderCheckoutSummary(items);
  renderBankBox();
  $("#bank-preview-banner").hidden = Boolean(CFG.BANK_TRANSFER && CFG.BANK_TRANSFER.ready);
  $("#checkout-step-form").hidden = false;
  $("#checkout-step-payment").hidden = true;
  $("#checkout-step-done").hidden = true;
  $("#co-form-error").hidden = true;
  $("#rec-error").hidden = true;
  setCheckoutTab("direct");
  checkoutModal.hidden = false;
  syncOverlayState();
}

function closeCheckoutModal() {
  checkoutModal.hidden = true;
  syncOverlayState();
}

$("#btn-open-checkout").addEventListener("click", openCheckoutModal);
$("#checkout-close").addEventListener("click", closeCheckoutModal);
$("#checkout-backdrop").addEventListener("click", closeCheckoutModal);
$$("[data-co-tab]").forEach((btn) => btn.addEventListener("click", () => setCheckoutTab(btn.dataset.coTab)));

async function postOrderIntake(type, payload) {
  const res = await fetch(CFG.API_ORDER_ENDPOINT || "/.netlify/functions/order-intake", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ type, payload })
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.ok) {
    throw new Error(data.message || "No se pudo procesar la solicitud.");
  }
  return data;
}

function submitNetlifyFallback(formName, fields) {
  try {
    const body = new URLSearchParams({ "form-name": formName, ...fields });
    fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString()
    }).catch(() => {});
  } catch { /* fallback silencioso */ }
}

$("#checkout-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const items = cartEntries();
  const errBox = $("#co-form-error");
  errBox.hidden = true;
  if (!items.length) {
    errBox.textContent = "Tu carrito está vacío.";
    errBox.hidden = false;
    return;
  }

  const cliente = $("#co-cliente").value.trim();
  const cedulaRuc = $("#co-cedula").value.trim();
  const whatsapp = $("#co-whatsapp").value.trim();
  const email = $("#co-email").value.trim();
  const ciudad = $("#co-ciudad").value.trim();
  const direccion = $("#co-direccion").value.trim();
  const referencia = $("#co-referencia").value.trim();

  if (!cliente || !cedulaRuc || !whatsapp || !email || !ciudad || !direccion) {
    errBox.textContent = "Por favor completa todos los campos marcados con *.";
    errBox.hidden = false;
    return;
  }

  const orderId = generateOrderId();
  const totalPvp = Number(items.reduce((a, { p, qty }) => a + (p.price || 0) * qty, 0).toFixed(2));
  const hasQuoteItems = items.some(({ p }) => p.price == null);
  const payload = {
    orderId,
    cliente,
    cedulaRuc,
    whatsapp,
    email,
    ciudad,
    direccion,
    referencia,
    totalPvp,
    hasQuoteItems,
    items: items.map(({ p, qty }) => ({ id: p.id, code: p.code || "", name: p.name, qty }))
  };

  const btn = $("#co-submit-btn");
  btn.disabled = true;
  btn.textContent = "Registrando orden…";

  try {
    await postOrderIntake("order", payload);
  } catch {
    submitNetlifyFallback("nsp-pedidos", {
      orderId,
      cliente,
      cedulaRuc,
      whatsapp,
      email,
      ciudad,
      direccion,
      items: payload.items.map((i) => `${i.qty}x ${i.code || i.id}`).join(", "),
      totalPvp: String(totalPvp)
    });
  } finally {
    btn.disabled = false;
    btn.textContent = "Generar orden y ver datos de pago →";
  }

  activeOrder = { ...payload, entries: items };
  cart = {};
  saveCart();
  updateBadge();
  renderDrawer();

  $("#co-order-id").textContent = orderId;
  $("#co-order-total").textContent = money(totalPvp);
  $("#co-quote-note").hidden = !hasQuoteItems;
  $("#co-wa-direct").href = waLink(buildWhatsAppOrderText(items, activeOrder));
  $("#checkout-step-form").hidden = true;
  $("#checkout-step-payment").hidden = false;
});

$("#co-copy-order").addEventListener("click", () => {
  if (activeOrder) copyText(activeOrder.orderId, "Código de orden copiado");
});

$("#co-bank-box").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-copy-val]");
  if (btn) copyText(btn.dataset.copyVal, "Dato copiado al portapapeles");
});

$("#receipt-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!activeOrder) return;
  const errBox = $("#rec-error");
  errBox.hidden = true;

  const banco = $("#rec-bank").value.trim();
  const comprobante = $("#rec-code").value.trim();
  if (!banco || !comprobante) {
    errBox.textContent = "Selecciona tu banco e ingresa el número de comprobante.";
    errBox.hidden = false;
    return;
  }

  const btn = $("#rec-submit-btn");
  btn.disabled = true;
  btn.textContent = "Registrando comprobante…";

  let resultMode = "local_fallback";
  try {
    const res = await postOrderIntake("receipt", {
      orderId: activeOrder.orderId,
      banco,
      comprobante,
      cliente: activeOrder.cliente,
      totalPvp: activeOrder.totalPvp
    });
    resultMode = res.mode || "n8n_synced";
  } catch {
    resultMode = "local_fallback";
  } finally {
    btn.disabled = false;
    btn.textContent = "Confirmar comprobante de pago ✓";
  }

  activeOrder.banco = banco;
  activeOrder.comprobante = comprobante;

  $("#co-done-msg").textContent = resultMode === "n8n_synced"
    ? "Tu comprobante quedó registrado. Nuestro sistema verificará la notificación bancaria oficial en Gmail para autorizar el despacho desde sucursal NSP."
    : "Tu comprobante quedó anotado. Pulsa el botón de WhatsApp para enviar el respaldo directo a Carlos y agilizar tu despacho.";

  $("#co-done-meta").innerHTML = `
    <div><strong>Orden:</strong> ${escHtml(activeOrder.orderId)}</div>
    <div><strong>Cliente:</strong> ${escHtml(activeOrder.cliente)} · ${escHtml(activeOrder.ciudad)}</div>
    <div><strong>Total PVP:</strong> ${money(activeOrder.totalPvp)}</div>
    <div><strong>Banco / Comprobante:</strong> ${escHtml(banco)} · #${escHtml(comprobante)}</div>`;
  $("#co-wa-backup").href = waLink(buildWhatsAppOrderText(activeOrder.entries, activeOrder));
  $("#checkout-step-payment").hidden = true;
  $("#checkout-step-done").hidden = false;
});

$("#co-new-order").addEventListener("click", closeCheckoutModal);

/* ════════════ ASESOR IA + PROSPECTOS CRM ════════════ */
const advisorPanel = $("#advisor-panel");
const advisorChips = $("#advisor-chips");
const advisorOutput = $("#advisor-output");

advisorChips.innerHTML = Object.entries(SYSTEMS).map(([key, s]) =>
  `<button type="button" class="advisor__chip" data-adv-sys="${key}">${s.emoji} ${s.name}</button>`
).join("");

function openAdvisor(sysKey = null) {
  advisorPanel.hidden = false;
  syncOverlayState();
  if (sysKey) showAdvisorRecommendation(sysKey);
}

function closeAdvisor() {
  advisorPanel.hidden = true;
  syncOverlayState();
}

$("#advisor-fab").addEventListener("click", () => openAdvisor());
$("#nav-advisor-btn").addEventListener("click", () => openAdvisor());
$("#btn-hero-advisor").addEventListener("click", () => openAdvisor());
$("#btn-consultor-advisor").addEventListener("click", () => {
  openAdvisor();
  $("#advisor-lead-details").open = true;
});
$("#advisor-close").addEventListener("click", closeAdvisor);

const KEYWORD_SYSTEM_MAP = [
  { sys: "digestivo", words: ["digestion", "acidez", "gastritis", "higado", "vesicula", "estomago", "reflujo", "aliento"] },
  { sys: "intestinal", words: ["colon", "estrenimiento", "fibra", "intestino", "peso", "limpieza", "abdomen", "gases"] },
  { sys: "circulatorio", words: ["corazon", "circulacion", "colesterol", "presion", "varices", "omega", "sangre"] },
  { sys: "nervioso", words: ["estres", "ansiedad", "sueno", "insomnio", "dormir", "memoria", "concentracion", "nervios"] },
  { sys: "inmunologico", words: ["defensas", "inmune", "gripe", "antioxidante", "fatiga", "alergia", "energia"] },
  { sys: "respiratorio", words: ["tos", "pulmones", "respirar", "garganta", "sinusitis", "bronquios", "flema"] },
  { sys: "urinario", words: ["rinones", "orina", "urinario", "prostata", "retencion"] },
  { sys: "glandular", words: ["hormonas", "glucosa", "azucar", "tiroides", "menopausia", "cansancio", "maca"] },
  { sys: "estructural", words: ["articulaciones", "rodillas", "huesos", "colageno", "piel", "cabello", "unas", "musculos"] }
];

function detectSystemFromText(text) {
  const q = norm(text);
  for (const row of KEYWORD_SYSTEM_MAP) {
    if (row.words.some((w) => q.includes(w))) return row.sys;
  }
  const prod = PRODUCTS.find((p) => norm(p.name).includes(q) || norm(p.desc).includes(q));
  return prod ? prod.systems[0] : "digestivo";
}

function showAdvisorRecommendation(sysKey, userQuery = "") {
  const kit = RECOMMENDED_KITS[sysKey] || RECOMMENDED_KITS.digestivo;
  const sys = SYSTEMS[sysKey] || SYSTEMS.digestivo;
  $$("[data-adv-sys]").forEach((c) => c.classList.toggle("is-active", c.dataset.advSys === sysKey));

  const kitProducts = kit.items
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean);
  const kitTotal = kitProducts.reduce((a, p) => a + (p.price || 0), 0);

  $("#lead-sistema").value = sys.name;
  $("#lead-kit").value = `${kit.title} (${kitProducts.map((p) => p.code || p.name).join(" + ")})`;

  advisorOutput.innerHTML = `
    <h4>${sys.emoji} ${escHtml(kit.title)}</h4>
    <p>${escHtml(kit.summary)}</p>
    <ul class="advisor__kit-list">
      ${kitProducts.map((p) => `<li><strong>${escHtml(p.name)}</strong> (${escHtml(p.code)}) — ${money(p.price)} PVP</li>`).join("")}
    </ul>
    <p><strong>Total del kit:</strong> ${money(kitTotal)} · <em>${escHtml(kit.usageTip)}</em></p>
    <p class="advisor__ymyl">Apoyo nutricional y suplementación funcional; no sustituye valoración médica.</p>
    <button type="button" class="btn btn--sun btn--full" id="adv-add-kit" data-kit-ids="${kitProducts.map((p) => p.id).join(",")}">
      Agregar kit completo al carrito 🛒
    </button>
    ${userQuery ? `<p class="advisor__ymyl">Consulta detectada: "${escHtml(userQuery)}"</p>` : ""}`;
  advisorOutput.hidden = false;
}

advisorChips.addEventListener("click", (e) => {
  const chip = e.target.closest("[data-adv-sys]");
  if (chip) showAdvisorRecommendation(chip.dataset.advSys);
});

$("#advisor-search-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const q = $("#advisor-input").value.trim();
  if (!q) return;
  showAdvisorRecommendation(detectSystemFromText(q), q);
});

advisorOutput.addEventListener("click", (e) => {
  const btn = e.target.closest("#adv-add-kit");
  if (!btn) return;
  btn.dataset.kitIds.split(",").filter(Boolean).forEach((id) => addToCart(id, 1));
  closeAdvisor();
  openDrawer();
});

$("#lead-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const err = $("#lead-error");
  const ok = $("#lead-success");
  err.hidden = true;
  ok.hidden = true;

  const nombre = $("#lead-nombre").value.trim();
  const whatsapp = $("#lead-whatsapp").value.trim();
  const email = $("#lead-email").value.trim();
  const ciudad = $("#lead-ciudad").value.trim();
  const sistema = $("#lead-sistema").value.trim() || "General";
  const kitSugerido = $("#lead-kit").value.trim() || "Asesoría personalizada";
  const consulta = $("#advisor-input").value.trim() || `Interés en sistema ${sistema}`;

  if (!nombre || !whatsapp) {
    err.textContent = "Ingresa tu nombre y número de WhatsApp.";
    err.hidden = false;
    return;
  }

  const btn = $("#lead-submit-btn");
  btn.disabled = true;
  btn.textContent = "Enviando…";

  const payload = { nombre, whatsapp, email, ciudad, sistema, consulta, kitSugerido };
  try {
    await postOrderIntake("lead", payload);
  } catch {
    submitNetlifyFallback("nsp-leads", payload);
  } finally {
    btn.disabled = false;
    btn.textContent = "Enviar solicitud gratis";
  }

  ok.innerHTML = `¡Listo, ${escHtml(nombre)}! Guardamos tu solicitud. <a href="${waLink(`Hola Carlos 👋 Soy ${nombre}. Solicité asesoría sobre ${sistema} (${kitSugerido}).`)}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;font-weight:700;">Abrir WhatsApp ahora →</a>`;
  ok.hidden = false;
  $("#lead-form").reset();
});

/* ════════════ UTILIDADES (COPIAR, WA, TOAST, ESCAPE) ════════════ */
function copyText(value, message = "Copiado al portapapeles") {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(value).then(() => toast(`📋 ${message}`)).catch(() => toast(value));
  } else {
    toast(value);
  }
}

$$(".js-copy-coupon").forEach((btn) => {
  btn.addEventListener("click", () => copyText(btn.dataset.coupon || "ACTIVATE", "Cupón ACTIVATE copiado"));
});

$$(".js-wa").forEach((a) => {
  const msg = a.dataset.msg || "Hola Carlos, tengo una consulta.";
  a.href = waLink(msg);
  a.target = "_blank";
  a.rel = "noopener noreferrer";
});

addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal();
    closeCheckoutModal();
    closeDrawer();
    closeAdvisor();
  }
});

let toastTimer;
function toast(text) {
  const t = $("#toast");
  t.textContent = text;
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.hidden = true; }, 2600);
}

/* ════════════ REVEAL ON SCROLL ════════════ */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) {
      en.target.classList.add("is-visible");
      if (en.target.dataset.count) animateCount(en.target);
      revealObserver.unobserve(en.target);
    }
  });
}, { threshold: .12 });
$$(".reveal-up, [data-count]").forEach((el) => revealObserver.observe(el));

/* ════════════ PARALLAX SUAVE EN HERO (desktop) ════════════ */
const stage = $(".hero__stage");
if (stage && matchMedia("(pointer:fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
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
