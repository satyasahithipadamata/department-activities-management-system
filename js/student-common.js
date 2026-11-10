/* =========================================================
   DAMS Student Pages - Shared UI helpers
   Small functions used by the activities, registrations and
   profile pages (toasts, modals and safe text output).
   ========================================================= */

// Escape text before putting it inside an HTML template.
function escapeHtml(value) {
  return String(value === null || value === undefined ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Build up to two initials for the profile avatar.
function getInitials(name) {
  const parts = String(name || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (!parts.length) {
    return "ST";
  }

  const first = parts[0].charAt(0);
  const last = parts.length > 1 ? parts[parts.length - 1].charAt(0) : "";

  return (first + last).toUpperCase();
}

// Show a short success or error message in the page corner.
function showToast(message, type) {
  const container = document.getElementById("toast-container");

  if (!container) {
    return;
  }

  const toast = document.createElement("div");
  toast.className =
    "toast " + (type === "error" ? "toast-error" : "toast-success");
  toast.setAttribute("role", type === "error" ? "alert" : "status");
  toast.textContent = message;
  container.appendChild(toast);

  // Let the browser paint the hidden state before animating in.
  window.requestAnimationFrame(function () {
    toast.classList.add("is-visible");
  });

  window.setTimeout(function () {
    toast.classList.remove("is-visible");
    window.setTimeout(function () {
      toast.remove();
    }, 250);
  }, 4000);
}

// Remember which element opened the modal so focus can return.
let lastFocusedElement = null;

// Open a modal and move focus inside it.
function openModal(modal, initialFocus) {
  if (!modal) {
    return;
  }

  lastFocusedElement = document.activeElement;
  modal.hidden = false;
  document.body.classList.add("modal-open");

  const focusTarget =
    initialFocus ||
    modal.querySelector(
      "button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])"
    );

  if (focusTarget) {
    focusTarget.focus();
  }
}

// Close a modal and put focus back where it was.
function closeModal(modal) {
  if (!modal) {
    return;
  }

  modal.hidden = true;
  document.body.classList.remove("modal-open");

  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }

  lastFocusedElement = null;
}

// Keep Tab inside an open modal and close it with Escape.
function handleModalKeydown(event, modal, onClose) {
  if (event.key === "Escape") {
    event.preventDefault();
    onClose();
    return;
  }

  if (event.key !== "Tab") {
    return;
  }

  const focusable = modal.querySelectorAll(
    "a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])"
  );

  if (!focusable.length) {
    return;
  }

  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}
