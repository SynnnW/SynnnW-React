export const FONT_SCALE_STORAGE_KEY = 'qz_font_scale_v1'

export const FONT_SCALE_STEPS = [0.85, 1.0, 1.15, 1.3, 1.5, 1.75]

export const DEFAULT_FONT_SCALE = 1.0

export function clampFontScale(val) {
  const num = Number(val)
  if (!Number.isFinite(num)) return DEFAULT_FONT_SCALE
  let closest = FONT_SCALE_STEPS[0]
  let bestDiff = Math.abs(num - closest)
  for (const step of FONT_SCALE_STEPS) {
    const diff = Math.abs(num - step)
    if (diff < bestDiff) {
      bestDiff = diff
      closest = step
    }
  }
  return closest
}

export function stepFontScale(currentScale, direction) {
  const normalized = clampFontScale(currentScale)
  const idx = FONT_SCALE_STEPS.indexOf(normalized)
  const safeIdx = idx === -1 ? FONT_SCALE_STEPS.indexOf(DEFAULT_FONT_SCALE) : idx
  const nextIdx = Math.max(0, Math.min(FONT_SCALE_STEPS.length - 1, safeIdx + (direction > 0 ? 1 : -1)))
  return FONT_SCALE_STEPS[nextIdx]
}

export function formatFontScalePercent(scale) {
  return `${Math.round(clampFontScale(scale) * 100)}%`
}

export function readQuizFontScale(storage = typeof window !== 'undefined' ? window.localStorage : null) {
  try {
    if (!storage) return DEFAULT_FONT_SCALE
    const raw = storage.getItem(FONT_SCALE_STORAGE_KEY)
    if (!raw) return DEFAULT_FONT_SCALE
    return clampFontScale(parseFloat(raw))
  } catch {
    return DEFAULT_FONT_SCALE
  }
}

export function writeQuizFontScale(scale, storage = typeof window !== 'undefined' ? window.localStorage : null) {
  const clamped = clampFontScale(scale)
  try {
    if (storage) {
      storage.setItem(FONT_SCALE_STORAGE_KEY, String(clamped))
    }
  } catch {
    // ignore storage quota errors
  }
  return clamped
}
