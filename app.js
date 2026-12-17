'use strict';

/* ── 12 Poses + Mantras ─────────────────────────────────────── */
const STEPS = [
  { pose:"Pranamasana",           sub:"Prayer pose",                  breath:"Exhale", breathClass:"exhale", mantra:"Om Mitraya Namaha",          meaning:"Salutations to the friend of all",             mantraD:"ॐ मित्राय नमः" },
  { pose:"Hasta Uttanasana",      sub:"Raised arms pose",             breath:"Inhale", breathClass:"inhale", mantra:"Om Ravaye Namaha",            meaning:"Salutations to the shining one",               mantraD:"ॐ रवये नमः" },
  { pose:"Hasta Padasana",        sub:"Hand to foot pose",            breath:"Exhale", breathClass:"exhale", mantra:"Om Suryaya Namaha",           meaning:"Salutations to the dispeller of darkness",     mantraD:"ॐ सूर्याय नमः" },
  { pose:"Ashwa Sanchalanasana",  sub:"Equestrian — right leg back",  breath:"Inhale", breathClass:"inhale", mantra:"Om Bhanave Namaha",           meaning:"Salutations to the one who illumines",         mantraD:"ॐ भानवे नमः" },
  { pose:"Dandasana",             sub:"Stick pose / plank",           breath:"Hold",   breathClass:"hold",   mantra:"Om Khagaya Namaha",           meaning:"Salutations to the one who moves through sky", mantraD:"ॐ खगाय नमः" },
  { pose:"Ashtanga Namaskara",    sub:"Salute with eight limbs",      breath:"Exhale", breathClass:"exhale", mantra:"Om Pushne Namaha",            meaning:"Salutations to the giver of nourishment",     mantraD:"ॐ पूष्णे नमः" },
  { pose:"Bhujangasana",          sub:"Cobra pose",                   breath:"Inhale", breathClass:"inhale", mantra:"Om Hiranya Garbhaya Namaha",  meaning:"Salutations to the golden cosmic self",        mantraD:"ॐ हिरण्यगर्भाय नमः" },
  { pose:"Adho Mukha Svanasana",  sub:"Downward facing dog",          breath:"Exhale", breathClass:"exhale", mantra:"Om Marichaye Namaha",         meaning:"Salutations to the lord of the dawn",          mantraD:"ॐ मरीचये नमः" },
  { pose:"Ashwa Sanchalanasana",  sub:"Equestrian — left leg back",   breath:"Inhale", breathClass:"inhale", mantra:"Om Adityaya Namaha",          meaning:"Salutations to the son of cosmic mother",      mantraD:"ॐ आदित्याय नमः" },
  { pose:"Hasta Padasana",        sub:"Hand to foot pose",            breath:"Exhale", breathClass:"exhale", mantra:"Om Savitre Namaha",           meaning:"Salutations to the lord of creation",          mantraD:"ॐ सवित्रे नमः" },
  { pose:"Hasta Uttanasana",      sub:"Raised arms pose",             breath:"Inhale", breathClass:"inhale", mantra:"Om Arkaya Namaha",            meaning:"Salutations to the form of the sun",           mantraD:"ॐ अर्काय नमः" },
  { pose:"Pranamasana",           sub:"Prayer pose",                  breath:"Exhale", breathClass:"exhale", mantra:"Om Bhaskaraya Namaha",        meaning:"Salutations to the one who leads to enlightenment", mantraD:"ॐ भास्कराय नमः" }
];

const CIRC = 2 * Math.PI * 98;
const KEY  = "surya-v36";

/* ── Authentic 12 Surya Namaskara Vector Silhouettes & Idle Yogic Art ───────── */
const POSE_SVGS = [
  // 0: Pranamasana (Prayer Pose)
  `<svg viewBox="0 0 100 100" class="pose-svg-inner">
    <circle cx="50" cy="40" r="30" fill="rgba(245,158,11,0.08)"/>
    <circle cx="50" cy="18" r="7" fill="var(--gold-lt,#FBBF24)"/>
    <line x1="50" y1="25" x2="50" y2="58" stroke="var(--gold-lt,#FBBF24)" stroke-width="4.5" stroke-linecap="round"/>
    <line x1="50" y1="58" x2="45" y2="92" stroke="var(--gold-lt,#FBBF24)" stroke-width="4" stroke-linecap="round"/>
    <line x1="50" y1="58" x2="55" y2="92" stroke="var(--gold-lt,#FBBF24)" stroke-width="4" stroke-linecap="round"/>
    <line x1="45" y1="92" x2="41" y2="92" stroke="var(--gold-lt,#FBBF24)" stroke-width="3.5" stroke-linecap="round"/>
    <line x1="55" y1="92" x2="59" y2="92" stroke="var(--gold-lt,#FBBF24)" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M50 32 L36 44 L48 40 M50 32 L64 44 L52 40" fill="none" stroke="var(--gold-lt,#FBBF24)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="50" cy="40" r="2.8" fill="#34D399"/>
    <circle cx="50" cy="38" r="2.2" fill="#38BDF8"/>
  </svg>`,

  // 1: Hasta Uttanasana (Raised Arms Pose)
  `<svg viewBox="0 0 100 100" class="pose-svg-inner">
    <circle cx="54" cy="40" r="30" fill="rgba(56,189,248,0.08)"/>
    <circle cx="59" cy="19" r="7" fill="var(--gold-lt,#FBBF24)"/>
    <path d="M57 26 Q50 42 46 62" fill="none" stroke="var(--gold-lt,#FBBF24)" stroke-width="4.5" stroke-linecap="round"/>
    <line x1="46" y1="62" x2="42" y2="92" stroke="var(--gold-lt,#FBBF24)" stroke-width="4" stroke-linecap="round"/>
    <line x1="46" y1="62" x2="50" y2="92" stroke="var(--gold-lt,#FBBF24)" stroke-width="4" stroke-linecap="round"/>
    <line x1="42" y1="92" x2="38" y2="92" stroke="var(--gold-lt,#FBBF24)" stroke-width="3.5" stroke-linecap="round"/>
    <line x1="50" y1="92" x2="54" y2="92" stroke="var(--gold-lt,#FBBF24)" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M53 32 Q62 20 68 8 M53 32 Q66 22 73 11" fill="none" stroke="var(--gold-lt,#FBBF24)" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="56" cy="27" r="2.2" fill="#38BDF8"/>
  </svg>`,

  // 2: Hasta Padasana (Forward Fold)
  `<svg viewBox="0 0 100 100" class="pose-svg-inner">
    <line x1="62" y1="92" x2="62" y2="52" stroke="var(--gold-lt,#FBBF24)" stroke-width="4.5" stroke-linecap="round"/>
    <line x1="58" y1="92" x2="58" y2="52" stroke="var(--gold-lt,#FBBF24)" stroke-width="4" stroke-linecap="round"/>
    <line x1="62" y1="92" x2="66" y2="92" stroke="var(--gold-lt,#FBBF24)" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M60 52 Q56 64 48 76" fill="none" stroke="var(--gold-lt,#FBBF24)" stroke-width="4.5" stroke-linecap="round"/>
    <circle cx="44" cy="80" r="6.5" fill="var(--gold-lt,#FBBF24)"/>
    <path d="M53 66 L42 86 L48 92" fill="none" stroke="var(--gold-lt,#FBBF24)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="58" cy="54" r="2.2" fill="#F97316"/>
  </svg>`,

  // 3: Ashwa Sanchalanasana (Right Leg Back)
  `<svg viewBox="0 0 100 100" class="pose-svg-inner">
    <circle cx="62" cy="24" r="6.5" fill="var(--gold-lt,#FBBF24)"/>
    <path d="M59 30 Q54 44 48 62" fill="none" stroke="var(--gold-lt,#FBBF24)" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M48 62 L68 64 L68 92" fill="none" stroke="var(--gold-lt,#FBBF24)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M48 62 L28 76 L12 92" fill="none" stroke="var(--gold-lt,#FBBF24)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M54 42 L62 70 L62 92" fill="none" stroke="var(--gold-lt,#FBBF24)" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="65" cy="22" r="2.2" fill="#38BDF8"/>
  </svg>`,

  // 4: Dandasana (Plank)
  `<svg viewBox="0 0 100 100" class="pose-svg-inner">
    <circle cx="82" cy="46" r="6.5" fill="var(--gold-lt,#FBBF24)"/>
    <line x1="14" y1="88" x2="74" y2="52" stroke="var(--gold-lt,#FBBF24)" stroke-width="4.5" stroke-linecap="round"/>
    <line x1="72" y1="53" x2="72" y2="90" stroke="var(--gold-lt,#FBBF24)" stroke-width="3.5" stroke-linecap="round"/>
    <line x1="68" y1="56" x2="68" y2="90" stroke="var(--gold-lt,#FBBF24)" stroke-width="3" stroke-linecap="round"/>
    <circle cx="14" cy="88" r="3" fill="var(--gold-lt,#FBBF24)"/>
    <circle cx="72" cy="52" r="2.2" fill="#38BDF8"/>
  </svg>`,

  // 5: Ashtanga Namaskara (8-Point Salute)
  `<svg viewBox="0 0 100 100" class="pose-svg-inner">
    <circle cx="12" cy="88" r="2.5" fill="var(--gold-lt,#FBBF24)"/>
    <circle cx="36" cy="90" r="3" fill="var(--gold-lt,#FBBF24)"/>
    <line x1="12" y1="88" x2="36" y2="90" stroke="var(--gold-lt,#FBBF24)" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M36 90 L48 70 L66 88" fill="none" stroke="var(--gold-lt,#FBBF24)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="68" cy="90" r="3" fill="var(--gold-lt,#FBBF24)"/>
    <circle cx="82" cy="84" r="6" fill="var(--gold-lt,#FBBF24)"/>
    <line x1="64" y1="78" x2="64" y2="90" stroke="var(--gold-lt,#FBBF24)" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="48" cy="71" r="2.2" fill="#F59E0B"/>
  </svg>`,

  // 6: Bhujangasana (Cobra Pose)
  `<svg viewBox="0 0 100 100" class="pose-svg-inner">
    <line x1="12" y1="92" x2="44" y2="92" stroke="var(--gold-lt,#FBBF24)" stroke-width="4" stroke-linecap="round"/>
    <path d="M44 92 Q54 84 64 62" fill="none" stroke="var(--gold-lt,#FBBF24)" stroke-width="4.5" stroke-linecap="round"/>
    <circle cx="72" cy="42" r="6.5" fill="var(--gold-lt,#FBBF24)"/>
    <line x1="62" y1="64" x2="62" y2="92" stroke="var(--gold-lt,#FBBF24)" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="63" cy="62" r="2.2" fill="#38BDF8"/>
  </svg>`,

  // 7: Adho Mukha Svanasana (Downward Dog)
  `<svg viewBox="0 0 100 100" class="pose-svg-inner">
    <circle cx="48" cy="36" r="3" fill="var(--gold-lt,#FBBF24)"/>
    <line x1="48" y1="36" x2="18" y2="90" stroke="var(--gold-lt,#FBBF24)" stroke-width="4.5" stroke-linecap="round"/>
    <line x1="48" y1="36" x2="74" y2="70" stroke="var(--gold-lt,#FBBF24)" stroke-width="4.5" stroke-linecap="round"/>
    <line x1="74" y1="70" x2="84" y2="90" stroke="var(--gold-lt,#FBBF24)" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="68" cy="66" r="6" fill="var(--gold-lt,#FBBF24)"/>
    <circle cx="64" cy="58" r="2.2" fill="#38BDF8"/>
  </svg>`,

  // 8: Ashwa Sanchalanasana (Left Leg Back)
  `<svg viewBox="0 0 100 100" class="pose-svg-inner">
    <circle cx="38" cy="24" r="6.5" fill="var(--gold-lt,#FBBF24)"/>
    <path d="M41 30 Q46 44 52 62" fill="none" stroke="var(--gold-lt,#FBBF24)" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M52 62 L32 64 L32 92" fill="none" stroke="var(--gold-lt,#FBBF24)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M52 62 L72 76 L88 92" fill="none" stroke="var(--gold-lt,#FBBF24)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M46 42 L38 70 L38 92" fill="none" stroke="var(--gold-lt,#FBBF24)" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="35" cy="22" r="2.2" fill="#38BDF8"/>
  </svg>`,

  // 9: Hasta Padasana (Forward Fold)
  `<svg viewBox="0 0 100 100" class="pose-svg-inner">
    <line x1="62" y1="92" x2="62" y2="52" stroke="var(--gold-lt,#FBBF24)" stroke-width="4.5" stroke-linecap="round"/>
    <line x1="58" y1="92" x2="58" y2="52" stroke="var(--gold-lt,#FBBF24)" stroke-width="4" stroke-linecap="round"/>
    <path d="M60 52 Q56 64 48 76" fill="none" stroke="var(--gold-lt,#FBBF24)" stroke-width="4.5" stroke-linecap="round"/>
    <circle cx="44" cy="80" r="6.5" fill="var(--gold-lt,#FBBF24)"/>
    <path d="M53 66 L42 86 L48 92" fill="none" stroke="var(--gold-lt,#FBBF24)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="58" cy="54" r="2.2" fill="#F97316"/>
  </svg>`,

  // 10: Hasta Uttanasana (Raised Arms Arch)
  `<svg viewBox="0 0 100 100" class="pose-svg-inner">
    <circle cx="59" cy="19" r="7" fill="var(--gold-lt,#FBBF24)"/>
    <path d="M57 26 Q50 42 46 62" fill="none" stroke="var(--gold-lt,#FBBF24)" stroke-width="4.5" stroke-linecap="round"/>
    <line x1="46" y1="62" x2="42" y2="92" stroke="var(--gold-lt,#FBBF24)" stroke-width="4" stroke-linecap="round"/>
    <line x1="46" y1="62" x2="50" y2="92" stroke="var(--gold-lt,#FBBF24)" stroke-width="4" stroke-linecap="round"/>
    <path d="M53 32 Q62 20 68 8 M53 32 Q66 22 73 11" fill="none" stroke="var(--gold-lt,#FBBF24)" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="56" cy="27" r="2.2" fill="#38BDF8"/>
  </svg>`,

  // 11: Pranamasana (Prayer Return)
  `<svg viewBox="0 0 100 100" class="pose-svg-inner">
    <circle cx="50" cy="40" r="30" fill="rgba(245,158,11,0.08)"/>
    <circle cx="50" cy="18" r="7" fill="var(--gold-lt,#FBBF24)"/>
    <line x1="50" y1="25" x2="50" y2="58" stroke="var(--gold-lt,#FBBF24)" stroke-width="4.5" stroke-linecap="round"/>
    <line x1="50" y1="58" x2="45" y2="92" stroke="var(--gold-lt,#FBBF24)" stroke-width="4" stroke-linecap="round"/>
    <line x1="50" y1="58" x2="55" y2="92" stroke="var(--gold-lt,#FBBF24)" stroke-width="4" stroke-linecap="round"/>
    <path d="M50 32 L36 44 L48 40 M50 32 L64 44 L52 40" fill="none" stroke="var(--gold-lt,#FBBF24)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="50" cy="40" r="2.8" fill="#34D399"/>
    <circle cx="50" cy="38" r="2.2" fill="#38BDF8"/>
  </svg>`
];

const IDLE_POSE_SVG = `<svg viewBox="0 0 100 100" class="pose-svg-inner">
  <circle cx="50" cy="28" r="16" fill="rgba(245,158,11,0.16)"/>
  <circle cx="50" cy="28" r="7" fill="var(--gold-lt,#FBBF24)"/>
  <line x1="50" y1="35" x2="50" y2="68" stroke="var(--gold-lt,#FBBF24)" stroke-width="4.5" stroke-linecap="round"/>
  <path d="M26 86 Q38 88 50 82 Q62 88 74 86" fill="none" stroke="var(--gold-lt,#FBBF24)" stroke-width="4" stroke-linecap="round"/>
  <path d="M50 68 L32 78 L26 86 M50 68 L68 78 L74 86" fill="none" stroke="var(--gold-lt,#FBBF24)" stroke-width="4" stroke-linecap="round"/>
  <path d="M50 42 L34 60 L30 76 M50 42 L66 60 L70 76" fill="none" stroke="var(--gold-lt,#FBBF24)" stroke-width="3.5" stroke-linecap="round"/>
  <circle cx="30" cy="76" r="2.5" fill="#34D399"/>
  <circle cx="70" cy="76" r="2.5" fill="#34D399"/>
  <circle cx="50" cy="48" r="2.2" fill="#38BDF8"/>
</svg>`;

const GOAL_DONE_POSE_SVG = `<svg viewBox="0 0 100 100" class="pose-svg-inner">
  <circle cx="50" cy="50" r="28" fill="rgba(251,191,36,0.15)"/>
  <circle cx="50" cy="50" r="18" fill="var(--gold-lt,#FBBF24)"/>
  <g stroke="var(--gold-lt,#FBBF24)" stroke-width="3" stroke-linecap="round">
    <line x1="50" y1="20" x2="50" y2="12"/>
    <line x1="50" y1="80" x2="50" y2="88"/>
    <line x1="20" y1="50" x2="12" y2="50"/>
    <line x1="80" y1="50" x2="88" y2="50"/>
    <line x1="29" y1="29" x2="23" y2="23"/>
    <line x1="71" y1="71" x2="77" y2="77"/>
    <line x1="29" y1="71" x2="23" y2="77"/>
    <line x1="71" y1="29" x2="77" y2="23"/>
  </g>
  <circle cx="50" cy="50" r="4" fill="#070B14"/>
  <circle cx="50" cy="50" r="2" fill="#34D399"/>
</svg>`;

function getPoseSvg(stepIndex) {
  if (typeof getSuryaAvatarSvg === "function") {
    return getSuryaAvatarSvg(stepIndex, cfg.avatarGender || "female");
  }
  const idx = ((stepIndex % 12) + 12) % 12;
  return POSE_SVGS[idx] || IDLE_POSE_SVG;
}

function toggleAvatarGender() {
  cfg.avatarGender = (cfg.avatarGender === "male") ? "female" : "male";
  saveAll();
  updateAvatarToggleUI();
  render();
}

function updateAvatarToggleUI() {
  const isMale = (cfg.avatarGender === "male");
  const iconEl = document.getElementById("avatar-gender-icon");
  const lblEl = document.getElementById("avatar-gender-label");
  if (iconEl) iconEl.textContent = isMale ? "🧘‍♂️" : "🧘‍♀️";
  if (lblEl) lblEl.textContent = isMale ? "Male Yogi" : "Female Yogi";
}
window.toggleAvatarGender = toggleAvatarGender;
window.updateAvatarToggleUI = updateAvatarToggleUI;

/* ── Config ─────────────────────────────────────────────────── */
let cfg = {
  programName   : "सूर्यसारथी - १०८",
  theme         : "vaikuntha_amrita",
  dailyIncrease : 4,
  maxSets       : 108,
  breakEvery    : 12,
  manacheShlokOn: true,
  voiceOn       : true,
  mantrasOn     : true,
  breathOn      : true,
  breathLang    : "en",
  autoOn        : true,
  poseSeconds   : 5,
  graceSeconds  : 10,
  chartDays         : 7,
  chartMode         : "bar",
  pranayamaMinutes  : 35,
  pranayamaAuto     : true,
  pranaLang         : "en",
  alarmOn           : true,
  alarmHour         : 5,
  alarmMinute       : 0,
  quoteLang         : "hi",
  daytimeNotifOn    : true,
  userName          : "Vaibhav",
  dietType          : "veg",
  dietNotifOn       : true,
  autoShowDietPostGoal: true,
  poseAnimOn        : true,
  goalAppreciationVoiceOn: true,
  voiceAppreciationLang  : "auto",
  reelLang               : "auto",
};

/* ── Data (persisted) ───────────────────────────────────────── */
let data = {
  history          : {},   // { "YYYY-MM-DD": { sets, timeMs, goal } }
  totalAllTime     : 0,
  totalTimeMs      : 0,
  programDay       : 1,
  lastDate         : "",
  baseGoal         : 0,    // today's goal (editable); 0 = auto from programDay
  goalDate         : "",   // date baseGoal was set for; resets +4 on new day
  lastGoal         : 0,    // goal of last completed day — used for exact +4 calc
  lastCompletedGoal: 0,    // exact goal of last completed day
  lastRecoveryAt   : 0,    // totalAllTime count at which last recovery was triggered
};

/* ── Session (runtime) ──────────────────────────────────────── */
let sess = {
  active   : false,
  paused   : false,
  step     : -1,
  breakAcc : 0,
  inBreak  : false,
  // session stopwatch (today's goal timer)
  sessionStart  : 0,   // Date.now() when session started
  sessionPaused : 0,   // accumulated ms while paused
  pauseAt       : 0,   // Date.now() when paused
};

let poseRafHandle  = null;  // rAF for pose countdown bar
let poseTimerStart = 0;
let poseElapsed    = 0;
let clockRaf       = null;  // rAF for live clock display
let voiceMuted     = false;

/* ── Helpers ─────────────────────────────────────────────────── */
const todayKey  = () => new Date().toISOString().slice(0,10);
const dayKey    = n  => { const d=new Date(); d.setDate(d.getDate()-n); return d.toISOString().slice(0,10); };
const todayDone = () => (data.history[todayKey()]||{}).sets || 0;
const vib       = ms => { try { navigator.vibrate&&navigator.vibrate(ms); }catch(e){} };
const setStatus = t  => document.getElementById("status").textContent = t;

function fmtTime(ms) {
  const totalSec = Math.floor(ms/1000);
  const h = Math.floor(totalSec/3600);
  const m = Math.floor((totalSec%3600)/60);
  const s = totalSec % 60;
  if(h>0) return h+"h "+String(m).padStart(2,"0")+"m "+String(s).padStart(2,"0")+"s";
  if(m>0) return m+"m "+String(s).padStart(2,"0")+"s";
  return s+"s";
}

/* ── MET & Calories calculations ───────────────────────────── */
function getMetForPoseSec(poseSec) {
  return 12; // Standard MET for 1 round of Surya Namaskara
}

function calcSetCalories(sets, poseSec, weightKg) {
  if(!sets || sets <= 0) return 0;
  // Standard calorie burn calculation per set (~13.9 kcal/set @ 66kg)
  // Standardized so changing seconds per pose (pace) does NOT alter calorie count
  const weight = weightKg || (typeof cfg !== "undefined" && cfg.userWeight) || 66;
  const met = 12; // Standard MET for Surya Namaskara

  // Standard MET formula: Calories/min = (MET * 3.5 * Weight) / 200
  const calPerMin = (met * 3.5 * weight) / 200;

  // Standard set duration = 1 minute per set (12 poses @ standard benchmark)
  const durationMinutes = sets;

  // Total Calories burned
  return calPerMin * durationMinutes;
}

function fmtCalories(kcal) {
  if(!kcal || kcal <= 0) return "0 kcal";
  if(kcal >= 1000) return (kcal / 1000).toFixed(1) + "k kcal";
  if(kcal < 10) return kcal.toFixed(1) + " kcal";
  return Math.round(kcal) + " kcal";
}

function todayCalories() {
  const done = todayDone();
  return calcSetCalories(done, 5, cfg.userWeight || 66);
}
window.getSadhanaData = () => data;
window.todayDone = todayDone;
window.todayGoal = todayGoal;
window.todayCalories = todayCalories;
window.calcSetCalories = calcSetCalories;

function totalCalories() {
  let totalFromHistory = 0;
  const keys = Object.keys(data.history || {});
  keys.forEach(k => {
    const rec = data.history[k];
    const sets = typeof rec === "number" ? rec : (rec.sets || 0);
    if(sets > 0) {
      totalFromHistory += calcSetCalories(sets, 5, cfg.userWeight || 66);
    }
  });
  const totalFromAllTime = calcSetCalories(data.totalAllTime || 0, 5, cfg.userWeight || 66);
  return Math.max(totalFromHistory, totalFromAllTime);
}

function computeStreak() {
  let s=0;
  for(let i=0;;i++){ if(todayDoneFor(dayKey(i))>0) s++; else break; }
  return s;
}
function todayDoneFor(key) { return (data.history[key]||{}).sets || 0; }

function getLastCompletedGoal() {
  if(data.lastCompletedGoal && data.lastCompletedGoal > 0)
    return data.lastCompletedGoal;
  // Search history backwards for most recent completed goal
  const keys = Object.keys(data.history || {}).sort();
  for(let i = keys.length - 1; i >= 0; i--) {
    const rec = data.history[keys[i]];
    if(rec && rec.goal > 0) {
      if(rec.sets >= rec.goal) return rec.goal;
    }
  }
  if(data.lastGoal > 0) return data.lastGoal;
  return 0;
}

function todayGoal() {
  const tk = todayKey();
  // 1. If a manual goal was explicitly set for today
  if(data.baseGoal > 0 && data.goalDate === tk)
    return Math.min(data.baseGoal, cfg.maxSets);

  // 2. If today already has a recorded goal in history
  if(data.history[tk] && data.history[tk].goal > 0) {
    const lastComp = getLastCompletedGoal();
    // If no past completed history exists, and today's auto goal was set to 8 with 0 sets completed, correct it to 4
    if(lastComp === 0 && data.history[tk].goal === 8 && (data.history[tk].sets || 0) === 0) {
      data.history[tk].goal = cfg.dailyIncrease || 4;
      saveAll();
    }
    return Math.min(data.history[tk].goal, cfg.maxSets);
  }

  // 3. Otherwise: last completed goal + dailyIncrease (+4), capped at maxSets
  const lastComp = getLastCompletedGoal();
  if(lastComp > 0) {
    return Math.min(lastComp + (cfg.dailyIncrease || 4), cfg.maxSets);
  }
  
  // 4. Starting goal for fresh start / Day 1: start at 4 counts!
  return Math.min(cfg.dailyIncrease || 4, cfg.maxSets);
}

function setTodayGoal(n) {
  data.baseGoal   = Math.max(1, Math.min(n, cfg.maxSets));
  data.goalDate   = todayKey();
  const tk        = todayKey();
  if(!data.history[tk]) data.history[tk] = { sets: 0, timeMs: 0, goal: data.baseGoal };
  else data.history[tk].goal = data.baseGoal;
  data.lastGoal   = data.baseGoal;
  data.programDay = Math.max(1, Math.round(data.baseGoal / (cfg.dailyIncrease || 4)));
  saveAll();
}

/* ── Persist ─────────────────────────────────────────────────── */
function loadAll() {
  // All previous versions — newest first so we get the most recent data
  // ALL versions ever released — newest first so best data is picked first
  const OLD_KEYS = [
    "surya-v35","surya-v34","surya-v33","surya-v32","surya-v31","surya-v30","surya-v29",
    "surya-v28","surya-v27","surya-v26","surya-v25","surya-v24","surya-v23",
    "surya-v22","surya-v21","surya-v20","surya-v19","surya-v18","surya-v17",
    "surya-v16","surya-v15","surya-v14","surya-v13","surya-v12","surya-v11",
    "surya-v10","surya-v9","surya-v8","surya-v7","surya-v6","surya-v5",
    "surya-v4","surya-v3","surya-v2","surya-v1","surya-namaskara-data-v1","surya-v0"
  ];

  // Helper: parse any save format → { cfg, data }
  function parseSave(raw) {
    const sv = JSON.parse(raw);
    if(sv.data && typeof sv.data === "object") {
      return { cfg: sv.cfg||{}, data: sv.data };
    } else if(sv.history || sv.totalAllTime !== undefined) {
      return { cfg:{}, data:{
        history      : sv.history      || {},
        totalAllTime : sv.totalAllTime || 0,
        totalTimeMs  : sv.totalTimeMs  || 0,
        programDay   : sv.programDay   || 1,
        lastDate     : sv.lastDate     || "",
        baseGoal     : sv.baseGoal     || 0,
        goalDate     : sv.goalDate     || "",
        lastGoal     : sv.lastGoal     || 0,
        lastCompletedGoal: sv.lastCompletedGoal || 0,
        lastRecoveryAt: sv.lastRecoveryAt || 0,
      }};
    }
    return null;
  }

  // Helper: normalise a history record to { sets, timeMs, goal }
  function normRec(v) {
    if(typeof v === "number") return { sets:v, timeMs:0, goal:0 };
    return { sets:v.sets||0, timeMs:v.timeMs||0, goal:v.goal||0 };
  }

  // Helper: merge one history object into data.history (keep max sets, sum time)
  function mergeHistory(src) {
    Object.keys(src).forEach(date => {
      const r = normRec(src[date]);
      if(!data.history[date]) {
        data.history[date] = r;
      } else {
        data.history[date].sets   = Math.max(data.history[date].sets||0,   r.sets);
        data.history[date].timeMs = Math.max(data.history[date].timeMs||0, r.timeMs);
        if(!data.history[date].goal && r.goal) data.history[date].goal = r.goal;
      }
    });
  }

  try {
    const TODAY = new Date().toISOString().slice(0,10);
    const curRaw = localStorage.getItem(KEY);

    if(curRaw) {
      // ── Current key exists — load it exactly, protect today's data ──────
      const sv = parseSave(curRaw);
      if(sv) {
        Object.assign(cfg,  sv.cfg  || {});
        if (!cfg.theme || cfg.theme === "auto" || cfg.theme === "system") {
          cfg.theme = "vaikuntha_amrita";
        }
        Object.assign(data, sv.data || {});
        Object.keys(data.history).forEach(k => {
          data.history[k] = normRec(data.history[k]);
        });
      }

      // ── PERMANENT ANTI-DATA-LOSS MULTI-VERSION MERGE ─────────────
      // ALWAYS inspect ALL localStorage keys, previous versions & immutable backups
      // to ensure historical sets, days, and total counts are 100% preserved and NEVER reset to 0!
      const candidateKeys = new Set(OLD_KEYS);
      candidateKeys.add("surya_vault_backup");
      candidateKeys.add("surya_history_backup");
      try {
        for (let i = 0; i < localStorage.length; i++) {
          const lk = localStorage.key(i);
          if (lk && (lk.startsWith("surya-") || lk.startsWith("suryasarthi") || lk.startsWith("surya_"))) {
            candidateKeys.add(lk);
          }
        }
      } catch(e) {}

      for (const ok of candidateKeys) {
        if (ok === KEY) continue;
        try {
          const r = localStorage.getItem(ok);
          if (r) {
            const p = parseSave(r);
            if (p && p.data) {
              if ((p.data.totalAllTime || 0) > (data.totalAllTime || 0)) {
                data.totalAllTime = p.data.totalAllTime;
              }
              if ((p.data.totalTimeMs || 0) > (data.totalTimeMs || 0)) {
                data.totalTimeMs = p.data.totalTimeMs;
              }
              if (p.data.history && typeof p.data.history === "object") {
                Object.keys(p.data.history).forEach(date => {
                  const rec = normRec(p.data.history[date]);
                  if (!data.history[date]) {
                    data.history[date] = rec;
                  } else {
                    data.history[date].sets = Math.max(data.history[date].sets || 0, rec.sets || 0);
                    data.history[date].timeMs = Math.max(data.history[date].timeMs || 0, rec.timeMs || 0);
                    if (!data.history[date].goal && rec.goal) data.history[date].goal = rec.goal;
                  }
                });
              }
            }
          }
        } catch(e) {}
      }

      // Guarantee totalAllTime is never less than sum of historical days
      const histSum = Object.values(data.history || {}).reduce((acc, h) => {
        const s = (typeof h === "number") ? h : (h && h.sets ? h.sets : 0);
        return acc + s;
      }, 0);
      if (histSum > (data.totalAllTime || 0)) {
        data.totalAllTime = histSum;
      }

      // Save an immediate redundant safety backup
      try {
        localStorage.setItem(KEY, JSON.stringify({ cfg, data }));
        localStorage.setItem("surya_vault_backup", JSON.stringify({ cfg, data }));
      } catch(e) {}

    } else {
      // ── First-time load with new key — one-time migration from old keys ──
      const allRaws = [];
      for(const ok of OLD_KEYS) {
        const r = localStorage.getItem(ok);
        if(r) allRaws.push({ key:ok, raw:r });
      }

      if(allRaws.length > 0) {
        const parsed = [];
        for(const s of allRaws) {
          try {
            const p = parseSave(s.raw);
            if(p) parsed.push({ key:s.key, ...p });
          } catch(e) { console.warn("Could not parse", s.key); }
        }

        if(parsed.length > 0) {
          // ── Pick best base: highest totalAllTime = most complete ──────────
          parsed.sort((a,b) =>
            (b.data.totalAllTime||0) - (a.data.totalAllTime||0)
          );
          const base = parsed[0];
          Object.assign(cfg,  base.cfg  || {});
          Object.assign(data, base.data || {});
          Object.keys(data.history).forEach(k => {
            data.history[k] = normRec(data.history[k]);
          });

          // ── Snapshot today's values from the BEST save BEFORE merging ────
          // "Best" for today = highest sets count for today's date
          let todayBestSets  = data.history[TODAY]?.sets   || 0;
          let todayBestTime  = data.history[TODAY]?.timeMs || 0;
          let todayBestGoal  = data.history[TODAY]?.goal   || 0;
          let bestTotalSets  = data.totalAllTime || 0;
          let bestTotalTime  = data.totalTimeMs  || 0;

          // Check all old saves for a higher today-count
          for(const p of parsed) {
            const tr = normRec(p.data.history?.[TODAY] || {});
            if(tr.sets > todayBestSets) {
              todayBestSets = tr.sets;
              todayBestTime = Math.max(todayBestTime, tr.timeMs);
            }
            if((p.data.totalAllTime||0) > bestTotalSets)
              bestTotalSets = p.data.totalAllTime;
            if((p.data.totalTimeMs||0)  > bestTotalTime)
              bestTotalTime = p.data.totalTimeMs;
          }

          // ── Merge ONLY missing past dates — never overwrite existing ──────
          for(let i = 1; i < parsed.length; i++) {
            const srcHist = parsed[i].data.history || {};
            Object.keys(srcHist).forEach(date => {
              if(date === TODAY) return;      // handle today separately
              if(!data.history[date]) {
                data.history[date] = normRec(srcHist[date]);
              }
              // Existing past dates — left untouched (base is authoritative)
            });
          }

          // ── Restore today's best values (highest sets wins) ───────────────
          data.history[TODAY] = {
            sets  : todayBestSets,
            timeMs: todayBestTime,
            goal  : todayBestGoal,
          };

          // ── Restore totals — never reduce them ───────────────────────────
          data.totalAllTime = bestTotalSets;
          data.totalTimeMs  = bestTotalTime;

          // ── Restore today's manual goal if any save has one for today ─────
          for(const s of allRaws) {
            try {
              const p = parseSave(s.raw);
              if(!p) continue;
              if(p.data.goalDate === TODAY && (p.data.baseGoal||0) > 0) {
                data.baseGoal = p.data.baseGoal;
                data.goalDate = TODAY;
                data.lastGoal = p.data.lastGoal || p.data.baseGoal;
                break;
              }
            } catch(e) {}
          }

          console.log(
            "ONE-TIME migration complete | sources:", parsed.length,
            "| totalSets:", data.totalAllTime,
            "| totalTime:", Math.round((data.totalTimeMs||0)/60000) + "min",
            "| today sets:", todayBestSets,
            "| history days:", Object.keys(data.history).length
          );

          // Save under new key immediately
          try { localStorage.setItem(KEY, JSON.stringify({cfg, data})); } catch(e){}

          // Retain old keys as local backups — NEVER wipe user historical keys!
          // for(const s of allRaws) {
          //   try { localStorage.removeItem(s.key); } catch(e){}
          // }
        }
      }
    }
  } catch(e) { console.error("loadAll error:", e); }

  if (!cfg.pranayamaMinutes || cfg.pranayamaMinutes === 28) {
    cfg.pranayamaMinutes = 35;
  }
  if (!cfg.graceSeconds || cfg.graceSeconds === 5) {
    cfg.graceSeconds = 10;
  }

  const today = todayKey();
  if(data.lastDate && data.lastDate !== today) {
    // Midnight / New Day reset: Re-enable Auto Phase Speed (Adaptive Pace)
    cfg.autoPaceMode = true;
    delete data.manualPaceOverrideDate;

    // Count actual calendar days elapsed (handles multi-day skips)
    const last = new Date(data.lastDate + "T00:00:00");
    const now  = new Date(today         + "T00:00:00");
    const daysMissed = Math.max(1, Math.round((now - last) / 86400000));

    data.programDay = (data.programDay||1) + daysMissed;

    // For each skipped day in the gap — record non-compounded goal
    const lastComp = getLastCompletedGoal();
    for(let d = 1; d < daysMissed; d++) {
      const skipDate = new Date(last.getTime() + d * 86400000)
        .toISOString().slice(0, 10);
      if(!data.history[skipDate]) {
        const skipGoal = Math.min(lastComp + (cfg.dailyIncrease || 4), cfg.maxSets);
        data.history[skipDate] = { sets: 0, timeMs: 0, goal: skipGoal };
      }
    }

    if(data.baseGoal > 0 && data.goalDate === data.lastDate) {
      data.lastGoal = data.baseGoal;
    } else {
      for(let d = 1; d <= daysMissed + 1; d++) {
        const check = new Date(now.getTime() - d * 86400000)
          .toISOString().slice(0, 10);
        const rec = data.history[check];
        if(rec && rec.goal) { data.lastGoal = rec.goal; break; }
      }
    }

    data.baseGoal = 0;
    data.goalDate = "";
  }
  data.lastDate = today;

  // Make sure today's history entry has a recorded goal
  if(!data.history[today]) {
    data.history[today] = { sets: 0, timeMs: 0, goal: todayGoal() };
  } else if(!data.history[today].goal) {
    data.history[today].goal = todayGoal();
  }

  voiceMuted = !cfg.voiceOn;
  try { cleanupOldWorkoutReels(); } catch(e){}
  if (typeof applyTheme === "function") applyTheme(cfg.theme || "vaikuntha_amrita");
}
function saveAll() {
  try {
    localStorage.setItem(KEY, JSON.stringify({cfg,data}));
    localStorage.setItem("surya_vault_backup", JSON.stringify({cfg,data}));
  } catch(e){ setStatus("Storage full"); }
  if (typeof syncToSQLite === "function") syncToSQLite();
}

/* ── Voice ───────────────────────────────────────────────────── */
let voices=[], hiVoice=null, breathVoice=null, mrVoice=null;

function pickBestVoice() {
  try {
    voices = (typeof speechSynthesis !== "undefined" && speechSynthesis.getVoices) ? speechSynthesis.getVoices() : [];
    if (!voices || voices.length === 0) return;

    mrVoice =
      voices.find(v => v.lang === "mr-IN") ||
      voices.find(v => v.lang && v.lang.startsWith("mr")) ||
      null;

    hiVoice =
      voices.find(v=>v.lang==="sa-IN") ||
      voices.find(v=>v.lang==="hi-IN"&&v.localService) ||
      voices.find(v=>v.lang==="hi-IN") ||
      voices.find(v=>v.lang && v.lang.startsWith("hi")) ||
      mrVoice ||
      voices.find(v=>v.lang && v.lang.startsWith("en-IN")) ||
      voices.find(v=>v.lang && v.lang.startsWith("en")) || null;

    // Smoothest, warm natural voice for Inhale / Hold / Exhale yogic breath cues
    breathVoice =
      voices.find(v => v.lang === "en-IN" && (v.name.includes("Neerja") || v.name.includes("Google") || v.name.includes("Natural") || v.localService)) ||
      voices.find(v => v.lang === "en-IN") ||
      voices.find(v => (v.name.includes("Google") || v.name.includes("Natural") || v.name.includes("Online")) && v.lang && v.lang.startsWith("en")) ||
      voices.find(v => v.lang && v.lang.startsWith("en-IN")) ||
      voices.find(v => v.lang === "en-US" || v.lang === "en-GB") ||
      voices.find(v => v.lang && v.lang.startsWith("en")) ||
      hiVoice || null;

    if(hiVoice) {
      const vName = breathVoice ? breathVoice.name : hiVoice.name;
      setStatus("Voice: " + vName);
    }
  } catch(e) {
    console.warn("[Surya] Speech synthesis pickBestVoice warning:", e);
  }
}

if (typeof window !== "undefined" && window.speechSynthesis) {
  try {
    window.speechSynthesis.onvoiceschanged = pickBestVoice;
    if (typeof speechSynthesis.getVoices === "function" && speechSynthesis.getVoices().length > 0) {
      pickBestVoice();
    }
  } catch(e) { console.warn("[Surya] Speech synthesis init warning:", e); }
}

function getSmoothBreathVoice() {
  if (!breathVoice || !voices || voices.length === 0) pickBestVoice();
  return breathVoice || hiVoice || null;
}

/* ── Speech queue — no cancel() races ───────────────────────── */
// All utterances go through speakQ so they play one after another
// without cancelling each other, dropping words, or locking up Web Speech.
const speechQ = [];
let speechBusy = false;
let speechWatchdog = null;

function qFlush() {
  if(speechBusy || speechQ.length === 0) return;
  if(typeof window === "undefined" || !window.speechSynthesis) return;
  speechBusy = true;
  const utt = speechQ.shift();
  const origEnd = utt.onend;

  const cleanup = () => {
    if (speechWatchdog) { clearTimeout(speechWatchdog); speechWatchdog = null; }
    speechBusy = false;
  };

  utt.onend = (e) => {
    cleanup();
    if(origEnd) origEnd(e);
    qFlush();
  };
  utt.onerror = (e) => {
    cleanup();
    qFlush();
  };

  // Watchdog: prevent speech synthesis lockups on mobile/background browsers
  const sec = typeof getPhasePoseSeconds === "function" ? getPhasePoseSeconds() : (cfg.poseSeconds || 3);
  const maxWait = sec <= 2.2 ? 1800 : Math.max(2000, Math.min(7000, (utt.text ? utt.text.length * 120 : 2500)));
  speechWatchdog = setTimeout(() => {
    if (speechBusy) {
      cleanup();
      qFlush();
    }
  }, maxWait);

  try {
    if (speechSynthesis.paused) {
      try { speechSynthesis.resume(); } catch(e){}
    }
    speechSynthesis.speak(utt);
  } catch(e) {
    cleanup();
    qFlush();
  }
}

function qSpeak(utt) {
  if (!utt) return;
  speechQ.push(utt);
  qFlush();
}

function qClear() {
  speechQ.length = 0;
  speechBusy = false;
  if (speechWatchdog) { clearTimeout(speechWatchdog); speechWatchdog = null; }
  try {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      if (speechSynthesis.speaking || speechSynthesis.pending) {
        speechSynthesis.cancel();
      }
      if (speechSynthesis.paused) {
        try { speechSynthesis.resume(); } catch(e){}
      }
    }
  } catch(e){}
}

// Helper to look up step by mantra text or pose name
function findStepByMantra(text) {
  if (!text) return null;
  return STEPS.find(s => s.mantraD === text || s.mantra === text || s.pose === text) || null;
}

function getBreathCueByLang(breathText, lang) {
  if (!breathText) return "";
  const bLower = breathText.toLowerCase();
  const l = (lang || (typeof cfg !== "undefined" ? (cfg.breathLang || cfg.pranaLang) : "en") || "en").toLowerCase();

  if (l === "hi" || l.startsWith("hi")) {
    if (bLower.includes("inhale")) return "श्वास लें";
    if (bLower.includes("exhale")) return "श्वास छोड़ें";
    if (bLower.includes("hold")) return "श्वास रोकें";
  } else if (l === "mr" || l.startsWith("mr")) {
    if (bLower.includes("inhale")) return "श्वास घ्या";
    if (bLower.includes("exhale")) return "श्वास सोडा";
    if (bLower.includes("hold")) return "श्वास रोखा";
  } else {
    // English default
    if (bLower.includes("inhale")) return "Inhale";
    if (bLower.includes("exhale")) return "Exhale";
    if (bLower.includes("hold")) return "Hold";
  }
  return breathText;
}

// Unified, fluid utterance for pose instructions
// Speaks breath cue (Inhale / Hold / Exhale) and Sanskrit mantra in one seamless, calm yogic voice
function makePoseSpeechUtt(text, breath, sec, doBreath, doMantra) {
  const step = findStepByMantra(text);
  const s = (typeof sec === "number") ? sec : (typeof getPhasePoseSeconds === "function" ? getPhasePoseSeconds() : (cfg.poseSeconds || 3));
  const bLang = (typeof cfg !== "undefined" ? (cfg.breathLang || cfg.pranaLang) : "en") || "en";
  const hasIndicVoice = hiVoice && (hiVoice.lang.startsWith("hi") || hiVoice.lang.startsWith("sa") || hiVoice.lang.startsWith("mr"));

  let breathCue = "";
  if (doBreath) {
    const rawBreath = breath || (step ? step.breath : "");
    breathCue = getBreathCueByLang(rawBreath, bLang);
  }

  const mantraCue = hasIndicVoice ? (step ? step.mantraD : text) : (step ? step.mantra : text);

  let speechText = "";
  if (doBreath && doMantra && breathCue && mantraCue) {
    speechText = `${breathCue}, ${mantraCue}`;
  } else if (doBreath && breathCue) {
    speechText = breathCue;
  } else if (doMantra && mantraCue) {
    speechText = mantraCue;
  } else {
    return null;
  }

  const u = new SpeechSynthesisUtterance(speechText);

  // Voice selection according to user-selected language & cue combination:
  if (!doMantra && bLang === "en") {
    const chosenVoice = breathVoice || hiVoice;
    if (chosenVoice) {
      u.voice = chosenVoice;
      u.lang = chosenVoice.lang || "en-IN";
    } else {
      u.lang = "en-IN";
    }
  } else if (bLang === "mr") {
    const chosenVoice = (typeof mrVoice !== "undefined" && mrVoice) ? mrVoice : (hiVoice || breathVoice);
    if (chosenVoice) {
      u.voice = chosenVoice;
      u.lang = (typeof mrVoice !== "undefined" && mrVoice) ? "mr-IN" : (chosenVoice.lang || "hi-IN");
    } else {
      u.lang = "mr-IN";
    }
  } else if (bLang === "hi") {
    const chosenVoice = hiVoice || breathVoice;
    if (chosenVoice) {
      u.voice = chosenVoice;
      u.lang = chosenVoice.lang || "hi-IN";
    } else {
      u.lang = "hi-IN";
    }
  } else {
    // English breath + Sanskrit mantra
    const chosenVoice = hiVoice || breathVoice;
    if (chosenVoice) {
      u.voice = chosenVoice;
      u.lang = chosenVoice.lang || (hasIndicVoice ? "hi-IN" : "en-IN");
    } else {
      u.lang = hasIndicVoice ? "hi-IN" : "en-IN";
    }
  }

  // Check if this is a long mantra (Bhujangasana is 18 chars in Devanagari, 26 chars in Roman)
  const isLong = (step && step.pose === "Bhujangasana") || (mantraCue && mantraCue.length >= 15);

  // Rate & Pitch calibration based on pose duration
  if (s <= 2.2) {
    if (doBreath && doMantra) {
      u.rate = isLong ? 1.28 : 1.20;
    } else if (doBreath) {
      u.rate = 1.05;
    } else {
      u.rate = isLong ? 1.24 : 1.16;
    }
    u.pitch = 1.0;
  } else if (s <= 3.5) {
    if (doBreath && doMantra) {
      u.rate = isLong ? 1.10 : 1.04;
    } else if (doBreath) {
      u.rate = 0.98;
    } else {
      u.rate = isLong ? 1.06 : 1.0;
    }
    u.pitch = 1.0;
  } else {
    u.rate = 0.90;
    u.pitch = 1.0;
  }

  u.volume = 1.0;
  return u;
}

// Dedicated utterance for Inhale / Hold / Exhale — speaks smooth, warm & calm
function makeBreathUtt(breath, sec) {
  if (!breath) return null;
  const bLang = (typeof cfg !== "undefined" ? (cfg.breathLang || cfg.pranaLang) : "en") || "en";
  const breathCue = getBreathCueByLang(breath, bLang);
  const u = new SpeechSynthesisUtterance(breathCue);
  if (bLang === "hi") {
    u.lang = "hi-IN";
    if (hiVoice) u.voice = hiVoice;
  } else if (bLang === "mr") {
    u.lang = (typeof mrVoice !== "undefined" && mrVoice) ? "mr-IN" : "hi-IN";
    if (typeof mrVoice !== "undefined" && mrVoice) u.voice = mrVoice;
    else if (hiVoice) u.voice = hiVoice;
  } else {
    u.lang = "en-IN";
    const v = getSmoothBreathVoice();
    if (v) {
      u.voice = v;
      u.lang  = v.lang || "en-IN";
    }
  }
  const s = (typeof sec === "number") ? sec : (typeof getPhasePoseSeconds === "function" ? getPhasePoseSeconds() : (cfg.poseSeconds || 3));
  if (s <= 2.2) {
    u.rate  = 1.05;
    u.pitch = 1.0;
  } else if (s <= 3.5) {
    u.rate  = 0.98;
    u.pitch = 1.0;
  } else {
    u.rate  = 0.90;
    u.pitch = 1.0;
  }
  u.volume = 1.0;
  return u;
}

function makeMantraUtt(text, sec) {
  if (!text) return null;
  const step = findStepByMantra(text);
  const hasIndicVoice = hiVoice && (hiVoice.lang.startsWith("hi") || hiVoice.lang.startsWith("sa"));
  const mantraCue = hasIndicVoice ? (step ? step.mantraD : text) : (step ? step.mantra : text);
  const u = new SpeechSynthesisUtterance(mantraCue);
  u.lang  = hiVoice ? hiVoice.lang : (hasIndicVoice ? "hi-IN" : "en-IN");
  if(hiVoice) u.voice = hiVoice;
  const s = (typeof sec === "number") ? sec : (typeof getPhasePoseSeconds === "function" ? getPhasePoseSeconds() : (cfg.poseSeconds || 3));
  const isLong = (step && step.pose === "Bhujangasana") || (mantraCue && mantraCue.length >= 15);
  if (s <= 2.2) {
    u.rate  = isLong ? 1.25 : 1.18;
    u.pitch = 1.0;
  } else if (s <= 3.5) {
    u.rate  = isLong ? 1.06 : 1.02;
    u.pitch = 1.0;
  } else {
    u.rate  = 0.90;
    u.pitch = 1.0;
  }
  u.volume = 1.0;
  return u;
}

function makeEnUtt(text) {
  const u = new SpeechSynthesisUtterance(text);
  const v = getSmoothBreathVoice();
  if (v) {
    u.voice = v;
    u.lang  = v.lang || "en-IN";
  } else {
    u.lang  = "en-IN";
  }
  const sec = typeof getPhasePoseSeconds === "function" ? getPhasePoseSeconds() : (cfg.poseSeconds || 3);
  u.rate  = sec <= 2.2 ? 1.05 : (sec <= 3.5 ? 0.98 : 0.88);
  u.pitch = 1.0;
  u.volume = 1.0;
  return u;
}

// Language-aware utterance for pranayama instructions
function makePranaUtt(text) {
  const lang = cfg.pranaLang || "en";
  const u = new SpeechSynthesisUtterance(text);
  const vList = speechSynthesis.getVoices();

  if(lang === "hi") {
    u.lang   = "hi-IN"; u.rate = 0.75; u.pitch = 1.0; u.volume = 1.0;
    const hv = vList.find(v=>v.lang==="hi-IN"&&v.localService) ||
               vList.find(v=>v.lang==="hi-IN") ||
               vList.find(v=>v.lang.startsWith("hi")) || null;
    if(hv) u.voice = hv;
  } else if(lang === "mr") {
    u.lang   = "hi-IN"; u.rate = 0.72; u.pitch = 1.0; u.volume = 1.0;
    const hv = vList.find(v=>v.lang==="hi-IN") || null;
    if(hv) u.voice = hv;
  } else {
    u.lang   = "en-IN"; u.rate = 0.82; u.pitch = 1.0; u.volume = 1.0;
    const ev = vList.find(v=>v.lang==="en-IN") || vList.find(v=>v.lang.startsWith("en")) || null;
    if(ev) u.voice = ev;
  }
  return u;
}

// Speak pose instruction (Breath cue + Sacred Mantra) with perfect timing per pose
function speakMantra(text, breath="", delay=0) {
  if(voiceMuted || typeof window === "undefined" || !window.speechSynthesis) return;
  const doMantra = cfg.mantrasOn !== false && Boolean(text);
  const doBreath = cfg.breathOn  !== false && Boolean(breath);
  if(!doMantra && !doBreath) return;

  const sec = typeof getPhasePoseSeconds === "function" ? getPhasePoseSeconds() : (cfg.poseSeconds || 3);

  // Clear previous pose's queued speech so fast pose transitions don't backlog
  qClear();

  const dispatch = () => {
    if (sess.step === -1 || (!sess.active && !sess.paused)) return;
    const u = makePoseSpeechUtt(text, breath, sec, doBreath, doMantra);
    if (u) qSpeak(u);
  };
  if (delay > 0) {
    setTimeout(dispatch, delay);
  } else {
    dispatch();
  }
}

// Speak English text — queued
function speakText(text, delay=0) {
  if(voiceMuted || !window.speechSynthesis) return;
  setTimeout(()=>{ qSpeak(makeEnUtt(text)); }, delay);
}

// Get pranayama text in the right language from a step object OR plain string
function getPranaText(textOrObj) {
  if(typeof textOrObj === "string") return textOrObj;
  const lang = cfg.pranaLang || "en";
  if(lang === "hi") return textOrObj.hi || textOrObj.en;
  if(lang === "mr") return textOrObj.mr || textOrObj.hi || textOrObj.en;
  return textOrObj.en;
}

// Speak pranayama instruction in selected language — queued
function speakPrana(textOrObj, delay=0) {
  if(voiceMuted || !window.speechSynthesis) return;
  const text = getPranaText(textOrObj);
  setTimeout(()=>{ qSpeak(makePranaUtt(text)); }, delay);
}

/* ── Celebration Audio & Yogi Voice Appreciation Engine ──────── */
function playCelebrationChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    if (ctx.state === 'suspended') ctx.resume();
    const now = ctx.currentTime;
    
    // Harmonic resonant solfeggio chords (528Hz Love/Transformation + 660Hz + 792Hz + 1056Hz Octave)
    [528, 660, 792, 1056].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);
      
      const peak = 0.09 / (idx + 1);
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(peak, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.0 + idx * 0.25);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 2.5);
    });
  } catch(e) {
    console.warn("[Surya] AudioContext chime notice:", e);
  }
}

function formatSpokenDuration(ms, lang) {
  const totalSec = Math.round((ms || 0) / 1000);
  if (totalSec <= 0) {
    if (lang === "hi") return "कुछ ही सेकंड";
    if (lang === "mr") return "काही सेकंद";
    return "a few seconds";
  }
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  if (lang === "hi") {
    if (m > 0 && s > 0) return `${m} मिनट ${s} सेकंड`;
    if (m > 0) return `${m} मिनट`;
    return `${s} सेकंड`;
  }
  if (lang === "mr") {
    if (m > 0 && s > 0) return `${m} मिनिटे ${s} सेकंद`;
    if (m > 0) return `${m} मिनिटे`;
    return `${s} सेकंद`;
  }
  // English
  if (m > 0 && s > 0) return `${m} minute${m > 1 ? "s" : ""} and ${s} second${s > 1 ? "s" : ""}`;
  if (m > 0) return `${m} minute${m > 1 ? "s" : ""}`;
  return `${s} second${s > 1 ? "s" : ""}`;
}

function getAppreciationVoiceLang() {
  if (cfg.voiceAppreciationLang && cfg.voiceAppreciationLang !== "auto") {
    return cfg.voiceAppreciationLang;
  }
  if (cfg.pranaLang === "mr" || cfg.quoteLang === "mr") return "mr";
  if (cfg.pranaLang === "en" && cfg.quoteLang === "en") return "en";
  if (cfg.quoteLang === "hi" || cfg.pranaLang === "hi") return "hi";
  if (typeof hiVoice !== "undefined" && hiVoice && hiVoice.lang && hiVoice.lang.startsWith("hi")) return "hi";
  return "hi"; // Default warm Hindi voice appreciation
}

function makeAppreciationUtt(text, lang) {
  const u = new SpeechSynthesisUtterance(text);
  const vList = (window.speechSynthesis && speechSynthesis.getVoices()) || [];

  if (lang === "hi") {
    u.lang = "hi-IN";
    u.rate = 0.88;
    u.pitch = 1.0;
    u.volume = 1.0;
    const hv = vList.find(v => v.lang === "hi-IN" && v.name && v.name.includes("Google")) ||
               vList.find(v => v.lang === "hi-IN") ||
               vList.find(v => v.lang && v.lang.startsWith("hi")) ||
               hiVoice || null;
    if (hv) u.voice = hv;
  } else if (lang === "mr") {
    u.lang = "mr-IN";
    u.rate = 0.88;
    u.pitch = 1.0;
    u.volume = 1.0;
    const mv = vList.find(v => v.lang === "mr-IN" || (v.lang && v.lang.startsWith("mr"))) ||
               vList.find(v => v.lang === "hi-IN") ||
               hiVoice || null;
    if (mv) u.voice = mv;
  } else {
    u.lang = "en-IN";
    u.rate = 0.92;
    u.pitch = 1.02;
    u.volume = 1.0;
    const ev = vList.find(v => v.lang === "en-IN") ||
               vList.find(v => v.lang && v.lang.startsWith("en")) || null;
    if (ev) u.voice = ev;
  }
  return u;
}

function buildAppreciationChunks(lang) {
  const done = typeof todayDone === "function" ? todayDone() : 0;
  const poses = done * 12;
  const goal = typeof todayGoal === "function" ? todayGoal() : done;
  const tomorrowG = Math.min(goal + (cfg.dailyIncrease || 4), cfg.maxSets);

  const todayMs = (data.history[todayKey()] || {}).timeMs || 0;
  const durStr = formatSpokenDuration(todayMs, lang);

  const kcal = Math.round(todayCalories());
  const totalSets = data.totalAllTime || done;
  const streak = computeStreak();
  const progDay = data.programDay || 1;
  const name = (cfg.userName && cfg.userName.trim()) || (lang === "en" ? "Yogi" : "साधक");

  const weight = cfg.userWeight || 66;
  const waterTarget = Math.max(2.0, Math.min(3.5, weight * 0.035 + Math.min(0.75, done * 0.005))).toFixed(1);

  const chunks = [];

  if (lang === "hi") {
    chunks.push(`नमस्ते ${name} जी! हार्दिक बधाई और साधुवाद! आपने आज का सूर्य नमस्कार लक्ष्य सफलतापूर्वक पूरा कर लिया है!`);
    chunks.push(`आज आपने ${durStr} के अभ्यास में ${done} सेट्स और कुल ${poses} सूर्य नमस्कार मुद्राएं संपन्न की हैं, जिससे आपने लगभग ${kcal} सक्रिय कैलोरी बर्न की हैं!`);
    const streakText = streak > 1 ? `लगातार ${streak} दिनों का स्ट्रीक` : `1 दिन का स्ट्रीक`;
    chunks.push(`आपका ऑल-टाइम कुल अभ्यास अब ${totalSets} सेट्स हो चुका है। आपका साधना का ${streakText} है, और आज सूर्यसारथी का दिन ${progDay} है।`);
    chunks.push(`कल का आपका नया लक्ष्य ${tomorrowG} सेट्स का रहेगा, जो आज रात ठीक 12 बजे अनलॉक होगा।`);
    chunks.push(`शरीर की ताजगी और मांसपेशियों की रिकवरी के लिए आज ${waterTarget} लीटर पानी का लक्ष्य अवश्य पूरा करें। आपकी साधना सराहनीय है! ॐ सूर्याय नमः! जय श्री कृष्ण! गोविन्द! गोपाल!`);
  } else if (lang === "mr") {
    chunks.push(`नमस्ते ${name} जी! मनःपूर्वक अभिनंदन! आपण आजचे सूर्य नमस्काराचे ध्येय यशस्वीरित्या पूर्ण केले आहे!`);
    chunks.push(`आज आपण ${durStr} च्या सरावात ${done} सेट्स आणि ${poses} मुद्रा पूर्ण करून ${kcal} सक्रिय कॅलरी बर्न केल्या आहेत!`);
    const streakText = streak > 1 ? `${streak} दिवसांचा अखंड स्ट्रीक` : `1 दिवसाचा स्ट्रीक`;
    chunks.push(`आपला आजवरचा एकूण सराव आता ${totalSets} सेट्स झाला असून, ${streakText} चालू आहे. आज आपल्या प्रवासाचा दिवस ${progDay} आहे.`);
    chunks.push(`आपले उद्याचे नवीन ${tomorrowG} सेट्सचे ध्येय आज रात्री ठीक 12 वाजता अनलॉक होईल.`);
    chunks.push(`शरीराच्या पुनर्प्राप्तीसाठी आज ${waterTarget} लिटर पाण्याचे उद्दिष्ट नक्की पूर्ण करा. आपली साधना खरोखरच कौतुकास्पद आहे! ॐ सूर्याय नमः! जय श्री कृष्ण! गोविन्द! गोपाल!`);
  } else {
    chunks.push(`Namaste ${name}! Heartiest congratulations! You have successfully conquered today's Surya Namaskara target!`);
    chunks.push(`Today you performed ${done} sets, completing ${poses} sacred poses in ${durStr}, burning ${kcal} active calories!`);
    const streakText = streak > 1 ? `${streak} days continuous streak` : `1 day streak`;
    chunks.push(`Your all-time total practice has reached ${totalSets} sets, with a ${streakText} on Day ${progDay} of your journey.`);
    chunks.push(`Your next goal of ${tomorrowG} rounds will unlock tonight at 12 AM.`);
    chunks.push(`Please drink your target of ${waterTarget} liters of water today to stay hydrated and revitalize your body. Outstanding dedication and yogic power! Om Suryaya Namaha! Jay Shree Krishna! Govinda! Gopala!`);
  }

  return chunks;
}

function updateAppreciationUI(lang, isSpeaking) {
  const btn = document.getElementById("gac-listen-btn");
  const txt = document.getElementById("gac-listen-text");
  if (!btn || !txt) return;

  if (isSpeaking) {
    btn.classList.add("speaking");
    txt.textContent = lang === "hi" ? "आभार संदेश बोल रहे हैं... 🎙️" : (lang === "mr" ? "आभार संदेश चालू आहे... 🎙️" : "Speaking Appreciation... 🎙️");
  } else {
    btn.classList.remove("speaking");
    txt.textContent = lang === "hi" ? "आभार संदेश पुनः सुनें 🔊" : (lang === "mr" ? "आभार संदेश पुन्हा ऐका 🔊" : "Replay Appreciation 🔊");
  }
}

let _appreciationSafetyTimer = null;
function clearAppreciationSpeakingFlag() {
  window._appreciationSpeaking = false;
  if (_appreciationSafetyTimer) { clearTimeout(_appreciationSafetyTimer); _appreciationSafetyTimer = null; }
}

function speakGoalCelebrationAppreciation(langOverride) {
  if (voiceMuted && !langOverride) return;
  if (!window.speechSynthesis) return;
  if (cfg.goalAppreciationVoiceOn === false && !langOverride) return;

  // If user tapped directly, ensure voice is enabled
  if (langOverride && voiceMuted) {
    voiceMuted = false;
    const vb = document.getElementById("voice-btn");
    if (vb) vb.classList.remove("muted");
  }

  const lang = langOverride || getAppreciationVoiceLang();
  const chunks = buildAppreciationChunks(lang);

  clearAppreciationSpeakingFlag();
  window._appreciationSpeaking = true;
  try { acquireWakeLock(); } catch(e){}
  _appreciationSafetyTimer = setTimeout(() => {
    clearAppreciationSpeakingFlag();
    try { releaseWakeLock(); } catch(e){}
  }, 75000);

  qClear();
  playCelebrationChime();
  updateAppreciationUI(lang, true);

  setTimeout(() => {
    // Sacred Om
    if (lang === "en") {
      qSpeak(makeMantraUtt("Om"));
    } else {
      qSpeak(makeMantraUtt("ॐ"));
    }

    chunks.forEach((chunkText, idx) => {
      const utt = makeAppreciationUtt(chunkText, lang);
      if (idx === chunks.length - 1) {
        const onFinish = () => {
          updateAppreciationUI(lang, false);
          clearAppreciationSpeakingFlag();
          try { releaseWakeLock(); } catch(e){}
        };
        utt.onend = onFinish;
        utt.onerror = onFinish;
      }
      qSpeak(utt);
    });
  }, 400);
}
window.speakGoalCelebrationAppreciation = speakGoalCelebrationAppreciation;

function renderGoalAppreciationCard() {
  const card = document.getElementById("goal-appreciation-card");
  if (card) card.style.display = "none";
}
window.renderGoalAppreciationCard = renderGoalAppreciationCard;


/* ── Screen Wake Lock & Continuous Display Engine ───────────── */
let wakeLock = null;
let wakeLockHeartbeat = null;
let _keepAwakeVideoEl = null;
const _KEEP_AWAKE_MP4_DATA_URI = "data:video/mp4;base64,AAAAIGZ0eXBpc29tAAACAGlzb21pc28yYXZjMW1wNDEAAAMwbW9vdgAAAGxtdmhkAAAAAAAAAAAAAAAAAAAD6AAAB9AAAQAAAQAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAlt0cmFrAAAAXHRraGQAAAADAAAAAAAAAAAAAAABAAAAAAAAB9AAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAABAAAAAQAAAAAAAkZWR0cwAAABxlbHN0AAAAAAAAAAEAAAfQAAAAAAABAAAAAAHTbWRpYQAAACBtZGhkAAAAAAAAAAAAAAAAAABAAAAAgABVxAAAAAAALWhkbHIAAAAAAAAAAHZpZGUAAAAAAAAAAAAAAABWaWRlb0hhbmRsZXIAAAABfm1pbmYAAAAUdm1oZAAAAAEAAAAAAAAAAAAAACRkaW5mAAAAHGRyZWYAAAAAAAAAAQAAAAx1cmwgAAAAAQAAAT5zdGJsAAAAvnN0c2QAAAAAAAAAAQAAAK5hdmMxAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAABAAEABIAAAASAAAAAAAAAABFExhdmM2My4xLjEwMiBsaWJ4MjY0AAAAAAAAAAAAAAAAGP//AAAANGF2Y0MBZAAK/+EAF2dkAAqssj2AiAAAAwAIAAADABR4kTJAAQAGaOvDyyLA/fj4AAAAABBwYXNwAAAAAQAAAAEAAAAUYnRydAAAAAAAAAoIAAAAAAAAABhzdHRzAAAAAAAAAAEAAAACAABAAAAAABRzdHNzAAAAAAAAAAEAAAABAAAAHHN0c2MAAAAAAAAAAQAAAAEAAAACAAAAAQAAABxzdHN6AAAAAAAAAAAAAAACAAACdgAAAAwAAAAUc3RjbwAAAAAAAAABAAADYAAAAGF1ZHRhAAAAWW1ldGEAAAAAAAAAIWhkbHIAAAAAAAAAAG1kaXJhcHBsAAAAAAAAAAAAAAAALGlsc3QAAAAkqXRvbwAAABxkYXRhAAAAAQAAAABMYXZmNjMuMS4xMDIAAAAIZnJlZQAAAoptZGF0AAACYAYF//9c3EXpvebZSLeWLNgg2SPu73gyNjQgLSBjb3JlIDE2NSByMzIyMyAwNDgwY2IwIC0gSC4yNjQvTVBFRy00IEFWQyBjb2RlYyAtIENvcHlsZWZ0IDIwMDMtMjAyNSAtIGh0dHA6Ly93d3cudmlkZW9sYW4ub3JnL3gyNjQuaHRtbCAtIG9wdGlvbnM6IGNhYmFjPTEgcmVmPTMgZGVibG9jaz0xOjA6MCBhbmFseXNlPTB4MzoweDExMyBtZT1oZXggc3VibWU9NyBwc3k9MSBwc3lfcmQ9MS4wMDowLjAwIG1peGVkX3JlZj0xIG1lX3JhbmdlPTE2IGNocm9tYV9tZT0xIHRyZWxsaXM9MSA4eDhkY3Q9MSBjcW09MCBkZWFkem9uZT0yMSwxMSBmYXN0X3Bza2lwPTEgY2hyb21hX3FwX29mZnNldD0tMiB0aHJlYWRzPTEgbG9va2FoZWFkX3RocmVhZHM9MSBzbGljZWRfdGhyZWFkcz0wIG5yPTAgZGVjaW1hdGU9MSBpbnRlcmxhY2VkPTAgYmx1cmF5X2NvbXBhdD0wIGNvbnN0cmFpbmVkX2ludHJhPTAgYmZyYW1lcz0wIHdlaWdodHA9MiBrZXlpbnQ9MjUwIGtleWludF9taW49MSBzY2VuZWN1dD00MCBpbnRyYV9yZWZyZXNoPTAgcmM9Y3JmIG1idHJlZT0wIGNyZj0yMy4wIHFjb21wPTAuNjAgcXBtaW49MCBxcG1heD02OSBxcHN0ZXA9NCBpcF9yYXRpbz0xLjQwIGFxPTE6MS4wMACAAAAADmWIhAS//vet34FNwys9AAAACEGaOxBf//7w";

function ensureKeepAwakeVideoPlaying(enable) {
  try {
    if (typeof document === "undefined") return;
    if (!enable) {
      if (_keepAwakeVideoEl && !_keepAwakeVideoEl.paused) {
        _keepAwakeVideoEl.pause();
      }
      return;
    }
    if (!_keepAwakeVideoEl) {
      const v = document.createElement("video");
      v.setAttribute("playsinline", "");
      v.setAttribute("webkit-playsinline", "");
      v.muted = true;
      v.volume = 0;
      v.loop = true;
      v.src = _KEEP_AWAKE_MP4_DATA_URI;
      v.style.cssText = "position:fixed;width:1px;height:1px;opacity:0.001;pointer-events:none;bottom:0;left:0;z-index:-1;";
      if (document.body) document.body.appendChild(v);
      _keepAwakeVideoEl = v;
    }
    if (_keepAwakeVideoEl && _keepAwakeVideoEl.paused) {
      const p = _keepAwakeVideoEl.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    }
  } catch (e) {}
}

function shouldKeepScreenAwake() {
  // 1. Practice session actively progressing (not paused), or in break / between-set rest countdown
  if (typeof sess !== "undefined" && sess) {
    if (sess.active && !sess.paused) return true;
    if (sess.inBreak) return true;
  }
  if (typeof graceActive !== "undefined" && graceActive) return true;

  // 2. Break Overlay / Manache Shlok sanctuary active
  const breakOv = document.getElementById("break-ov");
  if (breakOv && breakOv.classList.contains("show")) return true;

  if (typeof window.ManacheShlokEngine !== "undefined" && 
      window.ManacheShlokEngine && 
      typeof window.ManacheShlokEngine.isPlaying === "function" && 
      window.ManacheShlokEngine.isPlaying()) {
    return true;
  }

  // 3. Daily Bhagavad Gita Shloka screen active at start
  const gitaModal = document.getElementById("gita-modal");
  if (gitaModal && (gitaModal.classList.contains("show") || (gitaModal.style && gitaModal.style.display === "flex"))) {
    return true;
  }

  // 4. Guided Pranayama Breathwork session or Recovery countdown active
  const pranaOv = document.getElementById("prana-ov");
  if ((typeof pranaState !== "undefined" && pranaState && pranaState.active) || 
      (pranaOv && pranaOv.classList.contains("show"))) {
    return true;
  }
  if (typeof restTimerInterval !== "undefined" && restTimerInterval !== null && restSecLeft > 0) {
    return true;
  }

  // 5. Post-goal Appreciation Voice, Recovery Modal, or Reel Generation/Playback active
  if (window._appreciationSpeaking) return true;
  if (window.speechSynthesis && window.speechSynthesis.speaking) return true;
  if (window.isGeneratingReel) return true;

  const recOv = document.getElementById("rec-ov");
  if (recOv && recOv.classList.contains("show")) return true;
  const reelSocial = document.getElementById("reel-social-modal");
  if (reelSocial && reelSocial.classList.contains("show")) return true;
  if (document.getElementById("reel-download-modal")) return true;

  return false;
}
window.shouldKeepScreenAwake = shouldKeepScreenAwake;

async function acquireWakeLock() {
  ensureKeepAwakeVideoPlaying(true);

  if ('wakeLock' in navigator) {
    try {
      if (wakeLock === null || wakeLock.released) {
        wakeLock = await navigator.wakeLock.request('screen');
        wakeLock.addEventListener('release', () => {
          wakeLock = null;
          // Auto re-acquire quickly if app is visible and session / appreciation / shloka is still active
          if (document.visibilityState === 'visible' && shouldKeepScreenAwake()) {
            setTimeout(() => { acquireWakeLock(); }, 50);
          } else if (!shouldKeepScreenAwake()) {
            ensureKeepAwakeVideoPlaying(false);
          }
        });
        console.log('[Surya] Screen Wake Lock successfully acquired (practice/break/shloka).');
        if (typeof setStatus === 'function') setStatus('Screen will stay on during practice & breaks');
      }
    } catch(e) {
      console.warn('[Surya] Screen Wake lock request denied/error:', e.message);
    }
  }

  // Fast watchdog heartbeat (3s): keeps both navigator.wakeLock and silent NoSleep fallback alive
  if (!wakeLockHeartbeat) {
    wakeLockHeartbeat = setInterval(() => {
      if (document.visibilityState === 'visible' && shouldKeepScreenAwake()) {
        ensureKeepAwakeVideoPlaying(true);
        if ('wakeLock' in navigator && (!wakeLock || wakeLock.released)) {
          acquireWakeLock();
        }
      } else if (!shouldKeepScreenAwake() && (!wakeLock || wakeLock.released)) {
        ensureKeepAwakeVideoPlaying(false);
      }
    }, 3000);
  }
}
window.acquireWakeLock = acquireWakeLock;

async function releaseWakeLock() {
  // Never release if active sets, break, Manache Shlok, Gita Shloka, Appreciation voice, Rest countdown, or Pranayama needs screen
  if (shouldKeepScreenAwake()) {
    console.log('[Surya] releaseWakeLock deferred: screen still needed for ongoing activity/voice.');
    ensureKeepAwakeVideoPlaying(true);
    return;
  }
  ensureKeepAwakeVideoPlaying(false);
  if (wakeLock) {
    try { await wakeLock.release(); } catch(e) {}
    wakeLock = null;
    console.log('[Surya] Screen Wake Lock safely released.');
  }
}
window.releaseWakeLock = releaseWakeLock;

// Re-acquire wake lock immediately on focus/touch gestures if an active session lost lock silently
if (typeof window !== "undefined") {
  const _reassertWakeLockOnEvent = () => {
    if (document.visibilityState === 'visible' && shouldKeepScreenAwake()) {
      ensureKeepAwakeVideoPlaying(true);
      if (!wakeLock || wakeLock.released) acquireWakeLock();
    }
  };
  window.addEventListener("focus", _reassertWakeLockOnEvent, { passive: true });
  window.addEventListener("pageshow", _reassertWakeLockOnEvent, { passive: true });
  document.addEventListener("pointerdown", _reassertWakeLockOnEvent, { passive: true });
}

// Re-acquire when app comes back to foreground (OS auto-releases on hide)
// visibilitychange handled in unified handler below

/* ── DND Banner ──────────────────────────────────────────────── */
function showDndBanner() {
  const b = document.getElementById('dnd-banner');
  if (b) b.classList.add('show');
}
function hideDndBanner() {
  const b = document.getElementById('dnd-banner');
  if (b) b.classList.remove('show');
}
document.addEventListener('DOMContentLoaded', () => {
  const dismissBtn = document.getElementById('dnd-dismiss');
  if (dismissBtn) dismissBtn.addEventListener('click', () => hideDndBanner());
});

/* ── Adaptive Pace Engine & Auto Phase Speed ─────────────────── */
function getPhasePoseSeconds() {
  if (typeof cfg !== "undefined" && cfg.autoPaceMode !== false) {
    const done = typeof todayDone === "function" ? todayDone() : 0;
    const goal = typeof todayGoal === "function" ? todayGoal() : 12;
    const pct = goal > 0 ? (done / goal) : 0;

    if (pct < 0.33) {
      return 2.5; // Phase 1: Cardio Surge (first 33% of sets)
    } else if (pct < 0.75) {
      return 4.0; // Phase 2: Endurance Surge (33% to 75% of sets)
    } else {
      return 2.2; // Phase 3: Mindful Burnout (final 25% of sets)
    }
  }
  return (typeof cfg !== "undefined" && cfg.poseSeconds) ? cfg.poseSeconds : 3.0;
}

function updatePhaseBadgeUI() {
  const badge = document.getElementById("phase-badge");
  if (!badge) return;

  if (typeof cfg !== "undefined" && cfg.autoPaceMode !== false && typeof sess !== "undefined" && sess.active && !sess.paused) {
    const done = typeof todayDone === "function" ? todayDone() : 0;
    const goal = typeof todayGoal === "function" ? todayGoal() : 12;
    const pct = goal > 0 ? (done / goal) : 0;

    let text = "";
    let color = "";
    if (pct < 0.33) {
      text = "⚡ Phase 1: Cardio Surge (2.5s)";
      color = "#06B6D4";
    } else if (pct < 0.75) {
      text = "🔥 Phase 2: Endurance Surge (4.0s)";
      color = "#F59E0B";
    } else {
      text = "🧘 Phase 3: Mindful Burnout (2.2s)";
      color = "#10B981";
    }

    badge.textContent = text;
    badge.style.borderColor = color;
    badge.style.color = color;
    badge.style.boxShadow = `0 0 14px ${color}66`;
    badge.style.display = "inline-flex";
  } else {
    badge.style.display = "none";
  }
}

/* ── Pose countdown timer ────────────────────────────────────── */
function startPoseTimer() {
  clearPoseTimer();
  if(!cfg.autoOn) return;
  poseTimerStart = Date.now();   // always fresh — pace change fix
  poseElapsed    = 0;
  document.getElementById("tbar-wrap").style.display="block";
  const sec = getPhasePoseSeconds();
  const dur = sec * 1000;
  updatePhaseBadgeUI();
  function tick() {
    if(!sess.active||sess.paused) return;
    poseElapsed = Date.now() - poseTimerStart;
    const frac  = Math.min(1, poseElapsed / dur);
    document.getElementById("tbar").style.width=(100-frac*100)+"%";
    if(frac>=1){ poseElapsed=0; advanceStep(); return; }
    poseRafHandle = requestAnimationFrame(tick);
  }
  poseRafHandle = requestAnimationFrame(tick);
}
function clearPoseTimer() {
  if(poseRafHandle){ cancelAnimationFrame(poseRafHandle); poseRafHandle=null; }
  poseElapsed=0;
  const tb=document.getElementById("tbar");
  if(tb) tb.style.width="100%";
  updatePhaseBadgeUI();
}

/* ── Session stopwatch (goal timer) ─────────────────────────── */
function startClock() {
  stopClock();
  function tick() {
    if(!sess.active||sess.paused) return;
    updateClockDisplay();
    clockRaf = requestAnimationFrame(tick);
  }
  clockRaf = requestAnimationFrame(tick);
}
function stopClock() {
  if(clockRaf){ cancelAnimationFrame(clockRaf); clockRaf=null; }
}
function sessionElapsedMs() {
  if(!sess.sessionStart) return 0;
  const running = sess.active&&!sess.paused ? Date.now()-sess.sessionStart-sess.sessionPaused : 0;
  return running;
}
function updateClockDisplay() {
  const clk=document.getElementById("session-clock");
  const lbl=document.getElementById("main-label");
  if(!clk) return;
  if(sess.active && !sess.paused) {
    clk.textContent = fmtTime(sessionElapsedMs());
  } else if(sess.paused) {
    clk.textContent = fmtTime(sessionElapsedMs());
  } else {
    clk.textContent = "";
  }
}


window.startFreshPracticeSession = startFreshPracticeSession;
window.handleMainBtn = handleMainBtn;
window.advanceStep = advanceStep;
window.completeSet = completeSet;
window.resetSession = resetSession;

function startFreshPracticeSession() {
  console.log("[Surya] startFreshPracticeSession triggered!");
  if (window.ManacheShlokEngine && window.ManacheShlokEngine.unlockAudio) {
    window.ManacheShlokEngine.unlockAudio();
  }
  if (cfg.manacheShlokOn !== false && window.ManacheShlokEngine) {
    window.ManacheShlokEngine.stop();
  }
  sess.active=true; sess.paused=false; sess.step=0;
  sess.sessionStart=Date.now(); sess.sessionPaused=0; sess.pauseAt=0;
  poseElapsed=0;

  try { speakMantra(STEPS[0].mantraD, STEPS[0].breath); } catch(e){ console.warn("Mantra speech:", e); }
  try { startPoseTimer(); } catch(e){ console.error("Pose timer error:", e); }
  try { startClock(); } catch(e){ console.error("Clock error:", e); }
  try { vib(20); } catch(e){}
  try { acquireWakeLock(); } catch(e){}
  try { showDndBanner(); } catch(e){}

  const lbl = document.getElementById("main-label");
  if (lbl) lbl.textContent = "⏸ Pause";

  try { render(); } catch(e){ console.error("Render error:", e); }
  console.log("[Surya] Practice running: pose", sess.step, "active:", sess.active);
}

/* ── Session logic ───────────────────────────────────────────── */
let _lastMainBtnClick = 0;
function handleMainBtn(e) {
  if (e && typeof e.preventDefault === "function") e.preventDefault();
  const now = Date.now();
  if (now - _lastMainBtnClick < 350) {
    console.log("[Surya] Ignored double click within 350ms");
    return;
  }
  _lastMainBtnClick = now;

  if(!sess.active) {
    const done = todayDone(), goal = todayGoal();
    const isGoalLocked = done >= goal && goal > 0;
    if(isGoalLocked) {
      vib(30);
      const tomorrowG = Math.min(goal + (cfg.dailyIncrease || 4), cfg.maxSets);
      const lang = cfg.pranaLang || "en";
      const msg = lang === "hi"
        ? "🎯 आज का सूर्य नमस्कार लक्ष्य पूरा हो गया है (" + done + "/" + goal + " सेट्स)!\n\n🔒 आज का अभ्यास पूरा होकर लॉक हो गया है। नया लक्ष्य (" + tomorrowG + " सेट्स) आज रात 12:00 बजे अनलॉक होगा।"
        : lang === "mr"
        ? "🎯 आजचे सूर्य नमस्कार ध्येय पूर्ण झाले आहे (" + done + "/" + goal + " सेट्स)!\n\n🔒 आजचा सराव पूर्ण होऊन लॉक झाला आहे. नवीन ध्येय (" + tomorrowG + " सेट्स) आज रात्री 12:00 वाजता अनलॉक होईल."
        : "🎯 Today's Surya Namaskara target complete (" + done + "/" + goal + " sets)!\n\n🔒 Practice is locked for today. Next target (" + tomorrowG + " sets) unlocks tonight at 12:00 AM Midnight.";
      alert(msg);
      return;
    }

    // Unlock Speech Synthesis immediately on click gesture to prevent mobile browser silent muting
    if (window.speechSynthesis) {
      try {
        window.speechSynthesis.resume();
        const unlockUtterance = new SpeechSynthesisUtterance(" ");
        unlockUtterance.volume = 0.01;
        window.speechSynthesis.speak(unlockUtterance);
      } catch(e){}
    }

    // Immediately acquire screen wake lock on user start tap gesture
    // Ensures screen stays on during Shloka recitation, meaning reading, and workout sets
    try { acquireWakeLock(); } catch(e){}

    const lockOv = document.getElementById("app-lock-ov");
    if (lockOv) lockOv.classList.remove("show");

    // Open Daily Bhagavad Gita Shloka Screen while starting sets!
    console.log("[Surya] Opening Gita Shloka screen before starting sets...");
    if (typeof showGitaQuoteModal === "function") {
      showGitaQuoteModal(true);
    } else {
      startFreshPracticeSession();
    }
    return;
  }
  if(!sess.paused) {
    // Pause
    sess.paused=true; sess.pauseAt=Date.now();
    clearPoseTimer(); stopClock();
    releaseWakeLock();
    document.getElementById("main-label").textContent="▶ Resume";
  } else {
    // Resume
    sess.paused=false;
    sess.sessionPaused += Date.now()-sess.pauseAt;
    poseTimerStart = Date.now(); // reset pose timer on resume
    startPoseTimer(); startClock();
    acquireWakeLock();
    document.getElementById("main-label").textContent="⏸ Pause";
  }
}

function advanceStep() {
  clearPoseTimer();
  if(!sess.active) return;
  const next=sess.step+1;
  if(next>=12){ completeSet(); return; }
  sess.step=next;

  // Auto-capture key exercise movement for reel marketing video
  if (!sess.capturedMovements) sess.capturedMovements = [];
  if (STEPS[next]) {
    sess.capturedMovements.push({
      stepIndex: next,
      poseName: STEPS[next].pose,
      mantra: STEPS[next].mantraD,
      breath: STEPS[next].breath,
      timestamp: Date.now()
    });
  }

  speakMantra(STEPS[next].mantraD, STEPS[next].breath);
  startPoseTimer(); render();

  // Smooth entrance pop animation for newly transitioned pose
  const animContainer = document.getElementById("r-pose-anim");
  if (animContainer && cfg.poseAnimOn !== false) {
    animContainer.classList.remove("pose-enter");
    void animContainer.offsetWidth; // trigger reflow
    animContainer.classList.add("pose-enter");
  }
}

function completeSet() {
  vib([30,30,60]);
  const today=todayKey();
  const _g = todayGoal();
  if(!data.history[today]) data.history[today]={ sets:0, timeMs:0, goal:_g };
  data.history[today].sets += 1;
  data.history[today].goal = _g;
  data.lastGoal = _g;
  data.totalAllTime += 1;
  sess.breakAcc += 1;

  const done=todayDone(), goal=todayGoal();

  // ── Goal reached: Lock today's goal immediately ───────────
  if(done >= goal) {
    data.lastCompletedGoal = goal;
    if (!data.goalCompletedAt || data.goalCompletedDate !== today) {
      data.goalCompletedAt = Date.now();
      data.goalCompletedDate = today;
    }
    saveAll();
    finishSession(true);
    return;
  }

  // Speak Om briefly, then Grace period speaks Krishna's name, next set count, and countdown seconds
  setTimeout(()=>{
    qClear();
    qSpeak(makeMantraUtt("ॐ"));
  }, 100);

  saveAll();

  // ── Lifetime milestone: every 1000 sets (1000, 2000, 3000...) ──────────────
  if (data.totalAllTime > 0 && data.totalAllTime % 1000 === 0) {
    const mCount = data.totalAllTime;
    setTimeout(() => {
      const name = cfg.userName || "Vaibhav";
      const today = todayKey();
      const tMs = (data.history && data.history[today]) ? (data.history[today].timeMs || 0) : 0;
      const pMs = ((data.history && data.history[today]) ? (data.history[today].pranaMs || 0) : 0) +
        ((typeof pranaState !== "undefined" && pranaState.active && typeof pranaElapsedTotalMs === "function") ? pranaElapsedTotalMs() : 0);
      const pMins = pMs > 0 ? Math.round(pMs / 60000) : 0;
      const tGoal = todayGoal();
      const nextGoal = done >= tGoal ? Math.min(tGoal + (cfg.dailyIncrease || 4), cfg.maxSets || 108) : tGoal;
      speakText("Congratulations " + name + "! Incredible milestone achieved: " + mCount + " total Surya Namaskara completed!");
      autoGenerateWorkoutReel({
        type: "lifetime_milestone",
        todaySets: done,
        todayGoal: tGoal,
        nextGoal: nextGoal,
        totalSets: mCount,
        streakDays: computeStreak(),
        calories: Math.round(todayCalories()),
        durationMs: tMs,
        pranaMs: pMs,
        pranaMinutes: pMins,
        name: name
      });
    }, 1500);
  }

  // ── Recovery milestone: every 400 sets ──────────────────────
  const RECOVERY_EVERY = 400;
  const lastRecov = data.lastRecoveryAt || 0;
  if(data.totalAllTime > 0 &&
     data.totalAllTime % RECOVERY_EVERY === 0 &&
     data.totalAllTime !== lastRecov) {
    data.lastRecoveryAt = data.totalAllTime;
    saveAll();
    finishSession(false);
    setTimeout(()=>showRecovery(data.totalAllTime), 400);
    return;
  }

  // Break reminder (every N sets within session)
  if(sess.breakAcc>0 && sess.breakAcc%cfg.breakEvery===0) {
    sess.inBreak = true;
    finishSession(false);
    acquireWakeLock(); // Screen must remain awake during break and Manache Shlok recitation
    setTimeout(()=>showBreak(done), 400);
    return;
  }

  // Grace period before next set
  sess.step=0;
  startGrace();
}

/* ── Sacred Krishna Names for Rest & Meditation ──────────────── */
const KRISHNA_NAMES = [
  { devanagari: "श्री कृष्णाय नमः",    en: "Shree Krishnaya Namaha" },
  { devanagari: "श्री गोविन्दाय नमः",  en: "Shree Govindaya Namaha" },
  { devanagari: "श्री केशवाय नमः",    en: "Shree Keshavaya Namaha" },
  { devanagari: "श्री माधवाय नमः",    en: "Shree Madhavaya Namaha" },
  { devanagari: "श्री दामोदराय नमः",  en: "Shree Damodaraya Namaha" },
  { devanagari: "श्री वासुदेवाय नमः",  en: "Shree Vasudevaya Namaha" },
  { devanagari: "श्री नारायणाय नमः",  en: "Shree Narayanaya Namaha" },
  { devanagari: "श्री अच्युताय नमः",  en: "Shree Achyutaya Namaha" },
  { devanagari: "श्री अनन्ताय नमः",   en: "Shree Anantaya Namaha" },
  { devanagari: "श्री मधुसूदनाय नमः",  en: "Shree Madhusudanaya Namaha" },
  { devanagari: "श्री त्रिविक्रमाय नमः", en: "Shree Trivikramaya Namaha" },
  { devanagari: "श्री वामनाय नमः",    en: "Shree Vamanaya Namaha" },
  { devanagari: "श्री श्रीधराय नमः",   en: "Shree Shridharaya Namaha" },
  { devanagari: "श्री हृषीकेशाय नमः",  en: "Shree Hrishikeshaya Namaha" },
  { devanagari: "श्री पद्मनाभाय नमः",  en: "Shree Padmanabhaya Namaha" },
  { devanagari: "श्री संकर्षणाय नमः",  en: "Shree Sankarshanaya Namaha" },
  { devanagari: "श्री प्रद्युम्नाय नमः", en: "Shree Pradyumnaya Namaha" },
  { devanagari: "श्री अनिरुद्धाय नमः", en: "Shree Aniruddhaya Namaha" },
  { devanagari: "श्री पुरुषोत्तमाय नमः", en: "Shree Purushottamaya Namaha" },
  { devanagari: "श्री अधोक्षजाय नमः",  en: "Shree Adhokshajaya Namaha" },
  { devanagari: "श्री नृसिंहाय नमः",  en: "Shree Narasimhaya Namaha" },
  { devanagari: "श्री जनार्दनाय नमः",  en: "Shree Janardanaya Namaha" },
  { devanagari: "श्री उपेन्द्राय नमः",  en: "Shree Upendraya Namaha" },
  { devanagari: "श्री हरये नमः",      en: "Shree Haraye Namaha" }
];
let krishnaNameIdx = 0;
function getNextKrishnaName() {
  const item = KRISHNA_NAMES[krishnaNameIdx % KRISHNA_NAMES.length];
  krishnaNameIdx++;
  return item;
}

function makeKrishnaUtt(itemOrText, customRate) {
  const vList = (typeof window !== "undefined" && window.speechSynthesis) ? speechSynthesis.getVoices() : [];
  const lang = (cfg.voiceAppreciationLang && cfg.voiceAppreciationLang !== "auto") 
    ? cfg.voiceAppreciationLang 
    : (cfg.quoteLang || cfg.pranaLang || "hi");

  const isIndic = lang === "hi" || lang === "mr" || lang === "sa";
  let text = "";
  if (typeof itemOrText === "object" && itemOrText) {
    text = isIndic ? itemOrText.devanagari : (itemOrText.en || itemOrText.devanagari);
  } else {
    text = String(itemOrText || "श्री कृष्णाय नमः");
  }

  const u = new SpeechSynthesisUtterance(text);
  if (isIndic) {
    u.lang = (lang === "mr") ? "mr-IN" : "hi-IN";
    const iv = (lang === "mr" ? (vList.find(v => v.lang.startsWith("mr")) || vList.find(v => v.lang.startsWith("hi"))) : null) ||
               vList.find(v => v.lang === "hi-IN" && v.localService) ||
               vList.find(v => v.lang === "hi-IN") ||
               vList.find(v => v.lang.startsWith("hi")) ||
               hiVoice;
    if (iv) u.voice = iv;
    u.rate = customRate || 0.95;
  } else {
    u.lang = "en-IN";
    const ev = vList.find(v => v.lang === "en-IN") ||
               vList.find(v => v.lang.startsWith("en")) || breathVoice;
    if (ev) u.voice = ev;
    u.rate = customRate || 0.96;
  }
  u.pitch = 1.0;
  u.volume = 1.0;
  return u;
}

/* ── Grace countdown between rounds ─────────────────────────── */
let graceRaf           = null;
let graceStart         = 0;
let graceActive        = false;
let graceCountdownSaid = false;

function startGrace() {
  clearGrace();
  graceActive = true;
  graceStart  = Date.now();
  graceCountdownSaid = false;
  const durSec = cfg.graceSeconds || 10;
  const dur    = durSec * 1000;

  const kName = getNextKrishnaName();
  const lang = (cfg.voiceAppreciationLang && cfg.voiceAppreciationLang !== "auto") 
    ? cfg.voiceAppreciationLang 
    : (cfg.quoteLang || cfg.pranaLang || "hi");

  const doneCount = (typeof todayDone === "function") ? todayDone() : (sess.done || 0);
  const nextRound = doneCount + 1;

  // Update rest label to display Lord Krishna's name with sacred lotus and next round number
  const lbl = document.querySelector(".grace-label");
  if (lbl) {
    lbl.innerHTML = `🪷 <strong>${kName.devanagari}</strong> · REST — Round ${nextRound} in`;
  }

  // 🦚 Speak Lord Krishna's sacred name with "श्री ... नमः", then next round cue, then timed countdown!
  const speechRate = (durSec <= 5) ? 1.15 : 1.0;
  setTimeout(() => {
    if (!graceActive || voiceMuted || !window.speechSynthesis) return;

    let chantText = "";
    let nextRoundCue = "";

    if (lang === "mr") {
      chantText = kName.devanagari;
      nextRoundCue = (durSec <= 5) 
        ? `फेरी ${nextRound}` 
        : `पुढची फेरी ${nextRound}, ${durSec} सेकंदात सुरू होत आहे।`;
    } else if (lang === "hi") {
      chantText = kName.devanagari;
      nextRoundCue = (durSec <= 5) 
        ? `राउंड ${nextRound}` 
        : `अगला राउंड ${nextRound}, ${durSec} सेकंड में शुरू हो रहा है।`;
    } else {
      chantText = kName.en;
      nextRoundCue = (durSec <= 5) 
        ? `Round ${nextRound}` 
        : `Next round ${nextRound} starts in ${durSec} seconds.`;
    }

    qClear();
    qSpeak(makeKrishnaUtt(chantText, speechRate * 0.95));
    qSpeak(makeKrishnaUtt(nextRoundCue, speechRate));
  }, 400);

  const el = document.getElementById("grace-bar");
  const wt = document.getElementById("grace-wrap");
  const ct = document.getElementById("grace-count");
  if(wt) wt.style.display = "flex";

  function tick() {
    if(!graceActive) return;
    const elapsed = Date.now() - graceStart;
    const frac    = Math.min(1, elapsed / dur);
    const secsLeft = Math.ceil((dur - elapsed) / 1000);
    if(el) el.style.width = (frac * 100) + "%";
    if(ct) ct.textContent = secsLeft > 0 ? secsLeft : "";

    // 🔔 Speak countdown numbers as next round approaches
    const cdThreshold = (durSec <= 5) ? 3 : 5;
    if (secsLeft === cdThreshold && !graceCountdownSaid && dur >= 3000) {
      graceCountdownSaid = true;
      if (!voiceMuted && window.speechSynthesis) {
        let cdText = "";
        if (cdThreshold === 3) {
          cdText = (lang === "mr") ? "तीन... दोन... एक" : (lang === "hi") ? "तीन... दो... एक" : "Three, two, one";
        } else {
          cdText = (lang === "mr") ? "पाच... चार... तीन... दोन... एक" : (lang === "hi") ? "पांच... चार... तीन... दो... एक" : "Five, four, three, two, one";
        }
        const cdUtt = makeKrishnaUtt(cdText, speechRate * 1.05);
        qSpeak(cdUtt);
      }
    }

    if(frac >= 1) {
      clearGrace();
      beginNextSet();
      return;
    }
    graceRaf = requestAnimationFrame(tick);
  }
  graceRaf = requestAnimationFrame(tick);
}

function clearGrace() {
  if(graceRaf){ cancelAnimationFrame(graceRaf); graceRaf = null; }
  graceActive = false;
  graceCountdownSaid = false;
  const wt = document.getElementById("grace-wrap");
  if(wt) wt.style.display = "none";
  const lbl = document.querySelector(".grace-label");
  if (lbl) lbl.innerHTML = "🕐 REST — Next round starting in";
}

function beginNextSet() {
  if(!sess.active) return;
  poseElapsed = 0;
  speakMantra(STEPS[0].mantraD, STEPS[0].breath);
  startPoseTimer();
  render();
}

let restTimerInterval = null;
let restSecLeft = 0;

function startPranaRestTransition(durationSec) {
  if (restTimerInterval) clearInterval(restTimerInterval);
  restSecLeft = durationSec || 60;

  const banner = document.getElementById("rest-prana-banner");
  if (!banner) return;

  banner.style.display = "block";
  updateRestBannerUI(restSecLeft);

  restTimerInterval = setInterval(() => {
    restSecLeft--;
    if (restSecLeft <= 0) {
      clearInterval(restTimerInterval);
      restTimerInterval = null;
      banner.style.display = "none";
      speakText("Rest complete. Starting Pranayama practice now.");
      setTimeout(() => showPranayama(), 1200);
      return;
    }
    updateRestBannerUI(restSecLeft);
  }, 1000);
}

function updateRestBannerUI(secLeft) {
  const banner = document.getElementById("rest-prana-banner");
  if (!banner) return;
  banner.innerHTML = `
    <div style="background:linear-gradient(135deg,rgba(29,184,127,0.2),rgba(255,215,0,0.15));border:1.5px solid var(--acc);border-radius:14px;padding:12px 14px;display:flex;justify-content:space-between;align-items:center;">
      <div>
        <div style="font-size:13px;font-weight:900;color:var(--acc-lt);">🎉 Target Complete! ⏳ Rest &amp; Recover (${secLeft}s left)</div>
        <div style="font-size:10px;color:var(--txt2);">Take 1 minute rest before starting Pranayama.</div>
      </div>
      <button onclick="manualStartPranayamaNow()" style="background:var(--acc);color:#06231A;border:none;border-radius:10px;padding:7px 12px;font-size:12px;font-weight:800;cursor:pointer;white-space:nowrap;">
        🧘 Start Pranayama Now
      </button>
    </div>
  `;
}

function manualStartPranayamaNow() {
  if (restTimerInterval) {
    clearInterval(restTimerInterval);
    restTimerInterval = null;
  }
  const banner = document.getElementById("rest-prana-banner");
  if (banner) banner.style.display = "none";
  showPranayama();
}

function finishSession(goalDone) {
  stopClock();
  clearPoseTimer();
  // Save today's session time
  const elapsed = sessionElapsedMs();
  const today=todayKey();
  if(!data.history[today]) data.history[today]={ sets:0, timeMs:0 };
  data.history[today].timeMs = (data.history[today].timeMs||0) + elapsed;
  data.totalTimeMs = (data.totalTimeMs||0) + elapsed;
  saveAll();

  clearGrace();
  sess.active=false; sess.step=-1;
  if (goalDone) {
    // Keep wake lock active while celebratory appreciation voice + 60s rest countdown play
    window._appreciationSpeaking = true;
    try { acquireWakeLock(); } catch(e){}
  } else {
    releaseWakeLock();
  }
  hideDndBanner();
  document.getElementById("main-label").textContent="▶ Start";

  if(goalDone) {
    data.lastCompletedGoal = todayGoal();
    if (!data.goalCompletedAt || data.goalCompletedDate !== todayKey()) {
      data.goalCompletedAt = Date.now();
      data.goalCompletedDate = todayKey();
    }
    saveAll();
    updateDietPlanButtonLockUI();
    // Auto-hide card after 10 minutes
    setTimeout(() => {
      updateDietPlanButtonLockUI();
    }, 10 * 60 * 1000 + 300);

    const todaySets  = todayDone();
    const totalSets  = data.totalAllTime;
    const name = cfg.userName || "Vaibhav";
    const streak = computeStreak();

    let streakMsg = "";
    const isStreakMilestone = [7, 14, 21, 30, 50, 100].includes(streak);
    if (streak === 7) {
      streakMsg = " Outstanding dedication! 7 days continuous Surya Namaskara streak completed! Keep glowing!";
    } else if (streak === 14) {
      streakMsg = " Incredible focus! 14 days continuous Surya Namaskara streak achieved! You are building true discipline!";
    } else if (streak === 21) {
      streakMsg = " Phenomenal achievement! 21 days continuous Surya Namaskara habit formed! You are transformed!";
    } else if (streak === 30) {
      streakMsg = " Extraordinary commitment! 30 days continuous Surya Namaskara streak! You are a true Yogi!";
    }

    // Deliver comprehensive celebratory Yogi Appreciation speech with calories, time, sets, poses, streak & total
    setTimeout(() => {
      speakGoalCelebrationAppreciation();
    }, 600);

    // Note: Reel auto-generation deferred until user completes & closes Pranayama/Dhyana session!

    if(cfg.pranayamaAuto !== false) {
      setTimeout(()=>startPranaRestTransition(60), 3000);
    } else if (cfg.autoShowDietPostGoal !== false) {
      setTimeout(()=>showDietModal(), 2500);
    }
  }
  render(); updateClockDisplay();
}

function resetSession() {
  vib(15);
  qClear(); clearGrace(); clearAppreciationSpeakingFlag();
  // Save whatever time was accumulated before reset
  if(sess.active && sess.sessionStart) {
    const elapsed = sessionElapsedMs();
    const today=todayKey();
    if(!data.history[today]) data.history[today]={ sets:0, timeMs:0 };
    data.history[today].timeMs = (data.history[today].timeMs||0) + elapsed;
    data.totalTimeMs = (data.totalTimeMs||0) + elapsed;
    saveAll();
  }
  clearPoseTimer(); stopClock();
  sess.inBreak = false;
  releaseWakeLock();
  hideDndBanner();
  sess.active=false; sess.paused=false; sess.step=-1;
  sess.sessionStart=0; sess.sessionPaused=0;
  document.getElementById("main-label").textContent="▶ Start";
  document.getElementById("tbar-wrap").style.display="none";
  render(); updateClockDisplay();
}

/* ── Break overlay (Manache Shlok Sanctuary & Mindful Rest) ────── */
function showBreak(n) {
  sess.inBreak = true;
  acquireWakeLock(); // Screen must stay awake during sacred break

  const breakNum = (data.manacheBreakCount || 0) + 1;
  data.manacheBreakCount = breakNum;
  saveAll();

  const breakOv = document.getElementById("break-ov");
  if(breakOv) breakOv.classList.add("show");

  const breakNEl = document.getElementById("break-n");
  if(breakNEl) breakNEl.textContent = n;

  if (cfg.manacheShlokOn !== false && window.ManacheShlokEngine) {
    // Alternates between Lata Mangeshkar (Break 1, 3, 5...) and Suresh Wadkar (Break 2, 4, 6...)
    // Automatically starts/continues next sets upon completion!
    window.ManacheShlokEngine.playBreakShloka({
      breakNumber: breakNum,
      setsDone: n,
      onComplete: function() {
        console.log("[Surya] Manache Shlok complete! Auto-continuing practice sets...");
        continueAfterBreak();
      }
    });
  } else {
    speakText("Take rest. " + n + " sets complete. Lie in Savasana.");
  }
}

function continueAfterBreak() {
  sess.inBreak = false;
  if (window.ManacheShlokEngine) {
    window.ManacheShlokEngine.stop();
  }
  const breakOv = document.getElementById("break-ov");
  if(breakOv) breakOv.classList.remove("show");

  console.log("[Surya] Resuming next sets automatically after break!");
  sess.step = 0;
  startFreshPracticeSession();
}
window.continueAfterBreak = continueAfterBreak;

window.playManacheShlokSample = function(singer) {
  if (window.ManacheShlokEngine) {
    window.ManacheShlokEngine.playSample(singer);
  } else {
    console.warn("[Surya] ManacheShlokEngine not yet ready");
  }
};

const breakOk = document.getElementById("break-ok");
if(breakOk) breakOk.addEventListener("click", () => {
  continueAfterBreak();
});

function showRecovery(total) {
  vib([60,40,60,40,120]);
  speakText(
    "Congratulations! You have completed " + total + " Surya Namaskaras. " +
    "This is a major milestone. Take a full recovery day tomorrow. " +
    "Rest, hydrate, and let your body absorb the practice. Om Shanti."
  );
  document.getElementById("rec-total").textContent = total;
  // compute next milestone
  const RECOVERY_EVERY = 400;
  document.getElementById("rec-next").textContent = total + RECOVERY_EVERY;
  document.getElementById("rec-ov").classList.add("show");
}

const recOk = document.getElementById("rec-ok");
if(recOk) recOk.addEventListener("click",()=>{
  const recOv = document.getElementById("rec-ov");
  if(recOv) recOv.classList.remove("show");
  sess.active=false; sess.step=-1;
  const mainLbl = document.getElementById("main-label");
  if(mainLbl) mainLbl.textContent="▶ Start";
  sess.sessionStart=0; sess.sessionPaused=0;
  render(); updateClockDisplay();
});

/* ── Render ──────────────────────────────────────────────────── */
function render() {
  const done=todayDone(), goal=todayGoal(), frac=Math.min(1,done/goal);
  const isGoalLocked = done >= goal && goal > 0;
  const tomorrowG = Math.min(goal + (cfg.dailyIncrease || 4), cfg.maxSets);

  // Stats row
  const calculatedHistSum = Object.values(data.history || {}).reduce((acc, h) => acc + ((typeof h === "number") ? h : (h && h.sets) ? h.sets : 0), 0);
  if (calculatedHistSum > (data.totalAllTime || 0)) {
    data.totalAllTime = calculatedHistSum;
  }
  const sToday = document.getElementById("s-today"); if(sToday) sToday.textContent = done;
  const sGoal = document.getElementById("s-goal"); if(sGoal) sGoal.textContent = isGoalLocked ? (tomorrowG + " 🔒") : goal;
  const sStreak = document.getElementById("s-streak"); if(sStreak) sStreak.textContent = computeStreak();
  const sTotal = document.getElementById("s-total"); if(sTotal) sTotal.textContent = data.totalAllTime;

  // Program name + day
  const progName = document.getElementById("prog-name"); if(progName) progName.textContent = "SURYASARTHI 108";
  const d=new Date();
  const dayLbl = document.getElementById("day-label");
  if(dayLbl) {
    dayLbl.textContent = "Day "+(data.programDay||1)+" · "+d.toLocaleDateString(undefined,{weekday:"long",month:"short",day:"numeric"});
  }

  // Render Day 1 Benefits Card if user is on Day 1
  const benefitsEl = document.getElementById("day1-benefits-card");
  if(benefitsEl) {
    const tr = getTrialInfo();
    if (tr.isTrial && tr.daysElapsed === 0 && !data.hideDay1Benefits) {
      benefitsEl.style.display = "block";
      benefitsEl.innerHTML = `
        <div style="background:linear-gradient(135deg,rgba(255,215,0,0.15),rgba(29,184,127,0.15));border:1.5px solid var(--acc);border-radius:16px;padding:12px 14px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
            <div style="font-size:13px;font-weight:900;color:var(--acc-lt);display:flex;align-items:center;gap:6px">
              ☀️ Day 1 Welcome: 5 Transformative Benefits of Surya Namaskara
            </div>
            <button onclick="dismissBenefitsCard()" style="background:none;border:none;color:var(--muted);font-size:16px;cursor:pointer;padding:0 4px">✕</button>
          </div>
          <div style="font-size:11px;color:var(--txt2);line-height:1.5;display:grid;gap:6px">
            <div>💪 <strong>Whole-Body Fitness:</strong> Tones 288 muscles &amp; flexes spine across 12 dynamic poses.</div>
            <div>🫁 <strong>Lung Vitality:</strong> Synchronized inhales &amp; exhales maximize oxygen flow.</div>
            <div>🧠 <strong>Solar Plexus &amp; Focus:</strong> Stimulates Manipura Chakra for razor-sharp concentration.</div>
            <div>🔥 <strong>Calorie Burn:</strong> Burns ~13.9 kcal per set (~1500 kcal per 108 sets!).</div>
            <div>🧘 <strong>Hormonal &amp; Stress Balance:</strong> Calms nervous system and regulates melatonin &amp; cortisol.</div>
          </div>
        </div>
      `;
    } else {
      benefitsEl.style.display = "none";
    }
  }

  // Header Trial / PRO status badge
  const trial = getTrialInfo();
  const sub = getSubscriptionInfo();
  const headerBadge = document.getElementById("trial-header-badge");
  if(headerBadge) {
    if (data.isPremium && sub.active) {
      headerBadge.innerHTML = "👑 PRO Active";
      headerBadge.style.background = "var(--acc-dim)";
      headerBadge.style.borderColor = "var(--acc)";
      headerBadge.style.color = "var(--acc-lt)";
    } else if (trial.isTrial && !trial.isLocked) {
      headerBadge.innerHTML = `🎁 Trial (${trial.daysLeft}d left)`;
      headerBadge.style.background = "var(--acc-dim)";
      headerBadge.style.borderColor = "var(--acc)";
      headerBadge.style.color = "var(--acc-lt)";
    } else {
      headerBadge.innerHTML = "🔒 Expired";
      headerBadge.style.background = "rgba(255,59,48,0.2)";
      headerBadge.style.borderColor = "var(--danger)";
      headerBadge.style.color = "var(--danger)";
    }
  }

  // Time stats
  const todayTimeMs = (data.history[todayKey()]||{}).timeMs||0;
  document.getElementById("time-today").textContent = todayTimeMs>0 ? fmtTime(todayTimeMs) : "0s";
  document.getElementById("time-total").textContent = fmtTime(data.totalTimeMs||0);

  // Calories stats
  document.getElementById("cal-today").textContent = fmtCalories(todayCalories());
  document.getElementById("cal-total").textContent = fmtCalories(totalCalories());

  // Ring
  document.getElementById("ring").style.strokeDashoffset=String(CIRC*(1-frac));

  const idle=sess.step===-1||!sess.active;
  if(idle) {
    const mainBtn = document.getElementById("main-btn");
    const mainLbl = document.getElementById("main-label");

    if(isGoalLocked) {
      document.getElementById("r-mantra").textContent     = "🎉 Goal complete! 🔒";
      document.getElementById("r-devanagari").textContent = "नमस्ते 🙏";
      document.getElementById("r-meaning").textContent    = "Next goal: " + tomorrowG + " rounds (+4) 🔒 (Unlocks tonight at 12 AM)";
      document.getElementById("r-pose").textContent       = "Target Achieved!";
      document.getElementById("r-breath").textContent     = "Rest or Pranayama";
      document.getElementById("r-breath").className       = "pose-breath inhale";
      document.getElementById("r-pnum").textContent       = "Today: " + done + " / " + goal + " · Next: " + tomorrowG + " 🔒";
      const breathCueEl = document.getElementById("r-breath-cue");
      if (breathCueEl) breathCueEl.textContent = "";

      const animContainer = document.getElementById("r-pose-anim");
      if (animContainer) {
        if (cfg.poseAnimOn !== false) {
          animContainer.style.display = "flex";
          animContainer.className = "pose-anim-wrap hold";
          animContainer.innerHTML = (typeof GOAL_COMPLETED_SVG !== "undefined") ? GOAL_COMPLETED_SVG : GOAL_DONE_POSE_SVG;
        } else {
          animContainer.style.display = "none";
        }
      }

      const lang = cfg.pranaLang || "en";
      const lockLabel = lang === "hi"
        ? "🔒 लक्ष्य पूर्ण · लॉक (12 AM अनलॉक)"
        : lang === "mr"
        ? "🔒 ध्येय पूर्ण · लॉक (12 AM अनलॉक)"
        : "🔒 Goal Complete · Locked (Unlocks 12 AM)";

      if(mainLbl) mainLbl.textContent = lockLabel;
      if(mainBtn) {
        mainBtn.style.background = "linear-gradient(135deg, rgba(30, 41, 59, 0.75), rgba(15, 23, 42, 0.95))";
        mainBtn.style.border = "1.5px solid rgba(251, 191, 36, 0.35)";
        mainBtn.style.color = "#94A3B8";
        mainBtn.style.cursor = "not-allowed";
        mainBtn.style.opacity = "0.85";
        mainBtn.style.boxShadow = "none";
      }
    } else {
      document.getElementById("r-mantra").textContent     = "SURYA NAMASKARA";
      document.getElementById("r-devanagari").textContent = "सूर्यसारथी १०८";
      document.getElementById("r-meaning").textContent    = "12 Sacred Sun Salutations";
      document.getElementById("r-pose").textContent       = "Ready";
      document.getElementById("r-breath").textContent     = "Tap Start";
      document.getElementById("r-breath").className       = "pose-breath";
      const idleCueEl = document.getElementById("r-breath-cue");
      if (idleCueEl) idleCueEl.textContent = "";
      updateAvatarToggleUI();
      document.getElementById("r-pnum").textContent       = "Goal "+done+" / "+goal;

      const animContainer = document.getElementById("r-pose-anim");
      if (animContainer) {
        if (cfg.poseAnimOn !== false) {
          animContainer.style.display = "flex";
          animContainer.className = "pose-anim-wrap hold";
          animContainer.innerHTML = (typeof IDLE_LOTUS_SVG !== "undefined") ? IDLE_LOTUS_SVG : IDLE_POSE_SVG;
        } else {
          animContainer.style.display = "none";
        }
      }

      if(mainLbl) mainLbl.textContent = "▶ Start";
      if(mainBtn) {
        mainBtn.style.background = "";
        mainBtn.style.border = "";
        mainBtn.style.color = "";
        mainBtn.style.cursor = "pointer";
        mainBtn.style.opacity = "1";
        mainBtn.style.boxShadow = "";
      }
    }
    document.getElementById("tbar-wrap").style.display  = "none";
  } else {
    const s=STEPS[sess.step];
    document.getElementById("r-mantra").textContent     = s.mantra;
    document.getElementById("r-devanagari").textContent = s.mantraD;
    document.getElementById("r-meaning").textContent    = s.meaning;
    document.getElementById("r-pose").textContent       = s.pose;
    const breathInstruction = (typeof POSE_INSTRUCTIONS !== "undefined" && POSE_INSTRUCTIONS[sess.step])
      ? POSE_INSTRUCTIONS[sess.step].primaryCue
      : "";
    document.getElementById("r-breath").textContent     = s.breath;
    document.getElementById("r-breath").className       = "pose-breath "+s.breathClass;
    const cueEl = document.getElementById("r-breath-cue");
    if (cueEl) cueEl.textContent = breathInstruction;
    updateAvatarToggleUI();
    document.getElementById("r-pnum").textContent       =
      "Set "+(done+1)+" of "+goal+" · Pose "+(sess.step+1)+"/12";

    const animContainer = document.getElementById("r-pose-anim");
    if (animContainer) {
      if (cfg.poseAnimOn !== false) {
        animContainer.style.display = "flex";
        animContainer.className = "pose-anim-wrap " + s.breathClass;
        animContainer.innerHTML = getPoseSvg(sess.step);
      } else {
        animContainer.style.display = "none";
      }
    }
  }

  // Pace display — reflects active running phase seconds (e.g. 2.5s / 4.0s / 2.2s) when Auto Phase Speed is ON
  const activePoseSec = typeof getPhasePoseSeconds === "function" ? getPhasePoseSeconds() : cfg.poseSeconds;
  document.getElementById("spd-v").textContent = activePoseSec + "s / pose";

  // Voice button
  document.getElementById("voice-btn").classList.toggle("on",!voiceMuted);

  // Dots visualizer — show dots up to today's goal (or tomorrow's goal if today is complete)
  const dotsEl=document.getElementById("dots");
  dotsEl.innerHTML="";

  const displayGoal = isGoalLocked ? tomorrowG : goal;
  const yesterBase  = Math.max(0, goal - (cfg.dailyIncrease || 4));
  const MAX_DOTS    = 108;
  const showUpTo    = Math.min(displayGoal, MAX_DOTS);

  for(let i=1; i<=showUpTo; i++){
    const dot=document.createElement("div");
    const isDone     = i <= done;
    const isLastDone = isDone && i === done;
    const isActive   = i === done+1 && sess.active;
    const isNewToday = i > yesterBase && i <= goal;
    const isTomorrow = i > goal;

    let cls = "dot";
    if(isDone && isNewToday)  cls += " done new-today";
    else if(isDone)           cls += " done";

    if(isLastDone)            cls += " last-done";

    if(isActive)              cls += " active";
    else if(isTomorrow)       cls += " target locked";
    else if(isNewToday)       cls += " target";

    dot.className = cls;
    dot.textContent = i;
    if(isTomorrow) {
      dot.title = "Next goal: " + tomorrowG + " (unlocks tonight at 12 AM Midnight)";
    }
    dotsEl.appendChild(dot);
  }
  if(displayGoal > MAX_DOTS){
    const more=document.createElement("div");
    more.style.cssText="font-size:10px;color:var(--muted);align-self:center;padding:4px";
    more.textContent="+"+(displayGoal-MAX_DOTS)+" more";
    dotsEl.appendChild(more);
  }

  syncChartUI();
  renderBars();
  updateDietPlanButtonLockUI();
  checkSubscriptionReminder();
}

/* ── History chart — bar / line / dot ────────────────────────── */
function renderBars() {
  requestAnimationFrame(_drawChart);
}

function getAllHistoryDaysCount() {
  const hist = (typeof data !== "undefined" && data.history) || {};
  const keys = Object.keys(hist).filter(k => /^\d{4}-\d{2}-\d{2}$/.test(k));
  if (keys.length === 0) return 30;
  keys.sort();
  const earliestDate = new Date(keys[0] + "T00:00:00");
  const todayDate = new Date();
  todayDate.setHours(0, 0, 0, 0);
  const diffTime = Math.max(0, todayDate - earliestDate);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
  return Math.max(30, Math.min(730, diffDays));
}

function _drawChart() {
  const wrap = document.getElementById("chart-wrap");
  if(!wrap) return;
  wrap.innerHTML = "";

  const isAll = (cfg.chartDays === "all" || cfg.chartDays === 0 || cfg.chartDays === "0");
  const N    = isAll ? getAllHistoryDaysCount() : (parseInt(cfg.chartDays, 10) || 7);
  const mode = cfg.chartMode || "bar";
  const tk   = todayKey();

  // Build data oldest → newest
  const pts = [];
  for(let i = N-1; i >= 0; i--) {
    const d   = dayKey(i);
    const rec = data.history[d] || {};
    const sets = typeof rec === "number" ? rec : (rec.sets || 0);
    const goal = d === tk
      ? todayGoal()
      : (typeof rec === "number" ? 0 : (rec.goal || 0));
    pts.push({ d, sets, goal, isToday: d === tk });
  }

  const maxVal = Math.max(1, ...pts.map(p => Math.max(p.sets, p.goal)));
  const PW   = wrap.offsetWidth || 320;
  const GAP  = N > 21 ? 2 : (N > 14 ? 2 : 3);
  const colW = Math.max(12, Math.floor((PW - GAP * (N - 1)) / N));
  const CH   = 80;   // bar height px
  const LH   = 32;   // label area above bar (number + goal)
  const DH   = 20;   // date label below bar
  const TOT  = LH + CH + DH;

  // Colors — Multi-Gradient Functional Scheme for Chart Bars & Lines
  const barStyle = p => p.isToday
    ? "background:linear-gradient(180deg,#FBBF24 0%,#F59E0B 100%);box-shadow:0 0 12px rgba(251,191,36,0.6);"
    : (p.sets > 0
        ? "background:linear-gradient(180deg,#60A5FA 0%,#3B82F6 100%);box-shadow:0 0 8px rgba(96,165,250,0.4);"
        : "background:rgba(59,130,246,0.15);border:1px dashed rgba(96,165,250,0.2);");

  const lblCol  = p => p.isToday ? "#FBBF24" : (p.sets > 0 ? "#60A5FA" : "#93C5FD");
  const dateCol = p => p.isToday ? "#FBBF24" : "#93C5FD";

  /* ── BAR ──────────────────────────────────────────────────── */
  if(mode === "bar") {
    const totalW = colW * N + GAP * (N - 1);
    const flex = document.createElement("div");
    flex.style.cssText =
      "display:flex;gap:"+GAP+"px;min-width:"+Math.max(PW, totalW)+"px;height:"+TOT+"px;align-items:flex-end";

    pts.forEach((p, idx) => {
      const col = document.createElement("div");
      col.style.cssText =
        "flex:0 0 "+colW+"px;display:flex;flex-direction:column;" +
        "align-items:center;height:"+TOT+"px;cursor:pointer";
      col.setAttribute("title", p.d + ": " + p.sets + " sets" + (p.goal > 0 ? " (Goal: " + p.goal + ")" : ""));

      /* label area ------------------------------------------ */
      const la = document.createElement("div");
      la.style.cssText =
        "height:"+LH+"px;width:100%;display:flex;flex-direction:column;" +
        "align-items:center;justify-content:flex-end;gap:1px;padding-bottom:3px";

      if(p.sets > 0 || (p.isToday && p.goal > 0)) {
        // top line: completed count
        const t1 = document.createElement("div");
        t1.style.cssText =
          "font-size:"+(N>14?"8":"9")+"px;font-weight:800;color:"+lblCol(p)+
          ";line-height:1;text-align:center;white-space:nowrap";
        t1.textContent = p.sets > 0 ? String(p.sets) : "0";
        la.appendChild(t1);

        // bottom line: /goal
        if(p.goal > 0 && N <= 21) {
          const t2 = document.createElement("div");
          t2.style.cssText =
            "font-size:7px;color:#93C5FD;line-height:1;text-align:center";
          t2.textContent = "/"+p.goal;
          la.appendChild(t2);
        }
      }
      col.appendChild(la);

      /* bar ------------------------------------------------- */
      const barH = p.sets > 0
        ? Math.max(6, Math.round((p.sets / maxVal) * CH))
        : 3;
      const bar = document.createElement("div");
      bar.style.cssText =
        "width:100%;height:"+barH+"px;flex-shrink:0;" +
        "border-radius:3px 3px 2px 2px;"+barStyle(p)+"margin-top:auto";
      col.appendChild(bar);

      /* date label ------------------------------------------ */
      const dt  = new Date(p.d + "T00:00:00");
      const dl  = document.createElement("div");
      const skip = N > 60 ? 10 : (N > 30 ? 5 : (N > 14 ? 3 : (N > 7 ? 2 : 1)));
      dl.style.cssText =
        "font-size:"+(N>14?"7":"8")+"px;text-align:center;margin-top:4px;" +
        "height:"+(DH-4)+"px;line-height:"+(DH-4)+"px;color:"+dateCol(p)+";font-weight:600";
      if(idx % skip === 0 || p.isToday)
        dl.textContent = dt.toLocaleDateString(undefined,{month:"numeric",day:"numeric"});
      col.appendChild(dl);

      flex.appendChild(col);
    });

    const sc = document.createElement("div");
    sc.style.cssText = "overflow-x:auto;width:100%;-webkit-overflow-scrolling:touch;scrollbar-width:thin";
    sc.appendChild(flex);
    wrap.appendChild(sc);
    if (totalW > PW) {
      requestAnimationFrame(() => {
        sc.scrollLeft = sc.scrollWidth;
      });
    }
    return;
  }

  /* ── LINE (SVG) ───────────────────────────────────────────── */
  const SW  = Math.max(PW, colW * N + GAP * (N - 1));
  const SH  = LH + CH + DH;
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("width",  SW);
  svg.setAttribute("height", SH);
  svg.style.cssText = "display:block;overflow:visible";

  const xOf = i => Math.round(i * (colW + GAP) + colW / 2);
  const yOf = v => Math.round(LH + CH - (v / maxVal) * (CH - 10) + 2);

  // grid
  [0.5, 1].forEach(f => {
    const gy = yOf(maxVal * f);
    const gl = document.createElementNS("http://www.w3.org/2000/svg", "line");
    gl.setAttribute("x1", 0); gl.setAttribute("x2", SW);
    gl.setAttribute("y1", gy); gl.setAttribute("y2", gy);
    gl.setAttribute("stroke", "rgba(96,165,250,0.2)"); gl.setAttribute("stroke-width", "1");
    const gv = document.createElementNS("http://www.w3.org/2000/svg", "text");
    gv.setAttribute("x", 2); gv.setAttribute("y", gy - 3);
    gv.setAttribute("fill", "#93C5FD"); gv.setAttribute("font-size", "7");
    gv.textContent = Math.round(maxVal * f);
    svg.appendChild(gv);
  });

  // line path — only through days with data
  const lpts = pts
    .map((p, i) => p.sets > 0 ? `${xOf(i)},${yOf(p.sets)}` : null)
    .filter(Boolean);
  if(lpts.length > 1) {
    const pl = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
    pl.setAttribute("points", lpts.join(" "));
    pl.setAttribute("fill", "none");
    pl.setAttribute("stroke", "#38BDF8");
    pl.setAttribute("stroke-width", "2.5");
    pl.setAttribute("stroke-linejoin", "round");
    pl.setAttribute("stroke-linecap", "round");
    pl.setAttribute("style", "filter:drop-shadow(0 0 6px rgba(56,189,248,0.7))");
    svg.appendChild(pl);
  }

  // dots + labels
  pts.forEach((p, i) => {
    const cx = xOf(i);
    const cy = p.sets > 0 ? yOf(p.sets) : yOf(0) + 2;

    // dot
    const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    c.setAttribute("cx", cx); c.setAttribute("cy", cy);
    c.setAttribute("r",  p.isToday ? "5" : "3.5");
    c.setAttribute("fill", p.isToday ? "#FBBF24" : (p.sets > 0 ? "#60A5FA" : "rgba(96,165,250,0.2)"));
    svg.appendChild(c);

    // value label above dot
    if(p.sets > 0) {
      const vt = document.createElementNS("http://www.w3.org/2000/svg", "text");
      vt.setAttribute("x", cx); vt.setAttribute("y", cy - 8);
      vt.setAttribute("text-anchor", "middle");
      vt.setAttribute("fill", p.isToday ? "#FBBF24" : "#60A5FA");
      vt.setAttribute("font-size", "8");
      vt.setAttribute("font-weight", "700");
      vt.textContent = p.sets + (p.goal > 0 ? "/"+p.goal : "");
      svg.appendChild(vt);
    }

    // date label
    const skip = N > 60 ? 10 : (N > 30 ? 5 : (N > 14 ? 3 : (N > 7 ? 2 : 1)));
    if(i % skip === 0 || p.isToday) {
      const dt = new Date(p.d + "T00:00:00");
      const dl = document.createElementNS("http://www.w3.org/2000/svg", "text");
      dl.setAttribute("x", cx); dl.setAttribute("y", LH + CH + DH - 2);
      dl.setAttribute("text-anchor", "middle");
      dl.setAttribute("fill", p.isToday ? "#FBBF24" : "#93C5FD");
      dl.setAttribute("font-size", "8");
      dl.textContent = dt.toLocaleDateString(undefined,{month:"numeric",day:"numeric"});
      svg.appendChild(dl);
    }
  });

  const sc = document.createElement("div");
  sc.style.cssText = "overflow-x:auto;width:100%;-webkit-overflow-scrolling:touch;scrollbar-width:thin";
  sc.appendChild(svg);
  wrap.appendChild(sc);
  if (SW > PW) {
    requestAnimationFrame(() => {
      sc.scrollLeft = sc.scrollWidth;
    });
  }
}

/* ═══════════════════════════════════════════════════════════════
   PRANAYAMA MODULE — Live Counting Engine (8 Practices)
   Round 1: Full voice instructions
   Round 2+: Action name + live second/stroke counts
═══════════════════════════════════════════════════════════════ */

const PRANAYAMA_BASE = [
  {
    id: "dirgha",
    name: "Dirgha Pranayama", nameHi: "दीर्घ प्राणायाम", nameMr: "दीर्घ प्राणायाम",
    totalRounds: 6, secPerRound: 16,
    desc: "Three-part deep belly breathing — prepares body & mind",
    descHi: "तीन भागों में गहरी श्वसन — शरीर और मन को तैयार करता है",
    descMr: "तीन भागांत खोल श्वसन — शरीर आणि मन तयार करते",
    steps: [
      { en: "Sit comfortably with spine erect. Close your eyes and relax.",
        hi: "सीधे बैठें, रीढ़ सीधी रखें। आँखें बंद करें।",
        mr: "सरळ बसा, मणका ताठ ठेवा। डोळे बंद करा.", dur: 5, action: "setup", round1Only: true },
      { en: "Inhale slowly through both nostrils for 4 counts. Fill belly, ribs, then chest.",
        hi: "4 गिनती तक धीरे श्वास लें। पेट, पसलियाँ, फिर छाती भरें।",
        mr: "4 मोजेपर्यंत हळू श्वास घ्या.", dur: 4, action: "inhale", count: 4, label: "🫁 Inhale" },
      { en: "Hold gently for 4 counts.",
        hi: "4 गिनती तक आराम से रोकें।",
        mr: "4 मोजेपर्यंत हळूच थांबा.", dur: 4, action: "hold", count: 4, label: "⏸ Hold" },
      { en: "Exhale slowly for 8 counts. Chest, ribs, then belly falls.",
        hi: "8 गिनती तक धीरे श्वास छोड़ें।",
        mr: "8 मोजेपर्यंत हळू श्वास सोडा.", dur: 8, action: "exhale", count: 8, label: "🌬 Exhale" }
    ]
  },
  {
    id: "kapalabhati",
    name: "Kapalabhati", nameHi: "कपालभाती", nameMr: "कपालभाती",
    totalRounds: 5, secPerRound: 48,
    desc: "Skull-shining breath — 36 forceful exhales per round",
    descHi: "कपालभाती — प्रति राउंड 36 तेज़ श्वास छोड़ना",
    descMr: "कपालभाती — प्रति फेरी 36 जोरदार श्वास सोडणे",
    steps: [
      { en: "Sit tall with spine erect. Take one deep breath to prepare.",
        hi: "सीधे बैठें। एक गहरी साँस लें।",
        mr: "सरळ बसा. एक खोल श्वास घ्या.", dur: 5, action: "setup", round1Only: true },
      { en: "Begin 36 sharp forceful exhales through nose at 1 stroke per second. Pull navel in.",
        hi: "शुरू करें 36 तेज़ श्वास छोड़ना। नाभि अंदर खींचें।",
        mr: "३६ जोरात श्वास सोडणे सुरू करा.", dur: 36, action: "stroke", count: 36, label: "💥 Stroke" },
      { en: "Deep inhale, hold briefly, then exhale completely. Rest and breathe normally.",
        hi: "गहरी साँस लें, रोकें, फिर छोड़ें। सामान्य साँस लें।",
        mr: "खोल श्वास घ्या, थांबा, मग सोडा. सामान्य श्वास घ्या.", dur: 12, action: "rest", count: 12, label: "🧘 Rest" }
    ]
  },
  {
    id: "bhastrika",
    name: "Bhastrika", nameHi: "भस्त्रिका", nameMr: "भस्त्रिका",
    totalRounds: 4, secPerRound: 45,
    desc: "Bellows breath — 24 equal forceful inhales & exhales",
    descHi: "भस्त्रिका — 24 समान बलपूर्वक श्वास लेना और छोड़ना",
    descMr: "भस्त्रिका — २४ समान जोराने श्वास घेणे आणि सोडणे",
    steps: [
      { en: "Take a normal breath. Forceful inhale AND forceful exhale equally through nose.",
        hi: "सामान्य साँस लें। नाक से जोरदार श्वास लें और छोड़ें।",
        mr: "सामान्य श्वास घ्या. नाकातून जोरात श्वास घ्या आणि सोडा.", dur: 5, action: "setup", round1Only: true },
      { en: "Pump vigorously at 1 breath per second. 24 breaths total.",
        hi: "जोरदार श्वास लें और छोड़ें। 24 बार।",
        mr: "जोराने श्वास घ्या आणि सोडा. २४ वेळा.", dur: 24, action: "stroke", count: 24, label: "💥 Bhastrika" },
      { en: "Deep inhale, hold for 5 counts, then exhale fully. Rest.",
        hi: "गहरी साँस लें, 5 गिनती रोकें, फिर छोड़ें। आराम।",
        mr: "खोल श्वास घ्या, 5 मोजे थांबा, मग सोडा. आराम.", dur: 15, action: "hold_rest", count: 5, label: "⏸ Hold & Rest" }
    ]
  },
  {
    id: "anulom",
    name: "Anulom Vilom", nameHi: "अनुलोम विलोम", nameMr: "अनुलोम विलोम",
    totalRounds: 15, secPerRound: 24,
    desc: "Alternate nostril breathing — balances energy channels",
    descHi: "अनुलोम विलोम — ऊर्जा नाड़ियों को संतुलित करता है",
    descMr: "अनुलोम विलोम — ऊर्जा नाड्या संतुलित करते",
    steps: [
      { en: "Right hand in Nasagra mudra. Thumb closes right nostril.",
        hi: "दाहिना हाथ नासाग्र मुद्रा में। अंगूठे से दाहिनी नासिका बंद।",
        mr: "उजवा हात नासाग्र मुद्रेत. उजवी नाकपुडी बंद.", dur: 4, action: "setup", round1Only: true },
      { en: "Inhale through LEFT nostril for 4 counts.",
        hi: "बाईं से 4 गिनती में श्वास लें।",
        mr: "डाव्याकडून 4 मोजेपर्यंत श्वास घ्या.", dur: 4, action: "inhale", count: 4, label: "👈 Inhale Left" },
      { en: "Exhale through RIGHT nostril for 8 counts.",
        hi: "दाहिनी से 8 गिनती में छोड़ें।",
        mr: "उजवीकडून 8 मोजेपर्यंत सोडा.", dur: 8, action: "exhale", count: 8, label: "👉 Exhale Right" },
      { en: "Inhale through RIGHT nostril for 4 counts.",
        hi: "दाहिनी से 4 गिनती में लें।",
        mr: "उजवीकडून 4 मोजेपर्यंत घ्या.", dur: 4, action: "inhale", count: 4, label: "👉 Inhale Right" },
      { en: "Exhale through LEFT nostril for 8 counts.",
        hi: "बाईं से 8 गिनती में छोड़ें।",
        mr: "डाव्याकडून 8 मोजेपर्यंत सोडा.", dur: 8, action: "exhale", count: 8, label: "👈 Exhale Left" }
    ]
  },
  {
    id: "nadi",
    name: "Nadi Shodhana", nameHi: "नाडी शोधन", nameMr: "नाडी शोधन",
    totalRounds: 5, secPerRound: 60,
    desc: "Channel purification — deep 1:4:2 ratio (4in, 16hold, 8out)",
    descHi: "नाडी शोधन — गहरा 1:4:2 अनुपात (4 श्वास, 16 रोकें, 8 छोड़ें)",
    descMr: "नाडी शोधन — खोल 1:4:2 प्रमाण (4 श्वास, 16 थांबा, 8 सोडा)",
    steps: [
      { en: "Inhale through LEFT nostril for 4 counts.",
        hi: "बाईं से 4 गिनती में श्वास लें।",
        mr: "डाव्याकडून 4 मोजेपर्यंत श्वास घ्या.", dur: 4, action: "inhale", count: 4, label: "👈 Inhale Left" },
      { en: "Retain breath, both nostrils closed. Hold for 16 counts.",
        hi: "श्वास रोकें। 16 गिनती तक।",
        mr: "श्वास थांबवा. 16 मोजेपर्यंत.", dur: 16, action: "hold", count: 16, label: "⏸ Retain (Kumbhaka)" },
      { en: "Exhale through RIGHT nostril for 8 counts.",
        hi: "दाहिनी से 8 गिनती में पूरी श्वास छोड़ें।",
        mr: "उजवीकडून 8 मोजेपर्यंत श्वास सोडा.", dur: 8, action: "exhale", count: 8, label: "👉 Exhale Right" },
      { en: "Inhale through RIGHT nostril for 4 counts.",
        hi: "दाहिनी से 4 गिनती में लें।",
        mr: "उजवीकडून 4 मोजेपर्यंत घ्या.", dur: 4, action: "inhale", count: 4, label: "👉 Inhale Right" },
      { en: "Retain breath, both closed. Hold for 16 counts.",
        hi: "श्वास रोकें। 16 गिनती।",
        mr: "श्वास थांबवा. 16 मोजे।", dur: 16, action: "hold", count: 16, label: "⏸ Retain (Kumbhaka)" },
      { en: "Exhale through LEFT nostril for 8 counts.",
        hi: "बाईं से 8 गिनती में छोड़ें।",
        mr: "डाव्याकडून 8 मोजेपर्यंत सोडा.", dur: 8, action: "exhale", count: 8, label: "👈 Exhale Left" },
      { en: "Rest and take a natural breath.",
        hi: "विराम लें और सामान्य श्वास लें।",
        mr: "विराम घ्या आणि सामान्य श्वास घ्या.", dur: 4, action: "rest", count: 4, label: "🧘 Rest" }
    ]
  },
  {
    id: "ujjayi",
    name: "Ujjayi Pranayama", nameHi: "उज्जायी प्राणायाम", nameMr: "उज्जायी प्राणायाम",
    totalRounds: 6, secPerRound: 15,
    desc: "Ocean breath — throat constriction with audible whisper",
    descHi: "उज्जायी — गले से समुद्र की ध्वनि",
    descMr: "उज्जायी — घशातून समुद्राचा आवाज",
    steps: [
      { en: "Inhale through nose for 5 counts with ocean throat sound.",
        hi: "5 गिनती तक नाक से श्वास लें — समुद्र ध्वनि।",
        mr: "5 मोजेपर्यंत नाकाने श्वास घ्या — समुद्राचा आवाज.", dur: 5, action: "inhale", count: 5, label: "🌊 Ujjayi Inhale" },
      { en: "Hold gently for 2 counts.",
        hi: "2 गिनती रोकें।",
        mr: "2 मोजे थांबा.", dur: 2, action: "hold", count: 2, label: "⏸ Hold" },
      { en: "Exhale slowly through nose for 8 counts with throat sound.",
        hi: "8 गिनती तक धीरे छोड़ें।",
        mr: "8 मोजेपर्यंत हळू सोडा.", dur: 8, action: "exhale", count: 8, label: "🌊 Ujjayi Exhale" }
    ]
  },
  {
    id: "bhramari",
    name: "Bhramari", nameHi: "भ्रामरी", nameMr: "भ्रामरी",
    totalRounds: 10, secPerRound: 16,
    desc: "Humming bee breath — calms brain & nervous system",
    descHi: "भ्रामरी — मधुमक्खी की गुनगुनाहट (10 राउंड)",
    descMr: "भ्रामरी — मधमाशीचा गुणगुणाट (10 फेऱ्या)",
    steps: [
      { en: "Close ears with thumbs, fingers on closed eyes (Shanmukhi mudra).",
        hi: "अंगूठों से कान बंद करें। षण्मुखी मुद्रा।",
        mr: "अंगठ्यांनी कान बंद करा. षण्मुखी मुद्रा.", dur: 5, action: "setup", round1Only: true },
      { en: "Deep inhale through nose for 5 counts.",
        hi: "5 गिनती तक गहरी साँस लें।",
        mr: "5 मोजेपर्यंत खोल श्वास घ्या.", dur: 5, action: "inhale", count: 5, label: "🫁 Deep Inhale" },
      { en: "Exhale with continuous humming sound. Mmmmm. Feel skull vibrations.",
        hi: "छोड़ते हुए लगातार गुनगुनाएं। म्म्म्म।",
        mr: "सोडताना सतत गुणगुणाट करा. म्म्म्म.", dur: 11, action: "humming", count: 11, label: "🐝 Humming Exhale" }
    ]
  },
  {
    id: "meditation",
    name: "Meditation", nameHi: "ध्यान", nameMr: "ध्यान",
    totalRounds: 1, secPerRound: 540,
    desc: "7 Chakra Beej Mantras — 9 minutes auto-repeat Dhyana",
    descHi: "७ चक्र बीज मंत्र — 9 मिनट निरंतर पुनरावृत्ती ध्यान",
    descMr: "७ चक्र बीज मंत्र — ९ मिनिटे अखंड पुनरावृत्ती ध्यान",
    steps: [
      { en: "Release all techniques. Hands on knees, palms facing up. Gently close your eyes.",
        hi: "सभी तकनीकें छोड़ दें। हाथ घुटनों पर। आँखें बंद करें।",
        mr: "सर्व तंत्रे सोडा. हात गुडघ्यांवर. डोळे बंद करा.", dur: 10, action: "setup" },
      { en: "7 Chakra Beej Mantras auto-repeat continuously over soothing meditative music for the full 9-minute Dhyana.",
        hi: "निरंतर ध्यान संगीत के साथ ७ चक्र बीज मंत्र पूरे 9 मिनट तक स्वतः दोहराए जाएंगे।",
        mr: "अखंड ध्यान संगीतासह ७ चक्र बीज मंत्र संपूर्ण ९ मिनिटे आपोआप पुन्हा वाजतील.", dur: 530, action: "meditate", label: "🧘 7 Chakra Auto-Repeat Dhyana" }
    ]
  }
];

/* ── Deep Dhyana 7-Chakra Beej Mantras + Continuous C-Drone BGM ── */
const DHYANA_CHAKRAS = [
  {
    id: "lam", beej: "Lam", dev: "लं", color: "#EF4444", start: 0.00, dur: 2.45, petals: 4, windowSec: 76,
    name: { en: "Muladhara (Root)", hi: "मूलाधार चक्र", mr: "मूलाधार चक्र" },
    quality: { en: "Grounding", hi: "स्थिरता व आधार", mr: "स्थैर्य व भक्कमपणा" },
    loc: { en: "Base of Spine · Stability & Inner Strength", hi: "रीढ़ का आधार · स्थिरता", mr: "मेरुदंडाचा तळ · स्थैर्य व आत्मबल" }
  },
  {
    id: "vam", beej: "Vam", dev: "वं", color: "#FB923C", start: 2.63, dur: 2.40, petals: 6, windowSec: 76,
    name: { en: "Svadhishthana (Sacral)", hi: "स्वाधिष्ठान चक्र", mr: "स्वाधिष्ठान चक्र" },
    quality: { en: "Creativity", hi: "रचनात्मकता व प्रवाह", mr: "सर्जनशीलता व उत्साह" },
    loc: { en: "Lower Abdomen · Flow & Vitality", hi: "नाभि के नीचे · सृजनशीलता", mr: "पोटाचा खालचा भाग · नवनिर्मिती" }
  },
  {
    id: "ram", beej: "Ram", dev: "रं", color: "#FACC15", start: 5.21, dur: 1.87, petals: 10, windowSec: 76,
    name: { en: "Manipura (Solar Plexus)", hi: "मणिपुर चक्र", mr: "मणिपूर चक्र" },
    quality: { en: "Willpower", hi: "इच्छाशक्ति व तेज", mr: "इच्छाशक्ती व आत्मविश्वास" },
    loc: { en: "Solar Plexus · Agni & Determination", hi: "नाभि केंद्र · अग्नि व संकल्प", mr: "नाभी केंद्र · तेज व दृढनिश्चय" }
  },
  {
    id: "yam", beej: "Yam", dev: "यं", color: "#34D399", start: 7.26, dur: 2.40, petals: 12, windowSec: 76,
    name: { en: "Anahata (Heart)", hi: "अनाहत चक्र", mr: "अनाहत चक्र" },
    quality: { en: "Compassion", hi: "करुणा व प्रेम", mr: "करुणा व निस्वार्थ प्रेम" },
    loc: { en: "Heart Center · Peace & Kindness", hi: "हृदय केंद्र · शांति व करुणा", mr: "हृदय केंद्र · शांती व करुणा" }
  },
  {
    id: "ham", beej: "Ham", dev: "हं", color: "#38BDF8", start: 9.84, dur: 2.20, petals: 16, windowSec: 76,
    name: { en: "Vishuddha (Throat)", hi: "विशुद्ध चक्र", mr: "विशुद्ध चक्र" },
    quality: { en: "Truth", hi: "सत्य व शुद्ध वाणी", mr: "सत्य व निर्मळ वाणी" },
    loc: { en: "Throat Center · Clarity & Expression", hi: "कंठ केंद्र · सत्य अभिव्यक्ति", mr: "कंठ केंद्र · स्पष्ट व सत्य वाणी" }
  },
  {
    id: "om", beej: "Om", dev: "ॐ", color: "#818CF8", start: 12.22, dur: 2.80, petals: 2, windowSec: 75,
    name: { en: "Ajna (Third Eye)", hi: "आज्ञा चक्र", mr: "आज्ञा चक्र" },
    quality: { en: "Intuition", hi: "अंतर्दृष्टि व एकाग्रता", mr: "अंतर्ज्ञान व एकाग्रता" },
    loc: { en: "Between Eyebrows · Insight & Focus", hi: "भ्रूमध्य · एकाग्रता व बोध", mr: "भुवयांमधील केंद्र · अंतर्ज्ञान" }
  },
  {
    id: "aum", beej: "Aum", dev: "आँ", color: "#E879F9", start: 15.20, dur: 2.30, petals: 24, windowSec: 75,
    name: { en: "Sahasrara (Crown)", hi: "सहस्रार चक्र", mr: "सहस्रार चक्र" },
    quality: { en: "Higher Awareness", hi: "परम चेतना व समाधी", mr: "उच्च जाणीव व आत्मसाक्षात्कार" },
    loc: { en: "Crown of Head · Pure Consciousness", hi: "मस्तक शिखर · दिव्य चेतना", mr: "मस्तक शिखर · शुद्ध चैतन्य" }
  }
];

const DHYANA_MANTRA_REPEAT_SEC = 11;

let dhyanaState = {
  initialized: false,
  deepMode: false, // Default: auto-repeat 7 Chakra mantras (~18s cycles) over continuous BGM for full 9-min session
  activeIdx: 0,
  cycleNum: 1,
  chakraElapsed: 0,
  remSec: 530,
  loopTimer: null,
  secTicker: null,
  fbSliceTimer: null
};

let dhyanaAudio = {
  ctx: null,
  mantraBuf: null,
  bgmBuf: null,
  bgmSrc: null,
  bgmGain: null,
  curSrc: null,
  fbMantra: null,
  fbBgm: null,
  loading: null
};

function makeChakraLotusSvg(color, petals) {
  let pSvg = "";
  const count = Math.min(16, petals);
  for (let i = 0; i < count; i++) {
    const ang = (i * 360) / count;
    pSvg += `<ellipse cx="20" cy="7" rx="3.1" ry="6.2" fill="${color}" fill-opacity="0.35" stroke="${color}" stroke-width="1" transform="rotate(${ang} 20 20)"/>`;
  }
  return `<svg width="34" height="34" viewBox="0 0 40 40">${pSvg}<circle cx="20" cy="20" r="7.5" fill="${color}" fill-opacity="0.25" stroke="${color}" stroke-width="1.5"/><circle cx="20" cy="20" r="2.5" fill="#FFF"/></svg>`;
}

function fmtDhyanaMMSS(sec) {
  const s = Math.max(0, Math.floor(sec));
  return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
}

async function ensureDhyanaBuffers() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return false;
  if (!dhyanaAudio.ctx) dhyanaAudio.ctx = new AC();
  if (dhyanaAudio.ctx.state === "suspended") await dhyanaAudio.ctx.resume();
  if (dhyanaAudio.mantraBuf && dhyanaAudio.bgmBuf) return true;
  if (!dhyanaAudio.loading) {
    dhyanaAudio.loading = (async () => {
      const [mRes, bRes] = await Promise.all([
        fetch("./audio/dhyana/chakra_mantras.mp3"),
        fetch("./audio/dhyana/chakra_bgm_loop.mp3")
      ]);
      const [mAb, bAb] = await Promise.all([mRes.arrayBuffer(), bRes.arrayBuffer()]);
      dhyanaAudio.mantraBuf = await dhyanaAudio.ctx.decodeAudioData(mAb);
      dhyanaAudio.bgmBuf = await dhyanaAudio.ctx.decodeAudioData(bAb);
      return true;
    })().catch(() => false).finally(() => { dhyanaAudio.loading = null; });
  }
  return dhyanaAudio.loading;
}

async function startDhyanaBgm() {
  if (voiceMuted || !pranaState.active || pranaState.paused) return;
  if (dhyanaAudio.bgmSrc) return; // Continuous loop already active
  try {
    const ok = await ensureDhyanaBuffers();
    if (!pranaState.active || pranaState.paused || voiceMuted) return;
    if (ok && dhyanaAudio.ctx && dhyanaAudio.bgmBuf && !dhyanaAudio.bgmSrc) {
      const g = dhyanaAudio.ctx.createGain();
      const t = dhyanaAudio.ctx.currentTime;
      g.gain.setValueAtTime(0.01, t);
      g.gain.linearRampToValueAtTime(0.72, t + 1.2);
      const src = dhyanaAudio.ctx.createBufferSource();
      src.buffer = dhyanaAudio.bgmBuf;
      src.loop = true;
      src.connect(g);
      g.connect(dhyanaAudio.ctx.destination);
      src.start(0);
      dhyanaAudio.bgmGain = g;
      dhyanaAudio.bgmSrc = src;
      return;
    }
  } catch (e) {}
  if (!dhyanaAudio.fbBgm) {
    dhyanaAudio.fbBgm = new Audio("./audio/dhyana/chakra_bgm_loop.mp3");
    dhyanaAudio.fbBgm.loop = true;
    dhyanaAudio.fbBgm.volume = 0.65;
  }
  dhyanaAudio.fbBgm.play().catch(() => {});
}

function stopDhyanaMantraOnly() {
  if (dhyanaState.loopTimer) { clearTimeout(dhyanaState.loopTimer); dhyanaState.loopTimer = null; }
  if (dhyanaState.fbSliceTimer) { clearTimeout(dhyanaState.fbSliceTimer); dhyanaState.fbSliceTimer = null; }
  if (dhyanaAudio.curSrc) { try { dhyanaAudio.curSrc.stop(); } catch (e) {} dhyanaAudio.curSrc = null; }
  if (dhyanaAudio.fbMantra) { try { dhyanaAudio.fbMantra.pause(); } catch (e) {} }
}

function stopDhyanaAudio() {
  stopDhyanaMantraOnly();
  if (dhyanaAudio.bgmSrc) { try { dhyanaAudio.bgmSrc.stop(); } catch (e) {} dhyanaAudio.bgmSrc = null; dhyanaAudio.bgmGain = null; }
  if (dhyanaAudio.fbBgm) { try { dhyanaAudio.fbBgm.pause(); } catch (e) {} }
}

function resetDhyanaState() {
  stopDhyanaAudio();
  if (dhyanaState.secTicker) { clearInterval(dhyanaState.secTicker); dhyanaState.secTicker = null; }
  const card = document.querySelector(".prana-step-card");
  if (card) card.classList.remove("dhyana-card");
  dhyanaState.initialized = false;
  dhyanaState.activeIdx = 0;
  dhyanaState.cycleNum = 1;
  dhyanaState.chakraElapsed = 0;
  dhyanaState.remSec = 530;
}

async function triggerDhyanaMantra(idx) {
  stopDhyanaMantraOnly();
  if (voiceMuted || !pranaState.active || pranaState.paused) return;
  const c = DHYANA_CHAKRAS[idx];
  if (!c) return;
  try {
    const ok = await ensureDhyanaBuffers();
    if (!pranaState.active || pranaState.paused || voiceMuted) return;
    if (ok && dhyanaAudio.ctx && dhyanaAudio.mantraBuf) {
      const g = dhyanaAudio.ctx.createGain();
      g.gain.value = 0.85;
      const s = dhyanaAudio.ctx.createBufferSource();
      s.buffer = dhyanaAudio.mantraBuf;
      s.connect(g);
      g.connect(dhyanaAudio.ctx.destination);
      s.start(0, c.start, c.dur);
      dhyanaAudio.curSrc = s;
      return;
    }
  } catch (e) {}
  if (!dhyanaAudio.fbMantra) dhyanaAudio.fbMantra = new Audio("./audio/dhyana/chakra_mantras.mp3");
  dhyanaAudio.fbMantra.currentTime = c.start;
  dhyanaAudio.fbMantra.play().catch(() => {});
  dhyanaState.fbSliceTimer = setTimeout(() => {
    if (dhyanaAudio.fbMantra) { try { dhyanaAudio.fbMantra.pause(); } catch (e) {} }
  }, Math.round(c.dur * 1000));
}

function updateDhyanaChakraUI() {
  const stage = document.getElementById("dhyana-stage");
  if (!stage) return;
  const lang = cfg.pranaLang || "en";
  const ac = DHYANA_CHAKRAS[dhyanaState.activeIdx];

  const banner = document.getElementById("dhyana-active-banner");
  const beejEl = document.getElementById("dhyana-active-beej");
  const descEl = document.getElementById("dhyana-active-desc");
  if (banner) {
    banner.style.borderColor = ac.color;
    banner.style.boxShadow = `0 0 18px ${ac.color}33`;
  }
  if (beejEl) {
    beejEl.style.color = ac.color;
    beejEl.textContent = `${ac.dev} · ${ac.beej.toUpperCase()} — ${ac.quality[lang] || ac.quality.en}`;
  }
  if (descEl) {
    descEl.textContent = `${ac.name[lang] || ac.name.en} · ${ac.loc[lang] || ac.loc.en}`;
  }

  document.querySelectorAll(".dhyana-chakra-row").forEach(row => {
    const rowIdx = parseInt(row.dataset.idx, 10);
    const c = DHYANA_CHAKRAS[rowIdx];
    const isAct = rowIdx === dhyanaState.activeIdx;
    row.classList.toggle("active", isAct);
    row.style.borderColor = isAct ? c.color : "rgba(255,255,255,0.12)";
    row.style.boxShadow = isAct ? `0 0 14px ${c.color}40` : "none";
  });

  const progEl = document.getElementById("dhyana-prog-fill");
  if (progEl) progEl.style.width = Math.round(((dhyanaState.activeIdx + 1) / 7) * 100) + "%";

  const cLbl = document.getElementById("dhyana-timer-lbl");
  const sLbl = document.getElementById("dhyana-session-lbl");
  if (cLbl) {
    cLbl.textContent = dhyanaState.deepMode
      ? `🧘 ${ac.beej} · ${String(dhyanaState.chakraElapsed).padStart(2, "0")}s / ${ac.windowSec}s`
      : `🔁 Cycle ${dhyanaState.cycleNum} · ${ac.beej} (${dhyanaState.activeIdx + 1}/7)`;
  }
  if (sLbl) {
    sLbl.textContent = `${fmtDhyanaMMSS(dhyanaState.remSec)} · ${voiceMuted ? "🔇 Muted" : "🎵 BGM Non-Stop"}`;
  }
  const modeBtn = document.getElementById("dhyana-mode-btn");
  if (modeBtn) {
    modeBtn.textContent = dhyanaState.deepMode ? "🧘 Deep Dhyana (~76s)" : "🔁 Auto-Repeat (9 Min)";
  }
}

function renderDhyanaChakraUI() {
  const stepCardEl = document.getElementById("prana-step");
  if (!stepCardEl) return;
  const parentCard = stepCardEl.closest(".prana-step-card");
  if (parentCard) parentCard.classList.add("dhyana-card");
  const lang = cfg.pranaLang || "en";
  const displayOrder = [...DHYANA_CHAKRAS].reverse();
  const rowsHtml = displayOrder.map(c => {
    const ascIdx = DHYANA_CHAKRAS.findIndex(x => x.id === c.id);
    return `
      <div class="dhyana-chakra-row" data-idx="${ascIdx}" onclick="selectDhyanaChakra(${ascIdx})">
        <div class="dhyana-beej-col" style="color:${c.color}">
          ${c.beej}
          <span class="dhyana-beej-dev">${c.dev}</span>
        </div>
        <div class="dhyana-lotus-wrap" style="color:${c.color}">
          ${makeChakraLotusSvg(c.color, c.petals)}
        </div>
        <div>
          <div class="dhyana-qual-main">${c.quality[lang] || c.quality.en}</div>
          <div class="dhyana-qual-sub">${c.name[lang] || c.name.en}</div>
        </div>
      </div>
    `;
  }).join("");

  stepCardEl.innerHTML = `
    <div class="dhyana-stage" id="dhyana-stage">
      <div class="dhyana-active-banner" id="dhyana-active-banner">
        <div class="dhyana-active-beej" id="dhyana-active-beej"></div>
        <div class="dhyana-active-desc" id="dhyana-active-desc"></div>
      </div>
      <div class="dhyana-chakra-stack">${rowsHtml}</div>
      <div class="dhyana-timer-row">
        <span id="dhyana-timer-lbl">🔁 Cycle 1 · Lam (1/7)</span>
        <span id="dhyana-session-lbl">08:50 · 🎵 BGM Non-Stop</span>
      </div>
      <div class="dhyana-prog-wrap"><div class="dhyana-prog-fill" id="dhyana-prog-fill"></div></div>
      <div class="dhyana-ctrl-row">
        <button class="dhyana-mini-btn" id="dhyana-mode-btn" onclick="toggleDhyanaMode()">🔁 Auto-Repeat (9 Min)</button>
        <button class="dhyana-mini-btn next" onclick="nextDhyanaChakra()">⏭ Next Chakra</button>
      </div>
    </div>
  `;
  updateDhyanaChakraUI();
}

function scheduleQuickDhyanaStep() {
  stopDhyanaMantraOnly();
  if (!pranaState.active || pranaState.paused || dhyanaState.deepMode) return;
  const c = DHYANA_CHAKRAS[dhyanaState.activeIdx];
  triggerDhyanaMantra(dhyanaState.activeIdx);
  dhyanaState.loopTimer = setTimeout(() => {
    if (!pranaState.active || pranaState.paused || dhyanaState.deepMode) return;
    const nextIdx = (dhyanaState.activeIdx + 1) % DHYANA_CHAKRAS.length;
    if (nextIdx === 0) dhyanaState.cycleNum++;
    dhyanaState.activeIdx = nextIdx;
    updateDhyanaChakraUI();
    scheduleQuickDhyanaStep();
  }, Math.round((c.dur + 0.18) * 1000));
}

function startDhyanaTicker() {
  if (dhyanaState.secTicker) clearInterval(dhyanaState.secTicker);
  dhyanaState.secTicker = setInterval(() => {
    if (!pranaState.active || pranaState.paused) return;
    dhyanaState.remSec--;
    if (dhyanaState.remSec <= 0) {
      resetDhyanaState();
      advancePranaStep();
      return;
    }
    if (dhyanaState.deepMode) {
      dhyanaState.chakraElapsed++;
      const ac = DHYANA_CHAKRAS[dhyanaState.activeIdx];
      if (dhyanaState.chakraElapsed >= ac.windowSec) {
        dhyanaState.activeIdx = (dhyanaState.activeIdx + 1) % DHYANA_CHAKRAS.length;
        dhyanaState.chakraElapsed = 0;
        triggerDhyanaMantra(dhyanaState.activeIdx);
      } else if (dhyanaState.chakraElapsed % DHYANA_MANTRA_REPEAT_SEC === 0 &&
                 dhyanaState.chakraElapsed <= ac.windowSec - 4) {
        triggerDhyanaMantra(dhyanaState.activeIdx);
      }
    }
    updateDhyanaChakraUI();
  }, 1000);
}

function startOrResumeDhyanaSession(step) {
  updatePranaGuideLockButton(true);
  if (!dhyanaState.initialized) {
    dhyanaState.initialized = true;
    dhyanaState.activeIdx = 0;
    dhyanaState.cycleNum = 1;
    dhyanaState.chakraElapsed = 0;
    dhyanaState.remSec = (step && step.dur) || 530;
  }
  if (!document.getElementById("dhyana-stage")) {
    renderDhyanaChakraUI();
  } else {
    updateDhyanaChakraUI();
  }
  startDhyanaBgm();
  if (dhyanaState.deepMode) {
    triggerDhyanaMantra(dhyanaState.activeIdx);
  } else {
    scheduleQuickDhyanaStep();
  }
  startDhyanaTicker();
}

function selectDhyanaChakra(idx) {
  if (!pranaState.active || pranaState.paused) return;
  dhyanaState.activeIdx = Math.max(0, Math.min(DHYANA_CHAKRAS.length - 1, idx));
  dhyanaState.chakraElapsed = 0;
  updateDhyanaChakraUI();
  startDhyanaBgm();
  if (dhyanaState.deepMode) {
    triggerDhyanaMantra(dhyanaState.activeIdx);
  } else {
    scheduleQuickDhyanaStep();
  }
}

function nextDhyanaChakra() {
  selectDhyanaChakra((dhyanaState.activeIdx + 1) % DHYANA_CHAKRAS.length);
}

function toggleDhyanaMode() {
  dhyanaState.deepMode = !dhyanaState.deepMode;
  dhyanaState.chakraElapsed = 0;
  updateDhyanaChakraUI();
  if (pranaState.active && !pranaState.paused) {
    stopDhyanaMantraOnly();
    startDhyanaBgm();
    if (dhyanaState.deepMode) {
      triggerDhyanaMantra(dhyanaState.activeIdx);
    } else {
      scheduleQuickDhyanaStep();
    }
  }
}

// Runtime state
let pranaState = {
  active      : false,
  paused      : false,
  phaseIdx    : 0,
  stepIdx     : 0,
  roundNum    : 1,
  phaseStart  : 0,
  totalStart  : 0,
  stepTimer   : null,
  countTimer  : null,
  clockTimer  : null,
  pauseAccMs  : 0,
  pauseAt     : 0,
};

function pranaSessionMs() {
  return PRANAYAMA_BASE.reduce((s, p) => s + p.totalRounds * p.secPerRound * 1000, 0);
}

function showPranayama() {
  resetDhyanaState();
  pranaState.phaseIdx   = 0;
  pranaState.stepIdx    = 0;
  pranaState.roundNum   = 1;
  pranaState.active     = true;
  pranaState.paused     = false;
  pranaState.totalStart = Date.now();
  pranaState.pauseAccMs = 0;
  pranaState.pauseAt    = 0;
  const ov = document.getElementById("prana-ov");
  ov.classList.add("show");
  ov.scrollTop = 0;
  updatePranaTimeCards();
  acquireWakeLock();
  startPranaPhase();
}

function makePranaUtt(text) {
  const lang = cfg.pranaLang || "en";
  const u = new SpeechSynthesisUtterance(text);
  const vList = speechSynthesis.getVoices();

  if(lang === "hi") {
    u.lang = "hi-IN"; u.rate = 1.05; u.pitch = 1.0;
    const hv = vList.find(v=>v.lang==="hi-IN"&&v.localService) ||
               vList.find(v=>v.lang==="hi-IN") ||
               vList.find(v=>v.lang.startsWith("hi")) || null;
    if(hv) u.voice = hv;
  } else if(lang === "mr") {
    u.lang = "hi-IN"; u.rate = 1.05; u.pitch = 1.0;
    const hv = vList.find(v=>v.lang==="hi-IN") || null;
    if(hv) u.voice = hv;
  } else {
    u.lang = "en-IN"; u.rate = 1.05; u.pitch = 1.05;
    const ev = vList.find(v=>v.lang==="en-IN") || vList.find(v=>v.lang.startsWith("en")) || null;
    if(ev) u.voice = ev;
  }
  return u;
}

function speakPranaInstruction(textOrObj, onDoneCallback) {
  if(voiceMuted || !window.speechSynthesis) {
    if(onDoneCallback) setTimeout(onDoneCallback, 50);
    return;
  }
  const text = typeof textOrObj === "string" ? textOrObj : getPranaText(textOrObj);
  if(!text) {
    if(onDoneCallback) setTimeout(onDoneCallback, 50);
    return;
  }

  qClear();
  const u = makePranaUtt(text);
  u.rate = 0.95;

  let called = false;
  let safetyTimer = null;
  const finish = () => {
    if(!called) {
      called = true;
      if(safetyTimer) { clearTimeout(safetyTimer); safetyTimer = null; }
      if(onDoneCallback) setTimeout(onDoneCallback, 300);
    }
  };

  u.onend = finish;
  u.onerror = finish;

  const safeTimeoutMs = Math.max(6000, text.length * 160);
  safetyTimer = setTimeout(finish, safeTimeoutMs);

  qSpeak(u);
}

/* ── Pranayama Audio Tones (Web Audio API) ─────────────────── */
function playPranaTone(action) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    if (ctx.state === 'suspended') ctx.resume();
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";

    if (action === "inhale") {
      // Harmonic gentle rising breath tone (432Hz -> 528Hz)
      osc.frequency.setValueAtTime(432, now);
      osc.frequency.exponentialRampToValueAtTime(528, now + 0.35);
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.06, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);
      osc.stop(now + 1.0);
    } else if (action === "hold" || action === "hold_rest") {
      // Serene meditative temple bell (528Hz Transformation Solfeggio)
      osc.frequency.setValueAtTime(528, now);
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.05, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.1);
      osc.stop(now + 1.2);
    } else if (action === "exhale" || action === "humming") {
      // Grounding descending breath tone (528Hz -> 396Hz)
      osc.frequency.setValueAtTime(528, now);
      osc.frequency.exponentialRampToValueAtTime(396, now + 0.45);
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.06, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.0);
      osc.stop(now + 1.1);
    } else {
      osc.frequency.setValueAtTime(440, now);
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.04, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.8);
      osc.stop(now + 0.9);
    }

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
  } catch(e) {
    // Ignore audio context warning
  }
}

function speakPranaCount(text, isDirective = false) {
  if (voiceMuted || !window.speechSynthesis || typeof SpeechSynthesisUtterance === "undefined") return;
  const lang = cfg.pranaLang || "en";

  try {
    if (window.speechSynthesis.paused) {
      try { window.speechSynthesis.resume(); } catch(e){}
    }

    // Only cancel previous speech if a new step's directive starts, NEVER cancel ongoing counting!
    if (isDirective) {
      window.speechSynthesis.cancel();
    }

    const u = new SpeechSynthesisUtterance(text);
    const vList = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];

    // Natural rhythmic rate (1.10x for directives, 1.22x for numbers)
    u.rate = isDirective ? 1.10 : 1.22;
    u.pitch = 1.0;
    u.volume = 1.0;

    if (lang === "hi") {
      u.lang = "hi-IN";
      const hv = vList.find(v => v.lang === "hi-IN" && v.name && v.name.includes("Google")) ||
                 vList.find(v => v.lang === "hi-IN" && v.localService) ||
                 vList.find(v => v.lang === "hi-IN") ||
                 vList.find(v => v.lang && v.lang.startsWith("hi")) ||
                 hiVoice || null;
      if (hv) u.voice = hv;
    } else if (lang === "mr") {
      u.lang = "mr-IN";
      const mv = vList.find(v => v.lang === "mr-IN" || (v.lang && v.lang.startsWith("mr"))) ||
                 vList.find(v => v.lang === "hi-IN") ||
                 hiVoice || null;
      if (mv) u.voice = mv;
    } else {
      u.lang = "en-IN";
      u.pitch = 1.02;
      const ev = vList.find(v => v.lang === "en-IN") ||
                 vList.find(v => v.lang && v.lang.startsWith("en")) || null;
      if (ev) u.voice = ev;
    }

    window.speechSynthesis.speak(u);
  } catch (e) {
    console.warn("Pranayama count speech error:", e);
  }
}

function getProperPranaLabel(step, lang) {
  const l = lang || cfg.pranaLang || "en";
  const label = step.label || "";

  if (label.includes("Left")) {
    if (step.action === "inhale") {
      return l === "hi" ? "👈 बाईं नासिका से श्वास लें" : l === "mr" ? "👈 डाव्या नाकपुडीने श्वास घ्या" : "👈 Inhale Left Nostril";
    }
    if (step.action === "exhale") {
      return l === "hi" ? "👈 बाईं नासिका से श्वास छोड़ें" : l === "mr" ? "👈 डाव्या नाकपुडीने श्वास सोडा" : "👈 Exhale Left Nostril";
    }
  }
  if (label.includes("Right")) {
    if (step.action === "inhale") {
      return l === "hi" ? "👉 दाहिनी नासिका से श्वास लें" : l === "mr" ? "👉 उजव्या नाकपुडीने श्वास घ्या" : "👉 Inhale Right Nostril";
    }
    if (step.action === "exhale") {
      return l === "hi" ? "👉 दाहिनी नासिका से श्वास छोड़ें" : l === "mr" ? "👉 उजव्या नाकपुडीने श्वास सोडा" : "👉 Exhale Right Nostril";
    }
  }

  if (step.action === "inhale") {
    return l === "hi" ? "🫁 श्वास अंदर लें (पूरक)" : l === "mr" ? "🫁 श्वास आत घ्या (पूरक)" : "🫁 Deep Inhale (Puraka)";
  }
  if (step.action === "hold" || step.action === "hold_rest") {
    return l === "hi" ? "⏸ श्वास रोकें (कुम्भक)" : l === "mr" ? "⏸ श्वास थांबवा (कुंभक)" : "⏸ Hold Breath (Kumbhaka)";
  }
  if (step.action === "exhale") {
    return l === "hi" ? "🌬️ श्वास बाहर छोड़ें (रेचक)" : l === "mr" ? "🌬️ श्वास बाहेर सोडा (रेचक)" : "🌬️ Exhale Slowly (Rechaka)";
  }
  if (step.action === "stroke") {
    return l === "hi" ? "💥 तेज़ श्वास के झटके" : l === "mr" ? "💥 जोरदार श्वास झटके" : "💥 Forceful Strokes";
  }
  if (step.action === "humming") {
    return l === "hi" ? "🐝 भ्रामरी — म्म्म्म ध्वनि" : l === "mr" ? "🐝 भ्रामरी — गुणगुणाट" : "🐝 Humming Bee Exhale";
  }
  if (step.action === "rest") {
    return l === "hi" ? "🧘 विश्राम — सामान्य श्वास" : l === "mr" ? "🧘 विश्रांती — सामान्य श्वास" : "🧘 Rest & Natural Breath";
  }
  return step.label || "Breathe";
}

function getProperPranaCue(step, lang) {
  const l = lang || cfg.pranaLang || "en";
  if (step.cue && step.cue[l]) return step.cue[l];

  const label = step.label || "";
  const maxSec = step.count || step.dur || 4;

  if (label.includes("Left")) {
    if (step.action === "inhale") {
      return l === "hi" ? `दाहिनी नासिका बंद रखें, बाईं से ${maxSec} गिनती तक गहरी श्वास भरें` :
             l === "mr" ? `उजवी नाकपुडी बंद ठेवा, डाव्या नाकपुडीने ${maxSec} मोजेपर्यंत श्वास घ्या` :
             `Close right nostril, inhale smoothly through left for ${maxSec} counts`;
    }
    if (step.action === "exhale") {
      return l === "hi" ? `दाहिनी बंद रखें, बाईं नासिका से ${maxSec} गिनती में पूरी श्वास छोड़ें` :
             l === "mr" ? `उजवी बंद ठेवा, डाव्या नाकपुडीने ${maxSec} मोजेपर्यंत श्वास सोडा` :
             `Close right, exhale completely through left for ${maxSec} counts`;
    }
  }

  if (label.includes("Right")) {
    if (step.action === "inhale") {
      return l === "hi" ? `बाईं नासिका बंद रखें, दाहिनी से ${maxSec} गिनती तक गहरी श्वास भरें` :
             l === "mr" ? `डावी नाकपुडी बंद ठेवा, उजव्या नाकपुडीने ${maxSec} मोजेपर्यंत श्वास घ्या` :
             `Close left nostril, inhale smoothly through right for ${maxSec} counts`;
    }
    if (step.action === "exhale") {
      return l === "hi" ? `बाईं बंद रखें, दाहिनी नासिका से ${maxSec} गिनती में पूरी श्वास छोड़ें` :
             l === "mr" ? `डावी बंद ठेवा, उजव्या नाकपुडीने ${maxSec} मोजेपर्यंत श्वास सोडा` :
             `Close left, exhale completely through right for ${maxSec} counts`;
    }
  }

  if (step.action === "inhale") {
    return l === "hi" ? `${maxSec} गिनती तक धीरे और गहरी श्वास लें — पेट, पसलियाँ और छाती भरें` :
           l === "mr" ? `${maxSec} मोजेपर्यंत हळू आणि खोल श्वास घ्या — पोट, बरगड्या आणि छाती भरा` :
           `Inhale deeply for ${maxSec} counts — expand belly, ribs, and chest`;
  }
  if (step.action === "hold" || step.action === "hold_rest") {
    return l === "hi" ? `${maxSec} गिनती तक श्वास रोक कर रखें — मन शांत, रीढ़ सीधी रखें` :
           l === "mr" ? `${maxSec} मोजेपर्यंत श्वास रोखून धरा — मन शांत, मणका ताठ ठेवा` :
           `Retain breath gently for ${maxSec} counts — keep spine erect and mind still`;
  }
  if (step.action === "exhale") {
    return l === "hi" ? `${maxSec} गिनती तक धीरे-धीरे पूरी श्वास बाहर छोड़ें — शरीर शिथिल करें` :
           l === "mr" ? `${maxSec} मोजेपर्यंत हळूहळू पूर्ण श्वास बाहेर सोडा — शरीर शिथिल करा` :
           `Exhale slowly for ${maxSec} counts — empty lungs completely`;
  }
  if (step.action === "stroke") {
    return l === "hi" ? `सक्रिय श्वास छोड़ें — नाभि को अंदर रीढ़ की ओर खींचें` :
           l === "mr" ? `सक्रिय श्वास सोडा — नाभी मणक्याकडे आत ओढा` :
           `Active forceful exhales — snap navel inwards toward spine`;
  }
  if (step.action === "humming") {
    return l === "hi" ? `आँखें व कान बंद रखें, म्म्म्म की गूँज मस्तिष्क में महसूस करें` :
           l === "mr" ? `डोळे आणि कान बंद ठेवा, म्म्म्म ध्वनीचा कंप मेंदूत अनुभवा` :
           `Close ears with thumbs, feel smooth humming resonance in skull`;
  }
  if (step.action === "rest") {
    return l === "hi" ? `शांत बैठें और सामान्य प्राकृतिक श्वास का अनुभव करें` :
           l === "mr" ? `शांत बसा आणि नैसर्गिक श्वासाचा अनुभव घ्या` :
           `Sit silently and observe natural breath flow`;
  }
  return getPranaText(step);
}

function getFullRound1Instruction(step, lang) {
  const l = lang || cfg.pranaLang || "en";
  const cue = getProperPranaCue(step, l);
  const label = step.label || "";
  let directive = "";

  if (label.includes("Left")) {
    directive = (step.action === "inhale")
      ? (l === "hi" ? "बाईं नासिका से श्वास लें" : l === "mr" ? "डाव्या नाकपुडीने श्वास घ्या" : "Inhale Left")
      : (l === "hi" ? "बाईं नासिका से छोड़ें" : l === "mr" ? "डाव्या नाकपुडीने सोडा" : "Exhale Left");
  } else if (label.includes("Right")) {
    directive = (step.action === "inhale")
      ? (l === "hi" ? "दाहिनी नासिका से श्वास लें" : l === "mr" ? "उजव्या नाकपुडीने श्वास घ्या" : "Inhale Right")
      : (l === "hi" ? "दाहिनी नासिका से छोड़ें" : l === "mr" ? "उजव्या नाकपुडीने सोडा" : "Exhale Right");
  } else if (step.action === "inhale") {
    directive = (l === "hi") ? "श्वास अंदर लें" : (l === "mr") ? "श्वास आत घ्या" : "Inhale";
  } else if (step.action === "hold" || step.action === "hold_rest") {
    directive = (l === "hi") ? "श्वास रोकें" : (l === "mr") ? "श्वास थांबवा" : "Hold";
  } else if (step.action === "exhale") {
    directive = (l === "hi") ? "श्वास बाहर छोड़ें" : (l === "mr") ? "श्वास बाहेर सोडा" : "Exhale";
  } else if (step.action === "stroke") {
    directive = (l === "hi") ? "कपालभाती स्ट्रोक शुरू करें" : (l === "mr") ? "कपालभाती स्ट्रोक सुरू करा" : "Begin Forceful Strokes";
  } else if (step.action === "humming") {
    directive = (l === "hi") ? "भ्रामरी गुंजन" : (l === "mr") ? "भ्रामरी गुणगुणाट" : "Humming Exhale";
  } else if (step.action === "rest") {
    directive = (l === "hi") ? "विश्राम" : (l === "mr") ? "विश्रांती" : "Rest";
  }

  if (!cue) return directive;
  if (l === "hi") {
    return directive ? `${directive}। ${cue}` : cue;
  } else if (l === "mr") {
    return directive ? `${directive}. ${cue}` : cue;
  } else {
    return directive ? `${directive}: ${cue}` : cue;
  }
}

function renderPranaStepUI(step, curSec, maxCount, isInstructionPhase = false) {
  const stepCardEl = document.getElementById("prana-step");
  if (!stepCardEl) return;

  const lang = cfg.pranaLang || "en";
  const actionLabel = getProperPranaLabel(step, lang);
  const breathCue = getProperPranaCue(step, lang);
  const actionType = step.action || "inhale";

  const actionClass = (actionType === "inhale") ? "phase-inhale" :
                      (actionType === "hold" || actionType === "hold_rest") ? "phase-hold" :
                      (actionType === "exhale" || actionType === "humming") ? "phase-exhale" : "phase-neutral";

  const isRound1 = pranaState.roundNum === 1;
  const progressPct = maxCount > 0 ? Math.min(100, Math.round((curSec / maxCount) * 100)) : 0;

  // In Round 1, display the full classical instruction card
  // From Round 2+, display concise directive badge + count
  const cueCardHtml = isRound1
    ? `<div class="prana-breath-cue-card"><div class="pbcc-text">${breathCue}</div></div>`
    : `<div class="prana-breath-cue-card pbcc-concise"><div class="pbcc-text">✨ ${actionLabel} · ${maxCount} ${lang === "hi" ? "गिनती" : lang === "mr" ? "मोजेपर्यंत" : "counts"}</div></div>`;

  const countDisplay = isInstructionPhase
    ? (lang === "hi" ? "तैयार..." : lang === "mr" ? "तयार..." : "Ready...")
    : `${curSec} / ${maxCount}`;

  stepCardEl.innerHTML = `
    <div class="prana-stage-wrap ${actionClass}">
      <div class="prana-action-badge">
        <span class="pab-text">${actionLabel}</span>
      </div>

      <div class="prana-visual-breath-circle ${isInstructionPhase ? 'circle-pulse-prep' : ''}">
        <div class="pbc-count" id="prana-live-num">${countDisplay}</div>
        <div class="pbc-progress-track">
          <div class="pbc-progress-fill" style="width: ${progressPct}%"></div>
        </div>
      </div>

      ${cueCardHtml}
    </div>
  `;
}

function startPranaPhase() {
  const phase = PRANAYAMA_BASE[pranaState.phaseIdx];
  pranaState.phaseStart = Date.now();
  pranaState.stepIdx    = 0;
  pranaState.roundNum   = 1;

  updatePranaGuideLockButton(false); // Unlock guide button at start of each Pranayama type

  document.getElementById("prana-title").textContent  = phase.name;
  document.getElementById("prana-title-hi").textContent = phase.nameHi;
  document.getElementById("prana-desc").textContent   =
    phase.desc + " (" + phase.totalRounds + (phase.totalRounds === 1 ? " session" : " rounds") + ")";
  document.getElementById("prana-phase-num").textContent =
    "Practice " + (pranaState.phaseIdx+1) + " of " + PRANAYAMA_BASE.length;
  document.getElementById("prana-phase-bar").style.width = "0%";

  startPranaClocks();

  const lang = cfg.pranaLang || "en";
  const nameStr = (lang==="hi" ? phase.nameHi : lang==="mr" ? (phase.nameMr||phase.nameHi) : phase.name) || phase.name;
  const numWord = getLanguageNumber(1, lang);

  const phaseIntro = phase.totalRounds > 1
    ? (lang === "hi" ? (nameStr + "। राउंड " + numWord + "।") :
       lang === "mr" ? (nameStr + "। फेरी " + numWord + "।") :
       (nameStr + ". Round 1."))
    : (lang === "hi" ? (nameStr + "।") :
       lang === "mr" ? (nameStr + "।") :
       (nameStr + "."));

  speakPranaInstruction(phaseIntro, () => {
    if(!pranaState.active || pranaState.paused) return;
    startPranaStep();
  });
}

function startPranaStep() {
  if(!pranaState.active || pranaState.paused) return;
  clearPranaTimers();
  qClear();
  try { if(window.speechSynthesis) window.speechSynthesis.cancel(); } catch(e){}

  const phase   = PRANAYAMA_BASE[pranaState.phaseIdx];
  const steps   = phase.steps;
  const stepIdx = pranaState.stepIdx;
  const step    = steps[stepIdx];

  // Skip round1Only setup steps in round 2+
  if(step.round1Only && pranaState.roundNum > 1) {
    pranaState.stepIdx++;
    if(pranaState.stepIdx >= steps.length) {
      advancePranaRound();
    } else {
      startPranaStep();
    }
    return;
  }

  // Calculate active step count and step index accounting for skipped setup in round 2+
  const hasSetup = steps[0] && steps[0].round1Only;
  const isAfterR1 = hasSetup && pranaState.roundNum > 1;
  const totalActiveSteps = isAfterR1 ? (steps.length - 1) : steps.length;
  const currentStepNum = isAfterR1 ? stepIdx : (stepIdx + 1);

  const lang = cfg.pranaLang || "en";

  // Update header badge cleanly
  const roundLbl = phase.totalRounds > 1
    ? (lang === "hi" ? `राउंड ${pranaState.roundNum} / ${phase.totalRounds} — स्टेप ${currentStepNum} / ${totalActiveSteps}` :
       lang === "mr" ? `फेरी ${pranaState.roundNum} / ${phase.totalRounds} — टप्पा ${currentStepNum} / ${totalActiveSteps}` :
       `Round ${pranaState.roundNum} / ${phase.totalRounds} — Step ${currentStepNum} / ${totalActiveSteps}`)
    : (lang === "hi" ? `स्टेप ${currentStepNum} / ${totalActiveSteps}` :
       lang === "mr" ? `टप्पा ${currentStepNum} / ${totalActiveSteps}` :
       `Step ${currentStepNum} / ${totalActiveSteps}`);
  document.getElementById("prana-step-num").textContent = roundLbl;

  const isRound1 = pranaState.roundNum === 1;
  const textFull = getPranaText(step);
  const stepCardEl = document.getElementById("prana-step");

  // Setup step (e.g. sitting posture, mudra)
  if(step.action === "setup" || (step.round1Only && isRound1 && !step.count)) {
    updatePranaGuideLockButton(false); // Unlocked during setup
    stepCardEl.innerHTML =
      '<div class="prana-txt-full">' + textFull + '</div>' +
      '<div class="prana-count-badge" id="prana-live-badge">⏱ ' + (step.dur || 4) + 's remaining</div>';

    // Speak setup instruction cleanly. Once completed, proceed to execution!
    speakPranaInstruction(textFull, () => {
      if(!pranaState.active || pranaState.paused) return;
      startStepExecution(step, isRound1);
    });
    return;
  }

  // Dhyana 7-Chakra Beej Mantras stage (9-min session with auto-repeat + continuous BGM)
  if(step.action === "meditate") {
    document.getElementById("prana-step-num").textContent =
      lang === "hi" ? "७ चक्र ध्यान · निरंतर पुनरावृत्ती" :
      lang === "mr" ? "७ चक्र ध्यान · अखंड पुनरावृत्ती" :
      "7 Chakra Dhyana · Auto-Repeat";
    startOrResumeDhyanaSession(step);
    return;
  }

  // ═════════════════════════════════════════════════════════════
  // ACTION STEP (Inhale, Hold, Exhale, Stroke, Humming, Rest):
  // Round 1: Speak full instructions with Inhale/Hold/Exhale, then number count
  // From Round 2+: Just Inhale/Hold/Exhale with number count directly!
  // ═════════════════════════════════════════════════════════════
  const maxCount = step.count || step.dur || 4;

  if (isRound1) {
    // Round 1: Show UI in prep/listen state while speaking the full instruction
    renderPranaStepUI(step, 1, maxCount, true);
    const instructionText = getFullRound1Instruction(step, lang);

    speakPranaInstruction(instructionText, () => {
      if (!pranaState.active || pranaState.paused) return;
      // Once instruction finishes speaking, render active UI and begin live number count
      renderPranaStepUI(step, 1, maxCount, false);
      startStepExecution(step, true);
    });
  } else {
    // From Round 2+: Directly render active UI and begin step execution with just Inhale/Hold/Exhale and number count
    renderPranaStepUI(step, 1, maxCount, false);
    startStepExecution(step, false);
  }
}

function startStepExecution(step, isRound1) {
  if(!pranaState.active || pranaState.paused) return;
  clearPranaTimers();

  const maxCount = step.count || step.dur || 4;

  // Case A: Step with live number counting (Inhale, Hold, Exhale, Stroke, Humming)
  if(step.count && step.count > 0) {
    updatePranaGuideLockButton(true); // Lock guide button during running live rounds
    let curSec = 1;
    updateLiveCountUI(step, curSec, maxCount);
    speakLiveStepCount(step, curSec, isRound1);

    pranaState.countTimer = setInterval(() => {
      if(!pranaState.active || pranaState.paused) return;
      curSec++;

      if(curSec > maxCount) {
        clearPranaTimers();
        advancePranaStep();
        return;
      }

      updateLiveCountUI(step, curSec, maxCount);
      speakLiveStepCount(step, curSec, isRound1);
    }, 1000);
    return;
  }

  // Case B: Setup / Rest / Meditation steps (duration countdown)
  let durLeft = step.dur || 4;
  updateSetupDurationUI(step, durLeft);
  speakLiveStepCount(step, 1, isRound1);

  pranaState.countTimer = setInterval(() => {
    if(!pranaState.active || pranaState.paused) return;
    durLeft--;

    if(durLeft <= 0) {
      clearPranaTimers();
      advancePranaStep();
      return;
    }

    updateSetupDurationUI(step, durLeft);
  }, 1000);
}

function updateSetupDurationUI(step, durLeft) {
  const badgeEl = document.getElementById("prana-live-badge");
  if(badgeEl) badgeEl.textContent = "⏱ " + durLeft + "s remaining";
}

function updateLiveCountUI(step, curSec, maxSec) {
  const numEl = document.getElementById("prana-live-num");
  if (numEl) numEl.textContent = curSec + " / " + maxSec;

  const fillEl = document.querySelector(".pbc-progress-fill");
  if (fillEl) {
    const pct = Math.min(100, Math.round((curSec / maxSec) * 100));
    fillEl.style.width = pct + "%";
  }

  const badgeEl = document.getElementById("prana-live-badge");
  if (badgeEl) {
    const icon = step.action === "stroke" ? "💥" :
                 step.action === "inhale" ? "🫁" :
                 step.action === "hold" || step.action === "hold_rest" ? "⏸" :
                 step.action === "exhale" ? "🌬" :
                 step.action === "humming" ? "🐝" : "⏱";
    badgeEl.textContent = icon + " " + (step.label || 'Count') + " " + curSec + " / " + maxSec;
  }
}

function getLanguageNumber(num, lang) {
  const numStr = num.toString();
  if(lang === "hi") {
    const hiNums = ["", "एक", "दो", "तीन", "चार", "पाँच", "छह", "सात", "आठ", "नौ", "दस",
                    "ग्यारह", "बारह", "तेरह", "चौदह", "पंद्रह", "सोलह", "सत्रह", "अठारह", "उन्नीस", "बीस",
                    "इक्कीस", "बाईस", "तेईस", "चौबीस", "पच्चीस", "छब्बीस", "सत्तावीस", "अट्ठाईस", "उनतीस", "तीस",
                    "इकतीस", "बत्तीस", "तेन्तीस", "चौंतीस", "पैंतीस", "छत्तीस", "सैंतीस", "अड़तीस", "उनतालीस", "चालिस",
                    "इकतालीस", "बयालीस", "सैंतालीस", "चवालीस", "पैंतालीस", "छियालीस", "सैंतालीस", "अड़तालीस", "उंचास", "पचास",
                    "इक्कावन", "बावन", "तिरपन", "चौवन", "पचपन", "छप्पन", "सत्तावन", "अत्तावन", "उनसठ", "साठ"];
    return hiNums[num] || numStr;
  }
  if(lang === "mr") {
    const mrNums = ["", "एक", "दोन", "तीन", "चार", "पाच", "सहा", "सात", "आठ", "नऊ", "दहा",
                    "अकरा", "बारा", "तेरा", "चौदा", "पंधरा", "सोळा", "सतरा", "अठरा", "एकोणीस", "वीस",
                    "एकवीस", "बावीस", "तेवीस", "चौवीस", "पंचवीस", "सव्वीस", "सत्तावीस", "अठ्ठावीस", "एकोणतीस", "तीस",
                    "एकतीस", "बत्तीस", "तेहेतीस", "चौतीस", "पस्तीस", "छत्तीस", "सदतीस", "अडतीस", "एकोणचाळीस", "चाळीस",
                    "एकचाळीस", "बेचाळीस", "त्रेचाळीस", "चव्वेचाळीस", "पंचचाळीस", "शहाचाळीस", "सत्तेचाळीस", "अठ्ठाचाळीस", "एकोणपन्नास", "पन्नास",
                    "एकपन्नास", "बावन्न", "त्रेपन्न", "चौपन्न", "पन्नस", "छप्पन्न", "सत्तावन्न", "अठ्ठावन्न", "एकोणसाठ", "साठ"];
    return mrNums[num] || numStr;
  }
  return numStr;
}

function speakLiveStepCount(step, curSec, isRound1) {
  const lang = cfg.pranaLang || "en";
  const numWord = getLanguageNumber(curSec, lang);
  const maxSec = step.count || step.dur || 1;

  if (step.action === "stroke") {
    speakPranaCount(numWord, false);
    return;
  }

  if (step.action === "inhale" || step.action === "hold" || step.action === "hold_rest" || step.action === "exhale") {
    if (curSec === 1) {
      // Play harmonic breathing tone
      playPranaTone(step.action);

      // Assemble clear, authoritative, peaceful vocal breath directive
      let directive = "";
      const label = step.label || "";

      if (label.includes("Left")) {
        if (step.action === "inhale") {
          directive = lang === "hi" ? "बाईं श्वास" :
                      lang === "mr" ? "डावीकडून घ्या" :
                      "Inhale Left";
        } else {
          directive = lang === "hi" ? "बाईं छोड़ें" :
                      lang === "mr" ? "डावीकडून सोडा" :
                      "Exhale Left";
        }
      } else if (label.includes("Right")) {
        if (step.action === "inhale") {
          directive = lang === "hi" ? "दाहिनी श्वास" :
                      lang === "mr" ? "उजवीकडून घ्या" :
                      "Inhale Right";
        } else {
          directive = lang === "hi" ? "दाहिनी छोड़ें" :
                      lang === "mr" ? "उजवीकडून सोडा" :
                      "Exhale Right";
        }
      } else {
        if (step.action === "inhale") {
          directive = lang === "hi" ? "श्वास लें" :
                      lang === "mr" ? "श्वास घ्या" :
                      "Inhale";
        } else if (step.action === "hold" || step.action === "hold_rest") {
          directive = lang === "hi" ? "श्वास रोकें" :
                      lang === "mr" ? "श्वास रोखा" :
                      "Hold";
        } else if (step.action === "exhale") {
          directive = lang === "hi" ? "श्वास छोड़ें" :
                      lang === "mr" ? "श्वास सोडा" :
                      "Exhale";
        }
      }

      // First step of round 2+: announce round
      const isFirstStepOfRound = (pranaState.stepIdx === 0 || (pranaState.stepIdx === 1 && step.round1Only));
      if (isFirstStepOfRound && pranaState.roundNum > 1) {
        const roundPrefix = lang === "hi" ? `राउंड ${getLanguageNumber(pranaState.roundNum, "hi")} ` :
                            lang === "mr" ? `फेरी ${getLanguageNumber(pranaState.roundNum, "mr")} ` :
                            `Round ${pranaState.roundNum} `;
        directive = roundPrefix + directive;
      }

      // At second 1: Speak directive with crisp rate so it completes in ~450ms without clipping second 2
      speakPranaCount(directive, true);
    } else {
      // At second 2, 3, 4...: Speak the count number cleanly without cancellation!
      speakPranaCount(numWord, false);
    }
    return;
  }

  if (step.action === "humming") {
    if (curSec === 1) {
      playPranaTone("exhale");
      const humText = lang === "hi" ? "भ्रामरी — म्म्म्म ध्वनि से छोड़ें" :
                      lang === "mr" ? "भ्रामरी — गुणगुणाटासह सोडा" :
                      "Humming Exhale";
      speakPranaCount(humText + "... " + numWord, true);
    } else {
      speakPranaCount(numWord, false);
    }
    return;
  }

  if (step.action === "rest") {
    if (curSec === 1) {
      playPranaTone("hold");
      const restNum = getLanguageNumber(maxSec, lang);
      const restMsg = lang === "hi" ? ("विश्राम... सामान्य श्वास लें (" + restNum + " सेकंड)") :
                      lang === "mr" ? ("विश्रांती... सामान्य श्वास घ्या (" + restNum + " सेकंद)") :
                      ("Rest and breathe normally for " + maxSec + " seconds");
      speakPranaCount(restMsg, true);
    } else {
      speakPranaCount(numWord, false);
    }
    return;
  }
}

function getActionSpeech(step) {
  return getProperPranaLabel(step, cfg.pranaLang || "en");
}

function advancePranaStep() {
  clearPranaTimers();
  const phase = PRANAYAMA_BASE[pranaState.phaseIdx];
  pranaState.stepIdx++;

  if(pranaState.stepIdx >= phase.steps.length) {
    advancePranaRound();
  } else {
    startPranaStep();
  }
}

function advancePranaRound() {
  const phase = PRANAYAMA_BASE[pranaState.phaseIdx];
  if(pranaState.roundNum >= phase.totalRounds) {
    nextPranaPhase();
  } else {
    pranaState.roundNum++;
    pranaState.stepIdx = 0;
    qClear();
    try { if(window.speechSynthesis) window.speechSynthesis.cancel(); } catch(e){}
    updatePranaGuideLockButton(false); // Unlocked before round transition
    if(!pranaState.active || pranaState.paused) return;
    startPranaStep();
  }
}



function pranaElapsedPhaseMs() {
  return Date.now() - pranaState.phaseStart - pranaState.pauseAccMs;
}

function pranaElapsedTotalMs() {
  return Date.now() - pranaState.totalStart - pranaState.pauseAccMs;
}

function startPranaClocks() {
  clearInterval(pranaState.clockTimer);
  pranaState.clockTimer = setInterval(() => {
    if(!pranaState.active || pranaState.paused) return;
    const phase     = PRANAYAMA_BASE[pranaState.phaseIdx];
    const phaseMs   = phase.totalRounds * phase.secPerRound * 1000;
    const phaseEl   = pranaElapsedPhaseMs();
    const phaseFrac = Math.min(1, phaseEl / phaseMs);
    const totalMs   = pranaSessionMs();
    const totalEl   = pranaElapsedTotalMs();
    const totalFrac = Math.min(1, totalEl / totalMs);
    const remSec    = Math.max(0, Math.round((totalMs - totalEl) / 1000));

    document.getElementById("prana-phase-bar").style.width = (phaseFrac*100)+"%";
    document.getElementById("prana-total-bar").style.width = (totalFrac*100)+"%";
    document.getElementById("prana-time-rem").textContent  =
      "Total remaining: " + fmtTime(remSec * 1000);
    updatePranaTimeCards();
  }, 500);
}

function nextPranaPhase() {
  clearPranaTimers();
  resetDhyanaState();
  qClear();
  try { if(window.speechSynthesis) window.speechSynthesis.cancel(); } catch(e){}
  pranaState.phaseIdx++;
  if(pranaState.phaseIdx >= PRANAYAMA_BASE.length) {
    endPranayama(); return;
  }
  startPranaPhase();
}

function endPranayama() {
  clearPranaTimers();
  resetDhyanaState();
  const elapsedMs = pranaElapsedTotalMs();
  pranaState.active = false;
  // Note: releaseWakeLock() will be called when user closes the Pranayama view so screen stays on till end

  const today = todayKey();
  if(!data.history[today]) data.history[today] = { sets:0, timeMs:0, goal:0 };
  data.history[today].pranaMs = (data.history[today].pranaMs || 0) + elapsedMs;
  data.totalPranaMs = (data.totalPranaMs || 0) + elapsedMs;
  data.pranaFinishedToday = true;
  saveAll();
  updateDietPlanButtonLockUI();

  speakPranaInstruction("Pranayama complete. Sit quietly. Namaste. Om Shanti.");
  document.getElementById("prana-step").innerHTML       = '<div class="prana-txt-full">🙏 Practice complete. Namaste.</div>';
  document.getElementById("prana-title").textContent   = "ध्यान";
  document.getElementById("prana-phase-bar").style.width = "100%";
  document.getElementById("prana-total-bar").style.width = "100%";
  document.getElementById("prana-time-rem").textContent  = "Complete!";
  document.getElementById("prana-close-btn").textContent = "✕ Close";
  updatePranaTimeCards();

  if (cfg.autoShowDietPostGoal !== false) {
    setTimeout(() => showDietModal(), 2000);
  }
}

function updatePranaTimeCards() {
  const today = todayKey();
  const todayPranaMs = (data.history[today]?.pranaMs || 0) +
    (pranaState.active ? pranaElapsedTotalMs() : 0);
  const totalPranaMs = (data.totalPranaMs || 0) +
    (pranaState.active ? pranaElapsedTotalMs() : 0);
  const ptEl = document.getElementById("prana-time-today");
  const ttEl = document.getElementById("prana-time-total");
  if(ptEl) ptEl.textContent = todayPranaMs > 0 ? fmtTime(todayPranaMs) : "0s";
  if(ttEl) ttEl.textContent = totalPranaMs > 0 ? fmtTime(totalPranaMs) : "0s";
}

function clearPranaTimers() {
  if(pranaState.stepTimer) {
    clearTimeout(pranaState.stepTimer);
    pranaState.stepTimer = null;
  }
  if(pranaState.countTimer) {
    clearInterval(pranaState.countTimer);
    pranaState.countTimer = null;
  }
  clearInterval(pranaState.clockTimer);
}

function pauseResumePrana() {
  if(!pranaState.active) return;
  pranaState.paused = !pranaState.paused;
  const btn = document.getElementById("prana-pause-btn");
  if(pranaState.paused) {
    pranaState.pauseAt = Date.now();
    clearPranaTimers();
    stopDhyanaAudio();
    if (dhyanaState.secTicker) { clearInterval(dhyanaState.secTicker); dhyanaState.secTicker = null; }
    try { window.speechSynthesis.cancel(); } catch(e){}
    btn.textContent = "▶ Resume";
    updatePranaGuideLockButton(false); // Unlocked when paused
    speakText("Paused.");
  } else {
    pranaState.pauseAccMs += Date.now() - pranaState.pauseAt;
    pranaState.pauseAt = 0;
    btn.textContent = "⏸ Pause";
    updatePranaGuideLockButton(true); // Locked when resumed
    startPranaStep();
    startPranaClocks();
  }
}

function skipPranaPhase() {
  if(!pranaState.active) return;
  clearPranaTimers();
  try { window.speechSynthesis.cancel(); } catch(e){}
  nextPranaPhase();
}

function closePranayama() {
  clearPranaTimers();
  resetDhyanaState();
  try { window.speechSynthesis.cancel(); } catch(e){}
  let elapsedMs = 0;
  if(pranaState.active) {
    elapsedMs = pranaElapsedTotalMs();
    const today = todayKey();
    if(!data.history[today]) data.history[today] = { sets:0, timeMs:0, goal:0 };
    data.history[today].pranaMs = (data.history[today].pranaMs || 0) + elapsedMs;
    data.totalPranaMs = (data.totalPranaMs || 0) + elapsedMs;
  }
  data.pranaClosedToday = true;
  saveAll();
  pranaState.active = false;
  pranaState.paused = false;
  releaseWakeLock();
  qClear();
  document.getElementById("prana-ov").classList.remove("show");
  updateDietPlanButtonLockUI();

  // AUTO-GENERATE 48s REEL: Triggered specifically after user closes Dhyana / Pranayama screen!
  if (cfg.autoReelOn !== false) {
    setTimeout(() => {
      if (typeof autoGenerateWorkoutReel === "function") {
        const today = todayKey();
        const tSets = (typeof todayDone === "function") ? todayDone() : 0;
        const tGoal = (typeof todayGoal === "function") ? todayGoal() : 12;
        const nextGoal = tSets >= tGoal ? Math.min(tGoal + (cfg.dailyIncrease || 4), cfg.maxSets || 108) : tGoal;
        const totSets = (typeof data !== "undefined" && data.totalAllTime) ? data.totalAllTime : tSets;
        const uName = (typeof cfg !== "undefined" && cfg.userName && cfg.userName.trim()) ? cfg.userName : "Vaibhav";
        const strk = typeof computeStreak === "function" ? computeStreak() : 1;
        const cal = (typeof todayCalories === "function")
          ? Math.round(todayCalories())
          : Math.round(calcSetCalories(tSets, 5, (typeof cfg !== "undefined" && cfg.userWeight) || 66));
        const tMs = (typeof data !== "undefined" && data.history && data.history[today]) ? (data.history[today].timeMs || 0) : 0;
        const pMs = (typeof data !== "undefined" && data.history && data.history[today]) ? (data.history[today].pranaMs || 0) : 0;
        const pMins = pMs > 0 ? Math.round(pMs / 60000) : 0;

        autoGenerateWorkoutReel({
          type: "dhyana_session_complete",
          todaySets: tSets,
          todayGoal: tGoal,
          nextGoal: nextGoal,
          totalSets: totSets,
          streakDays: strk,
          calories: cal,
          durationMs: tMs,
          pranaMs: pMs,
          pranaMinutes: pMins,
          name: uName
        });
      }
    }, 600);
  }
}

/* ── Pranayama overlay buttons ──────────────────────────────── */
const pranaCloseBtn = document.getElementById("prana-close-btn");
if(pranaCloseBtn) pranaCloseBtn.addEventListener("click", closePranayama);

const pranaPauseBtn = document.getElementById("prana-pause-btn");
if(pranaPauseBtn) pranaPauseBtn.addEventListener("click", pauseResumePrana);

const pranaSkipBtn = document.getElementById("prana-skip-btn");
if(pranaSkipBtn) pranaSkipBtn.addEventListener("click", skipPranaPhase);

// Manual start — only allowed after today's goal is complete
const pranaStartBtn = document.getElementById("prana-start-btn");
if(pranaStartBtn) pranaStartBtn.addEventListener("click", () => {
  const done = todayDone();
  const goal = todayGoal();
  if(done < goal) {
    const btn = document.getElementById("prana-start-btn");
    const orig = btn.innerHTML;
    btn.innerHTML = "🚫 Complete " + (goal - done) + " more sets first!";
    btn.style.cssText = "background:linear-gradient(135deg,#3A1000,#1A1A0A);border-color:var(--danger);color:var(--danger)";
    setTimeout(() => { btn.innerHTML = orig; btn.style.cssText = ""; }, 2800);
    vib(100);
    speakText("Complete today's target of " + goal + " rounds first.");
    return;
  }
  showPranayama();
});

/* ── Controls ────────────────────────────────────────────────── */
const mainBtn = document.getElementById("main-btn");
if(mainBtn) {
  mainBtn.onclick = handleMainBtn;
}

const resetBtn = document.getElementById("reset-btn");
if(resetBtn) resetBtn.addEventListener("click", resetSession);

const voiceBtn = document.getElementById("voice-btn");
if(voiceBtn) voiceBtn.addEventListener("click",()=>{
  voiceMuted=!voiceMuted; cfg.voiceOn=!voiceMuted;
  saveAll(); render();
  if(!voiceMuted) {
    qClear();
    speakMantra("ॐ");
    if (pranaState.active && !pranaState.paused && dhyanaState.initialized) {
      startDhyanaBgm();
      updateDhyanaChakraUI();
    }
  } else {
    qClear();
    stopDhyanaAudio();
    if (dhyanaState.initialized) updateDhyanaChakraUI();
  }
});

// CHART TABS — 7d / 14d / 21d / all day-window switchers
document.querySelectorAll(".chart-tab[data-days]").forEach(btn => {
  btn.addEventListener("click", () => {
    const rawVal = btn.dataset.days;
    const isAll = (rawVal === "all" || rawVal === "0");
    const days = isAll ? "all" : (parseInt(rawVal, 10) || 7);
    if ((isAll || (typeof days === "number" && days > 7)) && !data.isPremium) {
      vib(30);
      if (confirm("🔒 14-Day, 21-Day & All-Time History Analytics are PRO Plan features (only ₹4/day!). View PRO plans?")) {
        showPaywallOverlay();
      }
      return;
    }
    cfg.chartDays = days;
    syncChartUI();
    saveAll();
    renderBars();
  });
});

function syncChartUI() {
  const isAll = (cfg.chartDays === "all" || cfg.chartDays === 0 || cfg.chartDays === "0");
  const days = isAll ? "all" : (parseInt(cfg.chartDays, 10) || 7);
  document.querySelectorAll(".chart-tab[data-days]").forEach(b => {
    const bDays = b.dataset.days;
    b.classList.toggle("active", isAll ? (bDays === "all" || bDays === "0") : (parseInt(bDays, 10) === days));
  });
  const t = document.getElementById("chart-title");
  if(t) {
    if (isAll) {
      const allCount = typeof getAllHistoryDaysCount === "function" ? getAllHistoryDaysCount() : 30;
      t.textContent = "All Workout History (" + allCount + " days)";
    } else {
      t.textContent = "Last " + days + " days progress";
    }
  }
}

// PACE BUTTONS — Manual pace adjustment disables Auto Phase Speed for today
function handleManualPaceAdjustment(delta) {
  cfg.poseSeconds = Math.max(2, Math.min(30, Math.round((cfg.poseSeconds || 5) + delta)));
  
  // Disable Auto Phase Speed mode for today when pace is manually altered
  if (cfg.autoPaceMode !== false) {
    cfg.autoPaceMode = false;
    data.manualPaceOverrideDate = todayKey();
    const btn = document.getElementById("tog-auto-phase");
    if (btn) btn.className = "tog";
    if (typeof updatePhaseBadgeUI === "function") updatePhaseBadgeUI();
    if (typeof setStatus === "function") {
      setStatus("⏱ Manual Pace set to " + cfg.poseSeconds + "s (Auto Phase Speed disabled for today)");
    }
  }

  saveAll();
  render();
  if (sess.active && !sess.paused) { poseTimerStart = Date.now(); }
}

const spdUp = document.getElementById("spd-up");
if (spdUp) spdUp.addEventListener("click", () => handleManualPaceAdjustment(1));

const spdDn = document.getElementById("spd-dn");
if (spdDn) spdDn.addEventListener("click", () => handleManualPaceAdjustment(-1));

// Manual advance (auto off)
const ringWrap = document.querySelector(".ring-wrap");
if(ringWrap) ringWrap.addEventListener("click",()=>{
  if(sess.active&&!sess.paused&&!cfg.autoOn) advanceStep();
});

/* ── Settings ────────────────────────────────────────────────── */
function openSettings() {
  const pwaBtn = document.getElementById("pwa-install-btn");
  if (pwaBtn) {
    const isStandalone = window.matchMedia("(display-mode: standalone)").matches ||
                         window.navigator.standalone === true ||
                         (document.referrer && document.referrer.includes("android-app://"));
    if (isStandalone) {
      pwaBtn.innerHTML = "✅ App Installed (Standalone Mode)";
      pwaBtn.style.background = "rgba(16, 185, 129, 0.2)";
      pwaBtn.style.border = "1.5px solid #10B981";
      pwaBtn.style.color = "#34D399";
    } else {
      pwaBtn.innerHTML = "📲 Install Surya Sarthi App (Offline Ready)";
      pwaBtn.style.background = "linear-gradient(135deg, #F59E0B 0%, #D97706 100%)";
      pwaBtn.style.border = "none";
      pwaBtn.style.color = "#070B14";
    }
  }
  document.getElementById("cfg-inc").value      = cfg.dailyIncrease;
  document.getElementById("cfg-goal").value     = todayGoal();
  document.getElementById("cfg-max").value      = cfg.maxSets;
  document.getElementById("cfg-brk").value      = cfg.breakEvery;
  document.getElementById("cfg-pace").value     = cfg.poseSeconds;
  document.getElementById("cfg-grace").value    = cfg.graceSeconds;
  const ltBadge = document.getElementById("cfg-lifetime-badge");
  if(ltBadge) ltBadge.textContent = data.totalAllTime;
  const ltInput = document.getElementById("cfg-lifetime");
  if(ltInput) ltInput.value = data.totalAllTime;
  togSet("tog-voice",   cfg.voiceOn);
  togSet("tog-mantras", cfg.mantrasOn !== false);
  togSet("tog-breath",  cfg.breathOn  !== false);
  const blEl = document.getElementById("cfg-breath-lang");
  if (blEl) blEl.value = cfg.breathLang || "en";
  togSet("tog-auto",    cfg.autoOn);
  togSet("tog-prana",   cfg.pranayamaAuto !== false);
  togSet("tog-auto-phase", cfg.autoPaceMode !== false);
  togSet("tog-pose-anim",  cfg.poseAnimOn !== false);
  document.getElementById("cfg-prana-min").value  = cfg.pranayamaMinutes || 35;
  document.getElementById("cfg-prana-lang").value = cfg.pranaLang || "en";
  togSet("tog-alarm", cfg.alarmOn !== false);
  togSet("tog-daytime-notif", cfg.daytimeNotifOn !== false);
  togSet("tog-auto-reel", cfg.autoReelOn !== false);
  togSet("tog-manache", cfg.manacheShlokOn !== false);
  togSet("tog-goal-voice-appreciation", cfg.goalAppreciationVoiceOn !== false);
  togSet("tog-show-diet-card", cfg.showDietCardOnMain === true);
  togSet("tog-diet-reminders", cfg.dietRemindersOn !== false && cfg.dietNotifOn !== false);
  togSet("tog-water-reminders", cfg.waterRemindersOn !== false);
  const alEl = document.getElementById("cfg-appreciation-lang");
  if (alEl) alEl.value = cfg.voiceAppreciationLang || "auto";
  const rlEl = document.getElementById("cfg-reel-lang");
  if (rlEl) rlEl.value = cfg.reelLang || "auto";
  const unEl = document.getElementById("cfg-user-name"); if(unEl) unEl.value = cfg.userName || "Vaibhav";
  const uaEl = document.getElementById("cfg-user-age"); if(uaEl) uaEl.value = cfg.userAge || 28;
  const uwEl = document.getElementById("cfg-user-weight"); if(uwEl) uwEl.value = cfg.userWeight || 68;
  const uhEl = document.getElementById("cfg-user-height"); if(uhEl) uhEl.value = cfg.userHeight || 172;
  const bsEl = document.getElementById("cfg-bottle-size"); if(bsEl) bsEl.value = cfg.bottleMl || 1000;
  const dtEl = document.getElementById("cfg-diet-type"); if(dtEl) dtEl.value = cfg.dietType || "veg";
  const qlEl = document.getElementById("cfg-quote-lang"); if(qlEl) qlEl.value = cfg.quoteLang || cfg.pranaLang || "hi";
  document.getElementById("cfg-alarm-time").value =
    String(cfg.alarmHour||5).padStart(2,"0") + ":" +
    String(cfg.alarmMinute||0).padStart(2,"0");
  document.getElementById("cfg-voice-info").textContent =
    hiVoice ? "Active: "+hiVoice.name+" ("+hiVoice.lang+")"
            : "No hi-IN voice — install Hindi TTS in Android Settings → Language → Text-to-speech.";
  const cdEl = document.getElementById("cfg-chart-days");
  if (cdEl) cdEl.value = (cfg.chartDays === "all" || cfg.chartDays === 0 || cfg.chartDays === "0") ? "all" : String(cfg.chartDays || 7);
  const cmEl = document.getElementById("cfg-chart-mode");
  if (cmEl) cmEl.value = cfg.chartMode || "bar";
  document.getElementById("dr").classList.add("show");
}
function closeSettings() {
  cfg.dailyIncrease = parseInt(document.getElementById("cfg-inc").value) || 4;
  const newGoal = parseInt(document.getElementById("cfg-goal").value) || 0;
  if(newGoal > 0) setTodayGoal(newGoal);  // always anchor programDay when user sets a goal
  cfg.maxSets       = parseInt(document.getElementById("cfg-max").value)   ||108;
  cfg.breakEvery    = parseInt(document.getElementById("cfg-brk").value)   ||12;
  cfg.poseSeconds   = Math.max(2, Math.min(30, parseInt(document.getElementById("cfg-pace").value)||5));
  cfg.graceSeconds  = Math.max(0, Math.min(30, parseInt(document.getElementById("cfg-grace").value)||10));
  // totalAllTime is read-only and automatically computed from backup/recovery & completed sets
  cfg.voiceOn          = togGet("tog-voice");
  cfg.mantrasOn        = togGet("tog-mantras");
  cfg.breathOn         = togGet("tog-breath");
  const blEl2 = document.getElementById("cfg-breath-lang");
  if (blEl2) cfg.breathLang = blEl2.value || "en";
  cfg.autoOn           = togGet("tog-auto");
  cfg.pranayamaAuto    = togGet("tog-prana");
  cfg.autoPaceMode     = togGet("tog-auto-phase");
  cfg.poseAnimOn       = togGet("tog-pose-anim");
  cfg.pranayamaMinutes = parseInt(document.getElementById("cfg-prana-min").value)||35;
  cfg.pranaLang        = document.getElementById("cfg-prana-lang").value || "en";
  cfg.alarmOn          = togGet("tog-alarm");
  cfg.daytimeNotifOn   = togGet("tog-daytime-notif");
  cfg.autoReelOn       = togGet("tog-auto-reel");
  cfg.manacheShlokOn   = togGet("tog-manache");
  cfg.goalAppreciationVoiceOn = togGet("tog-goal-voice-appreciation");
  const alEl2 = document.getElementById("cfg-appreciation-lang");
  if (alEl2) cfg.voiceAppreciationLang = alEl2.value;
  const rlEl2 = document.getElementById("cfg-reel-lang");
  if (rlEl2) cfg.reelLang = rlEl2.value;
  cfg.showDietCardOnMain = togGet("tog-show-diet-card");
  cfg.dietRemindersOn = togGet("tog-diet-reminders");
  cfg.dietNotifOn = cfg.dietRemindersOn;
  cfg.waterRemindersOn = togGet("tog-water-reminders");
  const unEl2 = document.getElementById("cfg-user-name"); if(unEl2) cfg.userName = unEl2.value.trim() || "Vaibhav";
  const uaEl2 = document.getElementById("cfg-user-age"); if(uaEl2) cfg.userAge = Math.max(5, Math.min(120, parseInt(uaEl2.value) || 28));
  const uwEl2 = document.getElementById("cfg-user-weight"); if(uwEl2) cfg.userWeight = Math.max(20, Math.min(250, parseFloat(uwEl2.value) || 68));
  const uhEl2 = document.getElementById("cfg-user-height"); if(uhEl2) cfg.userHeight = Math.max(60, Math.min(250, parseFloat(uhEl2.value) || 172));
  const bsEl2 = document.getElementById("cfg-bottle-size"); if(bsEl2) cfg.bottleMl = parseInt(bsEl2.value) || 1000;
  const dtEl2 = document.getElementById("cfg-diet-type"); if(dtEl2) cfg.dietType = dtEl2.value || "veg";
  const aTime = document.getElementById("cfg-alarm-time").value || "05:00";
  const [aH, aM] = aTime.split(":").map(Number);
  cfg.alarmHour   = isNaN(aH) ? 5  : aH;
  cfg.alarmMinute = isNaN(aM) ? 0  : aM;
  const qlEl = document.getElementById("cfg-quote-lang"); if(qlEl) cfg.quoteLang = qlEl.value;
  voiceMuted      = !cfg.voiceOn;
  scheduleAlarm();   // reschedule with new time
  scheduleAyurvedicDietNotifications(); // reschedule diet notifications
  scheduleWaterIntakeReminders(); // reschedule water notifications
  if (typeof updateDietPlanButtonLockUI === "function") updateDietPlanButtonLockUI();
  const cdVal = document.getElementById("cfg-chart-days") ? document.getElementById("cfg-chart-days").value : "7";
  cfg.chartDays = (cdVal === "all" || cdVal === "0") ? "all" : (parseInt(cdVal, 10) || 7);
  cfg.chartMode = (document.getElementById("cfg-chart-mode") && document.getElementById("cfg-chart-mode").value) || "bar";
  saveAll(); render();
  document.getElementById("dr").classList.remove("show");
}
var togSet = window.togSet = (id,on)=>{ const el=document.getElementById(id); if(el) el.classList.toggle("on",on); };
var togGet = window.togGet = id=>{ const el=document.getElementById(id); return el ? el.classList.contains("on") : false; };
function toggleSettingKey(id, e) {
  if (e && typeof e.stopPropagation === "function") {
    e.stopPropagation();
  }
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.toggle("on");
  try { if (typeof vib === "function") vib(25); } catch(err){}

  // Instant reactive UI sync for diet & water toggles
  if (id === "tog-alarm") {
    if (typeof cfg !== "undefined") {
      cfg.alarmOn = el.classList.contains("on");
      if (typeof saveAll === "function") saveAll();
    }
    if (typeof updateAlarmButtonUI === "function") updateAlarmButtonUI();
    if (cfg.alarmOn) {
      if (typeof scheduleAlarm === "function") scheduleAlarm();
    } else {
      if (typeof cancelAlarm === "function") cancelAlarm();
    }
  } else if (id === "tog-show-diet-card") {
    if (typeof cfg !== "undefined") {
      cfg.showDietCardOnMain = el.classList.contains("on");
      if (typeof saveAll === "function") saveAll();
    }
    if (typeof updateDietPlanButtonLockUI === "function") {
      updateDietPlanButtonLockUI();
    }
  } else if (id === "tog-diet-reminders") {
    if (typeof cfg !== "undefined") {
      cfg.dietRemindersOn = el.classList.contains("on");
      cfg.dietNotifOn = cfg.dietRemindersOn;
      if (typeof saveAll === "function") saveAll();
    }
    if (typeof scheduleAyurvedicDietNotifications === "function") {
      scheduleAyurvedicDietNotifications();
    }
  } else if (id === "tog-water-reminders") {
    if (typeof cfg !== "undefined") {
      cfg.waterRemindersOn = el.classList.contains("on");
      if (typeof saveAll === "function") saveAll();
    }
    if (typeof scheduleWaterIntakeReminders === "function") {
      scheduleWaterIntakeReminders();
    }
  }
}
window.toggleSettingKey = toggleSettingKey;

["tog-voice","tog-mantras","tog-breath","tog-auto","tog-prana","tog-alarm","tog-daytime-notif","tog-auto-reel","tog-auto-phase","tog-pose-anim","tog-goal-voice-appreciation","tog-show-diet-card","tog-diet-reminders","tog-water-reminders"].forEach(id => {
  const el = document.getElementById(id);
  if (el) {
    el.onclick = function(e) { toggleSettingKey(id, e); };
  }
});
const settingsBtn = document.getElementById("settings-btn");
if(settingsBtn) settingsBtn.addEventListener("click",openSettings);

const drClose = document.getElementById("dr-close");
if(drClose) drClose.addEventListener("click",closeSettings);

const drBg = document.getElementById("dr-bg");
if(drBg) drBg.addEventListener("click",closeSettings);

const qlSelect = document.getElementById("cfg-quote-lang");
if(qlSelect) {
  qlSelect.addEventListener("change", function(e) { setGitaQuoteLanguage(e.target.value); });
}

const resetDataBtn = document.getElementById("reset-data");
if(resetDataBtn) resetDataBtn.addEventListener("click", () => {
  if(!confirm("Reset practice history and data?\n\n(Your active PRO Plan subscription and remaining days will be preserved).")) return;

  // Preserve active subscription state and trial info
  const preservedSub = {
    isPremium      : data.isPremium || false,
    subSku         : data.subSku || "",
    subDate        : data.subDate || "",
    trialStartDate : data.trialStartDate || ""
  };

  // Reset practice data to initial clean state
  data = {
    history          : {},
    totalAllTime     : 0,
    totalTimeMs      : 0,
    totalPranaMs     : 0,
    programDay       : 1,
    lastDate         : "",
    baseGoal         : 0,
    goalDate         : "",
    lastGoal         : 0,
    lastCompletedGoal: 0,
    lastRecoveryAt   : 0,
    // Restore active PRO plan subscription info
    isPremium        : preservedSub.isPremium,
    subSku           : preservedSub.subSku,
    subDate          : preservedSub.subDate,
    trialStartDate   : preservedSub.trialStartDate
  };

  // Clear old version keys so old data isn't re-merged
  const OLD_KEYS = [
    "surya-v35","surya-v34","surya-v33","surya-v32","surya-v31","surya-v30","surya-v29",
    "surya-v28","surya-v27","surya-v26","surya-v25","surya-v24","surya-v23",
    "surya-v22","surya-v21","surya-v20","surya-v19","surya-v18","surya-v17",
    "surya-v16","surya-v15","surya-v14","surya-v13","surya-v12","surya-v11",
    "surya-v10","surya-v9","surya-v8","surya-v7","surya-v6","surya-v5",
    "surya-v4","surya-v3","surya-v2","surya-v1","surya-namaskara-data-v1","surya-v0"
  ];
  OLD_KEYS.forEach(k => { try { localStorage.removeItem(k); } catch(e){} });

  saveAll();
  location.reload();
});

/* ── PWA & Self-Healing Lifecycle Engine ─────────────────────── */
let deferredPrompt = null;
const CURRENT_CACHE_NAME = "surya-v165";

// Check standalone state across all browsers
function checkIsStandalone() {
  return window.matchMedia("(display-mode: standalone)").matches ||
         window.navigator.standalone === true ||
         (document.referrer && document.referrer.includes("android-app://"));
}

// 1. Auto-clean previous/stale installations & outdated caches
async function autoCheckAndCleanPreviousInstallations() {
  console.log("[PWA-Lifecycle] Checking for old service workers & stale caches...");
  try {
    if ("caches" in window) {
      const keys = await caches.keys();
      for (const k of keys) {
        if (k !== CURRENT_CACHE_NAME) {
          console.log("[PWA-Lifecycle] Purging outdated cache:", k);
          await caches.delete(k);
        }
      }
    }

    if ("serviceWorker" in navigator) {
      const registrations = await navigator.serviceWorker.getRegistrations();
      for (const reg of registrations) {
        const scriptURL = (reg.active || reg.waiting || reg.installing || {}).scriptURL || "";
        if (scriptURL && !scriptURL.includes("sw.js")) {
          console.log("[PWA-Lifecycle] Unregistering mismatched SW:", scriptURL);
          await reg.unregister();
        } else {
          reg.update().catch(() => {});
        }
      }
    }
  } catch (err) {
    console.warn("[PWA-Lifecycle] Auto-clean check notice:", err);
  }
}

// Deep clean & reset function
window.resetAndCleanAppInstallation = async function() {
  try {
    if ("serviceWorker" in navigator) {
      const registrations = await navigator.serviceWorker.getRegistrations();
      for (const reg of registrations) {
        await reg.unregister();
      }
    }
    if ("caches" in window) {
      const keys = await caches.keys();
      for (const k of keys) {
        await caches.delete(k);
      }
    }
    alert("✅ All previous installation files and caches have been cleaned!\n\nThe page will now reload with the fresh update.");
    window.location.reload(true);
  } catch(e) {
    console.error("Reset error:", e);
    window.location.reload(true);
  }
};

// UI Install Modal Controls
window.openInstallModal = function() {
  const modal = document.getElementById("pwa-install-modal");
  if (!modal) return;
  modal.style.display = "flex";

  const statusBox = document.getElementById("pwa-modal-status-box");
  const directBtn = document.getElementById("pwa-modal-direct-btn");
  const isStandalone = checkIsStandalone();

  if (isStandalone) {
    if (statusBox) {
      statusBox.innerHTML = "<strong>✅ App Already Installed!</strong><br>You are currently running Surya Sarthi in full-screen standalone mode with offline access.";
      statusBox.style.background = "rgba(16, 185, 129, 0.15)";
      statusBox.style.borderColor = "#10B981";
    }
    if (directBtn) directBtn.style.display = "none";
  } else if (deferredPrompt) {
    if (statusBox) {
      statusBox.innerHTML = "<strong>🚀 Ready to Install:</strong><br>Your browser is primed. Tap the button below to add Surya Sarthi to your home screen.";
      statusBox.style.background = "rgba(245, 158, 11, 0.15)";
      statusBox.style.borderColor = "#F59E0B";
    }
    if (directBtn) directBtn.style.display = "flex";
  } else {
    if (statusBox) {
      statusBox.innerHTML = "<strong>📲 Fast 2-Step Installation:</strong><br>Use Chrome's menu to add the app icon to your phone's Home Screen:";
      statusBox.style.background = "rgba(59, 130, 246, 0.12)";
      statusBox.style.borderColor = "#3B82F6";
    }
    if (directBtn) directBtn.style.display = "none";
  }
};

window.closeInstallModal = function() {
  const modal = document.getElementById("pwa-install-modal");
  if (modal) modal.style.display = "none";
};

window.executeNativeInstall = async function() {
  if (deferredPrompt) {
    try {
      deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      console.log("[PWA] Install prompt outcome:", choice);
      if (choice && choice.outcome === "accepted") {
        setStatus("Installing Surya Sarthi...");
        closeInstallModal();
      }
    } catch(err) {
      console.warn("[PWA] Prompt error:", err);
    }
    deferredPrompt = null;
    const hb = document.getElementById("header-install-btn");
    if (hb) hb.style.display = "none";
  }
};

window.installPwa = function() {
  openInstallModal();
};

window.addEventListener("beforeinstallprompt", e => {
  e.preventDefault();
  deferredPrompt = e;
  setStatus("📲 Tap Install or ⋮ → Add to Home Screen to install offline");
  const isStandalone = checkIsStandalone();
  if (!isStandalone) {
    const hb = document.getElementById("header-install-btn");
    if (hb) hb.style.display = "inline-flex";
  }
});

window.addEventListener("appinstalled", () => {
  setStatus("App installed! Works offline ✓");
  const b = document.getElementById("pwa-install-btn");
  const hb = document.getElementById("header-install-btn");
  if (b) {
    b.innerHTML = "✅ App Installed (Standalone Mode)";
    b.style.background = "rgba(16, 185, 129, 0.2)";
    b.style.border = "1.5px solid #10B981";
    b.style.color = "#34D399";
  }
  if (hb) hb.style.display = "none";
});

// Run auto-clean and register service worker on load
if ("serviceWorker" in navigator) {
  window.addEventListener("load", async () => {
    await autoCheckAndCleanPreviousInstallations();
    try {
      const reg = await navigator.serviceWorker.register("./sw.js", { scope: "./" });
      const showBanner = () => {
        const b = document.getElementById("upd-banner");
        if(b) b.classList.add("show");
      };
      reg.addEventListener("updatefound", () => {
        const nw = reg.installing;
        nw.addEventListener("statechange", () => {
          if(nw.state==="installed" && navigator.serviceWorker.controller) showBanner();
        });
      });
      if(reg.waiting && navigator.serviceWorker.controller) showBanner();

      let refreshing = false;
      navigator.serviceWorker.addEventListener("controllerchange", () => {
        if (window.isGeneratingReel) return;
        if(!refreshing) { refreshing = true; location.reload(); }
      });
    } catch(e) {
      console.warn("SW Error:", e);
    }
  });
}

/* ═══════════════════════════════════════════════════════════════
   MIDNIGHT ROLLOVER SYSTEM — unlocks new goal at 12:00 AM daily
═══════════════════════════════════════════════════════════════ */
let _midnightTimer = null;

function checkMidnightRollover() {
  const today = todayKey();
  if(data.lastDate && data.lastDate !== today) {
    const last = new Date(data.lastDate + "T00:00:00");
    const cur  = new Date(today + "T00:00:00");
    const daysElapsed = Math.max(1, Math.round((cur - last) / 86400000));

    data.programDay = (data.programDay || 1) + daysElapsed;

    const lastComp = getLastCompletedGoal();
    for(let d = 1; d < daysElapsed; d++) {
      const skipDate = new Date(last.getTime() + d * 86400000).toISOString().slice(0, 10);
      if(!data.history[skipDate]) {
        const skipGoal = Math.min(lastComp + (cfg.dailyIncrease || 4), cfg.maxSets);
        data.history[skipDate] = { sets: 0, timeMs: 0, goal: skipGoal };
      }
    }

    data.baseGoal = 0;
    data.goalDate = "";
    data.lastDate = today;
    data.pranaFinishedToday = false;
    data.pranaClosedToday = false;

    const newG = todayGoal();
    if(!data.history[today]) {
      data.history[today] = { sets: 0, timeMs: 0, goal: newG };
    } else if(!data.history[today].goal) {
      data.history[today].goal = newG;
    }

    saveAll();
    render();
    updateWaterTrackerUI(); // Reset water tracker & unlock +1 Drink Water button at 12 AM Midnight!
    updateDietPlanButtonLockUI(); // Unlock Pranayama & Diet Plan button locks at 12 AM Midnight!
    updateClockDisplay();
    console.log("12 AM Midnight rollover complete | Date:", today, "| Today Goal:", newG);
  }
}
window.checkMidnightRollover = checkMidnightRollover;
window.scheduleMidnightRollover = scheduleMidnightRollover;

function scheduleMidnightRollover() {
  if(_midnightTimer) { clearTimeout(_midnightTimer); _midnightTimer = null; }

  const now = new Date();
  const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0, 0);
  const ms = nextMidnight.getTime() - now.getTime();

  _midnightTimer = setTimeout(() => {
    checkMidnightRollover();
    scheduleMidnightRollover();
  }, ms);

  const hrs = Math.floor(ms / 3600000);
  const mins = Math.round((ms % 3600000) / 60000);
  console.log("12 AM Midnight rollover scheduled in", hrs + "h " + mins + "m");
}

// visibilitychange handled in unified handler below



/* ═══════════════════════════════════════════════════════════════
   BHAGAVAD GITA DAILY MOTIVATIONAL QUOTES & COMPANION ENGINE
   (Loaded from gita-quotes.js)
═══════════════════════════════════════════════════════════════ */

/* ═══════════════════════════════════════════════════════════════
   DAILY ALARM SYSTEM
   1. setTimeout fires at exact alarm time in browser / web PWA
   2. Service Worker & Notification API trigger notification
   3. Android system alarm deep-link opens Clock app
   4. visibilitychange — when user opens app near alarm time, speak greeting
═══════════════════════════════════════════════════════════════ */

async function clearAppCacheAndReload() {
  if (confirm("Clear old app cache & reload the updated version? (Your workout history will be preserved)")) {
    try {
      if ("serviceWorker" in navigator) {
        const registrations = await navigator.serviceWorker.getRegistrations();
        for (let reg of registrations) {
          await reg.unregister();
        }
      }
      if ("caches" in window) {
        const keys = await caches.keys();
        for (let key of keys) {
          await caches.delete(key);
        }
      }
      alert("✓ Old cache cleared! Reloading updated version...");
      window.location.reload(true);
    } catch (e) {
      window.location.reload();
    }
  }
}
window.clearAppCacheAndReload = clearAppCacheAndReload;

async function requestNotificationPermission() {
  if(!("Notification" in window)) return false;
  if(Notification.permission === "granted") return true;
  if(Notification.permission === "denied") return false;
  try {
    const result = await Notification.requestPermission();
    return result === "granted";
  } catch(e) { return false; }
}

var _notifBlinkInterval = null;

function blinkAppIconNotification(customTitle) {
  const icon = document.getElementById("header-smiling-sun-icon");
  if (icon) {
    icon.classList.add("sun-blinking-notif");
    setTimeout(() => {
      icon.classList.remove("sun-blinking-notif");
    }, 10000);
  }

  // App badge on mobile/PWA
  if ("setAppBadge" in navigator) {
    try { navigator.setAppBadge(1); } catch (e) {}
  }

  // Flash tab title
  const origTitle = document.title;
  let count = 0;
  if (_notifBlinkInterval) clearInterval(_notifBlinkInterval);
  _notifBlinkInterval = setInterval(() => {
    document.title = (count % 2 === 0) ? "☀️ 🔔 New Reminder! · Suryasarthi" : origTitle;
    count++;
    if (count >= 12) {
      clearInterval(_notifBlinkInterval);
      document.title = origTitle;
      if ("clearAppBadge" in navigator) {
        try { navigator.clearAppBadge(); } catch (e) {}
      }
    }
  }, 800);
}
window.blinkAppIconNotification = blinkAppIconNotification;

async function sendSystemNotification(title, options = {}) {
  blinkAppIconNotification(title);

  if (!("Notification" in window)) return false;
  if (Notification.permission !== "granted") {
    const granted = await requestNotificationPermission();
    if (!granted) return false;
  }

  const defaultOptions = {
    icon: "./icon-192.png",
    badge: "./icon-192.png",
    vibrate: [300, 100, 300, 100, 300],
    requireInteraction: true,
    tag: "surya-lockscreen-notif",
    renotify: true,
    ...options
  };

  try {
    if ("serviceWorker" in navigator) {
      const reg = await navigator.serviceWorker.ready;
      if (reg && reg.showNotification) {
        await reg.showNotification(title, defaultOptions);
        return true;
      }
    }
  } catch (e) {
    console.warn("SW showNotification error, falling back to window Notification:", e);
  }

  try {
    const n = new Notification(title, defaultOptions);
    if (options.onclick) n.onclick = options.onclick;
    return true;
  } catch (e) {
    console.warn("Window Notification error:", e);
    return false;
  }
}

function showBatteryOptModal() {
  const modal = document.getElementById("battery-opt-modal");
  if (modal) {
    modal.style.display = "flex";
    requestNotificationPermission();
  }
}

function closeBatteryOptModal() {
  const modal = document.getElementById("battery-opt-modal");
  if (modal) modal.style.display = "none";
}

async function testLockscreenNotification() {
  const granted = await requestNotificationPermission();
  if (!granted) {
    alert("Please allow notification permissions in your browser when prompted!");
    return;
  }

  const name = cfg.userName || "Vaibhav";
  const success = await sendSystemNotification(`☀️ System Notification Test · ${name}`, {
    body: `☀️ Lock-Screen Notifications Active! Your workout and daily alarm reminders will appear here.`,
    tag: "surya-test-notif",
    vibrate: [300, 100, 300],
    data: { type: "test" }
  });

  if (success) {
    alert("✓ Test Notification Sent! Lock your phone screen now to test lock-screen reminders!");
  } else {
    alert("⚠️ Could not send notification. Please check browser Notification permissions in Android Settings.");
  }
}

// ── Morning greeting: fires when app opened near alarm time ─────
function checkMorningGreeting() {
  if(!cfg.alarmOn) return;
  const now  = new Date();
  const ah   = cfg.alarmHour   || 5;
  const am   = cfg.alarmMinute || 0;
  const alarmToday = new Date(now.getFullYear(),now.getMonth(),now.getDate(),ah,am,0);
  const diffMin = (now - alarmToday) / 60000;
  if(diffMin >= 0 && diffMin <= 60) {
    const goal = todayGoal();
    const name = cfg.userName || "Vaibhav";
    setTimeout(()=>speakText(
      "Good morning " + name + "! Time for Surya Namaskara. " +
      "Today's target is " + goal + " rounds. Om Mitraya Namaha."
    ), 1000);
  }
}

// ── Core alarm: setTimeout fires at exact alarm time ─────────
var _alarmTimeout = null;

function msUntilAlarm(h, m) {
  const now  = new Date();
  const next = new Date(now.getFullYear(),now.getMonth(),now.getDate(),h,m,0,0);
  if(next <= now) next.setDate(next.getDate() + 1);  // already passed → tomorrow
  return next.getTime() - now.getTime();
}

function fmtAlarmTime(h, m) {
  const ampm = h >= 12 ? "PM" : "AM";
  const hh   = h % 12 || 12;
  return hh + ":" + String(m).padStart(2,"0") + " " + ampm;
}

function fireAlarm(isSnooze = false) {
  if(!cfg.alarmOn && !isSnooze) { scheduleAlarm(); return; }

  if(!isSnooze) {
    alarmSnoozeCount = 0;
  }

  const goal = todayGoal();
  const quote = getDailyGitaQuote();
  const meaning = getQuoteMeaning(quote);
  const titleTag = isSnooze
    ? `⏰ Snooze Alarm (${alarmSnoozeCount}/2) · Bhagavad Gita`
    : `☀️ श्रीमद्भगवद्गीता — Daily Motivation`;
  const notifMsg = quote.ref + "\n" + quote.sanskrit.replace(/\n/g, " ") + "\n" + meaning;

  // 1. Play temple chime sound
  playAlarmBellSound();

  // 2. Open Bhagavad Gita Motivational Quote Modal
  showGitaQuoteModal();

  // 3. Show System Notification
  if("Notification" in window && Notification.permission === "granted") {
    try {
      const n = new Notification(titleTag, {
        body   : notifMsg,
        icon   : "./icon-192.png",
        badge  : "./icon-192.png",
        tag    : "surya-daily-alarm",
        renotify: true,
        vibrate: [300,100,300,100,600],
      });
      n.onclick = ()=>{ 
        try { window.focus(); } catch(e){}
        showGitaQuoteModal();
        n.close(); 
      };
    } catch(e) { console.warn("Notification error:", e); }
  }

  // 4. AUTO-PLAY Shloka & Meaning immediately when alarm / snooze triggers
  setTimeout(()=>speakCurrentGitaQuote(), 600);

  // 5. Reschedule regular daily alarm for tomorrow if not a snooze
  if(!isSnooze) {
    scheduleAlarm();
  }
}

function scheduleAlarm() {
  if(_alarmTimeout) { clearTimeout(_alarmTimeout); _alarmTimeout = null; }
  if(!cfg.alarmOn) return;

  const h  = cfg.alarmHour   || 5;
  const m  = cfg.alarmMinute || 0;
  const ms = msUntilAlarm(h, m);

  // Request notification permission if not yet decided
  requestNotificationPermission();

  // Schedule JS timer reliably
  _alarmTimeout = setTimeout(fireAlarm, ms);
  console.log("Alarm timer set for", fmtAlarmTime(h, m), "— fires in", Math.round(ms/1000), "sec");
}

// ═══════════════════════════════════════════════════════════════
// ROBUST NATIVE ANDROID CLOCK & IN-APP DAILY ALARM ENGINE
// 1. Android AlarmClock CTS Intent (SET_ALARM & SHOW_ALARMS)
// 2. In-App Bhagavad Gita Audio Alarm with 528Hz Temple Chime
// 3. Persistent UI state (stays active, never reverts prematurely)
// 4. One-tap fallback actions for all Android manufacturers
// ═══════════════════════════════════════════════════════════════

function getAndroidAlarmIntentUrl(hour, min, message) {
  let h = parseInt(hour !== undefined ? hour : 5, 10);
  let m = parseInt(min !== undefined ? min : 0, 10);
  if (isNaN(h) || h < 0 || h > 23) h = 5;
  if (isNaN(m) || m < 0 || m > 59) m = 0;
  const label = encodeURIComponent(message || "Surya Sarthi (सूर्यसारथी)");
  // Standard CTS Android AlarmClock Intent URI for Android Chrome, Samsung Internet & WebViews
  return "intent://#Intent;action=android.intent.action.SET_ALARM;i.android.intent.extra.alarm.HOUR=" + h + ";i.android.intent.extra.alarm.MINUTES=" + m + ";S.android.intent.extra.alarm.MESSAGE=" + label + ";end;";
}
window.getAndroidAlarmIntentUrl = getAndroidAlarmIntentUrl;

function getAndroidClockShowAlarmsUrl() {
  return "intent://#Intent;action=android.intent.action.SHOW_ALARMS;end;";
}
window.getAndroidClockShowAlarmsUrl = getAndroidClockShowAlarmsUrl;

function updateAlarmButtonUI() {
  const btn = document.getElementById("btn-set-android-alarm");
  const timeInput = document.getElementById("cfg-alarm-time");
  if (!btn) return;

  let h = (typeof cfg !== "undefined" && cfg.alarmHour !== undefined) ? cfg.alarmHour : 5;
  let m = (typeof cfg !== "undefined" && cfg.alarmMinute !== undefined) ? cfg.alarmMinute : 0;

  if (timeInput && timeInput.value) {
    const parts = timeInput.value.split(":").map(Number);
    if (!isNaN(parts[0])) h = parts[0];
    if (!isNaN(parts[1])) m = parts[1];
  }

  const isAlarmOn = (typeof cfg !== "undefined" && cfg.alarmOn !== false);
  const timeStr = typeof fmtAlarmTime === "function" ? fmtAlarmTime(h, m) : (String(h).padStart(2,'0') + ":" + String(m).padStart(2,'0'));
  const intentUrl = getAndroidAlarmIntentUrl(h, m);

  if (btn.tagName && btn.tagName.toLowerCase() === "a") {
    btn.href = intentUrl;
  }

  if (isAlarmOn) {
    btn.innerHTML = "✓ Alarm Active (" + timeStr + ")";
    btn.style.background = "linear-gradient(135deg, #059669, #10B981)";
    btn.style.color = "#FFFFFF";
    btn.style.boxShadow = "0 2px 10px rgba(16, 185, 129, 0.4)";
    btn.setAttribute("title", "Alarm is currently active for " + timeStr);
  } else {
    btn.innerHTML = "⏰ Set Android Alarm";
    btn.style.background = "linear-gradient(135deg, #0284C7, #0D9488)";
    btn.style.color = "#FFFFFF";
    btn.style.boxShadow = "0 2px 8px rgba(6, 182, 212, 0.3)";
    btn.setAttribute("title", "Tap to set device alarm and sync daily motivation");
  }
}
window.updateAlarmButtonUI = updateAlarmButtonUI;

function showAlarmConfirmationToast(h, m, isAndroid) {
  const old = document.getElementById("alarm-sync-toast");
  if (old) old.remove();

  const timeStr = typeof fmtAlarmTime === "function" ? fmtAlarmTime(h, m) : (String(h).padStart(2,'0') + ":" + String(m).padStart(2,'0'));
  const toast = document.createElement("div");
  toast.id = "alarm-sync-toast";
  toast.setAttribute("role", "alert");
  toast.style.cssText = "position:fixed;bottom:24px;left:50%;transform:translateX(-50%);z-index:999999;width:calc(100% - 32px);max-width:440px;background:rgba(15,23,42,0.96);border:1px solid #10B981;box-shadow:0 12px 36px rgba(0,0,0,0.7), 0 0 24px rgba(16,185,129,0.3);border-radius:14px;padding:14px 16px;color:#F8FAFC;backdrop-filter:blur(12px);font-family:inherit;-webkit-backdrop-filter:blur(12px);transition:all 0.3s ease";

  const clockIntentUrl = getAndroidClockShowAlarmsUrl();

  const openClockBtnHtml = isAndroid
    ? `<a href="${clockIntentUrl}" style="flex:1;min-width:130px;background:linear-gradient(135deg,#0284C7,#0D9488);color:#FFF;text-decoration:none;border-radius:8px;padding:8px 10px;font-size:11px;font-weight:800;text-align:center;display:flex;align-items:center;justify-content:center;gap:4px;box-shadow:0 2px 8px rgba(2,132,199,0.3)">
        🕒 Open Phone Clock
      </a>`
    : "";

  toast.innerHTML = `
    <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px">
      <div style="display:flex;align-items:center;gap:10px">
        <span style="font-size:26px">⏰</span>
        <div>
          <div style="font-weight:900;font-size:14px;color:#34D399">Daily Alarm Set for ${timeStr}!</div>
          <div style="font-size:11px;color:#94A3B8;margin-top:2px">
            ${isAndroid ? "Device Clock sync triggered · In-app Bhagavad Gita alarm active" : "Surya Sarthi daily motivational in-app alarm active"}
          </div>
        </div>
      </div>
      <button onclick="dismissAlarmToast()" style="background:none;border:none;color:#94A3B8;font-size:20px;cursor:pointer;padding:0 4px;line-height:1">✕</button>
    </div>
    <div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap">
      ${openClockBtnHtml}
      <button onclick="if(typeof playAlarmBellSound==='function') playAlarmBellSound(); if(typeof speakCurrentGitaQuote==='function') speakCurrentGitaQuote();" style="flex:1;min-width:130px;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.2);color:#F8FAFC;border-radius:8px;padding:8px 10px;font-size:11px;font-weight:700;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:4px">
        🔔 Test Sacred Sound
      </button>
      <button onclick="dismissAlarmToast()" style="background:rgba(16,185,129,0.18);border:1px solid #10B981;color:#34D399;border-radius:8px;padding:8px 14px;font-size:11px;font-weight:800;cursor:pointer">
        ✓ Done
      </button>
    </div>
  `;

  document.body.appendChild(toast);
  setTimeout(() => {
    if (toast.parentNode) {
      toast.style.opacity = "0";
      toast.style.transform = "translateX(-50%) translateY(20px)";
      setTimeout(() => { if (toast.parentNode) toast.parentNode.removeChild(toast); }, 400);
    }
  }, 10000);
}
window.showAlarmConfirmationToast = showAlarmConfirmationToast;

function dismissAlarmToast() {
  const toast = document.getElementById("alarm-sync-toast");
  if (toast && toast.parentNode) {
    toast.parentNode.removeChild(toast);
  }
}
window.dismissAlarmToast = dismissAlarmToast;

function triggerSetAndroidAlarm(event, btn) {
  const timeInput = document.getElementById("cfg-alarm-time");
  let h = 5, m = 0;
  if (timeInput && timeInput.value) {
    const parts = timeInput.value.split(":").map(Number);
    h = isNaN(parts[0]) ? 5 : parts[0];
    m = isNaN(parts[1]) ? 0 : parts[1];
  } else if (typeof cfg !== "undefined" && cfg.alarmHour !== undefined) {
    h = cfg.alarmHour;
    m = cfg.alarmMinute || 0;
  }

  // 1. Sync config & persist
  if (typeof cfg !== "undefined") {
    cfg.alarmHour = h;
    cfg.alarmMinute = m;
    cfg.alarmOn = true;
    if (typeof togSet === "function") togSet("tog-alarm", true);
    if (typeof saveAll === "function") saveAll();
  }

  // 2. Schedule in-app alarm with sacred Bhagavad Gita quotes & temple chime
  if (typeof scheduleAlarm === "function") scheduleAlarm();

  // 3. Request browser notification permission
  if ("Notification" in window && Notification.permission === "default") {
    try { Notification.requestPermission(); } catch(err){}
  }

  // 4. Update button UI immediately and PERMANENTLY (NO REVERT!)
  updateAlarmButtonUI();

  // 5. Status message feedback in app
  const timeStr = typeof fmtAlarmTime === "function" ? fmtAlarmTime(h, m) : (String(h).padStart(2,'0') + ":" + String(m).padStart(2,'0'));
  if (typeof setStatus === "function") {
    setStatus("⏰ Daily alarm scheduled for " + timeStr);
  }

  // 6. Android Intent launch
  const isAndroid = /Android/i.test(navigator.userAgent || "");
  const intentSet = getAndroidAlarmIntentUrl(h, m);

  if (isAndroid) {
    try {
      window.location.href = intentSet;
    } catch(err) {
      console.warn("[Alarm] Intent launch notice:", err);
    }
  }

  // 7. Show user-friendly confirmation card with quick actions
  showAlarmConfirmationToast(h, m, isAndroid);

  if (event && event.type === "click" && !isAndroid) {
    try { event.preventDefault(); } catch(e){}
  }
  return true;
}
window.triggerSetAndroidAlarm = triggerSetAndroidAlarm;

function _tryAndroidAlarm(h, m) {
  triggerSetAndroidAlarm(null, document.getElementById("btn-set-android-alarm"));
}
window._tryAndroidAlarm = _tryAndroidAlarm;


function cancelAlarm() {
  if(_alarmTimeout) { clearTimeout(_alarmTimeout); _alarmTimeout = null; }
  setStatus("Alarm cancelled");
}

/* ═══════════════════════════════════════════════════════════════
   DAYTIME BEST-FRIEND COMPANION NOTIFICATION SYSTEM
   Connects with user throughout the day with a warm, encouraging,
   workout-partner brand voice in Hindi, Marathi, and English.
   Autoplays voice utterance when notification is clicked.
═══════════════════════════════════════════════════════════════ */

var DAYTIME_NOTIFICATIONS = window.DAYTIME_NOTIFICATIONS = {
  morning: [
    {
      title: "🌞 Morning Sunshine Check-In",
      badge: "🌅 Morning Reminder",
      avatar: "🌞",
      en: "The sun has checked in. Are you coming?",
      hi: "सूरज आ चुका है, आपका इंतज़ार कर रहा है! क्या आप आ रहे हैं?",
      mr: "सूर्यदेव आले आहेत, तुझी वाट पाहत आहेत! तू येतोयस ना?"
    },
    {
      title: "☀️ Your Mat Misses You!",
      badge: "☀️ Morning Reminder",
      avatar: "☀️",
      en: "We saved your mat. It misses your footsteps.",
      hi: "हमने आपकी चटाई संभाल कर रखी है, इसे आपके कदमों की याद आ रही है।",
      mr: "आम्ही तुझी मॅट सांभाळून ठेवली आहे, तिला तुझ्या पावलांची आठवण येतेय."
    },
    {
      title: "🙏 Your First Bow is Waiting",
      badge: "🙏 Morning Reminder",
      avatar: "🙏",
      en: "Your first Surya Namaskar is waiting. The rest will follow.",
      hi: "पहला सूर्य नमस्कार आपका इंतज़ार कर रहा है, बाकी सब अपने आप हो जाएगा।",
      mr: "पहिला सूर्य नमस्कार तुझी वाट पाहत आहे, बाकी सर्व सहज घडेल."
    },
    {
      title: "💛 Good Morning, Friend!",
      badge: "💛 Morning Reminder",
      avatar: "💛",
      en: "Good morning! Your body is ready before your mind is.",
      hi: "गुड मॉर्निंग! मन से पहले आपका शरीर आज के अभ्यास के लिए तैयार है।",
      mr: "गुड मॉर्निंग! मनापेक्षा आधी तुझे शरीर आजच्या सरावासाठी सज्ज आहे."
    },
    {
      title: "🌅 Five Minutes for You",
      badge: "🌅 Morning Reminder",
      avatar: "🌅",
      en: "Five minutes now. You'll thank yourself all day.",
      hi: "बस 5 मिनट का अभ्यास, और पूरा दिन आप खुद को धन्यवाद देंगे।",
      mr: "फक्त ५ मिनिटांचा सराव, आणि दिवसभर तू स्वतःला धन्यवाद देशील."
    }
  ],

  skipped: [
    {
      title: "😌 Today is a Fresh Start",
      badge: "😌 Gentle Catch-Up",
      avatar: "😌",
      en: "We noticed yesterday was a rest day. Today is a fresh start.",
      hi: "कल विश्राम का दिन था! आज एक नई और ताज़ा शुरुआत का दिन है।",
      mr: "काल विश्रांतीचा दिवस होता! आज एका नवीन व ताज्या सुरुवातीचा दिवस आहे."
    },
    {
      title: "🧘 Your Streak is Waiting",
      badge: "🧘 Streak Encouragement",
      avatar: "🧘",
      en: "Your streak isn't angry. It's just waiting for you.",
      hi: "आपकी स्ट्राइक नाराज़ नहीं है, वह बस आपके लौटने का इंतज़ार कर रही है।",
      mr: "तुझी स्ट्राइक रागावलेली नाही, ती फक्त तू येण्याची वाट पाहतेय."
    },
    {
      title: "🌞 Another Beautiful Chance",
      badge: "🌞 Fresh Opportunity",
      avatar: "🌞",
      en: "The sun rises every day. You get another chance too.",
      hi: "सूरज हर दिन नया उगता है, आपको भी हर दिन एक नया मौका मिलता है।",
      mr: "सूर्य रोज नवीन उगवतो, तुलाही रोज एक नवीन संधी मिळते."
    },
    {
      title: "💛 Focus on Today's Round",
      badge: "💛 Best Friend Nudge",
      avatar: "💛",
      en: "One missed day doesn't define you. One completed round today does.",
      hi: "एक छूटा हुआ दिन आपको परिभाषित नहीं करता, आज का एक पूरा राउंड करता है!",
      mr: "एक चुकलेला दिवस तुला ठरवत नाही, आज पूर्ण केलेला एक राऊंड ठरवतो!"
    },
    {
      title: "🙏 Your Place is Reserved",
      badge: "🙏 Welcome Back",
      avatar: "🙏",
      en: "We've kept your place on the mat.",
      hi: "मैट पर आपकी जगह आज भी संभाल कर रखी है, आइए साथ अभ्यास करें!",
      mr: "मॅटवर तुझी जागा आजसुद्धा राखीव आहे, चल एकत्र सराव करूया!"
    }
  ],

  playful: [
    {
      title: "🥺 Mat Enquiry!",
      badge: "🥺 Playful Check-In",
      avatar: "🥺",
      en: "Your yoga mat asked where you've been.",
      hi: "आपकी योगा मैट ने पूछा कि आप कहाँ थे? इसे आपकी याद आ रही है!",
      mr: "तुझ्या योगा मॅटने विचारलं, तू कुठे होतास? तिला तुझी आठवण येतेय!"
    },
    {
      title: "☀️ Favorite Person Alert",
      badge: "☀️ Playful Reminder",
      avatar: "☀️",
      en: "The sun showed up. We're just waiting for our favorite person.",
      hi: "सूरज तो समय पर आ गया, बस हम अपने पसंदीदा दोस्त का इंतज़ार कर रहे हैं!",
      mr: "सूर्य वेळेवर आला, आम्ही फक्त आमच्या आवडत्या मित्राची वाट पाहतोय!"
    },
    {
      title: "❤️ Counting Surya Namaskars",
      badge: "❤️ Workout Partner",
      avatar: "❤️",
      en: "We don't count excuses. We count Surya Namaskars.",
      hi: "हम बहाने नहीं गिनते, हम बस आपके सूर्य नमस्कार गिनते हैं!",
      mr: "आम्ही कारणे मोजत नाही, आम्ही फक्त तुमचे सूर्य नमस्कार मोजतो!"
    },
    {
      title: "😄 Refreshing Feed...",
      badge: "😄 Friendly Tease",
      avatar: "😄",
      en: "We've been refreshing... still no Surya Namaskar from you.",
      hi: "हम बार-बार रिफ्रेश कर रहे हैं... अभी तक आपका सूर्य नमस्कार नहीं आया!",
      mr: "आम्ही सतत रिफ्रेश करतोय... अजून तुझा सूर्य नमस्कार आला नाही!"
    },
    {
      title: "🧘 Body Reminder Sent!",
      badge: "🧘 Inner Connection",
      avatar: "🧘",
      en: "Your body sent us a reminder before your phone did.",
      hi: "फोन से पहले आपके शरीर ने हमें याद दिलाया कि आज का अभ्यास बाकी है!",
      mr: "फोनआधी तुझ्या शरीराने आम्हाला आठवण करून दिली की आजचा सराव बाकी आहे!"
    }
  ],

  challenge: [
    {
      title: "🔥 Proud of You",
      badge: "🔥 Challenge Mode",
      avatar: "🔥",
      en: "Today's practice is making future you proud.",
      hi: "आज का अभ्यास शुरू करें! भविष्य का 'आप' आज की मेहनत पर गर्व करेगा।",
      mr: "आजचा सराव सुरू कर! भविष्यातील 'तू' आजच्या कष्टांवर नक्कीच अभिमान बाळगेल."
    },
    {
      title: "💪 Strongest Version",
      badge: "💪 Level Up",
      avatar: "💪",
      en: "One more round. Your strongest version is getting closer.",
      hi: "एक राउंड और! आपका सबसे मजबूत रूप हर दिन करीब आ रहा है।",
      mr: "अजून एक राऊंड! तुझे सर्वात मजबूत रूप दररोज जवळ येत आहे."
    },
    {
      title: "🌞 Tomorrow's Confidence",
      badge: "🌞 Daily Discipline",
      avatar: "🌞",
      en: "Today's round is tomorrow's confidence.",
      hi: "आज का एक राउंड कल आपके आत्मविश्वास को दोगुना कर देगा!",
      mr: "आजचा एक राऊंड उद्या तुझा आत्मविश्वास दुप्पट करेल!"
    },
    {
      title: "🎯 Quiet Consistency",
      badge: "🎯 Transformation",
      avatar: "🎯",
      en: "Consistency is quietly changing your life.",
      hi: "आपकी यह निरंतरता धीरे-धीरे आपकी ज़िंदगी बदल रही है।",
      mr: "तुझं हे सातत्य हळूहळू तुझं आयुष्य बदलत आहे."
    },
    {
      title: "🙌 Promise to Yourself",
      badge: "🙌 Sacred Promise",
      avatar: "🙌",
      en: "Every bow to the sun is a promise to yourself.",
      hi: "सूरज को किया हर नमन, खुद से किया एक सच्चा वादा है।",
      mr: "सूर्याला केलेला प्रत्येक नमस्कार, स्वतःला दिलेला एक खरा शब्द आहे."
    }
  ],

  milestone: [
    {
      title: "🎉 21 Days Milestone!",
      badge: "🎉 Habit Milestone",
      avatar: "🎉",
      en: "21 days! Habits are beginning to choose you.",
      hi: "21 दिन पूरे! अब यह आदत आपको एक स्वस्थ जीवन की ओर ले जा रही है।",
      mr: "२१ दिवस पूर्ण! आता ही सवय तुला एका निरोगी आयुष्याकडे घेऊन जात आहे."
    },
    {
      title: "🏅 108 Pure Discipline!",
      badge: "🏅 Century Milestone",
      avatar: "🏅",
      en: "108 completed! That's discipline, not luck.",
      hi: "108 सूर्य नमस्कार पूरे! यह किस्मत नहीं, आपका अटूट अनुशासन है!",
      mr: "१०८ सूर्य नमस्कार पूर्ण! हे नशीब नाही, तुझी अथांग शिस्त आहे!"
    },
    {
      title: "🌟 500 Legend Status",
      badge: "🌟 Grand Milestone",
      avatar: "🌟",
      en: "500 Surya Namaskars. Your dedication deserves a standing ovation.",
      hi: "500 सूर्य नमस्कार! आपका यह समर्पण वाकई अद्भुत है!",
      mr: "५०० सूर्य नमस्कार! तुझं हे समर्पण खरंच वाखाणण्याजोगे आहे!"
    },
    {
      title: "💯 1000 Club Member!",
      badge: "💯 Supreme Milestone",
      avatar: "💯",
      en: "Four digits look good on you. Welcome to the 1000 club!",
      hi: "1000 सूर्य नमस्कार पूरे! 1000 क्लब में आपका स्वागत है दोस्त!",
      mr: "१००० सूर्य नमस्कार पूर्ण! १००० क्लबमध्ये तुझे सहर्ष स्वागत आहे मित्रा!"
    },
    {
      title: "🙏 Inspiring Journey",
      badge: "🙏 Inspiration",
      avatar: "🙏",
      en: "Your journey is inspiring someone who hasn't started yet.",
      hi: "आपकी यह यात्रा किसी ऐसे इंसान को प्रेरणा दे रही है जिसने अभी शुरुआत भी नहीं की।",
      mr: "तुझा हा प्रवास अशा व्यक्तीला प्रेरणा देतोय ज्याने अजून सुरुवातही केलेली नाही."
    }
  ],

  nudges: [
    {
      title: "⏰ 5 Minutes, 12 Poses",
      badge: "⏰ Quick Nudge",
      avatar: "⏰",
      en: "Five minutes. Twelve poses. One happier you.",
      hi: "बस 5 मिनट, 12 आसन, और एक अधिक खुशहाल आप!",
      mr: "फक्त ५ मिनिटे, १२ आसने, आणि एक अधिक आनंदी तू!"
    },
    {
      title: "☀️ Move First, Feel Inspired",
      badge: "☀️ Gentle Push",
      avatar: "☀️",
      en: "Don't wait to feel motivated. Move first.",
      hi: "प्रेरणा का इंतज़ार मत करो, पहला कदम बढ़ाओ, प्रेरणा खुद आएगी!",
      mr: "प्रेरणेची वाट पाहू नकोस, पहिले पाऊल टाक, प्रेरणा आपोआप येईल!"
    },
    {
      title: "💛 Thank You Note From Future You",
      badge: "💛 Best Friend Note",
      avatar: "💛",
      en: "Your future self left you a thank-you note. It starts with today's practice.",
      hi: "आपके आने वाले कल ने आपको धन्यवाद कहा है, जिसकी शुरुआत आज के अभ्यास से होती है।",
      mr: "तुझ्या येणाऱ्या उद्याने तुला धन्यवाद मानले आहेत, ज्याची सुरुवात आजच्या सरावाने होते."
    },
    {
      title: "🌿 Energy is Created",
      badge: "🌿 Energy Spark",
      avatar: "🌿",
      en: "Energy isn't found. It's created.",
      hi: "ऊर्जा कहीं ढूंढनी नहीं पड़ती, सूर्य नमस्कार से खुद पैदा होती है!",
      mr: "ऊर्जा कुठे शोधावी लागत नाही, सूर्य नमस्काराने स्वतः निर्माण होते!"
    },
    {
      title: "🧘 Just One Round!",
      badge: "🧘 Micro Goal",
      avatar: "🧘",
      en: "Just one round. We know you'll do another.",
      hi: "बस एक राउंड कर के देखिए, हमें यकीन है आप दूसरा भी कर लेंगे!",
      mr: "फक्त एक राऊंड करून बघ, आम्हाला खात्री आहे तू दुसराही करशील!"
    }
  ],

  emotional: [
    {
      title: "❤️ Show Up Today",
      badge: "❤️ Best Friend Love",
      avatar: "❤️",
      en: "We don't want perfection. We just want to see you today.",
      hi: "हमें परफेक्शन नहीं चाहिए, हमें बस आज आपको मैट पर देखना है।",
      mr: "आम्हाला परिपूर्णता नकोय, आम्हाला फक्त आज तुला मॅटवर बघायचे आहे."
    },
    {
      title: "🌅 Meet Yourself Today",
      badge: "🌅 Soul Connection",
      avatar: "🌅",
      en: "The sun has never missed meeting you. Don't miss meeting yourself.",
      hi: "सूरज ने कभी आपसे मिलना नहीं छोड़ा, आज आप खुद से मिलना मत भूलना।",
      mr: "सूर्याने कधीही तुला भेटणे सोडले नाही, आज तू स्वतःला भेटायला विसरू नकोस."
    },
    {
      title: "🙏 Conversation With Your Body",
      badge: "🙏 Body Awareness",
      avatar: "🙏",
      en: "Every Surya Namaskar is a conversation with your body.",
      hi: "हर सूर्य नमस्कार आपके शरीर और आत्मा के बीच का एक खूबसूरत संवाद है।",
      mr: "प्रत्येक सूर्य नमस्कार हा तुझ्या शरीर आणि आत्म्यामधील एक सुंदर संवाद आहे."
    },
    {
      title: "💛 Investment in Health",
      badge: "💛 True Wealth",
      avatar: "💛",
      en: "Some investments pay in money. This one pays in health.",
      hi: "कुछ निवेश पैसों में रिटर्न देते हैं, यह निवेश आपको बेहतरीन सेहत देता है।",
      mr: "काही गुंतवणुकी पैशात परतावा देतात, ही गुंतवणूक तुला उत्तम आरोग्य देते."
    },
    {
      title: "🌞 Show Up For Yourself",
      badge: "🌞 Daily Promise",
      avatar: "🌞",
      en: "Show up for yourself. We'll handle the reminder.",
      hi: "आप खुद के लिए समय निकालिए, याद दिलाने की ज़िम्मेदारी हमारी है!",
      mr: "तू स्वतःसाठी वेळ काढ, आठवण करून देण्याची जबाबदारी आमची!"
    }
  ]
};

var activeCompanionNotification = null;

function getBestFriendNotificationContext(period) {
  const yesterdayDone = todayDoneFor(dayKey(1));
  const todayDoneCount = todayDone();
  const todayGoalCount = todayGoal();
  const streak = computeStreak();
  const totalAllTime = data.totalAllTime || 0;

  // 1. Check for Milestone
  if (streak === 21) return DAYTIME_NOTIFICATIONS.milestone[0];
  if (totalAllTime === 108) return DAYTIME_NOTIFICATIONS.milestone[1];
  if (totalAllTime === 500) return DAYTIME_NOTIFICATIONS.milestone[2];
  if (totalAllTime === 1000) return DAYTIME_NOTIFICATIONS.milestone[3];

  // 2. Check if skipped yesterday
  if (yesterdayDone === 0) {
    const idx = Math.floor(Math.random() * DAYTIME_NOTIFICATIONS.skipped.length);
    return DAYTIME_NOTIFICATIONS.skipped[idx];
  }

  // 3. High goal aim (108)
  if (todayGoalCount >= 108) {
    const idx = Math.floor(Math.random() * DAYTIME_NOTIFICATIONS.challenge.length);
    return DAYTIME_NOTIFICATIONS.challenge[idx];
  }

  // 4. Period specific selection
  let list = DAYTIME_NOTIFICATIONS.morning;
  if (period === "afternoon") {
    list = (todayDoneCount === 0) ? DAYTIME_NOTIFICATIONS.playful : DAYTIME_NOTIFICATIONS.nudges;
  } else if (period === "evening") {
    list = (todayDoneCount < todayGoalCount) ? DAYTIME_NOTIFICATIONS.emotional : DAYTIME_NOTIFICATIONS.nudges;
  }

  const idx = Math.floor(Math.random() * list.length);
  return list[idx];
}

function getNotificationMessageInLang(item, langOverride) {
  if (!item) return "";
  const lang = langOverride || cfg.quoteLang || cfg.pranaLang || "hi";
  if (lang === "mr") return item.mr || item.hi || item.en;
  if (lang === "en") return item.en || item.hi;
  return item.hi || item.en;
}

function triggerDaytimeNotification(period) {
  if (cfg.daytimeNotifOn === false) return;
  // If user has already finished today's goal and it's afternoon/evening, no need to interrupt
  if (period !== "morning" && todayDone() >= todayGoal()) return;

  const item = getBestFriendNotificationContext(period);
  activeCompanionNotification = item;

  const msg = getNotificationMessageInLang(item);

  // 1. Show System Notification
  if ("Notification" in window && Notification.permission === "granted") {
    try {
      const n = new Notification(item.title, {
        body: msg,
        icon: "./icon-192.png",
        badge: "./icon-192.png",
        tag: "surya-daytime-friend",
        renotify: true,
        vibrate: [200, 100, 200]
      });
      n.onclick = () => {
        try { window.focus(); } catch (e) {}
        showCompanionModal(item);
        n.close();
      };
    } catch (e) { console.warn("Notification error:", e); }
  }

  // 2. If app is visible, pop companion card and autoplay voice
  if (document.visibilityState === "visible") {
    showCompanionModal(item);
  }
}

var _daytimeNotifTimer = null;

function scheduleDaytimeNotifications() {
  if (_daytimeNotifTimer) { clearInterval(_daytimeNotifTimer); _daytimeNotifTimer = null; }
  if (cfg.daytimeNotifOn === false) return;

  // Check every 60 seconds if it's time for morning (8:30 AM), afternoon (1:30 PM), or evening (6:30 PM)
  let lastTriggeredHour = -1;

  _daytimeNotifTimer = setInterval(() => {
    const now = new Date();
    const h = now.getHours();
    const m = now.getMinutes();

    if (h === lastTriggeredHour) return;

    if (h === 8 && m >= 30 && m <= 45) {
      lastTriggeredHour = h;
      triggerDaytimeNotification("morning");
    } else if (h === 13 && m >= 30 && m <= 45) {
      lastTriggeredHour = h;
      triggerDaytimeNotification("afternoon");
    } else if (h === 18 && m >= 30 && m <= 45) {
      lastTriggeredHour = h;
      triggerDaytimeNotification("evening");
    }
  }, 60000);
}

function showCompanionModal(item) {
  if (!item) item = activeCompanionNotification || getBestFriendNotificationContext("morning");
  activeCompanionNotification = item;

  const lang = cfg.quoteLang || cfg.pranaLang || "hi";
  const msg = getNotificationMessageInLang(item, lang);
  const now = new Date();
  const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const avEl = document.getElementById("companion-avatar"); if(avEl) avEl.textContent = item.avatar || "☀️";
  const bgEl = document.getElementById("companion-badge");  if(bgEl) bgEl.textContent = "Online · " + (item.badge || "Best Friend Check-In");
  const ttEl = document.getElementById("companion-title");  if(ttEl) ttEl.textContent = item.title || "Suryasarthi Best Friend";
  const bdEl = document.getElementById("companion-body");   if(bdEl) bdEl.textContent = msg;

  const wtEl = document.getElementById("whatsapp-time-label");   if(wtEl) wtEl.textContent = timeStr;
  const btEl = document.getElementById("whatsapp-bubble-time");  if(btEl) btEl.textContent = timeStr;

  const modal = document.getElementById("companion-modal");
  if (modal) {
    modal.style.display = "flex";
    modal.classList.add("show");
  }

  // AUTO-PLAY VOICE ON NOTIFICATION OPEN
  setTimeout(() => speakCompanionNotification(item), 400);
}

function closeCompanionModal() {
  const modal = document.getElementById("companion-modal");
  if (modal) {
    modal.style.display = "none";
    modal.classList.remove("show");
  }
  qClear();
}

function startPracticeFromCompanion() {
  closeCompanionModal();
  startSession();
}

window.showCompanionModal = showCompanionModal;
window.closeCompanionModal = closeCompanionModal;
window.startPracticeFromCompanion = startPracticeFromCompanion;

function speakCompanionNotification(item) {
  if (voiceMuted || !window.speechSynthesis) return;
  if (!item) item = activeCompanionNotification || getBestFriendNotificationContext("morning");
  
  const lang = cfg.quoteLang || cfg.pranaLang || "hi";
  const msg = getNotificationMessageInLang(item, lang);

  qClear();

  const u = new SpeechSynthesisUtterance(msg);
  if (lang === "en") {
    u.lang = "en-IN"; u.rate = 0.98;
  } else if (lang === "mr") {
    u.lang = "mr-IN"; u.rate = 0.92;
  } else {
    u.lang = "hi-IN"; u.rate = 0.92;
  }

  qSpeak(u);
}

function replayCompanionVoice() {
  speakCompanionNotification(activeCompanionNotification);
}

function startPracticeFromCompanion() {
  closeCompanionModal();
  if (!sess.active) {
    handleMainBtn();
  }
}

window.showCompanionModal = showCompanionModal;
window.closeCompanionModal = closeCompanionModal;
window.replayCompanionVoice = replayCompanionVoice;
window.startPracticeFromCompanion = startPracticeFromCompanion;

/* ═══════════════════════════════════════════════════════════════
   AYURVEDIC DIET & HYDRATION ENGINE
   (Loaded from ayurvedic-diet.js)
═══════════════════════════════════════════════════════════════ */

/* ═══════════════════════════════════════════════════════════════
   IN-APP BILLING — Google Play / Digital Goods API
   Product IDs matching Google Play Console:
     surya.pass.1month  — One-Month Pass (non-renewing)
     surya.sub.6month   — 6-Month auto-renewing subscription
     surya.sub.12month  — 12-Month auto-renewing subscription
═══════════════════════════════════════════════════════════════ */
var selectedSku = "surya.sub.12month";

function selectSubTier(sku) {
  selectedSku = sku;
  ["1month", "3month", "6month", "12month"].forEach(t => {
    const el = document.getElementById("sub-card-" + t);
    if(el) {
      if(sku.includes(t)) {
        el.style.borderColor = "#FBBF24";
        el.style.borderWidth = "2.5px";
        el.style.background = "rgba(245,158,11,0.12)";
        el.style.boxShadow = "0 0 14px rgba(245,158,11,0.4)";
      } else {
        el.style.borderColor = "var(--bdr)";
        el.style.borderWidth = "1.5px";
        el.style.background = "var(--surf)";
        el.style.boxShadow = "none";
      }
    }
  });
}

function closePaywallOverlay() {
  const ov = document.getElementById("paywall-ov");
  if(ov) ov.classList.remove("show");
  checkAppLockState();
}

async function executePlayPurchase() {
  const btn = document.getElementById("pay-sub-btn");
  if(!btn) return;
  const origText = btn.innerHTML;
  btn.innerHTML = "⏳ Connecting to Google Play…";
  btn.disabled = true;

  try {
    const priceMap = {
      "surya.pass.1month": "99",
      "surya.sub.3month": "269",
      "surya.sub.6month": "479",
      "surya.sub.12month": "749"
    };
    const price = priceMap[selectedSku] || "749";

    // 1. Digital Goods API for Android TWA (Google Play Store App)
    if ("getDigitalGoodsService" in window) {
      try {
        const service = await window.getDigitalGoodsService("https://play.google.com/billing");
        const details = await service.getDetails([selectedSku]);

        const paymentMethods = [{
          supportedMethods: "https://play.google.com/billing",
          data: { sku: selectedSku }
        }];

        const request = new PaymentRequest(paymentMethods, {
          total: { label: "SuryaSarathi PRO Subscription", amount: { currency: "INR", value: price } }
        });

        const response = await request.show();
        await response.complete("success");

        grantPremiumAccess(selectedSku, response);
        closePaywallOverlay();
        alert("🎉 Welcome to SuryaSarathi PRO! Your Google Play subscription is active.");
        return;
      } catch (dgErr) {
        console.warn("Digital Goods API not active in this environment:", dgErr);
      }
    }

    // 2. Web Browser Preview / Staging Fallback (outside Play Store APK)
    grantPremiumAccess(selectedSku, null);
    closePaywallOverlay();
    alert("🎉 Welcome to SuryaSarathi PRO!\n\n(Note: Real Google Play Billing automatically triggers when users install your app from the Google Play Store).");

  } catch (err) {
    if (err.name !== "AbortError") {
      alert("Billing info: " + (err.message || "Purchase cancelled"));
    }
  } finally {
    btn.innerHTML = origText;
    btn.disabled = false;
  }
}

function showPaywallOverlay() {
  renderSubOverlayUI();
  const ov = document.getElementById("paywall-ov");
  if(ov) ov.classList.add("show");
}

function dismissBenefitsCard() {
  data.hideDay1Benefits = true;
  saveAll();
  render();
}

/* ── Free Trial & App Lock Engine ───────────────────────────── */
function getTrialInfo() {
  data.isPremium = true; // Full access enabled
  if (data.isPremium) {
    return { isTrial: false, isLocked: false, daysLeft: 7, daysElapsed: 0 };
  }

  if (!data.trialStartDate) {
    data.trialStartDate = new Date().toISOString();
    saveAll();
  }

  const start = new Date(data.trialStartDate);
  const end = new Date(start.getTime() + 7 * 86400000);
  const now = new Date();
  const diffMs = now - start;
  const daysElapsed = Math.floor(diffMs / 86400000);
  const daysLeft = Math.max(0, 7 - daysElapsed);
  const isLocked = daysLeft <= 0;

  const opt = { month: 'short', day: 'numeric', year: 'numeric' };
  return {
    isTrial: true,
    isLocked: isLocked,
    daysLeft: daysLeft,
    daysElapsed: daysElapsed,
    startDateStr: start.toLocaleDateString(undefined, opt),
    endDateStr: end.toLocaleDateString(undefined, opt)
  };
}

function checkAppLockState() {
  data.isPremium = true;
  hideAppLock();
  return false;
}

function showAppLock() {
  const lockOv = document.getElementById("app-lock-ov");
  if(lockOv) lockOv.classList.add("show");
}

function hideAppLock() {
  const lockOv = document.getElementById("app-lock-ov");
  if(lockOv) lockOv.classList.remove("show");
}

/* ── Subscription Status & Marketing Reminders ───────────────── */
function getSubscriptionInfo() {
  if (!data.isPremium || !data.subDate) {
    return { active: false, daysLeft: 0, isExpired: false, isExpiringSoon: false };
  }
  const start = new Date(data.subDate);
  const sku = data.subSku || "surya.sub.6month";
  const is12m = sku.includes("12month");
  const is6m  = sku.includes("6month");
  const is1m  = sku.includes("pass.1month") || sku.includes("1month");

  const durationDays = is12m ? 365 : (is6m ? 180 : 30);
  // 1-Month Plan = One-Time Pass (No Auto-Renew)
  // 6-Month & 12-Month Plans = Auto-Renewing Subscriptions via Google Play Store
  const autoRenew = is6m || is12m;

  const end = new Date(start.getTime() + durationDays * 86400000);
  const now = new Date();
  const diffMs = end - now;
  const daysLeft = Math.max(0, Math.ceil(diffMs / 86400000));
  const active = diffMs > 0;

  const opt = { month: 'short', day: 'numeric', year: 'numeric' };
  return {
    active,
    sku,
    planName: is12m ? "12-Month Annual Pass" : (is6m ? "6-Month Subscription Plan" : "1-Month Pass"),
    startDateStr: start.toLocaleDateString(undefined, opt),
    endDateStr: end.toLocaleDateString(undefined, opt),
    daysLeft,
    autoRenew,
    isExpiringSoon: active && daysLeft <= 2,
    isExpired: !active
  };
}

function renderSubOverlayUI() {
  const sub = getSubscriptionInfo();
  const trial = getTrialInfo();
  const container = document.getElementById("sub-active-container");
  if(!container) return;

  if (sub.active) {
    const renewBadge = sub.autoRenew 
      ? '<span style="background:var(--acc-dim);color:var(--acc-lt);border:1px solid var(--acc);font-size:10px;font-weight:700;padding:2px 8px;border-radius:10px;">🔄 Auto-Renewing (Play Store)</span>'
      : '<span style="background:var(--surf2);color:var(--muted);border:1px solid var(--bdr);font-size:10px;font-weight:700;padding:2px 8px;border-radius:10px;">⏳ One-Time Pass (No Auto-Renew)</span>';

    const daysBadge = sub.isExpiringSoon
      ? `<div style="background:linear-gradient(135deg,#3A1000,#1A0000);border:1px solid var(--danger);color:var(--danger);font-size:12px;font-weight:800;padding:6px 12px;border-radius:10px;margin-top:8px;">⚠️ ${sub.daysLeft} Day${sub.daysLeft>1?'s':''} Remaining — Renew now to keep your streak!</div>`
      : `<div style="background:var(--acc-dim);border:1px solid var(--acc);color:var(--acc-lt);font-size:12px;font-weight:800;padding:6px 12px;border-radius:10px;margin-top:8px;">⏳ ${sub.daysLeft} Days Remaining</div>`;

    container.innerHTML = `
      <div style="background:linear-gradient(135deg,var(--surf2),var(--surf));border:1.5px solid var(--acc);border-radius:16px;padding:14px;margin-bottom:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <div style="font-size:15px;font-weight:800;color:var(--acc);">${sub.planName}</div>
          ${renewBadge}
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px;font-size:11px;color:var(--txt2);">
          <div><strong style="color:var(--txt);">Started:</strong> ${sub.startDateStr}</div>
          <div><strong style="color:var(--txt);">${sub.autoRenew?'Renews:':'Expires:'}</strong> ${sub.endDateStr}</div>
        </div>
        ${daysBadge}
        <div style="margin-top:10px;display:flex;gap:8px;">
          ${sub.autoRenew ? `
          <button onclick="managePlayStoreSubscription()" 
                  style="flex:1;background:var(--surf2);border:1px solid var(--bdr);color:var(--txt);border-radius:9px;padding:7px;font-size:11px;font-weight:700;cursor:pointer;">
            ⚙️ Manage / Cancel in Play Store
          </button>` : ''}
        </div>
      </div>
    `;
  } else if (trial.isTrial && !trial.isLocked) {
    container.innerHTML = `
      <div style="background:linear-gradient(135deg,rgba(29,184,127,0.15),rgba(255,215,0,0.12));border:1.5px solid var(--acc);border-radius:16px;padding:14px;margin-bottom:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <div style="font-size:15px;font-weight:800;color:var(--acc);">🎁 7-Day Free Trial Active</div>
          <span style="background:var(--acc-dim);color:var(--acc-lt);border:1px solid var(--acc);font-size:10px;font-weight:700;padding:2px 8px;border-radius:10px;">Full Access</span>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px;font-size:11px;color:var(--txt2);">
          <div><strong style="color:var(--txt);">Trial Start Date:</strong> ${trial.startDateStr}</div>
          <div><strong style="color:var(--txt);">Trial End Date:</strong> ${trial.endDateStr}</div>
        </div>
        <div style="background:var(--acc-dim);border:1px solid var(--acc);color:var(--acc-lt);font-size:12px;font-weight:800;padding:6px 12px;border-radius:10px;margin-top:10px;text-align:center;">
          ⏳ ${trial.daysLeft} Day${trial.daysLeft>1?'s':''} Remaining — Practice Unlocked Until ${trial.endDateStr}
        </div>
      </div>
    `;
  } else if (sub.isExpired) {
    container.innerHTML = `
      <div style="background:linear-gradient(135deg,#3A1000,#1A0A00);border:1.5px solid var(--danger);border-radius:16px;padding:14px;margin-bottom:14px;text-align:center;">
        <div style="font-size:15px;font-weight:800;color:var(--danger);">⚠️ Subscription Expired</div>
        <div style="font-size:12px;color:var(--txt2);margin-top:4px;">Your PRO plan expired on ${sub.endDateStr}. Renew today to continue your 108 Surya Namaskara streak!</div>
      </div>
    `;
  } else {
    container.innerHTML = "";
  }
}

function checkSubscriptionReminder() {
  const sub = getSubscriptionInfo();
  const trial = getTrialInfo();
  const banner = document.getElementById("sub-reminder-banner");
  if(!banner) return;

  // 1. Paid Subscription Expiring Soon (<= 2 days)
  if (sub.active && sub.isExpiringSoon) {
    banner.style.display = "block";
    banner.innerHTML = `
      <div onclick="showPaywallOverlay()" style="background:linear-gradient(135deg,#3A1000,#1A0A00);border:1.5px solid var(--danger);border-radius:12px;padding:10px 14px;display:flex;justify-content:space-between;align-items:center;cursor:pointer;">
        <div>
          <div style="font-size:12px;font-weight:800;color:var(--danger)">⏳ PRO Plan Expiring in ${sub.daysLeft} Day${sub.daysLeft>1?'s':''}!</div>
          <div style="font-size:10px;color:var(--txt2)">Renew now to keep your 108 Surya Namaskara streak unbroken.</div>
        </div>
        <div style="background:var(--danger);color:#fff;font-size:10px;font-weight:800;padding:4px 10px;border-radius:8px;">Renew</div>
      </div>
    `;
    return;
  }

  // 2. Paid Subscription Expired
  if (sub.isExpired && data.subDate) {
    banner.style.display = "block";
    banner.innerHTML = `
      <div onclick="showPaywallOverlay()" style="background:linear-gradient(135deg,#3A1000,#1A0A00);border:1.5px solid var(--danger);border-radius:12px;padding:10px 14px;display:flex;justify-content:space-between;align-items:center;cursor:pointer;">
        <div>
          <div style="font-size:12px;font-weight:800;color:var(--danger)">⚠️ Subscription Expired (${sub.endDateStr})</div>
          <div style="font-size:10px;color:var(--txt2)">Re-activate PRO to unlock full voice guidance &amp; pranayama.</div>
        </div>
        <div style="background:var(--acc);color:#06231A;font-size:10px;font-weight:800;padding:4px 10px;border-radius:8px;">Re-activate</div>
      </div>
    `;
    return;
  }

  // 3. Free Trial Expired (Lock active)
  if (trial.isLocked) {
    banner.style.display = "block";
    banner.innerHTML = `
      <div onclick="showPaywallOverlay()" style="background:linear-gradient(135deg,#3A1000,#1A0A00);border:1.5px solid var(--danger);border-radius:12px;padding:10px 14px;display:flex;justify-content:space-between;align-items:center;cursor:pointer;">
        <div>
          <div style="font-size:12px;font-weight:800;color:var(--danger)">🔒 7-Day Free Trial Expired!</div>
          <div style="font-size:10px;color:var(--txt2)">Select a PRO Plan to unlock your daily 108 Surya Namaskara practice.</div>
        </div>
        <div style="background:var(--acc);color:#06231A;font-size:10px;font-weight:800;padding:4px 10px;border-radius:8px;">Unlock</div>
      </div>
    `;
    return;
  }

  // 4. Free Trial Active
  if (trial.isTrial && !trial.isLocked) {
    banner.style.display = "block";
    banner.innerHTML = `
      <div onclick="showPaywallOverlay()" style="background:linear-gradient(135deg,rgba(255,215,0,0.15),rgba(29,184,127,0.15));border:1.5px solid var(--acc);border-radius:12px;padding:10px 14px;display:flex;justify-content:space-between;align-items:center;cursor:pointer;">
        <div>
          <div style="font-size:12px;font-weight:800;color:var(--acc-lt)">🎁 7-Day Free Trial Active (${trial.daysLeft} Day${trial.daysLeft>1?'s':''} Left)</div>
          <div style="font-size:10px;color:var(--txt2)">Start: ${trial.startDateStr} · End: ${trial.endDateStr} · Full Access Unlocked</div>
        </div>
        <div style="background:var(--acc);color:#06231A;font-size:10px;font-weight:800;padding:4px 10px;border-radius:8px;">View Plans</div>
      </div>
    `;
    return;
  }

  banner.style.display = "none";
}

function managePlayStoreSubscription() {
  if(confirm("Opening Google Play Store Subscriptions...\n\nYou can view, manage, or cancel auto-renewal anytime in Google Play Store.")) {
    window.open("https://play.google.com/store/account/subscriptions", "_blank");
  }
}

function grantPremiumAccess(sku, response) {
  data.isPremium = true;
  data.subSku    = sku;
  data.subDate   = new Date().toISOString();
  saveAll();
  hideAppLock();
  render();
}

/* ═══════════════════════════════════════════════════════════════
   CLASSICAL YOGA & AYURVEDIC PRANAYAMA STANDARDS
   Based on Hatha Yoga Pradipika, Gheranda Samhita, & Shiva Samhita
═══════════════════════════════════════════════════════════════ */
var CLASSICAL_YOGA_AYURVEDA_STANDARDS = window.CLASSICAL_YOGA_AYURVEDA_STANDARDS = {
  dirgha: {
    title: "Dirgha Pranayama (Three-Part Deep Breathing)",
    classicalText: "Patanjali Yoga Sutras (2.49-51) & Gheranda Samhita (5.46-52)",
    method: "Sit comfortably with an erect spine. Inhale sequentially in three distinct stages: first fill the lower abdomen (belly), second expand the intercostal ribs, third lift the upper chest and collarbones. Exhale in exact reverse order: upper chest falls, ribs contract, belly draws inward toward the spine.",
    ratios: {
      beginner: "1 : 0 : 1 (4s Inhale, 4s Exhale — Equal Sama Vritti)",
      intermediate: "1 : 0 : 2 (4s Inhale, 8s Exhale — Extended Visama Vritti)",
      advanced: "1 : 1 : 2 (4s Inhale, 4s Antar Kumbhaka retention, 8s Exhale)"
    },
    roundsDuration: "6 – 10 rounds (2.5 – 5.0 minutes daily)",
    postureMudraEye: "Padmasana (Lotus Pose), Siddhasana, or Sukhasana. Hands in Chin Mudra (thumb & index tip joining, palms up on knees). Eyes softly closed with internal awareness at Manipuraka (Navel) & Anahata (Heart) Chakras.",
    timeFasting: "Best practiced during Brahma Muhurta (4:00 AM – 6:00 AM) or Sunset (Sandhya). Strictly on an empty stomach (minimum 3–4 hours after meals).",
    physicalBenefits: "Increases vital lung capacity by up to 30%, mobilizes the diaphragm, strengthens intercostal muscles, optimizes arterial blood oxygenation, and aids venous blood return.",
    mentalBenefits: "Activates the Parasympathetic Nervous System via Vagus nerve stimulation. Reduces cortisol, calms hyper-arousal, alleviates panic and anxiety, and brings immediate mental clarity.",
    ayurvedicBenefits: {
      vata: "Strongly pacifies Vata (Samana Vayu & Vyana Vayu) — grounds nervous energy.",
      pitta: "Cools excess Sadhaka Pitta — reduces anger and emotional heat.",
      kapha: "Expands chest region to prevent stagnant Kledaka Kapha accumulation.",
      agni: "Balances Jatharagni (digestive fire) without creating harsh heat.",
      prana: "Harmonizes Prana Vayu (chest intake) and Apana Vayu (elimination)."
    },
    chakraNadi: "Harmonizes Manipuraka (Solar Plexus) & Anahata (Heart) Chakras. Equalizes energy flow between Ida (Moon/Left) and Pingala (Sun/Right) Nadis.",
    precautions: "Avoid forcing or straining the breath. Keep shoulders relaxed; do not hunch shoulders upward during inhalation. Caution during acute respiratory asthma flare-ups.",
    progression: "Stage 1: Equal 4:4 breath (1 week) → Stage 2: Extended 4:8 exhale (2 weeks) → Stage 3: 4:4:8 ratio with gentle internal retention (Antar Kumbhaka)."
  },

  kapalabhati: {
    title: "Kapalabhati (Skull-Shining Purification / Shatkarma)",
    classicalText: "Hatha Yoga Pradipika (2.35–37) & Gheranda Samhita (1.55–58)",
    method: "Sit tall with erect spine. Inhalation is passive, natural, and quiet. Exhalation is rapid, active, sharp, and forceful through both nostrils by contracting the lower abdominal muscles and snapping the navel inward toward the spine.",
    ratios: {
      beginner: "30 strokes per round at 1 stroke/sec (No retention)",
      intermediate: "36–60 strokes per round at 1.2 strokes/sec followed by 10s Antar Kumbhaka",
      advanced: "120 strokes per round followed by 30s Antar Kumbhaka with Jalandhara & Mula Bandhas"
    },
    roundsDuration: "3 – 5 rounds (36 strokes/round, total 4.5 minutes)",
    postureMudraEye: "Siddhasana or Padmasana. Hands in Chin Mudra or Adi Mudra. Eyes closed with gaze turned inward at Bhrumadhya (Eyebrow Center — Ajna Chakra).",
    timeFasting: "Early morning during Brahma Muhurta. Strictly on a completely empty stomach (minimum 4 hours post-meal).",
    physicalBenefits: "Clears frontal cranial sinuses (*Kapala*), expels stale residual air and excess carbon dioxide, tones abdominal rectus muscles, and stimulates pancreatic secretion.",
    mentalBenefits: "Dispels mental lethargy (*Tamas*), sharpens cognitive alertness, enhances focus, and induces a feeling of lightness and clarity in the skull.",
    ayurvedicBenefits: {
      vata: "Stimulates Samana Vayu; exercise moderation to avoid over-activating Vyana Vayu.",
      pitta: "Increases internal body heat (Pitta) — practice gently in hot summer climates.",
      kapha: "Strongly destroys excess Kapha (*Kapha Nashak*) and clears mucosal stagnation.",
      agni: "Kindles intense Jatharagni (digestive fire) & Bhutagni (liver metabolic fire).",
      prana: "Awakens Udana Vayu (upward energy) & Prana Vayu."
    },
    chakraNadi: "Purifies all 72,000 Nadis as described in Hatha Yoga Pradipika. Strongly stimulates Manipuraka (Solar Plexus) & Ajna (Third Eye) Chakras.",
    precautions: "STRICT CONTRAINDICATIONS: High Blood Pressure, Heart Conditions, Hernia, Epilepsy, Glaucoma, Pregnancy, Recent Abdominal Surgery. Mistake: Hunching shoulders or facial grimacing during strokes.",
    progression: "Stage 1: 20 strokes @ 1 stroke/sec → Stage 2: 36–60 strokes with 12s Kumbhaka → Stage 3: 120 strokes with Jalandhara and Mula Bandhas."
  },

  bhastrika: {
    title: "Bhastrika (Bellows Breath)",
    classicalText: "Hatha Yoga Pradipika (2.59–67) & Gheranda Samhita (5.75–77)",
    method: "Mimic the action of a blacksmith's bellows. Inhale forcefully AND exhale forcefully through both nostrils with equal force and speed, expanding and contracting the abdomen. Conclude round with a deep inhalation, hold (Kumbhaka), and slow exhalation.",
    ratios: {
      beginner: "15 rapid equal breaths followed by 1 : 0 : 1 deep breath",
      intermediate: "24 rapid breaths followed by 1 : 4 : 2 retention (4s in, 16s hold, 8s out)",
      advanced: "50–100 rapid breaths followed by 1 : 4 : 2 : 1 Kumbhaka with Mahabandha (Mula + Uddiyana + Jalandhara)"
    },
    roundsDuration: "3 – 4 rounds (24 breaths/round, total 3.0 minutes)",
    postureMudraEye: "Padmasana, Vajrasana, or Siddhasana. Hands in Jnana Mudra or loose fists at shoulder height. Eyes closed, internal awareness at Anahata (Heart) & Ajna Chakras.",
    timeFasting: "Early morning at sunrise or cold weather. Strictly empty stomach (minimum 4 hours post-meal).",
    physicalBenefits: "Heats the entire body, purifies bronchial airways, strengthens diaphragm and intercostals, boosts immune response, and accelerates cellular oxygen intake.",
    mentalBenefits: "Removes Tamasic inertia and Rajasic agitation, bringing the mind into Sattvic tranquility, resilience, and vitality.",
    ayurvedicBenefits: {
      vata: "Balances Vata when practiced with proper internal retention.",
      pitta: "Increases Pitta heat; balances Tridosha according to Hatha Yoga Pradipika 2.65.",
      kapha: "Rapidly liquefies and expels thick Kapha phlegm.",
      agni: "Maximizes Jatharagni and Dhatu Agni (tissue metabolism).",
      prana: "Forces Prana into Sushumna Nadi, piercing the 3 Granthis."
    },
    chakraNadi: "Pierces Brahma Granthi (Root), Vishnu Granthi (Heart), & Rudra Granthi (Head). Directs Prana into central Sushumna Nadi.",
    precautions: "CONTRAINDICATED in Severe Hypertension, Vertigo, Heart conditions, Gastric Ulcers, Pregnancy, Ear Infection. Mistake: Excessive throat friction or hyperventilation without control.",
    progression: "Stage 1: 12 slow bellows breaths → Stage 2: 24 breaths with 15s hold → Stage 3: 50 breaths with Mahabandha."
  },

  anulom: {
    title: "Anulom Vilom (Alternate Nostril Balance)",
    classicalText: "Yoga Yajnavalkya (6.1–25) & Shiva Samhita (3.22–30)",
    method: "Raise right hand in Nasagra / Vishnu Mudra. Close right nostril with thumb, inhale smoothly through left nostril. Close left nostril with ring finger, release right nostril and exhale smoothly. Inhale through right nostril, close right, exhale through left. Maintain continuous rhythm without breath retention.",
    ratios: {
      beginner: "1 : 0 : 1 (4s Inhale Left, 4s Exhale Right, 4s Inhale Right, 4s Exhale Left)",
      intermediate: "1 : 0 : 2 (4s Inhale, 8s Exhale — Extended Exhalation)",
      advanced: "1 : 0 : 2 (5s Inhale, 10s Exhale — Deep Slow Flow)"
    },
    roundsDuration: "10 – 15 rounds (6.0 minutes daily)",
    postureMudraEye: "Padmasana or Siddhasana. Right hand in Nasagra / Vishnu Mudra, Left hand in Chin Mudra on left knee. Eyes closed, awareness at Bhrumadhya (Ajna Chakra).",
    timeFasting: "Any time of day (ideal at dawn, noon, sunset). Empty stomach or minimum 2 hours after a light meal.",
    physicalBenefits: "Synchronizes left and right brain hemisphere activity, balances sympathetic and parasympathetic nervous systems, and improves cardiovascular rhythm.",
    mentalBenefits: "Alleviates anxiety, stress, emotional mood swings, and insomnia. Restores mental focus, patience, and inner equilibrium.",
    ayurvedicBenefits: {
      vata: "Pacifies Prana Vayu and Vyana Vayu — excellent for Vata disorders.",
      pitta: "Cools excess Pitta and reduces vascular heat.",
      kapha: "Regulates Kapha flow throughout the upper respiratory channels.",
      agni: "Balances Samana Agni in the solar plexus.",
      prana: "Equalizes Ida (Moon/Left/Cooling) & Pingala (Sun/Right/Heating) Nadis."
    },
    chakraNadi: "Purifies Ida & Pingala Nadis, establishing balance across Ajna (Third Eye) Chakra.",
    precautions: "Avoid pressing nostrils too hard. Do not rush or force the airflow; breathing should be silent, smooth, and un-jerky.",
    progression: "Stage 1: Equal 4:4 ratio → Stage 2: 4:8 ratio → Stage 3: Transition to Nadi Shodhana with Antar Kumbhaka."
  },

  nadi: {
    title: "Nadi Shodhana (Channel Purification 1:4:2 Ratio)",
    classicalText: "Hatha Yoga Pradipika (2.7–10) & Gheranda Samhita (5.38–45)",
    method: "Classical alternate nostril breathing with internal breath retention (Antar Kumbhaka). Inhale left nostril (4s), retain breath with both nostrils closed (16s), exhale right nostril (8s). Inhale right (4s), retain (16s), exhale left (8s).",
    ratios: {
      beginner: "1 : 2 : 2 (4s Inhale, 8s Hold, 8s Exhale)",
      intermediate: "1 : 4 : 2 (4s Inhale, 16s Antar Kumbhaka, 8s Exhale)",
      advanced: "1 : 4 : 2 : 1 (4s Inhale, 16s Antar Kumbhaka, 8s Exhale, 4s Bahya Kumbhaka with Jalandhara & Mula Bandhas)"
    },
    roundsDuration: "5 – 10 rounds (5.0 minutes daily)",
    postureMudraEye: "Siddhasana or Padmasana. Right hand in Vishnu Mudra, Left hand in Chin Mudra. Eyes closed, awareness focused on Sushumna Nadi & Ajna Chakra.",
    timeFasting: "Dawn (Brahma Muhurta) & Sunset. Strictly on an empty stomach (minimum 4 hours post-meal).",
    physicalBenefits: "Maximizes arterial oxygen saturation, enhances Heart Rate Variability (HRV), purifies respiratory pathways, and optimizes cellular metabolism.",
    mentalBenefits: "Induces profound meditative quietude, clears subconscious impressions (*Samskaras*), and enhances deep cognitive intelligence.",
    ayurvedicBenefits: {
      vata: "Perfectly balances Vata (*Tridosha Samata*) as detailed in Gheranda Samhita 5.38.",
      pitta: "Purifies Sadhaka & Ranjaka Pitta.",
      kapha: "Clears Kledaka Kapha from subtle energy pathways.",
      agni: "Establishes Samagni (perfect balanced metabolic fire).",
      prana: "Directs Prana into central Sushumna Nadi."
    },
    chakraNadi: "Completely purifies all 72,000 Nadis (*Nadi Shuddhi*), unlocks Sushumna Nadi, and prepares for Kundalini awakening.",
    precautions: "Never force breath retention (Kumbhaka). If feeling dizzy or breathless, immediately drop retention and return to equal breathing. Contraindicated in unmanaged severe hypertension.",
    progression: "Stage 1: 4:8:8 ratio → Stage 2: Classical 4:16:8 ratio → Stage 3: 4:16:8:4 ratio with Jalandhara, Uddiyana, & Mula Bandhas (Maha Bandha)."
  },

  ujjayi: {
    title: "Ujjayi Pranayama (Ocean / Psychic Breath)",
    classicalText: "Hatha Yoga Pradipika (2.51–53) & Gheranda Samhita (5.69–72)",
    method: "Slightly contract the glottis in the throat. Inhale and exhale through the nose, creating a soft, soothing, continuous ocean-wave or soft whispering sound in the throat (*Ajapa Japa*).",
    ratios: {
      beginner: "1 : 0 : 1 (4s Inhale with throat sound, 4s Exhale with throat sound)",
      intermediate: "1 : 0 : 2 (5s Inhale, 10s Exhale)",
      advanced: "1 : 4 : 2 (5s Inhale, 20s Antar Kumbhaka with Jalandhara Bandha, 10s Exhale)"
    },
    roundsDuration: "6 – 12 rounds (1.5 – 3.0 minutes)",
    postureMudraEye: "Any comfortable meditative pose or during Asana practice. Chin Mudra or Khechari Mudra (tongue tip folded back against soft palate). Eyes closed, awareness at Vishuddhi (Throat) Chakra.",
    timeFasting: "Any time of day. Safe on light stomach or empty stomach.",
    physicalBenefits: "Lowers arterial blood pressure, regulates thyroid & parathyroid endocrine secretions, warms incoming air, and relieves bronchitis and asthma.",
    mentalBenefits: "Relieves insomnia, nervous tension, and mental anxiety. Highly effective before sleep to quiet racing thoughts.",
    ayurvedicBenefits: {
      vata: "Calms Udana Vayu (throat & speech energy) and Vyana Vayu.",
      pitta: "Cools internal heat when practiced without retention.",
      kapha: "Removes excess Kapha phlegm from throat and lungs (*Hatha Yoga Pradipika 2.53*).",
      agni: "Stabilizes Vishama Agni.",
      prana: "Harmonizes Prana Vayu at the throat center."
    },
    chakraNadi: "Activates Vishuddhi (Throat) Chakra & Bindu Visarga; balances Ida & Pingala Nadis.",
    precautions: "Do not over-constrict the throat causing harsh friction. Avoid strain if suffering from severe low blood pressure.",
    progression: "Stage 1: Equal 4:4 ocean breath → Stage 2: Extended 5:10 exhale → Stage 3: Khechari Mudra + Jalandhara Bandha internal retention."
  },

  bhramari: {
    title: "Bhramari (Humming Bee Breath)",
    classicalText: "Hatha Yoga Pradipika (2.68) & Gheranda Samhita (5.78–82)",
    method: "Inhale deeply through both nostrils. On exhalation, produce a smooth, continuous, low-pitched humming sound (*Mmmmm*) like a black bee. Apply Shanmukhi Mudra to close external senses.",
    ratios: {
      beginner: "1 : 0 : 2 (4s Inhale, 8s–10s Humming Exhale)",
      intermediate: "1 : 0 : 3 (5s Inhale, 15s Humming Exhale)",
      advanced: "1 : 2 : 3 (5s Inhale, 10s Antar Kumbhaka, 15s–20s Humming Exhale with Jalandhara Bandha)"
    },
    roundsDuration: "10 – 15 rounds (3.5 – 5.0 minutes)",
    postureMudraEye: "Padmasana or Sukhasana. Shanmukhi Mudra (thumbs close ears, index fingers on eyelids, middle fingers on nostril sides, ring & little fingers above & below lips). Eyes closed, internal vibration focus.",
    timeFasting: "Night before bedtime or Early Morning. Best on empty stomach.",
    physicalBenefits: "Increases Nitric Oxide (NO) production in nasal airways 15-fold, dilating blood vessels, reducing blood pressure, and boosting mucosal immunity.",
    mentalBenefits: "Provides immediate neural relaxation, alleviates anger, frustration, and insomnia, and induces deep Sattvic stillness.",
    ayurvedicBenefits: {
      vata: "Exceptionally pacifies Vata (Prana Vayu & Tarpaka Kapha) — premier anti-anxiety practice.",
      pitta: "Cools Sadhaka Pitta, reducing mental anger and heat.",
      kapha: "Soothes Kledaka Kapha.",
      agni: "Harmonizes Pranic Agni.",
      prana: "Directs Prana into the brain and cranial nerves."
    },
    chakraNadi: "Resonates Ajna (Third Eye) & Sahasrara (Crown) Chakras. Awakens internal subtle sound (*Nada Anusandhana*).",
    precautions: "Do not press hard on eyeballs in Shanmukhi Mudra. Contraindicated in severe active ear infections.",
    progression: "Stage 1: Simple humming exhale → Stage 2: Shanmukhi Mudra → Stage 3: Antar Kumbhaka + Nada Anusandhana meditation."
  },

  meditation: {
    title: "Dhyana Meditation (Silent Awareness)",
    classicalText: "Patanjali Yoga Sutras (3.2) & Shiva Samhita (5.160–185)",
    method: "Maintain absolute stillness of body, breath, and mind. Observe the natural, un-forced breath as a silent witness (*Sakshi Bhava*), allowing pure awareness to rest in non-dual consciousness.",
    ratios: {
      beginner: "Natural un-controlled breath flow (100% effortless awareness)",
      intermediate: "Natural breath observation with subtle So-Ham mantra resonance",
      advanced: "Nirguna Dhyana — pure objectless absorption (*Samadhi*)"
    },
    roundsDuration: "1 continuous session (9.0 – 15.0 minutes)",
    postureMudraEye: "Padmasana, Siddhasana, or Sukhasana with spine 100% erect. Dhyana Mudra (right palm resting over left palm in lap). Eyes softly closed, awareness at Ajna (Eyebrow Center) or Anahata (Heart Center).",
    timeFasting: "Dawn (Brahma Muhurta) / Night before sleep. Empty stomach preferred.",
    physicalBenefits: "Triggers maximum physiological recovery, normalizes cortisol & stress hormones, stabilizes EEG brainwave states (Alpha & Theta), and accelerates cellular repair.",
    mentalBenefits: "Dissolves mental duality, cultivates unwavering concentration (*Ekagrata*), inner serenity, and unconditioned bliss (*Ananda*).",
    ayurvedicBenefits: {
      vata: "Rebuilds Ojas (vital essence), Tejas (radiance), & Prana.",
      pitta: "Pacifies Sadhaka Pitta.",
      kapha: "Harmonizes Tarpaka Kapha.",
      agni: "Achieves Samagni (perfect metabolic equilibrium).",
      prana: "Merges Prana into Sushumna Nadi."
    },
    chakraNadi: "Harmonizes all 7 Chakras; merges Prana into Sushumna Nadi leading toward Samadhi.",
    precautions: "Avoid slouching the spine or falling into dull sleep (*Laya*). Maintain an alert yet completely relaxed witness attitude.",
    progression: "Stage 1: Breath awareness (Anapanasati) → Stage 2: Mantra Japa → Stage 3: Pure Nirguna Meditation (Silent Witness)."
  }
};

/* ── Diet & Hydration Plan Dynamic Visibility & Ayurvedic Timings System ────────── */
function updateDietPlanButtonLockUI() {
  if (typeof window.syncDietPlanCardVisibility === "function") {
    return window.syncDietPlanCardVisibility();
  }
  const card = document.getElementById("card-view-diet-plan");
  if (!card) return;
  if (typeof isDietCardVisibleNow === "function") {
    const vis = isDietCardVisibleNow();
    if (!vis.visible) {
      card.style.display = "none";
      return;
    }
  }
  card.style.display = "block";
}

function handleDietPlanClick(e) {
  if (e && typeof e.stopPropagation === "function") e.stopPropagation();
  showDietModal();
}
window.handleDietPlanClick = handleDietPlanClick;
window.isDietPlanUnlocked = isDietPlanUnlocked;

var _pranaPausedForGuide = false;

function pausePranaForGuideSpeech() {
  if (pranaState.active && !pranaState.paused) {
    _pranaPausedForGuide = true;
    clearPranaTimers();
    const badgeEl = document.getElementById("prana-live-badge");
    if (badgeEl) badgeEl.innerHTML = "📖 Guide Speaking — Round Paused";
  }
}

function resumePranaFromGuideSpeech() {
  if (_pranaPausedForGuide) {
    _pranaPausedForGuide = false;
    if (pranaState.active && !pranaState.paused) {
      startPranaStep();
      startPranaClocks();
    }
  }
}

var _guideSpeechActive = false;

function updatePranaGuideLockButton(isLocked) {
  const btn = document.getElementById("btn-prana-guide");
  const lockIcon = document.getElementById("prana-guide-lock-icon");
  if (btn) {
    btn.disabled = isLocked;
    btn.style.opacity = isLocked ? "0.5" : "1";
    btn.style.cursor = isLocked ? "not-allowed" : "pointer";
  }
  if (lockIcon) {
    lockIcon.textContent = isLocked ? "🔒" : "🔓";
  }
}

function handlePranaGuideClick() {
  const btn = document.getElementById("btn-prana-guide");
  if (btn && btn.disabled) {
    vib(30);
    const lang = cfg.pranaLang || "en";
    const msg = lang === "hi"
      ? "🔒 सक्रिय राउंड गिनती के दौरान शास्त्रीय गाइड लॉक है। विराम लें या गाइड देखने के लिए राउंड पूरा होने की प्रतीक्षा करें!"
      : lang === "mr"
      ? "🔒 ॲक्टिव्ह फेरी मोजणीदरम्यान क्लासिकल मार्गदर्शक लॉक आहे. विराम घ्या किंवा मार्गदर्शक पाहण्यासाठी फेरी पूर्ण होण्याची वाट पाहा!"
      : "🔒 Classical Guide is locked during active round counting. Pause or wait for the round to complete to view!";
    alert(msg);
    return;
  }
  showPranaGuideModal();
}

function speakClassicalGuideText(data) {
  if (voiceMuted || !window.speechSynthesis) return;
  const lang = cfg.pranaLang || "en";

  try {
    try { window.speechSynthesis.cancel(); } catch(e){}

    const targetData = data || (CLASSICAL_YOGA_AYURVEDA_STANDARDS[PRANAYAMA_BASE[pranaState.phaseIdx]?.id] || CLASSICAL_YOGA_AYURVEDA_STANDARDS.dirgha);

    const fullText = `${targetData.title}. Classical Text References: ${targetData.classicalText}. 1. Step-by-Step Practice Method: ${targetData.method}. 2. Inhale, Hold, Exhale Ratios: Beginner: ${targetData.ratios.beginner}. Intermediate: ${targetData.ratios.intermediate}. Advanced: ${targetData.ratios.advanced}. 3. Recommended Duration: ${targetData.roundsDuration}. 4. Body Posture and Mudra: ${targetData.postureMudraEye}. 5. Best Time and Empty Stomach: ${targetData.timeFasting}. 6. Physical Health Benefits: ${targetData.physicalBenefits}. 7. Mental and Emotional Benefits: ${targetData.mentalBenefits}. 8. Ayurvedic Benefits: Vata: ${targetData.ayurvedicBenefits.vata}. Pitta: ${targetData.ayurvedicBenefits.pitta}. Kapha: ${targetData.ayurvedicBenefits.kapha}. Agni: ${targetData.ayurvedicBenefits.agni}. Prana: ${targetData.ayurvedicBenefits.prana}. 9. Chakra and Nadi Effects: ${targetData.chakraNadi}. 10. Precautions and Contraindications: ${targetData.precautions}. 11. Progression Guidelines: ${targetData.progression}.`;

    const u = new SpeechSynthesisUtterance(fullText);
    const vList = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];

    u.rate = 1.0;

    if (lang === "hi") {
      u.lang = "hi-IN";
      const hv = vList.find(v => v.lang === "hi-IN" && v.localService) ||
                 vList.find(v => v.lang === "hi-IN") ||
                 vList.find(v => v.lang.startsWith("hi")) || null;
      if (hv) u.voice = hv;
    } else if (lang === "mr") {
      u.lang = "hi-IN";
      const hv = vList.find(v => v.lang === "hi-IN") || null;
      if (hv) u.voice = hv;
    } else {
      u.lang = "en-IN";
      const ev = vList.find(v => v.lang === "en-IN") || vList.find(v => v.lang.startsWith("en")) || null;
      if (ev) u.voice = ev;
    }

    u.onstart = () => {
      _guideSpeechActive = true;
      updateGuideVoiceBtnUI(true);
      pausePranaForGuideSpeech();
    };
    u.onend = () => {
      _guideSpeechActive = false;
      updateGuideVoiceBtnUI(false);
      resumePranaFromGuideSpeech();
    };
    u.onerror = () => {
      _guideSpeechActive = false;
      updateGuideVoiceBtnUI(false);
      resumePranaFromGuideSpeech();
    };

    window.speechSynthesis.speak(u);
  } catch (e) {
    console.warn("Guide speech error:", e);
  }
}

function toggleGuideVoice() {
  if (_guideSpeechActive) {
    stopClassicalGuideSpeech();
  } else {
    const targetId = PRANAYAMA_BASE[pranaState.phaseIdx] ? PRANAYAMA_BASE[pranaState.phaseIdx].id : "dirgha";
    const data = CLASSICAL_YOGA_AYURVEDA_STANDARDS[targetId] || CLASSICAL_YOGA_AYURVEDA_STANDARDS.dirgha;
    speakClassicalGuideText(data);
  }
}

function stopClassicalGuideSpeech() {
  _guideSpeechActive = false;
  if (window.speechSynthesis) {
    try { window.speechSynthesis.cancel(); } catch (e) {}
  }
  updateGuideVoiceBtnUI(false);
  resumePranaFromGuideSpeech();
}

function updateGuideVoiceBtnUI(isPlaying) {
  const btn = document.getElementById("guide-voice-btn");
  if (btn) {
    btn.innerHTML = isPlaying ? "⏹ Stop Voice" : "🔊 Listen Voice";
    btn.style.background = isPlaying ? "rgba(255,59,48,0.25)" : "var(--acc-dim)";
    btn.style.borderColor = isPlaying ? "var(--danger)" : "var(--acc)";
    btn.style.color = isPlaying ? "var(--danger)" : "var(--acc-lt)";
  }
}

function switchGuideTab(targetId) {
  stopClassicalGuideSpeech();
  showPranaGuideModal(targetId);
}

function showPranaGuideModal(phaseId) {
  const targetId = phaseId || (PRANAYAMA_BASE[pranaState.phaseIdx] ? PRANAYAMA_BASE[pranaState.phaseIdx].id : "dirgha");
  const data = CLASSICAL_YOGA_AYURVEDA_STANDARDS[targetId] || CLASSICAL_YOGA_AYURVEDA_STANDARDS.dirgha;

  const titleEl = document.getElementById("guide-modal-title");
  const contentEl = document.getElementById("guide-modal-content");

  const tabs = [
    { id: "dirgha", label: "1. Dirgha" },
    { id: "kapalabhati", label: "2. Kapalabhati" },
    { id: "bhastrika", label: "3. Bhastrika" },
    { id: "anulom", label: "4. Anulom Vilom" },
    { id: "nadi", label: "5. Nadi Shodhana" },
    { id: "ujjayi", label: "6. Ujjayi" },
    { id: "bhramari", label: "7. Bhramari" },
    { id: "meditation", label: "8. Dhyana" }
  ];

  const tabHtml = `
    <div style="display:flex;gap:6px;overflow-x:auto;padding-bottom:8px;margin-bottom:10px;border-bottom:1px solid var(--bdr);scrollbar-width:none;-webkit-overflow-scrolling:touch;">
      ${tabs.map(t => `
        <button onclick="switchGuideTab('${t.id}')" style="background:${t.id === targetId ? 'var(--acc-dim)' : 'var(--surf2)'};border:1px solid ${t.id === targetId ? 'var(--acc)' : 'var(--bdr)'};color:${t.id === targetId ? 'var(--acc-lt)' : 'var(--txt2)'};font-size:10px;font-weight:800;padding:5px 10px;border-radius:10px;cursor:pointer;white-space:nowrap;transition:all .2s ease">
          ${t.label}
        </button>
      `).join('')}
    </div>
  `;

  if (titleEl) titleEl.textContent = "📜 " + data.title;
  if (contentEl) {
    contentEl.innerHTML = tabHtml + `
      <div style="background:var(--surf2);border:1px solid var(--acc-dim);border-radius:12px;padding:10px 12px;">
        <div style="font-size:10px;font-weight:800;color:var(--acc-lt);text-transform:uppercase;">Classical Text References</div>
        <div style="font-size:12px;font-weight:700;color:var(--txt);margin-top:2px;">${data.classicalText}</div>
      </div>

      <div>
        <div style="font-size:11px;font-weight:800;color:var(--acc);margin-bottom:2px;">1. 🧘 Step-by-Step Practice Method</div>
        <div style="color:var(--txt2);">${data.method}</div>
      </div>

      <div>
        <div style="font-size:11px;font-weight:800;color:var(--acc);margin-bottom:2px;">2. ⏱ Inhale : Hold : Exhale Ratios</div>
        <div style="display:grid;gap:4px;color:var(--txt2);">
          <div>🟢 <strong>Beginner:</strong> ${data.ratios.beginner}</div>
          <div>🟡 <strong>Intermediate:</strong> ${data.ratios.intermediate}</div>
          <div>🔴 <strong>Advanced:</strong> ${data.ratios.advanced}</div>
        </div>
      </div>

      <div>
        <div style="font-size:11px;font-weight:800;color:var(--acc);margin-bottom:2px;">3. 🎯 Rounds &amp; Recommended Duration</div>
        <div style="color:var(--txt2);">${data.roundsDuration}</div>
      </div>

      <div>
        <div style="font-size:11px;font-weight:800;color:var(--acc);margin-bottom:2px;">4. 🪑 Posture, Hand Mudra &amp; Eye Position</div>
        <div style="color:var(--txt2);">${data.postureMudraEye}</div>
      </div>

      <div>
        <div style="font-size:11px;font-weight:800;color:var(--acc);margin-bottom:2px;">5. 🌅 Best Time &amp; Empty Stomach Requirements</div>
        <div style="color:var(--txt2);">${data.timeFasting}</div>
      </div>

      <div>
        <div style="font-size:11px;font-weight:800;color:var(--acc);margin-bottom:2px;">6. 💪 Physical Health Benefits</div>
        <div style="color:var(--txt2);">${data.physicalBenefits}</div>
      </div>

      <div>
        <div style="font-size:11px;font-weight:800;color:var(--acc);margin-bottom:2px;">7. 🧠 Mental &amp; Emotional Benefits</div>
        <div style="color:var(--txt2);">${data.mentalBenefits}</div>
      </div>

      <div style="background:linear-gradient(135deg,rgba(29,184,127,0.1),rgba(15,80,55,0.2));border:1px solid var(--acc-dim);border-radius:12px;padding:10px 12px;">
        <div style="font-size:11px;font-weight:800;color:var(--acc-lt);margin-bottom:6px;">8. 🌿 Ayurvedic Benefits (Vata, Pitta, Kapha, Agni, Prana)</div>
        <div style="display:grid;gap:4px;color:var(--txt2);">
          <div>💨 <strong>Vata:</strong> ${data.ayurvedicBenefits.vata}</div>
          <div>🔥 <strong>Pitta:</strong> ${data.ayurvedicBenefits.pitta}</div>
          <div>🌊 <strong>Kapha:</strong> ${data.ayurvedicBenefits.kapha}</div>
          <div>⚡ <strong>Agni:</strong> ${data.ayurvedicBenefits.agni}</div>
          <div>🫁 <strong>Prana:</strong> ${data.ayurvedicBenefits.prana}</div>
        </div>
      </div>

      <div>
        <div style="font-size:11px;font-weight:800;color:var(--acc);margin-bottom:2px;">9. 🧘‍♂️ Chakra &amp; Nadi Effects</div>
        <div style="color:var(--txt2);">${data.chakraNadi}</div>
      </div>

      <div style="background:rgba(255,59,48,0.1);border:1px solid rgba(255,59,48,0.3);border-radius:12px;padding:10px 12px;">
        <div style="font-size:11px;font-weight:800;color:var(--danger);margin-bottom:2px;">10. ⚠️ Precautions, Contraindications &amp; Mistakes</div>
        <div style="color:var(--txt2);">${data.precautions}</div>
      </div>

      <div>
        <div style="font-size:11px;font-weight:800;color:var(--acc);margin-bottom:2px;">11. 📈 Progression Guidelines (Beginner → Advanced)</div>
        <div style="color:var(--txt2);">${data.progression}</div>
      </div>
    `;
  }

  const modal = document.getElementById("prana-guide-modal");
  if (modal) modal.classList.add("show");

  // Automatically start reading guide text out loud for selected practice
  speakClassicalGuideText(data);
}

function closePranaGuideModal() {
  stopClassicalGuideSpeech();
  const modal = document.getElementById("prana-guide-modal");
  if (modal) modal.classList.remove("show");
  resumePranaFromGuideSpeech();
}

/* ── Init ────────────────────────────────────────────────────── */
loadAll();
initAuth();
checkMidnightRollover(); // Rollover immediately if launched on a new day
saveAll();
render();
updateWaterTrackerUI();
updateDietPlanButtonLockUI();
updateClockDisplay();
scheduleMidnightRollover(); // schedule goal unlock at 12:00 AM Midnight
scheduleAlarm();            // schedule 5 AM alarm
checkMorningGreeting();     // greet if user opens app near alarm time
scheduleAyurvedicDietNotifications(); // schedule Ayurvedic diet notifications
scheduleWaterIntakeReminders(); // schedule 2-hourly water hydration reminders
checkSubscriptionReminder();
checkAppLockState();

/* ── SW Lockscreen Notification Click Handler ────────────────── */
if (typeof navigator !== "undefined" && navigator.serviceWorker) {
  navigator.serviceWorker.addEventListener("message", e => {
    if (e.data && e.data.type === "NOTIFICATION_CLICK") {
      if (e.data.action === "log_water") {
        quickLogWaterAndSpeak();
      } else {
        showDietModal("water", "water");
      }
    }
  });
}

try {
  const urlParams = new URLSearchParams(window.location.search);
  const actionParam = urlParams.get("notif_action");
  if (actionParam === "log_water") {
    setTimeout(() => quickLogWaterAndSpeak(), 800);
  } else if (actionParam === "water" || actionParam === "view_diet") {
    setTimeout(() => showDietModal("water", "water"), 800);
  }
} catch (e) {}

/* ═══════════════════════════════════════════════════════════════
   30-SECOND WHATSAPP STATUS HIGHLIGHT RECORDING & SHARING ENGINE
   ═══════════════════════════════════════════════════════════════ */
var statusMediaRecorder = null;
var statusRecordedChunks = [];
var statusRecordTimer = null;
var statusRecordSeconds = 0;
var statusRecordedBlob = null;

async function startStatusRecording() {
  try {
    statusRecordedChunks = [];
    statusRecordedBlob = null;

    let stream;
    // 1. Capture screen & app audio (prompts Android system recording dialog)
    if (navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia) {
      stream = await navigator.mediaDevices.getDisplayMedia({
        video: { displaySurface: 'browser', width: { max: 1080 }, height: { max: 1920 } },
        audio: true
      });
    } else {
      alert("Screen recording API is not supported in this browser. Please open in Google Chrome on Android.");
      return;
    }

    const mimeTypes = ['video/webm;codecs=vp9,opus', 'video/webm', 'video/mp4'];
    let selectedMime = mimeTypes.find(m => MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(m)) || '';
    
    statusMediaRecorder = new MediaRecorder(stream, selectedMime ? { mimeType: selectedMime } : {});

    statusMediaRecorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) statusRecordedChunks.push(e.data);
    };

    statusMediaRecorder.onstop = () => {
      statusRecordedBlob = new Blob(statusRecordedChunks, { type: selectedMime || 'video/webm' });
      if (stream) stream.getTracks().forEach(t => t.stop());
      showStatusVideoModal();
    };

    statusMediaRecorder.start(1000);
    statusRecordSeconds = 0;
    updateStatusRecordBtnUI(true);

    statusRecordTimer = setInterval(() => {
      statusRecordSeconds++;
      updateStatusRecordBtnUI(true);
      if (statusRecordSeconds >= 30) {
        stopStatusRecording();
      }
    }, 1000);

  } catch (err) {
    if (err.name !== "AbortError") {
      console.warn("Screen recording cancelled or failed:", err);
    }
    updateStatusRecordBtnUI(false);
  }
}

function stopStatusRecording() {
  if (statusRecordTimer) { clearInterval(statusRecordTimer); statusRecordTimer = null; }
  if (statusMediaRecorder && statusMediaRecorder.state !== 'inactive') {
    statusMediaRecorder.stop();
  }
  updateStatusRecordBtnUI(false);
}

function toggleStatusRecording() {
  if (statusMediaRecorder && statusMediaRecorder.state === 'recording') {
    stopStatusRecording();
  } else {
    startStatusRecording();
  }
}

function updateStatusRecordBtnUI(isRecording) {
  const lbl = document.getElementById("rec-status-lbl");
  const dot = document.getElementById("rec-dot");
  if (!lbl || !dot) return;

  if (isRecording) {
    dot.style.background = "#EF4444";
    dot.style.animation = "pulse 1s infinite";
    lbl.textContent = `🔴 Recording 30s Status: ${statusRecordSeconds}s / 30s (Tap to stop)`;
  } else {
    dot.style.background = "#EF4444";
    dot.style.animation = "none";
    lbl.textContent = "🎥 Record 30s WhatsApp Status Clip";
  }
}

function showStatusVideoModal() {
  if (!statusRecordedBlob) return;
  const vid = document.getElementById("status-video-preview");
  if (vid) {
    vid.src = URL.createObjectURL(statusRecordedBlob);
  }
  const modal = document.getElementById("status-video-modal");
  if (modal) {
    modal.style.display = "flex";
    modal.classList.add("show");
  }
}

function closeStatusVideoModal() {
  const modal = document.getElementById("status-video-modal");
  if (modal) {
    modal.style.display = "none";
    modal.classList.remove("show");
  }
  const vid = document.getElementById("status-video-preview");
  if (vid) { vid.pause(); vid.src = ""; }
}

async function shareStatusVideoToWhatsApp() {
  if (!statusRecordedBlob) return;

  const ext = statusRecordedBlob.type.includes("mp4") ? "mp4" : "webm";
  const file = new File([statusRecordedBlob], `surya_namaskara_30s_status.${ext}`, { type: statusRecordedBlob.type });

  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({
        files: [file],
        title: "Surya Namaskara 30s Status Clip",
        text: "Completed my Surya Namaskara session! ☀️🧘 #SuryaNamaskara #SuryaSarathi"
      });
      return;
    } catch (e) {
      if (e.name !== 'AbortError') console.error("Share failed:", e);
    }
  }
  
  downloadStatusVideo();
  alert("Video downloaded! You can now attach it directly to your WhatsApp Status.");
}

function downloadStatusVideo() {
  if (!statusRecordedBlob) return;
  const ext = statusRecordedBlob.type.includes("mp4") ? "mp4" : "webm";
  const url = URL.createObjectURL(statusRecordedBlob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `SuryaNamaskara_30s_Status_${Date.now()}.${ext}`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

window.toggleStatusRecording = toggleStatusRecording;
window.closeStatusVideoModal = closeStatusVideoModal;
window.shareStatusVideoToWhatsApp = shareStatusVideoToWhatsApp;
window.downloadStatusVideo = downloadStatusVideo;

/* ═══════════════════════════════════════════════════════════════
   20-SECOND WORKOUT REEL ENGINE (Loaded from reel-generator.js)
═══════════════════════════════════════════════════════════════ */

/* ═══════════════════════════════════════════════════════════════
   MULTI-USER AUTH & SQLITE SYNC ENGINE (Dedicated Port 8088)
   Guarantees strict per-user privacy & admin data portal
═══════════════════════════════════════════════════════════════ */
var currentUser = null;
var authToken = "";
try {
  authToken = (typeof localStorage !== "undefined") ? (localStorage.getItem("surya_auth_token") || "") : "";
} catch(e){}

function getApiBase() {
  if (window.location.hostname && window.location.hostname.includes("github.io")) {
    return window.SURYA_API_BASE || "https://vaibhavedpathak22.pythonanywhere.com";
  }
  if (window.location.origin && window.location.origin.startsWith("http")) {
    return window.location.origin;
  }
  return "http://localhost:8088";
}

async function initAuth() {
  if (typeof window !== "undefined" && window.location && window.location.protocol === "file:") {
    console.log("[Auth] Running in local offline file:// mode");
    currentUser = { name: (typeof cfg !== "undefined" && cfg.userName) ? cfg.userName : "Vaibhav", username: "vaibhav", is_admin: true };
    updateUserBadgeUI();
    closeAuthModal();
    return;
  }
  let savedUser = null;
  try {
    savedUser = localStorage.getItem("surya_current_user");
  } catch(e){}
  authToken = localStorage.getItem("surya_auth_token") || "";
  if (savedUser && authToken) {
    try {
      currentUser = JSON.parse(savedUser);
      updateUserBadgeUI();
      fetch(`${getApiBase()}/api/auth/me`, {
        headers: { "Authorization": `Bearer ${authToken}` }
      })
      .then(r => r.json())
      .then(res => {
        if (res.success && res.user) {
          currentUser = res.user;
          localStorage.setItem("surya_current_user", JSON.stringify(currentUser));
          updateUserBadgeUI();
          syncFromSQLite();
        } else {
          promptAuthModal();
        }
      })
      .catch(err => {
        console.log("[Auth] Server offline, running with cached user:", currentUser.username);
        updateUserBadgeUI();
      });
      return;
    } catch(e) {
      console.warn("Error parsing saved user:", e);
    }
  }
  promptAuthModal();
}

function promptAuthModal() {
  if (typeof window !== "undefined" && window.location && window.location.protocol === "file:") return;
  const modal = document.getElementById("auth-modal");
  if (modal) {
    modal.style.display = "flex";
    modal.classList.add("show");
  }
}

function closeAuthModal() {
  const modal = document.getElementById("auth-modal");
  if (modal) {
    modal.style.display = "none";
    modal.classList.remove("show");
  }
}

async function handleRegister(e) {
  if (e) e.preventDefault();
  const nameEl = document.getElementById("auth-reg-name");
  const userEl = document.getElementById("auth-reg-username");
  const passEl = document.getElementById("auth-reg-password");
  const ageEl = document.getElementById("auth-reg-age");
  const weightEl = document.getElementById("auth-reg-weight");
  const heightEl = document.getElementById("auth-reg-height");
  const errEl = document.getElementById("auth-error-msg");

  const name = nameEl ? nameEl.value.trim() : "";
  const username = userEl ? userEl.value.trim().toLowerCase() : "";
  const password = passEl ? passEl.value.trim() : "";
  const age = ageEl ? parseInt(ageEl.value.trim(), 10) : 0;
  const weight = weightEl ? parseFloat(weightEl.value.trim()) : 0;
  const height = heightEl ? parseFloat(heightEl.value.trim()) : 0;

  if (!name || name.length < 2) {
    if (errEl) { errEl.textContent = "Please enter your full name."; errEl.style.display = "block"; }
    return;
  }
  if (!username || username.length < 3) {
    if (errEl) { errEl.textContent = "Username must be at least 3 characters."; errEl.style.display = "block"; }
    return;
  }
  if (!password || password.length < 4) {
    if (errEl) { errEl.textContent = "Password/PIN must be at least 4 characters."; errEl.style.display = "block"; }
    return;
  }
  if (!age || isNaN(age) || age < 5 || age > 120) {
    if (errEl) { errEl.textContent = "⚠️ Age is mandatory (must be between 5 and 120 years)."; errEl.style.display = "block"; }
    if (ageEl) ageEl.focus();
    return;
  }
  if (!weight || isNaN(weight) || weight < 20 || weight > 250) {
    if (errEl) { errEl.textContent = "⚠️ Weight is mandatory (must be between 20 and 250 kg)."; errEl.style.display = "block"; }
    if (weightEl) weightEl.focus();
    return;
  }
  if (!height || isNaN(height) || height < 60 || height > 250) {
    if (errEl) { errEl.textContent = "⚠️ Height is mandatory (must be between 60 and 250 cm)."; errEl.style.display = "block"; }
    if (heightEl) heightEl.focus();
    return;
  }

  // Update personalized config
  cfg.userName = name;
  cfg.userAge = age;
  cfg.userWeight = weight;
  cfg.userHeight = height;
  saveAll();

  try {
    const res = await fetch(`${getApiBase()}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password, name, age, weight, height })
    });
    const dataRes = await res.json();
    if (dataRes.success && dataRes.token) {
      authToken = dataRes.token;
      currentUser = dataRes.user;
      localStorage.setItem("surya_auth_token", authToken);
      localStorage.setItem("surya_current_user", JSON.stringify(currentUser));
      if (errEl) errEl.style.display = "none";
      closeAuthModal();
      updateUserBadgeUI();
      syncToSQLite();
      setStatus(`Welcome, ${currentUser.name}! (Profile: ${weight}kg, ${height}cm, ${age}y) 🙏`);
    } else {
      if (errEl) { errEl.textContent = dataRes.error || "Registration failed"; errEl.style.display = "block"; }
    }
  } catch (err) {
    currentUser = { id: Date.now(), username: username, name: name || username, role: "user", age: age, weight: weight, height: height };
    authToken = "offline_token_" + Date.now();
    localStorage.setItem("surya_auth_token", authToken);
    localStorage.setItem("surya_current_user", JSON.stringify(currentUser));
    closeAuthModal();
    updateUserBadgeUI();
    setStatus(`Welcome, ${currentUser.name}! (Offline Profile: ${weight}kg, ${height}cm)`);
  }
}

async function handleLogin(e) {
  if (e) e.preventDefault();
  const userEl = document.getElementById("auth-login-username");
  const passEl = document.getElementById("auth-login-password");
  const errEl = document.getElementById("auth-error-msg");

  const username = userEl ? userEl.value.trim().toLowerCase() : "";
  const password = passEl ? passEl.value.trim() : "";

  if (!username || !password) {
    if (errEl) { errEl.textContent = "Please enter username and password."; errEl.style.display = "block"; }
    return;
  }

  try {
    const res = await fetch(`${getApiBase()}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });
    const dataRes = await res.json();
    if (dataRes.success && dataRes.token) {
      authToken = dataRes.token;
      currentUser = dataRes.user;
      localStorage.setItem("surya_auth_token", authToken);
      localStorage.setItem("surya_current_user", JSON.stringify(currentUser));
      if (errEl) errEl.style.display = "none";
      closeAuthModal();
      updateUserBadgeUI();
      await syncFromSQLite();
      setStatus(`Welcome back, ${currentUser.name}! 🙏`);
    } else {
      if (errEl) { errEl.textContent = dataRes.error || "Invalid username or password"; errEl.style.display = "block"; }
    }
  } catch (err) {
    if (errEl) { errEl.textContent = "Server unreachable. Please check connection."; errEl.style.display = "block"; }
  }
}

async function logoutUser() {
  try {
    if (authToken) {
      await fetch(`${getApiBase()}/api/auth/logout`, {
        method: "POST",
        headers: { "Authorization": `Bearer ${authToken}` }
      });
    }
  } catch(e){}
  authToken = "";
  currentUser = null;
  localStorage.removeItem("surya_auth_token");
  localStorage.removeItem("surya_current_user");
  updateUserBadgeUI();
  promptAuthModal();
}

function updateUserBadgeUI() {
  window.currentUser = currentUser;
  const badge = document.getElementById("header-user-badge");
  if (badge) {
    if (currentUser) {
      badge.textContent = `👤 ${currentUser.name}`;
      badge.style.display = "inline-flex";
    } else {
      badge.style.display = "none";
    }
  }
}

let isSQLiteSynced = false;

async function syncToSQLite() {
  if (!authToken || !currentUser) return;

  // ANTI-DATA-LOSS GUARD:
  // Never push empty data (0 sets) to SQLite if initial sync from server hasn't completed yet!
  const hasLocalSets = (data.totalAllTime > 0) || Object.values(data.history || {}).some(h => ((typeof h === 'number' ? h : (h && h.sets)) || 0) > 0);
  if (!isSQLiteSynced && !hasLocalSets) {
    console.log("[Sync] Waiting for initial SQLite sync before saving to avoid overwriting existing history");
    return;
  }

  try {
    await fetch(`${getApiBase()}/api/data`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${authToken}`
      },
      body: JSON.stringify({ cfg, data })
    });
  } catch(e) {}
}

async function syncFromSQLite() {
  if (!authToken || !currentUser) return;
  try {
    const res = await fetch(`${getApiBase()}/api/data`, {
      headers: { "Authorization": `Bearer ${authToken}` }
    });
    const jsonRes = await res.json();
    if (jsonRes.success && jsonRes.data) {
      isSQLiteSynced = true;
      if (jsonRes.cfg) {
        Object.assign(cfg, jsonRes.cfg);
        if (typeof applyTheme === "function") applyTheme(cfg.theme || "vaikuntha_amrita");
      }
      if (jsonRes.data.history) {
        Object.keys(jsonRes.data.history).forEach(dKey => {
          const remoteRec = jsonRes.data.history[dKey];
          if (!data.history[dKey]) {
            data.history[dKey] = remoteRec;
          } else {
            data.history[dKey].sets = Math.max(data.history[dKey].sets || 0, remoteRec.sets || 0);
            data.history[dKey].timeMs = Math.max(data.history[dKey].timeMs || 0, remoteRec.timeMs || 0);
            if (!data.history[dKey].goal && remoteRec.goal) data.history[dKey].goal = remoteRec.goal;
          }
        });
      }
      if (jsonRes.data.waterLogs) {
        Object.assign(data.waterLogs, jsonRes.data.waterLogs);
      }
      data.totalAllTime = Math.max(data.totalAllTime || 0, jsonRes.data.totalAllTime || 0);
      data.totalTimeMs = Math.max(data.totalTimeMs || 0, jsonRes.data.totalTimeMs || 0);

      // Verify totalAllTime is never less than sum of historical sets
      const histSum = Object.values(data.history || {}).reduce((acc, h) => {
        const s = (typeof h === "number") ? h : (h && h.sets ? h.sets : 0);
        return acc + s;
      }, 0);
      if (histSum > data.totalAllTime) {
        data.totalAllTime = histSum;
      }

      // Persist merged authoritative data to localStorage so device NEVER resets
      try {
        localStorage.setItem(KEY, JSON.stringify({ cfg, data }));
        localStorage.setItem("surya_vault_backup", JSON.stringify({ cfg, data }));
      } catch(e){}

      render();
      renderBars();
    }
  } catch(e) {
    console.log("[Sync] Offline, using local data");
  }
}

async function openAdminPortal() {
  if (!currentUser || currentUser.role !== "admin") {
    alert("Access restricted: Admin login required.");
    return;
  }
  const modal = document.getElementById("admin-dashboard-modal");
  if (!modal) return;
  modal.style.display = "flex";
  modal.classList.add("show");

  try {
    const [usersRes, statsRes] = await Promise.all([
      fetch(`${getApiBase()}/api/admin/users`, { headers: { "Authorization": `Bearer ${authToken}` } }).then(r => r.json()),
      fetch(`${getApiBase()}/api/admin/stats`, { headers: { "Authorization": `Bearer ${authToken}` } }).then(r => r.json())
    ]);

    if (statsRes.success && statsRes.stats) {
      const s = statsRes.stats;
      const sUsers = document.getElementById("admin-stat-users"); if (sUsers) sUsers.textContent = s.total_users;
      const sSets = document.getElementById("admin-stat-sets"); if (sSets) sSets.textContent = s.total_sets_across_all_users;
      const sLogs = document.getElementById("admin-stat-logs"); if (sLogs) sLogs.textContent = s.total_workout_records;
    }

    if (usersRes.success && usersRes.users) {
      const listEl = document.getElementById("admin-users-table-body");
      if (listEl) {
        listEl.innerHTML = usersRes.users.map(u => `
          <tr style="border-bottom:1px solid rgba(96,165,250,0.15);font-size:12px">
            <td style="padding:8px 6px;font-weight:700;color:#F9FAFB">${u.name} <br/><span style="font-size:10px;color:#93C5FD">@${u.username}</span></td>
            <td style="padding:8px 6px;text-align:center"><span style="background:${u.role==='admin'?'#F59E0B':'#38BDF8'};color:#000;font-size:10px;padding:2px 6px;border-radius:4px;font-weight:900">${u.role.toUpperCase()}</span></td>
            <td style="padding:8px 6px;text-align:center;font-weight:800;color:#34D399">${u.total_sets}</td>
            <td style="padding:8px 6px;text-align:center;color:#CBD5E1">${u.workout_days}</td>
            <td style="padding:8px 6px;text-align:center;font-size:10.5px;color:#94A3B8">${u.last_active_date || 'None'}</td>
          </tr>
        `).join("");
      }
    }
  } catch (e) {
    alert("Could not load admin stats: " + e.message);
  }
}

function closeAdminPortal() {
  const modal = document.getElementById("admin-dashboard-modal");
  if (modal) {
    modal.style.display = "none";
    modal.classList.remove("show");
  }
}

// Global Exports
window.currentUser = currentUser;
window.initAuth = initAuth;
window.handleRegister = handleRegister;
window.handleLogin = handleLogin;
window.logoutUser = logoutUser;
window.openAdminPortal = openAdminPortal;
window.closeAdminPortal = closeAdminPortal;
window.syncToSQLite = syncToSQLite;
window.syncFromSQLite = syncFromSQLite;


async function deleteUserAccount() {
  if (!confirm("⚠️ PERMANENT ACCOUNT DELETION\n\nAre you sure you want to permanently delete your SuryaSarathi account, all workout history, streaks, and personal vitals?\n\nThis action is irreversible and compliant with Google Play Data Deletion requirements.")) {
    return;
  }
  const confirmText = prompt("Type DELETE to confirm permanent deletion of your account and all data:");
  if (confirmText !== "DELETE") {
    alert("Account deletion cancelled.");
    return;
  }
  try {
    if (authToken) {
      await fetch(`${getApiBase()}/api/auth/delete-account`, {
        method: "POST",
        headers: { "Authorization": `Bearer ${authToken}` }
      });
    }
  } catch (err) {
    console.warn("Server deletion network error, proceeding with local wipe:", err);
  }
  try {
    localStorage.clear();
  } catch (e) {}
  alert("✓ Your SuryaSarathi account and all associated data have been permanently deleted.");
  window.location.reload();
}
window.deleteUserAccount = deleteUserAccount;


/* ═══════════════════════════════════════════════════════════════
   WORKOUT REEL MODAL & SOCIAL SHARE CONTROLLER (Google Tester Ready)
   ═══════════════════════════════════════════════════════════════ */

function showReelConfirmModal(info) {
  showReelSocialModal(info);
}
window.showReelConfirmModal = showReelConfirmModal;

function closeReelConfirmModal() {
  const modal = document.getElementById("reel-confirm-modal");
  if (modal) {
    modal.style.display = "none";
    modal.classList.remove("show");
  }
}
window.closeReelConfirmModal = closeReelConfirmModal;

function confirmOpenReelPreview() {
  closeReelConfirmModal();
  showReelSocialModal({
    type: "goal_complete",
    todaySets: typeof todayDone === "function" ? todayDone() : 12,
    totalSets: (typeof data !== "undefined" && data.totalAllTime) ? data.totalAllTime : 108,
    name: (typeof cfg !== "undefined" && cfg.userName) ? cfg.userName : "Vaibhav"
  });
}
window.confirmOpenReelPreview = confirmOpenReelPreview;

function confirmDownloadReelDirect() {
  closeReelConfirmModal();
  downloadReelVideo();
}
window.confirmDownloadReelDirect = confirmDownloadReelDirect;

function showReelSocialModal(info) {
  if (!window.generatedReelBlob) return;

  // Stop any residual download-modal video or ongoing TTS so reel voice never overlaps
  try {
    const dlModal = document.getElementById("reel-download-modal");
    if (dlModal) {
      const dlVid = document.getElementById("reel-dl-video");
      if (dlVid) { try { dlVid.pause(); dlVid.src = ""; } catch(e){} }
      dlModal.remove();
    }
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    if (typeof qClear === "function") qClear();
    if (typeof clearAppreciationSpeakingFlag === "function") clearAppreciationSpeakingFlag();
  } catch(e){}

  const vid = document.getElementById("reel-video-preview");
  const img = document.getElementById("reel-image-preview");
  const isImage = window.generatedReelBlob.type.startsWith("image/");
  const blobUrl = URL.createObjectURL(window.generatedReelBlob);

  if (isImage) {
    if (vid) { vid.style.display = "none"; try { vid.pause(); vid.src = ""; } catch(e){} }
    if (img) { img.style.display = "block"; img.src = blobUrl; }
  } else {
    if (img) { img.style.display = "none"; img.src = ""; }
    if (vid) { vid.style.display = "block"; vid.src = blobUrl; try { vid.play().catch(e=>{}); } catch(e){} }
  }

  const subLbl = document.getElementById("reel-modal-subtitle");
  if (subLbl && info) {
    const setsDone = info.todaySets || (typeof todayDone === "function" ? todayDone() : 12);
    if (info.type === "streak_milestone") {
      subLbl.textContent = `🔥 Continuous Streak Reel: ${info.streakDays || (typeof computeStreak === "function" ? computeStreak() : 14)} Days Continuous Workout Mastered!`;
    } else if (info.type === "lifetime_milestone") {
      subLbl.textContent = `🏆 Milestone Reel: ${info.totalSets} Total Lifetime Sets Mastered!`;
    } else {
      subLbl.textContent = `🎯 Goal Complete Reel: ${setsDone} Rounds Mastered Today!`;
    }
  }

  const modal = document.getElementById("reel-social-modal");
  if (modal) {
    modal.style.cssText = "display:flex !important; position:fixed !important; inset:0 !important; z-index:999999 !important; background:rgba(7,11,20,0.95) !important; backdrop-filter:blur(16px) !important; align-items:center !important; justify-content:center !important;";
    modal.classList.add("show");
  }
}
window.showReelSocialModal = showReelSocialModal;

function closeReelSocialModal() {
  const modal = document.getElementById("reel-social-modal");
  if (modal) {
    modal.style.display = "none";
    modal.classList.remove("show");
  }
  const vid = document.getElementById("reel-video-preview");
  if (vid) { try { vid.pause(); vid.src = ""; } catch(e){} }
  const img = document.getElementById("reel-image-preview");
  if (img) { img.style.display = "none"; img.src = ""; }

  try {
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    if (typeof qClear === "function") qClear();
  } catch(e){}
}
window.closeReelSocialModal = closeReelSocialModal;

async function shareReelToSocialMedia() {
  if (!window.generatedReelBlob) return;
  markReelAsSavedOrShared();

  const shareBtn = document.getElementById("btn-share-reel");
  if (shareBtn) shareBtn.innerHTML = "📲 Preparing WhatsApp Share... 100% ✓";

  const isImg = window.generatedReelBlob.type.startsWith("image/");
  const ext = isImg ? "png" : (window.generatedReelBlob.type.includes("mp4") ? "mp4" : "webm");
  const fileName = `SuryaNamaskara_Workout_Reel_${Date.now()}.${ext}`;
  const file = new File([window.generatedReelBlob], fileName, { type: window.generatedReelBlob.type });

  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({
        files: [file],
        title: "My Surya Namaskara Workout Reel",
        text: "Completed my Surya Namaskara session! ☀️🧘 #SuryaNamaskara #SuryaSarathi108"
      });
      if (shareBtn) shareBtn.innerHTML = "📲 Share Reel to WhatsApp Status";
      return;
    } catch (e) {
      if (e.name !== 'AbortError') console.error("Share failed:", e);
    }
  }

  downloadReelVideo();
  if (shareBtn) shareBtn.innerHTML = "📲 Share Reel to WhatsApp Status";
}
window.shareReelToSocialMedia = shareReelToSocialMedia;

async function downloadReelVideo() {
  if (!window.generatedReelBlob) {
    alert("Reel video is preparing. Generating your workout reel now...");
    handleOpenReelClick();
    return;
  }
  markReelAsSavedOrShared();

  const dlBtn = document.getElementById("btn-download-reel");
  if (dlBtn) dlBtn.innerHTML = "📥 Saved MP4 to Gallery! 100% ✓";

  const isImg = window.generatedReelBlob.type.startsWith("image/");
  const ext = isImg ? "png" : (window.generatedReelBlob.type.includes("webm") ? "webm" : "mp4");
  const fileName = `SuryaNamaskara_Workout_Reel_${Date.now()}.${ext}`;

  // Direct Browser MP4 File Download
  try {
    const url = URL.createObjectURL(window.generatedReelBlob);
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName;
    a.setAttribute("download", fileName);
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      try { document.body.removeChild(a); } catch(e){}
      try { URL.revokeObjectURL(url); } catch(e){}
    }, 5000);
  } catch(e) {
    console.warn("Direct MP4 download notice:", e);
  }

  // Mobile Native Share/Save Sheet (Android & iOS Gallery)
  const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
  if (isMobile && navigator.canShare) {
    try {
      const fileType = window.generatedReelBlob.type || (isImg ? "image/png" : "video/mp4");
      const file = new File([window.generatedReelBlob], fileName, { type: fileType });
      if (navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: "Save Surya Namaskara Reel MP4",
          text: "Save your Surya Namaskara Reel MP4 video to your device gallery!"
        });
      }
    } catch (e){}
  }

  setTimeout(() => {
    if (dlBtn) dlBtn.innerHTML = "📥 Save Reel MP4 to Gallery / Device";
  }, 2500);
}
window.downloadReelVideo = downloadReelVideo;

function markReelAsSavedOrShared() {
  if (typeof data !== "undefined") {
    if (!data.reels) data.reels = {};
    const tKey = typeof todayKey === "function" ? todayKey() : new Date().toISOString().slice(0, 10);
    if (!data.reels[tKey]) {
      data.reels[tKey] = { date: tKey, savedOrShared: true, timestamp: Date.now() };
    } else {
      data.reels[tKey].savedOrShared = true;
    }
    if (typeof saveAll === "function") saveAll();
  }
}
window.markReelAsSavedOrShared = markReelAsSavedOrShared;

function cleanupOldWorkoutReels() {
  if (typeof data === "undefined" || !data.reels) return;
  const todayMs = new Date().setHours(0, 0, 0, 0);
  const TWO_DAYS_MS = 2 * 24 * 60 * 60 * 1000;
  const dateKeys = Object.keys(data.reels);
  let purgedCount = 0;

  dateKeys.forEach(dateKey => {
    const reelItem = data.reels[dateKey];
    if (!reelItem) return;
    const parts = dateKey.split("-").map(Number);
    if (parts.length === 3) {
      const reelDateMs = new Date(parts[0], parts[1] - 1, parts[2]).getTime();
      const ageMs = todayMs - reelDateMs;
      if (ageMs > TWO_DAYS_MS && !reelItem.savedOrShared) {
        delete data.reels[dateKey];
        try { localStorage.removeItem("surya_reel_" + dateKey); } catch(e){}
        purgedCount++;
      }
    }
  });

  if (purgedCount > 0 && typeof saveAll === "function") {
    saveAll();
    console.log(`[Reel Auto-Cleanup] Purged ${purgedCount} un-shared reel(s) older than 2 days.`);
  }
}
window.cleanupOldWorkoutReels = cleanupOldWorkoutReels;

function handleOpenReelClick() {
  const today = (typeof todayKey === "function") ? todayKey() : new Date().toISOString().slice(0, 10);
  const tSets = (typeof todayDone === "function") ? todayDone() : 0;
  const tGoal = (typeof todayGoal === "function") ? todayGoal() : 12;
  const nextGoal = tSets >= tGoal ? Math.min(tGoal + ((typeof cfg !== "undefined" && cfg.dailyIncrease) ? cfg.dailyIncrease : 4), (typeof cfg !== "undefined" && cfg.maxSets) ? cfg.maxSets : 108) : tGoal;
  const totSets = (typeof data !== "undefined" && data.totalAllTime) ? data.totalAllTime : tSets;
  const uName = (typeof cfg !== "undefined" && cfg.userName && cfg.userName.trim()) ? cfg.userName : "Vaibhav";
  const uWeight = (typeof cfg !== "undefined" && cfg.userWeight) ? cfg.userWeight : 66;
  const strk = typeof computeStreak === "function" ? computeStreak() : 1;
  const cal = (typeof todayCalories === "function")
    ? Math.round(todayCalories())
    : Math.round(calcSetCalories(tSets, 5, uWeight));
  const tMs = (typeof data !== "undefined" && data.history && data.history[today])
    ? (data.history[today].timeMs || 0)
    : 0;

  const pMs = ((typeof data !== "undefined" && data.history && data.history[today])
    ? (data.history[today].pranaMs || 0)
    : 0) + ((typeof pranaState !== "undefined" && pranaState.active && typeof pranaElapsedTotalMs === "function") ? pranaElapsedTotalMs() : 0);
  const pMins = pMs > 0 ? Math.round(pMs / 60000) : 0;
  const pSecTot = Math.max(0, Math.round(pMs / 1000));
  const tSecTot = Math.max(0, Math.round(tMs / 1000));

  const payload = {
    type: "goal_complete",
    todaySets: tSets,
    todayGoal: tGoal,
    nextGoal: nextGoal,
    totalSets: totSets,
    streakDays: strk,
    calories: cal,
    durationMs: tMs,
    pranaMs: pMs,
    pranaMinutes: pMins,
    name: uName
  };

  const langKey = (typeof resolveReelLanguage === "function") ? resolveReelLanguage(payload) : ((cfg && cfg.reelLang) || "mr");
  const sig = `${today}_${tSets}_${tGoal}_${nextGoal}_${totSets}_${cal}_${tSecTot}_${pSecTot}_${uWeight}_${langKey}`;

  if (window.generatedReelBlob && window._generatedReelSig === sig) {
    showReelSocialModal(payload);
  } else if (typeof autoGenerateWorkoutReel === "function") {
    window.generatedReelBlob = null;
    if (typeof setStatus === "function") setStatus("Generating Workout Reel...");
    autoGenerateWorkoutReel(payload);
  }
}
window.handleOpenReelClick = handleOpenReelClick;

/* ═══════════════════════════════════════════════════════════════
   ANDROID HARDWARE BACK BUTTON & MODAL ROUTER (Google Play Polish)
   Dismisses top-most open modal/drawer upon back press instead of exiting app
   ═══════════════════════════════════════════════════════════════ */

function closeTopActiveModal() {
  const modalClosers = [
    { id: "alarm-sync-toast", close: () => { if (typeof dismissAlarmToast === "function") dismissAlarmToast(); } },
    { id: "reel-social-modal", close: () => { if (typeof closeReelSocialModal === "function") closeReelSocialModal(); } },
    { id: "reel-confirm-modal", close: () => { if (typeof closeReelConfirmModal === "function") closeReelConfirmModal(); } },
    { id: "reel-download-modal", close: () => { const el = document.getElementById("reel-download-modal"); if (el) el.remove(); } },
    { id: "diet-modal", close: () => { if (typeof closeDietModal === "function") closeDietModal(); } },
    { id: "gita-modal", close: () => { if (typeof closeGitaQuoteModal === "function") closeGitaQuoteModal(); } },
    { id: "prana-guide-modal", close: () => { if (typeof closePranaGuideModal === "function") closePranaGuideModal(); } },
    { id: "auth-modal", close: () => { if (typeof closeAuthModal === "function") closeAuthModal(); } },
    { id: "admin-dashboard-modal", close: () => { if (typeof closeAdminPortal === "function") closeAdminPortal(); } },
    { id: "pwa-install-modal", close: () => { if (typeof closePwaInstallModal === "function") closePwaInstallModal(); } },
    { id: "dr", close: () => { if (typeof closeSettings === "function") closeSettings(); } },
    { id: "break-ov", close: () => { if (typeof continueAfterBreak === "function") continueAfterBreak(); } }
  ];

  for (const m of modalClosers) {
    const el = document.getElementById(m.id);
    if (el) {
      const isVisible = el.classList.contains("show") || (el.style && el.style.display && el.style.display !== "none");
      if (isVisible) {
        try { m.close(); } catch(e){}
        return true;
      }
    }
  }
  return false;
}
window.closeTopActiveModal = closeTopActiveModal;

// Intercept Popstate (Android Back Button / Back Swipe Gesture)
window.addEventListener("popstate", function(event) {
  if (closeTopActiveModal()) {
    try { history.pushState({ app: "suryasarthi" }, ""); } catch(e){}
  }
});

try { history.pushState({ app: "suryasarthi" }, ""); } catch(e){}
