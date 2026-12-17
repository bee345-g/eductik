/* EDUCTIK — FEEDBACK SIDE DRAWER */

document.addEventListener("DOMContentLoaded", () => {
  const feedbackButton = document.getElementById("feedbackOpen");
  const feedbackWidget = document.getElementById("feedbackWidget");
  const feedbackClose = document.getElementById("feedbackClose");
  const feedbackForm = document.getElementById("feedbackForm");

  if (!feedbackButton || !feedbackWidget || !feedbackClose || !feedbackForm) {
    return;
  }

  function openFeedback() {
    feedbackWidget.classList.add("active");
  }

  function closeFeedback() {
    feedbackWidget.classList.remove("active");
  }

  feedbackButton.addEventListener("click", openFeedback);
  feedbackClose.addEventListener("click", closeFeedback);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeFeedback();
  });

  feedbackForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const messageField = document.getElementById("feedbackMessage");
    const message = messageField.value.trim();

    if (message.length < 5) {
      alert("Veuillez écrire un message d'au moins 5 caractères.");
      return;
    }

    const submitButton = feedbackForm.querySelector(".feedback-submit");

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
