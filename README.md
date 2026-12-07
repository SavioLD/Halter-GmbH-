# Halter GmbH – Karriereseite

Recruiting-Landingpage der **Halter GmbH**, Neckarsulm-Obereisesheim.
Ausgeschriebene Stelle: **Anlagenmechaniker SHK (m/w/d)** – und ausschließlich
diese. Keine weiteren Positionen, keine Initiativbewerbung, keine Links auf
andere Vakanzen (auch der Footer verlinkt nur Startseite, Impressum und
Datenschutz von halter-gmbh.com, nicht die Seite „Stellenangebote").

Aufbau 1:1 nach der ALWA-Karriereseite (`saviold.github.io/alwa-gmbh`):
Topbar · Hero · Trust-Band · Stelle · Benefits · Ablauf · Mid-CTA ·
Bewerbungsformular · FAQ · Footer · Sticky-CTA mobil.

## Inhalt

- `index.html` – die komplette Seite (self-contained, kein Build-Schritt)
- `bilder/` – Original-Logo und Fotos von halter-gmbh.com
- `werbemittel/` – Meta-Creatives, Facebook-Profil- und Titelbild, Werbetexte
- `.nojekyll` – GitHub Pages liefert die Dateien 1:1 aus

## Live (GitHub Pages)

**https://saviold.github.io/Halter-GmbH-/** – Pages deployt aus `main` / `/root`.

## CI

Alles steckt im `:root`-Block oben in `index.html`. Blau-graues Design:

| Variable | Wert | Herkunft |
|---|---|---|
| `--brand` | `#154194` | Halter-Blau – Überschriften/Navigation auf halter-gmbh.com |
| `--brand-900` | `#18212e` | Anthrazit-Blau, abgeleitet aus dem Website-Footer (`#222`/`#333`) |
| `--brand-light` | `#8fbdf0` | helles Blau aus dem Logo-Swoosh |
| Schrift | Open Sans | wie auf halter-gmbh.com |

Das Logo (`bilder/halter-energie-gebaeudetechnik.png`) ist schwarz und wird
**unverändert** verwendet. Auf dunklen Flächen (Hero, Footer) steht es
deshalb auf einer weißen Plakette, nicht eingefärbt.

## Vorfilterung (Screening)

Fünf Fragen, **eine pro Schritt**, danach die Kontaktdaten (6 Schritte).
Kein Lebenslauf-Upload, keine Dateianhänge.

| # | Frage | Kategorie | Erfüllt bei |
|---|---|---|---|
| 1 | Führerschein Klasse B | **Pflicht** | Ja |
| 2 | Selbständiges Arbeiten | **Pflicht** | „Selbständig" |
| 3 | Sicheres Auftreten & ordentliches Erscheinungsbild | **Pflicht** | „Ja, selbstverständlich" |
| 4 | Deutschkenntnisse | **Pflicht** | Fließend (C1–C2) oder sehr gut (B2) |
| 5 | Kälteschein · Elektroinstallation · Anhänger-Führerschein | optional (Mehrfachauswahl) | je Kriterium angekreuzt |

- **Pflichtfrage nicht erfüllt** → Bewerbung endet sofort, freundlicher
  Abschlusshinweis, keine anderen Stellen, **nichts wird übertragen**.
- **Optionales Kriterium nicht erfüllt** → Bewerber kommt normal weiter; das
  Kriterium geht als eigenes Feld mit dem Wert `nicht erfüllt` mit.

Welche Antwort eine Pflichtfrage erfüllt, steht am Radio-Input als
`data-ok="1"`. Die Pflichtfelder stehen in `var PFLICHT`, die optionalen in
`var OPTIONAL` (Script am Seitenende).

Bewusst **nicht** abgefragt: Alter, Herkunft, Muttersprache, Gesundheit,
Religion, Familienstand (AGG). Deutsch wird über das Sprachniveau abgefragt,
nicht über die Muttersprache.

## Mobile Laufruhe

Beim Schrittwechsel ändert sich nur der Klassenzustand: **kein**
`window.scrollTo`, **kein** `scrollIntoView`, **kein** `focus()`, kein Reload,
kein Hash-Sprung. Der Formularcontainer hat eine feste Mindesthöhe
(`--form-min: 524px`, mobil `--form-min-mobile: 492px` = höchster Schritt),
der Weiter-Button sitzt dadurch immer an derselben Stelle.

Durchgeklickt im Browser (Chromium, Touch-Emulation, Antippen per
Koordinate), von Frage 1 bis zur Bestätigung inkl. Eingabe der Kontaktdaten:

| Viewport | scrollY über alle Schritte | Weiter-Button | Karte + Topbar |
|---|---|---|---|
| 360 × 640 | konstant | fix | 612 px |
| 375 × 667 | konstant | fix | 612 px |
| 390 × 844 | konstant | fix | 612 px |
| 414 × 896 | konstant | fix | 612 px |
| 1280 × 800 | konstant | fix | 648 px |

Der K.-o.-Pfad (360 und 390 px) springt ebenfalls nicht.

## Bewerbungseingang (Ländle Kompass)

**Verknüpft** (Commit `2717bbe`, 06.12.2026): `WEBHOOK_URL` im Script zeigt
auf den Eingang im Ländle Kompass (Stelle → Einrichtung → Karriereseite).
Bleibt die Adresse leer, läuft die Seite im Testmodus (nichts wird
gespeichert, Payload nur in der Browser-Konsole).

Achtung: Jeder vollständige Durchlauf auf der Live-Seite landet jetzt als
echte Bewerbung im Kompass – Tests deshalb lokal mit leerer `WEBHOOK_URL`.

Gesendet wird nur bei vollständiger, qualifizierter Bewerbung. Payload –
jedes Feld genau einmal, Vor- und Nachname getrennt, **kein**
`name`/`fullname`/`vollstaendiger_name`, kein Sammelfeld:

```json
{
  "vorname": "Max",
  "nachname": "Mustermann",
  "telefon": "0151 23456789",
  "email": "max.mustermann@beispiel.de",
  "stelle": "Anlagenmechaniker SHK (m/w/d)",
  "fuehrerschein": "Führerschein Klasse B vorhanden",
  "selbstaendiges_arbeiten": "Arbeitet selbständig und erledigt Aufträge eigenverantwortlich",
  "auftreten_erscheinungsbild": "Sicheres Auftreten und ordentliches Erscheinungsbild sind selbstverständlich",
  "deutschkenntnisse": "Sehr gut, sicher im Kundengespräch (B2)",
  "kaelteschein": "erfüllt",
  "elektroinstallation": "nicht erfüllt",
  "fuehrerschein_anhaenger": "erfüllt",
  "datum": "03.12.2026",
  "datenschutz": "Ja (Einwilligung mit Absenden, Art. 6 Abs. 1 lit. a DSGVO)",
  "quelle": "Karriere-Landingpage Halter",
  "seite": "https://…"
}
```

Die Feldnamen folgen der Konvention der bisherigen Anbindungen
(`vorname`, `nachname`, `telefon`, `email` + Zusatzfelder).

## Bildmaterial

Alles von halter-gmbh.com, Originaldateinamen beibehalten.

| Datei | verwendet für |
|---|---|
| `halter-energie-gebaeudetechnik.png` | Logo in Topbar, Hero, Footer |
| `halter-logo-quadrat.png` | Favicon, Structured Data |
| `Heizungswartung_slider.jpg` | Hero der Karriereseite |
| übrige Fotos | derzeit ungenutzt |

Die Creatives und das Facebook-Titelbild kommen bewusst **ohne Fotos** aus –
die Website-Fotos (Heizungsräume, Stockmotive) wirken in Anzeigen schwach.
Mit eigenen Team-/Baustellenfotos von Halter lassen sich die Motive später
ergänzen.

Bewusst **nicht** übernommen: Porträtfotos einzelner Mitarbeiter.

## Werbemittel (Meta Ads + Facebook-Seite)

Alles in `werbemittel/`, ausschließlich aus dem Material in `bilder/`, im
selben CI wie die Karriereseite: Verlauf `#18212e → #1c2f55 → #154194`,
Akzent `#8fbdf0`, Open Sans, Logo auf weißer Plakette, hellblauer Schwung als
wiederkehrendes Element.

### Creatives – 6 Motive × 2 Formate

Rein grafisch, ohne Fotos. Aufbau auf jedem Motiv:

- **weißer Kopf**: Logo, „Wir suchen in Neckarsulm", Stellentitel groß
  („Anlagen-/mechaniker/SHK (m/w/d)")
- **Störer „4 TAGE-WOCHE"**: großer blauer Kreis rechts oben, auf jedem Motiv
- **blauer Körper** mit dem hellblauen Schwung: eine Botschaft pro Motiv,
  Kernaussage hellblau markiert, CTA „Jetzt bewerben" + „In 60 Sek. · ohne
  Lebenslauf"

| Motiv | Botschaft | 4:5 (Feed, 1080 × 1350) | 9:16 (Stories/Reels, 1080 × 1920) |
|---|---|---|---|
| 01 | 3 Tage frei. Jede Woche. | `meta/01-4-tage-woche_4x5_1080x1350.png` | `meta/01-4-tage-woche_9x16_1080x1920.png` |
| 02 | Dein Geld kommt. Immer. | `meta/02-geld-kommt-immer_4x5_1080x1350.png` | `meta/02-geld-kommt-immer_9x16_1080x1920.png` |
| 03 | Einmal Halter. Bis zur Rente. | `meta/03-bis-zur-rente_4x5_1080x1350.png` | `meta/03-bis-zur-rente_9x16_1080x1920.png` |
| 04 | Arbeitszeiten, wie du willst. | `meta/04-arbeitszeiten-wie-du-willst_4x5_1080x1350.png` | `meta/04-arbeitszeiten-wie-du-willst_9x16_1080x1920.png` |
| 05 | Fair verteilt. Familiär geführt. | `meta/05-fair-und-familiaer_4x5_1080x1350.png` | `meta/05-fair-und-familiaer_9x16_1080x1920.png` |
| 06 | Das bekommst du: (alle Benefits) | `meta/06-alle-benefits_4x5_1080x1350.png` | `meta/06-alle-benefits_9x16_1080x1920.png` |

Die Aussagen zu flexiblen Arbeitszeiten, sicherem Lohn in jeder
Auftragslage, Anstellung bis zur Rente, fairer Arbeitsteilung und
familiärem Team stammen aus dem Feedback eines ehemaligen Mitarbeiters
(Auftraggeber, Dez. 2026) und stehen auch auf der Karriereseite
(Karten „Warum Halter"). Sie sind als Aussagen des Betriebs formuliert,
nicht als Zitat.

9:16: Stelle, Störer und Headline liegen zwischen y = 260 und ≈ 1250 px
(oben 14 % frei für die Profilzeile); Unterzeile und CTA reichen bis
≈ 1480 px (Motiv 06: 1540 px) und bleiben damit in der Stories-Sicherheitszone.

### Facebook-Seite

| Datei | Format | Hinweise |
|---|---|---|
| `facebook/profilbild_1080x1080.png` | 1080 × 1080 | Original-Logo mittig auf weißer Kreisfläche (Ø 880 px), Ecken nur Verlauf → rund beschnitten nichts abgeschnitten |
| `facebook/titelbild_1640x856.png` | 1640 × 856 | Im Stil der Creatives: weißer Bereich mit Logo + Stelle, blauer Bereich mit Störer „4 TAGE-WOCHE"; alles in der Sicherheitszone 1092 × 616 (x 274–1366, y 120–736); unten rechts frei |

Logo: `bilder/halter-energie-gebaeudetechnik.png` unverändert – nicht
nachgebaut, nicht eingefärbt, Seitenverhältnis fix. Das Original hat nur
340 × 150 px; im Profilbild ist es proportional auf 740 px Breite skaliert
(Facebook zeigt es später mit ca. 100–180 px an). Liegt eine Vektor- oder
größere Datei vor, Profilbild damit neu ausspielen.

### Werbetexte

`werbemittel/werbetexte.txt` – 3 Varianten (Benefit voran · Berufsbild direkt
angesprochen · Problem-Lösung „Wie sicher ist dein Job?"), jeweils Primärtext/Überschrift/Beschreibung,
mit jedem Creative kombinierbar (keine Bildbezüge).

## Noch zu prüfen

- „Vollzeit" und „ab sofort" stammen von halter-gmbh.com („Wir stellen ein").
- Analytics-Snippet am Seitenende (`analytics.laendle-digital.com`,
  `data-website-id="halter_gmbh"`) ist wie bei den bisherigen Seiten gesetzt –
  ID ggf. anlegen oder anpassen.
