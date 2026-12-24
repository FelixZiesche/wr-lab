// Die Geldstadt: Der erweiterte Kreislauf als 3D-Modellstadt zum Drehen an fünf Reglern (Sparquote, Einkommensteuer,
// Staatsausgaben, Leitzins, Exporte). Runde für Runde sucht die Stadt ein neues Gleichgewicht, der Ticker schreibt die
// Wirkungskette mit. Dazu drei Missionen und das Schema als zweite Ansicht (auch für Geräte ohne 3D).
//   stadtHTML(), bindStadt(root)
// Gerechnet wird in stadt-modell.js, gezeichnet in stadt3d.js (wird erst hier geladen) und modell.js (Schema).
import { $, $$, esc, fmt, store, clamp } from '../shared/js/ui.js';
import { SEKTOREN, STROEME, REGLER, MISSIONEN } from './daten.js';
import { stroeme, ziel, naechste, erfuellt, REGLER_START, UEBERHITZT } from './stadt-modell.js';
import { diagrammHTML, zeichnePfeile, pfeilText, sym } from './modell.js';

const P='wk',TAKT=3400;
const ruhig=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const S=Object.fromEntries(STROEME.map(s=>[s.id,s]));
const GELD=STROEME.filter(s=>s.art==='geld');
const START=stroeme(100,REGLER_START).werte;
const zahl=v=>{const r=Math.round(v*10)/10||0;return fmt(r,Number.isInteger(r)?0:1).replace('-','−')};
const rund=v=>String(Math.round(v)).replace('-','−');
const plus=v=>{const r=Math.round(v);return r>0?`+${r}`:r<0?`−${-r}`:'±0'};
const reglerWert=(g,v)=>`${fmt(v,g.step<1?2:0)} ${g.einheit}`;
const pille=(id,v)=>`<span class="pill ${v>0?'wk-plus':'wk-minus'}">${v>0?'+':'−'} ${sym(S[id])}</span>`;
const zielText=z=>z.strom==='y'?`Einkommen Y mindestens ${z.min}`:z.max===0?'Keine neuen Kredite (KR<sub>St</sub> höchstens 0)':`Staatskredit KR<sub>St</sub> höchstens ${z.max}`;
const knopf=(attr,icon,label)=>`<button class="icon-btn" type="button" ${attr} aria-label="${label}" title="${label}"><span class="ms" aria-hidden="true">${icon}</span></button>`;

export function stadtHTML(){
  return `<section class="aufgabe stack wst" data-wst>
  <div class="row wst-kopf"><p class="aufgabe-kopf"><span class="ms sm" aria-hidden="true">apartment</span>Die Geldstadt</p>
    <div class="seg" role="group" aria-label="Ansicht"><button type="button" data-wst-ansicht="stadt" aria-pressed="true">Stadt</button><button type="button" data-wst-ansicht="schema" aria-pressed="false">Schema</button></div></div>
  <div class="choice wk-chips" role="group" aria-label="Mission wählen"><button type="button" data-wst-m="" aria-pressed="true"><span class="ms sm" aria-hidden="true">explore</span><span>Frei ausprobieren</span></button>
    ${MISSIONEN.map((m,i)=>`<button type="button" data-wst-m="${m.id}" aria-pressed="false"><span class="ms sm" aria-hidden="true">${m.icon}</span><span>${i+1}. ${esc(m.titel)}</span></button>`).join('')}</div>
  <div class="wst-grid">
      <div class="wst-mission" data-wst-mission></div>
      <div class="wst-buehne" data-wst-buehne>
        <div class="wst-schema" data-wst-schema hidden>${diagrammHTML(Object.keys(SEKTOREN),[],'Schema der Geldstadt: der erweiterte Kreislauf mit den aktuellen Beträgen')}</div>
        <div class="wst-hud"><span class="wst-hud-t">Einkommen Y</span><span class="wst-y"><b class="num" data-wst-y>100</b><span data-wst-yd></span></span><svg viewBox="0 0 120 34" data-wst-kurve aria-hidden="true"></svg><span class="wst-hud-t" data-wst-runde></span></div>
        <div class="wst-knoepfe">${knopf('data-wst-voll hidden','fullscreen','Vollbild')}<span class="wst-kamera" data-wst-kamera>${knopf('data-wst-zoom="1"','add','Näher heran')}${knopf('data-wst-zoom="-1"','remove','Weiter weg')}${knopf('data-wst-dreh="-1"','keyboard_arrow_left','Stadt nach links drehen')}${knopf('data-wst-dreh="1"','keyboard_arrow_right','Stadt nach rechts drehen')}</span></div>
        <p class="wst-laden small" data-wst-laden role="status"><span class="ms sm" aria-hidden="true">hourglass_top</span>Die Stadt wird aufgebaut …</p>
      </div>
    <div class="stack wst-rechts">
      <div class="wst-regler">${REGLER.map(g=>`<div class="ctrl" data-wst-regler="${g.id}"><label for="wst-${g.id}"><span><span class="ms sm" aria-hidden="true">${SEKTOREN[g.sek].icon}</span> ${g.name}<span class="wst-fest" hidden><span class="ms sm" aria-hidden="true">lock</span><span class="sr-only">gesperrt</span></span></span><output for="wst-${g.id}"></output></label>
        <input type="range" id="wst-${g.id}" min="${g.min}" max="${g.max}" step="${g.step}" value="${REGLER_START[g.id]}" aria-describedby="wst-h-${g.id}"><p class="small muted" id="wst-h-${g.id}">${g.hilfe}</p></div>`).join('')}</div>
      <div class="row"><button class="btn small" type="button" data-wst-auto aria-pressed="true">Läuft von selbst</button><button class="btn small" type="button" data-wst-weiter><span class="ms" aria-hidden="true">skip_next</span>Nächste Runde</button><button class="btn small text" type="button" data-wst-neu><span class="ms" aria-hidden="true">restart_alt</span>Zurücksetzen</button></div>
    </div>
    <div class="stack wst-ticker"><p class="title-s">Was gerade passiert</p><ol class="wk-kette" data-wst-ticker aria-live="polite"></ol><div data-wst-ende></div></div>
    <div class="wst-konto" data-wst-konto></div>
    <ul class="sr-only" data-wst-liste></ul>
  </div></section>`;
}

export function bindStadt(root){
  const box=$('[data-wst]',root);if(!box)return;
  const buehne=$('[data-wst-buehne]',box),schema=$('[data-wst-schema]',box),svg=$('svg',schema),laden=$('[data-wst-laden]',box);
  let r={...REGLER_START},Y=100,runde=0,verlauf=[100],ticker=[],welle=null;   // welle: Ausgangslage, seit die Stadt zuletzt ausgeglichen war
  let mission=null,sek=null,ansicht='stadt',stadt=null,bautGerade=false,auto=true,timer=null,entprellt=null,gefeiert=false;
  let vorher=null;const bewegt=new Set();   // Reglerstand vor der letzten Bewegung und welche Regler seitdem bewegt wurden
  const fertig=new Set(store(P+'-stadt-missionen')||[]);
  const jetzt=()=>stroeme(Y,r);

  /* ---------- Anzeige ---------- */
  const strich=(w,id)=>{const v=w[id]-START[id];return v>=.5?1:v<=-.5?-1:0};
  function konto(w){
    const el=$('[data-wst-konto]',box);
    if(!sek){el.innerHTML='<p class="small muted"><span class="ms sm" aria-hidden="true">touch_app</span> Tippe auf ein Viertel: Dann siehst du, was dort hinein- und hinausfließt.</p>';return}
    // Negative Beträge (Staat zahlt Schulden zurück, Exportdefizit) fließen andersherum und wechseln die Seite
    const seite=(rein)=>GELD.filter(s=>{const n=rein?s.nach:s.von,g=rein?s.von:s.nach;return w[s.id]>=0?n===sek:g===sek}).map(s=>({s,v:Math.abs(w[s.id]),um:w[s.id]<0})).filter(x=>x.v>=.05);
    const ein=seite(true),aus=seite(false),su=l=>l.reduce((a,x)=>a+x.v,0),max=Math.max(su(ein),su(aus),1),diff=su(ein)-su(aus);
    const name=x=>x.um?(x.s.id==='kr'?'Staat zahlt Schulden zurück':'Importüberschuss'):x.s.name;
    const block=(t,l)=>`<div><p class="small"><b>${t}</b> ${zahl(su(l))} Mrd. €</p><div class="wst-balken" aria-hidden="true">${l.map(x=>`<span style="width:${x.v/max*100}%"></span>`).join('')}</div><ul>${l.map(x=>`<li><b>${sym(x.s)}</b> ${esc(name(x))}<span class="num">${zahl(x.v)}</span></li>`).join('')}</ul></div>`;
    const satz=Math.abs(diff)<.05?'<span class="ms sm" aria-hidden="true">balance</span> Ausgeglichen: Zuflüsse = Abflüsse'
      :sek==='b'?`<span class="ms sm" aria-hidden="true">warning</span> ${diff>0?`${zahl(diff)} Mrd. € stauen sich: Es wird mehr gespart als verliehen.`:`Die Banken verleihen ${zahl(-diff)} Mrd. € mehr, als gerade gespart wird.`}`
      :`<span class="ms sm" aria-hidden="true">warning</span> ${diff<0?`Es fehlen ${zahl(-diff)} Mrd. €: So viele Waren bleiben liegen.`:`${zahl(diff)} Mrd. € mehr Nachfrage, als gerade produziert wird.`}`;
    el.innerHTML=`<div class="wst-konto-kopf"><p class="title-s"><span class="ms sm" aria-hidden="true">${SEKTOREN[sek].icon}</span> ${SEKTOREN[sek].t}</p><p class="small wst-satz${Math.abs(diff)<.05?'':' offen'}">${satz}</p>${knopf('data-wst-zu','close','Alle Ströme zeigen')}</div><div class="wst-konto-spalten">${block('Hinein',ein)}${block('Hinaus',aus)}</div>`;
  }
  function kurve(){
    const v=verlauf.slice(-14),lo=Math.min(92,...v)-2,hi=Math.max(108,...v)+2,x=i=>v.length<2?4:4+i/(v.length-1)*112,y=w=>31-(w-lo)/(hi-lo)*28;
    $('[data-wst-kurve]',box).innerHTML=`<line x1="4" x2="116" y1="${y(100)}" y2="${y(100)}"/>${v.length>1?`<polyline points="${v.map((w,i)=>`${x(i).toFixed(1)},${y(w).toFixed(1)}`).join(' ')}"/>`:''}<circle cx="${x(v.length-1)}" cy="${y(v.at(-1))}" r="3.4"/>`;
  }
  function zeige(){
    const {werte:w,luecke}=jetzt(),d=Object.fromEntries(GELD.map(s=>[s.id,strich(w,s.id)])),dy=Math.round(w.y)-100;
    $('[data-wst-y]',box).textContent=rund(w.y);
    const yd=$('[data-wst-yd]',box);yd.className=dy>0?'plus':dy<0?'minus':'';yd.textContent=dy?plus(dy):'';
    $('[data-wst-runde]',box).textContent=Math.abs(luecke)>=.05?`Runde ${runde}`:'ausgeglichen';
    kurve();
    REGLER.forEach(g=>{const el=$(`[data-wst-regler="${g.id}"]`,box),fest=!!mission?.fest.includes(g.id),inp=$('input',el);inp.value=r[g.id];inp.disabled=fest;$('.wst-fest',el).hidden=!fest;
      $('output',el).textContent=reglerWert(g,r[g.id]);inp.setAttribute('aria-valuetext',reglerWert(g,r[g.id]));el.classList.toggle('neu',Math.abs(r[g.id]-REGLER_START[g.id])>.001)});
    const pf=GELD.map(s=>({id:s.id,art:'geld',wert:Math.round(w[s.id]),d:d[s.id]}));
    $('[data-wst-liste]',box).innerHTML=pf.map(f=>`<li>${esc(pfeilText(f))}</li>`).join('');
    if(ansicht==='schema')zeichnePfeile(svg,pf.map(f=>({...f,wert:f.wert||0})),{werte:true});
    stadt?.setze({werte:w,luecke,d});
    konto(w);missionsStand(w,luecke);
    const offen=Math.abs(luecke)>=.05;$('[data-wst-weiter]',box).disabled=!offen||(auto&&!ruhig());
    $('[data-wst-ticker]',box).innerHTML=ticker.length?ticker.map((t,j)=>`<li class="${j===ticker.length-1&&offen?'aktuell':''}"><span class="wk-nr">${j+1}</span><span>${t.t}${Object.entries(t.d).map(([k,v])=>' '+pille(k,v)).join('')}</span></li>`).join('')
      :'<li><span class="ms" aria-hidden="true">balance</span><span>Alles ausgeglichen: Was in ein Viertel hineinfließt, fließt auch wieder hinaus. Dreh an einem Regler.</span></li>';
  }

  /* ---------- Missionen ---------- */
  function missionsStand(w,luecke){
    const el=$('[data-wst-mission]',box);
    $$('[data-wst-m]',box).forEach(b=>{const an=b.dataset.wstM===(mission?.id||'');b.setAttribute('aria-pressed',String(an));b.classList.toggle('sel',an);
      const m=MISSIONEN.find(x=>x.id===b.dataset.wstM);if(m)$('.ms',b).textContent=fertig.has(m.id)?'check_circle':m.icon});
    el.hidden=!mission;if(!mission){el.innerHTML='';el._html=null;return}
    const ruhe=Math.abs(luecke)<.05,ok=mission.ziele.map(z=>erfuellt(z,w)),geschafft=ruhe&&ok.every(Boolean);
    const html=`<div class="wst-auftrag${geschafft?' ok':''}"><p><b>${esc(mission.titel)}</b> <span class="small">(${mission.quelle})</span><br>${esc(mission.text)}</p>
      <ul>${mission.ziele.map((z,i)=>`<li class="${ok[i]?'ok':''}"><span class="ms sm" aria-hidden="true">${ok[i]?'check_circle':'radio_button_checked'}</span><span>${zielText(z)}: <b>jetzt ${zahl(w[z.strom])}</b><span class="sr-only">${ok[i]?' (erreicht)':' (noch nicht erreicht)'}</span></span></li>`).join('')}</ul>
      ${geschafft?`<p role="status"><b>Geschafft!</b> ${esc(mission.fertig)}</p>`:`<p class="small">${ruhe?'':'Gezählt wird, sobald die Stadt wieder ausgeglichen ist. '}Sparquote und Exporte sind gesperrt: Daran kann die Politik nicht direkt drehen.</p>`}</div>`;
    if(el._html!==html){el.innerHTML=html;el._html=html}
    if(geschafft&&!gefeiert){gefeiert=true;fertig.add(mission.id);store(P+'-stadt-missionen',[...fertig]);stadt?.feier();missionsStand(w,luecke)}
  }
  function waehleMission(id){
    stopp();mission=MISSIONEN.find(m=>m.id===id)||null;gefeiert=false;r={...REGLER_START};Y=100;runde=0;verlauf=[100];ticker=[];welle=null;$('[data-wst-ende]',box).innerHTML='';
    $('[data-wst-mission]',box)._html=null;
    const ev=mission?Object.entries(mission.r):[];
    if(!ev.length){zeige();return}
    // Gleich mit dem Ereignis anfangen, sonst wäre das Ziel in der heilen Stadt schon erreicht
    ev.forEach(([k,v])=>{r[k]=v});impuls(ev.map(([k])=>k),REGLER_START);
  }

  /* ---------- Runden ---------- */
  function stopp(){clearTimeout(timer);timer=null;clearTimeout(entprellt);entprellt=null;vorher=null;bewegt.clear()}
  // Regler haben sich geändert (vor = Stand davor): Ausgangslage merken und den nächsten Schritt der Wirkungskette schreiben
  function impuls(ids,vor){
    const st=jetzt();
    if(!welle){welle={Y,r:{...vor},ids:new Set()};ticker=[];runde=0}
    $('[data-wst-ende]',box).innerHTML='';gefeiert=false;
    ids.forEach(id=>welle.ids.add(id));welle.sh=st.werte.sh;
    // Solange noch keine Runde gelaufen ist, beschreibt der erste Eintrag alle geänderten Regler zusammen
    const erste=runde===0,basis=erste?welle.r:vor,neu=(erste?[...welle.ids]:ids).filter(id=>Math.abs(r[id]-basis[id])>.001);
    if(erste)ticker=[];
    if(!neu.length){if(erste)welle=null;zeige();if(!erste)weiter();return}
    const d={},texte=neu.map(id=>{const g=REGLER.find(x=>x.id===id),auf=r[id]>basis[id];Object.entries(g.d).forEach(([k,v])=>{d[k]=auf?v:-v});return auf?g.auf:g.ab});
    eintrag(texte.join(' ')+lueckeText(st.luecke),d);
    zeige();weiter();
  }
  const eintrag=(t,d)=>{ticker.push({t,d});if(ticker.length>7)ticker=ticker.slice(-7)};
  const lueckeText=l=>l>=.5?` Bei den Unternehmen bleiben Waren für ${zahl(l)} Mrd. € liegen. Genau so viel Geld staut sich bei den Banken.`
    :l<=-.5?` Die Kunden wollen für ${zahl(-l)} Mrd. € mehr kaufen, als gerade produziert wird. Die Regale werden leer.`:'';
  function weiter(){
    clearTimeout(timer);timer=null;
    if(Math.abs(jetzt().luecke)<.05){fertigMeldung();return}
    if(ruhig()&&auto){while(Math.abs(jetzt().luecke)>=.05)runden();zeige();fertigMeldung();return}
    if(auto)timer=setTimeout(()=>{if(!box.isConnected)return;runden();zeige();weiter()},TAKT);
  }
  function runden(){
    const alt=Y,{luecke}=jetzt();runde++;
    // Kleine Reste in einem Schritt schließen, sonst liefe die Welle endlos weiter
    Y=Math.abs(luecke)<.6?ziel(r):naechste(Y,r);verlauf.push(Y);
    const n=jetzt().luecke,ab=luecke>0;
    eintrag((ab?`Die Unternehmen haben weniger eingenommen, also produzieren sie weniger und zahlen weniger Lohn: Y sinkt von ${zahl(alt)} auf ${zahl(Y)}.`
      :`Die Unternehmen stellen Leute ein und zahlen mehr Lohn: Y steigt von ${zahl(alt)} auf ${zahl(Y)}.`)+(Math.abs(n)>=.5?(ab?' Die Haushalte kaufen noch weniger.':' Die Haushalte kaufen noch mehr.'):''),{y:ab?-1:1,ch:ab?-1:1});
  }
  function fertigMeldung(){
    if(!welle)return;
    const vor=welle,vw=stroeme(vor.Y,vor.r).werte,{werte:w}=jetzt(),dy=w.y-vor.Y,ids=[...vor.ids].filter(id=>Math.abs(r[id]-vor.r[id])>.001);
    welle=null;
    const exp=dy>.5,kon=dy<-.5,saetze=[];
    if(ids.length===1){
      const id=ids[0];
      if(id==='s'&&r.s>vor.r.s)saetze.push(`<b>Sparparadox:</b> Die Haushalte wollten ${zahl(vor.sh)} Mrd. € sparen. Weil ihr Einkommen gesunken ist, sind es am Ende nur ${zahl(w.sh)} Mrd. €.`);
      if(id==='g'){const dg=r.g-vor.r.g,dk=w.kr-vw.kr;saetze.push(dg>0?`Der Staat gibt ${zahl(dg)} Mrd. € mehr aus, leiht sich aber nur ${zahl(dk)} Mrd. € mehr: Den Rest bringen höhere Steuereinnahmen.`:`Der Staat gibt ${zahl(-dg)} Mrd. € weniger aus, spart aber nur ${zahl(-dk)} Mrd. € Kredit: Weil Y sinkt, nimmt er weniger Steuern ein.`)}
      if(id==='t')saetze.push(r.t>vor.r.t?`Der Staat leiht sich ${zahl(vw.kr-w.kr)} Mrd. € weniger, aber alle haben weniger Einkommen.`:`Alle haben mehr Einkommen, aber der Staat leiht sich ${zahl(w.kr-vw.kr)} Mrd. € mehr.`);
      if(id==='i')saetze.push(`Die Investitionen haben sich um ${zahl(Math.abs(w.in-vw.in))} Mrd. € verändert, das Einkommen um ${zahl(Math.abs(dy))} Mrd. €. Der Impuls wirkt mehrfach.`);
      if(id==='x')saetze.push(`Der Außenbeitrag (X − M) liegt jetzt bei ${zahl(w.xm)} Mrd. €. Die Importe haben sich mit dem Einkommen verändert.`);
    }
    if(w.y>UEBERHITZT)saetze.push('<b>Achtung, Grenze des Modells:</b> In Wirklichkeit wären die Fabriken jetzt voll ausgelastet, und die Preise würden steigen. Preise kennt dieses Modell nicht.');
    $('[data-wst-ende]',box).innerHTML=`<div class="fb ${exp?'ok':kon?'bad':'neu'}"><b>Wieder ausgeglichen: Y = ${zahl(w.y)} (${plus(dy)}).</b> ${exp?'Der Impuls war <b>expansiv</b>: Die Wirtschaft wächst.':kon?'Der Impuls war <b>kontraktiv</b>: Die Wirtschaft schrumpft.':'Das Einkommen hat sich kaum verändert.'}${saetze.length?' '+saetze.join(' '):''}</div>`;
    zeige();
  }

  /* ---------- 3D laden, Ansicht wechseln ---------- */
  function setzeAnsicht(a){
    ansicht=a;schema.hidden=a!=='schema';buehne.classList.toggle('schema',a==='schema');
    $$('[data-wst-ansicht]',box).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.wstAnsicht===a)));
    $('[data-wst-kamera]',box).hidden=a==='schema'||!stadt;zeige();
  }
  const melde=t=>{laden.hidden=!t;if(t)laden.innerHTML=t};
  async function baue(trotzdem){
    if(stadt||bautGerade)return;bautGerade=true;melde('<span class="ms sm" aria-hidden="true">hourglass_top</span>Die Stadt wird aufgebaut …');
    try{const {baueStadt}=await import('./stadt3d.js');
      stadt=await baueStadt(buehne,{trotzdem,onSektor:id=>{sek=id&&id!==sek?id:null;stadt?.waehle(sek);konto(jetzt().werte)},onLangsam:()=>zuLangsam()});
    }catch(e){stadt=null}
    bautGerade=false;
    if(!box.isConnected){stadt?.ende();return}
    if(!stadt){zuLangsam();return}
    melde('');stadt.waehle(sek);setzeAnsicht(ansicht==='schema'&&!trotzdem?'schema':'stadt');
  }
  function zuLangsam(){stadt?.ende();stadt=null;setzeAnsicht('schema');melde('<span class="ms sm" aria-hidden="true">info</span>Für die 3D-Stadt ist die Grafik dieses Geräts zu langsam. Das Schema zeigt dieselben Zahlen.')}

  /* ---------- Bedienung ---------- */
  box.addEventListener('input',e=>{const g=e.target.closest('[data-wst-regler]');if(!g)return;
    const id=g.dataset.wstRegler;vorher||={...r};bewegt.add(id);clearTimeout(timer);timer=null;
    r[id]=clamp(+e.target.value,+e.target.min,+e.target.max);zeige();
    clearTimeout(entprellt);
    entprellt=setTimeout(()=>{const l=[...bewegt],v=vorher;entprellt=null;vorher=null;bewegt.clear();impuls(l,v)},ruhig()?0:650)});
  box.addEventListener('click',e=>{
    const t=s=>e.target.closest(s);let b;
    if(b=t('[data-wst-m]'))return waehleMission(b.dataset.wstM);
    if(b=t('[data-wst-ansicht]')){if(b.dataset.wstAnsicht==='stadt'&&!stadt){setzeAnsicht('stadt');baue(true)}else{if(stadt)melde('');setzeAnsicht(b.dataset.wstAnsicht)}return}
    if(b=t('[data-wst-dreh]'))return stadt?.drehe(+b.dataset.wstDreh);
    if(b=t('[data-wst-zoom]'))return stadt?.zoom(+b.dataset.wstZoom);
    if(b=t('.wk-sek')){sek=b.dataset.sek===sek?null:b.dataset.sek;stadt?.waehle(sek);konto(jetzt().werte);return}
    if(t('[data-wst-zu]')){sek=null;stadt?.waehle(null);konto(jetzt().werte);return}
    if(b=t('[data-wst-auto]')){auto=!auto;b.setAttribute('aria-pressed',String(auto));zeige();if(auto)weiter();else{clearTimeout(timer);timer=null}return}
    if(t('[data-wst-weiter]')){if(Math.abs(jetzt().luecke)>=.05){runden();zeige();if(Math.abs(jetzt().luecke)<.05)fertigMeldung()}return}
    if(t('[data-wst-neu]'))return waehleMission(mission?.id||'');
    if(t('[data-wst-voll]')){if(document.fullscreenElement)document.exitFullscreen();else box.requestFullscreen?.().catch(()=>{})}
  });
  // Im Schema sind die Viertel ebenfalls antippbar, auch per Tastatur
  $$('.wk-sek',svg).forEach(g=>{g.setAttribute('role','button');g.setAttribute('tabindex','0');g.setAttribute('aria-label',`${SEKTOREN[g.dataset.sek].t}: Zu- und Abflüsse zeigen`)});
  svg.addEventListener('keydown',e=>{const g=e.target.closest('.wk-sek');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();g.dispatchEvent(new MouseEvent('click',{bubbles:true}))}});
  if(document.fullscreenEnabled)$('[data-wst-voll]',box).hidden=false;
  $('[data-wst-kamera]',box).hidden=true;

  zeige();
  // 3D erst laden, wenn die Bühne zu sehen ist
  const io=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){io.disconnect();baue(false)}},{rootMargin:'200px'});io.observe(buehne);
}
