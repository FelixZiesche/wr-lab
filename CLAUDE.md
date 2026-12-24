# WR-Lab – Standards für jede Sitzung

WR-Lab ist eine Website mit interaktiven Lernwerkstätten für **Wirtschaft und Recht in den Klassenstufen 9 bis 12 in Thüringen**. Sie wird über **Firebase Hosting** veröffentlicht (Projekt-ID `wr-lab`). Der Lernraum (Live-Klassenraum) nutzt Firestore und die anonyme Anmeldung. Diese Regeln gelten für jede Änderung, auch für kleine.

## Aufbau

```
public/                 nur dieser Ordner wird veröffentlicht
  index.html, start.js  Startseite mit Themenkarten
  datenschutz.html, impressum.html, 404.html   Rechtstexte (Vorlage mit Platzhaltern) und Fehlerseite
  themen.js             Liste aller Themen mit Klassenstufe (Startseite, Hinweis bei fremden Raumcodes)
  shared/               gemeinsam für alle Themen
    css/m3.css          Material Design 3: Farbrollen, Typografie, Komponenten, App-Shell
    js/ui.js            Hilfsfunktionen, Foto mit Infopunkten
    js/werkstatt.js     Gerüst einer Lernwerkstatt (Navigation, Werkstätten, Erkenntnisse, Glossar, Lehrerpanel)
    js/lernstrecke.js   Lernstrecke: Übersichtsseite und Lektionen (Fall, Entdecken, Sichern, Anwenden), baut auf werkstatt.js auf
    js/lernraum.js      Lernraum: ein Live-Raum pro Thema für Werkstätten und Planspiel, Lehrkraft-Dashboard
    js/aufgaben.js      Aufgaben-Bausteine: Schreibfeld „an die Wand“, Zuordnen, Lückentext, Test, Wissenscheck, Hilfen, Impuls,
                        Blitzrunde, Rechts-Navi und Fall-Akte, Live-Abstimmung „Ihr seid das Gericht“
    js/labyrinth.js     Labyrinth-Spiel: Figur steuern (Tastatur, Wischen, Steuerkreuz, Antippen), Nebel, Würfel-Tore
    js/bank.js          Klassenbank: Übungskonto mit Spielgeld, Überweisungen untereinander im Lernraum (Prüfziffer, Empfängerprüfung, Echtzeit), Kontosimulation mit Monaten und Ereignissen
    js/chat.js          Chat-Abenteuer: Geschichte als Messenger-Chat mit Entscheidungen, Rechts- oder Finanz-Checks und mehreren Enden
    js/quiz.js          Klassen-Quiz: Wissenscheck im Lernraum gemeinsam spielen (Punkte nach Tempo, Teams, Rangliste)
    js/praesentation.js Präsentationsansicht: zweites Fenster für den Beamer (erweiterter Bildschirm), zeigt nur, was die Lehrkraft schickt
    js/feedback.js      Feedback ohne KI für den Wissenscheck (austauschbar gegen eine KI)
    js/planspiel.js     Planspiel-Grundmechanik (Runden, Abstimmung, Dashboard, Beamer-Modus)
    js/live.js          Verbindung zum Server – die EINZIGE Datei, die Firebase kennt
    vendor/             selbst ausgelieferte Bibliotheken (QR-Code, three/ für 3D) und Schriften (fonts/, mit icons.txt)
  <thema>/              ein Ordner pro Thema, z. B. sechseck/
firestore.rules         Sicherheitsregeln für alle Themen
scripts/schriften.mjs   lädt die Schriften und Icons nach shared/vendor/fonts/ (npm run schriften)
docs/lehrplan.md        Lehrplan Wirtschaft und Recht (Gymnasium Thüringen, 2026) zum Einordnen der Themen
tests/                  Playwright-Tests und Regeltests (laufen gegen den Firebase-Emulator)
.github/workflows/      Tests, Veröffentlichung (main) und Vorschau (Pull Requests)
```

Befehle: `npm ci` (einmalig), `npm run dev` (lokale Seite mit Emulator auf http://127.0.0.1:5000), `npm test` (alle Tests, braucht Java 21).

## Arbeitsweise

- **Erst der Plan, dann bauen:** Vor einem neuen Thema oder einer größeren Änderung den Plan kurz vorstellen und auf die Freigabe der Lehrkraft warten. Der Plan nennt Klassenstufe, Aufbau (Werkstätten oder Lektionen), Planspiel ja oder nein und neue Bausteine in `shared/`. Kleine Korrekturen direkt umsetzen.
- **Lehrplan:** Der Thüringer Lehrplan Wirtschaft und Recht (Gymnasium, 2026) steht zusammengefasst in `docs/lehrplan.md`. Danach ordnest du Themen selbst ein: Klassenstufe, Kapitel und Lernbereich, in der Oberstufe auch grundlegendes oder erhöhtes Anforderungsniveau. Nur wo der Plan offen ist (in der Oberstufe Klasse 11 oder 12), nachfragen statt raten.
- **Pushen:** Ist `npm test` grün, direkt auf den Arbeitsbranch pushen, ohne nachzufragen.
- **Veröffentlichen:** Pull Request nach `main` öffnen, er bekommt eine Vorschau-Adresse. Erst der Merge veröffentlicht auf https://wr-lab.web.app. Gemergt wird nur, wenn die Lehrkraft es sagt.
- **Geheime Schlüssel** trägt die Lehrkraft selbst in GitHub ein. Nie im Chat danach fragen.

## Sprache und Inhalte

- **Deutsch.** Schüler werden mit „du“ oder „ihr“ angesprochen.
- **Nie gendern:** kein Sternchen, kein Doppelpunkt, kein Binnen-I, keine Doppelnennung wie „Schülerinnen und Schüler“. Geschrieben wird „die Schüler“, „die Lehrkraft“, „die Verbraucher“.
- **Nie „SuS“** – immer „Schüler“ ausschreiben.
- **Schülernah für 15- bis 19-Jährige:** kurze Sätze und konkrete Beispiele aus ihrem Alltag (Ausbildungsvergütung, Handyvertrag, Deutschlandticket, Führerschein, erster Job, Streaming).
- **Abwechslungsreich und faszinierend:** Jedes Thema soll die Schüler packen und neugierig machen.
  - Aufgabenformen abwechseln: rechnen, schieben, zuordnen, abstimmen, entscheiden, an die Wand schreiben, Planspiel. Zwei Werkstätten nacheinander haben möglichst nie dieselbe Form.
  - Mit etwas Überraschendem einsteigen: eine verblüffende Zahl, ein Rätsel, ein Fall mit offenem Ende, „Was würdest du tun?“.
  - Lieber ausprobieren lassen als erklären: Die Schüler treffen Entscheidungen und sehen die Folgen.
- **Aktuelle virale Inhalte:** Trends, Memes, Jugendwörter, Social-Media-Formate und Ereignisse, über die gerade alle reden. Sie müssen sachlich richtig eingesetzt werden. Erfundene Posts tragen den Hinweis „fiktiver Beitrag“, erfundene Szenarien den Hinweis „Szenario“.
- **Keine echten Personen als Figuren in erfundenen Fällen:** Influencer, Streamer, Rapper und andere Figuren sind erfunden und tragen den Hinweis „fiktiv“ (z. B. „@mila.unboxt, fiktiv“). Echte Marken, Produkte und Trends sind erlaubt (Labubu, Pokémon-Karten, TikTok-LIVE). Echte Personen nur mit belegten Fakten und nie als Ziel von Spott, also z. B. kein Drachenlord (Opfer einer jahrelangen Mobbing-Kampagne).
- **Regionalbezug:** Beispiele, Figuren, Orte und Fotos möglichst aus Apolda, Jena, Weimar, Erfurt oder anderswo in Thüringen.
- **Daten mit Stand und Quelle:** Zahlen gerundet, mit Monat und Jahr. Die Quelle steht in der Quellenliste des Themas, z. B. Destatis, Bundesagentur für Arbeit, Thüringer Landesamt für Statistik oder Gesetzestexte.
- **Die Seite richtet sich an Schüler.** Keine Kästen oder Hinweise „Für die Lehrkraft“ in Werkstätten und Planspielen. Didaktische Hinweise, Lösungen und Erwartungshorizonte gehören ausschließlich ins **Lehrerpanel** (`hinweise` einer Werkstatt, `erwartung` eines Schreibfelds). Das sieht nur die Lehrkraft, die den Lernraum geöffnet hat, und nicht im Beamer-Modus. Funktionen für die Lehrkraft (Lernraum-Dashboard, Lehrkraft-Modus im Planspiel) bleiben erlaubt. Ausnahme sind Übungen zur Selbstkontrolle (Wissenscheck, Zuordnen, Test, Blitzrunde, Fall-Akte, Abstimmung): Dort sehen die Schüler Lösung, Erklärung oder Erwartungshorizont, aber erst nach ihrer eigenen Antwort.
- **Klassenstufen:** Jedes Thema gehört zu einer Klassenstufe: 9, 10, 11 oder 12 (Feld `stufe` in `themen.js`). Die Startseite sortiert die Themen danach. Sprache, Tempo und Anspruch passen zur Stufe: in Klasse 9 kürzere Texte und mehr Hilfen, in Klasse 11 und 12 mit Blick auf das Abitur.
- **Lehrplanbezug:** Klassenstufe und Lernbereich im Thüringer Lehrplan Wirtschaft und Recht (mit Kapitel aus `docs/lehrplan.md`) stehen in der README in der Themenübersicht.

## Design: Material Design 3

- Nur `public/shared/css/m3.css` benutzen und dort erweitern. Komponenten bekommen keine eigenen Kopien.
- **Farben nur über M3-Farbrollen**, z. B. `--md-primary`, `--md-on-primary`, `--md-primary-container`, `--md-surface-container`, `--md-on-surface-variant`, `--md-outline-variant`. Komponenten enthalten keine festen Hex-Farben.
  - Themenfarben, z. B. die Zielfarben des Sechsecks, sind M3 Custom Colors: harmonisiert mit der Primärfarbe, mit `on-`- und `container`-Rollen, für hell und dunkel. Sie stehen in der CSS-Datei des Themas.
- **Schrift:** Google Sans, für Codes Google Sans Code, beide selbst ausgeliefert aus `shared/vendor/fonts/` (keine Verbindung zu Google Fonts). Größen nach der M3-Typoskala: `.title-l`, `.body-m`, `.label-m` usw.
- **Icons ausschließlich Material Symbols Rounded** (`<span class="ms">name</span>`). Keine Emojis als Icons, keine anderen Icon-Bibliotheken, keine selbst gezeichneten Icon-SVGs. Jedes neue Icon in `shared/vendor/fonts/icons.txt` eintragen (alphabetisch) und `npm run schriften` ausführen, sonst fehlt es. Ein Test prüft das.
- **WCAG 2.2 AA:**
  - Kontrast: Text mindestens 4,5:1, großer Text und Bedienelemente mindestens 3:1.
  - Alles muss per Tastatur bedienbar sein, mit sichtbarem Fokus.
  - Icon-Buttons haben ein `aria-label`, Bilder einen aussagekräftigen `alt`-Text.
  - Klickflächen mindestens 24 × 24 px, besser 40–48 px.
  - `prefers-reduced-motion` wird beachtet.
  - Der Dunkelmodus funktioniert.
- **Layout:** Navigation Rail ab 600 px, darunter Navigation Bar. Jede Ansicht prüfen bei 390 px (Handy) und 1280 px (Beamer), jeweils hell und dunkel.

## Lernraum und Aufgaben

- **Ein Raum pro Stunde und Thema:** Die Lehrkraft öffnet ihn über das Symbol „Lernraum“ (`cast_for_education`) oder im Planspiel. Schüler treten mit Code oder QR-Code (`#raum=CODE`, im Planspiel `#join=CODE`) und **Spitzname** bei. Keine PIN, keine Tier- oder Farbkennungen.
- **Dashboard der Lehrkraft:** Teilnehmer und ihr aktueller Ort, „Alle anhalten“, „Alle holen nach …“, Werkstätten freigeben oder sperren, Beamer-Modus (keine Spitznamen, kein Lehrerpanel), Antworten drucken, Raum beenden. Einzige Ausnahme beim Beamer-Modus: die Rangliste im Klassen-Quiz zeigt die Top 5 mit Spitznamen (Knopf „Spitznamen“ blendet sie aus), nie die letzten Plätze.
- **Präsentationsansicht** (`shared/js/praesentation.js`): Ein zweites Fenster im selben Browser (`?praesentation`) ist der Beamer, der Laptop bleibt der Bildschirm der Lehrkraft (Dashboard, Lehrerpanel, Lösungen, Spitznamen). Der Beamer folgt nicht, er zeigt nur, was die Lehrkraft schickt (Startbild, Quiz, Wand, Werkstatt). Was sich an die Klasse richtet, geht von selbst auf den Beamer (Quiz starten, „Antworten zeigen“). Im Beamer-Fenster gilt `raum.istLehrkraft()` nicht, dafür `raum.praesentation()`: Es schreibt nie in den Raum und zeigt Spitznamen nur in der Quiz-Rangliste. Die Fenster sprechen über einen BroadcastChannel, ohne neue Firestore-Felder. Zusatzinfos für die Lehrkraft (z. B. Lösung vorab im Quiz) nur, wenn `praes.verbunden()`, sonst ist der Laptop womöglich gespiegelt.
- **Antworten „an die Wand“** kommen nur aus `schreibfeld()`. Sie liegen in `rooms/{code}/antworten`, sind höchstens 1000 Zeichen lang und nur für die Lehrkraft lesbar. „Raum beenden“ löscht sie.
- **Bausteine aus `shared/js/aufgaben.js`** statt eigener Formulare benutzen. Die Schnittstelle steht oben in der Datei. IDs der Aufgaben: Kleinbuchstaben, Ziffern, Bindestrich, eindeutig im Thema (z. B. `preis-wand`).
  - Zuordnen: Fächer mit Fachbegriffen bekommen eine Erklärung hinter dem Hilfeknopf (`info`) und einen kurzen Namen für Lösungen (`kurz`). Karten nennen Person, Alter und Handlung, damit sie eindeutig sind.
  - Spiele mit Entscheidungen auf Wegen: `labyrinth()` aus `shared/js/labyrinth.js` (Muster: Mission Zwergspitz in `geschaeftsfaehigkeit/`). Die Schüler schätzen erst und laufen dann. Es muss auf PC (Tastatur) und Handy (Wischen, Steuerkreuz) spielbar sein.
  - Geschichten mit Entscheidungen und Folgen: `chatgeschichte()` aus `shared/js/chat.js` (Muster: Mission Simson in `deliktsfaehigkeit/`). Die Geschichte läuft wie ein Messenger-Chat, ein Rechts-Check erklärt die Folgen (bei Wirtschaftsthemen ein Finanz-Check, Feld `check`, Muster: Wolf of Saale in `geldanlage/`), mehrere Enden laden zum Weiterspielen ein.
  - Online-Banking zum Ausprobieren: `bank()` aus `shared/js/bank.js` (Muster: Klassenbank in `zahlungsmethoden/`). Im Lernraum überweisen sich die Schüler Spielgeld (Sammlungen `konten` mit der Übungs-IBAN als ID und `buchungen` im Raum), ohne Lernraum an erfundene Konten. Die Bankleitzahl der Übungs-IBANs gibt es nicht. Die Lehrkraft sieht den Bank-Monitor statt eines Kontos. Mit `monate` wird daraus eine Kontosimulation (Muster: Z-Invest in `zahlungsmethoden/daten.js`): Die Lehrkraft startet Monate für alle (Raumfeld `bankMonat`), jede Reaktion geht als Buchstabe an sie (Feld `bk` der Teilnehmer).
  - 3D-Welten: Muster ist die Geldstadt in `kreislauf/` (`stadt-modell.js` rechnet, `stadt.js` bedient, `stadt3d.js` zeichnet). three.js nur per `import()` laden, wenn die Werkstatt offen ist. Immer mit 2D-Ansicht als Ersatz (kein WebGL, langsame Geräte, Screenreader), Farben aus den CSS-Rollen, bei `prefers-reduced-motion` nur Standbilder.
  - Nicht jedes Spiel als Labyrinth bauen: Die Form passt zur Geschichte und wechselt zwischen den Themen.
- **Wissenscheck im Lernraum:** Es gehen nur Punkte an die Lehrkraft (Feld `wc` der Teilnehmer, ein Zeichen pro Aufgabe), nie Texte. Das Dashboard zeigt die Punkte pro Stufe, die schwierigsten Aufgaben und (nicht im Beamer-Modus) eine Tabelle mit Spitznamen.
- **Klassen-Quiz** (`shared/js/quiz.js`, bindet sich über den Wissenscheck automatisch in jedes Thema ein): Die Lehrkraft spielt den Wissenscheck im Lernraum mit der Klasse (Feld `quiz` im Raum, Feld `q` und `team` der Teilnehmer). Gespielt werden nur geschlossene Aufgaben (Auswahl, Mehrfachauswahl, Richtig oder falsch, Rechnen), deshalb gehören in jeden Wissenscheck genug davon. Den Zeitpunkt jeder Antwort setzt der Server, eine Antwort pro Frage. Punkte und Plätze rechnet das Gerät der Lehrkraft, in den Raum kommen nur Punkte pro Gerät, nie Spitznamen. Die Antworten übernimmt der Wissenscheck der Schüler (zählt im Dashboard). Zeitlimit wählbar oder aus (WCAG 2.2.1), Teams tragen Namen Thüringer Flüsse.
- **Live-Abstimmung „Ihr seid das Gericht“** (`abstimmung()`): Die Lehrkraft startet einen Fall in der Werkstatt (Feld `umfrage` im Raum: `id`, `n`, `auf`), alle Handys zeigen ihn in einem Fenster, jede Stimme ist nur eine kleine Zahl (Feld `stimme` der Teilnehmer: `n`, `w`). Die Balken sieht nur die Lehrkraft, „Auflösen“ zeigt allen das Urteil. Ohne Lernraum urteilen die Schüler allein.
- **Rechtsthemen:** Prüfungsschemata als Rechts-Navi (`pruefschema()`) und Fälle als Fall-Akte (`fallakte()`) mit demselben Schema, Einstieg mit einer verdeckten Blitzrunde (`blitz()`), deren Auflösung am Ende kommt (`blitzAufloesung()`). Muster: `geschaeftsfaehigkeit/`.
  - Jeder Fall bekommt einen Steckbrief (`fakten`) und ein Foto (`bild`). Die Lösung steht als Liste von Sätzen im Gutachtenstil in `loesung`, dann bauen die Schüler das Gutachten selbst (Gutachten-Baukasten).
  - Jede Blitzrunde lässt sich im Lernraum als Klassenrunde spielen. Ihre Karten sind interne Abstimmungen (`<id>-k<Nummer>`), es braucht keine neuen Firestore-Felder.
- **KI-Coach mit AIS.chat:** AIS.chat ist das KI-Angebot des Landes Thüringen im Schulportal, Datenschutz vom Land geklärt. Die Lehrkraft trägt im Dashboard den Link zu einem geteilten Lernszenario ein (Feld `ki` im Raum). Dann kopiert der Knopf „KI-Coach“ bei offenen Aufgaben die Antwort und öffnet AIS.chat. Die Anweisung für das Lernszenario erzeugt der Wissenscheck selbst (Lehrerpanel, Dashboard).

## Wissenscheck: Pflicht für jedes Thema

Jedes Thema endet mit einem Wissenscheck, damit die Schüler ihr Wissen abschließend prüfen können. Baustein: `wissenscheck()` aus `shared/js/aufgaben.js`, Inhalte in `<id>/wissenscheck.js` mit dem Export `WISSENSCHECK` (Muster: `sechseck/wissenscheck.js`). Der Inhaltstest in `tests/wissenscheck.spec.mjs` prüft jedes Thema aus `themen.js` automatisch.

- **Umfang selbst abwägen:** so viele Aufgaben, wie das Thema für eine sichere Selbstkontrolle braucht. Es müssen nicht immer 30 oder mehr sein, mehr ist nicht automatisch besser. Maßstab sind Umfang des Themas, Klassenstufe und Zeit (ein kleines Thema eher 12 bis 20, ein großes auch mehr). Untergrenze 12, damit drei Stufen und fünf Formate sinnvoll vertreten sind, Obergrenze 60 (Feld `wc`). Neue Fragen gezielt dort ergänzen, wo eine Werkstatt noch nicht abgefragt wird.
- **Drei Stufen nach den Anforderungsbereichen:** I Grundlagen (nennen, beschreiben, zuordnen), II Anwenden (erklären, erläutern, berechnen, vergleichen), III Beurteilen (beurteilen, bewerten, Stellung nehmen). Operatoren stehen in `shared/js/feedback.js`.
- **Mischung nach Klassenstufe** (Richtwert für die Punkte): Klasse 9 und 10 etwa 40 % Grundlagen, 40 % Anwenden, 20 % Beurteilen; Klasse 11 und 12 etwa 25 %, 45 %, 30 %.
- **Abwechslungsreich:** mindestens 5 der 7 Formate (Auswahl, Mehrfachauswahl, Richtig oder falsch, Zuordnen, Rechnen, Reihenfolge, offene Aufgabe). Aktuelle Anlässe, virale Inhalte und Thüringen-Bezug auch hier, mit „fiktiver Beitrag“, „Szenario“ oder „Schlagzeile (erfunden)“.
- **Feedback zu jeder Antwort:**
  - jede geschlossene Aufgabe mit Erklärung (`e`)
  - Auswahlaufgaben mit einer eigenen Erklärung für jede falsche Antwort (`fehler`)
  - Rechenaufgaben mit typischen Rechenfehlern (`fehler: [{wert, text}]`)
  - offene Aufgaben mit Operator (`op`), Erwartungshorizont (`erwartung`: Text, Wortstämme `w`, Tipp `tipp`) und Musterlösung (`muster`). Die Musterlösung muss den eigenen Erwartungshorizont erfüllen.
- **Wiederholen:** Jede Aufgabe nennt in `werkstatt` die Werkstatt, die bei Fehlern vorgeschlagen wird.
- **KI:** Das Feedback ohne KI kommt aus `feedback.js`. Eine KI direkt in der Seite nur nach Freigabe durch die Schule (Datenschutz, Vertrag zur Auftragsverarbeitung) und dann nur in `feedback.js`. Kostenlose KI-Schnittstellen mit Schülertexten sind tabu (Nutzungsbedingungen, Training mit den Daten, Server außerhalb der EU).

## Muster: Lernstrecke

Neben den Lernwerkstätten (Werkstätten nach Bereichen) gibt es die **Lernstrecke**: `createLernstrecke()` aus `shared/js/lernstrecke.js`, Muster: `deliktsfaehigkeit/`. Sie ist angelehnt an die Methode der Lernwerkstätten von Steve Wagner (steve-wagner.de). Übernommen werden nur Idee und Aufbau. Code, Texte und Bilder von dort sind geschützt und werden nie kopiert.

- **Übersichtsseite:** Leitfrage, „Was ihr danach könnt“ (Lernziele), zwei Wege (allein oder im Lernraum), Lektionsplan (zeigt im Lernraum, wo die Klasse steht), Tafelbild der ganzen Reihe, Datenschutz.
- **Lektionen** als eigene Ansichten, immer im selben Rhythmus:
  1. **Der Fall:** Alltagsszene aus der Lebenswelt, erste Vermutung an die Wand
  2. **Entdecken:** interaktives Tafelbild oder Diagramm
  3. **Sichern:** Merksatz und Hefteintrag als Lückentext
  4. **Anwenden:** neuer Fall, Antwort an die Wand, Gesprächsimpuls
- Pro Station Sozialform (Einzelarbeit, mit der Klasse) und gestufte Hilfen (Satzanfänge, Tipp, Denk weiter).
- Die Leitfrage wird in Lektion 1 gestellt und in der letzten Lektion beantwortet, mit Blick zurück auf die eigene Vermutung. Am Ende der Wissenscheck.
- Technik: Jede Lektion ist eine Werkstatt mit vier Stationen (`L.lektion({…, stationen:[…], tafel})`). Die Erkenntnis steht automatisch in der Station „Sichern“, ihr Tafelbild-Teil erscheint auf der Übersicht, sobald sie gesichert ist. „Alle holen nach …“ im Lernraum zeigt allen im Lektionsplan, wo die Klasse steht. Neue Firestore-Felder braucht es nicht.

## Bilder

- **Echte Fotos** mit freier Lizenz: Unsplash, Pexels oder Wikimedia Commons (CC BY / CC BY-SA / CC0). Motive möglichst aus Thüringen.
- **KI-Bilder** sind seit 14.12.2026 mit Freigabe der Lehrkraft erlaubt (Bild-API über OpenRouter, Skill godbild), z. B. für nachgestellte Szenen in Spielen. Sie tragen am Bild den Hinweis „KI-generiertes Bild“ und stehen in Quellenliste und README als KI-generiert. Echte Ereignisse, Orte als Beleg und echte Personen weiter nur mit echten Fotos.
- **Jedes Foto hat einen Bildnachweis an drei Stellen:**
  1. direkt am Bild (`<figcaption>Foto: Name / Quelle</figcaption>`)
  2. in der Quellenliste des Themas
  3. in der README unter „Bildnachweise“
  - Bei CC-Lizenzen zusätzlich Lizenz und Link angeben.
- JPG, höchstens 1600 px breit, möglichst unter 250 KB. Ablage im Ordner `img/` des Themas.
- Figuren und Diagramme dürfen eigene SVG-Illustrationen sein.

## Technik

- **Kein Build-Schritt:** HTML, CSS und ES-Module direkt. Externe Bibliotheken nur, wenn nötig, und dann selbst in `shared/vendor/` ausliefern (mit Lizenzkopf). Einzige Ausnahme: das Firebase-SDK von gstatic.com, nur im Lernraum. Schriften und Icons liegen in `shared/vendor/fonts/` (erzeugt mit `npm run schriften`).
- **Firebase nur in `shared/js/live.js`.** Die Schnittstelle oben in der Datei darf nicht brechen, denn so bleibt Firebase austauschbar. Die Zugangsdaten kommen automatisch von `/__/firebase/init.json`; Schlüssel gehören nie in den Code.
- **Was mehrere Themen brauchen, gehört nach `shared/`.** Inhalte bleiben im Themenordner. Der Code eines Themas importiert nur aus `shared/` und dem eigenen Ordner.
- **Code-Stil:** wie der vorhandene Code (kompakt, Kommentare auf Deutsch, Bezeichner wie im Umfeld).
- **localStorage:** Schlüssel mit Präfix des Themas (Sechseck: `ms6-…`). Vorhandene Schlüssel nie umbenennen, sonst gehen Spielstände verloren.
- **Firestore:** Jedes neue oder geänderte Feld in `live.js`, `lernraum.js` oder `planspiel.js` muss auch in `firestore.rules` und `tests/rules.test.mjs` nachgezogen werden.
- **Firebase-SDK-Version** steht an drei Stellen, die immer zusammen geändert werden: `shared/js/live.js`, `package.json` (`firebase`) und `tests/helpers.mjs`.
- **Vor jedem Commit muss `npm test` grün sein.** Bei Änderungen an der Darstellung Screenshots prüfen: Handy und Beamer, hell und dunkel.
- **Datenschutz:**
  - keine Klarnamen, keine Konten, keine Tracker oder Statistikdienste
  - keine neuen externen Dienste ohne Rücksprache
  - Live-Daten nur so lange wie nötig: `expireAt` nach 24 Stunden, „Raum beenden“ löscht sofort
  - Ändert sich, was gespeichert oder geladen wird, `public/datenschutz.html` mitziehen

## Checkliste: neues Themenmodul

1. **Ordner** `public/<id>/` anlegen. Die `id` besteht aus Kleinbuchstaben, Ziffern und Bindestrich, z. B. `kaufvertrag`. Sie ist zugleich das Thema im Live-Raum.
2. **`index.html`** von `public/sechseck/index.html` kopieren und anpassen:
   - Titel, Beschreibung, Favicon
   - Schriften über `../shared/vendor/fonts/fonts.css`, neue Icons in `icons.txt` (siehe Design)
   - eigene CSS-Datei und eigenes Modul (`<script type="module" src="<id>.js">`)
   - `../shared/vendor/qrcode.js` immer einbinden (QR-Code zum Beitreten im Lernraum)
   - `<link rel="modulepreload">` für die gemeinsamen Module, die das Thema wirklich lädt, vor das Modul-Skript setzen (`werkstatt.js`, bei einer Lernstrecke auch `lernstrecke.js`, `lernraum.js`, `aufgaben.js`, `live.js`, `ui.js`, `feedback.js`, `labyrinth.js`, `chat.js`, `bank.js`, `quiz.js`, `praesentation.js`, `../themen.js`, mit Planspiel auch `planspiel.js`)
3. **`<id>.css`:** nur Themenfarben (M3 Custom Colors, hell und dunkel) und themeneigene Grafiken.
4. **`<id>.js`:** `createWerkstatt({...})` aus `shared/js/werkstatt.js` aufrufen (für eine Lernstrecke `createLernstrecke({...})`, Muster `deliktsfaehigkeit/deliktsfaehigkeit.js`) mit `thema` (die `id`), `speicher` (neues Präfix), `logo`, `bereiche` (mit `kurz` für den Handy-Titel der Startansicht), `kapitel`, `merksaetze`, `wissenTitel`, `glossar` und `punkte`. Beispiel: `sechseck/sechseck.js`, für Rechtsthemen `geschaeftsfaehigkeit/geschaeftsfaehigkeit.js`.
   - IDs von Bereichen und Werkstätten dürfen nicht gleich sein, sonst führen Adressen wie `#faelle` und Knöpfe zum Wiederholen an die falsche Stelle.
   - Werkstätten mit `tool({id, ch, title, sub, hinweise, html(), init(root)})` anlegen.
   - Jede Werkstatt hat einen Auftrag (`<p class="task">`), eine Frage an die Wand (`schreibfeld` mit Satzanfängen und `erwartung`) mit Gesprächsimpuls (`impuls`) und eine Erkenntnis (`erkHTML` / `bindErk`).
   - Hinweise für die Lehrkraft stehen in `hinweise`, nie im HTML der Werkstatt. Beispiel: `sechseck/wand.js`.
   - Letzte Werkstatt ist der **Wissenscheck** (`<id>/wissenscheck.js`, siehe Abschnitt „Wissenscheck“). Er hat statt einer Erkenntnis eine Auswertung.
5. **Planspiel (optional):** Inhalte in eine eigene Datei nach dem Muster von `sechseck/leben.js`.
   - Die Schnittstelle steht oben in `shared/js/planspiel.js`.
   - `thema` ist die Ordner-`id`. Pro Runde gibt es die Optionen A, B und C.
   - Figuren-IDs folgen demselben Muster wie die `id` (höchstens 24 Zeichen). Spitznamen statt echter Namen.
   - Der Bereich mit dem Planspiel bekommt in `bereiche` den Eintrag `tool: '<werkstatt-id>'`.
   - Für Beitrittslinks `hash: h => { const c = joinHash(h); if (c) { setPendingJoin(c); return '<bereich>'; } }` setzen.
6. **Inhalte prüfen:**
   - nie gendern, kein „SuS“
   - schülernah, mit aktuellen Anlässen und Regionalbezug
   - abwechslungsreich: Aufgabenformen wechseln, Einstieg mit Überraschung
   - Anspruch passend zur Klassenstufe
   - Daten mit Stand und Quelle, Lehrplanbezug in der README
   - keine Hinweise „Für die Lehrkraft“ auf der Seite
7. **Fotos** in `img/` mit Bildnachweis am Bild, in der Quellenliste und in der README.
8. **Startseite:** Eintrag in `public/themen.js` mit `id`, `titel`, `stufe` (9, 10, 11 oder 12), `bereich` (`VWL`, `BWL` oder `Recht`, für Abzeichen und Filter), `text`, `stichworte`, `bild`, `alt` und `foto`.
9. **Tests:** `tests/<id>.spec.mjs` nach dem Muster der Sechseck-Tests:
   - Navigation
   - alle Werkstätten öffnen
   - Planspiel allein und live, falls vorhanden
   - Lernraum: eine Antwort an die Wand schicken, Lehrerpanel nur bei der Lehrkraft (Muster: `tests/lernraum.spec.mjs`)
   - Wissenscheck: Der Inhaltstest in `tests/wissenscheck.spec.mjs` läuft für jedes Thema automatisch und muss grün sein.
10. **README:** Thema mit Klassenstufe und Lehrplanbezug in der Übersicht ergänzen und Bildnachweise eintragen.
11. **Abschluss:** `npm test` muss grün sein. Danach Screenshots prüfen (390 px und 1280 px, hell und dunkel) und erst dann committen.
