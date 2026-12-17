/* =====================================
   EDUCTIK — FEEDBACK SYSTEM
   Automatic HTML Injection
===================================== */

document.addEventListener("DOMContentLoaded", () => {

  // منع إنشاء الواجهة مرتين
  if (document.getElementById("feedbackWidget")) return;

  // إنشاء الواجهة تلقائياً
  document.body.insertAdjacentHTML("beforeend", `
    
    <button id="feedbackOpen" class="feedback-tab" aria-label="Donner votre avis">
      Feedback
    </button>

    <div class="feedback-overlay" id="feedbackOverlay"></div>

    <aside class="feedback-widget" id="feedbackWidget">

      <div class="feedback-widget-header">
        <h3>Feedback</h3>

        <button
          id="feedbackClose"
          class="feedback-close"
          aria-label="Fermer">
          &times;
        </button>
      </div>

      <p class="feedback-intro">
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
            placeholder="Partagez votre idée ou votre remarque..."
            required
            minlength="5"></textarea>
        </div>

        <button type="submit" class="feedback-submit">
          Envoyer mon retour
        </button>

      </form>

    </aside>
  `);

  const button = document.getElementById("feedbackOpen");
  const widget = document.getElementById("feedbackWidget");
  const close = document.getElementById("feedbackClose");
  const overlay = document.getElementById("feedbackOverlay");
  const form = document.getElementById("feedbackForm");

  function openFeedback() {
    widget.classList.add("active");
    overlay.classList.add("active");
  }

  function closeFeedback() {
    widget.classList.remove("active");
    overlay.classList.remove("active");
  }

  button.addEventListener("click", openFeedback);
  close.addEventListener("click", closeFeedback);
  overlay.addEventListener("click", closeFeedback);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeFeedback();
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const message = document.getElementById("feedbackMessage").value.trim();
    const submitButton = form.querySelector(".feedback-submit");

    if (message.length < 5) {
      alert("Veuillez écrire un message d'au moins 5 caractères.");
      return;
    }

    submitButton.disabled = true;
    submitButton.textContent = "Envoi en cours...";

    try {
      alert("Le service d'envoi doit encore être configuré.");
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = "Envoyer mon retour";
    }
  });

});
