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
- `werbemittel/` – Meta-Creatives, Facebook-Profil- und Titelbild, Werbetexte,
  Meta-Sofortformular
  (Absender Fachkräfte Kompass, Generator in `werbemittel/fachkraefte-kompass/`)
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
| `Heizungswartung_slider.jpg` | Hero der Karriereseite, Creative 01, Facebook-Titelbild |
| `Halter_GmbH_WP1.jpg` | Creative 02 |
| `Thermische_Solaranlage_Halter_GmbH.jpg` | Creative 03 |
| `Badgestaltung_Neubau_EFH_Heilbronn_01.jpg` | Creative 04 |
| `Verlegung_von_Lueftungsleitungen.jpg` | Creative 05 |
| `Halter_GmbH_WP3.jpg` | Creative 06 |

Für die Creatives nur helle, scharfe Fotos **ohne Firmenaufdruck** (keine
Halter-Aufkleber, keine Fahrzeuge, kein Firmengebäude). Bewusst **nicht**
verwendet: `Heizungssanierung_nachher.jpg` (Halter-Aufkleber),
`Heizungsservice_slider.jpg` (Herstellerjacke), Gebäude- und historische
Fotos, `Buderus_22kW_…` (flau), Porträtfotos einzelner Mitarbeiter.

## Werbemittel (Meta Ads + Facebook-Seite) · Absender Fachkräfte Kompass

Die Anzeigen laufen **im Namen von Fachkräfte Kompass**
(der-fachkraefte-kompass.com) – kein Halter-Logo, kein Firmenname, weder im
Bild noch im Text. Der Arbeitgeber heißt nur „Familienbetrieb in Neckarsulm".
Die Fotos stammen von Halter (siehe oben).

Alles wird aus einem Skript gerendert:

```bash
node werbemittel/fachkraefte-kompass/build.mjs           # alle PNGs
node werbemittel/fachkraefte-kompass/build.mjs --check   # + Safe-Zone-Vorschau in .check/
```

Design 1:1 wie die übrigen Fachkräfte-Kompass-Creatives: Nachtblau
`#0F1B2D` / Blau `#2B59C3`, Hellblau `#7FA2F0` (kein Grün), Plus Jakarta
Sans (`fachkraefte-kompass/fonts/`, SIL OFL), Original-Wortmarke
(`fachkraefte-kompass/logo-fachkraefte-kompass.svg`, unverändert, einfarbig
weiß), Bahn-Kreise, „Neuer Treffer" mit hellblauem Punkt.

### Creatives – 6 Motive × 3 Formate

Hochformat-Aufbau auf jedem Motiv:

- **Foto randlos** über die volle Breite, von der Oberkante bis hinter die
  Text-Karte – hell, nur leicht aufgehellt, keine Abdunklung; darauf oben
  links nur das Logo (auf Nachtblau-Plakette)
- **schwebende Text-Karte** unten: „Neuer Treffer · Neckarsulm", Stelle groß
  („Anlagenmechaniker SHK (m/w/d)"), Botschaft als Headline, Haken-Fakten,
  CTA „In 60 Sek. bewerben" + „Ohne Lebenslauf" (9:16 zusätzlich Unterzeile)
- direkt über der Karte **links die weiße Benefit-Karte**, **rechts der runde
  Störer „4-Tage-Woche · 3 Tage frei"** (Nachtblau, Hellblau-Ring), der in
  die Karte hineinragt

Querformat 1,91 : 1 (1920 × 1005, Facebook- und Instagram-Feed): Text links
direkt auf Nachtblau/Blau, Foto randlos rechts über die volle Höhe, Störer
auf der Kante zwischen Text und Foto, Benefit-Karte unten auf dem Foto.

| Motiv | Botschaft | 4:5 (Feed, 1080 × 1350) | 9:16 (Stories/Reels, 1080 × 1920) | 1,91:1 (Feed quer, 1920 × 1005) |
|---|---|---|---|---|
| 01 | 4 Tage arbeiten. 3 Tage frei. | `meta/01-4-tage-woche_4x5_1080x1350.png` | `meta/01-4-tage-woche_9x16_1080x1920.png` | `meta/01-4-tage-woche_quer_1920x1005.png` |
| 02 | Dein Lohn kommt. Immer. | `meta/02-geld-kommt-immer_4x5_1080x1350.png` | `meta/02-geld-kommt-immer_9x16_1080x1920.png` | `meta/02-geld-kommt-immer_quer_1920x1005.png` |
| 03 | Ein Job, in dem du bis zur Rente bleibst. | `meta/03-bis-zur-rente_4x5_1080x1350.png` | `meta/03-bis-zur-rente_9x16_1080x1920.png` | `meta/03-bis-zur-rente_quer_1920x1005.png` |
| 04 | Arbeitszeiten, wie du willst. | `meta/04-arbeitszeiten-wie-du-willst_4x5_1080x1350.png` | `meta/04-arbeitszeiten-wie-du-willst_9x16_1080x1920.png` | `meta/04-arbeitszeiten-wie-du-willst_quer_1920x1005.png` |
| 05 | Fair verteilt. Familiär. | `meta/05-fair-und-familiaer_4x5_1080x1350.png` | `meta/05-fair-und-familiaer_9x16_1080x1920.png` | `meta/05-fair-und-familiaer_quer_1920x1005.png` |
| 06 | Das bekommst du: (alle Benefits) | `meta/06-alle-benefits_4x5_1080x1350.png` | `meta/06-alle-benefits_9x16_1080x1920.png` | `meta/06-alle-benefits_quer_1920x1005.png` |

Die Aussagen zu flexiblen Arbeitszeiten, sicherem Lohn in jeder
Auftragslage, Anstellung bis zur Rente, fairer Arbeitsteilung und
familiärem Team stammen aus dem Feedback eines ehemaligen Mitarbeiters
(Auftraggeber, Dez. 2026) und stehen auch auf der Karriereseite. Sie sind
als Aussagen zur Stelle formuliert, nicht als Zitat.

9:16: oben 250 px nur Foto, unten 330 px nur Fläche (Stories). Stelle und
Headline enden über y = 1250 px (Reels-Overlay); darunter nur Unterzeile,
Fakten und CTA. Der Build prüft das (und dass der Störer keinen Text
verdeckt) und meldet Verstöße.

### Facebook-Seite (Fachkräfte Kompass)

| Datei | Format | Hinweise |
|---|---|---|
| `facebook/profilbild_1080x1080.png` | 1080 × 1080 | Original-Wortmarke weiß auf Nachtblau, mittig, 860 px breit – liegt komplett im runden Beschnitt (vom Build geprüft) |
| `facebook/titelbild_1640x856.png` | 1640 × 856 | Wortmarke + Claim „Dein nächster Job. In deiner Nähe.", Foto mit Treffer-Karte und Störer „4-Tage-Woche" (Nachtblau, Hellblau-Ring); alles in der Sicherheitszone 1092 × 616 (x 274–1366, y 120–736), unten rechts frei (vom Build geprüft) |

### Werbetexte

`werbemittel/werbetexte.txt` – 3 Varianten (Benefit voran · Berufsbild direkt
mit ehrlichem Filter · Problem → Lösung), jeweils Primärtext/Überschrift/
Beschreibung, aus Sicht von Fachkräfte Kompass, ohne Firmennamen, mit jedem
Creative kombinierbar (keine Bildbezüge).

Hinweis: Die Anzeigen verlinken auf die Karriereseite hier – die bleibt
Halter-gebrandet.

### Meta-Sofortformular (Lead Ad)

`werbemittel/meta-lead-formular.md` – alle Texte zum Reinkopieren (Absender
Fachkräfte Kompass, ohne Firmennamen): Einstellungen, Intro, 4 K.-o.-Fragen
nur mit Ja/Nein (Ausbildung im SHK-Bereich oder Erfahrung in der Haustechnik,
selbständiges Arbeiten, sehr gute Deutschkenntnisse, schon selbst Heizungs- oder
Sanitärleitungen verlegt), Kontaktfelder, Datenschutz-Kurzhinweis, Danke-Seite.
Führerschein, Auftreten und Erscheinung werden im Telefonat geklärt. Meta sortiert
nicht automatisch aus; die Leads landen in Meta, nicht im Kompass-Webhook der
Karriereseite.

## Noch zu prüfen

- „Vollzeit" und „ab sofort" stammen von halter-gmbh.com („Wir stellen ein").
- Analytics-Snippet am Seitenende (`analytics.laendle-digital.com`,
  `data-website-id="halter_gmbh"`) ist wie bei den bisherigen Seiten gesetzt –
  ID ggf. anlegen oder anpassen.
