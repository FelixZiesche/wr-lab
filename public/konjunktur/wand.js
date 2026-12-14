// Lernwerkstatt Konjunktur: Fragen „an die Wand“, Gesprächsimpulse und Hinweise für das Lehrerpanel.
// HINWEISE und der Erwartungshorizont (erwartung) erscheinen nur im Lehrerpanel auf dem Gerät der Lehrkraft,
// nie auf der Seite der Schüler.

export const HINWEISE={
  detektiv:['Einzelarbeit am Handy, etwa 15 Minuten. Passt als Einstieg in die Diagnose (Doppelstunde 1) oder als Brücke zur Therapie: Die Schüler wenden Phasen und Indikatoren auf echte Jahre an und sehen, was Staat und EZB damals taten.',
    'Lösung: 2009 Tiefpunkt, Staat gibt Gas (EZB senkt: vertretbar); 2011 Boom, Staat bremst oder EZB erhöht; 2020 Tiefpunkt, Staat gibt Gas; 2022 Abschwung, EZB erhöht (Staat gibt Gas: vertretbar, Zielkonflikt); 2023 Tiefpunkt, Angebotspolitik.',
    'Pro Akte bis zu 6 Punkte (Phase 2, Mittel 2, Jahr 2). Die Auswertung zeigt alle Fälle auf der echten BIP-Kurve wie auf der Folie „So sehen die Wellen in echt aus“.',
    'Gesprächsanlass: 2022 ist der spannendste Fall. Die Wirtschaft schwächelt, trotzdem erhöht die EZB den Zins (Zielkonflikt Wachstum gegen Preisniveaustabilität).'],
  achterbahn:['Einzelarbeit am Handy, etwa 15 Minuten, gut nach dem Gruppenpuzzle zu den drei Wegen (Doppelstunde 2) oder als Hausaufgabe. Mehrere Fahrten lohnen sich.',
    'Modell (vereinfacht): Steigung = halber Schwung des Vorabschnitts + Schock + Staatsausgaben (Vorabschnitt) − 0,6 × Steuern (Vorabschnitt) − 0,9 × Leitzins (zwei Abschnitte vorher). Über ±2,5 gibt es Rezession oder Looping.',
    'Gute Strategie: vor dem Energieschock (Abschnitt 1 und 2) Zins senken, Staatsausgaben erhöhen, Steuern senken; ab Abschnitt 4 Zins erhöhen und Staatsausgaben zurückfahren. Ohne Eingriff gibt es eine Rezession in Abschnitt 3 und einen holprigen Boom.',
    'Typischer Fehler: erst im Tal Gas geben und zu lange halten. Dann landet die Hilfe im Boom (prozyklisch), es gibt Loopings und hohe Inflation. Genau das greift die Frage an der Wand auf.'],
  zyklus:['Passt zur Doppelstunde 1 (Folien 5 bis 14: Konjunkturzyklus, Stimmen aus Thüringen, Indikatoren, Hefteintrag). Der Lückentext ist wortgleich mit dem Hefteintrag „Konjunktur und Konjunkturindikatoren“ auf Arbeitsblatt 1.',
    'Lösung Zuordnen: Bau Weimar = Boom, Zulieferer Eisenach = Tiefpunkt, Eiscafé Apolda = Aufschwung, Optikfirma Jena = Abschwung; ifo-Geschäftsklima = Frühindikator, Arbeitslosenquote = Spätindikator.',
    'Gut zur Wiederholung am Anfang der zweiten Doppelstunde oder als Hausaufgabe vor dem Wissenscheck.'],
  wege:['Passt zur Doppelstunde 2 (Folien 17 bis 28: Gruppenpuzzle, Vergleichstabelle, Wirkungsverzögerung, Streitfrage, Hefteintrag). Der Lückentext ist wortgleich mit dem Hefteintrag „Konjunkturpolitik“ auf Arbeitsblatt 2.',
    'Der Test lässt sich nur einmal prüfen, danach erscheinen die Erklärungen. Die Abwrackprämie 2009 entspricht Reserve 3 der Präsentation.',
    'Zur Wand: Die Kriterien der Abwägung (Wirksamkeit, Zeitpunkt, Inflation, Generationengerechtigkeit) stehen auf Folie 27.'],
  wissenscheck:[`<b>Als Klassen-Quiz (ca. 10 Minuten, Folie 15):</b><ol>
      <li>Oben rechts den Lernraum öffnen (Symbol „Lernraum“), die Schüler treten mit Code oder QR-Code bei.</li>
      <li>Den Wissenscheck öffnen und das Klassen-Quiz starten. Gespielt werden die geschlossenen Aufgaben (Auswahl, Mehrfachauswahl, Richtig oder falsch, Rechnen).</li>
      <li>Am Ende der ersten Doppelstunde nur die Fragen zu Konjunkturzyklus und Indikatoren spielen (Anzahl begrenzen), nach der zweiten alle.</li></ol>`,
    'Die offenen Aufgaben (Zuordnen, Reihenfolge, Beurteilen) laufen nicht im Quiz. Sie eignen sich als Hausaufgabe: Die Punkte erscheinen im Dashboard, Texte nicht.',
    'Stand der Zahlen: Dezember 2026. ifo-Geschäftsklima November 90,6; BIP 3. Quartal +0,1 %; Arbeitslosenquote Thüringen November 6,3 %; EZB-Einlagenzins 2,5 %. Neue Werte am 17.12.2026 (ifo, EZB).']
};

export const WAND={
  detektiv:{id:'kj-detektiv-wand',frage:'2022 schwächelte die Wirtschaft, trotzdem erhöhte die EZB den Leitzins. Erkläre, warum, und nenne den Zielkonflikt dahinter.',
    anfaenge:['Die EZB erhöhte den Leitzins, weil …','Der Zielkonflikt besteht zwischen …'],
    tipp:'Schau auf das Beweisstück Inflation in Akte 4. Wofür ist die EZB vor allem zuständig?',
    erwartung:['Die Inflation lag 2022 bei fast 7 %, im Herbst fast 9 %. Die EZB ist vor allem für stabile Preise zuständig (Ziel 2 %) und erhöhte deshalb den Leitzins, damit Kredite teurer werden und die Nachfrage sinkt.',
      'Zielkonflikt zwischen Preisniveaustabilität und Wachstum (magisches Viereck): Höhere Zinsen bremsen die Inflation, schwächen aber zugleich die ohnehin schwache Wirtschaft.']},
  achterbahn:{id:'kj-achterbahn-wand',frage:'Warum kann gut gemeinte Konjunkturpolitik die Achterbahn sogar steiler machen? Erkläre es mit deiner Fahrt.',
    anfaenge:['Bei meiner Fahrt habe ich …','Das lag an der Wirkungsverzögerung, denn …'],
    tipp:'Wann hast du Gas gegeben, und in welchem Abschnitt kam die Wirkung an?',
    erwartung:['Wirkungsverzögerung: Bis eine Maßnahme erkannt, beschlossen und umgesetzt ist und wirkt, vergeht Zeit (im Spiel ein bis zwei Abschnitte).',
      'Wer erst im Tal Gas gibt und zu lange hält, dessen Hilfe kommt im Aufschwung an. Sie verstärkt den Boom (prozyklisch), es kommt zu Überhitzung und Inflation.',
      'Gut: eigenes Beispiel aus der Fahrt und die Folgerung, früh auf Frühindikatoren zu reagieren und rechtzeitig zu bremsen.']},
  zyklus:{id:'kj-zyklus-wand',frage:'Das ifo-Geschäftsklima steigt, aber in Thüringen sind mehr Menschen arbeitslos als vor einem Jahr. Erkläre, warum das kein Widerspruch ist.',
    anfaenge:['Das ifo-Geschäftsklima ist ein …','Die Arbeitslosenquote dagegen …'],
    tipp:'Denk an das Wetter: Was siehst du vor dem Regen, was erst danach?',
    erwartung:['Das ifo-Geschäftsklima ist ein Frühindikator: Es zeigt die Erwartungen der Unternehmen und damit die künftige Entwicklung.',
      'Die Arbeitslosenquote ist ein Spätindikator: Firmen stellen erst ein, wenn sie sicher sind, dass der Aufschwung hält. Deshalb steigt die Stimmung schon, während der Arbeitsmarkt noch stagniert.']},
  wege:{id:'kj-wege-wand',frage:'Soll der Staat 2027 noch mehr Schulden machen, um die Konjunktur anzukurbeln? Begründe deine Meinung mit einem Kriterium.',
    anfaenge:['Ich bin dafür/dagegen, weil …','Entscheidend ist für mich das Kriterium …'],
    tipp:'Wähle ein Kriterium: Wirksamkeit, Zeitpunkt, Inflation oder Generationengerechtigkeit.',
    erwartung:['Dafür: Das Wachstum hängt 2026 am schuldenfinanzierten Fiskalpaket, die Industrie kriselt; Investitionen in Schulen und Bahnen nützen auch Jüngeren.',
      'Dagegen: Ein Teil des Geldes fließt gar nicht ab, Baupreise steigen; die Erholung läuft schon, Hilfe käme im Boom an (prozyklisch); Zinsen und Tilgung zahlen künftige Generationen.',
      'Gut: Ein Urteil mit Bedingung, z. B. Schulden nur für Investitionen, nicht für Konsum.']}
};

export const IMPULS={
  detektiv:'Wenn ihr eine Fallakte für 2026 anlegen müsstet: Welche Beweisstücke kämen hinein, und welche Phase würdet ihr diagnostizieren?',
  achterbahn:'Wer hatte die ruhigste Fahrt? Vergleicht eure Strategien: Wann habt ihr Gas gegeben, wann gebremst?',
  zyklus:'Wo würdet ihr eure eigene Familie, euren Nebenjob oder den Betrieb eurer Eltern gerade auf der Konjunkturkurve einzeichnen?',
  wege:'Der Staat gibt Gas, die EZB bremst. Wer von beiden sollte 2027 nachgeben?'
};
