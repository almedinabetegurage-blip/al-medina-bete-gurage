
// Al Medina BETE Gurage Association
// Separate Membership and Donation Reminder

document.addEventListener("DOMContentLoaded", function () {

  const STORAGE_KEY = "communityReminderDismissed";

  // Do not show again during the same browser session.
  try {
    if (sessionStorage.getItem(STORAGE_KEY) === "true") {
      return;
    }
  } catch (error) {
    // Continue if browser storage is unavailable.
  }

  const popup = document.createElement("div");

  popup.className = "reminder-overlay";
  popup.id = "communityReminder";

  popup.innerHTML = `
    <section
      class="reminder-popup"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reminderTitle"
    >

      <button
        type="button"
        class="reminder-close"
        aria-label="Close reminder"
      >&times;</button>

      <p class="reminder-eyebrow">
        AL MEDINA BETE GURAGE ASSOCIATION
      </p>

      <h2 id="reminderTitle">Support Our Community</h2>

      <p>
        Together, we can strengthen our community, preserve our
        heritage, and build a better future for the next generation.
      </p>

      <div class="reminder-item">
        <h3>Membership Payments</h3>
        <p>
          Remember to keep your monthly membership dues up to date.
          Your membership supports our shared community goals.
        </p>
        <a href="membership.html">Membership Information</a>
      </div>

      <div class="reminder-item">
        <h3>Make a Donation</h3>
        <p>
          Any donation makes a difference. Your generosity supports
          community events, religious gatherings, youth activities,
          and families in need.
        </p>
        <a href="contact.html">Contact the Association</a>
      </div>

      <div class="reminder-notice">
        <strong>Zelle payments coming soon</strong>
        <p>
          Our association is preparing its Zelle payment option.
          Official payment instructions will be shared once ready.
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

  function closePopup() {
    popup.classList.remove("is-visible");

    try {
      sessionStorage.setItem(STORAGE_KEY, "true");
    } catch (error) {
      // Popup still closes if storage is unavailable.
    }
  }

  closeButton.addEventListener("click", closePopup);
  dismissButton.addEventListener("click", closePopup);

  popup.addEventListener("click", function (event) {
    if (event.target === popup) {
      closePopup();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (
      event.key === "Escape" &&
      popup.classList.contains("is-visible")
    ) {
      closePopup();
    }
  });

  // Show after four seconds.
  window.setTimeout(function () {
    popup.classList.add("is-visible");
    closeButton.focus();
  }, 4000);

});
