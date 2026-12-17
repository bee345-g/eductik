/* =====================================
   EDUCTIK — FEEDBACK SYSTEM
===================================== */

document.addEventListener("DOMContentLoaded", () => {

  // Prevent duplicate initialization
  if (document.getElementById("feedbackWidget")) return;

  // Create Feedback interface
  document.body.insertAdjacentHTML("beforeend", `

    <button
      id="feedbackOpen"
      class="feedback-tab"
      type="button"
      aria-label="Donner votre avis">
      Feedback
    </button>

    <aside
      class="feedback-widget"
      id="feedbackWidget"
      aria-label="Feedback Eductik"
      aria-hidden="true">

      <div class="feedback-widget-header">

        <h3>Votre avis compte !</h3>

        <button
          id="feedbackClose"
          class="feedback-close"
          type="button"
          aria-label="Fermer">
          &times;
        </button>

      </div>

      <p>
        Un retour, un bug, une idée ?
        C'est toi qui fais grandir Eductik !
      </p>

      <form id="feedbackForm">

        <div class="feedback-field">

          <label for="feedbackMessage">
            Votre message
          </label>

          <textarea
            id="feedbackMessage"
            placeholder="Écrivez votre retour ici..."
            minlength="5"
            required></textarea>

        </div>

        <button
          type="submit"
          class="feedback-submit">
          Envoyer mon retour
        </button>

      </form>

    </aside>

  `);

  const button = document.getElementById("feedbackOpen");
  const widget = document.getElementById("feedbackWidget");
  const close = document.getElementById("feedbackClose");
  const form = document.getElementById("feedbackForm");
  const messageField = document.getElementById("feedbackMessage");

  function openFeedback() {
    widget.classList.add("active");
    widget.setAttribute("aria-hidden", "false");
  }

  function closeFeedback() {
    widget.classList.remove("active");
    widget.setAttribute("aria-hidden", "true");
  }

  button.addEventListener("click", () => {
    widget.classList.contains("active")
      ? closeFeedback()
      : openFeedback();
  });

  close.addEventListener("click", closeFeedback);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeFeedback();
  });

  form.addEventListener("submit", async (event) => {

    event.preventDefault();

    const message = messageField.value.trim();
    const submitButton = form.querySelector(".feedback-submit");

    if (message.length < 5) {
      alert("Veuillez écrire un message d'au moins 5 caractères.");
      return;
    }

    submitButton.disabled = true;
    submitButton.textContent = "Envoi en cours...";

    try {

      // Service d'envoi à configurer
      alert("Le service d'envoi doit encore être configuré.");

    } finally {

      submitButton.disabled = false;
      submitButton.textContent = "Envoyer mon retour";

    }

  });

});
