const fs = require('fs');
const path = require('path');

async function main() {
  const satori = (await import('satori')).default || require('satori');
  const { Resvg } = require('@resvg/resvg-js');

  const manropeDir = path.join(__dirname, 'node_modules/@fontsource/manrope/files');
  const interDir = path.join(__dirname, 'node_modules/@fontsource/inter/files');
  const fonts = [
    ...[600, 700, 800].flatMap(w => [
      { name: 'Manrope', weight: w, style: 'normal', data: fs.readFileSync(`${manropeDir}/manrope-latin-${w}-normal.woff`) },
      { name: 'Manrope', weight: w, style: 'normal', data: fs.readFileSync(`${manropeDir}/manrope-latin-ext-${w}-normal.woff`) },
    ]),
    ...[400, 500, 600, 700].flatMap(w => [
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
    type, props: { ...props, children: ch.length === 1 ? ch[0] : ch.length === 0 ? undefined : ch }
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

  // === REUSABLE COMPONENTS ===
  function badge(text, color = C.text, bgColor = C.cardBg) {
    return h('div', { style: { display: 'flex', marginBottom: '24px' } },
      h('span', {
        style: {
          display: 'flex', fontSize: '24px', fontFamily: 'Manrope', fontWeight: 700, letterSpacing: '3px',
          color, backgroundColor: bgColor, padding: '12px 24px', borderRadius: '12px',
          border: `1px solid ${C.cardBorder}`,
        }
      }, text),
    );
  }

  function headline(text, size = 60) {
    return h('span', {
      style: {
        display: 'flex', fontSize: `${size}px`, fontFamily: 'Manrope', fontWeight: 800,
        color: C.text, lineHeight: '1.12', letterSpacing: '-1.5px', marginBottom: '14px',
      }
    }, text);
  }

  function subline(text) {
    return h('span', {
      style: {
        display: 'flex', fontSize: '30px', fontFamily: 'Inter', fontWeight: 500,
        color: C.textSoft, lineHeight: '1.45', marginBottom: '8px',
      }
    }, text);
  }

  function keyLearning(text, danger = false) {
    return h('div', {
      style: {
        display: 'flex', alignItems: 'center', gap: '18px',
        backgroundColor: C.cardBg, border: `1px solid ${C.cardBorder}`,
        borderRadius: '18px', padding: '26px 30px', marginTop: 'auto',
      }
    },
      h('div', { style: { display: 'flex', width: '6px', minHeight: '44px', backgroundColor: danger ? C.red : C.accent2, borderRadius: '3px' } }),
      h('span', { style: { display: 'flex', fontSize: '28px', fontFamily: 'Inter', fontWeight: 600, color: C.text, lineHeight: '1.4' } }, text),
    );
  }

  function footer() {
    return h('div', { style: { display: 'flex', alignItems: 'center', gap: '12px', marginTop: '28px' } },
      bdLogoImg('rgba(255,255,255,0.55)', 34),
      h('span', { style: { display: 'flex', fontSize: '24px', fontFamily: 'Inter', fontWeight: 500, color: C.textMuted } }, '@benarodigital'),
    );
  }

  function slideRoot(...children) {
    return h('div', {
      style: {
        display: 'flex', flexDirection: 'column', width: W, height: H, padding: '70px',
        backgroundColor: C.bg, fontFamily: 'Inter',
      }
    }, ...children);
  }

  function card(title, text, accentColor, minHeight) {
    return h('div', {
      style: {
        display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', backgroundColor: C.cardBg,
        border: `1px solid ${C.cardBorder}`, borderRadius: '20px', padding: '36px', gap: '18px',
        ...(minHeight ? { minHeight: `${minHeight}px` } : {}),
      }
    },
      h('span', { style: { display: 'flex', fontSize: '22px', fontFamily: 'Manrope', fontWeight: 700, letterSpacing: '2px', color: accentColor } }, title),
      h('div', { style: { display: 'flex', width: '100%', height: '3px', backgroundColor: C.cardBorder, borderRadius: '2px' } }),
      h('span', { style: { display: 'flex', fontSize: '29px', fontFamily: 'Inter', fontWeight: 500, color: C.textSoft, lineHeight: '1.42' } }, text),
    );
  }

  function numberedCard(num, text, color) {
    return h('div', {
      style: {
        display: 'flex', alignItems: 'center', gap: '22px', padding: '26px 30px',
        backgroundColor: C.cardBg, border: `1px solid ${C.cardBorder}`, borderRadius: '18px',
      }
    },
      h('span', { style: { display: 'flex', fontSize: '42px', fontFamily: 'Manrope', fontWeight: 800, color, minWidth: '64px' } }, num),
      h('span', { style: { display: 'flex', fontSize: '27px', fontFamily: 'Inter', fontWeight: 600, color: C.text, lineHeight: '1.35' } }, text),
    );
  }

  // === SLIDES ===

  // Slide 1 — Hook
  const slide1 = slideRoot(
    badge('VERTRAUEN', C.text, C.cardBg),
    headline('"Toller Service!" überzeugt niemanden mehr'),
    subline('Vage Lobeshymnen wirken beim Scrollen austauschbar — und werden einfach überlesen.'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' } },
      h('div', {
        style: {
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '26px',
          width: '100%', minHeight: '620px', padding: '50px',
          borderRadius: '28px', border: `1px solid ${C.cardBorder}`, backgroundColor: 'rgba(255,255,255,0.03)',
        }
      },
        h('span', {
          style: {
            display: 'flex', fontSize: '40px', fontFamily: 'Manrope', fontWeight: 700, color: C.textMuted,
            textDecoration: 'line-through', textAlign: 'center', lineHeight: '1.3',
          }
        }, '„Mega Team, top Ergebnis!“'),
        h('div', { style: { display: 'flex', padding: '14px 28px', borderRadius: '12px', backgroundColor: 'rgba(239,68,68,0.12)' } },
          h('span', { style: { display: 'flex', fontSize: '24px', fontFamily: 'Inter', fontWeight: 600, color: C.red } }, 'nicht nachprüfbar'),
        ),
      ),
    ),
    footer(),
  );

  // Slide 2 — Die Forschung
  const slide2 = slideRoot(
    badge('DIE FORSCHUNG', C.accent2, 'rgba(0,194,184,0.12)'),
    headline('Nur konkrete Argumente überzeugen nachhaltig', 54),
    subline('Elaboration Likelihood Model (Petty & Cacioppo, 1986): Starke, spezifische Argumente wirken stärker als vage.'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'row', alignItems: 'center', gap: '18px' } },
      card('VAGE AUSSAGE', '„Mega Team, würde ich immer wieder buchen“ — nicht prüfbar, wird beim Scrollen überlesen.', C.textMuted, 580),
      card('KONKRETE AUSSAGE', '„Nach dem neuen Kontaktformular kamen spürbar mehr Anfragen rein“ — nachvollziehbar und einordenbar.', C.accent2, 580),
    ),
    footer(),
  );

  // Slide 3 — Das Problem
  const slide3 = slideRoot(
    badge('DAS PROBLEM', C.text, 'rgba(239,68,68,0.12)'),
    headline('Vage Aussagen bleiben einfach unbemerkt', 54),
    subline('Ohne Namen, Kontext oder nachvollziehbares Ergebnis wirkt jedes Lob austauschbar.'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '18px' } },
      h('div', { style: { display: 'flex', alignItems: 'center', gap: '16px', padding: '22px 30px', backgroundColor: C.cardBg, border: `1px solid ${C.cardBorder}`, borderRadius: '16px' } },
        h('span', { style: { display: 'flex', fontSize: '30px', fontFamily: 'Inter', fontWeight: 500, color: 'rgba(255,255,255,0.35)', textDecoration: 'line-through' } }, '„Top Qualität!“'),
      ),
      h('div', { style: { display: 'flex', alignItems: 'center', gap: '16px', padding: '22px 30px', backgroundColor: C.cardBg, border: `1px solid ${C.cardBorder}`, borderRadius: '16px' } },
        h('span', { style: { display: 'flex', fontSize: '30px', fontFamily: 'Inter', fontWeight: 500, color: 'rgba(255,255,255,0.35)', textDecoration: 'line-through' } }, '„Sehr empfehlenswert!“'),
      ),
      h('div', { style: { display: 'flex', alignItems: 'center', gap: '16px', padding: '22px 30px', backgroundColor: C.cardBg, border: `1px solid ${C.cardBorder}`, borderRadius: '16px' } },
        h('span', { style: { display: 'flex', fontSize: '30px', fontFamily: 'Inter', fontWeight: 500, color: 'rgba(255,255,255,0.35)', textDecoration: 'line-through' } }, '„Rundum zufrieden!“'),
      ),
    ),
    keyLearning('Je allgemeiner ein Testimonial formuliert ist, desto schneller wird es weitergescrollt.', true),
    footer(),
  );

  // Slide 4 — Erwartung vs. Realität
  const slide4 = slideRoot(
    badge('ERWARTUNG VS. REALITÄT', C.text, C.cardBg),
    headline('Reicht ein guter Sternedurchschnitt als Beweis?', 52),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'row', alignItems: 'center', gap: '18px' } },
      card('ERWARTUNG', 'Jedes positive Zitat wirkt automatisch überzeugend — egal wie konkret es formuliert ist.', C.textMuted, 600),
      card('REALITÄT', 'Nur eine Aussage, die sich gedanklich durchdenken und einordnen lässt, verändert die Wahrnehmung nachhaltig.', C.accent2, 600),
    ),
    keyLearning('Petty & Cacioppo: Unter hoher gedanklicher Beteiligung überzeugen starke, konkrete Argumente — schwache fallen durch.'),
    footer(),
  );

  // Slide 5 — Die Lösung
  const slide5 = slideRoot(
    badge('DIE LÖSUNG', C.accent2, 'rgba(0,194,184,0.12)'),
    headline('Die Case Study schlägt das Testimonial', 54),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'row', alignItems: 'center', gap: '18px' } },
      card('TESTIMONIAL', 'Ein Satz, kein Name, kein Kontext — wirkt wie Eigenlob in anderen Worten.', C.textMuted, 580),
      card('CASE STUDY', 'Ausgangslage, Maßnahme und nachvollziehbares Ergebnis — mit echtem Namen und echter Situation.', C.accent2, 580),
    ),
    keyLearning('Eine Case Study gibt dem Gehirn etwas zum Durchdenken — ein Testimonial nicht.'),
    footer(),
  );

  // Slide 6 — So setzt du es um
  const slide6 = slideRoot(
    badge('SO SETZT DU ES UM', C.text, C.cardBg),
    headline('In 3 Schritten zur überzeugenden Case Study', 50),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '18px' } },
      numberedCard('01', 'Echten Namen und echte Branche nennen statt anonymes Zitat', C.accent2),
      numberedCard('02', 'Konkrete Ausgangslage und Maßnahme beschreiben, nicht nur das Ergebnis', C.accent2),
      numberedCard('03', 'Nur reale, belegbare Ergebnisse zeigen — keine erfundenen Zahlen', C.accent2),
    ),
    keyLearning('Ohne nachprüfbare Details bleibt auch die schönste Case Study nur ein weiteres Testimonial.', true),
    footer(),
  );

  // Slide 7 — Takeaways
  const learnings = [
    { num: '01', text: 'Vage Lobeshymnen wirken austauschbar und werden überlesen.' },
    { num: '02', text: 'Konkrete, nachvollziehbare Aussagen überzeugen nachhaltiger.' },
    { num: '03', text: 'Eine Case Study mit Namen, Kontext und echtem Ergebnis schlägt jedes Testimonial.' },
  ];
  const slide7 = slideRoot(
    badge('DIE TAKEAWAYS', C.text, C.cardBg),
    headline('Was du mitnehmen solltest', 58),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '16px' } },
      ...learnings.map(l =>
        h('div', { style: { display: 'flex', flexDirection: 'column', gap: '12px', padding: '26px 30px', backgroundColor: C.cardBg, border: `1px solid ${C.cardBorder}`, borderRadius: '18px' } },
          h('div', { style: { display: 'flex', alignItems: 'center', gap: '20px' } },
            h('span', { style: { display: 'flex', fontSize: '38px', fontFamily: 'Manrope', fontWeight: 800, color: C.green, minWidth: '60px' } }, l.num),
            h('span', { style: { display: 'flex', fontSize: '27px', fontFamily: 'Inter', fontWeight: 600, color: C.text, lineHeight: '1.32' } }, l.text),
          ),
          h('div', { style: { display: 'flex', height: '6px', backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: '3px', overflow: 'hidden' } },
            h('div', { style: { display: 'flex', width: '100%', height: '6px', backgroundColor: C.green, borderRadius: '3px' } }),
          ),
        )
      ),
    ),
    footer(),
  );

  // Slide 8 — CTA
  const slide8 = slideRoot(
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '36px', textAlign: 'center' } },
      bdLogoImg(C.text, 96),
      h('span', {
        style: {
          display: 'flex', fontSize: '46px', fontFamily: 'Manrope', fontWeight: 800, color: C.text,
          lineHeight: '1.22', letterSpacing: '-1px', textAlign: 'center',
        }
      }, 'Erzählt deine Website schon echte Geschichten statt leerer Lobeshymnen?'),
      h('span', {
        style: {
          display: 'flex', fontSize: '30px', fontFamily: 'Inter', fontWeight: 500, color: C.textSoft,
          lineHeight: '1.5', textAlign: 'center',
        }
      }, 'Folge @benarodigital für mehr Website-Wissen, das wirkt.'),
    ),
    footer(),
  );

  const slides = [slide1, slide2, slide3, slide4, slide5, slide6, slide7, slide8];

  const outDir = path.join(__dirname, 'output', `carousel_${new Date().toISOString().slice(0, 10)}`, 'slides');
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

main().catch(e => { console.error(e); process.exit(1); });
