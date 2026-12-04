// ScamSense translations. Every language must have the same keys (checked by test.js).
// Placeholders: {b} brand, {r} real website, {t} domain ending, {s} sign count, {l} link count.
window.I18N = {
en: {
  name: 'English',
  ui: {
    sub: 'Paste a text, email or WhatsApp message. ScamSense points out the warning signs and explains each one in plain English.',
    priv: 'Basic check runs in your browser. Nothing is saved.',
    label: 'Message to check', ph: 'Paste the suspicious message here…',
    ex: 'Or try an example (sample messages, not real ones):',
    check: 'Check message', clear: 'Clear',
    empty: 'Paste a message on the left, or pick an example, to see what ScamSense finds.',
    count: 'Warning signs: {s} · Links checked: {l}',
    signs: 'Warning signs', links: 'Links',
    linksNote: 'The bold part is the real website. Everything before it can be made up by anyone.',
    good: 'Good signs', marked: 'The message, marked up',
    markedNote: 'Red: strong warning sign. Amber: be careful. Hover or tap a mark to see why.',
    todo: 'What to do', copy: 'Copy result to send to family', copied: 'Copied ✓',
    copyFail: 'Copy not allowed here: select the text instead',
    foreign: 'This message isn’t in English, so the basic check can’t read it well. Use the AI second opinion below.',
    sender: "Sender", senderNote: "For a deeper check, paste the full email headers. In Gmail: ⋮ → Show original. In Outlook: … → View → View message source."
  },
  ai: {
    title: 'AI second opinion',
    desc: 'Catches new or cleverly worded scams and reads any language. The message is sent to an AI service only when you click, and isn’t stored.',
    btn: 'Get AI second opinion', loading: 'Asking AI…',
    err: 'The AI check isn’t available right now. The basic check above still works.',
    limit: 'Too many AI checks in a short time. Please wait a few minutes.',
    daily: "The free AI checks for today have run out. The basic check above still works. Please try again tomorrow.",
    scam: 'AI says: likely scam', suspicious: 'AI says: be careful', safe: 'AI says: probably fine',
    why: 'Why', next: 'What to do'
  },
  how: {
    h: 'How ScamSense checks a message',
    a_h: '12 kinds of warning signs',
    a_p: 'Rush and pressure, odd payment methods like gift cards or crypto, requests for codes or passwords, fake government threats, “new number” family tricks, fake delivery and toll notices, and more.',
    b_h: 'Every link, taken apart',
    b_p: 'It finds the real website behind each link and catches look-alike names such as usps.com-redelivery.info, shortened links, risky endings, and links that don’t match the company named.',
    c_h: 'AI for new tricks, in your language',
    c_p: 'An optional AI second opinion catches scams the rules miss and reads messages in any language. It runs only when you click.',
    ft: 'ScamSense flags common warning signs. It can miss new tricks and can’t prove a message is safe. When in doubt, contact the company or person using a number or website you already trust, or ask someone you trust. Not affiliated with any company or government agency.'
  },
  v: {
    red: ['Likely scam', 'Several strong warning signs. Do not reply, click or pay.'],
    amb: ['Be careful', 'Some warning signs. Check with the company or person another way before acting.'],
    grn: ['No common signs', 'We didn’t find the usual scam signs. That doesn’t prove it’s safe.'],
    unk: ['Check with AI', 'The basic check only reads English. Use the AI second opinion below.']
  },
  todo: {
    red: ['Don’t click any link, reply, or call a number in the message.', 'Never pay with gift cards, crypto, wire transfers or Zelle to someone who contacted you.', 'Contact the company yourself, using the number on your card, bill or their official website.', 'Forward scam texts to 7726 (SPAM) and report them at reportfraud.ftc.gov.', 'Already paid or shared details? Call your bank now, change your passwords, and keep the message as evidence.'],
    amb: ['Don’t use links or numbers in the message. Look the company up yourself.', 'If it claims to be family or a friend, call them on the number you already have.', 'Ask someone you trust to look at it before you act.'],
    grn: ['If it asks for money or personal details later, check again.', 'When in doubt, contact the sender through a website or number you already know.']
  },
  f: {
    pay: ['Unusual way to pay', 'Gift cards, crypto, wire transfers and payment apps are almost impossible to get back. No government office or real business asks to be paid this way.'],
    info: ['Asks for private information', 'Banks, employers and government offices never ask for passwords, one-time codes or your Social Security number by text or email.'],
    threat: ['Threats or scary consequences', 'Threats of arrest, deportation, lawsuits or a locked account are meant to frighten you into paying fast. Real agencies follow a legal process, usually by mail.'],
    secret: ['Asks you to keep it secret', 'Scammers want secrecy so a friend or family member can’t warn you. Anyone honest is fine with you checking first.'],
    family: ['“New number” or family emergency', 'A common trick: someone pretends to be your child, grandchild or friend on a new number and asks for money. Call them on the number you already have before doing anything.'],
    gov: ['Claims to be a government agency', 'Scammers pose as the IRS, USCIS, Social Security or police because people fear them. These agencies contact you by mail first and never demand instant payment by text.'],
    urg: ['Pressure to act fast', 'Scammers rush you so you don’t stop to think or check with someone. Real companies give you time.'],
    prize: ['Too good to be true', 'Surprise winnings, refunds or easy money are bait. If you didn’t enter, you didn’t win, and real refunds don’t need a fee first.'],
    deliv: ['Package or toll problem', 'Fake delivery and unpaid-toll texts are among the most common scams today. Check by typing the carrier’s or toll agency’s website yourself, not through the link.'],
    channel: ['Moves you to another app', 'Asking you to switch to WhatsApp, Telegram or Signal helps scammers dodge spam filters and keeps you away from official channels.'],
    job: ['Easy-money job offer', 'Jobs that pay a lot for little work, “tasks” or reviews, especially from a stranger, usually end with you paying them.'],
    generic: ['Generic greeting', 'Real companies usually use your name. “Dear customer” means the same message probably went to thousands of people.'],
    brand: ['Uses a well-known company name', 'Scammers borrow the names of banks and big brands. On its own this means little; it matters when a link doesn’t go to that company’s real website.']
  },
  link: {
    ip: 'Uses a raw number address instead of a website name', puny: 'Uses hidden look-alike letters (punycode)',
    short: 'Shortened link: hides where it really goes', look: 'Pretends to be {b}, but the real website is {r}',
    mism: 'Message is from “{b}”, but this link goes to {r}', tld: 'Ends in “.{t}”, an ending scammers use often',
    http: 'Not a secure (https) link', long: 'Unusually long or hyphenated address',
    fine: 'No known problems, but that doesn’t prove it’s safe.'
  },
  snd: {
    slook: "Sender pretends to be {b}, but the email comes from {r}",
    free: "Claims to be {b}, but was sent from a free {r} account. Real companies don’t do this.",
    smism: "Says it’s from {b}, but the email comes from {r}",
    reply: "Your reply would secretly go to a different address: {r}",
    spf: "Failed the SPF check: this server isn’t allowed to send email for this domain",
    dkim: "Failed the DKIM check: the email’s digital signature doesn’t match",
    dmarc: "Failed the DMARC check: the sender’s own domain says this email is not genuine",
    via: "Sent by a personal {r} account through a bulk email service ({s}). Real companies send from their own domain.",
    fine: "No problems found with the sender."
  },
  good: {
    auth: ["Passed email security checks (SPF, DKIM, DMARC)", "The email really came from the domain shown. That proves who sent it, not that the message is honest."],
    code: ['Tells you not to share the code', 'Normal one-time code messages say this. Still: never read the code out to anyone who calls or texts asking for it.'],
    never: ['Says they will never ask for your details', 'Real companies often add this line. Scammers sometimes copy it, so still check the sender and any link.']
  },
  ex: ['Unpaid toll', 'Boss needs gift cards', '“Hi Mom” new number', 'Package on hold', 'Immigration threat', 'Real bank code', 'Telugu bank message', 'Hindi electricity bill', "Fake PayPal email"]
},

es: {
  name: 'Español',
  ui: {
    sub: 'Pegue un mensaje de texto, correo o WhatsApp. ScamSense señala las alertas y explica cada una con palabras sencillas.',
    priv: 'La revisión básica se hace en su navegador. No se guarda nada.',
    label: 'Mensaje a revisar', ph: 'Pegue aquí el mensaje sospechoso…',
    ex: 'O pruebe un ejemplo (mensajes de muestra, no reales):',
    check: 'Revisar mensaje', clear: 'Borrar',
    empty: 'Pegue un mensaje a la izquierda, o elija un ejemplo, para ver qué encuentra ScamSense.',
    count: 'Señales de alerta: {s} · Enlaces revisados: {l}',
    signs: 'Señales de alerta', links: 'Enlaces',
    linksNote: 'La parte en negrita es el sitio real. Todo lo anterior lo puede inventar cualquiera.',
    good: 'Buenas señales', marked: 'El mensaje, marcado',
    markedNote: 'Rojo: alerta fuerte. Ámbar: tenga cuidado. Toque una marca para ver por qué.',
    todo: 'Qué hacer', copy: 'Copiar resultado para enviar a la familia', copied: 'Copiado ✓',
    copyFail: 'No se permite copiar aquí: seleccione el texto',
    foreign: 'Este mensaje no está en inglés, así que la revisión básica no lo lee bien. Use la segunda opinión con IA de abajo.',
    sender: "Remitente", senderNote: "Para una revisión más profunda, pegue los encabezados completos del correo. En Gmail: ⋮ → Mostrar original. En Outlook: … → Ver → Ver código fuente del mensaje."
  },
  ai: {
    title: 'Segunda opinión con IA',
    desc: 'Detecta estafas nuevas o bien disfrazadas y lee cualquier idioma. El mensaje se envía a un servicio de IA solo cuando usted hace clic, y no se guarda.',
    btn: 'Pedir segunda opinión con IA', loading: 'Consultando a la IA…',
    err: 'La revisión con IA no está disponible ahora. La revisión básica de arriba sigue funcionando.',
    limit: 'Demasiadas revisiones con IA en poco tiempo. Espere unos minutos.',
    daily: "Las revisiones gratuitas con IA de hoy se agotaron. La revisión básica de arriba sigue funcionando. Intente de nuevo mañana.",
    scam: 'La IA dice: probable estafa', suspicious: 'La IA dice: tenga cuidado', safe: 'La IA dice: probablemente está bien',
    why: 'Por qué', next: 'Qué hacer'
  },
  how: {
    h: 'Cómo revisa ScamSense un mensaje',
    a_h: '12 tipos de señales de alerta',
    a_p: 'Prisa y presión, pagos extraños como tarjetas de regalo o criptomonedas, pedidos de códigos o contraseñas, amenazas falsas del gobierno, trucos de “número nuevo”, avisos falsos de entregas y peajes, y más.',
    b_h: 'Cada enlace, desarmado',
    b_p: 'Encuentra el sitio real detrás de cada enlace y detecta nombres que imitan a otros, como usps.com-redelivery.info, enlaces acortados, terminaciones riesgosas y enlaces que no coinciden con la empresa mencionada.',
    c_h: 'IA para trucos nuevos, en su idioma',
    c_p: 'Una segunda opinión opcional con IA detecta estafas que las reglas no ven y lee mensajes en cualquier idioma. Solo funciona cuando usted hace clic.',
    ft: 'ScamSense señala alertas comunes. Puede no detectar trucos nuevos y no puede probar que un mensaje sea seguro. Si tiene dudas, contacte a la empresa o persona con un número o página que ya conozca, o pregunte a alguien de confianza. No está afiliado a ninguna empresa ni agencia del gobierno.'
  },
  v: {
    red: ['Probable estafa', 'Varias señales de alerta fuertes. No responda, no haga clic ni pague.'],
    amb: ['Tenga cuidado', 'Algunas señales de alerta. Verifique con la empresa o persona por otro medio antes de actuar.'],
    grn: ['Sin señales comunes', 'No encontramos las señales habituales de estafa. Eso no prueba que sea seguro.'],
    unk: ['Revise con IA', 'La revisión básica solo lee inglés. Use la segunda opinión con IA de abajo.']
  },
  todo: {
    red: ['No haga clic en ningún enlace, no responda y no llame a ningún número del mensaje.', 'Nunca pague con tarjetas de regalo, criptomonedas, transferencias o Zelle a alguien que le contactó.', 'Contacte usted mismo a la empresa, usando el número de su tarjeta, factura o página oficial.', 'Reenvíe los mensajes de estafa al 7726 (SPAM) y denúncielos en reportfraud.ftc.gov.', '¿Ya pagó o compartió datos? Llame a su banco ahora, cambie sus contraseñas y guarde el mensaje como prueba.'],
    amb: ['No use los enlaces ni los números del mensaje. Busque la empresa usted mismo.', 'Si dice ser un familiar o amigo, llámele al número que ya tiene.', 'Pida a alguien de confianza que lo revise antes de actuar.'],
    grn: ['Si más adelante le pide dinero o datos personales, vuelva a revisar.', 'Si tiene dudas, contacte al remitente por una página o número que ya conozca.']
  },
  f: {
    pay: ['Forma de pago inusual', 'Las tarjetas de regalo, las criptomonedas, las transferencias y las apps de pago casi nunca se pueden recuperar. Ninguna oficina del gobierno ni empresa real pide que le paguen así.'],
    info: ['Pide información privada', 'Los bancos, empleadores y oficinas del gobierno nunca piden contraseñas, códigos de un solo uso ni su número de Seguro Social por mensaje o correo.'],
    threat: ['Amenazas o consecuencias graves', 'Las amenazas de arresto, deportación, demandas o cuentas bloqueadas buscan asustarle para que pague rápido. Las agencias reales siguen un proceso legal, normalmente por correo postal.'],
    secret: ['Pide que lo mantenga en secreto', 'Los estafadores piden secreto para que ningún amigo o familiar pueda advertirle. Alguien honesto no tiene problema en que usted lo verifique primero.'],
    family: ['“Número nuevo” o emergencia familiar', 'Un truco común: alguien se hace pasar por su hijo, nieto o amigo desde un número nuevo y pide dinero. Llame primero al número que ya tiene.'],
    gov: ['Dice ser una agencia del gobierno', 'Los estafadores se hacen pasar por el IRS, USCIS, el Seguro Social o la policía porque la gente les teme. Estas agencias escriben primero por correo postal y nunca exigen pagos inmediatos por mensaje.'],
    urg: ['Presión para actuar rápido', 'Los estafadores le apuran para que no se detenga a pensar ni consulte a nadie. Las empresas reales le dan tiempo.'],
    prize: ['Demasiado bueno para ser verdad', 'Premios sorpresa, reembolsos o dinero fácil son una trampa. Si no participó, no ganó, y los reembolsos reales no piden una tarifa primero.'],
    deliv: ['Problema con un paquete o peaje', 'Los mensajes falsos de entregas y peajes sin pagar están entre las estafas más comunes hoy. Verifique escribiendo usted mismo la página de la empresa, no usando el enlace.'],
    channel: ['Le lleva a otra aplicación', 'Pedirle que cambie a WhatsApp, Telegram o Signal ayuda a los estafadores a evitar filtros y le aleja de los canales oficiales.'],
    job: ['Trabajo de dinero fácil', 'Los trabajos que pagan mucho por poco esfuerzo, “tareas” o reseñas, sobre todo de un desconocido, suelen terminar con usted pagándoles.'],
    generic: ['Saludo genérico', 'Las empresas reales suelen usar su nombre. “Estimado cliente” significa que el mismo mensaje probablemente llegó a miles de personas.'],
    brand: ['Usa el nombre de una empresa conocida', 'Los estafadores usan nombres de bancos y marcas grandes. Por sí solo significa poco; importa cuando un enlace no lleva a la página real de esa empresa.']
  },
  link: {
    ip: 'Usa una dirección numérica en lugar de un nombre de sitio', puny: 'Usa letras ocultas que imitan a otras (punycode)',
    short: 'Enlace acortado: oculta a dónde lleva realmente', look: 'Se hace pasar por {b}, pero el sitio real es {r}',
    mism: 'El mensaje dice ser de “{b}”, pero este enlace va a {r}', tld: 'Termina en “.{t}”, una terminación muy usada por estafadores',
    http: 'No es un enlace seguro (https)', long: 'Dirección inusualmente larga o con guiones',
    fine: 'Sin problemas conocidos, pero eso no prueba que sea seguro.'
  },
  snd: {
    slook: "El remitente se hace pasar por {b}, pero el correo viene de {r}",
    free: "Dice ser {b}, pero se envió desde una cuenta gratuita de {r}. Las empresas reales no hacen esto.",
    smism: "Dice ser de {b}, pero el correo viene de {r}",
    reply: "Su respuesta iría en secreto a otra dirección: {r}",
    spf: "No pasó la verificación SPF: este servidor no puede enviar correos por este dominio",
    dkim: "No pasó la verificación DKIM: la firma digital del correo no coincide",
    dmarc: "No pasó la verificación DMARC: el propio dominio del remitente dice que este correo no es auténtico",
    via: "Enviado por una cuenta personal de {r} a través de un servicio de correo masivo ({s}). Las empresas reales envían desde su propio dominio.",
    fine: "No encontramos problemas con el remitente."
  },
  good: {
    auth: ["Pasó los controles de seguridad del correo (SPF, DKIM, DMARC)", "El correo realmente vino del dominio que muestra. Eso prueba quién lo envió, no que el mensaje sea honesto."],
    code: ['Le dice que no comparta el código', 'Los mensajes normales de códigos lo dicen. Aun así, nunca le dé el código a nadie que llame o escriba pidiéndolo.'],
    never: ['Dice que nunca le pedirán sus datos', 'Las empresas reales suelen añadir esta frase. A veces los estafadores la copian, así que revise igual el remitente y los enlaces.']
  },
  ex: ['Peaje sin pagar', 'Jefe pide tarjetas de regalo', '“Hola mamá”, número nuevo', 'Paquete retenido', 'Amenaza de inmigración', 'Código real del banco', 'Mensaje de banco en telugu', 'Factura de luz en hindi', "Correo falso de PayPal"]
},

hi: {
  name: 'हिन्दी',
  ui: {
    sub: 'कोई SMS, ईमेल या WhatsApp मैसेज पेस्ट करें। ScamSense चेतावनी के संकेत दिखाता है और हर एक को आसान भाषा में समझाता है।',
    priv: 'बेसिक जांच आपके ब्राउज़र में होती है। कुछ भी सेव नहीं होता।',
    label: 'जांचने के लिए मैसेज', ph: 'संदिग्ध मैसेज यहां पेस्ट करें…',
    ex: 'या कोई उदाहरण आज़माएं (नमूना मैसेज, असली नहीं):',
    check: 'मैसेज जांचें', clear: 'साफ़ करें',
    empty: 'बाईं ओर मैसेज पेस्ट करें या कोई उदाहरण चुनें, फिर देखें ScamSense को क्या मिला।',
    count: 'चेतावनी संकेत: {s} · जांचे गए लिंक: {l}',
    signs: 'चेतावनी के संकेत', links: 'लिंक',
    linksNote: 'मोटे अक्षरों वाला हिस्सा असली वेबसाइट है। उससे पहले का हिस्सा कोई भी कुछ भी लिख सकता है।',
    good: 'अच्छे संकेत', marked: 'मैसेज, निशान लगाकर',
    markedNote: 'लाल: गंभीर चेतावनी। पीला: सावधान रहें। वजह देखने के लिए निशान पर टैप करें।',
    todo: 'क्या करें', copy: 'परिवार को भेजने के लिए नतीजा कॉपी करें', copied: 'कॉपी हो गया ✓',
    copyFail: 'यहां कॉपी की अनुमति नहीं: टेक्स्ट को चुनकर कॉपी करें',
    foreign: 'यह मैसेज अंग्रेज़ी में नहीं है, इसलिए बेसिक जांच इसे ठीक से नहीं पढ़ पाती। नीचे AI से दूसरी राय लें।',
    sender: "भेजने वाला", senderNote: "गहरी जांच के लिए ईमेल के पूरे हेडर पेस्ट करें। Gmail में: ⋮ → Show original. Outlook में: … → View → View message source."
  },
  ai: {
    title: 'AI से दूसरी राय',
    desc: 'नई या चालाकी से लिखी ठगी को पकड़ता है और किसी भी भाषा का मैसेज पढ़ता है। मैसेज AI सेवा को तभी भेजा जाता है जब आप क्लिक करें, और सेव नहीं होता।',
    btn: 'AI से दूसरी राय लें', loading: 'AI से पूछ रहे हैं…',
    err: 'AI जांच अभी उपलब्ध नहीं है। ऊपर वाली बेसिक जांच अब भी काम करती है।',
    limit: 'कम समय में बहुत ज़्यादा AI जांच। कृपया कुछ मिनट रुकें।',
    daily: "आज की मुफ्त AI जांच खत्म हो गई हैं। ऊपर वाली बेसिक जांच अब भी काम करती है। कृपया कल फिर कोशिश करें।",
    scam: 'AI के अनुसार: शायद ठगी है', suspicious: 'AI के अनुसार: सावधान रहें', safe: 'AI के अनुसार: शायद ठीक है',
    why: 'क्यों', next: 'क्या करें'
  },
  how: {
    h: 'ScamSense मैसेज की जांच कैसे करता है',
    a_h: '12 तरह के चेतावनी संकेत',
    a_p: 'जल्दबाज़ी और दबाव, गिफ्ट कार्ड या क्रिप्टो जैसे अजीब भुगतान, कोड या पासवर्ड की मांग, नकली सरकारी धमकियां, “नया नंबर” वाली चालें, नकली डिलीवरी और टोल नोटिस, और भी बहुत कुछ।',
    b_h: 'हर लिंक की पूरी जांच',
    b_p: 'यह हर लिंक के पीछे की असली वेबसाइट ढूंढता है और usps.com-redelivery.info जैसे मिलते-जुलते नाम, छोटे किए गए लिंक, जोखिम वाले डोमेन और कंपनी से मेल न खाने वाले लिंक पकड़ता है।',
    c_h: 'नई चालों के लिए AI, आपकी भाषा में',
    c_p: 'वैकल्पिक AI दूसरी राय उन ठगियों को पकड़ती है जो नियमों से छूट जाती हैं, और किसी भी भाषा का मैसेज पढ़ती है। यह सिर्फ आपके क्लिक करने पर चलती है।',
    ft: 'ScamSense आम चेतावनी संकेत दिखाता है। यह नई चालें चूक सकता है और यह साबित नहीं कर सकता कि कोई मैसेज सुरक्षित है। शक हो तो कंपनी या व्यक्ति से किसी भरोसेमंद नंबर या वेबसाइट से संपर्क करें, या किसी भरोसेमंद व्यक्ति से पूछें। किसी कंपनी या सरकारी एजेंसी से संबंधित नहीं।'
  },
  v: {
    red: ['शायद ठगी है', 'कई गंभीर चेतावनी संकेत। जवाब न दें, लिंक न खोलें, पैसे न भेजें।'],
    amb: ['सावधान रहें', 'कुछ चेतावनी संकेत। कुछ भी करने से पहले कंपनी या व्यक्ति से किसी और तरीके से पुष्टि करें।'],
    grn: ['आम संकेत नहीं मिले', 'हमें ठगी के आम संकेत नहीं मिले। इसका मतलब यह नहीं कि यह पक्का सुरक्षित है।'],
    unk: ['AI से जांचें', 'बेसिक जांच सिर्फ अंग्रेज़ी पढ़ती है। नीचे AI से दूसरी राय लें।']
  },
  todo: {
    red: ['मैसेज में दिया कोई लिंक न खोलें, जवाब न दें और कोई नंबर न मिलाएं।', 'जिसने खुद आपसे संपर्क किया हो, उसे कभी गिफ्ट कार्ड, क्रिप्टो, वायर ट्रांसफर या Zelle से पैसे न भेजें।', 'कंपनी से खुद संपर्क करें, अपने कार्ड, बिल या आधिकारिक वेबसाइट पर दिए नंबर से।', 'ठगी वाले मैसेज 7726 (SPAM) पर फॉरवर्ड करें और reportfraud.ftc.gov पर शिकायत करें।', 'पहले ही पैसे भेज दिए या जानकारी दे दी? अभी अपने बैंक को कॉल करें, पासवर्ड बदलें और मैसेज सबूत के तौर पर रखें।'],
    amb: ['मैसेज के लिंक या नंबर इस्तेमाल न करें। कंपनी को खुद खोजें।', 'अगर यह परिवार या दोस्त होने का दावा करता है, तो उनके पुराने नंबर पर कॉल करें।', 'कुछ करने से पहले किसी भरोसेमंद व्यक्ति को दिखाएं।'],
    grn: ['अगर बाद में यह पैसे या निजी जानकारी मांगे, तो फिर से जांचें।', 'शक हो तो भेजने वाले से किसी जानी-पहचानी वेबसाइट या नंबर के ज़रिए संपर्क करें।']
  },
  f: {
    pay: ['भुगतान का अजीब तरीका', 'गिफ्ट कार्ड, क्रिप्टो, वायर ट्रांसफर और पेमेंट ऐप से भेजा गया पैसा लगभग कभी वापस नहीं मिलता। कोई सरकारी दफ्तर या असली कंपनी इस तरह भुगतान नहीं मांगती।'],
    info: ['निजी जानकारी मांग रहा है', 'बैंक, कंपनियां और सरकारी दफ्तर कभी भी मैसेज या ईमेल पर पासवर्ड, OTP या सोशल सिक्योरिटी नंबर नहीं मांगते।'],
    threat: ['धमकी या डराने वाले नतीजे', 'गिरफ्तारी, डिपोर्टेशन, मुकदमे या अकाउंट बंद होने की धमकी आपको डराकर जल्दी पैसे दिलवाने के लिए होती है। असली एजेंसियां कानूनी प्रक्रिया अपनाती हैं, आमतौर पर डाक से।'],
    secret: ['बात गुप्त रखने को कह रहा है', 'ठग गुप्त रखने को इसलिए कहते हैं ताकि कोई दोस्त या परिवार वाला आपको सावधान न कर सके। ईमानदार व्यक्ति को आपके जांच करने से कोई दिक्कत नहीं होती।'],
    family: ['“नया नंबर” या परिवार में आपात स्थिति', 'एक आम चाल: कोई आपका बच्चा, पोता या दोस्त बनकर नए नंबर से पैसे मांगता है। कुछ भी करने से पहले उनके पुराने नंबर पर कॉल करें।'],
    gov: ['सरकारी एजेंसी होने का दावा', 'ठग IRS, USCIS, सोशल सिक्योरिटी या पुलिस बनकर आते हैं क्योंकि लोग उनसे डरते हैं। ये एजेंसियां पहले डाक से संपर्क करती हैं और मैसेज पर तुरंत भुगतान नहीं मांगतीं।'],
    urg: ['जल्दी करने का दबाव', 'ठग आपको जल्दबाज़ी में डालते हैं ताकि आप रुककर सोचें नहीं या किसी से पूछें नहीं। असली कंपनियां आपको समय देती हैं।'],
    prize: ['सच होने के लिए बहुत अच्छा', 'अचानक इनाम, रिफंड या आसान पैसा एक जाल है। अगर आपने हिस्सा नहीं लिया, तो आप जीते नहीं; और असली रिफंड के लिए पहले फीस नहीं देनी पड़ती।'],
    deliv: ['पार्सल या टोल की समस्या', 'नकली डिलीवरी और बकाया टोल वाले मैसेज आज सबसे आम ठगी में से हैं। लिंक के बजाय कंपनी की वेबसाइट खुद टाइप करके जांचें।'],
    channel: ['दूसरे ऐप पर ले जा रहा है', 'WhatsApp, Telegram या Signal पर आने को कहना ठगों को स्पैम फ़िल्टर से बचने और आपको आधिकारिक रास्तों से दूर रखने में मदद करता है।'],
    job: ['आसान कमाई वाली नौकरी', 'थोड़े काम के बहुत पैसे, “टास्क” या रिव्यू वाली नौकरियां, खासकर किसी अनजान से, अक्सर आपसे ही पैसे लेने पर खत्म होती हैं।'],
    generic: ['सामान्य अभिवादन', 'असली कंपनियां आमतौर पर आपका नाम लेती हैं। “प्रिय ग्राहक” का मतलब है कि यही मैसेज शायद हज़ारों लोगों को भेजा गया है।'],
    brand: ['जानी-मानी कंपनी का नाम', 'ठग बैंकों और बड़े ब्रांड के नाम का इस्तेमाल करते हैं। अकेले इसका ज़्यादा मतलब नहीं; बात तब है जब लिंक उस कंपनी की असली वेबसाइट पर न जाए।']
  },
  link: {
    ip: 'वेबसाइट के नाम की जगह सिर्फ नंबर वाला पता', puny: 'छिपे हुए मिलते-जुलते अक्षर (punycode)',
    short: 'छोटा किया गया लिंक: असली मंज़िल छिपाता है', look: '{b} होने का दिखावा, लेकिन असली वेबसाइट {r} है',
    mism: 'मैसेज “{b}” की ओर से बताया गया है, पर यह लिंक {r} पर जाता है', tld: '“.{t}” पर खत्म होता है, जो ठग अक्सर इस्तेमाल करते हैं',
    http: 'सुरक्षित (https) लिंक नहीं है', long: 'असामान्य रूप से लंबा या हाइफ़न वाला पता',
    fine: 'कोई ज्ञात समस्या नहीं, पर इससे यह पक्का सुरक्षित साबित नहीं होता।'
  },
  snd: {
    slook: "भेजने वाला {b} होने का दिखावा कर रहा है, पर ईमेल {r} से आया है",
    free: "खुद को {b} बताता है, पर ईमेल मुफ्त {r} अकाउंट से भेजा गया है। असली कंपनियां ऐसा नहीं करतीं।",
    smism: "कहता है कि {b} की ओर से है, पर ईमेल {r} से आया है",
    reply: "आपका जवाब चुपचाप किसी दूसरे पते पर जाएगा: {r}",
    spf: "SPF जांच में फेल: इस सर्वर को इस डोमेन की ओर से ईमेल भेजने की अनुमति नहीं है",
    dkim: "DKIM जांच में फेल: ईमेल का डिजिटल सिग्नेचर मेल नहीं खाता",
    dmarc: "DMARC जांच में फेल: भेजने वाले का अपना डोमेन कहता है कि यह ईमेल असली नहीं है",
    via: "एक निजी {r} अकाउंट से, बल्क ईमेल सेवा ({s}) के ज़रिए भेजा गया। असली कंपनियां अपने खुद के डोमेन से भेजती हैं।",
    fine: "भेजने वाले में कोई समस्या नहीं मिली।"
  },
  good: {
    auth: ["ईमेल सुरक्षा जांच पास (SPF, DKIM, DMARC)", "ईमेल सच में दिखाए गए डोमेन से आया है। इससे साबित होता है कि किसने भेजा, यह नहीं कि मैसेज ईमानदार है।"],
    code: ['कोड किसी को न बताने को कहता है', 'असली OTP मैसेज यही कहते हैं। फिर भी, कॉल या मैसेज करके कोड मांगने वाले को कभी कोड न बताएं।'],
    never: ['कहता है कि वे कभी आपकी जानकारी नहीं मांगेंगे', 'असली कंपनियां अक्सर यह लाइन जोड़ती हैं। ठग कभी-कभी इसे कॉपी करते हैं, इसलिए भेजने वाले और लिंक की जांच फिर भी करें।']
  },
  ex: ['बकाया टोल', 'बॉस को गिफ्ट कार्ड चाहिए', '“हाय मॉम”, नया नंबर', 'पार्सल रुका हुआ', 'इमिग्रेशन की धमकी', 'असली बैंक कोड', 'तेलुगु बैंक मैसेज', 'हिंदी बिजली बिल', "नकली PayPal ईमेल"]
},

te: {
  name: 'తెలుగు',
  ui: {
    sub: 'SMS, ఈమెయిల్ లేదా WhatsApp మెసేజ్‌ను పేస్ట్ చేయండి. ScamSense హెచ్చరిక సంకేతాలను చూపించి, ప్రతి దాన్నీ సులభమైన భాషలో వివరిస్తుంది.',
    priv: 'ప్రాథమిక తనిఖీ మీ బ్రౌజర్‌లోనే జరుగుతుంది. ఏదీ సేవ్ అవ్వదు.',
    label: 'తనిఖీ చేయాల్సిన మెసేజ్', ph: 'అనుమానాస్పద మెసేజ్‌ను ఇక్కడ పేస్ట్ చేయండి…',
    ex: 'లేదా ఒక ఉదాహరణ ప్రయత్నించండి (నమూనా మెసేజ్‌లు, నిజమైనవి కావు):',
    check: 'మెసేజ్ తనిఖీ చేయండి', clear: 'తొలగించండి',
    empty: 'ఎడమవైపు మెసేజ్ పేస్ట్ చేయండి లేదా ఒక ఉదాహరణ ఎంచుకోండి, ScamSense ఏమి కనుగొందో చూడండి.',
    count: 'హెచ్చరిక సంకేతాలు: {s} · తనిఖీ చేసిన లింక్‌లు: {l}',
    signs: 'హెచ్చరిక సంకేతాలు', links: 'లింక్‌లు',
    linksNote: 'బోల్డ్ భాగమే అసలు వెబ్‌సైట్. దానికి ముందున్నది ఎవరైనా ఏదైనా రాయవచ్చు.',
    good: 'మంచి సంకేతాలు', marked: 'గుర్తులతో మెసేజ్',
    markedNote: 'ఎరుపు: బలమైన హెచ్చరిక. పసుపు: జాగ్రత్త. కారణం చూడటానికి గుర్తుపై నొక్కండి.',
    todo: 'ఏమి చేయాలి', copy: 'కుటుంబానికి పంపడానికి ఫలితాన్ని కాపీ చేయండి', copied: 'కాపీ అయింది ✓',
    copyFail: 'ఇక్కడ కాపీ అనుమతి లేదు: టెక్స్ట్‌ను ఎంచుకుని కాపీ చేయండి',
    foreign: 'ఈ మెసేజ్ ఇంగ్లీష్‌లో లేదు, కాబట్టి ప్రాథమిక తనిఖీ దీన్ని సరిగ్గా చదవలేదు. కింద AI రెండో అభిప్రాయం తీసుకోండి.',
    sender: "పంపినవారు", senderNote: "మరింత లోతైన తనిఖీ కోసం ఈమెయిల్ పూర్తి హెడర్‌లను పేస్ట్ చేయండి. Gmailలో: ⋮ → Show original. Outlookలో: … → View → View message source."
  },
  ai: {
    title: 'AI రెండో అభిప్రాయం',
    desc: 'కొత్త లేదా తెలివిగా రాసిన మోసాలను పట్టుకుంటుంది, ఏ భాషలో ఉన్నా చదువుతుంది. మీరు నొక్కినప్పుడు మాత్రమే మెసేజ్ AI సేవకు వెళ్తుంది, సేవ్ అవ్వదు.',
    btn: 'AI రెండో అభిప్రాయం తీసుకోండి', loading: 'AIని అడుగుతున్నాం…',
    err: 'AI తనిఖీ ఇప్పుడు అందుబాటులో లేదు. పైన ఉన్న ప్రాథమిక తనిఖీ పనిచేస్తుంది.',
    limit: 'తక్కువ సమయంలో చాలా AI తనిఖీలు. దయచేసి కొన్ని నిమిషాలు ఆగండి.',
    daily: "ఈరోజు ఉచిత AI తనిఖీలు అయిపోయాయి. పైన ఉన్న ప్రాథమిక తనిఖీ పనిచేస్తుంది. దయచేసి రేపు మళ్లీ ప్రయత్నించండి.",
    scam: 'AI ప్రకారం: మోసం అయ్యే అవకాశం ఎక్కువ', suspicious: 'AI ప్రకారం: జాగ్రత్తగా ఉండండి', safe: 'AI ప్రకారం: బహుశా సురక్షితం',
    why: 'ఎందుకు', next: 'ఏమి చేయాలి'
  },
  how: {
    h: 'ScamSense మెసేజ్‌ను ఎలా తనిఖీ చేస్తుంది',
    a_h: '12 రకాల హెచ్చరిక సంకేతాలు',
    a_p: 'తొందర, ఒత్తిడి, గిఫ్ట్ కార్డులు లేదా క్రిప్టో వంటి వింత చెల్లింపులు, కోడ్‌లు లేదా పాస్‌వర్డ్‌ల కోసం అడగడం, నకిలీ ప్రభుత్వ బెదిరింపులు, “కొత్త నంబర్” మోసాలు, నకిలీ డెలివరీ, టోల్ నోటీసులు, ఇంకా మరెన్నో.',
    b_h: 'ప్రతి లింక్‌నూ విడదీసి చూస్తుంది',
    b_p: 'ప్రతి లింక్ వెనుక ఉన్న అసలు వెబ్‌సైట్‌ను కనుగొని, usps.com-redelivery.info వంటి పోలిక పేర్లు, కుదించిన లింక్‌లు, ప్రమాదకర డొమైన్లు, పేర్కొన్న సంస్థకు సరిపోని లింక్‌లను పట్టుకుంటుంది.',
    c_h: 'కొత్త మోసాలకు AI, మీ భాషలో',
    c_p: 'ఐచ్ఛిక AI రెండో అభిప్రాయం నియమాలు పట్టుకోలేని మోసాలను గుర్తించి, ఏ భాషలోని మెసేజ్‌నైనా చదువుతుంది. మీరు నొక్కినప్పుడు మాత్రమే పనిచేస్తుంది.',
    ft: 'ScamSense సాధారణ హెచ్చరిక సంకేతాలను చూపిస్తుంది. ఇది కొత్త మోసాలను గుర్తించలేకపోవచ్చు, ఒక మెసేజ్ సురక్షితమని నిరూపించలేదు. అనుమానం ఉంటే, మీకు తెలిసిన నంబర్ లేదా వెబ్‌సైట్ ద్వారా సంస్థను లేదా వ్యక్తిని సంప్రదించండి, లేదా నమ్మకమైన వారిని అడగండి. ఏ సంస్థ లేదా ప్రభుత్వ విభాగంతో సంబంధం లేదు.'
  },
  v: {
    red: ['మోసం అయ్యే అవకాశం ఎక్కువ', 'చాలా బలమైన హెచ్చరిక సంకేతాలు. జవాబు ఇవ్వకండి, లింక్ నొక్కకండి, డబ్బు పంపకండి.'],
    amb: ['జాగ్రత్తగా ఉండండి', 'కొన్ని హెచ్చరిక సంకేతాలు. ఏమైనా చేసే ముందు ఆ సంస్థను లేదా వ్యక్తిని వేరే మార్గంలో సంప్రదించి నిర్ధారించుకోండి.'],
    grn: ['సాధారణ సంకేతాలు లేవు', 'సాధారణ మోస సంకేతాలు కనబడలేదు. అయినా ఇది ఖచ్చితంగా సురక్షితమని కాదు.'],
    unk: ['AIతో తనిఖీ చేయండి', 'ప్రాథమిక తనిఖీ ఇంగ్లీష్ మాత్రమే చదువుతుంది. కింద AI రెండో అభిప్రాయం తీసుకోండి.']
  },
  todo: {
    red: ['మెసేజ్‌లోని ఏ లింక్‌నూ నొక్కకండి, జవాబు ఇవ్వకండి, అందులోని నంబర్‌కు కాల్ చేయకండి.', 'మిమ్మల్ని సంప్రదించిన వారికి గిఫ్ట్ కార్డులు, క్రిప్టో, వైర్ ట్రాన్స్‌ఫర్ లేదా Zelle ద్వారా ఎప్పుడూ డబ్బు పంపకండి.', 'మీ కార్డు, బిల్లు లేదా అధికారిక వెబ్‌సైట్‌లో ఉన్న నంబర్ ద్వారా మీరే సంస్థను సంప్రదించండి.', 'మోసపు మెసేజ్‌లను 7726 (SPAM)కు ఫార్వర్డ్ చేసి, reportfraud.ftc.govలో ఫిర్యాదు చేయండి.', 'ఇప్పటికే డబ్బు పంపారా లేదా వివరాలు ఇచ్చారా? వెంటనే మీ బ్యాంక్‌కు కాల్ చేయండి, పాస్‌వర్డ్‌లు మార్చండి, మెసేజ్‌ను సాక్ష్యంగా ఉంచండి.'],
    amb: ['మెసేజ్‌లోని లింక్‌లు, నంబర్లు వాడకండి. సంస్థను మీరే వెతకండి.', 'కుటుంబ సభ్యులు లేదా స్నేహితులమని చెబితే, మీ దగ్గర ఉన్న పాత నంబర్‌కు కాల్ చేయండి.', 'ఏమైనా చేసే ముందు నమ్మకమైన వ్యక్తికి చూపించండి.'],
    grn: ['తర్వాత డబ్బు లేదా వ్యక్తిగత వివరాలు అడిగితే మళ్లీ తనిఖీ చేయండి.', 'అనుమానం ఉంటే, మీకు తెలిసిన వెబ్‌సైట్ లేదా నంబర్ ద్వారా పంపినవారిని సంప్రదించండి.']
  },
  f: {
    pay: ['అసాధారణ చెల్లింపు విధానం', 'గిఫ్ట్ కార్డులు, క్రిప్టో, వైర్ ట్రాన్స్‌ఫర్లు, పేమెంట్ యాప్‌ల ద్వారా పంపిన డబ్బు దాదాపు తిరిగి రాదు. ఏ ప్రభుత్వ కార్యాలయం లేదా నిజమైన సంస్థ ఇలా చెల్లించమని అడగదు.'],
    info: ['వ్యక్తిగత సమాచారం అడుగుతోంది', 'బ్యాంకులు, సంస్థలు, ప్రభుత్వ కార్యాలయాలు ఎప్పుడూ మెసేజ్ లేదా ఈమెయిల్‌లో పాస్‌వర్డ్, OTP లేదా సోషల్ సెక్యూరిటీ నంబర్ అడగవు.'],
    threat: ['బెదిరింపులు లేదా భయపెట్టే పరిణామాలు', 'అరెస్టు, డిపోర్టేషన్, కేసు లేదా ఖాతా బ్లాక్ అవుతుందనే బెదిరింపులు మిమ్మల్ని భయపెట్టి త్వరగా డబ్బు కట్టించడానికే. నిజమైన సంస్థలు చట్టపరమైన పద్ధతిలో, సాధారణంగా పోస్ట్ ద్వారా సంప్రదిస్తాయి.'],
    secret: ['రహస్యంగా ఉంచమని అడుగుతోంది', 'స్నేహితులు లేదా కుటుంబ సభ్యులు మిమ్మల్ని హెచ్చరించకూడదని మోసగాళ్లు రహస్యం అడుగుతారు. నిజాయితీ గలవారికి మీరు ముందుగా నిర్ధారించుకోవడంలో అభ్యంతరం ఉండదు.'],
    family: ['“కొత్త నంబర్” లేదా కుటుంబ అత్యవసరం', 'సాధారణ మోసం: ఎవరో మీ పిల్లలు, మనవళ్లు లేదా స్నేహితుల్లా కొత్త నంబర్ నుండి డబ్బు అడుగుతారు. ఏదైనా చేసే ముందు మీ దగ్గర ఉన్న పాత నంబర్‌కు కాల్ చేయండి.'],
    gov: ['ప్రభుత్వ సంస్థ అని చెప్పుకుంటోంది', 'ప్రజలు భయపడతారు కాబట్టి మోసగాళ్లు IRS, USCIS, సోషల్ సెక్యూరిటీ లేదా పోలీసుల్లా నటిస్తారు. ఈ సంస్థలు ముందుగా పోస్ట్ ద్వారా సంప్రదిస్తాయి, మెసేజ్‌లో వెంటనే డబ్బు అడగవు.'],
    urg: ['త్వరగా చేయమనే ఒత్తిడి', 'మీరు ఆగి ఆలోచించకుండా, ఎవరినీ అడగకుండా ఉండేందుకు మోసగాళ్లు తొందరపెడతారు. నిజమైన సంస్థలు మీకు సమయం ఇస్తాయి.'],
    prize: ['నమ్మలేనంత మంచిది', 'అనుకోని బహుమతులు, రీఫండ్‌లు, సులభమైన డబ్బు ఒక ఎర. మీరు పాల్గొనకపోతే, మీరు గెలవలేదు; నిజమైన రీఫండ్‌లకు ముందుగా ఫీజు అవసరం లేదు.'],
    deliv: ['పార్సెల్ లేదా టోల్ సమస్య', 'నకిలీ డెలివరీ, బకాయి టోల్ మెసేజ్‌లు ఇప్పుడు అత్యంత సాధారణ మోసాల్లో ఉన్నాయి. లింక్ కాకుండా సంస్థ వెబ్‌సైట్‌ను మీరే టైప్ చేసి చూడండి.'],
    channel: ['వేరే యాప్‌కు రమ్మంటోంది', 'WhatsApp, Telegram లేదా Signalకు మారమని అడగడం మోసగాళ్లకు స్పామ్ ఫిల్టర్‌లను తప్పించుకోవడానికి, మిమ్మల్ని అధికారిక మార్గాలకు దూరంగా ఉంచడానికి సహాయపడుతుంది.'],
    job: ['సులభంగా డబ్బు వచ్చే ఉద్యోగం', 'తక్కువ పనికి ఎక్కువ జీతం, “టాస్క్‌లు” లేదా రివ్యూలు, ముఖ్యంగా తెలియని వారి నుండి, చివరకు మీరే వారికి డబ్బు కట్టేలా ముగుస్తాయి.'],
    generic: ['సాధారణ పలకరింపు', 'నిజమైన సంస్థలు సాధారణంగా మీ పేరుతో పిలుస్తాయి. “ప్రియమైన కస్టమర్” అంటే అదే మెసేజ్ వేలమందికి వెళ్లి ఉంటుంది.'],
    brand: ['ప్రముఖ సంస్థ పేరు వాడుతోంది', 'మోసగాళ్లు బ్యాంకులు, పెద్ద బ్రాండ్‌ల పేర్లు వాడతారు. దీనికి మాత్రమే పెద్ద అర్థం లేదు; లింక్ ఆ సంస్థ అసలు వెబ్‌సైట్‌కు వెళ్లకపోతే అది ముఖ్యం.']
  },
  link: {
    ip: 'వెబ్‌సైట్ పేరు బదులు కేవలం నంబర్ల చిరునామా', puny: 'దాచిన పోలిక అక్షరాలు (punycode)',
    short: 'కుదించిన లింక్: అసలు ఎక్కడికి వెళ్తుందో దాచుతుంది', look: '{b} లా నటిస్తోంది, కానీ అసలు వెబ్‌సైట్ {r}',
    mism: 'మెసేజ్ “{b}” నుండి అని చెబుతోంది, కానీ ఈ లింక్ {r}కు వెళ్తుంది', tld: '“.{t}”తో ముగుస్తుంది, మోసగాళ్లు తరచూ వాడేది',
    http: 'సురక్షిత (https) లింక్ కాదు', long: 'అసాధారణంగా పొడవైన లేదా హైఫన్లు ఉన్న చిరునామా',
    fine: 'తెలిసిన సమస్యలు లేవు, అయినా ఇది సురక్షితమని నిరూపించదు.'
  },
  snd: {
    slook: "పంపినవారు {b} లా నటిస్తున్నారు, కానీ ఈమెయిల్ {r} నుండి వచ్చింది",
    free: "{b} అని చెప్పుకుంటోంది, కానీ ఉచిత {r} ఖాతా నుండి పంపబడింది. నిజమైన సంస్థలు ఇలా చేయవు.",
    smism: "{b} నుండి అని చెబుతోంది, కానీ ఈమెయిల్ {r} నుండి వచ్చింది",
    reply: "మీ జవాబు రహస్యంగా వేరే చిరునామాకు వెళ్తుంది: {r}",
    spf: "SPF తనిఖీలో విఫలం: ఈ డొమైన్ తరఫున ఈమెయిల్ పంపడానికి ఈ సర్వర్‌కు అనుమతి లేదు",
    dkim: "DKIM తనిఖీలో విఫలం: ఈమెయిల్ డిజిటల్ సంతకం సరిపోలడం లేదు",
    dmarc: "DMARC తనిఖీలో విఫలం: పంపినవారి సొంత డొమైనే ఈ ఈమెయిల్ నిజమైనది కాదని చెబుతోంది",
    via: "వ్యక్తిగత {r} ఖాతా నుండి, బల్క్ ఈమెయిల్ సేవ ({s}) ద్వారా పంపబడింది. నిజమైన సంస్థలు తమ సొంత డొమైన్ నుండి పంపుతాయి.",
    fine: "పంపినవారిలో ఏ సమస్యా కనబడలేదు."
  },
  good: {
    auth: ["ఈమెయిల్ భద్రతా తనిఖీలు పాస్ (SPF, DKIM, DMARC)", "ఈమెయిల్ నిజంగా చూపిన డొమైన్ నుండే వచ్చింది. ఇది ఎవరు పంపారో నిరూపిస్తుంది, మెసేజ్ నిజాయితీగా ఉందని కాదు."],
    code: ['కోడ్ ఎవరికీ చెప్పవద్దని చెబుతోంది', 'సాధారణ OTP మెసేజ్‌లు ఇలాగే చెబుతాయి. అయినా, కాల్ లేదా మెసేజ్ చేసి కోడ్ అడిగేవారికి ఎప్పుడూ చెప్పకండి.'],
    never: ['మీ వివరాలు ఎప్పుడూ అడగమని చెబుతోంది', 'నిజమైన సంస్థలు తరచూ ఈ వాక్యం జోడిస్తాయి. మోసగాళ్లు కూడా కాపీ చేస్తారు, కాబట్టి పంపినవారిని, లింక్‌లను తనిఖీ చేయండి.']
  },
  ex: ['బకాయి టోల్', 'బాస్‌కు గిఫ్ట్ కార్డులు కావాలి', '“హాయ్ అమ్మా” కొత్త నంబర్', 'పార్సెల్ ఆగిపోయింది', 'ఇమ్మిగ్రేషన్ బెదిరింపు', 'నిజమైన బ్యాంక్ కోడ్', 'తెలుగు బ్యాంక్ మెసేజ్', 'హిందీ కరెంట్ బిల్లు', "నకిలీ PayPal ఈమెయిల్"]
}
};
