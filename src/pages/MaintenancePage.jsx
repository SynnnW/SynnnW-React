// src/pages/MaintenancePage.jsx
// Halaman Maintenance Global + Mini-Game Pico Runner (gaya Dinosaurus Google Chrome).
// Aktif menimpa seluruh rute website ketika MAINTENANCE_CONFIG.enabled === true di src/config/maintenance.js.
import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { TemperMascot2D } from '../components/CloudeeBubble';
import { MAINTENANCE_CONFIG, getMaintenanceTargetMs, normalizeMaintenanceConfig } from '../config/maintenance';
import '../styles/maintenance.css';

const HI_SCORE_KEY = 'pico_maintenance_hi_v1';
const LOGICAL_W = 860;
const LOGICAL_H = 260;
const GROUND_Y = 214;
const PICO_X = 88;
const PICO_STAND_W = 44;
const PICO_STAND_H = 48;
const PICO_DUCK_W = 52;
const PICO_DUCK_H = 30;
const GRAVITY = 2420;
const JUMP_VELOCITY = -785;

const QUIPS = {
  idle: 'Lagi bantuin Ns. Leo betulin kabel website nih... Pencet Spasi atau klik arena kalau mau ajak aku loncat-loncat!',
  start: 'Gas! Awas kerucut proyek, tumpukan modul, sama bug 404!',
  coffee: 'Mantap! Kopi buat Ns. Leo biar gak pusing lagi (+25 poin)!',
  m100: '100 poin! Lumayan juga jarimu, jangan lengah!',
  m250: '250 poin?! Woi mulai ngebut, hati-hati ada kertas UAS terbang!',
  m500: '500 poin! Jago bener, sekalian bantuin Ns. Leo ngoding dong!',
  m1000: '1000 POIN?! Gila sih, rekor dewa sambil nunggu maintenance!',
  crash: [
    'Aduh!! Nabrak kan! Fokus woi, jangan cuma nebak!',
    'BRAK! Kena rintangan proyek Ns. Leo! Ulang lagi sini!',
    'Hmph, udah hampir lolos malah kesandung! Coba lagi!',
    'Woi bug 404-nya gak bisa dilewatin gitu aja, pencet Spasi!',
  ],
};

function readHiScore() {
  try {
    const n = Number(localStorage.getItem(HI_SCORE_KEY) || '0');
    return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0;
  } catch {
    return 0;
  }
}

function writeHiScore(val) {
  try {
    localStorage.setItem(HI_SCORE_KEY, String(Math.floor(val)));
  } catch {
    /* abaikan jika storage tidak tersedia */
  }
}

function formatCountdown(msLeft) {
  const safe = Math.max(0, Math.floor(msLeft / 1000));
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;
  return {
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
    done: safe === 0,
  };
}

/** Efek suara retro ringan via Web Audio API (tanpa file audio eksternal) */
function createSfx() {
  let ctx = null;
  const ensure = () => {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!ctx) ctx = new AudioCtx();
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  };

  const beep = (freqStart, freqEnd, duration, type = 'triangle', gainVal = 0.08) => {
    const c = ensure();
    if (!c) return;
    const now = c.currentTime;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);
    gain.gain.setValueAtTime(gainVal, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + duration);
  };

  return {
    jump: () => beep(320, 620, 0.11, 'triangle', 0.07),
    coffee: () => {
      beep(523, 784, 0.09, 'sine', 0.07);
      setTimeout(() => beep(784, 1046, 0.11, 'sine', 0.06), 70);
    },
    milestone: () => {
      beep(660, 880, 0.09, 'square', 0.045);
      setTimeout(() => beep(880, 1175, 0.14, 'square', 0.045), 95);
    },
    crash: () => beep(210, 68, 0.22, 'sawtooth', 0.075),
  };
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

/** Gambar Pico 2D kartun di Canvas (selaras dengan TemperMascot2D: badan lime, tunas daun, kaki lari, ekspresi) */
function drawPico(ctx, state, nowSec) {
  const { picoY, ducking, status, runFrame, onGround } = state;
  const w = ducking && onGround ? PICO_DUCK_W : PICO_STAND_W;
  const h = ducking && onGround ? PICO_DUCK_H : PICO_STAND_H;
  const x = PICO_X;
  const y = picoY - h;

  const isDead = status === 'GAME_OVER';
  const isIdle = status === 'IDLE';
  const bodyFill = isDead ? '#fb923c' : '#d7ff3a';
  const bodyShade = isDead ? '#ea580c' : '#a8cf19';
  const stroke = '#17160f';

  // Bayangan tanah (mengecil saat lompat tinggi)
  const heightAboveGround = Math.max(0, GROUND_Y - picoY);
  const shadowScale = Math.max(0.35, 1 - heightAboveGround / 170);
  ctx.save();
  ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
  ctx.beginPath();
  ctx.ellipse(x + w / 2, GROUND_Y + 2, (w * 0.42) * shadowScale, 4.5 * shadowScale, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.save();
  const bounceY = isIdle ? Math.sin(nowSec * 5.2) * 2.2 : onGround && !isDead ? Math.abs(Math.sin(runFrame)) * -2.6 : 0;
  ctx.translate(x, y + bounceY);

  // Kaki lari kartun
  const legSwing = isIdle || isDead ? 0 : onGround ? Math.sin(runFrame) * 7 : 5;
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 3.6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(w * 0.34, h - 5);
  ctx.lineTo(w * 0.34 - legSwing, h + 2);
  ctx.moveTo(w * 0.66, h - 5);
  ctx.lineTo(w * 0.66 + legSwing, h + 2);
  ctx.stroke();

  // Tunas daun di atas kepala Pico
  const leafBob = Math.sin(nowSec * 8) * 1.8;
  ctx.strokeStyle = '#3e5200';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(w * 0.5, 4);
  ctx.quadraticCurveTo(w * 0.48, -4 + leafBob, w * 0.54, -9 + leafBob);
  ctx.stroke();

  ctx.fillStyle = '#7cb305';
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 1.9;
  ctx.beginPath();
  ctx.ellipse(w * 0.64, -7 + leafBob, 7, 4, -0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#99d117';
  ctx.beginPath();
  ctx.ellipse(w * 0.38, -5 + leafBob, 6, 3.6, 0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Badan bulat kartun cel-shaded
  ctx.fillStyle = bodyFill;
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 2.8;
  drawRoundedRect(ctx, 2, 2, w - 4, h - 7, ducking && onGround ? 14 : 18);
  ctx.fill();
  ctx.stroke();

  // Shading bawah badan
  ctx.fillStyle = bodyShade;
  ctx.globalAlpha = 0.45;
  drawRoundedRect(ctx, 5, h - 14, w - 10, 7, 5);
  ctx.fill();
  ctx.globalAlpha = 1;

  // Highlight atas
  ctx.fillStyle = '#f6ffb8';
  ctx.beginPath();
  ctx.ellipse(w * 0.32, 9, 6.5, 2.6, -0.25, 0, Math.PI * 2);
  ctx.fill();

  // Pipi merona
  ctx.fillStyle = isDead ? 'rgba(220,38,38,0.65)' : 'rgba(251,113,133,0.58)';
  ctx.beginPath();
  ctx.ellipse(w * 0.25, h * 0.6, 4, 2.4, 0, 0, Math.PI * 2);
  ctx.ellipse(w * 0.78, h * 0.6, 4, 2.4, 0, 0, Math.PI * 2);
  ctx.fill();

  // Wajah sesuai state
  const eyeY = ducking && onGround ? h * 0.42 : h * 0.45;
  const leftEyeX = w * 0.44;
  const rightEyeX = w * 0.74;

  if (isDead) {
    // Mata silang X_X
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2.6;
    const drawX = (cx, cy) => {
      ctx.beginPath();
      ctx.moveTo(cx - 3.5, cy - 3.5);
      ctx.lineTo(cx + 3.5, cy + 3.5);
      ctx.moveTo(cx + 3.5, cy - 3.5);
      ctx.lineTo(cx - 3.5, cy + 3.5);
      ctx.stroke();
    };
    drawX(leftEyeX, eyeY);
    drawX(rightEyeX, eyeY);
    // Mulut meringis
    ctx.beginPath();
    ctx.arc(w * 0.58, eyeY + 11, 5, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();
  } else if (!onGround) {
    // Mata melotot kaget saat loncat
    ctx.fillStyle = '#fff';
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(leftEyeX, eyeY, 4.4, 0, Math.PI * 2);
    ctx.arc(rightEyeX, eyeY, 4.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = stroke;
    ctx.beginPath();
    ctx.arc(leftEyeX + 1, eyeY, 1.8, 0, Math.PI * 2);
    ctx.arc(rightEyeX + 1, eyeY, 1.8, 0, Math.PI * 2);
    ctx.fill();

    // Mulut O kecil
    ctx.beginPath();
    ctx.ellipse(w * 0.59, eyeY + 9, 3, 3.8, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Mata fokus tsundere + alis miring
    ctx.fillStyle = stroke;
    ctx.beginPath();
    ctx.ellipse(leftEyeX, eyeY + 1, 2.7, 3.2, 0, 0, Math.PI * 2);
    ctx.ellipse(rightEyeX, eyeY + 1, 2.7, 3.2, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(leftEyeX + 0.9, eyeY - 0.3, 1, 0, Math.PI * 2);
    ctx.arc(rightEyeX + 0.9, eyeY - 0.3, 1, 0, Math.PI * 2);
    ctx.fill();

    // Alis serius
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2.3;
    ctx.beginPath();
    ctx.moveTo(leftEyeX - 4, eyeY - 5);
    ctx.lineTo(leftEyeX + 3.5, eyeY - 3);
    ctx.moveTo(rightEyeX + 4, eyeY - 5);
    ctx.lineTo(rightEyeX - 3.5, eyeY - 3);
    ctx.stroke();

    // Senyum tengil
    ctx.beginPath();
    ctx.moveTo(w * 0.51, eyeY + 8.5);
    ctx.quadraticCurveTo(w * 0.6, eyeY + 11.5, w * 0.69, eyeY + 7.5);
    ctx.stroke();
  }

  // Saat IDLE: Pico pegang kunci inggris lagi ngoprek rak server di depannya!
  if (isIdle) {
    const swing = Math.sin(nowSec * 9.5) * 0.42;
    ctx.save();
    ctx.translate(w - 2, h * 0.55);
    ctx.rotate(-0.4 + swing);
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 4.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(18, -10);
    ctx.stroke();
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(21, -12, 5, 0.6, Math.PI * 1.9);
    ctx.stroke();
    ctx.restore();
  }

  ctx.restore();
}

/** Gambar properti rak server yang lagi dioprek Pico saat mode IDLE */
function drawIdleServerProp(ctx, nowSec, isDark) {
  const sx = PICO_X + 76;
  const sy = GROUND_Y - 54;

  ctx.save();
  ctx.fillStyle = isDark ? '#292e34' : '#d6d0c0';
  ctx.strokeStyle = isDark ? 'rgba(236,233,224,0.3)' : 'rgba(23,22,15,0.35)';
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, sx, sy, 42, 54, 6);
  ctx.fill();
  ctx.stroke();

  // Slot rak server
  for (let i = 0; i < 3; i += 1) {
    const ry = sy + 9 + i * 14;
    ctx.fillStyle = isDark ? '#1b1e22' : '#ebe6d9';
    drawRoundedRect(ctx, sx + 6, ry, 30, 9, 3);
    ctx.fill();

    // Lampu indikator kedip halus di dalam rak server
    ctx.fillStyle = i === 1 && Math.floor(nowSec * 4) % 2 === 0 ? '#f97316' : '#a3e635';
    ctx.beginPath();
    ctx.arc(sx + 12, ry + 4.5, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Percikan perbaikan (sparks)
  const sparkPhase = (nowSec * 3.2) % 1;
  ctx.strokeStyle = '#facc15';
  ctx.lineWidth = 2;
  ctx.globalAlpha = 1 - sparkPhase;
  const spX = sx + 2;
  const spY = sy + 18;
  for (let k = 0; k < 3; k += 1) {
    const ang = -2.4 + k * 0.65;
    const dist = 5 + sparkPhase * 16;
    ctx.beginPath();
    ctx.moveTo(spX + Math.cos(ang) * (dist * 0.45), spY + Math.sin(ang) * (dist * 0.45));
    ctx.lineTo(spX + Math.cos(ang) * dist, spY + Math.sin(ang) * dist);
    ctx.stroke();
  }
  ctx.restore();
}

function drawObstacle(ctx, ob, nowSec, isDark) {
  ctx.save();
  const stroke = '#17160f';

  if (ob.kind === 'cone' || ob.kind === 'doubleCone') {
    const count = ob.kind === 'doubleCone' ? 2 : 1;
    const singleW = ob.w / count;
    for (let i = 0; i < count; i += 1) {
      const cx = ob.x + i * singleW;
      // Alas kerucut
      ctx.fillStyle = '#ea580c';
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 2;
      drawRoundedRect(ctx, cx, ob.y + ob.h - 7, singleW, 7, 2);
      ctx.fill();
      ctx.stroke();

      // Badan kerucut
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.moveTo(cx + singleW * 0.5, ob.y);
      ctx.lineTo(cx + singleW - 3, ob.y + ob.h - 6);
      ctx.lineTo(cx + 3, ob.y + ob.h - 6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Garis putih reflektif
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.moveTo(cx + singleW * 0.34, ob.y + ob.h * 0.36);
      ctx.lineTo(cx + singleW * 0.66, ob.y + ob.h * 0.36);
      ctx.lineTo(cx + singleW * 0.75, ob.y + ob.h * 0.56);
      ctx.lineTo(cx + singleW * 0.25, ob.y + ob.h * 0.56);
      ctx.closePath();
      ctx.fill();
    }
  } else if (ob.kind === 'books') {
    // Tumpukan modul UAS & buku keperawatan
    const colors = ['#38bdf8', '#a3e635', '#f59e0b'];
    const labels = ['UAS', 'FTK', 'IBD'];
    const sliceH = ob.h / 3;
    for (let i = 0; i < 3; i += 1) {
      const by = ob.y + i * sliceH;
      const offset = i === 1 ? 2 : 0;
      ctx.fillStyle = colors[i];
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 2;
      drawRoundedRect(ctx, ob.x + offset, by, ob.w - offset, sliceH - 1, 3);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#17160f';
      ctx.font = '700 9px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(labels[i], ob.x + ob.w / 2, by + sliceH / 2);
    }
  } else if (ob.kind === 'bug') {
    // Kotak Bug / Error 404
    ctx.fillStyle = '#ef4444';
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2.2;
    drawRoundedRect(ctx, ob.x, ob.y, ob.w, ob.h, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#fff';
    ctx.font = '700 12px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('404', ob.x + ob.w / 2, ob.y + ob.h / 2 + 1);
  } else if (ob.kind === 'flyer') {
    // Kertas soal UAS terbang (bisa diloncati atau ditunduki)
    const flap = Math.sin(nowSec * 14 + ob.phase) * 4;
    ctx.translate(ob.x + ob.w / 2, ob.y + ob.h / 2 + flap);
    ctx.fillStyle = isDark ? '#f8fafc' : '#ffffff';
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-ob.w / 2, 2);
    ctx.lineTo(ob.w / 2, -ob.h / 2 + 2);
    ctx.lineTo(ob.w / 2 - 7, ob.h / 2);
    ctx.lineTo(-ob.w / 2 + 6, ob.h / 2 - 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#ef4444';
    ctx.font = '700 9px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('UAS', 2, 1);
  }

  ctx.restore();
}

function drawCoffee(ctx, item, nowSec) {
  const bob = Math.sin(nowSec * 6 + item.phase) * 4;
  const x = item.x;
  const y = item.y + bob;
  ctx.save();
  // Gelas kopi dingin untuk Ns. Leo
  ctx.fillStyle = '#fde68a';
  ctx.strokeStyle = '#17160f';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + 3, y + 7);
  ctx.lineTo(x + item.w - 3, y + 7);
  ctx.lineTo(x + item.w - 6, y + item.h);
  ctx.lineTo(x + 6, y + item.h);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Tutup + sedotan
  ctx.fillStyle = '#78350f';
  drawRoundedRect(ctx, x + 2, y + 4, item.w - 4, 5, 2);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = '#84cc16';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(x + item.w * 0.55, y + 4);
  ctx.lineTo(x + item.w * 0.72, y - 4);
  ctx.stroke();
  ctx.restore();
}

export default function MaintenancePage({ theme = 'dark', toggleTheme, config = MAINTENANCE_CONFIG }) {
  const cfg = normalizeMaintenanceConfig(config);
  const canvasRef = useRef(null);
  const sfxRef = useRef(null);
  const soundOnRef = useRef(true);

  const [soundOn, setSoundOn] = useState(true);
  const [status, setStatus] = useState('IDLE'); // 'IDLE' | 'PLAYING' | 'GAME_OVER'
  const [score, setScore] = useState(0);
  const [hiScore, setHiScore] = useState(() => readHiScore());
  const [quip, setQuip] = useState(QUIPS.idle);
  const [mascotMood, setMascotMood] = useState('thinking');
  const [isNewRecord, setIsNewRecord] = useState(false);
  const [speedLabel, setSpeedLabel] = useState('1.0×');

  // Target countdown dinamis mengikuti pengaturan admin (hitung di initializer/effect agar render tetap pure)
  const [countdown, setCountdown] = useState(() => {
    const now = Date.now();
    return formatCountdown(getMaintenanceTargetMs(now, cfg) - now);
  });

  // State fisika mutable di dalam ref untuk loop 60fps tanpa re-render berlebihan
  const gameRef = useRef({
    status: 'IDLE',
    picoY: GROUND_Y,
    picoVy: 0,
    onGround: true,
    ducking: false,
    runFrame: 0,
    speed: 350,
    distance: 0,
    bonusScore: 0,
    lastShownScore: 0,
    lastSpeedLabel: '1.0×',
    lastMilestone: 0,
    hiScore: readHiScore(),
    obstacles: [],
    coffees: [],
    particles: [],
    floatTexts: [],
    clouds: [
      { x: 140, y: 44, s: 1.0 },
      { x: 420, y: 66, s: 0.78 },
      { x: 710, y: 38, s: 0.92 },
    ],
    groundOffset: 0,
    spawnTimer: 1.05,
    coffeeTimer: 5.5,
    coyoteTimer: 0,
    jumpBuffer: 0,
    shakeTimer: 0,
  });

  useEffect(() => {
    document.title = 'Sedang Perbaikan · SynnnW & Pico Runner';
  }, []);

  useEffect(() => {
    const updateCountdown = () => {
      const now = Date.now();
      const target = getMaintenanceTargetMs(now, {
        endIso: cfg.endIso,
        endTimeText: cfg.endTimeText,
      });
      setCountdown(formatCountdown(target - now));
    };
    const id = window.setInterval(updateCountdown, 1000);
    return () => window.clearInterval(id);
  }, [cfg.endIso, cfg.endTimeText]);

  useEffect(() => {
    soundOnRef.current = soundOn;
  }, [soundOn]);

  const playSfx = useCallback((name) => {
    if (!soundOnRef.current) return;
    if (!sfxRef.current) sfxRef.current = createSfx();
    sfxRef.current?.[name]?.();
  }, []);

  const spawnDust = useCallback((x, y, count = 6) => {
    const g = gameRef.current;
    for (let i = 0; i < count; i += 1) {
      g.particles.push({
        x: x + (Math.random() - 0.5) * 18,
        y: y - Math.random() * 6,
        vx: -40 - Math.random() * 90,
        vy: -20 - Math.random() * 75,
        r: 2.5 + Math.random() * 3.5,
        life: 0.35 + Math.random() * 0.2,
        maxLife: 0.55,
      });
    }
  }, []);

  const startOrRestart = useCallback(() => {
    const g = gameRef.current;
    g.status = 'PLAYING';
    g.picoY = GROUND_Y;
    g.picoVy = 0;
    g.onGround = true;
    g.ducking = false;
    g.runFrame = 0;
    g.speed = 355;
    g.distance = 0;
    g.bonusScore = 0;
    g.lastShownScore = 0;
    g.lastSpeedLabel = '1.0×';
    g.lastMilestone = 0;
    g.obstacles = [];
    g.coffees = [];
    g.particles = [];
    g.floatTexts = [];
    g.spawnTimer = 0.95;
    g.coffeeTimer = 4.6;
    g.coyoteTimer = 0;
    g.jumpBuffer = 0;
    g.shakeTimer = 0;

    setStatus('PLAYING');
    setScore(0);
    setSpeedLabel('1.0×');
    setIsNewRecord(false);
    setQuip(QUIPS.start);
    setMascotMood('happy');
  }, []);

  const triggerJump = useCallback(() => {
    const g = gameRef.current;
    if (g.status === 'IDLE' || g.status === 'GAME_OVER') {
      startOrRestart();
      // Langsung lompat sedikit saat mulai supaya terasa responsif
      g.picoVy = JUMP_VELOCITY * 0.9;
      g.onGround = false;
      spawnDust(PICO_X + 18, GROUND_Y, 7);
      playSfx('jump');
      return;
    }
    g.jumpBuffer = 0.12;
  }, [playSfx, spawnDust, startOrRestart]);

  const releaseJump = useCallback(() => {
    const g = gameRef.current;
    if (g.status === 'PLAYING' && g.picoVy < -320) {
      g.picoVy *= 0.58; // short-hop saat tombol dilepas cepat
    }
  }, []);

  const setDucking = useCallback((active) => {
    const g = gameRef.current;
    if (g.status !== 'PLAYING') return;
    g.ducking = active;
  }, []);

  // Kontrol keyboard (Spasi / Panah Atas / W = loncat; Panah Bawah / S = nunduk / turun cepat)
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
        e.preventDefault();
        if (!e.repeat) triggerJump();
      } else if (e.code === 'ArrowDown' || e.code === 'KeyS') {
        e.preventDefault();
        setDucking(true);
      }
    };
    const onKeyUp = (e) => {
      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
        releaseJump();
      } else if (e.code === 'ArrowDown' || e.code === 'KeyS') {
        setDucking(false);
      }
    };
    window.addEventListener('keydown', onKeyDown, { passive: false });
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [releaseJump, setDucking, triggerJump]);

  // Loop 60fps Canvas Pico Runner
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let rafId = 0;
    let lastTs = performance.now();

    const syncCanvasSize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.max(320, Math.round(rect.width * dpr));
      const targetH = Math.max(160, Math.round(rect.height * dpr));
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
    };
    syncCanvasSize();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(syncCanvasSize) : null;
    ro?.observe(canvas);

    const step = (nowMs) => {
      const dt = Math.min(0.04, Math.max(0.001, (nowMs - lastTs) / 1000));
      lastTs = nowMs;
      const nowSec = nowMs / 1000;
      const g = gameRef.current;
      const isDark = document.documentElement.getAttribute('data-theme') !== 'light';

      // ── UPDATE FISIKA ──
      if (g.shakeTimer > 0) g.shakeTimer = Math.max(0, g.shakeTimer - dt);

      // Awan bergerak pelan bahkan saat IDLE
      const cloudSpeed = g.status === 'PLAYING' ? g.speed * 0.14 : 22;
      for (const cl of g.clouds) {
        cl.x -= cloudSpeed * dt;
        if (cl.x < -80) {
          cl.x = LOGICAL_W + 40 + Math.random() * 80;
          cl.y = 28 + Math.random() * 48;
        }
      }

      if (g.status === 'PLAYING') {
        // Tambah kecepatan bertahap
        g.speed = Math.min(760, 355 + g.distance * 0.0115);
        const nextSpeedLabel = `${(g.speed / 355).toFixed(1)}×`;
        if (nextSpeedLabel !== g.lastSpeedLabel) {
          g.lastSpeedLabel = nextSpeedLabel;
          setSpeedLabel(nextSpeedLabel);
        }
        g.distance += g.speed * dt;
        g.groundOffset = (g.groundOffset + g.speed * dt) % 44;
        g.runFrame += dt * (g.speed * 0.042);

        const currentScore = Math.floor(g.distance / 22) + g.bonusScore;
        if (currentScore !== g.lastShownScore) {
          g.lastShownScore = currentScore;
          setScore(currentScore);

          // Cek milestone ucapan Pico
          const milestones = [
            [1000, QUIPS.m1000],
            [500, QUIPS.m500],
            [250, QUIPS.m250],
            [100, QUIPS.m100],
          ];
          for (const [m, line] of milestones) {
            if (currentScore >= m && g.lastMilestone < m) {
              g.lastMilestone = m;
              setQuip(line);
              setMascotMood('celebrate');
              playSfx('milestone');
              break;
            }
          }
        }

        // Coyote time & jump buffer
        if (g.onGround) g.coyoteTimer = 0.085;
        else g.coyoteTimer = Math.max(0, g.coyoteTimer - dt);

        if (g.jumpBuffer > 0) {
          g.jumpBuffer = Math.max(0, g.jumpBuffer - dt);
          if (g.coyoteTimer > 0) {
            g.picoVy = JUMP_VELOCITY;
            g.onGround = false;
            g.coyoteTimer = 0;
            g.jumpBuffer = 0;
            spawnDust(PICO_X + 18, GROUND_Y, 7);
            playSfx('jump');
          }
        }

        // Gravitasi + fast-fall saat tombol bawah ditahan di udara
        const extraPull = !g.onGround && g.ducking ? 1850 : 0;
        g.picoVy += (GRAVITY + extraPull) * dt;
        g.picoY += g.picoVy * dt;

        if (g.picoY >= GROUND_Y) {
          if (!g.onGround) {
            spawnDust(PICO_X + 20, GROUND_Y, 5);
          }
          g.picoY = GROUND_Y;
          g.picoVy = 0;
          g.onGround = true;
        }

        // Spawn rintangan
        g.spawnTimer -= dt;
        if (g.spawnTimer <= 0) {
          const allowFlyer = currentScore >= 160;
          const roll = Math.random();
          let ob;
          if (allowFlyer && roll < 0.24) {
            const highFly = Math.random() < 0.55;
            ob = {
              kind: 'flyer',
              x: LOGICAL_W + 24,
              y: highFly ? GROUND_Y - 68 : GROUND_Y - 40,
              w: 44,
              h: 24,
              phase: Math.random() * 6,
            };
          } else if (roll < 0.48) {
            ob = { kind: 'cone', x: LOGICAL_W + 24, y: GROUND_Y - 38, w: 30, h: 38 };
          } else if (roll < 0.68) {
            ob = { kind: 'doubleCone', x: LOGICAL_W + 24, y: GROUND_Y - 36, w: 54, h: 36 };
          } else if (roll < 0.85) {
            ob = { kind: 'books', x: LOGICAL_W + 24, y: GROUND_Y - 48, w: 34, h: 48 };
          } else {
            ob = { kind: 'bug', x: LOGICAL_W + 24, y: GROUND_Y - 32, w: 46, h: 32 };
          }
          g.obstacles.push(ob);

          const minGap = Math.max(0.68, 1.38 - (g.speed - 355) / 860);
          g.spawnTimer = minGap + Math.random() * 0.62;
        }

        // Spawn bonus kopi untuk Ns. Leo sesekali
        g.coffeeTimer -= dt;
        if (g.coffeeTimer <= 0) {
          g.coffees.push({
            x: LOGICAL_W + 40,
            y: GROUND_Y - (Math.random() < 0.5 ? 92 : 66),
            w: 24,
            h: 28,
            phase: Math.random() * 6,
          });
          g.coffeeTimer = 6.5 + Math.random() * 5.5;
        }

        // Hitbox Pico (diberi toleransi 7px supaya adil)
        const pw = g.ducking && g.onGround ? PICO_DUCK_W : PICO_STAND_W;
        const ph = g.ducking && g.onGround ? PICO_DUCK_H : PICO_STAND_H;
        const px1 = PICO_X + 7;
        const py1 = g.picoY - ph + 6;
        const px2 = PICO_X + pw - 7;
        const py2 = g.picoY - 4;

        // Update & cek tabrakan rintangan
        for (let i = g.obstacles.length - 1; i >= 0; i -= 1) {
          const ob = g.obstacles[i];
          ob.x -= g.speed * dt;
          if (ob.x + ob.w < -40) {
            g.obstacles.splice(i, 1);
            continue;
          }
          const ox1 = ob.x + 5;
          const oy1 = ob.y + 5;
          const ox2 = ob.x + ob.w - 5;
          const oy2 = ob.y + ob.h - 4;

          if (px1 < ox2 && px2 > ox1 && py1 < oy2 && py2 > oy1) {
            // Nabrak!
            g.status = 'GAME_OVER';
            g.shakeTimer = 0.28;
            playSfx('crash');
            const finalScore = Math.floor(g.distance / 22) + g.bonusScore;
            setScore(finalScore);
            if (finalScore > g.hiScore) {
              g.hiScore = finalScore;
              writeHiScore(finalScore);
              setHiScore(finalScore);
              setIsNewRecord(true);
              setQuip(`Rekor baru ${finalScore}! Keren sih, tapi tetep aja nabrak di akhir wkwk.`);
              setMascotMood('celebrate');
            } else {
              setIsNewRecord(false);
              setQuip(QUIPS.crash[Math.floor(Math.random() * QUIPS.crash.length)]);
              setMascotMood('angry');
            }
            setStatus('GAME_OVER');
            break;
          }
        }

        // Update & cek bonus kopi
        for (let i = g.coffees.length - 1; i >= 0; i -= 1) {
          const c = g.coffees[i];
          c.x -= g.speed * dt;
          if (c.x + c.w < -30) {
            g.coffees.splice(i, 1);
            continue;
          }
          if (px1 < c.x + c.w && px2 > c.x && py1 < c.y + c.h && py2 > c.y) {
            g.coffees.splice(i, 1);
            g.bonusScore += 25;
            g.floatTexts.push({ x: c.x, y: c.y, text: '+25 KOPI!', life: 0.85 });
            setQuip(QUIPS.coffee);
            setMascotMood('smug');
            playSfx('coffee');
          }
        }
      }

      // Update partikel debu & teks melayang
      for (let i = g.particles.length - 1; i >= 0; i -= 1) {
        const p = g.particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= dt;
        if (p.life <= 0) g.particles.splice(i, 1);
      }
      for (let i = g.floatTexts.length - 1; i >= 0; i -= 1) {
        const ft = g.floatTexts[i];
        ft.y -= 36 * dt;
        ft.life -= dt;
        if (ft.life <= 0) g.floatTexts.splice(i, 1);
      }

      // ── RENDER ──
      const scaleX = canvas.width / LOGICAL_W;
      const scaleY = canvas.height / LOGICAL_H;

      ctx.save();
      ctx.scale(scaleX, scaleY);

      if (g.shakeTimer > 0) {
        const mag = g.shakeTimer * 18;
        ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
      }

      // Langit / latar bersih selaras tema
      ctx.fillStyle = isDark ? '#191d22' : '#efeae0';
      ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

      // Awan lembut
      ctx.fillStyle = isDark ? 'rgba(236, 233, 224, 0.06)' : 'rgba(23, 22, 15, 0.06)';
      for (const cl of g.clouds) {
        ctx.beginPath();
        ctx.arc(cl.x, cl.y, 16 * cl.s, 0, Math.PI * 2);
        ctx.arc(cl.x + 15 * cl.s, cl.y - 5 * cl.s, 13 * cl.s, 0, Math.PI * 2);
        ctx.arc(cl.x + 28 * cl.s, cl.y, 14 * cl.s, 0, Math.PI * 2);
        ctx.fill();
      }

      // Garis horizon tanah
      ctx.strokeStyle = isDark ? 'rgba(236, 233, 224, 0.22)' : 'rgba(23, 22, 15, 0.24)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, GROUND_Y + 2);
      ctx.lineTo(LOGICAL_W, GROUND_Y + 2);
      ctx.stroke();

      // Tekstur jalan bergulir
      ctx.fillStyle = isDark ? 'rgba(236, 233, 224, 0.16)' : 'rgba(23, 22, 15, 0.16)';
      for (let gx = -g.groundOffset; gx < LOGICAL_W + 44; gx += 44) {
        ctx.fillRect(gx, GROUND_Y + 12, 14, 2.5);
        ctx.fillRect(gx + 22, GROUND_Y + 22, 7, 2);
      }

      // Properti rak server saat IDLE
      if (g.status === 'IDLE') {
        drawIdleServerProp(ctx, nowSec, isDark);
      }

      // Bonus kopi
      for (const c of g.coffees) drawCoffee(ctx, c, nowSec);

      // Rintangan
      for (const ob of g.obstacles) drawObstacle(ctx, ob, nowSec, isDark);

      // Partikel debu
      for (const p of g.particles) {
        ctx.fillStyle = isDark ? 'rgba(215, 255, 58, 0.55)' : 'rgba(62, 82, 0, 0.32)';
        ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      // Karakter Pico
      drawPico(ctx, g, nowSec);

      // Teks bonus melayang
      for (const ft of g.floatTexts) {
        ctx.globalAlpha = Math.max(0, ft.life);
        ctx.fillStyle = isDark ? '#d7ff3a' : '#3e5200';
        ctx.font = '700 13px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(ft.text, ft.x + 12, ft.y);
        ctx.globalAlpha = 1;
      }

      ctx.restore();
      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => {
      window.cancelAnimationFrame(rafId);
      ro?.disconnect();
    };
  }, [playSfx, spawnDust]);

  return (
    <div className="mt-page">
      {/* Top Bar minimalis */}
      <header className="mt-topbar">
        <div className="mt-brand">
          synnnw<span>.com</span>
        </div>
        <div className="mt-top-actions">
          <button
            type="button"
            className="mt-icon-btn"
            onClick={() => setSoundOn((s) => !s)}
            aria-pressed={soundOn}
            title={soundOn ? 'Matikan suara game' : 'Nyalakan suara game'}
          >
            <i className={`fa-solid ${soundOn ? 'fa-volume-high' : 'fa-volume-xmark'}`} aria-hidden="true" />
            <span>{soundOn ? 'Suara Aktif' : 'Suara Mati'}</span>
          </button>
          {toggleTheme && (
            <button
              type="button"
              className="mt-icon-btn"
              onClick={toggleTheme}
              aria-label="Ganti tema tampilan"
              title="Ganti tema gelap/terang"
            >
              <i className={`fa-solid ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`} aria-hidden="true" />
              <span>{theme === 'dark' ? 'Terang' : 'Gelap'}</span>
            </button>
          )}
        </div>
      </header>

      <main className="mt-main">
        {/* Hero Pengumuman Maintenance + Live Countdown */}
        <section className="mt-hero" aria-labelledby="mt-heading">
          <div className="mt-hero-copy">
            <div className="mt-meta-line">
              <span>Perbaikan &amp; Pengembangan</span>
              <span className="mt-meta-sep" aria-hidden="true">·</span>
              <span>{cfg.scheduleWindow}</span>
            </div>
            <h1 id="mt-heading" className="mt-title">
              {cfg.title}
            </h1>
            <p className="mt-desc">{cfg.message}</p>
            <p className="mt-note">{cfg.note}</p>
          </div>

          <div className="mt-timer-col">
            <div className="mt-mascot-row">
              <div className="mt-mascot-caption">
                <strong>Pico · Teknisi Sementara</strong>
                <span>{status === 'PLAYING' ? 'Lagi lari hindari bug!' : 'Lagi bantuin Ns. Leo ngoprek'}</span>
              </div>
              <TemperMascot2D mood={mascotMood} size={60} />
            </div>

            <div className="mt-countdown-label">
              {countdown.done
                ? 'Target selesai telah tercapai · segera dibuka'
                : `Estimasi selesai jam ${cfg.endTimeText}`}
            </div>
            <div className="mt-countdown-grid" aria-label="Hitung mundur estimasi selesai perbaikan">
              <div className="mt-time-unit">
                <span className="mt-time-val">{countdown.hours}</span>
                <span className="mt-time-lbl">Jam</span>
              </div>
              <span className="mt-time-colon" aria-hidden="true">:</span>
              <div className="mt-time-unit">
                <span className="mt-time-val">{countdown.minutes}</span>
                <span className="mt-time-lbl">Menit</span>
              </div>
              <span className="mt-time-colon" aria-hidden="true">:</span>
              <div className="mt-time-unit">
                <span className="mt-time-val">{countdown.seconds}</span>
                <span className="mt-time-lbl">Detik</span>
              </div>
            </div>
          </div>
        </section>

        {/* Mini-Game Chrome Dino versi Pico */}
        <section className="mt-game-section" aria-label="Game Pico Lompat Rintangan">
          <div className="mt-game-hud">
            <div className="mt-game-heading">
              <h2 className="mt-game-title">Pico Lompat Rintangan</h2>
              <p className="mt-game-sub">
                Tekan Spasi / Panah Atas / Tap layar untuk lompat · Panah Bawah untuk menunduk
              </p>
            </div>
            <div className="mt-scores">
              <div className="mt-score-item">
                <span>Kecepatan</span>
                <strong>{status === 'PLAYING' ? speedLabel : '1.0×'}</strong>
              </div>
              <div className="mt-score-item is-hi">
                <span>Rekor</span>
                <strong>{String(hiScore).padStart(5, '0')}</strong>
              </div>
              <div className="mt-score-item">
                <span>Skor</span>
                <strong>{String(score).padStart(5, '0')}</strong>
              </div>
            </div>
          </div>

          <div
            className="mt-canvas-shell"
            onPointerDown={(e) => {
              if (e.target.closest('button')) return;
              triggerJump();
            }}
            onPointerUp={releaseJump}
          >
            <canvas
              ref={canvasRef}
              className="mt-canvas"
              role="img"
              aria-label="Arena permainan Pico lompat rintangan bergaya dinosaurus"
            />

            {status === 'IDLE' && (
              <div className="mt-overlay">
                <h3 className="mt-overlay-title">Pico lagi benerin server Ns. Leo</h3>
                <p className="mt-overlay-sub">
                  Bantu Pico lari melewati kerucut proyek, tumpukan modul UAS, bug 404, dan ambil kopi buat Ns. Leo!
                </p>
                <button type="button" className="mt-play-btn" onClick={triggerJump}>
                  <i className="fa-solid fa-play" aria-hidden="true" /> Mulai Main (Spasi)
                </button>
              </div>
            )}

            {status === 'GAME_OVER' && (
              <div className="mt-overlay">
                <h3 className="mt-overlay-title">
                  {isNewRecord ? `Rekor Baru · ${score} Poin!` : `Yah Nabrak · Skor ${score}`}
                </h3>
                <p className="mt-overlay-sub">{quip}</p>
                <button type="button" className="mt-play-btn" onClick={triggerJump}>
                  <i className="fa-solid fa-rotate-right" aria-hidden="true" /> Main Lagi (Spasi)
                </button>
              </div>
            )}
          </div>

          <div className="mt-game-foot">
            <p className="mt-pico-quip">
              <strong>Pico:</strong> {quip}
            </p>
            <div className="mt-touch-controls">
              <button
                type="button"
                className="mt-ctrl-btn"
                onPointerDown={(e) => {
                  e.preventDefault();
                  setDucking(true);
                }}
                onPointerUp={() => setDucking(false)}
                onPointerLeave={() => setDucking(false)}
                onPointerCancel={() => setDucking(false)}
              >
                <i className="fa-solid fa-arrow-down" aria-hidden="true" /> Nunduk
              </button>
              <button
                type="button"
                className="mt-ctrl-btn is-primary"
                onPointerDown={(e) => {
                  e.preventDefault();
                  triggerJump();
                }}
                onPointerUp={releaseJump}
              >
                <i className="fa-solid fa-arrow-up" aria-hidden="true" /> Loncat
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="mt-footer">
        <span>SynnnW · Perbaikan Terjadwal oleh Ns. Leo</span>
        <span>
          Kembali normal estimasi pukul {cfg.endTimeText} ·{' '}
          <Link to="/admin-dashboard" style={{ color: 'inherit', opacity: 0.72, textDecoration: 'underline' }}>
            Admin
          </Link>
        </span>
      </footer>
    </div>
  );
}
