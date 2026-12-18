# Claude in Chrome handoff, Dec 13 (second fix): Ramblings After Bedtime signup goes live

**Deadline: live and tested before Wednesday Dec 16, 8:00 AM ET.** An email sends readers to bossladybloggers.com/#ramblings then.

What changed since the last handoff:

- **Second fix, Dec 13 afternoon.** The first version hid Flodesk's "I am not a robot" check, which Flodesk adds after the first click. Without ticking it, nothing is sent. It now shows under the button, styled to the brand. Claude Code confirmed the fix on the live site: ticking the check showed "Thank you for subscribing!" and the test address landed in the segment.

- **The Ramblings signup on the homepage is now Flodesk's real form.** The old placeholder form only showed "You're in." and never added anyone to Flodesk. It is archived in the repo (motion-site/archive/ramblings-placeholder-form-dec13.html).
- The new form is Flodesk's own code for "Ramblings After Bedtime (Inline, Site)" (form id 6b1876e1ad1eea3720ef6a3d), copied from Flodesk and styled to the brand. It adds people to the Flodesk segment "Ramblings After Bedtime".
- After signup, Flodesk shows its own message: "Thank you for subscribing!"
- **Only the homepage changed.** Every other page stays as it is.

**Gen approved publishing. Publish as soon as the homepage is in. Don't wait for another yes.**

Review page (version 121 or later): https://claude.ai/artifact/UzinkwXnnytCL8r48txB6U

---

## Rules

- Never change Gen's copy. If something reads wrong, write it down and ask Gen.
- Paste straight over the existing page (Gen, Dec 9). Never delete a page.
- Publishing in Showit is approved. Don't turn on ThriveCart live mode, checkouts or any coupon.
- No em dashes, en dashes or emojis in anything you type.
- Only use code from the review page above. Don't edit code in Showit by hand.
- Never add existing subscribers to the Ramblings segment. Only the one test address below goes in, and it comes out again.

---

## Steps

### 1. Put the homepage in

1. In Showit, open the home page (`/`).
2. Click the page name (not a canvas) so the page's settings show in the right panel.
3. On the review page, open the **home** entry and tap **Copy Showit code**.
4. In Showit, open **Advanced Settings**, then **Custom Head HTML**. Replace everything there with the copied code.
5. Save.

### 2. Publish

Click Publish in Showit.

### 3. Check it live

Open https://bossladybloggers.com/#ramblings in Chrome (hard refresh). Check at desktop width and at phone width (Chrome's device toolbar, iPhone size).

- The page scrolls to the Ramblings After Bedtime section with Gen and Adri's photo.
- The form shows two fields, First name and Email address, and a berry button "Send Me Your Ramblings".
- After the first click on the button, an "I am not a robot" check with a tick box appears under it.
- The words "Subscribe" and "Sign up with your email address to receive news and updates." do **not** show.
- The banner above the navigation still says Ramblings After Bedtime, and its button still lands on this section.
- Open Chrome DevTools, Console. No red errors that mention flodesk.

### 4. The 3-step test

1. **Sign up on the live site.** In the Ramblings form, enter the first name "Test" and Gen's own email with `+ramblingstest` added before the @. Click Send Me Your Ramblings. An "I am not a robot" check appears under the button: tick it. The form should change to "Thank you for subscribing!"
2. **Check the segment count went up by one.** Before you sign up, open Flodesk, Audience, Segments and write down the subscriber count of "Ramblings After Bedtime" (it was 0 on Dec 13 after Claude Code's own test). After you sign up, refresh that page. The count should be one higher, and the test address should be in the segment. If Flodesk asks the subscriber to confirm by email first, open that email in Gen's inbox and confirm, then check again.
3. **Remove the test subscriber.** In Flodesk, open the test subscriber (search for `+ramblingstest`), remove them from the "Ramblings After Bedtime" segment, then delete that test subscriber. Refresh Segments and confirm the count is back to where it started.

If step 1 shows no thank you message, or step 2 doesn't go up, stop. Write down what happened, at which width, and any console errors, and send it back to Claude Code. Don't fix it in Showit by hand.

### 5. Log it

Add a comment to Gen's ClickUp task "Personal brand update: family sections + new Gen & Adri page" (https://app.clickup.com/t/1dfwh7kjvwr) saying the homepage was re-pasted and published on Dec 13 for the real Ramblings form, plus the results of the 3-step test. Create a task in the list Boss Lady Bloggers Website for any problem found.

---

Note for Gen: Flodesk shows a yellow "Your payment hasn't gone through" banner. If the account lapses, forms can stop collecting signups, so update billing before Wednesday.
