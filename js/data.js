/* =========================================================
   DAMS Dashboard - Shared data
   Sample departments, activities and registration helpers
   used by all dashboards.
   ========================================================= */

// The five departments in the college.
const DEPARTMENTS = [
  "Computer Science",
  "Information Technology",
  "Electronics",
  "Mechanical",
  "Civil",
];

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
function getAllRegistrations() {
  const saved = localStorage.getItem(REGISTRATION_KEY);

  if (!saved) {
    return [];
  }

  try {
    const list = JSON.parse(saved);

    // Keep only records saved in the new { studentEmail, activityId } shape.
    return list.filter(function (registration) {
      return typeof registration.activityId === "number";
    });
  } catch (error) {
    // If the saved text is broken, start with an empty list.
    return [];
  }
}

// Save the whole registration list back to localStorage.
function saveRegistrations(list) {
  localStorage.setItem(REGISTRATION_KEY, JSON.stringify(list));
}

// Get only the registrations that belong to one student email.
function getRegistrationsForStudent(email) {
  return getAllRegistrations().filter(function (registration) {
    return (
      registration.studentEmail.toLowerCase() === email.toLowerCase()
    );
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

// Turn "2026-11-12" into "12 Nov 2026" for display.
function formatDate(iso) {
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];
  const parts = iso.split("-");

  return (
    Number(parts[2]) + " " + months[Number(parts[1]) - 1] + " " + parts[0]
  );
}

// True when the registration deadline is already over.
function isDeadlinePassed(activity) {
  return new Date(activity.registrationDeadline) < new Date();
}

/* Build the student object saved by js/login.js
   (email, name, department and year). */
function getCurrentStudent() {
  return {
    email: sessionStorage.getItem("email") || "",
    name: sessionStorage.getItem("name") || "",
    department: sessionStorage.getItem("department") || "",
    year: Number(sessionStorage.getItem("year")) || 0,
  };
}

/* Check a student against the activity's eligibility rules.
   Returns { eligible: true/false, reason: "..." }. */
function checkEligibility(student, activity) {
  const rule = activity.eligibility;

  // --- Department rule ---
  const openToAllDepartments = rule.departments.indexOf("All") !== -1;

  if (
    !openToAllDepartments &&
    rule.departments.indexOf(student.department) === -1
  ) {
    return {
      eligible: false,
      reason: "Open to " + rule.departments.join(", ") + " only",
    };
  }

  // --- Year rule ---
  if (rule.years.indexOf(student.year) === -1) {
    return {
      eligible: false,
      reason: "Open to years " + rule.years.join(", ") + " only",
    };
  }

  return { eligible: true, reason: "" };
}

/* Register a student for an activity.
   Returns: "success", "already", "not-eligible", "full",
   "closed" or "not-found". */
function registerForActivity(email, id) {
  const activity = getActivityById(id);

  if (!activity) {
    return "not-found";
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

// Remove one registration (used later by a "cancel" page).
function cancelRegistration(email, id) {
  const list = getAllRegistrations().filter(function (registration) {
    const sameEmail =
      registration.studentEmail.toLowerCase() === email.toLowerCase();
    return !(sameEmail && registration.activityId === id);
  });

  saveRegistrations(list);
}
