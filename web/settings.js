// What the player has chosen, kept apart from the save so a fresh start keeps them.
const KEY = 'open-late:settings'
const calm = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches
const contrast = typeof matchMedia === 'function' && matchMedia('(prefers-contrast: more)').matches
export const defaults = { quality: 'auto', music: .7, effects: .8, voice: .9, muted: false, captions: true, motion: !calm, steady: calm, contrast, wants: false, bend: 'hand', easy: false, big: false, nosteal: false }

export function loadSettings() {
  const s = { ...defaults }
  try {
    const kept = JSON.parse(localStorage.getItem(KEY) ?? '{}')
    for (const k in defaults) if (typeof kept[k] === typeof defaults[k]) s[k] = kept[k]
  } catch { /* A private window, or nonsense: the defaults are fine. */ }
  for (const k of ['music', 'effects', 'voice']) s[k] = Math.min(1, Math.max(0, Number(s[k]) || 0))
  return s
}
export function keepSettings(s) { try { localStorage.setItem(KEY, JSON.stringify(s)) } catch { /* Nowhere to keep them. */ } }

// A guess at what this machine can draw. The engine moves down a tier by itself if it's wrong.
export function guessTier(gl) {
  const touch = matchMedia('(pointer: coarse)').matches, cores = navigator.hardwareConcurrency ?? 4
  const info = gl?.getExtension('WEBGL_debug_renderer_info'), name = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : ''
  if (/swiftshader|llvmpipe|software/i.test(name)) return 'low'
  if (touch) return cores >= 6 ? 'medium' : 'low'
  if (/apple m\d|apple gpu|nvidia|radeon rx|geforce|arc\(/i.test(name)) return 'high'
  return cores >= 8 ? 'medium' : 'low'
}
