/* =========================================================
   DAMS Coordinator - Post / Edit Activity
   Handles the activity form, inline validation and the live
   student preview. Data access lives in js/data.js.
   (will be replaced by a real backend - Flask + MySQL)
   ========================================================= */

// The logged-in coordinator (saved by js/login.js).
const coordinator = getCurrentStudent();

// ---------- Form elements ----------
const activityForm = document.getElementById("activity-form");
const pageTitle = document.getElementById("page-title");
const pageSubtitle = document.getElementById("page-subtitle");
const submitButton = document.getElementById("submit-button");
const resetButton = document.getElementById("reset-button");
const formError = document.getElementById("form-error");

const titleInput = document.getElementById("activity-title");
const typeInput = document.getElementById("activity-type");
const departmentInput = document.getElementById("activity-department");
const postedByInput = document.getElementById("activity-posted-by");
const descriptionInput = document.getElementById("activity-description");
const dateInput = document.getElementById("activity-date");
const startTimeInput = document.getElementById("activity-start-time");
const endTimeInput = document.getElementById("activity-end-time");
const venueInput = document.getElementById("activity-venue");
const registrationStartInput = document.getElementById("activity-registration-start");
const registrationDeadlineInput = document.getElementById("activity-registration-deadline");
const limitInput = document.getElementById("activity-limit");

const yearChecks = document.querySelectorAll(".year-check");
const departmentChecks = document.getElementById("department-checks");
const selectAllDepartments = document.getElementById("select-all-departments");

// ---------- Preview elements ----------
const previewTitle = document.getElementById("preview-title");
const previewStatus = document.getElementById("preview-status");
const previewType = document.getElementById("preview-type");
const previewDatetime = document.getElementById("preview-datetime");
const previewVenue = document.getElementById("preview-venue");
const previewDeadline = document.getElementById("preview-deadline");
const previewSeats = document.getElementById("preview-seats");
const previewEligibility = document.getElementById("preview-eligibility");
const previewDescription = document.getElementById("preview-description");

// The activity being edited (null when posting a new one).
let editingActivity = null;

// ---------- Small helpers ----------
function todayIso() {
  const now = new Date();
  return (
    now.getFullYear() +
    "-" +
    String(now.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(now.getDate()).padStart(2, "0")
  );
}

// "10:00 AM" -> "10:00" for <input type="time">
function toInputTime(value) {
  const match = String(value || "")
    .trim()
    .match(/^(\d{1,2}):(\d{2})(?::\d{2})?\s*([AaPp][Mm])?$/);

  if (!match) {
    return "";
  }

  let hours = Number(match[1]);
  const minutes = match[2];
  const meridiem = (match[3] || "").toUpperCase();

  if (meridiem === "PM" && hours < 12) {
    hours += 12;
  }

  if (meridiem === "AM" && hours === 12) {
    hours = 0;
  }

  return String(hours).padStart(2, "0") + ":" + minutes;
}

// "14:30" -> "2:30 PM" for display and for js/data.js
function toDisplayTime(value) {
  if (!value) {
    return "";
  }

  const parts = String(value).split(":");

  if (parts.length < 2) {
    return value;
  }

  let hours = Number(parts[0]);
  const minutes = parts[1];
  const meridiem = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;

  return hours + ":" + minutes + " " + meridiem;
}

function showError(inputId, errorId, message) {
  const input = document.getElementById(inputId);

  if (input) {
    input.classList.add("input-error");
  }

  document.getElementById(errorId).textContent = message;
}

function clearErrors() {
  activityForm.querySelectorAll(".field-error").forEach(function (element) {
    element.textContent = "";
  });

  activityForm.querySelectorAll(".input-error").forEach(function (element) {
    element.classList.remove("input-error");
  });

  formError.textContent = "";
}

// ---------- Eligibility checkboxes ----------
function buildDepartmentChecks() {
  departmentChecks.innerHTML = getDepartments()
    .map(function (department) {
      const checked =
        department.code === coordinator.department ? " checked" : "";

      return (
        '<label class="check-item">' +
        '<input type="checkbox" class="department-check" value="' +
        escapeHtml(department.code) +
        '"' +
        checked +
        " /> " +
        escapeHtml(department.code) +
        "</label>"
      );
    })
    .join("");
}

function getSelectedYears() {
  return Array.prototype.map
    .call(yearChecks, function (checkbox) {
      return checkbox.checked ? Number(checkbox.value) : null;
    })
    .filter(function (value) {
      return value !== null;
    });
}

function getSelectedDepartments() {
  return Array.prototype.map
    .call(
      document.querySelectorAll(".department-check:checked"),
      function (checkbox) {
        return checkbox.value;
      }
    );
}

function updateSelectAllState() {
  const boxes = document.querySelectorAll(".department-check");

  selectAllDepartments.checked =
    boxes.length > 0 &&
    Array.prototype.every.call(boxes, function (checkbox) {
      return checkbox.checked;
    });
}

// ---------- Read-only account fields ----------
function fillAccountFields() {
  departmentInput.value = coordinator.department
    ? getDepartmentLabel(coordinator.department)
    : "Not set";
  postedByInput.value = coordinator.name || "Coordinator";

  if (!coordinator.department) {
    formError.textContent =
      "Your account has no department assigned. Contact the admin before " +
      "posting activities.";
  }
}

// ---------- Live preview ----------
function previewStatusValue() {
  if (!dateInput.value) {
    return "";
  }

  if (dateInput.value < todayIso()) {
    return ACTIVITY_STATUS.COMPLETED;
  }

  if (registrationStartInput.value && todayIso() < registrationStartInput.value) {
    return ACTIVITY_STATUS.UPCOMING;
  }

  if (
    registrationDeadlineInput.value &&
    todayIso() > registrationDeadlineInput.value
  ) {
    return ACTIVITY_STATUS.CLOSED;
  }

  return ACTIVITY_STATUS.OPEN;
}

function renderPreview() {
  const start = toDisplayTime(startTimeInput.value);
  const end = toDisplayTime(endTimeInput.value);
  const selectedDepartments = getSelectedDepartments();
  const allDepartments = getDepartments().map(function (department) {
    return department.code;
  });
  const years = getSelectedYears();

  previewTitle.textContent = titleInput.value.trim() || "Your activity title";
  previewType.textContent = typeInput.value || "Activity type";

  const dateText = dateInput.value ? formatDate(dateInput.value) : "Date";
  const timeText = start ? start + (end ? " – " + end : "") : "Time";
  previewDatetime.textContent = dateText + " · " + timeText;

  previewVenue.textContent = venueInput.value.trim() || "Venue";
  previewDeadline.textContent = registrationDeadlineInput.value
    ? "Register by " + formatDate(registrationDeadlineInput.value)
    : "Registration deadline";
  previewSeats.textContent = limitInput.value
    ? limitInput.value + " participant places"
    : "Participant limit";

  const departmentText =
    selectedDepartments.length === allDepartments.length &&
    allDepartments.length > 0
      ? "All departments"
      : selectedDepartments.length > 0
        ? selectedDepartments.map(getDepartmentLabel).join(", ")
        : "Choose eligible departments";

  const yearText =
    years.length > 0
      ? "Year" + (years.length > 1 ? "s " : " ") + years.join(", ")
      : "Choose eligible years";

  previewEligibility.textContent = departmentText + " · " + yearText;
  previewDescription.textContent =
    descriptionInput.value.trim() || "Your description will appear here.";

  const status = previewStatusValue();
  previewStatus.innerHTML = status ? statusBadge(status) : "";
}

// ---------- Fill the form from an existing activity ----------
function fillForm(activity) {
  titleInput.value = activity.title || "";
  typeInput.value = activity.type || "";
  descriptionInput.value = activity.description || "";
  dateInput.value = activity.date || "";
  startTimeInput.value = toInputTime(activity.time);
  endTimeInput.value = toInputTime(activity.endTime);
  venueInput.value = activity.venue || "";
  registrationStartInput.value = activity.registrationStart || "";
  registrationDeadlineInput.value = activity.registrationDeadline || "";
  limitInput.value = activity.maxParticipants || "";

  const years = activity.eligibility && Array.isArray(activity.eligibility.years)
    ? activity.eligibility.years
    : [];

  Array.prototype.forEach.call(yearChecks, function (checkbox) {
    checkbox.checked = years.indexOf(Number(checkbox.value)) !== -1;
  });

  const departments =
    activity.eligibility && Array.isArray(activity.eligibility.departments)
      ? activity.eligibility.departments
      : [];
  const all = departments.indexOf("All") !== -1;

  document.querySelectorAll(".department-check").forEach(function (checkbox) {
    checkbox.checked =
      all || departments.indexOf(checkbox.value) !== -1;
  });

  updateSelectAllState();
  renderPreview();
}

// ---------- Validation ----------
function validateForm() {
  clearErrors();

  let valid = true;

  if (!titleInput.value.trim()) {
    showError("activity-title", "activity-title-error", "Please enter the title.");
    valid = false;
  }

  if (!typeInput.value) {
    showError(
      "activity-type",
      "activity-type-error",
      "Please choose the activity type."
    );
    valid = false;
  }

  if (!dateInput.value) {
    showError("activity-date", "activity-date-error", "Please choose the date.");
    valid = false;
  } else if (dateInput.value < todayIso()) {
    showError(
      "activity-date",
      "activity-date-error",
      "The activity date cannot be in the past."
    );
    valid = false;
  }

  if (!startTimeInput.value) {
    showError(
      "activity-start-time",
      "activity-start-time-error",
      "Please enter the start time."
    );
    valid = false;
  }

  if (!endTimeInput.value) {
    showError(
      "activity-end-time",
      "activity-end-time-error",
      "Please enter the end time."
    );
    valid = false;
  } else if (
    startTimeInput.value &&
    endTimeInput.value <= startTimeInput.value
  ) {
    showError(
      "activity-end-time",
      "activity-end-time-error",
      "The end time must be after the start time."
    );
    valid = false;
  }

  if (!venueInput.value.trim()) {
    showError("activity-venue", "activity-venue-error", "Please enter the venue.");
    valid = false;
  }

  if (!descriptionInput.value.trim()) {
    showError(
      "activity-description",
      "activity-description-error",
      "Please enter the description."
    );
    valid = false;
  }

  if (!registrationStartInput.value) {
    showError(
      "activity-registration-start",
      "activity-registration-start-error",
      "Please choose when registration opens."
    );
    valid = false;
  }

  if (!registrationDeadlineInput.value) {
    showError(
      "activity-registration-deadline",
      "activity-registration-deadline-error",
      "Please choose the registration deadline."
    );
    valid = false;
  }

  if (
    dateInput.value &&
    registrationDeadlineInput.value &&
    registrationDeadlineInput.value > dateInput.value
  ) {
    showError(
      "activity-registration-deadline",
      "activity-registration-deadline-error",
      "The deadline must be on or before the activity date."
    );
    valid = false;
  }

  if (
    registrationStartInput.value &&
    registrationDeadlineInput.value &&
    registrationStartInput.value > registrationDeadlineInput.value
  ) {
    showError(
      "activity-registration-start",
      "activity-registration-start-error",
      "Registration must open on or before the deadline."
    );
    valid = false;
  }

  const limitText = limitInput.value.trim();

  if (!limitText) {
    showError(
      "activity-limit",
      "activity-limit-error",
      "Please enter the participant limit."
    );
    valid = false;
  } else if (!/^\d+$/.test(limitText) || Number(limitText) <= 0) {
    showError(
      "activity-limit",
      "activity-limit-error",
      "The limit must be a positive whole number."
    );
    valid = false;
  } else if (
    editingActivity &&
    Number(limitText) < getRegisteredCount(editingActivity.id)
  ) {
    showError(
      "activity-limit",
      "activity-limit-error",
      "The limit cannot be lower than the " +
        getRegisteredCount(editingActivity.id) +
        " student(s) already registered."
    );
    valid = false;
  }

  if (getSelectedYears().length === 0) {
    document.getElementById("activity-years-error").textContent =
      "Please choose at least one year.";
    valid = false;
  }

  if (getSelectedDepartments().length === 0) {
    document.getElementById("activity-departments-error").textContent =
      "Please choose at least one department.";
    valid = false;
  }

  if (!coordinator.department) {
    formError.textContent =
      "Your account has no department assigned. Contact the admin before " +
      "posting activities.";
    valid = false;
  }

  if (!valid) {
    formError.textContent =
      formError.textContent || "Please fix the highlighted fields.";
  }

  return valid;
}

// ---------- Edit mode ----------
const editId = Number(new URLSearchParams(window.location.search).get("editId"));

if (editId) {
  const activity = getActivityById(editId);
  const status = activity ? getActivityStatus(activity) : "";

  if (
    !activity ||
    activity.department !== coordinator.department ||
    status === ACTIVITY_STATUS.COMPLETED ||
    status === ACTIVITY_STATUS.CANCELLED
  ) {
    // Completed, cancelled or another department's activity
    // cannot be edited from this page.
    window.location.replace("professor-activities.html");
  } else {
    editingActivity = activity;
    pageTitle.textContent = "Edit Activity";
    pageSubtitle.textContent =
      "Update the details below. Students will see the changes right away.";
    submitButton.textContent = "Save Changes";
  }
}

// ---------- Start the page ----------
buildDepartmentChecks();
fillAccountFields();
dateInput.min = todayIso();

if (editingActivity) {
  fillForm(editingActivity);
} else {
  updateSelectAllState();
  renderPreview();
}

// ---------- Live preview events ----------
activityForm.addEventListener("input", renderPreview);
activityForm.addEventListener("change", renderPreview);

selectAllDepartments.addEventListener("change", function () {
  document.querySelectorAll(".department-check").forEach(function (checkbox) {
    checkbox.checked = selectAllDepartments.checked;
  });

  renderPreview();
});

departmentChecks.addEventListener("change", function (event) {
  if (event.target.classList.contains("department-check")) {
    updateSelectAllState();
  }
});

// ---------- Reset ----------
resetButton.addEventListener("click", function () {
  activityForm.reset();
  clearErrors();

  if (editingActivity) {
    fillForm(editingActivity);
  } else {
    fillAccountFields();
    updateSelectAllState();
    renderPreview();
  }
});

// ---------- Submit ----------
activityForm.addEventListener("submit", function (event) {
  event.preventDefault();

  if (!validateForm()) {
    return;
  }

  const selectedDepartments = getSelectedDepartments();
  const allDepartmentCodes = getDepartments().map(function (department) {
    return department.code;
  });
  const departments =
    selectedDepartments.length === allDepartmentCodes.length
      ? ["All"]
      : selectedDepartments;

  const details = {
    title: titleInput.value.trim(),
    type: typeInput.value,
    department: coordinator.department,
    date: dateInput.value,
    time: toDisplayTime(startTimeInput.value),
    endTime: toDisplayTime(endTimeInput.value),
    venue: venueInput.value.trim(),
    description: descriptionInput.value.trim(),
    registrationStart: registrationStartInput.value,
    registrationDeadline: registrationDeadlineInput.value,
    maxParticipants: Number(limitInput.value),
    eligibility: {
      departments: departments,
      years: getSelectedYears(),
    },
    postedBy: coordinator.name || "Coordinator",
  };

  const result = editingActivity
    ? updateActivity(editingActivity.id, details)
    : addActivity(details);

  if (!result.ok) {
    formError.textContent = result.error;
    showToast(result.error, "error");
    return;
  }

  showToast(
    editingActivity ? "Activity updated." : "Activity posted.",
    "success"
  );

  // Give the toast a moment to appear before moving to the list.
  window.setTimeout(function () {
    window.location.href = "professor-activities.html";
  }, 900);
});
