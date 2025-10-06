let popup = document.getElementById('popup');

function openpopup() {
  popup.classList.add('open-popup');
}

function closepopup() {
  popup.classList.remove('open-popup');
}

let popup2 = document.getElementById('popup2');

function openpopup2() {
  popup2.classList.add('open-popup2');
}

function closepopup2() {
  popup2.classList.remove('open-popup2');
}
// Simple translations for main site elements
const translations = {
  en: {
    heroTitle: 'Form, Force, Foundra',
    heroDesc: 'Your trusted homie in construction and design',
    heroBtn: 'View Our Services',
    aboutTitle: 'About Us',
    aboutDesc: `At Foundra, we’ve been delivering high-quality building solutions for over 2000000 years. From residential projects to large-scale developments, our team is committed to excellence, innovation, and customer satisfaction.`,
    galleryTitle: 'dino stuff',
    contactTitle: 'Ready to start your project?',
    contactDesc: 'Contact us today and let’s build something amazing together.',
    contactBtn: 'Get in Touch',
    menuHome: 'Home',
    menuServices: 'Services',
    menuContacts: 'Contacts',
    footerTitle: 'Form Force Foundra',
    footerDesc: '&copy; 2025 Foundra. All rights are not reserved.',
    servicesTitle: 'Our Services',
    card1Title: 'Residential Construction',
    card1Desc: 'From dinosaurs to nest these are the projects',
    card2Title: 'Commercial Projects',
    card2Desc: 'Rawring projects',
    card3Title: 'Renovations',
    card3Desc: 'Transforming the past into the present',
  },
  mi: {
    heroTitle: 'Puka, Kaha, Foundra',
    heroDesc: 'Tō hoa pono mō te hanga me te hoahoa',
    heroBtn: 'Tirohia ā mātou ratonga',
    aboutTitle: 'Mō Mātou',
    aboutDesc: `I Foundra, kua roa mātou e tuku ana i ngā otinga hanga kounga tiketike mō ngā tau 2000000 neke atu. Mai i ngā kaupapa noho ki ngā whanaketanga nui, e ū ana tō mātou kapa ki te hiranga, te auaha, me te makona o te kiritaki.`,
    galleryTitle: 'mea mokonui',
    contactTitle: 'Kua rite koe ki te tīmata i tō kaupapa?',
    contactDesc: 'Whakapā mai i tēnei rā kia hanga tahi tātou i tētahi mea whakamīharo.',
    contactBtn: 'Whakapā Mai',
    menuHome: 'Kāinga',
    menuServices: 'Ratonga',
    menuContacts: 'Whakapā',
    footerTitle: 'Puka Kaha Foundra',
    footerDesc: '&copy; 2025 Foundra. Kāore ngā motika katoa i te rāhuitia.',
    servicesTitle: 'Ā matou ratonga',
    card1Title: 'Te Hanganga Rūnanga',
    card1Desc: 'Mai i ngā dinosaura ki te pēpi, ko ēnei ngā kaupapa',
    card2Title: 'Ngā Whakahaere Pākihi',
    card2Desc: 'Ngā kaupapa Rawring',
    card3Title: 'Whakapainga',
    card3Desc: 'Te huri i te mea i mauria mai ki te wāhanga o nāianei',
  },
  es: {
    heroTitle: 'Forma, Fuerza, Foundra',
    heroDesc: 'Tu compañero de confianza en construcción y diseño',
    heroBtn: 'Ver Nuestros Servicios',
    aboutTitle: 'Sobre Nosotros',
    aboutDesc: `En Foundra, hemos estado entregando soluciones de construcción de alta calidad durante más de 2000000 años. Desde proyectos residenciales hasta desarrollos a gran escala, nuestro equipo está comprometido con la excelencia, la innovación y la satisfacción del cliente.`,
    galleryTitle: 'cosas de dinosaurios',
    contactTitle: '¿Listo para comenzar tu proyecto?',
    contactDesc: 'Contáctanos hoy y construyamos algo increíble juntos.',
    contactBtn: 'Contáctanos',
    menuHome: 'Inicio',
    menuServices: 'Servicios',
    menuContacts: 'Contactos',
    footerTitle: 'Forma Fuerza Foundra',
    footerDesc: '&copy; 2025 Foundra. No todos los derechos reservados.'
  }
};

function changeLanguage(lang) {
  const t = translations[lang];
  if (!t) return;

  // Top menu
  const menuLinks = document.querySelectorAll('.topmenu a');
  if (menuLinks.length >= 3) {
    menuLinks[0].textContent = t.menuHome;
    menuLinks[1].textContent = t.menuServices;
    menuLinks[2].textContent = t.menuContacts;
  }

  // Hero section
  const hero = document.querySelector('.hero');
  if (hero) {
    const h1 = hero.querySelector('h1');
    const p = hero.querySelector('p');
    const btn = hero.querySelector('.btn-primary');
    if (h1) h1.textContent = t.heroTitle;
    if (p) p.textContent = t.heroDesc;
    if (btn) btn.textContent = t.heroBtn;
  }

  // About section
  const about = document.getElementById('about');
  if (about) {
    const h2 = about.querySelector('h2');
    const p = about.querySelector('p');
    if (h2) h2.textContent = t.aboutTitle;
    if (p) p.textContent = t.aboutDesc;
  }

  // Gallery section
  const gallery = document.getElementById('gallery');
  if (gallery) {
    const h2 = gallery.querySelector('h2');
    if (h2) h2.textContent = t.galleryTitle;
  }

  // Contact section
  const contacting = document.querySelector('.contacting');
  if (contacting) {
    const h2 = contacting.querySelector('h2');
    const p = contacting.querySelector('p');
    const btn = contacting.querySelector('.btn-primary');
    if (h2) h2.textContent = t.contactTitle;
    if (p) p.textContent = t.contactDesc;
    if (btn) btn.textContent = t.contactBtn;
  }
  const services = document.querySelector('services');
  if (contacting) {
    const h2 = contacting.querySelector('h2');
    const p = contacting.querySelector('p');
    const btn = contacting.querySelector('.btn-primary');
    if (h2) h2.textContent = t.contactTitle;
    if (p) p.textContent = t.contactDesc;
    if (btn) btn.textContent = t.contactBtn;
  }

  // Footer
  const footer = document.querySelector('footer');
  if (footer) {
    const h3 = footer.querySelector('h3');
    const p = footer.querySelector('p');
    if (h3) h3.innerHTML = t.footerTitle;
    if (p) p.innerHTML = t.footerDesc;
  }

  closepopup();
}



