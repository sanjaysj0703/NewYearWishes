/**
 * ============================================================
 *  CUSTOMIZE NAMES, WISHES & COUPLE PHOTOS HERE
 *  Replace sample SVG photos with your own, e.g. "photos/1.jpg"
 * ============================================================
 */
const CONFIG = {
  recipientName: "my lil Princess",
  senderName: "Forever Yours ❤️",

  rocketWish: {
    title: "Happy New Year 2027! 🎆",
    message:
      "Every moment with you is my favorite memory. Here is to another year of endless laughs, warm hugs, and growing together!",
  },

  lanterns: [
    {
      id: "lantern-1",
      tag: "🕯️ Candle Wish",
      title: "A Warm Promise",
      message:
        "Just like this candle lantern lighting up the night sky, you light up my whole world. I promise to always keep you smiling.",
    },
    {
      id: "lantern-2",
      tag: "🕯️ Glow of Love",
      title: "Peace & Joy",
      message:
        "May 2027 bring you gentle mornings, cozy nights, and every happiness your heart desires—with me right beside you.",
    },
    {
      id: "lantern-3",
      tag: "🕯️ Forever Us",
      title: "More Adventures",
      message:
        "We have made so many unforgettable memories already, and the best chapters of our story are still ahead of us.",
    },
  ],

  couplePhotos: [
    {
      id: "photo-1",
      caption: "Rainy Walk ☔",
      balloonColor: "linear-gradient(135deg, #ff758f, #ff4d6d)",
      photoUrl: "photos/photo-1.jpg",
      focusPos: "center 68%",
      title: "Dancing in the Rain",
      message:
        "Even on the rainiest days, your smile is my favorite sunshine. I want a thousand more walks under one umbrella with you.",
    },
    {
      id: "photo-2",
      caption: "Always Stunning 💕",
      balloonColor: "linear-gradient(135deg, #ffd166, #f77f00)",
      photoUrl: "photos/photo-2.jpg",
      focusPos: "center 24%",
      title: "My Favorite Picture",
      message:
        "Standing beside you always makes me feel like the luckiest person in the world. Happy New Year, my love!",
    },
    {
      id: "photo-3",
      caption: "Hills & Sunshine 🌿",
      balloonColor: "linear-gradient(135deg, #64dfdf, #0077b6)",
      photoUrl: "photos/photo-3.jpg",
      focusPos: "center center",
      title: "Adventures Together",
      message:
        "From green hills to blue skies, every trip with you turns into a memory I'll treasure forever.",
    },
    {
      id: "photo-4",
      caption: "Roses For You 🌹",
      balloonColor: "linear-gradient(135deg, #c77dff, #7b2cbf)",
      photoUrl: "photos/photo-4.jpg",
      focusPos: "center 52%",
      title: "Sweetest Memories",
      message:
        "Every rose, every late-night drive, and every laugh with you makes life feel like magic. Here's to 2027 together!",
    },
  ],
};

function createSamplePhoto(accent, bgDark, label, number) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bgDark}"/>
          <stop offset="100%" stop-color="${accent}"/>
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#g)"/>
      <circle cx="320" cy="65" r="30" fill="rgba(255,255,255,0.2)"/>
      <path d="M200 175 C200 175 152 142 152 112 C152 95 166 84 181 84 C191 84 197 91 200 98 C203 91 209 84 219 84 C234 84 248 95 248 112 C248 142 200 175 200 175 Z" fill="rgba(255,255,255,0.9)"/>
      <text x="200" y="224" text-anchor="middle" fill="#ffffff" font-family="Georgia, serif" font-size="24" font-weight="bold">${label}</text>
      <text x="200" y="252" text-anchor="middle" fill="rgba(255,255,255,0.78)" font-family="sans-serif" font-size="13">Polaroid #${number} • Add your photo</text>
    </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

/* ==================== DOM & STATE ==================== */
const phoneStage = document.getElementById("phoneStage");
const canvas = document.getElementById("skyCanvas");
const ctx = canvas.getContext("2d");

const dogIntroStage = document.getElementById("dogIntroStage");
const dogPopupWrap = document.getElementById("dogPopupWrap");
const dogContinueBtn = document.getElementById("dogContinueBtn");

const rocketStage = document.getElementById("rocketStage");
const singleRocketBtn = document.getElementById("singleRocketBtn");

const celebrationStage = document.getElementById("celebrationStage");
const newYearBanner = document.getElementById("newYearBanner");
const lanternLayer = document.getElementById("lanternLayer");
const balloonLayer = document.getElementById("balloonLayer");
const scrollToMemoriesBtn = document.getElementById("scrollToMemoriesBtn");
const memoriesSection = document.getElementById("memoriesSection");
const polaroidGrid = document.getElementById("polaroidGrid");
const coupleFinaleSection = document.getElementById("coupleFinaleSection");
const kissOverlay = document.getElementById("kissOverlay");
const replayBtn = document.getElementById("replayBtn");

const wishModal = document.getElementById("wishModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const modalBadge = document.getElementById("modalBadge");
const modalMedia = document.getElementById("modalMedia");
const modalTitle = document.getElementById("modalTitle");
const modalMessage = document.getElementById("modalMessage");
const modalFooter = document.getElementById("modalFooter");
const soundToggle = document.getElementById("soundToggle");

let soundEnabled = false;
let audioCtx = null;
let rocketLaunched = false;

/* ==================== INIT ==================== */
function init() {
  document.querySelector(".recipient-name").textContent = CONFIG.recipientName;
  modalFooter.textContent = CONFIG.senderName;

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  bindEvents();
  requestAnimationFrame(animateCanvas);
}

function bindEvents() {
  dogContinueBtn.addEventListener("click", goToRocketStage);
  singleRocketBtn.addEventListener("click", launchSingleRocket);
  replayBtn.addEventListener("click", resetExperience);

  closeModalBtn.addEventListener("click", closeWishModal);
  wishModal.addEventListener("click", (e) => {
    if (e.target === wishModal) closeWishModal();
  });

  soundToggle.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    soundToggle.textContent = soundEnabled ? "🔊" : "🔇";
    if (soundEnabled) {
      ensureAudio();
      playChime();
    }
  });
}

/* ==================== STAGE TRANSITIONS ==================== */
function goToRocketStage() {
  playChime();
  dogPopupWrap.classList.add("exit");

  setTimeout(() => {
    dogIntroStage.classList.remove("active");
    rocketStage.classList.add("active");
  }, 420);
}

function launchSingleRocket() {
  if (rocketLaunched) return;
  rocketLaunched = true;
  singleRocketBtn.style.opacity = "0";
  singleRocketBtn.style.pointerEvents = "none";

  const stageRect = phoneStage.getBoundingClientRect();
  const btnRect = singleRocketBtn.getBoundingClientRect();

  const startX = btnRect.left - stageRect.left + btnRect.width / 2;
  const startY = btnRect.top - stageRect.top + 30;
  const targetX = stageRect.width * 0.5;
  const targetY = stageRect.height * 0.25;

  const flyer = document.createElement("div");
  flyer.className = "flying-rocket";
  flyer.innerHTML = singleRocketBtn.querySelector(".hero-rocket-svg").outerHTML;
  flyer.style.left = `${startX - 28}px`;
  flyer.style.top = `${startY - 46}px`;
  phoneStage.appendChild(flyer);

  const duration = 850;
  const startTime = performance.now();

  function step(now) {
    const t = Math.min((now - startTime) / duration, 1);
    const ease = 1 - Math.pow(1 - t, 2);
    const curX = startX + (targetX - startX) * ease;
    const curY = startY + (targetY - startY) * ease;

    flyer.style.left = `${curX - 28}px`;
    flyer.style.top = `${curY - 46}px`;

    spawnTrailSpark(curX, curY + 34, "#ffd166");
    spawnTrailSpark(curX, curY + 38, "#ff6b9d");

    if (t < 1) {
      requestAnimationFrame(step);
    } else {
      flyer.remove();
      triggerRocketBlast(targetX, targetY);
    }
  }

  requestAnimationFrame(step);
}

function triggerRocketBlast(x, y) {
  // Big multi-color firework burst
  spawnFireworkBurst(x, y, "#ff6b9d", 75);
  spawnFireworkBurst(x, y, "#ffd166", 45);
  spawnFireworkBurst(x - 50, y + 30, "#64dfdf", 35);
  spawnFireworkBurst(x + 50, y + 30, "#c77dff", 35);
  playExplosionSound();

  // Switch to Stage 3 Celebration Sky
  rocketStage.classList.remove("active");
  celebrationStage.classList.add("active");
  celebrationStage.scrollTop = 0;
  newYearBanner.classList.remove("hidden");
  scrollToMemoriesBtn.classList.remove("hidden");
  replayBtn.classList.remove("hidden");
  memoriesSection.classList.remove("hidden");
  coupleFinaleSection.classList.remove("hidden");
  renderPolaroidGrid();

  // 1) First release Candle-Light Balloons (Sky Lanterns)
  setTimeout(() => {
    renderLanterns();
  }, 350);

  // 2) Then release Couple Polaroid Photo Balloons
  setTimeout(() => {
    renderPhotoBalloons();
  }, 1350);
}

function resetExperience() {
  rocketLaunched = false;
  closeWishModal();

  lanternLayer.innerHTML = "";
  balloonLayer.innerHTML = "";
  polaroidGrid.innerHTML = "";
  newYearBanner.classList.add("hidden");
  scrollToMemoriesBtn.classList.add("hidden");
  replayBtn.classList.add("hidden");
  memoriesSection.classList.add("hidden");
  coupleFinaleSection.classList.add("hidden");

  celebrationStage.scrollTop = 0;
  celebrationStage.classList.remove("active");
  rocketStage.classList.remove("active");

  singleRocketBtn.style.opacity = "1";
  singleRocketBtn.style.pointerEvents = "auto";

  dogPopupWrap.classList.remove("exit");
  // Restart pop-up animation
  dogPopupWrap.style.animation = "none";
  void dogPopupWrap.offsetWidth;
  dogPopupWrap.style.animation = "";

  dogIntroStage.classList.add("active");
}

/* ==================== LANTERNS & PHOTO BALLOONS ==================== */
function renderLanterns() {
  lanternLayer.innerHTML = "";
  CONFIG.lanterns.forEach((lantern, idx) => {
    const el = document.createElement("div");
    el.className = "lantern";
    const leftPct = 14 + idx * 28;
    const floatDur = 18 + idx * 3;
    const swayDur = 3.8 + idx * 0.6;

    el.style.left = `${leftPct}%`;
    el.style.animationDuration = `${floatDur}s, ${swayDur}s`;
    el.style.animationDelay = `${idx * 0.9}s, 0s`;

    el.innerHTML = `
      <div class="lantern-body">
        <div class="lantern-flame"></div>
      </div>
      <div class="lantern-rim"></div>
      <span class="lantern-tag">${lantern.tag}</span>
    `;

    el.addEventListener("click", () => {
      const stageRect = phoneStage.getBoundingClientRect();
      const rect = el.getBoundingClientRect();
      spawnFireworkBurst(
        rect.left - stageRect.left + rect.width / 2,
        rect.top - stageRect.top + rect.height / 2,
        "#ffb347",
        38
      );
      playChime();
      openWishModal({
        badge: "🏮 Candle-Light Wish",
        title: lantern.title,
        message: lantern.message,
      });
    });

    lanternLayer.appendChild(el);
  });
}

function renderPhotoBalloons() {
  balloonLayer.innerHTML = "";
  CONFIG.couplePhotos.forEach((item, idx) => {
    const el = document.createElement("div");
    el.className = "photo-balloon";
    const leftPct = 6 + idx * 22;
    const floatDur = 19 + idx * 2.5;
    const swayDur = 4.2 + idx * 0.5;

    el.style.left = `${leftPct}%`;
    el.style.animationDuration = `${floatDur}s, ${swayDur}s`;
    el.style.animationDelay = `${idx * 1.4}s, 0s`;

    el.innerHTML = `
      <div class="balloon-orb" style="background: ${item.balloonColor};"></div>
      <div class="balloon-string"></div>
      <div class="polaroid-mini">
        <div class="polaroid-thumb">
          <img src="${item.photoUrl}" alt="${item.caption}" style="object-position: ${item.focusPos || "center center"};" />
        </div>
        <div class="polaroid-caption">${item.caption}</div>
      </div>
    `;

    el.addEventListener("click", () => {
      if (el.dataset.bursting) return;
      el.dataset.bursting = "1";

      const orb = el.querySelector(".balloon-orb");
      const stageRect = phoneStage.getBoundingClientRect();
      const orbRect = orb.getBoundingClientRect();
      const cx = orbRect.left - stageRect.left + orbRect.width / 2;
      const cy = orbRect.top - stageRect.top + orbRect.height / 2;

      orb.classList.add("bursting");
      spawnFireworkBurst(cx, cy, "#ff6b9d", 40);
      spawnFireworkBurst(cx, cy, "#ffd166", 24);
      playExplosionSound();
      playChime();

      setTimeout(() => {
        el.classList.add("burst-done");
        playKissThenOpenModal({
          badge: "🎈 Memory Revealed",
          title: item.title,
          message: item.message,
          photoUrl: item.photoUrl,
          caption: item.caption,
          focusPos: item.focusPos,
        });
      }, 280);
    });

    balloonLayer.appendChild(el);
  });
}

/* ==================== SCROLLABLE POLAROID GALLERY ==================== */
function renderPolaroidGrid() {
  polaroidGrid.innerHTML = "";
  CONFIG.couplePhotos.forEach((item) => {
    const card = document.createElement("button");
    card.className = "polaroid-card";
    card.type = "button";
    card.innerHTML = `
      <div class="polaroid-card-img">
        <img src="${item.photoUrl}" alt="${item.caption}" style="object-position: ${item.focusPos || "center center"};" />
      </div>
      <div class="polaroid-card-body">
        <div class="polaroid-card-title">${item.caption}</div>
        <p class="polaroid-card-quote">“${item.message}”</p>
      </div>
    `;

    card.addEventListener("click", () => {
      playKissThenOpenModal({
        badge: "💋 A Kiss & A Wish",
        title: item.title,
        message: item.message,
        photoUrl: item.photoUrl,
        caption: item.caption,
        focusPos: item.focusPos,
      });
    });

    polaroidGrid.appendChild(card);
  });
}

/* ==================== KISS MARK & MODAL ==================== */
function playKissThenOpenModal(modalData) {
  // Restart kiss stamp animation cleanly
  kissOverlay.classList.remove("hidden");
  const stamp = kissOverlay.querySelector(".kiss-stamp");
  const ring = kissOverlay.querySelector(".kiss-ring");
  stamp.style.animation = "none";
  ring.style.animation = "none";
  void stamp.offsetWidth;
  stamp.style.animation = "";
  ring.style.animation = "";

  const w = phoneStage.clientWidth;
  const h = phoneStage.clientHeight;
  spawnFireworkBurst(w * 0.5, h * 0.5, "#ff4d6d", 28);
  playChime();

  setTimeout(() => {
    kissOverlay.classList.add("hidden");
    openWishModal(modalData);
  }, 480);
}

function openWishModal({ badge, title, message, photoUrl, caption, focusPos }) {
  modalBadge.textContent = badge;
  modalTitle.textContent = title;
  modalMessage.textContent = message;

  // Re-trigger quote animation each time modal opens
  modalMessage.classList.remove("animate-quote");
  void modalMessage.offsetWidth;
  modalMessage.classList.add("animate-quote");

  if (photoUrl) {
    modalMedia.classList.remove("hidden");
    modalMedia.innerHTML = `<img src="${photoUrl}" alt="${caption || title}" style="object-position: ${focusPos || "center center"};" />`;
  } else {
    modalMedia.classList.add("hidden");
    modalMedia.innerHTML = "";
  }

  wishModal.classList.remove("hidden");
}

function closeWishModal() {
  wishModal.classList.add("hidden");
}

/* ==================== AUDIO ==================== */
function ensureAudio() {
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) audioCtx = new AudioContext();
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume();
  }
}

function playExplosionSound() {
  if (!soundEnabled) return;
  ensureAudio();
  if (!audioCtx) return;

  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(160, now);
  osc.frequency.exponentialRampToValueAtTime(38, now + 0.35);

  gain.gain.setValueAtTime(0.22, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);

  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(now);
  osc.stop(now + 0.4);
}

function playChime() {
  if (!soundEnabled) return;
  ensureAudio();
  if (!audioCtx) return;

  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((freq, idx) => {
    const now = audioCtx.currentTime + idx * 0.06;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.07, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.42);
  });
}

/* ==================== CANVAS: STARS & FIREWORKS ==================== */
let stars = [];
let particles = [];

function resizeCanvas() {
  const w = phoneStage.clientWidth;
  const h = phoneStage.clientHeight;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  createStars(w, h);
}

function createStars(w, h) {
  const count = Math.floor((w * h) / 4800);
  stars = Array.from({ length: count }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: Math.random() * 1.5 + 0.4,
    phase: Math.random() * Math.PI * 2,
    speed: 0.015 + Math.random() * 0.03,
  }));
}

function spawnTrailSpark(x, y, color) {
  for (let i = 0; i < 2; i++) {
    particles.push({
      x: x + (Math.random() * 6 - 3),
      y,
      vx: (Math.random() - 0.5) * 1.1,
      vy: Math.random() * 1.6 + 0.6,
      alpha: 1,
      decay: 0.045,
      size: Math.random() * 2 + 1.2,
      color,
      gravity: 0.04,
    });
  }
}

function spawnFireworkBurst(x, y, color, count = 52) {
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
    const speed = Math.random() * 4.5 + 1.4;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      decay: 0.012 + Math.random() * 0.014,
      size: Math.random() * 2.4 + 1.2,
      color,
      gravity: 0.05,
    });
  }
}

function animateCanvas() {
  const w = phoneStage.clientWidth;
  const h = phoneStage.clientHeight;
  ctx.clearRect(0, 0, w, h);

  for (const s of stars) {
    s.phase += s.speed;
    const opacity = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(s.phase));
    ctx.fillStyle = `rgba(255, 250, 235, ${opacity.toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
  }

  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.vx *= 0.985;
    p.vy = p.vy * 0.985 + p.gravity;
    p.x += p.vx;
    p.y += p.vy;
    p.alpha -= p.decay;

    if (p.alpha <= 0) {
      particles.splice(i, 1);
      continue;
    }

    ctx.save();
    ctx.globalAlpha = p.alpha;
    ctx.fillStyle = p.color;
    ctx.shadowBlur = 8;
    ctx.shadowColor = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  requestAnimationFrame(animateCanvas);
}

init();
