/* =========================================================
   DAMS Dashboard - Coordinator cards
   Fills the five status summary cards and builds the
   "My Activities" list, showing only this coordinator's
   department. Data access lives in js/data.js.
   ========================================================= */

// The logged-in coordinator (saved by js/login.js).
const coordinator = getCurrentStudent();

// ---------- Welcome message ----------
document.getElementById("welcome-name").textContent =
  "Welcome, " + (coordinator.name || "Coordinator") + "!";

const eventList = document.getElementById("professor-event-list");
const emptyState = document.getElementById("professor-empty");

// ---------- Only the activities from this department ----------
function getOwnActivities() {
  return getActivitiesForDepartment(coordinator.department);
}

// ---------- Small number cards ----------
function updateStats(activities) {
  const counts = {};

  Object.keys(ACTIVITY_STATUS).forEach(function (key) {
    counts[ACTIVITY_STATUS[key]] = 0;
  });

  activities.forEach(function (activity) {
    const status = getActivityStatus(activity);
    counts[status] = (counts[status] || 0) + 1;
  });

  document.getElementById("stat-upcoming").textContent =
    counts[ACTIVITY_STATUS.UPCOMING];
  document.getElementById("stat-open").textContent =
    counts[ACTIVITY_STATUS.OPEN];
  document.getElementById("stat-closed").textContent =
    counts[ACTIVITY_STATUS.CLOSED];
  document.getElementById("stat-completed").textContent =
    counts[ACTIVITY_STATUS.COMPLETED];
  document.getElementById("stat-cancelled").textContent =
    counts[ACTIVITY_STATUS.CANCELLED];
}

// ---------- Simple inline SVG pictures ----------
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

const calendarIcon = `
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
       stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"
       aria-hidden="true" focusable="false">
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M8 3v4M16 3v4M3 10h18" />
  </svg>`;

const tagIcon = `
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
       stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"
       aria-hidden="true" focusable="false">
    <path d="M12 3l9 9-9 9-9-9V3h9z" />
    <circle cx="7.5" cy="7.5" r="1" />
  </svg>`;

const pinIcon = `
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
       stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"
       aria-hidden="true" focusable="false">
    <path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>`;

// ---------- Build one activity row ----------
function createActivityRow(activity, index) {
  const pictures = [laptopIcon, trophyIcon, bulbIcon];
  const thumbClasses = [
    "thumb-green-soft",
    "thumb-green-medium",
    "thumb-lavender",
  ];

  const status = getActivityStatus(activity);
  const limit = Number(activity.maxParticipants) || 0;
  const cancelButton =
    status === ACTIVITY_STATUS.CANCELLED ||
    status === ACTIVITY_STATUS.COMPLETED
      ? ""
      : `
        <button
          class="btn-mini btn-cancel"
          type="button"
          data-activity-id="${activity.id}"
        >Cancel</button>`;

  return `
    <article class="event-row">
      <div class="row-thumb ${thumbClasses[index % 3]}">
        ${pictures[index % 3]}
      </div>

      <div class="row-info">
        <div class="row-title-row">
          <h3 class="row-title">${escapeHtml(activity.title)}</h3>
          ${statusBadge(status)}
        </div>
        <p class="row-meta">
          ${tagIcon}
          <span>${escapeHtml(activity.type)}</span>
        </p>
        <p class="row-meta">
          ${calendarIcon}
          <span>${formatDate(activity.date)} &middot; ${escapeHtml(activity.time)}</span>
        </p>
        <p class="row-meta">
          ${pinIcon}
          <span>${escapeHtml(activity.venue)}</span>
        </p>
      </div>

      <div class="registration-box">
        <span class="registration-number">
          ${getRegisteredCount(activity.id)} / ${limit}
        </span>
        <span class="registration-label">Registrations</span>
      </div>

      <div class="row-action-stack">
        <a class="btn-details" href="professor-activities.html">View Details</a>
        ${cancelButton}
      </div>
    </article>`;
}

// ---------- Draw the activity rows and the stat cards ----------
function renderRows() {
  const activities = getOwnActivities();

  eventList.innerHTML = activities.map(createActivityRow).join("");
  emptyState.hidden = activities.length > 0;
  updateStats(activities);
}

renderRows();

// ---------- Cancel an activity ----------
eventList.addEventListener("click", function (event) {
  const button = event.target.closest(".btn-cancel");

  if (!button) {
    return;
  }

  const id = Number(button.dataset.activityId);
  const activity = getActivityById(id);

  if (!activity || activity.department !== coordinator.department) {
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

      renderRows();
      showToast("Activity cancelled.");
    },
  });
});
