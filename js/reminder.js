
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

  // Fonts used by the design (falls back to Georgia / Arial if blocked).
  if (!document.getElementById("reminderFonts")) {
    const fonts = document.createElement("link");
    fonts.id = "reminderFonts";
    fonts.rel = "stylesheet";
    fonts.href =
      "https://fonts.googleapis.com/css2?family=Montserrat:wght@700;800&family=Playfair+Display:wght@700;800&display=swap";
    document.head.appendChild(fonts);
  }

  /* ---------- Arch outline (0-100 box, stretches to fit) ---------- */
  const ARCH =
    "M50 0 C52.5 4.5 58 8 64 10.5 C69 12.5 72 13 75 17 " +
    "C79 21 85 22 90 28 C93 31.5 95 33 95.5 38 L95.5 90 " +
    "Q95.5 100 88 100 L12 100 Q4.5 100 4.5 90 L4.5 38 " +
    "C5 33 7 31.5 10 28 C15 22 21 21 25 17 C28 13 31 12.5 36 10.5 " +
    "C42 8 47.5 4.5 50 0 Z";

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

      <div class="reminder-shape">

        <!-- Arch background: navy fill + double gold border -->
        <svg class="reminder-bg" viewBox="0 0 100 100"
             preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="rmGold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stop-color="#fbe6a0"/>
              <stop offset=".35" stop-color="#b98632"/>
              <stop offset=".65" stop-color="#f6da8a"/>
              <stop offset="1" stop-color="#a97928"/>
            </linearGradient>
            <linearGradient id="rmNavy" x1="0" y1="0" x2=".6" y2="1">
              <stop offset="0" stop-color="#1b4c78"/>
              <stop offset=".55" stop-color="#08254a"/>
              <stop offset="1" stop-color="#0d2f55"/>
            </linearGradient>
            <radialGradient id="rmGlow" cx="50%" cy="6%" r="40%">
              <stop offset="0" stop-color="#e8c36e" stop-opacity=".30"/>
              <stop offset="1" stop-color="#e8c36e" stop-opacity="0"/>
            </radialGradient>
          </defs>

          <path d="${ARCH}" fill="url(#rmNavy)"/>
          <path d="${ARCH}" fill="url(#rmGlow)"/>

          <!-- thin inner gold line -->
          <path d="${ARCH}" fill="none" stroke="#e2bd6c" stroke-opacity=".55"
                stroke-width="1.2" vector-effect="non-scaling-stroke"
                transform="translate(50 50) scale(.945) translate(-50 -50)"/>

          <!-- gold swooshes -->
          <path d="M96 33 C90 40 84 42 78 47" fill="none"
                stroke="url(#rmGold)" stroke-width="5"
                stroke-linecap="round" vector-effect="non-scaling-stroke"/>
          <path d="M4 70 C10 62 16 58 24 55" fill="none"
                stroke="url(#rmGold)" stroke-width="5"
                stroke-linecap="round" vector-effect="non-scaling-stroke"/>

          <!-- outer gold border -->
          <path d="${ARCH}" fill="none" stroke="url(#rmGold)"
                stroke-width="8" stroke-linejoin="round"
                vector-effect="non-scaling-stroke"/>
          <path d="${ARCH}" fill="none" stroke="#fff3c4" stroke-opacity=".75"
                stroke-width="1.5" stroke-linejoin="round"
                vector-effect="non-scaling-stroke"/>
        </svg>

        <!-- Close button -->
        <button type="button" class="reminder-close" aria-label="Close reminder">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 5 L19 19 M19 5 L5 19" stroke="currentColor"
                  stroke-width="4" stroke-linecap="round" fill="none"/>
          </svg>
        </button>

        <!-- Mosque skyline with crescent and star -->
        <svg class="reminder-skyline" viewBox="0 0 200 100" aria-hidden="true">
          <defs>
            <linearGradient id="rmSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stop-color="#ffe9a6"/>
              <stop offset="1" stop-color="#d49c36"/>
            </linearGradient>
            <mask id="rmMoon">
              <rect width="200" height="100" fill="#fff"/>
              <circle cx="108" cy="16" r="13" fill="#000"/>
            </mask>
          </defs>
          <circle cx="98" cy="19" r="16" fill="url(#rmSky)" mask="url(#rmMoon)"/>
          <polygon fill="url(#rmSky)"
            points="121,9 123,15 129,15 124,19 126,25 121,21 116,25 118,19 113,15 119,15"/>
          <g fill="url(#rmSky)">
            <!-- central dome -->
            <path d="M70 98 V78 C70 60 84 50 100 50 C116 50 130 60 130 78 V98Z"/>
            <rect x="99" y="42" width="2" height="10"/>
            <circle cx="100" cy="41" r="2"/>
            <!-- side domes -->
            <path d="M48 98 V84 C48 76 54 72 60 72 C66 72 72 76 72 84 V98Z"/>
            <path d="M128 98 V84 C128 76 134 72 140 72 C146 72 152 76 152 84 V98Z"/>
            <path d="M32 98 V90 C32 86 35 84 38 84 C41 84 44 86 44 90 V98Z"/>
            <path d="M156 98 V90 C156 86 159 84 162 84 C165 84 168 86 168 90 V98Z"/>
            <!-- minarets -->
            <rect x="20" y="58" width="9" height="40"/>
            <path d="M18 58 L24.5 38 L31 58Z"/>
            <rect x="17" y="66" width="15" height="3"/>
            <rect x="171" y="58" width="9" height="40"/>
            <path d="M169 58 L175.5 38 L182 58Z"/>
            <rect x="168" y="66" width="15" height="3"/>
            <rect x="8" y="76" width="6" height="22"/>
            <path d="M7 76 L11 64 L15 76Z"/>
            <rect x="186" y="76" width="6" height="22"/>
            <path d="M185 76 L189 64 L193 76Z"/>
          </g>
          <rect x="0" y="97" width="200" height="3" fill="url(#rmSky)"/>
        </svg>

        <!-- Decorative lantern -->
        <svg class="reminder-lantern" viewBox="0 0 100 190" aria-hidden="true">
          <defs>
            <linearGradient id="rmLanternGold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stop-color="#ffe9a6"/>
              <stop offset=".5" stop-color="#c98f2c"/>
              <stop offset="1" stop-color="#f1cf7a"/>
            </linearGradient>
            <radialGradient id="rmLanternGlow" cx="50%" cy="55%" r="55%">
              <stop offset="0" stop-color="#fff6c8"/>
              <stop offset=".45" stop-color="#ffc83d"/>
              <stop offset="1" stop-color="#b8741a"/>
            </radialGradient>
          </defs>
          <!-- ring + chain -->
          <circle cx="50" cy="8" r="6" fill="none" stroke="url(#rmLanternGold)" stroke-width="2.5"/>
          <path d="M50 14 V24" stroke="url(#rmLanternGold)" stroke-width="3"/>
          <!-- crown -->
          <path d="M34 40 Q50 18 66 40 Z" fill="url(#rmLanternGold)"/>
          <path d="M30 42 H70 L66 50 H34 Z" fill="url(#rmLanternGold)"/>
          <!-- glowing body -->
          <path d="M30 52 H70 L76 120 Q50 138 24 120 Z" fill="url(#rmLanternGlow)"/>
          <!-- lattice arches -->
          <path d="M36 56 V122 M50 54 V130 M64 56 V122" stroke="#9b6a1c" stroke-width="2.5" opacity=".85"/>
          <path d="M37 78 Q50 58 63 78 M37 100 Q50 80 63 100"
                fill="none" stroke="#9b6a1c" stroke-width="2.2" opacity=".8"/>
          <path d="M28 52 H72 M26 86 H74 M25 116 H75" stroke="url(#rmLanternGold)" stroke-width="4"/>
          <!-- base -->
          <path d="M28 124 H72 L62 140 H38 Z" fill="url(#rmLanternGold)"/>
          <path d="M50 140 V150 M44 150 H56 L50 168 Z" fill="url(#rmLanternGold)"
                stroke="url(#rmLanternGold)" stroke-width="2"/>
        </svg>

        <div class="reminder-content">

          <!-- Association identity -->
          <div class="reminder-brand">AL MEDINA BETE GURAGE</div>

          <!-- Main message -->
          <h2 id="reminderTitle">
            Together We Build.
            <span class="reminder-highlight">Together We Give.</span>
          </h2>

          <p class="reminder-intro">
            Your contribution keeps our community growing.
          </p>

          <!-- Monthly dues -->
          <div class="reminder-dues-wrap">
            <div class="reminder-dues-title">MONTHLY DUES REMINDER</div>
          </div>

          <div class="reminder-prices">

            <div class="reminder-price">
              <svg class="reminder-price-icon" viewBox="0 0 64 64" aria-hidden="true">
                <circle cx="32" cy="18" r="12"/>
                <path d="M8 60 C8 42 18 34 32 34 C46 34 56 42 56 60 Z"/>
              </svg>
              <div class="reminder-price-text">
                <span>SINGLE</span>
                <strong>$15</strong>
                <small>per month</small>
              </div>
            </div>

            <div class="reminder-price">
              <svg class="reminder-price-icon" viewBox="0 0 72 64" aria-hidden="true">
                <circle cx="24" cy="18" r="11"/>
                <path d="M2 60 C2 42 10 34 24 34 C38 34 46 42 46 60 Z"/>
                <circle cx="50" cy="18" r="11"/>
                <path d="M38 36 C42 34.500 46 34 50 34 C62 34 70 42 70 60 H52 C52 50 48 42 38 36 Z"/>
              </svg>
              <div class="reminder-price-text">
                <span>FAMILY</span>
                <strong>$20</strong>
                <small>per month</small>
              </div>
            </div>

          </div>

          <!-- Donation invitation (whole panel is the link) -->
          <a class="reminder-donation" href="contact.html">
            <svg class="reminder-donation-icon" viewBox="0 0 64 64" aria-hidden="true">
              <defs>
                <linearGradient id="rmHeart" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stop-color="#f6da8a"/>
                  <stop offset="1" stop-color="#b98632"/>
                </linearGradient>
              </defs>
              <path d="M32 59 C9 41 3 29 3 20 C3 11 10 5 18 5 C24 5 29 8 32 13 C35 8 40 5 46 5 C54 5 61 11 61 20 C61 29 55 41 32 59Z"
                    fill="url(#rmHeart)"/>
              <path d="M10 30 L26 22 L38 28 L54 22" fill="none"
                    stroke="#10305a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M22 41 L31 33 M29 46 L38 37 M36 49 L44 41" fill="none"
                    stroke="#10305a" stroke-width="4.500" stroke-linecap="round"/>
            </svg>
            <span class="reminder-donation-line" aria-hidden="true"></span>
            <div>
              <h3>Make a Donation</h3>
              <p>
                Help support Islamic gatherings, Gurage cultural
                celebrations, youth activities, and families in need.
              </p>
            </div>
          </a>

          <!-- Temporary Zelle contact -->
          <div class="reminder-zelle">
            <div class="reminder-zelle-row">
              <span class="reminder-zelle-logo" aria-label="Zelle">Zelle</span>
              <span class="reminder-zelle-line" aria-hidden="true"></span>
              <div class="reminder-zelle-text">
                <strong>Zelle Payment Contact</strong>
                <p>(XXX) XXX-XXXX</p>
              </div>
            </div>
            <small>
              Temporary placeholder. Official payment details
              will be announced soon.
            </small>
          </div>

          <!-- Membership action: now links to Donation page -->
          <a class="reminder-action" href="donation.html">
            Support Our Community &rarr;
          </a>

        </div>
      </div>

      <button type="button" class="reminder-dismiss">Maybe Later</button>

    </section>
  `;

  document.body.appendChild(popup);

  const closeButton = popup.querySelector(".reminder-close");
  const dismissButton = popup.querySelector(".reminder-dismiss");

  function onKeydown(event) {
    if (event.key === "Escape" && popup.classList.contains("is-visible")) {
      closePopup();
    }
  }

  function closePopup() {
    popup.classList.remove("is-visible");
    document.removeEventListener("keydown", onKeydown);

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

  // Show after four seconds
  window.setTimeout(function () {
    popup.classList.add("is-visible");
    document.addEventListener("keydown", onKeydown);
    closeButton.focus();
  }, 4000);

});


