/* ════════════════════════════════════════════════════════════
   CONFIGURACIÓN CENTRAL — salud.carlosjumboia.com
   Datos reales de recaudo configurados para producción.
   ════════════════════════════════════════════════════════════ */
"use strict";

window.NSP_CONFIG = Object.freeze({
  SITE_URL: "https://salud.carlosjumboia.com",
  CONSULTANT_NAME: "Carlos Jumbo",
  CONSULTANT_FULL_NAME: "Carlos Xavier Jumbo García",
  CONSULTANT_ID: "70745892",
  WHATSAPP_CONSULTANT: "593989951503",
  WHATSAPP_NSP_SUPPORT: "593997334700",
  NSP_OFFICIAL_STORE_URL: "https://ec.naturessunshinelatam.com/ecommerce/70745892",
  NSP_FIRST_ORDER_COUPON: "ACTIVATE",
  API_ORDER_ENDPOINT: "/.netlify/functions/order-intake",
  PAYPHONE_ENABLED: false,
  BANK_TRANSFER: Object.freeze({
    bankName: "Banco Guayaquil",
    accountType: "Cuenta de Ahorros",
    accountNumber: "0026091378",
    holderName: "Carlos Xavier Jumbo García",
    holderId: "0915557698",
    notifyEmail: "carlosjumbo7@gmail.com",
    ready: true
  })
});
