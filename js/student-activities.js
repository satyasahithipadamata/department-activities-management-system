/* =========================================================
   DAMS Student - Available Activities
   Shows every activity, filters the list, opens the details
   modal and handles the Register buttons.
   ========================================================= */

// The logged-in student (saved by js/login.js).
const student = getCurrentStudent();
const studentEmail = student.email;

// ---------- Page elements ----------
const activitiesGrid = document.getElementById("activities-grid");
const activitiesEmpty = document.getElementById("activities-empty");
const resultsCount = document.getElementById("results-count");
const searchInput = document.getElementById("activity-search");
const departmentFilter = document.getElementById("department-filter");
const typeFilter = document.getElementById("activity-type-filter");
const statusFilter = document.getElementById("activity-status-filter");
const clearFiltersButton = document.getElementById("clear-filters");
const emptyClearButton = document.getElementById("empty-clear");

const activityModal = document.getElementById("activity-modal");
const modalCloseButton = document.getElementById("modal-close");
const modalStatus = document.getElementById("modal-status");
const modalTitle = document.getElementById("modal-title");
const modalDescription = document.getElementById("modal-description");
const modalType = document.getElementById("modal-type");
const modalDepartment = document.getElementById("modal-department");
const modalDateTime = document.getElementById("modal-datetime");
const modalVenue = document.getElementById("modal-venue");
const modalDeadline = document.getElementById("modal-deadline");
const modalSeats = document.getElementById("modal-seats");
const modalEligibility = document.getElementById("modal-eligibility");
const modalRegisterButton = document.getElementById("modal-register");
const modalNote = document.getElementById("modal-note");

let activeModalActivityId = null;

// ---------- Inline SVG pictures ----------
const laptopIcon = `
  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor"
       stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"
       aria-hidden="true" focusable="false">
    <rect x="12" y="14" width="40" height="26" rx="3" />
    <path d="M8 48h48M27 48l1-8h8l1 8" />
    <path d="M21 22h12M21 28h18" />
  </svg>`;

const trophyIcon = `
  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor"
       stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"
       aria-hidden="true" focusable="false">
    <path d="M22 12h20v10a10 10 0 0 1-20 0V12z" />
    <path d="M22 16h-8v4a8 8 0 0 0 8 8M42 16h8v4a8 8 0 0 1-8 8" />
    <path d="M32 32v10M24 50h16M28 42h8v8h-8z" />
  </svg>`;

const bulbIcon = `
  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor"
       stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"
       aria-hidden="true" focusable="false">
    <path d="M32 10a14 14 0 0 0-8 25c1.5 1.3 2 3 2 5h12c0-2 .5-3.7 2-5a14 14 0 0 0-8-25z" />
    <path d="M26 45h12M27 50h10M32 4v2" />
  </svg>`;

const musicIcon = `
  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor"
       stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"
       aria-hidden="true" focusable="false">
    <path d="M26 46V16l22-4v30" />
    <circle cx="20" cy="46" r="6" />
    <circle cx="42" cy="42" r="6" />
    <path d="M26 24l22-4" />
  </svg>`;

const tagIcon = `
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
       stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"
       aria-hidden="true" focusable="false">
    <path d="M12 3l9 9-9 9-9-9V3h9z" />
    <circle cx="7.5" cy="7.5" r="1" />
  </svg>`;

const calendarIcon = `
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
       stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"
       aria-hidden="true" focusable="false">
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M8 3v4M16 3v4M3 10h18" />
  </svg>`;

const pinIcon = `
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
       stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"
       aria-hidden="true" focusable="false">
    <path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>`;

const peopleIcon = `
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
       stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"
       aria-hidden="true" focusable="false">
    <circle cx="9" cy="8" r="3" />
    <path d="M3 20c0-3 2.7-5 6-5s6 2 6 5" />
    <circle cx="17" cy="9" r="2.5" />
    <path d="M15 20c0-2.4 1.6-4 3.5-4S22 17.6 22 20" />
  </svg>`;

const clockIcon = `
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
       stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"
       aria-hidden="true" focusable="false">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>`;

// Pick a picture based on the activity type.
function getActivityIcon(activity) {
  if (activity.type === "Sports") {
    return trophyIcon;
  }

  if (activity.type === "Cultural") {
    return musicIcon;
  }

  if (activity.type === "Workshop") {
    return bulbIcon;
  }

  return laptopIcon;
}

// ---------- Register button state ----------
function getRegisterButtonConfig(activity) {
  const result = getRegistrationState(student, activity);

  if (result.state === "registered") {
    return {
      text: "Registered",
      className: "btn-register is-registered",
      disabled: true,
      note: "",
    };
  }

  if (result.state === "cancelled") {
    return {
      text: "Cancelled",
      className: "btn-register is-cancelled",
      disabled: true,
      note: result.reason,
    };
  }

  if (result.state === "completed") {
    return {
      text: "Completed",
      className: "btn-register is-completed",
      disabled: true,
      note: result.reason,
    };
  }

  if (result.state === "upcoming") {
    return {
      text: "Opens on " + formatDate(activity.registrationStart),
      className: "btn-register is-upcoming",
      disabled: true,
      note: result.reason,
    };
  }

  if (result.state === "closed") {
    return {
      text: "Closed",
      className: "btn-register is-closed",
      disabled: true,
      note: result.reason,
    };
  }

  if (result.state === "full") {
    return {
      text: "Full",
      className: "btn-register is-full",
      disabled: true,
      note: result.reason,
    };
  }

  if (result.state === "not-eligible") {
    return {
      text: "Not eligible",
      className: "btn-register is-not-eligible",
      disabled: true,
      note: result.reason,
    };
  }

  if (result.state === "not-found") {
    return {
      text: "Unavailable",
      className: "btn-register is-closed",
      disabled: true,
      note: result.reason,
    };
  }

  return {
    text: "Register",
    className: "btn-register",
    disabled: false,
    note: "",
  };
}

// ---------- Build one activity card ----------
function createActivityCard(activity, index) {
  const button = getRegisterButtonConfig(activity);
  const bannerClasses = [
    "banner-lavender",
    "banner-lavender-medium",
    "banner-lavender-light",
  ];
  const noteId = "activity-note-" + activity.id;
  const note = button.note
    ? `<p class="eligibility-note" id="${noteId}">${escapeHtml(button.note)}</p>`
    : "";

  return `
    <article class="event-card">
      <div class="event-banner ${bannerClasses[index % 3]}">
        <span class="status-badge ${getActivityStatusClass(activity)}">
          ${getActivityStatusLabel(activity)}
        </span>
        ${getActivityIcon(activity)}
      </div>

      <div class="event-body">
        <h3 class="event-title">${escapeHtml(activity.title)}</h3>

        <p class="event-meta">
          ${tagIcon}
          <span>${escapeHtml(activity.type)} &middot; ${escapeHtml(getDepartmentLabel(activity.department))}</span>
        </p>

        <p class="event-meta">
          ${calendarIcon}
          <span>${formatDate(activity.date)} &middot; ${escapeHtml(activity.time)}</span>
        </p>

        <p class="event-meta">
          ${pinIcon}
          <span>${escapeHtml(activity.venue)}</span>
        </p>

        <p class="event-meta">
          ${peopleIcon}
          <span>${getRegisteredCount(activity.id)} / ${activity.maxParticipants} registered</span>
        </p>

        <p class="event-meta">
          ${clockIcon}
          <span>Deadline: ${formatDate(activity.registrationDeadline)}</span>
        </p>

        <div class="event-actions">
          <button
            type="button"
            class="${button.className}"
            data-activity-id="${activity.id}"
            ${button.note ? `aria-describedby="${noteId}"` : ""}
            ${button.disabled ? "disabled" : ""}
          >${button.text}</button>

          <button
            type="button"
            class="btn-details"
            data-details-id="${activity.id}"
            aria-haspopup="dialog"
          >View Details</button>
        </div>

        ${note}
      </div>
    </article>`;
}

// ---------- Filtering ----------
// The filter dropdown still uses the old three words, so map the
// calculated status onto them without reading activity.status.
function getFilterStatus(activity) {
  const status = getActivityStatus(activity);

  if (status === ACTIVITY_STATUS.OPEN) {
    return "ongoing";
  }

  if (status === ACTIVITY_STATUS.UPCOMING) {
    return "upcoming";
  }

  return "past";
}

function getFilteredActivities() {
  const search = searchInput.value.trim().toLowerCase();
  const department = departmentFilter.value;
  const type = typeFilter.value;
  const status = statusFilter.value;

  return getActivities()
    .filter(function (activity) {
      const searchText = [
        activity.title,
        activity.department,
        getDepartmentShortName(activity.department),
        activity.venue,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch = !search || searchText.indexOf(search) !== -1;
      const matchesDepartment =
        department === "all" || activity.department === department;
      const matchesType = type === "all" || activity.type === type;
      const matchesStatus =
        status === "all" || getFilterStatus(activity) === status;

      return (
        matchesSearch && matchesDepartment && matchesType && matchesStatus
      );
    })
    .sort(function (a, b) {
      const order = { ongoing: 0, upcoming: 1, past: 2 };
      const aStatus = getFilterStatus(a);
      const bStatus = getFilterStatus(b);
      const statusDifference =
        (order[aStatus] === undefined ? 3 : order[aStatus]) -
        (order[bStatus] === undefined ? 3 : order[bStatus]);

      if (statusDifference !== 0) {
        return statusDifference;
      }

      return String(a.date).localeCompare(String(b.date));
    });
}

// ---------- Draw the cards ----------
function renderCards() {
  const filteredActivities = getFilteredActivities();

  if (!filteredActivities.length) {
    activitiesGrid.innerHTML = "";
    activitiesGrid.hidden = true;
    activitiesEmpty.hidden = false;
    resultsCount.textContent = "No activities found";
    return;
  }

  activitiesGrid.hidden = false;
  activitiesEmpty.hidden = true;
  resultsCount.textContent =
    filteredActivities.length +
    (filteredActivities.length === 1
      ? " activity found"
      : " activities found");
  activitiesGrid.innerHTML = filteredActivities
    .map(createActivityCard)
    .join("");
}

// ---------- Fill the filter dropdowns ----------
function populateFilters() {
  getDepartments().forEach(function (department) {
    const option = document.createElement("option");
    option.value = department.code;
    option.textContent = getDepartmentLabel(department.code);
    departmentFilter.appendChild(option);
  });

  getActivityTypes().forEach(function (type) {
    const option = document.createElement("option");
    option.value = type;
    option.textContent = type;
    typeFilter.appendChild(option);
  });
}

// ---------- Clear all filters ----------
function clearFilters() {
  searchInput.value = "";
  departmentFilter.value = "all";
  typeFilter.value = "all";
  statusFilter.value = "all";
  renderCards();
}

// ---------- Details modal ----------
function fillModal(activity) {
  const button = getRegisterButtonConfig(activity);

  modalStatus.className =
    "status-badge " + getActivityStatusClass(activity);
  modalStatus.textContent = getActivityStatusLabel(activity);
  modalTitle.textContent = activity.title;
  modalDescription.textContent = activity.description;
  modalType.textContent = activity.type;
  modalDepartment.textContent = getDepartmentLabel(activity.department);
  modalDateTime.textContent =
    formatDate(activity.date) + " at " + activity.time;
  modalVenue.textContent = activity.venue;
  modalDeadline.textContent = formatDate(activity.registrationDeadline);
  modalSeats.textContent =
    getSeatsLeft(activity.id) +
    " of " +
    activity.maxParticipants +
    " seats left";
  modalEligibility.textContent = getEligibilityText(activity);

  modalRegisterButton.className = button.className;
  modalRegisterButton.textContent = button.text;
  modalRegisterButton.disabled = button.disabled;
  modalRegisterButton.dataset.activityId = activity.id;

  modalNote.textContent = button.note;
  modalNote.hidden = !button.note;
}

function openActivityModal(activityId) {
  const activity = getActivityById(activityId);

  if (!activity) {
    showToast("Activity not found.", "error");
    return;
  }

  activeModalActivityId = activityId;
  fillModal(activity);
  openModal(activityModal, modalCloseButton);
}

function closeActivityModal() {
  closeModal(activityModal);
  activeModalActivityId = null;
}

// ---------- Register ----------
function handleRegister(activityId) {
  const activity = getActivityById(activityId);

  if (!activity) {
    showToast("Activity not found.", "error");
    return;
  }

  const result = registerForActivity(studentEmail, activityId);

  if (result.ok) {
    showToast(
      "Registered for " + activity.title + " successfully.",
      "success"
    );
    renderCards();

    if (activeModalActivityId === activityId) {
      fillModal(activity);
    }

    return;
  }

  showToast(
    result.message || "Could not register. Please try again.",
    "error"
  );
  renderCards();

  if (activeModalActivityId === activityId) {
    fillModal(activity);
  }
}

// ---------- Event listeners ----------
activitiesGrid.addEventListener("click", function (event) {
  const registerButton = event.target.closest(".btn-register");

  if (registerButton && !registerButton.disabled) {
    handleRegister(Number(registerButton.dataset.activityId));
    return;
  }

  const detailsButton = event.target.closest("[data-details-id]");

  if (detailsButton) {
    openActivityModal(Number(detailsButton.dataset.detailsId));
  }
});

modalRegisterButton.addEventListener("click", function () {
  if (modalRegisterButton.disabled) {
    return;
  }

  handleRegister(Number(modalRegisterButton.dataset.activityId));
});

modalCloseButton.addEventListener("click", closeActivityModal);

activityModal.addEventListener("click", function (event) {
  if (event.target === activityModal) {
    closeActivityModal();
  }
});

activityModal.addEventListener("keydown", function (event) {
  handleModalKeydown(event, activityModal, closeActivityModal);
});

searchInput.addEventListener("input", renderCards);
departmentFilter.addEventListener("change", renderCards);
typeFilter.addEventListener("change", renderCards);
statusFilter.addEventListener("change", renderCards);
clearFiltersButton.addEventListener("click", clearFilters);
emptyClearButton.addEventListener("click", clearFilters);

// ---------- Start the page ----------
populateFilters();
renderCards();
