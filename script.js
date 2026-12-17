
// ==========================================
// WALIMATUL KHITAN - SCRIPT FINAL
// ==========================================

// 1. CONFIGURATION
const CONFIG = {
  namaAnak: "Nadhif Muhammad Restu",
  namaKeluarga: "Keluarga",
  tanggalAcara: "2027-01-03T10:00:00+07:00",
  tanggalTeks: "Minggu, 03 Januari 2027",
  waktuAcara: "09.00 WIB – Selesai",
  lokasi: "Kediaman Keluarga",
  alamat: "Kp.Pasir Sereh Rt/001 Rw/006 Desa Babakan Karet Kab. Cianjur Jawa Barat",
  whatsapp: "6282315036224",
  googleMaps: "https://maps.app.goo.gl/kyNdgsNR2EBNJ3Gg6",
  namaTamuDefault: "Bapak / Ibu / Saudara"
};

// 2. ELEMENTS
const cover = document.getElementById("cover");
const mainContent = document.getElementById("main-content");
const openButton = document.getElementById("open-invitation");
const music = document.getElementById("background-music");
const musicToggle = document.getElementById("music-toggle");
const musicIcon = document.getElementById("music-icon");
const rsvpForm = document.getElementById("rsvp-form");
const wishForm = document.getElementById("wish-form");

// 3. INVITATION DETAILS
function setInvitationDetails() {
  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };

  setText("child-name", CONFIG.namaAnak);
  setText("closing-family", `${CONFIG.namaAnak} & ${CONFIG.namaKeluarga}`);
  setText("event-date", CONFIG.tanggalTeks);
  setText("event-time", CONFIG.waktuAcara);
  setText("event-location", CONFIG.lokasi);
  setText("event-address", CONFIG.alamat);

  const mapsButton = document.getElementById("maps-button");
  if (mapsButton) mapsButton.href = CONFIG.googleMaps;
}

// 4. GUEST NAME
function setGuestName() {
  const params = new URLSearchParams(window.location.search);
  const guest = params.get("to");
  const guestName = guest
    ? guest.trim().slice(0, 100)
    : CONFIG.namaTamuDefault;

  const guestEl = document.getElementById("guest-name");
  if (guestEl) guestEl.textContent = guestName;

  const rsvpName = document.getElementById("rsvp-name");
  if (guest && rsvpName) rsvpName.value = guestName;
}

// 5. MUSIC
async function playMusic() {
  if (!music) return;

  try {
    await music.play();
    setMusicState(true);
  } catch (error) {
    setMusicState(false);
    console.info("Musik menunggu interaksi pengguna.");
  }
}

function pauseMusic() {
  if (!music) return;
  music.pause();
  setMusicState(false);
}

function setMusicState(isPlaying) {
  if (!musicToggle || !musicIcon) return;

  musicToggle.classList.toggle("playing", isPlaying);
  musicIcon.textContent = isPlaying ? "♫" : "♪";
  musicToggle.setAttribute(
    "aria-label",
    isPlaying ? "Matikan musik" : "Putar musik"
  );
}

if (musicToggle) {
  musicToggle.addEventListener("click", () => {
    if (!music) return;
    music.paused ? playMusic() : pauseMusic();
  });
}

if (music) {
  music.addEventListener("ended", () => setMusicState(false));
  music.addEventListener("error", () => setMusicState(false));
}

// 6. COUNTDOWN
function updateCountdown() {
  const target = new Date(CONFIG.tanggalAcara).getTime();
  const distance = target - Date.now();

  const elements = {
    days: document.getElementById("days"),
    hours: document.getElementById("hours"),
    minutes: document.getElementById("minutes"),
    seconds: document.getElementById("seconds")
  };

  if (distance <= 0) {
    Object.values(elements).forEach(el => {
      if (el) el.textContent = "00";
    });
    return;
  }

  const days = Math.floor(distance / 86400000);
  const hours = Math.floor((distance / 3600000) % 24);
  const minutes = Math.floor((distance / 60000) % 60);
  const seconds = Math.floor((distance / 1000) % 60);

  if (elements.days) elements.days.textContent = String(days).padStart(2, "0");
  if (elements.hours) elements.hours.textContent = String(hours).padStart(2, "0");
  if (elements.minutes) elements.minutes.textContent = String(minutes).padStart(2, "0");
  if (elements.seconds) elements.seconds.textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

// NOTIFIKASI HALUS
function showNotice(title, message) {
  const oldNotice = document.getElementById("site-notice");
  if (oldNotice) oldNotice.remove();

  const overlay = document.createElement("div");
  overlay.id = "site-notice";
  overlay.className = "site-notice-overlay";
  overlay.innerHTML = `
    <div class="site-notice-card" role="dialog" aria-modal="true" aria-labelledby="site-notice-title">
      <div class="site-notice-ornament" aria-hidden="true">✦</div>
      <h3 id="site-notice-title"></h3>
      <p class="site-notice-message"></p>
      <button type="button" class="site-notice-button">Mengerti</button>
    </div>
  `;
  overlay.querySelector("#site-notice-title").textContent = title;
  overlay.querySelector(".site-notice-message").textContent = message;

  const closeNotice = () => {
    overlay.classList.remove("is-visible");
    setTimeout(() => overlay.remove(), 220);
  };
  overlay.querySelector(".site-notice-button").addEventListener("click", closeNotice);
  overlay.addEventListener("click", event => {
    if (event.target === overlay) closeNotice();
  });

  document.body.appendChild(overlay);
  requestAnimationFrame(() => overlay.classList.add("is-visible"));
}

// 7. RSVP WHATSAPP (OPTIONAL)
if (rsvpForm) {
  rsvpForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("rsvp-name")?.value.trim();
    const status = document.getElementById("rsvp-status")?.value;
    const count = document.getElementById("rsvp-count")?.value;

    if (!name || !status) {
      showNotice("Mohon lengkapi data", "Silakan isi nama dan konfirmasi kehadiran terlebih dahulu.");
      return;
    }

    const message = [
      "Assalamu'alaikum, saya ingin mengonfirmasi undangan walimatul khitan.",
      "",
      `Nama: ${name}`,
      `Konfirmasi: ${status}`,
      `Jumlah tamu: ${count} orang`,
      "",
      "Terima kasih."
    ].join("\n");

    const whatsappURL =
      `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
    showNotice("Terima kasih!", "Konfirmasi kehadiran akan dilanjutkan melalui WhatsApp.");
  });
}

// 8. WISHES + RSVP (GOOGLE SHEETS)
const WISH_API_URL = "https://script.google.com/macros/s/AKfycbx-3Z7lu9NqPNPkS_Nxbap5CbYVDz_rNxSHObdWtgcFRI7GlpAWS0KRbU5Zen62Mo8R/exec";

function displayWishes(wishes) {
  const container = document.getElementById("wishes-list");
  if (!container) return;

  container.replaceChildren();

  wishes.forEach((wish) => {
    const item = document.createElement("div");
    item.className = "wish-item";

    const name = document.createElement("strong");
    name.textContent = wish.name || "";

    const attendance = document.createElement("p");
    attendance.textContent = "Konfirmasi: " + (wish.attendance || "");

    const message = document.createElement("p");
    message.textContent = wish.message || "";

    item.append(name, attendance, message);
    container.appendChild(item);
  });
}

function renderWishes() {
  const callbackName = "receiveSharedWishes";
  const previous = document.getElementById("shared-wishes-loader");
  if (previous) previous.remove();

  window[callbackName] = (wishes) => {
    displayWishes(Array.isArray(wishes) ? wishes : []);
    delete window[callbackName];
    const loader = document.getElementById("shared-wishes-loader");
    if (loader) loader.remove();
  };

  const script = document.createElement("script");
  script.id = "shared-wishes-loader";
  script.src = WISH_API_URL + "?callback=" + callbackName + "&t=" + Date.now();
  script.onerror = () => {
    delete window[callbackName];
    script.remove();
    console.error("Ucapan bersama belum dapat dimuat dari Google Sheets.");
  };
  document.body.appendChild(script);
}

async function saveWishToSheet(wish) {
  await fetch(WISH_API_URL, {
    method: "POST",
    mode: "no-cors",
    headers: {
      "Content-Type": "text/plain;charset=utf-8"
    },
    body: JSON.stringify(wish)
  });
}

if (wishForm) {
  wishForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = document.getElementById("wish-name").value.trim();
    const attendance = document.getElementById("wish-attendance").value;
    const message = document.getElementById("wish-message").value.trim();

    if (!name || !attendance || !message) {
      showNotice("Mohon lengkapi data", "Silakan isi nama, konfirmasi kehadiran, dan ucapan terlebih dahulu.");
      return;
    }

    const submitButton = wishForm.querySelector('[type="submit"]');
    if (submitButton) submitButton.disabled = true;

    try {
      await saveWishToSheet({
        name: name.slice(0, 60),
        attendance,
        message: message.slice(0, 500)
      });

      wishForm.reset();
      setTimeout(renderWishes, 1000);
      showNotice("Terima kasih!", "Ucapan dan konfirmasi kehadiran kamu sudah kami terima.");
    } catch (error) {
      showNotice("Belum berhasil terkirim", "Silakan periksa koneksi internet dan coba kirim kembali.");
    } finally {
      if (submitButton) submitButton.disabled = false;
    }
  });

  renderWishes();
}

// 9. REVEAL FADE IN / OUT
let revealObserver;

function initReveal() {
  const elements = document.querySelectorAll(".reveal");

  // Pastikan bagian pembuka langsung terlihat saat undangan dibuka,
  // agar motif background tidak tampak sebagai halaman kosong.
  const firstIntro = document.querySelector(".intro.reveal");
  if (firstIntro) firstIntro.classList.add("visible");

  if (!("IntersectionObserver" in window)) {
    elements.forEach(el => el.classList.add("visible"));
    return;
  }

  if (revealObserver) revealObserver.disconnect();

  revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      } else {
        entry.target.classList.remove("visible");
      }
    });
  }, {
    threshold: 0.15
  });

  elements.forEach(el => revealObserver.observe(el));
}

// 10. COPY BANK ACCOUNT
async function copyAccountNumber() {
  const accountEl = document.getElementById("gift-account");
  const button = document.getElementById("copy-account");

  if (!accountEl || !button) return;

  const accountNumber = accountEl.textContent.trim();
  const originalText = "Salin Nomor Rekening";

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(accountNumber);
    } else {
      const textarea = document.createElement("textarea");
      textarea.value = accountNumber;
      textarea.readOnly = true;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      textarea.style.left = "-9999px";

      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      textarea.setSelectionRange(0, textarea.value.length);

      const success = document.execCommand("copy");
      document.body.removeChild(textarea);

      if (!success) throw new Error("Copy failed");
    }

    button.textContent = "✓ Berhasil Disalin!";
  } catch (error) {
    showNotice("Salin nomor rekening", "Tekan dan tahan nomor berikut untuk menyalin: " + accountNumber);
  }

  setTimeout(() => {
    button.textContent = originalText;
  }, 2500);
}

const copyAccountBtn = document.getElementById("copy-account");
if (copyAccountBtn) {
  copyAccountBtn.addEventListener("click", copyAccountNumber);
}


/* 11. AUTO SCROLL */
let autoScrollFrame = null;
let autoScrollStopped = false;
let autoScrollStarted = false;
let lastFrameTime = 0;

const AUTO_SCROLL_SPEED = 60;

function stopAutoScroll() {
  autoScrollStopped = true;

  if (autoScrollFrame !== null) {
    cancelAnimationFrame(autoScrollFrame);
    autoScrollFrame = null;
  }
}

function autoScrollLoop(time) {
  if (autoScrollStopped) return;

  const delta = lastFrameTime
    ? Math.min((time - lastFrameTime) / 1000, 0.03)
    : 0;

  lastFrameTime = time;

  const maxScroll = Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight
  );

  if (window.scrollY >= maxScroll - 2) {
    stopAutoScroll();
    return;
  }

  const nextPosition = Math.min(
    window.scrollY + AUTO_SCROLL_SPEED * delta,
    maxScroll
  );

  window.scrollTo(0, nextPosition);

  autoScrollFrame = requestAnimationFrame(autoScrollLoop);
}

function startAutoScroll() {
  if (autoScrollStarted || autoScrollStopped) return;

  autoScrollStarted = true;
  lastFrameTime = 0;

  autoScrollFrame = requestAnimationFrame(autoScrollLoop);

  const stopEvents = ["touchstart", "wheel", "mousedown"];

  stopEvents.forEach(eventName => {
    window.addEventListener(eventName, stopAutoScroll, {
      passive: true,
      once: true
    });
  });

  window.addEventListener("keydown", event => {
    if (
      ["ArrowDown", "ArrowUp", "PageDown", "PageUp", " "].includes(event.key)
    ) {
      stopAutoScroll();
    }
  }, { once: true });
}


// 12. OPEN INVITATION
function openInvitation() {
  if (!cover || !mainContent) return;

  cover.classList.add("cover-opening");

  setTimeout(() => {
    cover.style.display = "none";
    mainContent.classList.remove("hidden");
    document.body.classList.remove("no-scroll");

    window.scrollTo({ top: 0, behavior: "instant" });

    if (musicToggle) musicToggle.classList.remove("hidden");

    playMusic();
initReveal();

// Diam 0,1 detik di section paling atas,
// lalu mulai auto-scroll
setTimeout(() => {
  window.scrollTo(0, 0);
  startAutoScroll();
}, 100);
}, 500);
}

if (openButton) {
  openButton.addEventListener("click", openInvitation);
}

// 13. START
function initInvitation() {
  setInvitationDetails();
  setGuestName();
  updateCountdown();
  renderWishes();
}

document.addEventListener("DOMContentLoaded", initInvitation);


// 14. COPY BANK ACCOUNT (BCA & BRI)
async function copyBankAccount(accountNumber, button) {
  const originalText = "Salin Nomor Rekening";
  const showResult = (message, success) => {
    if (button) {
      button.textContent = message;
      setTimeout(() => { button.textContent = originalText; }, 2500);
    }
    if (!success) {
      showNotice("Salin nomor rekening", "Tekan dan tahan nomor berikut untuk menyalin: " + accountNumber);
    }
  };

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(accountNumber);
    } else {
      const field = document.createElement("input");
      field.type = "text";
      field.value = accountNumber;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.top = "0";
      field.style.left = "-9999px";
      document.body.appendChild(field);
      field.focus();
      field.select();
      field.setSelectionRange(0, field.value.length);
      const copied = document.execCommand("copy");
      field.remove();
      if (!copied) throw new Error("Browser menolak perintah salin");
    }
    showResult("✓ Berhasil Disalin!", true);
  } catch (error) {
    showResult("Salin Manual", false);
  }
}

document.querySelectorAll("[data-copy-account]").forEach(button => {
  button.addEventListener("click", () => {
    copyBankAccount(button.getAttribute("data-copy-account"), button);
  });
});
