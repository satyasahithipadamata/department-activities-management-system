/* =========================================================
   DAMS Dashboard - Professor cards
   Fills the summary numbers and builds the "Your Events"
   list from the shared dummy data.
   ========================================================= */

const events = getEvents();

// ---------- Small number cards ----------
function countEvents(status) {
  return events.filter(function (event) {
    return event.status === status;
  }).length;
}

// Add up the registrations and the maximum places.
const totalRegistrations = events.reduce(function (sum, event) {
  return sum + event.registeredCount;
}, 0);

const totalMaxParticipants = events.reduce(function (sum, event) {
  return sum + event.maxParticipants;
}, 0);

document.getElementById("stat-ongoing").textContent = countEvents("ongoing");
document.getElementById("stat-registrations").textContent = totalRegistrations;
document.getElementById("stat-upcoming").textContent = countEvents("upcoming");
document.getElementById("stat-max-participants").textContent =
  totalMaxParticipants;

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

// ---------- Build one event row ----------
function createEventRow(event, index) {
  const pictures = [laptopIcon, trophyIcon, bulbIcon];
  const thumbClasses = [
    "thumb-green-soft",
    "thumb-green-medium",
    "thumb-lavender",
  ];

  return `
    <article class="event-row">
      <div class="row-thumb ${thumbClasses[index % 3]}">
        ${pictures[index % 3]}
      </div>

      <div class="row-info">
        <h3 class="row-title">${event.title}</h3>
        <p class="row-meta">
          ${calendarIcon}
          <span>${event.date} &middot; ${event.time}</span>
        </p>
        <p class="row-description">${event.description}</p>
      </div>

      <div class="registration-box">
        <span class="registration-number">${event.registeredCount}</span>
        <span class="registration-label">Registrations</span>
      </div>

      <a class="btn-details" href="#">View Details</a>
    </article>`;
}

// ---------- Draw all six event rows ----------
const eventList = document.getElementById("professor-event-list");
eventList.innerHTML = events.map(createEventRow).join("");
