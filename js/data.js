/* =========================================================
   DAMS - Shared data (used by every page)
   All localStorage access lives in this one file, so the
   pages themselves never touch storage directly.
   NOTE: all functions in this file will be replaced by a
   real backend (Flask + MySQL) later.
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

    activity.eligibility.departments = activity.eligibility.departments.map(
      function (name) {
        return name === code ? cleanCode : name;
      }
    );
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

// Read the whole registration list from localStorage.
// Demo-only: this will be replaced by a real backend (Flask + MySQL).
function getAllRegistrations() {
  return readStore(REGISTRATION_KEY, []).filter(function (item) {
    // item can be null or broken when old data is present.
    if (item === null || typeof item !== "object") {
      return false;
    }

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
  list.push({ studentEmail: email, activityId: id });
  saveRegistrations(list);

  return {
    ok: true,
    code: "success",
    message: "Registration successful.",
  };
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

// The moment an activity ends (its date plus its time).
function getActivityEnd(activity) {
  if (!activity || !activity.date) {
    return null;
  }

  const withTime = activity.time
    ? parseDateAtTime(activity.date, activity.time, false)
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
