(() => {
  "use strict";

  if (document.getElementById("feedbackWidget")) return;

  const openBtn = document.createElement("button");
  openBtn.type = "button";
  openBtn.className = "feedback-tab";
  openBtn.id = "feedbackOpen";
  openBtn.textContent = "Feedback";
  openBtn.setAttribute("aria-label", "Ouvrir ou fermer le feedback");
  openBtn.setAttribute("aria-expanded", "false");

  const widget = document.createElement("div");
  widget.className = "feedback-widget";
  widget.id = "feedbackWidget";
  widget.setAttribute("aria-hidden", "true");

  widget.innerHTML = `
    <div class="feedback-widget-header">
      <button
        type="button"
        class="feedback-close"
        id="feedbackClose"
        aria-label="Fermer"
      >×</button>
    </div>

    <form id="feedbackForm">
      <div class="feedback-field">
        <label for="feedbackMessage">Votre message</label>

        <textarea
          id="feedbackMessage"
          placeholder="Partagez tes retours ici"
          minlength="5"
          maxlength="2000"
          required
        ></textarea>
      </div>

      <button type="submit" class="feedback-submit">
        Envoi
      </button>
    </form>
  `;

  document.body.append(openBtn, widget);

  const closeBtn = widget.querySelector("#feedbackClose");
  const form = widget.querySelector("#feedbackForm");
  const messageInput = widget.querySelector("#feedbackMessage");

  function openFeedback() {
    widget.classList.add("active");
    widget.setAttribute("aria-hidden", "false");
    openBtn.setAttribute("aria-expanded", "true");
  }

  function closeFeedback() {
    widget.classList.remove("active");
    widget.setAttribute("aria-hidden", "true");
    openBtn.setAttribute("aria-expanded", "false");
  }

  // Cliquer sur Feedback : ouvrir ou fermer
  openBtn.addEventListener("click", () => {
    const isOpen = widget.classList.contains("active");

    if (isOpen) {
      closeFeedback();
    } else {
      openFeedback();
    }
  });

  // Fermer avec X
  closeBtn.addEventListener("click", closeFeedback);

  // Fermer avec Escape
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeFeedback();
    }
  });

  // Envoi temporaire
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const message = messageInput.value.trim();

    if (message.length < 5) {
      alert("Veuillez écrire un message d'au moins 5 caractères.");
      return;
    }

    alert("Merci pour votre retour !");
  });

  console.log("EDUCTIK FEEDBACK : initialisé.");
})();
