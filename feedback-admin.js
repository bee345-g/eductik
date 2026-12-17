/* ==========================================
   EDUCTIK — FEEDBACK ADMIN DASHBOARD
========================================== */

const SUPABASE_URL = "https://gxztteylmztlxikhrhwo.supabase.co";

const SUPABASE_KEY = "sb_publishable_sDtCL2dhLqT8iZzAkhjegg_K2p7Kz_d";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

/* ELEMENTS */

const statusMessage = document.getElementById("statusMessage");
const dashboard = document.getElementById("dashboard");
const loginRequired = document.getElementById("loginRequired");
const feedbackList = document.getElementById("feedbackList");

const totalCount = document.getElementById("totalCount");
const unreadCount = document.getElementById("unreadCount");
const readCount = document.getElementById("readCount");

const refreshBtn = document.getElementById("refreshBtn");
const logoutBtn = document.getElementById("logoutBtn");

const filterButtons = document.querySelectorAll(".filter-btn");

let feedbackData = [];
let currentFilter = "all";


/* ==========================================
   STATUS MESSAGE
========================================== */

function showStatus(message, type = "") {

    statusMessage.textContent = message;
    statusMessage.className = "status-message";

    if (type) {
        statusMessage.classList.add(type);
    }

}


/* ==========================================
   INITIALIZATION
========================================== */

async function initializeDashboard() {

    try {

        showStatus("Vérification de votre connexion...");

        const { data, error } = await supabaseClient.auth.getSession();

        if (error) {
            throw error;
        }

        const session = data.session;

        if (!session) {

            statusMessage.hidden = true;
            dashboard.hidden = true;
            loginRequired.hidden = false;

            return;
        }

        showStatus("Vérification des autorisations administrateur...");

        const { data: admin, error: adminError } = await supabaseClient
            .from("admin_users")
            .select("user_id")
            .eq("user_id", session.user.id)
            .maybeSingle();

        if (adminError) {
            throw adminError;
        }

        if (!admin) {

            showStatus(
                "Accès refusé : votre compte ne possède pas les autorisations administrateur.",
                "error"
            );

            await supabaseClient.auth.signOut();

            return;
        }

        statusMessage.hidden = true;
        loginRequired.hidden = true;
        dashboard.hidden = false;
        logoutBtn.hidden = false;

        await loadFeedback();

    } catch (error) {

        console.error("Dashboard error:", error);

        showStatus(
            "Une erreur est survenue : " + error.message,
            "error"
        );

    }

}


/* ==========================================
   LOAD FEEDBACK
========================================== */

async function loadFeedback() {

    feedbackList.innerHTML = `
        <div class="empty-state">
            <span>⏳</span>
            <p>Chargement des messages...</p>
        </div>
    `;

    refreshBtn.disabled = true;

    try {

        const { data, error } = await supabaseClient
            .from("feedback")
            .select("*")
            .order("created_at", { ascending: false });

        if (error) {
            throw error;
        }

        feedbackData = data || [];

        updateStatistics();
        renderFeedback();

    } catch (error) {

        console.error("Feedback loading error:", error);

        feedbackList.innerHTML = "";

        showStatus(
            "Impossible de charger les messages : " + error.message,
            "error"
        );

    } finally {

        refreshBtn.disabled = false;

    }

}


/* ==========================================
   UPDATE STATISTICS
========================================== */

function updateStatistics() {

    const total = feedbackData.length;

    const unread = feedbackData.filter(
        item => item.is_read !== true
    ).length;

    const read = total - unread;

    totalCount.textContent = total;
    unreadCount.textContent = unread;
    readCount.textContent = read;

}


/* ==========================================
   FORMAT DATE
========================================== */

function formatDate(date) {

    if (!date) {
        return "Date inconnue";
    }

    return new Date(date).toLocaleString("fr-FR", {
        day: "2-digit",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });

}


/* ==========================================
   RENDER FEEDBACK
========================================== */

function renderFeedback() {

    let messages = [...feedbackData];

    if (currentFilter === "unread") {

        messages = messages.filter(
            item => item.is_read !== true
        );

    } else if (currentFilter === "read") {

        messages = messages.filter(
            item => item.is_read === true
        );

    }

    feedbackList.innerHTML = "";

    if (messages.length === 0) {

        const empty = document.createElement("div");
        empty.className = "empty-state";

        const icon = document.createElement("span");
        icon.textContent = "📭";

        const title = document.createElement("h3");
        title.textContent = "Aucun message";

        const description = document.createElement("p");
        description.textContent = "Aucun retour ne correspond à ce filtre.";

        empty.append(icon, title, description);
        feedbackList.appendChild(empty);

        return;
    }

    messages.forEach(item => {

        const card = document.createElement("article");

        card.className = "feedback-card";

        if (item.is_read !== true) {
            card.classList.add("unread");
        }

        /* TOP */

        const top = document.createElement("div");
        top.className = "feedback-card-top";

        const date = document.createElement("span");
        date.className = "feedback-date";
        date.textContent = formatDate(item.created_at);

        const badge = document.createElement("span");
        badge.className = "feedback-status";

        if (item.is_read === true) {

            badge.textContent = "LU";
            badge.classList.add("read");

        } else {

            badge.textContent = "NON LU";

        }

        top.append(date, badge);

        /* MESSAGE */

        const message = document.createElement("p");
        message.className = "feedback-message";
        message.textContent = item.message || "";

        /* PAGE URL */

        let pageLink = null;

        if (item.page_url) {

            pageLink = document.createElement("a");

            pageLink.className = "feedback-page";
            pageLink.textContent = "Page concernée : " + item.page_url;

            try {

                const parsedUrl = new URL(item.page_url);

                if (parsedUrl.protocol === "https:" || parsedUrl.protocol === "http:") {

                    pageLink.href = parsedUrl.href;
                    pageLink.target = "_blank";
                    pageLink.rel = "noopener noreferrer";

                } else {

                    pageLink.removeAttribute("href");

                }

            } catch {

                pageLink.removeAttribute("href");

            }

        }

        /* ACTIONS */

        const actions = document.createElement("div");
        actions.className = "feedback-actions";

        const toggleButton = document.createElement("button");

        toggleButton.className = "action-btn";

        if (item.is_read === true) {

            toggleButton.textContent = "Marquer non lu";
            toggleButton.classList.add("unread-btn");

        } else {

            toggleButton.textContent = "✓ Marquer comme lu";
            toggleButton.classList.add("read-btn");

        }

        toggleButton.addEventListener("click", () => {
            toggleReadStatus(item.id, item.is_read);
        });

        const deleteButton = document.createElement("button");

        deleteButton.className = "action-btn delete-btn";
        deleteButton.textContent = "Supprimer";

        deleteButton.addEventListener("click", () => {
            deleteFeedback(item.id);
        });

        actions.append(toggleButton, deleteButton);

        card.append(top, message);

        if (pageLink) {
            card.appendChild(pageLink);
        }

        card.appendChild(actions);

        feedbackList.appendChild(card);

    });

}


/* ==========================================
   TOGGLE READ STATUS
========================================== */

async function toggleReadStatus(id, currentStatus) {

    try {

        const newStatus = currentStatus !== true;

        const { error } = await supabaseClient
            .from("feedback")
            .update({ is_read: newStatus })
            .eq("id", id);

        if (error) {
            throw error;
        }

        const item = feedbackData.find(
            feedback => feedback.id === id
        );

        if (item) {
            item.is_read = newStatus;
        }

        updateStatistics();
        renderFeedback();

    } catch (error) {

        console.error("Update error:", error);

        alert("Impossible de modifier le statut : " + error.message);

    }

}


/* ==========================================
   DELETE FEEDBACK
========================================== */

async function deleteFeedback(id) {

    const confirmation = confirm(
        "Voulez-vous vraiment supprimer ce message ? Cette action est irréversible."
    );

    if (!confirmation) {
        return;
    }

    try {

        const { error } = await supabaseClient
            .from("feedback")
            .delete()
            .eq("id", id);

        if (error) {
            throw error;
        }

        feedbackData = feedbackData.filter(
            item => item.id !== id
        );

        updateStatistics();
        renderFeedback();

    } catch (error) {

        console.error("Delete error:", error);

        alert("Impossible de supprimer le message : " + error.message);

    }

}


/* ==========================================
   FILTER BUTTONS
========================================== */

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        renderFeedback();

    });

});


/* ==========================================
   REFRESH
========================================== */

refreshBtn.addEventListener("click", loadFeedback);


/* ==========================================
   LOGOUT
========================================== */

logoutBtn.addEventListener("click", async () => {

    const confirmation = confirm(
        "Voulez-vous vous déconnecter de votre espace administrateur ?"
    );

    if (!confirmation) {
        return;
    }

    const { error } = await supabaseClient.auth.signOut();

    if (error) {

        alert("Erreur lors de la déconnexion : " + error.message);

        return;
    }

    window.location.href = "admin.html";

});


/* ==========================================
   START
========================================== */

initializeDashboard();
