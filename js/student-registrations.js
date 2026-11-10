/* =========================================================
   DAMS Student - My Registrations
   Lists the logged-in student's registrations, filters them
   and handles cancellations with a confirmation popup.
   ========================================================= */

// The logged-in student (saved by js/login.js).
const student = getCurrentStudent();
const studentEmail = student.email;

// ---------- Page elements ----------
const registrationsBody = document.getElementById("registrations-body");
const registrationsTableWrap = document.getElementById("registrations-table-wrap");
const registrationsEmpty = document.getElementById("registrations-empty");
const registrationsFilteredEmpty = document.getElementById(
  "registrations-filtered-empty"
);
const registrationSummary = document.getElementById("registration-summary");
const searchInput = document.getElementById("registration-search");
const statusFilter = document.getElementById("registration-status-filter");
const clearFiltersButton = document.getElementById(
  "registration-clear-filters"
);
const emptyClearButton = document.getElementById(
  "registrations-empty-clear"
);

const cancelModal = document.getElementById("cancel-modal");
const cancelModalClose = document.getElementById("cancel-modal-close");
const cancelModalMessage = document.getElementById("cancel-modal-message");
const cancelKeepButton = document.getElementById("cancel-keep");
const cancelConfirmButton = document.getElementById("cancel-confirm");

let pendingCancelActivityId = null;

// ---------- Helpers ----------
function getMyActivities() {
  return getRegisteredActivitiesForStudent(studentEmail);
}

function getStatusClass(status) {
  if (status === "completed") {
    return "status-completed";
  }

  if (status === "ongoing") {
    return "status-ongoing";
  }

  return "status-upcoming";
}

function sortByDate(activities) {
  const order = { upcoming: 0, ongoing: 1, completed: 2 };

  return activities.slice().sort(function (a, b) {
    const statusDifference =
      (order[getRegistrationStatus(a)] === undefined
        ? 3
        : order[getRegistrationStatus(a)]) -
      (order[getRegistrationStatus(b)] === undefined
        ? 3
        : order[getRegistrationStatus(b)]);

    if (statusDifference !== 0) {
      return statusDifference;
    }

    return String(a.date).localeCompare(String(b.date));
  });
}

function getFilteredActivities(activities) {
  const search = searchInput.value.trim().toLowerCase();
  const wantedStatus = statusFilter.value;

  return activities.filter(function (activity) {
    const searchText = [
      activity.title,
      activity.type,
      activity.department,
      getDepartmentShortName(activity.department),
      activity.venue,
    ]
      .join(" ")
      .toLowerCase();

    const matchesSearch = !search || searchText.indexOf(search) !== -1;
    const matchesStatus =
      wantedStatus === "all" ||
      getRegistrationStatus(activity) === wantedStatus;

    return matchesSearch && matchesStatus;
  });
}

// ---------- Summary line ----------
function renderSummary() {
  const activities = getMyActivities();
  const upcoming = activities.filter(function (activity) {
    return getRegistrationStatus(activity) === "upcoming";
  }).length;
  const completed = activities.filter(function (activity) {
    return getRegistrationStatus(activity) === "completed";
  }).length;

  registrationSummary.textContent =
    "Total registrations: " +
    activities.length +
    " · Upcoming: " +
    upcoming +
    " · Completed: " +
    completed;
}

// ---------- Build one table row ----------
function createRegistrationRow(activity) {
  const status = getRegistrationStatus(activity);
  const statusLabel = getRegistrationStatusLabel(activity);
  const canCancel = canCancelRegistration(activity);
  const cancelTitle = canCancel
    ? "Cancel registration for " + activity.title
    : "Cancellation closes once the activity has started";
  const cancelButton = canCancel
    ? `<button
         type="button"
         class="btn-cancel"
         data-cancel-id="${activity.id}"
         aria-label="${escapeHtml(cancelTitle)}"
       >Cancel</button>`
    : `<button
         type="button"
         class="btn-cancel"
         disabled
         aria-label="${escapeHtml(cancelTitle)}"
         title="${escapeHtml(cancelTitle)}"
       >Cancel</button>`;

  return `
    <tr>
      <td data-label="Activity">
        <span class="cell-title">${escapeHtml(activity.title)}</span>
        <span class="table-subtext">
          ${getRegisteredCount(activity.id)} / ${activity.maxParticipants} registered
        </span>
      </td>
      <td data-label="Type">${escapeHtml(activity.type)}</td>
      <td data-label="Department">${escapeHtml(getDepartmentLabel(activity.department))}</td>
      <td data-label="Date &amp; time">
        ${formatDate(activity.date)} &middot; ${escapeHtml(activity.time)}
      </td>
      <td data-label="Venue">${escapeHtml(activity.venue)}</td>
      <td data-label="Status">
        <span class="status-badge ${getStatusClass(status)}">${statusLabel}</span>
      </td>
      <td data-label="Action">${cancelButton}</td>
    </tr>`;
}

// ---------- Draw the table ----------
function renderRegistrations() {
  const activities = getMyActivities();
  const filteredActivities = getFilteredActivities(sortByDate(activities));

  renderSummary();

  if (!activities.length) {
    registrationsTableWrap.hidden = true;
    registrationsFilteredEmpty.hidden = true;
    registrationsEmpty.hidden = false;
    return;
  }

  registrationsEmpty.hidden = true;

  if (!filteredActivities.length) {
    registrationsTableWrap.hidden = true;
    registrationsFilteredEmpty.hidden = false;
    return;
  }

  registrationsTableWrap.hidden = false;
  registrationsFilteredEmpty.hidden = true;
  registrationsBody.innerHTML = filteredActivities
    .map(createRegistrationRow)
    .join("");
}

// ---------- Clear filters ----------
function clearFilters() {
  searchInput.value = "";
  statusFilter.value = "all";
  renderRegistrations();
}

// ---------- Cancel confirmation ----------
function openCancelModal(activityId) {
  const activity = getActivityById(activityId);

  if (!activity) {
    showToast("Activity not found.", "error");
    return;
  }

  if (!canCancelRegistration(activity)) {
    showToast(
      "This activity has already started, so it can no longer be cancelled.",
      "error"
    );
    renderRegistrations();
    return;
  }

  pendingCancelActivityId = activityId;
  cancelModalMessage.textContent =
    'Cancel your registration for "' +
    activity.title +
    '"? Your seat will be released for another student.';
  openModal(cancelModal, cancelKeepButton);
}

function closeCancelModal() {
  closeModal(cancelModal);
  pendingCancelActivityId = null;
}

function confirmCancel() {
  const activity = pendingCancelActivityId
    ? getActivityById(pendingCancelActivityId)
    : null;

  if (!activity) {
    closeCancelModal();
    return;
  }

  if (!canCancelRegistration(activity)) {
    closeCancelModal();
    showToast(
      "This activity has already started, so it can no longer be cancelled.",
      "error"
    );
    renderRegistrations();
    return;
  }

  cancelRegistration(studentEmail, activity.id);
  closeCancelModal();
  showToast("Your registration has been cancelled.", "success");
  renderRegistrations();
}

// ---------- Event listeners ----------
registrationsBody.addEventListener("click", function (event) {
  const cancelButton = event.target.closest("[data-cancel-id]");

  if (!cancelButton || cancelButton.disabled) {
    return;
  }

  openCancelModal(Number(cancelButton.dataset.cancelId));
});

cancelModalClose.addEventListener("click", closeCancelModal);
cancelKeepButton.addEventListener("click", closeCancelModal);
cancelConfirmButton.addEventListener("click", confirmCancel);

cancelModal.addEventListener("click", function (event) {
  if (event.target === cancelModal) {
    closeCancelModal();
  }
});

cancelModal.addEventListener("keydown", function (event) {
  handleModalKeydown(event, cancelModal, closeCancelModal);
});

searchInput.addEventListener("input", renderRegistrations);
statusFilter.addEventListener("change", renderRegistrations);
clearFiltersButton.addEventListener("click", clearFilters);
emptyClearButton.addEventListener("click", clearFilters);

// ---------- Start the page ----------
renderRegistrations();
