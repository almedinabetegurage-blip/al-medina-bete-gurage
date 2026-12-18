
/* ==========================================
   AL MEDINA BETE GURAGE ASSOCIATION
   Ornamental Community Reminder
========================================== */

document.addEventListener("DOMContentLoaded", function () {

  const STORAGE_KEY = "communityReminderDismissed";

  // Show once per browser session.
  try {
    if (sessionStorage.getItem(STORAGE_KEY) === "true") {
      return;
    }
  } catch (error) {
    // Continue if storage is unavailable.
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

        <!-- Close button -->
        <button
          type="button"
          class="reminder-close"
          aria-label="Close reminder"
        >&times;</button>

        <!-- Association identity -->
        <div class="reminder-brand">
          AL MEDINA BETE GURAGE
        </div>

        <!-- Decorative lantern -->
        <div
          aria-hidden="true"
          style="
            position:absolute;
            top:105px;
            left:12px;
            width:58px;
            color:#e8c36e;
            opacity:.9;
            pointer-events:none;
          "
        >
          <svg viewBox="0 0 60 110" width="100%" xmlns="http://www.w3.org/2000/svg">
            <path d="M30 0 V15 M20 15 H40 L36 23 H24 Z"
              fill="none" stroke="#e8c36e" stroke-width="2"/>
            <path d="M17 25 Q30 18 43 25 L40 75 Q30 85 20 75 Z"
              fill="#c49a45" fill-opacity=".18"
              stroke="#e8c36e" stroke-width="2"/>
            <path d="M20 32 H40 M19 68 H41"
              stroke="#e8c36e" stroke-width="2"/>
            <path d="M25 30 L25 70 M35 30 L35 70"
              stroke="#e8c36e" stroke-width="1.5"/>
            <path d="M30 32 Q42 50 30 68 Q18 50 30 32"
              fill="#e8c36e" fill-opacity=".5"/>
            <path d="M22 78 H38 L34 86 H26 Z"
              fill="#e8c36e"/>
            <path d="M30 86 V94"
              stroke="#e8c36e" stroke-width="2"/>
          </svg>
        </div>

        <!-- Crescent -->
        <div class="reminder-emblem" aria-hidden="true">
          ☪
        </div>

        <!-- Main message -->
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

        <!-- Monthly dues -->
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

        <!-- Donation invitation -->
        <div class="reminder-donation">
          <h3>♡ Make a Donation</h3>
          <p>
            Help support Islamic gatherings, Gurage cultural
            celebrations, youth activities, and families in need.
            Every contribution helps our community move forward.
          </p>
          <a
            href="contact.html"
            style="display:inline-block;margin-top:9px;color:#142b45;font-size:12px;font-weight:bold;"
          >
            Donation Information →
          </a>
        </div>

        <!-- Temporary Zelle contact -->
        <div class="reminder-zelle">
          <strong>Zelle Payment Contact</strong>
          <p>(XXX) XXX-XXXX</p>
          <small>
            Temporary placeholder. Official payment details
            will be announced once available.
          </small>
        </div>

        <!-- Membership action -->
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
      // Closing still works without storage.
    }
  }

  // Close button
  closeButton.addEventListener("click", closePopup);

  // Maybe Later button
  dismissButton.addEventListener("click", closePopup);

  // Close by clicking outside the arch
  popup.addEventListener("click", function (event) {
    if (event.target === popup) {
      closePopup();
    }
  });

  // Close with Escape key
  document.addEventListener("keydown", function (event) {
    if (
      event.key === "Escape" &&
      popup.classList.contains("is-visible")
    ) {
      closePopup();
    }
  });

  // Show after four seconds
  window.setTimeout(function () {
    popup.classList.add("is-visible");
    closeButton.focus();
  }, 4000);

});


