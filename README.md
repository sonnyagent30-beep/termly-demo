# Termly — school fees prototype

A front-end concept of a school fees desk for a Nigerian private school: the term at a
glance, the student roll, a term-bill batch preview, a Paystack-style payments ledger,
and an honest page about what is missing.

This is a portfolio demo. **There is no database, no payment provider, no login and no
way to change anything.** Every student, guardian, bill and payment is invented.

## What it demonstrates

| Route | Screen |
| --- | --- |
| `/` | Today — fees expected, collected, outstanding and overdue; collection against expectation per class; the items that need the bursar's attention. |
| `/students` | The roll — 240 invented students across 8 classes, with guardian, term bill, paid, balance and status; searchable by name, guardian, class or admission number. |
| `/billing` | A term-bill batch preview — choose a class or the whole school and see the bills it would create, with tuition, levy, books and the one-off acceptance fee. Nothing is created. |
| `/payments` | A payments ledger — Paystack-style references, confirmed / pending / failed attempts, and how each status is counted. |
| `/about` | What the demo is and is not, where the numbers come from, and the design position. |

Nigerian school structure throughout: First Term 2026/2027, classes from Primary 4 to
SS2, term bills built from tuition + levy + books (+ a ₦50,000 acceptance fee for new
students), amounts in naira with thousands separators.

### One rule the whole app follows

Every count, percentage and total is **derived from the arrays in `src/data/demo.ts`**,
never typed into a screen. The overdue figure is the length of the filtered list on the
roll, not a number sitting next to it; the summary sentence on Today is computed from the
same totals as the KPI cards. Change a student's bill in the data file and the KPI, the
chart, the roll and the About-page arithmetic all move together.

## Stack

- Next.js 16.2.10 (App Router, static export)
- React 19.2.4
- TypeScript (strict)
- Hand-written CSS in `src/app/globals.css` — no Tailwind, no CSS framework
- Fonts via `next/font/google`: Inter for the body, Fraunces for display type
- No chart library, no UI kit, no database

## What is deliberately absent

- **No database** — the roll is generated once at module load from a fixed seed, so a
  reload returns the same invented term.
- **No Paystack integration** — no keys, no API calls, no money moves. References are
  strings invented in the data file.
- **No login or permissions** — "Bursar's desk" is a label, not an account.
- **No receipts or PDFs** — nothing can be printed, downloaded or exported.
- **No SMS or WhatsApp delivery** — the demo does not message guardians.
- **No payment plans, waivers or scholarships** — a bill is one amount; part payments are
  recorded payments, not a plan.
- **No testimonials, client logos or download links** — none of those things exist.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000/termly-demo/
npm run build      # static export to out/
```

To preview the production export locally, the folder must be named after the basePath:

```bash
npx next build
mkdir -p /tmp/termly-preview && cp -r out /tmp/termly-preview/termly-demo
cd /tmp/termly-preview && python3 -m http.server 8899
# open http://127.0.0.1:8899/termly-demo/
```

## Deployment

The source lives on `main`; the `out/` directory is force-pushed to `gh-pages`, with
`out/.nojekyll` present so GitHub Pages serves the `/_next/` assets. Pages is configured
with source `gh-pages` / `.`.

Live: <https://sonnyagent30-beep.github.io/termly-demo/>

### The one config that must not drift

`next.config.mjs` sets `basePath: "/termly-demo"`. **That value must equal the GitHub
repository name.** A mismatch returns HTTP 200 with no stylesheet at all — the page
renders as unstyled HTML, which is easy to miss and looks like a broken design.

Icon paths in `layout.tsx` are absolute and therefore spelled out as
`/termly-demo/favicon.svg`; `basePath` is not applied to absolute icon paths.

## Structure

```
src/app/            routes: page.tsx, students, billing, payments, about, globals.css
src/components/     Shell (nav + prototype banner), Roster, BillPreview, ui, Icons
src/data/demo.ts    the invented school, the generated roll and payments, all derived totals
src/lib/format.ts   naira, percentage and date formatting
```

## Honesty note

The prototype banner appears on every page: *"Prototype — a front-end concept of the
school fees tool. No database, no payments, no login. Every student, bill and figure is
invented."* Adebowa Grove College is fictional, its address is invented, and nothing here
is a statement about any real school or family.
