/* =========================================================
   PORTAFOLIO — main.js
   Lógica: navegación por pestañas, resaltado activo al hacer
   scroll, tema claro/oscuro persistente, menú móvil y
   validación del formulario de contacto.
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  initTabNavigation();
  initScrollSpy();
  initThemeToggle();
  initMobileDrawer();
  initContactForm();
  initFooterYear();
});

/* ---------- 1. NAVEGACIÓN POR PESTAÑAS ---------- */
function initTabNavigation() {
  const clickable = document.querySelectorAll("[data-target]");

  clickable.forEach((el) => {
    el.addEventListener("click", () => {
      const targetId = el.getAttribute("data-target");
      const targetSection = document.getElementById(targetId);
      if (!targetSection) return;

      const titlebar = document.querySelector(".titlebar");
      const offset = titlebar ? titlebar.offsetHeight + 8 : 0;
      const top = targetSection.getBoundingClientRect().top + window.scrollY - offset;

      window.scrollTo({ top, behavior: "smooth" });
      setActiveTab(targetId);
      closeDrawer();
    });
  });
}

function setActiveTab(targetId) {
  document.querySelectorAll(".tab").forEach((tab) => {
    tab.classList.toggle("active", tab.getAttribute("data-target") === targetId);
  });
  document.querySelectorAll(".drawer-tab").forEach((tab) => {
    tab.classList.toggle("active", tab.getAttribute("data-target") === targetId);
  });
}

/* ---------- 2. RESALTADO ACTIVO AL HACER SCROLL ---------- */
function initScrollSpy() {
  const sections = document.querySelectorAll("[data-section]");
  if (!("IntersectionObserver" in window) || sections.length === 0) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveTab(entry.target.id);
        }
      });
    },
    { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
  );

  sections.forEach((section) => observer.observe(section));
}

/* ---------- 3. TEMA CLARO / OSCURO ---------- */
function initThemeToggle() {
  const toggle = document.getElementById("theme-toggle");
  const stored = localStorage.getItem("portfolio-theme");

  if (stored) {
    applyTheme(stored);
  }

  if (!toggle) return;

  toggle.addEventListener("click", () => {
    const current = document.body.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem("portfolio-theme", next);
  });
}

function applyTheme(theme) {
  document.body.setAttribute("data-theme", theme);
  const toggle = document.getElementById("theme-toggle");
  if (toggle) {
    toggle.setAttribute("aria-pressed", theme === "light" ? "true" : "false");
  }
}

/* ---------- 4. MENÚ MÓVIL (DRAWER) ---------- */
function initMobileDrawer() {
  const menuToggle = document.getElementById("menu-toggle");
  const drawer = document.getElementById("tab-drawer");
  if (!menuToggle || !drawer) return;

  menuToggle.addEventListener("click", () => {
    const isOpen = drawer.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

function closeDrawer() {
  const drawer = document.getElementById("tab-drawer");
  const menuToggle = document.getElementById("menu-toggle");
  if (drawer) drawer.classList.remove("open");
  if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
}

/* ---------- 5. VALIDACIÓN DEL FORMULARIO DE CONTACTO ---------- */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");
  const successEl = document.getElementById("form-success");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    successEl.textContent = "";

    const nameValid = validateField(nameInput, nameInput.value.trim().length >= 2,
      "Escribe tu nombre completo (mínimo 2 caracteres).");

    const emailValid = validateField(emailInput, EMAIL_REGEX.test(emailInput.value.trim()),
      "Ingresa un correo válido, por ejemplo nombre@dominio.com.");

    const messageValid = validateField(messageInput, messageInput.value.trim().length >= 10,
      "Cuéntame un poco más (mínimo 10 caracteres).");

    if (nameValid && emailValid && messageValid) {
      successEl.textContent = "✓ Mensaje listo para enviar. Conecta este formulario a tu correo o a un servicio como Formspree para recibirlo de verdad.";
      form.reset();
      document.querySelectorAll(".form-group").forEach((g) => g.classList.remove("has-error"));
    }
  });

  [nameInput, emailInput, messageInput].forEach((input) => {
    input.addEventListener("input", () => {
      const group = input.closest(".form-group");
      const errorEl = document.getElementById(`${input.id}-error`);
      if (group) group.classList.remove("has-error");
      if (errorEl) errorEl.textContent = "";
    });
  });
}

function validateField(input, isValid, message) {
  const group = input.closest(".form-group");
  const errorEl = document.getElementById(`${input.id}-error`);

  if (!isValid) {
    if (group) group.classList.add("has-error");
    if (errorEl) errorEl.textContent = message;
    return false;
  }

  if (group) group.classList.remove("has-error");
  if (errorEl) errorEl.textContent = "";
  return true;
}

/* ---------- 6. AÑO DINÁMICO EN EL FOOTER ---------- */
function initFooterYear() {
  const yearEl = document.getElementById("status-year");
  if (!yearEl) return;
  const year = new Date().getFullYear();
  yearEl.textContent = yearEl.textContent.replace(/©\s*\d{4}/, `© ${year}`);
}
