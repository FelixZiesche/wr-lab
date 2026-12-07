// Lernwerkstatt Konjunktur: Fragen „an die Wand“, Gesprächsimpulse und Hinweise für das Lehrerpanel.
// HINWEISE und der Erwartungshorizont (erwartung) erscheinen nur im Lehrerpanel auf dem Gerät der Lehrkraft,
// nie auf der Seite der Schüler.

export const HINWEISE={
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
    'Stand der Zahlen: Dezember 2026. ifo-Geschäftsklima November 90,6; BIP 3. Quartal +0,2 %; Arbeitslosenquote Thüringen November 6,3 %; EZB-Einlagenzins 2,5 %. Neue Werte am 17.12.2026 (ifo, EZB).']
};

export const WAND={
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
  zyklus:'Wo würdet ihr eure eigene Familie, euren Nebenjob oder den Betrieb eurer Eltern gerade auf der Konjunkturkurve einzeichnen?',
  wege:'Der Staat gibt Gas, die EZB bremst. Wer von beiden sollte 2027 nachgeben?'
};
