/* =========================================================
   DAMS Coordinator - Registrations
   Shows the students registered for this coordinator's
   activities, with filters, a summary, participant removal
   and CSV export. Data access lives in js/data.js.
   ========================================================= */

// The logged-in coordinator (saved by js/login.js).
const coordinator = getCurrentStudent();

const activityFilter = document.getElementById("filter-activity");
const departmentFilter = document.getElementById("filter-department");
const yearFilter = document.getElementById("filter-year");
const registrationSearch = document.getElementById("registration-search");
const clearFiltersButton = document.getElementById("clear-filters");
const exportButton = document.getElementById("export-csv");

const registrationTable = document.getElementById("registration-table");
const registrationEmpty = document.getElementById("registration-empty");
const registrationCount = document.getElementById("registration-count");

const summaryTotal = document.getElementById("summary-total");
const summarySeats = document.getElementById("summary-seats");
const summaryStatus = document.getElementById("summary-status");
const summaryBar = document.getElementById("summary-bar");
const summaryBarFill = document.getElementById("summary-bar-fill");
const summaryBarText = document.getElementById("summary-bar-text");

// ---------- Own activities only ----------
function getOwnActivities() {
  return getActivitiesForDepartment(coordinator.department);
}

function getSelectedActivity() {
  const id = Number(activityFilter.value);

  if (!id) {
    return null;
  }

  const activity = getActivityById(id);
  return activity && activity.department === coordinator.department
    ? activity
    : null;
}

// ---------- Dropdowns ----------
function fillActivityOptions() {
  const requested = Number(
    new URLSearchParams(window.location.search).get("activityId")
  );
  const own = getOwnActivities();
  const hasRequested = own.some(function (activity) {
    return activity.id === requested;
  });

  activityFilter.innerHTML =
    '<option value="">All my activities</option>' +
    own
      .map(function (activity) {
        return (
          '<option value="' +
          activity.id +
          '">' +
          escapeHtml(activity.title) +
          "</option>"
        );
      })
      .join("");

  activityFilter.value = hasRequested ? String(requested) : "";
}

function fillDepartmentOptions() {
  departmentFilter.innerHTML =
    '<option value="">All student departments</option>' +
    getDepartments()
      .map(function (department) {
        return (
          '<option value="' +
          escapeHtml(department.code) +
          '">' +
          escapeHtml(department.code) +
          "</option>"
        );
      })
      .join("");
}

// ---------- Joining registrations to students and activities ----------
function getScopedRegistrations() {
  const all = getRegistrationsForDepartment(coordinator.department);
  const activity = getSelectedActivity();

  if (!activity) {
    return all;
  }

  return all.filter(function (registration) {
    return registration.activityId === activity.id;
  });
}

function getRows() {
  const department = departmentFilter.value;
  const year = yearFilter.value;
  const search = registrationSearch.value.trim().toLowerCase();

  return getScopedRegistrations()
    .map(function (registration) {
      const student = getUserByEmail(registration.studentEmail);
      const activity = getActivityById(registration.activityId);

      if (!student || !activity) {
        return null;
      }

      return {
        email: student.email,
        name: student.name || "Student",
        department: student.department || "",
        year: student.year,
        activityId: activity.id,
        activityTitle: activity.title,
        activityDate: activity.date,
        registeredAt: registration.registeredAt,
      };
    })
    .filter(function (row) {
      if (!row) {
        return false;
      }

      if (department && row.department !== department) {
        return false;
      }

      if (year && String(row.year) !== year) {
        return false;
      }

      if (search) {
        const name = row.name.toLowerCase();
        const email = row.email.toLowerCase();

        if (name.indexOf(search) === -1 && email.indexOf(search) === -1) {
          return false;
        }
      }

      return true;
    })
    .sort(function (a, b) {
      const dateCompare = String(a.activityDate).localeCompare(
        String(b.activityDate)
      );

      if (dateCompare !== 0) {
        return dateCompare;
      }

      return a.name.localeCompare(b.name);
    });
}

// ---------- Display helpers ----------
function formatRegisteredAt(value) {
  if (!value) {
    return "\u2014";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "\u2014";
  }

  return formatDate(
    date.getFullYear() +
      "-" +
      String(date.getMonth() + 1).padStart(2, "0") +
      "-" +
      String(date.getDate()).padStart(2, "0")
  );
}

function createRow(row) {
  return (
    "<tr>" +
    '<td data-label="Student"><strong>' +
    escapeHtml(row.name) +
    "</strong></td>" +
    '<td data-label="Email">' +
    escapeHtml(row.email) +
    "</td>" +
    '<td data-label="Department">' +
    escapeHtml(row.department || "\u2014") +
    "</td>" +
    '<td data-label="Year">' +
    (row.year ? "Year " + escapeHtml(row.year) : "\u2014") +
    "</td>" +
    '<td data-label="Activity">' +
    escapeHtml(row.activityTitle) +
    "</td>" +
    '<td data-label="Registration Date">' +
    escapeHtml(formatRegisteredAt(row.registeredAt)) +
    "</td>" +
    '<td data-label="Actions">' +
    '<button class="btn-mini btn-delete" type="button" data-remove-email="' +
    escapeHtml(row.email) +
    '" data-remove-activity="' +
    row.activityId +
    '">Remove</button>' +
    "</td>" +
    "</tr>"
  );
}

// ---------- Summary ----------
function updateSummary() {
  const activity = getSelectedActivity();
  let total = 0;
  let seats = 0;

  if (activity) {
    const limit = Number(activity.maxParticipants) || 0;

    total = getRegisteredCount(activity.id);
    seats = Math.max(0, limit - total);

    summaryStatus.innerHTML = statusBadge(getActivityStatus(activity));
    summaryBar.hidden = false;

    const percent =
      limit > 0 ? Math.min(100, Math.round((total / limit) * 100)) : 0;

    summaryBarFill.style.width = percent + "%";
    summaryBarText.textContent = total + " of " + limit + " seats filled";
  } else {
    getOwnActivities().forEach(function (item) {
      const limit = Number(item.maxParticipants) || 0;
      const registered = getRegisteredCount(item.id);
      total += registered;
      seats += Math.max(0, limit - registered);
    });

    summaryStatus.textContent = "All my activities";
    summaryBar.hidden = true;
    summaryBarFill.style.width = "0%";
    summaryBarText.textContent = "";
  }

  summaryTotal.textContent = total;
  summarySeats.textContent = seats;
}

// ---------- Table ----------
function render() {
  const rows = getRows();
  const scoped = getScopedRegistrations();

  registrationTable.innerHTML = rows.map(createRow).join("");
  registrationEmpty.hidden = rows.length > 0;

  if (scoped.length === 0) {
    registrationEmpty.textContent = "No registrations yet";
    registrationCount.textContent = "";
  } else if (rows.length === 0) {
    registrationEmpty.textContent = "No registrations match your filters";
    registrationCount.textContent = "0 of " + scoped.length + " participants";
  } else {
    registrationCount.textContent =
      rows.length + " of " + scoped.length + " participants";
  }

  updateSummary();
}

// ---------- URL state ----------
function updateUrl() {
  const activity = getSelectedActivity();

  try {
    const url = new URL(window.location.href);

    if (activity) {
      url.searchParams.set("activityId", String(activity.id));
    } else {
      url.searchParams.delete("activityId");
    }

    window.history.replaceState({}, "", url);
  } catch (error) {
    // Very old browsers can refuse replaceState; the filters
    // still work, the address bar just keeps the old value.
  }
}

// ---------- CSV export ----------
function csvCell(value) {
  const text = String(value == null ? "" : value);
  return '"' + text.replace(/"/g, '""') + '"';
}

function exportCsv() {
  const rows = getRows();

  if (rows.length === 0) {
    showToast("There are no registrations to export.", "error");
    return;
  }

  const lines = [
    [
      "Student Name",
      "Email",
      "Department",
      "Year",
      "Activity",
      "Registration Date",
    ]
      .map(csvCell)
      .join(","),
  ];

  rows.forEach(function (row) {
    lines.push(
      [
        row.name,
        row.email,
        row.department,
        row.year,
        row.activityTitle,
        formatRegisteredAt(row.registeredAt),
      ]
        .map(csvCell)
        .join(",")
    );
  });

  const activity = getSelectedActivity();
  const fileName = activity
    ? "registrations-activity-" + activity.id + ".csv"
    : "registrations-all.csv";

  // The BOM helps Excel open the file with the right encoding.
  const blob = new Blob(["\ufeff" + lines.join("\r\n")], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);

  showToast("CSV exported.");
}

// ---------- Events ----------
activityFilter.addEventListener("change", function () {
  updateUrl();
  render();
});

departmentFilter.addEventListener("change", render);
yearFilter.addEventListener("change", render);
registrationSearch.addEventListener("input", render);

clearFiltersButton.addEventListener("click", function () {
  activityFilter.value = "";
  departmentFilter.value = "";
  yearFilter.value = "";
  registrationSearch.value = "";
  updateUrl();
  render();
});

exportButton.addEventListener("click", exportCsv);

registrationTable.addEventListener("click", function (event) {
  const button = event.target.closest("[data-remove-email]");

  if (!button) {
    return;
  }

  const email = button.dataset.removeEmail;
  const activityId = Number(button.dataset.removeActivity);
  const student = getUserByEmail(email);
  const activity = getActivityById(activityId);

  if (!student || !activity || activity.department !== coordinator.department) {
    render();
    return;
  }

  confirmDialog({
    title: "Remove participant",
    message:
      "Remove " +
      student.name +
      ' from "' +
      activity.title +
      '"? They can register again if the activity is still open.',
    confirmLabel: "Remove",
    onConfirm: function () {
      removeRegistration(email, activityId);
      render();
      showToast("Participant removed.");
    },
  });
});

// ---------- Start the page ----------
fillActivityOptions();
fillDepartmentOptions();
render();
