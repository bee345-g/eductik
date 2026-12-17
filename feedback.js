(() => {
  "use strict";

  // منع إنشاء النافذة مرتين
  if (document.getElementById("feedbackWidget")) return;

  // إنشاء زر Feedback
  const openBtn = document.createElement("button");
  openBtn.type = "button";
  openBtn.className = "feedback-tab";
  openBtn.id = "feedbackOpen";
  openBtn.textContent = "Feedback";
  openBtn.setAttribute("aria-label", "Donner votre avis");

  // إنشاء النافذة
  const widget = document.createElement("div");
  widget.className = "feedback-widget";
  widget.id = "feedbackWidget";
  widget.setAttribute("aria-hidden", "true");

  widget.innerHTML = `
    <div class="feedback-widget-header">
      <h3>Votre avis compte !</h3>
      <button
        type="button"
        class="feedback-close"
        id="feedbackClose"
        aria-label="Fermer"
      >×</button>
    </div>

    <p>
      Un retour, un bug, une idée ?
      C'est toi qui fais grandir Eductik !
    </p>

    <form id="feedbackForm">
      <div class="feedback-field">
        <label for="feedbackMessage">Votre message</label>

        <textarea
          id="feedbackMessage"
          placeholder="Écrivez votre message..."
          minlength="5"
          maxlength="2000"
          required
        ></textarea>
      </div>

      <button type="submit" class="feedback-submit">
        Envoyer mon retour →
      </button>
    </form>
  `;

  // Ajouter les éléments à la page
  document.body.appendChild(openBtn);
  document.body.appendChild(widget);

  const closeBtn = document.getElementById("feedbackClose");
  const form = document.getElementById("feedbackForm");
  const messageInput = document.getElementById("feedbackMessage");

  // Ouvrir
  function openFeedback() {
    widget.classList.add("active");
    widget.setAttribute("aria-hidden", "false");
  }

  // Fermer
  function closeFeedback() {
    widget.classList.remove("active");
    widget.setAttribute("aria-hidden", "true");
  }

  openBtn.addEventListener("click", openFeedback);
  closeBtn.addEventListener("click", closeFeedback);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeFeedback();
    }
  });

  // Envoi temporaire : connexion Supabase à ajouter ensuite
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
