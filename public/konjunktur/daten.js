// Lernwerkstatt Konjunktur: Stand, Zahlen und Foto. Die Zahlen stammen aus dem Unterrichtsmaterial der Lehrkraft
// (Konjunktur und Konjunkturpolitik, 2 Doppelstunden) und sind gerundet; die vier Stimmen aus Thüringen sind erfunden (Szenario).

export const STAND='Dezember 2026';
export const ZAHLEN={
  ifo:90.6,         // ifo-Geschäftsklima November 2026 (Oktober 90,1), höchster Stand seit Frühjahr 2023
  bipQ3:0.1,        // BIP 3. Quartal 2026 zum Vorquartal, ausführliches Ergebnis 25.11.2026 (1. Quartal 0,4 %, 2. Quartal 0,3 %)
  alqTh:6.3,        // Arbeitslosenquote Thüringen November 2026 (Vorjahr 6,2 %)
  leitzins:2.5      // Einlagenzins der EZB seit September 2026
};

export const FOTO={
  hafen:{motiv:'Containerschiff im Hamburger Hafen',src:'img/hafen.jpg',alt:'Großes Containerschiff an den Kränen eines Containerterminals im Hamburger Hafen',
    credit:'Jacob Meissner / Unsplash, Unsplash-Lizenz',link:'https://unsplash.com',lizenz:'https://unsplash.com/license'}
};

/* ---------- Echtes BIP für die Konjunktur-Kurve ----------
   Reales BIP Deutschland, Veränderung zum Vorjahr in %, wie auf der Folie „Konjunkturzyklus: So sehen die Wellen in echt aus“
   (Destatis, Jahreswerte nach der Sommerüberarbeitung 2026; 2026 Prognose des Sachverständigenrats). */
export const BIP={2007:3.0,2008:1.0,2009:-5.7,2010:4.2,2011:3.9,2012:0.4,2013:0.4,2014:2.2,2015:1.5,2016:2.2,2017:2.7,2018:1.0,
  2019:1.1,2020:-4.1,2021:3.7,2022:1.9,2023:-1.0,2024:0.0,2025:0.2,2026:1.3};

/* ---------- Konjunktur-Detektiv: fünf Fallakten mit geschwärztem Jahr ----------
   Zahlen gerundet, wie damals gemeldet (ifo-Geschäftsklima mit dem damaligen Basisjahr). Die Stimmen aus Thüringen sind erfunden,
   die Schlagzeilen nachgestellt. ind.art: frueh, praesenz, spaet; trend: 1 steigt, -1 fällt, 0 seitwärts.
   phase: auf, boom, ab, tief; mittel: beste Antworten (Index in MITTEL), ok: auch vertretbar; m: Rückmeldung zu jedem Mittel. */
export const PHASEN=[
  {id:'auf',t:'Aufschwung',x:.18},{id:'boom',t:'Boom',x:.42},{id:'ab',t:'Abschwung',x:.66},{id:'tief',t:'Tiefpunkt',x:.92}];
export const MITTEL=[
  {icon:'payments',t:'Der Staat gibt Gas',sub:'mehr ausgeben, Prämien zahlen, Steuern auf Zeit senken'},
  {icon:'savings',t:'Der Staat tritt auf die Bremse',sub:'sparen, Hilfsprogramme auslaufen lassen'},
  {icon:'trending_down',t:'Die EZB senkt den Leitzins',sub:'Kredite werden billiger'},
  {icon:'trending_up',t:'Die EZB erhöht den Leitzins',sub:'Kredite werden teurer, die Inflation sinkt'},
  {icon:'factory',t:'Angebotspolitik',sub:'Energiekosten, Steuern und Bürokratie für Firmen dauerhaft senken'}];

export const AKTEN=[
  {jahr:2009,bild:'krise',alt:'Illustration: unverkaufte Neuwagen vor einem stillstehenden Werk, eine Bank mit Riss in der Fassade, ein roter Pfeil stürzt nach unten',
    schlagzeilen:['Bankenpleite in New York: Börsen weltweit im freien Fall','Exporte brechen ein – Maschinenbauer melden fast 40 % weniger Aufträge','Autohändler bleiben auf ihren Neuwagen sitzen'],
    ind:[{art:'frueh',icon:'insights',name:'ifo-Geschäftsklima',wert:'82 Punkte',trend:-1,info:'so tief wie seit Jahrzehnten nicht'},
      {art:'praesenz',icon:'show_chart',name:'BIP',wert:'−5,7 %',trend:-1,info:'zum Vorjahr, stärkster Einbruch seit Gründung der Bundesrepublik'},
      {art:'praesenz',icon:'schedule',name:'Kurzarbeit',wert:'1,4 Mio.',trend:1,info:'Beschäftigte im Mai'},
      {art:'spaet',icon:'groups',name:'Arbeitslose',wert:'3,4 Mio.',trend:1,info:'im Jahresdurchschnitt, leicht gestiegen'},
      {art:'spaet',icon:'sell',name:'Inflation',wert:'0,3 %',trend:-1,info:'die Preise steigen kaum noch'}],
    zitat:{wer:'Thomas, 52, Schichtleiter in einem Autowerk in Eisenach',t:'Wir arbeiten nur noch drei Tage die Woche. Die Bänder stehen still, weil die Händler ihre Autos nicht loswerden.'},
    phase:'tief',phaseE:'Das BIP bricht ein, Kurzarbeit auf Rekordniveau, die Preise steigen kaum: Die Wirtschaft stürzt in den Tiefpunkt.',
    mittel:[0],ok:[2],m:['Genau das ist passiert: Die Nachfrage fehlt, also springt der Staat ein. Er gibt mehr aus, notfalls auf Kredit (antizyklisch).',
      'Sparen in der Krise würde die Nachfrage noch weiter senken. Das wäre prozyklisch und würde den Absturz verstärken.',
      'Auch vertretbar, das ist passiert: Die EZB senkte den Leitzins bis Mai 2009 auf 1 %. Allein reicht das aber nicht, wenn niemand Kredite will.',
      'Höhere Zinsen würden Kredite verteuern, obwohl die Preise kaum steigen. Das würde den Absturz verschärfen.',
      'Angebotspolitik wirkt langsam. Hier fehlen nicht billige Kosten, sondern Kunden, die kaufen.'],
    titel:'Das war 2009: die Weltfinanzkrise',
    text:'Nach der Pleite der US-Bank Lehman Brothers im September 2008 brach der Welthandel ein. Deutschland traf es als Exportland besonders hart.',
    fakten:['Konjunkturpakete I und II mit zusammen rund 80 Mrd. €, unter anderem für Schulen, Straßen und Breitband','Abwrackprämie: 2.500 € für jeden, der sein altes Auto verschrotten ließ und ein neues kaufte, rund 2 Mio. Anträge','Kurzarbeitergeld bis zu 24 Monate: Firmen behielten ihre Leute, statt sie zu entlassen','Die EZB senkte den Leitzins von 4,25 % auf 1 %']},
  {jahr:2011,bild:'boom',alt:'Illustration: Ein Kran hebt einen Container, eine Fabrik raucht aus allen Schornsteinen, ein Banner „Wir stellen ein“ und ein grüner Pfeil nach oben',
    schlagzeilen:['Jobwunder: weniger als 3 Millionen Arbeitslose, erstmals seit 20 Jahren','Maschinenbauer: Auftragsbücher voll bis ins nächste Jahr','Firmen suchen händeringend Fachkräfte'],
    ind:[{art:'frueh',icon:'insights',name:'ifo-Geschäftsklima',wert:'111 Punkte',trend:1,info:'Rekordhoch seit der Wiedervereinigung'},
      {art:'praesenz',icon:'show_chart',name:'BIP',wert:'+3,9 %',trend:1,info:'zum Vorjahr, nach +4,2 % im Jahr davor'},
      {art:'praesenz',icon:'schedule',name:'Kurzarbeit',wert:'0,15 Mio.',trend:-1,info:'kaum noch Kurzarbeit'},
      {art:'spaet',icon:'groups',name:'Arbeitslose',wert:'3,0 Mio.',trend:-1,info:'im Jahresdurchschnitt, so wenige wie seit 20 Jahren nicht'},
      {art:'spaet',icon:'sell',name:'Inflation',wert:'2,2 %',trend:1,info:'die Preise ziehen an'}],
    zitat:{wer:'Anja, 44, Chefin eines Maschinenbauers in Gera',t:'Wir haben Aufträge für ein ganzes Jahr und suchen 30 Leute. Stahl und Kupfer werden jeden Monat teurer.'},
    phase:'boom',phaseE:'Volle Auftragsbücher, Rekordstimmung, Fachkräfte fehlen, die Preise ziehen an: Das ist der Boom.',
    mittel:[1,3],ok:[],m:['Mehr Staatsgeld im Boom heizt die Wirtschaft weiter an. Das wäre prozyklisch, die Preise würden noch stärker steigen.',
      'Richtig: Antizyklisch heißt im Boom bremsen. Der Bund ließ die Konjunkturpakete auslaufen, und die neue Schuldenbremse zwang zum Sparen.',
      'Billigere Kredite im Boom würden noch mehr Nachfrage erzeugen. Die Preise würden weiter steigen.',
      'Richtig, das ist passiert: Die EZB erhöhte den Leitzins im April und im Juli 2011, um die Preise stabil zu halten.',
      'Angebotspolitik schadet hier nicht, hilft aber auch nicht gegen die Überhitzung. Sie wirkt erst in vielen Jahren.'],
    titel:'Das war 2011: der Boom nach der Krise',
    text:'Nach dem Absturz 2009 kam die Wirtschaft schneller zurück als gedacht. Weil die Firmen dank Kurzarbeit ihre Fachkräfte behalten hatten, konnten sie sofort wieder voll produzieren.',
    fakten:['Die EZB erhöhte den Leitzins in zwei Schritten auf 1,5 %','Die Konjunkturpakete liefen aus, die Schuldenbremse im Grundgesetz begrenzt seitdem neue Kredite','Arbeitslosigkeit im Jahresschnitt erstmals seit 1991 unter 3 Mio.','Ende 2011 kam die Eurokrise, und die EZB senkte den Zins schon im November wieder']},
  {jahr:2020,bild:'lockdown',alt:'Illustration: geschlossene Läden mit heruntergelassenen Rollläden und Schild „Geschlossen“, eine leere Straße, in der Luft schweben Viren',
    schlagzeilen:['Läden, Kneipen und Schulen müssen schließen','Rekord: Millionen Beschäftigte zu Hause in Kurzarbeit','Autowerke stoppen die Bänder – es fehlen Teile aus Asien'],
    ind:[{art:'frueh',icon:'insights',name:'ifo-Geschäftsklima',wert:'74 Punkte',trend:-1,info:'tiefster Wert, der je gemessen wurde'},
      {art:'praesenz',icon:'show_chart',name:'BIP',wert:'−4,1 %',trend:-1,info:'zum Vorjahr, im Frühjahr fast −10 % zum Vorquartal'},
      {art:'praesenz',icon:'schedule',name:'Kurzarbeit',wert:'6 Mio.',trend:1,info:'Beschäftigte im April, so viele wie nie'},
      {art:'spaet',icon:'groups',name:'Arbeitslose',wert:'2,7 Mio.',trend:1,info:'im Jahresdurchschnitt, 0,4 Mio. mehr als im Vorjahr'},
      {art:'spaet',icon:'sell',name:'Inflation',wert:'0,5 %',trend:-1,info:'die Preise steigen kaum'}],
    zitat:{wer:'Enrico, 38, Wirt am Fischmarkt in Erfurt',t:'Seit drei Wochen ist alles zu. Meine Leute sitzen zu Hause, zum Glück gibt es Kurzarbeitergeld. Ohne Hilfe vom Staat schaffe ich das nicht.'},
    phase:'tief',phaseE:'Rekord-Kurzarbeit, das BIP stürzt ab, die Stimmung ist so schlecht wie nie: ein Tiefpunkt, ausgelöst durch einen Schock von außen.',
    mittel:[0],ok:[],m:['Genau: Die Nachfrage brach schlagartig weg, der Staat sprang mit Milliarden ein. Das ist antizyklische Nachfragepolitik.',
      'Sparen hätte Tausende Firmen in die Pleite getrieben. In dieser Krise wäre das prozyklisch gewesen.',
      'Gute Idee, aber unmöglich: Der Leitzins lag schon seit Jahren bei 0 %. Die EZB kaufte stattdessen Anleihen für rund 1,85 Billionen €.',
      'Höhere Zinsen hätten Firmen, die ohnehin kein Geld verdienten, zusätzlich belastet.',
      'Die Firmen hatten keine zu hohen Kosten, sondern durften gar nicht öffnen. Angebotspolitik hilft hier nicht schnell genug.'],
    titel:'Das war 2020: die Corona-Pandemie',
    text:'Um das Virus zu bremsen, mussten Läden, Gaststätten und Schulen schließen. Weltweit rissen Lieferketten. Es war ein Schock von außen, keine normale Konjunkturwelle.',
    fakten:['Kurzarbeitergeld für bis zu 6 Mio. Beschäftigte','Mehrwertsteuer von Juli bis Dezember 2020 von 19 auf 16 % gesenkt','Kinderbonus von 300 € pro Kind und Überbrückungshilfen für Firmen','Die EZB kaufte mit einem Notprogramm Anleihen, weil der Leitzins schon bei 0 % lag']},
  {jahr:2022,bild:'energie',alt:'Illustration: eine große blaue Gasflamme, daneben ein Preisschild mit steigendem Pfeil und ein Thermometer, das rot glüht',
    schlagzeilen:['Gaspreis für Neukunden vervielfacht','Inflation so hoch wie seit 70 Jahren nicht','Industrie drosselt Produktion: „Wir können uns die Energie nicht mehr leisten“'],
    ind:[{art:'frueh',icon:'insights',name:'ifo-Geschäftsklima',wert:'84 Punkte',trend:-1,info:'im September stark gefallen'},
      {art:'praesenz',icon:'show_chart',name:'BIP',wert:'+1,9 %',trend:-1,info:'zum Vorjahr, im Lauf des Jahres immer schwächer'},
      {art:'praesenz',icon:'local_fire_department',name:'Gaspreis',wert:'×5',trend:1,info:'für Neukunden im Herbst gegenüber dem Vorjahr'},
      {art:'spaet',icon:'groups',name:'Arbeitslose',wert:'2,4 Mio.',trend:0,info:'im Jahresdurchschnitt, noch stabil'},
      {art:'spaet',icon:'sell',name:'Inflation',wert:'6,9 %',trend:1,info:'im Jahresdurchschnitt, im Herbst fast 9 %'}],
    zitat:{wer:'Mandy, 41, Bäckermeisterin in Gotha',t:'Mein neuer Gasvertrag kostet das Fünffache. Ich muss die Brötchen teurer machen, und trotzdem bleibt fast nichts übrig.'},
    phase:'ab',phaseE:'Das Wachstum wird schwächer, die Stimmung kippt, aber noch steigen die Arbeitslosen kaum: Abschwung, und das bei hoher Inflation.',
    mittel:[3],ok:[0],m:['Teils vertretbar, das ist auch passiert: Tankrabatt, 9-Euro-Ticket und Gaspreisbremse entlasteten die Menschen. Mehr Staatsgeld kann die Inflation aber weiter anheizen.',
      'Sparen hätte die Menschen mit den hohen Rechnungen allein gelassen und den Abschwung verstärkt.',
      'Billigere Kredite hätten die Inflation weiter angeheizt. Die Preise stiegen ja ohnehin schon stark.',
      'Richtig, das ist passiert: Die EZB erhöhte ab Juli 2022 den Leitzins in großen Schritten, obwohl die Wirtschaft schwächelte. Ein klassischer Zielkonflikt zwischen Wachstum und stabilen Preisen.',
      'Günstigere Energie für Firmen wäre gut, aber über Nacht ging das nicht: Neue Gaslieferungen und Windräder brauchen Zeit.'],
    titel:'Das war 2022: die Energiekrise',
    text:'Nach dem russischen Angriff auf die Ukraine floss immer weniger Gas nach Deutschland, ab Ende August gar keins mehr durch Nord Stream 1. Energie wurde extrem teuer.',
    fakten:['Die EZB erhöhte den Leitzins von 0 % bis September 2023 auf 4,5 % (Einlagenzins 4 %)','Entlastungspakete: Tankrabatt, 9-Euro-Ticket, Energiepreispauschale von 300 €','Gas- und Strompreisbremse ab 2023','Neue Flüssiggas-Terminals an der Küste in Rekordzeit gebaut']},
  {jahr:2023,bild:'flaute',alt:'Illustration: eine Fabrik ohne Rauch, eine Schnecke kriecht über eine flache Linie, ein schweres Gewicht mit Prozentzeichen drückt auf einen Kran',
    schlagzeilen:['„Kranker Mann Europas“? Deutschland als einzige große Volkswirtschaft im Minus','Industrie produziert weniger, Bauanträge brechen ein','Hohe Zinsen: Häuslebauer und Firmen verschieben Projekte'],
    ind:[{art:'frueh',icon:'insights',name:'ifo-Geschäftsklima',wert:'86 Punkte',trend:-1,info:'seit Monaten im Sinkflug'},
      {art:'praesenz',icon:'show_chart',name:'BIP',wert:'−1,0 %',trend:-1,info:'zum Vorjahr'},
      {art:'praesenz',icon:'percent',name:'Leitzins',wert:'4,5 %',trend:1,info:'so hoch wie seit 2001 nicht'},
      {art:'spaet',icon:'groups',name:'Arbeitslose',wert:'2,6 Mio.',trend:1,info:'im Jahresdurchschnitt, 0,2 Mio. mehr als im Vorjahr'},
      {art:'spaet',icon:'sell',name:'Inflation',wert:'5,9 %',trend:-1,info:'hoch, aber langsam sinkend'}],
    zitat:{wer:'Steffen, 49, Geschäftsführer eines Zulieferers für Kunststoffteile in Ilmenau',t:'Unsere Kunden bestellen weniger, der Strom ist doppelt so teuer wie vor drei Jahren, und der Kredit für die neue Halle kostet 5 % Zinsen. Die Halle bauen wir erst mal nicht.'},
    phase:'tief',phaseE:'Das BIP schrumpft, die Industrie produziert weniger, die Arbeitslosen nehmen zu: Die Wirtschaft steckt im Tiefpunkt, die Preise sind trotzdem noch hoch.',
    mittel:[4],ok:[],m:['Hier gab es eine Grenze: Im November 2023 kippte das Bundesverfassungsgericht 60 Mrd. € an Krediten im Haushalt. Neue Milliardenprogramme waren nicht drin, und sie hätten die Inflation angeheizt.',
      'Noch mehr sparen in der Flaute hätte die Nachfrage weiter gesenkt.',
      'Die Inflation lag noch bei fast 6 %. Die EZB wartete deshalb bis Juni 2024, bevor sie den Zins senkte.',
      'Die Zinsen waren schon sehr hoch, genau sie bremsten die Investitionen.',
      'Richtig: Die Firmen litten unter hohen Kosten. Der Staat senkte für 2024 die Stromsteuer für die Industrie und beschloss das Wachstumschancengesetz mit besseren Abschreibungen. Das ist Angebotspolitik.'],
    titel:'Das war 2023: Flaute mit hohen Zinsen',
    text:'Hohe Energiepreise, hohe Zinsen und eine schwache Weltwirtschaft drückten auf die Industrie. Staat und EZB hatten kaum Spielraum: Die Inflation war noch zu hoch für billiges Geld.',
    fakten:['Stromsteuer für Industrie und Landwirtschaft ab 2024 auf das europäische Minimum gesenkt','Wachstumschancengesetz: Firmen können Investitionen schneller von der Steuer absetzen','Die EZB senkte den Leitzins erst ab Juni 2024','Erst das Sondervermögen von 500 Mrd. € (2025) brachte wieder große Staatsausgaben']}
];

/* ---------- Achterbahn-Ingenieur: acht Abschnitte (Szenario) ----------
   s: Schock auf die Nachfrage (− Gefälle, + Steigung), p: Preisschub (z. B. teure Energie). Die Vorschau ist der Frühindikator. */
export const BAHN={firma:'Saale-Rad',ort:'Rudolstadt',leute:20,alq:6.3,
  abschnitte:[
    {t:'Ruhige Fahrt',vorschau:'Die Aufträge laufen normal.',icon:'pedal_bike',s:0,p:0},
    {t:'Exportflaute',vorschau:'Händler in Frankreich und Italien bestellen weniger Räder.',icon:'local_shipping',s:-1.5,p:0},
    {t:'Energieschock',vorschau:'Strom und Gas werden plötzlich viel teurer.',icon:'bolt',s:-2,p:1.5},
    {t:'Zögern',vorschau:'Viele Firmen verschieben ihre Investitionen.',icon:'hourglass_top',s:-0.5,p:0.5},
    {t:'Die Welt erholt sich',vorschau:'Die Exporte ziehen wieder an.',icon:'public',s:1,p:0},
    {t:'Bauboom',vorschau:'Städte bestellen Dienstfahrräder und bauen Radwege.',icon:'construction',s:2,p:0},
    {t:'E-Bike-Hype',vorschau:'Alle wollen ein neues E-Bike.',icon:'electric_scooter',s:1,p:0},
    {t:'Zielgerade',vorschau:'Die Nachfrage normalisiert sich.',icon:'flag',s:0,p:0}]};
