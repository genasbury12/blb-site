# Known limitations (Phase 1 development version)

Each item says what was verified and what to do about it.

## Inside a Claude artifact

| Limitation | Verified how | Effect and workaround |
| --- | --- | --- |
| No microphone. The artifact frame does not grant microphone access, so recording inside the page is impossible. | Capability probe in the artifact viewer: permission policy reports the microphone as not allowed, `getUserMedia` fails. | The voice studio hides the Record button and asks parents to record in their phone's voice recorder app (Voice Memos, Recorder) and pick the file. Tested end to end: upload, measure, save, play, reopen. In-page recording works when the app is hosted on its own site. |
| Recordings and progress follow the parent only when signed in to Claude. | Tested in the artifact viewer with account storage: setup, PIN, an uploaded recording and today's progress all came back after reopening. | Each Claude account has its own private copy. A second parent on a different Claude account starts fresh. Shared family accounts are a Phase 5 feature. |
| Viewers who are not signed in, or whose account storage does not answer, fall back to this device's browser storage. | Fallback path tested locally (IndexedDB). | The grown-up corner shows which storage is in use. |
| Export goes through Claude's download step, which may ask the viewer to confirm. | Tested in the artifact viewer: the file is handed over and the page waits for the confirmation. | If the download is declined, the page shows the export as text to copy. |
| Screen wake lock is not allowed in the artifact frame. | Permission policy check in the artifact viewer. | The app skips it there. On a tablet, set auto-lock to a longer time during mornings. It works on a standalone site. |

## General

- **Device voice quality** depends on the device. It is only a fallback for moments without a family recording.
- **One child profile.** Multiple children are planned with Phase 5 accounts.
- **Rewards are tracked, not delivered.** The app counts toward a grown-up reward and says when it is ready. Giving it is up to the grown-up, who then taps Mark as given.
- **Badge dates use the device clock.** Changing the device date can change which day a routine counts for.
- **Other themes** are listed by name on the Hero tab as coming later. They are not selectable.
- **The original clips were not transcribed.** They are used as praise for each step, "one more to go" and the final celebration, matching how the original page used them.
- **Timer while the page is closed.** If the page is closed mid-routine and reopened, the time away counts toward that morning's duration. Pauses inside the app do not count.
- **Fonts** load from Google Fonts. Without a connection the app falls back to system fonts.
- **Not yet tested on physical devices.** Tablet and phone sizes were tested with an emulated browser (touch enabled). A pass on a real iPad and Android phone is still needed, especially for audio on iOS Safari.
