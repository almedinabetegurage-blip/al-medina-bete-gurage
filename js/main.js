
// Al Medina BETE Gurage Association
// Main JavaScript functionality

document.addEventListener("DOMContentLoaded", function () {

  // Mobile navigation
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");

  if (menuToggle && navMenu) {

    function closeMenu() {
      navMenu.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    }

    menuToggle.addEventListener("click", function () {

      const isOpen = navMenu.classList.toggle("active");

      menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
      );

    });

    // Close menu after selecting a navigation link
    navMenu.querySelectorAll("a").forEach(function (link) {

      link.addEventListener("click", closeMenu);

    });

    // Close menu when clicking outside navigation
    document.addEventListener("click", function (event) {

      if (
        !navMenu.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeMenu();
      }

    });

    // Close menu using Escape key
    document.addEventListener("keydown", function (event) {

      if (event.key === "Escape") {
        closeMenu();
        menuToggle.focus();
      }

    });

  }

  // Automatically update copyright year
  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

});

