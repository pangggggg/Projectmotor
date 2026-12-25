function createChart(id, label, values, color) {

    return new Chart(document.getElementById(id), {

        type: "line",

        data: {
            labels: ["10:00", "10:10", "10:20", "10:30"],

            datasets: [{
                label: label,
                data: values,
                borderColor: color,
                backgroundColor: color + "15",
                borderWidth: 2,
                tension: 0,
                pointRadius: 0,
                fill: true
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                x: {
                    grid: {
                        display: false
                    }
                },
                y: {
                    grid: {
                        color: "#e2e8f0"
                    },
                    ticks: {
                        maxTicksLimit: 4
                    }
                }
            }
        }
    });
}

const currentChart = createChart(
    "currentChart",
    "Current (A)",
    [4.65, 4.92, 4.74, 4.82],
    "#087f8c"
);

const speedChart = createChart(
    "speedChart",
    "Speed (rpm)",
    [1475, 1485, 1489, 1482],
    "#2563eb"
);

const vibrationChart = createChart(
    "vibrationChart",
    "Vibration (g)",
    [0.10, 0.14, 0.11, 0.12],
    "#ea580c"
);

let isRunning = false;
let timer = null;

const previewButton = document.getElementById("previewButton");
const previewStatus = document.getElementById("previewStatus");

// Update Chart

function updateChart(chart, time, value) {

    chart.data.labels.push(time);
    chart.data.datasets[0].data.push(value);

    if (chart.data.labels.length > 30) {

        chart.data.labels.shift();
        chart.data.datasets[0].data.shift();
    }

    chart.update("none");
}

// Update Sensor Values

function updateMonitoring() {

    let current = 4.6 + Math.random() * 0.5;
    let speed = 1470 + Math.random() * 30;
    let vibration = 0.10 + Math.random() * 0.05;

    let time = new Date().toLocaleTimeString("en-GB");
    document.getElementById("lastSample").textContent =
    "Last sample " + time;

    document.getElementById("monitorCurrent").innerHTML =
        current.toFixed(3) + "<span>A</span>";

    document.getElementById("monitorSpeed").innerHTML =
        speed.toFixed(0) + "<span>rpm</span>";

    document.getElementById("monitorVibration").innerHTML =
        vibration.toFixed(3) + "<span>g</span>";

    updateChart(currentChart, time, current);
    updateChart(speedChart, time, speed);
    updateChart(vibrationChart, time, vibration);
}

// Resume / Pause Button

previewButton.addEventListener("click", function() {

    if (isRunning === false) {

        isRunning = true;

        updateMonitoring();

        timer = setInterval(updateMonitoring, 1000);

        previewButton.textContent = "Pause preview";
        previewStatus.textContent = "Preview running";

    } else {

        isRunning = false;

        clearInterval(timer);

        previewButton.textContent = "Resume preview";
        previewStatus.textContent = "Preview paused";
    }

});