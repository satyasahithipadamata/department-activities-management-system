/* =========================================================
   DAMS Dashboard - Student cards
   Fills the welcome name, the summary numbers and the
   activity cards, and handles the Register buttons.
   ========================================================= */

// The logged-in student's details (saved by js/login.js).
const student = getCurrentStudent();
const studentEmail = student.email;

const activities = getActivities();

// ---------- Welcome message ----------
document.getElementById("welcome-name").textContent =
  "Welcome, " + (student.name || "Student") + "!";

// ---------- Small number cards ----------
function countActivities(status) {
  return activities.filter(function (activity) {
    return getActivityStatus(activity) === status;
  }).length;
}

// Show how many activities this student has registered for.
function updateRegistrationStat() {
  const myRegistrations = getRegistrationsForStudent(studentEmail);
  document.getElementById("stat-registrations").textContent =
    myRegistrations.length;
}

document.getElementById("stat-open").textContent =
  countActivities(ACTIVITY_STATUS.OPEN);
document.getElementById("stat-upcoming").textContent =
  countActivities(ACTIVITY_STATUS.UPCOMING);
document.getElementById("stat-completed").textContent =
  countActivities(ACTIVITY_STATUS.COMPLETED);
updateRegistrationStat();

// ---------- Filters and messages ----------
const showClosedToggle = document.getElementById("show-closed-toggle");
const studentStatusFilter = document.getElementById("student-status-filter");
const studentMessage = document.getElementById("student-message");
const studentEmpty = document.getElementById("student-activity-empty");

function showStudentMessage(message, isError) {
  studentMessage.textContent = message;
  studentMessage.hidden = !message;
  studentMessage.classList.toggle("is-error", Boolean(isError));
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

// ---------- Build one activity card ----------
function createActivityCard(activity, index) {
  // Pick a picture and a soft lavender background for each card.
  const pictures = [laptopIcon, trophyIcon, bulbIcon];
  const bannerClasses = [
    "banner-lavender",
    "banner-lavender-medium",
    "banner-lavender-light",
  ];

  // The status is calculated from the dates and the count.
  const status = getActivityStatus(activity);

  // Check if this student is already registered.
  const isRegistered = getRegistrationsForStudent(studentEmail).some(
    function (registration) {
      return registration.activityId === activity.id;
    }
  );

  // Check the eligibility rules for this student.
  const check = checkEligibility(student, activity);

  // A closed activity is "Full" when the participant limit is the reason.
  const isFull =
    getRegisteredCount(activity.id) >= Number(activity.maxParticipants);

  // Decide what the button should say (checked in this order).
  let buttonText = "Register";
  let buttonClass = "btn-register";
  let buttonDisabled = "";
  let noteText = "";

  if (isRegistered) {
    buttonText = "Registered";
    buttonClass = "btn-register is-registered";
    buttonDisabled = "disabled";
  } else if (status === ACTIVITY_STATUS.CANCELLED) {
    buttonText = "Cancelled";
    buttonClass = "btn-register is-cancelled";
    buttonDisabled = "disabled";
  } else if (status === ACTIVITY_STATUS.COMPLETED) {
    buttonText = "Completed";
    buttonClass = "btn-register is-completed";
    buttonDisabled = "disabled";
  } else if (status === ACTIVITY_STATUS.UPCOMING) {
    buttonText = "Opens on " + formatDate(activity.registrationStart);
    buttonClass = "btn-register is-upcoming";
    buttonDisabled = "disabled";
  } else if (status === ACTIVITY_STATUS.CLOSED) {
    buttonText = isFull ? "Full" : "Closed";
    buttonClass = isFull ? "btn-register is-full" : "btn-register is-closed";
    buttonDisabled = "disabled";
  } else if (!check.eligible) {
    buttonText = "Not eligible";
    buttonClass = "btn-register is-not-eligible";
    buttonDisabled = "disabled";
    noteText = check.reason; // small text under the button
  }

  return `
    <article class="event-card">
      <div class="event-banner ${bannerClasses[index % 3]}">
        ${pictures[index % 3]}
      </div>

      <div class="event-body">
        <div class="event-title-row">
          <h3 class="event-title">${activity.title}</h3>
          ${statusBadge(status)}
        </div>

        <p class="event-meta">
          ${tagIcon}
          <span>${activity.type} &middot; ${activity.department}</span>
        </p>

        <p class="event-meta">
          ${calendarIcon}
          <span>${formatDate(activity.date)} &middot; ${activity.time}</span>
        </p>

        <p class="event-meta">
          ${pinIcon}
          <span>${activity.venue}</span>
        </p>

        <p class="event-meta">
          ${peopleIcon}
          <span>${getRegisteredCount(activity.id)} / ${activity.maxParticipants} participants</span>
        </p>

        <p class="event-meta">
          ${clockIcon}
          <span>Register by ${formatDate(activity.registrationDeadline)}</span>
        </p>

        <button
          type="button"
          class="${buttonClass}"
          data-activity-id="${activity.id}"
          ${buttonDisabled}
        >${buttonText}</button>

        ${noteText ? `<p class="eligibility-note">${noteText}</p>` : ""}
      </div>
    </article>`;
}

// ---------- Draw the available activity cards ----------
const eventGrid = document.getElementById("student-event-grid");

function renderCards() {
  const selectedStatus = studentStatusFilter.value;
  const showClosed = showClosedToggle.checked;

  const visible = activities.filter(function (activity) {
    const status = getActivityStatus(activity);

    // A specific status always shows exactly those activities.
    if (selectedStatus !== "ALL") {
      return status === selectedStatus;
    }

    // The default view hides closed, completed and cancelled.
    if (!showClosed) {
      return (
        status === ACTIVITY_STATUS.UPCOMING ||
        status === ACTIVITY_STATUS.OPEN
      );
    }

    return true;
  });

  eventGrid.innerHTML = visible.map(createActivityCard).join("");
  studentEmpty.hidden = visible.length > 0;
}

renderCards();

// ---------- Handle clicks on the Register buttons ----------
// The listener sits on the grid itself so it keeps working
// after the cards are drawn again.
eventGrid.addEventListener("click", function (event) {
  const button = event.target.closest(".btn-register");

  if (!button || button.disabled) {
    return; // the click was not on a Register button
  }

  const activityId = Number(button.dataset.activityId);
  const result = registerForActivity(studentEmail, activityId);

  // Draw the cards again so the button and the counts update.
  renderCards();
  updateRegistrationStat();
  showStudentMessage(result.message, !result.ok);
});

// ---------- Filter controls ----------
showClosedToggle.addEventListener("change", renderCards);
studentStatusFilter.addEventListener("change", renderCards);
