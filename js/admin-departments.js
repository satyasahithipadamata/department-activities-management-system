/* =========================================================
   DAMS Admin - Manage Departments page
   Draws the table, and handles the Add / Edit / Delete
   actions. All data access goes through js/data.js.
   ========================================================= */

const departmentSearch = document.getElementById("department-search");
const departmentTable = document.getElementById("department-table");
const departmentEmpty = document.getElementById("department-empty");
const departmentCount = document.getElementById("department-count");
const departmentModal = document.getElementById("department-modal");
const departmentForm = document.getElementById("department-form");
const departmentModalTitle = document.getElementById("department-modal-title");

const nameInput = document.getElementById("department-name");
const codeInput = document.getElementById("department-code");
const nameError = document.getElementById("department-name-error");
const codeError = document.getElementById("department-code-error");
const formError = document.getElementById("department-form-error");

// null means "adding", a code means "editing that department".
let editingCode = null;

// ---------- Draw the table ----------
function renderDepartments() {
  const query = departmentSearch.value.trim().toLowerCase();

  const departments = getDepartments().filter(function (department) {
    const text =
      department.name.toLowerCase() + " " + department.code.toLowerCase();
    return text.indexOf(query) !== -1;
  });

  const users = getUsers();
  const activities = getActivities();

  departmentTable.innerHTML = departments
    .map(function (department) {
      // Counts are calculated live, so they are always correct.
      const students = users.filter(function (user) {
        return user.department === department.code && user.role === "student";
      }).length;

      const coordinators = users.filter(function (user) {
        return user.department === department.code && user.role === "professor";
      }).length;

      const activityCount = activities.filter(function (activity) {
        return activity.department === department.code;
      }).length;

      return (
        "<tr>" +
        "<td>" + escapeHtml(department.name) + "</td>" +
        '<td><span class="code-chip">' + escapeHtml(department.code) + "</span></td>" +
        "<td>" + students + "</td>" +
        "<td>" + coordinators + "</td>" +
        "<td>" + activityCount + "</td>" +
        '<td><div class="row-actions">' +
        '<button class="btn-mini btn-edit" type="button" data-code="' +
        escapeHtml(department.code) + '">Edit</button>' +
        '<button class="btn-mini btn-remove" type="button" data-code="' +
        escapeHtml(department.code) + '">Delete</button>' +
        "</div></td>" +
        "</tr>"
      );
    })
    .join("");

  // Empty state and the little counter text.
  departmentEmpty.hidden = departments.length > 0;
  departmentCount.textContent = departments.length + " department(s)";
}

// ---------- Add / Edit modal ----------

// Open the modal in "add" mode.
document.getElementById("add-department-btn").addEventListener("click", function () {
  editingCode = null;
  departmentModalTitle.textContent = "Add Department";
  nameInput.value = "";
  codeInput.value = "";
  openModal(departmentModal);
});

// Open the modal in "edit" mode with the old values.
function openEditDepartment(code) {
  const department = getDepartments().find(function (item) {
    return item.code === code;
  });

  if (!department) {
    showToast("Department not found.", "error");
    return;
  }

  editingCode = code;
  departmentModalTitle.textContent = "Edit Department";
  nameInput.value = department.name;
  codeInput.value = department.code;
  openModal(departmentModal);
}

// Show a small red message under a field.
function showFieldError(errorElement, message) {
  errorElement.textContent = message;
}

// Save the form (add or edit).
departmentForm.addEventListener("submit", function (event) {
  event.preventDefault();

  // Inline validation.
  let valid = true;
  showFieldError(nameError, "");
  showFieldError(codeError, "");
  formError.textContent = "";

  if (!nameInput.value.trim()) {
    showFieldError(nameError, "Please enter the department name.");
    valid = false;
  }

  if (!codeInput.value.trim()) {
    showFieldError(codeError, "Please enter the short code.");
    valid = false;
  }

  if (!valid) {
    return;
  }

  const result =
    editingCode === null
      ? addDepartment(nameInput.value, codeInput.value)
      : updateDepartment(editingCode, nameInput.value, codeInput.value);

  if (result.ok) {
    closeModal(departmentModal);
    showToast(
      editingCode === null ? "Department added." : "Department updated."
    );
    renderDepartments();
  } else {
    // Duplicate name/code and other problems from data.js.
    formError.textContent = result.error;
  }
});

// ---------- Row buttons (Edit / Delete) ----------
departmentTable.addEventListener("click", function (event) {
  const button = event.target.closest("button");

  if (!button) {
    return;
  }

  if (button.classList.contains("btn-edit")) {
    openEditDepartment(button.dataset.code);
  } else {
    askDeleteDepartment(button.dataset.code);
  }
});

// Ask first, then delete (if it is allowed).
function askDeleteDepartment(code) {
  confirmDialog({
    title: "Delete department",
    message: "Delete the department " + code + "? This cannot be undone.",
    confirmLabel: "Delete",
    onConfirm: function () {
      const result = deleteDepartment(code);

      if (result.ok) {
        showToast("Department deleted.");
      } else {
        // For example: the department still has users or activities.
        showToast(result.error, "error");
      }

      renderDepartments();
    },
  });
}

// ---------- Search box ----------
departmentSearch.addEventListener("input", renderDepartments);

// ---------- First draw ----------
renderDepartments();
