# Morning Mission (development version)

A superhero morning routine game for children ages 3 to 7, built from the original Ready Race Morning artifact. This folder is outside `site/`, so it is not deployed with the Boss Lady Bloggers website.

- `app/` is the game. Open `app/index.html` through any static server, or use the published Claude artifact (private to the owner until shared): https://claude.ai/artifact/1GqFXARdTwkSntehuSRG6C
- `tests/e2e.cjs` is the end-to-end test.
- `docs/PLAN.md` covers phases, architecture and the production proposal.
- `docs/LIMITATIONS.md` lists what does not work yet and why.
- `docs/QA.md` has the test results.
- `docs/CHANGELOG.md` is the changelog.
- `docs/original-ready-race-morning.stripped.html` is the original artifact's code without its audio, kept for reference.

Run locally:

```
python3 -m http.server 8765 -d app
NODE_PATH=$(npm root -g) node tests/e2e.cjs http://localhost:8765/ tablet
```
