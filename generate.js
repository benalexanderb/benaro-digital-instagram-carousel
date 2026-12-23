const fs = require('fs');
const path = require('path');

async function main() {
  const satori = (await import('satori')).default || require('satori');
  const { Resvg } = require('@resvg/resvg-js');

  const manropeDir = path.join(__dirname, 'node_modules/@fontsource/manrope/files');
  const interDir = path.join(__dirname, 'node_modules/@fontsource/inter/files');
  const fonts = [
    ...[600, 700, 800].flatMap((w) => [
      { name: 'Manrope', weight: w, style: 'normal', data: fs.readFileSync(`${manropeDir}/manrope-latin-${w}-normal.woff`) },
      { name: 'Manrope', weight: w, style: 'normal', data: fs.readFileSync(`${manropeDir}/manrope-latin-ext-${w}-normal.woff`) },
    ]),
    ...[400, 500, 600, 700].flatMap((w) => [
      { name: 'Inter', weight: w, style: 'normal', data: fs.readFileSync(`${interDir}/inter-latin-${w}-normal.woff`) },
      { name: 'Inter', weight: w, style: 'normal', data: fs.readFileSync(`${interDir}/inter-latin-ext-${w}-normal.woff`) },
    ]),
  ];

  const C = {
    bg: '#14161A',
    text: '#FFFFFF',
    textSoft: 'rgba(255,255,255,0.72)',
    textMuted: '#9AA0AB',
    cardBg: 'rgba(255,255,255,0.06)',
    cardBorder: 'rgba(255,255,255,0.12)',
    accent: '#2952FF',
    accent2: '#00C2B8',
    gold: '#CBA35C',
    green: '#10B981',
    red: '#EF4444',
  };

  const W = 1080, H = 1350;

  const h = (type, props, ...ch) => ({
    type, props: { ...props, children: ch.length === 1 ? ch[0] : ch.length === 0 ? undefined : ch },
  });

  // === BD LOGO ===
  function bdMonogramSvg(fill) {
    return `<svg viewBox="14 10 86 46" xmlns="http://www.w3.org/2000/svg">
      <rect x="14" y="10" width="10" height="46" rx="5" fill="${fill}"/>
      <path d="M19 10H34A11 11 0 0 1 34 32H19Z" fill="${fill}"/>
      <path d="M19 32H36A12 12 0 0 1 36 56H19Z" fill="${fill}"/>
      <rect x="51" y="10" width="10" height="46" rx="5" fill="${fill}"/>
      <path d="M56 10H77A23 23 0 0 1 77 56H56Z" fill="${fill}"/>
    </svg>`;
  }
  function bdLogoImg(fill, width) {
    const src = 'data:image/svg+xml;base64,' + Buffer.from(bdMonogramSvg(fill)).toString('base64');
    return h('img', { src, width, height: width * (46 / 86), style: { display: 'flex' } });
  }

  function svgImg(svg, width, height, style = {}) {
    const src = 'data:image/svg+xml;base64,' + Buffer.from(svg).toString('base64');
    return h('img', { src, width, height, style: { display: 'flex', ...style } });
  }

  // === REUSABLE COMPONENTS ===
  function badge(text, color = C.text, bgColor = C.cardBg) {
    return h('div', { style: { display: 'flex', marginBottom: '20px' } },
      h('span', { style: { display: 'flex', fontFamily: 'Manrope', fontSize: '22px', fontWeight: 700, letterSpacing: '3px', color, backgroundColor: bgColor, padding: '10px 22px', borderRadius: '12px' } }, text),
    );
  }

  function headline(text, size = 62) {
    return h('span', { style: { display: 'flex', fontFamily: 'Manrope', fontSize: `${size}px`, fontWeight: 800, color: C.text, lineHeight: '1.12', letterSpacing: '-1.2px' } }, text);
  }

  function subline(text) {
    return h('span', { style: { display: 'flex', fontFamily: 'Inter', fontSize: '28px', fontWeight: 500, color: C.textMuted, lineHeight: '1.5', marginTop: '14px' } }, text);
  }

  function keyLearning(text, danger = false) {
    return h('div', { style: { display: 'flex', alignItems: 'center', gap: '16px', backgroundColor: C.cardBg, border: `1px solid ${C.cardBorder}`, borderRadius: '16px', padding: '24px 28px', marginTop: 'auto' } },
      h('div', { style: { display: 'flex', width: '6px', minHeight: '44px', backgroundColor: danger ? C.red : C.accent2, borderRadius: '3px' } }),
      h('span', { style: { display: 'flex', fontFamily: 'Inter', fontSize: '28px', fontWeight: 600, color: C.text, lineHeight: '1.4' } }, text),
    );
  }

  function footer() {
    return h('div', { style: { display: 'flex', alignItems: 'center', gap: '12px', marginTop: '24px' } },
      bdLogoImg('rgba(255,255,255,0.55)', 34),
      h('span', { style: { display: 'flex', fontFamily: 'Inter', fontSize: '24px', fontWeight: 500, color: C.textMuted } }, '@benarodigital'),
    );
  }

  function slideRoot(...children) {
    return h('div', { style: { display: 'flex', flexDirection: 'column', width: W, height: H, padding: '70px', backgroundColor: C.bg, fontFamily: 'Inter' } }, ...children);
  }

  // === SLIDE 1: HOOK ===
  const tabOrderSvg = `<svg width="860" height="300" viewBox="0 0 860 300" xmlns="http://www.w3.org/2000/svg">
    <rect x="40" y="110" width="170" height="80" rx="16" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.14)" stroke-width="2"/>
    <rect x="25" y="95" width="200" height="110" rx="20" fill="none" stroke="#00C2B8" stroke-width="5"/>
    <rect x="35" y="85" width="220" height="130" rx="24" fill="none" stroke="#00C2B8" stroke-width="2" stroke-dasharray="2 10" opacity="0.5"/>
    <rect x="345" y="110" width="170" height="80" rx="16" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.14)" stroke-width="2"/>
    <rect x="650" y="110" width="170" height="80" rx="16" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.14)" stroke-width="2"/>
    <line x1="225" y1="150" x2="330" y2="150" stroke="rgba(255,255,255,0.3)" stroke-width="3" stroke-dasharray="6 10"/>
    <line x1="530" y1="150" x2="635" y2="150" stroke="rgba(255,255,255,0.3)" stroke-width="3" stroke-dasharray="6 10"/>
    <circle cx="125" cy="150" r="10" fill="#2952FF"/>
    <circle cx="430" cy="150" r="10" fill="rgba(255,255,255,0.25)"/>
    <circle cx="735" cy="150" r="10" fill="rgba(255,255,255,0.25)"/>
  </svg>`;

  const slide1 = slideRoot(
    badge('SELBSTTEST'),
    headline('Navigier deine Website nur mit der Tab-Taste.'),
    subline('Keine Maus. Keine Berührung. Nur Tastatur. Die meisten Websites scheitern genau hier.'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center' } },
      h('div', { style: { display: 'flex', justifyContent: 'center' } }, svgImg(tabOrderSvg, 860, 300)),
    ),
    keyLearning('Probier es gleich selbst: einmal Tab drücken, schauen, ob du siehst, wo du bist.'),
    footer(),
  );

  // === SLIDE 2: WER NUTZT TASTATUR-NAVIGATION ===
  function userCard(iconSvg, title, desc) {
    return h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', backgroundColor: C.cardBg, border: `1px solid ${C.cardBorder}`, borderRadius: '20px', padding: '26px', gap: '14px' } },
      h('div', { style: { display: 'flex', width: '56px', height: '56px', borderRadius: '14px', backgroundColor: 'rgba(0,194,184,0.14)', alignItems: 'center', justifyContent: 'center' } }, iconSvg),
      h('span', { style: { display: 'flex', fontFamily: 'Manrope', fontSize: '26px', fontWeight: 700, color: C.text, lineHeight: '1.3' } }, title),
      h('span', { style: { display: 'flex', fontFamily: 'Inter', fontSize: '22px', fontWeight: 500, color: C.textMuted, lineHeight: '1.4' } }, desc),
    );
  }
  const iconMotor = `<svg width="28" height="28" viewBox="0 0 28 28" xmlns="http://www.w3.org/2000/svg"><circle cx="14" cy="14" r="10" fill="none" stroke="#00C2B8" stroke-width="3"/><circle cx="14" cy="14" r="3.5" fill="#00C2B8"/></svg>`;
  const iconSound = `<svg width="28" height="28" viewBox="0 0 28 28" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="12" width="4" height="8" rx="2" fill="#00C2B8"/><rect x="12" y="6" width="4" height="20" rx="2" fill="#00C2B8"/><rect x="21" y="9" width="4" height="14" rx="2" fill="#00C2B8"/></svg>`;
  const iconBolt = `<svg width="28" height="28" viewBox="0 0 28 28" xmlns="http://www.w3.org/2000/svg"><path d="M15 2L5 16H13L11 26L23 10H15L17 2Z" fill="#00C2B8"/></svg>`;

  const slide2 = slideRoot(
    badge('DIE ZIELGRUPPE'),
    headline('Nicht jeder bedient deine Website mit der Maus.'),
    subline('Für diese Nutzer:innen ist die Tastatur kein Komfort, sondern der einzige Weg.'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center' } },
      h('div', { style: { display: 'flex', gap: '16px' } },
        userCard(svgImg(iconMotor, 28, 28), 'Motorische Einschränkung', 'Maus oft nicht präzise nutzbar'),
        userCard(svgImg(iconSound, 28, 28), 'Screenreader-Nutzer:innen', 'navigieren rein über Tastatur'),
        userCard(svgImg(iconBolt, 28, 28), 'Power-User', 'schneller per Tastatur unterwegs'),
      ),
    ),
    keyLearning('Alle drei Gruppen verlassen sich auf ein sichtbares Tastatur-Signal.'),
    footer(),
  );

  // === SLIDE 3: DAS PROBLEM - outline:none ===
  function focusButton(withRing) {
    return h('div', { style: { display: 'flex', position: 'relative', alignItems: 'center', justifyContent: 'center' } },
      withRing ? h('div', { style: { display: 'flex', position: 'absolute', width: '184px', height: '84px', borderRadius: '18px', border: '4px solid #00C2B8' } }) : undefined,
      h('div', { style: { display: 'flex', width: '160px', height: '60px', borderRadius: '14px', backgroundColor: 'rgba(255,255,255,0.1)', alignItems: 'center', justifyContent: 'center' } },
        h('span', { style: { display: 'flex', fontFamily: 'Inter', fontSize: '20px', fontWeight: 600, color: C.text } }, 'Kontakt'),
      ),
    );
  }
  function stateCard(label, color, withRing) {
    return h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', alignItems: 'center', backgroundColor: C.cardBg, border: `1px solid ${C.cardBorder}`, borderRadius: '20px', padding: '36px 20px', gap: '28px' } },
      h('span', { style: { display: 'flex', fontFamily: 'Manrope', fontSize: '22px', fontWeight: 700, letterSpacing: '2px', color } }, label),
      focusButton(withRing),
    );
  }

  const slide3 = slideRoot(
    badge('DAS PROBLEM'),
    headline('Ein einziger CSS-Befehl macht Nutzer blind für die Seite.'),
    subline('"outline: none;" entfernt den Fokusring - meist nur, weil er optisch störte.'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center' } },
      h('div', { style: { display: 'flex', gap: '16px' } },
        stateCard('MIT FOKUSRING', C.accent2, true),
        stateCard('OHNE FOKUSRING', C.textMuted, false),
      ),
    ),
    keyLearning('Ohne Ring sieht niemand per Tastatur, wo er sich gerade befindet.', true),
    footer(),
  );

  // === SLIDE 4: DER STANDARD (WCAG) ===
  function reqCard(level, title, desc) {
    return h('div', { style: { display: 'flex', flexDirection: 'column', backgroundColor: C.cardBg, border: `1px solid ${C.cardBorder}`, borderRadius: '20px', padding: '28px', gap: '12px' } },
      h('div', { style: { display: 'flex' } },
        h('span', { style: { display: 'flex', fontFamily: 'Manrope', fontSize: '20px', fontWeight: 700, letterSpacing: '2px', color: '#14161A', backgroundColor: C.gold, padding: '8px 18px', borderRadius: '10px' } }, level),
      ),
      h('span', { style: { display: 'flex', fontFamily: 'Manrope', fontSize: '28px', fontWeight: 700, color: C.text, lineHeight: '1.3' } }, title),
      h('span', { style: { display: 'flex', fontFamily: 'Inter', fontSize: '24px', fontWeight: 500, color: C.textMuted, lineHeight: '1.4' } }, desc),
    );
  }

  const slide4 = slideRoot(
    badge('DER STANDARD'),
    headline('Das ist kein Stilbruch - das ist ein Pflichtkriterium.', 56),
    subline('Die W3C Web Content Accessibility Guidelines (WCAG) 2.1 regeln genau das.'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center' } },
      h('div', { style: { display: 'flex', flexDirection: 'column', gap: '20px' } },
        reqCard('LEVEL A - 2.1.1', 'Keyboard', 'Jede Funktion der Website muss per Tastatur erreichbar sein.'),
        reqCard('LEVEL AA - 2.4.7', 'Focus Visible', 'Der Tastatur-Fokus muss für Besucher:innen sichtbar sein.'),
      ),
    ),
    keyLearning('WCAG 2.1, W3C - zwei feste Kriterien, kein Interpretationsspielraum.'),
    footer(),
  );

  // === SLIDE 5: DIE FOLGE (Flow) ===
  function flowStep(num, text, danger = false) {
    return h('div', { style: { display: 'flex', alignItems: 'center', gap: '20px', backgroundColor: C.cardBg, border: `1px solid ${C.cardBorder}`, borderRadius: '18px', padding: '22px 26px' } },
      h('span', { style: { display: 'flex', fontFamily: 'Manrope', fontSize: '32px', fontWeight: 800, color: danger ? C.red : C.accent2, minWidth: '50px' } }, num),
      h('span', { style: { display: 'flex', fontFamily: 'Inter', fontSize: '27px', fontWeight: 600, color: C.text, lineHeight: '1.3' } }, text),
    );
  }
  function connector() {
    return h('div', { style: { display: 'flex', justifyContent: 'center', padding: '2px 0' } },
      h('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'center' } },
        h('div', { style: { display: 'flex', width: '4px', height: '20px', backgroundColor: 'rgba(255,255,255,0.2)' } }),
        h('div', { style: { display: 'flex', width: '0px', height: '0px', borderLeft: '9px solid transparent', borderRight: '9px solid transparent', borderTop: '11px solid rgba(255,255,255,0.2)' } }),
      ),
    );
  }

  const slide5 = slideRoot(
    badge('DIE FOLGE'),
    headline('So verlierst du Besucher - ohne es zu merken.'),
    subline('Ein konkreter Ablauf, der sich auf vielen Websites jeden Tag wiederholt.'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center' } },
      h('div', { style: { display: 'flex', flexDirection: 'column', gap: '2px' } },
        flowStep('01', 'Besucher:in drückt Tab, um sich zu orientieren'),
        connector(),
        flowStep('02', 'Kein Fokusring sichtbar - Position unklar'),
        connector(),
        flowStep('03', 'Besucher:in bricht die Seite ab', true),
      ),
    ),
    keyLearning('Der Abbruch passiert lautlos - ganz ohne Fehlermeldung.', true),
    footer(),
  );

  // === SLIDE 6: DIE LOESUNG ===
  function solutionCard(label, color, codeText, withRing) {
    return h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', backgroundColor: C.cardBg, border: `1px solid ${C.cardBorder}`, borderRadius: '20px', padding: '26px', gap: '18px' } },
      h('span', { style: { display: 'flex', fontFamily: 'Manrope', fontSize: '20px', fontWeight: 700, letterSpacing: '2px', color } }, label),
      focusButton(withRing),
      h('span', { style: { display: 'flex', fontFamily: 'Inter', fontSize: '19px', fontWeight: 500, color: C.textMuted, lineHeight: '1.4' } }, codeText),
    );
  }

  const slide6 = slideRoot(
    badge('DIE LÖSUNG'),
    headline('Die Lösung ist einfacher als das Problem.'),
    subline('Fokusring nie ganz entfernen - stattdessen bewusst und sichtbar gestalten.'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center' } },
      h('div', { style: { display: 'flex', gap: '16px' } },
        solutionCard('FALSCH', C.red, 'outline: none; ohne Ersatz gesetzt', false),
        solutionCard('RICHTIG', C.accent2, ':focus-visible mit klarem Kontrastring', true),
      ),
    ),
    keyLearning(':focus-visible zeigt den Ring gezielt bei Tastatur-Nutzung an.'),
    footer(),
  );

  // === SLIDE 7: TAKEAWAYS ===
  function learningCard(num, text, pct) {
    return h('div', { style: { display: 'flex', flexDirection: 'column', gap: '12px', padding: '24px 28px', backgroundColor: C.cardBg, border: `1px solid ${C.cardBorder}`, borderRadius: '18px' } },
      h('div', { style: { display: 'flex', alignItems: 'center', gap: '18px' } },
        h('span', { style: { display: 'flex', fontFamily: 'Manrope', fontSize: '38px', fontWeight: 800, color: pct === 100 ? C.accent2 : C.text, minWidth: '58px' } }, num),
        h('span', { style: { display: 'flex', fontFamily: 'Inter', fontSize: '26px', fontWeight: 600, color: C.text, lineHeight: '1.35' } }, text),
      ),
      h('div', { style: { display: 'flex', height: '6px', backgroundColor: 'rgba(255,255,255,0.12)', borderRadius: '3px' } },
        h('div', { style: { display: 'flex', width: `${pct}%`, height: '6px', backgroundColor: pct === 100 ? C.accent2 : C.text, borderRadius: '3px' } }),
      ),
    );
  }

  const slide7 = slideRoot(
    badge('DIE 3 TAKEAWAYS'),
    headline('Was du diese Woche prüfen solltest.', 56),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center' } },
      h('div', { style: { display: 'flex', flexDirection: 'column', gap: '18px' } },
        learningCard('01', 'Einmal selbst nur per Tab durch die ganze Seite klicken', 34),
        learningCard('02', 'outline: none niemals ohne sichtbaren Ersatz einsetzen', 67),
        learningCard('03', ':focus-visible mit klarem Kontrast zum Hintergrund definieren', 100),
      ),
    ),
    keyLearning('WCAG 2.1, Kriterien 2.1.1 und 2.4.7 - offizieller W3C-Standard.'),
    footer(),
  );

  // === SLIDE 8: CTA ===
  const slide8 = slideRoot(
    h('div', { style: { display: 'flex', flexDirection: 'column', flex: '1', justifyContent: 'center', alignItems: 'center', gap: '36px', textAlign: 'center' } },
      bdLogoImg(C.text, 120),
      h('span', { style: { display: 'flex', fontFamily: 'Manrope', fontSize: '46px', fontWeight: 800, color: C.text, lineHeight: '1.25', textAlign: 'center' } },
        'Hast du deine Website schon mal nur mit Tab getestet?'),
      h('span', { style: { display: 'flex', fontFamily: 'Inter', fontSize: '28px', fontWeight: 500, color: C.textSoft, lineHeight: '1.5', textAlign: 'center' } },
        'Folge @benarodigital für mehr Website-Wissen.'),
    ),
    footer(),
  );

  const slides = [slide1, slide2, slide3, slide4, slide5, slide6, slide7, slide8];

  const outDir = path.join(__dirname, `output/carousel_${process.env.CAROUSEL_DATE}/slides`);
  for (let i = 0; i < slides.length; i++) {
    const svg = await satori(slides[i], { width: W, height: H, fonts });
    const resvg = new Resvg(svg, { fitTo: { mode: 'width', value: W } });
    const pngData = resvg.render();
    const pngPath = path.join(outDir, `slide-${String(i + 1).padStart(2, '0')}.png`);
    fs.writeFileSync(pngPath, pngData.asPng());
    console.log(`Slide ${i + 1}/${slides.length} done -> ${pngPath}`);
  }
  console.log('All slides generated!');
}

main().catch((e) => { console.error(e); process.exit(1); });
