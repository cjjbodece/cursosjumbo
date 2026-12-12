# Guía de Despliegue: Automatización NSP Ecuador (`salud.carlosjumboia.com`)

Este kit deja listo tu negocio de **Nature's Sunshine Ecuador (Cuenta 70745892)** con:
- **Centro de Operaciones Google Sheets (`1znSesPZSd4Pinq8afKxT1nfubEmuBQ5tdNvbb34RrS0`)** con tus 51 precios 2026, márgenes automáticos, CRM, pedidos, constatación bancaria y seguimiento CLV.
- **Web v2 (`salud-carlosjumboia-v2/`)** con Asesor IA, captura de prospectos, carrito y checkout con reporte de transferencia + proxy seguro Netlify Function (`/.netlify/functions/order-intake`).
- **4 flujos n8n (`automation/n8n-workflows/`)** + **Docker Compose para DigitalOcean**.

---

## Paso 1: Conectar tu n8n de DigitalOcean con Antigravity (MCP)

Si aún no tienes n8n corriendo en tu Droplet, usa `docker-compose.digitalocean.yml` + `.env.example` detrás de Nginx/Caddy con HTTPS.

Cuando tu n8n esté en línea:
1. Abre tu n8n → **Settings → Instance-level MCP**.
2. Activa MCP y copia la URL que termina en `/mcp-server/http`.
3. En Antigravity abre [n8n](customization://n8n-skills) y pega esa URL en `N8N_MCP_URL`.
4. Desde ese momento puedes pedirme que suba, valide y pruebe los 4 flujos directamente en tu instancia vía MCP (o importarlos manualmente con los 4 JSON de `n8n-workflows/`).

---

## Paso 2: Configurar credenciales en n8n

Crea estas 3 credenciales en n8n y asígnalas a los nodos correspondientes:
1. **Header Auth** (`NSP Webhook Secret`):
   - Header Name: `X-Webhook-Secret`
   - Header Value: un secreto largo aleatorio (el mismo que pondrás en Netlify).
2. **Google Sheets OAuth2 API** (`Google Sheets Carlos`) conectada con `carlosjumbo7@gmail.com`.
3. **Gmail OAuth2** (`Gmail Carlos`) conectada con `carlosjumbo7@gmail.com`.

Luego activa los 4 flujos en orden (`01` → `04`).

---

## Paso 3: Variables en Netlify y datos bancarios en `config.js`

1. En **Netlify** (sitio `carlosjumboia-salud`, ID `597b8240-3ad6-433d-a4ea-314b185ce92b`) agrega en **Environment variables**:
   - `N8N_WEBHOOK_BASE` = `https://tu-dominio-n8n/webhook`
   - `N8N_WEBHOOK_SECRET` = el mismo valor del Header Auth en n8n.
2. En `C:\Jumbo\02_Proyectos_IA\salud-carlosjumboia-v2\public\config.js`, completa `BANK_TRANSFER` con tu banco, tipo/número de cuenta, cédula/RUC y cambia `ready: true`.
3. Verifica también los datos bancarios en el correo de instrucciones del flujo `02_registrar_pedido_y_enviar_instrucciones.json`.

---

## Paso 4: Publicar a producción en Netlify

Desde `C:\Jumbo\02_Proyectos_IA\salud-carlosjumboia-v2\`:

```powershell
netlify deploy --prod --no-build --dir public --functions netlify/functions --site 597b8240-3ad6-433d-a4ea-314b185ce92b
```

*(Nota: si usas la Function `netlify/functions/order-intake.js`, `netlify.toml` ya declara `functions = "netlify/functions"` para que `netlify deploy --prod` la empaquete automáticamente).*
