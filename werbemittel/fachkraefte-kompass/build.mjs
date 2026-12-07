/* =====================================================================
   CREATIVE-GENERATOR · Absender FACHKRÄFTE KOMPASS
   Stelle: Anlagenmechaniker SHK (m/w/d) · Neckarsulm
   ---------------------------------------------------------------------
   Die Anzeigen laufen im Namen von Fachkräfte Kompass – kein Logo und
   kein Name des Arbeitgebers. Bildmaterial: helle Baustellen- und
   Technikfotos aus ../../bilder/ (ohne Firmenaufdrucke ausgewählt).

   Design 1:1 wie die übrigen Fachkräfte-Kompass-Creatives:
     - Nachtblau #0F1B2D, Blau #2B59C3, Hellblau #7FA2F0, Grün #5BD69A
     - Plus Jakarta Sans, Headline 800
     - Original-Logo (logo-fachkraefte-kompass.svg, einfarbig)
     - Bahn-Kreise, Foto mit versetzter Kontur, Karte „Neuer Treffer“,
       weiße Info-Karte, Eyebrow-Pill, Haken-Fakten
   Neu für diese Kampagne: runder Störer „4-Tage-Woche“ auf jedem Motiv.

     node werbemittel/fachkraefte-kompass/build.mjs           alles rendern
     node werbemittel/fachkraefte-kompass/build.mjs --check   + Safe-Zone-Vorschau
                                                              in .check/ (nicht im Repo)
   ===================================================================== */

import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { readFileSync, existsSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const HERE  = dirname(fileURLToPath(import.meta.url));
const ROOT  = join(HERE, '..', '..');
const META  = join(HERE, '..', 'meta');
const FB    = join(HERE, '..', 'facebook');
const TMP   = join(HERE, '.render.html');
const CHECK = process.argv.includes('--check');
const CHECK_DIR = join(HERE, '.check');

/* ---------- Marke ---------- */
const FK = {
  nacht: '#0F1B2D', nacht2: '#18273F', blau: '#2B59C3', blauDunkel: '#23488F',
  hellblau: '#7FA2F0', hellblauTxt: '#A9C0F6', blauHell: '#C9D8FA',
  text2: '#4A5568', gruen: '#5BD69A', weiss: '#FFFFFF'
};
const FONT = `@font-face{font-family:'Plus Jakarta Sans';font-weight:400 800;font-display:block;src:url(data:font/woff2;base64,${readFileSync(join(HERE, 'fonts', 'plus-jakarta-sans-var.woff2')).toString('base64')}) format('woff2')}`;
const LOGO_SVG = readFileSync(join(HERE, 'logo-fachkraefte-kompass.svg'), 'utf8').replace(/<!--.*?-->\s*/s, '').replace('<svg ', '<svg class="logo" ');
const LOGO_RATIO = 9674 / 990;

function bild(name){
  if (!existsSync(join(ROOT, 'bilder', name))) throw new Error(`Bild fehlt: ${name}`);
  return '../../bilder/' + encodeURIComponent(name);
}

/* ---------- Icons ---------- */
const ICON = {
  uhr:    '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  schild: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  haus:   '<path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
  sonne:  '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>',
  team:   '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  auto:   '<path d="M14 16H9m10 0h3v-3.15a1 1 0 0 0-.84-.99L16 11l-2.7-3.6a1 1 0 0 0-.8-.4H5.24a2 2 0 0 0-1.8 1.1l-.8 1.63A6 6 0 0 0 2 12.42V16h2"/><circle cx="6.5" cy="16.5" r="2.5"/><circle cx="16.5" cy="16.5" r="2.5"/>',
  haken:  '<path d="M20 6 9 17l-5-5"/>',
  pfeil:  '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>'
};
const svg = (name, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${ICON[name]}</svg>`;
const HAKEN_KREIS = `<svg class="hk" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m8 12 3 3 5-6"/></svg>`;
const BAHNEN = `<svg class="bahnen" viewBox="0 0 800 800" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="400" cy="400" r="170"/><circle cx="400" cy="400" r="270"/><circle cx="400" cy="400" r="375"/></g><circle class="p" cx="591" cy="209" r="10"/><circle cx="139" cy="470" r="6" fill="currentColor"/></svg>
<svg class="bahnen2" viewBox="0 0 800 800" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="400" cy="400" r="270"/><circle cx="400" cy="400" r="375"/></g></svg>`;

/* ---------- Motive ----------
   Jede Headline beginnt mit der Stelle; die Botschaft steht darunter groß.
   Der Störer „4-Tage-Woche“ sitzt auf jedem Foto. */
const JOB  = 'Anlagenmechaniker SHK <span class="mwd">(m/w/d)</span>';
const MATCH = ['Neuer Treffer', 'Anlagenmechaniker SHK · Neckarsulm'];
const MOTIVE = [
  {
    datei: '01-4-tage-woche', theme: 'nacht',
    foto: 'Heizungswartung_slider.jpg', pos: { '4x5': '62% 40%', '9x16': '74% 40%' },
    karte: { icon: 'uhr', titel: 'Sehr flexible Arbeitszeiten', text: 'Work-Life-Balance, wie du willst' },
    eyebrow: 'Familienbetrieb · Neckarsulm',
    head: '4 Tage arbeiten.<br><span class="hl">3 Tage frei.</span>',
    sub: 'Jede Woche ein langes Wochenende – und trotzdem ein sicherer Job im Handwerk.',
    fakten: ['6 Wochen Urlaub', 'Firmenwagen', 'Lohn immer sicher']
  },
  {
    datei: '02-geld-kommt-immer', theme: 'blau',
    foto: 'Halter_GmbH_WP1.jpg', pos: { '4x5': '50% 42%', '9x16': '55% 50%' },
    karte: { icon: 'schild', titel: 'Lohn immer sicher', text: 'in Höhen und Tiefen' },
    eyebrow: 'Familienbetrieb · Neckarsulm',
    head: 'Dein Lohn kommt.<br><span class="hl">Immer.</span>',
    sub: 'Volle Auftragsbücher oder ruhige Wochen – auf dein Geld ist Verlass.',
    fakten: ['4-Tage-Woche', 'Job bis zur Rente', 'Familiäres Team']
  },
  {
    datei: '03-bis-zur-rente', theme: 'nacht',
    foto: 'Thermische_Solaranlage_Halter_GmbH.jpg', pos: { '4x5': '50% 50%', '9x16': '40% 50%' },
    karte: { icon: 'haus', titel: 'Familienbetrieb seit 1930', text: 'Hier wird langfristig gedacht' },
    eyebrow: 'Sicherer Arbeitsplatz · Neckarsulm',
    head: 'Ein Job, in dem du<br><span class="hl">bis zur Rente bleibst.</span>',
    sub: 'Wer passt, bleibt – mit 4-Tage-Woche und einem Lohn, der immer kommt.',
    fakten: ['4-Tage-Woche', 'Fair aufgeteilt', '6 Wochen Urlaub']
  },
  {
    datei: '04-arbeitszeiten-wie-du-willst', theme: 'blau',
    foto: 'Badgestaltung_Neubau_EFH_Heilbronn_01.jpg', pos: { '4x5': '50% 58%', '9x16': '55% 55%' },
    karte: { icon: 'sonne', titel: '6 Wochen Urlaub', text: 'plus Urlaubs- &amp; Weihnachtsgeld' },
    eyebrow: 'Familienbetrieb · Neckarsulm',
    head: 'Arbeitszeiten,<br><span class="hl">wie du willst.</span>',
    sub: 'Sehr flexible Arbeitszeiten plus 4-Tage-Woche – Work-Life-Balance, die wirklich ankommt.',
    fakten: ['Lohn immer sicher', 'Firmenwagen', 'Familiäres Team']
  },
  {
    datei: '05-fair-und-familiaer', theme: 'nacht', hell: 1.08,
    foto: 'Verlegung_von_Lueftungsleitungen.jpg', pos: { '4x5': '50% 62%', '9x16': '22% 60%' },
    karte: { icon: 'team', titel: 'Echter Arbeitsgeist', text: 'Ein Team wie eine Familie' },
    eyebrow: 'Familienbetrieb seit 1930 · Neckarsulm',
    head: 'Fair verteilt.<br><span class="hl">Familiär.</span>',
    sub: 'Die Arbeit wird fair aufgeteilt, der Zusammenhalt stimmt – auf der Baustelle und danach.',
    fakten: ['4-Tage-Woche', 'Flexible Zeiten', 'Lohn immer sicher']
  },
  {
    datei: '06-alle-benefits', theme: 'blau',
    foto: 'Halter_GmbH_WP3.jpg', pos: { '4x5': '50% 40%', '9x16': '50% 45%' },
    karte: { icon: 'auto', titel: 'Firmenwagen &amp; Handy', text: 'für deine Einsätze beim Kunden' },
    eyebrow: 'Familienbetrieb · Neckarsulm',
    head: '<span class="hl">Das bekommst du:</span>',
    liste: [
      '4-Tage-Woche',
      'Flexible Arbeitszeiten',
      'Lohn immer sicher',
      'Job bis zur Rente',
      'Fair &amp; familiär',
      '6 Wochen Urlaub'
    ]
  }
];

/* ---------- Formate ----------
   9:16: oben 250 px / unten 330 px überdecken Stories/Reels – dort nur
   Fläche und Bahn-Kreise, kein Text. In Reels liegt das Overlay (Profil,
   Caption, Button) zusätzlich ab ca. y 1250: Stelle, Headline und Störer
   enden darüber, darunter nur Fakten und CTA. */
const FORMATE = {
  '4x5':  { w:1080, h:1350, suffix:'4x5_1080x1350',  padTop:58,  padBottom:62,  padX:64, logoH:40, headPx:80, subPx:29, faktPx:25, ctaPx:30, listePx:27, gap:30, karteTitel:24, stoerer:224, foto:{ ziel:44, min:300, max:600 } },
  '9x16': { w:1080, h:1920, suffix:'9x16_1080x1920', padTop:250, padBottom:330, padX:64, logoH:42, headPx:80, subPx:31, faktPx:26, ctaPx:32, listePx:29, gap:36, karteTitel:25, stoerer:236, foto:{ ziel:52, min:380, max:760 }, reels:1250 }
};

/* ---------- Template ---------- */
function creativeHtml(m, fk, f, headPx){
  const blau = m.theme === 'blau';
  const T = blau
    ? { bg: FK.blau, hl: FK.nacht, sub: '#E4EBFB', eyebrowTxt: FK.weiss, eyebrowBg: 'rgba(15,27,45,.22)', eyebrowRand: 'rgba(255,255,255,.35)', punkt: FK.weiss,
        bahnen: 'rgba(255,255,255,.18)', bahnPunkt: FK.weiss, ctaBg: FK.weiss, ctaTxt: FK.blau, kontur: FK.weiss, faktIcon: FK.weiss, job: FK.weiss, mwd: FK.blauHell }
    : { bg: FK.nacht, hl: FK.hellblau, sub: '#D3DBE8', eyebrowTxt: FK.hellblauTxt, eyebrowBg: 'rgba(127,162,240,.12)', eyebrowRand: 'rgba(127,162,240,.3)', punkt: FK.hellblau,
        bahnen: 'rgba(127,162,240,.22)', bahnPunkt: FK.hellblau, ctaBg: FK.hellblau, ctaTxt: FK.nacht, kontur: FK.hellblau, faktIcon: FK.hellblau, job: FK.weiss, mwd: FK.hellblauTxt };
  const S = f.stoerer;

  const karte  = `<div class="karte"><span class="k-icon">${svg(m.karte.icon)}</span><span class="k-text"><strong>${m.karte.titel}</strong><span>${m.karte.text}</span></span></div>`;
  const fakten = m.fakten ? `<div class="fakten">${m.fakten.map(x => `<span>${HAKEN_KREIS}${x}</span>`).join('')}</div>` : '';
  const liste  = m.liste ? `<ol class="liste">${m.liste.map(x => `<li><span class="nr">${svg('haken')}</span><span>${x}</span></li>`).join('')}</ol>` : '';
  /* Begriffe mit Bindestrich nicht umbrechen */
  const sub    = m.sub ? `<p class="sub">${m.sub.replace(/(4-Tage-Woche|Work-Life-Balance)/g, '<span class="nw">$1</span>')}</p>` : '';
  const stoerer = `<div class="stoerer"><b>4-Tage-<br>Woche</b><small>3 Tage frei</small></div>`;

  return `<!doctype html><html lang="de"><head><meta charset="utf-8"><style>
${FONT}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:${f.w}px;height:${f.h}px}
body{font-family:'Plus Jakarta Sans',sans-serif;color:${FK.weiss};background:${T.bg};position:relative;overflow:hidden}
.bahnen{position:absolute;width:${Math.round(f.w*1.3)}px;height:${Math.round(f.w*1.3)}px;right:-${Math.round(f.w*.55)}px;top:${f.padTop - Math.round(f.w*.38)}px;color:${T.bahnen};opacity:.7;z-index:0}
.bahnen .p{fill:${T.bahnPunkt}}
.bahnen2{position:absolute;width:${Math.round(f.w*1.1)}px;height:${Math.round(f.w*1.1)}px;left:-${Math.round(f.w*.72)}px;bottom:-${Math.round(f.w*.62)}px;color:${T.bahnen};z-index:0;opacity:.5}
.frame{position:absolute;inset:${f.padTop}px ${f.padX}px ${f.padBottom}px;display:flex;flex-direction:column;z-index:2}
.logo{height:${f.logoH}px;width:${Math.round(f.logoH*LOGO_RATIO)}px;align-self:flex-start;color:${FK.weiss};display:block;flex:0 0 auto}

.foto-wrap{position:relative;margin-top:${f.gap}px;margin-right:22px;height:420px;flex:0 0 auto}
.foto-wrap::before{content:"";position:absolute;inset:22px -22px -22px 22px;border-radius:28px;border:3px solid ${T.kontur};opacity:.5}
.foto{position:absolute;inset:0;border-radius:28px;overflow:hidden;
  background:url('${bild(m.foto)}') ${m.pos[fk]}/cover no-repeat;box-shadow:0 40px 80px -40px rgba(0,0,0,.7);
  filter:brightness(${m.hell || 1.05}) saturate(1.1) contrast(1.04)}
.match{position:absolute;z-index:3;right:-34px;top:28px;display:flex;gap:14px;align-items:center;background:${FK.nacht};color:${FK.weiss};
  border:1.5px solid rgba(127,162,240,.5);padding:15px 22px 15px 18px;border-radius:18px;font-weight:700;font-size:${Math.round(f.karteTitel*.92)}px;
  box-shadow:0 24px 50px -20px rgba(0,0,0,.7);line-height:1.25}
.match small{display:block;font-size:${Math.round(f.karteTitel*.62)}px;letter-spacing:.1em;text-transform:uppercase;color:${FK.hellblauTxt};font-weight:800}
.punkt{width:14px;height:14px;border-radius:50%;background:${FK.gruen};box-shadow:0 0 0 7px rgba(91,214,154,.2);flex:none}
.karte{position:absolute;z-index:3;left:-30px;bottom:30px;display:flex;gap:16px;align-items:center;background:#fff;color:${FK.nacht};
  padding:16px 24px 16px 16px;border-radius:18px;box-shadow:0 24px 50px -20px rgba(0,0,0,.6)}
.k-icon{flex:none;display:grid;place-items:center;width:58px;height:58px;border-radius:14px;background:${FK.blau};color:#fff}
.k-icon svg{width:29px;height:29px}
.k-text{display:flex;flex-direction:column;line-height:1.25}
.k-text strong{font-size:${f.karteTitel}px;font-weight:800}
.k-text span{font-size:${Math.round(f.karteTitel*.76)}px;color:${FK.text2};font-weight:500}

/* Störer 4-Tage-Woche */
.stoerer{position:absolute;z-index:4;right:-50px;bottom:-${Math.round(S*.3)}px;width:${S}px;height:${S}px;border-radius:50%;
  background:${FK.gruen};color:${FK.nacht};display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;
  transform:rotate(-9deg);box-shadow:0 0 0 9px rgba(91,214,154,.28),0 28px 56px -20px rgba(0,0,0,.65)}
.stoerer b{font-weight:800;font-size:${Math.round(S*.19)}px;line-height:.98;letter-spacing:-.04em}
.stoerer small{margin-top:${Math.round(S*.04)}px;font-weight:800;font-size:${Math.round(S*.092)}px;letter-spacing:.02em;
  background:${FK.nacht};color:${FK.gruen};padding:${Math.round(S*.022)}px ${Math.round(S*.06)}px;border-radius:999px}

.text{margin-top:${f.gap + 22}px;display:flex;flex-direction:column;align-items:flex-start;max-width:${f.w - 2*f.padX - Math.round(S*.62)}px}
.eyebrow{display:inline-flex;align-items:center;gap:12px;font-weight:800;font-size:${Math.round(f.subPx*.66)}px;letter-spacing:.1em;text-transform:uppercase;
  color:${T.eyebrowTxt};background:${T.eyebrowBg};border:1.5px solid ${T.eyebrowRand};padding:10px 20px 10px 16px;border-radius:999px;margin-bottom:${Math.round(f.gap*.6)}px}
.eyebrow::before{content:"";width:10px;height:10px;border-radius:50%;background:${T.punkt}}
.job{font-weight:800;font-size:${Math.round(f.headPx*.6)}px;line-height:1.08;letter-spacing:-.03em;color:${T.job};margin-bottom:${Math.round(f.gap*.3)}px;white-space:nowrap}
.job .mwd{font-size:.62em;font-weight:700;letter-spacing:-.01em;color:${T.mwd}}
h1{font-weight:800;font-size:${headPx}px;line-height:1.02;letter-spacing:-.035em;color:${FK.weiss}}
h1 .hl{color:${T.hl}}
.nw{white-space:nowrap}
.sub{margin-top:${Math.round(f.gap*.6)}px;font-weight:500;font-size:${f.subPx}px;line-height:1.4;color:${T.sub}}
.fakten{display:flex;flex-wrap:wrap;gap:12px 28px;margin-top:${Math.round(f.gap*.7)}px;font-weight:600;font-size:${f.faktPx}px;color:${blau ? FK.weiss : '#C9D3E3'}}
.fakten span{display:inline-flex;align-items:center;gap:10px;white-space:nowrap}
.hk{width:${f.faktPx+6}px;height:${f.faktPx+6}px;color:${T.faktIcon};flex:none}
.liste{list-style:none;margin-top:${Math.round(f.gap*.6)}px;display:grid;grid-template-columns:1fr 1fr;gap:2px 8px;padding:12px 6px;border-radius:20px;
  background:${blau ? 'rgba(15,27,45,.22)' : 'rgba(127,162,240,.08)'};border:1.5px solid ${blau ? 'rgba(255,255,255,.28)' : 'rgba(127,162,240,.22)'};width:${f.w - 2*f.padX}px}
.liste li{display:grid;grid-template-columns:${f.listePx+14}px minmax(0,1fr);gap:14px;align-items:center;padding:9px 16px;font-weight:700;font-size:${f.listePx}px;line-height:1.25}
.liste li:first-child span:last-child{color:${FK.weiss};font-weight:800}
.nr{display:grid;place-items:center;width:${f.listePx+14}px;height:${f.listePx+14}px;border-radius:50%;background:#fff;color:${FK.blau}}
.nr svg{width:${Math.round(f.listePx*.75)}px;height:${Math.round(f.listePx*.75)}px;stroke-width:3}

.fuss{margin-top:auto;display:flex;align-items:center;gap:26px}
.cta{display:inline-flex;align-items:center;gap:16px;background:${T.ctaBg};color:${T.ctaTxt};font-weight:800;font-size:${f.ctaPx}px;letter-spacing:-.01em;
  padding:26px 38px;border-radius:18px;box-shadow:0 18px 40px -16px ${blau ? 'rgba(0,0,0,.45)' : 'rgba(127,162,240,.55)'}}
.cta svg{width:${f.ctaPx+2}px;height:${f.ctaPx+2}px;stroke-width:2.6}
.notiz{display:inline-flex;align-items:center;gap:10px;font-weight:600;font-size:${f.faktPx}px;color:${blau ? FK.weiss : '#C9D3E3'}}
</style></head><body>
${BAHNEN}
<div class="frame">${LOGO_SVG}
  <div class="foto-wrap"><div class="foto"></div><div class="match"><span class="punkt"></span><span><small>${MATCH[0]}</small>${MATCH[1]}</span></div>${karte}${stoerer}</div>
  <div class="text"><div class="eyebrow">${m.eyebrow}</div><div class="job">${JOB}</div><h1>${m.head}</h1>${sub}${liste}${fakten}</div>
  <div class="fuss"><div class="cta">In 60 Sek. bewerben${svg('pfeil')}</div><div class="notiz">${HAKEN_KREIS}Ohne Lebenslauf</div></div>
</div>
</body></html>`;
}

/* ---------- Facebook-Seite ---------- */
function fbBasis(w, h, extraCss){
  return `<!doctype html><html lang="de"><head><meta charset="utf-8"><style>
${FONT}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:${w}px;height:${h}px}
body{font-family:'Plus Jakarta Sans',sans-serif;color:#fff;background:${FK.nacht};position:relative;overflow:hidden}
.logo{display:block;color:#fff}
${extraCss}
</style></head><body>`;
}

/* Profilbild: Original-Wortmarke unverändert, mittig – passt in den runden Beschnitt. */
function profilHtml(){
  const w = 860;
  return fbBasis(1080, 1080, `
.bahnen{position:absolute;width:1500px;height:1500px;left:-210px;top:-210px;color:rgba(127,162,240,.16)}
.bahnen .p{fill:${FK.hellblau}}
.logo{position:absolute;width:${w}px;height:${Math.round(w/LOGO_RATIO)}px;left:${(1080-w)/2}px;top:${Math.round((1080 - w/LOGO_RATIO)/2)}px}`)
  + `<svg class="bahnen" viewBox="0 0 800 800" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.2"><circle cx="400" cy="400" r="170"/><circle cx="400" cy="400" r="270"/></g></svg>`
  + LOGO_SVG + `</body></html>`;
}

/* Titelbild 1640×856: Logo + Claim in der Safe Zone (x 274–1366, y 120–736), unten rechts frei. */
function titelHtml(){
  const lw = 520;
  return fbBasis(1640, 856, `
.bahnen{position:absolute;width:1300px;height:1300px;right:-430px;top:-520px;color:rgba(127,162,240,.22)}
.bahnen .p{fill:${FK.hellblau}}
.bahnen2{position:absolute;width:900px;height:900px;left:-520px;bottom:-560px;color:rgba(127,162,240,.18)}
.links{position:absolute;left:300px;top:222px;width:560px}
.logo{width:${lw}px;height:${Math.round(lw/LOGO_RATIO)}px}
.claim{margin-top:34px;font-weight:800;font-size:66px;line-height:1.02;letter-spacing:-.035em}
.claim span{color:${FK.hellblau}}
.zeile{margin-top:30px;display:inline-flex;align-items:center;gap:12px;font-weight:800;font-size:19px;letter-spacing:.1em;text-transform:uppercase;
  color:${FK.hellblauTxt};background:rgba(127,162,240,.12);border:1.5px solid rgba(127,162,240,.3);padding:10px 20px 10px 16px;border-radius:999px}
.zeile::before{content:"";width:10px;height:10px;border-radius:50%;background:${FK.hellblau}}
.foto-wrap{position:absolute;left:900px;top:180px;width:400px;height:380px}
.foto-wrap::before{content:"";position:absolute;inset:18px -18px -18px 18px;border-radius:26px;border:3px solid ${FK.hellblau};opacity:.5}
.foto{position:absolute;inset:0;border-radius:26px;background:url('${bild('Heizungswartung_slider.jpg')}') 72% 40%/cover no-repeat;
  filter:brightness(1.05) saturate(1.1) contrast(1.04);box-shadow:0 40px 80px -40px rgba(0,0,0,.8)}
.match{position:absolute;left:-110px;bottom:30px;display:flex;gap:12px;align-items:center;background:${FK.nacht};border:1.5px solid rgba(127,162,240,.5);
  padding:13px 20px 13px 16px;border-radius:16px;font-weight:700;font-size:21px;line-height:1.25;box-shadow:0 24px 50px -20px rgba(0,0,0,.7)}
.match small{display:block;font-size:14px;letter-spacing:.1em;text-transform:uppercase;color:${FK.hellblauTxt};font-weight:800}
.punkt{width:13px;height:13px;border-radius:50%;background:${FK.gruen};box-shadow:0 0 0 6px rgba(91,214,154,.2);flex:none}
.stoerer{position:absolute;right:-40px;top:-44px;width:150px;height:150px;border-radius:50%;background:${FK.gruen};color:${FK.nacht};
  display:flex;align-items:center;justify-content:center;text-align:center;transform:rotate(-9deg);font-weight:800;font-size:30px;line-height:.98;letter-spacing:-.04em;
  box-shadow:0 0 0 7px rgba(91,214,154,.28),0 24px 50px -20px rgba(0,0,0,.6)}`)
  + BAHNEN.replace('class="bahnen2"', 'class="bahnen2"')
  + `<div class="links">${LOGO_SVG}<div class="claim">Dein nächster Job.<br><span>In deiner Nähe.</span></div><div class="zeile">der-fachkraefte-kompass.com</div></div>
<div class="foto-wrap"><div class="foto"></div><div class="match"><span class="punkt"></span><span><small>Neuer Treffer</small>Anlagenmechaniker SHK<br>Neckarsulm</span></div><div class="stoerer">4-Tage-<br>Woche</div></div>
</body></html>`;
}

/* ---------- Rendern ---------- */
const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 1 });
if (CHECK) mkdirSync(CHECK_DIR, { recursive: true });
let fehler = 0;

async function laden(html, w, h){
  if (html.includes('undefined')) throw new Error('"undefined" im HTML');
  writeFileSync(TMP, html);
  await page.setViewportSize({ width: w, height: h });
  await page.goto('file://' + TMP);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(120);
}

for (const m of MOTIVE) for (const [fk, f] of Object.entries(FORMATE)) {
  const name = `${m.datei}_${f.suffix}.png`;
  let r, headPx = f.headPx;
  /* Headline so groß wie möglich: verkleinern, bis Text + CTA sauber passen. */
  for (;;) {
    await laden(creativeHtml(m, fk, f, headPx), f.w, f.h);
    /* Foto füllt den freien Platz zwischen Text und CTA. */
    await page.evaluate(({ ziel, min, max, reelsGrenze }) => {
      const wrap = document.querySelector('.foto-wrap'), fb = document.querySelector('.frame').getBoundingClientRect();
      const t = document.querySelector('.text').getBoundingClientRect(), fu = document.querySelector('.fuss').getBoundingClientRect();
      const frei = (fu.top - t.bottom) + Math.min(0, fb.bottom - fu.bottom);
      wrap.style.height = Math.max(min, Math.min(max, wrap.getBoundingClientRect().height + frei - ziel)) + 'px';
      /* Reels: Overlay ab ca. y 1250 – Stelle, Headline und Störer bleiben darüber. */
      if (reelsGrenze) {
        const h1 = document.querySelector('h1').getBoundingClientRect();
        if (h1.bottom > reelsGrenze) wrap.style.height = Math.max(min, wrap.getBoundingClientRect().height - (h1.bottom - reelsGrenze)) + 'px';
      }
    }, { ...f.foto, reelsGrenze: f.reels || 0 });
    r = await page.evaluate(() => {
      const fb = document.querySelector('.frame').getBoundingClientRect();
      const t = document.querySelector('.text').getBoundingClientRect(), fu = document.querySelector('.fuss').getBoundingClientRect();
      const st = document.querySelector('.stoerer').getBoundingClientRect();
      const textEl = [...document.querySelectorAll('.text h1, .text .job, .text .sub, .text .fakten, .text .eyebrow')];
      const stoererUeber = textEl.some(e => { const b = e.getBoundingClientRect(); return b.right > st.left + 8 && b.top < st.bottom - 8 && b.bottom > st.top; });
      const breit = [...document.querySelectorAll('.text *, .fuss *')].filter(e => !e.closest('svg')).some(e => e.getBoundingClientRect().right > innerWidth - 40);
      const raus = [...document.querySelectorAll('.match, .karte, .stoerer')].some(e => { const b = e.getBoundingClientRect(); return b.left < 0 || b.right > innerWidth; });
      return { h1unten: Math.round(document.querySelector('h1').getBoundingClientRect().bottom), ueberlauf: Math.round(fu.bottom - fb.bottom), luecke: Math.round(fu.top - t.bottom), breit, raus, stoererUeber,
               font: document.fonts.check('800 20px "Plus Jakarta Sans"'), foto: Math.round(document.querySelector('.foto-wrap').getBoundingClientRect().height) };
    });
    const reelsZuTief = f.reels && r.h1unten > f.reels;
    if ((r.ueberlauf > 0 || r.luecke < 30 || r.breit || reelsZuTief) && headPx > 56) { headPx -= 3; continue; }
    if (reelsZuTief) { console.error(`✗ ${name}: Headline endet bei y ${r.h1unten} (Reels-Overlay ab ${f.reels})`); fehler++; }
    break;
  }
  if (r.ueberlauf > 0 || r.luecke < 30 || r.breit || r.raus || r.stoererUeber || !r.font) {
    console.error(`✗ ${name}: Überlauf ${r.ueberlauf}px · Text→CTA ${r.luecke}px · zu breit ${r.breit} · Karte raus ${r.raus} · Störer überdeckt Text ${r.stoererUeber} · Schrift ${r.font}`); fehler++;
  }
  await page.screenshot({ path: join(META, name) });
  console.log(`✓ meta/${name}  Headline ${headPx}px · Foto ${r.foto}px`);
  if (CHECK && fk === '9x16') {
    await page.evaluate(() => {
      const z = css => { const d = document.createElement('div'); d.style.cssText = 'position:absolute;left:0;right:0;z-index:99;background:rgba(255,0,0,.28);' + css; document.body.appendChild(d); };
      z('top:0;height:250px'); z('bottom:0;height:330px');
    });
    await page.screenshot({ path: join(CHECK_DIR, name) });
  }
}

/* Profilbild */
await laden(profilHtml(), 1080, 1080);
{
  const ok = await page.evaluate(() => { const b = document.querySelector('.logo').getBoundingClientRect(); const r = 540;
    return [[b.left, b.top], [b.right, b.top], [b.left, b.bottom], [b.right, b.bottom]].every(([x, y]) => Math.hypot(x - 540, y - 540) < r - 40); });
  if (!ok) { console.error('✗ Profilbild: Logo ragt aus dem runden Beschnitt'); fehler++; }
  await page.screenshot({ path: join(FB, 'profilbild_1080x1080.png') });
  console.log('✓ facebook/profilbild_1080x1080.png');
}

/* Titelbild */
await laden(titelHtml(), 1640, 856);
{
  const r = await page.evaluate(() => {
    const els = [...document.querySelectorAll('.links, .links *, .foto-wrap, .match, .stoerer')].filter(e => !e.closest('svg') || e.classList.contains('logo'));
    const sicher = els.every(e => { const b = e.getBoundingClientRect(); return b.left >= 274 && b.right <= 1366 && b.top >= 120 && b.bottom <= 736; });
    const frei = els.every(e => { const b = e.getBoundingClientRect(); return !(b.right > 1100 && b.bottom > 600); });
    return { sicher, frei };
  });
  if (!r.sicher || !r.frei) { console.error(`✗ Titelbild: Safe Zone ${r.sicher} · unten rechts frei ${r.frei}`); fehler++; }
  await page.screenshot({ path: join(FB, 'titelbild_1640x856.png') });
  if (CHECK) {
    await page.evaluate(() => { const d = document.createElement('div'); d.style.cssText = 'position:absolute;left:274px;top:120px;width:1092px;height:616px;border:3px dashed red;z-index:99'; document.body.appendChild(d);
      const e = document.createElement('div'); e.style.cssText = 'position:absolute;left:1100px;top:600px;right:0;bottom:0;background:rgba(255,0,0,.25);z-index:99'; document.body.appendChild(e); });
    await page.screenshot({ path: join(CHECK_DIR, 'titelbild.png') });
  }
  console.log('✓ facebook/titelbild_1640x856.png');
}

await browser.close();
rmSync(TMP, { force: true });
if (fehler) { console.error(`\n${fehler} Datei(en) mit Layout-Fehler.`); process.exit(1); }
console.log('\nFertig.');
