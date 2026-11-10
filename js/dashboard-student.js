/* =========================================================
   DAMS Dashboard - Student cards
   Fills the summary numbers and the ongoing event cards,
   and handles the Register buttons.
   ========================================================= */

// The logged-in student's email was saved by js/login.js.
const studentEmail = sessionStorage.getItem("email") || "";

const events = getEvents();

// ---------- Small number cards ----------
function countEvents(status) {
  return events.filter(function (event) {
    return event.status === status;
  }).length;
}

document.getElementById("stat-ongoing").textContent = countEvents("ongoing");
document.getElementById("stat-upcoming").textContent = countEvents("upcoming");
document.getElementById("stat-past").textContent = countEvents("past");

// Show how many events this student has registered for.
function updateRegistrationStat() {
  const myRegistrations = getRegistrationsForStudent(studentEmail);
  document.getElementById("stat-registrations").textContent =
    myRegistrations.length;
}

updateRegistrationStat();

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

const peopleIcon = `
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
       stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"
       aria-hidden="true" focusable="false">
    <circle cx="9" cy="8" r="3" />
    <path d="M3 20c0-3 2.7-5 6-5s6 2 6 5" />
    <circle cx="17" cy="9" r="2.5" />
    <path d="M15 20c0-2.4 1.6-4 3.5-4S22 17.6 22 20" />
  </svg>`;

// ---------- Build one event card ----------
function createEventCard(event, index) {
  // Pick a picture and a soft lavender background for each card.
  const pictures = [laptopIcon, trophyIcon, bulbIcon];
  const bannerClasses = [
    "banner-lavender",
    "banner-lavender-medium",
    "banner-lavender-light",
  ];

  // Check if this student is already registered.
  const isRegistered = getRegistrationsForStudent(studentEmail).some(
    function (registration) {
      return registration.eventId === event.id;
    }
  );

  // Check if the event has no places left.
  const isFull = event.registeredCount >= event.maxParticipants;

  // Decide what the button should say.
  let buttonText = "Register";
  let buttonClass = "btn-register";
  let buttonDisabled = "";

  if (isRegistered) {
    buttonText = "Registered";
    buttonClass = "btn-register is-registered";
    buttonDisabled = "disabled";
  } else if (isFull) {
    buttonText = "Full";
    buttonClass = "btn-register is-full";
    buttonDisabled = "disabled";
  }

  return `
    <article class="event-card">
      <div class="event-banner ${bannerClasses[index % 3]}">
        ${pictures[index % 3]}
      </div>

      <div class="event-body">
        <h3 class="event-title">${event.title}</h3>

        <p class="event-meta">
          ${calendarIcon}
          <span>${event.date} &middot; ${event.time}</span>
        </p>

        <p class="event-meta">
          ${peopleIcon}
          <span>${event.registeredCount} / ${event.maxParticipants} participants</span>
        </p>

        <button
          type="button"
          class="${buttonClass}"
          data-event-id="${event.id}"
          ${buttonDisabled}
        >${buttonText}</button>
      </div>
    </article>`;
}

// ---------- Draw the three ongoing event cards ----------
const ongoingEvents = events
  .filter(function (event) {
    return event.status === "ongoing";
  })
  .slice(0, 3);

const eventGrid = document.getElementById("student-event-grid");
eventGrid.innerHTML = ongoingEvents.map(createEventCard).join("");

// ---------- Handle clicks on the Register buttons ----------
const registerButtons = eventGrid.querySelectorAll(".btn-register");

registerButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const eventId = Number(button.dataset.eventId);
    const result = registerForEvent(studentEmail, eventId);

    if (result === "success" || result === "already") {
      // Turn the button into a disabled "Registered" button.
      button.textContent = "Registered";
      button.classList.remove("is-full");
      button.classList.add("is-registered");
      button.disabled = true;

      // Update the "My Registrations" number straight away.
      updateRegistrationStat();
    } else if (result === "full") {
      // The event filled up in the meantime.
      button.textContent = "Full";
      button.classList.add("is-full");
      button.disabled = true;
    }
  });
});
