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

  // Wir-Satz (durchgestrichen) -> Du-Satz (accent2) als ein Vergleichspaar
  function comparisonPair(wir, du) {
    return h('div', {
      style: {
        display: 'flex', flexDirection: 'column', gap: '12px', padding: '26px 30px',
        backgroundColor: C.cardBg, border: `1px solid ${C.cardBorder}`, borderRadius: '18px',
      }
    },
      h('span', {
        style: {
          display: 'flex', fontSize: '26px', fontFamily: 'Inter', fontWeight: 500,
          color: 'rgba(255,255,255,0.38)', textDecoration: 'line-through', lineHeight: '1.3',
        }
      }, wir),
      h('span', {
        style: {
          display: 'flex', fontSize: '28px', fontFamily: 'Inter', fontWeight: 600,
          color: C.accent2, lineHeight: '1.3',
        }
      }, du),
    );
  }

  // === SLIDES ===

  // Slide 1 — Hook
  const slide1 = slideRoot(
    badge('SCHREIB-FEHLER', C.text, C.cardBg),
    headline('Deine Website redet über sich selbst – nicht mit dir', 54),
    subline('Wer in Wir-Sätzen schreibt, zwingt Besucher:innen zur Übersetzungsarbeit – bevor sie überhaupt verstehen, was sie davon haben.'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' } },
      h('div', {
        style: {
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '26px',
          width: '100%', minHeight: '560px', padding: '50px',
          borderRadius: '28px', border: `1px solid ${C.cardBorder}`, backgroundColor: 'rgba(255,255,255,0.03)',
        }
      },
        h('span', {
          style: {
            display: 'flex', fontSize: '38px', fontFamily: 'Manrope', fontWeight: 700, color: C.textMuted,
            textDecoration: 'line-through', textAlign: 'center', lineHeight: '1.3',
          }
        }, '„Wir bieten innovative Lösungen für Ihr Unternehmen.“'),
        h('div', { style: { display: 'flex', padding: '14px 28px', borderRadius: '12px', backgroundColor: 'rgba(239,68,68,0.12)' } },
          h('span', { style: { display: 'flex', fontSize: '24px', fontFamily: 'Inter', fontWeight: 600, color: C.red } }, 'spricht nicht zu dir'),
        ),
      ),
    ),
    footer(),
  );

  // Slide 2 — Wir-Sprech erkennen
  const slide2 = slideRoot(
    badge('WIR-SPRECH', C.text, C.cardBg),
    headline('Diese Sätze kennst du von fast jeder Website', 52),
    subline('Drei typische Formulierungen, die über das Unternehmen sprechen – nicht über deinen Nutzen.'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '18px' } },
      h('div', { style: { display: 'flex', alignItems: 'center', gap: '16px', padding: '22px 30px', backgroundColor: C.cardBg, border: `1px solid ${C.cardBorder}`, borderRadius: '16px' } },
        h('span', { style: { display: 'flex', fontSize: '28px', fontFamily: 'Inter', fontWeight: 500, color: 'rgba(255,255,255,0.4)', textDecoration: 'line-through' } }, '„Wir bieten innovative Lösungen.“'),
      ),
      h('div', { style: { display: 'flex', alignItems: 'center', gap: '16px', padding: '22px 30px', backgroundColor: C.cardBg, border: `1px solid ${C.cardBorder}`, borderRadius: '16px' } },
        h('span', { style: { display: 'flex', fontSize: '28px', fontFamily: 'Inter', fontWeight: 500, color: 'rgba(255,255,255,0.4)', textDecoration: 'line-through' } }, '„Unsere Expertise seit 15 Jahren.“'),
      ),
      h('div', { style: { display: 'flex', alignItems: 'center', gap: '16px', padding: '22px 30px', backgroundColor: C.cardBg, border: `1px solid ${C.cardBorder}`, borderRadius: '16px' } },
        h('span', { style: { display: 'flex', fontSize: '28px', fontFamily: 'Inter', fontWeight: 500, color: 'rgba(255,255,255,0.4)', textDecoration: 'line-through' } }, '„Wir legen großen Wert auf Qualität.“'),
      ),
    ),
    keyLearning('Jeder dieser Sätze beschreibt das Unternehmen – keiner sagt dir, was dein Besuch bringt.', true),
    footer(),
  );

  // Slide 3 — Das Prinzip
  const slide3 = slideRoot(
    badge('DAS PRINZIP', C.accent2, 'rgba(0,194,184,0.12)'),
    headline('Nutzerzentrierte Sprache verkürzt den Weg zum Verständnis', 46),
    subline('Etabliertes UX-Writing-Prinzip, u. a. vertreten von der Nielsen Norman Group und den offiziellen Plain-Language-Richtlinien (plainlanguage.gov).'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'row', alignItems: 'center', gap: '18px' } },
      card('WIR-SPRECH', '„Wir bieten innovative Lösungen für Ihr Unternehmen.“', C.textMuted, 540),
      card('DU-SPRACHE', '„Du bekommst eine Lösung, die zu deinem Unternehmen passt.“', C.accent2, 540),
    ),
    footer(),
  );

  // Slide 4 — Drei Beispielpaare
  const slide4 = slideRoot(
    badge('3 BEISPIELE', C.text, C.cardBg),
    headline('Dieselbe Aussage – einmal umgeschrieben', 50),
    subline('Oben durchgestrichen: Wir-Sprech. Darunter: dieselbe Aussage in Du-Sprache.'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '16px' } },
      comparisonPair('„Wir bieten innovative Lösungen.“', 'Du bekommst eine Lösung, die zu dir passt.'),
      comparisonPair('„Unsere Expertise seit 15 Jahren.“', 'Du profitierst von 15 Jahren Erfahrung.'),
      comparisonPair('„Wir legen großen Wert auf Qualität.“', 'Du bekommst ein Ergebnis, auf das du dich verlassen kannst.'),
    ),
    footer(),
  );

  // Slide 5 — Warum es wirkt
  const slide5 = slideRoot(
    badge('WARUM ES WIRKT', C.accent2, 'rgba(0,194,184,0.12)'),
    headline('Du-Sprache spart dem Gehirn einen Schritt', 50),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'row', alignItems: 'center', gap: '18px' } },
      card('WIR-SATZ', 'Du musst selbst übersetzen, ob das für dich relevant ist.', C.textMuted, 560),
      card('DU-SATZ', 'Die Relevanz für dich ist sofort erkennbar – ohne Umweg.', C.accent2, 560),
    ),
    keyLearning('Kein Stil-Detail, sondern ein etabliertes UX-Writing-Prinzip – u. a. von der Nielsen Norman Group und plainlanguage.gov.'),
    footer(),
  );

  // Slide 6 — Auch bei Buttons & Headlines
  const slide6 = slideRoot(
    badge('AUCH BEI MICROCOPY', C.text, C.cardBg),
    headline('Der Unterschied zeigt sich schon im kleinsten Text', 46),
    subline('Button-Texte und Zwischenüberschriften verraten die Perspektive genauso wie ganze Absätze.'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '16px' } },
      comparisonPair('„Unser Angebot entdecken“', 'Entdecke dein Angebot.'),
      comparisonPair('„Wir sind die richtige Wahl.“', 'Du triffst die richtige Wahl.'),
    ),
    footer(),
  );

  // Slide 7 — Checkliste
  const slide7 = slideRoot(
    badge('DIE CHECKLISTE', C.text, C.cardBg),
    headline('So findest du Wir-Sätze auf deiner Website', 48),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '18px' } },
      numberedCard('01', 'Button-Texte prüfen: Steht da "unser Angebot" oder "dein Vorteil"?', C.accent2),
      numberedCard('02', 'Startseiten-Headline prüfen: Beginnt sie mit Wir oder mit Du?', C.accent2),
      numberedCard('03', 'Ersten Absatz prüfen: Geht es zuerst um das Unternehmen oder um deinen Nutzen?', C.accent2),
    ),
    keyLearning('Drei Stellen reichen für eine erste Einschätzung – Startseite, Leistungsseite, Kontaktseite.'),
    footer(),
  );

  // Slide 8 — CTA
  const slide8 = slideRoot(
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '36px', textAlign: 'center' } },
      bdLogoImg(C.text, 96),
      h('span', {
        style: {
          display: 'flex', fontSize: '44px', fontFamily: 'Manrope', fontWeight: 800, color: C.text,
          lineHeight: '1.22', letterSpacing: '-1px', textAlign: 'center',
        }
      }, 'Spricht deine Website mit dir – oder nur über sich selbst?'),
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

  const outDir = path.join(__dirname, 'output', 'carousel_2026-12-20', 'slides');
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
