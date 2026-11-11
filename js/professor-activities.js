/* =========================================================
   DAMS Coordinator - My Activities
   Lists only the activities posted by this coordinator's
   department, with filters, a details modal, cancel and
   delete actions. Data access lives in js/data.js.
   ========================================================= */

// The logged-in coordinator (saved by js/login.js).
const coordinator = getCurrentStudent();

const activityTable = document.getElementById("activity-table");
const activityEmpty = document.getElementById("activity-empty");
const activityEmptyText = document.getElementById("activity-empty-text");
const emptyPostLink = document.getElementById("empty-post-link");
const activityCount = document.getElementById("activity-count");

const statusFilter = document.getElementById("filter-status");
const typeFilter = document.getElementById("filter-type");
const activitySearch = document.getElementById("activity-search");
const clearFiltersButton = document.getElementById("clear-filters");

const viewModal = document.getElementById("view-modal");
const viewDetails = document.getElementById("view-details");

const cancelModal = document.getElementById("cancel-modal");
const cancelForm = document.getElementById("cancel-form");
const cancelMessage = document.getElementById("cancel-message");
const cancelReason = document.getElementById("cancel-reason");

// The activity currently open in the cancel dialog.
let cancelTargetId = null;

// ---------- Helpers ----------

// Only this coordinator's department can ever be listed.
function getOwnActivities() {
  return getActivitiesForDepartment(coordinator.department);
}

function timeRange(activity) {
  if (!activity.time) {
    return "Time TBC";
  }

  return activity.endTime
    ? activity.time + " - " + activity.endTime
    : activity.time;
}

// Old saved activities may not have a participant limit.
function limitOf(activity) {
  return Number(activity.maxParticipants) || 0;
}

function canEdit(activity) {
  const status = getActivityStatus(activity);
  return (
    status !== ACTIVITY_STATUS.COMPLETED &&
    status !== ACTIVITY_STATUS.CANCELLED
  );
}

function canCancel(activity) {
  const status = getActivityStatus(activity);
  return (
    status !== ACTIVITY_STATUS.COMPLETED &&
    status !== ACTIVITY_STATUS.CANCELLED
  );
}

// ---------- Filters ----------

function fillTypeOptions() {
  const types = [];

  getOwnActivities().forEach(function (activity) {
    if (activity.type && types.indexOf(activity.type) === -1) {
      types.push(activity.type);
    }
  });

  typeFilter.innerHTML =
    '<option value="">All types</option>' +
    types
      .sort()
      .map(function (type) {
        return (
          '<option value="' +
          escapeHtml(type) +
          '">' +
          escapeHtml(type) +
          "</option>"
        );
      })
      .join("");
}

function getFilteredActivities() {
  const status = statusFilter.value;
  const type = typeFilter.value;
  const search = activitySearch.value.trim().toLowerCase();

  return getOwnActivities().filter(function (activity) {
    if (status !== "ALL" && getActivityStatus(activity) !== status) {
      return false;
    }

    if (type && activity.type !== type) {
      return false;
    }

    if (search) {
      const title = String(activity.title || "").toLowerCase();
      const venue = String(activity.venue || "").toLowerCase();

      if (title.indexOf(search) === -1 && venue.indexOf(search) === -1) {
        return false;
      }
    }

    return true;
  });
}

// ---------- Table rows ----------

function actionButtons(activity) {
  const id = activity.id;
  const buttons = [];

  buttons.push(
    '<button class="btn-mini btn-view" type="button" data-action="view" data-id="' +
      id +
      '">View</button>'
  );

  if (canEdit(activity)) {
    buttons.push(
      '<a class="btn-mini btn-edit" href="professor-post-activity.html?editId=' +
        id +
        '">Edit</a>'
    );
  } else {
    buttons.push(
      '<span class="btn-mini is-disabled" aria-disabled="true" title="Completed and cancelled activities cannot be edited">Edit</span>'
    );
  }

  if (canCancel(activity)) {
    buttons.push(
      '<button class="btn-mini btn-cancel" type="button" data-action="cancel" data-id="' +
        id +
        '">Cancel</button>'
    );
  }

  buttons.push(
    '<button class="btn-mini btn-delete" type="button" data-action="delete" data-id="' +
      id +
      '">Delete</button>'
  );

  buttons.push(
    '<a class="btn-mini btn-registrations" href="professor-registrations.html?activityId=' +
      id +
      '">Registrations</a>'
  );

  return '<div class="row-actions">' + buttons.join("") + "</div>";
}

function createRow(activity) {
  const status = getActivityStatus(activity);
  const registered = getRegisteredCount(activity.id);
  const limit = limitOf(activity);

  return (
    "<tr>" +
    '<td data-label="Title"><strong>' +
    escapeHtml(activity.title) +
    "</strong></td>" +
    '<td data-label="Type">' +
    escapeHtml(activity.type) +
    "</td>" +
    '<td data-label="Date & Time">' +
    escapeHtml(formatDate(activity.date)) +
    "<br /><span class=\"cell-sub\">" +
    escapeHtml(timeRange(activity)) +
    "</span></td>" +
    '<td data-label="Venue">' +
    escapeHtml(activity.venue) +
    "</td>" +
    '<td data-label="Registered">' +
    registered +
    " / " +
    limit +
    "</td>" +
    '<td data-label="Deadline">' +
    escapeHtml(formatDate(activity.registrationDeadline)) +
    "</td>" +
    '<td data-label="Status">' +
    statusBadge(status) +
    "</td>" +
    '<td data-label="Actions">' +
    actionButtons(activity) +
    "</td>" +
    "</tr>"
  );
}

function renderActivities() {
  const all = getOwnActivities();
  const rows = getFilteredActivities();

  activityTable.innerHTML = rows.map(createRow).join("");

  if (all.length === 0) {
    activityEmptyText.textContent = "No activities yet";
    emptyPostLink.hidden = false;
    activityCount.textContent = "";
  } else if (rows.length === 0) {
    activityEmptyText.textContent = "No activities match your filters";
    emptyPostLink.hidden = true;
    activityCount.textContent = "0 of " + all.length + " activities";
  } else {
    activityCount.textContent =
      rows.length + " of " + all.length + " activities";
  }

  activityEmpty.hidden = rows.length > 0;
}

// ---------- View modal ----------

function detailRow(label, value) {
  return (
    "<div><dt>" +
    escapeHtml(label) +
    "</dt><dd>" +
    escapeHtml(value) +
    "</dd></div>"
  );
}

function openViewModal(activity) {
  const status = getActivityStatus(activity);
  const registered = getRegisteredCount(activity.id);
  const limit = limitOf(activity);
  const seatsLeft = Math.max(0, limit - registered);

  viewDetails.innerHTML =
    detailRow("Title", activity.title) +
    detailRow("Type", activity.type) +
    detailRow("Department", getDepartmentLabel(activity.department)) +
    detailRow("Date", formatDate(activity.date)) +
    detailRow("Time", timeRange(activity)) +
    detailRow("Venue", activity.venue) +
    detailRow("Registration opens", formatDate(activity.registrationStart)) +
    detailRow("Registration deadline", formatDate(activity.registrationDeadline)) +
    detailRow("Participants", registered + " / " + limit) +
    detailRow("Seats left", String(seatsLeft)) +
    detailRow("Eligibility", getEligibilityText(activity)) +
    detailRow("Posted by", activity.postedBy || coordinator.name || "Coordinator") +
    detailRow("Status", STATUS_LABELS[status] || status) +
    (activity.cancelled && activity.cancelReason
      ? detailRow("Cancel reason", activity.cancelReason)
      : "") +
    '<div class="details-description"><dt>Description</dt><dd>' +
    escapeHtml(activity.description) +
    "</dd></div>";

  openModal(viewModal);

  // The details modal has no form field, so move focus to Close.
  const closeButton = viewModal.querySelector(".dams-modal-close");

  if (closeButton) {
    closeButton.focus();
  }
}

// ---------- Cancel / delete ----------

function openCancelModal(activity) {
  cancelTargetId = activity.id;
  cancelMessage.textContent =
    'Cancel "' +
    activity.title +
    '"? Existing registrations will be kept, but students can no ' +
    "longer register.";
  cancelReason.value = "";
  openModal(cancelModal);
}

function askDelete(activity) {
  const registered = getRegisteredCount(activity.id);

  if (registered > 0) {
    showToast(
      "This activity has " +
        registered +
        " registration(s). Cancel the activity instead.",
      "error"
    );
    return;
  }

  confirmDialog({
    title: "Delete activity",
    message:
      'Delete "' +
      activity.title +
      '"? This permanently removes the activity and cannot be undone.',
    confirmLabel: "Delete",
    onConfirm: function () {
      deleteActivity(activity.id);
      fillTypeOptions();
      renderActivities();
      showToast("Activity deleted.");
    },
  });
}

// ---------- Events ----------

statusFilter.addEventListener("change", renderActivities);
typeFilter.addEventListener("change", renderActivities);
activitySearch.addEventListener("input", renderActivities);

clearFiltersButton.addEventListener("click", function () {
  statusFilter.value = "ALL";
  typeFilter.value = "";
  activitySearch.value = "";
  renderActivities();
});

activityTable.addEventListener("click", function (event) {
  const button = event.target.closest("[data-action]");

  if (!button) {
    return;
  }

  const activity = getActivityById(Number(button.dataset.id));

  // Guard against stale rows or another department's activity.
  if (!activity || activity.department !== coordinator.department) {
    renderActivities();
    return;
  }

  const action = button.dataset.action;

  if (action === "view") {
    openViewModal(activity);
  } else if (action === "cancel") {
    openCancelModal(activity);
  } else if (action === "delete") {
    askDelete(activity);
  }
});

cancelForm.addEventListener("submit", function (event) {
  event.preventDefault();

  if (!cancelTargetId) {
    return;
  }

  const activity = getActivityById(cancelTargetId);

  if (!activity || activity.department !== coordinator.department) {
    closeModal(cancelModal);
    renderActivities();
    return;
  }

  const result = cancelActivity(cancelTargetId, cancelReason.value);

  if (!result.ok) {
    showToast(result.error, "error");
    return;
  }

  closeModal(cancelModal);
  cancelTargetId = null;
  renderActivities();
  showToast("Activity cancelled.");
});

// ---------- Start the page ----------
fillTypeOptions();
renderActivities();
