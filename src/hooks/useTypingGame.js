import { useReducer, useEffect, useRef, useState, useCallback } from 'react';
import { PARAGRAPHS } from '../data/paragraphs';
import { playCorrect, playError, playFinish } from '../utils/sounds';

// ─── Pure helpers ─────────────────────────────────────────────────────────────
const getRandom = arr => arr[Math.floor(Math.random() * arr.length)];

const calcWPM = (correctCount, startTime) => {
  if (!startTime || correctCount === 0) return 0;
  const minutes = (Date.now() - startTime) / 60000;
  return minutes < 0.001 ? 0 : Math.round((correctCount / 5) / minutes);
};

const calcAccuracy = (correct, incorrect) => {
  const total = correct + incorrect;
  return total === 0 ? 100 : Math.round((correct / total) * 100);
};

const makeChars = paragraph =>
  paragraph.split('').map(char => ({ char, status: 'pending' }));

// ─── Initial state factory ─────────────────────────────────────────────────────
const makeInitialState = (duration = 60) => {
  const paragraph = getRandom(PARAGRAPHS);
  return {
    phase:        'idle',
    paragraph,
    chars:        makeChars(paragraph),
    index:        0,
    timeLeft:     duration,
    correctCount: 0,
    incorrectCount: 0,
    wpm:          0,
    accuracy:     100,
  };
};

// ─── Reducer ──────────────────────────────────────────────────────────────────
function reducer(state, action) {
  switch (action.type) {

    case 'RESET':
      return makeInitialState(action.duration);

    case 'SET_PHASE':
      return { ...state, phase: action.phase };

    case 'TICK': {
      const phase = action.timeLeft === 0 ? 'finished' : state.phase;
      return {
        ...state,
        timeLeft: action.timeLeft,
        wpm:      calcWPM(state.correctCount, action.startTime),
        phase,
      };
    }

    case 'TYPE': {
      if (state.index >= state.paragraph.length) return state;

      const isCorrect      = action.key === state.paragraph[state.index];
      const newChars       = [...state.chars];
      newChars[state.index] = { ...newChars[state.index], status: isCorrect ? 'correct' : 'incorrect' };

      const correctCount   = isCorrect ? state.correctCount + 1   : state.correctCount;
      const incorrectCount = isCorrect ? state.incorrectCount      : state.incorrectCount + 1;
      const nextIndex      = state.index + 1;
      const finished       = nextIndex >= state.paragraph.length;

      return {
        ...state,
        chars: newChars,
        index: nextIndex,
        correctCount,
        incorrectCount,
        accuracy: calcAccuracy(correctCount, incorrectCount),
        wpm:      calcWPM(correctCount, action.startTime),
        phase:    finished ? 'finished' : state.phase,
      };
    }

    case 'BACKSPACE': {
      if (state.index === 0) return state;
      const prevIndex  = state.index - 1;
      const prev       = state.chars[prevIndex];
      const newChars   = [...state.chars];
      newChars[prevIndex] = { ...prev, status: 'pending' };

      const correctCount   = prev.status === 'correct'   ? state.correctCount - 1   : state.correctCount;
      const incorrectCount = prev.status === 'incorrect' ? state.incorrectCount - 1 : state.incorrectCount;

      return {
        ...state,
        chars: newChars,
        index: prevIndex,
        correctCount,
        incorrectCount,
        accuracy: calcAccuracy(correctCount, incorrectCount),
      };
    }

    default:
      return state;
  }
}

// ─── Hook ─────────────────────────────────────────────────────────────────────
export function useTypingGame() {
  const [duration, setDurationState] = useState(60);
  const [muted,    setMuted]         = useState(false);
  const [state,    dispatch]         = useReducer(reducer, null, () => makeInitialState(60));
  const [countdownNum, setCountdownNum] = useState(null);

  // Refs — safe to read inside intervals/callbacks without stale closure issues
  const startTimeRef  = useRef(null);
  const timerRef      = useRef(null);
  const countdownRef  = useRef(null);
  const inputRef      = useRef(null);
  const durationRef   = useRef(60);   // mirrors `duration` state for use in intervals
  const mutedRef      = useRef(false); // mirrors `muted` state

  // Keep refs in sync with state
  useEffect(() => { durationRef.current = duration; }, [duration]);
  useEffect(() => { mutedRef.current    = muted;    }, [muted]);

  // Play finish sound when game ends
  useEffect(() => {
    if (state.phase === 'finished') {
      clearInterval(timerRef.current);
      if (!mutedRef.current) playFinish();
    }
  }, [state.phase]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      clearInterval(timerRef.current);
      clearInterval(countdownRef.current);
    };
  }, []);

  /** Change the time mode — only allowed when idle */
  const setDuration = useCallback((d) => {
    setDurationState(d);
    durationRef.current = d;
    // Reset the game so timeLeft reflects the new duration
    clearInterval(timerRef.current);
    clearInterval(countdownRef.current);
    startTimeRef.current = null;
    setCountdownNum(null);
    dispatch({ type: 'RESET', duration: d });
  }, []);

  const toggleMute = useCallback(() => setMuted(m => !m), []);

  /** Launch the main countdown timer */
  const launchTimer = useCallback(() => {
    dispatch({ type: 'SET_PHASE', phase: 'active' });
    startTimeRef.current = Date.now();
    inputRef.current?.focus();

    timerRef.current = setInterval(() => {
      const elapsed   = Math.floor((Date.now() - startTimeRef.current) / 1000);
      const remaining = Math.max(0, durationRef.current - elapsed);
      dispatch({ type: 'TICK', timeLeft: remaining, startTime: startTimeRef.current });
    }, 200);
  }, []);

  /** 3-2-1 countdown before game starts */
  const startCountdown = useCallback(() => {
    if (state.phase !== 'idle') return;
    dispatch({ type: 'SET_PHASE', phase: 'countdown' });

    let count = 3;
    setCountdownNum(count);

    countdownRef.current = setInterval(() => {
      count--;
      if (count > 0) {
        setCountdownNum(count);
      } else {
        clearInterval(countdownRef.current);
        setCountdownNum(null);
        launchTimer();
      }
    }, 700);
  }, [state.phase, launchTimer]);

  /** Full reset — pick new paragraph, restore selected duration */
  const reset = useCallback(() => {
    clearInterval(timerRef.current);
    clearInterval(countdownRef.current);
    startTimeRef.current = null;
    setCountdownNum(null);
    dispatch({ type: 'RESET', duration: durationRef.current });
  }, []);

  /** Global keydown handler — attached to document in App.jsx */
  const handleKeydown = useCallback((e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      reset();
      return;
    }

    if (
      state.phase === 'idle' &&
      e.key.length === 1 &&
      !e.ctrlKey && !e.metaKey && !e.altKey
    ) {
      startCountdown();
      return;
    }

    if (state.phase !== 'active') return;

    // Hidden input has focus (mobile or after clicking typing area on desktop).
    // handleInput will process the keystroke via the input event — skip here
    // to avoid dispatching the same character twice.
    if (e.target === inputRef.current) return;

    if (e.key === 'Backspace') {
      dispatch({ type: 'BACKSPACE' });
      return;
    }

    if (e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey) return;

    if (!mutedRef.current) {
      const isCorrect = e.key === state.paragraph[state.index];
      isCorrect ? playCorrect() : playError();
    }

    dispatch({ type: 'TYPE', key: e.key, startTime: startTimeRef.current });
  }, [state.phase, state.paragraph, state.index, startCountdown, reset]);

  /**
   * Mobile input handler — fires from the hidden <input>'s onInput event.
   * Mobile keyboards don't reliably fire keydown, so we read e.nativeEvent.data.
   */
  const handleInput = useCallback((e) => {
    if (state.phase !== 'active') return;

    const inputType = e.nativeEvent?.inputType;

    // Backspace on mobile
    if (inputType === 'deleteContentBackward') {
      dispatch({ type: 'BACKSPACE' });
      // Clear the input so it stays empty
      e.target.value = '';
      return;
    }

    const char = e.nativeEvent?.data;
    if (!char || char.length !== 1) return;

    if (!mutedRef.current) {
      const isCorrect = char === state.paragraph[state.index];
      isCorrect ? playCorrect() : playError();
    }

    dispatch({ type: 'TYPE', key: char, startTime: startTimeRef.current });
    // Clear the input value so it doesn't accumulate
    e.target.value = '';
  }, [state.phase, state.paragraph, state.index]);

  return {
    state,
    countdownNum,
    inputRef,
    duration,
    muted,
    startCountdown,
    reset,
    setDuration,
    toggleMute,
    handleKeydown,
    handleInput,
  };
}
