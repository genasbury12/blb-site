# Claude in Chrome handoff, Dec 19: hand build a longer blog sidebar in Showit

**Gen asked for this sidebar to be hand designed inside Showit as a site canvas. Build it with Showit's own elements only. Publish when it is built and checked. Don't wait for another yes.**

## Gen's rules for this job (read first)

- **The single blog post page stays exactly as it is. Never archive, duplicate, replace, rename or delete it.** You only ADD one new site canvas to it.
- **No code.** Do not paste anything into Custom Head HTML, Embed Code or any code box. Every piece of the sidebar is a native Showit element: shapes, text, images, and Showit's own Search Bar and Sidebar placeholders.
- Don't move, resize or restyle the post title, post content or any other element already on the page. If the sidebar would overlap the post content, stop and tell Gen (see step 2).
- No blog archives, no checkouts, no coupons. Don't touch ThriveCart.
- No em dashes, en dashes or emojis in anything you type. Type every word exactly as written below.
- Don't change any other page.

## What you are building

A site canvas named **Blog Sidebar** that sits to the right of the post on desktop. It is a stack of nine cards, 340 px wide, top to bottom:

1. Meet Genasys
2. Search the blog
3. Explore by topic
4. Free masterclass
5. Fresh on the blog (optional, uses a WordPress widget)
6. Ramblings After Bedtime
7. The Productive Blogger Method
8. Work with me
9. Follow along

The look to match is in the review page screenshots Gen has (`sidebar-dec19-desktop.png` in the project files). Ignore the "In this post" box in those screenshots: it needs code, so it is not part of this build.

### Colors (add them to the Showit color palette if they are not already there)

| Name | Hex |
|---|---|
| Plum | #3A1C2A |
| Berry | #A23E66 |
| Rose | #E9B9CA |
| Blush | #F6E1E8 |
| Pop pink | #F6C9D8 |
| Cream | #FBF5EE |
| Soft white | #FFFCFA |
| Line | #F0DCE3 |
| Mauve | #6E4B5B |

### Text styles

Use the fonts already in Gen's Showit Design Settings. If these Google fonts are available in her font list, use them:

- **Serif headline**: Instrument Serif (regular, italic for the pink accent words)
- **Body**: Inter (semibold or bold where noted)
- **Label**: DM Mono, 11 px, uppercase, letter spacing 0.18 em (about 2 px), Berry
- **Script**: Caveat bold

If a font is not available, use her closest existing title, body and subtitle styles instead and note it in your report.

---

## Steps

### 1. Look at the page first

1. In Showit, open the Blog single post template page. Take a desktop screenshot of the editor.
2. Note the left and right edges (x position and width) of the **Post Content** element and the canvas that holds it, and which canvas is set to **WordPress Canvas Type: In Post Loop** (or Single Post).

### 2. Check there is room on the right

The sidebar needs a column 340 px wide, at x = 860 to 1200 in the desktop safe area, with at least 30 px of space between it and the post content.

- If the post content's right edge is at 830 or less, carry on.
- If the post content is wider (it reaches past 830), **stop. Don't resize it.** Send Gen a screenshot and ask: "Your post content is X px wide, so there is no room for a sidebar on the right. Can I make the post content 760 px wide so the sidebar fits?" Continue only after she says yes.

### 3. Create the site canvas

1. Add a new blank canvas to the page, directly **above** the canvas that holds the post content. Name it **Blog Sidebar**.
2. Canvas settings:
   - Desktop height: **20 px**.
   - **Visible on Mobile: off** (unchecked).
   - **Stacking order**: higher than every other canvas on the page except the header/menu canvas.
   - **Sticky: None**. (The sidebar is taller than a screen, so it must scroll with the page.)
   - **WordPress Canvas Type: Static Content**.
   - Background: none (transparent).
3. Convert it to a **site canvas** so it can be reused (canvas menu > Convert to Site Canvas), named **Blog Sidebar**.
4. Build everything below so it hangs off the bottom of this 20 px canvas, starting at y = 40 inside the canvas. This is how Showit's own sidebar guide does it.

### 4. Build the cards

All positions are relative to the card's top-left corner. Card left edge x = 860, card width 340. Each card is a **rectangle shape** placed first, then its contents on top. Leave 24 px between cards. Starting y values below assume the optional card 5 is built; if you skip it, move cards 6 to 9 up by 384 px.

Every text or shape that links somewhere: select it > **Click Action: Link** > the URL shown, same window, unless it says "new window".

#### Card 1: Meet Genasys (y = 40, height 470)

- Rectangle 340 x 470, fill Blush, border 1.5 px Rose, corner radius 24.
- Image: Gen's hat portrait. Download it from https://raw.githubusercontent.com/genasbury12/blb-site/5e24071b549d13acd076c27b9d35002cd983446f/site/images/photos/portrait-hat.jpg and upload it to the Showit media library as "portrait-hat". Size 170 x 210 at (85, 28). Crop so her face sits in the upper third. Corner radius 85 (gives the arch look), border 5 px Soft white. If Showit offers a drop shadow, add one offset 8 px right and 8 px down, Pop pink, no blur. If not, put a 170 x 210 Pop pink rectangle with radius 85 behind the image, shifted 8 px right and 8 px down.
- Tag: rectangle 120 x 40 at (210, 200), fill Berry, radius 14, rotated -7 degrees. On top, text **Hi, I'm Gen** in Script 24 px, white, centered, same rotation.
- Label text at (0, 262), width 340, centered: **MEET GENASYS**
- Body text at (25, 292), width 290, centered, Inter semibold 15.5 px, line height 1.55, Plum: **Founder of Boss Lady Bloggers, blog coach, and website designer. The offer comes first.**
- Button: rectangle 130 x 48 at (55, 390), no fill, border 1.5 px Plum, radius 999 (pill). Text **My story** Inter bold 14 px Plum, centered on it. Link both to **/about**.
- Text link at (205, 404): **Start here ↗** Inter bold 14 px Berry, link **/start-here**.

#### Card 2: Search the blog (y = 534, height 130)

- Rectangle 340 x 130, fill Soft white, border 1.5 px Line, radius 24.
- Label at (24, 24): **SEARCH THE BLOG**
- Showit **Search Bar** placeholder (Add > Blog > Search Bar, or the WordPress placeholder list) at (24, 54), 292 x 50. Style it with Cream background, 1.5 px Line border, fully rounded, Inter 15 px Plum text if the settings allow.

#### Card 3: Explore by topic (y = 688, height 400)

- Rectangle 340 x 400, fill Soft white, border 1.5 px Line, radius 24.
- Label at (24, 24): **EXPLORE BY TOPIC**
- Six rows, each 52 px tall, starting at y = 58. Each row has: a 1.5 px Line rule across the top from x 24 to 316; a number in Serif 22 px Berry at x 26; the topic name in Inter bold 15.5 px Plum at x 62; and **↗** in Inter 15 px Rose at x 300. Link the number, name and arrow of each row to its URL:

| Row | Number | Topic | Link |
|---|---|---|---|
| 1 | 01 | Make Money Blogging | /category/make-money-blogging/ |
| 2 | 02 | Blogging | /category/blogging/ |
| 3 | 03 | Create Blog Content | /category/create-blog-content/ |
| 4 | 04 | Blogging Productivity | /category/blogging-productivity/ |
| 5 | 05 | How To | /category/how-to/ |
| 6 | 06 | Podcast | /category/podcast/ |

- Hover (if Showit's hover options allow): topic text turns Berry.

#### Card 4: Free masterclass (y = 1112, height 300)

- Shadow rectangle 340 x 300 at (8, 8), fill Pop pink, radius 24. Then the card rectangle 340 x 300 at (0, 0) on top, fill Plum, no border, radius 24.
- Tag: rectangle 150 x 30 at (24, 28), fill Pop pink, radius 999. Text **FREE MASTERCLASS** in Label style but Plum, centered on it.
- Headline at (24, 76), width 292, Serif 34 px, line height 1.02, Cream: **All that content.** then on the same text box, in italic Pop pink: **Still no paycheck?**
- Body at (24, 170), width 292, Inter 15.5 px, #F0DCE3: **Watch Futureproof Your Blog, my free masterclass.**
- Button: rectangle 180 x 46 at (24, 228), fill Pop pink, radius 999. Text **Save My Free Seat ↗** Inter bold 14 px Plum, centered.
- Link the whole card (rectangle, headline and button) to **/futureproof-your-blog**.

#### Card 5 (optional): Fresh on the blog (y = 1436, height about 360)

Only build this if Gen's WordPress admin is open to you. This is the only way Showit can show her newest posts without code.

- Rectangle 340 x 360, fill Soft white, border 1.5 px Line, radius 24.
- Label at (24, 24): **FRESH ON THE BLOG**
- Showit **Sidebar 1** placeholder at (24, 54), 292 x 250.
- Text link at (24, 318): **See every post ↗** Inter bold 14 px Berry, link **/blog**.
- In WordPress Admin > Appearance > Widgets, put the **Latest Posts** (or Recent Posts) widget in Sidebar 1: 4 posts, show featured image if offered, no dates, no title. **Do not add an Archives, Categories or Calendar widget.**
- If WordPress is not reachable, skip card 5 entirely and move cards 6 to 9 up by 384 px.

#### Card 6: Ramblings After Bedtime (y = 1820, height 250)

- Rectangle 340 x 250, fill #4A2340 (or Plum), radius 24.
- Moon: a Pop pink circle 44 x 44 at (270, 180), then a circle the same color as the card, 44 x 44, at (280, 174) on top of it, so a pink crescent shows.
- Optional stars: five or six tiny Pop pink circles, 3 px, scattered in the empty corners, 60% opacity.
- Label at (24, 28), Pop pink: **THE PERSONAL NEWSLETTER**
- Headline at (24, 58), width 280, Serif 34 px, Cream: **Ramblings** then italic Pop pink **After Bedtime**
- Body at (24, 150), Inter 15.5 px, #F0DCE3: **A little something from me to you.**
- Text at (24, 196): **Send Me Your Ramblings ↗** Inter bold 14 px Pop pink.
- Link the whole card to **/#ramblings** (the signup on the home page). Don't add a signup form here.

#### Card 7: The Productive Blogger Method (y = 2094, height 250)

- Rectangle 340 x 250, fill Cream, border 2 px Berry, radius 24.
- Small Berry circle 8 x 8 at (24, 32), then Label text at (40, 26): **DOORS ARE OPEN**
- Headline at (24, 56), width 292, Serif 30 px, Plum: **The Productive Blogger Method**
- Body at (24, 128), width 292, Inter 15.5 px, Cocoa #4A2F3B: **Learn how to use AI, ClickUp, and practical productivity systems to plan your work and get meaningful work finished.**
- Text at (24, 208): **See everything inside ↗** Inter bold 14 px Berry.
- Link the whole card to **/productive-blogger-method**. No price on this card.

#### Card 8: Work with me (y = 2368, height 430)

- Rectangle 340 x 430, fill Soft white, border 1.5 px Line, radius 24.
- Label at (24, 24): **WORK WITH ME**
- Three rows, each 84 px tall, starting at y = 56, each with a 1.5 px Line rule across the top (x 24 to 316), a title in Serif 23 px Plum at (24, +14) and a line in Inter 14 px Mauve at (24, +44), width 292:

| Title | Line under it | Link |
|---|---|---|
| Coaching & Design | Private blog coaching and Custom Modern Website Design | /blog-coaching |
| Membership | Modern business education for ambitious women | /membership |
| Portfolio | See client websites I've designed | /portfolio |

- Button: rectangle 292 x 54 at (24, 330), fill Berry, radius 999. Text **Apply for My FREE Fast Track Call ↗** Inter bold 14 px white, centered. Link **/apply**.

#### Card 9: Follow along (y = 2822, height 150)

- Rectangle 340 x 150, fill Soft white, border 1.5 px Line, radius 24.
- Label at (24, 24): **FOLLOW ALONG**
- Four pill buttons in two rows starting at (24, 56), each a rectangle (fill Cream, border 1.5 px Line, radius 999, height 38, width to fit the text plus 30 px) with Inter bold 14 px Plum text, 8 px apart:

| Text | Link |
|---|---|
| Instagram | https://instagram.com/blogcoach_gen (new window) |
| Pinterest | https://pinterest.com/BossLadyBloggers (new window) |
| YouTube | https://www.youtube.com/@GenasysLynn (new window) |
| Podcast | /podcast |

### 5. Space check

The sidebar ends around y = 3000. If the post content is shorter than that on a short post, the sidebar must not run into the "Keep reading" area or the footer. Preview a short post. If it overlaps, tell Gen with a screenshot instead of changing other canvases.

### 6. Save and publish

Save, then Publish.

### 7. Check it live

Hard refresh (Cmd+Shift+R). Open bossladybloggers.com/is-blogging-worth-it/ and one more post from bossladybloggers.com/blog.

Desktop:
- The post looks exactly as it did before: same title, content, images, nothing moved or covered.
- The sidebar shows on the right with all the cards in order, Gen's photo in the top card.
- Every sidebar link opens a real page (no 404s): /about, /start-here, the six /category/ pages, /futureproof-your-blog, /blog, /#ramblings, /productive-blogger-method, /blog-coaching, /membership, /portfolio, /apply, /podcast and the three social profiles.
- Searching a word in the search box opens blog search results.
- If you built card 5, it lists real recent posts and nothing that looks like an archive list.
- The Ramblings After Bedtime banner still shows above the navigation.

Phone width (iPhone size in Chrome's device toolbar):
- The sidebar does not show, and the post looks exactly as before. No sideways scrolling.

Report back to Gen with desktop and phone screenshots, which fonts you used, whether card 5 was built, and anything that did not match.
