/* =========================================================
   QUICK PERSONALIZATION — EDIT THESE VALUES BEFORE HOSTING
   ========================================================= */
const CONFIG = {
  // Her name/nickname
  herName: "Mayuree",

  // Your sign-off at the bottom of the Final Decree
  yourName: "Signed, Without Prejudice",

  // Genuine closing message revealed when she clicks "Approve OTS"
  closingNote:
    "Jokes and DRT notices aside — genuinely glad our paths crossed this year. Wishing you an incredible 2027 full of big wins (in and out of tribunal), zero unnecessary stress, great food around Kolkata, and plenty more reasons to smile.",

  // Starting rate for the live Interest Accrual ticker (%)
  startingInterestRate: 142.86,
};

/* =========================================================
   APPLY PERSONALIZATION
   ========================================================= */
function applyConfig() {
  const herDisplay = CONFIG.herName.trim() || "Learned Counsel";

  document.querySelectorAll('[data-bind="herDisplayName"]').forEach((el) => {
    el.textContent = herDisplay;
  });

  if (CONFIG.herName.trim()) {
    const heroHer = document.getElementById("hero-her-name");
    const decreeHer = document.getElementById("decree-her-name");
    if (heroHer) heroHer.textContent = `${CONFIG.herName.trim()}`;
    if (decreeHer) decreeHer.textContent = `, ${CONFIG.herName.trim()}`;
  }

  document.querySelectorAll('[data-bind="yourName"]').forEach((el) => {
    el.textContent = CONFIG.yourName;
  });

  document.querySelectorAll('[data-bind="closingNote"]').forEach((el) => {
    el.textContent = CONFIG.closingNote;
  });
}

/* =========================================================
   FIREWORKS & CONFETTI CANVAS ENGINE (LIGHTWEIGHT)
   ========================================================= */
const canvas = document.getElementById("fx-canvas");
const ctx = canvas.getContext("2d");
let particles = [];
let animId = null;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

const PALETTE = ["#f6dc9f", "#e6c27a", "#ffffff", "#f87171", "#fbbf24", "#86efac"];

function spawnBurst(x, y, count = 48) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return;

  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
    const speed = 2 + Math.random() * 5.8;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 1.2,
      size: 2 + Math.random() * 3,
      alpha: 1,
      decay: 0.012 + Math.random() * 0.012,
      color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
    });
  }

  if (!animId) {
    animateParticles();
  }
}

function launchFireworksSalvo(bursts = 4) {
  for (let i = 0; i < bursts; i++) {
    setTimeout(() => {
      const x = window.innerWidth * (0.2 + Math.random() * 0.6);
      const y = window.innerHeight * (0.18 + Math.random() * 0.35);
      spawnBurst(x, y, 52);
    }, i * 260);
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles = particles.filter((p) => p.alpha > 0.02);
  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.08; // gentle gravity
    p.vx *= 0.985;
    p.alpha -= p.decay;

    ctx.globalAlpha = Math.max(p.alpha, 0);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.globalAlpha = 1;

  if (particles.length > 0) {
    animId = requestAnimationFrame(animateParticles);
  } else {
    animId = null;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}

/* =========================================================
   ACT I -> ACT II REVEAL
   ========================================================= */
const openBtn = document.getElementById("open-notice-btn");
const noticeScreen = document.getElementById("notice-screen");
const admittedStamp = document.getElementById("admitted-stamp");
const mainExperience = document.getElementById("main-experience");

openBtn.addEventListener("click", () => {
  openBtn.disabled = true;
  admittedStamp.classList.add("stamped");

  // Slight dramatic pause so she sees the red rubber stamp slam down
  setTimeout(() => {
    noticeScreen.classList.add("fade-out");
  }, 650);

  setTimeout(() => {
    noticeScreen.classList.add("hidden");
    document.body.classList.remove("mode-notice");
    mainExperience.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "instant" });
    launchFireworksSalvo(4);
    startInterestTicker();
  }, 1150);
});

/* =========================================================
   LIVE COMPOUNDING INTEREST ACCRUAL TICKER
   ========================================================= */
let tickerStarted = false;

function startInterestTicker() {
  if (tickerStarted) return;
  tickerStarted = true;

  const counterEl = document.getElementById("interest-counter");
  let value = CONFIG.startingInterestRate;

  setInterval(() => {
    // Smooth continuous accrual
    value += 0.0017 + Math.random() * 0.0019;
    counterEl.textContent = `${value.toFixed(4)}%`;
  }, 120);
}

/* =========================================================
   INTERACTIVE FINAL DECREE (APPROVE VS. DODGING OBJECTION)
   ========================================================= */
const approveBtn = document.getElementById("approve-btn");
const objectBtn = document.getElementById("object-btn");
const objectionToast = document.getElementById("objection-toast");
const decreeReveal = document.getElementById("decree-reveal");
const verdictButtons = document.getElementById("verdict-buttons");
const moreFxBtn = document.getElementById("more-fx-btn");

const OBJECTION_RULINGS = [
  "🔨 OVERRULED — Lack of Standing (Bench is in NYE mode).",
  "🔨 ADJOURNMENT DENIED — Proceeding ex-parte into 2027.",
  "🔨 APPEAL TO DRAT KOLKATA DISMISSED — Zero merit found.",
  "🔨 SECTION 17 PLEA REJECTED — Just hit Approve, Counselor.",
  "🔨 CONTEMPT WARNING — Seriously, the gold button is right there.",
];

let objectionCount = 0;

function handleObjectionAttempt(event) {
  event.preventDefault();
  const msg = OBJECTION_RULINGS[objectionCount % OBJECTION_RULINGS.length];
  objectionToast.textContent = msg;
  objectionCount++;

  // Playful dodge offset within safe bounds so it never leaves the card on mobile
  const maxX = window.innerWidth < 520 ? 32 : 95;
  const maxY = window.innerWidth < 520 ? 12 : 24;
  const dx = (Math.random() * 2 - 1) * maxX;
  const dy = (Math.random() * 2 - 1) * maxY;
  objectBtn.style.transform = `translate(${dx.toFixed(0)}px, ${dy.toFixed(0)}px)`;

  if (objectionCount >= 4) {
    objectBtn.textContent = "Okay Fine, No Objection";
    objectBtn.style.transform = "translate(0, 0)";
  }
}

objectBtn.addEventListener("click", (e) => {
  if (objectionCount >= 4) {
    triggerDecreeApproval();
  } else {
    handleObjectionAttempt(e);
  }
});

// Subtle desktop hover dodge on first 2 hovers
objectBtn.addEventListener("mouseenter", (e) => {
  if (window.innerWidth >= 720 && objectionCount < 2) {
    handleObjectionAttempt(e);
  }
});

function triggerDecreeApproval() {
  verdictButtons.classList.add("hidden");
  objectionToast.textContent = "";
  decreeReveal.classList.remove("hidden");
  launchFireworksSalvo(6);
}

approveBtn.addEventListener("click", triggerDecreeApproval);
moreFxBtn.addEventListener("click", () => launchFireworksSalvo(5));

/* Init */
applyConfig();
