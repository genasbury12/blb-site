# Morning Mission: plan and architecture

Morning Mission turns the family's original **Ready Race Morning** artifact into a premium superhero routine game for children ages 3 to 7. The original artifact is untouched: this is a separate development version, published as its own artifact.

## Product principles

- One mission at a time. The child leaves the screen, does the real task, comes back, presses Done and celebrates.
- Progress is always visible and always positive: power stars, a hero who gains gear, a brighter sunrise, a treasure chest at the end.
- No penalties, lost streaks, countdown pressure, ads, paid rewards or manipulative mechanics. The sunrise timer only shows the sun climbing. Nothing happens when it runs out.
- The child never needs to read: spoken instructions, pictures for every mission, big buttons and a replay button.
- Minimal personal data: an optional first name or nickname, nothing else. No photos, birthdays or last names.
- Parent recordings stay private (see Storage below).

## Phases

| Phase | Scope | Status |
| --- | --- | --- |
| 1 | Superhero experience, gear progression, working voice clips, parent routine editor, PIN, history, export and delete | Built and tested (0.1, 0.2) |
| 2 | Persistent achievement collection, cosmetic unlocks after set numbers of routines, real-world reward list, customizable companion | Built and tested (0.3) |
| 3 | Race Car Rally, Dinosaur Discovery, Space Explorer, Enchanted Kingdom, Construction Crew themes | Next |
| 4 | Bedtime, cleanup and after-school routine types | Planned |
| 5 | Commercial onboarding, purchase access, multiple child profiles, standalone hosting | Planned |

## Architecture (Phases 1 and 2)

Plain ES modules, no build step, all art drawn in SVG. Files live in `morning-mission/app/` and are published as a multi-file artifact.

| File | Role |
| --- | --- |
| `index.html` | Shell: scene layer, screen, overlays, grown-up corner, modal, confetti canvas |
| `css/app.css` | Child game styles, responsive layouts, calm motion mode, grown-up styles |
| `js/main.js` | Boot, home, mission flow, celebrations, finale chest, pause and help, routine picker, play again, new-day reset, timers, wake lock, Grown-ups entry |
| `js/parent.js` | First-time setup, PIN keypad, routine editor (drag and drop), voice studio, hero editor, settings, export and delete |
| `js/theme-hero.js` | Superhero theme: scene, hero with five gear layers, gear order, words and spoken lines. Theme registry for later themes |
| `js/icons.js` | 24 original mission pictures |
| `js/audio.js` | Voice engine: clip rotation, device voice fallback, sequences, synthesized sound effects, microphone and file checks |
| `js/collection.js` | Phase 2 rules: badges, unlock checks, real-world reward progress, practice-run detection, badge and reward pictures |
| `js/companion.js` | The buddy: four kinds, seven colors, four outfits, drawn in SVG |
| `js/treasures.js` | The child's My treasures room: hero closet, buddy, badges, rewards |
| `js/state.js` | Data model, defaults (the original seven steps), upgrade of older saved data, PIN hashing |
| `js/store.js` | Storage layer: Claude account, device, or memory |
| `audio/original/*.mp3` | The ten recordings extracted from the original artifact |

### Theme architecture

A theme supplies `sceneSvg()`, `heroSvg(look, id)`, `setGear(svg, count)`, a `gear` list, `words` (mission terminology) and `line(kind, vars)` for spoken lines. `THEMES` in `theme-hero.js` is the registry. New themes in Phase 3 add an object with the same shape; the child flow and the grown-up corner do not change.

### Gear progression

Five pieces in order: hero armor, power suit, super speed, lightning shield, rocket boots. `gearFor(done, total)` spreads the first four pieces across the routine and always saves rocket boots for the final mission, so every routine length ends fully powered up.

### Collection rules (Phase 2)

- Everything is earned by adding up finished routines. Nothing is random, nothing is bought, and nothing is taken away for a missed day. There are no streaks.
- `recordMorning()` runs once when a routine is finished. It adds the stars, moves every grown-up reward forward by one, and returns what is new for the treasure chest.
- A routine finished a second time on the same day is a practice run. It celebrates but adds nothing, so repeated tapping cannot farm prizes.
- Closet unlocks live on the theme (`theme.unlocks`, `theme.slots`, `capeIcon`, `headIcon`), so each Phase 3 theme brings its own cosmetics. Badges and the buddy are shared by all themes.
- Saved data is version 2: `companion`, `outfit`, `progress` (missions, weekdays, routines tried, last finished date per routine, badges, items) and `rewards`. Older saved data is upgraded on load.

### Storage

`openStore()` picks the best backend and tells the parent which one is in use:

1. **Claude account** (inside a Claude artifact, signed in): the artifact database's `data/users/<id>/` folder. It is private to the signed-in person, even from the artifact's owner, and follows them to any device signed in to the same account.
2. **This device** (standalone hosting, or the account store did not answer): IndexedDB in this browser.
3. **Memory** (storage blocked): nothing survives closing the page, and the app says so.

Recordings are stored as base64 chunks of 180,000 characters per document (`clip-<id>-<n>`), under the 256 KiB document limit. Clips are capped at 30 seconds and 2.5 MB.

### Voice

Each spoken moment (greeting, mission instruction, praise, encouragement, halfway, one more to go, final) looks for an enabled family recording first: mission-specific, then general, taking turns so the same clip does not play twice in a row. With no recording it reads the words aloud with the device voice (can be turned off). The original ten clips are built in as praise, "one more" and final clips and can be switched off, removed and restored.

## Production architecture (Phase 5 proposal)

The Claude artifact is a good private family tool and test bed. It cannot be sold as a product on its own: buyers would need Claude accounts, the microphone is blocked, and there is no way to take payment. The simplest production setup:

- **App:** the same front end as an installable PWA on its own domain (static hosting on Netlify or Cloudflare Pages). The microphone works there, so parents can record inside the app.
- **Offline first:** IndexedDB stays the primary store so mornings work without a connection.
- **Accounts and sync:** Supabase Auth (email magic link) plus a Postgres table per family and a private Storage bucket for recordings, with Row Level Security so each family reads only its own rows and files, and short-lived signed URLs for playback.
- **Payments:** Stripe Checkout for a one-time purchase or subscription, with a signed webhook that grants an entitlement row. Test mode until owner approval.
- **Privacy:** no child data beyond a nickname, a children's privacy review (COPPA in the US) before launch, a written privacy policy, and data export and deletion that also remove cloud copies.

This matches the vendors already chosen for The BOSS Business System (Supabase, Stripe), so one set of accounts covers both products.
