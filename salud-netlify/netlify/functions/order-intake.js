"use strict";

function jsonResponse(statusCode, body) {
  return {
    statusCode,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    },
    body: JSON.stringify(body)
  };
}

function cleanStr(val, max = 300) {
  if (typeof val !== "string") return "";
  return val.trim().slice(0, max);
}

function validatePayload(type, payload) {
  const errors = [];
  if (!payload || typeof payload !== "object") {
    return ["El campo payload debe ser un objeto JSON válido."];
  }

  if (type === "lead") {
    if (!cleanStr(payload.nombre, 120)) errors.push("nombre es obligatorio.");
    if (!cleanStr(payload.whatsapp, 40)) errors.push("whatsapp es obligatorio.");
    return errors;
  }

  if (type === "order") {
    if (!cleanStr(payload.orderId, 40)) errors.push("orderId es obligatorio.");
    if (!cleanStr(payload.cliente, 140)) errors.push("cliente es obligatorio.");
    if (!cleanStr(payload.cedulaRuc, 30)) errors.push("cedulaRuc es obligatorio.");
    if (!cleanStr(payload.whatsapp, 40)) errors.push("whatsapp es obligatorio.");
    if (!cleanStr(payload.email, 160)) errors.push("email es obligatorio.");
    if (!cleanStr(payload.ciudad, 100)) errors.push("ciudad es obligatoria.");
    if (!cleanStr(payload.direccion, 300)) errors.push("direccion es obligatoria.");
    if (!Array.isArray(payload.items) || payload.items.length === 0) {
      errors.push("items debe contener al menos un producto.");
    } else {
      for (const item of payload.items) {
        const qty = Number(item && item.qty);
        if (!item || !cleanStr(item.id, 80) || !Number.isFinite(qty) || qty < 1 || qty > 50) {
          errors.push("Cada item requiere id válido y qty entre 1 y 50.");
          break;
        }
      }
    }
    return errors;
  }

  if (type === "receipt") {
    if (!cleanStr(payload.orderId, 40)) errors.push("orderId es obligatorio.");
    if (!cleanStr(payload.banco, 100)) errors.push("banco es obligatorio.");
    if (!cleanStr(payload.comprobante, 100)) errors.push("comprobante es obligatorio.");
    return errors;
  }

  return ["type debe ser 'lead', 'order' o 'receipt'."];
}

const ROUTE_BY_TYPE = {
  lead: "/nsp-lead",
  order: "/nsp-pedido",
  receipt: "/nsp-comprobante"
};

exports.handler = async (event) => {
  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 204, body: "" };
  }
  if (event.httpMethod !== "POST") {
    return jsonResponse(405, {
      ok: false,
      error: "method_not_allowed",
      message: "Usa POST con cuerpo JSON."
    });
  }

  let body;
  try {
    body = JSON.parse(event.body || "{}");
  } catch {
    return jsonResponse(400, {
      ok: false,
      error: "invalid_json",
      message: "El cuerpo enviado no es JSON válido."
    });
  }

  const type = cleanStr(body.type, 20);
  const payload = body.payload;
  const errors = validatePayload(type, payload);
  if (errors.length > 0) {
    return jsonResponse(400, {
      ok: false,
      error: "validation_error",
      message: "Faltan datos requeridos o tienen formato inválido.",
      details: errors
    });
  }

  const base = (process.env.N8N_WEBHOOK_BASE || "").trim().replace(/\/+$/, "");
  const secret = (process.env.N8N_WEBHOOK_SECRET || "").trim();

  if (!base) {
    return jsonResponse(200, {
      ok: true,
      mode: "local_fallback",
      type,
      orderId: payload.orderId || null,
      message: "N8N_WEBHOOK_BASE aún no configurado en Netlify; flujo continúa con respaldo local/WhatsApp."
    });
  }

  const targetUrl = `${base}${ROUTE_BY_TYPE[type]}`;
  const headers = { "Content-Type": "application/json" };
  if (secret) {
    headers["X-Webhook-Secret"] = secret;
  }

  try {
    const res = await fetch(targetUrl, {
      method: "POST",
      headers,
      body: JSON.stringify({
        type,
        source: "salud.carlosjumboia.com",
        receivedAt: new Date().toISOString(),
        ...payload
      }),
      signal: AbortSignal.timeout(9000)
    });

    const text = await res.text();
    let upstream = {};
    try {
      upstream = text ? JSON.parse(text) : {};
    } catch {
      upstream = { raw: text.slice(0, 300) };
    }

    if (!res.ok) {
      return jsonResponse(200, {
        ok: true,
        mode: "upstream_degraded",
        type,
        orderId: payload.orderId || null,
        upstreamStatus: res.status,
        message: "El servidor de automatización respondió con error; se habilitó respaldo directo."
      });
    }

    return jsonResponse(200, {
      ok: true,
      mode: "n8n_synced",
      type,
      orderId: upstream.orderId || payload.orderId || null,
      data: upstream
    });
  } catch (err) {
    return jsonResponse(200, {
      ok: true,
      mode: "network_fallback",
      type,
      orderId: payload.orderId || null,
      message: "No se pudo contactar al orquestador en línea; el pedido puede confirmarse por WhatsApp."
    });
  }
};
