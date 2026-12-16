/**
 * RGA VIALIDAD S.A.S.
 * Script interactivo para navegación, selección de servicios y consultas por WhatsApp o Mail
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initServiceQuickSelect();
  initContactForm();
});

// Contacto oficial RGA Vialidad
const WHATSAPP_PHONE = '5493517551905';
const SALES_EMAIL = 'ventas@rgavialidad.com.ar';

function initNavbar() {
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    });
  }
}

function initServiceQuickSelect() {
  const links = document.querySelectorAll('.service-consult-link');
  const serviceSelect = document.getElementById('quote-service');

  links.forEach(link => {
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
  const btnWhatsapp = document.getElementById('btn-send-whatsapp');
  const btnEmail = document.getElementById('btn-send-email');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      sendInquiryViaWhatsApp();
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
  if (nameInput && !nameInput.value.trim()) {
    nameInput.focus();
    nameInput.reportValidity();
    return false;
  }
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
  window.open(waUrl, '_blank');
}

function sendInquiryViaEmail() {
  const { name, contact, service, message } = getFormValues();

  const subject = `Consulta Web - ${service} (${name})`;
  let body = `Hola equipo de RGA Vialidad,\n\n`;
  body += `Quisiera solicitar información sobre: ${service}\n\n`;
  body += `Nombre / Empresa: ${name}\n`;
  if (contact) body += `Teléfono / Email de contacto: ${contact}\n`;
  if (message) body += `\nDetalles de la consulta:\n${message}\n`;
  body += `\nSaludos.`;

  const mailtoUrl = `mailto:${SALES_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = mailtoUrl;

  const feedback = document.getElementById('mail-feedback');
  if (feedback) {
    feedback.classList.remove('hidden');
    setTimeout(() => {
      feedback.classList.add('hidden');
    }, 8000);
  }
}
