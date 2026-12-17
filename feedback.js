(() => {
  "use strict";

  // Éviter la création de plusieurs fenêtres
  if (document.getElementById("feedbackWidget")) return;

  // =====================================
  // BOUTON FEEDBACK
  // =====================================

  const openBtn = document.createElement("button");

  openBtn.type = "button";
  openBtn.className = "feedback-tab";
  openBtn.id = "feedbackOpen";
  openBtn.textContent = "Feedback";
  openBtn.setAttribute("aria-label", "Donner votre avis");

  // =====================================
  // FENÊTRE FEEDBACK
  // =====================================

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

        <textarea
          id="feedbackMessage"
          placeholder="Partagez tes retours ici..."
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

  // =====================================
  // AJOUT À LA PAGE
  // =====================================

  document.body.appendChild(openBtn);
  document.body.appendChild(widget);

  // Récupération des éléments
  const closeBtn = widget.querySelector("#feedbackClose");
  const form = widget.querySelector("#feedbackForm");
  const messageInput = widget.querySelector("#feedbackMessage");
  const submitBtn = form.querySelector(".feedback-submit");

  // =====================================
  // OUVERTURE
  // =====================================

  function openFeedback() {
    widget.classList.add("active");
    widget.setAttribute("aria-hidden", "false");
  }

  // =====================================
  // FERMETURE
  // =====================================

  function closeFeedback() {
    widget.classList.remove("active");
    widget.setAttribute("aria-hidden", "true");
  }

  openBtn.addEventListener("click", openFeedback);

  closeBtn.addEventListener("click", closeFeedback);

  // Fermer avec Échap
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeFeedback();
    }
  });

  // =====================================
  // ENVOI DU MESSAGE
  // =====================================

  form.addEventListener("submit", (event) => {

    event.preventDefault();

    const message = messageInput.value.trim();

    if (message.length < 5) {
      alert("Veuillez écrire un message d'au moins 5 caractères.");
      return;
    }

    // Connexion Supabase à intégrer
    alert("Le système d'envoi sera bientôt disponible !");

  });

  console.log("EDUCTIK FEEDBACK : initialisé avec succès.");

})();
