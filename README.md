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
- `.nojekyll` – GitHub Pages liefert die Dateien 1:1 aus

## Live schalten (GitHub Pages)

Repo-Settings → **Pages** → Source: **Deploy from a branch**, Branch `main` / `/root`.
Danach erreichbar unter `https://saviold.github.io/Halter-GmbH-/`.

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

## Lead Table

**Noch nicht verknüpft.** `WEBHOOK_URL` im Script ist leer – die Seite läuft
im **Testmodus**: Der Bewerber sieht die Erfolgsansicht, die Bewerbung wird
aber **nirgends gespeichert**; der Payload steht nur in der Browser-Konsole.
Vor dem Start der Anzeigen die URL der Kachel eintragen:

```js
var WEBHOOK_URL = "https://…";
```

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

Die Feldnamen folgen der Konvention der bisherigen Lead-Table-Anbindungen
(`vorname`, `nachname`, `telefon`, `email` + Zusatzfelder). Sobald die Kachel
steht: Feldnamen gegen die Kachel prüfen und einen Testeintrag absenden.

## Bildmaterial

Alles von halter-gmbh.com, Originaldateinamen beibehalten.

| Datei | verwendet für |
|---|---|
| `halter-energie-gebaeudetechnik.png` | Logo in Topbar, Hero, Footer |
| `halter-logo-quadrat.png` | Favicon, Structured Data |
| `Heizungswartung_slider.jpg` | Hero (Monteur an der Heizung) |
| übrige Fotos | Vorrat für die Creatives (Schritt 2) |

Bewusst **nicht** übernommen: Porträtfotos einzelner Mitarbeiter.

## Noch zu prüfen

- Lead-Table-Webhook eintragen (siehe oben) – bis dahin gehen Bewerbungen verloren.
- „Vollzeit" und „ab sofort" stammen von halter-gmbh.com („Wir stellen ein").
- Analytics-Snippet am Seitenende (`analytics.laendle-digital.com`,
  `data-website-id="halter_gmbh"`) ist wie bei den bisherigen Seiten gesetzt –
  ID ggf. anlegen oder anpassen.
