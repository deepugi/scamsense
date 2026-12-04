// Run with: node test.js
const assert = require('assert');
global.window = {}; require('./i18n.js'); const I18N = window.I18N;
const { check } = require('./engine.js');

// 1. Every language has every key the English version has
const keys = (o, p = '') => Object.entries(o).flatMap(([k, v]) => (v && typeof v === 'object' && !Array.isArray(v) ? keys(v, p + k + '.') : [p + k]));
const en = keys(I18N.en).sort();
for (const l of Object.keys(I18N)) {
  const k = keys(I18N[l]).sort();
  assert.deepStrictEqual(k, en, `${l} keys differ`);
  for (const lv of ['red', 'amb', 'grn']) assert.strictEqual(I18N[l].todo[lv].length, I18N.en.todo[lv].length, `${l} todo ${lv}`);
  assert.strictEqual(I18N[l].ex.length, 9, `${l} examples`);
}
console.log('✓ translations complete for', Object.keys(I18N).join(', '));

// 2. Engine verdicts
const cases = [
  ['toll', 'Ohio Turnpike: You have an unpaid toll balance of $4.15. Pay within 24 hours to avoid a $50 late fee: https://ohioturnpike-tolls.top/pay', 'red'],
  ['gift cards', 'Buy 5 Apple gift cards right away. Keep this between us for now.', 'red'],
  ['hi mom', 'Hi Mom, this is my new number. Text me on WhatsApp, I need to pay a bill urgently', 'red'],
  ['usps lookalike', 'USPS: package on hold. Update: usps.com-redelivery.info/track', 'red'],
  ['paypal digit swap', 'Verify your account at http://paypa1-secure.com.verify-login.xyz/a', 'red'],
  ['bank otp (legit)', "Chase: Your one-time verification code is 482913. Don't share this code with anyone. We will never call you to ask for it.", 'grn'],
  ['amazon (legit)', 'Your Amazon order has shipped. Track it at https://www.amazon.com/gp/your-account/orders', 'grn'],
  ['lunch (legit)', 'Are we still on for lunch at noon? Menu: www.olivegarden.com', 'grn'],
  ['email address not a link', 'Write to me at jane@gmail.com about the meeting', 'grn'],
  ['fake paypal from gmail', 'From: PayPal Service <paypal.support@gmail.com>\n\nPlease review your account.', 'red'],
  ['look-alike sender domain', 'PayPal <service@paypa1-security.com>\nPlease review your account.', 'red'],
  ['dmarc fail', 'From: Amazon <orders@amazon.com>\nAuthentication-Results: mx.google.com; dkim=fail; spf=softfail; dmarc=fail\n\nYour refund is ready.', 'red'],
  ['person named Chase on gmail (legit)', 'From: Chase Smith <chase.smith@gmail.com>\nLunch tomorrow? My Amazon order finally came.', 'grn'],
  ['gmail via bulk mailer + $100 reward', "insightexact@gmail.com via SurveyMonkey <member@surveymonkeyuser.com>\n$100 Reward - Software Developer Interview\nJust click the link, turn on your camera, and answer questions.", 'amb'],
  ['real headers pass (legit)', 'From: Amazon.com <shipment-tracking@amazon.com>\nAuthentication-Results: mx.google.com; dkim=pass; spf=pass; dmarc=pass\n\nYour package has shipped.', 'grn'],
];
for (const [n, t, want] of cases) { const r = check(t); assert.strictEqual(r.lv, want, `${n}: got ${r.lv} (${r.sc})`); console.log(`✓ ${n} → ${r.lv}`); }

// 3. Non-English detection
assert.ok(check('మీ ఖాతా ఈరోజు రాత్రి బ్లాక్ అవుతుంది. వెంటనే OTP పంపండి').foreign, 'telugu');
assert.ok(check('आज रात आपका बिजली कनेक्शन काट दिया जाएगा').foreign, 'hindi');
assert.ok(!check('Your package is on hold, update your address').foreign, 'english');
console.log('✓ non-English messages are detected');

// 4. Every link-issue code the engine can produce has a translation with its placeholders
for (const l of Object.keys(I18N)) for (const k of ['r', 's']) assert.ok(I18N[l].snd.via.includes(`{${k}}`), l + ' via');
const r = check('Amazon: http://192.168.4.4/x bit.ly/abc xn--pypal-4ve.com paypal-help-desk-now.top amazon-support.info');
for (const L of r.links) for (const [code, , p] of L.iss) for (const l of Object.keys(I18N)) {
  const s = I18N[l].link[code]; assert.ok(s, `${l}.${code}`);
  if (p) for (const k of Object.keys(p)) assert.ok(s.includes(`{${k}}`), `${l}.${code} missing {${k}}`);
}
console.log('✓ link messages translated with placeholders');
