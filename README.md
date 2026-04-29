# Apex AI — Waitlist Landing Page Template

A premium AI SaaS waitlist landing page built with Next.js 15, Tailwind CSS v4, and Framer Motion.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Customizing Content

**All text, links, and SEO metadata live in one file:**

```
config/site.ts
```

Open it and edit the values — no coding knowledge needed. Every field has a comment explaining what it controls.

---

## Connecting the Waitlist Form

The form submits to `/api/waitlist`. By default it stores signups in memory (resets on restart). To persist signups, open `app/api/waitlist/route.ts` and uncomment one of the three integration options:

| Service | What you need |
|---|---|
| **Resend** (recommended) | `RESEND_API_KEY` + `RESEND_AUDIENCE_ID` |
| **Loops.so** | `LOOPS_API_KEY` |
| **ConvertKit / Kit** | `CONVERTKIT_API_KEY` + `CONVERTKIT_FORM_ID` |

Create a `.env.local` file in the root and add your keys:

```
RESEND_API_KEY=re_xxxxxxxxxxxx
RESEND_AUDIENCE_ID=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
```

---

## Project Structure

```
app/
  page.tsx              Server Component — imports all sections
  layout.tsx            Fonts + global metadata
  globals.css           Tailwind v4, animations, design tokens
  api/waitlist/
    route.ts            POST handler — wire your email service here
config/
  site.ts               ALL strings, SEO, and links (edit this file)
lib/
  utils.ts              cn() utility (clsx + tailwind-merge)
components/
  nav.tsx               Fixed glassmorphism navigation
  hero.tsx              Animated headline + waitlist form
  logo-cloud.tsx        Marquee logo strip (Server Component)
  features.tsx          Bento grid feature section
  cta-strip.tsx         Bottom call-to-action
  footer.tsx            Minimal footer
  waitlist-form.tsx     Form with validation and success state
  ui/
    bento-card.tsx      Card with border-beam hover effect
    reveal.tsx          Scroll-triggered fade-in wrapper
```

---

## Deploying to Vercel

```bash
npm i -g vercel
vercel
```

Add your environment variables in the Vercel dashboard under **Settings → Environment Variables**.

---

## Tech Stack

- [Next.js 15](https://nextjs.org) (App Router, Server Components)
- [Tailwind CSS v4](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)
- [Geist Font](https://vercel.com/font)
- [Lucide React](https://lucide.dev)

---

## License

MIT — use it for personal and commercial projects.
