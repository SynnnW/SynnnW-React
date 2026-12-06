import { useCallback, useEffect, useRef, useState } from 'react';
import { MASCOT_EVENT, readMascotHidden, writeMascotHidden } from '../lib/leoMascot';
import { TemperMascot2D } from './CloudeeBubble';
import './leo-mascot.css';

const SLEEP_MS = 120000;
const HELLO_MS = 1600;
const BUBBLE_MS = 3200;
const THROTTLE_MS = 1000;

const PUBLIC_LINES_ID = [
  { mood: 'celebrate', text: 'Hai! Aku Pico 🌱' },
  { mood: 'happy', text: 'Lagi lihat-lihat portofolio SynnnW ya? ✨' },
  { mood: 'smug', text: 'AI-ku aktif otomatis di Quiziz & Anatomy Lab!' },
  { mood: 'annoyed', text: 'Eh, jangan dicolek mulu dong 😆' },
];

const PUBLIC_LINES_EN = [
  { mood: 'celebrate', text: 'Hi! I am Pico 🌱' },
  { mood: 'happy', text: 'Browsing SynnnW Studio works? ✨' },
  { mood: 'smug', text: 'My AI powers turn on inside Quiziz & Anatomy Lab!' },
  { mood: 'annoyed', text: 'Hey, stop poking me 😆' },
];

export default function LeoMascot({ lang = 'id' }) {
  const [hidden, setHidden] = useState(readMascotHidden);
  const [mood, setMood] = useState('happy'); // happy | idle | smug | celebrate | annoyed | sad
  const [bubbleText, setBubbleText] = useState('');
  const [bubbleOn, setBubbleOn] = useState(false);
  const [asleep, setAsleep] = useState(false);
  const pokeIdxRef = useRef(0);
  const moodRef = useRef('happy');
  const asleepRef = useRef(false);
  const sleepTimer = useRef(0);
  const helloTimer = useRef(0);
  const bubbleTimer = useRef(0);

  const changeMood = useCallback((m) => {
    moodRef.current = m;
    setMood(m);
  }, []);

  // Sync with footer toggle / other tabs
  useEffect(() => {
    const on = () => setHidden(readMascotHidden());
    window.addEventListener(MASCOT_EVENT, on);
    window.addEventListener('storage', on);
    return () => {
      window.removeEventListener(MASCOT_EVENT, on);
      window.removeEventListener('storage', on);
    };
  }, []);

  // Greeting on load, then settle to idle
  useEffect(() => {
    helloTimer.current = window.setTimeout(() => changeMood('idle'), HELLO_MS);
    return () => window.clearTimeout(helloTimer.current);
  }, [changeMood]);

  // Idle detection: go sleepy after SLEEP_MS, wake up when user moves/scrolls
  useEffect(() => {
    if (hidden) return undefined;
    let last = 0;
    const armSleep = () => {
      window.clearTimeout(sleepTimer.current);
      sleepTimer.current = window.setTimeout(() => {
        asleepRef.current = true;
        setAsleep(true);
        changeMood('sad');
      }, SLEEP_MS);
    };
    const onInput = () => {
      const now = Date.now();
      if (now - last < THROTTLE_MS) return;
      last = now;
      if (asleepRef.current) {
        asleepRef.current = false;
        setAsleep(false);
        changeMood('happy');
        window.clearTimeout(helloTimer.current);
        helloTimer.current = window.setTimeout(() => changeMood('idle'), HELLO_MS);
      }
      armSleep();
    };
    const opts = { passive: true };
    window.addEventListener('pointermove', onInput, opts);
    window.addEventListener('keydown', onInput, opts);
    window.addEventListener('scroll', onInput, opts);
    armSleep();
    return () => {
      window.removeEventListener('pointermove', onInput, opts);
      window.removeEventListener('keydown', onInput, opts);
      window.removeEventListener('scroll', onInput, opts);
      window.clearTimeout(sleepTimer.current);
    };
  }, [hidden, changeMood]);

  useEffect(() => () => {
    window.clearTimeout(bubbleTimer.current);
    window.clearTimeout(helloTimer.current);
  }, []);

  const poke = () => {
    const lines = lang === 'en' ? PUBLIC_LINES_EN : PUBLIC_LINES_ID;
    const item = lines[pokeIdxRef.current % lines.length];
    pokeIdxRef.current += 1;
    asleepRef.current = false;
    setAsleep(false);
    changeMood(item.mood);
    setBubbleText(item.text);
    setBubbleOn(true);

    window.clearTimeout(bubbleTimer.current);
    window.clearTimeout(helloTimer.current);
    bubbleTimer.current = window.setTimeout(() => {
      setBubbleOn(false);
      changeMood('idle');
    }, BUBBLE_MS);
  };

  if (hidden) return null;
  const en = lang === 'en';
  return (
    <div className="leo-m" data-mood={asleep ? 'asleep' : mood}>
      <span className={`leo-m-bubble${bubbleOn ? ' on' : ''}`} role="status">
        {bubbleOn ? bubbleText : ''}
      </span>
      <button
        type="button"
        className="leo-m-body leo-m-body--pico"
        onClick={poke}
        aria-label={en ? 'Pico, site mascot (no AI here)' : 'Pico, maskot situs (tanpa AI)'}
        title={en ? 'Tap Pico!' : 'Ketuk Pico!'}
      >
        <TemperMascot2D mood={mood} size={50} />
        {asleep && <span className="leo-m-z" aria-hidden="true">z</span>}
      </button>
      <button
        type="button"
        className="leo-m-hide"
        onClick={() => writeMascotHidden(true)}
        aria-label={en ? 'Hide Pico' : 'Sembunyikan Pico'}
        title={en ? 'Hide Pico' : 'Sembunyikan Pico'}
      >
        ×
      </button>
    </div>
  );
}
