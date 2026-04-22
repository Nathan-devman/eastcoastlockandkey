const navToggle = document.getElementById("navToggle");
const siteNav = document.getElementById("siteNav");
const quoteForm = document.getElementById("quoteForm");
const formMessage = document.getElementById("formMessage");
const languageToggle = document.getElementById("languageToggle");

const slides = document.querySelectorAll(".slide");
const prevSlideBtn = document.getElementById("prevSlide");
const nextSlideBtn = document.getElementById("nextSlide");
const sliderDots = document.getElementById("sliderDots");

let currentSlide = 0;
let currentLanguage = "en";
let autoSlideInterval;

const translations = {
  en: {
    topbarText: "24 Hour Emergency Service Available",
    brandTagline: "Providing peace of mind",
    navAbout: "About",
    navServices: "Services",
    navPortfolio: "Portfolio",
    navReviews: "Reviews",
    navContact: "Contact",
    navQuote: "Get a Quote",
    heroEyebrow: "Get quick & dependable service for all your locksmith needs",
    heroTitle: "Providing peace of mind",
    heroLead: "Family-owned locksmith service for automotive, home, and business needs. Fast response, mobile support, and dependable help when it matters most.",
    heroCall: "Call Now",
    heroServices: "View Services",
    highlightEmergency: "Emergency service",
    highlightMobileTitle: "Mobile",
    highlightMobile: "We come to you",
    highlightLicensedTitle: "Licensed",
    highlightLicensed: "Bonded & insured",
    heroPanelTitle: "Fast locksmith response",
    heroPanelText: "Locked out, dealing with a broken key, or need rekeying or lock repair? East Coast Lock & Key is built around quick, dependable local service.",
    heroList1: "Automotive locksmith service",
    heroList2: "Emergency lockout help",
    heroList3: "Rekey and lock repair",
    heroList4: "Commercial lock work",
    trust1: "Automotive Locksmith",
    trust2: "Residential Locksmith",
    trust3: "Commercial Locksmith",
    trust4: "Emergency Lockout Service",
    aboutEyebrow: "About Us",
    aboutTitle: "Dependable locksmith experts",
    aboutText1: "East Coast Lock & Key is a family owned business focused on complete customer satisfaction. We provide professional service for vehicles, homes, and businesses.",
    aboutText2: "We handle lockouts, car key replacement, rekeying, lock changes, lock repairs, and commercial locksmith work with a strong emphasis on response time and reliability.",
    aboutCardTitle: "Why customers call",
    aboutList1: "Home, vehicle, and business lockouts",
    aboutList2: "Lost or broken car keys",
    aboutList3: "Rekeying and lock changes",
    aboutList4: "Lock and door repairs",
    aboutList5: "Commercial lock service",
    servicesEyebrow: "Services",
    servicesTitle: "Automotive locksmith and more",
    servicesText: "We provide the core locksmith services customers need most, with fast mobile response and clear communication.",
    service1Title: "Emergency Lockout Services",
    service1Text: "Quick, reliable, and on-time response for emergency lockouts.",
    service2Title: "Broken or Jammed Key Extraction",
    service2Text: "Removal of broken or stuck keys from many lock types.",
    service3Title: "Rekey Service",
    service3Text: "Rekey locks so old keys no longer work while preserving good hardware.",
    service4Title: "Lock Repairs & Upgrades",
    service4Text: "Repair-first approach before recommending full replacement.",
    service5Title: "Key Replacements",
    service5Text: "Replacement for lost or broken ignition or car door keys.",
    service6Title: "Transponder Keys & Fobs",
    service6Text: "Chip keys, remote keys, and keyless entry support.",
    service7Title: "Ignition Repair & Replacement",
    service7Text: "Ignition replacement and related vehicle lock work.",
    service8Title: "Vehicle Unlock Service",
    service8Text: "Unlock vehicles when keys are lost, locked inside, or inaccessible.",
    service9Title: "Commercial Locksmith",
    service9Text: "Reliable support for offices, storefronts, and commercial properties.",
    portfolioEyebrow: "Portfolio",
    portfolioTitle: "Recent work and service locations",
    portfolioText: "A mobile-friendly slideshow showing the East Coast Lock & Key service vehicle and example job locations.",
    reviewsEyebrow: "Reviews",
    reviewsTitle: "Happy customers",
    reviewsText: "This section is ready for real customer reviews and testimonials.",
    review1Text: "“Fast response, professional work, and clear communication.”",
    review2Text: "“Showed up quickly and got the job done without hassle.”",
    review3Text: "“Easy to use on mobile and much cleaner than the current layout.”",
    reviewPlaceholder: "Customer Review Placeholder",
    contactEyebrow: "Contact Us",
    contactTitle: "Reach East Coast Lock & Key",
    contactPhoneTitle: "Phone",
    contactHoursTitle: "Hours",
    contactHoursText1: "Open daily with emergency availability.",
    contactHoursText2: "Call for immediate locksmith assistance.",
    contactMessageTitle: "Message",
    contactMessageText: "Fast mobile locksmith service for cars, homes, and businesses.",
    formTitle: "Get a Free Quote",
    formName: "Name",
    formEmail: "Email",
    formPhone: "Phone",
    formService: "Service Needed",
    formOptionDefault: "Select a service",
    formOption1: "Lockout Service",
    formOption2: "Car Key Replacement",
    formOption3: "Rekey Service",
    formOption4: "Lock Repair",
    formOption5: "Commercial Locksmith",
    formDetails: "Project Details",
    formButton: "Send Request",
    footerText: "Copyright © 2025 East Coast Lock & Key - All Rights Reserved.",
    formSuccess: "Thank you, {name}. Your request has been captured. Connect this form to your email handler, CRM, or backend endpoint next."
  },
  es: {
    topbarText: "Servicio de emergencia disponible las 24 horas",
    brandTagline: "Brindando tranquilidad",
    navAbout: "Nosotros",
    navServices: "Servicios",
    navPortfolio: "Portafolio",
    navReviews: "Reseñas",
    navContact: "Contacto",
    navQuote: "Cotización",
    heroEyebrow: "Obtenga servicio rápido y confiable para todas sus necesidades de cerrajería",
    heroTitle: "Brindando tranquilidad",
    heroLead: "Servicio de cerrajería familiar para automóviles, hogares y negocios. Respuesta rápida, servicio móvil y ayuda confiable cuando más importa.",
    heroCall: "Llamar ahora",
    heroServices: "Ver servicios",
    highlightEmergency: "Servicio de emergencia",
    highlightMobileTitle: "Móvil",
    highlightMobile: "Vamos hasta usted",
    highlightLicensedTitle: "Licenciado",
    highlightLicensed: "Asegurado y garantizado",
    heroPanelTitle: "Respuesta rápida de cerrajería",
    heroPanelText: "¿Está fuera de su auto, tiene una llave rota o necesita cambio de llave o reparación de cerradura? East Coast Lock & Key está diseñado para servicio local rápido y confiable.",
    heroList1: "Servicio de cerrajería automotriz",
    heroList2: "Ayuda para aperturas de emergencia",
    heroList3: "Rekey y reparación de cerraduras",
    heroList4: "Trabajo comercial de cerraduras",
    trust1: "Cerrajería automotriz",
    trust2: "Cerrajería residencial",
    trust3: "Cerrajería comercial",
    trust4: "Servicio de apertura de emergencia",
    aboutEyebrow: "Sobre nosotros",
    aboutTitle: "Expertos confiables en cerrajería",
    aboutText1: "East Coast Lock & Key es una empresa familiar enfocada en la satisfacción total del cliente. Brindamos servicio profesional para vehículos, hogares y negocios.",
    aboutText2: "Atendemos aperturas, reemplazo de llaves, rekey, cambios de cerradura, reparaciones y trabajo comercial de cerrajería con fuerte énfasis en rapidez y confiabilidad.",
    aboutCardTitle: "Por qué llaman los clientes",
    aboutList1: "Aperturas de casas, vehículos y negocios",
    aboutList2: "Llaves de auto perdidas o rotas",
    aboutList3: "Rekey y cambios de cerradura",
    aboutList4: "Reparación de cerraduras y puertas",
    aboutList5: "Servicio comercial de cerrajería",
    servicesEyebrow: "Servicios",
    servicesTitle: "Cerrajería automotriz y más",
    servicesText: "Brindamos los servicios de cerrajería más necesarios, con respuesta móvil rápida y comunicación clara.",
    service1Title: "Servicios de apertura de emergencia",
    service1Text: "Respuesta rápida, confiable y puntual para aperturas de emergencia.",
    service2Title: "Extracción de llaves rotas o atoradas",
    service2Text: "Extracción de llaves rotas o atascadas de muchos tipos de cerraduras.",
    service3Title: "Servicio de rekey",
    service3Text: "Reconfiguramos cerraduras para que las llaves antiguas ya no funcionen.",
    service4Title: "Reparación y mejora de cerraduras",
    service4Text: "Primero reparamos antes de recomendar reemplazo total.",
    service5Title: "Reemplazo de llaves",
    service5Text: "Reemplazo de llaves de encendido o puertas de auto perdidas o rotas.",
    service6Title: "Llaves transponder y controles",
    service6Text: "Llaves con chip, controles remotos y soporte para entrada sin llave.",
    service7Title: "Reparación y reemplazo de encendido",
    service7Text: "Reemplazo de ignición y trabajo relacionado de cerraduras automotrices.",
    service8Title: "Servicio de apertura de vehículos",
    service8Text: "Abrimos vehículos cuando las llaves se pierden, quedan dentro o son inaccesibles.",
    service9Title: "Cerrajería comercial",
    service9Text: "Soporte confiable para oficinas, tiendas y propiedades comerciales.",
    portfolioEyebrow: "Portafolio",
    portfolioTitle: "Trabajos recientes y ubicaciones de servicio",
    portfolioText: "Una presentación móvil que muestra el vehículo de servicio de East Coast Lock & Key y ubicaciones de trabajo.",
    reviewsEyebrow: "Reseñas",
    reviewsTitle: "Clientes satisfechos",
    reviewsText: "Esta sección está lista para reseñas y testimonios reales.",
    review1Text: "“Respuesta rápida, trabajo profesional y comunicación clara.”",
    review2Text: "“Llegaron rápido y resolvieron el problema sin complicaciones.”",
    review3Text: "“Muy fácil de usar en móvil y mucho más limpio que el diseño actual.”",
    reviewPlaceholder: "Espacio para reseña de cliente",
    contactEyebrow: "Contáctenos",
    contactTitle: "Comuníquese con East Coast Lock & Key",
    contactPhoneTitle: "Teléfono",
    contactHoursTitle: "Horario",
    contactHoursText1: "Abierto todos los días con disponibilidad de emergencia.",
    contactHoursText2: "Llame para asistencia inmediata de cerrajería.",
    contactMessageTitle: "Mensaje",
    contactMessageText: "Servicio móvil rápido de cerrajería para autos, hogares y negocios.",
    formTitle: "Solicite una cotización gratis",
    formName: "Nombre",
    formEmail: "Correo electrónico",
    formPhone: "Teléfono",
    formService: "Servicio requerido",
    formOptionDefault: "Seleccione un servicio",
    formOption1: "Servicio de apertura",
    formOption2: "Reemplazo de llave de auto",
    formOption3: "Servicio de rekey",
    formOption4: "Reparación de cerradura",
    formOption5: "Cerrajería comercial",
    formDetails: "Detalles del proyecto",
    formButton: "Enviar solicitud",
    footerText: "Copyright © 2025 East Coast Lock & Key - Todos los derechos reservados.",
    formSuccess: "Gracias, {name}. Su solicitud ha sido registrada. Ahora conecte este formulario a su correo, CRM o endpoint del backend."
  }
};

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

function buildDots() {
  sliderDots.innerHTML = "";

  slides.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.className = "slider-dot";
    dot.type = "button";
    dot.setAttribute("aria-label", `Go to slide ${index + 1}`);

    if (index === currentSlide) {
      dot.classList.add("active");
    }

    dot.addEventListener("click", () => {
      showSlide(index);
      resetAutoSlide();
    });

    sliderDots.appendChild(dot);
  });
}

function showSlide(index) {
  slides.forEach((slide) => slide.classList.remove("active"));

  const dots = document.querySelectorAll(".slider-dot");
  dots.forEach((dot) => dot.classList.remove("active"));

  currentSlide = (index + slides.length) % slides.length;

  slides[currentSlide].classList.add("active");

  if (dots[currentSlide]) {
    dots[currentSlide].classList.add("active");
  }
}

function nextSlide() {
  showSlide(currentSlide + 1);
}

function prevSlide() {
  showSlide(currentSlide - 1);
}

function startAutoSlide() {
  autoSlideInterval = setInterval(() => {
    nextSlide();
  }, 5000);
}

function resetAutoSlide() {
  clearInterval(autoSlideInterval);
  startAutoSlide();
}

if (slides.length && prevSlideBtn && nextSlideBtn && sliderDots) {
  buildDots();
  showSlide(0);

  nextSlideBtn.addEventListener("click", () => {
    nextSlide();
    resetAutoSlide();
  });

  prevSlideBtn.addEventListener("click", () => {
    prevSlide();
    resetAutoSlide();
  });

  startAutoSlide();
}

function applyTranslations(language) {
  document.documentElement.lang = language;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    const translation = translations[language][key];

    if (translation) {
      element.textContent = translation;
    }
  });

  const options = document.querySelectorAll("#service option");
  const optionKeys = [
    "formOptionDefault",
    "formOption1",
    "formOption2",
    "formOption3",
    "formOption4",
    "formOption5"
  ];

  options.forEach((option, index) => {
    const key = optionKeys[index];
    if (translations[language][key]) {
      option.textContent = translations[language][key];
    }
  });

  languageToggle.textContent = language === "en" ? "Español" : "English";
  localStorage.setItem("siteLanguage", language);
}

if (languageToggle) {
  languageToggle.addEventListener("click", () => {
    currentLanguage = currentLanguage === "en" ? "es" : "en";
    applyTranslations(currentLanguage);
  });
}

if (quoteForm) {
  quoteForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const template = translations[currentLanguage].formSuccess;
    const message = template.replace("{name}", name || "");

    formMessage.textContent = message;
    quoteForm.reset();
  });
}

const savedLanguage = localStorage.getItem("siteLanguage");
if (savedLanguage && translations[savedLanguage]) {
  currentLanguage = savedLanguage;
}
applyTranslations(currentLanguage);