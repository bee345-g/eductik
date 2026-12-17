```javascript
// ========================================
// EDUCTIK — Feedback Widget + Supabase
// ========================================

document.addEventListener("DOMContentLoaded", () => {

    const SUPABASE_URL = "https://gxztteylmztlxikhrhwo.supabase.co";

    const SUPABASE_KEY = "sb_publishable_sDtCL2dhLqT8iZzAkhjegg_K2p7Kz_d";

    // Feedback button
    const tab = document.createElement("button");
    tab.className = "feedback-tab";
    tab.type = "button";
    tab.textContent = "Feedback";
    tab.setAttribute("aria-label", "Donner votre avis");

    // Feedback popup
    const widget = document.createElement("div");
    widget.className = "feedback-widget";
    widget.style.display = "none";

    widget.innerHTML = `
        <div class="feedback-header">
            <button type="button" class="feedback-close" aria-label="Fermer">×</button>
        </div>

        <div class="feedback-content">
            <p class="feedback-intro">
                Un retour, un bug, une idée ? C'est toi qui fais grandir eductik.
            </p>

            <form class="feedback-form">
                <label for="feedback-message">Votre message</label>

                <textarea
                    id="feedback-message"
                    name="message"
                    placeholder="Partagez tes retours ici"
                    minlength="5"
                    required
                ></textarea>

                <button type="submit" class="feedback-submit">
                    Envoi
                </button>

                <p class="feedback-status" role="status" aria-live="polite"></p>
            </form>
        </div>
    `;

    document.body.appendChild(tab);
    document.body.appendChild(widget);

    const closeBtn = widget.querySelector(".feedback-close");
    const form = widget.querySelector(".feedback-form");
    const textarea = widget.querySelector("#feedback-message");
    const submitBtn = widget.querySelector(".feedback-submit");
    const status = widget.querySelector(".feedback-status");

    // Open / close popup
    function toggleWidget() {
        const isOpen = widget.style.display === "block";

        widget.style.display = isOpen ? "none" : "block";

        if (!isOpen) {
            textarea.focus();
        }
    }

    tab.addEventListener("click", toggleWidget);

    closeBtn.addEventListener("click", () => {
        widget.style.display = "none";
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            widget.style.display = "none";
        }
    });

    // Submit feedback to Supabase
    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        const message = textarea.value.trim();

        if (message.length < 5) {
            status.textContent = "Votre message doit contenir au moins 5 caractères.";
            status.style.color = "#c0392b";
            return;
        }

        submitBtn.disabled = true;
        submitBtn.textContent = "Envoi...";
        status.textContent = "";

        try {
            const response = await fetch(
                `${SUPABASE_URL}/rest/v1/feedback`,
                {
                    method: "POST",
                    headers: {
                        "apikey": SUPABASE_KEY,
                        "Authorization": `Bearer ${SUPABASE_KEY}`,
                        "Content-Type": "application/json",
                        "Prefer": "return=minimal"
                    },
                    body: JSON.stringify({
                        message: message,
                        page_url: window.location.href
                    })
                }
            );

            if (!response.ok) {
                const error = await response.json().catch(() => ({}));
                throw new Error(error.message || "Erreur lors de l'envoi.");
            }

            status.textContent = "Merci ! Votre retour a bien été envoyé.";
            status.style.color = "#16834a";

            textarea.value = "";

            setTimeout(() => {
                widget.style.display = "none";
                status.textContent = "";
            }, 2500);

        } catch (error) {
            console.error("Eductik Feedback Error:", error);

            status.textContent =
                "Une erreur est survenue. Veuillez réessayer.";
            status.style.color = "#c0392b";

        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = "Envoi";
        }
    });

});
```
