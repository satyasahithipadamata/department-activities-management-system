/* =========================================================
   DAMS - Shared data (used by every page)
   All localStorage access lives in this one file, so the
   pages themselves never touch storage directly.
   NOTE: all functions in this file will be replaced by a
   real backend (Flask + MySQL) later.
   ========================================================= */

// ---------- Storage keys ----------
const DEPARTMENT_KEY = "damsDepartments";
const ACTIVITY_KEY = "damsActivities";
const USER_KEY = "damsUsers";
const REGISTRATION_KEY = "damsRegistrations";

/* =========================================================
   Activity statuses
   The status is calculated from the dates and the number of
   registrations, so it is always correct after a refresh.
   ========================================================= */
const ACTIVITY_STATUS = Object.freeze({
  UPCOMING: "UPCOMING",
  OPEN: "OPEN",
  CLOSED: "CLOSED",
  COMPLETED: "COMPLETED",
  CANCELLED: "CANCELLED",
});

// Friendly labels for the status codes.
const STATUS_LABELS = Object.freeze({
  UPCOMING: "Upcoming",
  OPEN: "Open",
  CLOSED: "Closed",
  COMPLETED: "Completed",
  CANCELLED: "Cancelled",
});

// Small coloured badge for an activity status.
function statusBadge(status) {
  const key = String(status || "").toUpperCase();
  const label = STATUS_LABELS[key] || status || "";
  return (
    '<span class="status-badge badge-' + key.toLowerCase() + '">' +
    label + "</span>"
  );
}

/* =========================================================
   Seed data - used only on the very first visit, or when
   the saved data is broken. Deleting items in the admin
   pages is kept, because an empty saved list is valid.
   ========================================================= */

// The seven college departments. "code" is the short name
// used by users, activities and eligibility rules.
const SEED_DEPARTMENTS = [
  { name: "Computer Science and Engineering", code: "CSE" },
  { name: "Artificial Intelligence", code: "AI" },
  { name: "Information Technology", code: "IT" },
  { name: "Electronics and Communication Engineering", code: "ECE" },
  { name: "Electrical and Electronics Engineering", code: "EEE" },
  { name: "Civil Engineering", code: "Civil" },
  { name: "Mechanical Engineering", code: "Mechanical" },
];

// Demo users (password "123456" for all).
// The role key "professor" is shown to users as "Coordinator".
const SEED_USERS = [
  { name: "Prof. Sharma", email: "professor@svecw.edu.in", password: "123456",
    role: "professor", department: "CSE", year: "", status: "active" },
  { name: "Ananya", email: "student@svecw.edu.in", password: "123456",
    role: "student", department: "CSE", year: 3, status: "active" },
  { name: "Ravi", email: "student2@svecw.edu.in", password: "123456",
    role: "student", department: "ECE", year: 2, status: "active" },
  { name: "Meera", email: "student3@svecw.edu.in", password: "123456",
    role: "student", department: "Mechanical", year: 4, status: "active" },
  { name: "Admin", email: "admin@svecw.edu.in", password: "123456",
    role: "admin", department: "", year: "", status: "active" },
];

/* Sample activities. Dates and deadlines use the YYYY-MM-DD
   shape so the browser can compare them with today's date. */
const SEED_ACTIVITIES = [
  {
    id: 1,
    title: "Tech Talk: Build Your Career",
    type: "Technical",
    department: "CSE",
    date: "2026-11-12",
    time: "10:00 AM",
    venue: "Seminar Hall A",
    description:
      "Alumni share tips on interviews, internships and building a career in tech.",
    registrationDeadline: "2026-11-08",
    registrationStart: "2026-10-20",
    maxParticipants: 150,
    registeredCount: 125,
    eligibility: { departments: ["All"], years: [1, 2, 3, 4] },
    cancelled: false,
    postedBy: "Prof. Sharma",
  },
  {
    id: 2,
    title: "Hackathon 2026",
    type: "Technical",
    department: "CSE",
    date: "2026-11-14",
    time: "9:00 AM",
    venue: "Innovation Lab",
    description:
      "A 24-hour coding challenge where teams build ideas for real problems.",
    registrationDeadline: "2026-11-12",
    registrationStart: "2026-10-25",
    maxParticipants: 100,
    registeredCount: 100,
    eligibility: { departments: ["CSE", "IT"], years: [1, 2, 3, 4] },
    cancelled: false,
    postedBy: "Prof. Sharma",
  },
  {
    id: 3,
    title: "Paper Presentation: AI Trends",
    type: "Academic",
    department: "IT",
    date: "2026-11-18",
    time: "11:00 AM",
    venue: "Seminar Hall B",
    description:
      "Present your research on artificial intelligence and get feedback from faculty.",
    registrationDeadline: "2026-11-16",
    registrationStart: "2026-11-01",
    maxParticipants: 60,
    registeredCount: 45,
    eligibility: { departments: ["All"], years: [3, 4] },
    cancelled: false,
    postedBy: "Prof. Rao",
  },
  {
    id: 4,
    title: "Cultural Night",
    type: "Cultural",
    department: "ECE",
    date: "2026-11-25",
    time: "6:00 PM",
    venue: "Open Air Theatre",
    description:
      "An evening of music, dance and drama performed by our students.",
    registrationDeadline: "2026-11-20",
    registrationStart: "2026-11-05",
    maxParticipants: 120,
    registeredCount: 60,
    eligibility: { departments: ["All"], years: [1, 2, 3, 4] },
    cancelled: false,
    postedBy: "Prof. Iyer",
  },
  {
    id: 5,
    title: "Robotics Workshop",
    type: "Technical",
    department: "ECE",
    date: "2026-11-27",
    time: "2:00 PM",
    venue: "Robotics Lab",
    description:
      "Build and program a small line-following robot in one afternoon.",
    registrationDeadline: "2026-11-24",
    registrationStart: "2026-11-08",
    maxParticipants: 40,
    registeredCount: 30,
    eligibility: { departments: ["ECE"], years: [1, 2, 3, 4] },
    cancelled: false,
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
    registrationStart: "2026-11-10",
    maxParticipants: 100,
    registeredCount: 40,
    eligibility: { departments: ["All"], years: [1, 2] },
    cancelled: false,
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
    registrationStart: "2026-10-01",
    maxParticipants: 40,
    registeredCount: 38,
    eligibility: { departments: ["Civil"], years: [2, 3, 4] },
    cancelled: false,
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
    registrationStart: "2026-11-01",
    maxParticipants: 80,
    registeredCount: 20,
    eligibility: { departments: ["All"], years: [1, 2, 3, 4] },
    cancelled: false,
    postedBy: "Prof. Nair",
  },
  {
    id: 9,
    title: "AI Workshop: Getting Started",
    type: "Technical",
    department: "AI",
    date: "2026-11-19",
    time: "2:00 PM",
    venue: "AI Lab",
    description:
      "A beginner-friendly workshop on the basics of artificial intelligence.",
    registrationDeadline: "2026-11-15",
    registrationStart: "2026-11-01",
    maxParticipants: 50,
    registeredCount: 30,
    eligibility: { departments: ["All"], years: [1, 2, 3, 4] },
    cancelled: false,
    postedBy: "Prof. Mehta",
  },
  {
    id: 10,
    title: "Machine Learning Paper Presentation",
    type: "Academic",
    department: "AI",
    date: "2026-12-05",
    time: "10:00 AM",
    venue: "AI Seminar Hall",
    description:
      "Present your machine learning project and get feedback from faculty.",
    registrationDeadline: "2026-12-01",
    registrationStart: "2026-11-02",
    maxParticipants: 40,
    registeredCount: 12,
    eligibility: { departments: ["AI", "CSE"], years: [3, 4] },
    cancelled: false,
    postedBy: "Prof. Mehta",
  },
  {
    id: 11,
    title: "AI Quiz Competition",
    type: "Extracurricular",
    department: "AI",
    date: "2026-11-21",
    time: "3:00 PM",
    venue: "Quiz Hall",
    description:
      "A quick-fire quiz on AI basics, tools and famous milestones.",
    registrationDeadline: "2026-11-18",
    registrationStart: "2026-11-05",
    maxParticipants: 80,
    registeredCount: 55,
    eligibility: { departments: ["All"], years: [1, 2, 3, 4] },
    cancelled: false,
    postedBy: "Prof. Mehta",
  },
  {
    id: 12,
    title: "Web Development Bootcamp",
    type: "Technical",
    department: "IT",
    date: "2026-11-22",
    time: "9:30 AM",
    venue: "Computer Lab 2",
    description:
      "A two-day bootcamp on building a complete website from scratch.",
    registrationDeadline: "2026-11-19",
    registrationStart: "2026-11-01",
    maxParticipants: 60,
    registeredCount: 45,
    eligibility: { departments: ["IT", "CSE"], years: [1, 2, 3, 4] },
    cancelled: true,
    postedBy: "Prof. Rao",
  },
  {
    id: 13,
    title: "IT Project Expo",
    type: "Academic",
    department: "IT",
    date: "2026-12-10",
    time: "11:00 AM",
    venue: "IT Project Hall",
    description:
      "Final-year students demonstrate their capstone projects to visitors.",
    registrationDeadline: "2026-12-06",
    registrationStart: "2026-11-05",
    maxParticipants: 50,
    registeredCount: 20,
    eligibility: { departments: ["All"], years: [2, 3, 4] },
    cancelled: false,
    postedBy: "Prof. Rao",
  },
  {
    id: 14,
    title: "Circuit Design Contest",
    type: "Technical",
    department: "EEE",
    date: "2026-11-20",
    time: "1:00 PM",
    venue: "Electrical Lab",
    description:
      "Design and wire a working circuit against the clock in small teams.",
    registrationDeadline: "2026-11-17",
    registrationStart: "2026-11-05",
    maxParticipants: 45,
    registeredCount: 35,
    eligibility: { departments: ["EEE", "ECE"], years: [1, 2, 3, 4] },
    cancelled: false,
    postedBy: "Prof. Reddy",
  },
  {
    id: 15,
    title: "Power Systems Seminar",
    type: "Academic",
    department: "EEE",
    date: "2026-12-08",
    time: "10:00 AM",
    venue: "EEE Seminar Hall",
    description:
      "An expert talk on modern power grids and renewable energy.",
    registrationDeadline: "2026-12-04",
    registrationStart: "2026-11-03",
    maxParticipants: 70,
    registeredCount: 25,
    eligibility: { departments: ["All"], years: [3, 4] },
    cancelled: false,
    postedBy: "Prof. Reddy",
  },
  {
    id: 16,
    title: "Electrical Safety Workshop",
    type: "Technical",
    department: "EEE",
    date: "2026-10-30",
    time: "2:30 PM",
    venue: "Electrical Lab",
    description:
      "Hands-on training on safe practices for lab and home wiring.",
    registrationDeadline: "2026-10-27",
    registrationStart: "2026-10-01",
    maxParticipants: 40,
    registeredCount: 32,
    eligibility: { departments: ["EEE"], years: [1, 2, 3, 4] },
    cancelled: false,
    postedBy: "Prof. Reddy",
  },
  {
    id: 17,
    title: "Site Visit: Metro Construction",
    type: "Extracurricular",
    department: "Civil",
    date: "2026-12-12",
    time: "8:00 AM",
    venue: "Meet at the College Gate",
    description:
      "A guided site visit to see metro pillar construction in progress.",
    registrationDeadline: "2026-12-08",
    registrationStart: "2026-12-01",
    maxParticipants: 35,
    registeredCount: 18,
    eligibility: { departments: ["Civil", "EEE"], years: [3, 4] },
    cancelled: false,
    postedBy: "Prof. Nair",
  },
];

/* =========================================================
   Storage helpers
   Every function returns a fresh copy, so pages can never
   accidentally change the saved data.
   ========================================================= */

function readStore(key, seed) {
  const saved = localStorage.getItem(key);

  if (saved === null) {
    return copyOf(seed);
  }

  try {
    const parsed = JSON.parse(saved);

    // Anything that is not a list is treated as broken data.
    if (!Array.isArray(parsed)) {
      return copyOf(seed);
    }

    // Drop broken entries (for example a stray null), so old
    // or hand-edited storage can never crash a page.
    return parsed.filter(function (item) {
      return item !== null && typeof item === "object";
    });
  } catch (error) {
    return copyOf(seed);
  }
}

function writeStore(key, list) {
  localStorage.setItem(key, JSON.stringify(list));
}

function copyOf(list) {
  return JSON.parse(JSON.stringify(list));
}

// True when an email belongs to the person logged in right now.
function isSelf(email) {
  const currentEmail = sessionStorage.getItem("email") || "";
  return email.toLowerCase() === currentEmail.toLowerCase();
}

// A simple email check: something@something.something
function isValidEmailFormat(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

/* =========================================================
   Departments
   (will be replaced by a real backend - Flask + MySQL)
   ========================================================= */

function getDepartments() {
  return readStore(DEPARTMENT_KEY, SEED_DEPARTMENTS);
}

// Just the short codes, handy for dropdowns and filters.
function getDepartmentCodes() {
  return getDepartments().map(function (department) {
    return department.code;
  });
}

// Add a department. Both fields are required and must be new.
function addDepartment(name, code) {
  const cleanName = name.trim();
  const cleanCode = code.trim();

  if (!cleanName || !cleanCode) {
    return { ok: false, error: "Please fill in both the name and the code." };
  }

  const exists = getDepartments().some(function (department) {
    return (
      department.name.toLowerCase() === cleanName.toLowerCase() ||
      department.code.toLowerCase() === cleanCode.toLowerCase()
    );
  });

  if (exists) {
    return {
      ok: false,
      error: "A department with this name or code already exists.",
    };
  }

  const list = getDepartments();
  list.push({ name: cleanName, code: cleanCode });
  writeStore(DEPARTMENT_KEY, list);

  return { ok: true };
}

/* Rename a department. The new code is written into every user,
   activity and eligibility rule, so nothing breaks. */
function updateDepartment(code, newName, newCode) {
  const departments = getDepartments();
  const target = departments.find(function (department) {
    return department.code === code;
  });

  if (!target) {
    return { ok: false, error: "Department not found." };
  }

  const cleanName = newName.trim();
  const cleanCode = newCode.trim();

  if (!cleanName || !cleanCode) {
    return { ok: false, error: "Please fill in both the name and the code." };
  }

  const clash = departments.some(function (department) {
    return (
      department.code !== code &&
      (department.name.toLowerCase() === cleanName.toLowerCase() ||
        department.code.toLowerCase() === cleanCode.toLowerCase())
    );
  });

  if (clash) {
    return {
      ok: false,
      error: "Another department already uses this name or code.",
    };
  }

  target.name = cleanName;
  target.code = cleanCode;

  // Update users of this department.
  const users = getUsers();
  users.forEach(function (user) {
    if (user.department === code) {
      user.department = cleanCode;
    }
  });
  writeStore(USER_KEY, users);

  // Update activities: own department plus eligibility lists.
  const activities = getActivities();
  activities.forEach(function (activity) {
    if (activity.department === code) {
      activity.department = cleanCode;
    }

    if (
      activity.eligibility &&
      Array.isArray(activity.eligibility.departments)
    ) {
      activity.eligibility.departments =
        activity.eligibility.departments.map(function (name) {
          return name === code ? cleanCode : name;
        });
    }
  });
  writeStore(ACTIVITY_KEY, activities);

  writeStore(DEPARTMENT_KEY, departments);

  return { ok: true };
}

/* Delete a department. Blocked while it still has users or
   activities, so nothing is left pointing at it. */
function deleteDepartment(code) {
  const users = getUsers().filter(function (user) {
    return user.department === code;
  }).length;

  const activities = getActivities().filter(function (activity) {
    return activity.department === code;
  }).length;

  if (users > 0 || activities > 0) {
    return {
      ok: false,
      error:
        "Cannot delete " + code + ": it still has " + users +
        " user(s) and " + activities + " activit" +
        (activities === 1 ? "y" : "ies") + ".",
    };
  }

  const list = getDepartments().filter(function (department) {
    return department.code !== code;
  });
  writeStore(DEPARTMENT_KEY, list);

  return { ok: true };
}

/* =========================================================
   Users
   (will be replaced by a real backend - Flask + MySQL)
   ========================================================= */

function getUsers() {
  return readStore(USER_KEY, SEED_USERS);
}

function getUserByEmail(email) {
  return getUsers().find(function (user) {
    return user.email.toLowerCase() === email.toLowerCase();
  });
}

/* Add a user. Validation: required fields, email format,
   unique email and a password of at least 6 characters. */
function addUser(details) {
  const email = details.email.trim();

  if (
    !details.name.trim() ||
    !email ||
    !details.role ||
    !details.password
  ) {
    return { ok: false, error: "Please fill in all the required fields." };
  }

  if (!isValidEmailFormat(email)) {
    return { ok: false, error: "Please enter a valid email address." };
  }

  if (getUserByEmail(email)) {
    return { ok: false, error: "A user with this email already exists." };
  }

  if (details.password.length < 6) {
    return {
      ok: false,
      error: "The password must be at least 6 characters.",
    };
  }

  const users = getUsers();
  users.push({
    name: details.name.trim(),
    email: email,
    password: details.password,
    role: details.role,
    department: details.department || "",
    year: details.role === "student" ? Number(details.year) || "" : "",
    status: details.status === "inactive" ? "inactive" : "active",
  });
  writeStore(USER_KEY, users);

  return { ok: true };
}

/* Update a user. The email itself stays the same (it is the
   key). Pass a password only when it should be changed. */
function updateUser(email, changes) {
  const users = getUsers();
  const user = users.find(function (item) {
    return item.email.toLowerCase() === email.toLowerCase();
  });

  if (!user) {
    return { ok: false, error: "User not found." };
  }

  if (!changes.name || !changes.name.trim()) {
    return { ok: false, error: "Please enter a name." };
  }

  if (changes.password && changes.password.length < 6) {
    return {
      ok: false,
      error: "The password must be at least 6 characters.",
    };
  }

  user.name = changes.name.trim();
  user.role = changes.role;
  user.department = changes.department || "";
  user.year = changes.role === "student" ? Number(changes.year) || "" : "";

  if (changes.password) {
    user.password = changes.password;
  }

  writeStore(USER_KEY, users);

  return { ok: true };
}

/* Update just the display name of the logged-in user and keep
   the session copy in sync, so every page shows the new name. */
function updateUserName(email, newName) {
  const cleanName = String(newName || "").trim().replace(/\s+/g, " ");

  if (!cleanName) {
    return { ok: false, error: "Please enter your name." };
  }

  if (cleanName.length > 60) {
    return {
      ok: false,
      error: "Your name must be 60 characters or fewer.",
    };
  }

  const users = getUsers();
  const user = users.find(function (item) {
    return item.email.toLowerCase() === String(email || "").toLowerCase();
  });

  if (!user) {
    return { ok: false, error: "User not found." };
  }

  user.name = cleanName;
  writeStore(USER_KEY, users);
  sessionStorage.setItem("name", cleanName);

  return { ok: true };
}

/* Change a user's password after checking the current one.
   Returns "success", "wrong-password" or "weak-password". */
function changeUserPassword(email, currentPassword, newPassword) {
  const users = getUsers();
  const user = users.find(function (item) {
    return item.email.toLowerCase() === String(email || "").toLowerCase();
  });

  if (!user || currentPassword !== user.password) {
    return "wrong-password";
  }

  if (typeof newPassword !== "string" || newPassword.length < 6) {
    return "weak-password";
  }

  user.password = newPassword;
  writeStore(USER_KEY, users);

  return "success";
}

/* Activate or deactivate a user. Inactive users cannot log in
   (js/login.js shows "Account is deactivated"). */
function setUserStatus(email, status) {
  if (isSelf(email)) {
    return { ok: false, error: "You cannot deactivate your own account." };
  }

  const users = getUsers();
  const user = users.find(function (item) {
    return item.email.toLowerCase() === email.toLowerCase();
  });

  if (!user) {
    return { ok: false, error: "User not found." };
  }

  user.status = status === "inactive" ? "inactive" : "active";
  writeStore(USER_KEY, users);

  return { ok: true };
}

/* Delete a user, and also remove all of their registrations
   so no orphan records are left behind. */
function deleteUser(email) {
  if (isSelf(email)) {
    return { ok: false, error: "You cannot delete your own account." };
  }

  const users = getUsers().filter(function (user) {
    return user.email.toLowerCase() !== email.toLowerCase();
  });
  writeStore(USER_KEY, users);

  const registrations = getAllRegistrations().filter(function (item) {
    return item.studentEmail.toLowerCase() !== email.toLowerCase();
  });
  writeStore(REGISTRATION_KEY, registrations);

  return { ok: true };
}

/* =========================================================
   Activities
   (will be replaced by a real backend - Flask + MySQL)
   ========================================================= */

function getActivities() {
  return readStore(ACTIVITY_KEY, SEED_ACTIVITIES);
}

function getActivityById(id) {
  return getActivities().find(function (activity) {
    return activity.id === id;
  });
}

/* Only the activities that belong to one department. The
   coordinator pages use this so a coordinator can never see or
   manage another department's activities. */
function getActivitiesForDepartment(departmentCode) {
  const wanted = String(departmentCode || "");

  if (!wanted) {
    return [];
  }

  return getActivities().filter(function (activity) {
    return activity.department === wanted;
  });
}

/* Work out the current status of an activity.
   The checks run in this order:
   cancelled -> completed -> closed -> upcoming -> open. */
function getActivityStatus(activity) {
  if (!activity || typeof activity !== "object") {
    return "";
  }

  // A cancelled activity stays cancelled, even after its date.
  if (activity.cancelled === true) {
    return ACTIVITY_STATUS.CANCELLED;
  }

  // The activity is over once its date and start time have passed.
  const end = getActivityEnd(activity);

  if (end && end < new Date()) {
    return ACTIVITY_STATUS.COMPLETED;
  }

  // Closed when the deadline has passed or all places are taken.
  const limit = Number(activity.maxParticipants);
  const registered = getActivityRegisteredTotal(activity);
  const isFull =
    Number.isFinite(limit) && limit > 0 && registered >= limit;

  if (isDeadlinePassed(activity) || isFull) {
    return ACTIVITY_STATUS.CLOSED;
  }

  // Registration has not opened yet.
  if (isBeforeRegistrationStart(activity)) {
    return ACTIVITY_STATUS.UPCOMING;
  }

  return ACTIVITY_STATUS.OPEN;
}

/* Add a new activity. The coordinator pages pass the department
   and the coordinator's name; the id, the starting registration
   count and the cancelled flag are set here.
   (will be replaced by a real backend - Flask + MySQL) */
function addActivity(details) {
  const changes = details || {};
  const activities = getActivities();

  const title = String(changes.title || "").trim();
  const type = String(changes.type || "").trim();
  const department = String(changes.department || "").trim();
  const date = String(changes.date || "").trim();
  const time = String(changes.time || "").trim();
  const endTime = String(changes.endTime || "").trim();
  const venue = String(changes.venue || "").trim();
  const description = String(changes.description || "").trim();
  const registrationStart = String(changes.registrationStart || "").trim();
  const registrationDeadline = String(
    changes.registrationDeadline || ""
  ).trim();
  const maxParticipants = Number(changes.maxParticipants);
  const eligibility = changes.eligibility || {};
  const eligibleDepartments = Array.isArray(eligibility.departments)
    ? eligibility.departments.slice()
    : [];
  const eligibleYears = Array.isArray(eligibility.years)
    ? eligibility.years.map(Number)
    : [];

  if (!title) {
    return { ok: false, error: "Please enter the title." };
  }

  if (!type) {
    return { ok: false, error: "Please choose the activity type." };
  }

  if (!department) {
    return { ok: false, error: "Your account has no department assigned." };
  }

  if (!date) {
    return { ok: false, error: "Please choose the activity date." };
  }

  if (!time) {
    return { ok: false, error: "Please enter the start time." };
  }

  if (!endTime) {
    return { ok: false, error: "Please enter the end time." };
  }

  if (!venue) {
    return { ok: false, error: "Please enter the venue." };
  }

  if (!description) {
    return { ok: false, error: "Please enter the description." };
  }

  if (!registrationStart) {
    return {
      ok: false,
      error: "Please choose when registration opens.",
    };
  }

  if (!registrationDeadline) {
    return {
      ok: false,
      error: "Please choose the registration deadline.",
    };
  }

  if (
    !Number.isFinite(maxParticipants) ||
    maxParticipants <= 0 ||
    Math.floor(maxParticipants) !== maxParticipants
  ) {
    return {
      ok: false,
      error: "The participant limit must be a positive whole number.",
    };
  }

  if (eligibleYears.length === 0) {
    return { ok: false, error: "Please choose at least one year." };
  }

  if (eligibleDepartments.length === 0) {
    return { ok: false, error: "Please choose at least one department." };
  }

  if (registrationDeadline > date) {
    return {
      ok: false,
      error: "The registration deadline must be on or before the activity date.",
    };
  }

  if (registrationStart > registrationDeadline) {
    return {
      ok: false,
      error: "Registration must open on or before the registration deadline.",
    };
  }

  const startMoment = parseDateAtTime(date, time, false);
  const endMoment = parseDateAtTime(date, endTime, false);

  if (!startMoment || !endMoment) {
    return {
      ok: false,
      error: "Please enter valid start and end times.",
    };
  }

  if (endMoment <= startMoment) {
    return { ok: false, error: "The end time must be after the start time." };
  }

  const now = new Date();
  const today =
    now.getFullYear() +
    "-" +
    String(now.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(now.getDate()).padStart(2, "0");

  if (date < today) {
    return { ok: false, error: "The activity date cannot be in the past." };
  }

  const nextId = activities.reduce(function (highest, activity) {
    return Math.max(highest, Number(activity.id) || 0);
  }, 0) + 1;

  const activity = {
    id: nextId,
    title: title,
    type: type,
    department: department,
    date: date,
    time: time,
    endTime: endTime,
    venue: venue,
    description: description,
    registrationStart: registrationStart,
    registrationDeadline: registrationDeadline,
    maxParticipants: maxParticipants,
    registeredCount: 0,
    eligibility: {
      departments: eligibleDepartments,
      years: eligibleYears,
    },
    cancelled: false,
    postedBy: String(changes.postedBy || "").trim(),
  };

  activities.push(activity);
  writeStore(ACTIVITY_KEY, activities);

  return { ok: true, activity: activity };
}

/* Update an activity. Validation: the deadline must be on or
   before the activity date, the limit must be a positive
   number, and the limit cannot drop below the number of
   students already registered. */
function updateActivity(id, changes) {
  const activities = getActivities();
  const activity = activities.find(function (item) {
    return item.id === id;
  });

  if (!activity) {
    return { ok: false, error: "Activity not found." };
  }

  if (changes.registrationDeadline > changes.date) {
    return {
      ok: false,
      error: "The registration deadline must be on or before the activity date.",
    };
  }

  if (
    changes.registrationStart &&
    changes.registrationStart > changes.registrationDeadline
  ) {
    return {
      ok: false,
      error: "Registration must open on or before the registration deadline.",
    };
  }

  const limit = Number(changes.maxParticipants);

  if (!Number.isFinite(limit) || limit <= 0) {
    return {
      ok: false,
      error: "The participant limit must be a positive number.",
    };
  }

  const alreadyRegistered = getRegisteredCount(id);

  if (limit < alreadyRegistered) {
    return {
      ok: false,
      error: "The limit cannot be lower than the " + alreadyRegistered +
        " student(s) already registered.",
    };
  }

  changes.maxParticipants = limit;
  Object.assign(activity, changes);
  writeStore(ACTIVITY_KEY, activities);

  return { ok: true };
}

/* Cancel an activity. Its registrations are kept, but no new
   registrations are accepted (see getActivityStatus). The
   coordinator pages can also save an optional reason. */
function cancelActivity(id, reason) {
  const activities = getActivities();
  const activity = activities.find(function (item) {
    return item.id === id;
  });

  if (!activity) {
    return { ok: false, error: "Activity not found." };
  }

  activity.cancelled = true;
  activity.cancelReason = String(reason || "").trim();
  writeStore(ACTIVITY_KEY, activities);

  return { ok: true };
}

/* Delete an activity, and also remove all of its
   registrations. */
function deleteActivity(id) {
  const activities = getActivities().filter(function (activity) {
    return activity.id !== id;
  });
  writeStore(ACTIVITY_KEY, activities);

  const registrations = getAllRegistrations().filter(function (item) {
    return item.activityId !== id;
  });
  writeStore(REGISTRATION_KEY, registrations);

  return { ok: true };
}

/* =========================================================
   Registrations
   (will be replaced by a real backend - Flask + MySQL)
   ========================================================= */

/* Read the registration list. Broken or stale records are
   dropped silently, so old browser storage can never crash
   a page (for example after a user or activity is deleted). */
function getAllRegistrations() {
  return readStore(REGISTRATION_KEY, []).filter(function (item) {
    // item can be null or broken when old data is present.
    if (item === null || typeof item !== "object") {
      return false;
    }

    if (
      typeof item.activityId !== "number" ||
      typeof item.studentEmail !== "string"
    ) {
      return false;
    }

    return (
      Boolean(getActivityById(item.activityId)) &&
      Boolean(getUserByEmail(item.studentEmail))
    );
  });
}

function saveRegistrations(list) {
  writeStore(REGISTRATION_KEY, list);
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

/* Every registration that belongs to an activity posted by one
   department. Used by the coordinator pages. */
function getRegistrationsForDepartment(departmentCode) {
  const activityIds = getActivitiesForDepartment(departmentCode).map(
    function (activity) {
      return activity.id;
    }
  );

  return getAllRegistrations().filter(function (registration) {
    return activityIds.indexOf(registration.activityId) !== -1;
  });
}

/* The activity's own count plus the registrations saved in
   this browser, so counts keep working after a refresh. */
function getActivityRegisteredTotal(activity) {
  const baseCount = Number(activity.registeredCount) || 0;
  return baseCount + getRegistrationsForActivity(activity.id).length;
}

function getRegisteredCount(id) {
  const activity = getActivityById(id);

  if (!activity) {
    return 0;
  }

  return getActivityRegisteredTotal(activity);
}

// Remove one registration (used by the admin and "cancel" pages).
function removeRegistration(email, id) {
  const list = getAllRegistrations().filter(function (registration) {
    const sameEmail =
      registration.studentEmail.toLowerCase() === email.toLowerCase();
    return !(sameEmail && registration.activityId === id);
  });

  saveRegistrations(list);
}

// Old name kept, so the existing pages keep working.
function cancelRegistration(email, id) {
  removeRegistration(email, id);
}

/* Register a student for an activity.
   Returns { ok, code, message }. Registration is only allowed
   when the activity is OPEN, and the checks then run in this
   order: duplicate, eligibility, participant limit, deadline. */
function registerForActivity(email, id) {
  const activity = getActivityById(id);

  if (!activity) {
    return {
      ok: false,
      code: "not-found",
      message: "Activity not found.",
    };
  }

  const status = getActivityStatus(activity);

  // Cancelled, completed, upcoming and closed activities do not
  // accept registrations.
  if (status !== ACTIVITY_STATUS.OPEN) {
    if (status === ACTIVITY_STATUS.CANCELLED) {
      return {
        ok: false,
        code: "cancelled",
        message: "This activity has been cancelled.",
      };
    }

    if (status === ACTIVITY_STATUS.COMPLETED) {
      return {
        ok: false,
        code: "completed",
        message: "This activity has already been completed.",
      };
    }

    if (status === ACTIVITY_STATUS.UPCOMING) {
      return {
        ok: false,
        code: "upcoming",
        message:
          "Registration has not opened yet. It opens on " +
          formatDate(activity.registrationStart) + ".",
      };
    }

    // CLOSED: explain whether the limit or the deadline stopped it.
    const limit = Number(activity.maxParticipants);
    const registered = getActivityRegisteredTotal(activity);

    if (Number.isFinite(limit) && limit > 0 && registered >= limit) {
      return {
        ok: false,
        code: "full",
        message:
          "This activity is full. The participant limit has been reached.",
      };
    }

    return {
      ok: false,
      code: "closed",
      message: "The registration deadline has passed.",
    };
  }

  // 1. Block the same student from registering twice.
  const alreadyRegistered = getRegistrationsForStudent(email).some(
    function (registration) {
      return registration.activityId === id;
    }
  );

  if (alreadyRegistered) {
    return {
      ok: false,
      code: "already",
      message: "You are already registered for this activity.",
    };
  }

  // 2. Block students who do not meet the eligibility rules.
  const check = checkEligibility(getCurrentStudent(), activity);

  if (!check.eligible) {
    return {
      ok: false,
      code: "not-eligible",
      message:
        "You are not eligible for this activity. " + check.reason + ".",
    };
  }

  // 3. Block registration when the activity is full.
  if (getRegisteredCount(id) >= Number(activity.maxParticipants)) {
    return {
      ok: false,
      code: "full",
      message:
        "This activity is full. The participant limit has been reached.",
    };
  }

  // 4. Block registration after the deadline has passed.
  if (isDeadlinePassed(activity)) {
    return {
      ok: false,
      code: "closed",
      message: "The registration deadline has passed.",
    };
  }

  const list = getAllRegistrations();
  list.push({
    studentEmail: email,
    activityId: id,
    registeredAt: new Date().toISOString(),
  });
  saveRegistrations(list);

  return {
    ok: true,
    code: "success",
    message: "Registration successful.",
  };
}

/* =========================================================
   Student helpers
   These build on the activity status above, so nothing reads
   a stale activity.status field any more.
   ========================================================= */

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
  if (!department) {
    return "";
  }

  const wanted = String(department).toLowerCase();
  const match = getDepartments().find(function (item) {
    return (
      item.code.toLowerCase() === wanted ||
      item.name.toLowerCase() === wanted
    );
  });

  return match ? match.code : department;
}

// Return a friendly department label, e.g. "Computer Science (CSE)".
function getDepartmentLabel(department) {
  if (!department) {
    return "";
  }

  const wanted = String(department).toLowerCase();
  const match = getDepartments().find(function (item) {
    return (
      item.code.toLowerCase() === wanted ||
      item.name.toLowerCase() === wanted
    );
  });

  if (!match) {
    return department;
  }

  return match.code && match.code !== match.name
    ? match.name + " (" + match.code + ")"
    : match.name;
}

// Return every activity type used in the saved activities.
function getActivityTypes() {
  const types = [];

  getActivities().forEach(function (activity) {
    if (activity.type && types.indexOf(activity.type) === -1) {
      types.push(activity.type);
    }
  });

  return types.sort();
}

// True once the activity's start date and time have arrived.
function hasActivityStarted(activity) {
  if (!activity || !activity.date) {
    return false;
  }

  const start = activity.time
    ? parseDateAtTime(activity.date, activity.time, false)
    : parseDateAtTime(activity.date, "", false);

  return start ? start.getTime() <= Date.now() : false;
}

// Students may cancel until the activity actually starts.
function canCancelRegistration(activity) {
  if (!activity) {
    return false;
  }

  const status = getActivityStatus(activity);

  if (
    status === ACTIVITY_STATUS.COMPLETED ||
    status === ACTIVITY_STATUS.CANCELLED
  ) {
    return false;
  }

  return !hasActivityStarted(activity);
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

/* The single source of truth for the Register button state.
   Returns { state, reason } where state is "registered",
   "cancelled", "completed", "upcoming", "closed", "full",
   "not-eligible" or "open". */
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

  const status = getActivityStatus(activity);

  if (status === ACTIVITY_STATUS.CANCELLED) {
    return {
      state: "cancelled",
      reason: "This activity has been cancelled.",
    };
  }

  if (status === ACTIVITY_STATUS.COMPLETED) {
    return {
      state: "completed",
      reason: "This activity has already been completed.",
    };
  }

  if (status === ACTIVITY_STATUS.UPCOMING) {
    return {
      state: "upcoming",
      reason:
        "Registration has not opened yet. It opens on " +
        formatDate(activity.registrationStart) + ".",
    };
  }

  if (status === ACTIVITY_STATUS.CLOSED) {
    if (isDeadlinePassed(activity)) {
      return {
        state: "closed",
        reason: "The registration deadline has passed.",
      };
    }

    if (isActivityFull(activity.id)) {
      return { state: "full", reason: "All seats are taken." };
    }

    return { state: "closed", reason: "Registration is closed." };
  }

  const check = checkEligibility(student, activity);

  if (!check.eligible) {
    return { state: "not-eligible", reason: check.reason };
  }

  if (isActivityFull(activity.id)) {
    return { state: "full", reason: "All seats are taken." };
  }

  return { state: "open", reason: "" };
}

/* The old status helpers below are kept for the student pages,
   but they now read getActivityStatus() instead of activity.status. */

// Readable label for the activity card badge.
function getActivityStatusLabel(activity) {
  const status = getActivityStatus(activity);

  if (status === ACTIVITY_STATUS.OPEN) {
    return "Ongoing";
  }

  if (status === ACTIVITY_STATUS.UPCOMING) {
    return "Upcoming";
  }

  if (status === ACTIVITY_STATUS.CLOSED) {
    return "Closed";
  }

  if (status === ACTIVITY_STATUS.COMPLETED) {
    return "Past";
  }

  if (status === ACTIVITY_STATUS.CANCELLED) {
    return "Cancelled";
  }

  return "";
}

// CSS class for the activity card badge.
function getActivityStatusClass(activity) {
  const status = getActivityStatus(activity);

  if (status === ACTIVITY_STATUS.OPEN) {
    return "status-ongoing";
  }

  if (status === ACTIVITY_STATUS.UPCOMING) {
    return "status-upcoming";
  }

  return "status-past";
}

/* Status shown on the My Registrations page:
   upcoming, ongoing or completed. */
function getRegistrationStatus(activity) {
  const status = getActivityStatus(activity);

  if (status === ACTIVITY_STATUS.OPEN) {
    return "ongoing";
  }

  if (
    status === ACTIVITY_STATUS.COMPLETED ||
    status === ACTIVITY_STATUS.CANCELLED
  ) {
    return "completed";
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

/* =========================================================
   Date helpers
   ========================================================= */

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

/* Build a local Date from "YYYY-MM-DD" and an optional time
   such as "10:00 AM". Returns null when the date is missing.
   useEndOfDay is used for date-only values (a deadline lasts
   until the end of its day). */
function parseDateAtTime(dateValue, timeValue, useEndOfDay) {
  const parts = String(dateValue || "").split("-");

  if (parts.length !== 3) {
    return null;
  }

  const year = Number(parts[0]);
  const month = Number(parts[1]) - 1;
  const day = Number(parts[2]);

  if (
    !Number.isFinite(year) ||
    !Number.isFinite(month) ||
    !Number.isFinite(day)
  ) {
    return null;
  }

  let hours = useEndOfDay ? 23 : 0;
  let minutes = useEndOfDay ? 59 : 0;
  let seconds = useEndOfDay ? 59 : 0;

  if (!useEndOfDay && timeValue) {
    const match = String(timeValue)
      .trim()
      .match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?\s*([AaPp][Mm])?$/);

    if (!match) {
      return null;
    }

    const hourValue = Number(match[1]);
    const meridiem = (match[4] || "").toUpperCase();

    hours = meridiem ? hourValue % 12 : hourValue;

    if (meridiem === "PM") {
      hours += 12;
    }

    minutes = Number(match[2]);
    seconds = Number(match[3] || 0);
  }

  const result = new Date(
    year,
    month,
    day,
    hours,
    minutes,
    seconds,
    useEndOfDay ? 999 : 0
  );

  return Number.isNaN(result.getTime()) ? null : result;
}

// The moment an activity ends (its date plus its end time).
function getActivityEnd(activity) {
  if (!activity || !activity.date) {
    return null;
  }

  // New activities store an end time; older ones only have a
  // start time, so fall back to that.
  const timeValue = activity.endTime || activity.time;
  const withTime = timeValue
    ? parseDateAtTime(activity.date, timeValue, false)
    : null;

  // If there is no usable time, treat the whole day as the activity.
  return withTime || parseDateAtTime(activity.date, "", true);
}

// True when today is before the registration opening date.
function isBeforeRegistrationStart(activity) {
  if (!activity || !activity.registrationStart) {
    return false;
  }

  const start = parseDateAtTime(activity.registrationStart, "", false);

  if (!start) {
    return false;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return today < start;
}

// True when the registration deadline is already over.
// The deadline lasts until the end of its day.
function isDeadlinePassed(activity) {
  if (!activity || !activity.registrationDeadline) {
    return false;
  }

  const deadline = parseDateAtTime(
    activity.registrationDeadline,
    "",
    true
  );

  return deadline !== null && deadline < new Date();
}

/* Build the student object saved by js/login.js
   (email, name, department, year and role). */
function getCurrentStudent() {
  return {
    email: sessionStorage.getItem("email") || "",
    name: sessionStorage.getItem("name") || "",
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
