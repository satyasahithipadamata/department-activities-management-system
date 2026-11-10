/* =========================================================
   DAMS Student Registration Page
   Validates the form, saves the new student through js/data.js
   and then sends the student to the login page.
   ========================================================= */

// Change this one value when the college email domain changes.
const COLLEGE_EMAIL_DOMAIN = "svecw.edu.in";

// ---------- Form elements ----------
const registerForm = document.getElementById("register-form");
const registerSuccess = document.getElementById("register-success");
const registerSubmit = document.getElementById("register-submit");
const registerFormError = document.getElementById("register-form-error");

const nameInput = document.getElementById("register-name");
const emailInput = document.getElementById("register-email");
const departmentInput = document.getElementById("register-department");
const yearInput = document.getElementById("register-year");
const passwordInput = document.getElementById("register-password");
const confirmPasswordInput = document.getElementById(
  "register-confirm-password"
);

const nameError = document.getElementById("register-name-error");
const emailError = document.getElementById("register-email-error");
const departmentError = document.getElementById("register-department-error");
const yearError = document.getElementById("register-year-error");
const passwordError = document.getElementById("register-password-error");
const confirmPasswordError = document.getElementById(
  "register-confirm-password-error"
);

const fields = [
  { input: nameInput, error: nameError },
  { input: emailInput, error: emailError },
  { input: departmentInput, error: departmentError },
  { input: yearInput, error: yearError },
  { input: passwordInput, error: passwordError },
  { input: confirmPasswordInput, error: confirmPasswordError },
];

// Keeps the form from being submitted twice after success.
let isSubmitted = false;
let firstInvalidInput = null;

// ---------- Fill the department dropdown from js/data.js ----------
getDepartments().forEach(function (department) {
  const option = document.createElement("option");
  option.value = department.code;
  option.textContent = department.code;
  departmentInput.appendChild(option);
});

// Show the college domain in the email placeholder too.
emailInput.placeholder = "name@" + COLLEGE_EMAIL_DOMAIN;

// ---------- Show / hide password buttons ----------
document.querySelectorAll(".toggle-password").forEach(function (button) {
  button.addEventListener("click", function () {
    const input = document.getElementById(button.dataset.target);

    if (!input) {
      return;
    }

    const isHidden = input.type === "password";

    input.type = isHidden ? "text" : "password";
    button.textContent = isHidden ? "Hide" : "Show";
    button.setAttribute("aria-pressed", String(isHidden));
    button.setAttribute(
      "aria-label",
      isHidden ? "Hide password" : "Show password"
    );
  });
});

// ---------- Inline error helpers ----------
function showFieldError(input, errorElement, message) {
  errorElement.textContent = message;
  input.classList.add("input-error");
  input.setAttribute("aria-invalid", "true");

  if (!firstInvalidInput) {
    firstInvalidInput = input;
  }
}

function clearFieldError(input, errorElement) {
  errorElement.textContent = "";
  input.classList.remove("input-error");
  input.removeAttribute("aria-invalid");
}

function clearAllErrors() {
  fields.forEach(function (field) {
    clearFieldError(field.input, field.error);
  });

  registerFormError.textContent = "";
  registerSuccess.textContent = "";
  registerSuccess.hidden = true;
  firstInvalidInput = null;
}

// True when the email belongs to the college domain.
function usesCollegeDomain(email) {
  const atIndex = email.lastIndexOf("@");
  const domain = email.slice(atIndex + 1).toLowerCase();
  return domain === COLLEGE_EMAIL_DOMAIN;
}

// ---------- Validate the form ----------
function validateForm() {
  clearAllErrors();

  // --- Full name ---
  const name = nameInput.value.trim();

  if (!name) {
    showFieldError(nameInput, nameError, "Please enter your full name.");
  } else if (name.length < 2) {
    showFieldError(
      nameInput,
      nameError,
      "Name must be at least 2 characters."
    );
  }

  // --- College email ---
  const email = emailInput.value.trim();

  if (!email) {
    showFieldError(emailInput, emailError, "Please enter your college email.");
  } else if (!isValidEmailFormat(email)) {
    showFieldError(
      emailInput,
      emailError,
      "Please enter a valid email address."
    );
  } else if (!usesCollegeDomain(email)) {
    showFieldError(
      emailInput,
      emailError,
      "Please use your college email ending in @" + COLLEGE_EMAIL_DOMAIN + "."
    );
  } else if (getUserByEmail(email)) {
    showFieldError(
      emailInput,
      emailError,
      "This email is already registered"
    );
  }

  // --- Department ---
  if (!departmentInput.value) {
    showFieldError(
      departmentInput,
      departmentError,
      "Please choose your department."
    );
  }

  // --- Year ---
  if (!yearInput.value) {
    showFieldError(yearInput, yearError, "Please choose your year.");
  }

  // --- Password ---
  const password = passwordInput.value;

  if (!password) {
    showFieldError(passwordInput, passwordError, "Please enter a password.");
  } else if (password.length < 6) {
    showFieldError(
      passwordInput,
      passwordError,
      "Password must be at least 6 characters."
    );
  }

  // --- Confirm password ---
  const confirmPassword = confirmPasswordInput.value;

  if (!confirmPassword) {
    showFieldError(
      confirmPasswordInput,
      confirmPasswordError,
      "Please confirm your password."
    );
  } else if (confirmPassword !== password) {
    showFieldError(
      confirmPasswordInput,
      confirmPasswordError,
      "Passwords do not match."
    );
  }

  if (firstInvalidInput) {
    firstInvalidInput.focus();
    return false;
  }

  return true;
}

// ---------- Submit ----------
registerForm.addEventListener("submit", function (event) {
  event.preventDefault();

  if (isSubmitted || !validateForm()) {
    return;
  }

  // Save through the shared data helper. It stores role "student",
  // status "active", the department and the year.
  const result = addUser({
    name: nameInput.value.trim(),
    email: emailInput.value.trim(),
    role: "student",
    department: departmentInput.value,
    year: yearInput.value,
    password: passwordInput.value,
    status: "active",
  });

  if (!result.ok) {
    // A duplicate email is the most likely race condition here.
    if (/already exists/i.test(result.error)) {
      showFieldError(
        emailInput,
        emailError,
        "This email is already registered"
      );
      emailInput.focus();
    } else {
      registerFormError.textContent = result.error;
    }

    return;
  }

  isSubmitted = true;
  registerSubmit.disabled = true;
  registerSuccess.textContent =
    "Account created successfully. Redirecting to the login page...";
  registerSuccess.hidden = false;

  window.setTimeout(function () {
    window.location.href = "login.html";
  }, 2000);
});

// ---------- Clear an error as soon as the user edits a field ----------
fields.forEach(function (field) {
  field.input.addEventListener("input", function () {
    clearFieldError(field.input, field.error);
    registerFormError.textContent = "";
  });

  field.input.addEventListener("change", function () {
    clearFieldError(field.input, field.error);
    registerFormError.textContent = "";
  });
});
