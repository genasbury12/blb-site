"""Gen's personal brand update (Dec 8 2026): motherhood, Gen & Adri and the woman behind the business.

Gen's plan, in her words: keep about 75% of the site, add about 25% personal content, keep "blog coach" as the
homepage's main positioning. Her copy goes in word for word. Her four new photos with Adri live in
site/images/photos/family/. She also asked that every "single mom" reference come off the site.

Does:
  1. removes the "single mom" references on every page
  2. homepage: new hero line, "Raising a little boy" section, "little human" section, new founder section,
     "Come spend a little time in my world" cards, new blog intro, Ramblings After Bedtime newsletter
  3. About: new hero, "For a long time" story, new Beyond the laptop, new Get to know Gen
  4. new page /gen-and-adri (pages/genadri.html)
  5. footer link to Gen & Adri, and a friendlier "not open yet" message for forms without a Flodesk ID
Safe to run again: each block sits between PB markers and is replaced, never doubled.
"""
import re
from pathlib import Path

SITE = Path(__file__).resolve().parent.parent / "site"
PH = "@H@/site/images/photos/"
FAM = PH + "family/"


def e(s):
    """Gen's plain text to HTML: curly apostrophes, escaped ampersands."""
    return s.replace("&", "&amp;").replace("'", "&rsquo;")


def leads(lines, cls="lead"):
    return "".join(f'<p class="{cls}" data-up>{e(l)}</p>' for l in lines)


def put(t, key, block, anchor=None, where="before", replace_between=None):
    """Insert or refresh a marked block."""
    a, b = f"<!-- PB:{key} -->", f"<!-- /PB:{key} -->"
    block = a + "\n" + block + "\n" + b
    if a in t:
        return t[:t.index(a)] + block + t[t.index(b) + len(b):]
    if replace_between:
        s, x = replace_between
        i = t.index(s)
        j = t.index(x, i) + len(x)
        return t[:i] + block + t[j:]
    i = t.index(anchor)
    if where == "after":
        i += len(anchor)
    return t[:i] + block + "\n" + t[i:]


def sub1(t, a, b):
    assert t.count(a) == 1, a[:80]
    return t.replace(a, b)


# ---------------------------------------------------------------- 1. single mom
SINGLE = [
    ("about.html", "I built my brand from my aunt&rsquo;s basement as a single mom, working during my son&rsquo;s nap times.", None),
    ("about.html", '   <p class="quote" data-up>I was a single mom.</p>\n', ""),
    ("allaccess.html", "from my aunt&rsquo;s basement as a single mom, working", "from my aunt&rsquo;s basement, working"),
    ("apply.html", "from my aunt&rsquo;s basement as a single mom, working", "from my aunt&rsquo;s basement, working"),
    ("coaching.html", "from my aunt&rsquo;s basement as a single mom, working", "from my aunt&rsquo;s basement, working"),
    ("fpwebinar.html", "from my aunt’s basement as a single mom, working", "from my aunt’s basement, working"),
    ("futureproof.html", "from my aunt’s basement as a single mom, working", "from my aunt’s basement, working"),
    ("icc.html", "from my aunt&rsquo;s basement as a single mom, working", "from my aunt&rsquo;s basement, working"),
    ("starthere.html", "from my aunt&rsquo;s basement as a single mom, working", "from my aunt&rsquo;s basement, working"),
]
for f, a, b in SINGLE:
    p = SITE / "pages" / f
    t = p.read_text()
    if a in t and b is not None:
        t = t.replace(a, b)
    p.write_text(t)

# ---------------------------------------------------------------- 2. homepage
p = SITE / "pages/home.html"
t = p.read_text()

t = t.replace('<p class="sub" data-fade>You have the vision for a blogging business. Let&rsquo;s turn it into something worth investing in.</p>',
              '<p class="sub" data-fade>' + e("You have big ambitions for your business and a whole life you want to experience outside of it. Let's build something that makes room for both.") + '</p>')
HERO_BTNS = '<a class="btn ghost" href="#ways" data-mag>Discover Other Ways to Work With Me <i>&#8595;</i></a></div>'
t = put(t, "tagline", '<p class="pb-tagline" data-fade>A business to build. A life to live.</p>', anchor=HERO_BTNS, where="after")

RAISING = f'''<section class="sec pb-sec pb-blush" id="meet-gen">
 <div class="wrap pb-split">
  <div class="pb-photos" data-up>
   <figure class="pb-ph"><img src="{FAM}gen-adri-smile.jpg" alt="Gen and her son Adri at lunch together" loading="lazy"></figure>
   <figure class="pb-ph2"><img src="{FAM}gen-adri-silly.jpg" alt="Gen and Adri making silly faces" loading="lazy"></figure>
  </div>
  <div class="pb-copy">
   <p class="eye">{e("A little more about the woman behind your blog coach.")}</p>
   <h2 data-split>Raising a little boy. <em>Building big things.</em></h2>
   {leads(["Hey, I'm Gen.",
           "On any given day, I'm probably designing someone's website, experimenting with AI, developing a new business strategy, answering approximately 47 questions from my four year old or thinking about what I'm going to cook for dinner.",
           "Sometimes all within the same hour.",
           "I'm a professional blogging coach, business strategist and website designer. But I'm also a mom who wants to make memories, experience life, grow closer to God and build something that gives my family more opportunities.",
           "And that's a huge part of why I'm so passionate about helping women build businesses of their own.",
           "Because I know what it's like to have big ambitions and a very real life happening around them.",
           "I don't just want to teach you how to build a business."])}
   <p class="pb-big" data-up>{e("I want to help you build one that's worth the time you're taking away from everything else you love.")}</p>
   <div class="btns pb-l"><a class="btn" href="/about" data-mag>A Little More About Me <i>&#8599;</i></a></div>
  </div>
 </div>
</section>'''
t = put(t, "raising", RAISING, anchor='<section class="s-intro"')

TIME = f'''<section class="sec pb-sec pb-cream">
 <div class="wrap pb-split pb-rev">
  <div class="pb-photos" data-up>
   <figure class="pb-ph"><img src="{FAM}gen-adri-kitchen.jpg" alt="Gen and Adri eating dinner at the kitchen counter" loading="lazy"></figure>
  </div>
  <div class="pb-copy">
   <h2 data-split>Especially when you have a little human waiting for you to <em>close your laptop.</em></h2>
   {leads(["Motherhood has completely changed the way I think about productivity, business strategy and making money.",
           "I don't have an endless supply of uninterrupted hours. I have a little boy who wants to play, dinner that needs cooking, a life I want to experience and ambitions that haven't gotten any smaller since becoming a mom."])}
   <p class="pb-big" data-up>So the hours I spend working need to mean something.</p>
   {leads(["I don't want to spend them publishing blog posts that lead nowhere. Creating digital products nobody asked for. Redesigning my website for the fifth time. Or organizing hundreds of business tasks without knowing which ones will actually move my business forward.",
           "And I don't want you doing that either.",
           "Whether you're building your business around preschool hours, a full time job or the responsibilities of everyday life, your time deserves a better strategy.",
           "That's the kind of thinking I bring into my blog coaching, my courses and every business I help develop."])}
  </div>
 </div>
</section>'''
t = put(t, "time", TIME, anchor="<!-- 05 QUESTIONS -->")

FOUNDER = f'''<section class="sec s-about">
 <div class="wrap">
  <div class="collage" data-collage>
   <div class="big"><img src="{FAM}gen-adri-peace.jpg" alt="Gen holding Adri as they both throw up peace signs" loading="lazy" style="object-position:50% 34%"></div>
   <div class="small"><img src="{FAM}gen-solo-walk.jpg" alt="Gen walking outside in her sunglasses" loading="lazy" style="object-position:50% 22%"></div>
   <span class="note">{e("Adrian's mommy.")}</span>
  </div>
  <div class="nar">
   <p class="eye">Meet your blog coach.</p>
   <h2 data-split>{e("I'm Gen.")} A businesswoman with a little boy, big ambitions and <em>absolutely no shortage of ideas.</em></h2>
   {leads(["I'm the founder of Boss Lady Bloggers, a professional blogging coach, business strategist and custom website designer."])}
   <p class="quote" data-up>{e("I'm also Adrian's mommy.")}</p>
   {leads(["The woman who loves making him laugh, teaching him about Jesus, listening to his endless questions and coming up with ridiculous little things to make his childhood memorable.",
           "I started building my business from my aunt's basement with a laptop and a vision for something more.",
           "What fascinated me wasn't simply blogging. It was understanding why people buy, what makes a business valuable, how ideas become offers and how a woman can turn her creativity and knowledge into something people genuinely want to pay for.",
           "That fascination never went away.",
           "Today, I'm still experimenting with AI, developing business frameworks, designing websites, studying buyer psychology and finding better ways to help women build businesses of their own."])}
   <p class="quote" data-up>{e("But I'm also learning how to")} <em>close my laptop.</em></p>
   {leads(["How to make more room for creativity, motherhood, faith, friendships, laughter and all the things that make life feel like life.",
           "Because I don't just have ambitions for my business.",
           "I have ambitions for the woman I want to become, the mother I want to be and the memories I want to make along the way.",
           "And now, I'm sharing that side of myself, too."])}
   <div class="btns"><a class="btn" href="/about" data-mag>Get to Know Gen <i>&#8599;</i></a><a class="btn ghost" href="/blog-coaching" data-mag>Explore My Blog Coaching Services <i>&#8599;</i></a></div>
  </div>
 </div>
</section>'''
if "<!-- PB:founder -->" not in t:
    s = t.index('<section class="sec s-about">')
    x = t.index("</section>", s) + len("</section>")
    t = t[:s] + "<!-- PB:founder -->\n" + FOUNDER + "\n<!-- /PB:founder -->" + t[x:]
else:
    t = put(t, "founder", FOUNDER)

WORLD_CARDS = [
    ("@H@/site/images/photos/desk-mic-smile.jpg", "Gen smiling at her desk with her microphone", False, "The Boss Lady Diaries",
     "Rebuilding my business, pursuing big ambitions and figuring out how to make room for the life I want.", "Watch the Diaries", "https://www.youtube.com/@GenasysLynn"),
    (FAM + "gen-adri-standing-close.jpg", "Gen and Adri standing together in the sunshine", False, "Gen & Adri",
     "Funny conversations, motherhood shenanigans, little adventures and the wonderfully unpredictable world of raising a four year old.", "Come Laugh With Us", "/gen-and-adri"),
    ("@H@/site/images/boss/float/module-8-ai-automation-hub.webp", "The AI and Automation Hub inside the BOSS Business System", True, "The Boss Lady Experiment",
     "AI experiments, digital products, interesting business ideas and finding out what's actually possible when curiosity takes over.", "Explore My Experiments", "/blog"),
    (FAM + "gen-adri-winter-lights.jpg", "Gen and Adri out at night under the holiday lights", False, "Ramblings After Bedtime",
     "My thoughts on motherhood, ambition, faith, creativity, business and whatever else is keeping my brain awake tonight.", "Read My Ramblings", "#ramblings"),
]


def card(img, alt, contain, title, text, cta, href):
    ext = ' target="_blank" rel="noopener"' if href.startswith("http") else ""
    return (f'<a class="pb-card" href="{href}"{ext} data-up><span class="pb-cimg{" pb-contain" if contain else ""}"><img src="{img}" alt="{e(alt)}" loading="lazy"></span>'
            f'<span class="pb-ck">{e(title)}</span><span class="pb-ct">{e(text)}</span><span class="pb-cl">{e(cta)} <i>&#8599;</i></span></a>')


WORLD = f'''<section class="sec pb-sec pb-plum on-dark">
 <div class="wrap">
  <div class="nar">
   <p class="eye">{e("There's more happening around here than blogging.")}</p>
   <h2 data-split>Come spend a little time <em>in my world.</em></h2>
   {leads(["Business is one of my greatest passions. But so is being a mom, making people laugh, creating things, having meaningful conversations and experiencing life beyond my computer screen.",
           "Here's where you get to see all of it."])}
  </div>
  <div class="pb-cards">{"".join(card(*c) for c in WORLD_CARDS)}</div>
 </div>
</section>'''
t = put(t, "world", WORLD, anchor="<!-- 15 MASTERCLASS -->")

BLOG = f'''<section class="sec s-blog">
 <div class="wrap"><div class="nar">
  <p class="eye">The Boss Lady Bloggers Blog</p>
  <h2 data-split><span class="c1">Business, motherhood</span> and whatever else is <span class="c2">on my mind.</span></h2>
  {leads(["Some days I'm writing about buyer psychology, blog monetization and the future of online business.",
          "Other days I'm thinking about motherhood, something hilarious my son said, my relationship with God or what it actually means to build a life you're excited to wake up to.",
          "And sometimes I've discovered something so fascinating about AI that I simply cannot keep it to myself.",
          "You'll find a little bit of everything here, written by a woman who loves business just as much as she loves being human."])}
  <div class="btns"><a class="btn" href="/blog" data-mag>Explore the Blog <i>&#8599;</i></a></div>
 </div></div>
</section>'''
if "<!-- PB:blog -->" not in t:
    s = t.index('<section class="sec s-blog">')
    x = t.index("</section>", s) + len("</section>")
    t = t[:s] + "<!-- PB:blog -->\n" + BLOG + "\n<!-- /PB:blog -->" + t[x:]
else:
    t = put(t, "blog", BLOG)

RAMBLE = f'''<section class="sec pb-sec pb-blush" id="ramblings">
 <div class="wrap pb-split">
  <div class="pb-photos" data-up>
   <figure class="pb-ph"><img src="{FAM}gen-adri-winter-lights.jpg" alt="Gen and Adri bundled up under the holiday lights" loading="lazy" style="object-position:50% 40%"></figure>
  </div>
  <div class="pb-copy">
   <p class="eye">A little something from me to you.</p>
   <h2 data-split>Ramblings <em>After Bedtime</em></h2>
   {leads(["My favorite time to think is when my little boy is finally asleep.",
           "The house is quiet. Nobody needs anything from me. I can finally hear my own thoughts.",
           "And believe me, there are a lot of them.",
           "Motherhood. Money. Business. God. Creativity. Ambition. The things I'm learning. The things I'm questioning. The things I desperately want to experience in this life.",
           "Some of my letters will make you think. Some might make you laugh. Some might feel like a conversation you've been wanting to have with another woman for a very long time.",
           "They're not business lessons dressed up as personal stories."])}
   <p class="pb-big" data-up>{e("They're just my ramblings.")}</p>
   {leads(["And I'd love to share them with you."])}
   <form class="fsign-f pb-form" data-fd data-form-id="6b1876e1ad1eea3720ef6a3d" data-done="You&rsquo;re in." data-soon="{e("My first letter is almost ready. Check back soon.")}" novalidate>
    <label class="fsr" for="rb-first">First name</label><input id="rb-first" name="firstName" autocomplete="given-name" placeholder="First name">
    <label class="fsr" for="rb-email">Email address</label><input id="rb-email" name="email" type="email" autocomplete="email" placeholder="Email address">
    <button type="submit">Send Me Your Ramblings <i>&#8599;</i></button>
    <p class="fsign-m" data-msg aria-live="polite"></p>
   </form>
  </div>
 </div>
</section>'''
t = put(t, "ramblings", RAMBLE, anchor="<!-- 17 MEDIA -->")
p.write_text(t)

# ---------------------------------------------------------------- 3. About
p = SITE / "pages/about.html"
t = p.read_text()
HERO_OLD_START = '   <p class="eye" data-fade>Meet the woman behind Boss Lady Bloggers</p>'
HERO_OLD_END = '<p class="fine" data-fade>My results are my own and are not a guarantee of yours.</p>'
HERO = f'''   <p class="eye" data-fade>Meet the woman behind Boss Lady Bloggers.</p>
   <h1 data-split>{e("I'm Genasys.")} Your blog coach, business strategist, website designer and <em>a mom with ridiculously big ambitions.</em></h1>
   <p class="sub" data-fade>{e("I love understanding how businesses work, why people buy, what makes an idea valuable and how women can turn the knowledge and creativity they already have into something of their own.")}</p>
   <p class="sub" data-fade>{e("I also love making my little boy laugh, cooking good food, talking about God and coming up with creative ideas that occasionally have absolutely nothing to do with business.")}</p>
   <p class="sub" data-fade>{e("Through Boss Lady Bloggers, I help ambitious women build profitable blogging businesses through private blog coaching, custom website design and modern business education.")}</p>
   <p class="big" data-fade><span class="hlx">{e("And beyond the business, I'm a woman figuring out how to make the most of this beautiful, complicated, sometimes completely chaotic thing called life.")}</span></p>
   <div class="btns" data-fade><a class="btn cream" href="#ways" data-mag>Discover How We Can Work Together <i>&#8595;</i></a><a class="btn ghost" href="#more-of-me" data-mag>Get to Know the Woman Behind It All <i>&#8595;</i></a></div>'''
if "<!-- PB:abhero -->" not in t:
    s = t.index(HERO_OLD_START)
    x = t.index(HERO_OLD_END, s) + len(HERO_OLD_END)
    t = t[:s] + "<!-- PB:abhero -->\n" + HERO + "\n<!-- /PB:abhero -->" + t[x:]
else:
    t = put(t, "abhero", HERO)
t = t.replace('<img src="@H@/site/images/photos/plants-portrait.jpg" alt="Genasys smiling by her plants" data-par fetchpriority="high">',
              f'<img src="{FAM}gen-adri-peace-close.jpg" alt="Gen holding Adri as they both throw up peace signs" data-par fetchpriority="high">')
t = t.replace(f'<img src="{FAM}gen-adri-smile.jpg" alt="Gen and her son Adri at lunch together" data-par fetchpriority="high">',
              f'<img src="{FAM}gen-adri-peace-close.jpg" alt="Gen holding Adri as they both throw up peace signs" data-par fetchpriority="high">')

t = t.replace(f'<img src="{FAM}gen-adri-standing.jpg" alt="Gen and her son Adri standing together outside in the sunshine" data-par fetchpriority="high" style="object-position:50% 30%">',
              f'<img src="{FAM}gen-adri-peace-close.jpg" alt="Gen holding Adri as they both throw up peace signs" data-par fetchpriority="high">')

t = t.replace(f'<img src="{FAM}gen-adri-standing-close.jpg" alt="Gen and her son Adri standing together outside in the sunshine" data-par fetchpriority="high">', f'<img src="{FAM}gen-adri-peace-close.jpg" alt="Gen holding Adri as they both throw up peace signs" data-par fetchpriority="high">')
STORY = f'''<section class="sec pb-sec pb-cream" id="more-of-me">
 <div class="wrap pb-split">
  <div class="pb-photos" data-up>
   <figure class="pb-ph"><img src="{FAM}gen-solo-gate.jpg" alt="Gen smiling in her sunglasses outside" loading="lazy" style="object-position:50% 25%"></figure>
  </div>
  <div class="pb-copy">
   <h2 data-split>For a long time, you only got to meet <em>the business version of me.</em></h2>
   {leads(["The serious blogging coach.",
           "The woman who studies buyer psychology, talks about sales strategies, designs websites and gets ridiculously excited when Claude releases a new capability.",
           "And that woman is genuinely me."])}
   <p class="pb-big" data-up>{e("But she's not all of me.")}</p>
   {leads(["I'm also the mom who will do something ridiculous just to make her son laugh. Who loves listening to the questions his little brain comes up with and figuring out how to explain the world to him.",
           "I'm the woman who could happily spend an afternoon cooking something delicious for the people she loves.",
           "The woman who wants to travel, make friends, have adventures, grow stronger in her faith and become someone who loves people generously.",
           "And somewhere along the way, I realized I'd spent so much time building a business on the internet that I'd forgotten to show the actual human being behind it.",
           "I want to change that.",
           "Not because I've lost my passion for business. I genuinely love what I do.",
           "But because I want to create more than educational content. I want to create things that make people feel something.",
           "I want to make you laugh. Make you think. Teach you something fascinating. Share a moment that makes you remember your own childhood or look at motherhood a little differently.",
           "I want to enjoy creating again."])}
   <p class="pb-big" data-up>And I want my son to grow up seeing a mother who enjoys her own life, too.</p>
  </div>
 </div>
</section>'''
t = put(t, "story", STORY, anchor="<!-- 03 AUDIENCE vs BUSINESS -->")

BEYOND = f'''<section class="sec s-mem s-beyond">
 <div class="wrap"><div class="nar">
  <p class="eye">Beyond the laptop.</p>
  <h2 data-split>Motherhood is one of the greatest loves of my life. <em>{e("It's also one of the hardest things I've ever done.")}</em></h2>
  {leads(["I absolutely adore being Adrian's mom.",
          "I love watching him discover something new. Hearing his hilarious little opinions. Teaching him about Jesus. Making up games, being silly together and watching his personality become more and more his own.",
          "But motherhood can also be incredibly overwhelming."])}
  <figure class="wide" data-up><img src="{FAM}gen-adri-silly.jpg" alt="Gen and Adri making silly faces at lunch" loading="lazy" style="object-position:50% 35%"></figure>
  {leads(["There are days when I would genuinely love to go to the bathroom without an audience.",
          "Days when I feel like my brain has been answering questions, anticipating needs and worrying about another human being since the second I opened my eyes.",
          "And then bedtime comes.",
          "He's sleeping peacefully. He's safe. And I can finally exhale.",
          "I think more mothers deserve permission to talk about both sides of that experience."])}
  <p class="triplet" data-up><span>{e("You can love being a mom and still want time to yourself.")}</span><span>{e("You can have toys all over your living room and still be a wonderful mother.")}</span><span>{e("You can want to make a lot of money, build an incredible business and experience the world without loving your children any less.")}</span></p>
  {leads(["And sometimes, instead of judging another mother's messy house, we should probably ask whether she needs someone to give her a break.",
          "I don't want to pretend I've mastered the balance between motherhood and ambition.",
          "I'm figuring it out, too."])}
  <p class="quote" data-up>{e("And that's a big part of")} <em>{e("what I'll be sharing here.")}</em></p>
 </div></div>
</section>'''
if "<!-- PB:beyond -->" not in t:
    s = t.index('<section class="sec s-mem s-beyond">')
    x = t.index("</section>", s) + len("</section>")
    t = t[:s] + "<!-- PB:beyond -->\n" + BEYOND + "\n<!-- /PB:beyond -->" + t[x:]
else:
    t = put(t, "beyond", BEYOND)

KNOW_ITEMS = [
    ("My favorite little human", "Adrian. Four years old and easily the funniest person I know."),
    ("Something I could talk about for hours", "Buyer psychology, business strategy and the fascinating things AI can do."),
    ("What I'm working toward", "A home of my own, a thriving business and a life full of meaningful experiences."),
    ("My favorite sound", "My son's uncontrollable laughter."),
    ("Something I want more of", "Friendships, adventures, creativity and time away from my laptop."),
    ("What matters deeply to me", "My relationship with God and becoming a more loving, gentle and generous woman."),
    ("My unpopular parenting opinion", "Let kids be kids. Your house doesn't need to look like nobody lives in it."),
    ("My ideal kind of success", "Making money doing work I love while having plenty of life left to live."),
    ("When my best thoughts happen", "After bedtime, when nobody needs anything from me."),
    ("Something I'm rediscovering", "How much I genuinely enjoy creating things just because I want to."),
]
KNOW = ('''<section class="sec s-faq s-know">
 <div class="wrap">
  <div class="nar"><p class="eye">A few things about Gen</p><h2 data-split>The woman behind <em>the business.</em></h2></div>
  <div class="faqg pb-know" data-stagger>''' + "".join(f'<div><p class="k">{e(k)}</p><p>{e(v)}</p></div>' for k, v in KNOW_ITEMS) + '''</div>
 </div>
</section>''')
if "<!-- PB:know -->" not in t:
    s = t.index('<section class="sec s-faq s-know">')
    x = t.index("</section>", s) + len("</section>")
    t = t[:s] + "<!-- PB:know -->\n" + KNOW + "\n<!-- /PB:know -->" + t[x:]
else:
    t = put(t, "know", KNOW)
p.write_text(t)

# ---------------------------------------------------------------- 4. Gen & Adri page
GA_CARDS = [
    (FAM + "gen-adri-silly.jpg", "Gen and Adri making silly faces", "My Tiny CEO", "Little conversations with a little boy who has very big opinions."),
    (FAM + "gen-adri-spatula-close.jpg", "Gen pretending to cook Adri in a giant pan", "Mommy's Shenanigans", "Surprises, funny moments, holiday adventures and the things I do just to make him laugh."),
    ("@H@/site/images/photos/desk-mic-smile.jpg", "Gen smiling at her desk", "The Boss Lady Diaries", "The ongoing story of rebuilding my business while making more room for motherhood, creativity and everyday life."),
    (FAM + "gen-adri-kitchen.jpg", "Gen and Adri at the kitchen counter", "Life Lately", "Whatever we're getting into, whatever I'm learning and whatever memories we're making."),
]
GA = f'''@INC:/tmp/site/inc/promo.html@
<!-- Gen & Adri: Gen's creator home (copy from Gen's Dec 8 2026 plan, word for word) -->
<section class="pb-ga-hero">
 <div class="wrap pb-split">
  <div class="pb-copy">
   <p class="eye" data-fade>Making a living. Making memories.</p>
   <h1 data-split>Welcome to the wonderfully unpredictable world of <em>Gen &amp; Adri.</em></h1>
   <p class="pb-big" data-fade>One ambitious mama. One hilarious little boy. A whole lot of life to experience together.</p>
  </div>
  <div class="pb-stack" data-fade>
   <figure class="s1"><img src="{FAM}gen-adri-peace-close.jpg" alt="Gen holding Adri as they both throw up peace signs" fetchpriority="high" style="object-position:50% 30%"></figure>
   <figure class="s2"><img src="{FAM}gen-adri-smile.jpg" alt="Gen and Adri at lunch together"></figure>
   <figure class="s3"><img src="{FAM}gen-adri-standing-close.jpg" alt="Gen and Adri standing together in the sunshine" style="object-position:50% 30%"></figure>
   <figure class="s4"><img src="{FAM}gen-adri-spatula-close.jpg" alt="Gen pretending to cook Adri in a giant pan"></figure>
  </div>
 </div>
</section>
<section class="sec s-mem pb-sec pb-cream">
 <div class="wrap"><div class="nar">
  {leads(["I'm Gen, the woman behind Boss Lady Bloggers. Adri is my favorite little human, resident comedian and the reason I never quite know what a conversation is going to turn into.",
          "Here you'll find funny motherhood moments, everyday adventures, creative projects, little conversations about life and a glimpse into what happens when an ambitious businesswoman closes her laptop and becomes Mommy again.",
          "You'll also get to follow my own story as I rebuild my business, rediscover my creativity and pursue the life I want to create."])}
  <p class="triplet pb-trip" data-up><span>{e("Sometimes we're doing something exciting.")}</span><span>{e("Sometimes we're just being ridiculous.")}</span><span>{e("Sometimes I'm talking business.")}</span></p>
  {leads(["And sometimes my four year old has a question that leaves me completely speechless."])}
  <p class="quote" data-up>Welcome to <em>our little world.</em></p>
 </div></div>
</section>
<section class="sec pb-sec pb-plum on-dark">
 <div class="wrap">
  <div class="nar"><p class="eye">{e("What's happening")}</p><h2 data-split>{e("What's happening")} <em>in our world?</em></h2></div>
  <div class="pb-cards">{"".join(f'<div class="pb-card" data-up><span class="pb-cimg"><img src="{i}" alt="{e(a)}" loading="lazy"></span><span class="pb-ck">{e(k)}</span><span class="pb-ct">{e(x)}</span></div>' for i, a, k, x in GA_CARDS)}</div>
 </div>
</section>
<section class="sec pb-sec pb-blush">
 <div class="wrap"><div class="nar">
  <h2 data-split>Wondering what Mommy <em>actually does for work?</em></h2>
  {leads(["When I'm not answering preschooler questions or planning my next ridiculous surprise, I'm a professional blog coach, business strategist and website designer.",
          "Through Boss Lady Bloggers, I help women build blogging businesses around valuable offers, gorgeous websites and strategic marketing."])}
  <div class="btns"><a class="btn" href="/" data-mag>Explore the Business Side of My World <i>&#8599;</i></a><a class="btn ghost" href="/#ramblings" data-mag>Send Me Your Ramblings <i>&#8599;</i></a></div>
 </div></div>
</section>
@INC:/tmp/site/inc/mcpop.html@
'''
(SITE / "pages/genadri.html").write_text(GA)
(SITE / "pages/genadri.css").write_text("""/* Gen & Adri page */
.pb-ga-hero{padding:clamp(130px,14vw,180px) 0 clamp(70px,8vw,110px);background:var(--bl);overflow:hidden}
.pb-ga-hero h1{font-size:clamp(48px,6.4vw,92px);line-height:.98;margin:0}
.pb-stack{position:relative;aspect-ratio:1/1;max-width:560px;width:100%;margin:0 auto}
.pb-stack figure{position:absolute;margin:0;width:52%;aspect-ratio:3/4;border-radius:22px;overflow:hidden;border:8px solid var(--soft);box-shadow:0 30px 60px -26px rgba(58,28,42,.5)}
.pb-stack img{width:100%;height:100%;object-fit:cover;display:block}
.pb-stack .s1{left:24%;top:4%;z-index:3;transform:rotate(-2deg)}
.pb-stack .s2{left:0;top:30%;z-index:2;transform:rotate(-8deg);width:44%}
.pb-stack .s3{right:0;top:0;z-index:1;transform:rotate(7deg);width:42%}
.pb-stack .s4{right:2%;bottom:0;z-index:4;transform:rotate(5deg);width:40%}
.pb-trip span:nth-child(3){color:var(--plum);font-style:normal}
""")

# ---------------------------------------------------------------- 5. shared CSS, footer, form message
c = SITE / "core.css"
ct = c.read_text()
MARK = "/* PB: personal brand components */"
CSS = MARK + """
.pb-tagline{margin:22px auto 0;font:600 italic 17px/1.4 var(--fb);color:var(--berry);text-align:center}
.pb-blush{background:var(--bl)}.pb-cream{background:var(--cream)}.pb-plum{background:var(--plum)}
.pb-split{display:grid;grid-template-columns:minmax(0,.95fr) minmax(0,1.05fr);gap:clamp(36px,5vw,80px);align-items:center}
.pb-rev .pb-photos{order:2}
.pb-copy{min-width:0;text-align:left}
.pb-copy h1,.pb-copy h2{text-align:left;margin:0}
.pb-copy .lead{margin:16px 0 0;max-width:600px;text-align:left;font-weight:500;color:var(--cocoa)}.pb-sec .lead,.s-about .lead,.s-blog .lead{font-weight:500;color:var(--cocoa)}.on-dark .pb-copy .lead,.pb-sec.on-dark .lead{color:#F6E1E8}
.pb-sec .quote{margin:26px 0 0;font:700 clamp(20px,1.8vw,24px)/1.4 var(--fb);color:var(--plum)}
.pb-big{margin:24px 0 0;font:700 clamp(19px,1.7vw,23px)/1.45 var(--fb);color:var(--plum);max-width:600px}
.on-dark .pb-big{color:var(--cream)}
.pb-l{justify-content:flex-start;margin-top:30px}
.pb-photos{position:relative;min-width:0;padding:0 8% 10% 0}
.pb-ph{margin:0;border-radius:999px 999px 28px 28px;overflow:hidden;aspect-ratio:3/4;box-shadow:0 40px 80px -36px rgba(58,28,42,.55)}
.pb-ph img,.pb-ph2 img{width:100%;height:100%;object-fit:cover;display:block}
.pb-ph2{position:absolute;right:0;bottom:0;width:44%;aspect-ratio:3/4;margin:0;border-radius:20px;overflow:hidden;border:8px solid var(--soft);transform:rotate(5deg);box-shadow:0 30px 60px -24px rgba(58,28,42,.5)}
.pb-rev .pb-photos{padding:0 0 10% 8%}
.pb-cards{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(16px,2vw,24px);margin-top:clamp(36px,4vw,56px)}
.pb-card{display:flex;flex-direction:column;gap:10px;text-decoration:none;background:var(--cream);color:var(--plum);border-radius:24px;padding:14px 14px 22px;transition:transform .3s}
.pb-card:hover{transform:translateY(-6px)}
.pb-cimg{display:block;aspect-ratio:4/5;border-radius:16px;overflow:hidden;background:var(--blush)}
.pb-cimg img{width:100%;height:100%;object-fit:cover;display:block}
.pb-cimg.pb-contain img{object-fit:contain;padding:8%}
.pb-ck{font:700 19px/1.25 var(--fb);color:var(--plum);padding:4px 6px 0}
.pb-ct{font:600 15px/1.55 var(--fb);color:var(--mauve);padding:0 6px}
.pb-cl{margin-top:auto;padding:8px 6px 0;font:700 15px/1.3 var(--fb);color:var(--berry)}
.pb-form{margin-top:26px;max-width:520px}
.pb-know{grid-template-columns:repeat(2,minmax(0,1fr))!important}
@media (max-width:1000px){.pb-cards{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:820px){.pb-split{grid-template-columns:minmax(0,1fr)}.pb-rev .pb-photos{order:0}.pb-photos,.pb-rev .pb-photos{max-width:460px;margin:0 auto;width:100%}}
@media (max-width:560px){.pb-cards{grid-template-columns:minmax(0,1fr)}.pb-know{grid-template-columns:minmax(0,1fr)!important}}
"""
if MARK in ct:
    ct = ct[:ct.index(MARK)].rstrip() + "\n"
c.write_text(ct + CSS)

f = SITE / "footer.html"
ft = f.read_text()
if 'href="/gen-and-adri"' not in ft:
    ft = sub1(ft, '<a href="/about">About</a><a href="/blog-coaching">', '<a href="/about">About</a><a href="/gen-and-adri">Gen &amp; Adri</a><a href="/blog-coaching">')
f.write_text(ft)

j = SITE / "core.js"
jt = j.read_text()
old = "if(!id){msg.textContent='Registration is opening soon. Please check back shortly.';return;}"
if old in jt:
    jt = jt.replace(old, "if(!id){msg.textContent=form.getAttribute('data-soon')||'Registration is opening soon. Please check back shortly.';return;}")
j.write_text(jt)
print("personal brand update applied")
