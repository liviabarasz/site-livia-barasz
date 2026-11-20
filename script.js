// Mise à jour automatique de l'année
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Bouton WhatsApp
const whatsappBtn = document.getElementById("whatsapp-btn");
if (whatsappBtn) {
  const phone = "33781688687";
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