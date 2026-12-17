```javascript
/* =====================================
   EDUCTIK — FEEDBACK SYSTEM
===================================== */

function initFeedback() {

  const widget = document.getElementById("feedbackWidget");
  const close = document.getElementById("feedbackClose");
  const form = document.getElementById("feedbackForm");
  const messageField = document.getElementById("feedbackMessage");

  let button = document.getElementById("feedbackOpen");

  // Create the button if it does not exist
  if (!button) {
    button = document.createElement("button");
    button.id = "feedbackOpen";
    button.className = "feedback-tab";
    button.type = "button";
    button.textContent = "Feedback";
    button.setAttribute("aria-label", "Donner votre avis");
    document.body.appendChild(button);
  }

  // Check that the widget exists
  if (!widget) {
    console.error("Eductik Feedback: feedbackWidget introuvable.");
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

  button.addEventListener("click", () => {
    widget.classList.contains("active")
      ? closeFeedback()
      : openFeedback();
  });

  if (close) {
    close.addEventListener("click", closeFeedback);
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeFeedback();
  });

  if (form && messageField) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const message = messageField.value.trim();

      if (message.length < 5) {
        alert("Veuillez écrire un message d'au moins 5 caractères.");
        return;
      }

      alert("Le service d'envoi sera configuré prochainement.");
    });
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initFeedback);
} else {
  initFeedback();
}
```
