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
    type,
    props: { ...props, children: ch.length === 1 ? ch[0] : ch.length === 0 ? undefined : ch },
  });

  // === BD MONOGRAM LOGO ===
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

  function svgImg(svgString, w, h2) {
    const src = 'data:image/svg+xml;base64,' + Buffer.from(svgString).toString('base64');
    return h('img', { src, width: w, height: h2, style: { display: 'flex' } });
  }

  // === REUSABLE COMPONENTS ===
  function badge(text) {
    return h('div', { style: { display: 'flex', marginBottom: '16px' } },
      h('span', { style: {
        display: 'flex', fontSize: '22px', fontWeight: 700, letterSpacing: '3px',
        fontFamily: 'Manrope', color: C.text, backgroundColor: C.cardBg,
        border: `1px solid ${C.cardBorder}`, padding: '10px 22px', borderRadius: '12px',
      } }, text));
  }

  function headline(text, size = 60) {
    return h('span', { style: {
      display: 'flex', fontSize: `${size}px`, fontWeight: 800, fontFamily: 'Manrope',
      color: C.text, lineHeight: '1.12', letterSpacing: '-1.5px', marginBottom: '6px',
    } }, text);
  }

  function subline(text) {
    return h('span', { style: {
      display: 'flex', fontSize: '28px', fontWeight: 500, fontFamily: 'Inter',
      color: C.textSoft, lineHeight: '1.5', marginTop: '10px',
    } }, text);
  }

  function keyLearning(text, danger = false) {
    return h('div', { style: {
      display: 'flex', alignItems: 'center', gap: '14px', backgroundColor: C.cardBg,
      border: `1px solid ${C.cardBorder}`, borderRadius: '16px', padding: '22px 28px', marginTop: 'auto',
    } },
      h('div', { style: {
        display: 'flex', width: '6px', minHeight: '40px',
        backgroundColor: danger ? C.red : C.accent2, borderRadius: '3px',
      } }),
      h('span', { style: {
        display: 'flex', fontSize: '27px', fontWeight: 600, fontFamily: 'Inter', color: C.text, lineHeight: '1.4',
      } }, text));
  }

  function footer() {
    return h('div', { style: { display: 'flex', alignItems: 'center', gap: '12px', marginTop: '24px' } },
      bdLogoImg('rgba(255,255,255,0.55)', 34),
      h('span', { style: {
        display: 'flex', fontSize: '24px', fontWeight: 500, fontFamily: 'Inter', color: C.textMuted,
      } }, '@benarodigital'));
  }

  function tagCard(label, text, danger = false) {
    return h('div', { style: {
      display: 'flex', alignItems: 'center', gap: '18px', backgroundColor: C.cardBg,
      border: `1px solid ${C.cardBorder}`, borderRadius: '18px', padding: '22px 26px',
    } },
      h('div', { style: { display: 'flex', width: '14px', height: '14px', minWidth: '14px', borderRadius: '7px', backgroundColor: danger ? C.red : C.accent2 } }),
      h('div', { style: { display: 'flex', flexDirection: 'column', gap: '4px' } },
        h('span', { style: { display: 'flex', fontSize: '24px', fontWeight: 700, fontFamily: 'Manrope', color: C.text } }, label),
        h('span', { style: { display: 'flex', fontSize: '23px', fontWeight: 500, fontFamily: 'Inter', color: C.textMuted, lineHeight: '1.35' } }, text)));
  }

  function learningCard(num, text, pct) {
    return h('div', { style: { display: 'flex', flexDirection: 'column', gap: '10px', padding: '22px 26px', backgroundColor: C.cardBg, border: `1px solid ${C.cardBorder}`, borderRadius: '18px' } },
      h('div', { style: { display: 'flex', alignItems: 'center', gap: '18px' } },
        h('span', { style: { display: 'flex', fontSize: '36px', fontWeight: 800, fontFamily: 'Manrope', color: pct === 100 ? C.green : C.accent2, minWidth: '56px' } }, num),
        h('span', { style: { display: 'flex', fontSize: '25px', fontWeight: 600, fontFamily: 'Inter', color: C.text, lineHeight: '1.3' } }, text)),
      h('div', { style: { display: 'flex', height: '6px', backgroundColor: C.cardBorder, borderRadius: '3px' } },
        h('div', { style: { display: 'flex', width: `${pct}%`, height: '6px', backgroundColor: pct === 100 ? C.green : C.accent2, borderRadius: '3px' } })));
  }

  function quoteBox(text, source) {
    return h('div', { style: { display: 'flex', flexDirection: 'column', gap: '18px', backgroundColor: C.cardBg, border: `1px solid ${C.cardBorder}`, borderRadius: '20px', padding: '32px' } },
      h('div', { style: { display: 'flex', width: '48px', height: '6px', backgroundColor: C.accent2, borderRadius: '3px' } }),
      h('span', { style: { display: 'flex', fontSize: '28px', fontWeight: 600, fontFamily: 'Inter', color: C.text, lineHeight: '1.45' } }, text),
      h('span', { style: { display: 'flex', fontSize: '21px', fontWeight: 700, fontFamily: 'Manrope', color: C.textMuted, letterSpacing: '1px' } }, source));
  }

  function arrowConnector() {
    return h('div', { style: { display: 'flex', justifyContent: 'center', padding: '0' } },
      h('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'center' } },
        h('div', { style: { display: 'flex', width: '4px', height: '18px', backgroundColor: C.cardBorder } }),
        h('div', { style: { display: 'flex', width: '0px', height: '0px', borderLeft: '9px solid transparent', borderRight: '9px solid transparent', borderTop: `11px solid ${C.cardBorder}` } })));
  }

  function contrastCards(leftLabel, leftText, rightLabel, rightText) {
    return h('div', { style: { display: 'flex', gap: '14px' } },
      h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', backgroundColor: C.cardBg, border: `1px solid ${C.cardBorder}`, borderRadius: '20px', padding: '26px', gap: '12px' } },
        h('span', { style: { display: 'flex', fontSize: '20px', fontWeight: 700, fontFamily: 'Manrope', letterSpacing: '2px', color: C.textMuted } }, leftLabel),
        h('div', { style: { display: 'flex', width: '100%', height: '4px', backgroundColor: C.cardBorder, borderRadius: '2px' } }),
        h('span', { style: { display: 'flex', fontSize: '23px', fontWeight: 600, fontFamily: 'Inter', color: C.textSoft, lineHeight: '1.4' } }, leftText)),
      h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', backgroundColor: C.text, borderRadius: '20px', padding: '26px', gap: '12px' } },
        h('span', { style: { display: 'flex', fontSize: '20px', fontWeight: 700, fontFamily: 'Manrope', letterSpacing: '2px', color: 'rgba(20,22,26,0.5)' } }, rightLabel),
        h('div', { style: { display: 'flex', width: '100%', height: '4px', backgroundColor: 'rgba(20,22,26,0.15)', borderRadius: '2px' } }),
        h('span', { style: { display: 'flex', fontSize: '23px', fontWeight: 600, fontFamily: 'Inter', color: '#14161A', lineHeight: '1.4' } }, rightText)));
  }

  function slideBase(children) {
    return h('div', { style: {
      display: 'flex', flexDirection: 'column', width: W, height: H, padding: '70px',
      backgroundColor: C.bg, fontFamily: 'Inter',
    } }, ...children);
  }

  // === SVG VISUALS ===

  // Browser-Mockup mit komplett leerer Inhaltsflaeche + Lade-Spinner => FOIT 1:1 abgebildet
  function blankBrowserSvg() {
    return `<svg width="640" height="430" viewBox="0 0 640 430" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="4" width="632" height="422" rx="22" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.14)" stroke-width="2"/>
      <rect x="4" y="4" width="632" height="64" rx="22" fill="rgba(255,255,255,0.04)"/>
      <circle cx="42" cy="36" r="9" fill="rgba(239,68,68,0.55)"/>
      <circle cx="72" cy="36" r="9" fill="rgba(203,163,92,0.55)"/>
      <circle cx="102" cy="36" r="9" fill="rgba(16,185,129,0.55)"/>
      <rect x="150" y="24" width="440" height="24" rx="12" fill="rgba(255,255,255,0.08)"/>
      <rect x="34" y="96" width="572" height="300" rx="16" fill="rgba(0,0,0,0.25)" stroke="rgba(255,255,255,0.08)" stroke-width="2" stroke-dasharray="10 10"/>
      <circle cx="320" cy="246" r="38" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="10"/>
      <path d="M320 208 A38 38 0 0 1 358 246" fill="none" stroke="#00C2B8" stroke-width="10" stroke-linecap="round"/>
    </svg>`;
  }

  // === SLIDE 1: HOOK ===
  const slide1 = slideBase([
    badge('WUSSTEST DU?'),
    headline('Deine Seite lädt – aber niemand sieht etwas?', 46),
    subline('Bei eigenen Schriftarten kann der Browser den gesamten Text so lange verstecken, bis die Schriftdatei fertig geladen ist.'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '24px', alignItems: 'center' } },
      svgImg(blankBrowserSvg(), 500, 336),
      tagCard('EIGENE WEBFONT', 'Browser warten mit der Anzeige, bis die Schriftdatei vollständig geladen ist', true)),
    keyLearning('Dieses Verstecken hat einen Namen: FOIT – Flash of Invisible Text.', true),
    footer(),
  ]);

  // === SLIDE 2: KONTEXT MIT QUELLE ===
  const slide2 = slideBase([
    badge('WEBFONT-LADEN'),
    headline('FOIT: Flash of Invisible Text', 50),
    subline('Ein feststehender Begriff aus der Web-Performance-Praxis für ausgeblendeten Text beim Laden eigener Schriften.'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center' } },
      quoteBox('Die CSS-Eigenschaft font-display steuert, wie ein Browser mit einer noch nicht geladenen Webfont umgeht – unter anderem, ob der Text währenddessen unsichtbar bleibt.', 'CSS FONTS MODULE LEVEL 4 · W3C SPEZIFIKATION')),
    footer(),
  ]);

  // === SLIDE 3: DIE FOLGE (KETTENREAKTION) ===
  const slide3 = slideBase([
    badge('DIE FOLGE'),
    headline('Eine Kettenreaktion mit echten Folgen', 42),
    subline('Vom Laden der Schrift bis zum Seitenabsprung – in drei Schritten.'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '6px' } },
      tagCard('AUSLÖSER', 'Die eigene Webfont lädt auf einer langsamen Verbindung'),
      arrowConnector(),
      tagCard('REAKTION', 'Der Browser blendet den gesamten Text so lange komplett aus'),
      arrowConnector(),
      tagCard('FOLGE', 'Besucher sehen eine scheinbar leere Seite und verlassen sie', true)),
    footer(),
  ]);

  // === SLIDE 4: DER WENDEPUNKT (ERWARTUNG VS. REALITÄT) ===
  const slide4 = slideBase([
    badge('DER WENDEPUNKT'),
    headline('Das ist kein Bug – das ist Browser-Standard', 40),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '14px' } },
      contrastCards(
        'WAS VIELE DENKEN',
        'Der Browser zeigt den Text einfach, sobald die Seite geladen ist',
        'WAS WIRKLICH PASSIERT',
        'Viele Browser blenden Text standardmäßig aus, bis die eigene Schrift bereit ist',
      )),
    keyLearning('Quelle: CSS Fonts Module Level 4 (W3C) – font-display steuert genau dieses Verhalten.', false),
    footer(),
  ]);

  // === SLIDE 5: DIE LÖSUNG ===
  const slide5 = slideBase([
    badge('DIE LÖSUNG'),
    headline('Eine CSS-Zeile ändert das Verhalten', 42),
    subline('font-display legt fest, wie dein Browser mit der Wartezeit umgeht.'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '14px' } },
      tagCard('BLOCK (STANDARDVERHALTEN)', 'Text bleibt unsichtbar, bis die eigene Schrift vollständig geladen ist', true),
      tagCard('SWAP (EMPFOHLEN)', 'Fallback-Schrift erscheint sofort, Wechsel erst beim Laden der Wunschschrift', false)),
    footer(),
  ]);

  // === SLIDE 6: VORHER / NACHHER ===
  const slide6 = slideBase([
    badge('IM VERGLEICH'),
    headline('Vorher und nachher im Vergleich', 42),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '14px' } },
      contrastCards(
        'OHNE FONT-DISPLAY',
        'Text bleibt unsichtbar, bis die eigene Schriftdatei komplett geladen ist',
        'MIT FONT-DISPLAY: SWAP',
        'Inhalt ist sofort lesbar, der Schriftwechsel fällt kaum auf',
      )),
    footer(),
  ]);

  // === SLIDE 7: TAKEAWAYS ===
  const slide7 = slideBase([
    badge('DEINE TAKEAWAYS'),
    headline('Die 3 wichtigsten Learnings', 46),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '14px' } },
      learningCard('01', 'FOIT blendet Text aus, bis die eigene Schrift geladen ist', 33),
      learningCard('02', 'font-display steuert dieses Verhalten gezielt', 67),
      learningCard('03', 'Mit font-display: swap bleibt der Inhalt sofort lesbar', 100)),
    footer(),
  ]);

  // === SLIDE 8: CTA ===
  const slide8 = slideBase([
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '36px' } },
      bdLogoImg(C.text, 96),
      h('span', { style: { display: 'flex', fontSize: '38px', fontWeight: 800, fontFamily: 'Manrope', color: C.text, textAlign: 'center', lineHeight: '1.3' } },
        'Ist deine Website während des Ladens unsichtbar?'),
      h('span', { style: { display: 'flex', fontSize: '30px', fontWeight: 600, fontFamily: 'Inter', color: C.textSoft, textAlign: 'center', lineHeight: '1.4' } },
        'Folge @benarodigital für mehr Website-Wissen, das wirkt.')),
    footer(),
  ]);

  const slides = [slide1, slide2, slide3, slide4, slide5, slide6, slide7, slide8];
  const todayDir = process.argv[2] || new Date().toISOString().slice(0, 10);
  const outDir = path.join(__dirname, 'output', `carousel_${todayDir}`, 'slides');

  for (let i = 0; i < slides.length; i++) {
    const svg = await satori(slides[i], { width: W, height: H, fonts });
    const resvg = new Resvg(svg, { fitTo: { mode: 'width', value: W } });
    const pngData = resvg.render();
    const pngPath = path.join(outDir, `slide-${String(i + 1).padStart(2, '0')}.png`);
    fs.writeFileSync(pngPath, pngData.asPng());
    console.log(`Slide ${i + 1}/${slides.length} done`);
  }
  console.log('All slides generated!');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
