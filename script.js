// Mise à jour automatique de l'année
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Bouton WhatsApp
const whatsappBtn = document.getElementById("whatsapp-btn");
if (whatsappBtn) {
  const phone = "33671674996";
  const text = encodeURIComponent(
    "Bonjour, j'ai découvert votre site et j'aimerais échanger au sujet d'un accompagnement."
  );
  whatsappBtn.href = `https://wa.me/${phone}?text=${text}`;
}

// Intégration Cal.com
if (window.Cal && window.Cal.ns && window.Cal.ns.seance) {
  window.Cal.ns.seance("inline", {
    elementOrSelector: "#my-cal-inline",
    calLink: "livia-barasz",
    layout: "month_view"
  });

  window.Cal.ns.seance("ui", {
    styles: { branding: { brandColor: "#4c787b" } },
    hideEventTypeDetails: false,
    layout: "month_view"
  });
}

// Menu burger (version mobile)
document.addEventListener("DOMContentLoaded", () => {
  const burgerBtn = document.querySelector(".nav-burger");
  const navList = document.getElementById("nav-menu-list");

  if (!burgerBtn || !navList) return;

  function setMenuState(isOpen) {
    burgerBtn.setAttribute("aria-expanded", String(isOpen));
    burgerBtn.setAttribute(
      "aria-label",
      isOpen ? "Fermer le menu" : "Ouvrir le menu"
    );
    navList.classList.toggle("is-open", isOpen);
  }

  burgerBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    const isCurrentlyOpen = burgerBtn.getAttribute("aria-expanded") === "true";
    setMenuState(!isCurrentlyOpen);
  });

  // Fermer le menu après clic sur un lien
  navList.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuState(false));
  });

  // Fermer si clic en dehors du menu
  document.addEventListener("click", (event) => {
    if (
      !navList.contains(event.target) &&
      !burgerBtn.contains(event.target)
    ) {
      setMenuState(false);
    }
  });

  // Fermer avec la touche Échap
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setMenuState(false);
    }
  });
});
