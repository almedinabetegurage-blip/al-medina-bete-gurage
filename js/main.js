// Al Medina BETE Gurage Association
// Main Website Functionality

document.addEventListener("DOMContentLoaded", function () {

  // =================================
  // MOBILE NAVIGATION
  // =================================

  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");

  if (menuToggle && navMenu) {

    function closeMenu() {
      navMenu.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    }

    menuToggle.addEventListener("click", function () {
      const isOpen = navMenu.classList.toggle("active");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", function (event) {
      if (
        !navMenu.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeMenu();
      }
    });
  }

  // =================================
  // COPYRIGHT YEAR
  // =================================

  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // =================================
  // MEMBERSHIP AND DONATION POPUP
  // =================================

  // Show the popup only once per browser session.
  try {
    if (sessionStorage.getItem("communityReminderDismissed") === "true") {
      return;
    }
  } catch (error) {
    // Continue if browser storage is unavailable.
  }

  const popup = document.createElement("div");

  popup.className = "reminder-overlay";
  popup.id = "communityReminder";
  popup.setAttribute("aria-hidden", "true");

  popup.innerHTML = `
    <section
      class="reminder-popup"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reminderTitle"
      aria-describedby="reminderDescription"
    >

      <button
        type="button"
        class="reminder-close"
        aria-label="Close reminder"
      >
        &times;
      </button>

      <p class="reminder-eyebrow">AL MEDINA BETE GURAGE ASSOCIATION</p>

      <h2 id="reminderTitle">Support Our Community</h2>

      <p id="reminderDescription" class="reminder-intro">
        Together, we can strengthen our community, preserve our heritage,
        and build a better future for the next generation.
      </p>

      <div class="reminder-item">
        <h3>Membership Payments</h3>
        <p>
          Remember to keep your monthly membership dues up to date.
          Your membership helps support our shared community goals.
        </p>
        <a href="membership.html" class="reminder-link">
          Membership Information
        </a>
      </div>

      <div class="reminder-item">
        <h3>Make a Donation</h3>
        <p>
          Any donation makes a difference. Your generosity can support
          community events, religious gatherings, youth activities,
          and families in need.
        </p>
        <a href="contact.html" class="reminder-link">
          Contact the Association
        </a>
      </div>

      <div class="reminder-payment-notice">
        <strong>Zelle payments coming soon</strong>
        <p>
          We are preparing our association's Zelle payment option.
          Payment instructions will be published once the account is ready.
        </p>
      </div>

      <button type="button" class="reminder-dismiss">
        Close
      </button>

    </section>
  `;

  document.body.appendChild(popup);

  const closeButton = popup.querySelector(".reminder-close");
  const dismissButton = popup.querySelector(".reminder-dismiss");
  const dialog = popup.querySelector(".reminder-popup");

  let previousFocus = null;

  function closeReminder() {
    popup.classList.remove("is-visible");
    popup.setAttribute("aria-hidden", "true");

    document.body.classList.remove("reminder-open");

    try {
      sessionStorage.setItem("communityReminderDismissed", "true");
    } catch (error) {
      // The popup can still close if storage is unavailable.
    }

    if (previousFocus && typeof previousFocus.focus === "function") {
      previousFocus.focus();
    }
  }

  function openReminder() {
    previousFocus = document.activeElement;

    popup.classList.add("is-visible");
    popup.setAttribute("aria-hidden", "false");

    document.body.classList.add("reminder-open");

    closeButton.focus();
  }

  closeButton.addEventListener("click", closeReminder);
  dismissButton.addEventListener("click", closeReminder);

  popup.addEventListener("click", function (event) {
    if (event.target === popup) {
      closeReminder();
    }
  });

  document.addEventListener("keydown", function (event) {

    if (!popup.classList.contains("is-visible")) {
      return;
    }

    if (event.key === "Escape") {
      closeReminder();
      return;
    }

    // Keep keyboard focus inside the popup.
    if (event.key === "Tab") {
      const focusableElements = dialog.querySelectorAll(
        'a[href], button:not([disabled])'
      );

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (
        !event.shiftKey &&
        document.activeElement === lastElement
      ) {
        event.preventDefault();
        firstElement.focus();
      }
    }
  });

  // Give visitors a few seconds to see the page before the popup appears.
  window.setTimeout(openReminder, 4000);

});
