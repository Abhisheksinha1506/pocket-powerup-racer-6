# Playtest Notes — Pocket Powerup Racer — Milestone 6 (Fourth Playable)

## Verified (headless)

`node game/tests/smoke.js` — 20/20 PASS: data completeness
(13 events, 10 tracks, 8 cars, 8 power-ups),
track construction, title->select->race->results lifecycle,
player physics, pickups, every power-up firing, collisions,
AI driving, and an 18,000-frame stability run.

## Manual play notes

- Open `game/index.html`; Enter advances menus, arrows
  select, Enter confirms, Escape backs out.
- Throttle/steer/brake with arrows or WASD; Space/X/J fires
  the most recently collected power-up (inventory holds 2).
- Off-track driving slows the car; nitro grants speed +
  brief invulnerability; shield blocks two hits then expires;
  mines arm after 0.5 s.
- Race ends when the player completes the event's laps (or
  after a 300 s timeout); results show position, time, fans.

## Milestone context

Milestone 6 opened the race drum on Stormdrain Surge, added Tokyo Shutoko Long, DUMBO Long (work-in-progress), and Pacific Reach with its reverse, unlocked challenge tiers one and two, shipped all fifty single-player upgrades unlocked, added a statistics menu, and debuted multi-card party play plus the first Wi-Fi iteration (Race/Nitro/Clean/Drop modes).
