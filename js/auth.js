/* =========================================================
   DAMS Dashboard - Access protection
   Checks that the user is logged in with the right role.
   ========================================================= */

// The page role is set with data-role="student",
// data-role="professor" or data-role="admin" on the <body> element.
// Each dashboard is only opened by the matching role:
// student-dashboard.html, professor-dashboard.html
// (shown to users as the Coordinator dashboard) and admin-dashboard.html.
const pageRole = document.body.dataset.role;

// Read the login details saved by js/login.js
const savedRole = sessionStorage.getItem("role");
const savedEmail = sessionStorage.getItem("email");

if (!savedRole || !savedEmail || savedRole !== pageRole) {
  // Nobody is logged in, or the role does not match this page
  window.location.replace("login.html");
} else {
  // Show the logged-in email under the welcome heading
  const emailElement = document.getElementById("welcome-email");
  if (emailElement) {
    emailElement.textContent = savedEmail;
  }
}

// ---------- Logout ----------
const logoutLink = document.getElementById("logout-link");

if (logoutLink) {
  logoutLink.addEventListener("click", function (event) {
    event.preventDefault(); // stop the normal link jump

    sessionStorage.clear(); // forget the login details
    window.location.replace("login.html");
  });
}
