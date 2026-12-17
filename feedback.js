(() => {
  "use strict";

  const openBtn = document.getElementById("feedbackOpen");
  const closeBtn = document.getElementById("feedbackClose");
  const widget = document.getElementById("feedbackWidget");
  const form = document.getElementById("feedbackForm");
  const messageInput = document.getElementById("feedbackMessage");

  if (!openBtn || !closeBtn || !widget || !form || !messageInput) {
    console.error("EDUCTIK FEEDBACK : élément introuvable.");
    return;
  }

  function openFeedback() {
    widget.classList.add("active");
    widget.setAttribute("aria-hidden", "false");
  }

  function closeFeedback() {
    widget.classList.remove("active");
    widget.setAttribute("aria-hidden", "true");
  }

  openBtn.addEventListener("click", openFeedback);
  closeBtn.addEventListener("click", closeFeedback);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeFeedback();
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const message = messageInput.value.trim();

    if (message.length < 5) {
      alert("Veuillez écrire un message d'au moins 5 caractères.");
      return;
    }

    alert("Le système d'envoi sera bientôt disponible !");
  });

  console.log("EDUCTIK FEEDBACK : initialisé avec succès.");
})();
