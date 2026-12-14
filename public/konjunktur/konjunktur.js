// Lernwerkstatt Konjunktur und Konjunkturpolitik (Klasse 11): Diagnose (Konjunkturzyklus, Indikatoren) und Therapie
// (Nachfrage-, Angebots- und Geldpolitik) als Hefteinträge zum Wiederholen und ein Wissenscheck, den die Lehrkraft
// im Lernraum als Klassen-Quiz spielen kann. Gerüst, Navigation und Aufgaben-Bausteine kommen aus /shared/.
import { $, $$, esc, fmt } from '../shared/js/ui.js';
import { createWerkstatt } from '../shared/js/werkstatt.js';
import { schreibfeld, lueckentext, wissenscheck, impuls, zuordnen, test } from '../shared/js/aufgaben.js';
import { STAND, ZAHLEN, FOTO } from './daten.js';
import { HINWEISE, WAND, IMPULS } from './wand.js';
import { WISSENSCHECK } from './wissenscheck.js';
import { detektiv, bindDetektiv } from './detektiv.js';
import { achterbahn, bindAchterbahn } from './achterbahn.js';

const P='kj';

/* ---------- Merksätze ---------- */
const MS={
  detektiv:['Die Phase erkennt man nie an einer Zahl allein: Früh-, Präsenz- und Spätindikatoren ergeben zusammen das Bild, wie bei einem Detektiv die Beweisstücke.',
    'Jede Krise braucht ihre eigene Therapie: Fehlt Nachfrage (2009, 2020), gibt der Staat Gas. Steigen die Preise (2011, 2022), bremst die EZB mit höheren Zinsen. Drücken die Kosten (2023), hilft Angebotspolitik.'],
  achterbahn:['Konjunkturpolitik wirkt mit Verzögerung: Staatsausgaben nach einigen Monaten, der Leitzins oft erst nach ein bis zwei Jahren. Wer zu spät gegensteuert oder zu lange Gas gibt, verstärkt den nächsten Ausschlag (prozyklisch).',
    'Antizyklisch heißt: im Abschwung früh Gas geben und im Aufschwung rechtzeitig bremsen. Bei einem Energieschock entsteht ein Zielkonflikt zwischen Wachstum und stabilen Preisen.'],
  zyklus:['Konjunktur sind die Schwankungen der Wirtschaft um den langfristigen Wachstumstrend. Ein Zyklus hat vier Phasen: Aufschwung, Boom, Abschwung und Tiefpunkt.',
    'Frühindikatoren wie das ifo-Geschäftsklima zeigen die künftige Entwicklung, Präsenzindikatoren wie das BIP die aktuelle Lage, Spätindikatoren wie die Arbeitslosenquote reagieren verzögert.'],
  wege:['Nachfragepolitik: Der Staat gibt in der Krise mehr aus, notfalls auf Kredit, und spart im Boom (antizyklisch). Angebotspolitik verbessert dauerhaft die Bedingungen für Unternehmen.',
    'Geldpolitik macht die unabhängige EZB über den Leitzins. Grenzen sind die Wirkungsverzögerung und Zielkonflikte, etwa zwischen Wachstum und stabilen Preisen.']
};

/* ---------- Glossar ---------- */
const GLOSS=[
  ['Abschwung (Rezession)','Phase, in der Produktion und Aufträge sinken und Firmen nicht mehr einstellen. Ökonomen sprechen von Rezession, wenn das BIP zwei Quartale hintereinander schrumpft.'],
  ['Angebotspolitik','Der Staat verbessert dauerhaft die Bedingungen für Unternehmen, zum Beispiel durch niedrigere Steuern und Energiekosten und weniger Bürokratie. Wirkt langsam, dafür dauerhaft.'],
  ['Antizyklisch','Gegen den Zyklus handeln: In der Krise gibt der Staat mehr aus, im Boom spart er.'],
  ['Aufschwung (Expansion)','Phase, in der Produktion, Beschäftigung und Preise steigen und die Stimmung zuversichtlich wird.'],
  ['Boom (Hochkonjunktur)','Höhepunkt des Zyklus: Die Betriebe sind voll ausgelastet, Fachkräfte fehlen, die Preise steigen stark.'],
  ['Bruttoinlandsprodukt (BIP)','Wert aller Waren und Dienstleistungen, die in einem Jahr im Inland hergestellt werden. Seine reale Wachstumsrate ist das wichtigste Maß der Konjunktur.'],
  ['EZB','Europäische Zentralbank in Frankfurt am Main. Sie ist unabhängig und sorgt für stabile Preise in den 21 Ländern mit dem Euro (Ziel: 2 % Inflation).'],
  ['Frühindikator','Kennzahl, die der Konjunktur vorausläuft, zum Beispiel das ifo-Geschäftsklima oder der Auftragseingang.'],
  ['ifo-Geschäftsklima','Monatliche Umfrage des ifo Instituts unter rund 9.000 Unternehmen zu ihrer Lage und ihren Erwartungen. November 2026: 90,6 Punkte.'],
  ['Konjunktur','Schwankungen der wirtschaftlichen Entwicklung um den langfristigen Wachstumstrend.'],
  ['Leitzins','Zins, zu dem Geschäftsbanken Geld bei der EZB leihen oder anlegen. Steigt er, werden auch Kredite für Haushalte und Firmen teurer. Einlagenzins seit September 2026: 2,5 %.'],
  ['Multiplikator','Eine Staatsausgabe erzeugt mehr als ihren eigenen Betrag an Nachfrage, weil Löhne und Gewinne wieder ausgegeben werden.'],
  ['Nachfragepolitik','Idee nach John Maynard Keynes: Fehlt in der Krise Nachfrage, gibt der Staat mehr Geld aus, notfalls auf Kredit, und spart im Boom.'],
  ['Präsenzindikator','Kennzahl, die die aktuelle Lage zeigt, zum Beispiel das BIP oder die Auslastung der Fabriken.'],
  ['Prozyklisch','Mit dem Zyklus: Eine Maßnahme verstärkt den Auf- oder Abschwung, etwa wenn Hilfe erst im Boom ankommt.'],
  ['Sondervermögen','Kreditfinanzierter Sondertopf des Bundes von 500 Mrd. Euro für Infrastruktur. Thüringen erhält bis 2036 rund 2,5 Mrd. Euro.'],
  ['Spätindikator','Kennzahl, die der Konjunktur hinterherläuft, zum Beispiel die Arbeitslosenquote.'],
  ['Tiefpunkt (Depression)','Unterster Punkt des Zyklus: niedrige Auslastung, Kurzarbeit, hohe Arbeitslosigkeit, gedrückte Stimmung.'],
  ['Wirkungsverzögerung','Zeit zwischen Beginn einer Krise und der Wirkung einer Maßnahme: erkennen, beschließen, umsetzen. Sie kann Hilfe prozyklisch machen.'],
  ['Zielkonflikt','Zwei Ziele lassen sich nicht gleichzeitig erreichen, zum Beispiel Wachstum und Preisniveaustabilität im magischen Viereck.']
];

/* ---------- Kapitel und Bereiche ---------- */
const CH={1:['Kapitel 1 – Diagnose','Konjunkturzyklus, Phasen und Indikatoren'],2:['Kapitel 2 – Therapie','Nachfrage-, Angebots- und Geldpolitik und ihre Grenzen'],
  3:['Kapitel 3 – Wissenscheck','Allein oder als Klassen-Quiz mit Rangliste']};
const DEST=[
  {id:'start',icon:'home',label:'Start',title:'Lernwerkstatt Konjunktur',kurz:'Konjunktur',render:startHTML},
  {id:'diagnose',icon:'show_chart',label:'Diagnose',title:'Diagnose: Wie geht es der Wirtschaft?',kurz:'Diagnose',ch:[1],desc:'Konjunktur-Detektiv mit echten Fallakten, Stimmen aus Thüringen, Indikatoren und der Hefteintrag'},
  {id:'therapie',icon:'account_balance',label:'Therapie',title:'Therapie: Was sollen Staat und EZB tun?',kurz:'Therapie',ch:[2],desc:'Achterbahn-Ingenieur, fünf Maßnahmen, drei Wege und der Hefteintrag'},
  {id:'wissen',icon:'school',label:'Wissen',title:'Wissenscheck und Begriffe',ch:[3],render:wissenHTML,desc:'Wissenscheck mit Klassen-Quiz und Fachbegriffe'}
];
const dot=k=>`<span class="kj-dot ${k}" aria-hidden="true"></span>`;

const W=createWerkstatt({
  thema:'konjunktur',
  speicher:P,
  logo:'<svg aria-hidden="true" width="40" height="40" viewBox="0 0 42 42"><path d="M5 26c4 0 5-12 10-12s5 16 10 16 5-14 12-14" fill="none" stroke="var(--md-primary)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 31h32" fill="none" stroke="var(--md-kj-t)" stroke-width="3.2" stroke-linecap="round"/></svg>',
  bereiche:DEST,
  kapitel:CH,
  merksaetze:MS,
  wissenTitel:'Mein Konjunktur-Wissen',
  glossar:GLOSS,
  punkte:x=>x.farben.map(dot).join(''),
  beimZeigen(id,v){
    $$('[data-kj-tool]',v).forEach(b=>b.addEventListener('click',()=>openTool(b.dataset.kjTool)));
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

/* 1 Diagnose: Konjunktur-Detektiv */
tool({id:'detektiv',ch:1,farben:['d'],hinweise:HINWEISE.detektiv,title:'Konjunktur-Detektiv',sub:'Fünf Fallakten aus echten Jahren, das Jahr ist geschwärzt: Phase erkennen, Mittel wählen, Jahr tippen',
html(){return `<p class="task"><b>Auftrag:</b> Du bist Detektiv der Konjunktur. In jeder Akte ist das Jahr geschwärzt. Lies die Beweisstücke, bestimme die Phase, empfiehl ein Mittel und tippe das Jahr. Dann wird die Akte geöffnet.</p>
${detektiv()}
${schreibfeld(WAND.detektiv)}
${impuls(IMPULS.detektiv)}
${erkHTML('detektiv')}`},
init(root){bindDetektiv(root);bindErk(root)}});

/* 1 Diagnose: Konjunkturzyklus und Indikatoren */
tool({id:'zyklus',ch:1,farben:['d'],hinweise:HINWEISE.zyklus,title:'Konjunkturzyklus und Indikatoren',sub:'Wer steckt in welcher Phase? Dazu der Hefteintrag zu Konjunktur und Indikatoren',
html(){return `<p class="task"><b>Auftrag:</b> Ordne die vier Stimmen aus Thüringen einer Konjunkturphase zu und die beiden Kennzahlen der passenden Art von Indikator. Vervollständige dann den Hefteintrag, er ist derselbe wie auf deinem Arbeitsblatt.</p>
${zuordnen({id:'kj-phasen',frage:'Wer steckt in welcher Phase, und was zeigen die Kennzahlen? (Szenario)',
  faecher:[{id:'auf',t:'Aufschwung',info:'Produktion, Beschäftigung und Preise steigen, die Stimmung wird zuversichtlich.'},
    {id:'boom',t:'Boom',info:'Volle Auslastung, Fachkräfte fehlen, die Preise steigen stark.'},
    {id:'ab',t:'Abschwung',info:'Aufträge und Produktion sinken, Firmen stellen nicht mehr ein.'},
    {id:'tief',t:'Tiefpunkt',info:'Niedrige Auslastung, Kurzarbeit, Entlassungen, gedrückte Stimmung.'},
    {id:'frueh',t:'Frühindikator',info:'Läuft der Konjunktur voraus, zeigt die künftige Entwicklung.'},
    {id:'spaet',t:'Spätindikator',info:'Läuft der Konjunktur hinterher, reagiert verzögert.'}],
  karten:[{t:'Murat, Eiscafé in Apolda: „Die Leute gönnen sich wieder was. Zwei Aushilfen sind neu.“',f:'auf',e:'Mehr Nachfrage, erste Einstellungen: Aufschwung.'},
    {t:'Katrin, Bauunternehmerin in Weimar: „Aufträge bis 2028, aber keine Fachkräfte.“',f:'boom',e:'Volle Auftragsbücher und Fachkräftemangel: Boom.'},
    {t:'Sabine, Personalchefin einer Optikfirma in Jena: „Die Bestellungen gehen zurück. Freie Stellen besetzen wir nicht neu.“',f:'ab',e:'Sinkende Bestellungen, keine Einstellungen: Abschwung.'},
    {t:'Lena, 19, Azubi bei einem Autozulieferer bei Eisenach: „Seit Monaten Kurzarbeit, die Halle steht halb leer.“',f:'tief',e:'Kurzarbeit und leere Hallen: Tiefpunkt.'},
    {t:'Das ifo-Geschäftsklima steigt im November 2026 auf 90,6 Punkte.',f:'frueh',e:'Die Erwartungen der Firmen laufen der Konjunktur voraus.'},
    {t:'Die Arbeitslosenquote in Thüringen liegt im November 2026 bei 6,3 %, etwas höher als vor einem Jahr.',f:'spaet',e:'Firmen stellen erst ein, wenn der Aufschwung sicher ist.'}]})}
${lueckentext({id:'kj-zyklus-lt',titel:'Hefteintrag: Konjunktur und Konjunkturindikatoren',saetze:[
  'Konjunktur bezeichnet die [Schwankungen] der wirtschaftlichen Entwicklung um den langfristigen [Wachstumstrend]. Man misst sie vor allem an der Wachstumsrate des realen BIP.',
  'Ein Konjunkturzyklus hat vier Phasen: Aufschwung (Expansion), [Boom] (Hochkonjunktur), Abschwung (Rezession) und [Tiefpunkt] (Depression).',
  'Im Aufschwung steigen Produktion, Beschäftigung und Preise. Im Abschwung sinken Produktion und Beschäftigung, die [Arbeitslosigkeit] steigt.',
  'Konjunkturindikatoren sind Kennzahlen, mit denen man die Lage der Wirtschaft einschätzt: [Frühindikatoren] (z. B. ifo-Geschäftsklima) zeigen die künftige Entwicklung, [Präsenzindikatoren] (z. B. BIP) die aktuelle Lage, [Spätindikatoren] (z. B. Arbeitslosenquote) reagieren verzögert.',
  'Deshalb kann die Stimmung schon steigen, während der Arbeitsmarkt noch stagniert.']})}
${schreibfeld(WAND.zyklus)}
${impuls(IMPULS.zyklus)}
${erkHTML('zyklus')}`},
init(root){bindErk(root)}});

/* 2 Therapie: Achterbahn-Ingenieur */
tool({id:'achterbahn',ch:2,farben:['t'],hinweise:HINWEISE.achterbahn,title:'Achterbahn-Ingenieur',sub:'Bau die Konjunktur-Achterbahn mit Leitzins, Staatsausgaben und Steuern so, dass niemand rausfliegt',
html(){return `<p class="task"><b>Auftrag:</b> Steuere die Konjunktur über acht Abschnitte. Stell vor jedem Abschnitt Leitzins, Staatsausgaben und Steuern. Achte auf die Verzögerung: Deine Hebel wirken erst später.</p>
${achterbahn()}
${schreibfeld(WAND.achterbahn)}
${impuls(IMPULS.achterbahn)}
${erkHTML('achterbahn')}`},
init(root){bindAchterbahn(root);bindErk(root)}});

/* 2 Therapie: drei Wege der Konjunkturpolitik */
tool({id:'wege',ch:2,farben:['t'],hinweise:HINWEISE.wege,title:'Drei Wege der Konjunkturpolitik',sub:'Nachfrage, Angebot oder Zins? Fünf Maßnahmen und der Hefteintrag zur Konjunkturpolitik',
html(){return `<p class="task"><b>Auftrag:</b> Entscheide bei jeder Maßnahme, welcher Weg der Konjunkturpolitik dahintersteckt. Du kannst nur einmal prüfen. Vervollständige dann den Hefteintrag.</p>
${test({id:'kj-wege-test',titel:'Nachfrage, Angebot oder Zins?',fragen:[
  {f:'Thüringen kauft aus dem Sondervermögen des Bundes vier neue Straßenbahnen für die Thüringerwaldbahn.',o:['Nachfragepolitik','Angebotspolitik','Geldpolitik'],r:0,
    e:'Der Staat kauft selbst und gibt Firmen Aufträge. Das stärkt die Nachfrage.'},
  {f:'Der Bund zahlt einen Zuschuss zu den Netzentgelten, damit Strom für Firmen billiger wird.',o:['Nachfragepolitik','Angebotspolitik','Geldpolitik'],r:1,
    e:'Niedrigere Energiekosten verbessern die Bedingungen für Unternehmen: Angebotspolitik.'},
  {f:'Die EZB erhöht im Juni und im September 2026 den Leitzins.',o:['Nachfragepolitik','Angebotspolitik','Geldpolitik'],r:2,
    e:'Den Leitzins setzt die unabhängige EZB. Sie will damit die Inflation im Euroraum bremsen.'},
  {f:'2009 bekommt jeder 2.500 € Abwrackprämie, der sein altes Auto verschrotten lässt und ein neues kauft.',o:['Nachfragepolitik','Angebotspolitik','Geldpolitik'],r:0,
    e:'Die Prämie bringt die Leute dazu, mehr zu kaufen: Der Staat stärkt die Nachfrage nach Autos.'},
  {f:'Genehmigungen für neue Fabriken sollen statt drei Jahren nur noch ein Jahr dauern.',o:['Nachfragepolitik','Angebotspolitik','Geldpolitik'],r:1,
    e:'Weniger Bürokratie senkt die Hürden für Investitionen: Angebotspolitik.'}]})}
${lueckentext({id:'kj-wege-lt',titel:'Hefteintrag: Konjunkturpolitik',saetze:[
  'Konjunkturpolitik will die Schwankungen der Wirtschaft glätten und die Ziele des magischen Vierecks sichern.',
  '[Nachfragepolitik] (nach Keynes): Der Staat gibt in der Krise mehr aus, notfalls auf [Kredit], und spart im Boom. Er handelt [antizyklisch].',
  '[Angebotspolitik]: Der Staat verbessert dauerhaft die Bedingungen für Unternehmen, z. B. durch niedrigere Steuern und Energiekosten und weniger Bürokratie.',
  '[Geldpolitik]: Die unabhängige EZB erhöht den [Leitzins], um die Inflation zu bremsen, und senkt ihn, um die Wirtschaft anzukurbeln.',
  'Grenzen: Wegen der [Wirkungsverzögerung] kann Hilfe zu spät kommen und prozyklisch wirken. Außerdem gibt es [Zielkonflikte|Zielkonflikt], etwa zwischen Wachstum und Preisniveaustabilität.']})}
${schreibfeld(WAND.wege)}
${impuls(IMPULS.wege)}
${erkHTML('wege')}`},
init(root){bindErk(root)}});

/* 3 Wissenscheck */
tool({id:'wissenscheck',ch:3,farben:['d','t'],hinweise:HINWEISE.wissenscheck,title:'Wissenscheck',sub:`${WISSENSCHECK.aufgaben.length} Aufgaben in drei Stufen mit Feedback zu jeder Antwort – auch als Klassen-Quiz im Lernraum`,
html(){return `<p class="task"><b>Auftrag:</b> Prüfe dein Wissen in drei Stufen: Grundlagen, Anwenden, Beurteilen. Läuft ein Lernraum, kann eure Lehrkraft den Wissenscheck als Klassen-Quiz starten.</p>
${wissenscheck(WISSENSCHECK)}`},
init(){}});

/* ---------- Startseite und Wissen ---------- */
function startHTML(){
  return `<section class="banner"><img src="${FOTO.hafen.src}" alt="${esc(FOTO.hafen.alt)}"><span class="credit">${nachweis('hafen')}</span>
    <div class="banner-text"><p class="eyebrow">Leitfrage · Klasse 11 · Konjunkturpolitik</p><h2>Wie geht es der Wirtschaft – und was sollen Staat und EZB tun?</h2></div></section>
  <section class="kj-start-grid">
    <div class="stack">
      <div class="kj-zahl"><p class="display-s num">${fmt(ZAHLEN.ifo,1)}</p><p>Punkte zeigt das ifo-Geschäftsklima im November 2026, so viel wie seit Frühjahr 2023 nicht. Trotzdem sind in Thüringen ${fmt(ZAHLEN.alqTh,1)} % arbeitslos, mehr als vor einem Jahr. Wie passt das zusammen?<span class="small muted" style="display:block">Stand ${STAND}, Quellen unter „Wissen“</span></p></div>
      <p class="body-l">Erst die Diagnose, dann die Therapie: Wiederhole den Konjunkturzyklus, die Indikatoren und die drei Wege der Konjunkturpolitik. Dann teste dein Wissen, allein oder als Klassen-Quiz mit Rangliste.</p>
      <div class="cta"><button class="fab" type="button" data-kj-tool="wissenscheck"><span class="ms" aria-hidden="true">quiz</span>Wissenscheck</button><button class="btn outlined" type="button" data-kj-tool="detektiv"><span class="ms" aria-hidden="true">person_search</span>Konjunktur-Detektiv</button><button class="btn outlined" type="button" data-kj-tool="achterbahn"><span class="ms" aria-hidden="true">attractions</span>Achterbahn-Ingenieur</button><button class="btn outlined" type="button" data-kj-tool="zyklus"><span class="ms" aria-hidden="true">show_chart</span>Diagnose wiederholen</button><button class="btn outlined" type="button" data-kj-tool="wege"><span class="ms" aria-hidden="true">account_balance</span>Therapie wiederholen</button></div></div>
    <div class="panel stack"><h3 class="title-m">Was du danach kannst</h3><ul class="lernziele">
      <li><span class="ms" aria-hidden="true">check_circle</span><span>Konjunktur als Schwankung um den Trend erklären und die vier Phasen erkennen</span></li>
      <li><span class="ms" aria-hidden="true">check_circle</span><span>Früh-, Präsenz- und Spätindikatoren unterscheiden und die Lage im Dezember 2026 einschätzen</span></li>
      <li><span class="ms" aria-hidden="true">check_circle</span><span>Nachfrage-, Angebots- und Geldpolitik vergleichen und Maßnahmen zuordnen</span></li>
      <li><span class="ms" aria-hidden="true">check_circle</span><span>Beurteilen, ob der Staat 2027 mehr Schulden für die Konjunktur machen soll</span></li></ul></div>
  </section>
  ${chapterHTML(3)}
  <div class="dest-cards">${DEST.slice(1).map(d=>`<button class="dest" type="button" data-dest="${d.id}"><span class="ic"><span class="ms" aria-hidden="true">${d.icon}</span></span><span><span class="title-m">${d.label}</span><span class="small muted" style="display:block">${d.desc}</span></span></button>`).join('')}</div>`;
}
const QUELLEN=[
  'Unterrichtsmaterial der Lehrkraft: Konjunktur und Konjunkturpolitik, 2 Doppelstunden (Folien, Arbeitsblätter, Hefteinträge; Zahlen gerundet)',
  'ifo Institut: ifo-Geschäftsklima November 2026, 90,6 Punkte (Oktober 90,1)',
  'Statistisches Bundesamt: BIP 3. Quartal 2026 +0,1 % zum Vorquartal (ausführliches Ergebnis vom 25. November 2026); Jahreswerte nach der Sommerüberarbeitung 2026; Auftragseingang September 2026 +4,4 %',
  'Bundesagentur für Arbeit, Regionaldirektion Sachsen-Anhalt-Thüringen: Arbeitslosenquote Thüringen November 2026 6,3 % (Vorjahr 6,2 %)',
  'Europäische Zentralbank: Einlagenzins 2,5 % nach Erhöhungen im Juni und September 2026; Euroraum mit 21 Ländern',
  'Sachverständigenrat, Jahresgutachten vom 11. November 2026: Wachstum 2026 +1,3 %, 2027 +1,0 %',
  'Konjunktur-Detektiv (Werte wie damals gemeldet, gerundet): Destatis (BIP, Inflation), ifo Institut (Geschäftsklima mit damaligem Basisjahr), Bundesagentur für Arbeit (Arbeitslose, Kurzarbeit), Europäische Zentralbank (Leitzins), Bundesregierung (Konjunkturpakete 2009, Corona-Hilfen 2020, Entlastungspakete 2022, Strompreispaket 2023), Bundesverfassungsgericht (Urteil zum Nachtragshaushalt, 15. November 2023)',
  'Achterbahn-Ingenieur: vereinfachtes Modell (Szenario), Startwert Arbeitslosenquote Thüringen November 2026; Saale-Rad ist erfunden',
  'Sondervermögen Infrastruktur 500 Mrd. Euro, Anteil Thüringen rund 2,5 Mrd. Euro bis 2036 (Thüringer Landtag, Drucksache 8/2394)',
  'Lehrplan Wirtschaft und Recht, Gymnasium Thüringen: Klasse 11/12, Konjunkturpolitik (4.1.4) und Geldpolitik im europäischen Kontext (4.1.5)'];
function sourcesHTML(){return `<section class="panel sources"><h3 class="title-m" style="color:var(--md-on-surface)">Quellen (Stand ${STAND})</h3><ul>${QUELLEN.map(q=>`<li>${q}</li>`).join('')}
  <li>Fotos: ${Object.values(FOTO).map(f=>`${esc(f.motiv)}: <a href="${f.link}" rel="noopener" target="_blank">${esc(f.credit.split(', ')[0])}</a> (<a href="${f.lizenz}" rel="noopener" target="_blank">${esc(f.credit.split(', ')[1])}</a>)`).join(' · ')}</li>
  <li>Katrin, Lena, Murat, Sabine und die Stimmen in den Fallakten (Thomas, Anja, Enrico, Mandy, Steffen) sind erfunden (Szenario). Die Bilder der Fallakten und das Titelbild des Achterbahn-Ingenieurs sind KI-generiert (Szenario, keine echten Aufnahmen), die Achterbahn-Strecke ist eine eigene Grafik (WR-Lab). Ihre Lage ist typisch für Thüringen 2026.</li></ul>
  <p>Merksätze, Ergebnisse und die Spielstände von Konjunktur-Detektiv und Achterbahn werden nur in diesem Browser gespeichert. Im Lernraum gehen beim Wissenscheck und im Klassen-Quiz nur Punkte und die gewählte Antwort als kleine Zahl an die Datenbank des Raums.</p>
  <div class="row"><button class="btn outlined small" id="reset" type="button"><span class="ms" aria-hidden="true">restart_alt</span>Merksätze zurücksetzen</button><span id="reset-confirm" class="row" hidden><button class="btn primary small" id="reset-yes" type="button">Ja, alles zurücksetzen</button><button class="btn text small" id="reset-no" type="button">Abbrechen</button></span></div></section>`}
function wissenHTML(){const alle=['d','t'].map(dot).join('');
  return chapterHTML(3,`<button class="card" type="button" data-open="glossar"><span class="dots">${alle}</span><h3 class="title-m">Begriffe nachschlagen</h3><p>${GLOSS.length} Fachbegriffe mit Suche</p><span class="go">Öffnen<span class="ms sm" aria-hidden="true">arrow_forward</span></span></button><button class="card" type="button" data-open="wissen"><span class="dots">${alle}</span><h3 class="title-m">Mein Konjunktur-Wissen</h3><p>Alle Merksätze als Hefteintrag sammeln und kopieren</p><span class="go">Öffnen<span class="ms sm" aria-hidden="true">arrow_forward</span></span></button>`)+sourcesHTML()}

W.start();
