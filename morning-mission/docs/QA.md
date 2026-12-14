# QA results (Phases 1 and 2)

Last run on 2026-12-14 (version 0.3.0). Every check below was executed by an automated browser, not assumed.

## 1. Full journey, three screen sizes

Script: `tests/e2e.cjs` (Node Playwright with the pre-installed Chromium, a fake microphone, local static server). It runs a parent's first setup through a child's completed morning, then history, export and delete.

```
python3 -m http.server 8765 -d app
NODE_PATH=$(npm root -g) node tests/e2e.cjs http://localhost:8765/ tablet    # 1180x820
NODE_PATH=$(npm root -g) node tests/e2e.cjs http://localhost:8765/ portrait  # 820x1180, touch
NODE_PATH=$(npm root -g) node tests/e2e.cjs http://localhost:8765/ phone     # 390x844, touch
```

| Check | Tablet | Portrait | Phone |
| --- | --- | --- | --- |
| first visit opens the setup welcome | Pass | Pass | Pass |
| setup states where data is stored (device storage outside Claude) | Pass | Pass | Pass |
| hero preview shows all five gear pieces | Pass | Pass | Pass |
| setup lists the two starter routines | Pass | Pass | Pass |
| mismatched PINs are rejected | Pass | Pass | Pass |
| non-numeric PIN is rejected | Pass | Pass | Pass |
| PIN saved and setup reaches the last step | Pass | Pass | Pass |
| setup offers Set up my routines | Pass | Pass | Pass |
| Set up my routines opens the routine list straight from setup | Pass | Pass | Pass |
| home greets the child by nickname | Pass | Pass | Pass |
| hero starts with no gear on a new morning | Pass | Pass | Pass |
| settings saved with a hashed PIN only | Pass | Pass | Pass |
| the Grown-ups button is labeled on the home screen | Pass | Pass | Pass |
| tapping Grown-ups opens the PIN keypad | Pass | Pass | Pass |
| wrong PIN is refused | Pass | Pass | Pass |
| correct PIN opens the grown-up corner | Pass | Pass | Pass |
| Today has an Edit this routine button | Pass | Pass | Pass |
| today's routine can be switched to School mornings | Pass | Pass | Pass |
| school routine keeps the original seven steps in order | Pass | Pass | Pass |
| add a mission from the illustrated picker | Pass | Pass | Pass |
| move a mission up with the arrow button | Pass | Pass | Pass |
| drag and drop reorders missions | Pass | Pass | Pass |
| remove a mission | Pass | Pass | Pass |
| a routine without a name is not saved | Pass | Pass | Pass |
| routine saved | Pass | Pass | Pass |
| saved order and renamed mission persist in the editor | Pass | Pass | Pass |
| voice studio offers in-page recording where the microphone is allowed | Pass | Pass | Pass |
| an in-page recording can be made and is ready to save | Pass | Pass | Pass |
| the new recording previews | Pass | Pass | Pass |
| in-page recording saved | Pass | Pass | Pass |
| recording bytes stored privately in the app's own storage | Pass | Pass | Pass |
| a chosen audio file is measured before saving | Pass | Pass | Pass |
| replace swaps the recording for the uploaded file | Pass | Pass | Pass |
| encouragement clip added from a file | Pass | Pass | Pass |
| a saved recording plays from the list | Pass | Pass | Pass |
| deleting a recording removes it and its stored bytes | Pass | Pass | Pass |
| a recording can be switched off | Pass | Pass | Pass |
| removing an original clip offers restore | Pass | Pass | Pass |
| original clips restore | Pass | Pass | Pass |
| a file that is not audio is refused | Pass | Pass | Pass |
| hero look saved | Pass | Pass | Pass |
| voice speed preference saved | Pass | Pass | Pass |
| the grown-up can choose and name the buddy | Pass | Pass | Pass |
| the Rewards tab starts empty, with the badge list | Pass | Pass | Pass |
| a reward needs a name | Pass | Pass | Pass |
| grown-up rewards are added with a picture and a goal | Pass | Pass | Pass |
| a reward can be edited | Pass | Pass | Pass |
| home shows today's chosen routine | Pass | Pass | Pass |
| the child can see every routine from the home screen | Pass | Pass | Pass |
| choosing a routine on the home screen switches to it | Pass | Pass | Pass |
| switching back works | Pass | Pass | Pass |
| first mission is shown on its own | Pass | Pass | Pass |
| the chosen buddy joins the mission screen | Pass | Pass | Pass |
| gentle sunrise timer is visible | Pass | Pass | Pass |
| the parent's greeting recording plays first | Pass | Pass | Pass |
| mission instruction is spoken | Pass | Pass | Pass |
| Hear again replays the instruction | Pass | Pass | Pass |
| help explains the mission and points to a grown-up | Pass | Pass | Pass |
| pause works | Pass | Pass | Pass |
| resume returns to the same mission | Pass | Pass | Pass |
| Done shows a celebration | Pass | Pass | Pass |
| first mission equips the first gear piece | Pass | Pass | Pass |
| Oops undoes the last mission | Pass | Pass | Pass |
| a double tap on Done counts once | Pass | Pass | Pass |
| a mission with a ring timer shows its ring | Pass | Pass | Pass |
| after a refresh the routine offers Keep going | Pass | Pass | Pass |
| progress survives a refresh | Pass | Pass | Pass |
| Keep going resumes at the right mission | Pass | Pass | Pass |
| halfway celebration is spoken | Pass | Pass | Pass |
| the original 'one more' clip plays before the last mission | Pass | Pass | Pass |
| the original per-mission praise clips play | Pass | Pass | Pass |
| gear builds up mission by mission (1,2,3,3,4,4) | Pass | Pass | Pass |
| the last mission opens the finale | Pass | Pass | Pass |
| the hero is fully powered up at the end | Pass | Pass | Pass |
| the treasure chest opens with the day's stars | Pass | Pass | Pass |
| the chest shows the new closet item and badges | Pass | Pass | Pass |
| a grown-up reward that is now ready appears in the chest | Pass | Pass | Pass |
| a final celebration recording plays | Pass | Pass | Pass |
| home shows the morning is done, with Play again and the chest to revisit | Pass | Pass | Pass |
| power stars are added to the collection | Pass | Pass | Pass |
| My treasures shows that one reward is ready | Pass | Pass | Pass |
| My treasures opens from the home screen | Pass | Pass | Pass |
| the treasure room shows one ready reward and one in progress | Pass | Pass | Pass |
| one closet item is unlocked and the rest show how far away they are | Pass | Pass | Pass |
| tapping a locked item says how many more mornings it needs | Pass | Pass | Pass |
| the child can put on the star cape | Pass | Pass | Pass |
| wearing a closet item is saved and earns the Hero style badge | Pass | Pass | Pass |
| three badges are shown as earned | Pass | Pass | Pass |
| the child can change the buddy | Pass | Pass | Pass |
| the home screen shows the new cape and buddy | Pass | Pass | Pass |
| tapping the buddy makes it talk | Pass | Pass | Pass |
| the finished morning survives a refresh | Pass | Pass | Pass |
| history shows the completed morning and an average | Pass | Pass | Pass |
| today's status shows the finish time | Pass | Pass | Pass |
| Play again starts a fresh run at the first mission | Pass | Pass | Pass |
| playing again on the same day is a practice run: no extra stars or reward progress | Pass | Pass | Pass |
| a new day starts with fresh missions | Pass | Pass | Pass |
| Mark as given hands the reward over and starts it again | Pass | Pass | Pass |
| the grown-up sees which badges were earned and when | Pass | Pass | Pass |
| switching treasures off hides My treasures from the child | Pass | Pass | Pass |
| Start treasures over clears stars, badges and outfit but keeps rewards | Pass | Pass | Pass |
| export downloads history, settings without the PIN, and the parent's recording | Pass | Pass | Pass |
| delete needs the word DELETE | Pass | Pass | Pass |
| after deleting, setup starts again | Pass | Pass | Pass |
| no stored data is left (0 items) | Pass | Pass | Pass |
| after a reload the app is still fresh | Pass | Pass | Pass |
| no page errors | Pass | Pass | Pass |

Totals: tablet 107/107, portrait 107/107, phone 107/107.

## 2. Inside the Claude artifact viewer

Run in the artifact viewer emulator with the `db`, `user` and `downloads` capabilities, which is how the published artifact runs.

| Check | Result |
| --- | --- |
| Inside Claude, data goes to the private account folder (setup shows the account storage note) | Pass |
| Setup saved to the account and home opens | Pass |
| Voice studio explains the microphone is blocked here and offers files | Pass |
| No Record button is shown where recording cannot work | Pass |
| Uploaded recording saved to the account | Pass |
| The uploaded greeting plays in the artifact | Pass |
| After reopening, today's progress is restored from the account | Pass |
| One finished mission restored | Pass |
| PIN restored from the account | Pass |
| The uploaded recording is still listed after reopening | Pass |
| Export hands the file to Claude's download step | Pass (after fix) |
| No page errors (wake lock is skipped where the frame does not allow it) | Pass (after fix) |
| 0.3.0: the buddy stands on the home screen | Pass |
| 0.3.0: a finished routine opens a chest with the new cape and badges | Pass |
| 0.3.0: the star cape can be worn from My treasures | Pass |
| 0.3.0: after reopening, the outfit, power stars and three earned badges come back from the account | Pass |
| 0.3.0: no page errors | Pass |

## 3. Bugs found by testing and fixed

From Phase 2 screenshots (0.3.0):

- On phones, the new chest tiles pushed the hero off the top of the finale. Tiles are smaller on phones and fit one row.
- In the treasure room on portrait screens the buddy floated far from the hero. It now stands beside the hero.
- On short screens the buddy at the finale was as big as the hero, and the open chest lid was cut off. The buddy now scales with the hero and the chest fits the screen height.

From the owner's first try (0.2.0):

- Routine editing was hidden behind an unexplained press-and-hold gear. Replaced with a labeled Grown-ups button, a Set up my routines step at the end of setup, and Edit this routine on the Today tab.
- There was no way to pick a routine from the game. Added a routine picker on the home screen.
- After the treasure chest there was no way to play again until the next day. Added Play again, made each new day start fresh even if the page stays open, and stopped voices when going back to Hero HQ.
- On phones the hero could overlap the home panel. The hero now fits its space.

From automated testing (0.1.0):


- The celebration card covered the hero at the moment a new gear piece appeared. It now sits over the mission card.
- The open treasure chest lid and the flying hero overlapped the finale title. Landscape now uses a two-column finale; portrait gives the hero its own row.
- Grown-up tabs were cut off on phones. They now wrap.
- The mission ring menu was cut off on tablets. Label shortened.
- Export never finished inside Claude because the download waits for the viewer's confirmation. The page now says so and falls back to copyable text if declined.
- Wake lock raised a permission error inside the artifact frame. It is now skipped where not allowed.
- A cached empty answer from account storage could have sent a returning parent back to setup. The store now asks again for a live answer first.
- The original round star shield looked too close to a famous comic shield, and the default blue suit with red cape was too close to another. Both replaced with original designs.

## 4. Not yet tested

- Physical iPad, iPhone and Android devices (audio behavior on iOS Safari in particular).
- A real screen reader pass (labels and roles are in place but were not checked with VoiceOver or TalkBack).
- Two devices signed in to the same Claude account at the same time.
- The published artifact itself on claude.ai (the emulator matches its frame and capabilities, but the owner should open it once on a tablet).
