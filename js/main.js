/**
 * AVI TECHNOLOGIES — MAIN APPLICATION ENTRY POINT (ES MODULES)
 */

import { initCurrencySwitcher } from './currency.js';
import { initA11y } from './a11y.js';
import { initAviSimulator } from './avi-simulator.js';
import { initCatalog, initHeroLedger } from './catalog.js';
import { initQuoter } from './quoter.js';
import { buildWhatsAppLink } from './data.js';

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Core Subsystems
  initA11y();
  initCurrencySwitcher();
  initAviSimulator();
  initCatalog();
  initHeroLedger();
  initQuoter();

  // Static WhatsApp CTAs (dynamic ones are set by catalog.js / quoter.js / avi-simulator.js)
  const heroWa = document.getElementById('hero-whatsapp-cta');
  if (heroWa) {
    heroWa.href = buildWhatsAppLink('Hola AVI Technologies, quiero más información sobre sus soluciones', 'hero_cta');
  }
  const floatingWa = document.getElementById('floating-whatsapp-btn');
  if (floatingWa) {
    floatingWa.href = buildWhatsAppLink('Hola AVI Technologies, deseo más información sobre sus servicios', 'floating_button');
  }
  const tuningWa = document.getElementById('tuning-whatsapp-cta');
  if (tuningWa) {
    tuningWa.href = buildWhatsAppLink('Hola AVI Technologies, deseo agendar una optimización profunda de mi computador con Windows', 'tuning_showcase');
  }

  // Sticky Header Scroll State
  const header = document.querySelector('.site-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }, { passive: true });

  // Mobile Menu Navigation
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      mobileToggle.innerHTML = isOpen ? '✕' : '☰';
    });

    // Close menu when clicking a link
    navMenu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
        mobileToggle.innerHTML = '☰';
      });
    });
  }

  // Contact Form Handling (Honeypot + Habeas Data)
  const contactForm = document.getElementById('main-contact-form');
  const formFeedback = document.getElementById('contact-form-feedback');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Honeypot check
      const honeypot = document.getElementById('form-honeypot');
      if (honeypot && honeypot.value.trim() !== '') {
        console.warn('Bot submission blocked.');
        return;
      }

      // Check Habeas Data acceptance
      const habeasCheck = document.getElementById('habeas-data-check');
      if (habeasCheck && !habeasCheck.checked) {
        alert('Por favor autoriza el tratamiento de datos para procesar tu solicitud.');
        return;
      }

      const name = document.getElementById('contact-name').value;
      const email = document.getElementById('contact-email').value;
      const message = document.getElementById('contact-message').value;

      // Registro server-side del lead — no bloquea el flujo si falla (WhatsApp sigue siendo el canal principal)
      fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          message,
          website_url: honeypot ? honeypot.value : '',
          habeas_consent: habeasCheck ? habeasCheck.checked : false
        })
      }).catch(err => console.warn('No se pudo registrar el lead en el servidor:', err));

      // Construct WhatsApp direct message
      const waMsg = `*Nuevo Contacto Web — AVI Technologies*
• Nombre: ${name}
• Email: ${email}
• Mensaje: ${message}`;

      const waUrl = buildWhatsAppLink(waMsg, 'contact_form');

      if (formFeedback) {
        formFeedback.style.display = 'block';
        formFeedback.innerHTML = `
          <div style="background: rgba(16, 185, 129, 0.15); border: 1px solid var(--accent-neon-green); padding: 14px; border-radius: var(--radius-md); margin-top: 14px;">
            <p style="color: var(--accent-neon-green); font-weight: 600; margin-bottom: 6px;">¡Mensaje preparado!</p>
            <p style="font-size: 0.88rem; color: var(--text-secondary); margin-bottom: 10px;">Para una respuesta en menos de 2 horas, puedes transferir esta solicitud directamente a nuestro canal de WhatsApp prioritario.</p>
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">Abrir Chat en WhatsApp</a>
          </div>
        `;
      }

      contactForm.reset();
    });
  }

  console.log('🚀 AVI Technologies Platform Initialized (v2.0 ES Modules)');
});
