/* =========================================================
   DAMS Dashboard - Mobile sidebar
   Opens and closes the sidebar on small screens.
   ========================================================= */

const sidebar = document.getElementById("sidebar");
const menuToggle = document.getElementById("menu-toggle");
const overlay = document.getElementById("sidebar-overlay");

// ---------- Open / close helpers ----------
function openSidebar() {
  document.body.classList.add("sidebar-open");
  menuToggle.setAttribute("aria-expanded", "true");
  menuToggle.setAttribute("aria-label", "Close menu");
}

function closeSidebar() {
  document.body.classList.remove("sidebar-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open menu");
}

// ---------- Hamburger button toggles the sidebar ----------
menuToggle.addEventListener("click", function () {
  if (document.body.classList.contains("sidebar-open")) {
    closeSidebar();
  } else {
    openSidebar();
  }
});

// ---------- Clicking the overlay (outside) closes it ----------
overlay.addEventListener("click", closeSidebar);

// ---------- Clicking any sidebar link also closes it ----------
sidebar.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", closeSidebar);
});
