const ctx = document.getElementById("currentChart");

const currentChart = new Chart(ctx, {

    type: "line",

    data: {
        labels: [
            "10:00", "10:03", "10:06",
            "10:09", "10:12", "10:15",
            "10:18", "10:21", "10:24",
            "10:27", "10:30"
        ],

        datasets: [{

            label: "Current RMS",

            data: [
                4.65, 4.92, 4.74,
                5.12, 4.93, 5.23,
                4.95, 5.08, 4.78,
                4.98, 4.82
            ],

            borderColor: "#087f8c",
            borderWidth: 2,
            backgroundColor: "rgba(8, 127, 140, 0.08)",

            fill: true,
            tension: 0,
            pointRadius: 0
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
            y: {
                min: 4,
                max: 6,

                title: {
                    display: true,
                    text: "Current (A)"
                }
            }
        }
    }
});