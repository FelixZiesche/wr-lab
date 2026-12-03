// CO2-Börse Thüringen: Planspiel zum Emissionshandel (cap and trade) für das Thema Umweltpolitik.
// Jeder Schüler leitet ein Werk in Thüringen, das 10 Kilotonnen (kt) CO2 im Jahr ausstößt. Für jede Tonne braucht es
// ein Zertifikat, doch jedes Werk bekommt weniger Zertifikate, als es braucht (der Deckel, 2028 bis 2030: 6, 5, 4).
// Pro Jahr entscheidet jeder, wie viel er selbst einspart (das kostet je nach Werk 30 bis 120 € je Tonne) und zu welchem
// Preis er fehlende Zertifikate kauft oder übrige verkauft. Die Börse sammelt alle Gebote und findet einen Preis für alle
// (Einheitspreis). Am Ende sieht die Klasse: Gespart wird dort, wo es am billigsten ist, und das Ziel kostet viel
// weniger als mit festen Vorschriften für jedes Werk (Auflagen).
//
// Allein: gegen 11 Computer-Werke, die Runden laufen auf dem Gerät. Im Lernraum: Die Lehrkraft eröffnet die Börse,
// teilt die Werke zu und schließt jede Runde. Alles läuft über die vorhandenen Felder (keine neuen Firestore-Felder):
//   Raum (nur die Lehrkraft schreibt): phase 'eh-gebot' | 'eh-ergebnis' | 'eh-ende' (sonst: Börse noch zu), round 1–3,
//     decisions[0] = {z: {uid: Werk 0–5}}, decisions[r] = Ergebnis der Runde r (siehe auswerten()), ohne Spitznamen
//   Teilnehmer (jeder seinen eigenen Eintrag): r = Runde des Gebots, stats = {v<r>: eingespart in kt, p<r>: Preisgrenze}
// Fehlen Werke (unter 12), füllt das Gerät der Lehrkraft mit Computer-Werken auf, damit ein Markt entsteht.
// Gespeichert auf dem Gerät: <speicher>-boerse (Spielstand allein), <speicher>-boerse-live (eigene Gebote im Lernraum).
import { $, $$, esc, fmt, store, neuZeichnen, svgMass, beiBreite, zeigeHinweis } from '../shared/js/ui.js';
import { raum } from '../shared/js/lernraum.js';

/* ---------- Spielregeln ---------- */
export const AUSSTOSS=10, MAXV=8, STRAFE=150, MIN_WERKE=12, PREIS_MAX=150;
export const JAHRE=[
  {j:2028,z:6,titel:'Der Deckel kommt',text:'Jedes Werk bekommt nur noch 6 Zertifikate für 10 kt Ausstoß. 4 kt muss es einsparen oder Zertifikate dazukaufen.'},
  {j:2029,z:5,titel:'Der Deckel sinkt',text:'Die EU zieht den Deckel enger: nur noch 5 Zertifikate pro Werk. Was passiert mit dem Preis?'},
  {j:2030,z:4,titel:'Klimaziel 2030',text:'Nur noch 4 Zertifikate pro Werk: 60 % weniger CO2 als ohne Deckel. Wer spart, wer kauft?'}
];
// k = Kosten für eine eingesparte Tonne CO2 in €. Alle Werke sind erfunden (fiktiv), die Maßnahmen gibt es wirklich.
export const WERKE=[
  {id:'papier',name:'Papierfabrik Schwarzatal',ort:'Schwarzatal',k:30,mass:'Biogas-Kessel statt Erdgas, Abwärme für die Trockner',form:'papier'},
  {id:'kalk',name:'Kalkwerk Saaleplatte',ort:'bei Jena',k:40,mass:'Brennofen mit Holzpellets, Abwärme ins Fernwärmenetz',form:'kalk'},
  {id:'ziegel',name:'Ziegelei Unstruttal',ort:'bei Mühlhausen',k:60,mass:'Trockenkammern mit Großwärmepumpe und Solarstrom',form:'ziegel'},
  {id:'zement',name:'Zementwerk Hainich',ort:'bei Bad Langensalza',k:80,mass:'CO2 aus dem Abgas abscheiden und unterirdisch speichern',form:'zement'},
  {id:'glas',name:'Glaswerk Jena-Göschwitz',ort:'Jena',k:100,mass:'Schmelzwanne elektrisch mit Ökostrom statt Erdgas beheizen',form:'glas'},
  {id:'stahl',name:'Stahlwerk Orlatal',ort:'bei Saalfeld',k:120,mass:'Wasserstoff statt Koks, Schrott im Elektroofen',form:'stahl'}
];
// Reihenfolge beim Verteilen: billige und teure Werke im Wechsel, damit es bei jeder Klassengröße Käufer und Verkäufer gibt
const REIHE=[1,4,0,3,2,5];
export const pflicht=r=>AUSSTOSS-JAHRE[r-1].z;

/* ---------- Zahlen (Beträge in Tausend €: kt × €/t = Tsd. €) ---------- */
const euro=t=>`${fmt(Math.round(t)*1000,0)} €`;
export const geld=t=>Math.abs(t)>=1000?`${fmt(t/1000,2)} Mio. €`:euro(t);
const kt=n=>`${fmt(n,0)} kt`;
const preisText=p=>p==null||p<0?'kein Handel':`${fmt(p,0)} €`;

// Zufall mit Startwert: gleiche Runde, gleiche Computer-Werke (auch nach dem Neuladen)
function zufall(seed){let h=1779033703^String(seed).length;for(const c of String(seed))h=Math.imul(h^c.charCodeAt(0),3432918353),h=h<<13|h>>>19;
  return ()=>{h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);h^=h>>>16;return (h>>>0)/4294967296}}

/* ---------- Börse ----------
   gebote: [{id, w (Werk), v (eingespart), p (Preisgrenze)}]. Wer mehr Zertifikate hat, als er braucht, verkauft den Rest
   ab p, wem welche fehlen, kauft bis höchstens p. Die Börse stellt die Verkaufsangebote aufsteigend und die Kaufgebote
   absteigend nebeneinander und handelt, solange ein Kaufgebot mindestens so hoch ist wie das Verkaufsangebot.
   Alle zahlen denselben Preis (die Mitte des Bereichs, in dem kein ausgeführtes Gebot verliert). */
export function markt(gebote,r,seed){
  const rnd=zufall(seed),gemischt=gebote.map(g=>({g,x:rnd()})).sort((a,b)=>a.x-b.x).map(o=>o.g);
  const ask=[],bid=[];
  gemischt.forEach(g=>{const pos=g.v-pflicht(r);for(let i=0;i<Math.abs(pos);i++)(pos>0?ask:bid).push({id:g.id,p:g.p})});
  ask.sort((a,b)=>a.p-b.p);bid.sort((a,b)=>b.p-a.p);
  let m=0;while(m<ask.length&&m<bid.length&&bid[m].p>=ask[m].p)m++;
  let preis=null;
  if(m){const lo=Math.max(ask[m-1].p,m<bid.length?bid[m].p:-Infinity),hi=Math.min(bid[m-1].p,m<ask.length?ask[m].p:Infinity);preis=Math.round((lo+hi)/2)}
  const f={};for(let i=0;i<m;i++){f[bid[i].id]=(f[bid[i].id]||0)+1;f[ask[i].id]=(f[ask[i].id]||0)-1}
  return {preis,m,f,a:ask.map(x=>x.p),b:bid.map(x=>x.p)};
}
/** Bilanz eines Werks: fill > 0 gekauft, < 0 verkauft. Beträge in Tausend €. */
export function bilanz(w,v,r,preis,fill){
  const k=WERKE[w].k,z=JAHRE[r-1].z,haben=z+(fill||0),brauchen=AUSSTOSS-v;
  const fehlen=Math.max(0,brauchen-haben),uebrig=Math.max(0,haben-brauchen);
  const sparen=v*k,handel=(fill||0)*(preis||0),strafe=fehlen*STRAFE;
  return {sparen,handel,strafe,fehlen,uebrig,kosten:sparen+handel+strafe,auflage:pflicht(r)*k,ausstoss:brauchen};
}
/** Kosten, wenn die nötige Einsparung genau bei den billigsten Werken erbracht wird (Bestwert für die Klasse). */
export function optimum(werke,r){let rest=werke.length*pflicht(r),s=0;
  [...werke].map(w=>WERKE[w].k).sort((a,b)=>a-b).forEach(k=>{const x=Math.min(MAXV,rest);s+=x*k;rest-=x});return s}

/** Gebot eines Computer-Werks: schätzt den Preis und spart alles, wenn Sparen billiger ist, sonst kauft es zu. */
export function computerGebot(w,r,schaetzung,rnd){
  const k=WERKE[w].k,est=schaetzung??(60+rnd()*25),fuenf=x=>Math.round(x/5)*5;
  if(rnd()<.12)return {v:pflicht(r),p:k};                                  // vorsichtig: spart genau so viel wie nötig
  if(k<est)return {v:MAXV,p:Math.min(PREIS_MAX,fuenf(k+5+rnd()*15))};       // verkauft, was übrig ist
  return {v:0,p:Math.max(0,fuenf(Math.min(k,STRAFE)-5-rnd()*10))};          // kauft, was fehlt
}
/** Werke für die Computer-Gegner, damit insgesamt mindestens MIN_WERKE da sind und jedes Werk ähnlich oft vorkommt. */
export function computerWerke(menschen,min=MIN_WERKE){
  const n=Array(6).fill(0);menschen.forEach(w=>n[w]++);const dazu=[];
  for(let i=menschen.length;i<min;i++){let best=REIHE[0];REIHE.forEach(w=>{if(n[w]<n[best])best=w});n[best]++;dazu.push(best)}
  return dazu;
}
/** Wertet eine Runde aus. teilnehmer: [{id, w, v, p, mensch}]. Ergebnis ohne Spitznamen (für decisions[r]). */
export function auswerten(teilnehmer,r,seed){
  const mk=markt(teilnehmer,r,seed),ty={};WERKE.forEach((_,i)=>ty[i]=[0,0,0,0]);/* Objekt statt Liste: Firestore kennt keine Listen in Listen */let k=0,au=0,fe=0,ue=0,aus=0;
  teilnehmer.forEach(t=>{const b=bilanz(t.w,t.v,r,mk.preis,mk.f[t.id]);const x=ty[t.w];x[0]++;x[1]+=t.v;x[2]+=b.kosten;x[3]+=b.auflage;
    k+=b.kosten;au+=b.auflage;fe+=b.fehlen;ue+=b.uebrig;aus+=b.ausstoss});
  const f={};teilnehmer.forEach(t=>{if(t.mensch&&mk.f[t.id])f[t.id]=mk.f[t.id]});
  return {p:mk.preis??-1,m:mk.m,a:mk.a.slice(0,300),b:mk.b.slice(0,300),f,ty,k,au,op:optimum(teilnehmer.map(t=>t.w),r),fe,ue,aus,n:teilnehmer.length,deckel:teilnehmer.length*JAHRE[r-1].z};
}

/* ---------- Bilder (eigene SVG-Grafiken) ---------- */
// Werk mit Schornstein: Die Rauchwolken zeigen den Ausstoß, der übrig bleibt
const DACH={papier:'M14 70V52l16-8v8l16-8v8l16-8v8l16-8v26z',kalk:'M14 70V44h14v-8h10v8h16v6l20-8v28z',ziegel:'M14 70V52l36-14 36 14v18z',
  zement:'M14 70V40h12v12h10V30h12v22h20v18z',glas:'M14 70V54c0-12 18-12 18 0c0-12 18-12 18 0c0-12 18-12 18 0c0-12 18-12 18 0V70z',stahl:'M12 70V46h30V34l10-6 10 6v12h22v24z'};
export function werkSVG(w,rest,klein){
  const W=WERKE[w],n=Math.max(0,Math.min(AUSSTOSS,rest)),wolken=Array.from({length:n},(_,i)=>{const y=26-i*2.6,x=96+Math.sin(i*1.3)*6+i*3.2,s=5.5+i*.55;
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${s.toFixed(1)}"/>`}).join('');
  return `<svg class="eh-werk${klein?' klein':''}" viewBox="0 -14 150 90" aria-hidden="true" focusable="false">
    <g class="eh-rauch">${wolken}</g>
    <rect class="eh-schlot" x="88" y="22" width="12" height="48" rx="2"/>
    <path class="eh-halle" d="${DACH[W.form]}"/>
    <rect class="eh-fenster" x="24" y="60" width="8" height="6" rx="1"/><rect class="eh-fenster" x="38" y="60" width="8" height="6" rx="1"/><rect class="eh-fenster" x="52" y="60" width="8" height="6" rx="1"/>
    <rect class="eh-boden" x="0" y="70" width="150" height="4" rx="2"/></svg>`;
}
// Zehn Kästchen: oben der Ausstoß, unten die Zertifikate
function leiste(v,z,fill){
  const brauchen=AUSSTOSS-v,haben=z+(fill||0),kaest=(n,max,kl)=>Array.from({length:max},(_,i)=>`<span class="${i<n?kl:'leer'}"></span>`).join('');
  return `<div class="eh-leisten" aria-hidden="true">
    <div class="eh-leiste-z"><span class="small">Ausstoß</span><span class="eh-kaest">${kaest(brauchen,AUSSTOSS,'co2')}</span><span class="num small">${kt(brauchen)}</span></div>
    <div class="eh-leiste-z"><span class="small">Zertifikate</span><span class="eh-kaest">${Array.from({length:AUSSTOSS},(_,i)=>`<span class="${i<Math.min(haben,z)?'zert':i<haben?'zert neu':'leer'}"></span>`).join('')}</span><span class="num small">${fmt(haben,0)}</span></div></div>`;
}

/* ---------- Diagramm: Angebot, Nachfrage und Preis ---------- */
function marktSVG(el,d,r){
  const {W,handy,fs}=svgMass(el,680),H=Math.round(W*(handy?.78:.5)),L=fs(13)*3.2,R=12,T=fs(13)*1.6,B=fs(13)*3;
  const n=Math.max(d.a.length,d.b.length,4),xs=i=>L+(W-L-R)*i/n,ys=p=>T+(H-T-B)*(1-Math.min(PREIS_MAX,p)/PREIS_MAX);
  const treppe=arr=>arr.length?arr.map((p,i)=>`${i?'L':'M'}${xs(i).toFixed(1)} ${ys(p).toFixed(1)}L${xs(i+1).toFixed(1)} ${ys(p).toFixed(1)}`).join(''):'';
  const gitter=[0,50,100,150].map(p=>`<line class="eh-gitter" x1="${L}" x2="${W-R}" y1="${ys(p)}" y2="${ys(p)}"/><text x="${L-6}" y="${ys(p)+fs(13)*.35}" text-anchor="end" font-size="${fs(13)}">${p} €</text>`).join('');
  const preis=d.p>=0?`<rect class="eh-gehandelt" x="${L}" y="${T}" width="${(xs(d.m)-L).toFixed(1)}" height="${H-T-B}"/>
    <line class="eh-preislinie" x1="${L}" x2="${W-R}" y1="${ys(d.p)}" y2="${ys(d.p)}"/>
    <text class="eh-preistext" x="${W-R}" y="${ys(d.p)-6}" text-anchor="end" font-size="${fs(15)}" font-weight="600">Preis ${d.p} €</text>`:'';
  const beschr=`<text x="${(L+W-R)/2}" y="${H-fs(13)*.6}" text-anchor="middle" font-size="${fs(13)}">Zertifikate (kt) · ${d.m} gehandelt</text>`;
  const leg=`<g font-size="${fs(13)}"><rect class="eh-l-ang" x="${L+4}" y="${T-fs(13)*1.1}" width="14" height="4" rx="2"/><text x="${L+22}" y="${T-fs(13)*.75}">verkaufen ab</text>
    <rect class="eh-l-nach" x="${L+4+fs(13)*8}" y="${T-fs(13)*1.1}" width="14" height="4" rx="2"/><text x="${L+22+fs(13)*8}" y="${T-fs(13)*.75}">kaufen bis</text></g>`;
  const txt=`Börse ${JAHRE[r-1].j}: ${d.a.length} Zertifikate wurden angeboten, ${d.b.length} gesucht. ${d.p>=0?`${d.m} wurden zum Preis von ${d.p} € je Tonne gehandelt.`:'Es kam kein Handel zustande.'}`;
  el.innerHTML=`<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(txt)}">${gitter}${preis}
    <path class="eh-angebot" d="${treppe(d.a)}"/><path class="eh-nachfrage" d="${treppe(d.b)}"/>${beschr}${leg}</svg>`;
}
// Wer hat gespart? Durchschnitt je Werk, sortiert nach den Kosten einer eingesparten Tonne
function sparenHTML(d){
  const p=d.p;
  return `<div class="eh-sparbalken" role="list">${WERKE.map((w,i)=>{const [n,sv]=d.ty[i];if(!n)return '';const v=sv/n,billig=p>=0&&w.k<p;
    return `<div class="eh-sb" role="listitem"><span class="eh-sb-name small"><b>${esc(w.name.split(' ')[0])}</b> ${w.k} €/t</span>
      <span class="eh-sb-bahn"><span class="eh-sb-fuell ${billig?'billig':'teuer'}" style="width:${Math.round(v/MAXV*100)}%"></span></span>
      <span class="num small">${fmt(v,1)} kt</span></div>`}).join('')}</div>`;
}
// Klasse: Auflagen, Handel und Bestwert im Vergleich
function vergleichHTML(k,au,op){const max=Math.max(k,au,op,1),z=(t,wert,kl,ic)=>`<div class="eh-vg"><span class="small"><span class="ms sm" aria-hidden="true">${ic}</span> ${t}</span>
  <span class="eh-sb-bahn"><span class="eh-sb-fuell ${kl}" style="width:${Math.round(wert/max*100)}%"></span></span><span class="num small"><b>${geld(wert)}</b></span></div>`;
  return `<div class="eh-vergleich">${z('Feste Vorschrift für jedes Werk',au,'auflage','gavel')}${z('Emissionshandel (eure Börse)',k,'handel','currency_exchange')}${z('Bestmöglich',op,'best','emoji_events')}</div>`}

/* ---------- Baustein ---------- */
export const boerseHTML=()=>`<section class="aufgabe stack eh" data-eh aria-label="CO2-Börse Thüringen"><div data-eh-inhalt></div></section>`;

export function bindBoerse(root){
  const box=$('[data-eh]',root);if(!box)return;
  const inhalt=$('[data-eh-inhalt]',box),KEY=`${raum.speicher()}-boerse`,LKEY=KEY+'-live';
  let solo=store(KEY)||null,lv=store(LKEY)||{},entwurf=null,schliesst=false;
  const sichern=()=>store(KEY,solo),lsichern=()=>store(LKEY,lv);
  const R=()=>raum.zustand().raum,code=()=>raum.sitzung()&&raum.sitzung().code,L=()=>raum.live();
  const lk=()=>raum.istLehrkraft(),praes=()=>raum.praesentation(),schueler=()=>raum.istSchueler()&&!!R();
  const livePhase=()=>{const r=R();return r&&String(r.phase||'').startsWith('eh-')?r.phase:''};

  /* ----- Bausteine der Anzeige ----- */
  const kopf=(r,extra='')=>`<div class="eh-kopf"><span class="eh-jahr num">${JAHRE[r-1].j}</span><div><p class="eyebrow">Jahr ${r} von ${JAHRE.length} · Szenario</p><p class="title-m">${JAHRE[r-1].titel}</p></div>${extra}</div>
    <p class="small eh-news"><span class="ms sm" aria-hidden="true">public</span>${JAHRE[r-1].text}</p>`;
  const werkKarte=w=>{const W=WERKE[w];return `<div class="eh-karte"><div class="eh-karte-bild" data-eh-bild>${werkSVG(w,AUSSTOSS)}</div>
    <div class="stack"><p class="eyebrow">Dein Werk (fiktiv)</p><p class="title-l">${esc(W.name)}</p><p class="small muted">${esc(W.ort)} · stößt ${kt(AUSSTOSS)} CO2 im Jahr aus</p>
    <p class="eh-kosten"><span class="ms sm" aria-hidden="true">calculate</span> Einsparen kostet dich <b class="num">${W.k} €</b> je Tonne</p><p class="small">${esc(W.mass)}, höchstens ${kt(MAXV)} im Jahr.</p></div></div>`};

  // Formular für ein Gebot: wie viel einsparen, zu welchem Preis handeln
  function gebotHTML(w,r,g){
    const v=g?g.v:pflicht(r),p=g?g.p:WERKE[w].k;
    return `${werkKarte(w)}
    <form class="stack eh-form" data-eh-form>
      <div class="ctrl"><label for="eh-v">Wie viel CO2 sparst du selbst ein? <output data-eh-vo></output></label>
        <input type="range" id="eh-v" min="0" max="${MAXV}" step="1" value="${v}" aria-describedby="eh-v-h"><span id="eh-v-h" class="small muted">0 bis ${kt(MAXV)}. Du hast ${JAHRE[r-1].z} Zertifikate und brauchst eins pro Tonne Ausstoß.</span></div>
      <div data-eh-leiste></div>
      <div data-eh-lage role="status" aria-live="polite"></div>
      <div class="ctrl" data-eh-pbox><label for="eh-p"><span data-eh-pl></span> <output data-eh-po></output></label>
        <input type="range" id="eh-p" min="0" max="${PREIS_MAX}" step="5" value="${p}" aria-describedby="eh-p-h"><span id="eh-p-h" class="small muted" data-eh-ph></span></div>
      <div data-eh-rechnung></div>
      <div class="row"><button class="btn primary" type="submit"><span class="ms" aria-hidden="true">gavel</span>${g&&g.gesendet?'Gebot ändern':'Gebot abgeben'}</button></div>
    </form>`;
  }
  function bindGebot(w,r,senden){
    const f=$('[data-eh-form]',inhalt);if(!f)return;
    const vi=$('#eh-v',f),pi=$('#eh-p',f),W=WERKE[w];
    function zeige(){
      const v=+vi.value,p=+pi.value,pos=v-pflicht(r);entwurf={v,p};
      $('[data-eh-vo]',f).textContent=kt(v);$('[data-eh-po]',f).textContent=`${p} € je Tonne`;
      $('[data-eh-bild]',inhalt).innerHTML=werkSVG(w,AUSSTOSS-v);
      $('[data-eh-leiste]',f).innerHTML=leiste(v,JAHRE[r-1].z,0);
      $('[data-eh-pbox]',f).hidden=pos===0;
      $('[data-eh-pl]',f).textContent=pos>0?`Verkaufen ab:`:'Kaufen bis höchstens:';
      $('[data-eh-ph]',f).textContent=pos>0?`Unter diesem Preis verkaufst du nicht. Vergleiche mit deinen Kosten von ${W.k} € je Tonne.`
        :`Mehr zahlst du nicht. Bekommst du keine Zertifikate, zahlst du ${STRAFE} € Strafe je Tonne.`;
      $('[data-eh-lage]',f).innerHTML=pos>0?`<p class="pill ok"><span class="ms" aria-hidden="true">sell</span>${kt(pos)} Zertifikate übrig: Die kannst du verkaufen.</p>`
        :pos<0?`<p class="pill amb"><span class="ms" aria-hidden="true">shopping_cart</span>Dir fehlen ${kt(-pos)} Zertifikate: Die musst du kaufen.</p>`
        :`<p class="pill neu"><span class="ms" aria-hidden="true">balance</span>Genau passend: kein Handel nötig.</p>`;
      $('[data-eh-rechnung]',f).innerHTML=`<p class="small">Selbst einsparen kostet dich <b class="num">${geld(v*W.k)}</b>${pos?`, dazu ${pos>0?'kommen Einnahmen':'kommen Ausgaben'} an der Börse`:''}.
        Ohne Handel müsstest du ${kt(pflicht(r))} selbst einsparen: <span class="num">${geld(pflicht(r)*W.k)}</span>.</p>`;
    }
    vi.addEventListener('input',zeige);pi.addEventListener('input',zeige);zeige();
    f.addEventListener('submit',e=>{e.preventDefault();senden(+vi.value,+pi.value)});
  }
  // Eigenes Ergebnis einer Runde
  function meinErgebnisHTML(w,r,g,d){
    const fill=d.f?d.f[g.id]||0:0,b=bilanz(w,g.v,r,d.p>=0?d.p:0,fill),ersp=b.auflage-b.kosten;
    const zeilen=[[`Selbst eingespart: ${kt(g.v)} × ${WERKE[w].k} €`,b.sparen],
      ...(fill>0?[[`${kt(fill)} Zertifikate gekauft × ${d.p} €`,b.handel]]:[]),...(fill<0?[[`${kt(-fill)} Zertifikate verkauft × ${d.p} €`,b.handel]]:[]),
      ...(b.fehlen?[[`Strafe: ${kt(b.fehlen)} ohne Zertifikat × ${STRAFE} €`,b.strafe]]:[])];
    const hinweis=b.fehlen?`<div class="fb bad"><b>Dir fehlten ${kt(b.fehlen)} Zertifikate.</b> Dein Höchstpreis war ${g.p} €, an der Börse kostete eins ${preisText(d.p)}. Dafür zahlst du Strafe.</div>`
      :b.uebrig?`<div class="fb amb"><b>${kt(b.uebrig)} Zertifikate sind übrig geblieben</b> und verfallen. ${d.p>=0&&g.p>d.p?`Dein Mindestpreis von ${g.p} € lag über dem Börsenpreis.`:'Es wollte sie niemand zu deinem Preis.'}</div>`:'';
    return `<div class="eh-mein stack"><p class="title-s">Dein Werk</p>${leiste(g.v,JAHRE[r-1].z,fill)}
      <table class="eh-rechnung"><tbody>${zeilen.map(([t,x])=>`<tr><td>${t}</td><td class="num">${x<0?'+ ':''}${geld(Math.abs(x))}${x<0?' Einnahme':''}</td></tr>`).join('')}
      <tr class="summe"><td>Deine Kosten</td><td class="num">${geld(b.kosten)}</td></tr><tr><td class="muted">Mit fester Vorschrift (${kt(pflicht(r))} selbst einsparen)</td><td class="num muted">${geld(b.auflage)}</td></tr></tbody></table>
      ${hinweis}<p class="eh-ersparnis ${ersp>=0?'plus':'minus'}"><span class="ms" aria-hidden="true">${ersp>=0?'savings':'warning'}</span><span>${ersp>0?`Du sparst <b class="num">${geld(ersp)}</b> gegenüber der festen Vorschrift.`:ersp===0?'Genauso teuer wie mit fester Vorschrift. Mit klugem Handel geht es billiger.':`Du zahlst <b class="num">${geld(-ersp)}</b> mehr als mit fester Vorschrift.`}</span></p></div>`;
  }
  // Ergebnis der ganzen Börse (für alle gleich, ohne Namen)
  function boerseErgebnisHTML(r,d,vorher){
    const trend=vorher&&vorher.p>=0&&d.p>=0?(d.p>vorher.p?['trending_up',`+${d.p-vorher.p} € zum Vorjahr`]:d.p<vorher.p?['arrow_downward',`${d.p-vorher.p} € zum Vorjahr`]:['trending_flat','wie im Vorjahr']):null;
    return `<div class="eh-ticker"><span class="small">Börsenpreis ${JAHRE[r-1].j}</span><span class="eh-preis num">${preisText(d.p)}</span><span class="small">${d.p>=0?'je Tonne CO2':''}${trend?` · <span class="ms sm" aria-hidden="true">${trend[0]}</span>${trend[1]}`:''}</span></div>
      <div class="eh-grid"><figure class="eh-fig"><figcaption class="title-s">Die Börse: Wer verkauft ab welchem Preis, wer kauft bis zu welchem?</figcaption><div class="eh-chart" data-eh-chart="${r}"></div></figure>
      <div class="stack"><p class="title-s">Wer hat eingespart? <span class="small muted">im Schnitt je Werk</span></p>${sparenHTML(d)}
        <p class="small muted"><span class="eh-dot billig" aria-hidden="true"></span> Sparen billiger als der Börsenpreis <span class="eh-dot teuer" aria-hidden="true"></span> teurer</p></div></div>
      <div class="stack"><p class="title-s">Was kostet das Klimaziel alle ${d.n} Werke zusammen?</p>${vergleichHTML(d.k,d.au,d.op)}
        <p class="small">${d.fe?`<span class="pill bad">${kt(d.fe)} ohne Zertifikat ausgestoßen</span> `:''}Ausstoß aller Werke: <b class="num">${kt(d.aus)}</b>, Deckel: <span class="num">${kt(d.deckel)}</span>.</p></div>`;
  }
  const zeichneCharts=liste=>$$('[data-eh-chart]',inhalt).forEach(el=>{const r=+el.dataset.ehChart,d=liste[r];if(d){marktSVG(el,d,r);beiBreite(el,()=>marktSVG(el,d,r))}});
  // Rückblick über alle drei Jahre
  function endeHTML(liste,meine){
    const ds=JAHRE.map((_,i)=>liste[i+1]).filter(Boolean),k=ds.reduce((s,d)=>s+d.k,0),au=ds.reduce((s,d)=>s+d.au,0),op=ds.reduce((s,d)=>s+d.op,0);
    const pmax=Math.max(...ds.map(d=>d.p),PREIS_MAX);
    return `<div class="stack"><p class="eyebrow">Auswertung · 2028 bis 2030</p><p class="headline-s">Gespart wird dort, wo es am billigsten ist.</p>
      <div class="eh-preisweg" role="list" aria-label="Börsenpreis je Jahr">${ds.map((d,i)=>`<div role="listitem" class="eh-pw"><span class="eh-pw-saeule" style="height:${d.p>=0?Math.max(8,Math.round(d.p/pmax*100)):4}%"></span><span class="num title-s">${preisText(d.p)}</span><span class="small">${JAHRE[i].j} · Deckel ${JAHRE[i].z}</span></div>`).join('')}</div>
      <p class="title-s">Kosten aller Werke in drei Jahren</p>${vergleichHTML(k,au,op)}
      <p class="body-m">${au>k?`Mit dem Emissionshandel hat das Klimaziel <b>${fmt((au-k)/au*100,0)} % weniger</b> gekostet als mit einer festen Vorschrift für jedes Werk.`:'Diesmal war der Handel nicht billiger als feste Vorschriften. Woran lag es?'}
        Der Staat hat nur die Menge festgelegt (den Deckel). Wo gespart wird, haben die Werke selbst entschieden: dort, wo es weniger kostet als ein Zertifikat.</p>
      ${meine?`<p class="eh-ersparnis ${meine>=0?'plus':'minus'}"><span class="ms" aria-hidden="true">savings</span><span>Dein Werk: ${meine>=0?`<b class="num">${geld(meine)}</b> gespart`:`<b class="num">${geld(-meine)}</b> mehr bezahlt`} gegenüber der festen Vorschrift.</span></p>`:''}</div>`;
  }

  /* ----- Allein spielen ----- */
  function soloNeu(w){solo={w,r:1,ph:'gebot',seed:Math.random().toString(36).slice(2,8),g:{},d:{}};sichern();zeichne()}
  function soloRunde(v,p){
    const r=solo.r,rnd=zufall(solo.seed+':'+r),vor=solo.d[r-1],gegner=computerWerke([solo.w]).map((w,i)=>({id:'c'+i,w,...computerGebot(w,r,vor&&vor.p>=0?vor.p+(rnd()-.4)*20:null,rnd)}));
    solo.g[r]={id:'ich',v,p};solo.d[r]=auswerten([{id:'ich',w:solo.w,v,p,mensch:true},...gegner],r,solo.seed+':m'+r);solo.ph='ergebnis';sichern();zeichne();fokus();
  }
  function soloHTML(){
    if(!solo)return `<div class="eh-intro"><div class="stack"><p class="eyebrow">Planspiel · Szenario</p><p class="headline-s">CO2-Börse Thüringen</p>
      <p class="body-m">2028: Die EU setzt einen Deckel. Jedes Werk bekommt weniger Zertifikate, als es CO2 ausstößt. Du leitest ein Werk und entscheidest drei Jahre lang: selbst einsparen oder an der Börse Zertifikate kaufen? Deine Gegner sind 11 Werke aus ganz Thüringen.</p>
      <p class="small muted">Mit der Klasse: Tritt dem Lernraum bei, dann spielt ihr gegeneinander.</p></div></div>
      <p class="title-s">Wähle dein Werk</p><div class="eh-wahl">${WERKE.map((W,i)=>`<button class="eh-wahl-k" type="button" data-eh-wahl="${i}">${werkSVG(i,AUSSTOSS,true)}<span class="title-s">${esc(W.name)}</span><span class="small">Einsparen: <b class="num">${W.k} €</b> je Tonne</span></button>`).join('')}</div>`;
    const {w,r,ph}=solo;
    if(ph==='ende'){const meine=JAHRE.reduce((s,_,i)=>{const g=solo.g[i+1],d=solo.d[i+1];if(!g||!d)return s;const b=bilanz(w,g.v,i+1,d.p>=0?d.p:0,d.f[g.id]||0);return s+b.auflage-b.kosten},0);
      return endeHTML(solo.d,meine)+`<div class="row"><button class="btn primary" type="button" data-eh-neu><span class="ms" aria-hidden="true">replay</span>Noch einmal mit einem anderen Werk</button></div>`}
    if(ph==='gebot')return kopf(r,`<span class="pill neu"><span class="ms" aria-hidden="true">smart_toy</span>gegen 11 Computer-Werke</span>`)+gebotHTML(w,r,solo.g[r]);
    const d=solo.d[r];
    return kopf(r)+boerseErgebnisHTML(r,d,solo.d[r-1])+meinErgebnisHTML(w,r,solo.g[r],d)
      +`<div class="row"><button class="btn primary" type="button" data-eh-weiter><span class="ms" aria-hidden="true">${r<JAHRE.length?'skip_next':'flag'}</span>${r<JAHRE.length?`Weiter ins Jahr ${JAHRE[r].j}`:'Zur Auswertung'}</button></div>`;
  }
  function bindSolo(){
    $$('[data-eh-wahl]',inhalt).forEach(b=>b.addEventListener('click',()=>{soloNeu(+b.dataset.ehWahl);fokus()}));
    $('[data-eh-neu]',inhalt)?.addEventListener('click',()=>{solo=null;sichern();zeichne();fokus()});
    $('[data-eh-weiter]',inhalt)?.addEventListener('click',()=>{if(solo.r<JAHRE.length){solo.r++;solo.ph='gebot'}else solo.ph='ende';sichern();zeichne();fokus()});
    if(solo&&solo.ph==='gebot')bindGebot(solo.w,solo.r,soloRunde);
  }

  /* ----- Lernraum: Schüler ----- */
  const meinWerk=()=>{const r=R(),z=r&&r.decisions&&r.decisions[0]&&r.decisions[0].z;const uid=raum.uid();return z&&uid in z?z[uid]:null};
  async function sendeGebot(v,p){
    const r=R().round,c=code();
    try{await L().updatePlayer(c,{r,stats:{['v'+r]:v,['p'+r]:p}})}catch(e){console.warn('Börse',e);return zeigeHinweis('Dein Gebot ist nicht angekommen. Prüfe das WLAN und versuch es noch einmal.')}
    if(lv.code!==c)lv={code:c,g:{}};lv.g[r]={v,p,gesendet:true};lsichern();zeigeHinweis('Gebot abgegeben. Du kannst es ändern, bis die Börse schließt.');box._neu=true;zeichne();
  }
  function schuelerHTML(){
    const ph=livePhase(),r=R().round||0,w=meinWerk(),c=code();
    if(lv.code!==c){lv={code:c,g:{}};lsichern()}
    if(!ph)return `<div class="eh-warte"><span class="ms" aria-hidden="true">hourglass_top</span><div><p class="title-m">Gleich öffnet die CO2-Börse</p><p class="small">Eure Lehrkraft startet das Planspiel. Dann bekommst du dein Werk.</p></div></div>`;
    if(w==null)return `<div class="eh-warte"><span class="ms" aria-hidden="true">factory</span><div><p class="title-m">Du bekommst gleich dein Werk</p><p class="small">Die Börse läuft schon. Du steigst mit dem nächsten Gebot ein.</p></div></div>`;
    const dl=R().decisions||[];
    if(ph==='eh-ende'){const meine=JAHRE.reduce((s,_,i)=>{const g=lv.g[i+1],d=dl[i+1];if(!g||!g.gesendet||!d)return s;const b=bilanz(w,g.v,i+1,d.p>=0?d.p:0,(d.f||{})[raum.uid()]||0);return s+b.auflage-b.kosten},0);return endeHTML(dl,meine)}
    if(ph==='eh-gebot'){const g=lv.g[r];return kopf(r,g&&g.gesendet?`<span class="pill ok"><span class="ms" aria-hidden="true">check_circle</span>Gebot abgegeben</span>`:'')+gebotHTML(w,r,g)}
    const d=dl[r],g=lv.g[r];if(!d)return '';
    return kopf(r)+boerseErgebnisHTML(r,d,dl[r-1])+(g&&g.gesendet?meinErgebnisHTML(w,r,{...g,id:raum.uid()},d):`<div class="fb amb">Du hast in diesem Jahr kein Gebot abgegeben. Dein Werk hat nicht mitgehandelt.</div>`)
      +`<p class="small muted"><span class="ms sm" aria-hidden="true">hourglass_top</span> Eure Lehrkraft startet das nächste Jahr.</p>`;
  }

  /* ----- Lernraum: Lehrkraft und Beamer ----- */
  const steuere=patch=>L().updateRoom(code(),patch).catch(e=>{console.warn('Börse',e);zeigeHinweis('Keine Verbindung zum Lernraum. Versuch es noch einmal.')});
  const spieler=()=>(raum.zustand().spieler||[]);
  function zuteilen(alt){const z={...(alt||{})},n=Array(6).fill(0);Object.values(z).forEach(w=>n[w]++);
    // in der Reihenfolge des Beitritts (genau auf die Millisekunde, die Teilnehmerliste sortiert nur nach Sekunden)
    const ms=p=>p.joinedAt&&p.joinedAt.toMillis?p.joinedAt.toMillis():Infinity;
    [...spieler()].sort((a,b)=>ms(a)-ms(b)).forEach(p=>{if(p.uid in z)return;let best=REIHE[0];REIHE.forEach(w=>{if(n[w]<n[best])best=w});z[p.uid]=best;n[best]++});return z}
  // Später Beigetretene bekommen ihr Werk, sobald das Gerät der Lehrkraft sie sieht
  function nachzuteilen(){const r=R();if(!lk()||!livePhase()||livePhase()==='eh-ende')return;const z=(r.decisions[0]||{}).z||{};
    if(spieler().some(p=>!(p.uid in z))){const d=[...r.decisions];d[0]={z:zuteilen(z)};steuere({decisions:d})}}
  const gebote=r=>{const z=((R().decisions||[])[0]||{}).z||{};return spieler().filter(p=>p.uid in z&&p.r===r&&p.stats&&Number.isInteger(p.stats['v'+r])&&Number.isInteger(p.stats['p'+r]))
    .map(p=>({id:p.uid,w:z[p.uid],v:Math.max(0,Math.min(MAXV,p.stats['v'+r])),p:Math.max(0,Math.min(PREIS_MAX,p.stats['p'+r])),mensch:true}))};
  async function schliessen(){
    if(schliesst)return;schliesst=true;
    try{const r0=R(),r=r0.round,men=gebote(r),vor=r0.decisions[r-1],rnd=zufall(code()+':'+r);
      const comp=computerWerke(men.map(g=>g.w)).map((w,i)=>({id:'c'+i,w,...computerGebot(w,r,vor&&vor.p>=0?vor.p+(rnd()-.4)*20:null,rnd)}));
      const d=[...r0.decisions];d[r]=auswerten([...men,...comp],r,code()+':m'+r);await steuere({phase:'eh-ergebnis',decisions:d})}
    finally{schliesst=false}
  }
  function lehrkraftHTML(){
    const ph=livePhase(),r=R().round||0,sp=spieler(),dl=R().decisions||[],z=(dl[0]||{}).z||{},steuern=lk();
    const knopf=(daten,ic,t,kl='primary')=>steuern?`<button class="btn ${kl}" type="button" data-eh-lk="${daten}"><span class="ms" aria-hidden="true">${ic}</span>${t}</button>`:'';
    if(!ph)return `<div class="eh-intro"><div class="stack"><p class="eyebrow">Planspiel für die Klasse · Szenario</p><p class="headline-s">CO2-Börse Thüringen</p>
      <p class="body-m">Jeder Schüler leitet ein Werk und entscheidet drei Jahre lang: selbst einsparen oder Zertifikate kaufen? Die Börse ermittelt nach jedem Jahr den Preis.</p>
      <p class="small"><span class="num"><b>${sp.length}</b></span> im Lernraum. ${sp.length<MIN_WERKE?`Bis ${MIN_WERKE} Werke füllen Computer-Werke auf.`:''}</p></div></div>
      <div class="row">${knopf('start','play_arrow','Börse eröffnen')}</div>`;
    if(ph==='eh-gebot'){const n=gebote(r).length,teil=Object.keys(z).length;
      return kopf(r)+`<div class="eh-zaehler"><span class="eh-preis num">${n}</span><span>von ${teil} Werken haben ihr Gebot abgegeben</span></div>
        <div class="eh-verteilung" aria-label="Verteilung der Werke">${WERKE.map((W,i)=>{const k=Object.values(z).filter(x=>x===i).length;return k?`<span class="pill neu">${esc(W.name.split(' ')[0])} ${W.k} € · ${k}</span>`:''}).join('')}</div>
        <div class="row">${knopf('schliessen','gavel','Börse schließen und Preis ermitteln')}</div>${steuern&&n<teil?`<p class="small muted">Wer bis dahin nicht geboten hat, handelt in diesem Jahr nicht mit.</p>`:''}`;}
    if(ph==='eh-ende')return endeHTML(dl)+`<div class="row">${knopf('neu','restart_alt','Neue Börse','outlined')}</div>`;
    const d=dl[r];if(!d)return '';
    return kopf(r)+boerseErgebnisHTML(r,d,dl[r-1])+`<div class="row">${r<JAHRE.length?knopf('weiter','skip_next',`Jahr ${JAHRE[r].j} starten`)+knopf('ende','flag','Zur Auswertung','outlined'):knopf('ende','flag','Zur Auswertung')}${knopf('neu','restart_alt','Neu starten','text')}</div>`;
  }
  function bindLehrkraft(){
    $$('[data-eh-lk]',inhalt).forEach(b=>b.addEventListener('click',async()=>{const a=b.dataset.ehLk;b.disabled=true;
      if(a==='start')await steuere({phase:'eh-gebot',round:1,decisions:[{z:zuteilen({})}]});
      else if(a==='schliessen')await schliessen();
      else if(a==='weiter')await steuere({phase:'eh-gebot',round:R().round+1});
      else if(a==='ende')await steuere({phase:'eh-ende'});
      else if(a==='neu')await steuere({phase:'lobby',round:0,decisions:[]});
      b.disabled=false}));
  }

  /* ----- Zeichnen ----- */
  function fokus(){const z=$('.eh-kopf .title-m, .headline-s',inhalt);if(z){z.tabIndex=-1;z.focus({preventScroll:false})}}
  function zeichne(){
    let html,modus;
    if(lk()||praes()){modus='lk';html=lehrkraftHTML()}
    else if(schueler()){modus='live';html=schuelerHTML()}
    else{modus='solo';html=soloHTML()}
    const ph=modus==='solo'?(solo&&solo.ph):livePhase(),r=modus==='solo'?(solo&&solo.r):R().round;
    // Im Gebot nicht neu zeichnen, solange sich Runde und Werk nicht ändern (sonst springen die Regler zurück)
    const kennung=`${modus}|${ph}|${r}|${modus==='live'?meinWerk():''}`;
    if(ph&&String(ph).endsWith('gebot')&&modus!=='lk'&&box.dataset.kennung===kennung&&$('[data-eh-form]',inhalt)&&!box._neu)return;
    box.dataset.kennung=kennung;box._neu=false;
    if(!neuZeichnen(inhalt,html))return;
    if(modus==='solo')bindSolo();
    else if(modus==='live'&&ph==='eh-gebot')bindGebot(meinWerk(),r,sendeGebot);
    else if(modus==='lk')bindLehrkraft();
    zeichneCharts(modus==='solo'?(solo?solo.d:{}):(R().decisions||[]));
  }
  let altPh='';
  const aus=raum.on(art=>{if(!box.isConnected){aus();return}
    if(['verbunden','ende','start','beamer'].includes(art)){box._neu=true;return zeichne()}
    if(art==='raum'||art==='spieler'){const ph=livePhase()+(R()?R().round:'');if(ph!==altPh&&altPh&&schueler())setTimeout(fokus,50);altPh=ph;
      if(art==='spieler')nachzuteilen();
      if(art==='raum'&&schueler()&&livePhase()==='eh-gebot'){const g=lv.g&&lv.g[R().round];if(g&&g.gesendet&&$('[data-eh-form] [type=submit]',inhalt))box._neu=true}
      zeichne()}});
  zeichne();
}

/* ---------- Texte für die Werkstatt (Lehrerpanel, Wand, Gesprächsimpuls, Merksatz) ---------- */
export const BOERSE={
  hinweise:[
    `<b>Ablauf im Lernraum (etwa 15 Minuten):</b><ol>
      <li>Lernraum öffnen, Schüler treten mit Code oder QR-Code bei und öffnen die Werkstatt „CO2-Börse“ (2 Min.). Am besten „Alle holen nach …“ nutzen.</li>
      <li>„Börse eröffnen“: Jedes Gerät bekommt ein Werk, billige und teure Werke im Wechsel. Wer später kommt, bekommt sein Werk automatisch.</li>
      <li>Pro Jahr: Die Schüler stellen ein, wie viel sie selbst einsparen und ab welchem Preis sie verkaufen oder bis zu welchem sie kaufen. Abgaben zählen mit, dann „Börse schließen“ (je 2 bis 3 Min.).</li>
      <li>Ergebnis am Beamer besprechen: Preis, Treppen für Angebot und Nachfrage, wer gespart hat, Kosten im Vergleich zur festen Vorschrift (je 1 Min.).</li>
      <li>Nach 2030 oder jederzeit vorher: „Zur Auswertung“ (3 Min.).</li></ol>`,
    'Die Werkstatt auf den Beamer schicken (Präsentationsansicht) oder den Beamer-Modus einschalten: Es erscheinen nie Spitznamen, nur Zahlen je Werk.',
    'Modell: Jedes Werk stößt 10 kt aus, spart höchstens 8 kt, Kosten je Tonne 30 € (Papier), 40 € (Kalk), 60 € (Ziegel), 80 € (Zement), 100 € (Glas), 120 € (Stahl). Deckel 6, 5, 4 Zertifikate. Rational: Wer billiger sparen kann als der Preis, spart alles und verkauft. Mit gleich vielen Werken jeder Sorte liegt der Preis etwa bei 70 €, 90 € und 110 €. Kalkwerk 40 € und Glaswerk 100 € passen zu Folie 8 (Preis 70 €).',
    'Unter 12 Werken füllt die Börse mit Computer-Werken auf (die handeln vernünftig, aber nicht perfekt). Wer nicht bietet, handelt in diesem Jahr nicht mit. Fehlende Zertifikate kosten 150 € Strafe je Tonne (im echten EU-Emissionshandel 100 € je Tonne, und das Zertifikat muss trotzdem nachgereicht werden). Übrige Zertifikate verfallen im Spiel, in der EU darf man sie aufheben.',
    'Gesprächsanlässe: Warum steigt der Preis, wenn der Deckel sinkt? Wer hat Strafe gezahlt und warum (Höchstpreis zu niedrig)? Warum ist „Bestmöglich“ billiger als eure Börse (Unsicherheit, man kennt den Preis vorher nicht)? Was bestimmt der Staat, was der Markt? Ökologische Treffsicherheit: Die Menge steht fest, der Preis nicht.',
    'EU-Emissionshandel: Preis Anfang November 2026 rund 90 € je Tonne (ICE, Terminkontrakt Dezember). Seit dem Start 2005 sind die Emissionen der Anlagen in Deutschland fast um die Hälfte gesunken (Umweltbundesamt, 2025).'],
  wand:{id:'eh-boerse-wand',frage:'Warum ist der Emissionshandel billiger als eine feste Vorschrift für jedes Werk? Erkläre mit eurer Börse.',
    anfaenge:['Bei unserer Börse haben vor allem … gespart, weil …','Eine feste Vorschrift ist teurer, weil …'],
    tipp:'Vergleiche die Kosten je Tonne der Werke mit dem Börsenpreis.',denkWeiter:'Was passiert mit dem Preis, wenn der Deckel weiter sinkt, und was bedeutet das für das Stahlwerk?',
    erwartung:['Werke mit niedrigen Kosten je eingesparter Tonne (Papier, Kalk) sparen mehr als nötig und verkaufen die übrigen Zertifikate.',
      'Werke mit hohen Kosten (Glas, Stahl) kaufen Zertifikate, weil eins billiger ist als die eigene Einsparung.',
      'So wird die vorgegebene Menge dort eingespart, wo es am wenigsten kostet (Kosteneffizienz). Bei einer festen Vorschrift muss jedes Werk gleich viel sparen, auch wenn es dort teuer ist.',
      'Der Staat legt nur die Menge fest (ökologische Treffsicherheit), der Preis bildet sich am Markt.']},
  impuls:'Der Staat legt beim Emissionshandel nur die Menge fest, nicht den Preis. Ist das ein Vorteil oder ein Nachteil für die Werke, für das Klima und für euch als Verbraucher?',
  merksatz:['Beim Emissionshandel legt der Staat eine Obergrenze (Deckel) für den CO2-Ausstoß fest und gibt nur so viele Zertifikate aus. Wer weniger ausstößt, kann übrige Zertifikate verkaufen, wer mehr ausstößt, muss welche kaufen.',
    'So wird dort eingespart, wo es am billigsten ist: Wer günstiger sparen kann als der Zertifikatspreis, spart; wer teurer sparen müsste, kauft Zertifikate. Das Klimaziel wird sicher erreicht (die Menge steht fest) und kostet weniger als mit festen Vorschriften. Sinkt der Deckel, steigt der Preis.']
};
