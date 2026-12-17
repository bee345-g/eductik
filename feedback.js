/* EDUCTIK — FEEDBACK */

const feedbackButton = document.getElementById("feedbackOpen");
const feedbackWidget = document.getElementById("feedbackWidget");
const feedbackClose = document.getElementById("feedbackClose");
const feedbackForm = document.getElementById("feedbackForm");

function openFeedback() {
  feedbackWidget.classList.add("active");
}

function closeFeedback() {
  feedbackWidget.classList.remove("active");
}

feedbackButton.addEventListener("click", () => {
  feedbackWidget.classList.toggle("active");
});

feedbackClose.addEventListener("click", closeFeedback);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeFeedback();
});

feedbackForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const type = document.getElementById("feedbackType").value;
  const message = document.getElementById("feedbackMessage").value.trim();

  if (!type || message.length < 5) {
    alert("Veuillez remplir tous les champs.");
    return;
  }

  const submitButton = feedbackForm.querySelector(".feedback-submit");

  submitButton.disabled = true;
  submitButton.textContent = "Envoi en cours...";

  try {
    // L'envoi direct sera connecté au service de réception.
    alert("Le service d'envoi doit encore être configuré.");

  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Envoyer mon avis";
  }
});
