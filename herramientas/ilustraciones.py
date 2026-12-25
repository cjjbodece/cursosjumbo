"""Ilustraciones pequeñas para cada noticia: dibujos planos propios en SVG.

Se elige con el campo opcional "icono" de la noticia; si falta, por palabras
clave del titular y la etiqueta. Dentro de una edición se evita repetir dibujo.
"""
import re
import unicodedata

T, V, C, N, O, B = "#1f3a34", "#2f9e6b", "#fffdf7", "#e08a4f", "#f0b429", "#8fb8d8"
FONDOS = ["#dff1e6", "#fbe9da", "#e1ecf6", "#f8efcf"]
L = f'stroke="{T}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"'

DIBUJOS = {
    "salud": f'<path d="M48 74C18 54 20 28 36 27c7 0 11 5 12 9 1-4 5-9 12-9 16 1 18 27-12 47z" fill="{N}" {L}/><path d="M25 50h13l5-10 8 18 5-8h15" fill="none" stroke="{C}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
    "gafas": f'<path d="M16 42l8-14M80 42l-8-14M44 48q4-5 8 0" fill="none" {L}/><rect x="14" y="40" width="30" height="24" rx="10" fill="{B}" {L}/><rect x="52" y="40" width="30" height="24" rx="10" fill="{B}" {L}/><path d="M22 54l7-7M60 54l7-7" stroke="{C}" stroke-width="3" stroke-linecap="round"/><circle cx="76" cy="44" r="4.5" fill="{N}" {L}/>',
    "sonido": f'<path d="M24 56V48a24 24 0 0 1 48 0v8" fill="none" {L}/><rect x="17" y="52" width="14" height="22" rx="6" fill="{N}" {L}/><rect x="65" y="52" width="14" height="22" rx="6" fill="{N}" {L}/><path d="M40 58v8M48 50v24M56 56v12" {L}/>',
    "impresora": f'<rect x="30" y="18" width="36" height="24" rx="2" fill="{C}" {L}/><rect x="17" y="38" width="62" height="28" rx="6" fill="{V}" {L}/><rect x="30" y="56" width="36" height="24" rx="2" fill="{C}" {L}/><path d="M37 65h22M37 72h14" {L}/><circle cx="69" cy="47" r="2.8" fill="{O}"/>',
    "personas": f'<circle cx="26" cy="38" r="8" fill="{O}" {L}/><circle cx="70" cy="38" r="8" fill="{B}" {L}/><path d="M12 70c0-20 28-20 28 0zM56 70c0-20 28-20 28 0z" fill="{C}" {L}/><circle cx="48" cy="31" r="10" fill="{N}" {L}/><path d="M29 74c0-28 38-28 38 0z" fill="{V}" {L}/>',
    "agentes": f'<path d="M48 34L27 63M48 34l21 29M27 65h42" {L}/><circle cx="48" cy="30" r="12" fill="{V}" {L}/><circle cx="26" cy="66" r="11" fill="{O}" {L}/><circle cx="70" cy="66" r="11" fill="{N}" {L}/>',
    "seguridad": f'<path d="M48 15l28 10v21c0 18-13 29-28 35-15-6-28-17-28-35V25z" fill="{V}" {L}/><rect x="36" y="44" width="24" height="19" rx="4" fill="{C}" {L}/><path d="M40 44v-5a8 8 0 0 1 16 0v5" fill="none" stroke="{C}" stroke-width="3.5"/><path d="M48 51v5" {L}/>',
    "ley": f'<path d="M48 20v54M32 76h32M24 30h48" {L}/><path d="M24 30L13 54h22zM72 30L61 54h22z" fill="none" {L}/><path d="M12 54h24c-2 11-22 11-24 0z" fill="{O}" {L}/><path d="M60 54h24c-2 11-22 11-24 0z" fill="{N}" {L}/><circle cx="48" cy="20" r="4" fill="{C}" {L}/>',
    "educacion": f'<path d="M48 30c-9-7-20-8-32-6v44c12-2 23-1 32 6 9-7 20-8 32-6V24c-12-2-23-1-32 6z" fill="{C}" {L}/><path d="M48 30v44" {L}/><path d="M24 37c6 0 11 1 16 4M24 48c6 0 11 1 16 4M56 41c5-3 10-4 16-4" fill="none" {L}/><path d="M60 24v22l5-4 5 4V23z" fill="{N}" {L}/>',
    "chat": f'<path d="M42 44h32a7 7 0 0 1 7 7v14a7 7 0 0 1-7 7v9l-11-9H42a7 7 0 0 1-7-7V51a7 7 0 0 1 7-7z" fill="{O}" {L}/><path d="M22 17h38a7 7 0 0 1 7 7v19a7 7 0 0 1-7 7H37L25 60V50h-3a7 7 0 0 1-7-7V24a7 7 0 0 1 7-7z" fill="{V}" {L}/><path d="M27 29h28M27 38h17" stroke="{C}" stroke-width="3.5" stroke-linecap="round"/>',
    "codigo": f'<rect x="14" y="22" width="68" height="52" rx="7" fill="{C}" {L}/><path d="M14 36h68V29a7 7 0 0 0-7-7H21a7 7 0 0 0-7 7z" fill="{B}" {L}/><path d="M36 47l-9 8 9 8M60 47l9 8-9 8M52 45l-8 20" fill="none" {L}/>',
    "dinero": f'<path d="M16 76h64" {L}/><rect x="21" y="56" width="13" height="20" fill="{B}" {L}/><rect x="41" y="44" width="13" height="32" fill="{V}" {L}/><rect x="61" y="54" width="13" height="22" fill="{N}" {L}/><circle cx="67" cy="32" r="13" fill="{O}" {L}/><path d="M67 25v14M71 28c-7-3-10 3-4 4s4 7-4 4" fill="none" stroke="{T}" stroke-width="2.4" stroke-linecap="round"/>',
    "chip": f'<path d="M36 16v64M48 16v64M60 16v64M16 36h64M16 48h64M16 60h64" {L}/><rect x="26" y="26" width="44" height="44" rx="6" fill="{V}" {L}/><rect x="37" y="37" width="22" height="22" rx="3" fill="{O}" {L}/>',
    "hoja": f'<rect x="18" y="20" width="60" height="56" rx="6" fill="{C}" {L}/><path d="M18 35h60V26a6 6 0 0 0-6-6H24a6 6 0 0 0-6 6z" fill="{V}" {L}/><rect x="38" y="35" width="20" height="14" fill="{O}"/><path d="M18 49h60M18 62h60M38 35v41M58 35v41" {L}/>',
    "auto": f'<path d="M24 46l8-17h30l10 17" fill="{B}" {L}/><path d="M47 29v17" {L}/><path d="M14 66V52a6 6 0 0 1 6-6h54a8 8 0 0 1 8 8v12z" fill="{N}" {L}/><circle cx="30" cy="67" r="9" fill="{C}" {L}/><circle cx="67" cy="67" r="9" fill="{C}" {L}/>',
    "ciencia": f'<path d="M40 18v22L22 70c-2 4 0 8 5 8h42c5 0 7-4 5-8L56 40V18" fill="{C}" {L}/><path d="M32 55h32l9 16c1 3 0 6-4 6H27c-4 0-5-3-4-6z" fill="{V}"/><path d="M40 18v22L22 70c-2 4 0 8 5 8h42c5 0 7-4 5-8L56 40V18M35 18h26" fill="none" {L}/><circle cx="43" cy="66" r="4" fill="{O}"/><circle cx="55" cy="62" r="3" fill="{C}"/>',
    "mundo": f'<circle cx="46" cy="50" r="29" fill="{B}" {L}/><path d="M17 50h58M46 21c-17 17-17 41 0 58 17-17 17-41 0-58z" fill="none" {L}/><path d="M68 48c-9-11-13-15-13-21a13 13 0 0 1 26 0c0 6-4 10-13 21z" fill="{N}" {L}/><circle cx="68" cy="27" r="4.5" fill="{C}"/>',
    "traduccion": f'<rect x="13" y="20" width="42" height="36" rx="7" fill="{C}" {L}/><path d="M25 47l9-20 9 20M28 41h12" fill="none" {L}/><rect x="42" y="42" width="42" height="36" rx="7" fill="{O}" {L}/><path d="M52 71c2-12 20-12 20-3 0 7-14 3-8-14M53 57h21" fill="none" {L}/>',
    "escribir": f'<rect x="20" y="16" width="46" height="62" rx="5" fill="{C}" {L}/><path d="M30 31h26M30 42h20M30 53h12" {L}/><path d="M46 68l3-13 25-25 10 10-25 25z" fill="{O}" {L}/><path d="M67 37l10 10" {L}/>',
    "cubo": f'<path d="M48 16l30 16v33L48 81 18 65V32z" fill="{V}" {L}/><path d="M48 16l30 16-30 16-30-16z" fill="{C}" {L}/><path d="M78 32v33L48 81V48z" fill="{O}" {L}/>',
    "juguete": f'<circle cx="28" cy="29" r="9" fill="{N}" {L}/><circle cx="68" cy="29" r="9" fill="{N}" {L}/><circle cx="48" cy="49" r="28" fill="{N}" {L}/><ellipse cx="48" cy="58" rx="12" ry="9" fill="{C}" {L}/><circle cx="38" cy="43" r="3" fill="{T}"/><circle cx="58" cy="43" r="3" fill="{T}"/><path d="M45 55h6l-3 4z" fill="{T}"/>',
    "buscar": f'<rect x="16" y="18" width="46" height="58" rx="5" fill="{C}" {L}/><path d="M26 32h26M26 43h12" {L}/><path d="M66 66l14 14" stroke="{T}" stroke-width="7" stroke-linecap="round"/><circle cx="56" cy="55" r="16" fill="{B}" {L}/>',
    "trabajo": f'<path d="M36 32v-7a5 5 0 0 1 5-5h14a5 5 0 0 1 5 5v7" fill="none" {L}/><rect x="14" y="32" width="68" height="44" rx="7" fill="{N}" {L}/><path d="M14 50c22 10 46 10 68 0" fill="none" {L}/><rect x="42" y="49" width="12" height="11" rx="2" fill="{O}" {L}/>',
    "novedad": f'<path d="M20 42h16l30-19v50L36 56H20a5 5 0 0 1-5-5v-4a5 5 0 0 1 5-5z" fill="{V}" {L}/><path d="M26 56l5 20h11l-5-19" fill="{C}" {L}/><path d="M75 39l8-5M76 49h9M75 58l8 5" {L}/>',
    "periodico": f'<path d="M70 34h12v36a7 7 0 0 1-14 0" fill="{B}" {L}/><path d="M14 22h56v48a7 7 0 0 0 7 7H21a7 7 0 0 1-7-7z" fill="{C}" {L}/><rect x="23" y="40" width="18" height="17" rx="2" fill="{N}" {L}/><path d="M23 31h38M50 42h11M50 51h11M23 66h38" {L}/>',
}

# (dibujo, inicio de palabras clave sin tildes). Gana el primero que coincide.
CLAVES = [
    ("salud", "salud medic pacient hospital"), ("gafas", "gafas lentes"),
    ("sonido", "sonido audio musica voz transcri"), ("impresora", "impres papercut"),
    ("auto", "auto autos cybercab robotaxi tesla"), ("juguete", "juguet"),
    ("hoja", "excel bi"), ("traduccion", "traduc"), ("cubo", "3d diseno canva"),
    ("escribir", "dicta redacta escrib manuscrit"), ("chip", "chip chips cuantic nvidia"),
    ("ciencia", "ciencia planeta biologia matematic"),
    ("educacion", "educacion universidad adolescent curso estudiant"),
    ("personas", "consejo lideres pacto"),
    ("dinero", "millones precio bolsa sueldo inversion negocios cobraria publicidad"),
    ("ley", "tribunal ley demanda regulacion agencia derechos exigira"),
    ("seguridad", "seguridad ciberseguridad ciberataq ataca falla cifrado proteg privacidad"),
    ("agentes", "agente"), ("mundo", "ecuador latin pais"),
    ("trabajo", "trabajo empresa oficina productividad"), ("codigo", "codex programar api modelo mistral"),
    ("chat", "chatgpt claude gemini chatbot"), ("buscar", "estudio informe auditoria busca"),
    ("novedad", "lanza presenta estrena"),
]


def _palabras(texto):
    t = unicodedata.normalize("NFD", texto.lower())
    return re.findall(r"[a-z0-9]+", "".join(c for c in t if not unicodedata.combining(c)))


def _coincide(palabra, clave):
    return palabra == clave if len(clave) <= 4 else palabra.startswith(clave)


def elegir(noticias):
    """Devuelve [(dibujo, fondo)] para las noticias de una edición."""
    usados, salida = {n["icono"] for n in noticias if n.get("icono")}, []
    for i, n in enumerate(noticias):
        nombre = n.get("icono")
        if not nombre:
            palabras = _palabras(n["titular"]) + _palabras(n.get("etiqueta") or "")
            posibles = [d for d, cl in CLAVES
                        if any(_coincide(p, c) for p in palabras for c in cl.split())]
            nombre = next((d for d in posibles + ["periodico", "novedad", "buscar"] if d not in usados), "periodico")
        usados.add(nombre)
        salida.append((nombre, FONDOS[i % len(FONDOS)]))
    return salida


def miniatura(dibujo):
    nombre, fondo = dibujo
    return (f'<span class="mini" style="background:{fondo}" aria-hidden="true">'
            f'<svg viewBox="0 0 96 96">{DIBUJOS[nombre]}</svg></span>')
