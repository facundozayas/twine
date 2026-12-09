// ─── Reunion countdown (TEMPORARY) ───────────────────────────────────────────
// Janina flies back from Vietnam via Frankfurt.
// Last leg: Lufthansa LH184, FRA 11:45 → BER 12:55 (Berlin time), Sat 12 Dec 2026.
// The instant is fixed with its UTC offset, so the countdown is right on any
// phone, whatever its timezone (e.g. Vietnam).
// To remove the feature: delete this folder and the two `reunion` lines in
// App.jsx and BottomNav.jsx.

export const REUNION = {
  arrival: new Date('2026-12-12T12:55:00+01:00'),
  flight: 'LH184',
  from: 'Frankfurt (FRA)',
  to: 'Berlin (BER)',
  departs: '11:45',
  lands: '12:55',
  dateLabel: 'Saturday, 12 December',
}

// The tab hides itself 2 days after she lands
const HIDE_AFTER_MS = 2 * 24 * 60 * 60 * 1000

export const isReunionActive = (now = Date.now()) =>
  now < REUNION.arrival.getTime() + HIDE_AFTER_MS
