/* =========================================================
   DAMS Student - My Profile
   Shows the logged-in student's details, allows the name to
   be edited and handles the demo password form.
   ========================================================= */

// The logged-in student (saved by js/login.js).
const student = getCurrentStudent();
const studentEmail = student.email;

// ---------- Profile elements ----------
const profileAvatar = document.getElementById("profile-avatar");
const profileName = document.getElementById("profile-name");
const profileRole = document.getElementById("profile-role");
const profileEmail = document.getElementById("profile-email");
const profileDepartment = document.getElementById("profile-department");
const profileYear = document.getElementById("profile-year");
const profileRoleValue = document.getElementById("profile-role-value");
const profileActivityCount = document.getElementById("profile-activity-count");

const editNameButton = document.getElementById("edit-name-btn");
const nameForm = document.getElementById("name-form");
const nameInput = document.getElementById("name-input");
const nameError = document.getElementById("name-error");
const cancelNameButton = document.getElementById("cancel-name-btn");

// ---------- Password form elements ----------
const passwordForm = document.getElementById("password-form");
const currentPasswordInput = document.getElementById("current-password");
const newPasswordInput = document.getElementById("new-password");
const confirmPasswordInput = document.getElementById("confirm-password");
const currentPasswordError = document.getElementById("current-password-error");
const newPasswordError = document.getElementById("new-password-error");
const confirmPasswordError = document.getElementById("confirm-password-error");

// ---------- Small validation helpers ----------
function showFieldError(input, errorElement, message) {
  errorElement.textContent = message;
  input.classList.add("input-error");
}

function clearFieldError(input, errorElement) {
  errorElement.textContent = "";
  input.classList.remove("input-error");
}

function clearPasswordErrors() {
  clearFieldError(currentPasswordInput, currentPasswordError);
  clearFieldError(newPasswordInput, newPasswordError);
  clearFieldError(confirmPasswordInput, confirmPasswordError);
}

// ---------- Draw the profile card ----------
function renderProfile() {
  const currentStudent = getCurrentStudent();
  const registeredActivities = getRegisteredActivitiesForStudent(
    currentStudent.email
  );
  const roleLabel =
    currentStudent.role === "student" || !currentStudent.role
      ? "Student"
      : currentStudent.role;

  profileAvatar.textContent = getInitials(currentStudent.name);
  profileName.textContent = currentStudent.name || "Student";
  profileRole.textContent = roleLabel;
  profileEmail.textContent = currentStudent.email || "Not set";
  profileDepartment.textContent = currentStudent.department
    ? getDepartmentLabel(currentStudent.department)
    : "Not set";
  profileYear.textContent = currentStudent.year
    ? "Year " + currentStudent.year
    : "Not set";
  profileRoleValue.textContent = roleLabel;
  profileActivityCount.textContent = registeredActivities.length;
}

// ---------- Name editing ----------
function openNameEditor() {
  const currentStudent = getCurrentStudent();

  nameInput.value = currentStudent.name || "";
  nameError.textContent = "";
  nameInput.classList.remove("input-error");
  nameForm.hidden = false;
  editNameButton.hidden = true;
  nameInput.focus();
  nameInput.select();
}

function closeNameEditor() {
  nameForm.hidden = true;
  editNameButton.hidden = false;
  nameError.textContent = "";
  nameInput.classList.remove("input-error");
}

editNameButton.addEventListener("click", openNameEditor);
cancelNameButton.addEventListener("click", closeNameEditor);

nameInput.addEventListener("input", function () {
  clearFieldError(nameInput, nameError);
});

nameForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const newName = nameInput.value.trim().replace(/\s+/g, " ");

  if (!newName) {
    showFieldError(nameInput, nameError, "Please enter your name.");
    nameInput.focus();
    return;
  }

  if (newName.length > 60) {
    showFieldError(
      nameInput,
      nameError,
      "Your name must be 60 characters or fewer."
    );
    nameInput.focus();
    return;
  }

  // Demo-only: this will be replaced by a Flask API call.
  const saved = updateUserName(studentEmail, newName);

  if (!saved.ok) {
    showFieldError(
      nameInput,
      nameError,
      saved.error || "Could not save your name. Please try again."
    );
    return;
  }

  closeNameEditor();
  renderProfile();
  showToast("Your name has been updated.", "success");
});

// ---------- Change password ----------
currentPasswordInput.addEventListener("input", function () {
  clearFieldError(currentPasswordInput, currentPasswordError);
});

newPasswordInput.addEventListener("input", function () {
  clearFieldError(newPasswordInput, newPasswordError);
});

confirmPasswordInput.addEventListener("input", function () {
  clearFieldError(confirmPasswordInput, confirmPasswordError);
});

passwordForm.addEventListener("submit", function (event) {
  event.preventDefault();
  clearPasswordErrors();

  const currentPassword = currentPasswordInput.value;
  const newPassword = newPasswordInput.value;
  const confirmPassword = confirmPasswordInput.value;
  let isValid = true;

  if (!currentPassword) {
    showFieldError(
      currentPasswordInput,
      currentPasswordError,
      "Please enter your current password."
    );
    isValid = false;
  }

  if (newPassword.length < 6) {
    showFieldError(
      newPasswordInput,
      newPasswordError,
      "New password must be at least 6 characters."
    );
    isValid = false;
  }

  if (newPassword !== confirmPassword) {
    showFieldError(
      confirmPasswordInput,
      confirmPasswordError,
      "The new passwords do not match."
    );
    isValid = false;
  }

  if (!isValid) {
    return;
  }

  // Demo-only: this will be replaced by a Flask API call.
  const result = changeUserPassword(
    studentEmail,
    currentPassword,
    newPassword
  );

  if (result === "wrong-password") {
    showFieldError(
      currentPasswordInput,
      currentPasswordError,
      "Current password is incorrect."
    );
    currentPasswordInput.focus();
    return;
  }

  if (result === "weak-password") {
    showFieldError(
      newPasswordInput,
      newPasswordError,
      "New password must be at least 6 characters."
    );
    newPasswordInput.focus();
    return;
  }

  if (result !== "success") {
    showToast("Could not update your password. Please try again.", "error");
    return;
  }

  passwordForm.reset();
  clearPasswordErrors();
  showToast("Your password has been updated.", "success");
});

// ---------- Start the page ----------
renderProfile();
