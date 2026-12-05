// Kontrak mood maskot Pico — dipakai sprite 2D kartun, scene 3D, Streak Harian, dan klip GLB.
export const MOODS = [
  'idle',
  'wave',
  'thinking',
  'happy',
  'sad',
  'celebrate',
  'fire',
  'proud',
  'angry',
  'sleepy',
];

export const normalizeMood = (m) => (MOODS.includes(m) ? m : 'idle');
