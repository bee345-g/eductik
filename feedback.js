```javascript
document.addEventListener("DOMContentLoaded", function () {

  const openBtn = document.getElementById("feedbackOpen");
  const closeBtn = document.getElementById("feedbackClose");
  const widget = document.getElementById("feedbackWidget");
  const form = document.getElementById("feedbackForm");

  if (!openBtn || !closeBtn || !widget || !form) {
    console.error("EDUCTIK: Un élément Feedback est introuvable.");
    return;
  }

  openBtn.addEventListener("click", function () {
    widget.classList.add("active");
    widget.setAttribute("aria-hidden", "false");
  });

  closeBtn.addEventListener("click", function () {
    widget.classList.remove("active");
    widget.setAttribute("aria-hidden", "true");
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      widget.classList.remove("active");
      widget.setAttribute("aria-hidden", "true");
    }
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const message = document.getElementById("feedbackMessage").value.trim();

    if (message.length < 5) {
      alert("Veuillez écrire un message d'au moins 5 caractères.");
      return;
    }

    alert("Le système d'envoi sera bientôt disponible !");
  });

});
```
