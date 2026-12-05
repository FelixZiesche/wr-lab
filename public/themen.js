// Alle Themen im WR-Lab. Die Startseite zeigt sie als Karten, nach Klassenstufe sortiert.
// Neues Thema: Ordner anlegen, hier eintragen (siehe README, Abschnitt „Neues Thema hinzufügen“).
//   id:     Ordnername, nur Kleinbuchstaben, Ziffern und Bindestrich (wird auch im Live-Raum gespeichert)
//   stufe:  Klassenstufe nach dem Thüringer Lehrplan: 9, 10, 11 oder 12. Innerhalb einer Stufe gilt
//           die Reihenfolge dieser Liste, am besten die des Lehrplans.
//   bereich: 'VWL', 'BWL' oder 'Recht' (Abzeichen und Filter auf der Startseite, Lernbereiche wie in der Oberstufe)
//   bild:   Foto im Themenordner, Seitenverhältnis etwa 16:9; foto: Bildnachweis (bei CC-Lizenzen mit Lizenz)
//   fotoLink, lizenzLink: bei CC-Lizenzen Link zur Datei und zur Lizenz (für die Fußzeile der Startseite)
export const THEMEN = [
  {
    id: 'zahlungsmethoden',
    titel: 'Zahlungsmethoden',
    stufe: 9,
    bereich: 'BWL',
    text: 'Bar, Karte, Handy oder später bezahlen? Kassen-Rush durch Thüringen, eine Klassenbank, in der ihr euch gegenseitig Geld überweist, Fake-Detektor, Krypto-Achterbahn und ein Chat-Abenteuer übers Später-Zahlen.',
    stichworte: ['Überweisung', 'Phishing', 'Buy now, pay later', 'Lernraum'],
    bild: 'zahlungsmethoden/img/supermarkt.jpg',
    alt: 'Lange Regale in einem Supermarkt, daneben Kühltruhen',
    foto: 'The real Marcoman / Wikimedia Commons, CC0',
    fotoLink: 'https://commons.wikimedia.org/wiki/File:Netto_Marken-Discount_Innenansicht_(4).jpg',
    lizenzLink: 'https://creativecommons.org/publicdomain/zero/1.0/'
  },
  {
    id: 'geldanlage',
    titel: 'Anlagemöglichkeiten',
    stufe: 9,
    bereich: 'BWL',
    text: 'Sparbuch, Aktie, ETF oder Bitcoin? Geldschmelze, magisches Dreieck, Schneeball-Rechner, eine Depot-Zeitmaschine mit echten Kursen und der Wolf of Saale, der an dein Jugendweihe-Geld will.',
    stichworte: ['Dreieck der Geldanlage', 'Zinseszins', 'Chat-Abenteuer', 'Klassen-Quiz'],
    bild: 'geldanlage/img/boerse.jpg',
    alt: 'Die Bronzefiguren Bulle und Bär vor der Frankfurter Wertpapierbörse',
    foto: 'giesing / Flickr, CC BY 2.0',
    fotoLink: 'https://www.flickr.com/photos/46074423@N00/14842086960',
    lizenzLink: 'https://creativecommons.org/licenses/by/2.0/'
  },
  {
    id: 'haushalt',
    titel: 'Haushaltsplan und Schulden',
    stufe: 9,
    bereich: 'BWL',
    text: 'Erste eigene Wohnung: Plane vier Monate für Azubi Benjamin aus Jena, allein oder live mit der Klasse. Dazu Schätzduell, Lohnzettel, Dispo-Rechner und Wege aus den Schulden.',
    stichworte: ['Brutto und Netto', 'Haushaltsplan', 'Dispo', 'Lernraum'],
    bild: 'haushalt/img/gotha.jpg',
    alt: 'Verschneiter Neumarkt in Gotha mit der Margarethenkirche und Wohnhäusern',
    foto: 'Roeland P. / Wikimedia Commons, CC0',
    fotoLink: 'https://commons.wikimedia.org/wiki/File:2026-01-26-Neumarkt-Gotha-Schnee.jpg',
    lizenzLink: 'https://creativecommons.org/publicdomain/zero/1.0/'
  },
  {
    id: 'kreislauf',
    titel: 'Der Wirtschaftskreislauf',
    stufe: 9,
    bereich: 'VWL',
    text: 'Verfolge einen Euro durch fünf Hände und bau den Kreislauf Stufe für Stufe selbst: Haushalte, Unternehmen, Banken, Staat, Ausland. Dann jagst du Schockwellen hindurch, allein oder live mit der Klasse.',
    stichworte: ['Geld- und Güterströme', 'Sparen und Investieren', 'Schockwellen', 'Lernraum'],
    bild: 'kreislauf/img/baeckerei-jena.jpg',
    alt: 'Bäckerei am Johannisplatz in Jena: Schaufenster mit Brötchen und Kaffee im Erdgeschoss eines alten Hauses',
    foto: 'Timk70 / Wikimedia Commons, CC BY-SA 4.0',
    fotoLink: 'https://commons.wikimedia.org/wiki/File:Baeckerei_Zwiebel_%26_CiZ,_Jena,_Johannisplatz_9_%26_10.jpg',
    lizenzLink: 'https://creativecommons.org/licenses/by-sa/4.0/'
  },
  {
    id: 'geschaeftsfaehigkeit',
    titel: 'Geschäftsfähigkeit',
    stufe: 10,
    bereich: 'Recht',
    text: 'Döner, Handyvertrag, V-Bucks, Klarna: Welche Verträge darfst du schon allein abschließen? Mit Rechts-Navi, Fall-Akte, „Ihr seid das Gericht“ für die ganze Klasse und der Mission Zwergspitz.',
    stichworte: ['§§ 104–113 BGB', 'Taschengeldparagraf', 'Live-Abstimmung', 'Lernraum'],
    bild: 'geschaeftsfaehigkeit/img/galerie.jpg',
    alt: 'Blick in die Goethe Galerie in Jena: Glasdach, Rolltreppen und Geschäfte auf mehreren Etagen',
    foto: 'Andreas Praefcke / Wikimedia Commons, CC BY 3.0',
    fotoLink: 'https://commons.wikimedia.org/wiki/File:Jena_Goethe-Galerie_2010_1.jpg',
    lizenzLink: 'https://creativecommons.org/licenses/by/3.0/'
  },
  {
    id: 'abstraktion',
    titel: 'Abstraktionsprinzip am Kaufvertrag',
    stufe: 10,
    bereich: 'Recht',
    text: 'Gekauft heißt gehört? Werde zum Eigentums-Detektiv: Zerleg Käufe in ihre drei Rechtsgeschäfte, rette Kims Fahrrad, kläre einen Doppelverkauf und urteile live mit der Klasse.',
    stichworte: ['§§ 433, 929 BGB', 'Trennungsprinzip', 'Eigentums-Detektiv', 'Lernraum'],
    bild: 'abstraktion/img/sneaker.jpg',
    alt: 'Ein Paar weiße Nike Air Force 1 auf dem Schuhkarton',
    foto: 'Xanor / Wikimedia Commons, CC0',
    fotoLink: 'https://commons.wikimedia.org/wiki/File:Air_Force_1.JPG',
    lizenzLink: 'https://creativecommons.org/publicdomain/zero/1.0/'
  },
  {
    id: 'deliktsfaehigkeit',
    titel: 'Deliktsfähigkeit',
    stufe: 10,
    bereich: 'Recht',
    text: 'Ball gegen den Zaun, Crash mit der Simson, Party-Chaos: Wer zahlt, wenn\'s kracht? Eine Lernstrecke in fünf Lektionen mit Live-Abstimmung, Rechts-Navi und Mission Simson.',
    stichworte: ['§§ 823, 827, 828 BGB', 'Haftung', 'Lernstrecke', 'Lernraum'],
    bild: 'deliktsfaehigkeit/img/simson.jpg',
    alt: 'Eine Simson S51 mit schwarzem Tank und roten Schutzblechen steht auf einem Parkplatz bei Eisenberg neben einem grauen Auto',
    foto: 'Steffen Mokosch / Wikimedia Commons, CC BY-SA 3.0',
    fotoLink: 'https://commons.wikimedia.org/wiki/File:Simson_S51_at_McDonald%27s_Petersberg_near_Eisenberg_2026.jpg',
    lizenzLink: 'https://creativecommons.org/licenses/by-sa/3.0/'
  },
  {
    id: 'sechseck',
    titel: 'Magisches Sechseck',
    stufe: 11,
    bereich: 'VWL',
    text: 'Sechs Ziele der Wirtschaftspolitik messen, Zielkonflikte aufdecken und im Planspiel „Sechseck-Leben“ vier Jahre Politik für Menschen aus Thüringen entscheiden.',
    stichworte: ['StabG 1967', 'Zielkonflikte', 'Planspiel', 'Lernraum'],
    bild: 'sechseck/img/szene-3-jena.jpg',
    alt: 'Blick über das Saaletal auf Jena mit dem JenTower',
    foto: 'Lukas D. / Unsplash'
  },
  {
    id: 'umweltpolitik',
    titel: 'Umweltpolitik',
    stufe: 11,
    bereich: 'VWL',
    text: 'Verbot, CO2-Preis oder Emissionshandel? Fingerprobe zu den Werkzeugen, die vier Hemmnisse mit Klimageld und ein Wissenscheck, den ihr als Klassen-Quiz mit Rangliste spielt.',
    stichworte: ['CO2-Preis', 'Emissionshandel', 'Klimageld', 'Klassen-Quiz'],
    bild: 'umweltpolitik/img/tankstelle.jpg',
    alt: 'Eine Person in roter Jacke tankt ein Auto an der Zapfsäule',
    foto: 'engin akyurt / Unsplash'
  }
];
