/* ════════════════════════════════════════════════════════════
   Catálogo Nature's Sunshine Ecuador — Precios PVP abril 2026
   (Lista_de_precios_Consultor_EC_-_Abril2026.pdf)
   price: null → "Consultar precio"
   ════════════════════════════════════════════════════════════ */

const SYSTEMS = {
  circulatorio:  { name: "Circulatorio",  color: "#E5484D", emoji: "❤️",  desc: "Corazón y circulación" },
  digestivo:     { name: "Digestivo",     color: "#6FA832", emoji: "🌿", desc: "Digestión y bienestar" },
  estructural:   { name: "Estructural",   color: "#2D9CDB", emoji: "💪", desc: "Huesos, músculos y piel" },
  glandular:     { name: "Glandular",     color: "#9B59B6", emoji: "⚖️", desc: "Hormonas y equilibrio" },
  inmunologico:  { name: "Inmunológico",  color: "#F2A91F", emoji: "🛡️", desc: "Defensas naturales" },
  intestinal:    { name: "Intestinal",    color: "#C75B39", emoji: "🔄", desc: "Limpieza y regularidad" },
  nervioso:      { name: "Nervioso",      color: "#5C6BC0", emoji: "🧠", desc: "Calma y enfoque" },
  respiratorio:  { name: "Respiratorio",  color: "#38B6C9", emoji: "🌬️", desc: "Respiración libre" },
  urinario:      { name: "Urinario",      color: "#1FA98C", emoji: "💧", desc: "Vías urinarias" },
};

const PRODUCTS = [
  { id: "clorofila-liquida", name: "Clorofila Líquida", code: "EC1683", price: 43.30, systems: ["circulatorio","digestivo"], desc: "El clásico de Nature's Sunshine. Una forma sencilla de sumar verde a tu día: se mezcla con agua y se toma fría.", star: true },
  { id: "flax-seed-oil", name: "Flax Seed Oil", code: "EC1583", price: 51.30, systems: ["circulatorio"], desc: "Aceite de linaza rico en omega 3 que contribuye al bienestar cardiovascular." },
  { id: "high-potency-garlic", name: "High Potency Garlic", code: "EC292", price: 49.70, systems: ["circulatorio"], desc: "Ajo de alta potencia con recubrimiento sin olor, tradicional aliado de la circulación." },
  { id: "mega-chel", name: "Mega-Chel", code: "EC4050", price: 73.30, systems: ["circulatorio"], desc: "Fórmula multinutriente completa diseñada para nutrir el sistema circulatorio.", star: true },
  { id: "red-yeast-rice", name: "Red Yeast Rice", code: "EC558", price: 50.20, systems: ["circulatorio"], desc: "Levadura roja de arroz, usada tradicionalmente como parte de un estilo de vida cardiosaludable." },
  { id: "aloe-vera", name: "Aloe Vera Juice", code: "EC1680", price: 55.80, systems: ["digestivo"], desc: "Jugo puro de aloe vera que suaviza y favorece la digestión." },
  { id: "herbal-hp-fighter", name: "Herbal HP Fighter", code: "EC917", price: 53.70, systems: ["digestivo"], desc: "Combinación herbal tradicional para tu confort digestivo." },
  { id: "liv-a", name: "LIV-A", code: "EC1010", price: 38.50, systems: ["digestivo"], desc: "Mezcla herbal tradicional para acompañar tu bienestar digestivo." },
  { id: "papaya-mint", name: "Papaya Mint", code: "EC485", price: 31.70, systems: ["digestivo"], desc: "Masticables de papaya y menta que acompañan una digestión ligera. ¡Favorito de toda la familia!" },
  { id: "aloe-vera-gel", name: "Aloe Vera Gel", code: "EC1679", price: 35.30, systems: ["estructural"], desc: "Gel concentrado de aloe vera para uso externo: refresca, suaviza e hidrata la piel." },
  { id: "art-a", name: "Art-A", code: null, price: null, systems: ["estructural"], desc: "Fórmula herbal pensada para el confort de las articulaciones." },
  { id: "calcio-y-magnesio", name: "Calcio y Magnesio", code: "EC3071", price: 44.20, systems: ["estructural"], desc: "Dúo mineral esencial para huesos y músculos fuertes, con vitamina D." },
  { id: "colageno-plus", name: "Colágeno Plus", code: "EC23148", price: 56.50, systems: ["estructural"], desc: "Colágeno hidrolizado con CoQ10, ácido hialurónico y biotina para el cuidado diario de piel y articulaciones.", star: true },
  { id: "collatrim", name: "Collatrim", code: "EC3065", price: 57.50, systems: ["estructural"], desc: "Colágeno en cápsulas que acompaña el cuidado de la figura y los tejidos." },
  { id: "hsn-w", name: "HSN-W", code: "EC935", price: 37.30, systems: ["estructural"], desc: "Hierbas y minerales para cabello brillante, piel sana y uñas fuertes." },
  { id: "proteina", name: "Proteína NSP", code: "EC23176", price: 65.70, systems: ["estructural"], desc: "Proteína de alta calidad para energía, músculo y nutrición diaria." },
  { id: "teifu", name: "Aceite Tei-Fu", code: null, price: null, systems: ["estructural"], desc: "Legendario aceite esencial de alivio: ideal para masajes y frescura instantánea." },
  { id: "energ-v", name: "Energ-V", code: "EC854", price: 32.20, systems: ["glandular"], desc: "Mezcla herbal energizante que combate el cansancio del día a día." },
  { id: "fc-con-dong-quai", name: "FC con Dong Quai", code: "EC882", price: 32.80, systems: ["glandular"], desc: "Fórmula femenina tradicional que acompaña el equilibrio natural de la mujer." },
  { id: "gtf-cromium", name: "GTF Chromium", code: "EC1801", price: 34.70, systems: ["glandular"], desc: "Cromo biológicamente activo, un mineral que participa en el metabolismo normal de los alimentos." },
  { id: "maca", name: "Maca", code: "EC1117", price: 35.80, systems: ["glandular"], desc: "Raíz andina reconocida por impulsar vitalidad, energía y rendimiento." },
  { id: "master-gland", name: "Master Gland", code: null, price: null, systems: ["glandular"], desc: "Fórmula maestra con vitaminas, minerales y hierbas para todo el sistema glandular." },
  { id: "p-14", name: "P-14", code: "EC1022", price: 53.80, systems: ["glandular"], desc: "Combinación de 14 hierbas tradicionales para acompañar tu bienestar metabólico." },
  { id: "phyto-soy", name: "Phyto Soy", code: "EC4981", price: 33.80, systems: ["glandular"], desc: "Isoflavonas de soya para acompañar a la mujer en la etapa de la menopausia." },
  { id: "calostro", name: "Calostro", code: null, price: null, systems: ["inmunologico"], desc: "Calostro bovino rico en inmunoglobulinas, primera defensa de la naturaleza." },
  { id: "colostrum", name: "Colostrum Cápsulas", code: "EC1587", price: 52.50, systems: ["inmunologico"], desc: "Calostro en cápsulas que fortalece las defensas naturales del cuerpo." },
  { id: "igs-ii", name: "IGS-II", code: null, price: null, systems: ["inmunologico"], desc: "Mezcla herbal intensiva diseñada para reforzar el sistema inmunológico." },
  { id: "morinda-juice", name: "Morinda Juice (Noni)", code: "EC4066", price: 53.00, systems: ["inmunologico"], desc: "Jugo de noni de la Polinesia, tradicional revitalizante del bienestar general." },
  { id: "pau-darco", name: "Pau D'Arco", code: "EC504", price: 42.50, systems: ["inmunologico"], desc: "Corteza amazónica de uso tradicional para acompañar tus defensas." },
  { id: "sc-formula", name: "SC Formula", code: null, price: null, systems: ["inmunologico"], desc: "Fórmula especializada de apoyo profundo al sistema inmunológico." },
  { id: "una-de-gato", name: "Uña de Gato", code: "EC175", price: 32.30, systems: ["inmunologico"], desc: "Planta amazónica emblemática que acompaña las defensas y las articulaciones." },
  { id: "zambroza", name: "Zambroza", code: "EC4098", price: 66.70, systems: ["inmunologico"], desc: "Bebida antioxidante estrella con mangostán y frutos del mundo. ¡Poder antioxidante!", star: true },
  { id: "cascara-sagrada", name: "Cáscara Sagrada", code: "EC170", price: 41.80, systems: ["intestinal"], desc: "Hierba clásica que favorece la regularidad intestinal de forma natural." },
  { id: "herbal-pumpkin", name: "Herbal Pumpkin", code: "EC915", price: 35.70, systems: ["intestinal"], desc: "Semilla de calabaza y hierbas tradicionales para tu rutina de bienestar intestinal." },
  { id: "lbs-ii-capsulas", name: "LBS II", code: "EC990", price: 35.70, systems: ["intestinal"], desc: "Fórmula suave para mantener el intestino en movimiento y en equilibrio." },
  { id: "limpieza-china", name: "Limpieza China", code: null, price: null, systems: ["intestinal"], desc: "Programa herbal de limpieza profunda inspirado en la tradición oriental." },
  { id: "psyllium-hulls", name: "Psyllium Hulls", code: "EC545", price: 35.80, systems: ["intestinal"], desc: "Fibra natural de psyllium que apoya la salud digestiva e intestinal." },
  { id: "slimia", name: "Slimia", code: null, price: null, systems: ["intestinal"], desc: "Aliado natural para acompañar tu plan de manejo de peso." },
  { id: "syner-pro-loclo", name: "SynerPro Loclo", code: "EC1346", price: 55.30, systems: ["intestinal"], desc: "Fibra completa con sabor delicioso: nutrición y saciedad en cada vaso." },
  { id: "eight", name: "Eight", code: "EC850", price: 34.70, systems: ["nervioso"], desc: "Ocho hierbas relajantes que ayudan a calmar la tensión y el estrés." },
  { id: "gotu-kola", name: "Gotu Kola", code: "EC360", price: 41.70, systems: ["nervioso"], desc: "Planta tradicional usada para acompañar la concentración y la memoria." },
  { id: "nutri-calm", name: "Nutri-Calm", code: "EC1617", price: 58.30, systems: ["nervioso"], desc: "Vitaminas del complejo B con valeriana y lúpulo. Acompaña tus días exigentes y tus noches de descanso.", star: true },
  { id: "spirulina-plus", name: "Spirulina Plus", code: "EC681", price: 38.30, systems: ["nervioso"], desc: "Superalimento verde cargado de nutrientes para energía física y mental." },
  { id: "alivtos", name: "Alivtos", code: null, price: null, systems: ["respiratorio"], desc: "Confort natural para la garganta y las vías respiratorias." },
  { id: "alj-capsulas", name: "ALJ Cápsulas", code: "EC775", price: 33.30, systems: ["respiratorio"], desc: "La fórmula respiratoria más querida de NSP, apoyo en todas las estaciones del año.", star: true },
  { id: "alj-liquido", name: "ALJ Líquido", code: "EC3166", price: 36.70, systems: ["respiratorio"], desc: "La versión líquida de ALJ, suave y fácil de tomar para los más pequeños." },
  { id: "sn-x", name: "SN-X", code: null, price: null, systems: ["respiratorio"], desc: "Combinación herbal que acompaña la salud de los senos nasales." },
  { id: "px", name: "P-X", code: "EC1234", price: 41.70, systems: ["urinario"], desc: "Fórmula herbal tradicional para el bienestar masculino." },
  { id: "ury", name: "URY", code: "EC2880", price: 40.30, systems: ["urinario"], desc: "Arándano y hierbas tradicionales para tu bienestar urinario." },
];

const WHATSAPP = "593989951503";
const CONSULTANT_NAME = "Carlos Jumbo";
const SITE_URL = "https://carlosjumboia.com";
