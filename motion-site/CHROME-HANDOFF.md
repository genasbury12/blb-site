# Claude in Chrome handoff: launch the Boss Lady Bloggers motion site

Gen's free offers are her two masterclasses: **Futureproof Your Blog** and the 7 step masterclass at /free-masterclass. Those stay. The 10 freebies (each one a short training paired with a free tool, like the Foundations Builder) are no longer offered. They are off the site, and their section is archived in the repo at `motion-site/archive`.

The work happens in this order:

1. **Make first, ASAP (Claude Code and Gen).** The Futureproof Your Blog funnel needs two things. The Offers AI Can't Copy bonus is made and approved. The 30 minute training video doesn't exist yet. Nothing in the Futureproof funnel can go live until both are ready.
2. **Chrome, Part A.** Collect the missing links and IDs, and set up the forms, checkouts and booking event. This can run at the same time as step 1.
3. **Claude Code.** Gen pastes the values into Claude Code. Claude Code fills them into the build, rebuilds every page and republishes the review page.
4. **Chrome, Part B.** Put every page into Showit, add the redirects, check the site live and log the work.

Don't start Part B until Claude Code says the review page has the final code. Pasting earlier would put pages live with broken signup forms, empty Buy buttons and a delivery page with no training on it.

The review page holds every page and its paste code:
https://claude.ai/artifact/UzinkwXnnytCL8r48txB6U

---

## Rules for every Chrome session (Gen's, non-negotiable)

- Never change Gen's copy. If something reads wrong, write it down and ask Gen.
- Never delete anything. "Delete" means move it to an Archive group or folder.
- Get Gen's yes before anything that takes money, like turning on a checkout or coupon, and before changing a live redirect. Publishing in Showit is approved (Gen, Dec 8): publish as soon as the pages are in.
- No em dashes, en dashes or emojis in anything you type into her tools, including page titles, form names and button text.
- Never write "Showit" in anything a customer sees. Use "Custom Modern Website Design".
- The Fast Track call is FREE and 1.5 hours.
- Only use code from the review page above. Another Claude session has been republishing older code to that same review page. If a page there looks different from what Gen approved, stop and ask Gen.
- All website work gets saved in Gen's ClickUp list **Boss Lady Bloggers Website** (list ID 1600770000001187): https://app.clickup.com/9017179117/v/li/1600770000001187
- Log every correction Gen makes during the session in that list, and also in her ClickUp Feedback list (list ID 1600770000002061).

---

## Make first, ASAP: the bonus and the training

These come before everything else, because the Futureproof Your Blog funnel is built around them. The delivery page promises both.

**1. Offers AI Can't Copy (Bonus 1). Made and approved by Gen on 2026-11-30.**
- It's an interactive workbook at https://claude.ai/artifact/NVzebPDVJMdLZR6F396gPF
- The source is saved in the repo at `motion-site/bonuses/offers-ai-cant-copy.html`.
- The delivery page's "Open Offers AI Can't Copy" button already links to it.
- The delivery page promises it: "How to create what your audience can't make or learn on their own." It also says: "Everyone is asking the same question right now: what can I sell that people couldn't just ask ChatGPT for? This is where you start answering it for your business."
- It's built in Gen's voice and brand from her own Futureproof teaching, with no invented stories, results or numbers.
- It's private until it's shared. Chrome shares it in Part A (item 12). Gen has approved it, so that can happen now.

**2. The 30 minute Futureproof Your Blog training. Claude writes it, Gen films it.**
- Claude writes the full training: the script, the teaching slides or board, and a teleprompter version. It has 4 chapters to match the delivery page.
- The script delivers what the signup page promises, using Gen's own points:
  - what's actually happening to blogging
  - what people will continue paying for
  - the business model she would build if she were starting today
  - how to evolve without constantly starting over
- It ends by pointing to The Futureproof Blogger.
- Gen records it. Then Gen (or Chrome, if Gen hands over the file) uploads it to YouTube as **Unlisted** and notes where each chapter starts.
- The video ID and chapter times go into the values task (item 7 in Part A).

**Gen also picks Bonus 2**, the watch-to-the-end bonus. Claude can create that one too if Gen wants.

---

## Part A: collect values and set things up

Open the ClickUp list Boss Lady Bloggers Website (list ID 1600770000001187) and create one task named **Motion site: launch values for Claude Code**. Record every value below in that task as you get it, one line each, labelled with the number from this list. At the end, give Gen the task link.

Before creating anything, check whether it already exists. Reuse an existing item when it does the same job, and note that you reused it.

### Flodesk

1. **Futureproof Your Blog masterclass signup form.**
   - Name: "Futureproof Your Blog masterclass". Fields: first name and email.
   - Adds subscribers to the segment "Masterclass · Futureproof Your Blog". Create the segment if it doesn't exist.
   - Record: the form ID, which is the long ID in the form's embed code.
   - The site uses this one form in the footer of every page, twice on the home page and twice on /futureproof-your-blog. After signup the site sends people to /futureproof-your-blog-delivery, so turn off any Flodesk redirect or success page that would fight that.
2. **"Tell me when it's back" form** for /futureproof-your-blog-expired.
   - Name: "Futureproof Your Blog: notify me". Fields: first name and email.
   - Adds subscribers to the segment "Masterclass · Futureproof Your Blog · Notify".
   - Record: the form ID.
3. **Ramblings After Bedtime newsletter form (new, Dec 8).** Do this one even if the rest of Part A is already finished. Confirmed on Dec 8: neither the form nor the segment exists yet.
   - First create the segment **Ramblings After Bedtime** (Audience, Segments, New segment).
   - Then create the form: Forms, New form, **Inline** type, the same as the other website forms. Name: "Ramblings After Bedtime (Inline, Site)". Fields: first name and email.
   - Form settings: add subscribers to the segment "Ramblings After Bedtime". Turn off any redirect or success page, because the website shows its own thank you message. Publish the form.
   - Don't build a welcome email or workflow. Gen hasn't asked for one.
   - Record: the form ID, which is the long ID in the form's embed code. Give it to Gen to paste into Claude Code. It goes on the Ramblings signup at the bottom of the homepage (/#ramblings).

### ThriveCart

Build these as drafts. Show Gen the price, the product name and the thank you page, and get her yes before you make any of them live.

3. **The Futureproof Blogger, $67 launch price checkout.** This is the main Buy button on /futureproof-blogger and the button on the delivery page after the first hour. Record: the checkout URL.
4. **The Futureproof Blogger, $48.50 first hour checkout.** This is half off the regular $97. Use a coupon on the same product if ThriveCart allows it, otherwise make a separate price. Record: the checkout URL with the coupon applied.
5. **The Interactive Course Creator, $147 checkout.** The page also shows $197 as the regular price. Ask Gen which price this checkout charges if it isn't clear. Record: the checkout URL.
6. **All Access checkout** for /all-access. It may already exist. Ask Gen for the price if there's no existing product. Record: the checkout URL.

The Blogging Ladies Membership checkouts are already linked. Don't change them:
- bossladybloggers.thrivecart.com/the-blogging-ladies-membership/
- bossladybloggers.thrivecart.com/the-blogging-ladies-membership-half-off/

### ClickUp form (questionnaire on the delivery page)

7. Open the form at https://forms.clickup.com/9017179117/f/8cqeezd-85877/I8PNEPB7K8S643ASNM in ClickUp's Form view.
   - Set the redirect after submit to: `https://bossladybloggers.com/futureproof-your-blog-delivery?unlocked=1`
   - Show Gen the 4 questions and get her yes on the wording. Don't write new questions yourself.
   - Record: done, plus the questions as approved.

### Calendly

8. **FREE Fast Track Call event.**
   - 90 minutes. The name says FREE, for example "FREE Fast Track Call". Gen approves the name and description.
   - In Confirmation page settings, choose "Redirect to an external site". Enter `https://bossladybloggers.com/fast-track-confirmation` and turn on "Pass event details to your redirected page".
   - Record: the booking link. The site currently points to calendly.com/bossladybloggers/15min, which is the wrong event.

### YouTube

9. **The 30 minute Futureproof Your Blog training.** This video hasn't been made yet; see "Make first" above. Once Gen has uploaded it:
   - Check it's set to Unlisted.
   - Record: the video ID, which is the part after `v=` or after `youtu.be/`.
   - Record: the start time of each of the 4 chapters, from Gen's notes or by watching. Ask Gen if there aren't 4.
   - If the video isn't up yet when you reach this step, write "not uploaded yet" and carry on.
10. **Past Fast Track call recordings** for the /apply page. These are optional; the section stays hidden until there's at least one.
    - Record: each link, with an optional caption Gen approves, like "Amie, money blogger".
    - Only use videos Gen confirms she wants public.

### Bonus 2

11. **Bonus 2:** Gen picks the watch-to-the-end bonus. Record: the name, a one line description in her words and the URL, or "Claude to create" if Gen wants Claude to make it.

### Offers AI Can't Copy

12. **Share the bonus.** Gen approved it on 2026-11-30.
    - Open https://claude.ai/artifact/NVzebPDVJMdLZR6F396gPF in Gen's signed in Chrome.
    - Use the page's Share menu to set it so anyone with the link can view it.
    - Open the link in a private window to confirm it loads without signing in.
    - Record: done.

The 10 freebies are no longer offered and are off the site. Leave their Flodesk landing pages and forms as they are unless Gen asks. Never delete them.

### End of Part A

Give Gen the ClickUp task link and say: "Paste this task into Claude Code so it can fill these into the site and rebuild the pages." Stop there.

---

## Between the parts: Claude Code

Gen pastes the values task into Claude Code. This step waits until the training video is uploaded and Offers AI Can't Copy is approved. Claude Code:
- fills every value into the build in `motion-site/site`, including the training video, its chapters and the Offers AI Can't Copy link
- rebuilds every page and checks them on phone and desktop
- republishes the review page
- tells Gen it's ready for Part B

---

## Part B: Showit, redirects, live checks

### 1. Before you touch any page

- Make a copy of the current Showit site, or duplicate each page you're about to replace. Put the duplicates in a page group named **Archive** and add "ARCHIVE old" to the start of each name. Nothing gets deleted.
- Open the review page.

### 2. Put each page in

For each row below:

1. Open or create the page in Showit.
2. Set its URL exactly as listed.
3. On the review page, tap **Copy Showit code** for that page.
4. In Showit, open Page Settings, then Advanced, then **Custom Head HTML**. Replace what's there with the copied code.
5. Save.

The review page's "Copy Showit code" button copies the full code for that page's Custom Head HTML box. If copying fails, open the page's paste code file from the review page and copy all of it.

| Review page entry | Showit page URL |
|---|---|
| home | `/` (home page) |
| about | /about |
| genadri (NEW: Gen & Adri) | /gen-and-adri (new page. Page title: Gen & Adri. The footer on every page now links to it, so re-paste every page) |
| starthere | /start-here |
| coaching | /blog-coaching |
| membership | /membership |
| apply | /apply |
| appconfirm | /application-confirmation |
| ftprep | /fast-track-preparation |
| ftconfirm | /fast-track-confirmation |
| blackfriday | /black-friday |
| academy | /academy |
| allaccess | /all-access |
| futureproof | /futureproof-blogger |
| icc | /interactive-course-creator |
| portfolio | /portfolio |
| clientproject | /client-project |
| fpwebinar | /futureproof-your-blog |
| fpdelivery | /futureproof-your-blog-delivery |
| fpexpired | /futureproof-your-blog-expired |
| resources | /resources |
| blog | /blog |
| blogcat | blog category template (Showit Blog templates) |
| blogpost | blog single post template (Showit Blog templates) |
| podcast | /podcast |
| youtube | /youtube |
| contact | /contact |
| thankyou | /thank-you |
| pbm | /productive-blogger-method |
| aicheck | /ai-check |
| memoffer | /membership-offer |
| links | /links |
| notfound | the 404 page |
| privacy | /privacy-policy |
| terms | /terms-conditions |
| disclaimer | /disclaimer |

Leave these live pages exactly as they are. They belong to the 7 step masterclass funnel, which Gen is keeping:
- /free-masterclass
- /masterclass-delivery

Showit can't do nested URLs. Use /all-access, not /academy/all-access.

### 3. Redirects

Add these in Showit's Redirects settings (Site Settings). Show Gen the list before saving, because these change live links.

| From | To |
|---|---|
| /masterclass-confirmation | /futureproof-your-blog-delivery |
| /masterclass-replay | /futureproof-your-blog-delivery |
| /masterclass-expired | /futureproof-your-blog-expired |
| /webinar-confirmation | /futureproof-your-blog-delivery |
| /futureproof-replay | /futureproof-your-blog-delivery |

Retire these pages. Move each one to the Archive page group and never delete it:
- /webinar-confirmation and /futureproof-replay. They redirect as shown above.
- The Blog Business Roadmap page and the Roadmap Tool page. Ask Gen where each old link should redirect, then add those redirects.

### 4. Publish

Gen approved publishing on Dec 8. Click Publish in Showit as soon as the pages are in, then list every page you changed and every redirect you added for Gen.

### 5. Live checks

After publishing, open bossladybloggers.com in Chrome. Check every page in the table at desktop width and at phone width (use Chrome's device toolbar, iPhone size).

On each page, check:
- the page loads with no blank areas, no broken images and no sideways scrolling on the phone
- every button and link goes somewhere real, with nothing pointing to `#`
- videos play, with sound if the browser allows. Gen's videos are set to autoplay.
- Spotify and YouTube embeds load on /podcast and /youtube
- /blog, a category page and a single post show real WordPress posts
- the promo band (now Ramblings After Bedtime) and popup appear only on content pages: home, about, start here, blog, blog category, blog post, podcast, resources, YouTube, contact and 404. They must never appear on sales, work with me or masterclass pages.
- the TAP tags show on tappable items
- /resources shows both free masterclasses (Futureproof Your Blog and the 7 step masterclass), courses and tools, with no freebies section

Test these flows end to end:
- **Futureproof funnel.**
  - Sign up with a test email (Gen's own, with +test, for example) from the home page form. You should land on /futureproof-your-blog-delivery.
  - Fill in the questionnaire. The training video should unlock and play, and the Offers AI Can't Copy button should open the bonus.
  - Check that the first hour price shows $48.50 and the button opens the $48.50 checkout.
  - Don't buy anything.
  - Then confirm the test contact landed in the Flodesk segment.
- **Fast Track funnel.**
  - Submit /apply, which should go to /application-confirmation.
  - Book through the Calendly embed with a test booking. It should land on /fast-track-confirmation with the booking details showing.
  - Cancel the test booking afterwards.
- **Contact.** Send one test message from /contact and confirm it arrives at the Boss Lady Bloggers inbox.
- **Productive Blogger Method waitlist** on /productive-blogger-method: one test signup.
- **AI check** on /ai-check: run the quiz once and confirm the result shows.
- **404.** Open bossladybloggers.com/this-page-does-not-exist and confirm the 404 page shows.

Write down anything broken with the page, the width and what happened. Don't fix code in Showit by hand. Broken items go back to Claude Code.

### 6. Log it

In the ClickUp list Boss Lady Bloggers Website (list ID 1600770000001187):
- one task per problem found, with the page URL and what's wrong
- one task "Motion site launched" listing what went live, the redirects added and what was archived
- every correction Gen made during the session, also added to the Feedback list (list ID 1600770000002061)

Give Gen the links.

---

## Only Gen can do these

- Film the 30 minute Futureproof Your Blog training once Claude has written it, and upload it to YouTube as Unlisted.
- Approve the popup video script.
- Approve these copy lines:
  - "You just saw the problem. This is the plan."
  - "No thanks, I'll keep guessing"
  - the "0 sales this month" card
  - "Your income doesn't have to."
- Send client case study material for /client-project, so nothing is invented.
- Decide on evergreen scheduling for the Futureproof Your Blog masterclass.
- Pick Bonus 2, or ask Claude to make it.
