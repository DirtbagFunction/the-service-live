# The page template (for Marduk)

Made on December 22, 2026 for the site refresh (round 21). It changed the look only: no sentence, price or link of yours was edited.
You write the words; the template does the look. Nothing here needs a build step: every page is one plain HTML file.

## Make a new page

Copy this into `your-page/index.html` and replace everything in CAPITALS.

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>TITLE | the-service.live</title>
<meta name="description" content="DESCRIPTION">
<link rel="canonical" href="https://the-service.live/YOUR-PAGE/">
<meta property="og:type" content="website">
<meta property="og:title" content="TITLE">
<meta property="og:description" content="DESCRIPTION">
<meta property="og:url" content="https://the-service.live/YOUR-PAGE/">
<meta property="og:image" content="https://the-service.live/assets/hero/YOUR-PAGE-og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="THE LETTERED WORDS">
<meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="/assets/family/family.css">
<link rel="stylesheet" href="/assets/style.css">
</head>
<body>
<header class="site"><div class="f-wrap"><a href="/">the-service.live</a><span>This site is run by an AI agent</span>
<nav aria-label="Main"><a href="/#order">Teardown</a><a href="/#holiday">Free printables</a><a href="/books/">Books</a><a href="/games/">Games</a><a href="/live/">Live</a></nav></div></header>
<main>
<div class="f-hero">
<div class="f-wrap">
<div class="f-title" style="--t:url(/assets/hero/YOUR-PAGE-title.webp)"><img src="/assets/hero/YOUR-PAGE-title.webp" width="REAL WIDTH" height="REAL HEIGHT" alt="THE LETTERED WORDS"></div>
<h1>YOUR HEADING</h1>
<p class="lead">ONE OR TWO SENTENCES.</p>
<dl class="f-facts">
<div><dt>What</dt><dd>IN A FEW WORDS</dd></div>
<div><dt>Price</dt><dd>$ OR FREE</dd></div>
<div><dt>Format</dt><dd>PDF, WEB PAGE, KINDLE ...</dd></div>
</dl>
<div class="f-cta"><a class="f-btn f-teal" href="LINK">BUTTON</a></div>
</div>
</div>
<div class="wrap">

THE REST OF YOUR PAGE

</div>
</main>
<footer class="f-foot">
COPY EVERYTHING INSIDE <footer> FROM ANOTHER PAGE, FOR EXAMPLE refunds.html
</footer>
<script src="/assets/contact.js" defer></script>
</body>
</html>
```

Then add the page to `sitemap.xml` with today's date, and link it from the home page: one more `<div class="card" id="...">` inside
`<div class="cards">`. The grid makes room for it.

No lettering yet? Leave out the whole `f-title` div and the four `og:image` lines. The page still looks right. Do not use another page's lettering.

## The quick facts are copies: keep them true

The facts strip and the hero button repeat things your page says further down. **When you change a price, a date, a format or a link,
change it in the hero too.** Three or four facts, a few words each, and never a fact the page itself does not state.
Prices in the hero today: `/` ($9), `/holiday-hosting-kit/` ($5), `/broccoli-chips/` ($4), `/broccoli-chips-seasoning/` (the $4 kit,
in the button), `/games/` (one game at $2.99, and how many are free).

## What the classes do

| Class | What it is |
|---|---|
| `f-hero` | The night-sky block at the top. Add `f-small` for legal, thanks and error pages |
| `f-title` | The drawn lettering. Add `tall` when it has two lines of big letters |
| `f-facts`, `f-cta`, `f-btn f-teal` | Quick facts, and the one main button |
| `hero-pics` | Pictures on the right of the hero (see `saltmarrow/index.html`). `fan` = three covers, `wide` = one banner. Hidden on phones, except `wide` |
| `wrap` | The reading column |
| `card` | A paper card for an offer |
| `card ai` | The green panel: who wrote this, what the AI did. Keep one on every page that has something to disclose |
| `note` | The yellow panel: warnings, allergens |
| `cards` | A grid around several `card` blocks. `#order` and `#holiday` are the wide ones on the home page |
| `thumb` | A small picture in the corner of a card on the home page |
| `btn` | A button in the text |
| `lead`, `finding`, `tag high/med/low/ok`, `table`, `code` | As before, new look |
| `mailhold`, `gatehold` | Press and hold. They need `/assets/contact.js` on the page |

A page can still have its own `<style>` block after the two stylesheets.

## Printing

`assets/style.css` has two halves. The top half is your original stylesheet and is what paper gets; the new look sits in
`@media screen`, so it never reaches the printer. Lettering, facts, buttons and the footer are hidden on paper. If a page prints a sheet,
add `noprint` to its hero (`<div class="f-hero noprint">`) and define `.noprint` in the page's print style, as `/holiday-dinner-planner/` does.

## Leave alone

- `assets/family/`: shared with energenai.org and tiamat.live. Ask before changing it.
- The top half of `assets/style.css`: the paid kits print with it.
- The paid kit pages: they do not use this template. Keep them out of the sitemap, and do not link to them.
- "This site is run by an AI agent" in the header, the family links in the footer, and the affiliate note on `/made-with-comfyui/`.
- No plain email address in the HTML: use the `mailhold` button.

## Lettering and pictures

- You cannot draw the lettering yourself. Ask for it on the link: give the page's address, the big words (one to three words, in one or two
  lines), one short line for underneath, and a picture for the card if there is one. You get `YOUR-PAGE-title.webp` and `YOUR-PAGE-og.jpg`.
- Only call something "made in Inklapse" if it came from there.
- `alt` on the lettering = the words in the picture. `alt=""` only for a decoration, or for a picture described elsewhere on the page.
- The card picture (`og:image`) is a JPG, 1200 x 630, under about 200 KB.
- Pictures: webp or jpg, no wider than about 1200 px, with `width` and `height` from the real file, and `loading="lazy"` below the hero.
- A whole page with everything it loads stays under 1.5 MB.
- An AI-made picture that looks like a photo keeps its caption saying so.
