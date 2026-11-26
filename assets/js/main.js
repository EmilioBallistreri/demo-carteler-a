/**
 * RGA VIALIDAD S.A.S.
 * Script interactivo simplificado
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initWhatsAppForm();
});

// Número oficial de WhatsApp de Gustavo Ramé (0351 - 157 551 905)
const WHATSAPP_PHONE = '5493517551905';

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

function initWhatsAppForm() {
  const form = document.getElementById('whatsapp-quote-form');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      sendQuoteViaWhatsApp();
    });
  }
}

function sendQuoteViaWhatsApp() {
  const name = document.getElementById('quote-name')?.value.trim() || '';
  const phone = document.getElementById('quote-phone')?.value.trim() || '';
  const service = document.getElementById('quote-service')?.value || 'Cartelería Vial';
  const message = document.getElementById('quote-message')?.value.trim() || '';

  let text = `*SOLICITUD DE COTIZACIÓN - RGA VIALIDAD*\n\n`;
  text += `👤 *Nombre:* ${name || 'Cliente'}\n`;
  if (phone) text += `📱 *Teléfono:* ${phone}\n`;
  text += `🚧 *Servicio / Cartel de Interés:* ${service}\n`;
  if (message) text += `📝 *Detalles / Medidas:* ${message}\n`;
  text += `\n_Hola Gustavo, te contacto desde la web para solicitar presupuesto._`;

  const waUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`;
  window.open(waUrl, '_blank');
}
