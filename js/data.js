/**
 * AVI TECHNOLOGIES — PRODUCT & SERVICE DATA (CANONICAL CATALOG)
 * Dual-currency independent pricing lists (COP & USD).
 */

// TODO: reemplazar por el número real de WhatsApp Business antes de publicar.
// Único lugar del código donde vive este dato — todo enlace de WhatsApp del sitio lo lee de aquí.
export const CONTACT = {
  whatsappNumber: "573000000000"
};

export function buildWhatsAppLink(message, utmSource) {
  let url = `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
  if (utmSource) url += `&utm_source=${utmSource}`;
  return url;
}

export const SPEC_LABELS = {
  platform: "Plataforma",
  architecture: "Arquitectura",
  security: "Seguridad",
  latency: "Latencia",
  encryption: "Cifrado",
  protocols: "Protocolos",
  throughput: "Velocidad",
  jurisdiction: "Jurisdicción",
  hardware: "Hardware",
  printing: "Impresión",
  cloudSync: "Sincronización en la nube",
  backup: "Copias de seguridad",
  compatibility: "Compatibilidad",
  methodology: "Metodología",
  safety: "Seguridad del sistema",
  support: "Soporte",
  stack: "Stack tecnológico",
  mobile: "Desarrollo móvil",
  databases: "Bases de datos",
  deliverables: "Entregables"
};

export const PRODUCTS_DATA = [
  {
    id: "avi-assistant",
    title: "AVI — Asistente Virtual Inteligente",
    category: "ai",
    badge: "Flagship / IA Autónoma",
    badgeColor: "cyan",
    tagline: "Agente autónomo para PC y Android con permisos granulares, sandbox y personalidad paisa.",
    image: "assets/products/avi-assistant.jpg",
    prices: {
      cop: { amount: 149000, cycle: "/ mes", label: "$149.000 COP" },
      usd: { amount: 39, cycle: "/ mo", label: "$39 USD" }
    },
    features: [
      "Control autónomo de tareas en PC y Android",
      "Sandbox de seguridad con permisos granulares y kill-switch",
      "Registro de auditoría en vivo y cero telemetría invasiva",
      "Personalidad colombiana/paisa: ágil, resolutivo y sin rodeos",
      "Automatización de flujos de trabajo, reportes y monitoreo"
    ],
    technicalSpecs: {
      platform: "Windows 10/11 & Android (v10+)",
      architecture: "Local/Edge Agent + Encrypted Cloud Sync",
      security: "Granular Sandbox, Permission Revocation Protocol",
      latency: "< 250ms Local Execution Response"
    },
    highlight: true,
    colSpan: "span-8"
  },
  {
    id: "city-vpn",
    title: "City VPN",
    category: "security",
    badge: "WireGuard · Privacidad",
    badgeColor: "emerald",
    tagline: "VPN de alta velocidad con protocolo WireGuard, cifrado AES-256 y política de cero registros.",
    image: "assets/products/city-vpn.jpg",
    prices: {
      cop: { amount: 39000, cycle: "/ mes", label: "$39.000 COP" },
      usd: { amount: 9.99, cycle: "/ mo", label: "$9.99 USD" }
    },
    features: [
      "Protocolo moderno WireGuard & ChaCha20-Poly1305",
      "Servidores optimizados de baja latencia (Medellín, Miami, Frankfurt, Tokio)",
      "Kill-switch automático y protección contra fugas DNS/IPv6",
      "Política estricta de no-logs verificable",
      "Soporte multidispositivo simultáneo (hasta 6 dispositivos)"
    ],
    technicalSpecs: {
      encryption: "AES-256-GCM / ChaCha20-Poly1305",
      protocols: "WireGuard, OpenVPN UDP/TCP",
      throughput: "Hasta 1 Gbps sin estrangulamiento",
      jurisdiction: "Privacidad garantizada bajo legislación de datos"
    },
    colSpan: "span-4"
  },
  {
    id: "pos-system",
    title: "Sistema POS & Gestión Comercial",
    category: "pos",
    badge: "Modular · Multi-negocio",
    badgeColor: "purple",
    tagline: "Punto de venta inteligente, control de inventario, facturación y reportes analíticos.",
    image: "assets/products/pos-system.jpg",
    prices: {
      cop: { amount: 89000, cycle: "/ mes", label: "$89.000 COP" },
      usd: { amount: 24, cycle: "/ mo", label: "$24 USD" }
    },
    features: [
      "Interfaz táctil ultra rápida con cobro en efectivo, tarjetas y Nequi/Daviplata",
      "Control de inventario en tiempo real con alertas de stock mínimo",
      "Compatible con facturación y reportes contables",
      "Módulo de turnos, arqueo de caja y permisos por cajero",
      "Reportes analíticos de ventas diarias, semanales y margen de ganancia"
    ],
    technicalSpecs: {
      hardware: "Compatible con pantallas táctiles, lectores de código y cajones",
      printing: "Soporte para impresoras térmicas ESC/POS (58mm / 80mm)",
      cloudSync: "Modo offline con sincronización automática",
      backup: "Copias de seguridad diarias en la nube"
    },
    colSpan: "span-6"
  },
  {
    id: "windows-tuning",
    title: "Optimización y Limpieza Windows",
    category: "tuning",
    badge: "Rendimiento · Latencia",
    badgeColor: "cyan",
    tagline: "Tuning profesional para Windows: eliminación de bloatware, optimización de latencia y arranque.",
    image: "assets/products/windows-tuning.jpg",
    prices: {
      cop: { amount: 75000, cycle: "pago único", label: "$75.000 COP" },
      usd: { amount: 19.99, cycle: "one-time", label: "$19.99 USD" }
    },
    features: [
      "Eliminación segura de telemetría y bloatware preinstalado",
      "Reducción comprobada de latencia DPC para máxima fluidez",
      "Liberación de memoria RAM inactiva (hasta 45% de ahorro)",
      "Aceleración del tiempo de arranque del sistema",
      "Optimización de perfiles de energía para gaming y productividad"
    ],
    technicalSpecs: {
      compatibility: "Windows 10 / Windows 11 (64-bit)",
      methodology: "Benchmarks medidos con LatencyMon y Windows Performance Analyzer",
      safety: "Punto de restauración del sistema automático antes de aplicar cambios",
      support: "Garantía de rendimiento y reversibilidad total"
    },
    colSpan: "span-6"
  },
  {
    id: "custom-dev",
    title: "Ingeniería de Software a la Medida",
    category: "custom",
    badge: "Web · Apps Android · Cloud",
    badgeColor: "emerald",
    tagline: "Desarrollo de plataformas web de alta velocidad, apps móviles Android (Play Store / APK) y software corporativo.",
    image: "assets/products/custom-dev.jpg",
    prices: {
      cop: { amount: 1800000, cycle: "desde", label: "Desde $1.800.000 COP" },
      usd: { amount: 490, cycle: "from", label: "From $490 USD" }
    },
    features: [
      "Sitios web y plataformas SaaS de ultra alto rendimiento (Score 95+)",
      "Aplicaciones móviles Android nativas o híbridas para Google Play o APKs",
      "Arquitectura en la nube serverless, APIs robustas e integraciones de pagos",
      "Automatizaciones empresariales y paneles administrativos a medida",
      "Código documentado, mantenible y con garantía de entrega"
    ],
    technicalSpecs: {
      stack: "HTML5/CSS3 moderno, ES Modules, Node.js, Vercel Serverless, Cloudflare, Firebase, Python",
      mobile: "Android SDK, Kotlin, Flutter, APK firmado",
      databases: "PostgreSQL, Supabase, Redis, Firestore",
      deliverables: "Código fuente completo, despliegue en producción y garantía 60 días"
    },
    colSpan: "span-12"
  }
];

export const AVI_SIMULATOR_INTENTS = [
  {
    keywords: ["haces", "hacer", "pc", "computador", "celular", "funciones", "que eres"],
    response: "¡Qué más pues! Como tu Asistente Virtual Inteligente, puedo automatizar tareas pesadas en tu PC y celular: organizar archivos, monitorear procesos, ejecutar backups, acelerar flujos de trabajo y cuidar tu sistema con permisos 100% controlados por ti en un sandbox seguro."
  },
  {
    keywords: ["precios", "precio", "cuanto vale", "costo", "planes", "licencia"],
    response: "¡De una! Mi suscripción individual está en $149.000 COP / mes ($39 USD). También tenemos City VPN por $39.000 COP/mes y el Sistema POS por $89.000 COP/mes. Puedes ver el catálogo completo justo aquí abajo o cambiar la moneda arriba."
  },
  {
    keywords: ["app", "movil", "android", "aplicacion", "play store", "apk"],
    response: "¡Claro que sí! En AVI Technologies creamos aplicaciones móviles a la medida para Android, listas para publicar en la Google Play Store o como APKs directos. Usamos el cotizador interactivo más abajo o te contacto directo con el equipo de ingeniería."
  },
  {
    keywords: ["pos", "ventas", "facturacion", "negocio", "inventario", "caja"],
    response: "Nuestro Sistema POS está optimizado para cualquier comercio en Colombia y el exterior: maneja cobros rápidos, inventario en tiempo real, turnos de caja, reportes de utilidades y pagos con Nequi, Daviplata o tarjetas."
  },
  {
    keywords: ["vpn", "seguridad", "privacidad", "city vpn", "ip", "wireguard"],
    response: "City VPN utiliza el protocolo WireGuard de última generación con cifrado AES-256-GCM y cero registros de actividad. Conexiones ultra rápidas y servidores seguros para navegar sin restricciones."
  },
  {
    keywords: ["optimizar", "windows", "lento", "acelerar", "ram", "limpiar", "fps"],
    response: "El servicio de Optimización Windows elimina bloatware, reduce la latencia DPC al mínimo y libera hasta un 45% de memoria RAM sin tocar archivos personales, respaldado por benchmarks reales."
  },
  {
    keywords: ["contacto", "soporte", "hablar", "asesor", "whatsapp", "telefono"],
    response: "¡Listo de una! Dale clic al botón verde de WhatsApp aquí al lado o abajo y te comunicas directamente con nuestro equipo técnico en Medellín. ¡Atendemos en menos de 2 horas!"
  }
];

export const AVI_FALLBACK_RESPONSE = "Esa consulta puntual te la resolvemos mejor con un ingeniero en vivo. Te dejo el acceso directo a nuestro WhatsApp para asesorarte de una:";
