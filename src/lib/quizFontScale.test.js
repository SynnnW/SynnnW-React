import test from 'node:test'
import assert from 'node:assert/strict'
import {
  FONT_SCALE_STEPS,
  DEFAULT_FONT_SCALE,
  clampFontScale,
  stepFontScale,
  formatFontScalePercent,
  readQuizFontScale,
  writeQuizFontScale,
} from './quizFontScale.js'

test('clampFontScale snaps arbitrary values to nearest valid step', () => {
  assert.equal(clampFontScale(1.0), 1.0)
  assert.equal(clampFontScale(0.5), 0.85)
  assert.equal(clampFontScale(2.0), 1.75)
  assert.equal(clampFontScale(1.14), 1.15)
  assert.equal(clampFontScale('invalid'), DEFAULT_FONT_SCALE)
})

test('stepFontScale increments and decrements within bounds', () => {
  assert.equal(stepFontScale(1.0, 1), 1.15)
  assert.equal(stepFontScale(1.15, 1), 1.3)
  assert.equal(stepFontScale(1.3, 1), 1.5)
  assert.equal(stepFontScale(1.5, 1), 1.75)
  assert.equal(stepFontScale(1.75, 1), 1.75)
  assert.equal(stepFontScale(1.0, -1), 0.85)
  assert.equal(stepFontScale(0.85, -1), 0.85)
})

test('formatFontScalePercent formats percentage cleanly and storage helpers round-trip', () => {
  assert.equal(formatFontScalePercent(1.0), '100%')
  assert.equal(formatFontScalePercent(1.15), '115%')
  assert.equal(formatFontScalePercent(1.3), '130%')

  const store = new Map()
  const mockStorage = {
    getItem: (k) => store.get(k) ?? null,
    setItem: (k, v) => store.set(k, v),
  }

  assert.equal(readQuizFontScale(mockStorage), 1.0)
  writeQuizFontScale(1.3, mockStorage)
  assert.equal(readQuizFontScale(mockStorage), 1.3)
})
