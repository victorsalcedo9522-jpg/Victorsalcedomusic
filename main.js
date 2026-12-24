// Navbar scroll & close mobile menu on scroll
const nav = document.getElementById('navbar');
const mobileMenu = document.getElementById('mobile-menu');
const hamburgerBtn = document.getElementById('hamburger');

function setMenuOpen(open) {
  if (!mobileMenu || !hamburgerBtn) return;
  mobileMenu.classList.toggle('open', open);
  hamburgerBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
}

if (hamburgerBtn && mobileMenu) {
  hamburgerBtn.addEventListener('click', () => {
    setMenuOpen(!mobileMenu.classList.contains('open'));
  });
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => setMenuOpen(false));
  });
}

window.addEventListener('scroll', () => {
  if (nav) nav.classList.toggle('scrolled', window.scrollY > 40);
  if (mobileMenu && mobileMenu.classList.contains('open')) setMenuOpen(false);
}, { passive: true });

// Scroll animations
const animated = document.querySelectorAll('.fade-up, .fade-in');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const siblings = Array.from(entry.target.parentElement.children)
        .filter(el => el.classList.contains('fade-up') || el.classList.contains('fade-in'));
      const idx = siblings.indexOf(entry.target);
      setTimeout(() => entry.target.classList.add('visible'), Math.min(idx * 70, 280));
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

  animated.forEach(el => observer.observe(el));
} else {
  animated.forEach(el => el.classList.add('visible'));
}

// ── Lead Magnet — Código de descuento ──
const leadForm = document.getElementById('leadForm');
if (leadForm) {
  leadForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const btn = document.getElementById('leadBtn');
    const result = document.getElementById('leadResult');
    const errorEl = document.getElementById('leadError');

    if (errorEl) errorEl.style.display = 'none';
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Un momento...';

    fetch('https://formspree.io/f/xvzvbnzz', {
      method: 'POST',
      body: new FormData(leadForm),
      headers: { 'Accept': 'application/json' }
    })
    .then(res => {
      if (!res.ok) throw new Error('Request failed');
      document.getElementById('discountCodeDisplay').textContent = 'VSMUSIC25';
      leadForm.style.display = 'none';
      result.style.display = 'block';
    })
    .catch(() => {
      btn.disabled = false;
      btn.innerHTML = '<i class="fas fa-tag"></i> Quiero mi descuento';
      if (errorEl) errorEl.style.display = 'block';
    });
  });
}

// ── Formulario de Contacto — envío con feedback inline ──
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const btn = document.getElementById('contactBtn');
    const msg = document.getElementById('contactMsg');

    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
    if (msg) msg.style.display = 'none';

    fetch(contactForm.action, {
      method: 'POST',
      body: new FormData(contactForm),
      headers: { 'Accept': 'application/json' }
    })
    .then(res => {
      if (!res.ok) throw new Error('Request failed');
      contactForm.reset();
      if (msg) {
        msg.style.display = 'block';
        msg.style.background = 'rgba(0,184,150,0.16)';
        msg.style.border = '1px solid rgba(0,184,150,0.45)';
        msg.style.color = '#BFF5EA';
        msg.innerHTML = '<i class="fas fa-check-circle"></i> ¡Mensaje enviado! Te responderé muy pronto.';
      }
      btn.disabled = false;
      btn.innerHTML = '<i class="fas fa-paper-plane"></i> Enviar mensaje';
    })
    .catch(() => {
      if (msg) {
        msg.style.display = 'block';
        msg.style.background = 'rgba(212,90,28,0.18)';
        msg.style.border = '1px solid rgba(212,90,28,0.45)';
        msg.style.color = '#FFD0B5';
        msg.innerHTML = '<i class="fas fa-exclamation-circle"></i> No pudimos enviar tu mensaje. Intenta de nuevo o escríbeme por WhatsApp.';
      }
      btn.disabled = false;
      btn.innerHTML = '<i class="fas fa-paper-plane"></i> Enviar mensaje';
    });
  });
}
