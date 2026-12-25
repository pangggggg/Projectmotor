const alerts = [
    {
        id: 1,
        title: "Elevated vibration",
        motor: "MTR-01",
        status: "open",
        measured: "0.34 g",
        limit: "0.30 g",
        time: "12:28",
        acknowledgedBy: "—"
    },

    {
        id: 2,
        title: "Current above warning limit",
        motor: "MTR-01",
        status: "acknowledged",
        measured: "6.20 A",
        limit: "6.00 A",
        time: "11:48",
        acknowledgedBy: "Administrator"
    },
    {
        id: 3,
        title: "Speed returned to range",
        motor: "MTR-01",
        status: "resolved",
        measured: "1482 rpm",
        limit: "1500 rpm (rated)",
        time: "09:10",
        acknowledgedBy: "Administrator"
    }
];

let currentFilter = "all";
let selectedAlert = 1;

const statusNames = {
    open: "Open",
    acknowledged: "Acknowledged",
    resolved: "Resolved"
};

function updateSummary() {

    const open = alerts.filter(a => a.status === "open").length;

    const acknowledged = alerts.filter(
        a => a.status === "acknowledged"
    ).length;

    const resolved = alerts.filter(
        a => a.status === "resolved"
    ).length;

    document.getElementById("openCount").textContent = open;

    document.getElementById("acknowledgedCount")
        .textContent = acknowledged;

    document.getElementById("resolvedCount")
        .textContent = resolved;

    document.querySelector('[data-filter="open"]')
        .textContent = `Open · ${open}`;

    document.querySelector('[data-filter="acknowledged"]')
        .textContent = `Acknowledged · ${acknowledged}`;

    document.querySelector('[data-filter="resolved"]')
        .textContent = `Resolved · ${resolved}`;
}

function renderAlerts() {

    const alertList = document.getElementById("alertList");

    const filteredAlerts = alerts.filter(alert =>
        currentFilter === "all" ||
        alert.status === currentFilter
    );

    if (!filteredAlerts.some(alert => alert.id === selectedAlert)) {
        selectedAlert = filteredAlerts[0]?.id ?? null;
    }

    alertList.innerHTML = "";

    filteredAlerts.forEach(alert => {

        const item = document.createElement("div");

        item.className = "alert-item";

        if (alert.id === selectedAlert) {
            item.classList.add("selected");
        }

        item.innerHTML = `
            <div>
                <h4>${alert.title}</h4>
                <p>${alert.motor} · Threshold alert · ${alert.time}</p>
            </div>

            <span class="alert-${alert.status}">
                ${statusNames[alert.status]}
            </span>
        `;

        item.addEventListener("click", function () {
            selectedAlert = alert.id;
            renderAlerts();
        });

        alertList.appendChild(item);

    });

    if (filteredAlerts.length === 0) {
        alertList.textContent = "No alerts found.";
    }

    renderAlertDetail();
}

function renderAlertDetail() {

    const alert = alerts.find(a => a.id === selectedAlert);

    const detail = document.getElementById("alertDetail");

    if (!alert) {
        detail.innerHTML = "<p>No alert selected.</p>";
        return;
    }

    detail.innerHTML = `
        <span class="alert-${alert.status}">
            ${statusNames[alert.status]}
        </span>

        <h2>${alert.title}</h2>

        <p>${alert.motor} · Lab bench A</p>

        <div class="alert-detail-row">
            <span>Measured value</span>
            <strong>${alert.measured}</strong>
        </div>

        <div class="alert-detail-row">
            <span>Reference limit</span>
            <strong>${alert.limit}</strong>
        </div>

        <div class="alert-detail-row">
            <span>Source</span>
            <strong>Threshold rule</strong>
        </div>

        <div class="alert-detail-row">
            <span>Triggered</span>
            <strong>23 Dec, ${alert.time}</strong>
        </div>

        <div class="alert-detail-row">
            <span>Acknowledged by</span>
            <strong>${alert.acknowledgedBy}</strong>
        </div>

        <p class="alert-note">
            ${alert.status === "open"
            ? "Review the motor signals before acknowledging this alert."
            : "This alert has been reviewed or resolved."}
        </p>

        <div class="alert-actions">

            ${alert.status === "open" ? `
                <button id="acknowledgeButton">
                    Acknowledge
                </button>
            ` : ""}

            <a href="${alert.id === 1 ? "analysis.html" : "historical.html"}"
               class="review-button">
                ${alert.id === 1 ? "View analysis" : "View sensor history"}
            </a>

        </div>
    `;

    const button = document.getElementById("acknowledgeButton");

    if (button) {
        button.addEventListener("click", acknowledgeAlert);
    }
}

function acknowledgeAlert() {

    const alert = alerts.find(a => a.id === selectedAlert);

    if (!alert || alert.status !== "open") {
        return;
    }

    alert.status = "acknowledged";
    alert.acknowledgedBy = "Administrator";

    updateSummary();
    renderAlerts();
}

const filterButtons = document.querySelectorAll(".alert-filter");

filterButtons.forEach(button => {

    button.addEventListener("click", function () {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        renderAlerts();

    });

});

updateSummary();
renderAlerts();

