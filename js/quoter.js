/**
 * AVI TECHNOLOGIES — DYNAMIC PROJECT QUOTER & ESTIMATOR
 * Real-time calculations in dual currency (COP / USD) and structured WhatsApp export.
 */

import { getCurrency, formatPrice } from './currency.js';
import { buildWhatsAppLink } from './data.js';

const BASE_RATES = {
  cop: {
    projectType: {
      web: 1800000,
      mobile: 2800000,
      enterprise: 4500000,
      automation: 2200000
    },
    features: {
      auth: 350000,
      payments: 450000,
      admin: 500000,
      notifications: 300000,
      ai: 750000
    },
    timeline: {
      standard: 1.0,
      express: 1.25
    }
  },
  usd: {
    projectType: {
      web: 490,
      mobile: 750,
      enterprise: 1200,
      automation: 590
    },
    features: {
      auth: 90,
      payments: 120,
      admin: 140,
      notifications: 80,
      ai: 200
    },
    timeline: {
      standard: 1.0,
      express: 1.25
    }
  }
};

export function initQuoter() {
  const form = document.getElementById('project-quoter-form');
  if (!form) return;

  form.addEventListener('change', calculateQuote);
  form.addEventListener('input', calculateQuote);

  document.addEventListener('currency-changed', calculateQuote);

  calculateQuote();
}

export function calculateQuote() {
  const currency = getCurrency();
  const rates = BASE_RATES[currency];

  const typeSelect = document.getElementById('quote-project-type');
  const timelineSelect = document.getElementById('quote-timeline');
  const featureCheckboxes = document.querySelectorAll('input[name="quote-features"]:checked');

  if (!typeSelect || !timelineSelect) return;

  const selectedType = typeSelect.value || 'web';
  const selectedTimeline = timelineSelect.value || 'standard';

  let total = rates.projectType[selectedType] || rates.projectType.web;
  const selectedFeaturesNames = [];

  featureCheckboxes.forEach(cb => {
    const featKey = cb.value;
    if (rates.features[featKey]) {
      total += rates.features[featKey];
      selectedFeaturesNames.push(cb.parentElement.textContent.trim());
    }
  });

  const multiplier = rates.timeline[selectedTimeline] || 1.0;
  total = Math.round(total * multiplier);

  // Update UI Breakdown
  const typeText = typeSelect.options[typeSelect.selectedIndex].text;
  const timelineText = timelineSelect.options[timelineSelect.selectedIndex].text;

  const summaryTypeEl = document.getElementById('summary-project-type');
  const summaryFeatsEl = document.getElementById('summary-features-count');
  const summaryTimelineEl = document.getElementById('summary-timeline-val');
  const summaryTotalEl = document.getElementById('summary-total-amount');
  const quoteWaBtn = document.getElementById('quote-whatsapp-btn');

  if (summaryTypeEl) summaryTypeEl.textContent = typeText;
  if (summaryFeatsEl) summaryFeatsEl.textContent = `${selectedFeaturesNames.length} módulos seleccionados`;
  if (summaryTimelineEl) summaryTimelineEl.textContent = timelineText;
  if (summaryTotalEl) summaryTotalEl.textContent = formatPrice(total, currency);

  // Update WhatsApp Payload
  if (quoteWaBtn) {
    const msg = `*Cotización Estimada — AVI Technologies*
• Proyecto: ${typeText}
• Módulos: ${selectedFeaturesNames.join(', ') || 'Básicos'}
• Plazo de entrega: ${timelineText}
• Inversión Estimada: ${formatPrice(total, currency)}

Hola, quiero formalizar esta propuesta y revisar los detalles técnicos.`;

    quoteWaBtn.href = buildWhatsAppLink(msg, 'quoter_calculator');
  }
}
