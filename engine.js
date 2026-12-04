// ScamSense rule engine: runs entirely in the browser (and in Node for tests).
// Returns language-neutral codes; the UI turns them into words via i18n.js.
(function (root) {
const F = [
  { k: 'pay', w: 3, p: /\b(gift ?cards?|itunes cards?|google play cards?|steam cards?|prepaid (debit )?cards?|bitcoin|btc|crypto(currency)?|usdt|wire transfer|western union|moneygram|zelle|venmo|cash ?app|scratch (off )?the codes?|photos? of the (cards?|codes?))\b/gi },
  { k: 'info', w: 3, p: /\b((send|share|give|tell|provide|reply with|confirm|enter|verify|update)( me| us)? (your |the |that )?(password|passcode|pin|otp|one[- ]time (pass)?code|verification code|security code|code (you|we) (just )?(received|sent)|ssn|social security( number)?|bank (account|details|info)|routing number|card (number|details)|cvv|login( details)?|account( details)?|date of birth|identity|personal (info|information|details)))\b/gi },
  { k: 'threat', w: 3, p: /\b(arrest(ed)?|warrant|deport(ed|ation)?|lawsuit|legal action|jail|prison|suspen(d|ded|sion)|(account|card|service|license) (will be |has been |is )?(locked|closed|blocked|terminated|frozen|disabled|suspended)|late fees?|penalt(y|ies)|fined|seized|revoked)\b/gi },
  { k: 'secret', w: 3, p: /\b(keep (this|it) (between us|secret|confidential|private|quiet)|don'?t tell (anyone|anybody|your)|do not tell|don'?t (call|talk to) (anyone|the bank|your)|this is confidential|between (you and me|us for now))\b/gi },
  { k: 'family', w: 3, p: /\b(hi (mom|mum|dad|grandma|grandpa|amma|nana)|(this is|it'?s) my new number|new (phone )?number|lost my phone|(dropped|broke) my phone|phone (is )?(broken|died)|i'?m in (trouble|jail|the hospital)|need (your )?help (urgently|now)|i'?ll pay you back)\b/gi },
  { k: 'gov', w: 2, p: /\b(irs|internal revenue|uscis|immigration (office|officer|services|department)|social security administration|ssa|medicare|fbi|homeland security|customs|dmv|bmv|police department|sheriff'?s office|court (notice|summons)|federal agent)\b/gi },
  { k: 'urg', w: 2, p: /\b(urgent(ly)?|immediately|right away|act now|asap|final (notice|warning|reminder)|last (chance|warning)|expires? (today|soon)|within \d+ ?(hours?|hrs?|minutes?|mins?|days?)|today only|by end of (the )?day|before it'?s too late)\b/gi },
  { k: 'prize', w: 2, p: /(?:\b|(?=\$))(you('ve| have)? won|winner|congratulations|lottery|sweepstakes|prize|claim (your|now)|unclaimed|cash reward|free (gift|iphone|money)|tax refund|inheritance|guaranteed (returns?|profits?|income)|double your (money|investment)|risk[- ]free|(processing|release|clearance|correction|unlock) fee|\$\d[\d,]*\s*(reward|bonus|incentive)|paid (interview|survey|study|research))\b/gi },
  { k: 'deliv', w: 2, p: /\b(delivery (failed|attempt|problem|issue)|(package|parcel|shipment) (is )?(on hold|held|pending|could not be delivered|undeliverable)|redeliver(y)?|incomplete address|address (is )?(incomplete|invalid)|unpaid tolls?|toll (balance|charges?|notice)|outstanding (toll|balance))\b/gi },
  { k: 'channel', w: 2, p: /\b((text|message|contact|add|reach|chat with) (me|us) (on|via|through) (whatsapp|telegram|signal|wechat)|on (whatsapp|telegram))\b/gi },
  { k: 'job', w: 2, p: /\b(work from home|earn \$?\d[\d,]* ?(\/|a|per)? ?(day|hour|week)|part[- ]time (job|opportunity)|daily pay|tasks? (job|platform)|hiring (now|immediately)|no experience (needed|required))\b/gi },
  { k: 'generic', w: 1, p: /\b(dear (customer|user|client|member|sir\/madam|sir or madam|account holder|valued customer)|valued customer|attention customer)\b/gi },
  { k: 'brand', w: 1, p: /\b(amazon|apple|icloud|paypal|microsoft|netflix|usps|fedex|dhl|chase|wells fargo|bank of america|capital one|venmo|coinbase|google|walmart|ohio turnpike|e-?zpass)\b/gi }
];
const BR = { amazon: ['amazon.com'], apple: ['apple.com', 'icloud.com'], paypal: ['paypal.com'], microsoft: ['microsoft.com', 'live.com', 'office.com', 'outlook.com'], netflix: ['netflix.com'], usps: ['usps.com'], ups: ['ups.com'], fedex: ['fedex.com'], dhl: ['dhl.com'], chase: ['chase.com'], wellsfargo: ['wellsfargo.com'], bankofamerica: ['bankofamerica.com'], capitalone: ['capitalone.com'], venmo: ['venmo.com'], coinbase: ['coinbase.com'], google: ['google.com'], walmart: ['walmart.com'], ohioturnpike: ['ohioturnpike.org'], ezpass: ['ezpassoh.com', 'e-zpassny.com', 'ezpassnj.com'], irs: ['irs.gov'], uscis: ['uscis.gov'], ssa: ['ssa.gov'] };
const NM = { amazon: 'Amazon', apple: 'Apple', paypal: 'PayPal', microsoft: 'Microsoft', netflix: 'Netflix', usps: 'USPS', ups: 'UPS', fedex: 'FedEx', dhl: 'DHL', chase: 'Chase', wellsfargo: 'Wells Fargo', bankofamerica: 'Bank of America', capitalone: 'Capital One', venmo: 'Venmo', coinbase: 'Coinbase', google: 'Google', walmart: 'Walmart', ohioturnpike: 'Ohio Turnpike', ezpass: 'E-ZPass', irs: 'IRS', uscis: 'USCIS', ssa: 'Social Security' };
const MENT = [['amazon', /\bamazon\b/i], ['apple', /\b(apple|icloud)\b/i], ['paypal', /\bpaypal\b/i], ['microsoft', /\bmicrosoft\b/i], ['netflix', /\bnetflix\b/i], ['usps', /\busps\b/i], ['fedex', /\bfedex\b/i], ['dhl', /\bdhl\b/i], ['chase', /\bchase (bank|account|card)|\bchase:/i], ['wellsfargo', /\bwells fargo\b/i], ['bankofamerica', /\bbank of america\b/i], ['capitalone', /\bcapital one\b/i], ['coinbase', /\bcoinbase\b/i], ['walmart', /\bwalmart\b/i], ['ohioturnpike', /\bohio turnpike\b/i], ['ezpass', /\be-?zpass\b/i], ['irs', /\b(irs|internal revenue)\b/i], ['uscis', /\buscis\b/i], ['ssa', /\bsocial security administration\b/i]];
const SHORT = new Set(['bit.ly', 'tinyurl.com', 't.co', 'goo.gl', 'is.gd', 'ow.ly', 'rebrand.ly', 'cutt.ly', 'shorturl.at', 'tiny.cc', 'rb.gy', 't.ly', 's.id', 'buff.ly', 'bl.ink']);
const RISKY = new Set(['top', 'xyz', 'icu', 'click', 'live', 'shop', 'buzz', 'cyou', 'vip', 'sbs', 'cfd', 'rest', 'bond', 'online', 'site', 'info', 'tk', 'ml', 'ga', 'cf', 'gq', 'win', 'loan', 'support', 'help', 'world', 'today', 'club', 'link']);
const URLRE = /\b(?:https?:\/\/[^\s<>"')\]]+|(?:www\.)?(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+(?:com|org|net|gov|edu|info|io|co|us|me|top|xyz|icu|click|live|shop|buzz|cyou|vip|sbs|cfd|rest|bond|online|site|app|link|ly|gl|at|cc|ru|cn|tk|ml|ga|cf|gq|in|uk|ca|biz|support|help|world|pro|today|win|loan|club|id)\b(?:\/[^\s<>"')\]]*)?)/gi;

const regDom = h => { const l = h.split('.'); const two = l.slice(-2).join('.'); return /^(co|com|org|net|gov)\.[a-z]{2}$/.test(two) && l.length > 2 ? l.slice(-3).join('.') : two; };
const isOff = (h, b) => BR[b].some(d => h === d || h.endsWith('.' + d));
const deSub = s => s.replace(/0/g, 'o').replace(/1/g, 'l').replace(/3/g, 'e').replace(/5/g, 's').replace(/rn/g, 'm');

function link(raw, ment) {
  const u = raw.replace(/[.,;:!?]+$/, ''); const sch = /^https?:\/\//i.test(u);
  let h = ''; try { h = new URL(sch ? u : 'http://' + u).hostname.toLowerCase(); } catch (e) { return null; }
  h = h.replace(/^www\./, ''); const reg = regDom(h), iss = []; let look = null;
  if (/^\d+\.\d+\.\d+\.\d+$/.test(h)) iss.push(['ip', 3]);
  if (h.includes('xn--')) iss.push(['puny', 3]);
  if (SHORT.has(h)) iss.push(['short', 2]);
  const toks = [...h.split(/[.-]/), ...deSub(h).split(/[.-]/)], cmp = h.replace(/[.-]/g, '') + ' ' + deSub(h).replace(/[.-]/g, '');
  for (const b in BR) { const hit = b.length <= 4 ? toks.includes(b) : cmp.includes(b); if (hit && !isOff(h, b)) { look = b; iss.push(['look', 4, { b: NM[b], r: reg }]); break; } }
  if (!look && !SHORT.has(h)) { const m = ment.filter(b => !isOff(h, b)); if (m.length && m.length === ment.length) iss.push(['mism', 3, { b: NM[m[0]], r: reg }]); }
  const tld = h.split('.').pop(); if (RISKY.has(tld)) iss.push(['tld', 2, { t: tld }]);
  if (/^http:\/\//i.test(u)) iss.push(['http', 1]);
  if ((reg.match(/-/g) || []).length >= 2 || h.split('.').length >= 5) iss.push(['long', 1]);
  return { u, h, reg, iss };
}

// Email sender check: who really sent it, Reply-To tricks, and SPF/DKIM/DMARC results from pasted headers.
const FREE = new Set(['gmail.com', 'googlemail.com', 'yahoo.com', 'ymail.com', 'outlook.com', 'hotmail.com', 'live.com', 'msn.com', 'aol.com', 'icloud.com', 'me.com', 'proton.me', 'protonmail.com', 'gmx.com', 'mail.com', 'yandex.com', 'zoho.com']);
const ADDR = /([^\s<>"@,;:]+@([a-z0-9-]+(?:\.[a-z0-9-]+)+))/i;
function header(txt, name) { const m = txt.match(new RegExp('^\\s*' + name + '\\s*:\\s*(.+)$', 'im')); return m ? m[1].trim() : ''; }
function sender(txt, ment) {
  let line = header(txt, 'From');
  if (!line) { const m = txt.match(/^[^\n<>]{0,60}<[^\s<>@]+@[a-z0-9.-]+\.[a-z]{2,}>/im); if (m) line = m[0].trim(); }
  // The real sending address is the one in <angle brackets>; Gmail shows "x@gmail.com via Service <real@service.com>".
  const am = line.match(/<\s*([^\s<>"@,;:]+@([a-z0-9-]+(?:\.[a-z0-9-]+)+))\s*>/i) || line.match(ADDR); if (!am) return null;
  const addr = am[1].toLowerCase(), dom = am[2].toLowerCase(), reg = regDom(dom);
  const name = line.replace(am[0], '').replace(/[<>"]/g, '').trim();
  const iss = [], good = [];
  const via = name.match(/([^\s<>"@,;:]+@([a-z0-9-]+(?:\.[a-z0-9-]+)+))\s+via\s+(.+)$/i);
  if (via && FREE.has(regDom(via[2].toLowerCase()))) iss.push(['via', 2, { r: regDom(via[2].toLowerCase()), s: via[3].trim() }]);
  // Only the display name counts as "claiming" a brand: a friend's Gmail that mentions "my Amazon order" is fine.
  const nm = name + (/[:]$/.test(name) ? '' : ':');
  const claimed = (MENT.find(([, r]) => r.test(nm)) || [])[0] || null;
  const domBrand = (() => { const toks = [...dom.split(/[.-]/), ...deSub(dom).split(/[.-]/)], cmp = dom.replace(/[.-]/g, '') + ' ' + deSub(dom).replace(/[.-]/g, ''); for (const b in BR) if ((b.length <= 4 ? toks.includes(b) : cmp.includes(b)) && !isOff(dom, b)) return b; return null; })();
  if (domBrand) iss.push(['slook', 4, { b: NM[domBrand], r: reg }]);
  else if (claimed && !isOff(dom, claimed)) iss.push(FREE.has(reg) ? ['free', 4, { b: NM[claimed], r: reg }] : ['smism', 3, { b: NM[claimed], r: reg }]);
  const rt = header(txt, 'Reply-To').match(ADDR);
  if (rt && regDom(rt[2].toLowerCase()) !== reg) iss.push(['reply', 2, { r: rt[1].toLowerCase() }]);
  const auth = (txt.match(/^\s*(Authentication-Results|ARC-Authentication-Results|Received-SPF)\s*:[\s\S]*?(?=^\S|\n\n|$(?![\s\S]))/gim) || []).join(' ').toLowerCase();
  if (auth) {
    if (/spf=(fail|softfail)|received-spf:\s*(fail|softfail)/.test(auth)) iss.push(['spf', 3]);
    if (/dkim=fail/.test(auth)) iss.push(['dkim', 2]);
    if (/dmarc=fail/.test(auth)) iss.push(['dmarc', 3]);
    if (/dmarc=pass/.test(auth) && !/=(fail|softfail)/.test(auth)) good.push('auth');
  }
  return { name, addr, dom, reg, iss, good, hasAuth: !!auth };
}

// Share of letters in Indic scripts (Devanagari, Telugu, Tamil, Kannada, Bengali, Gujarati, Gurmukhi, Malayalam)
// or other non-Latin scripts. The rules only understand English, so we tell the user to use the AI check.
function foreign(txt) {
  const letters = txt.match(/\p{L}/gu) || []; if (letters.length < 8) return false;
  const non = letters.filter(c => !/\p{Script=Latin}/u.test(c)).length;
  return non / letters.length > 0.3;
}

function check(txt) {
  const ranges = [], flags = [];
  for (const f of F) {
    f.p.lastIndex = 0; const hits = []; let m;
    while ((m = f.p.exec(txt))) { hits.push(m[0]); ranges.push({ s: m.index, e: m.index + m[0].length, k: f.w >= 3 ? 'r' : 'a', f: f.k }); if (!m[0]) f.p.lastIndex++; }
    if (hits.length) flags.push({ k: f.k, w: f.w, hits: [...new Set(hits.map(x => x.trim()))].slice(0, 3) });
  }
  const ment = MENT.filter(([, r]) => r.test(txt)).map(([b]) => b);
  const links = []; URLRE.lastIndex = 0; let m;
  while ((m = URLRE.exec(txt))) { if (txt[m.index - 1] === '@') continue; const L = link(m[0], ment); if (!L) continue; links.push(L); ranges.push({ s: m.index, e: m.index + L.u.length, k: L.iss.length ? 'r' : 'b', f: 'link' }); }
  const snd = sender(txt, ment);
  const good = snd ? [...snd.good] : [];
  if (/\b(do not|don'?t|never) share (this|the|your) (code|otp|pin|passcode)\b/i.test(txt)) good.push('code');
  if (/\b(we|will) never (call|ask|text|email)\b/i.test(txt)) good.push('never');
  let sc = flags.reduce((a, f) => a + f.w, 0);
  const has = k => flags.some(f => f.k === k);
  if (has('pay') && (has('urg') || has('secret') || has('gov') || has('threat'))) sc += 2;
  sc += Math.min(6, links.reduce((a, L) => a + L.iss.reduce((b, i) => b + i[1], 0), 0));
  if (snd) sc += Math.min(6, snd.iss.reduce((a, i) => a + i[1], 0));
  sc = Math.max(0, sc - good.length * 2);
  let lv = sc >= 6 ? 'red' : sc >= 3 ? 'amb' : 'grn';
  if (links.some(L => L.iss.some(i => i[1] >= 4)) || (snd && snd.iss.some(i => i[1] >= 4))) lv = 'red';
  flags.sort((a, b) => b.w - a.w);
  return { flags, links, sender: snd, good, sc, lv, ranges, foreign: foreign(txt) };
}

const api = { check };
root.ScamEngine = api;
if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
