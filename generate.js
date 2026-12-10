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

  // Leerer Browser: Chrome-Leiste + leerer Inhaltsbereich (symbolisiert blockiertes Rendering)
  function blankBrowserSvg() {
    return `<svg width="420" height="280" viewBox="0 0 420 280" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="2" width="416" height="276" rx="18" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.14)" stroke-width="2"/>
      <rect x="2" y="2" width="416" height="52" rx="18" fill="rgba(255,255,255,0.07)"/>
      <circle cx="30" cy="28" r="7" fill="#EF4444"/>
      <circle cx="52" cy="28" r="7" fill="#CBA35C"/>
      <circle cx="74" cy="28" r="7" fill="#10B981"/>
      <rect x="100" y="18" width="296" height="20" rx="10" fill="rgba(255,255,255,0.09)"/>
      <rect x="40" y="110" width="150" height="14" rx="7" fill="rgba(255,255,255,0.08)"/>
      <rect x="40" y="140" width="340" height="14" rx="7" fill="rgba(255,255,255,0.08)"/>
      <rect x="40" y="170" width="260" height="14" rx="7" fill="rgba(255,255,255,0.08)"/>
      <rect x="40" y="200" width="300" height="14" rx="7" fill="rgba(255,255,255,0.06)"/>
    </svg>`;
  }

  // Zeitstrahl: HTML laedt, dann blockierender Block vor dem "Erster Render"-Marker
  function renderTimelineSvg() {
    return `<svg width="860" height="150" viewBox="0 0 860 150" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="52" width="860" height="46" rx="10" fill="rgba(255,255,255,0.05)"/>
      <rect x="0" y="52" width="170" height="46" rx="10" fill="#00C2B8"/>
      <rect x="170" y="52" width="430" height="46" fill="#EF4444" fill-opacity="0.85"/>
      <rect x="590" y="52" width="270" height="46" rx="10" fill="rgba(255,255,255,0.05)"/>
      <line x1="600" y1="20" x2="600" y2="130" stroke="#FFFFFF" stroke-width="3" stroke-dasharray="6,8"/>
      <circle cx="600" cy="20" r="7" fill="#FFFFFF"/>
    </svg>`;
  }

  // === SLIDE 1: HOOK ===
  const slide1 = slideBase([
    badge('WUSSTEST DU?'),
    headline('Deine Seite lädt – aber der Bildschirm bleibt leer?', 42),
    subline('Oft blockieren einzelne CSS- und JavaScript-Dateien den ersten sichtbaren Inhalt.'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '24px', alignItems: 'center' } },
      svgImg(blankBrowserSvg(), 420, 280),
      tagCard('NOCH KEIN PIXEL', 'Der Browser hat die Seite schon geladen – gezeigt wird trotzdem nichts.')),
    keyLearning('Render-Blocking ist einer der häufigsten Gründe für einen leeren ersten Bildschirm.', true),
    footer(),
  ]);

  // === SLIDE 2: KONTEXT MIT QUELLE ===
  const slide2 = slideBase([
    badge('DAS PRINZIP'),
    headline('Manche Dateien blockieren das Rendern', 42),
    subline('Der Browser darf erst zeichnen, wenn bestimmte Ressourcen fertig sind.'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center' } },
      quoteBox('Bevor der Browser irgendetwas anzeigen kann, muss er HTML, CSS und synchrones JavaScript im Kopfbereich vollständig laden und verarbeiten.', 'WEB.DEV · CRITICAL RENDERING PATH / RENDER-BLOCKING RESOURCES')),
    footer(),
  ]);

  // === SLIDE 3: DIE FOLGE (KETTENREAKTION) ===
  const slide3 = slideBase([
    badge('DIE FOLGE'),
    headline('Eine blockierte Datei reicht schon', 40),
    subline('Vom Code im Head bis zum leeren Bildschirm – in drei Schritten.'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '6px' } },
      tagCard('AUSLÖSER', 'CSS und JavaScript werden synchron im <head> eingebunden'),
      arrowConnector(),
      tagCard('REAKTION', 'Browser unterbricht das Rendern, bis beide Dateien verarbeitet sind'),
      arrowConnector(),
      tagCard('FOLGE', 'Der erste sichtbare Inhalt verzögert sich spürbar')),
    footer(),
  ]);

  // === SLIDE 4: DER WENDEPUNKT (ERWARTUNG VS. REALITÄT) ===
  const slide4 = slideBase([
    badge('DER WENDEPUNKT'),
    headline('Mehr Code macht die Seite nicht besser', 38),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '14px' } },
      h('div', { style: { display: 'flex', gap: '14px' } },
        h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', backgroundColor: C.cardBg, border: `1px solid ${C.cardBorder}`, borderRadius: '20px', padding: '26px', gap: '12px' } },
          h('span', { style: { display: 'flex', fontSize: '21px', fontWeight: 700, fontFamily: 'Manrope', letterSpacing: '2px', color: C.textMuted } }, 'WAS VIELE DENKEN'),
          h('div', { style: { display: 'flex', width: '100%', height: '4px', backgroundColor: C.cardBorder, borderRadius: '2px' } }),
          h('span', { style: { display: 'flex', fontSize: '24px', fontWeight: 600, fontFamily: 'Inter', color: C.textSoft, lineHeight: '1.4' } }, 'Alles im Head laden, dann ist nichts vergessen')),
        h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', backgroundColor: C.text, borderRadius: '20px', padding: '26px', gap: '12px' } },
          h('span', { style: { display: 'flex', fontSize: '21px', fontWeight: 700, fontFamily: 'Manrope', letterSpacing: '2px', color: 'rgba(20,22,26,0.5)' } }, 'WAS DER BROWSER BRAUCHT'),
          h('div', { style: { display: 'flex', width: '100%', height: '4px', backgroundColor: 'rgba(20,22,26,0.15)', borderRadius: '2px' } }),
          h('span', { style: { display: 'flex', fontSize: '24px', fontWeight: 600, fontFamily: 'Inter', color: '#14161A', lineHeight: '1.4' } }, 'Nur das Nötigste blockierend laden – der Rest wartet')))),
    keyLearning('Quelle: web.dev, Lighthouse-Audit „Eliminate render-blocking resources".', false),
    footer(),
  ]);

  // === SLIDE 5: DIE 3 TECHNIKEN IM DETAIL ===
  const slide5 = slideBase([
    badge('DIE LÖSUNG'),
    headline('3 Techniken gegen blockierenden Code', 40),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '16px' } },
      svgImg(renderTimelineSvg(), 860, 150),
      h('div', { style: { display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '10px' } },
        tagCard('DEFER', 'Script lädt im Hintergrund, startet erst nach dem HTML-Parsing'),
        tagCard('ASYNC', 'Script lädt parallel und läuft, sobald es fertig geladen ist'),
        tagCard('CRITICAL CSS', 'Nur der sichtbare Bereich wird sofort gestylt, der Rest folgt später'))),
    footer(),
  ]);

  // === SLIDE 6: KONKRET ===
  const slide6 = slideBase([
    badge('KONKRET'),
    headline('So setzt du es auf deiner Seite um', 38),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '14px' } },
      tagCard('SCRIPT-TAG', 'Normale Skripte mit dem Attribut defer statt ganz ohne einbinden'),
      tagCard('KRITISCHES CSS', 'Stile für den ersten Bildschirm inline in den <head> schreiben'),
      tagCard('REST AUSLAGERN', 'Übriges CSS asynchron nachladen, z. B. per preload')),
    footer(),
  ]);

  // === SLIDE 7: TAKEAWAYS ===
  const slide7 = slideBase([
    badge('DEINE TAKEAWAYS'),
    headline('Die 3 wichtigsten Learnings', 46),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '14px' } },
      learningCard('01', 'Blockierender Code verzögert den ersten sichtbaren Inhalt', 33),
      learningCard('02', 'defer und async entkoppeln Skripte vom Rendering', 67),
      learningCard('03', 'Kritisches CSS inline schreiben, den Rest asynchron laden', 100)),
    footer(),
  ]);

  // === SLIDE 8: CTA ===
  const slide8 = slideBase([
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '36px' } },
      bdLogoImg(C.text, 96),
      h('span', { style: { display: 'flex', fontSize: '38px', fontWeight: 800, fontFamily: 'Manrope', color: C.text, textAlign: 'center', lineHeight: '1.3' } },
        'Lädt deine Seite – oder wartet sie nur?'),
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
