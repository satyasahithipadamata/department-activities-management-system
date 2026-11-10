/* =========================================================
   DAMS Admin pages - shared helpers
   Modals, confirmation dialogs, toasts and small text
   helpers. Used by all four "Manage ..." admin pages.
   ========================================================= */

// ---------- Text helpers ----------

// Keeps user-typed text safe to place inside HTML.
function escapeHtml(text) {
  return String(text == null ? "" : text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Friendly name for a role key.
// "professor" is shown to users as "Coordinator".
const ROLE_LABELS = {
  student: "Student",
  professor: "Coordinator",
  admin: "Admin",
};

// Activity status labels and the statusBadge() helper live in
// js/data.js, so every page uses exactly the same wording.

// ---------- Toasts ----------
function showToast(message, type) {
  let holder = document.getElementById("toast-holder");

  if (!holder) {
    holder = document.createElement("div");
    holder.id = "toast-holder";
    document.body.appendChild(holder);
  }

  const toast = document.createElement("div");
  toast.className = "toast toast-" + (type === "error" ? "error" : "success");
  toast.setAttribute("role", "status");
  toast.textContent = message;
  holder.appendChild(toast);

  // Remove the toast again after a few seconds.
  setTimeout(function () {
    toast.classList.add("is-leaving");
    setTimeout(function () {
      toast.remove();
    }, 350);
  }, 2800);
}

// ---------- Modals ----------
function openModal(modal) {
  modal.classList.add("is-open");

  // Move the keyboard focus into the modal.
  const firstField = modal.querySelector("input, select, textarea");
  if (firstField) {
    firstField.focus();
  }
}

function closeModal(modal) {
  modal.classList.remove("is-open");

  // Clear any inline validation messages.
  modal.querySelectorAll(".field-error").forEach(function (element) {
    element.textContent = "";
  });

  const banner = modal.querySelector(".error-banner");
  if (banner) {
    banner.textContent = "";
  }
}

// Close buttons, click-outside, Escape key and a simple
// focus trap (Tab stays inside an open modal).
document.querySelectorAll(".dams-modal-overlay").forEach(function (overlay) {
  overlay.addEventListener("click", function (event) {
    if (event.target === overlay) {
      closeModal(overlay);
    }
  });

  overlay.querySelectorAll("[data-close-modal]").forEach(function (button) {
    button.addEventListener("click", function () {
      closeModal(overlay);
    });
  });
});

document.addEventListener("keydown", function (event) {
  const open = document.querySelector(".dams-modal-overlay.is-open");

  if (!open) {
    return;
  }

  if (event.key === "Escape") {
    closeModal(open);
    return;
  }

  // Keep the Tab key inside the open modal.
  if (event.key === "Tab") {
    const focusable = open.querySelectorAll(
      "button, input, select, textarea, a[href]"
    );

    if (focusable.length === 0) {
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
});

// ---------- Confirmation dialog ----------
function confirmDialog(options) {
  const overlay = document.createElement("div");
  overlay.className = "dams-modal-overlay is-open";

  overlay.innerHTML =
    '<div class="dams-modal dams-modal-small" role="dialog" aria-modal="true"' +
    ' aria-labelledby="confirm-heading">' +
    '<div class="dams-modal-header">' +
    '<h2 id="confirm-heading">' + escapeHtml(options.title) + "</h2>" +
    "</div>" +
    '<div class="dams-modal-body">' +
    '<p class="confirm-message">' + escapeHtml(options.message) + "</p>" +
    "</div>" +
    '<div class="dams-modal-footer">' +
    '<button class="btn-ghost" type="button">Cancel</button>' +
    '<button class="btn-danger" type="button">' +
    escapeHtml(options.confirmLabel || "Confirm") +
    "</button>" +
    "</div>" +
    "</div>";

  document.body.appendChild(overlay);

  const cancelButton = overlay.querySelectorAll("button")[0];
  const confirmButton = overlay.querySelectorAll("button")[1];

  function close() {
    overlay.remove();
    document.removeEventListener("keydown", onKey);
  }

  function onKey(event) {
    if (event.key === "Escape") {
      close();
    }
  }

  cancelButton.addEventListener("click", close);
  confirmButton.addEventListener("click", function () {
    close();
    options.onConfirm();
  });

  overlay.addEventListener("click", function (event) {
    if (event.target === overlay) {
      close();
    }
  });

  document.addEventListener("keydown", onKey);

  confirmButton.focus();
}
