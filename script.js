// Hardcoded admin credentials
const adminUser = { username: "admin", password: "admin123" };

// DOM elements
const loginScreen = document.getElementById("login-screen");
const adminScreen = document.getElementById("admin-screen");
const loginBtn = document.getElementById("login-btn");
const logoutBtn = document.getElementById("logout-btn");
const loginMsg = document.getElementById("login-msg");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");

// Check login state on page load
if(localStorage.getItem("adminLoggedIn") === "true") {
    loginScreen.classList.remove("active");
    adminScreen.classList.add("active");
}

// Login button
loginBtn.addEventListener("click", () => {
    const username = usernameInput.value;
    const password = passwordInput.value;

    if(username === adminUser.username && password === adminUser.password) {
        localStorage.setItem("adminLoggedIn", "true");
        loginScreen.classList.remove("active");
        adminScreen.classList.add("active");
        loginMsg.innerText = "";
        usernameInput.value = "";
        passwordInput.value = "";
    } else {
        loginMsg.innerText = "Invalid username or password!";
    }
});

// Logout button
logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("adminLoggedIn");
    adminScreen.classList.remove("active");
    loginScreen.classList.add("active");
});
