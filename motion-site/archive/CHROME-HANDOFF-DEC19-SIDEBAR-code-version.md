# Claude in Chrome handoff, Dec 19: new longer blog post sidebar

**Gen hands you this file once she has approved the new sidebar. Publish as soon as the new code is in. Don't wait for another yes.**

## What changes

Only the blog **single post** template. The sidebar next to every blog post gets a longer, redesigned set of cards, top to bottom:

1. Meet Genasys (arched photo, "Hi, I'm Gen" tag, My story and Start here links)
2. Search the blog
3. Explore by topic (the six blog categories)
4. Free masterclass card (Futureproof Your Blog)
5. Fresh on the blog (the four newest posts, pulled live from WordPress)
6. Ramblings After Bedtime card (links to the signup on the home page)
7. The Productive Blogger Method card ("Doors are open", links to /productive-blogger-method)
8. Work with me (Coaching & Design, Membership, Portfolio, Fast Track Call button)
9. Follow along (Instagram, Pinterest, YouTube, Podcast)
10. "In this post": a table of contents built from the post's headings with a reading progress bar. It sticks to the screen while the reader scrolls the rest of the post.

On phones the sidebar sits under the post, the table of contents and Fresh on the blog are hidden there, and the other cards stack.

This code also contains the Dec 18 fix that fills the template with the real post. If the Dec 18 blog post handoff was never done, this replaces it.

Review page (version 125 or later): https://claude.ai/artifact/UzinkwXnnytCL8r48txB6U
The code to paste is `pages/blogpost-motion-showit.html` on that review page. Open the review page, find **blogpost** in the list and use its Showit code (copy button), or open that file and copy all of it.

---

## Rules

- Never change Gen's copy or any blog post's content.
- **Gen's rule: the Showit single blog post page must stay exactly as it is and must never be archived, duplicated, replaced or deleted.** The only thing you change is the code inside its Custom Head HTML box (or Embed Code box, if that is where the design code lives). Save a text copy of the old code first (step 1).
- Never delete a page or template.
- Publishing in Showit is approved. Don't turn on ThriveCart live mode, checkouts or any coupon.
- No em dashes, en dashes or emojis in anything you type.
- Only touch the code box of the blog **single post** template. Leave the blog index, the category template and every other page as they are.

---

## Steps

### 1. Save a text copy of the current code (do not archive the page)

1. In Showit, open the **Blog** templates and select the single post template. Do not archive, duplicate, rename or move it.
2. Open Page Settings > **Advanced** > **Custom Head HTML** (or the Embed Code box, wherever the current design code lives).
3. Copy all of the code in that box and paste it into a new Google Doc named "Blog Post template code BACKUP Dec 19". That text copy is the only backup. Do not delete anything.

### 2. Paste the new code

1. In that same box on the same single post page, replace the old code with the whole of `pages/blogpost-motion-showit.html`. It starts with a Google Tag Manager script and ends with the masterclass popup.
2. Do not touch Showit's own blog post elements, and do not change anything else on the page.
3. Save.

### 3. Publish

Click Publish in Showit.

### 4. Check it live

Hard refresh (Cmd+Shift+R). Check at desktop width and at phone width (iPhone size in Chrome's device toolbar).

Open bossladybloggers.com/is-blogging-worth-it/ and one more post from bossladybloggers.com/blog.

Desktop:
- The post still shows its real title, date, featured image and full article (no text in square brackets anywhere).
- The sidebar shows the cards listed above, in that order, with Gen's photo in the arch at the top.
- Fresh on the blog lists up to four real posts with images, and none of them is the post you are on.
- Scroll down the post. Once you pass the Follow along card, the "In this post" box stays on screen, its bar and percentage grow as you read, and the heading you are reading is highlighted. Clicking a heading in it scrolls to that section. If the post has fewer than two headings, the box does not show, which is expected.
- Type a word in Search the blog and press the arrow: it opens the blog search results.
- Every sidebar link opens a real page (no 404s): /about, /start-here, the six /category/ pages, /futureproof-your-blog, /#ramblings, /productive-blogger-method, /blog-coaching, /membership, /portfolio, /apply, /podcast and the three social profiles.

Phone:
- The sidebar cards sit under the post in one column, with no "In this post" box and no Fresh on the blog.
- No sideways scrolling.

Everywhere:
- The Ramblings After Bedtime banner still shows above the navigation.

Report back to Gen with what you checked and anything that did not match, with screenshots of the sidebar at desktop and phone width.
