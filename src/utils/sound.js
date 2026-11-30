/* Tiny Web Audio helpers for cheerful feedback sounds (no audio files needed). */
let ctx = null

function audio() {
  if (typeof window === 'undefined') return null
  const AC = window.AudioContext || window.webkitAudioContext
  if (!AC) return null
  if (!ctx) ctx = new AC()
  if (ctx.state === 'suspended') ctx.resume()
  return ctx
}

export function isMuted() {
  try {
    return localStorage.getItem('wonderkids:muted') === '1'
  } catch {
    return false
  }
}

export function setMuted(m) {
  try {
    localStorage.setItem('wonderkids:muted', m ? '1' : '0')
  } catch {
    /* ignore */
  }
}

export function tone(freq, duration = 0.18, type = 'sine', when = 0, volume = 0.18, force = false) {
  if (!force && isMuted()) return
  const ac = audio()
  if (!ac) return
  const t = ac.currentTime + when
  const osc = ac.createOscillator()
  const gain = ac.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq, t)
  gain.gain.setValueAtTime(0.0001, t)
  gain.gain.exponentialRampToValueAtTime(volume, t + 0.02)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + duration)
  osc.connect(gain).connect(ac.destination)
  osc.start(t)
  osc.stop(t + duration + 0.05)
}

export const sfx = {
  pop: () => tone(660, 0.12, 'triangle'),
  correct: () => {
    tone(523, 0.12, 'triangle')
    tone(784, 0.2, 'triangle', 0.1)
  },
  wrong: () => tone(180, 0.25, 'sawtooth', 0, 0.08),
  win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.22, 'triangle', i * 0.12)),
}

export function speak(text, { rate = 0.92, pitch = 1.1, onEnd } = {}) {
  if (typeof window === 'undefined' || !window.speechSynthesis) return false
  window.speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(text)
  u.rate = rate
  u.pitch = pitch
  if (onEnd) u.onend = onEnd
  window.speechSynthesis.speak(u)
  return true
}

export function stopSpeaking() {
  if (typeof window !== 'undefined' && window.speechSynthesis) window.speechSynthesis.cancel()
}
