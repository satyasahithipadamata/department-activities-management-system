/* =========================================================
   DAMS Dashboard - Admin cards
   Fills the summary numbers and the "Recent Activities"
   table for the admin dashboard.
   ========================================================= */

// ---------- Stat cards ----------

// Departments come straight from the shared data.
document.getElementById("stat-departments").textContent =
  getDepartments().length;

// Users: the demo accounts from js/login.js.
// This list mirrors them and will be replaced by the backend.
const demoUsers = [
  "professor@svecw.edu.in", // shown as Coordinator
  "student@svecw.edu.in",
  "student2@svecw.edu.in",
  "student3@svecw.edu.in",
  "admin@svecw.edu.in",
];

document.getElementById("stat-users").textContent = demoUsers.length;

// Activities and registrations from the shared data.
document.getElementById("stat-activities").textContent =
  getActivities().length;

document.getElementById("stat-registrations").textContent =
  getAllRegistrations().length;

// ---------- Recent Activities table ----------
// Show the 5 activities with the latest dates first.
const recentActivities = getActivities()
  .slice()
  .sort(function (a, b) {
    // ISO dates sort correctly as text.
    return b.date.localeCompare(a.date);
  })
  .slice(0, 5);

function createActivityRow(activity) {
  return `
    <tr>
      <td>${activity.title}</td>
      <td>${activity.department}</td>
      <td>${activity.type}</td>
      <td>${formatDate(activity.date)}</td>
      <td>${getRegisteredCount(activity.id)} / ${activity.maxParticipants}</td>
    </tr>`;
}

const tableBody = document.getElementById("admin-activity-table");
tableBody.innerHTML = recentActivities.map(createActivityRow).join("");
