/**
 * RGA VIALIDAD S.A.S.
 * Script interactivo para navegación, selección de servicios y consultas por WhatsApp o Mail
 */

document.addEventListener('DOMContentLoaded', () => {
  initIcons();
  initNavbar();
  initServiceQuickSelect();
  initContactForm();
});

// Contacto oficial RGA Vialidad
const WHATSAPP_PHONE = '5493517551905';
const SALES_EMAIL = 'ventas@rgavialidad.com.ar';

let mailFeedbackTimer = null;

function initIcons() {
  if (typeof window.lucide !== 'undefined' && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

function initNavbar() {
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!menuToggle || !mobileMenu) return;

  const setMenuState = (isOpen) => {
    mobileMenu.classList.toggle('hidden', !isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  };

  menuToggle.addEventListener('click', () => {
    const isCurrentlyOpen = !mobileMenu.classList.contains('hidden');
    setMenuState(!isCurrentlyOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => setMenuState(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !mobileMenu.classList.contains('hidden')) {
      setMenuState(false);
      menuToggle.focus();
    }
  });
}

function initServiceQuickSelect() {
  const links = document.querySelectorAll('.service-consult-link');
  const serviceSelect = document.getElementById('quote-service');

  links.forEach((link) => {
    link.addEventListener('click', () => {
      const targetService = link.getAttribute('data-select-service');
      if (serviceSelect && targetService) {
        serviceSelect.value = targetService;
      }
    });
  });
}

function initContactForm() {
  const form = document.getElementById('contact-inquiry-form');
  const nameInput = document.getElementById('quote-name');
  const btnWhatsapp = document.getElementById('btn-send-whatsapp');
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

  if (btnWhatsapp) {
    btnWhatsapp.addEventListener('click', () => {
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
