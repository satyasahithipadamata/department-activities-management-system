/* =========================================================
   DAMS Admin - Manage Registrations page
   Draws the joined student + activity table, with filters
   and a Remove button. Data access lives in js/data.js.
   ========================================================= */

const registrationTable = document.getElementById("registration-table");
const registrationEmpty = document.getElementById("registration-empty");
const registrationCount = document.getElementById("registration-count");

const activityFilter = document.getElementById("filter-activity");
const departmentFilter = document.getElementById("filter-department");
const registrationSearch = document.getElementById("registration-search");
const clearFilters = document.getElementById("clear-filters");

// ---------- Fill the dropdowns ----------
function fillFilterOptions() {
  activityFilter.innerHTML =
    '<option value="">All activities</option>' +
    getActivities()
      .map(function (activity) {
        return (
          '<option value="' + activity.id + '">' +
          escapeHtml(activity.title) + "</option>"
        );
      })
      .join("");

  departmentFilter.innerHTML =
    '<option value="">All student departments</option>' +
    getDepartments()
      .map(function (department) {
        return (
          '<option value="' + escapeHtml(department.code) + '">' +
          escapeHtml(department.code) + "</option>"
        );
      })
      .join("");
}

// ---------- Build one joined row ----------
// Each registration is joined with its student and activity.
// (getAllRegistrations already drops broken records, so the
// lookups below always find something.)
function buildRows() {
  return getAllRegistrations().map(function (registration) {
    const student = getUserByEmail(registration.studentEmail);
    const activity = getActivityById(registration.activityId);

    return {
      studentName: student ? student.name : "Unknown student",
      email: registration.studentEmail,
      department: student ? student.department : "",
      year: student ? student.year : "",
      activityTitle: activity ? activity.title : "Unknown activity",
      activityDepartment: activity ? activity.department : "",
      activityDate: activity ? activity.date : "",
      status: activity ? getActivityStatus(activity) : "",
      activityId: registration.activityId,
    };
  });
}

// ---------- Draw the table ----------
function renderRegistrations() {
  const rows = buildRows();

  // Summary: total + the activity with the most registrations.
  document.getElementById("summary-total").textContent = rows.length;

  const counts = {};
  rows.forEach(function (row) {
    counts[row.activityTitle] = (counts[row.activityTitle] || 0) + 1;
  });

  let topName = "";
  let topCount = 0;

  Object.keys(counts).forEach(function (name) {
    if (counts[name] > topCount) {
      topName = name;
      topCount = counts[name];
    }
  });

  document.getElementById("summary-top-count").textContent = topCount;
  document.getElementById("summary-top-label").textContent = topName
    ? "Most registered: " + topName
    : "Most popular activity";

  // Filters.
  const activityId = activityFilter.value;
  const department = departmentFilter.value;
  const query = registrationSearch.value.trim().toLowerCase();

  const visible = rows.filter(function (row) {
    const matchesActivity =
      !activityId || String(row.activityId) === activityId;
    const matchesDepartment = !department || row.department === department;
    const text = row.studentName.toLowerCase() + " " + row.email.toLowerCase();
    const matchesQuery = !query || text.indexOf(query) !== -1;

    return matchesActivity && matchesDepartment && matchesQuery;
  });

  registrationTable.innerHTML = visible
    .map(function (row) {
      return (
        "<tr>" +
        "<td>" + escapeHtml(row.studentName) + "</td>" +
        "<td>" + escapeHtml(row.email) + "</td>" +
        "<td>" + escapeHtml(row.department || "\u2014") + "</td>" +
        "<td>" + (row.year || "\u2014") + "</td>" +
        "<td>" + escapeHtml(row.activityTitle) + "</td>" +
        "<td>" + escapeHtml(row.activityDepartment || "\u2014") + "</td>" +
        "<td>" + (row.activityDate ? formatDate(row.activityDate) : "\u2014") + "</td>" +
        "<td>" + statusBadge(row.status) + "</td>" +
        '<td><button class="btn-mini btn-remove" type="button" ' +
        'data-email="' + escapeHtml(row.email) + '" ' +
        'data-id="' + row.activityId + '">Remove</button></td>' +
        "</tr>"
      );
    })
    .join("");

  registrationEmpty.hidden = visible.length > 0;
  registrationCount.textContent = visible.length + " registration(s)";
}

// ---------- Remove a registration ----------
registrationTable.addEventListener("click", function (event) {
  const button = event.target.closest("button");

  if (!button) {
    return;
  }

  const email = button.dataset.email;
  const id = Number(button.dataset.id);
  const activity = getActivityById(id);

  confirmDialog({
    title: "Remove registration",
    message:
      "Remove this registration for \"" +
      (activity ? activity.title : "the activity") +
      "\"? This cannot be undone.",
    confirmLabel: "Remove",
    onConfirm: function () {
      removeRegistration(email, id);
      showToast("Registration removed.");
      renderRegistrations();
    },
  });
});

// ---------- Export the filtered rows as CSV ----------
document.getElementById("export-csv").addEventListener("click", function () {
  const rows = buildRows();

  // Apply the same filters as the table.
  const activityId = activityFilter.value;
  const department = departmentFilter.value;
  const query = registrationSearch.value.trim().toLowerCase();

  const visible = rows.filter(function (row) {
    const matchesActivity =
      !activityId || String(row.activityId) === activityId;
    const matchesDepartment = !department || row.department === department;
    const text = row.studentName.toLowerCase() + " " + row.email.toLowerCase();
    const matchesQuery = !query || text.indexOf(query) !== -1;

    return matchesActivity && matchesDepartment && matchesQuery;
  });

  if (visible.length === 0) {
    showToast("There are no rows to export.", "error");
    return;
  }

  // Wrap each cell in quotes so commas are safe.
  function csvCell(value) {
    return '"' + String(value == null ? "" : value).replace(/"/g, '""') + '"';
  }

  const header = [
    "Student Name", "Email", "Department", "Year", "Activity",
    "Activity Department", "Activity Date", "Status",
  ];

  const lines = [header.map(csvCell).join(",")];

  visible.forEach(function (row) {
    lines.push(
      [
        row.studentName, row.email, row.department, row.year,
        row.activityTitle, row.activityDepartment,
        row.activityDate ? formatDate(row.activityDate) : "",
        STATUS_LABELS[row.status] || row.status,
      ].map(csvCell).join(",")
    );
  });

  // Download the file.
  const blob = new Blob([lines.join("\n")], { type: "text/csv" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "dams-registrations.csv";
  link.click();
  URL.revokeObjectURL(link.href);

  showToast("CSV downloaded.");
});

// ---------- Filters ----------
activityFilter.addEventListener("change", renderRegistrations);
departmentFilter.addEventListener("change", renderRegistrations);
registrationSearch.addEventListener("input", renderRegistrations);

clearFilters.addEventListener("click", function () {
  activityFilter.value = "";
  departmentFilter.value = "";
  registrationSearch.value = "";
  renderRegistrations();
});

// ---------- First draw ----------
fillFilterOptions();
renderRegistrations();
