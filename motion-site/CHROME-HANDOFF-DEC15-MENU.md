# Claude in Chrome handoff, Dec 15: fix the mobile menu overlap

**Gen approved publishing. Publish as soon as the fix is in. Don't wait for another yes.**

## What is wrong on the live site

On a phone, when the page is at the top and the Ramblings After Bedtime banner is showing, opening the menu leaves the floating "Gen / Boss Lady Bloggers" pill in the middle of the screen. It covers menu item 04 (Membership) and half of 03 and 05, so Membership can't be tapped. The close button also shows a single slash instead of an X.

## What the fix does

- While the menu is open, the pill moves to the top of the screen, above Home. All nine menu items show and can be tapped.
- The close button shows a full X.
- When the menu closes, the pill goes back to its normal spot under the banner.
- Nothing else changes: no copy, no links, no layout outside the menu.

Claude Code checked this at iPhone size on a local copy of the homepage: before the fix, Membership and Courses were covered; after it, all nine items were tappable and the pill sat at the top.

Review page (version 122 or later): https://claude.ai/artifact/UzinkwXnnytCL8r48txB6U
The fix code is the file `pages/menu-fix-sitewide.html` on that review page. It is also printed below, word for word.

---

## Rules

- Never change Gen's copy.
- Never delete a page. Don't replace any page's code for this fix: you only add a small block.
- Publishing in Showit is approved. Don't turn on ThriveCart live mode, checkouts or any coupon.
- No em dashes, en dashes or emojis in anything you type.
- Don't touch the Productive Blogger Method page for this fix. It is being worked on separately.

---

## Steps

### 1. Add the fix once, for the whole site

1. In Showit, open **Site Settings** (the gear), then **Advanced**, then the site-wide **Custom Head HTML** box (the one for the whole site, not a single page).
2. Go to the very end of whatever is already in that box. Leave everything that is already there exactly as it is.
3. On a new line at the end, paste this block:

```html
<!-- BLB mobile menu fix (Dec 15 2026). Site-wide: keeps the floating nav pill at the top while the full menu is open, so it never covers a menu item, and draws a full X on the close button. The same rules are built into core.css for every page built after Dec 15, so this block is safe to keep or remove later. -->
<style>
body:has(.m-menu.open) .m-nav,.m-nav.menu-open{top:14px!important;transform:translateX(-50%)!important}
.m-nav .burger span{position:relative}
.m-nav .burger span::after{content:"";position:absolute;inset:0;background:#fff;opacity:0;transition:all .3s}
.m-nav .burger[aria-expanded=true] span::after{opacity:1;transform:rotate(90deg)}
</style>
```

4. Save.

**If Showit has no site-wide Custom Head HTML box:** add the same block at the very end of the page's own Custom Head HTML (page name > Advanced Settings > Custom Head HTML) on the home page first, then on every other page that shows the Ramblings banner. Leave the existing code in each box as it is and only add the block at the end.

### 2. Publish

Click Publish in Showit.

### 3. Check it live

Open https://bossladybloggers.com in Chrome with a hard refresh. Use Chrome's device toolbar at iPhone size (390 wide). Make sure the page is scrolled all the way to the top and the Ramblings banner is showing (if it was closed earlier, open https://bossladybloggers.com/?promo=1 to bring it back).

1. Tap the menu button.
   - The pill sits at the top of the screen, above "01 Home".
   - All nine items show, nothing covered: Home, About, Coaching & Design, Membership, Courses, Portfolio, Blog, Podcast, Contact.
   - The close button shows an X, not a single slash.
2. Tap **04 Membership**. It opens /membership.
3. Go back, open the menu, tap the X. The menu closes and the pill returns under the banner.
4. Repeat steps 1 and 3 on /about and /blog-coaching.
5. At desktop width, open the menu once and check it still looks right.
6. DevTools Console: no new red errors.

Take a screenshot of the open menu at iPhone size and send it to Gen.
