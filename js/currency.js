/**
 * AVI TECHNOLOGIES — DUAL CURRENCY ENGINE (COP / USD)
 * Hand-authored dual-price lists, Intl formatting, localStorage persistence.
 */

const STORAGE_KEY = 'avi_preferred_currency';
let currentCurrency = localStorage.getItem(STORAGE_KEY) || 'cop';

export function getCurrency() {
  return currentCurrency;
}

export function setCurrency(currency) {
  if (currency !== 'cop' && currency !== 'usd') return;
  currentCurrency = currency;
  localStorage.setItem(STORAGE_KEY, currency);
  updateCurrencyUI();
  document.dispatchEvent(new CustomEvent('currency-changed', { detail: { currency: currentCurrency } }));
}

export function formatPrice(amount, currency = currentCurrency) {
  if (currency === 'cop') {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0
    }).format(amount);
  } else {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 2
    }).format(amount);
  }
}

export function initCurrencySwitcher() {
  const switcherBtns = document.querySelectorAll('[data-currency-btn]');
  switcherBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const selected = e.currentTarget.getAttribute('data-currency-btn');
      setCurrency(selected);
    });
  });
  updateCurrencyUI();
}

function updateCurrencyUI() {
  const switcherBtns = document.querySelectorAll('[data-currency-btn]');
  switcherBtns.forEach(btn => {
    const isSelected = btn.getAttribute('data-currency-btn') === currentCurrency;
    btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
  });
}
