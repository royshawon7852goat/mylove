/**
 * HEART UNLOCK PROPOSAL - INTERACTIVE SCRIPT
 * Glassmorphism Romantic Single-Page Web Experience
 */

document.addEventListener('DOMContentLoaded', () => {
  // =========================================================
  // APPLICATION STATE & CONFIGURATION
  // =========================================================
  const state = {
    currentStage: 'stage-lock',
    activeCardIndex: 0,
    isSoundPlaying: false,
    partnerName: 'My Love',
    secretPassword: 'forever',
    secretHint: 'Hint: The day our story began.',
    timelineMemories: [
      'The day we met — I never imagined one conversation could become such an important memory.',
      'The first smile — It stayed in my mind longer than I expected.',
      'The realization — Somewhere between our conversations, you became special to me.'
    ],
    proposalQuestion: 'Will You Be My Girlfriend? ❤️',
    evasiveCount: 0
  };

  // Playful toasts when dodging the "MAYBE" button
  const evasiveTaunts = [
    'Nice try! 😜',
    'Are you sure? 🥺',
    'Not an option! 😉',
    'Oops, too fast for you! ✨',
    'Come on, say YES! 🥰',
    'You cannot escape my love! 🏃‍♀️💨',
    'My heart says YES only! 💖',
    'Still trying? Just click YES! 💍'
  ];

  // DOM Elements
  const stages = {
    lock: document.getElementById('stage-lock'),
    loading: document.getElementById('stage-loading'),
    timeline: document.getElementById('stage-timeline'),
    heartrain: document.getElementById('stage-heartrain'),
    proposal: document.getElementById('stage-proposal'),
    celebration: document.getElementById('stage-celebration')
  };

  // Lock Screen Elements
  const lockForm = document.getElementById('lock-form');
  const passwordInput = document.getElementById('password-input');
  const errorMessage = document.getElementById('error-message');
  const hintDisplay = document.getElementById('hint-display');
  const btnQuickHint = document.getElementById('btn-quick-hint');
  const lockTitle = document.getElementById('lock-title');

  // Loading Screen Elements
  const progressBarFill = document.getElementById('progress-bar-fill');
  const progressPercentage = document.getElementById('progress-percentage');
  const loadingStatusText = document.getElementById('loading-status-text');

  // Timeline Elements
  const memoryCards = document.querySelectorAll('.memory-card');
  const timelineDots = document.querySelectorAll('.timeline-indicators .dot');
  const btnNextMemories = document.querySelectorAll('.btn-next-memory');
  const btnFinishTimeline = document.getElementById('btn-finish-timeline');

  // Heart Rain Elements
  const heartRainContainer = document.getElementById('heart-rain-container');
  const rainLine1 = document.getElementById('rain-line-1');
  const rainLine2 = document.getElementById('rain-line-2');
  const btnProceedProposal = document.getElementById('btn-proceed-proposal');

  // Proposal Elements
  const btnYes = document.getElementById('btn-yes');
  const btnMaybe = document.getElementById('btn-maybe');
  const maybeToast = document.getElementById('maybe-toast');
  const proposalArena = document.getElementById('proposal-arena');
  const proposalQuestionText = document.getElementById('proposal-question-text');

  // Celebration Elements
  const btnReplay = document.getElementById('btn-replay');
  const btnShareCard = document.getElementById('btn-share-card');

  // Nav & Modals
  const btnSoundToggle = document.getElementById('btn-sound-toggle');
  const soundIcon = btnSoundToggle.querySelector('.sound-icon');
  const soundText = btnSoundToggle.querySelector('.sound-text');
  const btnCustomizerToggle = document.getElementById('btn-customizer-toggle');
  const customizerModal = document.getElementById('customizer-modal');
  const btnCloseModal = document.getElementById('btn-close-modal');
  const btnSaveCustom = document.getElementById('btn-save-custom');
  const btnCopyLink = document.getElementById('btn-copy-link');
  const btnResetDefaults = document.getElementById('btn-reset-defaults');
  const globalToast = document.getElementById('global-toast');

  // =========================================================
  // INITIALIZATION & CUSTOMIZATION
  // =========================================================
  loadPersonalizationFromStorageOrUrl();
  initBackgroundCanvas();
  initConfettiCanvas();

  // =========================================================
  // STAGE TRANSITIONS MANAGER
  // =========================================================
  function switchStage(nextStageId) {
    const currentEl = stages[state.currentStage.replace('stage-', '')];
    const nextEl = stages[nextStageId.replace('stage-', '')];

    if (!nextEl) return;

    // Trigger romantic audio chime on step progress
    playTone(523.25, 0.2, 'sine'); // C5 tone

    if (currentEl) {
      currentEl.style.opacity = '0';
      currentEl.style.transform = 'translateY(-15px) scale(0.96)';
      setTimeout(() => {
        currentEl.classList.remove('active');
        currentEl.style.display = 'none';

        // Prepare and activate next stage
        nextEl.style.display = 'flex';
        // Force reflow
        void nextEl.offsetWidth;
        nextEl.classList.add('active');
        nextEl.style.opacity = '1';
        nextEl.style.transform = 'translateY(0) scale(1)';

        state.currentStage = nextStageId;
        onStageEnter(nextStageId);
      }, 400);
    } else {
      nextEl.classList.add('active');
      state.currentStage = nextStageId;
      onStageEnter(nextStageId);
    }
  }

  function onStageEnter(stageId) {
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (stageId === 'stage-loading') {
      startMemoryLoadingSequence();
    } else if (stageId === 'stage-timeline') {
      showMemoryCard(0);
    } else if (stageId === 'stage-heartrain') {
      startHeartRainSequence();
    } else if (stageId === 'stage-proposal') {
      resetEvasiveButton();
    } else if (stageId === 'stage-celebration') {
      triggerCelebrationConfetti();
      playRomanticHarmony();
    }
  }

  // =========================================================
  // STAGE 1: LOCK SCREEN LOGIC
  // =========================================================
  lockForm.addEventListener('submit', (e) => {
    e.preventDefault();
    validateAndUnlock();
  });

  function validateAndUnlock() {
    const entered = passwordInput.value.trim().toLowerCase();
    const target = state.secretPassword.trim().toLowerCase();

    // Flexible romantic fallbacks if using defaults: "forever", "love", "our story", "beginning", "143", "today"
    const validMatches = [
      target,
      'forever',
      'love',
      'our story',
      'beginning',
      '143',
      'special',
      'always'
    ];

    if (entered && (validMatches.includes(entered) || (target && entered === target))) {
      errorMessage.classList.add('hidden');
      passwordInput.blur();
      showToast('Key Accepted! ❤️ Unlocking my heart...');
      playChime(true);
      setTimeout(() => {
        switchStage('stage-loading');
      }, 700);
    } else {
      showLockError();
    }
  }

  function showLockError() {
    errorMessage.classList.remove('hidden');
    // Retrigger shake animation
    errorMessage.style.animation = 'none';
    void errorMessage.offsetWidth;
    errorMessage.style.animation = 'shakeError 0.5s ease-in-out';
    playTone(220, 0.3, 'sawtooth'); // gentle low buzzer
    passwordInput.focus();
  }

  btnQuickHint.addEventListener('click', () => {
    passwordInput.value = state.secretPassword;
    showToast(`Quick Key Filled: "${state.secretPassword}" ✨ Click Unlock!`);
    passwordInput.focus();
  });

  passwordInput.addEventListener('input', () => {
    if (!errorMessage.classList.contains('hidden')) {
      errorMessage.classList.add('hidden');
    }
  });

  // =========================================================
  // STAGE 2: MEMORY LOADING SCREEN
  // =========================================================
  function startMemoryLoadingSequence() {
    let progress = 0;
    progressBarFill.style.width = '0%';
    progressPercentage.textContent = '0%';

    const statusUpdates = [
      { at: 10, text: 'Decrypting secret moments...' },
      { at: 30, text: 'Gathering starry nights & sweet smiles...' },
      { at: 55, text: 'Remembering the warmth of your laughter...' },
      { at: 78, text: 'Unlocking every precious conversation...' },
      { at: 92, text: 'Preparing something from the bottom of my heart...' },
      { at: 100, text: 'Memories Ready! ❤️' }
    ];

    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 4) + 2;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
      }

      progressBarFill.style.width = `${progress}%`;
      progressPercentage.textContent = `${progress}%`;

      const match = statusUpdates.slice().reverse().find(s => progress >= s.at);
      if (match) {
        loadingStatusText.textContent = match.text;
      }

      if (progress === 100) {
        setTimeout(() => {
          switchStage('stage-timeline');
        }, 900);
      }
    }, 80);
  }

  // =========================================================
  // STAGE 3: MEMORY TIMELINE
  // =========================================================
  function showMemoryCard(index) {
    state.activeCardIndex = index;
    memoryCards.forEach((card, idx) => {
      if (idx === index) {
        card.classList.add('active');
      } else {
        card.classList.remove('active');
      }
    });

    timelineDots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === index);
    });
  }

  btnNextMemories.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetIndex = parseInt(btn.getAttribute('data-target'), 10);
      if (!isNaN(targetIndex) && targetIndex < memoryCards.length) {
        showMemoryCard(targetIndex);
      }
    });
  });

  timelineDots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const index = parseInt(dot.getAttribute('data-index'), 10);
      if (!isNaN(index)) {
        showMemoryCard(index);
      }
    });
  });

  btnFinishTimeline.addEventListener('click', () => {
    switchStage('stage-heartrain');
  });

  // =========================================================
  // STAGE 4: HEART RAIN SECTION
  // =========================================================
  let heartRainInterval = null;

  function startHeartRainSequence() {
    // Clear any previous interval
    if (heartRainInterval) clearInterval(heartRainInterval);
    heartRainContainer.innerHTML = '';

    // Spawn floating rain hearts
    heartRainInterval = setInterval(createFloatingRainHeart, 180);

    // Initial batch
    for (let i = 0; i < 15; i++) {
      createFloatingRainHeart(true);
    }

    // Emotional text timeline
    rainLine1.style.opacity = '1';
    rainLine2.classList.add('hidden');
    btnProceedProposal.classList.add('hidden');

    setTimeout(() => {
      rainLine2.classList.remove('hidden');
      rainLine2.style.opacity = '0';
      void rainLine2.offsetWidth;
      rainLine2.style.opacity = '1';
    }, 2200);

    setTimeout(() => {
      btnProceedProposal.classList.remove('hidden');
      btnProceedProposal.style.opacity = '0';
      void btnProceedProposal.offsetWidth;
      btnProceedProposal.style.opacity = '1';
    }, 4200);
  }

  function createFloatingRainHeart(isInstant = false) {
    if (state.currentStage !== 'stage-heartrain') return;

    const heart = document.createElement('div');
    heart.classList.add('floating-rain-heart');

    const emojis = ['❤️', '💖', '💕', '💗', '💓', '✨', '🌸', '💫'];
    heart.textContent = emojis[Math.floor(Math.random() * emojis.length)];

    const startX = Math.random() * 96 + 2; // vw
    const size = Math.random() * 1.5 + 0.9; // rem
    const duration = Math.random() * 4 + 3.5; // seconds
    const delay = isInstant ? -(Math.random() * duration) : 0;

    heart.style.left = `${startX}vw`;
    heart.style.fontSize = `${size}rem`;
    heart.style.animationDuration = `${duration}s`;
    heart.style.animationDelay = `${delay}s`;
    heart.style.filter = `drop-shadow(0 0 10px rgba(255, 75, 139, ${Math.random() * 0.7 + 0.3}))`;

    heartRainContainer.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, (duration + 1) * 1000);
  }

  btnProceedProposal.addEventListener('click', () => {
    if (heartRainInterval) clearInterval(heartRainInterval);
    switchStage('stage-proposal');
  });

  // =========================================================
  // STAGE 5: PROPOSAL & EVASIVE BUTTON ENGINE
  // =========================================================
  function resetEvasiveButton() {
    state.evasiveCount = 0;
    btnMaybe.style.transform = 'translate(0, 0)';
    btnMaybe.style.position = 'relative';
    btnMaybe.style.left = 'auto';
    btnMaybe.style.top = 'auto';
    maybeToast.classList.add('hidden');
  }

  function dodgeMaybeButton(e) {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }

    state.evasiveCount++;

    // Show rotating playful tooltip toast
    const taunt = evasiveTaunts[Math.floor(Math.random() * evasiveTaunts.length)];
    maybeToast.textContent = taunt;
    maybeToast.classList.remove('hidden');

    // Get arena boundaries
    const arenaRect = proposalArena.getBoundingClientRect();
    const btnRect = btnMaybe.getBoundingClientRect();

    // Random safe offsets within the arena
    const maxOffsetX = (arenaRect.width / 2) - (btnRect.width / 2) - 10;
    const maxOffsetY = 45;

    const randomX = (Math.random() * 2 - 1) * maxOffsetX;
    const randomY = (Math.random() * 2 - 1) * maxOffsetY;

    // Small scale bounce effect
    btnMaybe.style.transform = `translate(${randomX}px, ${randomY}px) scale(0.92)`;
    playTone(400 + Math.random() * 300, 0.1, 'triangle');

    // Reset scale shortly after
    setTimeout(() => {
      btnMaybe.style.transform = `translate(${randomX}px, ${randomY}px) scale(1)`;
    }, 150);
  }

  // Bind desktop & mobile touch evasion events
  ['mouseenter', 'pointerenter', 'touchstart', 'pointerdown'].forEach((evt) => {
    btnMaybe.addEventListener(evt, dodgeMaybeButton, { passive: false });
  });

  btnMaybe.addEventListener('click', (e) => {
    dodgeMaybeButton(e);
  });

  // YES Button Trigger
  btnYes.addEventListener('click', () => {
    switchStage('stage-celebration');
  });

  // =========================================================
  // STAGE 6: CELEBRATION & CONFETTI ENGINE
  // =========================================================
  let confettiParticles = [];
  let confettiAnimationId = null;

  function initConfettiCanvas() {
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    window.addEventListener('resize', resize);
    resize();
  }

  function triggerCelebrationConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    confettiParticles = [];

    const colors = ['#ff4b8b', '#f43f5e', '#a855f7', '#fbbf24', '#ffffff', '#ec4899', '#c084fc'];
    const heartChars = ['❤️', '💖', '💕', '✨', '💍', '🌟'];

    // Spawn 160 confetti & heart burst particles
    for (let i = 0; i < 180; i++) {
      const isHeart = Math.random() > 0.45;
      confettiParticles.push({
        x: canvas.width / 2 + (Math.random() * 40 - 20),
        y: canvas.height / 2 + (Math.random() * 40 - 20),
        vx: (Math.random() - 0.5) * 22,
        vy: (Math.random() - 0.7) * 24,
        size: isHeart ? Math.random() * 16 + 14 : Math.random() * 8 + 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        isHeart: isHeart,
        char: heartChars[Math.floor(Math.random() * heartChars.length)],
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 8,
        gravity: 0.35,
        drag: 0.98,
        opacity: 1
      });
    }

    if (confettiAnimationId) cancelAnimationFrame(confettiAnimationId);

    function renderConfetti() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let aliveCount = 0;

      confettiParticles.forEach((p) => {
        p.vx *= p.drag;
        p.vy = p.vy * p.drag + p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.rotationSpeed;

        if (p.y > canvas.height * 0.75) {
          p.opacity -= 0.015;
        }

        if (p.opacity > 0 && p.y < canvas.height + 50) {
          aliveCount++;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rotation * Math.PI) / 180);
          ctx.globalAlpha = Math.max(0, p.opacity);

          if (p.isHeart) {
            ctx.font = `${p.size}px serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(p.char, 0, 0);
          } else {
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 1.5);
          }

          ctx.restore();
        }
      });

      if (aliveCount > 0) {
        confettiAnimationId = requestAnimationFrame(renderConfetti);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }

    renderConfetti();
  }

  btnReplay.addEventListener('click', () => {
    switchStage('stage-lock');
    passwordInput.value = '';
  });

  btnShareCard.addEventListener('click', () => {
    generateShareLink();
  });

  // =========================================================
  // BACKGROUND AMBIENT PARTICLES CANVAS
  // =========================================================
  function initBackgroundCanvas() {
    const canvas = document.getElementById('particle-canvas');
    const ctx = canvas.getContext('2d');
    let particles = [];
    const particleCount = 45;

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      createParticles();
    }

    function createParticles() {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          radius: Math.random() * 2 + 0.8,
          color: Math.random() > 0.4 ? 'rgba(255, 75, 139,' : 'rgba(192, 132, 252,',
          alpha: Math.random() * 0.5 + 0.2,
          speedX: (Math.random() - 0.5) * 0.4,
          speedY: -(Math.random() * 0.5 + 0.2),
          pulseSpeed: Math.random() * 0.02 + 0.01
        });
      }
    }

    function render() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;
        p.alpha += Math.sin(Date.now() * p.pulseSpeed) * 0.005;

        // Wrap around screen
        if (p.y < -10) p.y = canvas.height + 10;
        if (p.x < -10) p.x = canvas.width + 10;
        if (p.x > canvas.width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${Math.max(0.1, Math.min(0.8, p.alpha))})`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#ff4b8b';
        ctx.fill();
      });

      requestAnimationFrame(render);
    }

    window.addEventListener('resize', resize);
    resize();
    render();

    // Mouse / Touch sparkle trail
    window.addEventListener('pointermove', (e) => {
      if (Math.random() > 0.6) {
        particles.push({
          x: e.clientX,
          y: e.clientY,
          radius: Math.random() * 2.5 + 1.2,
          color: 'rgba(255, 255, 255,',
          alpha: 0.9,
          speedX: (Math.random() - 0.5) * 1.5,
          speedY: (Math.random() - 0.5) * 1.5,
          pulseSpeed: 0.05
        });

        if (particles.length > 70) {
          particles.shift();
        }
      }
    });
  }

  // =========================================================
  // ROMANTIC WEB AUDIO SYNTHESIZER (No external mp3 required!)
  // =========================================================
  let audioCtx = null;
  let melodyInterval = null;

  function initAudioContext() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContext();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  function playTone(freq, duration = 0.3, type = 'sine', gainVal = 0.15) {
    try {
      initAudioContext();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

      gain.gain.setValueAtTime(gainVal, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (err) {
      // Audio context policy fallback
    }
  }

  function playChime(isSuccess = true) {
    if (isSuccess) {
      setTimeout(() => playTone(523.25, 0.3, 'sine', 0.18), 0);   // C5
      setTimeout(() => playTone(659.25, 0.3, 'sine', 0.18), 120); // E5
      setTimeout(() => playTone(783.99, 0.4, 'sine', 0.2), 240);  // G5
      setTimeout(() => playTone(1046.50, 0.6, 'sine', 0.22), 360); // C6
    }
  }

  function playRomanticHarmony() {
    // Ethereal music box chord progression
    const chords = [
      [261.63, 329.63, 392.00, 523.25], // C Major
      [220.00, 261.63, 329.63, 440.00], // A Minor
      [174.61, 220.00, 261.63, 349.23], // F Major
      [196.00, 246.94, 293.66, 392.00]  // G Major
    ];

    chords.forEach((chord, chordIdx) => {
      chord.forEach((note, noteIdx) => {
        setTimeout(() => {
          playTone(note, 1.2, 'sine', 0.08);
        }, chordIdx * 900 + noteIdx * 160);
      });
    });
  }

  function toggleBackgroundMelody() {
    initAudioContext();
    state.isSoundPlaying = !state.isSoundPlaying;

    if (state.isSoundPlaying) {
      soundIcon.classList.add('playing');
      soundText.textContent = 'Music: On';
      showToast('Romantic Melody: Playing 🎵');

      // Continuous gentle music box arpeggio
      const melodyNotes = [
        329.63, 392.00, 523.25, 659.25, 523.25, 392.00,
        293.66, 369.99, 440.00, 587.33, 440.00, 369.99,
        261.63, 329.63, 392.00, 523.25, 392.00, 329.63,
        246.94, 293.66, 369.99, 493.88, 369.99, 293.66
      ];
      let noteIndex = 0;

      melodyInterval = setInterval(() => {
        playTone(melodyNotes[noteIndex], 0.6, 'sine', 0.07);
        noteIndex = (noteIndex + 1) % melodyNotes.length;
      }, 340);
    } else {
      soundIcon.classList.remove('playing');
      soundText.textContent = 'Music: Off';
      if (melodyInterval) clearInterval(melodyInterval);
      showToast('Romantic Melody: Muted 🔇');
    }
  }

  btnSoundToggle.addEventListener('click', toggleBackgroundMelody);

  // =========================================================
  // PERSONALIZATION MODAL & STORAGE
  // =========================================================
  function loadPersonalizationFromStorageOrUrl() {
    // Check URL parameters / hash
    const hash = window.location.hash.substring(1);
    const params = new URLSearchParams(hash || window.location.search);

    const partnerName = params.get('name') || localStorage.getItem('prop_partner_name');
    const customPass = params.get('key') || localStorage.getItem('prop_password');
    const customHint = params.get('hint') || localStorage.getItem('prop_hint');
    const mem1 = params.get('m1') || localStorage.getItem('prop_mem1');
    const mem2 = params.get('m2') || localStorage.getItem('prop_mem2');
    const mem3 = params.get('m3') || localStorage.getItem('prop_mem3');
    const proposalQ = params.get('q') || localStorage.getItem('prop_question');

    if (partnerName) state.partnerName = partnerName;
    if (customPass) state.secretPassword = customPass;
    if (customHint) state.secretHint = customHint;
    if (mem1) state.timelineMemories[0] = mem1;
    if (mem2) state.timelineMemories[1] = mem2;
    if (mem3) state.timelineMemories[2] = mem3;
    if (proposalQ) state.proposalQuestion = proposalQ;

    applyStateToUI();
  }

  function applyStateToUI() {
    if (state.partnerName && state.partnerName !== 'My Love') {
      lockTitle.textContent = `A Secret Message For ${state.partnerName} ❤️`;
    } else {
      lockTitle.textContent = 'A Secret Message For You ❤️';
    }

    hintDisplay.innerHTML = `<span class="sparkle">✨</span> ${state.secretHint}`;
    document.getElementById('memory-text-1').textContent = state.timelineMemories[0];
    document.getElementById('memory-text-2').textContent = state.timelineMemories[1];
    document.getElementById('memory-text-3').textContent = state.timelineMemories[2];
    proposalQuestionText.textContent = state.proposalQuestion;

    // Fill modal form inputs
    document.getElementById('custom-partner-name').value = state.partnerName;
    document.getElementById('custom-password').value = state.secretPassword;
    document.getElementById('custom-hint').value = state.secretHint;
    document.getElementById('custom-mem1').value = state.timelineMemories[0];
    document.getElementById('custom-mem2').value = state.timelineMemories[1];
    document.getElementById('custom-mem3').value = state.timelineMemories[2];
    document.getElementById('custom-proposal-q').value = state.proposalQuestion;
  }

  btnCustomizerToggle.addEventListener('click', () => {
    customizerModal.classList.remove('hidden');
  });

  btnCloseModal.addEventListener('click', () => {
    customizerModal.classList.add('hidden');
  });

  customizerModal.addEventListener('click', (e) => {
    if (e.target === customizerModal) {
      customizerModal.classList.add('hidden');
    }
  });

  btnSaveCustom.addEventListener('click', () => {
    state.partnerName = document.getElementById('custom-partner-name').value.trim() || 'My Love';
    state.secretPassword = document.getElementById('custom-password').value.trim() || 'forever';
    state.secretHint = document.getElementById('custom-hint').value.trim() || 'Hint: The day our story began.';
    state.timelineMemories[0] = document.getElementById('custom-mem1').value.trim() || state.timelineMemories[0];
    state.timelineMemories[1] = document.getElementById('custom-mem2').value.trim() || state.timelineMemories[1];
    state.timelineMemories[2] = document.getElementById('custom-mem3').value.trim() || state.timelineMemories[2];
    state.proposalQuestion = document.getElementById('custom-proposal-q').value.trim() || 'Will You Be My Girlfriend? ❤️';

    localStorage.setItem('prop_partner_name', state.partnerName);
    localStorage.setItem('prop_password', state.secretPassword);
    localStorage.setItem('prop_hint', state.secretHint);
    localStorage.setItem('prop_mem1', state.timelineMemories[0]);
    localStorage.setItem('prop_mem2', state.timelineMemories[1]);
    localStorage.setItem('prop_mem3', state.timelineMemories[2]);
    localStorage.setItem('prop_question', state.proposalQuestion);

    applyStateToUI();
    customizerModal.classList.add('hidden');
    showToast('Personalization Saved Successfully! ✨');
  });

  btnResetDefaults.addEventListener('click', () => {
    localStorage.clear();
    state.partnerName = 'My Love';
    state.secretPassword = 'forever';
    state.secretHint = 'Hint: The day our story began.';
    state.timelineMemories = [
      'The day we met — I never imagined one conversation could become such an important memory.',
      'The first smile — It stayed in my mind longer than I expected.',
      'The realization — Somewhere between our conversations, you became special to me.'
    ];
    state.proposalQuestion = 'Will You Be My Girlfriend? ❤️';

    applyStateToUI();
    showToast('Reset to Default Story Settings ❤️');
  });

  function generateShareLink() {
    const params = new URLSearchParams();
    if (state.partnerName) params.set('name', state.partnerName);
    if (state.secretPassword) params.set('key', state.secretPassword);
    if (state.secretHint) params.set('hint', state.secretHint);
    if (state.timelineMemories[0]) params.set('m1', state.timelineMemories[0]);
    if (state.timelineMemories[1]) params.set('m2', state.timelineMemories[1]);
    if (state.timelineMemories[2]) params.set('m3', state.timelineMemories[2]);
    if (state.proposalQuestion) params.set('q', state.proposalQuestion);

    const shareUrl = `${window.location.origin}${window.location.pathname}#${params.toString()}`;

    navigator.clipboard.writeText(shareUrl).then(() => {
      showToast('Shareable Link Copied to Clipboard! 🔗💌');
    }).catch(() => {
      prompt('Copy your customized proposal link:', shareUrl);
    });
  }

  btnCopyLink.addEventListener('click', generateShareLink);

  // =========================================================
  // TOAST SYSTEM
  // =========================================================
  let toastTimer = null;
  function showToast(msg) {
    if (toastTimer) clearTimeout(toastTimer);
    globalToast.textContent = msg;
    globalToast.classList.remove('hidden');

    toastTimer = setTimeout(() => {
      globalToast.classList.add('hidden');
    }, 3200);
  }
});
