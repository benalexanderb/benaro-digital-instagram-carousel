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

  // Browser-Fenster-Mockup: unruhig/ungeordnet vs. aufgeraeumt
  function browserMockupSvg(style) {
    const rough = style === 'rough';
    const barColor = rough ? 'rgba(255,255,255,0.22)' : '#00C2B8';
    const dotColor = rough ? 'rgba(255,255,255,0.25)' : '#CBA35C';
    const frame = rough ? 'rgba(255,255,255,0.14)' : 'rgba(0,194,184,0.4)';
    const cardFill = rough ? 'rgba(255,255,255,0.04)' : 'rgba(0,194,184,0.07)';
    const lines = rough
      ? [{ x: 28, y: 92, w: 200 }, { x: 28, y: 126, w: 140 }, { x: 28, y: 160, w: 224 }, { x: 28, y: 194, w: 110 }, { x: 28, y: 228, w: 174 }]
      : [{ x: 28, y: 100, w: 180 }, { x: 28, y: 150, w: 180 }, { x: 28, y: 200, w: 110 }];
    const lineHeight = rough ? 14 : 20;
    const rects = lines.map((l) => `<rect x="${l.x}" y="${l.y}" width="${l.w}" height="${lineHeight}" rx="${lineHeight / 2}" fill="${barColor}"/>`).join('');
    return `<svg width="260" height="300" viewBox="0 0 260 300" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="4" width="252" height="292" rx="26" fill="${cardFill}" stroke="${frame}" stroke-width="3"/>
      <circle cx="30" cy="34" r="8" fill="${dotColor}"/>
      <circle cx="56" cy="34" r="8" fill="${dotColor}"/>
      <circle cx="82" cy="34" r="8" fill="${dotColor}"/>
      <line x1="4" y1="58" x2="256" y2="58" stroke="${frame}" stroke-width="2"/>
      ${rects}
    </svg>`;
  }

  // Textbloecke ohne vs. mit klarer Groessen-/Gewichtshierarchie
  function typeHierarchySvg(style) {
    const hierarchy = style === 'hierarchy';
    const frame = hierarchy ? 'rgba(0,194,184,0.4)' : 'rgba(255,255,255,0.14)';
    const cardFill = hierarchy ? 'rgba(0,194,184,0.07)' : 'rgba(255,255,255,0.04)';
    let rows;
    if (hierarchy) {
      rows = [
        { y: 40, w: 180, h: 26, c: '#00C2B8' },
        { y: 78, w: 150, h: 16, c: 'rgba(255,255,255,0.55)' },
        { y: 120, w: 200, h: 10, c: 'rgba(255,255,255,0.25)' },
        { y: 140, w: 190, h: 10, c: 'rgba(255,255,255,0.25)' },
        { y: 160, w: 140, h: 10, c: 'rgba(255,255,255,0.25)' },
        { y: 200, w: 200, h: 10, c: 'rgba(255,255,255,0.25)' },
        { y: 220, w: 170, h: 10, c: 'rgba(255,255,255,0.25)' },
      ];
    } else {
      rows = [40, 70, 100, 130, 160, 190, 220, 250].map((y) => ({ y, w: 200 - (y % 60), h: 14, c: 'rgba(255,255,255,0.22)' }));
    }
    const rects = rows.map((r) => `<rect x="28" y="${r.y}" width="${r.w}" height="${r.h}" rx="${r.h / 2}" fill="${r.c}"/>`).join('');
    return `<svg width="260" height="300" viewBox="0 0 260 300" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="4" width="252" height="292" rx="26" fill="${cardFill}" stroke="${frame}" stroke-width="3"/>
      ${rects}
    </svg>`;
  }

  // Material-Design-Type-Scale als Treppen-Illustration (Display -> Label)
  function typeScaleSvg() {
    const base = 270;
    const steps = [
      { h: 230, w: 54, c: '#2952FF' },
      { h: 176, w: 54, c: 'rgba(41,82,255,0.75)' },
      { h: 128, w: 54, c: '#00C2B8' },
      { h: 86, w: 54, c: 'rgba(0,194,184,0.6)' },
      { h: 50, w: 54, c: '#CBA35C' },
    ];
    const bars = steps.map((s, i) => `<rect x="${28 + i * 68}" y="${base - s.h}" width="${s.w}" height="${s.h}" rx="10" fill="${s.c}"/>`).join('');
    return `<svg width="380" height="300" viewBox="0 0 380 300" xmlns="http://www.w3.org/2000/svg">
      <line x1="10" y1="${base}" x2="370" y2="${base}" stroke="rgba(255,255,255,0.14)" stroke-width="2"/>
      ${bars}
    </svg>`;
  }

  // === SLIDE 1: HOOK ===
  const slide1 = slideBase([
    badge('TEST'),
    headline('Dein Blick folgt nicht dem Inhalt — er folgt der Schriftgröße', 42),
    subline('Ohne klare Unterschiede in Größe und Gewicht entscheidet der Zufall, was zuerst gelesen wird.'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '20px' } },
      h('div', { style: { display: 'flex', gap: '16px', justifyContent: 'center' } },
        svgImg(typeHierarchySvg('flat'), 260, 300),
        svgImg(typeHierarchySvg('hierarchy'), 260, 300)),
      tagCard('GLEICHER TEXT', 'Beide Blöcke zeigen denselben Inhalt — nur einer gibt eine Lesereihenfolge vor.')),
    keyLearning('Ohne Hierarchie wirkt jede Zeile gleich wichtig — und keine.', true),
    footer(),
  ]);

  // === SLIDE 2: KONTEXT MIT SYSTEM ===
  const slide2 = slideBase([
    badge('TYPOGRAFISCHE HIERARCHIE'),
    headline('Ein jahrhundertealtes Prinzip, für Bildschirme übersetzt', 40),
    subline('Schon im klassischen Schriftsatz steuerten Größe und Gewicht, was zuerst auffällt. Google überträgt das heute in ein festes System.'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center' } },
      quoteBox('Jede Rolle im System hat eine feste Größe und ein festes Gewicht — von Display-Text über Headline und Title bis zu Body und Label.', 'GOOGLE MATERIAL DESIGN · TYPE-SCALE-SYSTEM')),
    footer(),
  ]);

  // === SLIDE 3: DIE FOLGE (KETTENREAKTION) ===
  const slide3 = slideBase([
    badge('DIE FOLGE'),
    headline('Fehlende Hierarchie kostet Aufmerksamkeit', 40),
    subline('Vom ersten Blick bis zum Absprung — in drei Schritten.'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '6px' } },
      tagCard('AUSLÖSER', 'Alle Texte haben optisch dieselbe Größe und dasselbe Gewicht'),
      arrowConnector(),
      tagCard('REAKTION', 'Das Gehirn findet keinen Einstiegspunkt und muss selbst sortieren'),
      arrowConnector(),
      tagCard('FOLGE', 'Besucher:innen lesen quer, überspringen Wichtiges oder brechen ab')),
    footer(),
  ]);

  // === SLIDE 4: ABER VORSICHT (NUR FARBE VS. GRÖSSE+GEWICHT) ===
  const slide4 = slideBase([
    badge('ABER VORSICHT'),
    headline('Farbe allein ist keine Hierarchie', 42),
    subline('Eine beliebte Abkürzung: Wichtiges nur farblich hervorheben. Als einziges Mittel reicht das nicht.'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '14px' } },
      h('div', { style: { display: 'flex', gap: '14px' } },
        h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', backgroundColor: C.cardBg, border: `1px solid ${C.cardBorder}`, borderRadius: '20px', padding: '26px', gap: '12px' } },
          h('span', { style: { display: 'flex', fontSize: '21px', fontWeight: 700, fontFamily: 'Manrope', letterSpacing: '2px', color: C.textMuted } }, 'NUR FARBE'),
          h('div', { style: { display: 'flex', width: '100%', height: '4px', backgroundColor: C.cardBorder, borderRadius: '2px' } }),
          h('span', { style: { display: 'flex', fontSize: '24px', fontWeight: 600, fontFamily: 'Inter', color: C.textSoft, lineHeight: '1.4' } }, 'Gleiche Größe, nur andere Farbe für Wichtiges')),
        h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', backgroundColor: C.text, borderRadius: '20px', padding: '26px', gap: '12px' } },
          h('span', { style: { display: 'flex', fontSize: '21px', fontWeight: 700, fontFamily: 'Manrope', letterSpacing: '2px', color: 'rgba(20,22,26,0.5)' } }, 'GRÖSSE + GEWICHT'),
          h('div', { style: { display: 'flex', width: '100%', height: '4px', backgroundColor: 'rgba(20,22,26,0.15)', borderRadius: '2px' } }),
          h('span', { style: { display: 'flex', fontSize: '24px', fontWeight: 600, fontFamily: 'Inter', color: '#14161A', lineHeight: '1.4' } }, 'Zusätzlich deutlich größer und fetter gesetzt')))),
    keyLearning('WCAG 1.4.1 fordert: Bedeutung darf nicht allein über Farbe vermittelt werden.', true),
    footer(),
  ]);

  // === SLIDE 5: DAS PRINZIP ===
  const slide5 = slideBase([
    badge('DAS PRINZIP'),
    headline('Zwei bis drei klare Ebenen reichen aus', 40),
    subline('Headline, Zwischentitel, Fließtext — jede Ebene mit eigener Größe und eigenem Gewicht.'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '22px' } },
      svgImg(typeScaleSvg(), 380, 300),
      tagCard('KONTRAST STATT VIELFALT', 'Wenige, klar unterscheidbare Stufen wirken strukturierter als viele ähnliche Zwischengrößen.')),
    footer(),
  ]);

  // === SLIDE 6: KONKRET ===
  const slide6 = slideBase([
    badge('KONKRET'),
    headline('So baust du die Ebenen auf', 40),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '14px' } },
      tagCard('HEADLINE', 'Größtes Gewicht, kräftige Schriftstärke, kurz gehalten'),
      tagCard('ZWISCHENTITEL', 'Deutlich kleiner als die Headline, aber größer als der Fließtext'),
      tagCard('FLIESSTEXT', 'Gut lesbar bleiben — gängige Web-Konvention: nicht kleiner als 16px'),
      tagCard('KONTRAST SICHERN', 'Größe UND Gewicht unterscheiden, nicht nur die Farbe')),
    footer(),
  ]);

  // === SLIDE 7: TAKEAWAYS ===
  const slide7 = slideBase([
    badge('DEINE TAKEAWAYS'),
    headline('Die 3 wichtigsten Learnings', 46),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '14px' } },
      learningCard('01', 'Mindestens zwei, besser drei klar unterscheidbare Textgrößen nutzen', 33),
      learningCard('02', 'Hierarchie nie allein über Farbe lösen (WCAG 1.4.1)', 67),
      learningCard('03', 'Fließtext konsequent gut lesbar halten, z.B. ab 16px', 100)),
    footer(),
  ]);

  // === SLIDE 8: CTA ===
  const slide8 = slideBase([
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '36px' } },
      bdLogoImg(C.text, 96),
      h('span', { style: { display: 'flex', fontSize: '38px', fontWeight: 800, fontFamily: 'Manrope', color: C.text, textAlign: 'center', lineHeight: '1.3' } },
        'Findet dein Blick auf deiner Website sofort den wichtigsten Satz?'),
      h('span', { style: { display: 'flex', fontSize: '30px', fontWeight: 600, fontFamily: 'Inter', color: C.textSoft, textAlign: 'center', lineHeight: '1.4' } },
        'Folge @benarodigital für mehr Website-Wissen, das wirkt.')),
    footer(),
  ]);

  const slides = [slide1, slide2, slide3, slide4, slide5, slide6, slide7, slide8];
  const todayDir = process.argv[2] || '2026-12-01';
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
