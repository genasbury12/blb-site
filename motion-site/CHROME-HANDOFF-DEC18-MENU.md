# Claude in Chrome handoff, Dec 18: the mobile menu fix is still not live

**Gen approved publishing. Publish as soon as the fix is in. Don't wait for another yes.**

Gen checked her phone on Dec 18: the open menu still has the "Gen / Boss Lady Bloggers" pill sitting over items 02 and 03, and the close button is still a single slash. That means the Dec 15 fix never reached the live site. This handoff replaces CHROME-HANDOFF-DEC15-MENU.md.

## What the fix does

- While the menu is open, the pill moves to the top of the screen, above "01 Home". All nine items show and can be tapped.
- The close button shows a full X.
- When the menu closes, the pill goes back under the Ramblings banner. Nothing else changes.

## Rules

- Never change Gen's copy. Never delete a page.
- Don't replace any page's existing code for this fix. You only add one small block at the end of a Custom Head HTML box.
- Don't turn on ThriveCart live mode, checkouts or any coupon.
- No em dashes, en dashes or emojis in anything you type.

## The block to add (copy it exactly)

It is also on the review page as `pages/menu-fix-sitewide.html`: https://claude.ai/artifact/UzinkwXnnytCL8r48txB6U

```html
<!-- BLB mobile menu fix (Dec 15 2026). Site-wide: keeps the floating nav pill at the top while the full menu is open, so it never covers a menu item, and draws a full X on the close button. The same rules are built into core.css for every page built after Dec 15, so this block is safe to keep or remove later. -->
<style>
body:has(.m-menu.open) .m-nav,.m-nav.menu-open{top:14px!important;transform:translateX(-50%)!important}
.m-nav .burger span{position:relative}
.m-nav .burger span::after{content:"";position:absolute;inset:0;background:#fff;opacity:0;transition:all .3s}
.m-nav .burger[aria-expanded=true] span::after{opacity:1;transform:rotate(90deg)}
</style>
```

## Steps

### 1. Check what the live site has right now

Open https://bossladybloggers.com in Chrome, open DevTools, Console, and run:

```js
document.documentElement.outerHTML.includes('BLB mobile menu fix')
```

Write down the answer (true or false) and tell Gen in your report.

### 2. Add the block for the whole site

1. In Showit, open **Site Settings** (the gear icon), then **Advanced**. Look for a site-wide **Custom Head HTML** box (it applies to every page, not to one page).
2. If the box already contains "BLB mobile menu fix", leave it and go to step 3 (Publish). It was added but never published.
3. Otherwise go to the very end of the box, leave everything already there as it is, and paste the block on a new line. Save.

**If there is no site-wide Custom Head HTML box**, add the block instead at the very end of each page's own Custom Head HTML (click the page name, then Advanced Settings, Custom Head HTML), leaving the existing code as it is. Do these pages: home (/), about, blog-coaching, membership, academy, portfolio, blog, podcast, contact, start-here, apply, and the Productive Blogger Method pages. Save after each.

### 3. Publish

Click **Publish** in Showit and wait for it to finish.

### 4. Check it live

Hard refresh https://bossladybloggers.com. Run the Step 1 command again: it must now say **true**. If it still says false, stop and tell Gen exactly what you saw in Showit.

Then use Chrome's device toolbar at iPhone size (390 wide). Scroll to the very top so the Ramblings banner shows (if you closed it, open https://bossladybloggers.com/?promo=1).

1. Tap the menu button. The pill is at the top, above "01 Home". All nine items show: Home, About, Coaching & Design, Membership, Courses, Portfolio, Blog, Podcast, Contact. The close button is an X.
2. Tap **02 About** and check it opens /about. Go back, open the menu, tap **03 Coaching & Design**, check it opens.
3. Open the menu and tap the X. The menu closes and the pill returns under the banner.
4. Repeat step 1 on /membership and /blog-coaching.
5. DevTools Console: no new red errors.

Send Gen a screenshot of the open menu at iPhone size, and the true/false answers from step 1 and step 4.
