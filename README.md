# ZINK: landing page

Landing page for "ZINK: agentic trading infrastructure".
Built with Next.js (App Router), TypeScript, Tailwind CSS and Framer Motion. The page is
prerendered as static HTML at build time, so it's fast and cheap to host on Vercel.

> **Private notebook: hidden from search engines on purpose.** Every page sends
> `<meta name="robots" content="noindex, nofollow">` (in `app/layout.tsx`) and the header
> `X-Robots-Tag: noindex, nofollow` (in `next.config.ts`). `public/robots.txt` still allows
> crawling, so search engines can read those noindex signals, and there is no sitemap.
> There's no password: anyone with the link can open the site. To make it public later,
> remove the `robots` line in `app/layout.tsx` and the `headers()` block in `next.config.ts`.

## Change the company name or any text

**All text lives in the content files:** [`content/site.ts`](content/site.ts) for the homepage, header and footer, [`content/agentic-trading.ts`](content/agentic-trading.ts) for the `/agentic-trading` page, and [`content/why-agentic-trading.ts`](content/why-agentic-trading.ts) for the `/why-agentic-trading` essay. You don't need to touch anything else.

- **Company name:** change `SITE_NAME = "ZINK"` at the top (always in capitals). It updates the logo, page titles, FAQ and share preview.
- **Demo request email:** change `DEMO_EMAIL` near the top. The demo form opens the visitor's email app addressed to it.
- **Menu:** edit `header.nav`. An entry with `items` becomes a dropdown (Products, Solutions); an entry with `href` is a plain link.
- **Hero:** `hero.eyebrow`, the headline `hero.titleStart` + rotating `hero.titleVerbs` + `hero.titleEnd` (screen readers read `hero.verbsReadable`), `hero.sub`, the buttons, and `hero.marquee` (the scrolling example commands under the chat).
- **Chat examples:** edit `chatExamples` (the automatic loop) and `tryDemo` (the "Try:" chips, the Approve button, the reply to free text and `resumeAfterMs`, 25000 = 25 seconds).
- **Solutions (tabs):** edit `solutions.items`: `label` (tab), `headline`, `number`, `text`, `href`, and `visual` (chat message, plan rows, badge text and `tone`).
- **Products:** edit `products.agent`, `products.controls` and `products.audit` (name, headline, text and the text inside each visual).
- **How it works:** edit `flow` (heading, line and the three diagram boxes).
- **Essay teaser and Volume:** edit `essayTeaser` and `volume`. Numbers of 10 or more in a Volume `stat` count up on scroll.
- **Security:** edit `security`: `note` (line under the heading), the seven `items` (each with a `visual`), the text inside the visuals in `security.visuals`, and `autoAdvanceMs`.
- **Ownership:** edit `ownership` (heading, paragraph, closing line and the phone thread in `ownership.visual`).
- **FAQ:** edit `faq.tabs` (General, Security, Integration), each with its questions (`q`) and answers (`a`).
- **Closing line and demo form:** edit `closing.line` and `demo`.
- **Footer:** edit `footer.columns`. Add a Legal column there once Impressum or Privacy pages exist.
- **Essay page:** edit `content/why-agentic-trading.ts`. **Solution pages:** edit `content/solutions.ts`.

Keep the quotes and commas as they are. If the site fails to build after an edit, a missing quote or comma is the usual cause.

**Share image:** `public/og-image.png` (1200×630 px). Replace it with your own if you like.

## Run it locally

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:3000. Edits to files show up in the browser immediately.

To test the production build:

```bash
npm run build
```

Then run `npx next start` to serve that build at http://localhost:3000.

To check the code: `npm run lint` (ESLint with the Next.js rules) and `npm run typecheck`.

## Folder structure

```
app/
  agentic-trading/page.tsx  The /agentic-trading page (hero, thesis, three pillars, FAQ, call to action)
  why-agentic-trading/page.tsx  The essay page (reading layout)
  solutions/[slug]/page.tsx  Shared template for the three solution pages
  layout.tsx        Fonts, page title, SEO and share-preview tags
  page.tsx          Puts the sections together in order
  globals.css       Base styles and focus outlines
components/
  Header.tsx        Sticky header: ZINK logo, Products and Solutions dropdowns, links, mobile menu, "Request a demo"
  Hero.tsx          Hero: eyebrow, headline with rotating verb, buttons, chat on an ImagePanel, marquee
  Marquee.tsx       Slow scrolling example commands (pause on hover or with the button)
  RotatingVerb.tsx  Rotating verb in the headline (trade → invest → hedge)
  ChatDemo.tsx      The chat (typing → plan → approval loop); in the hero also "Try:" chips, a real input and an Approve button
  Solutions.tsx     Solutions tabs: headline, counting number, text, link, and a mini visual
  Products.tsx      Agent, Controls and Audit rows with their visuals
  Flow.tsx          "How it works" diagram: your app → ZINK → your systems, with travelling dots
  EssayTeaser.tsx   Essay teaser above Volume
  Volume.tsx        "One sentence, months of orders" cards with counting numbers
  Security.tsx      Feature list with a large visual (desktop) or accordion (mobile)
  SecurityVisuals.tsx  The small animations used in the Security section
  Ownership.tsx     "Your users never leave your app" with the phone visual
  Faq.tsx           Questions in tabs; first question in each tab open on load; used on both pages
  Demo.tsx          Closing line + "See it in action" with the form
  DemoForm.tsx      Demo form (opens the visitor's email app for now)
  Footer.tsx        Link columns, logo, tagline, copyright with the current year
  ImagePanel.tsx    Rounded frame with the tint-to-page gradient and grain; white cards sit on it
  SectionHeader.tsx Eyebrow, heading and line used by each section
  PlanCard.tsx      "Proposed plan" box
  StatusChip.tsx, Badge.tsx  Status badges (Active, Approved, Needs approval, Blocked, Paused…)
  CountUp.tsx       Counting numbers
  FadeCard.tsx      Card shell for Volume
  useTabs.ts        Keyboard support for tabs
  Reveal.tsx        Plain wrapper (content is always visible)
  motion/           Shared animation helper (looping steps)
  solutions/, agentic/  Parts of the solution pages and the /agentic-trading page
  ui.ts             Shared button, card, section and heading styles
  icons.tsx         Arrow, shield and menu icons
  useReducedMotionSafe.ts  Reads the visitor's "reduce motion" setting
content/
  agentic-trading.ts  ← text for the /agentic-trading page
  why-agentic-trading.ts  ← text for the essay page
  solutions.ts      ← text for the three solution pages
  site.ts           ← ALL text, prompts and plans
public/
  og-image.png      Share preview image (placeholder)
  robots.txt        Allows crawling (so the noindex signals can be seen)
tailwind.config.ts  Design tokens: colors, radii, shadows, fonts, animations
next.config.ts      Build settings + the X-Robots-Tag noindex header
```

## Behaviour notes

- **Design:** warm off-white page (#F4F2EC), white cards with a warm border, ink #0E1A14, Geist and Geist Mono fonts. Deep green (#0F5132, hover #0B3F27, tint #DCE8E0) is the primary colour: buttons, links, eyebrows, highlighted words, numbers and focus rings. Status badges: tint + green = Active / Approved / Within limits, amber = Needs approval / Confirm / Waiting, red = Blocked, grey = Paused / Closed. All colours are in `tailwind.config.ts`.
- **Animations:** every animated visual shows its finished state by default (server render, screenshots, print, reduced motion) and animates only once it scrolls into view. The Security list moves on every 5 seconds until the visitor interacts.
- **Reduced motion:** visitors who turn on "reduce motion" see the first chat example already approved, the hero verb fixed on "trade", the marquee as a static row, the diagram dots standing still, every visual in its finished state, and no auto-advance in Security.
- **Demo form:** there's no backend yet. Submitting opens the visitor's email app with their details filled in, addressed to `DEMO_EMAIL`, then shows a confirmation. `TODO`s in `content/site.ts` and `components/DemoForm.tsx` mark where to plug in a real form service.
- No analytics or tracking is included.

## Deploy on Vercel

1. Sign in at [vercel.com](https://vercel.com) with GitHub.
2. Click **Add New… → Project**, choose the `agentictrading` repository and click **Import**.
3. Leave the settings as they are (Vercel detects Next.js) and click **Deploy**.
4. Every push to `main` redeploys the site automatically.
