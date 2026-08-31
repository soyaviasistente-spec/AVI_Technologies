# AVI Technologies — Design System & Craft Specification

## 1. Brand Essence & Visual Universe
- **Identity:** AVI Technologies (AI Autonomous Agents, Cyber Security, SaaS, Custom Software Engineering).
- **Aesthetic:** High-Tech Obsidian Cyberpunk & Glassmorphism — Inspired by elite engineering hubs (Vercel, Linear, Awwwards Site of the Day, Cyberpunk tech aesthetics).
- **Core Principle:** Out-of-distribution craft. No boilerplate AI templates, no generic centered heroes with boring purple gradients.

## 2. Color Palette (Cyber Luminous Matrix)
```css
:root {
  /* Backgrounds */
  --bg-primary: #060911;
  --bg-surface-1: #0c121e;
  --bg-surface-2: #131b2e;
  --bg-glass: rgba(12, 18, 30, 0.72);
  --bg-glass-card: rgba(19, 27, 46, 0.6);
  --bg-glass-hover: rgba(26, 38, 64, 0.8);
  
  /* Luminous Accents */
  --accent-cyan: #00f2fe;
  --accent-blue: #4facfe;
  --accent-emerald: #10b981;
  --accent-neon-green: #00ff88;
  --accent-amber: #f59e0b;
  --accent-purple: #8b5cf6;
  
  /* Gradients */
  --grad-cyan-blue: linear-gradient(135deg, #00f2fe 0%, #4facfe 100%);
  --grad-emerald-cyan: linear-gradient(135deg, #00ff88 0%, #00f2fe 100%);
  --grad-surface: linear-gradient(180deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0) 100%);
  --grad-border: linear-gradient(135deg, rgba(0, 242, 254, 0.4), rgba(255, 255, 255, 0.05));
  
  /* Typography */
  --text-primary: #f8fafc;   /* 18.9:1 sobre --bg-primary — AAA */
  --text-secondary: #94a3b8; /* 7.77:1 — AAA */
  --text-muted: #7d8ba3;     /* 5.78:1 — AA. NO usar #64748b: 4.19:1, falla AA */
  --text-accent: #38bdf8;

  /* Texto sobre acentos luminosos (fondo claro -> texto oscuro obligatorio) */
  --text-on-accent: #060911;  /* 14.4:1 sobre --accent-cyan */
  
  /* Shadows & Glows */
  --glow-cyan: 0 0 35px rgba(0, 242, 254, 0.25);
  --glow-emerald: 0 0 35px rgba(16, 185, 129, 0.25);
  --shadow-card: 0 20px 45px -15px rgba(0, 0, 0, 0.7);
}
```

## 3. Typography Hierarchy
- **Headings Font:** `'Outfit', 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif`
- **Body Font:** `'Inter', -apple-system, sans-serif`
- **Code & Specs Font:** `'JetBrains Mono', 'Fira Code', monospace`
- **Scale:**
  - Hero H1: `clamp(2.5rem, 5.5vw + 1rem, 4.75rem)` (Letter spacing: `-0.04em`, line-height: `1.08`)
  - Section Titles H2: `clamp(1.85rem, 3.5vw, 2.75rem)` (Letter spacing: `-0.03em`)
  - Card Titles H3: `1.35rem` (Font weight: `600`)
  - Body Text: `1.05rem` (Line height: `1.65`)
  - Micro Badges: `0.75rem` (Font weight: `700`, uppercase, tracking: `0.12em`)

## 3.1 Reglas No Negociables (accesibilidad y rendimiento)
- **Texto sobre acentos:** todo botón/badge con fondo `--accent-cyan` (`#00f2fe`) lleva `--text-on-accent`. Texto blanco sobre cian da **1.39:1** — ilegible. Nunca.
- **Máximo 2 familias tipográficas** cargadas en producción (Outfit + Inter), self-hosted en `woff2`, subset `latin`, `font-display: swap`. Cargar 4 familias desde Google Fonts destruye el LCP.
- **`backdrop-filter`:** máximo 3 elementos simultáneos en viewport. Fallback a color sólido en `≤768px` o `navigator.deviceMemory < 4` — el mercado real es Android de gama media, no iPhone Pro.
- **Animar solo `transform` y `opacity`.** Nunca `top/left/width/height`.
- **`prefers-reduced-motion: reduce`** desactiva partículas, parallax, typewriter y transiciones no esenciales.
- **`:focus-visible`** siempre visible sobre fondo oscuro (anillo 2px + offset). Sin esto el sitio es inoperable por teclado.

## 4. Component Standards & Anti-Patterns
- **Hero:** Asymmetrical layout featuring an interactive, live-animated **AVI Assistant Terminal / Voice Orb Simulator** with real Paisa AI speech engine simulation.
- **Product Cards:** Asymmetric Bento Grid layout, dynamic border illumination on hover, badge tags, dual-currency pricing toggle, and instant modal view.
- **Cotizador Dinámico:** Real-time multi-criteria price calculator with instant WhatsApp / Email payload generation.
- **Checkout Modal:** Smooth slide-over / glass modal supporting Mercado Pago Colombia (PSE, Nequi, Tarjetas) + Global Stripe/PayPal.
