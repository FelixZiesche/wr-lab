// Lernwerkstatt Umweltpolitik (Klasse 11): Werkzeuge der Umweltpolitik, Hemmnisse und Klimageld als Hefteinträge zum
// Wiederholen und ein Wissenscheck, den die Lehrkraft im Lernraum als Klassen-Quiz spielen kann.
// Gerüst, Navigation und Aufgaben-Bausteine kommen aus /shared/, hier stehen nur die Inhalte.
import { $, $$, esc, fmt } from '../shared/js/ui.js';
import { createWerkstatt } from '../shared/js/werkstatt.js';
import { schreibfeld, lueckentext, wissenscheck, impuls, zuordnen, test } from '../shared/js/aufgaben.js';
import { STAND, ZAHLEN, FOTO } from './daten.js';
import { HINWEISE, WAND, IMPULS } from './wand.js';
import { WISSENSCHECK } from './wissenscheck.js';
import { boerseHTML, bindBoerse, BOERSE } from './boerse.js';

const P='uw';

/* ---------- Merksätze ---------- */
const MS={
  instrumente:['Umweltpolitik will externe Kosten wie Klimaschäden dem Verursacher anlasten. Ge- und Verbote wirken schnell und sicher, sind aber starr.',
    'Abgaben und Emissionshandel geben CO2 einen Preis: Bei der Abgabe ist der Preis fest, beim Emissionshandel die Menge. Weil Firmen Zertifikate handeln, wird CO2 dort gespart, wo es am billigsten ist.'],
  emissionshandel:BOERSE.merksatz,
  hemmnisse:['Hemmnisse der Umweltpolitik sind Standortwettbewerb (Carbon Leakage), soziale Härten, fehlende Akzeptanz durch Zielkonflikte und Trittbrettfahrer.',
    'Ein Klimageld zahlt die Einnahmen aus dem CO2-Preis pro Kopf zurück: Wer wenig CO2 verursacht, bekommt mehr zurück, als er zahlt. Wer nicht ausweichen kann, braucht zusätzlich gezielte Hilfe.']
};

/* ---------- Glossar ---------- */
const GLOSS=[
  ['Akzeptanz','Zustimmung der Bürger zu einer Maßnahme. Steigen die Preise, kippt oft die Stimmung, und die Politik bremst oder verschiebt Maßnahmen.'],
  ['Carbon Leakage','Ist CO2 nur bei uns teuer, wandert Produktion in Länder ab, in denen CO2 billiger ist. Das CO2 entsteht dann eben dort.'],
  ['CO2-Abgabe','Fester Preis je Tonne CO2, den der Staat festlegt, zum Beispiel auf Benzin und Heizöl. Der Preis ist planbar, wie stark der Ausstoß sinkt, ist unsicher.'],
  ['CO2-Grenzausgleich (CBAM)','Seit 2026 zahlt, wer Stahl, Zement oder Aluminium in die EU einführt, den CO2-Preis nach. So soll Carbon Leakage verhindert werden.'],
  ['Emissionshandel (Cap and Trade)','Der Staat legt eine Obergrenze für den CO2-Ausstoß fest und gibt so viele Zertifikate aus. Firmen handeln sie, der Preis bildet sich am Markt.'],
  ['Externe Kosten','Kosten, die nicht der Verursacher trägt, sondern andere: die Natur, Menschen anderswo oder künftige Generationen.'],
  ['Ge- und Verbote','Der Staat schreibt vor oder verbietet, zum Beispiel Grenzwerte für Neuwagen oder das Verbot von Plastik-Strohhalmen (Ordnungsrecht).'],
  ['Klimageld','Idee, die Einnahmen aus dem CO2-Preis pro Kopf an alle zurückzuzahlen (rund 190 € pro Person und Jahr). Im März 2026 lehnte der Bundestag einen Antrag dazu ab.'],
  ['Kosteneffizienz','Ein Ziel wird mit möglichst geringen Kosten erreicht. Im Emissionshandel wird CO2 dort gespart, wo es am wenigsten kostet.'],
  ['Lenkungswirkung','Ein Preis verändert das Verhalten: Wird CO2 teurer, lohnt es sich, Energie zu sparen oder auf Klimafreundliches umzusteigen.'],
  ['Öffentliches Gut','Ein Gut, von dem niemand ausgeschlossen werden kann, zum Beispiel ein stabiles Klima. Daraus entsteht das Trittbrettfahrer-Problem.'],
  ['Soziale Härte','Der CO2-Preis trifft Menschen mit wenig Geld, Pendler und Bewohner alter Häuser am stärksten, weil sie kaum ausweichen können (regressive Wirkung).'],
  ['Subvention','Zuschuss des Staates für Klimafreundliches, zum Beispiel für eine Wärmepumpe oder das Deutschlandticket. Beliebt, aber teuer für den Staat.'],
  ['Trittbrettfahrer','Wer nichts zum Klimaschutz beiträgt, profitiert trotzdem vom Klimaschutz der anderen. Wenn alle so denken, passiert zu wenig.'],
  ['Verursacherprinzip','Wer einen Schaden verursacht, soll auch dafür bezahlen. Umweltpolitik will externe Kosten dem Verursacher anlasten.'],
  ['Zertifikat','Berechtigung, eine Tonne CO2 auszustoßen. Wer mehr ausstößt, als er Zertifikate hat, muss welche dazukaufen, sonst droht eine Strafe.'],
  ['Zielkonflikt','Zwei Ziele lassen sich nicht gleichzeitig erreichen, zum Beispiel Klimaschutz gegen niedrige Preise und sichere Arbeitsplätze.']
];

/* ---------- Kapitel und Bereiche ---------- */
const CH={1:['Kapitel 1 – Werkzeuge der Umweltpolitik','Ge- und Verbote, CO2-Preis, Emissionshandel'],2:['Kapitel 2 – Hemmnisse und Klimageld','Warum es so schwer ist und wer die Kosten trägt'],
  3:['Kapitel 3 – Wissenscheck','Allein oder als Klassen-Quiz mit Rangliste']};
const DEST=[
  {id:'start',icon:'home',label:'Start',title:'Lernwerkstatt Umweltpolitik',kurz:'Umweltpolitik',render:startHTML},
  {id:'werkzeuge',icon:'construction',label:'Werkzeuge',title:'Werkzeuge der Umweltpolitik',kurz:'Werkzeuge',ch:[1],desc:'Fingerprobe, Hefteintrag und das Planspiel CO2-Börse Thüringen'},
  {id:'hemmnis',icon:'balance',label:'Hemmnisse',title:'Hemmnisse und Klimageld',kurz:'Hemmnisse',ch:[2],desc:'Vier Fälle, vier Hemmnisse und der Hefteintrag'},
  {id:'wissen',icon:'school',label:'Wissen',title:'Wissenscheck und Begriffe',ch:[3],render:wissenHTML,desc:'Wissenscheck mit Klassen-Quiz und Fachbegriffe'}
];
const dot=k=>`<span class="uw-dot ${k}" aria-hidden="true"></span>`;

const W=createWerkstatt({
  thema:'umweltpolitik',
  speicher:P,
  logo:'<svg aria-hidden="true" width="40" height="40" viewBox="0 0 42 42"><path d="M10 26c0-9 7-15 22-16-1 13-7 20-16 20-2 0-4-.5-6-1.5" fill="none" stroke="var(--md-primary)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M9 33c4-6 9-11 15-14" fill="none" stroke="var(--md-uw-i)" stroke-width="3.2" stroke-linecap="round"/></svg>',
  bereiche:DEST,
  kapitel:CH,
  merksaetze:MS,
  wissenTitel:'Mein Umweltpolitik-Wissen',
  glossar:GLOSS,
  punkte:x=>x.farben.map(dot).join(''),
  beimZeigen(id,v){
    $$('[data-uw-tool]',v).forEach(b=>b.addEventListener('click',()=>openTool(b.dataset.uwTool)));
    if($('#reset',v)){
      $('#reset',v).addEventListener('click',()=>{$('#reset-confirm',v).hidden=false});
      $('#reset-no',v).addEventListener('click',()=>{$('#reset-confirm',v).hidden=true});
      $('#reset-yes',v).addEventListener('click',()=>W.resetWissen());
    }
  }
});
const {tool,erkHTML,bindErk,openTool,chapterHTML}=W;

/* ---------- Foto mit Bildnachweis ---------- */
function nachweis(k){const f=FOTO[k];const [wer,lizenz]=f.credit.split(', ');
  return `Foto: <a href="${f.link}" rel="noopener" target="_blank">${esc(wer)}</a>, <a href="${f.lizenz}" rel="noopener" target="_blank">${esc(lizenz)}</a>`}

/* 1 Werkzeuge der Umweltpolitik */
tool({id:'instrumente',ch:1,farben:['i'],hinweise:HINWEISE.instrumente,title:'Die Werkzeuge der Umweltpolitik',sub:'Fingerprobe: Welches Werkzeug ist das? Dazu der Hefteintrag zu den Instrumenten',
html(){return `<p class="task"><b>Auftrag:</b> Ordne jeden Fall einem Werkzeug zu. Vervollständige dann den Hefteintrag, er ist derselbe wie auf deinem Arbeitsblatt.</p>
${zuordnen({id:'uw-fingerprobe',frage:'Fingerprobe: Welches Werkzeug der Umweltpolitik ist das?',
  faecher:[{id:'verbot',t:'Ge- und Verbote',info:'Der Staat schreibt vor oder verbietet, zum Beispiel mit Grenzwerten.'},
    {id:'abgabe',t:'Abgaben, Steuern',info:'Ein fester Preis je Tonne CO2 oder eine höhere Steuer für mehr Ausstoß.'},
    {id:'handel',t:'Emissionshandel',info:'Obergrenze für den Ausstoß, Firmen handeln Zertifikate.'},
    {id:'subvention',t:'Subventionen',info:'Der Staat zahlt Zuschüsse für Klimafreundliches.'},
    {id:'info',t:'Information',info:'Kennzeichnung und Aufklärung, die Entscheidung bleibt freiwillig.'}],
  karten:[{t:'Der Staat zahlt Milliarden dazu, damit das Deutschlandticket bezahlbar bleibt.',f:'subvention',e:'Ein Zuschuss für klimafreundliches Fahren.'},
    {t:'Neue Autos dürfen im Schnitt nur eine bestimmte Menge CO2 je Kilometer ausstoßen.',f:'verbot',e:'Ein Grenzwert ist ein Gebot: Der Staat schreibt vor.'},
    {t:'Ein Stahlwerk muss für jede Tonne CO2 ein Zertifikat abgeben und kauft welche dazu.',f:'handel',e:'Zertifikate unter einer Obergrenze: Emissionshandel.'},
    {t:'Der „Blaue Engel“ zeigt besonders umweltfreundliche Produkte.',f:'info',e:'Ein Umweltzeichen informiert, gekauft wird freiwillig.'},
    {t:'Wer ein Auto mit hohem CO2-Ausstoß hat, zahlt mehr Kfz-Steuer.',f:'abgabe',e:'Mehr Ausstoß, höhere Steuer: eine Abgabe.'}]})}
${lueckentext({id:'uw-instrumente-lt',titel:'Hefteintrag: Instrumente der Umweltpolitik',saetze:[
  'Umweltpolitik will externe Kosten wie Klimaschäden dem [Verursacher] anlasten (Verursacherprinzip).',
  'Ge- und Verbote wirken schnell und sicher, sind aber starr und geben keinen [Anreiz], mehr zu tun als vorgeschrieben.',
  'Abgaben und Emissionshandel geben CO2 einen [Preis]. Bei einer Abgabe legt der Staat den Preis fest, die Menge bleibt unsicher.',
  'Beim Emissionshandel ist es umgekehrt: Die Menge ist sicher, der Preis [schwankt]. Weil Firmen Zertifikate handeln, wird CO2 dort gespart, wo es am [billigsten] ist.',
  'Subventionen und Information setzen Anreize, sind aber teuer oder wirken nur [freiwillig].']})}
${schreibfeld(WAND.instrumente)}
${impuls(IMPULS.instrumente)}
${erkHTML('instrumente')}`},
init(root){bindErk(root)}});

/* 2 CO2-Börse Thüringen: Planspiel zum Emissionshandel (boerse.js), allein oder live mit der Klasse */
tool({id:'emissionshandel',ch:1,farben:['i'],hinweise:BOERSE.hinweise,title:'CO2-Börse Thüringen',sub:'Planspiel: Du leitest ein Werk. Selbst CO2 einsparen oder Zertifikate kaufen? Drei Jahre, der Deckel sinkt',
html(){return `<p class="task"><b>Auftrag:</b> Leite dein Werk drei Jahre lang durch den Emissionshandel. Entscheide jedes Jahr, wie viel CO2 du selbst einsparst und zu welchem Preis du Zertifikate kaufst oder verkaufst. Am Ende zählt, wer am günstigsten durchkommt.</p>
${boerseHTML()}
${schreibfeld(BOERSE.wand)}
${impuls(BOERSE.impuls)}
${erkHTML('emissionshandel')}`},
init(root){bindBoerse(root);bindErk(root)}});

/* 3 Hemmnisse und Klimageld */
tool({id:'hemmnisse',ch:2,farben:['h'],hinweise:HINWEISE.hemmnisse,title:'Hemmnisse und Klimageld',sub:'Welches Hemmnis steckt dahinter? Vier Fälle und der Hefteintrag zu den Hemmnissen',
html(){return `<p class="task"><b>Auftrag:</b> Entscheide bei jedem Fall, welches Hemmnis dahintersteckt. Du kannst nur einmal prüfen. Vervollständige dann den Hefteintrag.</p>
${test({id:'uw-hemmnis-test',titel:'Welches Hemmnis steckt dahinter?',fragen:[
  {f:'Speditionen aus Polen tanken billiger, Firmen aus Apolda verlieren Aufträge.',o:['Standortwettbewerb (Carbon Leakage)','Soziale Härte','Trittbrettfahrer'],r:0,
    e:'Ist CO2 nur bei uns teuer, wandert Produktion ab. Die EU erhebt deshalb seit 2026 einen CO2-Grenzausgleich auf Importe wie Stahl und Zement.'},
  {f:'Familie Köhler heizt mit Öl im alten Haus und zahlt 410 € CO2-Preis im Jahr, eine Familie mit Gas in einer sanierten Wohnung nur 100 €.',o:['Akzeptanz','Soziale Härte','Carbon Leakage'],r:1,
    e:'Wer wenig Geld hat, pendelt oder alt wohnt, kann kaum ausweichen. Der Preis trifft Menschen mit wenig Geld stärker.'},
  {f:'Thüringen will den CO2-Preis aussetzen, der Bundestag friert ihn für 2027 ein.',o:['Trittbrettfahrer','Standortwettbewerb','Akzeptanz und Zielkonflikte'],r:2,
    e:'Klimaschutz steht gegen niedrige Preise und sichere Jobs. Ohne Zustimmung der Bürger bremst oder verschiebt die Politik Maßnahmen.'},
  {f:'„Deutschland allein rettet das Klima nicht.“',o:['Trittbrettfahrer','Soziale Härte','Akzeptanz und Zielkonflikte'],r:0,
    e:'Klima ist ein globales öffentliches Gut: Wer nichts tut, profitiert trotzdem. Nur rund 1,5 % des weltweiten CO2 kommen aus Deutschland.'}]})}
${lueckentext({id:'uw-hemmnisse-lt',titel:'Hefteintrag: Hemmnisse der Umweltpolitik',saetze:[
  'Standortwettbewerb: Ist CO2 nur bei uns teuer, wandert Produktion ins Ausland ab ([Carbon Leakage]). Die EU erhebt deshalb seit 2026 einen CO2-[Grenzausgleich] auf Importe.',
  'Soziale Härten: Der CO2-Preis trifft Menschen mit wenig Geld, [Pendler] und Bewohner alter Häuser am stärksten, weil sie kaum [ausweichen] können.',
  'Akzeptanz und Zielkonflikte: Klimaschutz steht gegen niedrige Preise und sichere Jobs. Ohne [Zustimmung] der Bürger bremst oder verschiebt die Politik Maßnahmen, etwa den CO2-Preis 2027.',
  'Trittbrettfahrer: Klimaschutz nützt [allen] Ländern, auch denen, die nichts tun.',
  'Ein Klimageld zahlt die Einnahmen [pro Kopf] zurück. Wer wenig CO2 verursacht, bekommt mehr zurück, als er zahlt.']})}
${schreibfeld(WAND.hemmnisse)}
${impuls(IMPULS.hemmnisse)}
${erkHTML('hemmnisse')}`},
init(root){bindErk(root)}});

/* 4 Wissenscheck */
tool({id:'wissenscheck',ch:3,farben:['i','h'],hinweise:HINWEISE.wissenscheck,title:'Wissenscheck',sub:`${WISSENSCHECK.aufgaben.length} Aufgaben in drei Stufen mit Feedback zu jeder Antwort – auch als Klassen-Quiz im Lernraum`,
html(){return `<p class="task"><b>Auftrag:</b> Prüfe dein Wissen in drei Stufen: Grundlagen, Anwenden, Beurteilen. Läuft ein Lernraum, kann eure Lehrkraft den Wissenscheck als Klassen-Quiz starten.</p>
${wissenscheck(WISSENSCHECK)}`},
init(){}});

/* ---------- Startseite und Wissen ---------- */
function startHTML(){
  return `<section class="banner"><img src="${FOTO.tankstelle.src}" alt="${esc(FOTO.tankstelle.alt)}"><span class="credit">${nachweis('tankstelle')}</span>
    <div class="banner-text"><p class="eyebrow">Leitfrage · Klasse 11 · Nachhaltigkeit</p><h2>Wie bringt der Staat CO2 einen Preis – und warum ist das so schwer?</h2></div></section>
  <section class="uw-start-grid">
    <div class="stack">
      <div class="uw-zahl"><p class="display-s num">${fmt(ZAHLEN.koehlerZahlt,0)} €</p><p>CO2-Preis zahlt Familie Köhler aus einem Dorf bei Apolda im Jahr: fürs Heizöl im alten Haus und fürs Pendeln nach Jena. Ist das gerecht?<span class="small muted" style="display:block">Szenario mit den Zahlen aus dem Unterricht, Stand ${STAND}</span></p></div>
      <p class="body-l">Verbot, Steuer oder Handel mit Zertifikaten: Der Staat hat mehrere Werkzeuge, um Klimaschäden dem Verursacher anzulasten. Wiederhole die Hefteinträge und teste dein Wissen, allein oder als Klassen-Quiz mit Rangliste.</p>
      <div class="cta"><button class="fab" type="button" data-uw-tool="wissenscheck"><span class="ms" aria-hidden="true">quiz</span>Wissenscheck</button><button class="btn outlined" type="button" data-uw-tool="emissionshandel"><span class="ms" aria-hidden="true">factory</span>CO2-Börse spielen</button><button class="btn outlined" type="button" data-uw-tool="instrumente"><span class="ms" aria-hidden="true">construction</span>Werkzeuge wiederholen</button></div></div>
    <div class="panel stack"><h3 class="title-m">Was du danach kannst</h3><ul class="lernziele">
      <li><span class="ms" aria-hidden="true">check_circle</span><span>Externe Kosten erklären und die fünf Werkzeuge der Umweltpolitik unterscheiden</span></li>
      <li><span class="ms" aria-hidden="true">check_circle</span><span>Erklären, warum der Emissionshandel CO2 dort einspart, wo es am billigsten ist</span></li>
      <li><span class="ms" aria-hidden="true">check_circle</span><span>Hemmnisse wie Carbon Leakage, soziale Härten, Akzeptanz und Trittbrettfahrer erkennen</span></li>
      <li><span class="ms" aria-hidden="true">check_circle</span><span>Beurteilen, ob ein CO2-Preis mit Klimageld gerecht ist</span></li></ul></div>
  </section>
  ${chapterHTML(3)}
  <div class="dest-cards">${DEST.slice(1).map(d=>`<button class="dest" type="button" data-dest="${d.id}"><span class="ic"><span class="ms" aria-hidden="true">${d.icon}</span></span><span><span class="title-m">${d.label}</span><span class="small muted" style="display:block">${d.desc}</span></span></button>`).join('')}</div>`;
}
const QUELLEN=[
  'Unterrichtsmaterial der Lehrkraft: Reihe „Wandel und Transformation“, Woche 3 Umweltpolitik (Folien, Arbeitsblatt, Hefteinträge; Zahlen gerundet)',
  'CO2-Preis für Wärme und Verkehr (Brennstoffemissionshandelsgesetz): 2026 zwischen 55 und 65 € je Tonne, vom Bundestag für 2027 eingefroren (Oktober 2026)',
  'Tankrabatt vom 1. Oktober bis 31. Dezember 2026: Energiesteuer 14,04 Cent je Liter niedriger, mit Mehrwertsteuer bis zu 17 Cent',
  'Deutscher Bundestag: Antrag zum Klimageld abgelehnt (Sitzung vom 20. März 2026); Bundesrat: Antrag des Freistaats Thüringen, die CO2-Bepreisung auszusetzen (Juni 2026)',
  'Europäische Union: CO2-Grenzausgleichssystem (CBAM), seit 1. Januar 2026 in der endgültigen Phase',
  'CO2-Börse Thüringen (Szenario): Alle Werke sind erfunden, Kosten je eingesparter Tonne vereinfacht (30 bis 120 €). Zum Vergleich: EU-Emissionshandel Anfang November 2026 rund 90 € je Tonne (ICE, Terminkontrakt Dezember); Strafe für fehlende Zertifikate in der EU 100 € je Tonne; Emissionen der Anlagen in Deutschland seit 2005 fast halbiert (Umweltbundesamt, 2025)',
  'Lehrplan Wirtschaft und Recht, Gymnasium Thüringen: Klasse 11/12, Aktuelle und zukünftige Herausforderungen (4.1.2), Nachhaltigkeit: externe Effekte, Umweltpolitik und Hemmnisse'];
function sourcesHTML(){return `<section class="panel sources"><h3 class="title-m" style="color:var(--md-on-surface)">Quellen (Stand ${STAND})</h3><ul>${QUELLEN.map(q=>`<li>${q}</li>`).join('')}
  <li>Fotos: ${Object.values(FOTO).map(f=>`${esc(f.motiv)}: <a href="${f.link}" rel="noopener" target="_blank">${esc(f.credit.split(', ')[0])}</a> (<a href="${f.lizenz}" rel="noopener" target="_blank">${esc(f.credit.split(', ')[1])}</a>)`).join(' · ')}</li>
  <li>Familie Köhler, Paar Lehmann, Glaswerk A und Kalkwerk B sind erfunden (Szenario). Die Beträge entsprechen dem Unterrichtsmaterial.</li></ul>
  <p>Merksätze und Ergebnisse werden nur in diesem Browser gespeichert. Im Lernraum gehen beim Wissenscheck und im Klassen-Quiz nur Punkte und die gewählte Antwort als kleine Zahl an die Datenbank des Raums.</p>
  <div class="row"><button class="btn outlined small" id="reset" type="button"><span class="ms" aria-hidden="true">restart_alt</span>Merksätze zurücksetzen</button><span id="reset-confirm" class="row" hidden><button class="btn primary small" id="reset-yes" type="button">Ja, alles zurücksetzen</button><button class="btn text small" id="reset-no" type="button">Abbrechen</button></span></div></section>`}
function wissenHTML(){const alle=['i','h'].map(dot).join('');
  return chapterHTML(3,`<button class="card" type="button" data-open="glossar"><span class="dots">${alle}</span><h3 class="title-m">Begriffe nachschlagen</h3><p>${GLOSS.length} Fachbegriffe mit Suche</p><span class="go">Öffnen<span class="ms sm" aria-hidden="true">arrow_forward</span></span></button><button class="card" type="button" data-open="wissen"><span class="dots">${alle}</span><h3 class="title-m">Mein Umweltpolitik-Wissen</h3><p>Alle Merksätze als Hefteintrag sammeln und kopieren</p><span class="go">Öffnen<span class="ms sm" aria-hidden="true">arrow_forward</span></span></button>`)+sourcesHTML()}

W.start();
