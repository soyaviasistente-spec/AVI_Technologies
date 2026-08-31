/**
 * AVI TECHNOLOGIES — AVI ASSISTANT LIVE SIMULATOR
 * Realistic typewriter latency, Canvas Voice Orbe with IntersectionObserver pausing,
 * deterministic business rails, and conversion fallback to WhatsApp.
 */

import { AVI_SIMULATOR_INTENTS, AVI_FALLBACK_RESPONSE, buildWhatsAppLink } from './data.js';

let canvas, ctx;
let animationFrameId;
let isCanvasVisible = false;
let particles = [];
let isTyping = false;

export function initAviSimulator() {
  canvas = document.getElementById('avi-orb-canvas');
  if (!canvas) return;
  ctx = canvas.getContext('2d');

  setupCanvasSize();
  initParticles();
  setupIntersectionObserver();

  // Chips click handler
  const chipBtns = document.querySelectorAll('[data-avi-query]');
  chipBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const query = btn.getAttribute('data-avi-query');
      handleUserQuery(query);
    });
  });

  // Free-text query input
  const queryForm = document.getElementById('avi-query-form');
  const queryInput = document.getElementById('avi-query-input');
  if (queryForm && queryInput) {
    queryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const value = queryInput.value.trim();
      if (!value || isTyping) return;
      handleUserQuery(value);
      queryInput.value = '';
    });
  }

  // Window resize
  window.addEventListener('resize', setupCanvasSize);

  // Visibility change
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      pauseOrb();
    } else if (isCanvasVisible) {
      startOrb();
    }
  });

  // Initial welcome message typing
  setTimeout(() => {
    typewriteResponse("¡Hola! Soy AVI, tu Asistente Virtual Inteligente. Estoy listo para ayudarte con tareas autónomas, VPN, POS o desarrollo a la medida. ¿Qué necesitas hoy?");
  }, 600);
}

function setupCanvasSize() {
  if (!canvas) return;
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  ctx.scale(dpr, dpr);
}

function initParticles() {
  particles = [];
  const count = 36;
  for (let i = 0; i < count; i++) {
    particles.push({
      angle: (i / count) * Math.PI * 2,
      baseRadius: 36,
      currentRadius: 36,
      speed: 0.02 + Math.random() * 0.02,
      amplitude: 6 + Math.random() * 10,
      phase: Math.random() * Math.PI * 2
    });
  }
}

function setupIntersectionObserver() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      isCanvasVisible = entry.isIntersecting;
      if (isCanvasVisible && !document.hidden) {
        startOrb();
      } else {
        pauseOrb();
      }
    });
  }, { threshold: 0.1 });

  observer.observe(canvas);
}

function startOrb() {
  if (!animationFrameId) {
    renderOrb();
  }
}

function pauseOrb() {
  if (animationFrameId) {
    cancelAnimationFrame(animationFrameId);
    animationFrameId = null;
  }
}

function renderOrb() {
  if (!ctx || !canvas) return;
  const width = canvas.getBoundingClientRect().width;
  const height = canvas.getBoundingClientRect().height;
  const centerX = width / 2;
  const centerY = height / 2;

  ctx.clearRect(0, 0, width, height);

  const time = Date.now() * 0.003;
  const pulseIntensity = isTyping ? 1.8 : 1.0;

  // Central glowing core
  const grad = ctx.createRadialGradient(centerX, centerY, 5, centerX, centerY, 60);
  grad.addColorStop(0, 'rgba(0, 242, 254, 0.7)');
  grad.addColorStop(0.5, 'rgba(16, 185, 129, 0.3)');
  grad.addColorStop(1, 'transparent');

  ctx.beginPath();
  ctx.arc(centerX, centerY, 45, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();

  // Waveform ring
  ctx.beginPath();
  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    const wave = Math.sin(time * 3 + p.phase) * p.amplitude * pulseIntensity;
    const r = p.baseRadius + wave;
    const x = centerX + Math.cos(p.angle) * r;
    const y = centerY + Math.sin(p.angle) * r;

    if (i === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  }
  ctx.closePath();
  ctx.strokeStyle = isTyping ? '#00f2fe' : '#10b981';
  ctx.lineWidth = 2.5;
  ctx.shadowColor = '#00f2fe';
  ctx.shadowBlur = 15;
  ctx.stroke();
  ctx.shadowBlur = 0;

  animationFrameId = requestAnimationFrame(renderOrb);
}

export function handleUserQuery(queryText) {
  const dialogBox = document.getElementById('avi-dialog-output');
  const fallbackBox = document.getElementById('avi-fallback-action');
  if (!dialogBox) return;

  fallbackBox.classList.remove('active');
  dialogBox.innerHTML = '<span class="dialog-speaker">AVI:</span> <span class="dialog-text">Procesando consulta...</span><span class="dialog-cursor"></span>';
  isTyping = true;

  const normalized = queryText.toLowerCase();
  let matchedIntent = null;

  for (const intent of AVI_SIMULATOR_INTENTS) {
    if (intent.keywords.some(kw => normalized.includes(kw))) {
      matchedIntent = intent;
      break;
    }
  }

  // Realistic artificial latency 400-800ms
  const latency = 450 + Math.random() * 350;

  setTimeout(() => {
    if (matchedIntent) {
      typewriteResponse(matchedIntent.response);
    } else {
      typewriteResponse(AVI_FALLBACK_RESPONSE, () => {
        setupFallbackWhatsApp(queryText);
      });
    }
  }, latency);
}

function typewriteResponse(fullText, onComplete) {
  const dialogBox = document.getElementById('avi-dialog-output');
  if (!dialogBox) return;

  isTyping = true;
  dialogBox.innerHTML = `<span class="dialog-speaker">AVI:</span> <span class="dialog-text" id="typewriter-target"></span><span class="dialog-cursor"></span>`;
  const target = document.getElementById('typewriter-target');

  let index = 0;
  const speed = 22; // ms per character

  function typeChar() {
    if (index < fullText.length) {
      target.textContent += fullText.charAt(index);
      index++;
      setTimeout(typeChar, speed);
    } else {
      isTyping = false;
      if (onComplete) onComplete();
    }
  }

  typeChar();
}

function setupFallbackWhatsApp(queryText) {
  const fallbackBox = document.getElementById('avi-fallback-action');
  const fallbackLink = document.getElementById('avi-fallback-wa-link');
  if (!fallbackBox || !fallbackLink) return;

  fallbackLink.href = buildWhatsAppLink(`Hola equipo AVI Technologies, estuve probando el simulador de AVI y tengo una consulta: "${queryText}"`, 'avi_simulator_fallback');
  fallbackBox.classList.add('active');
}
