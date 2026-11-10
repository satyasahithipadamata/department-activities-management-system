/* =========================================================
   DAMS Dashboard - Shared dummy data
   This file holds the sample events and the registration
   helpers used by both dashboards.
   ========================================================= */

// The six sample events.
const EVENTS = [
  {
    id: 1,
    title: "Tech Talk: Build Your Career",
    category: "Technical",
    date: "12 Nov 2026",
    time: "10:00 AM",
    description:
      "Alumni share tips on interviews, internships and building a career in tech.",
    maxParticipants: 150,
    registeredCount: 125,
    status: "ongoing",
  },
  {
    id: 2,
    title: "Hackathon 2026",
    category: "Technical",
    date: "14 Nov 2026",
    time: "9:00 AM",
    description:
      "A 24-hour coding challenge where teams build ideas for real problems.",
    maxParticipants: 100,
    registeredCount: 100,
    status: "ongoing",
  },
  {
    id: 3,
    title: "Innovation Fest",
    category: "Workshop",
    date: "18 Nov 2026",
    time: "11:00 AM",
    description:
      "Students showcase creative projects and learn from expert mentors.",
    maxParticipants: 60,
    registeredCount: 45,
    status: "ongoing",
  },
  {
    id: 4,
    title: "Cultural Night",
    category: "Cultural",
    date: "25 Nov 2026",
    time: "6:00 PM",
    description:
      "An evening of music, dance and drama performed by our students.",
    maxParticipants: 120,
    registeredCount: 60,
    status: "upcoming",
  },
  {
    id: 5,
    title: "Sports Meet",
    category: "Sports",
    date: "2 Dec 2026",
    time: "8:30 AM",
    description:
      "A friendly day of athletics, team games and inter-department matches.",
    maxParticipants: 100,
    registeredCount: 40,
    status: "upcoming",
  },
  {
    id: 6,
    title: "Web Design Workshop",
    category: "Workshop",
    date: "28 Oct 2026",
    time: "2:00 PM",
    description:
      "A hands-on session on HTML, CSS and simple page layouts.",
    maxParticipants: 40,
    registeredCount: 38,
    status: "past",
  },
];

// Registrations are saved in the browser so they survive a refresh.
const REGISTRATION_KEY = "damsRegistrations";

// Return the six sample events.
function getEvents() {
  return EVENTS;
}

// Read the whole registration list from localStorage.
function getAllRegistrations() {
  const saved = localStorage.getItem(REGISTRATION_KEY);

  if (!saved) {
    return [];
  }

  try {
    return JSON.parse(saved);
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

// Register a student for an event.
// Returns: "success", "already", "full" or "not-found".
function registerForEvent(email, id) {
  const event = getEvents().find(function (item) {
    return item.id === id;
  });

  if (!event) {
    return "not-found";
  }

  // Block the same student from registering twice.
  const alreadyRegistered = getRegistrationsForStudent(email).some(
    function (registration) {
      return registration.eventId === id;
    }
  );

  if (alreadyRegistered) {
    return "already";
  }

  // Block registration when the event is full.
  if (event.registeredCount >= event.maxParticipants) {
    return "full";
  }

  const list = getAllRegistrations();
  list.push({ studentEmail: email, eventId: id });
  saveRegistrations(list);

  return "success";
}
