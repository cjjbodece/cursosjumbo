#!/usr/bin/env python3
"""Genera la sección /noticias-ia de CursosJumbo.com.

Uso:
    python3 herramientas/noticias_ia.py            # regenera todas las páginas
    python3 herramientas/noticias_ia.py --validar  # solo revisa los JSON

Cada edición es un archivo noticias-ia/datos/AAAA-MM-DD.json con esta forma:
{
  "fecha": "2026-12-11",
  "titulo": "Titular principal del día (máx. ~90 caracteres)",
  "resumen": "Una o dos frases que resumen la edición (se usa en X y en el índice)",
  "noticias": [
    {"titular": "...", "texto": "1-2 frases", "importa": "Por qué importa, 1 frase",
     "fuente": "Nombre del medio", "url": "https://...",
     "etiqueta": "OPENAI · GPT-6.3",   # opcional: etiqueta pequeña de sección
     "marca": "GPT-6.3 Astra"}         # opcional: texto de la cabecera ilustrada
  ],
  "destacadas": 2,                     # opcional: cuántas noticias llevan cabecera ilustrada (por defecto 2)
  "util": ["Cosa concreta para probar o aprovechar", "..."]
}
Si falta "etiqueta" se usa la fuente; si falta "marca" se usa la etiqueta.
Las cabeceras son degradados y SVG generados aquí, nunca fotos de las fuentes.
El script crea noticias-ia/AAAA-MM-DD/index.html para cada edición y
reconstruye noticias-ia/index.html con la lista (más reciente primero).
"""
import html
import json
import re
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
SECCION = RAIZ / "noticias-ia"
DATOS = SECCION / "datos"
SITIO = "https://cursosjumbo.com"
WA = "https://wa.me/593989951503?text="
MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio",
         "agosto", "septiembre", "octubre", "noviembre", "diciembre"]
DIAS = ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo"]


def e(texto):
    return html.escape(str(texto), quote=True)


def fecha_larga(iso):
    import datetime as dt
    d = dt.date.fromisoformat(iso)
    return f"{DIAS[d.weekday()]} {d.day} de {MESES[d.month - 1]} de {d.year}"


def fecha_corta(iso):
    a, m, d = iso.split("-")
    return f"{int(d)} {MESES[int(m) - 1][:3]} {a}"


def validar(ed, nombre):
    errores = []
    if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", ed.get("fecha", "")):
        errores.append("fecha inválida")
    elif nombre != ed["fecha"]:
        errores.append(f"el archivo se llama {nombre} pero la fecha es {ed['fecha']}")
    for campo in ("titulo", "resumen"):
        if not str(ed.get(campo, "")).strip():
            errores.append(f"falta '{campo}'")
    noticias = ed.get("noticias") or []
    if not 3 <= len(noticias) <= 10:
        errores.append("debe tener entre 3 y 10 noticias")
    for i, n in enumerate(noticias, 1):
        for campo in ("titular", "texto", "importa", "fuente", "url"):
            if not str(n.get(campo, "")).strip():
                errores.append(f"noticia {i}: falta '{campo}'")
        if n.get("url") and not str(n["url"]).startswith(("https://", "http://")):
            errores.append(f"noticia {i}: url inválida")
        for campo in ("etiqueta", "marca"):
            if campo in n and not isinstance(n[campo], str):
                errores.append(f"noticia {i}: '{campo}' debe ser texto")
    if "destacadas" in ed and not (isinstance(ed["destacadas"], int) and 0 <= ed["destacadas"] <= 10):
        errores.append("'destacadas' debe ser un número entre 0 y 10")
    return errores


NAV = """<nav>
  <div class="nav-inner">
    <a class="logo" href="/">CursosJumbo<em>.com</em></a>
    <div class="nav-links">
      <a href="/#catalogo">Cursos</a>
      <a href="/noticias-ia/" class="on">Noticias IA</a>
      <a href="/#instructor">Instructor</a>
      <a href="/kit-constatacion/">Kit gratis</a>
    </div>
    <a href="/#catalogo" class="nav-cta">Inscríbete</a>
  </div>
</nav>"""

FOOTER = """<footer>
  <div class="links">
    <a href="/">Inicio</a>·<a href="/#catalogo">Cursos</a>·<a href="/noticias-ia/">Noticias IA</a>·<a href="https://www.youtube.com/@Carlos_Jumbo" target="_blank" rel="noopener">YouTube</a>
  </div>
  © 2026 CursosJumbo.com · Curado por el Ing. Carlos Jumbo García · Guayaquil, Ecuador 🇪🇨
</footer>"""

CTA = f"""<div class="cta">
  <p><strong>¿Quieres usar la IA en tu trabajo de verdad?</strong>Curso en vivo «IA Aplicada al Trabajo: ChatGPT y Claude sin humo»: prompts, informes y análisis de documentos con casos reales.</p>
  <a class="btn" href="{WA}{'Hola%20Carlos%2C%20vi%20las%20Noticias%20IA%20y%20me%20interesa%20el%20curso%20de%20IA%20Aplicada%20al%20Trabajo.'}" target="_blank" rel="noopener">Quiero el curso →</a>
</div>"""


def imagen_compartir(texto, sub, destino):
    """PNG 1200x630 para la tarjeta de X, WhatsApp, etc. Devuelve False si no se puede crear."""
    try:
        from PIL import Image, ImageDraw, ImageFont
        fuentes = Path(__file__).resolve().parent / "fuentes"

        def f(tam, nombre="Poppins-Bold.ttf"):
            return ImageFont.truetype(str(fuentes / nombre), tam)

        base = Image.new("RGB", (2, 2))
        base.putdata([(11, 16, 38), (43, 29, 94), (24, 22, 62), (74, 45, 150)])
        img = base.resize((1200, 630), Image.BICUBIC)
        d = ImageDraw.Draw(img)
        # La marca va arriba: X tapa la franja inferior (desde y≈520) con el título del enlace.
        d.text((70, 58), "CursosJumbo.com", font=f(34), fill="#ffffff")
        x = 70 + d.textlength("CursosJumbo.com", font=f(34)) + 22
        d.text((x, 58), "· NOTICIAS IA", font=f(34), fill="#8fd3ff")
        d.text((1130, 62), sub, font=f(28, "Poppins-Medium.ttf"), fill="#d5d3ee", anchor="ra")
        for tam in range(66, 33, -4):
            fuente, lineas = f(tam), [""]
            for palabra in texto.split():
                prueba = (lineas[-1] + " " + palabra).strip()
                if lineas[-1] and d.textlength(prueba, font=fuente) > 1060:
                    lineas.append(palabra)
                else:
                    lineas[-1] = prueba
            alto = int(tam * 1.28)
            if len(lineas) * alto <= 370:
                break
        y = 135 + (370 - len(lineas) * alto) // 2
        for linea in lineas:
            d.text((70, y), linea, font=fuente, fill="#ffffff")
            y += alto
        img.save(destino)
        return True
    except Exception as ex:  # sin Pillow o sin fuentes la edición se publica igual
        print(f"AVISO: no se creó {destino.name} ({ex})")
        return False


def cabeza(titulo, descripcion, url, tipo="article", imagen=None):
    img = ""
    if imagen:
        img = f"""
<meta property="og:image" content="{imagen}">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{e(titulo)}">
<meta name="twitter:image" content="{imagen}">"""
    return f"""<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{e(titulo)}</title>
<meta name="description" content="{e(descripcion)}">
<meta property="og:title" content="{e(titulo)}">
<meta property="og:description" content="{e(descripcion)}">
<meta property="og:url" content="{url}">
<meta property="og:type" content="{tipo}">
<meta property="og:locale" content="es_EC">
<meta property="og:site_name" content="CursosJumbo.com">
<meta name="twitter:card" content="{'summary_large_image' if imagen else 'summary'}">
<meta name="twitter:title" content="{e(titulo)}">
<meta name="twitter:description" content="{e(descripcion)}">{img}
<link rel="canonical" href="{url}">
<link rel="stylesheet" href="/noticias-ia/noticias.css">
</head>
<body>
"""


PALETAS = [
    ("#0b1026", "#2b1d5e", "estrellas"),
    ("#3d8bfd", "#9fd0ff", "ondas"),
    ("#0f5132", "#3ecb8a", "puntos"),
    ("#7a2e0e", "#e08a4f", "ondas"),
    ("#2a1458", "#8b5cf6", "estrellas"),
    ("#063b4c", "#22b8cf", "puntos"),
]


def etiqueta_de(n):
    return (n.get("etiqueta") or n["fuente"]).strip()


def cabecera_svg(texto):
    """Cabecera ilustrada generada (degradado + SVG), estable para el mismo texto."""
    import hashlib
    import random
    semilla = int(hashlib.md5(texto.encode("utf-8")).hexdigest(), 16)
    c1, c2, motivo = PALETAS[semilla % len(PALETAS)]
    rnd = random.Random(semilla)
    formas = []
    if motivo == "estrellas":
        for _ in range(70):
            formas.append(f'<circle cx="{rnd.randint(0, 600)}" cy="{rnd.randint(0, 300)}" '
                          f'r="{rnd.choice([0.6, 0.9, 1.2, 1.8])}" fill="#fff" '
                          f'opacity="{rnd.uniform(.35, .95):.2f}"/>')
    elif motivo == "ondas":
        for k in range(6):
            y = 40 + k * 45 + rnd.randint(-10, 10)
            formas.append(f'<path d="M0 {y} C150 {y - 40} 300 {y + 40} 600 {y - 10}" '
                          f'stroke="#fff" stroke-width="2" fill="none" opacity="{.12 + k * .03:.2f}"/>')
    else:
        for x in range(20, 600, 36):
            for y in range(18, 300, 36):
                if rnd.random() < .55:
                    formas.append(f'<circle cx="{x}" cy="{y}" r="2.2" fill="#fff" opacity=".22"/>')
    formas.append(f'<circle cx="{rnd.randint(380, 560)}" cy="{rnd.randint(-40, 80)}" r="{rnd.randint(90, 150)}" '
                  f'fill="#fff" opacity=".08"/>')
    return f"""    <div class="banner" style="background:linear-gradient(135deg,{c1},{c2})" role="img" aria-label="{e(texto)}">
      <svg viewBox="0 0 600 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">{''.join(formas)}</svg>
      <span class="pill">{e(texto)}</span>
    </div>"""


def tarjeta(n, destacada):
    etq = etiqueta_de(n)
    cab = cabecera_svg((n.get("marca") or etq).strip()) if destacada else ""
    clase = "card big" if destacada else "card"
    boton = "btn-mas" if destacada else "link-mas"
    return f"""  <article class="{clase}">
    <span class="tag">{e(etq)}</span>
    <h2>{e(n['titular'])}</h2>
{cab}
    <p>{e(n['texto'])}</p>
    <p class="why"><b>Por qué importa:</b> {e(n['importa'])}</p>
    <a class="{boton}" href="{e(n['url'])}" target="_blank" rel="noopener nofollow">Ver más →</a>
    <span class="src">Fuente: {e(n['fuente'])}</span>
  </article>"""


def pagina_edicion(ed, anterior, siguiente, imagen=None):
    url = f"{SITIO}/noticias-ia/{ed['fecha']}/"
    titulo = f"{ed['titulo']} | Noticias IA {fecha_corta(ed['fecha'])} · CursosJumbo"
    n_dest = ed.get("destacadas", 2)
    destacadas = [tarjeta(n, True) for n in ed["noticias"][:n_dest]]
    resto = [tarjeta(n, False) for n in ed["noticias"][n_dest:]]
    bloque_resto = ""
    if resto:
        bloque_resto = f"""  <section class="more">
    <span class="tag sec">Más novedades</span>
{chr(10).join(resto)}
  </section>"""
    util = ""
    if ed.get("util"):
        lis = "\n".join(f"      <li>{e(u)}</li>" for u in ed["util"])
        util = f"""  <div class="tip">
    <span class="tag">Útil para ti</span>
    <ul>
{lis}
    </ul>
  </div>"""
    pager = []
    if anterior:
        pager.append(f'<a href="/noticias-ia/{anterior}/">← Edición anterior</a>')
    pager.append('<a href="/noticias-ia/">Todas las ediciones</a>')
    if siguiente:
        pager.append(f'<a href="/noticias-ia/{siguiente}/">Edición siguiente →</a>')
    return (cabeza(titulo, ed["resumen"], url, imagen=imagen) + NAV + f"""
<main class="boletin">
  <header class="head">
    <span class="tag top">Noticias IA · {fecha_corta(ed['fecha'])}</span>
    <h1>{e(ed['titulo'])}</h1>
    <p class="lead">{e(ed['resumen'])}</p>
    <p class="meta">{fecha_larga(ed['fecha'])} · {len(ed['noticias'])} noticias · lectura de 3–4 min</p>
  </header>
  <section class="news">
{chr(10).join(destacadas)}
  </section>
{bloque_resto}
{util}
{CTA}
  <div class="pager">{''.join(pager)}</div>
</main>
""" + FOOTER + "\n</body>\n</html>\n")


def pagina_indice(ediciones, imagen=None):
    url = f"{SITIO}/noticias-ia/"
    desc = ("Resumen diario de las noticias más importantes de inteligencia artificial, "
            "explicado en español y en clave práctica para tu trabajo. Por CursosJumbo.com.")
    if ediciones:
        tarjetas = []
        for i, ed in enumerate(ediciones):
            primera = ed["noticias"][0]
            cab = cabecera_svg((primera.get("marca") or etiqueta_de(primera)).strip()) if i == 0 else ""
            tarjetas.append(f"""  <a class="card ed{' big' if i == 0 else ''}" href="/noticias-ia/{ed['fecha']}/">
    <span class="tag">{fecha_larga(ed['fecha'])}</span>
    <h2>{e(ed['titulo'])}</h2>
{cab}
    <p>{e(ed['resumen'])}</p>
    <span class="{'btn-mas' if i == 0 else 'link-mas'}">Leer {len(ed['noticias'])} noticias →</span>
  </a>""")
        tarjetas = "\n".join(tarjetas)
    else:
        tarjetas = """  <div class="empty"><b>La primera edición llega mañana temprano ☕</b>Cada día, antes de las 7:00, las noticias de IA que de verdad importan, en 3 minutos.</div>"""
    return (cabeza("Noticias de IA cada mañana | CursosJumbo", desc, url, "website", imagen) + NAV + f"""
<main class="boletin">
  <header class="head">
    <span class="tag top">Nueva edición cada mañana</span>
    <h1>Noticias de <span class="accent">IA</span>, sin humo</h1>
    <p class="lead">Lo más importante del día en inteligencia artificial —modelos, herramientas y agentes— explicado en español y con lo que te sirve para el trabajo. Lectura de 3 minutos.</p>
  </header>
  <section class="list">
{tarjetas}
  </section>
{CTA}
</main>
""" + FOOTER + "\n</body>\n</html>\n")


def main():
    DATOS.mkdir(parents=True, exist_ok=True)
    ediciones, errores = [], []
    for f in sorted(DATOS.glob("*.json")):
        try:
            ed = json.loads(f.read_text(encoding="utf-8"))
        except json.JSONDecodeError as ex:
            errores.append(f"{f.name}: JSON inválido ({ex})")
            continue
        errs = validar(ed, f.stem)
        errores += [f"{f.name}: {x}" for x in errs]
        if not errs:
            ediciones.append(ed)
    if errores:
        print("ERRORES:\n  " + "\n  ".join(errores))
        sys.exit(1)
    if "--validar" in sys.argv:
        print(f"OK: {len(ediciones)} ediciones válidas")
        return
    ediciones.sort(key=lambda x: x["fecha"])
    fechas = [x["fecha"] for x in ediciones]
    for i, ed in enumerate(ediciones):
        destino = SECCION / ed["fecha"]
        destino.mkdir(exist_ok=True)
        ant = fechas[i - 1] if i > 0 else None
        sig = fechas[i + 1] if i + 1 < len(fechas) else None
        png = destino / "compartir.png"
        # Las imágenes existentes se conservan; borra el PNG si cambias el titular.
        ok = png.exists() or imagen_compartir(ed["titulo"], fecha_corta(ed["fecha"]), png)
        img = f"{SITIO}/noticias-ia/{ed['fecha']}/compartir.png" if ok else None
        (destino / "index.html").write_text(pagina_edicion(ed, ant, sig, img), encoding="utf-8")
    png = SECCION / "compartir.png"
    ok = png.exists() or imagen_compartir("Las noticias de IA de cada mañana, sin humo", "Edición diaria", png)
    img = f"{SITIO}/noticias-ia/compartir.png" if ok else None
    (SECCION / "index.html").write_text(pagina_indice(list(reversed(ediciones)), img), encoding="utf-8")
    print(f"OK: {len(ediciones)} ediciones generadas; índice actualizado")


if __name__ == "__main__":
    main()
