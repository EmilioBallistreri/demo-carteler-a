/**
 * RGA VIALIDAD S.A.S.
 * Script interactivo para navegación, galería de trabajos, selección de servicios
 * y consultas por WhatsApp o Mail.
 */

document.addEventListener('DOMContentLoaded', () => {
  initIcons();
  initNavbar();
  initServiceQuickSelect();
  initGallery();
  initContactForm();
});

// Contacto oficial RGA Vialidad
const WHATSAPP_PHONE = '5493517551905';
const SALES_EMAIL = 'ventas@rgavialidad.com.ar';

let mailFeedbackTimer = null;

// Iconos SVG mínimos de respaldo por si el CDN de Lucide no responde
const FALLBACK_ICONS = {
  menu: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>',
  x: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  'chevron-left': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>',
  'chevron-right': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>',
  'message-circle': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>'
};

function initIcons() {
  if (typeof window.lucide !== 'undefined' && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
    return;
  }

  // Fallback para controles críticos si Lucide no cargó
  document.querySelectorAll('[data-lucide]').forEach((el) => {
    const iconName = el.getAttribute('data-lucide');
    if (iconName && FALLBACK_ICONS[iconName]) {
      const classes = el.getAttribute('class') || '';
      el.outerHTML = FALLBACK_ICONS[iconName].replace('<svg ', `<svg class="${classes}" `);
    }
  });
}

function initNavbar() {
  const header = document.querySelector('header');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const iconOpen = document.getElementById('menu-icon-open');
  const iconClose = document.getElementById('menu-icon-close');

  if (!menuToggle || !mobileMenu) return;

  const setMenuState = (isOpen) => {
    mobileMenu.classList.toggle('hidden', !isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute(
      'aria-label',
      isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'
    );
    if (iconOpen && iconClose) {
      iconOpen.classList.toggle('hidden', isOpen);
      iconClose.classList.toggle('hidden', !isOpen);
    }
  };

  menuToggle.addEventListener('click', () => {
    const isCurrentlyOpen = !mobileMenu.classList.contains('hidden');
    setMenuState(!isCurrentlyOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => setMenuState(false));
  });

  document.addEventListener('click', (e) => {
    if (!mobileMenu.classList.contains('hidden') && header && !header.contains(e.target)) {
      setMenuState(false);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !mobileMenu.classList.contains('hidden')) {
      setMenuState(false);
      menuToggle.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 768 && !mobileMenu.classList.contains('hidden')) {
      setMenuState(false);
    }
  });
}

function selectContactService(serviceName) {
  const serviceSelect = document.getElementById('quote-service');
  if (!serviceSelect || !serviceName) return;

  const hasOption = Array.from(serviceSelect.options).some((opt) => opt.value === serviceName);
  if (hasOption) {
    serviceSelect.value = serviceName;
  }
}

function initServiceQuickSelect() {
  const links = document.querySelectorAll('.service-consult-link');

  links.forEach((link) => {
    link.addEventListener('click', () => {
      const targetService = link.getAttribute('data-select-service');
      selectContactService(targetService);
    });
  });
}

function initGallery() {
  const filterButtons = Array.from(document.querySelectorAll('.gallery-filter-btn'));
  const cards = Array.from(document.querySelectorAll('.gallery-card'));
  const statusEl = document.getElementById('gallery-filter-status');

  const lightbox = document.getElementById('gallery-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCategory = document.getElementById('lightbox-category');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxDesc = document.getElementById('lightbox-desc');
  const lightboxCta = document.getElementById('lightbox-cta');
  const btnClose = document.getElementById('lightbox-close');
  const btnPrev = document.getElementById('lightbox-prev');
  const btnNext = document.getElementById('lightbox-next');

  if (!cards.length) return;

  let currentIndex = -1;
  let lastTrigger = null;

  const getVisibleCards = () => cards.filter((card) => !card.classList.contains('is-hidden'));

  // Filtros por categoría
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selectedFilter = btn.getAttribute('data-filter') || 'todos';

      filterButtons.forEach((item) => {
        const isActive = item === btn;
        item.classList.toggle('is-active', isActive);
        item.setAttribute('aria-pressed', String(isActive));
      });

      let visibleCount = 0;
      cards.forEach((card) => {
        const cardCategory = card.getAttribute('data-category') || '';
        const shouldShow = selectedFilter === 'todos' || cardCategory === selectedFilter;
        card.classList.toggle('is-hidden', !shouldShow);
        if (shouldShow) visibleCount += 1;
      });

      if (statusEl) {
        statusEl.textContent =
          visibleCount === 1
            ? 'Mostrando 1 trabajo realizado.'
            : `Mostrando ${visibleCount} trabajos realizados.`;
      }
    });
  });

  if (!lightbox || !lightboxImg) return;

  const renderLightboxItem = (index) => {
    const visibleCards = getVisibleCards();
    if (!visibleCards.length) return;

    currentIndex = (index + visibleCards.length) % visibleCards.length;
    const card = visibleCards[currentIndex];
    const img = card.querySelector('.gallery-card-img');

    const imgSrc = img?.getAttribute('src') || '';
    const imgAlt = img?.getAttribute('alt') || '';
    const title = card.getAttribute('data-title') || '';
    const desc = card.getAttribute('data-description') || '';
    const categoryLabel = card.getAttribute('data-category-label') || '';
    const serviceValue = card.getAttribute('data-service') || '';

    lightboxImg.setAttribute('src', imgSrc);
    lightboxImg.setAttribute('alt', imgAlt || title);
    if (lightboxTitle) lightboxTitle.textContent = title;
    if (lightboxDesc) lightboxDesc.textContent = desc;
    if (lightboxCategory) lightboxCategory.textContent = categoryLabel;
    if (lightboxCounter) lightboxCounter.textContent = `${currentIndex + 1} / ${visibleCards.length}`;
    if (lightboxCta) lightboxCta.setAttribute('data-select-service', serviceValue);

    const hasMultiple = visibleCards.length > 1;
    if (btnPrev) btnPrev.classList.toggle('hidden', !hasMultiple);
    if (btnNext) btnNext.classList.toggle('hidden', !hasMultiple);
  };

  const openLightbox = (card, triggerEl) => {
    const visibleCards = getVisibleCards();
    const idx = visibleCards.indexOf(card);
    if (idx === -1) return;

    lastTrigger = triggerEl || null;
    renderLightboxItem(idx);
    lightbox.classList.remove('hidden');
    document.body.classList.add('lightbox-open');
    if (btnClose) btnClose.focus();
  };

  const closeLightbox = (restoreFocus = true) => {
    if (lightbox.classList.contains('hidden')) return;
    lightbox.classList.add('hidden');
    document.body.classList.remove('lightbox-open');
    if (restoreFocus && lastTrigger) {
      lastTrigger.focus();
    }
    lastTrigger = null;
  };

  cards.forEach((card) => {
    const trigger = card.querySelector('.gallery-card-trigger');
    if (!trigger) return;
    trigger.addEventListener('click', () => openLightbox(card, trigger));
  });

  if (btnClose) {
    btnClose.addEventListener('click', () => closeLightbox(true));
  }

  if (btnPrev) {
    btnPrev.addEventListener('click', () => renderLightboxItem(currentIndex - 1));
  }

  if (btnNext) {
    btnNext.addEventListener('click', () => renderLightboxItem(currentIndex + 1));
  }

  if (lightboxCta) {
    lightboxCta.addEventListener('click', () => {
      const targetService = lightboxCta.getAttribute('data-select-service');
      selectContactService(targetService);
      closeLightbox(false);
    });
  }

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox(true);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (lightbox.classList.contains('hidden')) return;

    if (e.key === 'Escape') {
      closeLightbox(true);
    } else if (e.key === 'ArrowRight') {
      renderLightboxItem(currentIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      renderLightboxItem(currentIndex - 1);
    }
  });
}

function initContactForm() {
  const form = document.getElementById('contact-inquiry-form');
  const nameInput = document.getElementById('quote-name');
  const btnEmail = document.getElementById('btn-send-email');

  if (nameInput) {
    nameInput.addEventListener('input', () => {
      nameInput.setCustomValidity('');
    });
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (validateRequiredFields()) {
        sendInquiryViaWhatsApp();
      }
    });
  }

  if (btnEmail) {
    btnEmail.addEventListener('click', () => {
      if (validateRequiredFields()) {
        sendInquiryViaEmail();
      }
    });
  }
}

function validateRequiredFields() {
  const nameInput = document.getElementById('quote-name');
  if (!nameInput) return true;

  const trimmed = nameInput.value.trim();
  if (!trimmed) {
    nameInput.value = '';
    nameInput.setCustomValidity('Por favor, ingresá tu nombre o empresa.');
    nameInput.focus();
    nameInput.reportValidity();
    return false;
  }

  nameInput.setCustomValidity('');
  return true;
}

function getFormValues() {
  return {
    name: document.getElementById('quote-name')?.value.trim() || 'Cliente',
    contact: document.getElementById('quote-phone')?.value.trim() || '',
    service: document.getElementById('quote-service')?.value || 'Cartelería Vial',
    message: document.getElementById('quote-message')?.value.trim() || ''
  };
}

function sendInquiryViaWhatsApp() {
  const { name, contact, service, message } = getFormValues();

  let text = `*CONSULTA DESDE LA WEB - RGA VIALIDAD*\n\n`;
  text += `👤 *Nombre / Empresa:* ${name}\n`;
  if (contact) text += `📱 *Contacto:* ${contact}\n`;
  text += `🚧 *Servicio de Interés:* ${service}\n`;
  if (message) text += `📝 *Consulta:* ${message}\n`;
  text += `\n_Hola, te escribo desde la web para solicitar información._`;

  const waUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`;
  window.open(waUrl, '_blank', 'noopener,noreferrer');
}

function sendInquiryViaEmail() {
  const { name, contact, service, message } = getFormValues();

  const subject = `Consulta Web - ${service} (${name})`;
  let body = `Hola equipo de RGA Vialidad,\r\n\r\n`;
  body += `Quisiera solicitar información sobre: ${service}\r\n\r\n`;
  body += `Nombre / Empresa: ${name}\r\n`;
  if (contact) body += `Teléfono / Email de contacto: ${contact}\r\n`;
  if (message) body += `\r\nDetalles de la consulta:\r\n${message}\r\n`;
  body += `\r\nSaludos.`;

  const mailtoUrl = `mailto:${SALES_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = mailtoUrl;

  const feedback = document.getElementById('mail-feedback');
  if (feedback) {
    feedback.classList.remove('hidden');
    if (mailFeedbackTimer) clearTimeout(mailFeedbackTimer);
    mailFeedbackTimer = setTimeout(() => {
      feedback.classList.add('hidden');
      mailFeedbackTimer = null;
    }, 8000);
  }
}
