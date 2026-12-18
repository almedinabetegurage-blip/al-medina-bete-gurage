
// =========================================
// AL MEDINA BETE GURAGE ASSOCIATION
// Ornamental Membership & Donation Reminder
// =========================================

document.addEventListener("DOMContentLoaded", function () {

  const STORAGE_KEY = "communityReminderDismissed";

  // Show only once during each browser session.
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

      <div class="reminder-inner">

        <button
          type="button"
          class="reminder-close"
          aria-label="Close reminder"
        >&times;</button>

        <div class="reminder-brand">
          AL MEDINA BETE GURAGE
        </div>

        <div class="reminder-emblem" aria-hidden="true">
          ☪
        </div>

        <h2 id="reminderTitle">
          Together We Build.
          <span class="reminder-highlight">
            Together We Give.
          </span>
        </h2>

        <p class="reminder-intro">
          Your contribution keeps our community growing
          and helps build a lasting future for generations.
        </p>

        <div class="reminder-divider" aria-hidden="true">
          ✦
        </div>

        <div class="reminder-dues-title">
          MONTHLY DUES REMINDER
        </div>

        <div class="reminder-prices">

          <div class="reminder-price">
            <span>SINGLE</span>
            <strong>$15</strong>
            <small>per month</small>
          </div>

          <div class="reminder-price">
            <span>FAMILY</span>
            <strong>$20</strong>
            <small>per month</small>
          </div>

        </div>

        <div class="reminder-donation">
          <h3>♡ Make a Donation</h3>
          <p>
            Help support Islamic gatherings, Gurage cultural
            celebrations, youth activities, and families in need.
            Every contribution helps our community move forward.
          </p>
        </div>

        <div class="reminder-zelle">
          <strong>Zelle Payment Contact</strong>
          <p>(XXX) XXX-XXXX</p>
          <small>
            Temporary placeholder. Official payment details
            will be announced once available.
          </small>
        </div>

        <a
          class="reminder-action"
          href="membership.html"
        >
          SUPPORT OUR COMMUNITY →
        </a>

        <button
          type="button"
          class="reminder-dismiss"
        >
          Maybe Later
        </button>

      </div>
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

  // Close when clicking outside the popup.
  popup.addEventListener("click", function (event) {
    if (event.target === popup) {
      closePopup();
    }
  });

  // Close with Escape key.
  document.addEventListener("keydown", function (event) {
    if (
      event.key === "Escape" &&
      popup.classList.contains("is-visible")
    ) {
      closePopup();
    }
  });

  // Display popup after four seconds.
  window.setTimeout(function () {
    popup.classList.add("is-visible");
    closeButton.focus();
  }, 4000);

});

