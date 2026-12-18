"""Floating BOSS Business System mockups throughout the membership pages (Membership, Membership Offer, Black Friday).

Gen, Dec 1 2026: "the mockups are not throughout the entire pages... and not square images... they should be floating."
- Every mockup is a transparent cutout (site/images/boss/float/*.webp) with a soft shadow and a slow float. No boxes.
- Each section listed below gets a floating block just before it closes, picked to match what the section talks about.
- The "Take a look inside" grid loses its cards and floats too.
Screenshots are never cropped. Safe to run again: blocks sit between FLT markers and get replaced, never doubled.
Run: python3 motion-site/scripts/float_mockups.py   (then rebuild the three pages)
"""
import re
from pathlib import Path

SITE = Path(__file__).resolve().parent.parent / "site"
IMG = "@H@/site/images/boss/float/"

ALT = {
    "00-all-9-modules": "All 9 modules of the BOSS Business System",
    "01-boss-suite-all-devices": "The BOSS Business System on a desktop, laptop, tablet and phone",
    "02-module-1-tools-and-lessons": "Lessons and tools inside a BOSS module",
    "03-module-2-copy-writer-and-headlines": "The copy writer and headline library",
    "04-module-2-brand-builder": "The brand builder",
    "05-sop-and-prompt-libraries": "The SOP and prompt libraries",
    "06-website-template-library": "The members only website template library",
    "07-template-library-all-devices": "The website template library on every device",
    "08-all-20-website-templates": "All 20 members only website templates",
    "module-1-business-foundation": "Module 1, Business Foundation",
    "module-2-copy-brand-website": "Module 2, Copy, Brand and Website",
    "module-3-content-production-engine": "Module 3, Content Production Engine",
    "module-4-marketing-distribution": "Module 4, Marketing and Distribution",
    "module-5-digital-product-development": "Module 5, Digital Product Development",
    "module-6-email-sales-systems": "Module 6, Email and Sales Systems",
    "module-7-validation-launch": "Module 7, Your Validation Launch",
    "module-8-ai-automation-hub": "Module 8, AI and Automation Hub",
    "module-9-ceo-productivity-system": "Module 9, CEO Productivity System",
}

# page -> [(text that opens the section's h2, [mockups])]
PLAN = {
    "membership": [
        ("More information isn&rsquo;t", ["module-1-business-foundation"]),
        ("What if you knew exactly what you needed to work on", ["02-module-1-tools-and-lessons", "module-2-copy-brand-website"]),
        ("The Blogging Ladies <em>Membership", ["01-boss-suite-all-devices"]),
        ("Meet the BOSS <em>Business System", ["00-all-9-modules"]),
        ("Your business doesn&rsquo;t need another generic checklist", ["module-3-content-production-engine", "module-4-marketing-distribution"]),
        ("turn those big business goals into projects", ["module-5-digital-product-development", "module-7-validation-launch"]),
        ("What could your next <em>ninety days", ["module-6-email-sales-systems", "module-9-ceo-productivity-system"]),
        ("You could continue piecing together your business", ["module-8-ai-automation-hub", "05-sop-and-prompt-libraries"]),
        ("Everything included in your <em>Blogging Ladies", ["07-template-library-all-devices", "08-all-20-website-templates"]),
    ],
    "memoffer": [
        ("Press <em>play.", ["01-boss-suite-all-devices"]),
        ("Everything inside, <em>at half the price", ["00-all-9-modules"]),
        ("Blogging is back. <em>Are you?", ["07-template-library-all-devices"]),
    ],
    "blackfriday": [
        ("Remember what you wanted to accomplish", ["module-1-business-foundation"]),
        ("Especially now, when the blogging industry", ["module-8-ai-automation-hub"]),
        ("The Blogging Ladies <em>Membership", ["01-boss-suite-all-devices"]),
        ("Everything you&rsquo;re getting", ["00-all-9-modules"]),
        ("Imagine what you could be building instead of", ["module-3-content-production-engine", "module-5-digital-product-development"]),
        ("Your entire business strategy for <em>less than", ["07-template-library-all-devices"]),
        ("Why am I making this available <em>for", ["module-7-validation-launch", "module-9-ceo-productivity-system"]),
        ("You don&rsquo;t need to have everything figured out", ["module-2-copy-brand-website", "module-6-email-sales-systems"]),
    ],
}

# the "Take a look inside" grid: same captions, floating cutouts
INSIDE = [
    ("01-boss-suite-all-devices", "The BOSS Business System, on every device"),
    ("00-all-9-modules", "Every module, with its own lessons and tools"),
    ("06-website-template-library", "The members only website template library"),
    ("02-module-1-tools-and-lessons", "Lessons and tools"),
    ("03-module-2-copy-writer-and-headlines", "Copy writer and headline library"),
    ("04-module-2-brand-builder", "Brand builder"),
]

CSS_MARK = "/* FLOATING MOCKUPS */"
CSS = CSS_MARK + """
.flt{max-width:1180px;margin:clamp(44px,5vw,76px) auto 0;padding:0 clamp(18px,4vw,44px);display:flex;justify-content:center;align-items:flex-end;gap:clamp(10px,3vw,44px)}
.flt figure{margin:0;flex:0 1 auto;min-width:0}
.flt img{display:block;width:100%;height:auto;filter:drop-shadow(0 34px 36px rgba(58,28,42,.26)) drop-shadow(0 8px 12px rgba(58,28,42,.14));animation:blbfloat 8s ease-in-out infinite;will-change:transform}
.on-dark .flt img,.on-dark.flt img{filter:drop-shadow(0 34px 40px rgba(0,0,0,.5)) drop-shadow(0 8px 14px rgba(0,0,0,.3))}
.flt-1 figure{width:min(900px,100%)}
.flt-2 figure{width:min(540px,49%)}
.flt-2 figure:nth-child(2){margin-bottom:clamp(24px,5vw,72px)}
.flt-2 figure:nth-child(2) img{animation-delay:-4s}
@keyframes blbfloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}
.zmo-shots{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(30px,4vw,64px) clamp(20px,3vw,48px);align-items:end}
.zmo-shot{margin:0;background:none!important;border:0!important;border-radius:0!important;overflow:visible!important;display:flex;flex-direction:column;align-items:center;gap:16px}
.zmo-shot:nth-child(even){transform:translateY(clamp(0px,3vw,40px))}
.zmo-shot img{display:block;width:100%;height:auto;filter:drop-shadow(0 30px 34px rgba(58,28,42,.24)) drop-shadow(0 8px 12px rgba(58,28,42,.12));animation:blbfloat 8s ease-in-out infinite}
.zmo-shot:nth-child(3n+2) img{animation-delay:-3s}.zmo-shot:nth-child(3n) img{animation-delay:-5.5s}
.on-dark .zmo-shot img{filter:drop-shadow(0 30px 40px rgba(0,0,0,.5)) drop-shadow(0 8px 14px rgba(0,0,0,.3))}
.zmo-shot figcaption{font:500 12px/1.4 var(--fm,"DM Mono",monospace)!important;letter-spacing:.16em;text-transform:uppercase;color:var(--berry)!important;padding:0!important;text-align:center}
.on-dark .zmo-shot figcaption{color:var(--pop)!important}
@media (max-width:760px){.zmo-shots{grid-template-columns:1fr}.zmo-shot:nth-child(even){transform:none}.flt-2{flex-direction:column;align-items:center}.flt-2 figure{width:100%}.flt-2 figure:nth-child(2){margin-bottom:0}}
@media (prefers-reduced-motion:reduce){.flt img,.zmo-shot img{animation:none}}
"""


def fig(name):
    return f'<figure data-up><img src="{IMG}{name}.webp" alt="{ALT[name]}" loading="lazy"></figure>'


def block(key, names):
    return (f'<!-- FLT:{key} --><div class="flt flt-{len(names)}">' + "".join(fig(n) for n in names) + f'</div><!-- /FLT:{key} -->')


def run(page):
    p = SITE / "pages" / f"{page}.html"
    t = p.read_text()
    t = re.sub(r"<!-- FLT:[^>]*-->.*?<!-- /FLT:[^>]*-->", "", t, flags=re.S)  # rerun: drop old blocks
    for i, (anchor, names) in enumerate(PLAN[page]):
        h = next((m.start() for m in re.finditer(r"<h2[^>]*>(.*?)</h2>", t, re.S) if anchor in m.group(1)), -1)
        assert h > 0, (page, anchor)
        s = t.rfind("<section", 0, h)
        e = t.find("</section>", h)
        assert s >= 0 and e > h, (page, anchor)
        t = t[:e] + block(f"{page}-{i}", names) + t[e:]
    # the "Take a look inside" grid: cutouts, no cards
    m = re.search(r'<div class="zmo-shots">.*?</div>', t, re.S)
    if m:
        grid = '<div class="zmo-shots">' + "".join(
            f'<figure class="zmo-shot" data-up><img src="{IMG}{n}.webp" alt="{c}" loading="lazy"><figcaption>{c}</figcaption></figure>'
            for n, c in INSIDE) + "</div>"
        t = t[:m.start()] + grid + t[m.end():]
    p.write_text(t)
    c = SITE / "pages" / f"{page}.css"
    ct = c.read_text()
    if CSS_MARK in ct:
        ct = ct[:ct.index(CSS_MARK)]
    c.write_text(ct.rstrip() + "\n" + CSS)
    print("floating mockups:", page, sum(len(n) for _, n in PLAN[page]), "+ inside grid" if m else "")


for pg in PLAN:
    run(pg)
