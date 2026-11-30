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

  // Textwand: gleich grosse, gleich gewichtete Zeilen ohne jede Hierarchie
  function textWallSvg() {
    const barColor = 'rgba(255,255,255,0.22)';
    const widths = [220, 180, 224, 150, 200, 170];
    const rects = widths.map((w, i) => `<rect x="20" y="${24 + i * 44}" width="${w}" height="22" rx="11" fill="${barColor}"/>`).join('');
    return `<svg width="260" height="300" viewBox="0 0 260 300" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="4" width="252" height="292" rx="26" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.14)" stroke-width="3"/>
      ${rects}
    </svg>`;
  }

  // Auge, das ohne klare Rangfolge wild in alle Richtungen springt
  function scanEyeSvg() {
    const jump = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="rgba(255,255,255,0.35)" stroke-width="5" stroke-linecap="round"/>`;
    return `<svg width="260" height="300" viewBox="0 0 260 300" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="130" cy="150" rx="104" ry="60" fill="none" stroke="#EF4444" stroke-width="6"/>
      <circle cx="130" cy="150" r="30" fill="#EF4444"/>
      <circle cx="130" cy="150" r="12" fill="#14161A"/>
      ${jump(130, 50, 130, 20)}
      ${jump(60, 60, 38, 38)}
      ${jump(200, 60, 222, 38)}
      ${jump(60, 240, 38, 262)}
      ${jump(200, 240, 222, 262)}
      ${jump(130, 250, 130, 280)}
    </svg>`;
  }

  // Gestaltgesetz der Naehe: gruppierte Punkte vs. isolierter Einzelpunkt
  function proximitySvg() {
    const dot = (x, y, fill) => `<circle cx="${x}" cy="${y}" r="15" fill="${fill}"/>`;
    const cluster = [dot(72, 112, '#00C2B8'), dot(104, 112, '#00C2B8'), dot(72, 144, '#00C2B8'), dot(104, 144, '#00C2B8')].join('');
    return `<svg width="260" height="300" viewBox="0 0 260 300" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="4" width="252" height="292" rx="26" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.14)" stroke-width="3"/>
      <rect x="48" y="90" width="84" height="84" rx="20" fill="rgba(0,194,184,0.12)" stroke="#00C2B8" stroke-width="3"/>
      ${cluster}
      ${dot(210, 220, 'rgba(255,255,255,0.3)')}
    </svg>`;
  }

  // === SLIDE 1: HOOK ===
  const slide1 = slideBase([
    badge('WUSSTEST DU?'),
    headline('Wenn alles gleich aussieht, liest niemand mehr richtig', 42),
    subline('Warum deine Website-Texte Besucher verlieren, bevor sie überhaupt gelesen werden.'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '20px' } },
      svgImg(textWallSvg(), 260, 300),
      tagCard('OHNE HIERARCHIE', 'Jede Zeile gleich groß, gleich schwer, gleich wichtig — oder eben: gleich unwichtig.')),
    footer(),
  ]);

  // === SLIDE 2: DAS PROBLEM ===
  const slide2 = slideBase([
    badge('DAS PROBLEM'),
    headline('Besucher lesen nicht — sie scannen', 44),
    subline('Ohne klare optische Rangfolge weiß das Auge nicht, wo es zuerst hinschauen soll.'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '20px' } },
      svgImg(scanEyeSvg(), 260, 300)),
    keyLearning('Und deshalb braucht jede Seite eine klare Rangordnung.', true),
    footer(),
  ]);

  // === SLIDE 3: DAS PRINZIP ===
  const slide3 = slideBase([
    badge('DAS PRINZIP'),
    headline('Typografische Hierarchie lenkt den Blick', 40),
    subline('Größe, Gewicht, Farbe und Abstand signalisieren: Das ist wichtig — das ist Kontext.'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center' } },
      h('div', { style: { display: 'flex', flexDirection: 'column', gap: '20px', backgroundColor: C.cardBg, border: `1px solid ${C.cardBorder}`, borderRadius: '20px', padding: '36px' } },
        h('span', { style: { display: 'flex', fontSize: '48px', fontWeight: 800, fontFamily: 'Manrope', color: C.text, letterSpacing: '-1px' } }, 'Headline (H1)'),
        h('span', { style: { display: 'flex', fontSize: '32px', fontWeight: 700, fontFamily: 'Manrope', color: C.accent2 } }, 'Zwischenüberschrift (H2)'),
        h('span', { style: { display: 'flex', fontSize: '25px', fontWeight: 500, fontFamily: 'Inter', color: C.textSoft, lineHeight: '1.4' } }, 'Fließtext in normaler Größe und normalem Gewicht (Body)'))),
    keyLearning('Und deshalb ist Hierarchie keine Stilfrage, sondern eine Lesehilfe.'),
    footer(),
  ]);

  // === SLIDE 4: DIE PSYCHOLOGIE DAHINTER ===
  const slide4 = slideBase([
    badge('DIE PSYCHOLOGIE DAHINTER'),
    headline('Das Gehirn gruppiert automatisch, was nah beieinander steht', 36),
    subline('Gestaltpsychologie / Gesetz der Nähe (Max Wertheimer, 1923): Nah beieinander stehende Elemente wirken zusammengehörig.'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' } },
      svgImg(proximitySvg(), 260, 300)),
    keyLearning('Und deshalb wirkt Abstand selbst wie eine unsichtbare Überschrift.'),
    footer(),
  ]);

  // === SLIDE 5: DAS WERKZEUG (C.R.A.P.) ===
  const slide5 = slideBase([
    badge('DAS WERKZEUG'),
    headline('Contrast. Repetition. Alignment. Proximity.', 36),
    subline('Die vier Grundprinzipien aus Robin Williams\' Klassiker „The Non-Designer\'s Design Book" (C.R.A.P.).'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '12px' } },
      tagCard('KONTRAST', 'Unterschiede bewusst setzen, statt alles gleich aussehen zu lassen'),
      tagCard('WIEDERHOLUNG', 'Konsistente Muster schaffen Wiedererkennung'),
      tagCard('AUSRICHTUNG', 'Jedes Element hat eine sichtbare Verbindung zu den anderen'),
      tagCard('NÄHE', 'Zusammengehöriges nah beieinander platzieren')),
    keyLearning('Und deshalb reichen diese vier Hebel für fast jedes Layout-Problem.'),
    footer(),
  ]);

  // === SLIDE 6: HÄUFIGER FEHLER (FLACH VS. HIERARCHISCH) ===
  const slide6 = slideBase([
    badge('HÄUFIGER FEHLER'),
    headline('Ein Button, eine Headline, ein Ton — alles gleich wichtig?', 34),
    subline('Wenn jedes Element gleich laut schreit, hört man am Ende gar nichts mehr.'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '14px' } },
      h('div', { style: { display: 'flex', gap: '14px' } },
        h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', backgroundColor: C.cardBg, border: `1px solid ${C.red}`, borderRadius: '20px', padding: '26px', gap: '14px' } },
          h('span', { style: { display: 'flex', fontSize: '20px', fontWeight: 700, fontFamily: 'Manrope', letterSpacing: '2px', color: C.red } }, 'ALLES GLEICH GROSS'),
          h('span', { style: { display: 'flex', fontSize: '24px', fontWeight: 600, fontFamily: 'Inter', color: C.textSoft } }, 'Titel'),
          h('span', { style: { display: 'flex', fontSize: '24px', fontWeight: 600, fontFamily: 'Inter', color: C.textSoft } }, 'Text'),
          h('span', { style: { display: 'flex', fontSize: '24px', fontWeight: 600, fontFamily: 'Inter', color: C.textSoft } }, 'Button')),
        h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', backgroundColor: C.cardBg, border: `1px solid ${C.green}`, borderRadius: '20px', padding: '26px', gap: '10px' } },
          h('span', { style: { display: 'flex', fontSize: '20px', fontWeight: 700, fontFamily: 'Manrope', letterSpacing: '2px', color: C.green } }, 'KLARE RANGFOLGE'),
          h('span', { style: { display: 'flex', fontSize: '34px', fontWeight: 800, fontFamily: 'Manrope', color: C.text } }, 'Titel'),
          h('span', { style: { display: 'flex', fontSize: '21px', fontWeight: 500, fontFamily: 'Inter', color: C.textMuted } }, 'Text'),
          h('span', { style: { display: 'flex', fontSize: '24px', fontWeight: 700, fontFamily: 'Manrope', color: C.accent2 } }, 'Button')))),
    keyLearning('Und deshalb gilt: nicht alles kann Priorität Nummer eins sein.', true),
    footer(),
  ]);

  // === SLIDE 7: ZUM MITNEHMEN ===
  const slide7 = slideBase([
    badge('ZUM MITNEHMEN'),
    headline('3 Hebel für sofort bessere Hierarchie', 42),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '14px' } },
      learningCard('01', 'Größe & Gewicht klar abstufen', 33),
      learningCard('02', 'Eine Akzentfarbe gezielt einsetzen', 67),
      learningCard('03', 'Abstand nutzen, um zu gruppieren', 100)),
    footer(),
  ]);

  // === SLIDE 8: CTA ===
  const slide8 = slideBase([
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '36px' } },
      bdLogoImg(C.text, 96),
      h('span', { style: { display: 'flex', fontSize: '38px', fontWeight: 800, fontFamily: 'Manrope', color: C.text, textAlign: 'center', lineHeight: '1.3' } },
        'Deine Website-Texte verdienen eine klare Rangfolge'),
      h('span', { style: { display: 'flex', fontSize: '30px', fontWeight: 600, fontFamily: 'Inter', color: C.textSoft, textAlign: 'center', lineHeight: '1.4' } },
        'Speichere dir diesen Post oder folge @benarodigital für mehr Website-Wissen.')),
    footer(),
  ]);

  const slides = [slide1, slide2, slide3, slide4, slide5, slide6, slide7, slide8];
  const todayDir = process.argv[2] || '2026-11-30';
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
