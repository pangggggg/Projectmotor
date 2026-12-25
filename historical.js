function addTimeDropdowns(instance) {

    const timeContainer =
        instance.calendarContainer.querySelector(".flatpickr-time");

    const hourSelect = document.createElement("select");
    const minuteSelect = document.createElement("select");

    hourSelect.className = "time-select";
    minuteSelect.className = "time-select";

    hourSelect.setAttribute("aria-label", "Hour");
    minuteSelect.setAttribute("aria-label", "Minute");

    // สร้างชั่วโมง 00-23

    for (let h = 0; h < 24; h++) {

        const option = document.createElement("option");

        option.value = h;
        option.textContent = String(h).padStart(2, "0");

        hourSelect.appendChild(option);
    }

    // สร้างนาที 00-59

    for (let m = 0; m < 60; m++) {

        const option = document.createElement("option");

        option.value = m;
        option.textContent = String(m).padStart(2, "0");

        minuteSelect.appendChild(option);
    }

    // แสดงเวลาที่เลือก

    function syncTime() {

        const date = instance.selectedDates[0];

        if (date) {
            hourSelect.value = date.getHours();
            minuteSelect.value = date.getMinutes();
        }
    }

    // อัปเดตเวลาเมื่อเปลี่ยน Dropdown

    function updateTime() {

        if (!instance.selectedDates.length) return;

        const date = new Date(instance.selectedDates[0]);

        date.setHours(
            Number(hourSelect.value),
            Number(minuteSelect.value),
            0,
            0
        );

        instance.setDate(date, true);
    }

    hourSelect.addEventListener("change", updateTime);
    minuteSelect.addEventListener("change", updateTime);

    const wrapper = document.createElement("div");

    wrapper.className = "time-dropdowns";

    wrapper.append(
        hourSelect,
        document.createTextNode(":"),
        minuteSelect
    );

    timeContainer.classList.add("custom-time");
    timeContainer.appendChild(wrapper);

    instance.config.onChange.push(syncTime);
    instance.config.onOpen.push(syncTime);

    syncTime();
}

flatpickr("#startDate, #endDate", {

    enableTime: true,
    time_24hr: true,
    dateFormat: "Y-m-d\\TH:i",

    altInput: true,
    altFormat: "d/m/Y H:i",

    monthSelectorType: "dropdown",
    minuteIncrement: 1,
    disableMobile: true,

    minDate: "2000-01-01",
    maxDate: "2100-12-31",

    onReady: function (selectedDates, dateStr, instance) {

        const yearSelect = document.createElement("select");

        yearSelect.className = "year-select";
        yearSelect.setAttribute("aria-label", "Year");

        for (let year = 2000; year <= 2100; year++) {

            const option = document.createElement("option");

            option.value = year;
            option.textContent = year;

            yearSelect.appendChild(option);
        }

        yearSelect.value = instance.currentYear;

        yearSelect.addEventListener("change", function () {

            instance.jumpToDate(
                new Date(Number(this.value), instance.currentMonth, 1),
                true
            );

        });

        const oldYear = instance.currentYearElement.parentElement;

        oldYear.style.display = "none";
        oldYear.after(yearSelect);
        addTimeDropdowns(instance);
    },

    onYearChange: function (selectedDates, dateStr, instance) {

        const yearSelect =
            instance.calendarContainer.querySelector(".year-select");

        if (yearSelect) {
            yearSelect.value = instance.currentYear;
        }
    }

});

/* Historical Sample Data */

const timeLabels = [
    "10:00", "10:05", "10:10", "10:15",
    "10:20", "10:25", "10:30"
];

const historicalData = {

    current: [4.65, 4.78, 4.92, 4.74, 4.85, 4.79, 4.82],

    voltage: [229.5, 230.2, 229.8, 230.1, 229.7, 229.9, 229.8],

    frequency: [50.00, 49.98, 50.01, 50.00, 49.99, 50.01, 50.00],

    speed: [1475, 1480, 1485, 1489, 1484, 1480, 1482],

    temperature: [39.5, 40.2, 40.8, 41.3, 41.8, 42.1, 42.5],

    vibrationX: [0.10, 0.11, 0.14, 0.13, 0.11, 0.13, 0.12],

    vibrationY: [0.08, 0.09, 0.10, 0.08, 0.09, 0.10, 0.09],

    vibrationZ: [0.09, 0.10, 0.12, 0.11, 0.12, 0.10, 0.11]

};

/* Historical Chart */

const historicalChart = new Chart(
    document.getElementById("historicalChart"),

    {
        type: "line",

        data: {
            labels: timeLabels,

            datasets: [{
                label: "Current (A)",
                data: historicalData.current,

                borderColor: "#087f8c",
                backgroundColor: "#087f8c15",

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
                    }
                }
            }
        }
    }
);

/* Signal Selection */

const signalNames = {

    current: "Current (A)",
    voltage: "Voltage (V)",
    frequency: "Frequency (Hz)",
    speed: "Speed (rpm)",
    temperature: "Temperature (°C)",
    vibrationX: "Vibration X (g)",
    vibrationY: "Vibration Y (g)",
    vibrationZ: "Vibration Z (g)"

};

document.getElementById("signalSelect")
    .addEventListener("change", function () {

        const signal = this.value;

        historicalChart.data.datasets[0].data =
            historicalData[signal];

        historicalChart.data.datasets[0].label =
            signalNames[signal];

        document.getElementById("chartTitle").textContent =
            signalNames[signal] + " over time";

        historicalChart.update();

    });

/* Historical Records */

const historyRecords = timeLabels.map(function (time, index) {

    return {

        timestamp: "2026-12-23T" + time + ":00",
        motor: "MTR-01",

        current: historicalData.current[index],
        voltage: historicalData.voltage[index],
        frequency: historicalData.frequency[index],

        speed: historicalData.speed[index],
        temperature: historicalData.temperature[index],

        vibrationX: historicalData.vibrationX[index],
        vibrationY: historicalData.vibrationY[index],
        vibrationZ: historicalData.vibrationZ[index]

    };

});

let filteredRecords = [...historyRecords];

let currentPage = 1;

const rowsPerPage = 4;

/* Update Historical Chart */

function updateHistoricalChart() {

    const signal =
        document.getElementById("signalSelect").value;

    historicalChart.data.labels = filteredRecords.map(record =>
        record.timestamp.slice(11, 16)
    );

    historicalChart.data.datasets[0].data =
        filteredRecords.map(record => record[signal]);

    historicalChart.data.datasets[0].label =
        signalNames[signal];

    document.getElementById("chartTitle").textContent =
        signalNames[signal] + " over time";

    historicalChart.update();

}

document.getElementById("signalSelect")
    .addEventListener("change", updateHistoricalChart);

/* Update Recorded Readings */

function updateHistoryTable() {

    const tableBody =
        document.getElementById("historyTableBody");

    tableBody.innerHTML = "";

    const total = filteredRecords.length;

    const start = (currentPage - 1) * rowsPerPage;

    const end = Math.min(start + rowsPerPage, total);

    const pageRecords =
        filteredRecords.slice(start, end);

    pageRecords.forEach(function (record) {

        tableBody.innerHTML += `
            <tr>
                <td>${record.timestamp.replace("T", " ")}</td>
                <td>${record.current.toFixed(2)}</td>
                <td>${record.speed.toFixed(0)}</td>
                <td>${record.vibrationX.toFixed(2)}</td>
                <td>${record.vibrationY.toFixed(2)}</td>
                <td>${record.vibrationZ.toFixed(2)}</td>
            </tr>
        `;

    });

    if (total === 0) {

        tableBody.innerHTML = `
            <tr>
                <td colspan="6">No recorded readings</td>
            </tr>
        `;

    }

    document.getElementById("recordCount").textContent =
        total === 0
            ? "No recorded readings"
            : `Showing ${start + 1}-${end} of ${total} readings`;

    document.getElementById("previousPage").disabled =
        currentPage === 1;

    document.getElementById("nextPage").disabled =
        end >= total;

}

/* Pagination */

document.getElementById("previousPage")
    .addEventListener("click", function () {

        if (currentPage > 1) {

            currentPage--;

            updateHistoryTable();
        }

    });

document.getElementById("nextPage")
    .addEventListener("click", function () {

        const totalPages = Math.ceil(
            filteredRecords.length / rowsPerPage
        );

        if (currentPage < totalPages) {

            currentPage++;

            updateHistoryTable();
        }

    });

/* Apply Filters */

document.getElementById("applyFilter")
    .addEventListener("click", function () {

        const motor =
            document.getElementById("motorSelect").value;

        const startDate = new Date(
            document.getElementById("startDate").value
        );

        const endDate = new Date(
            document.getElementById("endDate").value
        );

        if (
            isNaN(startDate.getTime()) ||
            isNaN(endDate.getTime())
        ) {
            alert("Please select a valid date and time.");
            return;
        }

        if (startDate > endDate) {

            alert("Start date must be before end date.");
            return;

        }

        filteredRecords = historyRecords.filter(function (record) {

            const timestamp = new Date(record.timestamp);

            return record.motor === motor &&
                timestamp >= startDate &&
                timestamp <= endDate;

        });

        currentPage = 1;

        document.getElementById("historicalPeriod").textContent =
            `${startDate.toLocaleString("en-GB")} - ${endDate.toLocaleString("en-GB")}`;

        updateHistoricalChart();

        updateHistoryTable();

    });

/* Export CSV */

document.getElementById("exportCSV")
    .addEventListener("click", function () {

        if (filteredRecords.length === 0) {

            alert("No data to export.");
            return;

        }

        const headers = [

            "Timestamp",
            "Motor",
            "Voltage (V)",
            "Current (A)",
            "Frequency (Hz)",
            "Speed (rpm)",
            "Temperature (C)",
            "Vibration X (g)",
            "Vibration Y (g)",
            "Vibration Z (g)"

        ];

        const rows = filteredRecords.map(function (record) {

            return [

                record.timestamp.replace("T", " "),
                record.motor,
                record.voltage.toFixed(3),
                record.current.toFixed(3),
                record.frequency.toFixed(3),
                record.speed.toFixed(3),
                record.temperature.toFixed(3),
                record.vibrationX.toFixed(3),
                record.vibrationY.toFixed(3),
                record.vibrationZ.toFixed(3)

            ].join(",");

        });

        const csv = [
            headers.join(","),
            ...rows
        ].join("\r\n");

        const blob = new Blob(
            ["\uFEFF", csv],
            { type: "text/csv;charset=utf-8;" }
        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;

        link.download = "MotorSense_Historical_Data.csv";

        document.body.appendChild(link);

        link.click();

        link.remove();

        setTimeout(() => URL.revokeObjectURL(url), 1000);

    });

/* Initial Load */

document.getElementById("applyFilter").click();