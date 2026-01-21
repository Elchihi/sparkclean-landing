// script.js (stable + mobile menu)
document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.querySelector(".menu-btn");
  const menu = document.querySelector(".menu");

  if (!menuBtn || !menu) return;

  const closeMenu = () => {
    menu.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.textContent = "☰";
  };

  const openMenu = () => {
    menu.classList.add("open");
    menuBtn.setAttribute("aria-expanded", "true");
    menuBtn.textContent = "✕";
  };

  menuBtn.addEventListener("click", () => {
    const isOpen = menu.classList.contains("open");
    isOpen ? closeMenu() : openMenu();
  });

  // close when clicking a link
  menu.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", closeMenu);
  });

  // close when clicking outside
  document.addEventListener("click", (e) => {
    if (!menu.classList.contains("open")) return;
    const clickedInside = menu.contains(e.target) || menuBtn.contains(e.target);
    if (!clickedInside) closeMenu();
  });

  // close when going back to desktop
  window.addEventListener("resize", () => {
    if (window.innerWidth > 900) closeMenu();
  });

  // WhatsApp
  const whatsappBtn = document.getElementById("whatsappBtn");
  if (whatsappBtn) {
    whatsappBtn.addEventListener("click", (e) => {
      e.preventDefault();
      const msg = encodeURIComponent(
        "Hi SparkClean! I’d like to book a cleaning. What are the available slots?",
      );
      const phone = "201000000000"; // حط رقمك هنا
      window.open(`https://wa.me/${phone}?text=${msg}`, "_blank");
    });
  }
});

// Contact form -> WhatsApp
const form = document.getElementById("contactForm");
const note = document.getElementById("formNote");
const quickWA = document.getElementById("quickWA");

const WA_PHONE = "201000000000"; // غيّره لرقمك

function setError(id, msg) {
  const field = document.getElementById(id);
  const box = field?.parentElement?.querySelector(".error");
  if (box) box.textContent = msg || "";
  if (msg) field?.setAttribute("aria-invalid", "true");
  else field?.removeAttribute("aria-invalid");
}

function buildMessage(data) {
  return (
    `Hi SparkClean!%0A` +
    `Name: ${encodeURIComponent(data.name)}%0A` +
    `Phone: ${encodeURIComponent(data.phone)}%0A` +
    `Service: ${encodeURIComponent(data.service)}%0A` +
    (data.date ? `Date: ${encodeURIComponent(data.date)}%0A` : "") +
    `Message: ${encodeURIComponent(data.message)}`
  );
}

function openWhatsApp(message) {
  window.open(`https://wa.me/${WA_PHONE}?text=${message}`, "_blank");
}

if (quickWA) {
  quickWA.addEventListener("click", (e) => {
    e.preventDefault();
    openWhatsApp(
      encodeURIComponent("Hi SparkClean! I’d like to book a cleaning."),
    );
  });
}

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const data = {
      name: form.name.value.trim(),
      phone: form.phone.value.trim(),
      service: form.service.value.trim(),
      date: form.date.value,
      message: form.message.value.trim(),
    };

    // reset errors
    ["name", "phone", "service", "message"].forEach((k) => setError(k, ""));

    let ok = true;

    if (data.name.length < 3) {
      setError("name", "Please enter your full name.");
      ok = false;
    }
    if (!/^\+?\d{10,15}$/.test(data.phone.replace(/\s/g, ""))) {
      setError("phone", "Enter a valid phone number (digits only).");
      ok = false;
    }
    if (!data.service) {
      setError("service", "Please choose a service.");
      ok = false;
    }
    if (data.message.length < 10) {
      setError("message", "Please write a short message.");
      ok = false;
    }

    if (!ok) {
      if (note) note.textContent = "Please fix the highlighted fields.";
      return;
    }

    if (note) note.textContent = "Opening WhatsApp…";
    openWhatsApp(buildMessage(data));
  });
}
// Footer year
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
