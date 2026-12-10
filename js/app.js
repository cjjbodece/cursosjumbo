/* ════════════════════════════════════════════════════════════
   CursosJumbo.com — catálogo de cursos + búsqueda + WhatsApp
   ════════════════════════════════════════════════════════════ */
'use strict';

const WHATSAPP = '593989951503';
const waLink = msg => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

/* ---------------- Catálogo ---------------- */
const CURSOS = [
  {
    id: 'excel-pro', categoria: 'Ofimática y Datos', icono: '📊', color: 'g-azul',
    titulo: 'Excel Profesional: de cero a Tablas Dinámicas',
    desc: 'Fórmulas, funciones de búsqueda, validación, tablas dinámicas y dashboards para el trabajo real de oficina.',
    nivel: 'Todos los niveles', duracion: '20 h', rating: 4.9, estudiantes: 128, precio: 39, destacado: true,
  },
  {
    id: 'powerbi', categoria: 'Ofimática y Datos', icono: '📈', color: 'g-amarillo',
    titulo: 'Power BI desde cero: reportes que impresionan',
    desc: 'Conecta tus fuentes, modela datos y publica dashboards interactivos con KPIs para tu jefatura o cliente.',
    nivel: 'Intermedio', duracion: '16 h', rating: 4.8, estudiantes: 74, precio: 49, destacado: true,
  },
  {
    id: 'python-oficina', categoria: 'Ofimática y Datos', icono: '🐍', color: 'g-verde',
    titulo: 'Python para automatizar tu oficina',
    desc: 'Automatiza Excel, PDFs, correos y reportes repetitivos con scripts que ahorran horas cada semana.',
    nivel: 'Principiante', duracion: '18 h', rating: 4.8, estudiantes: 63, precio: 49,
  },
  {
    id: 'ia-trabajo', categoria: 'Inteligencia Artificial', icono: '🤖', color: 'g-violeta',
    titulo: 'IA Aplicada al Trabajo: ChatGPT y Claude sin humo',
    desc: 'Prompts profesionales, redacción de informes, análisis de documentos y flujos diarios con IA generativa.',
    nivel: 'Todos los niveles', duracion: '12 h', rating: 4.9, estudiantes: 96, precio: 35, destacado: true,
  },
  {
    id: 'agentes-ia', categoria: 'Inteligencia Artificial', icono: '🦾', color: 'g-violeta',
    titulo: 'Agentes de IA: automatiza procesos completos',
    desc: 'Diseña agentes que leen archivos, cruzan bases y generan entregables solos. Incluye casos con Claude Code.',
    nivel: 'Avanzado', duracion: '15 h', rating: 4.7, estudiantes: 31, precio: 59,
  },
  {
    id: 'web-cero', categoria: 'Desarrollo y DevOps', icono: '🌐', color: 'g-cian',
    titulo: 'Desarrollo Web desde cero: HTML, CSS y JavaScript',
    desc: 'Construye y publica tu primer sitio profesional responsive, sin frameworks y sin dolor.',
    nivel: 'Principiante', duracion: '24 h', rating: 4.8, estudiantes: 52, precio: 45,
  },
  {
    id: 'docker-deploy', categoria: 'Desarrollo y DevOps', icono: '🐳', color: 'g-cian',
    titulo: 'Docker y despliegue de aplicaciones en la nube',
    desc: 'Contenedores, docker-compose, Nginx y SSL: lleva tu app de tu laptop a un servidor real paso a paso.',
    nivel: 'Intermedio', duracion: '14 h', rating: 4.7, estudiantes: 28, precio: 55,
  },
  {
    id: 'bienes-publicos', categoria: 'Gestión Pública', icono: '🏛', color: 'g-rojo',
    titulo: 'Control de Bienes e Inventarios del Sector Público',
    desc: 'Reglamento 067-CG-2018 aplicado: custodios, actas de entrega-recepción, bajas, traspasos y respuestas a Contraloría.',
    nivel: 'Profesional', duracion: '20 h', rating: 4.9, estudiantes: 87, precio: 59, destacado: true,
  },
  {
    id: 'constatacion', categoria: 'Gestión Pública', icono: '📋', color: 'g-rojo',
    titulo: 'Constatación Física de Bienes: metodología completa',
    desc: 'Planifica y ejecuta constataciones institucionales: cronogramas, levantamiento en campo, actas y conciliación e-GOB.',
    nivel: 'Profesional', duracion: '12 h', rating: 4.8, estudiantes: 45, precio: 49,
  },
  {
    id: 'kardex', categoria: 'Gestión Pública', icono: '📦', color: 'g-naranja',
    titulo: 'Kardex y gestión de bodegas institucionales',
    desc: 'Ingresos, egresos, stock, conciliación contable y formatos listos para auditoría interna.',
    nivel: 'Intermedio', duracion: '10 h', rating: 4.7, estudiantes: 39, precio: 39,
  },
  {
    id: 'ventas-wa', categoria: 'Emprendimiento Digital', icono: '💬', color: 'g-verde',
    titulo: 'Vende por WhatsApp: catálogo digital y cierre de ventas',
    desc: 'Monta tu catálogo web con pedidos directos a WhatsApp y aprende el guion de cierre que sí convierte.',
    nivel: 'Principiante', duracion: '8 h', rating: 4.6, estudiantes: 58, precio: 29,
  },
  {
    id: 'marca-personal', categoria: 'Emprendimiento Digital', icono: '🚀', color: 'g-naranja',
    titulo: 'Tu marca profesional en internet',
    desc: 'Dominio propio, página personal, portafolio y presencia que abre puertas laborales y clientes.',
    nivel: 'Todos los niveles', duracion: '10 h', rating: 4.7, estudiantes: 34, precio: 35,
  },
];

const state = { categoria: 'Todos', texto: '' };

/* ---------------- Render ---------------- */
const $ = s => document.querySelector(s);

function estrellas(r) {
  return '★'.repeat(Math.round(r)) + '☆'.repeat(5 - Math.round(r));
}

function cardCurso(c) {
  const msg = `Hola Carlos 👋 Quiero inscribirme en el curso "${c.titulo}" ($${c.precio}).`;
  return `
  <article class="curso-card${c.destacado ? ' destacado' : ''}">
    ${c.destacado ? '<span class="ribbon">Más vendido</span>' : ''}
    <div class="curso-cover ${c.color}"><span>${c.icono}</span></div>
    <div class="curso-body">
      <p class="curso-cat">${c.categoria}</p>
      <h3>${c.titulo}</h3>
      <p class="curso-desc">${c.desc}</p>
      <p class="curso-meta">
        <span class="rating">${c.rating} <em>${estrellas(c.rating)}</em></span>
        · ${c.estudiantes} estudiantes
      </p>
      <p class="curso-meta">${c.nivel} · ${c.duracion} · Certificado incluido</p>
      <div class="curso-footer">
        <span class="precio">$${c.precio}<small> USD</small></span>
        <a class="btn-inscribir" href="${waLink(msg)}" target="_blank" rel="noopener">Inscribirme</a>
      </div>
    </div>
  </article>`;
}

function renderCategorias() {
  const cats = ['Todos', ...new Set(CURSOS.map(c => c.categoria))];
  $('#chips-categorias').innerHTML = cats.map(c =>
    `<button class="chip${c === state.categoria ? ' activa' : ''}" data-cat="${c}">${c}</button>`).join('');
  document.querySelectorAll('.chip').forEach(b => b.addEventListener('click', () => {
    state.categoria = b.dataset.cat;
    renderCategorias();
    renderCatalogo();
    document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth' });
  }));
}

function renderCatalogo() {
  let lista = CURSOS;
  if (state.categoria !== 'Todos') lista = lista.filter(c => c.categoria === state.categoria);
  if (state.texto) {
    const t = state.texto.toLowerCase();
    lista = lista.filter(c =>
      c.titulo.toLowerCase().includes(t) ||
      c.desc.toLowerCase().includes(t) ||
      c.categoria.toLowerCase().includes(t));
  }
  // destacados primero, luego por estudiantes
  lista = [...lista].sort((a, b) => (b.destacado - a.destacado) || (b.estudiantes - a.estudiantes));
  $('#grid-cursos').innerHTML = lista.map(cardCurso).join('');
  $('#catalogo-vacio').hidden = lista.length > 0;
  $('#contador-cursos').textContent = `${lista.length} curso${lista.length === 1 ? '' : 's'}`;
  activarTilt();   // re-enganchar el tilt 3D en las tarjetas recién renderizadas
}

/* ════════════════════════════════════════════════════════════
   POLVO CÓSMICO — canvas nativo, ultraligero, parallax suave
   ≤60 partículas en móvil / ≤150 en desktop · rAF · sin librerías
   ════════════════════════════════════════════════════════════ */
const esTactil = matchMedia('(hover: none)').matches;
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

function iniciarCosmos() {
  const canvas = document.getElementById('cosmos');
  if (!canvas || reduceMotion) return;
  const ctx = canvas.getContext('2d');
  const COLORES = ['#00f2fe', '#4facfe', '#00ff87', '#ffffff'];
  let W, H, particulas = [];
  let mx = 0, my = 0;          // desplazamiento parallax (suavizado)
  let tx = 0, ty = 0;          // objetivo del parallax

  function crear() {
    W = canvas.width = innerWidth;
    H = canvas.height = innerHeight;
    const n = W < 768 ? 60 : 150;
    particulas = Array.from({ length: n }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.6 + .3,
      vx: (Math.random() - .5) * .12,
      vy: (Math.random() - .5) * .12,
      prof: Math.random() * .8 + .2,          // profundidad para el parallax
      color: COLORES[Math.random() * COLORES.length | 0],
      tw: Math.random() * Math.PI * 2,        // fase de titileo
    }));
  }

  function frame(t) {
    ctx.clearRect(0, 0, W, H);
    mx += (tx - mx) * .045;                    // suavizado del parallax
    my += (ty - my) * .045;
    for (const p of particulas) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
      const alpha = .35 + .45 * Math.abs(Math.sin(t * .0006 + p.tw));
      ctx.globalAlpha = alpha * p.prof;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x + mx * p.prof * 22, p.y + my * p.prof * 22, p.r, 0, 7);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(frame);
  }

  if (!esTactil) {
    addEventListener('mousemove', e => {
      tx = (e.clientX / innerWidth - .5);
      ty = (e.clientY / innerHeight - .5);
    }, { passive: true });
  }
  addEventListener('resize', crear, { passive: true });
  crear();
  requestAnimationFrame(frame);
}

/* ════════════════════════════════════════════════════════════
   TILT 3D + brillo especular en tarjetas (solo con mouse)
   ════════════════════════════════════════════════════════════ */
function activarTilt() {
  if (esTactil || reduceMotion) return;   // en touch no interfiere con el scroll
  const MAX = 7;                           // grados máximos
  document.querySelectorAll('.curso-card').forEach(card => {
    let raf = null;
    card.addEventListener('mousemove', e => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        card.style.animationPlayState = 'paused';
        card.style.transform =
          `rotateX(${(py - .5) * -2 * MAX}deg) rotateY(${(px - .5) * 2 * MAX}deg) translateY(-4px)`;
        card.style.setProperty('--mx', `${px * 100}%`);
        card.style.setProperty('--my', `${py * 100}%`);
        raf = null;
      });
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.animationPlayState = '';
    });
  });
}

/* ════════════════════════════════════════════════════════════
   CARRUSEL INFINITO de testimonios (duplicado del track)
   ════════════════════════════════════════════════════════════ */
function iniciarCarrusel() {
  const track = document.getElementById('carrusel-track');
  if (!track) return;
  track.innerHTML += track.innerHTML;      // segunda copia => loop -50% perfecto
}

/* ---------------- Eventos ---------------- */
function init() {
  renderCategorias();
  renderCatalogo();
  iniciarCosmos();
  activarTilt();
  iniciarCarrusel();

  const input = $('#buscador-input');
  input.addEventListener('input', () => { state.texto = input.value.trim(); renderCatalogo(); });
  $('#buscador-btn').addEventListener('click', () =>
    document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth' }));

  // Enlaces genéricos a WhatsApp
  document.querySelectorAll('.js-wa').forEach(a =>
    a.addEventListener('click', e => {
      e.preventDefault();
      window.open(waLink(a.dataset.msg || 'Hola Carlos 👋'), '_blank', 'noopener');
    }));
}

document.addEventListener('DOMContentLoaded', init);
