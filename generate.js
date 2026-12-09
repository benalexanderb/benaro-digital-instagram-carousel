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

  function slideBase(children) {
    return h('div', { style: {
      display: 'flex', flexDirection: 'column', width: W, height: H, padding: '70px',
      backgroundColor: C.bg, fontFamily: 'Inter',
    } }, ...children);
  }

  // === SVG VISUALS ===

  // Blockiertes Browser-Fenster: leeres Viewport mit Lade-Indikator statt Inhalt
  function blockedBrowserSvg() {
    return `<svg width="380" height="280" viewBox="0 0 380 280" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="4" width="372" height="272" rx="16" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.14)" stroke-width="2"/>
      <rect x="4" y="4" width="372" height="46" rx="16" fill="rgba(255,255,255,0.08)"/>
      <circle cx="30" cy="27" r="7" fill="#EF4444"/>
      <circle cx="54" cy="27" r="7" fill="rgba(255,255,255,0.25)"/>
      <circle cx="78" cy="27" r="7" fill="rgba(255,255,255,0.25)"/>
      <rect x="24" y="76" width="332" height="176" rx="10" fill="rgba(255,255,255,0.03)"/>
      <circle cx="190" cy="164" r="38" fill="none" stroke="#2952FF" stroke-width="7" stroke-dasharray="46 196" stroke-linecap="round"/>
    </svg>`;
  }

  // Ladebalken: kurzer Analyse-Abschnitt, langer blockierter Abschnitt, kurzer sichtbarer Abschnitt
  function timelineSvg() {
    return `<svg width="860" height="64" viewBox="0 0 860 64" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="22" width="860" height="20" rx="10" fill="rgba(255,255,255,0.06)"/>
      <rect x="0" y="22" width="90" height="20" rx="10" fill="#9AA0AB"/>
      <rect x="90" y="22" width="560" height="20" fill="#EF4444"/>
      <rect x="650" y="22" width="210" height="20" rx="10" fill="#00C2B8"/>
    </svg>`;
  }

  // === SLIDE 1: HOOK ===
  const slide1 = slideBase([
    badge('EXPERIMENT'),
    headline('Deine Seite lädt schnell — aber der Besucher sieht erstmal: nichts.', 42),
    subline('Bevor der erste Pixel erscheint, lässt der Browser oft genau zwei Dinge warten.'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '24px', alignItems: 'center' } },
      svgImg(blockedBrowserSvg(), 380, 280),
      tagCard('DER GRUND', 'CSS und JavaScript im <head> können das Rendering komplett blockieren.')),
    keyLearning('Ein leerer Bildschirm ist selten ein Ladeproblem — meistens ein Blockier-Problem.', true),
    footer(),
  ]);

  // === SLIDE 2: KONTEXT MIT QUELLE ===
  const slide2 = slideBase([
    badge('RENDER-BLOCKING'),
    headline('Nicht jede Zeile Code darf den ersten Blick aufhalten', 42),
    subline('Browser pausieren den Seitenaufbau, bis bestimmte Dateien verarbeitet sind.'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center' } },
      quoteBox('Browser müssen blockierende Stylesheets und Skripte im Dokumentkopf erst herunterladen und verarbeiten, bevor sie mit dem Rendering fortfahren können.', 'GOOGLE WEB.DEV · RENDER-BLOCKING RESOURCES')),
    footer(),
  ]);

  // === SLIDE 3: DIE FOLGE (KETTENREAKTION) ===
  const slide3 = slideBase([
    badge('DIE FOLGE'),
    headline('Vom blockierenden Code zur leeren Seite', 42),
    subline('Eine kleine Ursache reicht, um den ersten Eindruck zu verzögern.'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '6px' } },
      tagCard('AUSLÖSER', 'Grosses Stylesheet oder synchrones Script im <head>'),
      arrowConnector(),
      tagCard('REAKTION', 'Browser unterbricht den Seitenaufbau, bis beides verarbeitet ist'),
      arrowConnector(),
      tagCard('FOLGE', 'Erster sichtbarer Inhalt (First Contentful Paint) verzögert sich')),
    footer(),
  ]);

  // === SLIDE 4: DER WENDEPUNKT (ERWARTUNG VS. REALITÄT) ===
  const slide4 = slideBase([
    badge('DER WENDEPUNKT'),
    headline('Mehr Funktionen heisst nicht automatisch: schnellerer erster Eindruck', 36),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '14px' } },
      h('div', { style: { display: 'flex', gap: '14px' } },
        h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', backgroundColor: C.cardBg, border: `1px solid ${C.cardBorder}`, borderRadius: '20px', padding: '26px', gap: '12px' } },
          h('span', { style: { display: 'flex', fontSize: '21px', fontWeight: 700, fontFamily: 'Manrope', letterSpacing: '2px', color: C.textMuted } }, 'WAS VIELE DENKEN'),
          h('div', { style: { display: 'flex', width: '100%', height: '4px', backgroundColor: C.cardBorder, borderRadius: '2px' } }),
          h('span', { style: { display: 'flex', fontSize: '24px', fontWeight: 600, fontFamily: 'Inter', color: C.textSoft, lineHeight: '1.4' } }, 'Mehr Code bedeutet mehr Funktionen — das macht die Seite nur besser')),
        h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', backgroundColor: C.text, borderRadius: '20px', padding: '26px', gap: '12px' } },
          h('span', { style: { display: 'flex', fontSize: '21px', fontWeight: 700, fontFamily: 'Manrope', letterSpacing: '2px', color: 'rgba(20,22,26,0.5)' } }, 'WAS DER BROWSER PRÜFT'),
          h('div', { style: { display: 'flex', width: '100%', height: '4px', backgroundColor: 'rgba(20,22,26,0.15)', borderRadius: '2px' } }),
          h('span', { style: { display: 'flex', fontSize: '24px', fontWeight: 600, fontFamily: 'Inter', color: '#14161A', lineHeight: '1.4' } }, 'Jede Datei im kritischen Pfad verzögert den ersten sichtbaren Inhalt — unabhängig vom Funktionsumfang')))),
    keyLearning('Quelle: Google web.dev — Critical Rendering Path / Render-blocking resources.', false),
    footer(),
  ]);

  // === SLIDE 5: DIE 3 HEBEL IM DETAIL ===
  const slide5 = slideBase([
    badge('3 HEBEL DAGEGEN'),
    headline('Kritisches CSS, Async-JS, weniger Ballast', 40),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '24px', alignItems: 'center' } },
      svgImg(timelineSvg(), 860, 64),
      h('div', { style: { display: 'flex', flexDirection: 'column', gap: '14px', width: '100%' } },
        tagCard('KRITISCHES CSS INLINE', 'Nur das Styling für den ersten sichtbaren Bereich direkt einbetten'),
        tagCard('JS ASYNC ODER DEFER', 'Skripte, die nicht sofort gebraucht werden, nicht blockierend laden'),
        tagCard('WENIGER IST MEHR', 'Unnötige Stylesheets und Libraries konsequent entfernen'))),
    footer(),
  ]);

  // === SLIDE 6: KONKRET ===
  const slide6 = slideBase([
    badge('KONKRET'),
    headline('So setzt du es technisch um', 42),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '14px' } },
      tagCard('PRELOAD FÜR SCHRIFTEN', 'Wichtige Fonts per <link rel="preload"> vorladen, statt Text blockieren zu lassen'),
      tagCard('DEFER STATT BLOCKIEREND', 'Nicht-kritisches JavaScript mit defer oder async einbinden'),
      tagCard('CSS AUFTEILEN', 'Nur das Nötigste für den oberen Bereich synchron laden, der Rest folgt später')),
    footer(),
  ]);

  // === SLIDE 7: TAKEAWAYS ===
  const slide7 = slideBase([
    badge('DEINE TAKEAWAYS'),
    headline('Die 3 wichtigsten Learnings', 46),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '14px' } },
      learningCard('01', 'Browser pausieren das Rendering, bis blockierendes CSS/JS verarbeitet ist', 33),
      learningCard('02', 'Kritisches CSS inline, der Rest aufgeteilt — das verkürzt den sichtbaren Start', 67),
      learningCard('03', 'JavaScript ohne Not nie synchron im <head> laden', 100)),
    footer(),
  ]);

  // === SLIDE 8: CTA ===
  const slide8 = slideBase([
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '36px' } },
      bdLogoImg(C.text, 96),
      h('span', { style: { display: 'flex', fontSize: '38px', fontWeight: 800, fontFamily: 'Manrope', color: C.text, textAlign: 'center', lineHeight: '1.3' } },
        'Wartet dein Besucher gerade — oder sieht er schon etwas?'),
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
