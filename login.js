let loginForm = document.getElementById("loginForm");
let registerForm = document.getElementById("registerForm");

function showLogin() {
    loginForm.classList.add("active");
    registerForm.classList.remove("active");
}

function showRegister() {
    registerForm.classList.add("active");
    loginForm.classList.remove("active");
}

loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = e.target[0].value;
    const pass = e.target[1].value;

    const response = await fetch("http://localhost:8080/user_api/login", {
        method: "POST",
        headers: {
            "content-type": "application/json",
        },
        body: JSON.stringify({ email, pass })
    });

    const data = await response.text();

    if (response.ok) {
        localStorage.setItem("token", data);
        localStorage.setItem("email", email);
        window.location.href = "dashboard.html";
    } else {
        alert("Login failed: Invalid email or password.");
    }
});


registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();
const name = e.target[0].value;
    const email = e.target[1].value;
    const pass = e.target[2].value;

    const response = await fetch("http://localhost:8080/user_api/register", {
        method: "POST",
        headers: {
            "content-type": "application/json",
        },
        body: JSON.stringify({ name, email, pass })
    });

    const data = await response.text();

    if (response.ok) {
        localStorage.setItem("token", data);
        localStorage.setItem("email", email);
        console.log("Registration successful:", data);
        window.location.href = "dashboard.html";
    } else {
        alert("Registration failed.");
    }
});