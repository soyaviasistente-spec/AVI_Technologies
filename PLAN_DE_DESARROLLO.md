# Plan Maestro de Desarrollo: AVI Technologies

**Versión 2.0** — Reescritura tras auditoría técnica, legal y de conversión.
*(v1.0 preservada en `PLAN_DE_DESARROLLO.v1.md`)*

---

## 0. Resumen de cambios frente a v1

| # | Problema en v1 | Decisión en v2 |
|---|---|---|
| 1 | Checkout con Mercado Pago/Stripe/PayPal/USDT sobre sitio 100% estático | **Imposible de forma segura.** Se añade backend serverless mínimo (4 endpoints). Precios canónicos en servidor. |
| 2 | Precios y catálogo solo en `data.js` (cliente) | El cliente muestra; **el servidor recalcula el total** desde IDs. Elimina manipulación de precios. |
| 3 | Simulador AVI descrito como "en vivo" y "precargado" a la vez | Se define un contrato explícito: **Fase 1 determinista con rieles + fallback honesto**; Fase 2 LLM vía proxy. |
| 4 | Bots de apuestas en el catálogo público | **Se saca del dominio y de la cuenta de pagos.** Riesgo de terminación de cuenta Stripe/PayPal para *todos* los productos. |
| 5 | Métricas inventadas como prueba social | Sustituidas por métricas verificables. Publicidad engañosa es sancionable (SIC). |
| 6 | Cero SEO, analítica o conversión | Fase propia con JSON-LD, OG, sitemap, GA4/Plausible y tracking de eventos. |
| 7 | Cero accesibilidad; `--text-muted` falla WCAG AA | Tokens corregidos (medidos abajo), foco visible, focus-trap, `prefers-reduced-motion`. |
| 8 | Estética pesada sin presupuesto de rendimiento | Presupuesto duro + degradación en gama media Android (el mercado real en Colombia). |
| 9 | Hitos sin criterios de aceptación | Cada hito tiene **Definition of Done** medible. |
| 10 | Sin activos reales de producto | Hito 0 bloqueante: sin capturas reales no se vende software. |

---

## 1. Decisiones de Arquitectura (ADR)

### ADR-001 — Frontend vanilla con ES Modules, sin framework
**Decisión:** HTML semántico + CSS puro + JavaScript con `<script type="module">`. Sin React, sin build step.
**Por qué:** el objetivo declarado es craft y velocidad; un framework añade 40–150 KB y un pipeline de build sin aportar nada a un sitio de 1 página. Los ES modules nativos resuelven el problema real de v1 (7 archivos JS en scope global con orden de carga implícito): dan imports explícitos, strict mode y defer automático, con cero dependencias.
**Descartado:** React/Next (sobredimensionado), Vite (innecesario sin dependencias npm).

### ADR-002 — Backend serverless mínimo, no sitio estático puro
**Decisión:** Cloudflare Workers (o Vercel Functions). 5 endpoints, nada más.
**Por qué:** v1 es internamente contradictoria. Mercado Pago Checkout Pro exige crear la *preference* server-side con `ACCESS_TOKEN`; Stripe exige crear el `PaymentIntent`/`Checkout Session` con la clave secreta. Ponerlas en `cart-checkout.js` publica tus credenciales de cobro en el código fuente. Además, sin webhook nunca sabes si un pago se completó.

```
POST /api/lead              → contacto + cotizador. Rate-limit, honeypot, → email/CRM
POST /api/checkout/mp       → crea preference (server-side), devuelve init_point
POST /api/checkout/stripe   → crea Checkout Session, devuelve URL
POST /api/webhooks/:gateway → verifica firma, registra orden, dispara confirmación
POST /api/avi               → proxy LLM del simulador (Fase 3). Rate-limit + tope de gasto
```

**Regla no negociable:** ninguna clave secreta en `/js/`. El cliente envía `[{id, qty}]`; el servidor busca precios en su propia lista canónica y calcula el total. El precio que llega del navegador **se ignora siempre**.

### ADR-003 — Precios duales autorales, no conversión en vivo
**Decisión:** dos listas de precios independientes (COP y USD), escritas a mano y versionadas. `currency.js` cambia de lista, no convierte.
**Por qué:** una tasa hardcodeada se desactualiza y te come el margen (el COP/USD se movió ~25% en pocos años). Una API de tasas en vivo mete una dependencia externa con CORS, rate-limit y caída posible **en la ruta crítica de compra**. Además la conversión produce cifras horribles (`$812.450`) frente a precios psicológicos (`$799.000` / `$199 USD`).

---

## 2. Riesgo Comercial y Legal — Resolver ANTES de escribir código

> Esta sección no es opcional. Tres ítems del catálogo v1 pueden costar la pasarela de pagos completa o exposición legal.

### 2.1 🔴 CRÍTICO — Bots de arbitraje y bonos deportivos
- Las políticas de comercios prohibidos de **Stripe y PayPal** incluyen productos relacionados con apuestas; Mercado Pago tiene restricciones equivalentes. Listar bots de apuestas en el mismo dominio donde corre tu checkout arriesga **suspensión de cuenta y congelamiento de fondos** — lo cual mataría el cobro de *todos* los demás productos.
- Los T&C de las casas de apuestas prohíben explícitamente bots y *bonus hunting*. Comercializarlos públicamente con razón social visible te expone.
- En Colombia el juego está regulado por **Coljuegos**; la publicidad asociada tiene exposición regulatoria.

**Decisión:** fuera del catálogo público y fuera de la cuenta de pagos. Si se mantiene, va por canal privado bajo consulta, en otro dominio y con otra entidad de cobro. **No comparte infraestructura de pago con AVI, POS ni Custom Dev.**

### 2.2 🟠 ALTO — City VPN
- Eliminar **"cifrado de grado militar"**. Es un término que la comunidad de seguridad usa como marcador de amateurismo. Sustituir por lo concreto y verificable: `WireGuard · AES-256-GCM · ChaCha20-Poly1305`.
- Reformular "evasión de restricciones geográficas" como headline: choca con T&C de plataformas de streaming y con políticas de Google Play sobre apps VPN (requieren `VpnService`, política de privacidad publicada y declaración de uso de datos).
- Una VPN sin **política de no-logs publicada, jurisdicción declarada y (idealmente) auditoría externa** no la compra nadie técnico. Es requisito de contenido, no de diseño.

### 2.3 🟠 ALTO — Optimización Windows
- Eliminar **"desfragmentación de registro"**. No aporta beneficio medible desde la era XP (el registro es un hive mapeado en memoria). Es señal de humo y quema credibilidad con cualquier comprador técnico.
- Las ganancias de FPS/RAM del slider "Antes vs Después" necesitan **metodología de benchmark real** (equipo, herramienta, escena, repeticiones) o son publicidad engañosa.
- **Coste oculto no presupuestado en v1:** un ejecutable que modifica Windows a fondo será bloqueado por SmartScreen/Defender sin **certificado de firma de código EV** (~USD 300–500/año). Hay que presupuestarlo.

### 2.4 🟠 ALTO — Posicionamiento del producto estrella
- Quitar **"un Claude con esteroides"**. Comparación nominal con producto de terceros: implicaciones de marca y, en la práctica, invita a una comparación que pierdes.
- **"Control total sobre PC y celular"** describe, para un comprador con criterio de seguridad, un RAT. Dispara heurísticas de antivirus. Y en Android el "control total" requiere `AccessibilityService`, cuyo uso para fines no-accesibilidad **Google Play viene restringiendo y retirando agresivamente** — tu plan de distribución en Play Store está en riesgo real.
- Reencuadre que vende sin asustar: **modelo de permisos granular, sandbox, log de auditoría y kill-switch visible.** Eso es exactamente lo que convierte "aterrador" en "confiable", y v1 no lo menciona.

### 2.5 🟡 MEDIO — Prueba social fabricada
`+99.9% Uptime · +1,200 Dispositivos · +50k Tareas` — si la empresa es nueva, son inventadas. Es detectable y sancionable (**SIC**, publicidad engañosa). Además "99.9% uptime" ¿de qué? ¿de un sitio estático? No significa nada.

**Sustituir por lo verificable:** `Fundada 2025 · Medellín, Colombia · Respuesta < 2h · Garantía 30 días`. La especificidad honesta convierte mejor que el número inflado.

### 2.6 Cumplimiento obligatorio en Colombia
- **Ley 1581 de 2012 (Habeas Data):** el formulario de contacto recoge datos personales → exige Política de Tratamiento de Datos publicada, finalidad declarada y casilla de autorización explícita (no pre-marcada).
- **Facturación electrónica DIAN** e **IVA 19%**: si hay venta real, el checkout debe capturar los datos fiscales mínimos. Ausente por completo en v1.
- Páginas legales requeridas: Términos y Condiciones, Política de Privacidad, Política de Cookies, Política de Reembolso.

---

## 3. Alcance por Fases

> **Cambio estratégico principal.** v1 construye todo a la vez, y lo más caro y riesgoso (checkout de 4 pasarelas) es probablemente lo menos valioso al inicio: un taller de software a medida en Colombia cierra por WhatsApp, no con carrito. Se prioriza captación de leads y se difiere el self-service.

### Fase 1 — Sitio de Autoridad y Captación *(objetivo: producción)*
Landing completa, catálogo, cotizador, simulador AVI determinista, formulario y CTAs a WhatsApp. **Sin carrito, sin checkout.** Todo producto lleva `[Cotizar]` / `[Solicitar demo]`.
> *Fuera de alcance:* carrito, pasarelas, cuentas de usuario, LLM en vivo.

### Fase 2 — Comercio
Carrito, checkout Mercado Pago + Stripe, webhooks, órdenes, correos transaccionales, datos fiscales. Solo cuando exista un producto con volumen que justifique self-service.
> *Fuera de alcance:* PayPal y USDT — se añaden solo bajo demanda medida.

### Fase 3 — AVI en Vivo
Proxy LLM con rate-limit y tope de gasto. Sustituye el motor determinista sin cambiar la UI.

### Fase 4 — Escala de Contenido
Migración a multi-página (`/servicios/desarrollo-web`, `/productos/pos`…) + blog. **Ver §7.**

---

## 4. Catálogo del Ecosistema

```mermaid
graph TD
    AVI[AVI Technologies] --> Flagship[Asistente AVI - Flagship]
    AVI --> SaaS[Productos y Licencias]
    AVI --> Services[Ingenieria a Medida]
    AVI --> Tuning[Optimizacion de Sistemas]

    SaaS --> CityVPN[City VPN - WireGuard]
    SaaS --> POS[POS y Gestion Comercial]

    Services --> WebDev[Desarrollo Web y Plataformas]
    Services --> MobileDev[Apps Moviles Android]
    Services --> CustomDev[Software Empresarial]

    Tuning --> WinOpt[Optimizacion Windows]

    Private[Soluciones Privadas - fuera de catalogo publico] -.-> AVI
```

1. **Asistente AVI (Flagship).** Agente autónomo para PC y Android con **permisos granulares, sandbox, log de auditoría y kill-switch**. Personalidad paisa: cálido, ágil, resolutivo. Componente web: simulador interactivo en el Hero.
2. **City VPN.** WireGuard, AES-256-GCM / ChaCha20-Poly1305, política de no-logs publicada, jurisdicción declarada.
3. **POS y Gestión Comercial.** Punto de venta, inventario, facturación (DIAN), reportes. Modular por tipo de comercio.
4. **Optimización Windows.** Eliminación de bloatware, tuning de latencia, gestión de servicios y arranque. **Con metodología de benchmark publicada.** Sin claims de registro.
5. **Desarrollo a Medida.** Web/Web Apps, Apps Android (Play Store/APK), software empresarial.

---

## 5. Sistema de Diseño Reforzado

Mantiene la dirección **Cyber Obsidian** de `DESIGN.md`. Correcciones obligatorias:

### 5.1 Accesibilidad de color — medido, no estimado

| Token | Valor v1 | Contraste s/ `#060911` | s/ `#131b2e` | Veredicto | Valor v2 |
|---|---|---|---|---|---|
| `--text-primary` | `#f8fafc` | ~18.9:1 | ~13.6:1 | ✅ AAA | sin cambio |
| `--text-secondary` | `#94a3b8` | 7.77:1 | 6.69:1 | ✅ AA/AAA | sin cambio |
| `--text-muted` | `#64748b` | **4.19:1** | **3.61:1** | ❌ **FALLA AA** | **`#7d8ba3`** (5.78:1 / 4.98:1) |

**Regla crítica de acentos:** `--accent-cyan #00f2fe` sobre blanco da **1.39:1** — ilegible. Todo botón o badge con fondo cian **debe** llevar texto oscuro `#060911` (**14.4:1**). Nunca texto blanco sobre cian.

### 5.2 Requisitos de accesibilidad (Hito bloqueante)
- `:focus-visible` con anillo de 2px + offset, visible sobre fondo oscuro. Sin esto el sitio es inoperable por teclado.
- Modal y drawer: `role="dialog"`, `aria-modal="true"`, **focus trap**, cierre con `Esc`, retorno de foco al disparador.
- Filtros de catálogo: `role="tablist"` / `aria-selected`. Switch de moneda: `aria-pressed`. Orbe de voz: alternativa textual.
- Slider comparativo: operable con flechas del teclado (`role="slider"`, `aria-valuenow`).
- `prefers-reduced-motion: reduce` → desactiva partículas, parallax, typewriter y transiciones no esenciales.
- `<html lang="es-CO">`. Objetivo: **0 errores en axe DevTools**.

### 5.3 Presupuesto de rendimiento (duro, verificable)

> La estética elegida y el rendimiento están en conflicto directo, y v1 no lo reconoce. `backdrop-filter` es de las propiedades CSS más caras; apilarla en un bento de 10+ tarjetas destruye el scroll en Android de gama media — **que es el grueso del mercado colombiano**, no el iPhone Pro.

| Métrica | Presupuesto | Medición |
|---|---|---|
| LCP | < 2.0 s | Lighthouse mobile, throttling 4G |
| INP | < 200 ms | idem |
| CLS | < 0.1 | idem |
| JS total | < 150 KB gzip | build report |
| CSS total | < 60 KB gzip | idem |
| Lighthouse mobile | ≥ 90 en las 4 categorías | CI |

**Reglas de implementación:**
- **Máximo 2 familias tipográficas** (Outfit + Inter). `JetBrains Mono` solo si el simulador la justifica, y entonces se cae Plus Jakarta. **Self-hosted, `woff2`, subset `latin`, `font-display: swap`, `preload` de la crítica.** Cuatro familias desde Google Fonts es un golpe directo al LCP.
- `backdrop-filter`: máximo **3 elementos simultáneos en viewport**. Fallback a color sólido en `≤768px` o `navigator.deviceMemory < 4`.
- Canvas del orbe: pausa vía `IntersectionObserver` + `document.hidden`; cap a 30 fps en móvil; apagado con `prefers-reduced-motion`.
- Imágenes: AVIF con fallback WebP, `loading="lazy"`, `width`/`height` explícitos (CLS), `fetchpriority="high"` solo en el LCP.
- Animar **solo** `transform` y `opacity`. Nada de `top/left/width/height`.

---

## 6. Arquitectura de Secciones y Criterios de Aceptación

### 6.1 Header sticky
Logo, navegación por anclas con `scroll-margin-top`, switch **COP/USD** (cambia lista de precios, persiste en `localStorage`), botón de contacto. *Carrito solo en Fase 2.*
**DoD:** navegable con teclado; el switch actualiza todos los precios sin reflow; sticky sin jank a 60 fps.

### 6.2 Hero + Simulador AVI

> v1 se contradice: §2.1 promete "respuestas en vivo", §3.2 dice "respuestas precargadas". Son dos productos distintos con costes y riesgos opuestos. Contrato definitivo:

**Fase 1 — determinista con rieles:**
- 6–8 chips de sugerencia visibles que cubren los casos de negocio reales: *¿Qué puedes hacer en mi PC? · Cotízame una app · ¿Cómo funciona el POS? · Precios · Optimiza mi Windows*.
- Motor de intents por keywords + **fallback que nunca finge**: *"Esa te la respondo mejor en vivo — te paso con el equipo"* + botón WhatsApp. **El fallback es una conversión, no un fracaso.**
- Typewriter con latencia artificial de 400–900 ms. La respuesta instantánea se siente falsa.
- Etiqueta honesta **"Demo interactiva"** en el widget. Un comprador que descubre solo que era guionado pierde la confianza; si se lo dices de frente, no. Para una empresa de IA, un asistente que no entiende nada y lo disimula es la peor primera impresión posible.

**Fase 3 — LLM real:** `POST /api/avi` con system prompt estricto, rate-limit por IP (~10 msg/h), tope mensual de gasto con corte automático, y filtro de salida. La API key jamás en el cliente.

**DoD:** cualquier entrada produce una respuesta útil o un fallback con CTA; jamás un callejón sin salida.

### 6.3 Barra de credibilidad
Datos verificables (§2.5). **DoD:** cada dato mostrado es defendible con evidencia.

### 6.4 Catálogo Bento + filtros
Filtros: *Todos · IA · Redes & VPN · POS · Desarrollo a Medida*. Tarjetas con borde luminoso en hover, badges, precio dual y modal de ficha técnica.
**DoD:** filtrado sin recarga y anunciado a lectores de pantalla (`aria-live`); modal con focus trap; **cada tarjeta con captura real del producto** (§6.9).

### 6.5 Cotizador dinámico
Tipo de proyecto, complejidad, backend, pasarelas, plazo → estimado en tiempo real + resumen desglosado → **[Solicitar por WhatsApp]** con mensaje pre-rellenado **y** envío paralelo a `/api/lead` para no perder el lead si no completa el envío en WhatsApp.
**DoD:** el rango mostrado es un *estimado* etiquetado como tal, no un precio en firme; el lead queda registrado server-side.

### 6.6 Showcase Optimización Windows
Slider antes/después con **metodología de benchmark visible** (equipo, herramienta, repeticiones). **DoD:** operable por teclado; cifras respaldadas.

### 6.7 Contacto
Validación en tiempo real, **honeypot + rate-limit**, casilla de autorización de datos no pre-marcada (Ley 1581), envío a `/api/lead`.
**DoD:** sin backend el formulario no se publica — un formulario que valida y no envía a ninguna parte es peor que no tenerlo.

### 6.8 Footer
Legales, soporte, garantía. **Quitar el badge "SSL 256-bit"**: todo sitio tiene TLS en 2026; es un cliché que resta credibilidad técnica. Poner en su lugar la garantía real y los canales de soporte.

### 6.9 🔴 Hito 0 bloqueante — Activos reales
v1 dice `assets/ # iconos e imágenes optimizadas` y ahí se acaba. **Pero no hay capturas de producto.** Un POS, una VPN, un dashboard de bot: el comprador necesita *verlos*. Sin imagen real de producto esto es una carcasa preciosa vendiendo software invisible — y el stock genérico en un sitio de "hacemos software" grita que el producto no existe. **Ninguna cantidad de glassmorphism compensa "no puedo ver qué compro".** Es, probablemente, la mayor brecha de conversión del plan.

**Requerido antes de maquetar:** 3–5 capturas reales por producto, logo en SVG, OG image 1200×630, favicons, y el copy definitivo.

---

## 7. SEO, Analítica y Conversión

> Ausente por completo en v1. Siendo el objetivo declarado la captación de leads, esta omisión cuesta tanto como el problema de pagos.

- **Meta + Open Graph + Twitter Card.** Crítico: en Colombia el canal es WhatsApp, y WhatsApp renderiza OG. Sin OG image, cada vez que compartan tu link aparece un rectángulo gris.
- **JSON-LD:** `Organization`, `LocalBusiness`, `Product` + `offers`, `FAQPage`, `BreadcrumbList`.
- `sitemap.xml`, `robots.txt`, canonical, `site.webmanifest`, `404.html`.
- **Limitación estructural a reconocer:** una sola página con anclas rankea para *un* cluster de keywords. No puedes posicionar "desarrollo de apps Medellín" **y** "software POS Colombia" **y** "VPN" desde un solo `index.html`. Es una consecuencia directa de la arquitectura elegida y por eso existe la **Fase 4** (multi-página).
- **Analítica:** Plausible o GA4 + eventos de conversión (`quote_started`, `quote_completed`, `whatsapp_click`, `product_modal_open`, `checkout_started`). Sin esto operas a ciegas.
- Parámetros UTM en los links de WhatsApp para atribuir el lead al producto que lo originó.

---

## 8. Seguridad y Operación

- **CSP** estricta vía headers (`_headers` / `vercel.json`), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, HSTS.
- Secretos solo en variables de entorno del proveedor. **Nunca en `/js/`, nunca en el repo.**
- Verificación de **firma de webhooks** (MP y Stripe) — sin esto cualquiera falsifica una confirmación de pago.
- Rate-limit en `/api/lead` y `/api/avi`.
- `localStorage` del carrito con **versión de esquema** y expiración: al cambiar IDs en el catálogo, los carritos viejos deben invalidarse en vez de romperse en silencio.
- Deploy: staging + producción, dominio propio, CI que corre Lighthouse y axe y **falla el build** si se rompe el presupuesto de §5.3.

---

## 9. Estructura de Archivos

```
web_AVI_technologies/
├── PLAN_DE_DESARROLLO.md
├── DESIGN.md
├── .agents/rules/web-craft.md
├── index.html
├── 404.html
├── robots.txt · sitemap.xml · site.webmanifest
├── legal/
│   ├── terminos.html · privacidad.html
│   ├── cookies.html  · reembolsos.html
├── css/
│   ├── design-tokens.css   # tokens (contraste corregido §5.1)
│   ├── base.css            # reset, fuentes self-hosted, foco visible
│   ├── components.css      # navbar, botones, badges, modal, drawer, bento
│   └── sections.css        # hero, simulador, catálogo, cotizador, footer
├── js/                     # todo ES modules
│   ├── data.js             # catálogo (display) + listas COP/USD
│   ├── currency.js         # cambio de lista + formateo Intl
│   ├── avi-simulator.js    # intents, orbe, typewriter, fallback
│   ├── catalog.js          # render, filtros, modal
│   ├── quoter.js           # estimador + payload WhatsApp + /api/lead
│   ├── a11y.js             # focus trap, Esc, gestión de foco
│   ├── analytics.js        # eventos de conversión
│   └── main.js             # init, scroll observers, nav
├── api/                    # serverless (Fase 2+)
│   ├── lead.js · checkout-mp.js · checkout-stripe.js
│   └── webhooks.js · avi.js
└── assets/
    ├── fonts/              # woff2 self-hosted, subset latin
    ├── products/           # CAPTURAS REALES (Hito 0)
    ├── icons/  · og/       # SVG · og-image 1200x630
```

---

## 10. Registro de Riesgos

| # | Riesgo | Sev. | Mitigación |
|---|---|---|---|
| R1 | Terminación de cuenta Stripe/PayPal por bots de apuestas | 🔴 | Fuera del dominio y de la cuenta de pagos (§2.1) |
| R2 | Claves de pasarela expuestas en el cliente | 🔴 | Backend serverless obligatorio (ADR-002) |
| R3 | Manipulación de precios desde DevTools | 🔴 | Total recalculado server-side (ADR-002) |
| R4 | Simulador AVI que no entiende → credibilidad destruida | 🟠 | Rieles + fallback honesto con CTA (§6.2) |
| R5 | App Android retirada de Play por `AccessibilityService` | 🟠 | Revisar política Play antes de prometer distribución (§2.4) |
| R6 | Jank de scroll en Android gama media | 🟠 | Presupuesto §5.3 + degradación por `deviceMemory` |
| R7 | Sanción SIC por publicidad engañosa | 🟠 | Métricas verificables (§2.5) |
| R8 | Sin capturas reales → conversión colapsa | 🟠 | Hito 0 bloqueante (§6.9) |
| R9 | Ejecutable bloqueado por SmartScreen | 🟡 | Presupuestar certificado EV (§2.3) |
| R10 | Sanción Habeas Data por formulario sin autorización | 🟡 | Política publicada + casilla explícita (§2.6) |
| R11 | Sitio invisible en buscadores | 🟡 | §7 completo, Fase 4 para escalar |

---

## 11. Hitos con Definition of Done

### Hito 0 — Fundaciones *(bloqueante)*
Resolver §2 (legal/posicionamiento). Reunir activos reales de §6.9. Copy definitivo. Dominio + hosting + staging.
**DoD:** catálogo depurado; ≥3 capturas por producto; textos legales redactados; entorno desplegando un "hello world".

### Hito 1 — Sistema de diseño y estructura
Tokens con contraste corregido, fuentes self-hosted, HTML semántico completo, foco visible.
**DoD:** `index.html` valida en W3C; **0 errores axe**; tokens verificados con medidor de contraste; ≤2 familias tipográficas cargadas.

### Hito 2 — Datos, moneda y catálogo
`data.js` con las dos listas de precios, switch COP/USD, bento con filtros y modal accesible.
**DoD:** filtros anunciados por `aria-live`; modal con focus trap y `Esc`; sin CLS al cambiar moneda; precios coherentes en ambas listas.

### Hito 3 — Simulador AVI (determinista)
Orbe, typewriter, motor de intents, chips, fallback con CTA.
**DoD:** ninguna entrada produce callejón sin salida; canvas pausa fuera de viewport; respeta `prefers-reduced-motion`; **sin regresión del presupuesto de §5.3**.

### Hito 4 — Cotizador, contacto y captación
Estimador, payload WhatsApp con UTM, `/api/lead` con rate-limit y honeypot, autorización de datos.
**DoD:** lead llega a destino y queda registrado; spam bloqueado en prueba; eventos de analítica disparando.

### Hito 5 — SEO, rendimiento y lanzamiento Fase 1
JSON-LD, OG, sitemap, CSP, optimización de imágenes, QA responsive 375px → 4K.
**DoD:** **Lighthouse mobile ≥90 en las 4 categorías**; LCP <2.0s en 4G; CLS <0.1; OG renderiza correctamente al compartir por WhatsApp; 0 errores axe. → **Producción.**

### Hito 6 — Comercio *(Fase 2, solo si el volumen lo justifica)*
Carrito, checkout MP + Stripe, webhooks firmados, correos, datos fiscales.
**DoD:** pago de prueba end-to-end en sandbox de ambas pasarelas; webhook verifica firma y rechaza payload falsificado; total calculado server-side inmune a manipulación del cliente.
