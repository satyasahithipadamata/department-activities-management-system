/* =========================================================
   DAMS Admin - Manage Activities page
   Draws the table with filters, plus the View (details) and
   Edit modals. Deleting also removes the registrations.
   Data access lives in js/data.js.
   ========================================================= */

const activityTable = document.getElementById("activity-table");
const activityEmpty = document.getElementById("activity-empty");
const activityCount = document.getElementById("activity-count");

const departmentFilter = document.getElementById("filter-department");
const typeFilter = document.getElementById("filter-type");
const statusFilter = document.getElementById("filter-status");
const activitySearch = document.getElementById("activity-search");
const clearFilters = document.getElementById("clear-filters");

const viewModal = document.getElementById("view-modal");
const viewDetails = document.getElementById("view-details");

const editModal = document.getElementById("edit-modal");
const editForm = document.getElementById("edit-form");

// The activity currently open in the edit modal.
let editingId = null;

// ---------- Fill the dropdowns ----------
function fillDepartmentOptions() {
  departmentFilter.innerHTML =
    '<option value="">All departments</option>' +
    getDepartments()
      .map(function (department) {
        return (
          '<option value="' + escapeHtml(department.code) + '">' +
          escapeHtml(department.code) + "</option>"
        );
      })
      .join("");

  document.getElementById("activity-department").innerHTML = getDepartments()
    .map(function (department) {
      return (
        '<option value="' + escapeHtml(department.code) + '">' +
        escapeHtml(department.code) + "</option>"
      );
    })
    .join("");

  document.getElementById("activity-departments").innerHTML = getDepartments()
    .map(function (department) {
      return (
        '<option value="' + escapeHtml(department.code) + '">' +
        escapeHtml(department.code) + "</option>"
      );
    })
    .join("");
}

// ---------- Draw the table ----------
function renderActivities() {
  const query = activitySearch.value.trim().toLowerCase();
  const department = departmentFilter.value;
  const type = typeFilter.value;
  const status = statusFilter.value;

  const visible = getActivities().filter(function (activity) {
    const matchesDepartment = !department || activity.department === department;
    const matchesType = !type || activity.type === type;
    const matchesStatus =
      !status || status === "ALL" ||
      getActivityStatus(activity) === status;
    const text =
      activity.title.toLowerCase() + " " + activity.venue.toLowerCase();
    const matchesQuery = !query || text.indexOf(query) !== -1;

    return (
      matchesDepartment && matchesType && matchesStatus && matchesQuery
    );
  });

  activityTable.innerHTML = visible
    .map(function (activity) {
      const status = getActivityStatus(activity);
      const cancelButton =
        status === ACTIVITY_STATUS.CANCELLED
          ? ""
          : '<button class="btn-mini btn-cancel" type="button" data-id="' +
            activity.id + '">Cancel</button>';

      return (
        "<tr>" +
        "<td>" + escapeHtml(activity.title) + "</td>" +
        "<td>" + escapeHtml(activity.type) + "</td>" +
        "<td>" + escapeHtml(activity.department) + "</td>" +
        "<td>" + formatDate(activity.date) + "<br />" +
        escapeHtml(activity.time) + "</td>" +
        "<td>" + escapeHtml(activity.venue) + "</td>" +
        "<td>" + getRegisteredCount(activity.id) + " / " +
        activity.maxParticipants + "</td>" +
        "<td>" + formatDate(activity.registrationDeadline) + "</td>" +
        "<td>" + escapeHtml(activity.postedBy) + "</td>" +
        "<td>" + statusBadge(status) + "</td>" +
        '<td><div class="row-actions">' +
        '<button class="btn-mini btn-view" type="button" data-id="' +
        activity.id + '">View</button>' +
        '<button class="btn-mini btn-edit" type="button" data-id="' +
        activity.id + '">Edit</button>' +
        cancelButton +
        '<button class="btn-mini btn-remove" type="button" data-id="' +
        activity.id + '">Delete</button>' +
        "</div></td>" +
        "</tr>"
      );
    })
    .join("");

  activityEmpty.hidden = visible.length > 0;
  activityCount.textContent = visible.length + " activit" +
    (visible.length === 1 ? "y" : "ies");
}

// ---------- View details modal ----------
function openViewActivity(id) {
  const activity = getActivityById(id);

  if (!activity) {
    showToast("Activity not found.", "error");
    return;
  }

  const seatsLeft =
    activity.maxParticipants - getRegisteredCount(activity.id);

  const departments = activity.eligibility.departments.join(", ");
  const years = activity.eligibility.years.join(", ");

  viewDetails.innerHTML =
    "<div><dt>Title</dt><dd>" + escapeHtml(activity.title) + "</dd></div>" +
    "<div><dt>Type</dt><dd>" + escapeHtml(activity.type) + "</dd></div>" +
    "<div><dt>Department</dt><dd>" + escapeHtml(activity.department) + "</dd></div>" +
    "<div><dt>Date &amp; time</dt><dd>" + formatDate(activity.date) +
    " &middot; " + escapeHtml(activity.time) + "</dd></div>" +
    "<div><dt>Venue</dt><dd>" + escapeHtml(activity.venue) + "</dd></div>" +
    "<div><dt>Registration opens</dt><dd>" +
    (activity.registrationStart
      ? formatDate(activity.registrationStart)
      : "\u2014") + "</dd></div>" +
    "<div><dt>Registration deadline</dt><dd>" +
    formatDate(activity.registrationDeadline) + "</dd></div>" +
    "<div><dt>Seats left</dt><dd>" + seatsLeft + " of " +
    activity.maxParticipants + "</dd></div>" +
    "<div><dt>Eligible departments</dt><dd>" +
    escapeHtml(departments) + "</dd></div>" +
    "<div><dt>Eligible years</dt><dd>" + escapeHtml(years) + "</dd></div>" +
    "<div><dt>Status</dt><dd>" +
    statusBadge(getActivityStatus(activity)) + "</dd></div>" +
    "<div><dt>Posted by</dt><dd>" + escapeHtml(activity.postedBy) + "</dd></div>" +
    "<p>" + escapeHtml(activity.description) + "</p>";

  openModal(viewModal);
}

// ---------- Edit modal ----------
function openEditActivity(id) {
  const activity = getActivityById(id);

  if (!activity) {
    showToast("Activity not found.", "error");
    return;
  }

  editingId = id;

  // Fill the simple fields.
  document.getElementById("activity-title").value = activity.title;
  document.getElementById("activity-type").value = activity.type;
  document.getElementById("activity-department").value = activity.department;
  document.getElementById("activity-date").value = activity.date;
  document.getElementById("activity-time").value = activity.time;
  document.getElementById("activity-venue").value = activity.venue;
  document.getElementById("activity-deadline").value =
    activity.registrationDeadline;
  document.getElementById("activity-registration-start").value =
    activity.registrationStart || "";
  document.getElementById("activity-limit").value = activity.maxParticipants;
  document.getElementById("activity-description").value = activity.description;

  // Eligibility years.
  document.querySelectorAll(".year-check").forEach(function (checkbox) {
    checkbox.checked =
      activity.eligibility.years.indexOf(Number(checkbox.value)) !== -1;
  });

  // Eligibility departments.
  const all = activity.eligibility.departments.indexOf("All") !== -1;
  document.getElementById("all-departments").checked = all;

  const select = document.getElementById("activity-departments");
  Array.prototype.forEach.call(select.options, function (option) {
    option.selected = !all && activity.eligibility.departments.indexOf(option.value) !== -1;
  });
  select.disabled = all;

  openModal(editModal);
}

// "Open to all departments" tick box enables / disables the list.
document.getElementById("all-departments").addEventListener("change", function () {
  document.getElementById("activity-departments").disabled = this.checked;
});

// Small helper for inline errors.
function showFieldError(element, message) {
  element.textContent = message;
}

editForm.addEventListener("submit", function (event) {
  event.preventDefault();

  // --- Inline validation ---
  let valid = true;
  [
    "title", "date", "time", "venue", "deadline",
    "registration-start", "limit", "description",
  ]
    .forEach(function (name) {
      showFieldError(document.getElementById("activity-" + name + "-error"), "");
    });
  showFieldError(document.getElementById("activity-years-error"), "");
  showFieldError(document.getElementById("activity-departments-error"), "");
  document.getElementById("edit-form-error").textContent = "";

  if (!document.getElementById("activity-title").value.trim()) {
    showFieldError(document.getElementById("activity-title-error"),
      "Please enter the title.");
    valid = false;
  }

  if (!document.getElementById("activity-date").value) {
    showFieldError(document.getElementById("activity-date-error"),
      "Please choose the date.");
    valid = false;
  }

  if (!document.getElementById("activity-time").value.trim()) {
    showFieldError(document.getElementById("activity-time-error"),
      "Please enter the time.");
    valid = false;
  }

  if (!document.getElementById("activity-venue").value.trim()) {
    showFieldError(document.getElementById("activity-venue-error"),
      "Please enter the venue.");
    valid = false;
  }

  if (!document.getElementById("activity-deadline").value) {
    showFieldError(document.getElementById("activity-deadline-error"),
      "Please choose the deadline.");
    valid = false;
  }

  const registrationStart =
    document.getElementById("activity-registration-start").value;
  const registrationDeadline =
    document.getElementById("activity-deadline").value;

  if (registrationStart && registrationStart > registrationDeadline) {
    showFieldError(document.getElementById("activity-registration-start-error"),
      "Registration must open on or before the deadline.");
    valid = false;
  }

  if (!document.getElementById("activity-limit").value) {
    showFieldError(document.getElementById("activity-limit-error"),
      "Please enter the participant limit.");
    valid = false;
  }

  if (!document.getElementById("activity-description").value.trim()) {
    showFieldError(document.getElementById("activity-description-error"),
      "Please enter the description.");
    valid = false;
  }

  // Years: at least one ticked.
  const years = Array.prototype.map.call(
    document.querySelectorAll(".year-check:checked"),
    function (checkbox) {
      return Number(checkbox.value);
    }
  );

  if (years.length === 0) {
    showFieldError(document.getElementById("activity-years-error"),
      "Please choose at least one year.");
    valid = false;
  }

  // Departments: "all" or at least one selected.
  const all = document.getElementById("all-departments").checked;
  const departments = all
    ? ["All"]
    : Array.prototype.map.call(
        document.getElementById("activity-departments").selectedOptions,
        function (option) {
          return option.value;
        }
      );

  if (!all && departments.length === 0) {
    showFieldError(document.getElementById("activity-departments-error"),
      "Please choose at least one department, or tick 'all departments'.");
    valid = false;
  }

  if (!valid) {
    return;
  }

  // --- Save through js/data.js (it checks the deadline,
  // the limit and the number already registered). ---
  const result = updateActivity(editingId, {
    title: document.getElementById("activity-title").value.trim(),
    type: document.getElementById("activity-type").value,
    department: document.getElementById("activity-department").value,
    date: document.getElementById("activity-date").value,
    time: document.getElementById("activity-time").value.trim(),
    venue: document.getElementById("activity-venue").value.trim(),
    registrationDeadline: document.getElementById("activity-deadline").value,
    registrationStart: registrationStart,
    maxParticipants: document.getElementById("activity-limit").value,
    description: document.getElementById("activity-description").value.trim(),
    eligibility: { departments: departments, years: years },
  });

  if (result.ok) {
    closeModal(editModal);
    showToast("Activity updated.");
    renderActivities();
  } else {
    document.getElementById("edit-form-error").textContent = result.error;
  }
});

// ---------- Cancel ----------
function askCancelActivity(id) {
  const activity = getActivityById(id);

  if (!activity) {
    return;
  }

  confirmDialog({
    title: "Cancel activity",
    message:
      "Cancel \"" + activity.title + "\"? Existing registrations will be " +
      "kept, but no new registrations will be accepted.",
    confirmLabel: "Cancel activity",
    onConfirm: function () {
      const result = cancelActivity(id);

      if (!result.ok) {
        showToast(result.error, "error");
        return;
      }

      showToast("Activity cancelled.");
      renderActivities();
    },
  });
}

// ---------- Delete ----------
function askDeleteActivity(id) {
  const activity = getActivityById(id);

  if (!activity) {
    return;
  }

  confirmDialog({
    title: "Delete activity",
    message:
      "Delete \"" + activity.title + "\"? All of its registrations " +
      "will also be removed. This cannot be undone.",
    confirmLabel: "Delete",
    onConfirm: function () {
      deleteActivity(id);
      showToast("Activity deleted.");
      renderActivities();
    },
  });
}

// ---------- Row buttons ----------
activityTable.addEventListener("click", function (event) {
  const button = event.target.closest("button");

  if (!button) {
    return;
  }

  const id = Number(button.dataset.id);

  if (button.classList.contains("btn-view")) {
    openViewActivity(id);
  } else if (button.classList.contains("btn-edit")) {
    openEditActivity(id);
  } else if (button.classList.contains("btn-cancel")) {
    askCancelActivity(id);
  } else {
    askDeleteActivity(id);
  }
});

// ---------- Filters ----------
departmentFilter.addEventListener("change", renderActivities);
typeFilter.addEventListener("change", renderActivities);
statusFilter.addEventListener("change", renderActivities);
activitySearch.addEventListener("input", renderActivities);

clearFilters.addEventListener("click", function () {
  departmentFilter.value = "";
  typeFilter.value = "";
  statusFilter.value = "ALL";
  activitySearch.value = "";
  renderActivities();
});

// ---------- First draw ----------
fillDepartmentOptions();
renderActivities();
