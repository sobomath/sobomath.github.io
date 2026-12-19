# Build rhythm & ship checklist

Native app version stays at **1.3**; each TestFlight upload bumps **Build** (`CFBundleVersion` / `CURRENT_PROJECT_VERSION`).

## Cadence

1. Land fixes on a `cursor/*-b270` branch with conventional commits.
2. Run automated gates before asking for Archive:
   - `bash scripts/check_static.sh` (or the subset that covers your change)
   - `node scripts/check_dogfood_readiness.js` before dogfood builds
3. Bump Build in the same PR that ships the dogfood binary:
   - `MathGames/Info.plist` → `CFBundleVersion`
   - `MathGames.xcodeproj/project.pbxproj` → `CURRENT_PROJECT_VERSION`
   - `MathGames/WebContent/index.html` → settings stamp `v1.3 · Build N`
4. Push → open/update PR → Mac: `git pull` → Archive → TestFlight.

## Ship checklist (dogfood)

- [ ] Storage bridge smoke: `node scripts/test_swift_bridge.js`
- [ ] Dogfood readiness: `node scripts/check_dogfood_readiness.js`
- [ ] Teachable line: `node scripts/check_teachable_main_line.js`
- [ ] Teacher automated precheck: `python3 scripts/check_teacher_review.py --automated-only`
- [ ] Build number bumped and visible in Settings
- [ ] [`DOGFOOD_SIGNOFF.md`](DOGFOOD_SIGNOFF.md) Build under test row updated
- [ ] No fake teacher approvals in `content-review-signoff.json` / `teacher-sample-pack.json`
- [ ] Cold start: seamless LaunchScreen handoff on iOS (one still twin → single exit); home shows one primary next-lesson CTA in onboard mode
- [ ] Energy / streak / XP survive background → relaunch (storage fill-missing)

## Ship checklist (App Store)

Use [`ASC_LAUNCH_KIT.md`](ASC_LAUNCH_KIT.md) + [`LAUNCH_EXECUTION.md`](LAUNCH_EXECUTION.md). Do not submit until dogfood cohort + teacher sample pack are green.
