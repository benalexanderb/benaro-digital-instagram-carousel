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

  function footer(active = false) {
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
    badge('PSYCHOLOGIE', C.text, C.cardBg),
    headline('Eine durchgestrichene Zahl verändert deinen Preis'),
    subline('Nicht der Rabatt entscheidet — sondern was Besucher zuerst sehen.'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' } },
      h('div', {
        style: {
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '20px',
          width: '100%', minHeight: '620px',
          borderRadius: '28px', border: `1px solid ${C.cardBorder}`, backgroundColor: 'rgba(255,255,255,0.03)',
        }
      },
        h('span', { style: { display: 'flex', fontSize: '44px', fontFamily: 'Manrope', fontWeight: 700, color: C.textMuted, textDecoration: 'line-through' } }, '199 €'),
        h('span', { style: { display: 'flex', fontSize: '110px', fontFamily: 'Manrope', fontWeight: 800, color: C.accent2 } }, '149 €'),
        h('div', { style: { display: 'flex', padding: '14px 28px', borderRadius: '12px', backgroundColor: 'rgba(0,194,184,0.14)' } },
          h('span', { style: { display: 'flex', fontSize: '24px', fontFamily: 'Inter', fontWeight: 600, color: C.accent2 } }, 'gefühlt günstig'),
        ),
      ),
    ),
    footer(),
  );

  // Slide 2 — Der Effekt
  const slide2 = slideRoot(
    badge('DER EFFEKT', C.accent2, 'rgba(0,194,184,0.12)'),
    headline('Die erste Zahl wird zum Maßstab', 56),
    subline('Ankereffekt (Tversky & Kahneman, 1974): Der erste Bezugspunkt prägt jede folgende Einschätzung.'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'row', alignItems: 'center', gap: '18px' } },
      card('OHNE ANKER', '"149 €" steht allein im Raum — teuer oder günstig lässt sich kaum einschätzen.', C.textMuted, 560),
      card('MIT ANKER', '"199 € 149 €" liefert sofort einen Vergleich — der Preis wirkt kleiner.', C.accent2, 560),
    ),
    footer(),
  );

  // Slide 3 — Das Problem
  const slide3 = slideRoot(
    badge('DAS PROBLEM', C.text, 'rgba(239,68,68,0.12)'),
    headline('Ohne Anker bewertet niemand objektiv', 54),
    subline('Das Gehirn braucht einen Vergleichswert — sonst fehlt der Maßstab komplett.'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center' } },
      h('div', {
        style: {
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '20px',
          width: '100%', minHeight: '560px', padding: '40px',
          borderRadius: '22px', border: `2px dashed ${C.red}`, backgroundColor: 'rgba(239,68,68,0.08)',
        }
      },
        h('span', { style: { display: 'flex', fontSize: '94px', fontFamily: 'Manrope', fontWeight: 800, color: C.text } }, '149 €'),
        h('span', { style: { display: 'flex', fontSize: '27px', fontFamily: 'Inter', fontWeight: 600, color: C.red } }, 'teuer? günstig? — unklar'),
      ),
    ),
    keyLearning('Jeder Preis ohne Bezugspunkt wird isoliert und damit unsicher bewertet.', true),
    footer(),
  );

  // Slide 4 — Erwartung vs. Realität
  const slide4 = slideRoot(
    badge('ERWARTUNG VS. REALITÄT', C.text, C.cardBg),
    headline('Zählt nur der tatsächliche Wert?', 56),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'row', alignItems: 'center', gap: '18px' } },
      card('ERWARTUNG', 'Kund:innen bewerten Preise rein objektiv nach dem Wert des Angebots.', C.textMuted, 600),
      card('REALITÄT', 'Der zuerst gesehene Bezugspunkt prägt die Wahrnehmung — unabhängig vom tatsächlichen Wert.', C.accent2, 600),
    ),
    keyLearning('Tversky & Kahneman: Menschen urteilen relativ zu einem Anker, nicht absolut.'),
    footer(),
  );

  // Slide 5 — Das Prinzip
  const slide5 = slideRoot(
    badge('DAS PRINZIP', C.accent2, 'rgba(0,194,184,0.12)'),
    headline('Der Anker steht immer vor dem Preis', 56),
    subline('Reihenfolge entscheidet — der Vergleichswert muss zuerst erscheinen.'),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '22px' } },
      h('div', {
        style: {
          display: 'flex', flex: '1', alignItems: 'center', justifyContent: 'center', padding: '30px', minHeight: '220px',
          borderRadius: '20px', border: `1px solid ${C.cardBorder}`, backgroundColor: 'rgba(255,255,255,0.03)',
        }
      }, h('span', { style: { display: 'flex', fontSize: '30px', fontFamily: 'Manrope', fontWeight: 700, color: C.textSoft, letterSpacing: '1px', textAlign: 'center' } }, 'ANKER (Listenpreis, Jahrespreis, UVP)')),
      h('div', { style: { display: 'flex', justifyContent: 'center' } },
        h('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'center' } },
          h('div', { style: { display: 'flex', width: '5px', height: '32px', backgroundColor: C.accent2 } }),
          h('div', { style: { display: 'flex', width: '0px', height: '0px', borderLeft: '13px solid transparent', borderRight: '13px solid transparent', borderTop: `15px solid ${C.accent2}` } }),
        ),
      ),
      h('div', {
        style: {
          display: 'flex', flex: '1', alignItems: 'center', justifyContent: 'center', padding: '34px', minHeight: '220px',
          borderRadius: '20px', border: `1px solid ${C.accent2}`, backgroundColor: 'rgba(0,194,184,0.08)',
        }
      }, h('span', { style: { display: 'flex', fontSize: '32px', fontFamily: 'Manrope', fontWeight: 800, color: C.text, letterSpacing: '1px', textAlign: 'center' } }, 'WAHRGENOMMENER WERT DES ANGEBOTS')),
    ),
    keyLearning('Zeigst du den Anker erst nach dem Preis, verpufft der Effekt fast vollständig.'),
    footer(),
  );

  // Slide 6 — So setzt du es um
  const slide6 = slideRoot(
    badge('SO SETZT DU ES UM', C.text, C.cardBg),
    headline('In 3 Schritten zum fairen Preisanker', 54),
    h('div', { style: { display: 'flex', flex: '1', flexDirection: 'column', justifyContent: 'center', gap: '18px' } },
      numberedCard('01', 'Echten Vergleichswert zeigen: Listenpreis, Jahres- statt Monatspreis', C.accent2),
      numberedCard('02', 'Anker immer vor dem eigentlichen Preis platzieren', C.accent2),
      numberedCard('03', 'Nur reale, belegbare Anker verwenden — keine erfundenen Mondpreise', C.accent2),
    ),
    keyLearning('In Deutschland muss ein Streichpreis laut § 11 PAngV der niedrigste Preis der letzten 30 Tage sein.', true),
    footer(),
  );

  // Slide 7 — Takeaways
  const learnings = [
    { num: '01', text: 'Preise wirken nie absolut, nur relativ zum ersten Bezugspunkt.' },
    { num: '02', text: 'Der Anker muss vor dem Preis erscheinen, nicht danach.' },
    { num: '03', text: 'Nur echte Anker schaffen Vertrauen — erfundene zerstören es.' },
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
          display: 'flex', fontSize: '48px', fontFamily: 'Manrope', fontWeight: 800, color: C.text,
          lineHeight: '1.2', letterSpacing: '-1px', textAlign: 'center',
        }
      }, 'Welchen Anker zeigt deine Preisseite gerade?'),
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
