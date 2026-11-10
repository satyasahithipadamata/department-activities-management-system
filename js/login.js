/* =========================================================
   DAMS Login Page - JavaScript
   Validates the login forms, checks the demo accounts and
   toggles password visibility.
   ========================================================= */

// ---------- 1. Find the three forms on the page ----------
const professorForm = document.getElementById("professor-form");
const studentForm = document.getElementById("student-form");
const adminForm = document.getElementById("admin-form");

// ---------- 1a. Demo accounts ----------
// These are hardcoded for now and will be replaced by a real
// backend later. Each role has a LIST of accounts.
// Note: the role key "professor" is shown to users as "Coordinator".
const demoAccounts = {
  professor: [
    {
      email: "professor@svecw.edu.in",
      password: "123456",
      name: "Prof. Sharma",
      department: "Computer Science",
    },
  ],
  student: [
    {
      email: "student@svecw.edu.in",
      password: "123456",
      name: "Ananya",
      department: "Computer Science",
      year: 3,
    },
    {
      email: "student2@svecw.edu.in",
      password: "123456",
      name: "Ravi",
      department: "Electronics",
      year: 2,
    },
    {
      email: "student3@svecw.edu.in",
      password: "123456",
      name: "Meera",
      department: "Mechanical",
      year: 4,
    },
  ],
  admin: [
    {
      email: "admin@svecw.edu.in",
      password: "123456",
      name: "Admin",
    },
  ],
};

// ---------- 2. Show / hide password (each card on its own) ----------
// Every toggle button has a data-target attribute holding the
// id of the password input it belongs to.
const toggleButtons = document.querySelectorAll(".toggle-password");

toggleButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const input = document.getElementById(button.dataset.target);
    const isHidden = input.type === "password";

    // Switch the input between password (dots) and text (visible)
    input.type = isHidden ? "text" : "password";
    button.textContent = isHidden ? "Hide" : "Show";
    button.setAttribute("aria-pressed", String(isHidden));
    button.setAttribute(
      "aria-label",
      isHidden ? "Hide password" : "Show password"
    );
  });
});

// ---------- 3. Small helper functions ----------

// A simple email check: something@something.something
function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

// Show a red error message under an input
function showError(input, errorElement, message) {
  errorElement.textContent = message;
  input.classList.add("input-error");
}

// Clear an error message
function clearError(input, errorElement) {
  errorElement.textContent = "";
  input.classList.remove("input-error");
}

// ---------- 4. Validate one form ----------
function validateForm(form) {
  // Find this form's inputs and error messages
  const emailInput = form.querySelector(".email-input");
  const passwordInput = form.querySelector(".password-input");
  const emailError = form.querySelector(".email-error");
  const passwordError = form.querySelector(".password-error");
  const formError = form.querySelector(".form-error");

  // Start fresh on every submit
  clearError(emailInput, emailError);
  clearError(passwordInput, passwordError);
  formError.textContent = "";

  let isValid = true;

  // --- Email check ---
  const email = emailInput.value.trim();

  if (email === "") {
    showError(emailInput, emailError, "Please enter your college email.");
    isValid = false;
  } else if (!isValidEmail(email)) {
    showError(emailInput, emailError, "Please enter a valid email address.");
    isValid = false;
  }

  // --- Password check ---
  const password = passwordInput.value;

  if (password === "") {
    showError(passwordInput, passwordError, "Please enter your password.");
    isValid = false;
  } else if (password.length < 6) {
    showError(
      passwordInput,
      passwordError,
      "Password must be at least 6 characters."
    );
    isValid = false;
  }

  // --- If the format is valid, check the demo accounts ---
  if (isValid) {
    const role = form.dataset.role; // "professor", "student" or "admin"
    const accounts = demoAccounts[role]; // the list for this card's role

    // find() looks through the list for an account where both the
    // email and the password match. Each card only searches its own
    // role's list, so a student cannot log in on the professor card.
    const matchedAccount = accounts.find(function (account) {
      // Demo-only: js/data.js stores name/password changes made on the
      // profile page. This will be replaced by a Flask API later.
      const expectedPassword =
        typeof getDemoUserPassword === "function"
          ? getDemoUserPassword(account.email, account.password)
          : account.password;

      return (
        email.toLowerCase() === account.email.toLowerCase() &&
        password === expectedPassword
      );
    });

    if (matchedAccount) {
      // Save the login details for the dashboard pages
      sessionStorage.setItem("role", role);
      sessionStorage.setItem("email", email);

      // Also save the name, department and year so the
      // dashboards can show them (empty string if not set).
      // The name can be updated from the student profile page.
      const displayName =
        typeof getDemoUserName === "function"
          ? getDemoUserName(matchedAccount.email, matchedAccount.name || "")
          : (matchedAccount.name || "");

      sessionStorage.setItem("name", displayName);
      sessionStorage.setItem("department", matchedAccount.department || "");
      sessionStorage.setItem("year", matchedAccount.year || "");

      // Go to the dashboard for this role
      const dashboards = {
        professor: "professor-dashboard.html",
        student: "student-dashboard.html",
        admin: "admin-dashboard.html",
      };

      window.location.href = dashboards[role];
    } else {
      // Same message for every failure so we do not reveal
      // which part was wrong.
      formError.textContent = "Invalid email or password";
    }
  }
}

// ---------- 5. Handle submit for all three forms ----------
// One function works for all cards because each form stores its
// role in a data-role attribute ("professor", "student" or "admin").
function handleSubmit(event) {
  event.preventDefault(); // stop the page from reloading
  validateForm(event.currentTarget);
}

professorForm.addEventListener("submit", handleSubmit);
studentForm.addEventListener("submit", handleSubmit);
adminForm.addEventListener("submit", handleSubmit);

// ---------- 6. Clear an error as soon as the user types again ----------
const allInputs = document.querySelectorAll(".email-input, .password-input");

allInputs.forEach(function (input) {
  input.addEventListener("input", function () {
    const form = input.closest("form");
    const errorElement = input.classList.contains("email-input")
      ? form.querySelector(".email-error")
      : form.querySelector(".password-error");

    clearError(input, errorElement);

    // Also hide the "Invalid email or password" message
    form.querySelector(".form-error").textContent = "";
  });
});