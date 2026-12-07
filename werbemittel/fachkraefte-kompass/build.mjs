/* =====================================================================
   CREATIVE-GENERATOR · Absender FACHKRÄFTE KOMPASS
   Stelle: Anlagenmechaniker SHK (m/w/d) · Neckarsulm
   ---------------------------------------------------------------------
   Die Anzeigen laufen im Namen von Fachkräfte Kompass – kein Logo und
   kein Name des Arbeitgebers. Bildmaterial: helle Baustellen- und
   Technikfotos aus ../../bilder/ (ohne Firmenaufdrucke ausgewählt).

   Design wie die übrigen Fachkräfte-Kompass-Creatives:
     - Nachtblau #0F1B2D, Blau #2B59C3, Hellblau #7FA2F0
     - Plus Jakarta Sans, Headline 800
     - Original-Logo (logo-fachkraefte-kompass.svg, einfarbig)
     - Bahn-Kreise, „Neuer Treffer“ mit Punkt, weiße Info-Karte,
       Haken-Fakten
   Hochformat: Foto randlos über die volle Breite, Text als schwebende
   Karte darüber, runder Störer „4-Tage-Woche“ (Nachtblau, Hellblau-Ring) auf jedem Motiv.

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
  text2: '#4A5568', weiss: '#FFFFFF'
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
   Hochformat-Aufbau: Foto randlos über die volle Breite von oben, darauf
   nur das Logo. Unten schwebt die Text-Karte (Stelle groß + Botschaft +
   CTA); direkt darüber links die weiße Benefit-Karte, rechts der grüne
   Störer „4-Tage-Woche“ – auf jedem Motiv an derselben Stelle. */
const JOB = 'Anlagenmechaniker SHK <span class="mwd">(m/w/d)</span>';
const MOTIVE = [
  {
    datei: '01-4-tage-woche', theme: 'nacht',
    foto: 'Heizungswartung_slider.jpg', pos: { '4x5': '92% 30%', '9x16': '91% 30%', quer: '78% 40%' },
    karte: { icon: 'uhr', titel: 'Sehr flexible Arbeitszeiten', text: 'Work-Life-Balance, wie du willst' },
    head: '4 Tage arbeiten.<br><span class="hl">3 Tage frei.</span>',
    sub: 'Jede Woche ein langes Wochenende – bei einem Familienbetrieb in Neckarsulm.',
    fakten: ['6 Wochen Urlaub', 'Firmenwagen', 'Lohn immer sicher']
  },
  {
    datei: '02-geld-kommt-immer', theme: 'blau',
    foto: 'Halter_GmbH_WP1.jpg', pos: { '4x5': '50% 45%', '9x16': '55% 50%', quer: '55% 50%' },
    karte: { icon: 'schild', titel: 'Lohn immer sicher', text: 'in Höhen und Tiefen' },
    head: 'Dein Lohn kommt.<br><span class="hl">Immer.</span>',
    sub: 'Volle Auftragsbücher oder ruhige Wochen – auf dein Geld ist Verlass.',
    fakten: ['4-Tage-Woche', 'Job bis zur Rente', 'Familiäres Team']
  },
  {
    datei: '03-bis-zur-rente', theme: 'nacht',
    foto: 'Thermische_Solaranlage_Halter_GmbH.jpg', pos: { '4x5': '50% 50%', '9x16': '40% 50%', quer: '45% 50%' },
    karte: { icon: 'haus', titel: 'Familienbetrieb seit 1930', text: 'Hier wird langfristig gedacht' },
    head: 'Ein Job, in dem du<br><span class="hl">bis zur Rente bleibst.</span>',
    sub: 'Wer passt, bleibt – mit 4-Tage-Woche und einem Lohn, der immer kommt.',
    fakten: ['4-Tage-Woche', 'Fair aufgeteilt', '6 Wochen Urlaub']
  },
  {
    datei: '04-arbeitszeiten-wie-du-willst', theme: 'blau',
    foto: 'Badgestaltung_Neubau_EFH_Heilbronn_01.jpg', pos: { '4x5': '50% 50%', '9x16': '58% 50%', quer: '55% 50%' },
    karte: { icon: 'sonne', titel: '6 Wochen Urlaub', text: 'plus Urlaubs- &amp; Weihnachtsgeld' },
    head: 'Arbeitszeiten,<br><span class="hl">wie du willst.</span>',
    sub: 'Sehr flexible Arbeitszeiten plus 4-Tage-Woche – Work-Life-Balance, die wirklich ankommt.',
    fakten: ['Lohn immer sicher', 'Firmenwagen', 'Familiäres Team']
  },
  {
    datei: '05-fair-und-familiaer', theme: 'nacht', hell: 1.08,
    foto: 'Verlegung_von_Lueftungsleitungen.jpg', pos: { '4x5': '8% 50%', '9x16': '14% 50%', quer: '4% 50%' },
    karte: { icon: 'team', titel: 'Echter Arbeitsgeist', text: 'Ein Team wie eine Familie' },
    head: 'Fair verteilt.<br><span class="hl">Familiär.</span>',
    sub: 'Die Arbeit wird fair aufgeteilt, der Zusammenhalt stimmt – seit 1930.',
    fakten: ['4-Tage-Woche', 'Flexible Zeiten', 'Lohn immer sicher']
  },
  {
    datei: '06-alle-benefits', theme: 'blau',
    foto: 'Halter_GmbH_WP3.jpg', pos: { '4x5': '50% 45%', '9x16': '45% 50%', quer: '50% 50%' },
    karte: { icon: 'auto', titel: 'Firmenwagen &amp; Handy', text: 'für deine Einsätze beim Kunden' },
    head: '<span class="hl">Das bekommst du:</span>',
    liste: ['4-Tage-Woche', 'Flexible Arbeitszeiten', 'Lohn immer sicher', 'Job bis zur Rente', 'Fair &amp; familiär', '6 Wochen Urlaub']
  }
];

/* ---------- Formate ----------
   9:16: oben 250 px / unten 330 px überdecken Stories/Reels – dort nur
   Foto bzw. Fläche, kein Text. In Reels liegt das Overlay (Profil, Caption,
   Button) zusätzlich ab ca. y 1250: Stelle und Headline enden darüber,
   darunter nur Unterzeile, Fakten und CTA. */
const FORMATE = {
  '4x5':  { w:1080, h:1350, suffix:'4x5_1080x1350',  rand:36, oben:40,  unten:36,  logoH:34, headPx:82, jobPx:46, subPx:28, faktPx:24, ctaPx:29, listePx:26, pad:44, karteTitel:23, stoerer:236, mitSub:false, fotoMinTop:560 },
  '9x16': { w:1080, h:1920, suffix:'9x16_1080x1920', rand:36, oben:272, unten:330, logoH:38, headPx:84, jobPx:48, subPx:30, faktPx:26, ctaPx:31, listePx:28, pad:48, karteTitel:25, stoerer:256, mitSub:true,  fotoMinTop:820, reels:1250 },
  /* Querformat 1,91 : 1 für Facebook- und Instagram-Feed: Text links, Foto randlos rechts */
  'quer': { w:1920, h:1005, suffix:'quer_1920x1005', quer:true, fotoBreite:1000, padX:80, padY:64, rand:80, oben:64, unten:64, logoH:40, headPx:100, jobPx:48, subPx:28, faktPx:24, ctaPx:29, listePx:26, pad:50, karteTitel:24, stoerer:250, mitSub:true }
};

/* ---------- Template ---------- */
function creativeHtml(m, fk, f, headPx){
  const blau = m.theme === 'blau';
  const T = blau
    ? { bg: FK.blau, hl: FK.nacht, sub: '#E4EBFB', label: FK.weiss, rand: 'rgba(255,255,255,.28)', bahnen: 'rgba(255,255,255,.16)',
        ctaBg: FK.weiss, ctaTxt: FK.blau, faktIcon: FK.weiss, fakt: FK.weiss, mwd: FK.blauHell }
    : { bg: FK.nacht, hl: FK.hellblau, sub: '#D3DBE8', label: FK.hellblauTxt, rand: 'rgba(127,162,240,.35)', bahnen: 'rgba(127,162,240,.2)',
        ctaBg: FK.hellblau, ctaTxt: FK.nacht, faktIcon: FK.hellblau, fakt: '#C9D3E3', mwd: FK.hellblauTxt };
  const S = f.stoerer;

  const karte  = `<div class="karte"><span class="k-icon">${svg(m.karte.icon)}</span><span class="k-text"><strong>${m.karte.titel}</strong><span>${m.karte.text}</span></span></div>`;
  const fakten = m.fakten ? `<div class="fakten">${m.fakten.map(x => `<span>${HAKEN_KREIS}${x}</span>`).join('')}</div>` : '';
  const liste  = m.liste ? `<ol class="liste">${m.liste.map(x => `<li><span class="nr">${svg('haken')}</span><span>${x}</span></li>`).join('')}</ol>` : '';
  /* Begriffe mit Bindestrich nicht umbrechen */
  const sub    = f.mitSub && m.sub ? `<p class="sub">${m.sub.replace(/(4-Tage-Woche|Work-Life-Balance)/g, '<span class="nw">$1</span>')}</p>` : '';

  return `<!doctype html><html lang="de"><head><meta charset="utf-8"><style>
${FONT}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:${f.w}px;height:${f.h}px}
body{font-family:'Plus Jakarta Sans',sans-serif;color:${FK.weiss};background:${T.bg};position:relative;overflow:hidden}
.bahnen2{position:absolute;width:${Math.round(f.w*1.1)}px;height:${Math.round(f.w*1.1)}px;left:-${Math.round(f.w*.6)}px;bottom:-${Math.round(f.w*.62)}px;color:${T.bahnen};z-index:0}

/* Foto randlos, volle Breite, von oben bis hinter die Text-Karte */
.foto{position:absolute;left:0;right:0;top:0;height:900px;z-index:1;
  background:url('${bild(m.foto)}') ${m.pos[fk]}/cover no-repeat;
  filter:brightness(${m.hell || 1.05}) saturate(1.1) contrast(1.04)}

.logo-pill{position:absolute;z-index:4;left:${f.rand}px;top:${f.oben}px;background:${FK.nacht};border-radius:16px;
  padding:${Math.round(f.logoH*.5)}px ${Math.round(f.logoH*.72)}px;box-shadow:0 18px 40px -18px rgba(0,0,0,.55)}
.logo{display:block;height:${f.logoH}px;width:${Math.round(f.logoH*LOGO_RATIO)}px;color:#fff}

.karte{position:absolute;z-index:4;left:${f.rand + 20}px;top:0;display:flex;gap:16px;align-items:center;background:#fff;color:${FK.nacht};
  padding:16px 26px 16px 16px;border-radius:18px;box-shadow:0 24px 50px -18px rgba(0,0,0,.5)}
.k-icon{flex:none;display:grid;place-items:center;width:58px;height:58px;border-radius:14px;background:${FK.blau};color:#fff}
.k-icon svg{width:29px;height:29px}
.k-text{display:flex;flex-direction:column;line-height:1.25}
.k-text strong{font-size:${f.karteTitel}px;font-weight:800}
.k-text span{font-size:${Math.round(f.karteTitel*.76)}px;color:${FK.text2};font-weight:500}

.stoerer{position:absolute;z-index:5;right:${f.rand - 10}px;top:0;width:${S}px;height:${S}px;border-radius:50%;
  background:${FK.nacht};color:#fff;border:${Math.round(S*.018)}px solid ${FK.hellblau};display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;
  box-shadow:0 0 0 ${Math.round(S*.04)}px rgba(127,162,240,.3),0 30px 60px -22px rgba(0,0,0,.65)}
.stoerer b{font-weight:800;font-size:${Math.round(S*.19)}px;line-height:.98;letter-spacing:-.04em}
.stoerer small{margin-top:${Math.round(S*.05)}px;font-weight:800;font-size:${Math.round(S*.088)}px;letter-spacing:.02em;
  background:${FK.hellblau};color:${FK.nacht};padding:${Math.round(S*.024)}px ${Math.round(S*.065)}px;border-radius:999px}

/* Text-Karte */
.panel{position:absolute;z-index:3;left:${f.rand}px;right:${f.rand}px;bottom:${f.unten}px;background:${T.bg};border:1.5px solid ${T.rand};
  border-radius:34px;padding:${f.pad}px ${f.pad}px ${f.pad}px;overflow:hidden;box-shadow:0 40px 90px -30px rgba(0,0,0,.55)}
.panel > *{position:relative;z-index:1}
.panel .bahnen{position:absolute;z-index:0;width:700px;height:700px;right:-300px;top:-330px;color:${T.bahnen}}
.panel .bahnen .p{fill:${blau ? FK.weiss : FK.hellblau}}
.treffer{display:flex;align-items:center;gap:12px;font-weight:800;font-size:${Math.round(f.faktPx*.8)}px;letter-spacing:.1em;text-transform:uppercase;color:${T.label}}
.punkt{width:13px;height:13px;border-radius:50%;background:${blau ? FK.weiss : FK.hellblau};box-shadow:0 0 0 6px ${blau ? 'rgba(255,255,255,.22)' : 'rgba(127,162,240,.25)'};flex:none}
.job{margin-top:${Math.round(f.pad*.36)}px;font-weight:800;font-size:${f.jobPx}px;line-height:1.08;letter-spacing:-.03em;white-space:nowrap}
.job .mwd{font-size:.6em;font-weight:700;letter-spacing:-.01em;color:${T.mwd}}
h1{margin-top:${Math.round(f.pad*.16)}px;font-weight:800;font-size:${headPx}px;line-height:1.02;letter-spacing:-.035em}
h1 .hl{color:${T.hl}}
.nw{white-space:nowrap}
.sub{margin-top:${Math.round(f.pad*.4)}px;font-weight:500;font-size:${f.subPx}px;line-height:1.4;color:${T.sub}}
.fakten{display:flex;flex-wrap:wrap;gap:10px 26px;margin-top:${Math.round(f.pad*.5)}px;font-weight:600;font-size:${f.faktPx}px;color:${T.fakt}}
.fakten span{display:inline-flex;align-items:center;gap:9px;white-space:nowrap}
.hk{width:${f.faktPx+6}px;height:${f.faktPx+6}px;color:${T.faktIcon};flex:none}
.liste{list-style:none;margin-top:${Math.round(f.pad*.45)}px;display:grid;grid-template-columns:1fr 1fr;gap:4px 10px}
.liste li{display:grid;grid-template-columns:${f.listePx+14}px minmax(0,1fr);gap:14px;align-items:center;padding:7px 0;font-weight:700;font-size:${f.listePx}px;line-height:1.25;white-space:nowrap}
.nr{display:grid;place-items:center;width:${f.listePx+14}px;height:${f.listePx+14}px;border-radius:50%;background:#fff;color:${FK.blau}}
.nr svg{width:${Math.round(f.listePx*.75)}px;height:${Math.round(f.listePx*.75)}px;stroke-width:3}
.fuss{margin-top:${Math.round(f.pad*.62)}px;display:flex;align-items:center;gap:24px}
.cta{display:inline-flex;align-items:center;gap:16px;background:${T.ctaBg};color:${T.ctaTxt};font-weight:800;font-size:${f.ctaPx}px;letter-spacing:-.01em;
  padding:24px 36px;border-radius:18px;box-shadow:0 18px 40px -16px ${blau ? 'rgba(0,0,0,.45)' : 'rgba(127,162,240,.55)'}}
.cta svg{width:${f.ctaPx+2}px;height:${f.ctaPx+2}px;stroke-width:2.6}
.notiz{display:inline-flex;align-items:center;gap:10px;font-weight:600;font-size:${f.faktPx}px;color:${T.fakt}}
${f.quer ? `/* Querformat: Foto randlos rechts über die volle Höhe, Text links direkt auf der Fläche */
.foto{left:auto;right:0;bottom:0;height:auto;width:${f.fotoBreite}px}
.logo-pill{left:${f.padX}px;top:${f.padY}px;background:none;padding:0;box-shadow:none;border-radius:0}
.panel{left:${f.padX}px;right:auto;bottom:${f.padY}px;width:${f.w - f.fotoBreite - f.padX - 56}px;background:none;border:0;border-radius:0;padding:0;overflow:visible;box-shadow:none}
.panel .bahnen{display:none}
.bahnen-q{position:absolute;z-index:0;width:1100px;height:1100px;left:${f.w - f.fotoBreite - 760}px;top:-560px;color:${T.bahnen}}
.bahnen-q .p{fill:${blau ? FK.weiss : FK.hellblau}}
.karte{left:${f.w - f.fotoBreite + 44}px;top:auto;bottom:${f.padY}px}
.stoerer{right:auto;left:${f.w - f.fotoBreite - Math.round(S*.4)}px;top:${f.padY - 10}px}` : ''}
</style></head><body>
${f.quer ? '<svg class="bahnen-q" viewBox="0 0 800 800" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="400" cy="400" r="170"/><circle cx="400" cy="400" r="270"/><circle cx="400" cy="400" r="375"/></g></svg>' : ''}
<svg class="bahnen2" viewBox="0 0 800 800" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="400" cy="400" r="270"/><circle cx="400" cy="400" r="375"/></g></svg>
<div class="foto"></div>
<div class="logo-pill">${LOGO_SVG}</div>
${karte}
<div class="stoerer"><b>4-Tage-<br>Woche</b><small>3 Tage frei</small></div>
<div class="panel">
  <svg class="bahnen" viewBox="0 0 800 800" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="400" cy="400" r="170"/><circle cx="400" cy="400" r="270"/><circle cx="400" cy="400" r="375"/></g><circle class="p" cx="139" cy="470" r="9"/></svg>
  <div class="treffer"><span class="punkt"></span>Neuer Treffer · Neckarsulm</div>
  <div class="job">${JOB}</div>
  <h1>${m.head}</h1>${sub}${liste}${fakten}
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
.punkt{width:13px;height:13px;border-radius:50%;background:${FK.hellblau};box-shadow:0 0 0 6px rgba(127,162,240,.25);flex:none}
.stoerer{position:absolute;right:-40px;top:-44px;width:150px;height:150px;border-radius:50%;background:${FK.nacht};color:#fff;border:3px solid ${FK.hellblau};
  display:flex;align-items:center;justify-content:center;text-align:center;font-weight:800;font-size:30px;line-height:.98;letter-spacing:-.04em;
  box-shadow:0 0 0 7px rgba(127,162,240,.28),0 24px 50px -20px rgba(0,0,0,.6)}`)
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
  /* Headline so groß wie möglich: verkleinern, bis alles sauber passt. */
  for (;;) {
    await laden(creativeHtml(m, fk, f, headPx), f.w, f.h);
    r = await page.evaluate(({ reels, fotoMinTop, quer }) => {
      const $ = s => document.querySelector(s), box = s => $(s).getBoundingClientRect();
      const h1El = $('h1'), rng = document.createRange(); rng.selectNodeContents(h1El);
      const h1Zeilen = new Set([...rng.getClientRects()].filter(b => b.width > 2).map(b => Math.round(b.top / 10))).size;
      const umbruch = h1Zeilen > h1El.querySelectorAll('br').length + 1;
      if (quer) {
        /* Textblock mittig zwischen Logo und Unterkante */
        const lg = box('.logo-pill'), p0 = box('.panel'), unten = parseFloat(getComputedStyle($('.panel')).bottom);
        const frei = (innerHeight - unten) - (lg.bottom + 44) - p0.height;
        if (frei > 0) $('.panel').style.bottom = Math.round(unten + frei / 2) + 'px';
        const panel = box('.panel'), logo = box('.logo-pill'), stoerer = box('.stoerer'), h1 = box('h1');
        const zeilen = [...document.querySelectorAll('.treffer, .job, h1, .sub, .fakten span, .liste li, .fuss > *')].flatMap(e => { const r = document.createRange(); r.selectNodeContents(e); return [...r.getClientRects()]; });
        const breit = zeilen.some(b => b.right > panel.right + 1) || [...document.querySelectorAll('.fuss > *, .fakten span, .liste li')].some(e => e.getBoundingClientRect().right > panel.right + 1);
        const stoererUeber = zeilen.some(b => b.right > stoerer.left + 10 && b.top < stoerer.bottom - 10 && b.bottom > stoerer.top);
        return { panelTop: Math.round(panel.top), h1unten: Math.round(h1.bottom), breit: breit || umbruch, stoererUeber, karteKollision: false,
                 zuHoch: panel.top < logo.bottom + 44, reelsZuTief: false, font: document.fonts.check('800 20px "Plus Jakarta Sans"') };
      }
      /* Reels: Text-Karte so weit anheben, dass die Headline über dem Overlay endet */
      if (reels) {
        const ueber = $('h1').getBoundingClientRect().bottom - (reels - 10);
        if (ueber > 0) $('.panel').style.bottom = (parseFloat(getComputedStyle($('.panel')).bottom) + ueber) + 'px';
      }
      const panel = box('.panel');
      /* Foto endet 140 px hinter der Oberkante der Text-Karte */
      $('.foto').style.height = Math.round(panel.top + 140) + 'px';
      /* Benefit-Karte links und Störer rechts sitzen direkt über der Text-Karte */
      const k = $('.karte'); k.style.top = Math.round(panel.top - k.offsetHeight - 24) + 'px';
      const st = $('.stoerer'); st.style.top = Math.round(panel.top - st.offsetHeight * .72) + 'px';
      const logo = box('.logo-pill'), karte = box('.karte'), stoerer = box('.stoerer'), h1 = box('h1');
      const innenRechts = panel.right - 40;
      const breit = [...document.querySelectorAll('.panel *')].filter(e => !e.closest('svg') || e.classList.contains('hk')).some(e => e.getBoundingClientRect().right > innenRechts + 1);
      /* tatsächliche Textzeilen (nicht die Blockbreite) gegen den Störer prüfen */
      const zeilen = [...document.querySelectorAll('.treffer, .job, h1, .sub')].flatMap(e => { const r = document.createRange(); r.selectNodeContents(e); return [...r.getClientRects()]; });
      const stoererUeber = zeilen.some(b => b.right > stoerer.left + 10 && b.top < stoerer.bottom - 10 && b.bottom > stoerer.top);
      const karteKollision = karte.right > stoerer.left - 10 || karte.top < logo.bottom + 30;
      return { panelTop: Math.round(panel.top), h1unten: Math.round(h1.bottom), breit: breit || umbruch, stoererUeber, karteKollision,
               zuHoch: panel.top < fotoMinTop, reelsZuTief: reels ? h1.bottom > reels : false,
               font: document.fonts.check('800 20px "Plus Jakarta Sans"') };
    }, { reels: f.reels || 0, fotoMinTop: f.fotoMinTop || 0, quer: !!f.quer });
    if ((r.breit || r.zuHoch || r.reelsZuTief || r.stoererUeber) && headPx > 58) { headPx -= 2; continue; }
    break;
  }
  if (r.breit || r.zuHoch || r.reelsZuTief || r.stoererUeber || r.karteKollision || !r.font) {
    console.error(`✗ ${name}: zu breit ${r.breit} · Karte zu hoch ${r.zuHoch} (Oberkante ${r.panelTop}) · Headline im Reels-Overlay ${r.reelsZuTief} (y ${r.h1unten}) · Störer über Text ${r.stoererUeber} · Karten-Kollision ${r.karteKollision} · Schrift ${r.font}`);
    fehler++;
  }
  await page.screenshot({ path: join(META, name) });
  console.log(`✓ meta/${name}  Headline ${headPx}px · Text-Oberkante y ${r.panelTop}`);
  if (CHECK && fk === '9x16') {
    await page.evaluate(() => {
      const z = css => { const d = document.createElement('div'); d.style.cssText = 'position:absolute;left:0;right:0;z-index:99;background:rgba(255,0,0,.28);' + css; document.body.appendChild(d); };
      z('top:0;height:250px'); z('bottom:0;height:330px');
      const l = document.createElement('div'); l.style.cssText = 'position:absolute;left:0;right:0;top:1250px;border-top:3px dashed red;z-index:99'; document.body.appendChild(l);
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
