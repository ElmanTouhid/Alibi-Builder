// =====================================================
//  detective.js — all the "brain" logic of the game.
//  No React here: just plain JavaScript functions.
// =====================================================

// Make a short random id, e.g. "lq2x8k3fa1b"
export function makeId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6)
}

// "19:30" -> 1170 (minutes since midnight). Easier to compare times as numbers.
export function toMinutes(time) {
  const [h, m] = time.split(":").map(Number)
  return h * 60 + m
}

// Do two time ranges overlap? (A starts before B ends AND B starts before A ends)
function overlaps(a, b) {
  return toMinutes(a.from) < toMinutes(b.to) && toMinutes(b.from) < toMinutes(a.to)
}

// Does a time slot include one exact moment (when the item went missing)?
// End time is exclusive, so back-to-back slots (ends 14:00 / starts 14:00) don't both count.
function covers(slot, time) {
  const t = toMinutes(time)
  return toMinutes(slot.from) <= t && t < toMinutes(slot.to)
}

// Is this alibi place the same spot as the case location?
// Matches whole words only, so "a" or "bus" can't match by accident.
function sameSpot(placeA, placeB) {
  const x = placeA.trim().toLowerCase()
  const y = placeB.trim().toLowerCase()
  if (!x || !y) return false

  const [short, long] = x.length <= y.length ? [x, y] : [y, x]
  if (short.length < 3) return false

  const escaped = short.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  return new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`).test(long)
}

// ---------------- FORM VALIDATION ----------------

// Validate the "New Case" form. Returns an object of error messages.
// Empty object = no errors = form is valid.
export function validateCase(form) {
  const errors = {}
  if (form.title.trim().length < 3) errors.title = "Case title needs at least 3 characters."
  if (!form.item.trim()) errors.item = "What went missing?"
  if (!form.placeType) errors.placeType = "Pick where it happened."
  if (!form.location.trim()) errors.location = "Which exact spot? (e.g. Central Library, 2nd floor)"
  if (!form.date) errors.date = "Pick the date it went missing."
  if (!form.time) errors.time = "Around what time did it go missing?"
  if (form.description.trim().length < 10)
    errors.description = "Tell the story (at least 10 characters)."
  return errors
}

// Validate the "New Suspect" form.
export function validateSuspect(form, alibis) {
  const errors = {}

  if (form.name.trim().length < 2) errors.name = "Name needs at least 2 characters."

  const age = Number(form.age)
  if (!form.age) errors.age = "Age is required."
  else if (!Number.isInteger(age) || age < 12 || age > 100)
    errors.age = "Age must be a whole number between 12 and 100."

  if (!form.motive.trim()) errors.motive = "Why might they want the item? (even \"none\" is fine)"

  if (alibis.length === 0) errors.alibiList = "Add at least one alibi time slot."

  // Check every alibi row on its own
  const alibiErrors = alibis.map((slot) => {
    const e = {}
    if (!slot.place.trim()) e.place = "Where were they?"
    if (!slot.from) e.from = "Start time?"
    if (!slot.to) e.to = "End time?"
    if (slot.from && slot.to && toMinutes(slot.to) <= toMinutes(slot.from))
      e.to = "End time must be after start time."
    return e
  })
  if (alibiErrors.some((e) => Object.keys(e).length > 0)) errors.alibis = alibiErrors

  return errors
}

// ---------------- CONTRADICTION DETECTOR ----------------

// Finds "two places at the same time" lies inside one alibi list.
export function findOverlaps(alibis) {
  const found = []
  // only check complete, valid rows
  const valid = alibis.filter(
    (s) => s.place.trim() && s.from && s.to && toMinutes(s.to) > toMinutes(s.from)
  )
  for (let i = 0; i < valid.length; i++) {
    for (let j = i + 1; j < valid.length; j++) {
      const a = valid[i]
      const b = valid[j]
      const samePlace = a.place.trim().toLowerCase() === b.place.trim().toLowerCase()
      if (!samePlace && overlaps(a, b)) {
        found.push(
          `Claims to be at "${a.place}" (${a.from}–${a.to}) AND "${b.place}" (${b.from}–${b.to}) at the same time.`
        )
      }
    }
  }
  return found
}

// Full analysis used on the Interrogation page.
export function analyzeSuspect(caseData, suspect) {
  const clues = [] // { type: "lie" | "warning" | "info", text }
  let score = 0

  // 1. Two places at once
  findOverlaps(suspect.alibis).forEach((text) => {
    clues.push({ type: "lie", text })
    score += 40
  })

  // 2. Which alibi slots cover the time the item went missing?
  const atMissingTime = suspect.alibis.filter((s) => covers(s, caseData.time))

  if (atMissingTime.length === 0) {
    clues.push({ type: "lie", text: `Can't say where they were when it went missing (${caseData.time}).` })
    score += 30
  }

  // 3. Admits being at the exact spot when the item went missing
  atMissingTime.forEach((s) => {
    if (sameSpot(s.place, caseData.location)) {
      clues.push({
        type: "lie",
        text: `Was right at "${s.place}" exactly when the ${caseData.item} went missing!`,
      })
      score += 50
    }
  })

  // 4. Alibi at that time but nobody can confirm it
  atMissingTime.forEach((s) => {
    if (!s.witness.trim()) {
      clues.push({ type: "warning", text: `Nobody can confirm they were at "${s.place}".` })
      score += 15
    } else {
      clues.push({ type: "info", text: `${s.witness} says they were at "${s.place}".` })
    }
  })

  // 5. How badly they wanted the item (1 to 5)
  score += Number(suspect.motiveLevel) * 5
  if (Number(suspect.motiveLevel) >= 4)
    clues.push({ type: "warning", text: `Really wanted it: "${suspect.motive}".` })

  score = Math.min(score, 100)

  let verdict = "ALL CLEAR"
  if (score >= 60) verdict = "LIKELY TOOK IT"
  else if (score >= 30) verdict = "NEEDS ANSWERS"

  return { score, verdict, clues }
}S