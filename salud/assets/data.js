/* ════════════════════════════════════════════════════════════
   Catálogo Nature's Sunshine Ecuador — Precios PVP abril 2026
   (Lista_de_precios_Consultor_EC_-_Abril2026.pdf · IVA incluido)
   NOTA DE SEGURIDAD: Este archivo es público en el navegador;
   solo contiene precios PVP oficiales (nunca costos de consultor).
   ════════════════════════════════════════════════════════════ */
"use strict";

const SYSTEMS = {
  circulatorio: { name: "Circulatorio", color: "#E5484D", emoji: "❤️",  desc: "Corazón y circulación" },
  digestivo:    { name: "Digestivo",    color: "#6FA832", emoji: "🌿", desc: "Digestión y bienestar" },
  estructural:  { name: "Estructural",  color: "#2D9CDB", emoji: "💪", desc: "Huesos, músculos y piel" },
  glandular:    { name: "Glandular",    color: "#9B59B6", emoji: "⚖️", desc: "Hormonas y equilibrio" },
  inmunologico: { name: "Inmunológico", color: "#F2A91F", emoji: "🛡️", desc: "Defensas naturales" },
  intestinal:   { name: "Intestinal",   color: "#C75B39", emoji: "🔄", desc: "Limpieza y regularidad" },
  nervioso:     { name: "Nervioso",     color: "#5C6BC0", emoji: "🧠", desc: "Calma y enfoque" },
  respiratorio: { name: "Respiratorio", color: "#38B6C9", emoji: "🌬️", desc: "Respiración libre" },
  urinario:     { name: "Urinario",     color: "#1FA98C", emoji: "💧", desc: "Vías urinarias" }
};

const PRODUCTS = [
  { id: "clorofila-liquida", name: "Clorofila Líquida", code: "EC1683", price: 43.30, systems: ["circulatorio", "digestivo"], desc: "El clásico de Nature's Sunshine. Una forma sencilla de sumar verde a tu día: se mezcla con agua y se toma fría.", regSan: "007-MNE-10-02", usage: "Tomar 1 cucharadita en un vaso de agua dos veces al día.", star: true },
  { id: "flax-seed-oil", name: "Flax Seed Oil", code: "EC1583", price: 51.30, systems: ["circulatorio"], desc: "Aceite de linaza rico en omega 3 y 6 que contribuye al bienestar cardiovascular.", regSan: "446-MNE-07-10", usage: "Tomar 1 o 2 cápsulas tres veces al día con las comidas." },
  { id: "high-potency-garlic", name: "High Potency Garlic", code: "EC292", price: 49.70, systems: ["circulatorio"], desc: "Ajo de alta potencia con recubrimiento sin olor, tradicional aliado de la circulación.", regSan: "099-MNE-03-04", usage: "Tomar 1 tableta una o dos veces al día con las comidas." },
  { id: "mega-chel", name: "Mega-Chel", code: "EC4050", price: 73.30, systems: ["circulatorio"], desc: "Fórmula multinutriente quelada diseñada para nutrir el sistema circulatorio.", regSan: "MNE-021-02-03", usage: "Tomar 1 tableta diariamente.", star: true },
  { id: "red-yeast-rice", name: "Red Yeast Rice", code: "EC558", price: 50.20, systems: ["circulatorio"], desc: "Levadura roja de arroz, usada tradicionalmente como parte de un estilo de vida cardiosaludable.", regSan: "0178-MNE-02-06", usage: "Tomar 2 cápsulas con las comidas dos o tres veces al día." },

  { id: "aloe-vera", name: "Aloe Vera Juice", code: "EC1680", price: 55.80, systems: ["digestivo"], desc: "Jugo puro de aloe vera que suaviza la mucosa y favorece la digestión.", regSan: "008-MNE-10-02", usage: "Tomar 2 a 6 onzas al día con las comidas." },
  { id: "herbal-hp-fighter", name: "Herbal HP Fighter", code: "EC917", price: 53.70, systems: ["digestivo"], desc: "Combinación herbal tradicional para tu confort digestivo.", regSan: "024-MNE-03-03", usage: "Tomar 2 cápsulas dos veces al día con las comidas y 2 al acostarse." },
  { id: "liv-a", name: "LIV-A", code: "EC1010", price: 38.50, systems: ["digestivo"], desc: "Mezcla herbal tradicional para acompañar tu bienestar digestivo.", regSan: "072-MNE-12-03", usage: "Tomar 3 cápsulas al día con las comidas." },
  { id: "papaya-mint", name: "Papaya Mint", code: "EC485", price: 31.70, systems: ["digestivo"], desc: "Masticables de papaya y menta que acompañan una digestión ligera. ¡Favorito familiar!", regSan: "067-MNE-11-03", usage: "Masticar 2 tabletas con las comidas tres veces al día." },
  { id: "peppermint-aceite", name: "Aceite Esencial Peppermint", code: "EC1706", price: 33.30, systems: ["digestivo", "respiratorio"], desc: "Aceite esencial de menta pura de grado alimenticio: frescura digestiva y respiratoria.", regSan: "052-MNE-10-03", usage: "Tomar 2 o 3 gotas diluidas en un vaso de agua después de las comidas.", noImg: true },

  { id: "aloe-vera-gel", name: "Aloe Vera Gel", code: "EC1679", price: 35.30, systems: ["estructural"], desc: "Gel concentrado de aloe vera para uso externo: refresca, suaviza e hidrata la piel.", regSan: "011-MNE-12-02", usage: "Uso tópico: aplicar todos los días con ligero masaje sobre piel limpia." },
  { id: "art-a", name: "Art-A", code: null, price: null, systems: ["estructural"], desc: "Fórmula herbal pensada para el confort diario de las articulaciones." },
  { id: "calcio-y-magnesio", name: "Calcio y Magnesio", code: "EC3071", price: 44.20, systems: ["estructural"], desc: "Dúo mineral esencial para huesos y músculos fuertes, enriquecido con vitamina D.", regSan: "103-MNE-03-04", usage: "Tomar 3 tabletas al día con las comidas." },
  { id: "colageno-plus", name: "Colágeno Plus", code: "EC23148", price: 56.50, systems: ["estructural"], desc: "Colágeno hidrolizado con CoQ10, ácido hialurónico y biotina para el cuidado diario de piel y articulaciones.", regSan: "32342-ALN-0921", usage: "Agitar 10 g en 250 ml de bebida favorita una vez al día.", star: true },
  { id: "collatrim", name: "Collatrim", code: "EC3065", price: 57.50, systems: ["estructural"], desc: "Colágeno en cápsulas que acompaña el cuidado de los tejidos y la composición corporal.", regSan: "561-MNE-06-11", usage: "Tomar 2 o 3 cápsulas con las comidas tres veces al día." },
  { id: "hsn-w", name: "HSN-W", code: "EC935", price: 37.30, systems: ["estructural"], desc: "Hierbas y minerales para cabello brillante, piel sana y uñas fuertes.", regSan: "082-MNE-01-04", usage: "Tomar 1 cápsula tres veces al día con alimentos." },
  { id: "magnesio-complex", name: "Magnesio Complex", code: "EC1859", price: 40.30, systems: ["estructural", "nervioso"], desc: "Complejo de magnesio altamente absorbible para músculos, descanso y energía celular.", regSan: "24996-ALE-0824", usage: "Adultos: tomar 1 cápsula con las comidas.", noImg: true },
  { id: "proteina", name: "Proteína NSP", code: "EC23176", price: 65.70, systems: ["estructural"], desc: "Proteína vegetal de alta calidad para energía, masa muscular y nutrición diaria.", regSan: "31048-ALN-0721", usage: "Agitar 25 g en 375 ml de bebida favorita una vez al día." },
  { id: "power-protein", name: "Power Protein", code: "EC23830", price: 88.90, systems: ["estructural"], desc: "Fórmula proteica de alto rendimiento para recuperación muscular y vitalidad diaria.", regSan: "26556-ALE-0425", usage: "Mezclar 2 cucharadas (33 g) en 350 ml de agua una vez al día.", noImg: true },
  { id: "teifu", name: "Aceite Tei-Fu", code: null, price: null, systems: ["estructural"], desc: "Legendario aceite esencial para masajes musculares y sensación de frescura inmediata." },

  { id: "energ-v", name: "Energ-V", code: "EC854", price: 32.20, systems: ["glandular"], desc: "Mezcla herbal energizante que acompaña tu vitalidad durante jornadas exigentes.", regSan: "057-MNE-10-03", usage: "Tomar 2 cápsulas al día con las comidas." },
  { id: "fc-con-dong-quai", name: "FC con Dong Quai", code: "EC882", price: 32.80, systems: ["glandular"], desc: "Fórmula femenina tradicional que acompaña el equilibrio hormonal de la mujer.", regSan: "098-MNE-03-04", usage: "Tomar 1 cápsula con las comidas tres veces al día." },
  { id: "gtf-cromium", name: "GTF Chromium", code: "EC1801", price: 34.70, systems: ["glandular"], desc: "Cromo biológicamente activo, un mineral que participa en el metabolismo normal de los alimentos.", regSan: "MNE-017-01-03", usage: "Tomar 1 tableta al día con una comida." },
  { id: "maca", name: "Maca", code: "EC1117", price: 35.80, systems: ["glandular"], desc: "Raíz andina reconocida por impulsar energía, resistencia y balance hormonal.", regSan: "471-MNE-10-10", usage: "Tomar 1 cápsula con la comida tres veces al día." },
  { id: "master-gland", name: "Master Gland", code: null, price: null, systems: ["glandular"], desc: "Fórmula maestra con vitaminas, minerales y hierbas para el sistema glandular." },
  { id: "p-14", name: "P-14", code: "EC1022", price: 53.80, systems: ["glandular"], desc: "Combinación de 14 hierbas tradicionales para acompañar tu bienestar metabólico.", regSan: "MNE-020-02-03", usage: "Tomar 2 cápsulas al día con las comidas." },
  { id: "phyto-soy", name: "Phyto Soy", code: "EC4981", price: 33.80, systems: ["glandular"], desc: "Isoflavonas de soya para acompañar a la mujer en la etapa de la menopausia.", regSan: "412-MNE-03-10", usage: "Tomar 1 cápsula con las comidas tres veces al día." },
  { id: "solstic-energy", name: "Solstic Energy Polvo", code: "EC6500", price: 55.00, systems: ["glandular", "nervioso"], desc: "Bebida energética natural con guaraná, té verde y vitaminas B sin azúcar añadida.", regSan: "011173 INHQAE 1109", usage: "Mezclar 1 sobre en 500 ml de agua; tomar 1 a 2 porciones al día.", noImg: true },

  { id: "bee-pollen", name: "Bee Pollen Cápsulas", code: "EC70", price: 27.20, systems: ["inmunologico"], desc: "Polen de abeja puro rico en aminoácidos, vitaminas y minerales para vitalidad natural.", regSan: "077-MNE-12-03", usage: "Tomar 2 cápsulas con dos comidas al día.", noImg: true },
  { id: "calostro", name: "Calostro", code: null, price: null, systems: ["inmunologico"], desc: "Calostro bovino rico en inmunoglobulinas para el respaldo natural de las defensas." },
  { id: "colostrum", name: "Colostrum Cápsulas", code: "EC1587", price: 52.50, systems: ["inmunologico"], desc: "Calostro bovino con hongos Maitake y Shiitake para fortalecer las defensas.", regSan: "0197-MNE-07-06", usage: "Tomar 1 cápsula con cada comida tres veces al día." },
  { id: "igs-ii", name: "IGS-II", code: null, price: null, systems: ["inmunologico"], desc: "Mezcla herbal intensiva diseñada para reforzar la respuesta inmunológica." },
  { id: "morinda-juice", name: "Morinda Juice (Noni)", code: "EC4066", price: 53.00, systems: ["inmunologico"], desc: "Jugo de noni de la Polinesia, tradicional revitalizante del bienestar general.", regSan: "025-MNE-04-03", usage: "Tomar 2 cucharadas diariamente antes de las comidas." },
  { id: "multivitaminas", name: "Multivitaminas y Minerales", code: "EC1619", price: 55.20, systems: ["inmunologico"], desc: "Aporte completo de vitaminas y minerales esenciales para el equilibrio diario.", regSan: "26254-ALE-0225", usage: "Tomar 1 tableta al día con una comida.", noImg: true },
  { id: "pau-darco", name: "Pau D'Arco", code: "EC504", price: 42.50, systems: ["inmunologico"], desc: "Corteza amazónica de uso tradicional para acompañar tus defensas.", regSan: "026-MNE-04-03", usage: "Tomar 2 cápsulas tres veces al día." },
  { id: "power-acai", name: "Power Açaí", code: "EC23829", price: 68.30, systems: ["inmunologico", "circulatorio"], desc: "Superalimento antioxidante concentrado de açaí y frutos amazónicos.", regSan: "26407-ALE-032", usage: "Disolver 1 sobre en 240 ml de agua purificada.", noImg: true },
  { id: "sc-formula", name: "SC Formula", code: null, price: null, systems: ["inmunologico"], desc: "Fórmula especializada de apoyo profundo al sistema inmunológico." },
  { id: "una-de-gato", name: "Uña de Gato", code: "EC175", price: 32.30, systems: ["inmunologico"], desc: "Planta amazónica emblemática que acompaña las defensas y las articulaciones.", regSan: "012-MNE-12-02", usage: "Tomar 1 cápsula al día." },
  { id: "vitamina-c", name: "Vitamina C", code: "EC1635", price: 33.50, systems: ["inmunologico"], desc: "Vitamina C con bioflavonoides cítricos y escaramujo para defensas y colágeno.", regSan: "25196-ALE-0924", usage: "Adultos: tomar 1 tableta al día con una comida.", noImg: true },
  { id: "vitamina-d3", name: "Vitamina D3", code: "EC1155", price: 26.80, systems: ["inmunologico", "estructural"], desc: "Vitamina D3 esencial para el sistema inmunológico y la absorción de calcio.", regSan: "25005-ALE-0824", usage: "Adultos: tomar 1 tableta al día con una comida.", noImg: true },
  { id: "zambroza", name: "Zambroza", code: "EC4098", price: 66.70, systems: ["inmunologico"], desc: "Bebida antioxidante estrella con mangostán, uva y extractos frutales del mundo.", regSan: "14070-ALE-1020", usage: "Tomar 30 ml (1 onza) dos veces al día. Agitar antes de usar.", star: true },

  { id: "cascara-sagrada", name: "Cáscara Sagrada", code: "EC170", price: 41.80, systems: ["intestinal"], desc: "Hierba clásica que favorece la regularidad intestinal de forma natural.", regSan: "051-MNE-10-03", usage: "Tomar 2 cápsulas antes de las comidas dos veces al día." },
  { id: "fat-grabbers", name: "Fat Grabbers Cápsulas", code: "EC2937", price: 39.50, systems: ["intestinal"], desc: "Combinación de fibras goma guar, psyllium y lecitina para control de grasas dietéticas.", regSan: "MNE-015-01-03", usage: "Tomar 4 cápsulas con los alimentos tres veces al día con abundante agua.", noImg: true },
  { id: "herbal-pumpkin", name: "Herbal Pumpkin", code: "EC915", price: 35.70, systems: ["intestinal"], desc: "Semilla de calabaza y hierbas tradicionales para tu rutina de bienestar intestinal.", regSan: "061-MNE-10-03", usage: "Tomar 3 cápsulas al día con las comidas." },
  { id: "lbs-ii-capsulas", name: "LBS II", code: "EC990", price: 35.70, systems: ["intestinal"], desc: "Fórmula suave para mantener el tránsito intestinal activo y en equilibrio.", regSan: "096-MNE-02-04", usage: "Tomar 1 cápsula 15 minutos antes de cada comida." },
  { id: "limpieza-china", name: "Limpieza China", code: null, price: null, systems: ["intestinal"], desc: "Programa herbal de limpieza profunda inspirado en la tradición oriental." },
  { id: "psyllium-hulls", name: "Psyllium Hulls", code: "EC545", price: 35.80, systems: ["intestinal"], desc: "Fibra natural de psyllium que apoya el volumen intestinal y la limpieza del colon.", regSan: "079-MNE-12-03", usage: "Tomar 1 cápsula 15 minutos antes de cada comida con abundante agua." },
  { id: "slimia", name: "Slimia", code: null, price: null, systems: ["intestinal"], desc: "Aliado natural para acompañar tu plan integral de manejo de peso." },
  { id: "syner-pro-loclo", name: "SynerPro Loclo", code: "EC1346", price: 55.30, systems: ["intestinal"], desc: "Fibra soluble e insoluble de 5 fuentes con delicioso sabor: saciedad y bienestar.", regSan: "411-PNE-0524", usage: "Mezclar 1½ cucharaditas en un vaso de agua y tomar una vez al día.", star: true },

  { id: "eight", name: "Eight", code: "EC850", price: 34.70, systems: ["nervioso"], desc: "Ocho hierbas relajantes que ayudan a calmar la tensión y el estrés cotidiano.", regSan: "060-MNE-10-03", usage: "Tomar 2 cápsulas al día con las comidas." },
  { id: "gotu-kola", name: "Gotu Kola", code: "EC360", price: 41.70, systems: ["nervioso"], desc: "Planta tradicional usada para acompañar la concentración y la memoria.", regSan: "MNE-016-01-03", usage: "Tomar 2 cápsulas al día con las comidas." },
  { id: "nutri-calm", name: "Nutri-Calm", code: "EC1617", price: 58.30, systems: ["nervioso"], desc: "Vitaminas del complejo B con valeriana y lúpulo. Acompaña tus días exigentes y tus noches de descanso.", regSan: "027-MNE-04-03", usage: "Tomar 1 tableta con las comidas tres veces al día.", star: true },
  { id: "spirulina-plus", name: "Spirulina Plus", code: "EC681", price: 38.30, systems: ["nervioso"], desc: "Superalimento verde cargado de fitonutrientes para energía física y claridad mental.", regSan: "439-MNE-06-10", usage: "Tomar 2 cápsulas con las comidas tres veces al día." },
  { id: "vitamina-b-complex", name: "Vitamina B Complex", code: "EC1778", price: 47.00, systems: ["nervioso"], desc: "Complejo completo de vitaminas B para metabolismo energético y sistema nervioso.", regSan: "25282-ALE-1024", usage: "Adultos: ingerir 1 cápsula una vez al día con las comidas.", noImg: true },

  { id: "alivtos", name: "Alivtos", code: null, price: null, systems: ["respiratorio"], desc: "Confort natural para la garganta y las vías respiratorias." },
  { id: "alj-capsulas", name: "ALJ Cápsulas", code: "EC775", price: 33.30, systems: ["respiratorio"], desc: "La fórmula respiratoria más querida de NSP para respirar libre todo el año.", regSan: "095-MNE-02-04", usage: "Tomar 1 cápsula cada dos a cuatro horas.", star: true },
  { id: "alj-liquido", name: "ALJ Líquido", code: "EC3166", price: 36.70, systems: ["respiratorio"], desc: "Versión líquida de ALJ, práctica y suave para adultos y jóvenes.", regSan: "MNE-019-02-03", usage: "Adultos: tomar de 2 a 4 ml (media cucharadita) cada 2 a 4 horas." },
  { id: "sn-x", name: "SN-X", code: null, price: null, systems: ["respiratorio"], desc: "Combinación herbal que acompaña el confort de los senos nasales." },

  { id: "px", name: "P-X", code: "EC1234", price: 41.70, systems: ["urinario"], desc: "Fórmula herbal tradicional para el bienestar masculino.", regSan: "107-MNE-05-04", usage: "Tomar 2 cápsulas tres veces al día." },
  { id: "ury", name: "URY", code: "EC2880", price: 40.30, systems: ["urinario"], desc: "Arándano y hierbas tradicionales para tu rutina de bienestar urinario.", regSan: "097-MNE-03-04", usage: "Tomar 1 cápsula diariamente con las comidas." },

  { id: "kit-recomendado", name: "Kit Recomendado NSP", code: "P240250001", price: 60.40, systems: ["digestivo", "intestinal"], desc: "Combinación oficial de inicio (LBS II, Psyllium Hulls, Black Walnut y Burdock) para limpieza digestiva, intestinal y urinaria.", regSan: "096-MNE-02-04 / 079-MNE-12-03", usage: "Programa combinado: LBS II + Psyllium Hulls + Black Walnut + Burdock.", noImg: true }
];

const RECOMMENDED_KITS = {
  digestivo: {
    title: "Kit Apoyo Digestivo & Hepático",
    summary: "Apoyo nutricional para depuración suave, alivio de digestión pesada y confort estomacal.",
    items: ["clorofila-liquida", "liv-a"],
    usageTip: "Diluir 5 ml de Clorofila en agua 2 veces al día y acompañar LIV-A con alimentos."
  },
  intestinal: {
    title: "Kit Limpieza Intestinal & Fibra",
    summary: "Respalda el tránsito intestinal regular y el equilibrio de la microbiota sin irritar.",
    items: ["lbs-ii-capsulas", "psyllium-hulls"],
    usageTip: "Tomar abundante agua pura durante todo el día al incorporar fibra."
  },
  circulatorio: {
    title: "Kit Nutrición Cardiovascular",
    summary: "Aporte multinutriente y ácidos grasos esenciales para cuidar circulación y vitalidad.",
    items: ["mega-chel", "flax-seed-oil"],
    usageTip: "Acompañar con comidas principales y mantener hidratación y caminata diaria."
  },
  nervioso: {
    title: "Kit Calma, Enfoque & Descanso",
    summary: "Vitaminas B y extractos botánicos relajantes para jornadas de alta presión.",
    items: ["nutri-calm", "eight"],
    usageTip: "Nutri-Calm durante el día y Eight hacia la tarde-noche para descansar mejor."
  },
  inmunologico: {
    title: "Kit Defensas & Antioxidantes",
    summary: "Inmunonutrición celular y respaldo botánico para fortalecer las defensas naturales.",
    items: ["colostrum", "pau-darco"],
    usageTip: "Ideal en cambios de clima o temporadas de mayor exigencia física."
  },
  respiratorio: {
    title: "Kit Vías Respiratorias Libres",
    summary: "Mezcla herbaria clásica diseñada para despejar y dar confort respiratorio.",
    items: ["alj-capsulas", "alj-liquido"],
    usageTip: "Tomar ALJ con agua tibia o infusión suave según indicación del envase."
  },
  urinario: {
    title: "Kit Cuidado Renal & Urinario",
    summary: "Botánicos tradicionales y arándano para mantener el tracto urinario en equilibrio.",
    items: ["ury", "px"],
    usageTip: "Combinar con buena ingesta de agua a lo largo de la jornada."
  },
  glandular: {
    title: "Kit Energía, Glucosa & Equilibrio",
    summary: "Adaptógenos y minerales clave para vitalidad sostenida y metabolismo saludable.",
    items: ["maca", "gtf-cromium"],
    usageTip: "Preferir la toma de Maca por la mañana junto al desayuno."
  },
  estructural: {
    title: "Kit Articulaciones, Piel & Huesos",
    summary: "Colágeno hidrolizado y minerales esenciales para movilidad, firmeza y fuerza ósea.",
    items: ["colageno-plus", "calcio-y-magnesio"],
    usageTip: "Constancia mínima de 30 a 60 días para notar respaldo estructural."
  }
};

const WHATSAPP = window.NSP_CONFIG ? window.NSP_CONFIG.WHATSAPP_CONSULTANT : "593989951503";
const CONSULTANT_NAME = window.NSP_CONFIG ? window.NSP_CONFIG.CONSULTANT_NAME : "Carlos Jumbo";
const SITE_URL = window.NSP_CONFIG ? window.NSP_CONFIG.SITE_URL : "https://salud.carlosjumboia.com";
