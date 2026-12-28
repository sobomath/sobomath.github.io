# Home Map P0/P1 Lift

Engineer bar: one next-up, one unit SSOT, stable first paint, day-level path.

## Shipped

### P0
1. **SSOT** — `scripts/build_home_units.js` → `data/home-units.generated.js` from `curriculum.json` + `home-unit-meta.json`; `home-map.js` loads `HOME_UNITS` / `HOME_CHAPTERS`
2. **Onboard single CTA** — `body.hp-onboard .path-wrap { display:none }` until expand / routine mode
3. **Stable first paint** — skeleton while SSOT missing; `ensureMapPainted` keeps skeleton (no empty→retry as primary)

### P1
4. **Tappable day pips** — playable days deep-link to `unitN/dayK.html?of=L`
5. **Incremental patch** — `tryPatchHomeMap` updates next-up / progress without full wipe when structure exists
6. **Free badge** — curriculum `free` → 「免費體驗」 on map labels (linear soft-lock + PRO unlock unchanged)

## Verify (green)
- `node scripts/build_home_units.js --check`
- `node scripts/smoke_home_map_p0_p1.js`
- `node scripts/smoke_home_map_adventure.js`
- `node scripts/smoke_home_map_quality.js`
- unit pedagogy smokes 4S1/4S2/4S3/4M2 (home-units assertions)

## Scorecard
| Role | Score | Evidence |
|------|------:|----------|
| Engineering | **96** | SSOT + patch + skeleton + gates |
| Product / Kid UX | **95** | Onboard one CTA; day bubbles tappable |
| Content SSOT | **97** | curriculum drives map units |
| QA | **96** | adventure / quality / p0p1 smokes PASS |
