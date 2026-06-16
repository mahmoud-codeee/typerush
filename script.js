'use strict';

// ─── Paragraphs ───────────────────────────────────────────────────────────────
const PARAGRAPHS = [
  "The best way to get started is to quit talking and begin doing. Focus on the process and trust that results will follow naturally over time.",
  "Writing clean code is not about being perfect. It is about writing code that communicates clearly and can be understood by anyone who reads it.",
  "Every great developer you know got there by solving problems they were not comfortable with. Growth happens at the edge of your comfort zone.",
  "A user interface is like a joke. If you have to explain it, it is not that good. Design should be intuitive and guide users naturally.",
  "The function of good software is to make the complex appear simple. The best tools feel invisible because they work exactly as expected.",
  "Programs must be written for people to read, and only incidentally for machines to execute. Code is communication first and instruction second.",
  "Simplicity is the ultimate sophistication. In software, the best solutions are often the ones that do the most with the fewest moving parts.",
  "One of the most important skills in programming is knowing when not to write code. Deleting code is often more valuable than adding it.",
  "The web is for everyone and collectively we all hold the power to shape it and keep it an open and accessible space for all people worldwide.",
  "Good design is not just what looks nice. It is what solves a real problem in the simplest and most elegant way possible for the user."
];

const DURATION = 60; // seconds

// ─── State ────────────────────────────────────────────────────────────────────
let state = 'idle'; // 'idle' | 'countdown' | 'active' | 'finished'
let paragraph = '';
let currentIndex = 0;
let correctCount = 0;
let incorrectCount = 0;
let timerInterval = null;
let timeLeft = DURATION;
let startTime = null;
let highScore = parseInt(localStorage.getItem('typerush_hs') || '0', 10);

// ─── DOM refs ────────────────────────────────────────────────────────────────
const paragraphEl     = document.getElementById('paragraph');
const hiddenInput     = document.getElementById('hiddenInput');
const overlay         = document.getElementById('overlay');
const overlayTitle    = document.getElementById('overlayTitle');
const overlayCountdown= document.getElementById('overlayCountdown');
const overlaySub      = document.getElementById('overlaySub');
const wpmDisplay      = document.getElementById('wpmDisplay');
const accuracyDisplay = document.getElementById('accuracyDisplay');
const timerDisplay    = document.getElementById('timerDisplay');
const timerCard       = document.getElementById('timerCard');
const highScoreEl     = document.getElementById('highScore');
const resultsScreen   = document.getElementById('resultsScreen');
const typingArea      = document.getElementById('typingArea');

// ─── Init ────────────────────────────────────────────────────────────────────
function init() {
  paragraph = PARAGRAPHS[Math.floor(Math.random() * PARAGRAPHS.length)];
  currentIndex = 0;
  correctCount = 0;
  incorrectCount = 0;
  timeLeft = DURATION;
  startTime = null;
  state = 'idle';

  clearInterval(timerInterval);
  timerInterval = null;

  renderParagraph();
  updateStatsDisplay();
  showIdleOverlay();
  hideResults();
  updateHighScoreDisplay();
  typingArea.classList.remove('active');
  timerCard.classList.remove('warn', 'danger');
  hiddenInput.value = '';
}

// ─── Render ───────────────────────────────────────────────────────────────────
function renderParagraph() {
  paragraphEl.innerHTML = paragraph
    .split('')
    .map((char, i) =>
      `<span id="c${i}">${char === ' ' ? '&nbsp;' : char}</span>`
    )
    .join('');
  markCursor();
}

function markCursor() {
  // Remove previous cursor
  document.querySelectorAll('#paragraph span.cursor')
    .forEach(s => s.classList.remove('cursor'));

  const next = document.getElementById(`c${currentIndex}`);
  if (next) next.classList.add('cursor');
}

// ─── Overlay helpers ──────────────────────────────────────────────────────────
function showIdleOverlay() {
  overlay.classList.remove('hidden');
  overlayCountdown.textContent = '';
  overlayTitle.textContent = 'Press any key to start';
  overlaySub.style.display = 'block';
}

function hideOverlay() {
  overlay.classList.add('hidden');
}

function hideResults() {
  resultsScreen.classList.remove('visible');
}

function updateHighScoreDisplay() {
  highScoreEl.textContent = highScore > 0 ? `${highScore} WPM` : '—';
}

// ─── Game flow ────────────────────────────────────────────────────────────────
function startCountdown() {
  if (state !== 'idle') return;
  state = 'countdown';

  let count = 3;
  overlayTitle.textContent = 'Get ready...';
  overlaySub.style.display = 'none';
  overlayCountdown.textContent = count;

  const tick = setInterval(() => {
    count--;
    if (count > 0) {
      overlayCountdown.textContent = count;
    } else {
      clearInterval(tick);
      overlayCountdown.textContent = '';
      startGame();
    }
  }, 700);
}

function startGame() {
  state = 'active';
  startTime = Date.now();

  hideOverlay();
  typingArea.classList.add('active');
  hiddenInput.focus();

  timerInterval = setInterval(() => {
    const elapsed = Math.floor((Date.now() - startTime) / 1000);
    timeLeft = Math.max(0, DURATION - elapsed);

    timerDisplay.textContent = timeLeft;
    updateWPMDisplay();

    timerCard.classList.remove('warn', 'danger');
    if (timeLeft <= 10)      timerCard.classList.add('danger');
    else if (timeLeft <= 20) timerCard.classList.add('warn');

    if (timeLeft === 0) endGame();
  }, 200);
}

function endGame() {
  clearInterval(timerInterval);
  state = 'finished';
  typingArea.classList.remove('active');

  const wpm      = calcWPM();
  const accuracy = calcAccuracy();
  const isRecord = wpm > highScore;

  if (isRecord && wpm > 0) {
    highScore = wpm;
    localStorage.setItem('typerush_hs', highScore);
    updateHighScoreDisplay();
  }

  showResults(wpm, accuracy, isRecord);
}

function restart() {
  init();
}

// ─── Typing logic ─────────────────────────────────────────────────────────────
function handleKeydown(e) {
  // Tab = restart (from anywhere)
  if (e.key === 'Tab') { e.preventDefault(); restart(); return; }

  if (state !== 'active') return;

  // Backspace
  if (e.key === 'Backspace') {
    if (currentIndex > 0) {
      currentIndex--;
      const span = document.getElementById(`c${currentIndex}`);
      if (span.classList.contains('correct'))   correctCount--;
      if (span.classList.contains('incorrect')) incorrectCount--;
      span.classList.remove('correct', 'incorrect');
      markCursor();
      updateStatsDisplay();
    }
    return;
  }

  // Ignore non-printable / modifier combos
  if (e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey) return;
  if (currentIndex >= paragraph.length) return;

  const expected = paragraph[currentIndex];
  const span = document.getElementById(`c${currentIndex}`);

  if (e.key === expected) {
    span.classList.add('correct');
    correctCount++;
  } else {
    span.classList.add('incorrect');
    incorrectCount++;
  }

  span.classList.remove('cursor');
  currentIndex++;
  markCursor();
  updateStatsDisplay();

  // Auto-finish when paragraph complete
  if (currentIndex >= paragraph.length) endGame();
}

// ─── Stats ────────────────────────────────────────────────────────────────────
function calcWPM() {
  if (!startTime) return 0;
  const minutes = (Date.now() - startTime) / 60000;
  if (minutes === 0) return 0;
  return Math.round((correctCount / 5) / minutes);
}

function calcAccuracy() {
  const total = correctCount + incorrectCount;
  if (total === 0) return 100;
  return Math.round((correctCount / total) * 100);
}

function updateWPMDisplay() {
  wpmDisplay.textContent = calcWPM();
}

function updateStatsDisplay() {
  wpmDisplay.textContent      = calcWPM();
  accuracyDisplay.textContent = calcAccuracy() + '%';
  timerDisplay.textContent    = timeLeft;
}

// ─── Results ─────────────────────────────────────────────────────────────────
function showResults(wpm, accuracy, isRecord) {
  document.getElementById('finalWpm').textContent      = wpm;
  document.getElementById('finalAccuracy').textContent = accuracy + '%';
  document.getElementById('finalCorrect').textContent  = correctCount;
  document.getElementById('finalMistakes').textContent = incorrectCount;

  const badge = document.getElementById('newRecordBadge');
  badge.classList.toggle('hidden', !isRecord);

  resultsScreen.classList.add('visible');
}

// ─── Event listeners ─────────────────────────────────────────────────────────
hiddenInput.addEventListener('keydown', handleKeydown);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Tab') { e.preventDefault(); restart(); return; }

  if (state === 'idle' && e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
    startCountdown();
    hiddenInput.focus();
  }
});

document.getElementById('typingArea').addEventListener('click', () => {
  if (state === 'active') hiddenInput.focus();
  else if (state === 'idle') { startCountdown(); hiddenInput.focus(); }
});

// ─── Boot ────────────────────────────────────────────────────────────────────
init();
