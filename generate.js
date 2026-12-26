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
  const jamSvg = `<svg viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg">
    <circle cx="110" cy="110" r="98" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="3"/>
    <circle cx="110" cy="110" r="98" fill="none" stroke="#EF4444" stroke-width="7" stroke-dasharray="20 596" stroke-linecap="round" transform="rotate(-90 110 110)"/>
    <circle cx="110" cy="110" r="98" fill="none" stroke="#10B981" stroke-width="7" stroke-dasharray="184 596" stroke-dashoffset="-20" stroke-linecap="round" transform="rotate(-90 110 110)"/>
    <circle cx="110" cy="12" r="9" fill="#EF4444"/>
  </svg>`;

  const slide1 = slideRoot(
    badge('PSYCHOLOGIE'),
    headline('Mehr Auswahl verkauft nicht mehr. Sie verkauft weniger.'),
    subline('Warum zu viele Optionen Besucher eher abschrecken als überzeugen.'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' } },
      h('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '30px' } },
        svgImg(jamSvg, 300, 300),
        h('div', { style: { display: 'flex', gap: '36px' } },
          h('div', { style: { display: 'flex', alignItems: 'center', gap: '10px' } },
            h('div', { style: { display: 'flex', width: '16px', height: '16px', borderRadius: '8px', backgroundColor: C.green } }),
            h('span', { style: { display: 'flex', fontFamily: 'Inter', fontSize: '24px', fontWeight: 600, color: C.textSoft } }, '6 Optionen'),
          ),
          h('div', { style: { display: 'flex', alignItems: 'center', gap: '10px' } },
            h('div', { style: { display: 'flex', width: '16px', height: '16px', borderRadius: '8px', backgroundColor: C.red } }),
            h('span', { style: { display: 'flex', fontFamily: 'Inter', fontSize: '24px', fontWeight: 600, color: C.textSoft } }, '24 Optionen'),
          ),
        ),
      ),
    ),
    keyLearning('Das "Paradox of Choice": zu viel Auswahl kostet dich Kunden.'),
    footer(),
  );

  // === SLIDE 2: DAS EXPERIMENT ===
  const slide2 = slideRoot(
    badge('DAS EXPERIMENT'),
    headline('Der Marmeladen-Versuch, der die Marketingwelt überraschte.', 50),
    subline('Iyengar & Lepper, Columbia University, veröffentlicht im Journal of Personality and Social Psychology, 2000.'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center' } },
      h('div', { style: { display: 'flex', gap: '18px' } },
        h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', backgroundColor: C.cardBg, border: `1px solid ${C.cardBorder}`, borderRadius: '20px', padding: '30px', gap: '12px' } },
          h('span', { style: { display: 'flex', fontFamily: 'Manrope', fontSize: '20px', fontWeight: 700, letterSpacing: '2px', color: C.textMuted } }, 'GROSSE AUSWAHL'),
          h('span', { style: { display: 'flex', fontFamily: 'Manrope', fontSize: '72px', fontWeight: 800, color: C.text } }, '24'),
          h('span', { style: { display: 'flex', fontFamily: 'Inter', fontSize: '22px', fontWeight: 500, color: C.textSoft, lineHeight: '1.4' } }, 'Marmeladensorten am Verkostungsstand'),
          h('div', { style: { display: 'flex', width: '100%', height: '10px', backgroundColor: 'rgba(239,68,68,0.15)', borderRadius: '5px' } },
            h('div', { style: { display: 'flex', width: '3%', height: '10px', backgroundColor: C.red, borderRadius: '5px' } }),
          ),
          h('span', { style: { display: 'flex', fontFamily: 'Manrope', fontSize: '24px', fontWeight: 700, color: C.red } }, '3% kauften'),
        ),
        h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', backgroundColor: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)', borderRadius: '20px', padding: '30px', gap: '12px' } },
          h('span', { style: { display: 'flex', fontFamily: 'Manrope', fontSize: '20px', fontWeight: 700, letterSpacing: '2px', color: C.textMuted } }, 'KLEINE AUSWAHL'),
          h('span', { style: { display: 'flex', fontFamily: 'Manrope', fontSize: '72px', fontWeight: 800, color: C.text } }, '6'),
          h('span', { style: { display: 'flex', fontFamily: 'Inter', fontSize: '22px', fontWeight: 500, color: C.textSoft, lineHeight: '1.4' } }, 'Marmeladensorten am Verkostungsstand'),
          h('div', { style: { display: 'flex', width: '100%', height: '10px', backgroundColor: 'rgba(16,185,129,0.15)', borderRadius: '5px' } },
            h('div', { style: { display: 'flex', width: '30%', height: '10px', backgroundColor: C.green, borderRadius: '5px' } }),
          ),
          h('span', { style: { display: 'flex', fontFamily: 'Manrope', fontSize: '24px', fontWeight: 700, color: C.green } }, '30% kauften'),
        ),
      ),
    ),
    keyLearning('Weniger Auswahl führte zu einer deutlich höheren Kaufquote.'),
    footer(),
  );

  // === SLIDE 3: ERWARTUNG VS REALITÄT ===
  const slide3 = slideRoot(
    badge('DIE FALLE'),
    headline('Mehr Optionen fühlen sich richtig an.', 54),
    subline('Aber das Gehirn deiner Besucher sieht das ganz anders.'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '18px' } },
      h('div', { style: { display: 'flex', flexDirection: 'column', backgroundColor: C.cardBg, border: `1px solid ${C.cardBorder}`, borderRadius: '20px', padding: '28px', gap: '10px' } },
        h('span', { style: { display: 'flex', fontFamily: 'Manrope', fontSize: '20px', fontWeight: 700, letterSpacing: '2px', color: C.textMuted } }, 'ERWARTUNG'),
        h('div', { style: { display: 'flex', width: '100%', height: '4px', backgroundColor: C.cardBorder, borderRadius: '2px' } }),
        h('span', { style: { display: 'flex', fontFamily: 'Inter', fontSize: '27px', fontWeight: 600, color: C.textSoft, lineHeight: '1.4' } }, '10 Preispläne, 15 Features, 20 Menüpunkte: mehr Auswahl bedeutet mehr Umsatz.'),
      ),
      h('div', { style: { display: 'flex', flexDirection: 'column', backgroundColor: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.25)', borderRadius: '20px', padding: '28px', gap: '10px' } },
        h('span', { style: { display: 'flex', fontFamily: 'Manrope', fontSize: '20px', fontWeight: 700, letterSpacing: '2px', color: C.red } }, 'REALITÄT'),
        h('div', { style: { display: 'flex', width: '100%', height: '4px', backgroundColor: 'rgba(239,68,68,0.25)', borderRadius: '2px' } }),
        h('span', { style: { display: 'flex', fontFamily: 'Inter', fontSize: '27px', fontWeight: 600, color: C.text, lineHeight: '1.4' } }, 'Besucher zögern, vergleichen zu lange und verlassen die Seite ohne Entscheidung.'),
      ),
    ),
    keyLearning('Jede zusätzliche Option ist eine zusätzliche Entscheidung.', true),
    footer(),
  );

  // === SLIDE 4: DAS PRINZIP (Batterie-Metapher) ===
  const batterySvg = `<svg viewBox="0 0 420 260" xmlns="http://www.w3.org/2000/svg">
    <rect x="30" y="60" width="300" height="140" rx="20" fill="none" stroke="rgba(255,255,255,0.25)" stroke-width="6"/>
    <rect x="336" y="105" width="22" height="50" rx="8" fill="rgba(255,255,255,0.25)"/>
    <rect x="42" y="72" width="81" height="116" rx="8" fill="#EF4444"/>
    <circle cx="80" cy="18" r="14" fill="rgba(255,255,255,0.08)"/>
    <circle cx="150" cy="10" r="14" fill="rgba(255,255,255,0.08)"/>
    <circle cx="220" cy="18" r="14" fill="rgba(255,255,255,0.08)"/>
    <circle cx="290" cy="10" r="14" fill="rgba(255,255,255,0.08)"/>
    <path d="M80 32 L75 70" stroke="rgba(239,68,68,0.5)" stroke-width="3" stroke-dasharray="4 6"/>
    <path d="M150 24 L135 70" stroke="rgba(239,68,68,0.5)" stroke-width="3" stroke-dasharray="4 6"/>
    <path d="M220 32 L200 70" stroke="rgba(239,68,68,0.5)" stroke-width="3" stroke-dasharray="4 6"/>
    <path d="M290 24 L260 70" stroke="rgba(239,68,68,0.5)" stroke-width="3" stroke-dasharray="4 6"/>
  </svg>`;

  const slide4 = slideRoot(
    badge('DAS PRINZIP'),
    headline('Jede Option kostet mentale Energie.', 54),
    subline('Cognitive Load: Je mehr Reize gleichzeitig, desto schwerer die Entscheidung.'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '24px' } },
      svgImg(batterySvg, 500, 310),
      h('span', { style: { display: 'flex', fontFamily: 'Inter', fontSize: '24px', fontWeight: 600, color: C.textMuted } }, 'Jede zusätzliche Option entlädt die Entscheidungskapazität'),
    ),
    keyLearning('Das Arbeitsgedächtnis kann nur wenige Informationseinheiten gleichzeitig verarbeiten.'),
    footer(),
  );

  // === SLIDE 5: AUF DER WEBSITE ===
  function exampleCard(title, desc) {
    return h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', backgroundColor: C.cardBg, border: `1px solid ${C.cardBorder}`, borderRadius: '20px', padding: '26px', gap: '10px' } },
      h('div', { style: { display: 'flex', width: '46px', height: '46px', borderRadius: '13px', backgroundColor: 'rgba(41,82,255,0.18)', alignItems: 'center', justifyContent: 'center' } },
        h('div', { style: { display: 'flex', width: '16px', height: '16px', borderRadius: '5px', backgroundColor: C.accent } }),
      ),
      h('span', { style: { display: 'flex', fontFamily: 'Manrope', fontSize: '25px', fontWeight: 700, color: C.text, lineHeight: '1.3' } }, title),
      h('span', { style: { display: 'flex', fontFamily: 'Inter', fontSize: '21px', fontWeight: 500, color: C.textMuted, lineHeight: '1.4' } }, desc),
    );
  }

  const slide5 = slideRoot(
    badge('AUF DEINER WEBSITE'),
    headline('Wo zu viel Auswahl Kunden kostet.', 52),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '18px', marginTop: '10px' } },
      h('div', { style: { display: 'flex', gap: '18px' } },
        exampleCard('Preis-Tabelle', '8 Tarife statt 3 verwirren mehr, als sie überzeugen.'),
        exampleCard('Hauptnavigation', 'Zu viele Menüpunkte verzögern die Orientierung.'),
      ),
      h('div', { style: { display: 'flex', gap: '18px' } },
        exampleCard('Formulare', 'Jedes zusätzliche Feld erhöht die Abbruchquote.'),
        exampleCard('Produktseiten', 'Zu viele Varianten verzögern die Kaufentscheidung.'),
      ),
    ),
    keyLearning('Das Muster zieht sich durch jeden Touchpoint einer Website.'),
    footer(),
  );

  // === SLIDE 6: DIE METHODE ===
  function stepCard(num, text) {
    return h('div', { style: { display: 'flex', alignItems: 'center', gap: '20px', backgroundColor: C.cardBg, border: `1px solid ${C.cardBorder}`, borderRadius: '18px', padding: '24px 28px' } },
      h('span', { style: { display: 'flex', fontFamily: 'Manrope', fontSize: '36px', fontWeight: 800, color: C.accent2, minWidth: '56px' } }, num),
      h('span', { style: { display: 'flex', fontFamily: 'Inter', fontSize: '26px', fontWeight: 600, color: C.text, lineHeight: '1.3' } }, text),
    );
  }

  const slide6 = slideRoot(
    badge('DIE METHODE'),
    headline('Kuratieren statt alles zeigen.', 54),
    subline('Weniger, klar priorisierte Optionen statt vollständiger Auswahl.'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '16px' } },
      stepCard('01', '3 statt 10 Preispläne - einen davon klar empfehlen'),
      stepCard('02', 'Ein primärer CTA pro Screen statt mehrerer gleichwertiger Buttons'),
      stepCard('03', 'Details per Klick nachliefern statt alles auf einmal zu zeigen'),
    ),
    keyLearning('Weniger Auswahl senkt den Entscheidungsdruck - und erhöht die Abschlussrate.'),
    footer(),
  );

  // === SLIDE 7: TAKEAWAYS ===
  function learningCard(num, text, pct) {
    return h('div', { style: { display: 'flex', flexDirection: 'column', gap: '12px', padding: '24px 28px', backgroundColor: C.cardBg, border: `1px solid ${C.cardBorder}`, borderRadius: '18px' } },
      h('div', { style: { display: 'flex', alignItems: 'center', gap: '18px' } },
        h('span', { style: { display: 'flex', fontFamily: 'Manrope', fontSize: '34px', fontWeight: 800, color: pct === 100 ? C.green : C.text, minWidth: '54px' } }, num),
        h('span', { style: { display: 'flex', fontFamily: 'Inter', fontSize: '24px', fontWeight: 600, color: C.text, lineHeight: '1.35' } }, text),
      ),
      h('div', { style: { display: 'flex', height: '6px', backgroundColor: C.cardBorder, borderRadius: '3px' } },
        h('div', { style: { display: 'flex', width: `${pct}%`, height: '6px', backgroundColor: pct === 100 ? C.green : C.accent2, borderRadius: '3px' } }),
      ),
    );
  }

  const slide7 = slideRoot(
    badge('ZUSAMMENGEFASST'),
    headline('Die 4 Learnings', 56),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '16px', marginTop: '8px' } },
      learningCard('01', 'Mehr Optionen wirken attraktiv, überfordern aber beim Entscheiden', 25),
      learningCard('02', 'Das Marmeladen-Experiment zeigt: weniger Auswahl verkauft mehr', 50),
      learningCard('03', 'Jede Option erhöht die kognitive Last deiner Besucher', 75),
      learningCard('04', 'Kuratiere deine Auswahl: 3 klare Optionen statt 10 beliebiger', 100),
    ),
    footer(),
  );

  // === SLIDE 8: CTA ===
  const slide8 = slideRoot(
    h('div', { style: { display: 'flex', flexDirection: 'column', flex: '1', justifyContent: 'center', alignItems: 'center', gap: '36px', textAlign: 'center' } },
      bdLogoImg(C.text, 100),
      h('span', { style: { display: 'flex', fontFamily: 'Manrope', fontSize: '48px', fontWeight: 800, color: C.text, lineHeight: '1.25', textAlign: 'center' } },
        'Wie viele Optionen gibst du deinen Besuchern wirklich?'),
      h('span', { style: { display: 'flex', fontFamily: 'Inter', fontSize: '28px', fontWeight: 500, color: C.textSoft, lineHeight: '1.5', textAlign: 'center' } },
        'Speichern nicht vergessen. Folge @benarodigital für mehr Website-Wissen.'),
    ),
    footer(),
  );

  const slides = [slide1, slide2, slide3, slide4, slide5, slide6, slide7, slide8];

  const outDir = path.join(__dirname, `output/carousel_${process.env.CAROUSEL_DATE}/slides`);
  fs.mkdirSync(outDir, { recursive: true });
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
