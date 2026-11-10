/* =========================================================
   DAMS Dashboard - Admin cards
   Fills the summary numbers and the "Recent Activities"
   table. All numbers are calculated live from js/data.js,
   so they update automatically after changes made on the
   Manage ... pages.
   ========================================================= */

// ---------- Stat cards ----------
// Every number comes straight from the shared data, never
// from a hardcoded list.
// (js/data.js will be replaced by a real backend later.)

// Departments card is always counted from getDepartments().
document.getElementById("stat-departments").textContent =
  getDepartments().length;

document.getElementById("stat-users").textContent = getUsers().length;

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
      <td>${escapeHtml(activity.title)}</td>
      <td>${escapeHtml(activity.department)}</td>
      <td>${escapeHtml(activity.type)}</td>
      <td>${formatDate(activity.date)}</td>
      <td>${getRegisteredCount(activity.id)} / ${activity.maxParticipants}</td>
      <td>${statusBadge(getActivityStatus(activity))}</td>
    </tr>`;
}

const tableBody = document.getElementById("admin-activity-table");
tableBody.innerHTML = recentActivities.map(createActivityRow).join("");
