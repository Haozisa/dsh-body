// All clock windows use Hong Kong time, independent of host timezone.
export function hourAt(at) { const d=new Date(at + 8 * 3600000); return d.getUTCHours()+d.getUTCMinutes()/60 }
export function inWindow(hour, start, end) {
  start = Number(start); end = Number(end)
  if (!Number.isFinite(start) || !Number.isFinite(end) || start === end) return false
  return start < end ? hour >= start && hour < end : hour >= start || hour < end
}
export function sleepInfo(state, at = Date.now()) {
  const s = state?.settings || {}, h = state?.heat || {}
  if (state?.rest?.sleeping === true) return { sleeping: true, reason: 'manual', since: state.rest.since || null }
  const sleeping = inWindow(hourAt(at), s.quietStart ?? h.quietFrom ?? 0, s.quietEnd ?? h.quietTo ?? 8)
  return { sleeping, reason: sleeping ? 'schedule' : 'awake', since: null }
}
export const isSleeping = (state, at = Date.now()) => sleepInfo(state, at).sleeping
export function defaultVitals() { return { energy: 80, fatigue: 20, comfort: 80, hunger: 20 } }
export function advanceVitals(v, hours, sleeping) {
  const out = {...defaultVitals(), ...v}; const clamp = n => Math.max(0, Math.min(100, n))
  out.energy = clamp(out.energy + (sleeping ? 5 : -2) * hours)
  out.fatigue = clamp(out.fatigue + (sleeping ? -6 : 2) * hours)
  out.hunger = clamp(out.hunger + (sleeping ? 0 : 2) * hours)
  // Comfort changes only on explicit updates; it is not derived from the two main values.
  return out
}
