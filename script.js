// LOGIN
const form = document.getElementById("loginForm");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const username = document.getElementById("username").value;

    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("username", username);

    window.location.href = "dashboard.html";
  });
}

// PROTECT DASHBOARD
if (window.location.pathname.includes("dashboard.html")) {
  if (localStorage.getItem("isLoggedIn") !== "true") {
    window.location.href = "index.html";
  }

  const user = localStorage.getItem("username");
  if (user) {
    document.getElementById("user").textContent = user;
  }
}

// LOGOUT
function logout() {
  localStorage.clear();
  window.location.href = "index.html";
}