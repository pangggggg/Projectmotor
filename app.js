const loginForm = document.querySelector(".login-form");

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username === "admin" && password === "demo123") {

        window.location.href = "dashboard.html";

    } else {

        document.getElementById("error-message").textContent =
            "Invalid username or password";

    }
});