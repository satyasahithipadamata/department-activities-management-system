/* =========================================================
   DAMS Dashboard - Shared data
   Sample departments, activities and registration helpers
   used by all dashboards.
   ========================================================= */

// The seven departments in the college.
const DEPARTMENTS = [
  "Computer Science",
  "Artificial Intelligence",
  "Information Technology",
  "Electronics",
  "Electrical & Electronics",
  "Civil",
  "Mechanical",
];

// Short labels used on the student pages, e.g. "Computer Science (CSE)".
const DEPARTMENT_SHORT_NAMES = {
  "Computer Science": "CSE",
  "Artificial Intelligence": "AI",
  "Information Technology": "IT",
  "Electronics": "ECE",
  "Electrical & Electronics": "EEE",
  "Civil": "Civil",
  "Mechanical": "Mechanical",
};

/* ---------- Sample activities ----------
   Dates and deadlines use the YYYY-MM-DD shape so the browser
   can compare them with today's date. */
const ACTIVITIES = [
  {
    id: 1,
    title: "Tech Talk: Build Your Career",
    type: "Technical",
    department: "Computer Science",
    date: "2026-11-12",
    time: "10:00 AM",
    venue: "Seminar Hall A",
    description:
      "Alumni share tips on interviews, internships and building a career in tech.",
    registrationDeadline: "2026-11-08",
    maxParticipants: 150,
    registeredCount: 125,
    eligibility: { departments: ["All"], years: [1, 2, 3, 4] },
    status: "ongoing",
    postedBy: "Prof. Sharma",
  },
  {
    id: 2,
    title: "Hackathon 2026",
    type: "Technical",
    department: "Computer Science",
    date: "2026-11-14",
    time: "9:00 AM",
    venue: "Innovation Lab",
    description:
      "A 24-hour coding challenge where teams build ideas for real problems.",
    registrationDeadline: "2026-11-12",
    maxParticipants: 100,
    registeredCount: 100,
    eligibility: {
      departments: ["Computer Science", "Information Technology"],
      years: [1, 2, 3, 4],
    },
    status: "ongoing",
    postedBy: "Prof. Sharma",
  },
  {
    id: 3,
    title: "Paper Presentation: AI Trends",
    type: "Academic",
    department: "Information Technology",
    date: "2026-11-18",
    time: "11:00 AM",
    venue: "Seminar Hall B",
    description:
      "Present your research on artificial intelligence and get feedback from faculty.",
    registrationDeadline: "2026-11-16",
    maxParticipants: 60,
    registeredCount: 45,
    eligibility: { departments: ["All"], years: [3, 4] },
    status: "ongoing",
    postedBy: "Prof. Rao",
  },
  {
    id: 4,
    title: "Cultural Night",
    type: "Cultural",
    department: "Electronics",
    date: "2026-11-25",
    time: "6:00 PM",
    venue: "Open Air Theatre",
    description:
      "An evening of music, dance and drama performed by our students.",
    registrationDeadline: "2026-11-20",
    maxParticipants: 120,
    registeredCount: 60,
    eligibility: { departments: ["All"], years: [1, 2, 3, 4] },
    status: "upcoming",
    postedBy: "Prof. Iyer",
  },
  {
    id: 5,
    title: "Robotics Workshop",
    type: "Technical",
    department: "Electronics",
    date: "2026-11-27",
    time: "2:00 PM",
    venue: "Robotics Lab",
    description:
      "Build and program a small line-following robot in one afternoon.",
    registrationDeadline: "2026-11-24",
    maxParticipants: 40,
    registeredCount: 30,
    eligibility: { departments: ["Electronics"], years: [1, 2, 3, 4] },
    status: "upcoming",
    postedBy: "Prof. Iyer",
  },
  {
    id: 6,
    title: "Sports Meet",
    type: "Extracurricular",
    department: "Mechanical",
    date: "2026-12-02",
    time: "8:30 AM",
    venue: "College Ground",
    description:
      "A friendly day of athletics, team games and inter-department matches.",
    registrationDeadline: "2026-11-28",
    maxParticipants: 100,
    registeredCount: 40,
    eligibility: { departments: ["All"], years: [1, 2] },
    status: "upcoming",
    postedBy: "Prof. Kumar",
  },
  {
    id: 7,
    title: "Bridge Model Workshop",
    type: "Academic",
    department: "Civil",
    date: "2026-10-28",
    time: "2:00 PM",
    venue: "Drawing Hall",
    description:
      "A hands-on session on building and testing small bridge models.",
    registrationDeadline: "2026-10-25",
    maxParticipants: 40,
    registeredCount: 38,
    eligibility: { departments: ["Civil"], years: [2, 3, 4] },
    status: "past",
    postedBy: "Prof. Nair",
  },
  {
    id: 8,
    title: "Guest Lecture: Smart Cities",
    type: "Academic",
    department: "Civil",
    date: "2026-11-30",
    time: "10:30 AM",
    venue: "Civil Seminar Hall",
    description:
      "An expert talk on planning and infrastructure for smart cities.",
    registrationDeadline: "2026-11-26",
    maxParticipants: 80,
    registeredCount: 20,
    eligibility: { departments: ["All"], years: [1, 2, 3, 4] },
    status: "upcoming",
    postedBy: "Prof. Nair",
  },
  {
    id: 9,
    title: "AI for Everyone: Hands-on Workshop",
    type: "Workshop",
    department: "Artificial Intelligence",
    date: "2026-11-20",
    time: "3:00 PM",
    venue: "AI Lab",
    description:
      "A beginner-friendly workshop where you build a small image classifier and learn how AI models are trained.",
    registrationDeadline: "2026-11-17",
    maxParticipants: 50,
    registeredCount: 18,
    eligibility: { departments: ["All"], years: [1, 2, 3, 4] },
    status: "upcoming",
    postedBy: "Prof. Menon",
  },
  {
    id: 10,
    title: "Smart Grid & Power Systems Seminar",
    type: "Technical",
    department: "Electrical & Electronics",
    date: "2026-11-22",
    time: "11:00 AM",
    venue: "EEE Seminar Hall",
    description:
      "Explore smart grids, renewable energy integration and the future of electrical power systems.",
    registrationDeadline: "2026-11-19",
    maxParticipants: 60,
    registeredCount: 25,
    eligibility: {
      departments: ["Electrical & Electronics"],
      years: [2, 3, 4],
    },
    status: "upcoming",
    postedBy: "Prof. Reddy",
  },
  {
    id: 11,
    title: "Inter-Department Cricket Tournament",
    type: "Sports",
    department: "Mechanical",
    date: "2026-12-05",
    time: "9:00 AM",
    venue: "College Ground",
    description:
      "Cheer for your department or join a team for a friendly cricket tournament across all years.",
    registrationDeadline: "2026-12-01",
    maxParticipants: 80,
    registeredCount: 32,
    eligibility: { departments: ["All"], years: [1, 2, 3, 4] },
    status: "upcoming",
    postedBy: "Prof. Kumar",
  },
  {
    id: 12,
    title: "Photography Contest: Campus Life",
    type: "Cultural",
    department: "Artificial Intelligence",
    date: "2026-10-18",
    time: "10:00 AM",
    venue: "Media Room",
    description:
      "A campus-wide photography contest celebrating student life, friendships and creativity.",
    registrationDeadline: "2026-10-14",
    maxParticipants: 50,
    registeredCount: 42,
    eligibility: { departments: ["All"], years: [1, 2, 3, 4] },
    status: "past",
    postedBy: "Prof. Menon",
  },
];

/* ---------- Registrations ----------
   Saved in localStorage so they survive a refresh.
   Each registration is { studentEmail, activityId }. */
const REGISTRATION_KEY = "damsRegistrations";

// Return the sample activities.
function getActivities() {
  return ACTIVITIES;
}

// Find one activity by its id.
function getActivityById(id) {
  return ACTIVITIES.find(function (activity) {
    return activity.id === id;
  });
}

// Return the department list.
function getDepartments() {
  return DEPARTMENTS;
}

// Read the whole registration list from localStorage.
// Demo-only: this will be replaced by a real backend (Flask + MySQL).
function getAllRegistrations() {
  const saved = localStorage.getItem(REGISTRATION_KEY);

  if (!saved) {
    return [];
  }

  try {
    const list = JSON.parse(saved);

    if (!Array.isArray(list)) {
      return [];
    }

    // Keep only valid { studentEmail, activityId } records. Old or
    // damaged records are ignored so no page breaks.
    return list.filter(function (registration) {
      return (
        registration &&
        typeof registration === "object" &&
        typeof registration.activityId === "number" &&
        typeof registration.studentEmail === "string"
      );
    });
  } catch (error) {
    // If the saved text is broken, start with an empty list.
    return [];
  }
}

// Save the whole registration list back to localStorage.
// Demo-only: this will be replaced by a real backend (Flask + MySQL).
function saveRegistrations(list) {
  localStorage.setItem(REGISTRATION_KEY, JSON.stringify(list));
}

// Get only the registrations that belong to one student email.
function getRegistrationsForStudent(email) {
  if (!email) {
    return [];
  }

  const wantedEmail = String(email).toLowerCase();

  return getAllRegistrations().filter(function (registration) {
    return registration.studentEmail.toLowerCase() === wantedEmail;
  });
}

// Get only the registrations for one activity id.
function getRegistrationsForActivity(id) {
  return getAllRegistrations().filter(function (registration) {
    return registration.activityId === id;
  });
}

/* The sample number plus the registrations saved in this browser,
   so counts keep working after a refresh. */
function getRegisteredCount(id) {
  const activity = getActivityById(id);

  if (!activity) {
    return 0;
  }

  return activity.registeredCount + getRegistrationsForActivity(id).length;
}

// Number of free places left for an activity.
function getSeatsLeft(id) {
  const activity = getActivityById(id);

  if (!activity) {
    return 0;
  }

  return Math.max(0, activity.maxParticipants - getRegisteredCount(id));
}

// True when every place has been taken.
function isActivityFull(id) {
  const activity = getActivityById(id);

  if (!activity) {
    return false;
  }

  return getRegisteredCount(id) >= activity.maxParticipants;
}

/* The activities a student is registered for, with duplicates and
   missing activity ids removed. */
function getRegisteredActivitiesForStudent(email) {
  const seen = {};
  const registeredActivities = [];

  getRegistrationsForStudent(email).forEach(function (registration) {
    const activity = getActivityById(registration.activityId);

    if (activity && !seen[activity.id]) {
      seen[activity.id] = true;
      registeredActivities.push(activity);
    }
  });

  return registeredActivities;
}

// Return the short department code, e.g. "CSE" for "Computer Science".
function getDepartmentShortName(department) {
  return DEPARTMENT_SHORT_NAMES[department] || department || "";
}

// Return a friendly department label, e.g. "Computer Science (CSE)".
function getDepartmentLabel(department) {
  const shortName = getDepartmentShortName(department);

  if (!department) {
    return "";
  }

  return shortName && shortName !== department
    ? department + " (" + shortName + ")"
    : department;
}

// Return every activity type used in the sample data.
function getActivityTypes() {
  const types = [];

  ACTIVITIES.forEach(function (activity) {
    if (activity.type && types.indexOf(activity.type) === -1) {
      types.push(activity.type);
    }
  });

  return types.sort();
}

// Turn "2026-11-12" into "12 Nov 2026" for display.
function formatDate(iso) {
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];

  if (!iso || typeof iso !== "string") {
    return "Date TBC";
  }

  const parts = iso.split("-");
  const month = months[Number(parts[1]) - 1];

  if (parts.length !== 3 || !month) {
    return iso;
  }

  return Number(parts[2]) + " " + month + " " + parts[0];
}

// True when the registration deadline is already over.
function isDeadlinePassed(activity) {
  if (!activity || !activity.registrationDeadline) {
    return false;
  }

  const deadline = new Date(activity.registrationDeadline);

  if (isNaN(deadline.getTime())) {
    return false;
  }

  return deadline < new Date();
}

/* Turn an activity's date and time into a real Date object.
   Used to decide whether an activity has started yet. */
function getActivityStartDate(activity) {
  if (!activity || !activity.date) {
    return null;
  }

  const dateParts = String(activity.date).split("-").map(Number);

  if (dateParts.length !== 3 || dateParts.some(isNaN)) {
    return null;
  }

  let hours = 0;
  let minutes = 0;
  const timeMatch = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec(
    String(activity.time || "").trim()
  );

  if (timeMatch) {
    hours = Number(timeMatch[1]) % 12;
    minutes = Number(timeMatch[2]);

    if (timeMatch[3].toUpperCase() === "PM") {
      hours += 12;
    }
  }

  return new Date(
    dateParts[0],
    dateParts[1] - 1,
    dateParts[2],
    hours,
    minutes,
    0,
    0
  );
}

// True once the activity's start date and time have arrived.
function hasActivityStarted(activity) {
  const start = getActivityStartDate(activity);

  return start ? start.getTime() <= Date.now() : false;
}

// Students may cancel until the activity actually starts.
function canCancelRegistration(activity) {
  return (
    !!activity &&
    activity.status !== "past" &&
    !hasActivityStarted(activity)
  );
}

// Readable label for the activity card badge.
function getActivityStatusLabel(activity) {
  if (!activity) {
    return "Past";
  }

  if (activity.status === "ongoing") {
    return "Ongoing";
  }

  if (activity.status === "upcoming") {
    return "Upcoming";
  }

  return "Past";
}

// CSS class for the activity card badge.
function getActivityStatusClass(activity) {
  if (!activity) {
    return "status-past";
  }

  if (activity.status === "ongoing") {
    return "status-ongoing";
  }

  if (activity.status === "upcoming") {
    return "status-upcoming";
  }

  return "status-past";
}

/* Status shown on the My Registrations page:
   upcoming, ongoing or completed. */
function getRegistrationStatus(activity) {
  if (!activity || activity.status === "past") {
    return "completed";
  }

  if (activity.status === "ongoing") {
    return "ongoing";
  }

  return "upcoming";
}

// Readable label for the registration status badge.
function getRegistrationStatusLabel(activity) {
  const status = getRegistrationStatus(activity);

  if (status === "completed") {
    return "Completed";
  }

  if (status === "ongoing") {
    return "Ongoing";
  }

  return "Upcoming";
}

// Readable eligibility summary for the details modal.
function getEligibilityText(activity) {
  if (!activity || !activity.eligibility) {
    return "Open to all students";
  }

  const departments = Array.isArray(activity.eligibility.departments)
    ? activity.eligibility.departments
    : ["All"];
  const years = Array.isArray(activity.eligibility.years)
    ? activity.eligibility.years
    : [];
  const departmentText =
    departments.indexOf("All") !== -1
      ? "All departments"
      : departments.map(getDepartmentLabel).join(", ");
  const yearText = years.length
    ? "Year" + (years.length > 1 ? "s " : " ") + years.join(", ")
    : "All years";

  return departmentText + " · " + yearText;
}

/* Build the student object saved by js/login.js
   (email, name, department, year and role). */
function getCurrentStudent() {
  const email = sessionStorage.getItem("email") || "";

  return {
    email: email,
    name: sessionStorage.getItem("name") || getDemoUserName(email, ""),
    department: sessionStorage.getItem("department") || "",
    year: Number(sessionStorage.getItem("year")) || 0,
    role: sessionStorage.getItem("role") || "",
  };
}

/* Check a student against the activity's eligibility rules.
   Returns { eligible: true/false, reason: "..." }. */
function checkEligibility(student, activity) {
  if (!activity || !activity.eligibility) {
    return {
      eligible: false,
      reason: "Eligibility information is not available",
    };
  }

  if (!student) {
    return { eligible: false, reason: "Please log in again" };
  }

  const rule = activity.eligibility;
  const departments = Array.isArray(rule.departments)
    ? rule.departments
    : ["All"];
  const years = Array.isArray(rule.years) ? rule.years : [];

  // --- Department rule ---
  const openToAllDepartments = departments.indexOf("All") !== -1;

  if (
    !openToAllDepartments &&
    departments.indexOf(student.department) === -1
  ) {
    return {
      eligible: false,
      reason:
        "Open to " + departments.map(getDepartmentLabel).join(", ") + " only",
    };
  }

  // --- Year rule ---
  if (years.length && years.indexOf(student.year) === -1) {
    return {
      eligible: false,
      reason: "Open to years " + years.join(", ") + " only",
    };
  }

  return { eligible: true, reason: "" };
}

/* The single source of truth for the Register button state.
   Returns { state, reason } where state is "registered",
   "not-eligible", "full", "closed", "open" or "not-found". */
function getRegistrationState(student, activity) {
  if (!activity) {
    return { state: "not-found", reason: "Activity not found" };
  }

  const email = student && student.email ? student.email : "";
  const isRegistered =
    email &&
    getRegistrationsForStudent(email).some(function (registration) {
      return registration.activityId === activity.id;
    });

  if (isRegistered) {
    return { state: "registered", reason: "" };
  }

  const check = checkEligibility(student, activity);

  if (!check.eligible) {
    return { state: "not-eligible", reason: check.reason };
  }

  if (isActivityFull(activity.id)) {
    return { state: "full", reason: "" };
  }

  if (isDeadlinePassed(activity)) {
    return { state: "closed", reason: "" };
  }

  return { state: "open", reason: "" };
}

/* Register a student for an activity.
   Returns: "success", "already", "not-eligible", "full",
   "closed" or "not-found". */
function registerForActivity(email, id) {
  const activity = getActivityById(id);

  if (!activity) {
    return "not-found";
  }

  if (!email) {
    return "not-eligible";
  }

  // Block the same student from registering twice.
  const alreadyRegistered = getRegistrationsForStudent(email).some(
    function (registration) {
      return registration.activityId === id;
    }
  );

  if (alreadyRegistered) {
    return "already";
  }

  // Block students who do not meet the eligibility rules.
  const check = checkEligibility(getCurrentStudent(), activity);

  if (!check.eligible) {
    return "not-eligible";
  }

  // Block registration when the activity is full.
  if (getRegisteredCount(id) >= activity.maxParticipants) {
    return "full";
  }

  // Block registration after the deadline has passed.
  if (isDeadlinePassed(activity)) {
    return "closed";
  }

  const list = getAllRegistrations();
  list.push({ studentEmail: email, activityId: id });
  saveRegistrations(list);

  return "success";
}

// Remove one registration.
// Demo-only: this will be replaced by a real backend (Flask + MySQL).
function cancelRegistration(email, id) {
  if (!email) {
    return;
  }

  const wantedEmail = String(email).toLowerCase();
  const list = getAllRegistrations().filter(function (registration) {
    const sameEmail =
      registration.studentEmail.toLowerCase() === wantedEmail;
    return !(sameEmail && registration.activityId === id);
  });

  saveRegistrations(list);
}

/* =========================================================
   Demo user data
   Demo-only. This will be replaced by a real backend
   (Flask + MySQL) so profile and password changes are stored
   in the database instead of this browser.
   ========================================================= */
const DEMO_USER_KEY = "damsDemoUserData";
const DEMO_DEFAULT_PASSWORD = "123456";

// Read the demo user overrides from localStorage.
function getDemoUserData() {
  const saved = localStorage.getItem(DEMO_USER_KEY);

  if (!saved) {
    return {};
  }

  try {
    const data = JSON.parse(saved);

    if (!data || typeof data !== "object" || Array.isArray(data)) {
      return {};
    }

    return data;
  } catch (error) {
    return {};
  }
}

// Save the demo user overrides back to localStorage.
function saveDemoUserData(data) {
  localStorage.setItem(DEMO_USER_KEY, JSON.stringify(data));
}

// Find the saved demo record for one email (case-insensitive).
function getDemoUserRecord(email) {
  if (!email) {
    return null;
  }

  const data = getDemoUserData();
  const key = Object.keys(data).find(function (savedEmail) {
    return savedEmail.toLowerCase() === String(email).toLowerCase();
  });

  return key ? data[key] : null;
}

// Name saved by the profile page, or the original demo name.
function getDemoUserName(email, fallback) {
  const record = getDemoUserRecord(email);

  return record && typeof record.name === "string" && record.name.trim()
    ? record.name
    : fallback || "";
}

// Password saved by the profile page, or the original demo password.
function getDemoUserPassword(email, fallback) {
  const record = getDemoUserRecord(email);

  return record && typeof record.password === "string" && record.password
    ? record.password
    : fallback || "";
}

// Save a new display name for the demo student.
function saveDemoUserName(email, name) {
  if (!email) {
    return false;
  }

  const trimmedName = String(name || "").trim();

  if (!trimmedName) {
    return false;
  }

  const data = getDemoUserData();
  const existingKey = Object.keys(data).find(function (savedEmail) {
    return savedEmail.toLowerCase() === String(email).toLowerCase();
  });
  const key = existingKey || email;

  data[key] = Object.assign({}, data[key], { name: trimmedName });
  saveDemoUserData(data);
  sessionStorage.setItem("name", trimmedName);

  return true;
}

// Change a demo student's password after checking the current one.
function changeDemoPassword(email, currentPassword, newPassword) {
  if (!email) {
    return "not-found";
  }

  const expectedPassword = getDemoUserPassword(
    email,
    DEMO_DEFAULT_PASSWORD
  );

  if (currentPassword !== expectedPassword) {
    return "wrong-password";
  }

  if (typeof newPassword !== "string" || newPassword.length < 6) {
    return "weak-password";
  }

  const data = getDemoUserData();
  const existingKey = Object.keys(data).find(function (savedEmail) {
    return savedEmail.toLowerCase() === String(email).toLowerCase();
  });
  const key = existingKey || email;

  data[key] = Object.assign({}, data[key], { password: newPassword });
  saveDemoUserData(data);

  return "success";
}
