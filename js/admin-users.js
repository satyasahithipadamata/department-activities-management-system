/* =========================================================
   DAMS Admin - Manage Users page
   Draws the table with filters, and handles Add / Edit /
   Activate / Deactivate / Delete. Data access lives in
   js/data.js.
   ========================================================= */

const userTable = document.getElementById("user-table");
const userEmpty = document.getElementById("user-empty");
const userCount = document.getElementById("user-count");

const roleFilter = document.getElementById("filter-role");
const departmentFilter = document.getElementById("filter-department");
const userSearch = document.getElementById("user-search");
const clearFilters = document.getElementById("clear-filters");

const userModal = document.getElementById("user-modal");
const userForm = document.getElementById("user-form");
const userModalTitle = document.getElementById("user-modal-title");

const nameInput = document.getElementById("user-name");
const emailInput = document.getElementById("user-email");
const roleInput = document.getElementById("user-role");
const departmentInput = document.getElementById("user-department");
const yearField = document.getElementById("user-year-field");
const yearInput = document.getElementById("user-year");
const passwordInput = document.getElementById("user-password");
const passwordHint = document.getElementById("user-password-hint");

// null means "adding", an email means "editing that user".
let editingEmail = null;

// ---------- Fill the department dropdowns ----------
function fillDepartmentOptions() {
  const options =
    '<option value="">All departments</option>' +
    getDepartments()
      .map(function (department) {
        return (
          '<option value="' +
          escapeHtml(department.code) +
          '">' +
          escapeHtml(department.code) +
          "</option>"
        );
      })
      .join("");

  departmentFilter.innerHTML = options;

  // The form dropdown has no "All" option.
  departmentInput.innerHTML = getDepartments()
    .map(function (department) {
      return (
        '<option value="' +
        escapeHtml(department.code) +
        '">' +
        escapeHtml(department.code) +
        "</option>"
      );
    })
    .join("");
}

// ---------- Draw the table ----------
function renderUsers() {
  const users = getUsers();

  // Counts at the top (always from the full list).
  document.getElementById("count-total").textContent = users.length;
  document.getElementById("count-students").textContent = users.filter(
    function (user) {
      return user.role === "student";
    }
  ).length;
  document.getElementById("count-coordinators").textContent = users.filter(
    function (user) {
      return user.role === "professor";
    }
  ).length;

  // Apply the filters.
  const query = userSearch.value.trim().toLowerCase();
  const role = roleFilter.value;
  const department = departmentFilter.value;

  const visible = users.filter(function (user) {
    const matchesRole = !role || user.role === role;
    const matchesDepartment = !department || user.department === department;
    const text =
      user.name.toLowerCase() + " " + user.email.toLowerCase();
    const matchesQuery = !query || text.indexOf(query) !== -1;

    return matchesRole && matchesDepartment && matchesQuery;
  });

  userTable.innerHTML = visible
    .map(function (user) {
      // Year is only filled in for students.
      const year = user.role === "student" ? user.year : "\u2014";

      const statusClass =
        user.status === "inactive" ? "badge-inactive" : "badge-active";
      const statusText = user.status === "inactive" ? "Inactive" : "Active";

      // Toggle button label.
      const toggleLabel = user.status === "inactive" ? "Activate" : "Deactivate";
      const toggleClass =
        user.status === "inactive" ? "btn-edit" : "btn-remove";

      return (
        "<tr>" +
        "<td>" + escapeHtml(user.name) + "</td>" +
        "<td>" + escapeHtml(user.email) + "</td>" +
        "<td>" + (ROLE_LABELS[user.role] || user.role) + "</td>" +
        "<td>" + escapeHtml(user.department || "\u2014") + "</td>" +
        "<td>" + year + "</td>" +
        '<td><span class="status-badge ' + statusClass + '">' +
        statusText + "</span></td>" +
        '<td><div class="row-actions">' +
        '<button class="btn-mini btn-edit" type="button" data-action="edit" data-email="' +
        escapeHtml(user.email) + '">Edit</button>' +
        '<button class="btn-mini ' + toggleClass + '" type="button" data-action="toggle" data-email="' +
        escapeHtml(user.email) + '">' + toggleLabel + "</button>" +
        '<button class="btn-mini btn-remove" type="button" data-action="delete" data-email="' +
        escapeHtml(user.email) + '">Delete</button>' +
        "</div></td>" +
        "</tr>"
      );
    })
    .join("");

  userEmpty.hidden = visible.length > 0;
  userCount.textContent = visible.length + " user(s)";
}

// ---------- Add / Edit modal ----------

// Show or hide the year field (students only).
function updateYearVisibility() {
  yearField.hidden = roleInput.value !== "student";

  if (roleInput.value !== "student") {
    yearInput.value = "1";
  }
}

document.getElementById("add-user-btn").addEventListener("click", function () {
  editingEmail = null;
  userModalTitle.textContent = "Add User";
  emailInput.value = "";
  emailInput.readOnly = false;
  nameInput.value = "";
  roleInput.value = "student";
  departmentInput.selectedIndex = 0;
  yearInput.value = "1";
  passwordInput.value = "";
  passwordHint.textContent = "At least 6 characters.";
  updateYearVisibility();
  openModal(userModal);
});

function openEditUser(email) {
  const user = getUserByEmail(email);

  if (!user) {
    showToast("User not found.", "error");
    return;
  }

  editingEmail = email;
  userModalTitle.textContent = "Edit User";
  nameInput.value = user.name;
  emailInput.value = user.email;
  emailInput.readOnly = true; // the email is the key, so it stays
  roleInput.value = user.role;
  departmentInput.value = user.department || "";
  yearInput.value = String(user.year || "1");
  passwordInput.value = "";
  passwordHint.textContent = "Leave blank to keep the current password.";
  updateYearVisibility();
  openModal(userModal);
}

roleInput.addEventListener("change", updateYearVisibility);

// Small helper for inline errors.
function showFieldError(element, message) {
  element.textContent = message;
}

userForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const isEdit = editingEmail !== null;

  // --- Inline validation ---
  let valid = true;
  showFieldError(document.getElementById("user-name-error"), "");
  showFieldError(document.getElementById("user-email-error"), "");
  showFieldError(document.getElementById("user-department-error"), "");
  showFieldError(document.getElementById("user-password-error"), "");
  document.getElementById("user-form-error").textContent = "";

  if (!nameInput.value.trim()) {
    showFieldError(document.getElementById("user-name-error"),
      "Please enter the name.");
    valid = false;
  }

  if (!isEdit) {
    if (!emailInput.value.trim()) {
      showFieldError(document.getElementById("user-email-error"),
        "Please enter the email.");
      valid = false;
    } else if (!isValidEmailFormat(emailInput.value.trim())) {
      showFieldError(document.getElementById("user-email-error"),
        "Please enter a valid email address.");
      valid = false;
    }
  }

  // Department is needed for students and coordinators.
  if (roleInput.value !== "admin" && !departmentInput.value) {
    showFieldError(document.getElementById("user-department-error"),
      "Please choose a department.");
    valid = false;
  }

  // Password: required when adding, optional when editing.
  const password = passwordInput.value;
  if ((!isEdit && password.length < 6) || (isEdit && password && password.length < 6)) {
    showFieldError(document.getElementById("user-password-error"),
      "The password must be at least 6 characters.");
    valid = false;
  }

  if (!valid) {
    return;
  }

  // --- Save through js/data.js ---
  let result;

  if (isEdit) {
    result = updateUser(editingEmail, {
      name: nameInput.value,
      role: roleInput.value,
      department: departmentInput.value,
      year: yearInput.value,
      password: password || null,
    });
  } else {
    result = addUser({
      name: nameInput.value,
      email: emailInput.value,
      role: roleInput.value,
      department: departmentInput.value,
      year: yearInput.value,
      password: password,
    });
  }

  if (result.ok) {
    closeModal(userModal);
    showToast(isEdit ? "User updated." : "User added.");
    renderUsers();
  } else {
    // For example: the email already exists.
    document.getElementById("user-form-error").textContent = result.error;
  }
});

// ---------- Row buttons ----------
userTable.addEventListener("click", function (event) {
  const button = event.target.closest("button");

  if (!button) {
    return;
  }

  const email = button.dataset.email;

  if (button.dataset.action === "edit") {
    openEditUser(email);
  } else if (button.dataset.action === "toggle") {
    toggleUserStatus(email);
  } else {
    askDeleteUser(email);
  }
});

// Activate / Deactivate (the admin's own account is protected).
function toggleUserStatus(email) {
  const user = getUserByEmail(email);

  if (!user) {
    return;
  }

  const next = user.status === "inactive" ? "active" : "inactive";
  const result = setUserStatus(email, next);

  if (result.ok) {
    showToast(next === "inactive" ? "User deactivated." : "User activated.");
    renderUsers();
  } else {
    showToast(result.error, "error");
  }
}

// Delete with a confirmation first.
function askDeleteUser(email) {
  const user = getUserByEmail(email);

  confirmDialog({
    title: "Delete user",
    message:
      "Delete " + (user ? user.name : email) + "? Their registrations " +
      "will also be removed. This cannot be undone.",
    confirmLabel: "Delete",
    onConfirm: function () {
      const result = deleteUser(email);

      if (result.ok) {
        showToast("User deleted.");
      } else {
        // For example: you cannot delete your own account.
        showToast(result.error, "error");
      }

      renderUsers();
    },
  });
}

// ---------- Filters ----------
roleFilter.addEventListener("change", renderUsers);
departmentFilter.addEventListener("change", renderUsers);
userSearch.addEventListener("input", renderUsers);

clearFilters.addEventListener("click", function () {
  roleFilter.value = "";
  departmentFilter.value = "";
  userSearch.value = "";
  renderUsers();
});

// ---------- First draw ----------
fillDepartmentOptions();
renderUsers();
