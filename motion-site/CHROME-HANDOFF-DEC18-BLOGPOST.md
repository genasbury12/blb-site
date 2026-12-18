# Claude in Chrome handoff, Dec 18: blog posts show a template instead of the post

**Gen approved publishing. Publish as soon as the new code is in. Don't wait for another yes.**

## What is wrong on the live site

Every blog post (for example bossladybloggers.com/is-blogging-worth-it/) shows the design template: "[Blog post title goes right here]", "[CATEGORY]", "[DATE]", "[Post content.]" and three "[Related post]" cards. The real article is hidden behind it. The code pasted into the Showit blog single post template was a static mockup that never loaded the post.

## What the fix does

This stays inside Gen's existing Showit single post page. No new page, no new template. Showit's own post title and post content elements stay exactly where they are.


The new code for the single post template reads the post for the page's own URL from WordPress and fills in the real title, category, date, read time, featured image and the whole article. "Keep reading" shows three real posts from the same category. Nothing changes on any other page.

Claude Code checked it on a local copy with a sample post: the title, category, date, article and three related posts all filled in, with no bracketed placeholder text left and no script errors.

Review page (version 124 or later): https://claude.ai/artifact/UzinkwXnnytCL8r48txB6U
The code to paste is the file `pages/blogpost-motion-showit.html` on that review page. Open the review page, find **blogpost** in the list and use its Showit code (copy button), or open that file and copy all of it.

---

## Rules

- Never change Gen's copy or any blog post's content.
- Never delete a page or template. Archive first (step 1).
- Publishing in Showit is approved. Don't turn on ThriveCart live mode, checkouts or any coupon.
- No em dashes, en dashes or emojis in anything you type.
- Only touch the blog **single post** template. Leave the blog index, the category template and every other page as they are.

---

## Steps

### 1. Archive the current post template code

1. In Showit, open the **Blog** templates and select the single post template (the one used when a post is opened).
2. Open its Page Settings > **Advanced** > **Custom Head HTML**.
3. Select all of the code in that box and copy it. Save a copy: duplicate the template if Showit allows it and name the copy "Blog Post ARCHIVE Dec 18", or paste the old code into a new Google Doc named "Blog Post template code ARCHIVE Dec 18". Do not delete anything.
4. If the template also has a full-width **Embed Code** box holding the same old design code (look for "[Blog post title goes right here]"), archive that the same way.

### 2. Paste the new code

1. Back in the single post template's **Custom Head HTML** box, replace the old code with the whole of `pages/blogpost-motion-showit.html` from the review page. It starts with a Google Tag Manager script and ends with the masterclass popup.
2. If the old design code was in an Embed Code box instead, put the new code in that same place instead, and leave the Custom Head HTML as it was.
3. Do not touch the Showit blog post content element itself.
4. Save.

### 3. Publish

Click Publish in Showit.

### 4. Check it live

Hard refresh (Cmd+Shift+R) each page. Check at desktop width and at phone width (iPhone size in Chrome's device toolbar).

- Open bossladybloggers.com/is-blogging-worth-it/ and bossladybloggers.com/claude-ai-for-business/ and one more post from bossladybloggers.com/blog.
  - The big heading is that post's real title, not "[Blog post title goes right here]".
  - The small line above it is the post's category and the line below shows its date and "min read".
  - The featured image is the post's own image (or a plum block with a letter if the post has none).
  - The full article shows, with its headings, lists, images and links.
  - No text in square brackets anywhere on the page, such as [CATEGORY], [DATE], [Post content.] or [Related post].
  - "Keep reading" shows three real posts with titles, and each one opens a real post.
- The article shows once. If the same article also shows a second time (Showit's own post title and content elements showing below or above the design), don't hide or delete them. Take a screenshot and tell Gen and Claude Code.
- The Ramblings After Bedtime banner still shows above the navigation.
- On the phone there is no sideways scrolling.

If a post shows "This post did not load", note the URL and tell Gen and Claude Code: it means WordPress did not return that post for its address.

Report back to Gen with what you checked and anything that did not match.
