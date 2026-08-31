/**
 * AVI TECHNOLOGIES — ACCESSIBILITY & FOCUS MANAGEMENT (WCAG AA COMPLIANT)
 */

let activeModal = null;
let lastFocusedElement = null;

function getFocusable(container) {
  return [...container.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')]
    .filter(el => !el.disabled && el.offsetParent !== null);
}

function trapFocus(e) {
  if (e.key !== 'Tab' || !activeModal) return;

  const focusable = getFocusable(activeModal);
  if (focusable.length === 0) return;

  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
}

export function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;

  lastFocusedElement = document.activeElement;
  activeModal = modal;
  modal.classList.add('active');
  modal.setAttribute('aria-hidden', 'false');

  const focusable = getFocusable(modal);
  if (focusable.length > 0) {
    focusable[0].focus();
  }

  document.body.style.overflow = 'hidden';
}

export function closeModal() {
  if (!activeModal) return;

  activeModal.classList.remove('active');
  activeModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';

  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }

  activeModal = null;
}

export function initA11y() {
  // Global Escape key + focus-trap listener
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && activeModal) {
      closeModal();
      return;
    }
    trapFocus(e);
  });

  // Overlay click to close
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        closeModal();
      }
    });
  });

  // Close buttons
  document.querySelectorAll('[data-modal-close]').forEach(btn => {
    btn.addEventListener('click', closeModal);
  });
}
