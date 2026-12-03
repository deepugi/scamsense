# ScamSense 🛡️

**Paste a suspicious text, email or WhatsApp message. ScamSense points out the warning signs and explains each one in plain English.**

🔗 **Live:** [scamsense-check.vercel.app](https://scamsense-check.vercel.app)

![ScamSense preview](og-image.png)

## Why I built this

Fake toll notices, "package on hold" texts, "Hi Mom, this is my new number" messages and fake IRS/USCIS threats are everywhere. They're easy to spot once you know the tricks, but many parents, grandparents and people new to the country haven't learned them yet. ScamSense explains *why* a message is suspicious, so people learn to spot the next one themselves.

## Features

- **Clear verdict:** Likely scam / Be careful / No common signs, with a 10-step risk meter
- **12 categories of warning signs**, each explained in plain English:
  - Pressure to act fast
  - Unusual payment methods (gift cards, crypto, wire, Zelle)
  - Requests for passwords, one-time codes or SSNs
  - Threats (arrest, deportation, account locked)
  - Government impersonation (IRS, USCIS, Social Security)
  - Requests for secrecy
  - "New number" and family emergency tricks
  - Too-good-to-be-true offers and "processing fees"
  - Fake package delivery and unpaid toll notices
  - Moving you to WhatsApp or Telegram
  - Easy-money job offers
  - Generic greetings ("Dear customer")
- **Link analysis:** shows the real website behind each link and catches:
  - look-alike brand names (`usps.com-redelivery.info`, `paypa1-secure…`)
  - links that don't match the company named in the message
  - shortened links, risky domain endings, raw IP addresses, punycode and non-https links
- **Good signs too:** recognises normal one-time code messages ("Don't share this code")
- **The message, marked up:** every red flag highlighted in place
- **What to do next**, plus a button that copies the result to send to family
- **Private by design:** everything runs in your browser. Messages are never uploaded or stored.

## How it works

ScamSense is a single, dependency-free HTML file.

1. **Rule engine:** weighted regex patterns for each warning-sign category. Each category counts once, and dangerous combinations (for example, gift-card payment plus urgency) add extra weight.
2. **Link checker:** extracts URLs (with or without `https://`), finds the registered domain, and compares it with the official domains of brands and agencies. It also checks for digit swaps like `0→o` and `1→l`.
3. **Scoring:** the warning-sign score and link score are combined, and good signs subtract from it. A score of 6 or more means "Likely scam", 3 or more means "Be careful". Any look-alike link always means "Likely scam".

## Run it locally

```bash
git clone https://github.com/deepugi/scamsense.git
cd scamsense
open index.html      # macOS  (or just double-click the file)
```

## Roadmap

- [ ] AI explanations for new scam patterns the rules miss
- [ ] Read screenshots (OCR)
- [ ] Explanations in Spanish, Hindi and Telugu
- [ ] Chrome extension: right-click → "Check with ScamSense"

## Disclaimer

ScamSense flags common warning signs. It can miss new tricks and can't prove a message is safe. When in doubt, contact the company or person using a number or website you already trust. Not affiliated with any company or government agency.

Report scams in the US at [reportfraud.ftc.gov](https://reportfraud.ftc.gov), and forward scam texts to **7726 (SPAM)**.

## License

MIT. Built by Deepa Vallambai.
