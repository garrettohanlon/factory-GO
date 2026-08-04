# Compliance Droid

Factory product proposal and live demo for Garrett O'Hanlon.

## Published project

- GitHub: https://github.com/garrettohanlon/Factory-GO-R1
- Demo: https://factory-compliance-droid.vercel.app/demo
- Deck: https://factory-compliance-droid.vercel.app/
- Print view: https://factory-compliance-droid.vercel.app/print

A product proposal for Factory, presented as a live Next.js app.

- `/` is the 13-slide executive product narrative. Navigate with the left and right arrow keys, or the dots at the bottom.
- `/demo` is the interactive Compliance Droid product prototype. Open the live demo directly at https://factory-compliance-droid.vercel.app/demo. It includes an executive governance dashboard, exception queue, Security, Fair Lending, Privacy, and Operational risk scenarios, explainable findings, policy glossary drawers, evidence, and human approval routing.

The pitch in one line: Factory taught droids to write production code, but in regulated industries they still cannot ship it. The Compliance Droid is the governance layer that lets autonomous agents operate inside a bank, insurer, or hospital, and it is the key that unlocks Factory's hardest, highest-value accounts.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000 for the deck and http://localhost:3000/demo for the console.

## Push to GitHub

```bash
git add -A
git commit -m "Compliance Droid: Factory product proposal"
git remote add target git@github.com:garrettohanlon/Factory-GO-R1.git
git push -u target main
```

If you do not use the GitHub CLI, create an empty repo on github.com and then:

```bash
git remote add origin https://github.com/<your-username>/compliance-droid.git
git branch -M main
git push -u origin main
```

## Deploy to Vercel

1. Go to vercel.com and import the GitHub repo.
2. Framework preset auto-detects as Next.js. No environment variables needed.
3. Deploy. The deck is at the root URL, the demo at `/demo`.

No external dependencies, no API keys, no database. Static-friendly and fast.

## Export the deck to PDF

The deck also renders as a print-friendly route at `/print` (all seven slides stacked as 16:9 pages). To produce `compliance-droid-deck.pdf`:

```bash
npm run build
npx next start -p 3100
npm install --no-save puppeteer-core
node scripts/render-pdf.mjs
```

## Stack

Next.js 15 (App Router), React 19, plain CSS. No Tailwind or component libraries, so nothing to break at build time.
