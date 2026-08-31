/**
 * AVI TECHNOLOGIES — BENTO CATALOG & MODAL CONTROLLER
 * Filter tabs with aria-live, dual-currency updates, and detailed spec modal.
 */

import { PRODUCTS_DATA, SPEC_LABELS, buildWhatsAppLink } from './data.js';
import { getCurrency, formatPrice } from './currency.js';
import { openModal } from './a11y.js';

let activeCategory = 'all';

export function initCatalog() {
  renderCatalog();
  setupFilterTabs();

  // Listen for currency change events
  document.addEventListener('currency-changed', () => {
    updateCatalogPrices();
  });
}

export function initHeroLedger() {
  renderHeroLedger();

  document.addEventListener('currency-changed', () => {
    updateHeroLedgerPrices();
  });
}

function renderHeroLedger() {
  const container = document.getElementById('hero-offering-list');
  if (!container) return;

  const currency = getCurrency();

  container.innerHTML = PRODUCTS_DATA.map((product, i) => {
    const priceObj = product.prices[currency];
    const formattedPrice = formatPrice(priceObj.amount, currency);

    return `
      <button type="button" class="offering-row" data-view-specs="${product.id}">
        <span class="offering-row-index">0${i + 1}</span>
        <span class="offering-row-body">
          <span class="offering-row-title">${product.title}</span>
          <span class="offering-row-spec">${product.badge}</span>
        </span>
        <span class="product-price-box">
          <span class="price-amount" data-price-amount>${formattedPrice}</span>
          <span class="price-cycle" data-price-cycle>${priceObj.cycle}</span>
        </span>
      </button>
    `;
  }).join('');

  container.querySelectorAll('[data-view-specs]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const prodId = e.currentTarget.getAttribute('data-view-specs');
      openProductModal(prodId);
    });
  });
}

function updateHeroLedgerPrices() {
  const currency = getCurrency();
  const container = document.getElementById('hero-offering-list');
  if (!container) return;

  container.querySelectorAll('[data-view-specs]').forEach(row => {
    const prodId = row.getAttribute('data-view-specs');
    const product = PRODUCTS_DATA.find(p => p.id === prodId);
    if (!product) return;

    const priceObj = product.prices[currency];
    const amountEl = row.querySelector('[data-price-amount]');
    const cycleEl = row.querySelector('[data-price-cycle]');

    if (amountEl) amountEl.textContent = formatPrice(priceObj.amount, currency);
    if (cycleEl) cycleEl.textContent = priceObj.cycle;
  });
}

function setupFilterTabs() {
  const tabs = [...document.querySelectorAll('[data-category-filter]')];

  const selectTab = (target) => {
    tabs.forEach(t => t.setAttribute('aria-selected', 'false'));
    target.setAttribute('aria-selected', 'true');
    activeCategory = target.getAttribute('data-category-filter');
    renderCatalog();

    // Announce filter count to screen readers
    const countEl = document.getElementById('catalog-a11y-announcer');
    const filtered = getFilteredProducts();
    if (countEl) {
      countEl.textContent = `Mostrando ${filtered.length} productos para la categoría ${target.textContent.trim()}`;
    }
  };

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', (e) => selectTab(e.currentTarget));

    // Roving arrow-key navigation (WAI-ARIA APG tabs pattern)
    tab.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      const nextIndex = e.key === 'ArrowRight'
        ? (i + 1) % tabs.length
        : (i - 1 + tabs.length) % tabs.length;
      tabs[nextIndex].focus();
      selectTab(tabs[nextIndex]);
    });
  });
}

function getFilteredProducts() {
  if (activeCategory === 'all') return PRODUCTS_DATA;
  return PRODUCTS_DATA.filter(p => p.category === activeCategory);
}

function renderCatalog() {
  const container = document.getElementById('catalog-bento-grid');
  if (!container) return;

  const products = getFilteredProducts();
  const currency = getCurrency();

  container.innerHTML = products.map(product => {
    const priceObj = product.prices[currency];
    const formattedPrice = formatPrice(priceObj.amount, currency);

    return `
      <article class="bento-card ${product.colSpan || 'span-6'}" data-product-id="${product.id}">
        <div class="product-card-header">
          <div>
            <span class="badge badge-${product.badgeColor} ${product.highlight ? 'badge-live-pulse' : ''}">${product.badge}</span>
            <h3 class="product-title" style="margin-top: 8px;">${product.title}</h3>
          </div>
        </div>
        
        <p class="product-tagline">${product.tagline}</p>

        <div class="card-mockup-wrap">
          <img src="${product.image}" alt="Interfaz de usuario de ${product.title}" class="card-mockup-img" loading="lazy">
        </div>

        <ul class="product-features-list">
          ${product.features.slice(0, 3).map(f => `
            <li>
              <svg viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
              </svg>
              <span>${f}</span>
            </li>
          `).join('')}
        </ul>

        <div class="product-card-footer">
          <div class="product-price-box">
            <span class="price-label">Inversión</span>
            <div>
              <span class="price-amount" data-price-amount>${formattedPrice}</span>
              <span class="price-cycle" data-price-cycle>${priceObj.cycle}</span>
            </div>
          </div>
          <div style="display: flex; gap: 8px;">
            <button type="button" class="btn btn-secondary btn-sm" data-view-specs="${product.id}">Ver Ficha</button>
            <a href="${buildWhatsAppLink(`Hola AVI Technologies, me interesa adquirir o cotizar: ${product.title}`, `catalog_${product.id}`)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Cotizar</a>
          </div>
        </div>
      </article>
    `;
  }).join('');

  // Attach modal trigger listeners
  container.querySelectorAll('[data-view-specs]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const prodId = e.currentTarget.getAttribute('data-view-specs');
      openProductModal(prodId);
    });
  });
}

function updateCatalogPrices() {
  const currency = getCurrency();
  const cards = document.querySelectorAll('[data-product-id]');

  cards.forEach(card => {
    const prodId = card.getAttribute('data-product-id');
    const product = PRODUCTS_DATA.find(p => p.id === prodId);
    if (!product) return;

    const priceObj = product.prices[currency];
    const amountEl = card.querySelector('[data-price-amount]');
    const cycleEl = card.querySelector('[data-price-cycle]');

    if (amountEl) amountEl.textContent = formatPrice(priceObj.amount, currency);
    if (cycleEl) cycleEl.textContent = priceObj.cycle;
  });
}

function openProductModal(productId) {
  const product = PRODUCTS_DATA.find(p => p.id === productId);
  if (!product) return;

  const modal = document.getElementById('product-specs-modal');
  const currency = getCurrency();
  const priceObj = product.prices[currency];

  document.getElementById('modal-product-title').textContent = product.title;
  document.getElementById('modal-product-tagline').textContent = product.tagline;
  document.getElementById('modal-product-img').src = product.image;
  document.getElementById('modal-product-img').alt = `Captura de interfaz de ${product.title}`;
  document.getElementById('modal-product-price').textContent = `${formatPrice(priceObj.amount, currency)} ${priceObj.cycle}`;

  const featuresList = document.getElementById('modal-product-features');
  featuresList.innerHTML = product.features.map(f => `<li>${f}</li>`).join('');

  const specsList = document.getElementById('modal-product-specs');
  specsList.innerHTML = Object.entries(product.technicalSpecs).map(([key, val]) => `
    <div style="display: flex; justify-content: space-between; border-bottom: 1px solid var(--border-subtle); padding: 6px 0; font-size: 0.85rem;">
      <strong style="color: var(--text-secondary);">${SPEC_LABELS[key] || key}:</strong>
      <span style="font-family: var(--font-mono); color: var(--accent-cyan);">${val}</span>
    </div>
  `).join('');

  const waBtn = document.getElementById('modal-product-cta');
  waBtn.href = buildWhatsAppLink(`Hola equipo AVI Technologies, quiero solicitar una demostración / cotización formal de: ${product.title}`, `modal_${product.id}`);

  openModal('product-specs-modal');
}
