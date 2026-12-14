# Changelog

## 0.3.0 (2026-12-14) Phase 2: treasures, buddy and grown-up rewards

### For the child
- **My treasures:** a new room, opened from the home screen, with the hero closet, the buddy, badges and grown-up rewards. Every tile speaks when tapped, so a child who cannot read can use it.
- **Hero closet:** 11 cosmetic items unlock after a set number of finished routines: 4 cape patterns (stars, stripes, comet, rainbow), 3 hats and wings (headband, wings, crown) and 4 buddy outfits (scarf, party hat, bow, cape). The first unlocks after one routine, the last after 50. Locked items show how many more mornings they need and say it out loud.
- **Badges:** 12 badges for finishing missions and routines, collecting power stars, trying two routines, wearing something from the closet and finishing on every day of the week. Missed days never count against a badge.
- **Buddy:** a companion (puppy, kitty, baby dragon or robot, 7 colors, a name) who stands next to the hero at home, during missions and at the finale. It cheers when Done is tapped and talks when tapped.
- **Treasure chest news:** the chest now shows what is new: closet items, badges and any grown-up reward that just became ready, each spoken aloud.
- **Practice runs:** playing the same routine again on the same day celebrates as usual but does not add stars, unlocks or reward progress, so tapping Done cannot farm prizes.

### For grown-ups
- **Rewards tab:** add up to 6 real-world rewards with a picture and a goal of 1 to 30 finished routines. Edit, delete, and Mark as given, which starts the reward again from zero. Ready rewards show a number on the child's My treasures button.
- **Achievement overview:** every badge with its earned date or progress, and the closet unlock schedule.
- **Controls:** show or hide My treasures and badge news, show or hide the buddy, and Start treasures over (clears stars, badges, closet items and outfit; keeps history and rewards).
- **Buddy settings** on the Hero tab: kind, color and name.
- Mornings finished in earlier versions count toward the new unlocks.
- Tests: 107 checks, passing at all three sizes.

## 0.2.0 (2026-12-14) Fixes from the first family try

- **Grown-ups button:** a labeled button in the top corner opens the PIN keypad with one tap. Press and hold is gone. The pause screen also links to it.
- **Make the routine yours sooner:** setup now ends with Set up my routines, which opens the routine list. The Today tab has Edit this routine. The editor explains how to reorder, rename and add steps.
- **Routine picker on the home screen:** your child can tap Change to pick School mornings, Weekend mornings or any routine you build.
- **Play again:** after a finished morning, the home screen offers Play again and still lets your child reopen the treasure chest.
- **New day:** a morning from an earlier day is cleared automatically, including when the page stays open overnight.
- **Quieter finish:** spoken lines stop when going back to Hero HQ.
- **Phone layout:** the hero no longer overlaps the home panel.
- Tests: 83 checks, passing at all three sizes.

## 0.1.0 (2026-12-13) Phase 1: superhero morning, development version

Separate development version of the original Ready Race Morning artifact. The original artifact was read, not changed.

### Kept from the original
- The seven steps in the same order (underwear, shirt, pants, socks, shoes, teeth, coat) as the School mornings routine.
- All ten family voice recordings, extracted unchanged, now used as built-in praise, "one more to go" and final clips.
- A routine timer and a Done button for every step.

### Child experience
- Full-screen superhero game: layered sunrise city that brightens as missions are done, Hero HQ tower, original hero character.
- Customizable hero: suit, cape and mask, skin, hair color and five hair styles.
- One illustrated mission at a time with a large Done button, Hear again and Help.
- Five gear upgrades (armor, power suit, super speed, lightning shield, rocket boots) that appear as missions are done, always ending fully powered up.
- Power stars, flying star, celebration card with "Oops, not done yet" undo, confetti, halfway and last-one moments.
- Treasure chest finale with the day's stars and the collection total.
- Spoken greeting, instructions and praise, rotating between family recordings, with the device voice as a fallback.
- Optional gentle sunrise timer or elapsed time, and optional per-mission ring timer. No pressure when time runs out.
- Pause, resume, back to HQ, double-tap protection, progress kept through refresh, full-screen button, screen kept awake where allowed.

### Grown-up corner
- Press-and-hold gear button plus a 4 digit PIN (hashed, lockout after 5 wrong tries, reset with a grown-up question).
- First-time setup: welcome, hero, routines, PIN.
- Today: routine override, restart, routines completed, power stars, recent mornings and average duration per routine.
- Routines: name, days, timer, missions with 24 pictures, rename, ring timer, drag and drop and arrow reordering, add, remove, delete routine, validation.
- Voice studio: seven moments, multiple recordings each, record in the page (standalone) or add a file from the phone's recorder app (inside Claude), preview, replace, switch on or off, delete, remove and restore original clips, device voice toggle and test.
- Settings: voice, sound effects, volume, device voice speed, calm motion, change PIN, export (optionally with recordings, PIN never exported), delete all data.

### Storage and privacy
- Private Claude account storage inside the artifact, device storage elsewhere, with a plain note saying which is in use.
- Only an optional first name or nickname is collected.

### Testing
- `tests/e2e.cjs`: 75 checks, passing at tablet, portrait tablet and phone sizes.
- Artifact viewer run with account storage: 12 checks passing. See `QA.md`.
