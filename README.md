# ScamSense 🛡️

**Paste a suspicious text, email or WhatsApp message. ScamSense points out the warning signs and explains each one in plain language, in English, Español, हिन्दी or తెలుగు.**

🔗 **Live:** [scamsense-check.vercel.app](https://scamsense-check.vercel.app)
🧩 **Chrome extension:** right-click any text or link → "Check with ScamSense" (see [`extension/`](extension))

![ScamSense preview](og-image.png)

## Why I built this

Fake toll notices, "package on hold" texts, "Hi Mom, this is my new number" messages and fake IRS/USCIS threats are everywhere. They're easy to spot once you know the tricks, but many parents, grandparents and people new to the country haven't learned them yet, and most scam-awareness material is English-only. ScamSense explains *why* a message is suspicious, in the reader's own language, so they learn to spot the next one themselves.

## Features

- **Instant verdict:** Likely scam / Be careful / No common signs, with a risk meter
- **12 categories of warning signs**, each explained in plain language: urgency, unusual payment methods (gift cards, crypto, Zelle), requests for codes or SSNs, threats (arrest, deportation), government impersonation, secrecy, "new number" family tricks, too-good-to-be-true offers, fake delivery and toll notices, moving you to WhatsApp or Telegram, easy-money jobs, generic greetings
- **Fake email detection:** spots senders pretending to be a company (PayPal from a Gmail address, look-alike domains), hidden Reply-To addresses, and reads SPF, DKIM and DMARC results from pasted email headers
- **Link analysis:** shows the real website behind each link and catches look-alike domains (`usps.com-redelivery.info`, `paypa1-secure…`), brand/link mismatches, shortened links, risky domain endings, IP addresses, punycode and non-https links
- **AI second opinion (optional):** Claude reviews the message to catch new or cleverly worded scams, and reads messages in **any language**
- **4 languages:** full interface and explanations in English, Spanish, Hindi and Telugu
- **Chrome extension:** right-click selected text or a link to check it
- **Family-friendly:** copy a summary to send to a parent, plus clear next steps and how to report

## Architecture

```
Browser (index.html + engine.js + i18n.js)          Vercel serverless (api/explain.js)
┌──────────────────────────────────────────┐        ┌──────────────────────────────────┐
│ 1. Rule engine: weighted regex, 12 cats  │        │ rate limit (per IP)              │
│ 2. Link checker: registered domain,      │  click │ message wrapped as untrusted     │
│    look-alikes, brand mismatch           │ ─────▶ │ data (prompt-injection safe)     │
│ 3. Score → verdict (instant, private)    │        │ → Claude API → strict JSON       │
│ 4. UI in en / es / hi / te               │ ◀───── │ verdict, reasons, advice         │
└──────────────────────────────────────────┘        └──────────────────────────────────┘
          ▲
Chrome extension (right-click) → opens the site with the text in the URL #hash (never sent to a server)
```

**Why both rules and AI?** Rules are instant, free, private, and explain exactly what they found, which covers most everyday scams. The AI catches what rules can't: new wording, and messages in Hindi, Telugu and other languages. It only runs when the user clicks, so the privacy promise stays honest.

**Privacy:** the basic check never leaves the browser. The AI check sends the message to the Claude API only on click, and nothing is stored or logged.

## Setup

### Deploy (Vercel)
1. Import this repo in Vercel. No build step is needed.
2. Get an API key at [console.anthropic.com](https://console.anthropic.com) and **set a monthly spend limit** there.
3. In Vercel → Settings → Environment Variables, add `ANTHROPIC_API_KEY`, then redeploy.

Optional variables: `ANTHROPIC_MODEL` (default `claude-haiku-5-5`), `AI_LIMIT_PER_HOUR` (default `10` per visitor) and `AI_LIMIT_PER_DAY` (default `300` for everyone).

**Rate limits:** connect **Upstash Redis** (Vercel → Storage → Upstash → Redis, free tier) so the hourly and daily limits are shared across all server instances. Without it, each instance keeps its own count in memory.

### Run locally
```bash
npm i -g vercel
vercel dev        # serves the site and /api/explain at http://localhost:3000
node test.js      # rule engine + translation tests
```

### Install the Chrome extension (developer mode)
1. Open `chrome://extensions` and turn on **Developer mode**.
2. Click **Load unpacked** and choose the `extension` folder.
3. Select any text on a page, right-click it and choose **Check with ScamSense**.

## Roadmap

- [ ] Read screenshots (OCR)
- [ ] Publish the extension on the Chrome Web Store
- [ ] More languages (Tamil, Chinese, Vietnamese…)

## Disclaimer

ScamSense flags common warning signs. It can miss new tricks and can't prove a message is safe. When in doubt, contact the company or person using a number or website you already trust. Not affiliated with any company or government agency. Translations were machine-assisted; corrections are welcome.

Report scams in the US at [reportfraud.ftc.gov](https://reportfraud.ftc.gov), and forward scam texts to **7726 (SPAM)**.

## License

MIT. Built by Deepa Vallambai.
