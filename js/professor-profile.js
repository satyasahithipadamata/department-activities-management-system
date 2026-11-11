/* =========================================================
   DAMS Coordinator - My Profile
   Shows the logged-in coordinator's details and totals, lets
   the name be edited and handles the demo password form.
   Data access lives in js/data.js.
   NOTE: the password form is demo-only and will be replaced
   by a real Flask API.
   ========================================================= */

// The logged-in coordinator (saved by js/login.js).
const coordinator = getCurrentStudent();
const account = getUserByEmail(coordinator.email) || {};

const profileName = document.getElementById("profile-name");
const profileRole = document.getElementById("profile-role");
const profileEmail = document.getElementById("profile-email");
const profileDepartment = document.getElementById("profile-department");
const profileRoleValue = document.getElementById("profile-role-value");
const profileAvatar = document.getElementById("profile-avatar");
const profileActivityCount = document.getElementById("profile-activity-count");
const profileRegistrationCount = document.getElementById(
  "profile-registration-count"
);

const editNameButton = document.getElementById("edit-name-btn");
const nameForm = document.getElementById("name-form");
const nameInput = document.getElementById("name-input");
const nameError = document.getElementById("name-error");
const cancelNameButton = document.getElementById("cancel-name-btn");

const passwordForm = document.getElementById("password-form");
const currentPassword = document.getElementById("current-password");
const newPassword = document.getElementById("new-password");
const confirmPassword = document.getElementById("confirm-password");

// ---------- Helpers ----------
function initialsFrom(name) {
  const parts = String(name || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (parts.length === 0) {
    return "C";
  }

  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }

  return (
    parts[0].charAt(0) + parts[parts.length - 1].charAt(0)
  ).toUpperCase();
}

function currentName() {
  return coordinator.name || account.name || "Coordinator";
}

function currentDepartment() {
  return coordinator.department || account.department || "";
}

// ---------- Draw the profile card ----------
function renderProfile() {
  const name = currentName();
  const department = currentDepartment();
  const activities = getActivitiesForDepartment(department);
  const registrations = activities.reduce(function (total, activity) {
    return total + getRegisteredCount(activity.id);
  }, 0);

  profileName.textContent = name;
  profileAvatar.textContent = initialsFrom(name);
  profileRole.textContent = "Coordinator";
  profileRoleValue.textContent = "Coordinator";
  profileEmail.textContent = coordinator.email || "Not available";
  profileDepartment.textContent = department
    ? getDepartmentLabel(department)
    : "Not assigned";
  profileActivityCount.textContent = activities.length;
  profileRegistrationCount.textContent = registrations;
}

// ---------- Name edit ----------
function showNameForm() {
  nameInput.value = currentName();
  nameError.textContent = "";
  nameInput.classList.remove("input-error");
  nameForm.hidden = false;
  editNameButton.hidden = true;
  nameInput.focus();
}

function hideNameForm() {
  nameForm.hidden = true;
  editNameButton.hidden = false;
  nameError.textContent = "";
  nameInput.classList.remove("input-error");
}

editNameButton.addEventListener("click", showNameForm);
cancelNameButton.addEventListener("click", hideNameForm);

nameForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const newName = nameInput.value.trim();

  if (!newName) {
    nameError.textContent = "Please enter your name.";
    nameInput.classList.add("input-error");
    nameInput.focus();
    return;
  }

  if (newName.length > 60) {
    nameError.textContent = "Your name must be 60 characters or fewer.";
    nameInput.classList.add("input-error");
    nameInput.focus();
    return;
  }

  const result = updateUserName(coordinator.email, newName);

  if (!result.ok) {
    nameError.textContent = result.error;
    nameInput.classList.add("input-error");
    showToast(result.error, "error");
    return;
  }

  coordinator.name = newName;
  renderProfile();
  hideNameForm();
  showToast("Name updated.");
});

// ---------- Password form ----------
function clearPasswordErrors() {
  passwordForm.querySelectorAll(".field-error").forEach(function (element) {
    element.textContent = "";
  });

  passwordForm.querySelectorAll(".input-error").forEach(function (element) {
    element.classList.remove("input-error");
  });
}

function setPasswordError(input, errorId, message) {
  input.classList.add("input-error");
  document.getElementById(errorId).textContent = message;
}

passwordForm.addEventListener("submit", function (event) {
  event.preventDefault();
  clearPasswordErrors();

  let valid = true;

  if (!currentPassword.value) {
    setPasswordError(
      currentPassword,
      "current-password-error",
      "Please enter your current password."
    );
    valid = false;
  }

  if (!newPassword.value) {
    setPasswordError(
      newPassword,
      "new-password-error",
      "Please enter a new password."
    );
    valid = false;
  } else if (newPassword.value.length < 6) {
    setPasswordError(
      newPassword,
      "new-password-error",
      "The new password must be at least 6 characters."
    );
    valid = false;
  }

  if (!confirmPassword.value) {
    setPasswordError(
      confirmPassword,
      "confirm-password-error",
      "Please confirm your new password."
    );
    valid = false;
  } else if (confirmPassword.value !== newPassword.value) {
    setPasswordError(
      confirmPassword,
      "confirm-password-error",
      "The new passwords do not match."
    );
    valid = false;
  }

  if (!valid) {
    return;
  }

  const result = changeUserPassword(
    coordinator.email,
    currentPassword.value,
    newPassword.value
  );

  if (result === "wrong-password") {
    setPasswordError(
      currentPassword,
      "current-password-error",
      "Your current password is incorrect."
    );
    showToast("Your current password is incorrect.", "error");
    currentPassword.focus();
    return;
  }

  if (result === "weak-password") {
    setPasswordError(
      newPassword,
      "new-password-error",
      "The new password must be at least 6 characters."
    );
    showToast("The new password is too short.", "error");
    newPassword.focus();
    return;
  }

  passwordForm.reset();
  clearPasswordErrors();
  showToast("Password updated.");
});

// ---------- Start the page ----------
renderProfile();
