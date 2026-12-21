/* ==========================================================================
   CONFIGURATION (Easily Editable)
   ========================================================================== */
const CONFIG = {
  secretCode: "2212",
  birthdayDate: "22 December",
  passcodeLength: 4,
  errorMessages: [
    "Nice try. Wrong combination.",
    "Almost there. Try again.",
    "Birthday yaad hai, code nahi?"
  ]
};

/* Editable Compliments for Stage 2 Polaroid Backs */
const MEMORY_COMPLIMENTS = [
  "You make ordinary moments feel quietly unforgettable.",
  "There is a rare warmth in the way you light up a room.",
  "Everything feels a little softer and brighter when you are around.",
  "Your laugh is easily one of the best sounds in the world.",
  "No matter the day, you always carry your own kind of magic."
];

/* Editable Photos for Stage 2 Circular Orbit (4 orbiting + 1 special center) */
const MEMORY_PHOTOS = [
  { src: "assets/photos/photo1.jpg", alt: "Memory photograph 1", angle: "0deg" },
  { src: "assets/photos/photo2.jpg", alt: "Memory photograph 2", angle: "90deg" },
  { src: "assets/photos/photo3.jpg", alt: "Memory photograph 3", angle: "180deg" },
  { src: "assets/photos/photo4.jpg", alt: "Memory photograph 4", angle: "270deg" }
];

const MEMORY_CENTER_PHOTO = {
  src: "assets/photos/photo5-special.jpg",
  alt: "Childhood photograph of Ojaswini with her mother"
};

/* Editable Content for Stage 3: Little Things Vault */
const VAULT_GIFT_SURPRISE = {
  badge: "Surprise Unlocked",
  message:
    "Congratulations! You officially unlocked unlimited good vibes, extra cake privileges, and zero stress for the entire day. Happy Birthday!"
};

const VAULT_QUIZ = [
  {
    question: "What is the scientifically proven rule of birthdays?",
    options: [
      {
        label: "Cake calories literally don't count",
        response: "100% peer-reviewed science. Grab the bigger slice."
      },
      {
        label: "Everyone must agree with you today",
        response: "Temporary executive privileges granted until midnight."
      },
      {
        label: "No alarms allowed before noon",
        response: "Motion approved unanimously by bunny and bear."
      }
    ]
  },
  {
    question: "Pick your official birthday superpower:",
    options: [
      {
        label: "Instant good hair day every morning",
        response: "Careful—that level of confidence might break mirrors."
      },
      {
        label: "Finding the best snack in any kitchen",
        response: "Elite survival skill. Respect."
      },
      {
        label: "Winning every debate without trying",
        response: "Already sounds suspiciously familiar, honestly."
      }
    ]
  },
  {
    question: "How should this new year be celebrated?",
    options: [
      {
        label: "Good food, zero drama, big laughs",
        response: "Flawless blueprint. No edits needed."
      },
      {
        label: "Spontaneous plans that actually happen",
        response: "Wait—plans leaving the group chat? Iconic."
      },
      {
        label: "Main-character energy all 365 days",
        response: "Cue the background music. You earned it."
      }
    ]
  }
];

const VAULT_QUIZ_SUMMARY = {
  title: "Official Verdict: 10/10 Birthday Vibes",
  text: "You passed with zero wrong answers (mainly because every answer was elite). Wishing you a genuinely fun year ahead!"
};

const VAULT_SHAYARI =
  "कुछ लम्हे बस यूँ ही खास बन जाते हैं,\nकुछ चेहरे बिना मिले भी याद रह जाते हैं।\n\nना कोई वजह, ना कोई सवाल हो,\nबस तुम्हारी ज़िंदगी खुशियों से मालामाल हो।\n\nजन्मदिन मुबारक! 🌸";

const VAULT_FORTUNES = [
  "Your birthday cake will mysteriously taste 40% better than usual today.",
  "A sudden burst of good news is heading your way—probably right after snacks.",
  "This year, your plans will actually leave the group chat and happen.",
  "All minor inconveniences are officially postponed until next week. Birthday rules.",
  "You are about to unlock an unexpected plot twist—in the best possible way.",
  "Your Wi-Fi will stay fast, your coffee will hit right, and your luck is quietly leveling up.",
  "Warning: excessive smiling expected over the next 365 days.",
  "A random small win this month is going to put you in a ridiculously good mood.",
  "Today's forecast calls for zero stress, great food, and elite main-character energy.",
  "Something you have been hoping works out is closer to falling into place than you think.",
  "You will accidentally take the best candid photo of the year very soon.",
  "Good vibes, calm mornings, and right-place-right-time moments are lining up for you."
];

/* Configurable Audio Detection Thresholds for Stage 4 Candles */
const CAKE_AUDIO_CONFIG = {
  fftSize: 256,
  volumeThreshold: 22,
  requiredSustainedMs: 360
};

/* Editable Content for Stage 5: The Midnight Letter */
const MIDNIGHT_LETTER = {
  greeting: "Dear Ojaswini ❤️",
  paragraphs: [
    "Happy Birthday! 🌸",
    "Aaj ka din tumhare liye bahut saari khushiyan lekar aaye. I hope this new year of your life brings you new opportunities, memorable moments aur bahut saari reasons to smile.",
    "Life mein jo bhi goals hain, unhe achieve karne ka mauka mile, aur aane wala har din pichhle din se thoda better ho.",
    "Bas, hamesha khush raho aur apna birthday achhe se enjoy karo!",
    "Once again, Happy Birthday! ✨"
  ],
  closing:
    "With warm wishes,\nSomeone who wanted to make your day a little special.",
  whatsappUrl: "https://wa.me/919960440922"
};

/* ==========================================================================
   APPLICATION STATE & MULTI-STAGE NAVIGATION
   ========================================================================== */
const state = {
  currentStage: 1,
  isTransitioning: false,
  enteredCode: "",
  isValidating: false,
  isUnlocked: false,
  lastErrorIndex: -1
};

const stageElements = {
  1: document.getElementById("stage-1"),
  2: document.getElementById("stage-2"),
  3: document.getElementById("stage-3"),
  4: document.getElementById("stage-4"),
  5: document.getElementById("stage-5")
};

/**
 * Transitions cleanly from one stage to another.
 * Future stages (2–5) can register their DOM sections in `stageElements`
 * and optionally hook into `onStageEnter`.
 *
 * @param {number} nextStage - Target stage number.
 */
function navigateToStage(nextStage) {
  const currentEl = stageElements[state.currentStage];
  const nextEl = stageElements[nextStage];

  if (!nextEl || state.currentStage === nextStage || state.isTransitioning) {
    return;
  }

  state.isTransitioning = true;

  if (currentEl) {
    currentEl.classList.remove("stage--active");
    currentEl.classList.add("stage--exiting");
  }

  window.setTimeout(() => {
    if (currentEl) {
      currentEl.hidden = true;
      currentEl.classList.remove("stage--exiting");
      currentEl.classList.add("stage--hidden");
    }

    state.currentStage = nextStage;
    nextEl.hidden = false;
    nextEl.classList.remove("stage--hidden");

    // Reset scroll position so the new stage starts cleanly at the top
    window.scrollTo({ top: 0, behavior: "auto" });

    // Force a reflow so the entrance transition plays smoothly
    void nextEl.offsetWidth;
    nextEl.classList.add("stage--active");

    state.isTransitioning = false;
    onStageEnter(nextStage);
  }, 620);
}

/**
 * Lifecycle hook for stage-specific initialization.
 *
 * @param {number} stageNumber
 */
function onStageEnter(stageNumber) {
  // Reserved for Stage 2–5 modules in future updates
  if (stageNumber === 2) {
    document.title = "Memory Room";
    initMemoryRoom();
  } else if (stageNumber === 3) {
    document.title = "The Little Things";
    pauseMemoryAudio();
    initVaultStage();
  } else if (stageNumber === 4) {
    document.title = "Make a Wish";
  } else if (stageNumber === 5) {
    document.title = "Midnight Letter";
    cleanupCakeAudio();
    initLetterStage();
  }
}

/* ==========================================================================
   STAGE 1: PASSCODE LOCKSCREEN LOGIC
   ========================================================================== */
const dom = {
  lockCard: document.getElementById("lock-card"),
  hiddenInput: document.getElementById("passcode-input"),
  pinDotsContainer: document.getElementById("pin-dots"),
  pinDots: Array.from(document.querySelectorAll(".pin-dot")),
  feedbackMessage: document.getElementById("feedback-message"),
  keypad: document.getElementById("keypad")
};

let clearErrorTimer = null;
let autoResetTimer = null;

/**
 * Updates the 4 circular indicators and hidden input to reflect `state.enteredCode`.
 */
function updatePasscodeUI() {
  const length = state.enteredCode.length;

  dom.hiddenInput.value = state.enteredCode;
  dom.pinDotsContainer.setAttribute(
    "aria-label",
    `Passcode entry: ${length} of ${CONFIG.passcodeLength} digits entered`
  );

  dom.pinDots.forEach((dot, index) => {
    dot.classList.toggle("is-filled", index < length);
  });
}

/**
 * Appends a single digit to the passcode and triggers validation on the 4th digit.
 *
 * @param {string} digit - Single numeric character ("0"–"9").
 */
function handleDigitInput(digit) {
  if (
    state.currentStage !== 1 ||
    state.isValidating ||
    state.isUnlocked ||
    state.enteredCode.length >= CONFIG.passcodeLength
  ) {
    return;
  }

  clearFeedbackState();

  state.enteredCode += digit;
  updatePasscodeUI();

  if (state.enteredCode.length === CONFIG.passcodeLength) {
    state.isValidating = true;
    // Brief pause so the 4th indicator visibly fills before validating
    window.setTimeout(validatePasscode, 160);
  }
}

/**
 * Removes the last entered digit.
 */
function handleBackspace() {
  if (
    state.currentStage !== 1 ||
    state.isValidating ||
    state.isUnlocked ||
    state.enteredCode.length === 0
  ) {
    return;
  }

  clearFeedbackState();
  state.enteredCode = state.enteredCode.slice(0, -1);
  updatePasscodeUI();
}

/**
 * Clears all entered digits and any active error feedback.
 */
function handleClear() {
  if (state.currentStage !== 1 || state.isValidating || state.isUnlocked) {
    return;
  }

  clearFeedbackState();
  state.enteredCode = "";
  updatePasscodeUI();
}

/**
 * Validates the 4-digit passcode against CONFIG.secretCode.
 */
function validatePasscode() {
  if (state.enteredCode === CONFIG.secretCode) {
    handleUnlockSuccess();
  } else {
    handleUnlockFailure();
  }
}

/**
 * Plays the golden unlock animation and transitions to Stage 2.
 */
function handleUnlockSuccess() {
  state.isUnlocked = true;
  state.isValidating = false;
  clearFeedbackState();

  dom.lockCard.classList.add("is-unlocked");

  window.setTimeout(() => {
    navigateToStage(2);
  }, 750);
}

/**
 * Triggers a subtle horizontal shake, displays a playful message,
 * and clears the incorrect passcode.
 */
function handleUnlockFailure() {
  const message = getNextErrorMessage();

  dom.pinDotsContainer.classList.add("is-error", "is-shake");
  dom.feedbackMessage.textContent = message;
  dom.feedbackMessage.classList.add("is-visible");

  // Remove shake class after animation completes so it can re-trigger
  window.setTimeout(() => {
    dom.pinDotsContainer.classList.remove("is-shake");
  }, 460);

  // Automatically clear incorrect input after a short beat
  autoResetTimer = window.setTimeout(() => {
    state.enteredCode = "";
    state.isValidating = false;
    dom.pinDotsContainer.classList.remove("is-error");
    updatePasscodeUI();
  }, 520);

  // Gently fade out the witty message after a few seconds
  clearErrorTimer = window.setTimeout(() => {
    dom.feedbackMessage.classList.remove("is-visible");
  }, 3200);
}

/**
 * Picks a witty error message without repeating the previous one back-to-back.
 *
 * @returns {string}
 */
function getNextErrorMessage() {
  const messages = CONFIG.errorMessages;
  if (messages.length === 1) return messages[0];

  let nextIndex = Math.floor(Math.random() * messages.length);
  if (nextIndex === state.lastErrorIndex) {
    nextIndex = (nextIndex + 1) % messages.length;
  }

  state.lastErrorIndex = nextIndex;
  return messages[nextIndex];
}

/**
 * Clears pending timers and resets error visual states.
 */
function clearFeedbackState() {
  if (clearErrorTimer) {
    window.clearTimeout(clearErrorTimer);
    clearErrorTimer = null;
  }
  if (autoResetTimer) {
    window.clearTimeout(autoResetTimer);
    autoResetTimer = null;
  }
  dom.pinDotsContainer.classList.remove("is-error", "is-shake");
  dom.feedbackMessage.classList.remove("is-visible");
}

/**
 * Briefly highlights a keypad button to mirror keyboard presses visually.
 *
 * @param {HTMLElement | null} button
 */
function pulseKeypadButton(button) {
  if (!button) return;
  button.classList.add("is-pressed");
  window.setTimeout(() => {
    button.classList.remove("is-pressed");
  }, 150);
}

/* ==========================================================================
   EVENT LISTENERS (KEYPAD + PHYSICAL KEYBOARD)
   ========================================================================== */
dom.keypad.addEventListener("click", (event) => {
  const button = event.target.closest(".keypad-btn");
  if (!button) return;

  const { digit, action } = button.dataset;

  if (digit !== undefined) {
    handleDigitInput(digit);
  } else if (action === "backspace") {
    handleBackspace();
  } else if (action === "clear") {
    handleClear();
  }
});

document.addEventListener("keydown", (event) => {
  if (state.currentStage !== 1 || state.isUnlocked) return;

  if (/^[0-9]$/.test(event.key)) {
    event.preventDefault();
    const matchingBtn = dom.keypad.querySelector(
      `.keypad-btn[data-digit="${event.key}"]`
    );
    pulseKeypadButton(matchingBtn);
    handleDigitInput(event.key);
  } else if (event.key === "Backspace") {
    event.preventDefault();
    pulseKeypadButton(document.getElementById("btn-backspace"));
    handleBackspace();
  } else if (event.key === "Escape" || event.key === "Delete") {
    event.preventDefault();
    pulseKeypadButton(document.getElementById("btn-clear"));
    handleClear();
  }
});


/* ==========================================================================
   STAGE 2: MEMORY ROOM & MUSIC PLAYER
   ========================================================================== */
const memoryDom = {
  gallery: document.getElementById("polaroid-gallery"),
  complimentText: document.getElementById("orbit-compliment-text"),
  resumeBtn: document.getElementById("btn-orbit-resume"),
  continueBtn: document.getElementById("btn-stage-2-continue"),
  musicPlayer: document.getElementById("music-player"),
  musicToggleBtn: document.getElementById("music-toggle-btn"),
  musicStatus: document.getElementById("music-status"),
  audio: document.getElementById("memory-audio")
};

let memoryInitialized = false;
let audioUnavailable = false;
let orbitStageEl = null;

/**
 * Initializes Stage 2 Circular Photo Orbit and event listeners once.
 */
function initMemoryRoom() {
  if (memoryInitialized) return;
  memoryInitialized = true;

  renderOrbitGallery();
}

/**
 * Builds the circular photo orbit: stationary photo5-special.jpg in the center
 * (with no text/caption overlay) and 4 smoothly orbiting portrait photos around it.
 */
function renderOrbitGallery() {
  if (!memoryDom.gallery) return;

  const stage = document.createElement("div");
  stage.className = "orbit-stage";
  orbitStageEl = stage;

  const trackRing = document.createElement("div");
  trackRing.className = "orbit-track-ring";
  trackRing.setAttribute("aria-hidden", "true");
  stage.appendChild(trackRing);

  // Central stationary photograph (no caption/text overlay)
  const centerBtn = document.createElement("button");
  centerBtn.type = "button";
  centerBtn.className = "orbit-center";
  centerBtn.setAttribute("aria-pressed", "false");
  centerBtn.setAttribute("aria-label", MEMORY_CENTER_PHOTO.alt);

  const centerFrame = document.createElement("div");
  centerFrame.className = "orbit-center-frame";
  const centerImg = document.createElement("img");
  centerImg.className = "orbit-photo";
  centerImg.src = MEMORY_CENTER_PHOTO.src;
  centerImg.alt = MEMORY_CENTER_PHOTO.alt;
  centerFrame.appendChild(centerImg);
  centerBtn.appendChild(centerFrame);

  // Four orbiting portrait photos
  const orbitRing = document.createElement("div");
  orbitRing.className = "orbit-ring";

  const selectableBtns = [centerBtn];

  const selectPhoto = (btn, compliment, pauseOrbit) => {
    const alreadySelected = btn.classList.contains("is-selected");
    selectableBtns.forEach((el) => {
      el.classList.remove("is-selected");
      el.setAttribute("aria-pressed", "false");
    });

    if (alreadySelected) {
      stage.classList.remove("is-paused");
      if (memoryDom.resumeBtn) memoryDom.resumeBtn.hidden = true;
      if (memoryDom.complimentText) {
        memoryDom.complimentText.textContent =
          "Tap any photo in the orbit to reveal a little note.";
      }
      return;
    }

    btn.classList.add("is-selected");
    btn.setAttribute("aria-pressed", "true");

    if (pauseOrbit) {
      stage.classList.add("is-paused");
      if (memoryDom.resumeBtn) memoryDom.resumeBtn.hidden = false;
    } else {
      stage.classList.remove("is-paused");
      if (memoryDom.resumeBtn) memoryDom.resumeBtn.hidden = true;
    }

    if (memoryDom.complimentText) {
      memoryDom.complimentText.textContent = compliment;
    }
  };

  centerBtn.addEventListener("click", () => {
    const note =
      MEMORY_COMPLIMENTS[4] || "A moment worth holding close forever.";
    selectPhoto(centerBtn, note, false);
  });

  MEMORY_PHOTOS.forEach((item, index) => {
    const slot = document.createElement("div");
    slot.className = "orbit-slot";
    slot.style.setProperty("--orbit-angle", item.angle);

    const upright = document.createElement("div");
    upright.className = "orbit-upright";

    const card = document.createElement("button");
    card.type = "button";
    card.className = "orbit-card";
    card.setAttribute("aria-pressed", "false");
    card.setAttribute("aria-label", `${item.alt}. Tap to read note.`);

    const frame = document.createElement("div");
    frame.className = "orbit-card-frame";

    const img = document.createElement("img");
    img.className = "orbit-photo";
    img.src = item.src;
    img.alt = item.alt;

    frame.appendChild(img);
    card.appendChild(frame);
    upright.appendChild(card);
    slot.appendChild(upright);
    orbitRing.appendChild(slot);
    selectableBtns.push(card);

    card.addEventListener("mouseenter", () => {
      stage.classList.add("is-hover-paused");
    });
    card.addEventListener("mouseleave", () => {
      stage.classList.remove("is-hover-paused");
    });
    card.addEventListener("click", () => {
      const note =
        MEMORY_COMPLIMENTS[index] || "A quiet little favorite memory.";
      selectPhoto(card, note, true);
    });
  });

  stage.append(centerBtn, orbitRing);
  memoryDom.gallery.appendChild(stage);

  if (memoryDom.resumeBtn) {
    memoryDom.resumeBtn.addEventListener("click", () => {
      selectableBtns.forEach((el) => {
        el.classList.remove("is-selected");
        el.setAttribute("aria-pressed", "false");
      });
      stage.classList.remove("is-paused");
      memoryDom.resumeBtn.hidden = true;
      if (memoryDom.complimentText) {
        memoryDom.complimentText.textContent =
          "Tap any photo in the orbit to reveal a little note.";
      }
    });
  }
}

/**
 * Updates the floating music player UI state.
 *
 * @param {boolean} isPlaying
 * @param {string} statusText
 */
function setMusicPlayerState(isPlaying, statusText) {
  if (!memoryDom.musicPlayer) return;
  memoryDom.musicPlayer.classList.toggle("is-playing", isPlaying);
  memoryDom.musicToggleBtn.setAttribute("aria-pressed", String(isPlaying));
  memoryDom.musicToggleBtn.setAttribute(
    "aria-label",
    isPlaying ? "Pause A little melody" : "Play A little melody"
  );
  if (statusText) {
    memoryDom.musicStatus.textContent = statusText;
  }
  syncLetterMusicButton();
}

/**
 * Pauses background audio cleanly (e.g., when navigating to Stage 3).
 */
function pauseMemoryAudio() {
  if (!memoryDom.audio || memoryDom.audio.paused) return;
  memoryDom.audio.pause();
  setMusicPlayerState(false, "Paused");
}

if (memoryDom.audio) {
  memoryDom.audio.loop = true;

  memoryDom.audio.addEventListener("error", () => {
    audioUnavailable = true;
    setMusicPlayerState(false, "Audio unavailable");
  });

  memoryDom.audio.addEventListener("ended", () => {
    setMusicPlayerState(false, "Tap to play");
  });
}

if (memoryDom.musicToggleBtn && memoryDom.audio) {
  memoryDom.musicToggleBtn.addEventListener("click", async () => {
    if (audioUnavailable || memoryDom.audio.error) {
      setMusicPlayerState(false, "Audio unavailable");
      return;
    }

    if (memoryDom.audio.paused) {
      try {
        await memoryDom.audio.play();
        setMusicPlayerState(true, "Playing");
      } catch (_err) {
        audioUnavailable = true;
        setMusicPlayerState(false, "Audio unavailable");
      }
    } else {
      memoryDom.audio.pause();
      setMusicPlayerState(false, "Paused");
    }
  });
}

if (memoryDom.continueBtn) {
  memoryDom.continueBtn.addEventListener("click", () => {
    navigateToStage(3);
  });
}


/* ==========================================================================
   STAGE 3: LITTLE THINGS VAULT (UPGRADED BENTO GRID)
   ========================================================================== */
const vaultDom = {
  giftCard: document.getElementById("card-gift"),
  giftScene: document.getElementById("gift-scene"),
  giftBoxBtn: document.getElementById("btn-gift-box"),
  giftStatus: document.getElementById("gift-status"),
  giftCaption: document.getElementById("gift-caption"),
  giftSparkles: document.getElementById("gift-sparkles"),
  giftPanel: document.getElementById("gift-surprise-panel"),
  giftBadge: document.getElementById("gift-surprise-badge"),
  giftText: document.getElementById("gift-surprise-text"),
  giftToggleBtn: document.getElementById("btn-gift-toggle"),
  quizCard: document.getElementById("card-quiz"),
  quizProgress: document.getElementById("quiz-progress"),
  quizStage: document.getElementById("quiz-stage"),
  quizQuestion: document.getElementById("quiz-question"),
  quizOptions: document.getElementById("quiz-options"),
  quizResponse: document.getElementById("quiz-response"),
  quizNextBtn: document.getElementById("btn-quiz-next"),
  quizSummary: document.getElementById("quiz-summary"),
  quizSummaryTitle: document.getElementById("quiz-summary-title"),
  quizSummaryText: document.getElementById("quiz-summary-text"),
  quizRestartBtn: document.getElementById("btn-quiz-restart"),
  shayariCard: document.getElementById("card-shayari"),
  shayariText: document.getElementById("shayari-text"),
  fortuneCard: document.getElementById("card-fortune"),
  fortuneInner: document.getElementById("fortune-card-inner"),
  fortuneSeal: document.getElementById("fortune-seal"),
  fortuneCounter: document.getElementById("fortune-counter"),
  fortuneDisplay: document.getElementById("fortune-display"),
  revealFortuneBtn: document.getElementById("btn-reveal-fortune"),
  tryFortuneBtn: document.getElementById("btn-try-fortune"),
  continueBtn: document.getElementById("btn-stage-3-continue")
};

const vaultState = {
  initialized: false,
  giftOpen: false,
  quizIndex: 0,
  quizAnswered: false,
  fortuneRevealed: false,
  lastFortuneIndex: -1,
  sparkleTimer: null,
  cheerTimer: null,
  fortuneTimer: null
};

/**
 * Initializes all Stage 3 Bento Grid components once.
 */
function initVaultStage() {
  if (vaultState.initialized) return;
  vaultState.initialized = true;

  if (vaultDom.giftBadge) {
    vaultDom.giftBadge.textContent = VAULT_GIFT_SURPRISE.badge;
  }
  if (vaultDom.giftText) {
    vaultDom.giftText.textContent = VAULT_GIFT_SURPRISE.message;
  }

  renderQuizQuestion(0);
  renderShayari();
}

/**
 * Triggers a gentle Stage-3-scoped sparkle burst from the gift box.
 */
function spawnGiftSparkles() {
  if (!vaultDom.giftSparkles) return;

  const prefersReduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  if (vaultState.sparkleTimer) {
    window.clearTimeout(vaultState.sparkleTimer);
  }
  vaultDom.giftSparkles.innerHTML = "";

  const colors = ["#c5a46d", "#f5dfae", "#a85d79", "#b3a1ea", "#efe7dc"];
  const count = 14;
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < count; i += 1) {
    const dot = document.createElement("span");
    dot.className = "gift-sparkle";
    const angle = (-155 + (i / (count - 1)) * 130) * (Math.PI / 180);
    const radius = 58 + (i % 3) * 26;
    const x = Math.round(Math.cos(angle) * radius);
    const y = Math.round(Math.sin(angle) * radius);
    dot.style.backgroundColor = colors[i % colors.length];
    dot.style.setProperty("--spark-x", `${x}px`);
    dot.style.setProperty("--spark-y", `${y}px`);
    dot.style.animationDelay = `${(i % 4) * 0.04}s`;
    fragment.appendChild(dot);
  }

  vaultDom.giftSparkles.appendChild(fragment);
  vaultState.sparkleTimer = window.setTimeout(() => {
    if (vaultDom.giftSparkles) {
      vaultDom.giftSparkles.innerHTML = "";
    }
    vaultState.sparkleTimer = null;
  }, 1300);
}

/**
 * Gives Bunny & Bear a brief cheerful hop reaction.
 */
function triggerMascotCheer() {
  if (!vaultDom.giftScene) return;
  if (vaultState.cheerTimer) {
    window.clearTimeout(vaultState.cheerTimer);
  }
  vaultDom.giftScene.classList.remove("is-cheering");
  void vaultDom.giftScene.offsetWidth;
  vaultDom.giftScene.classList.add("is-cheering");
  vaultState.cheerTimer = window.setTimeout(() => {
    if (vaultDom.giftScene) {
      vaultDom.giftScene.classList.remove("is-cheering");
    }
    vaultState.cheerTimer = null;
  }, 1350);
}

/**
 * Opens or closes the interactive animated gift box.
 *
 * @param {boolean} [forceState]
 */
function toggleGiftBox(forceState) {
  const nextOpen =
    typeof forceState === "boolean" ? forceState : !vaultState.giftOpen;
  vaultState.giftOpen = nextOpen;

  if (vaultDom.giftCard) {
    vaultDom.giftCard.classList.toggle("is-open", nextOpen);
    vaultDom.giftCard.classList.toggle("is-activated", nextOpen);
  }
  if (vaultDom.giftBoxBtn) {
    vaultDom.giftBoxBtn.setAttribute("aria-expanded", String(nextOpen));
    vaultDom.giftBoxBtn.setAttribute(
      "aria-label",
      nextOpen
        ? "Close animated birthday gift box"
        : "Open animated birthday gift box"
    );
  }
  if (vaultDom.giftStatus) {
    vaultDom.giftStatus.textContent = nextOpen ? "Opened ✨" : "Tap the box";
  }
  if (vaultDom.giftCaption) {
    vaultDom.giftCaption.textContent = nextOpen
      ? "Surprise revealed! Tap the box anytime to close it."
      : "Go on, bunny and bear are waiting for you to open it.";
  }
  if (vaultDom.giftPanel) {
    vaultDom.giftPanel.hidden = !nextOpen;
  }

  if (nextOpen) {
    spawnGiftSparkles();
    triggerMascotCheer();
  }
}

/**
 * Renders a single question of the 3-question funny birthday quiz.
 *
 * @param {number} index
 */
function renderQuizQuestion(index) {
  const entry = VAULT_QUIZ[index];
  if (!entry || !vaultDom.quizOptions || !vaultDom.quizQuestion) return;

  vaultState.quizIndex = index;
  vaultState.quizAnswered = false;

  if (vaultDom.quizStage) vaultDom.quizStage.hidden = false;
  if (vaultDom.quizSummary) vaultDom.quizSummary.hidden = true;
  if (vaultDom.quizProgress) {
    vaultDom.quizProgress.textContent = `${index + 1} of ${VAULT_QUIZ.length}`;
  }
  vaultDom.quizQuestion.textContent = entry.question;

  if (vaultDom.quizResponse) {
    vaultDom.quizResponse.textContent = "";
    vaultDom.quizResponse.classList.remove("is-visible");
  }
  if (vaultDom.quizNextBtn) {
    vaultDom.quizNextBtn.hidden = true;
    vaultDom.quizNextBtn.textContent =
      index === VAULT_QUIZ.length - 1 ? "See verdict →" : "Next question →";
  }

  vaultDom.quizOptions.innerHTML = "";
  const fragment = document.createDocumentFragment();

  entry.options.forEach((option) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quiz-option-btn";
    btn.textContent = option.label;
    btn.setAttribute("aria-pressed", "false");

    btn.addEventListener("click", () => {
      const allBtns = vaultDom.quizOptions.querySelectorAll(".quiz-option-btn");
      allBtns.forEach((b) => {
        b.classList.remove("is-selected");
        b.setAttribute("aria-pressed", "false");
      });

      btn.classList.add("is-selected");
      btn.setAttribute("aria-pressed", "true");
      vaultState.quizAnswered = true;

      if (vaultDom.quizCard) vaultDom.quizCard.classList.add("is-activated");
      if (vaultDom.quizResponse) {
        vaultDom.quizResponse.textContent = option.response;
        vaultDom.quizResponse.classList.add("is-visible");
      }
      if (vaultDom.quizNextBtn) {
        vaultDom.quizNextBtn.hidden = false;
      }
    });

    fragment.appendChild(btn);
  });

  vaultDom.quizOptions.appendChild(fragment);
}

/**
 * Advances to the next quiz question or shows the playful final verdict.
 */
function advanceQuiz() {
  if (!vaultState.quizAnswered) return;

  if (vaultState.quizIndex < VAULT_QUIZ.length - 1) {
    renderQuizQuestion(vaultState.quizIndex + 1);
  } else {
    if (vaultDom.quizStage) vaultDom.quizStage.hidden = true;
    if (vaultDom.quizSummary) vaultDom.quizSummary.hidden = false;
    if (vaultDom.quizProgress) vaultDom.quizProgress.textContent = "Complete";
    if (vaultDom.quizSummaryTitle) {
      vaultDom.quizSummaryTitle.textContent = VAULT_QUIZ_SUMMARY.title;
    }
    if (vaultDom.quizSummaryText) {
      vaultDom.quizSummaryText.textContent = VAULT_QUIZ_SUMMARY.text;
    }
  }
}

/**
 * Displays the single Hindi Devanagari shayari.
 */
function renderShayari() {
  if (!vaultDom.shayariText) return;
  vaultDom.shayariText.textContent = VAULT_SHAYARI;
}

/**
 * Reveals a random funny, positive birthday fortune without consecutive repeats.
 */
function revealRandomFortune() {
  if (!vaultDom.fortuneDisplay || !VAULT_FORTUNES.length) return;

  const total = VAULT_FORTUNES.length;
  let nextIndex = Math.floor(Math.random() * total);
  if (total > 1 && nextIndex === vaultState.lastFortuneIndex) {
    nextIndex = (nextIndex + 1) % total;
  }
  vaultState.lastFortuneIndex = nextIndex;

  const applyFortune = () => {
    vaultDom.fortuneDisplay.classList.remove("fortune-display--prompt");
    vaultDom.fortuneDisplay.textContent = VAULT_FORTUNES[nextIndex];
    vaultDom.fortuneDisplay.classList.remove("is-switching");

    if (vaultDom.fortuneCounter) {
      vaultDom.fortuneCounter.textContent = `Fortune #${nextIndex + 1}`;
    }
    if (vaultDom.fortuneCard) {
      vaultDom.fortuneCard.classList.add("is-activated");
    }
    if (!vaultState.fortuneRevealed) {
      vaultState.fortuneRevealed = true;
      if (vaultDom.fortuneSeal) vaultDom.fortuneSeal.hidden = true;
      if (vaultDom.fortuneInner) {
        vaultDom.fortuneInner.classList.remove("fortune-card-inner--sealed");
        vaultDom.fortuneInner.classList.add("is-opening");
      }
      if (vaultDom.revealFortuneBtn) vaultDom.revealFortuneBtn.hidden = true;
      if (vaultDom.tryFortuneBtn) vaultDom.tryFortuneBtn.hidden = false;
    }
  };

  if (vaultState.fortuneTimer) {
    window.clearTimeout(vaultState.fortuneTimer);
  }

  if (!vaultState.fortuneRevealed) {
    applyFortune();
  } else {
    vaultDom.fortuneDisplay.classList.add("is-switching");
    vaultState.fortuneTimer = window.setTimeout(() => {
      applyFortune();
      vaultState.fortuneTimer = null;
    }, 220);
  }

  triggerMascotCheer();
}

if (vaultDom.giftBoxBtn) {
  vaultDom.giftBoxBtn.addEventListener("click", () => toggleGiftBox());
}

if (vaultDom.giftToggleBtn) {
  vaultDom.giftToggleBtn.addEventListener("click", () => toggleGiftBox(false));
}

if (vaultDom.quizNextBtn) {
  vaultDom.quizNextBtn.addEventListener("click", advanceQuiz);
}

if (vaultDom.quizRestartBtn) {
  vaultDom.quizRestartBtn.addEventListener("click", () => {
    if (vaultDom.quizCard) vaultDom.quizCard.classList.remove("is-activated");
    renderQuizQuestion(0);
  });
}

if (vaultDom.revealFortuneBtn) {
  vaultDom.revealFortuneBtn.addEventListener("click", revealRandomFortune);
}

if (vaultDom.tryFortuneBtn) {
  vaultDom.tryFortuneBtn.addEventListener("click", revealRandomFortune);
}

if (vaultDom.continueBtn) {
  vaultDom.continueBtn.addEventListener("click", () => {
    navigateToStage(4);
  });
}


/* ==========================================================================
   STAGE 4: THE BIRTHDAY CAKE EXPERIENCE
   ========================================================================== */
const cakeDom = {
  container: document.getElementById("cake-container"),
  cake: document.getElementById("birthday-cake"),
  controls: document.getElementById("cake-controls"),
  micStatus: document.getElementById("mic-status"),
  enableMicBtn: document.getElementById("btn-enable-mic"),
  fallbackBtn: document.getElementById("btn-blow-fallback"),
  wishCelebration: document.getElementById("wish-celebration"),
  confettiLayer: document.getElementById("confetti-layer"),
  continueBtn: document.getElementById("btn-stage-4-continue")
};

const cakeAudioState = {
  candlesExtinguished: false,
  isListening: false,
  stream: null,
  audioCtx: null,
  analyser: null,
  rafId: null,
  sustainedStart: null
};

/**
 * Requests microphone access and starts Web Audio volume analysis
 * only after explicit user interaction.
 */
async function startMicrophoneDetection() {
  if (cakeAudioState.candlesExtinguished || cakeAudioState.isListening) return;

  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    setMicStatus("Microphone is not supported here. Tap to blow candles.");
    return;
  }

  try {
    setMicStatus("Requesting microphone access...");
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: true,
        noiseSuppression: false,
        autoGainControl: false
      }
    });

    if (cakeAudioState.candlesExtinguished) {
      stream.getTracks().forEach((track) => track.stop());
      return;
    }

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) {
      stream.getTracks().forEach((track) => track.stop());
      setMicStatus("Audio analysis unavailable. Tap to blow candles.");
      return;
    }

    const audioCtx = new AudioCtx();
    const source = audioCtx.createMediaStreamSource(stream);
    const analyser = audioCtx.createAnalyser();
    analyser.fftSize = CAKE_AUDIO_CONFIG.fftSize;
    source.connect(analyser);

    cakeAudioState.stream = stream;
    cakeAudioState.audioCtx = audioCtx;
    cakeAudioState.analyser = analyser;
    cakeAudioState.isListening = true;
    cakeAudioState.sustainedStart = null;

    if (cakeDom.enableMicBtn) {
      cakeDom.enableMicBtn.disabled = true;
      cakeDom.enableMicBtn.textContent = "Listening...";
    }
    setMicStatus("Blow gently toward your microphone.");

    monitorBlowVolume();
  } catch (_err) {
    setMicStatus("Microphone permission declined. Tap to blow candles.");
  }
}

/**
 * Continuously reads AnalyserNode volume to detect a sustained blow.
 */
function monitorBlowVolume() {
  if (!cakeAudioState.isListening || cakeAudioState.candlesExtinguished) {
    return;
  }

  const analyser = cakeAudioState.analyser;
  const timeData = new Uint8Array(analyser.fftSize);
  analyser.getByteTimeDomainData(timeData);

  // Compute RMS amplitude centered around 128
  let sumSquares = 0;
  for (let i = 0; i < timeData.length; i += 1) {
    const deviation = timeData[i] - 128;
    sumSquares += deviation * deviation;
  }
  const rms = Math.sqrt(sumSquares / timeData.length);
  const now = performance.now();

  if (rms >= CAKE_AUDIO_CONFIG.volumeThreshold) {
    if (cakeAudioState.sustainedStart === null) {
      cakeAudioState.sustainedStart = now;
    } else if (
      now - cakeAudioState.sustainedStart >=
      CAKE_AUDIO_CONFIG.requiredSustainedMs
    ) {
      extinguishCandles();
      return;
    }
  } else {
    cakeAudioState.sustainedStart = null;
  }

  cakeAudioState.rafId = window.requestAnimationFrame(monitorBlowVolume);
}

/**
 * Stops microphone tracks, closes AudioContext, and cancels RAF loop.
 */
function cleanupCakeAudio() {
  cakeAudioState.isListening = false;
  cakeAudioState.sustainedStart = null;

  if (cakeAudioState.rafId !== null) {
    window.cancelAnimationFrame(cakeAudioState.rafId);
    cakeAudioState.rafId = null;
  }

  if (cakeAudioState.stream) {
    cakeAudioState.stream.getTracks().forEach((track) => track.stop());
    cakeAudioState.stream = null;
  }

  if (cakeAudioState.audioCtx) {
    cakeAudioState.audioCtx.close().catch(() => {});
    cakeAudioState.audioCtx = null;
  }

  cakeAudioState.analyser = null;
}

/**
 * Extinguishes all 5 flames, triggers smoke + subtle golden confetti,
 * brightens ambient lighting, and reveals the Stage 5 continue button.
 */
function extinguishCandles() {
  if (cakeAudioState.candlesExtinguished) return;
  cakeAudioState.candlesExtinguished = true;

  cleanupCakeAudio();

  if (cakeDom.cake) {
    cakeDom.cake.classList.add("is-extinguished");
  }

  if (cakeDom.controls) {
    cakeDom.controls.hidden = true;
  }

  if (cakeDom.container) {
    cakeDom.container.classList.add("is-celebrating");
  }

  spawnGoldenConfetti();

  window.setTimeout(() => {
    if (cakeDom.wishCelebration) {
      cakeDom.wishCelebration.hidden = false;
    }
  }, 500);
}

/**
 * Creates a short, understated burst of champagne-gold & pearl confetti.
 */
function spawnGoldenConfetti() {
  if (!cakeDom.confettiLayer) return;

  const prefersReduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  const colors = ["#c5a46d", "#f5dfae", "#a85d79", "#e9e3d9"];
  const count = 22;

  for (let i = 0; i < count; i += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = `${8 + Math.random() * 84}%`;
    piece.style.backgroundColor = colors[i % colors.length];
    piece.style.setProperty(
      "--drift-x",
      `${Math.round((Math.random() - 0.5) * 90)}px`
    );
    piece.style.setProperty(
      "--spin",
      `${Math.round(180 + Math.random() * 360)}deg`
    );
    piece.style.setProperty(
      "--fall-duration",
      `${(1.7 + Math.random() * 0.9).toFixed(2)}s`
    );
    piece.style.setProperty(
      "--fall-delay",
      `${(Math.random() * 0.35).toFixed(2)}s`
    );
    cakeDom.confettiLayer.appendChild(piece);
  }

  window.setTimeout(() => {
    if (cakeDom.confettiLayer) {
      cakeDom.confettiLayer.innerHTML = "";
    }
  }, 3200);
}

/**
 * Updates the microphone status line cleanly.
 *
 * @param {string} message
 */
function setMicStatus(message) {
  if (cakeDom.micStatus) {
    cakeDom.micStatus.textContent = message;
  }
}

if (cakeDom.enableMicBtn) {
  cakeDom.enableMicBtn.addEventListener("click", startMicrophoneDetection);
}

if (cakeDom.fallbackBtn) {
  cakeDom.fallbackBtn.addEventListener("click", extinguishCandles);
}

if (cakeDom.continueBtn) {
  cakeDom.continueBtn.addEventListener("click", () => {
    navigateToStage(5);
  });
}


/* ==========================================================================
   STAGE 5: THE MIDNIGHT LETTER
   ========================================================================== */
const letterDom = {
  intro: document.getElementById("letter-intro"),
  envelope: document.getElementById("letter-envelope"),
  openBtn: document.getElementById("btn-open-letter"),
  view: document.getElementById("letter-view"),
  greeting: document.getElementById("letter-greeting"),
  body: document.getElementById("letter-body"),
  closing: document.getElementById("letter-closing"),
  actions: document.getElementById("letter-actions"),
  footer: document.getElementById("letter-footer"),
  skipBtn: document.getElementById("btn-skip-letter"),
  readAgainBtn: document.getElementById("btn-read-again"),
  shareBtn: document.getElementById("btn-share-smile"),
  musicBtn: document.getElementById("btn-letter-music"),
  musicLabel: document.getElementById("letter-music-label"),
  replayBtn: document.getElementById("btn-experience-again")
};

const letterState = {
  initialized: false,
  isOpened: false,
  isRevealing: false,
  isFullyRevealed: false,
  revealTimers: []
};

/**
 * Initializes Stage 5 static text, share link, and music button state once.
 */
function initLetterStage() {
  syncLetterMusicButton();

  if (letterState.initialized) return;
  letterState.initialized = true;

  if (letterDom.greeting) {
    letterDom.greeting.textContent = MIDNIGHT_LETTER.greeting;
  }

  if (letterDom.shareBtn) {
    letterDom.shareBtn.href = MIDNIGHT_LETTER.whatsappUrl;
  }
}

/**
 * Synchronizes the Stage 5 music toggle with the single shared #memory-audio element.
 */
function syncLetterMusicButton() {
  if (!letterDom.musicBtn || !letterDom.musicLabel || !memoryDom.audio) return;

  if (audioUnavailable || memoryDom.audio.error) {
    letterDom.musicBtn.classList.remove("is-playing");
    letterDom.musicBtn.setAttribute("aria-pressed", "false");
    letterDom.musicLabel.textContent = "Audio unavailable";
    return;
  }

  const isPlaying = !memoryDom.audio.paused;
  letterDom.musicBtn.classList.toggle("is-playing", isPlaying);
  letterDom.musicBtn.setAttribute("aria-pressed", String(isPlaying));
  letterDom.musicBtn.setAttribute(
    "aria-label",
    isPlaying ? "Pause A little melody" : "Play A little melody"
  );
  letterDom.musicLabel.textContent = isPlaying ? "Playing melody" : "Play melody";
}

/**
 * Animates the envelope opening and transitions into the letter card.
 */
function openMidnightEnvelope() {
  if (letterState.isOpened) return;
  letterState.isOpened = true;

  if (letterDom.openBtn) {
    letterDom.openBtn.disabled = true;
  }

  if (letterDom.envelope) {
    letterDom.envelope.classList.add("is-opening");
  }

  const fadeTimer = window.setTimeout(() => {
    if (letterDom.intro) {
      letterDom.intro.classList.add("is-fading");
    }
  }, 520);

  const revealTimer = window.setTimeout(() => {
    if (letterDom.intro) {
      letterDom.intro.hidden = true;
      letterDom.intro.classList.remove("is-fading");
    }
    if (letterDom.view) {
      letterDom.view.hidden = false;
    }
    startLetterReveal();
  }, 980);

  letterState.revealTimers.push(fadeTimer, revealTimer);
}

/**
 * Clears all pending letter reveal timers cleanly.
 */
function clearLetterTimers() {
  letterState.revealTimers.forEach((id) => window.clearTimeout(id));
  letterState.revealTimers = [];
}

/**
 * Populates letter paragraphs safely with textContent and reveals them sequentially.
 */
function startLetterReveal() {
  if (!letterDom.body || letterState.isRevealing) return;

  clearLetterTimers();
  letterState.isRevealing = true;
  letterState.isFullyRevealed = false;

  letterDom.body.innerHTML = "";
  if (letterDom.closing) {
    letterDom.closing.textContent = MIDNIGHT_LETTER.closing;
    letterDom.closing.hidden = true;
  }
  if (letterDom.actions) letterDom.actions.hidden = true;
  if (letterDom.footer) letterDom.footer.hidden = true;
  if (letterDom.skipBtn) letterDom.skipBtn.hidden = false;

  const paragraphEls = MIDNIGHT_LETTER.paragraphs.map((text) => {
    const p = document.createElement("p");
    p.className = "letter-paragraph";
    p.textContent = text;
    letterDom.body.appendChild(p);
    return p;
  });

  const prefersReduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReduced) {
    finishLetterReveal(paragraphEls);
    return;
  }

  const stepDelay = 900;
  paragraphEls.forEach((p, index) => {
    const timer = window.setTimeout(() => {
      p.classList.add("is-visible");
    }, 120 + index * stepDelay);
    letterState.revealTimers.push(timer);
  });

  const completeTimer = window.setTimeout(() => {
    finishLetterReveal(paragraphEls);
  }, 120 + paragraphEls.length * stepDelay + 150);

  letterState.revealTimers.push(completeTimer);
}

/**
 * Immediately completes the letter reveal and displays closing + actions.
 *
 * @param {HTMLElement[]} [paragraphEls]
 */
function finishLetterReveal(paragraphEls) {
  clearLetterTimers();
  letterState.isRevealing = false;
  letterState.isFullyRevealed = true;

  const targets =
    paragraphEls ||
    Array.from(letterDom.body.querySelectorAll(".letter-paragraph"));
  targets.forEach((p) => p.classList.add("is-visible"));

  if (letterDom.skipBtn) letterDom.skipBtn.hidden = true;
  if (letterDom.closing) letterDom.closing.hidden = false;
  if (letterDom.actions) letterDom.actions.hidden = false;
  if (letterDom.footer) letterDom.footer.hidden = false;
}

/**
 * Resets the entire multi-stage experience cleanly back to Stage 1
 * without duplicating event listeners or audio elements.
 */
function resetExperienceToStage1() {
  clearLetterTimers();
  cleanupCakeAudio();
  pauseMemoryAudio();

  // Reset Stage 1 Lockscreen
  state.enteredCode = "";
  state.isValidating = false;
  state.isUnlocked = false;
  clearFeedbackState();
  if (dom.lockCard) dom.lockCard.classList.remove("is-unlocked");
  updatePasscodeUI();

  // Reset Stage 4 Cake
  cakeAudioState.candlesExtinguished = false;
  if (cakeDom.cake) cakeDom.cake.classList.remove("is-extinguished");
  if (cakeDom.container) cakeDom.container.classList.remove("is-celebrating");
  if (cakeDom.controls) cakeDom.controls.hidden = false;
  if (cakeDom.wishCelebration) cakeDom.wishCelebration.hidden = true;
  if (cakeDom.enableMicBtn) {
    cakeDom.enableMicBtn.disabled = false;
    cakeDom.enableMicBtn.textContent = "Enable microphone";
  }
  setMicStatus("");

  // Reset Stage 5 Envelope & Letter
  letterState.isOpened = false;
  letterState.isRevealing = false;
  letterState.isFullyRevealed = false;
  if (letterDom.openBtn) letterDom.openBtn.disabled = false;
  if (letterDom.envelope) letterDom.envelope.classList.remove("is-opening");
  if (letterDom.intro) {
    letterDom.intro.hidden = false;
    letterDom.intro.classList.remove("is-fading");
  }
  if (letterDom.view) letterDom.view.hidden = true;

  document.title = "Private Experience";
  navigateToStage(1);
}

if (letterDom.openBtn) {
  letterDom.openBtn.addEventListener("click", openMidnightEnvelope);
}

if (letterDom.skipBtn) {
  letterDom.skipBtn.addEventListener("click", () => {
    finishLetterReveal();
  });
}

if (letterDom.readAgainBtn) {
  letterDom.readAgainBtn.addEventListener("click", () => {
    letterState.isRevealing = false;
    startLetterReveal();
  });
}

if (letterDom.musicBtn && memoryDom.audio) {
  letterDom.musicBtn.addEventListener("click", async () => {
    if (audioUnavailable || memoryDom.audio.error) {
      syncLetterMusicButton();
      return;
    }

    if (memoryDom.audio.paused) {
      try {
        await memoryDom.audio.play();
        setMusicPlayerState(true, "Playing");
      } catch (_err) {
        audioUnavailable = true;
        setMusicPlayerState(false, "Audio unavailable");
      }
    } else {
      memoryDom.audio.pause();
      setMusicPlayerState(false, "Paused");
    }

    syncLetterMusicButton();
  });
}

if (letterDom.replayBtn) {
  letterDom.replayBtn.addEventListener("click", resetExperienceToStage1);
}
