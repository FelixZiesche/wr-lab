// Achterbahn-Ingenieur: Der Konjunkturzyklus als Achterbahn. Im Wagen sitzen die Beschäftigten von Saale-Rad (fiktiv).
// Vor jedem der acht Abschnitte stellen die Schüler drei Hebel: Leitzins (EZB), Staatsausgaben und Steuern (Staat).
// Die Hebel wirken mit Verzögerung: Staat ab dem nächsten Abschnitt, Leitzins erst zwei Abschnitte später.
// Zu steile Abfahrt (Lücke unter −2,5) = Rezession, Leute springen ab; zu steiler Anstieg (über +2,5) = Looping, Überhitzung.
// Allein, ohne Lernraum; Spielstand im Browser (kj-bahn).
//   achterbahn()          HTML der Werkstatt
//   bindAchterbahn(root)  macht sie interaktiv
//   fahrt(E)              rechnet die Fahrt aus (ohne DOM, für Tests)
import { $, $$, esc, fmt, sgn, clamp, store } from '../shared/js/ui.js';
import { BAHN } from './daten.js';

const KEY='kj-bahn', A=BAHN.abschnitte, N=A.length, NULL={z:0,g:0,s:0};
const GRENZE=2.5;
// Wirkung je Hebelstufe auf die Lücke zum Trend (Prozentpunkte): Staatsausgaben stark, Steuern schwächer, Leitzins verzögert
const W={schwung:.5,g:1,s:.6,z:.9};

/** Rechnet die Fahrt für die Entscheidungen E[0..] (Hebelstellungen vor jedem Abschnitt) */
export function fahrt(E){
  let gap=0,pi=2,u=BAHN.alq,schuld=0;const out=[];
  for(let t=0;t<N&&t<=E.length-1;t++){
    const e=E[t]||NULL,e1=E[t-1]||NULL,e2=E[t-2]||NULL,vor=gap;
    const teil={schwung:W.schwung*vor,schock:A[t].s,staat:W.g*e1.g-W.s*e1.s,ezb:-W.z*e2.z};
    gap=teil.schwung+teil.schock+teil.staat+teil.ezb;
    pi=2+.4*(pi-2)+.6*gap+A[t].p;u=clamp(u-.35*vor,4,12);schuld+=.5*(e.g-e.s);
    const zustand=gap<-GRENZE?'absturz':gap>GRENZE?'looping':gap<-1.2?'runter':gap>1.2?'rauf':'glatt';
    out.push({gap,pi,u,schuld,teil,zustand,leute:clamp(Math.round(BAHN.leute+2*gap),6,26)});
  }
  return out;
}
/** Bewertung: Rauheit (Summe der Ausschläge) plus Malus für hohe Inflation; 3 Sterne bis 5, 2 bis 10 */
export function bewertung(R){
  const rau=R.reduce((s,r)=>s+Math.abs(r.gap),0)+R.filter(r=>r.pi>4).length;
  return {rau,sterne:rau<=5?3:rau<=10?2:1};
}
const passiv=()=>fahrt(A.map(()=>NULL));

/* ---------- Grafik ---------- */
const X=t=>60+t*110, Y=g=>clamp(160-g*24,10,250), BODEN=268;
const kurve=(x0,y0,x1,y1)=>`M${x0} ${y0}C${x0+55} ${y0} ${x1-55} ${y1} ${x1} ${y1}`;
const loop=r=>`a${r} ${r} 0 0 0 0 ${-2*r}a${r} ${r} 0 0 0 0 ${2*r}`;
function stuetzen(x0,y0,x1,y1){let s='';
  for(let k=1;k<5;k++){const t=k/5,mt=1-t,x=mt**3*x0+3*mt*mt*t*(x0+55)+3*mt*t*t*(x1-55)+t**3*x1,y=mt**3*y0+3*mt*mt*t*y0+3*mt*t*t*y1+t**3*y1;
    s+=`<line class="b-stuetze" x1="${x.toFixed(1)}" y1="${(y+4).toFixed(1)}" x2="${x.toFixed(1)}" y2="${BODEN}"/>`}
  return s}
const figur=(x,y,k)=>`<g class="b-fall f${k}" transform="translate(${x} ${y})"><g><circle class="b-kopf" cy="-9" r="4"/><path class="b-koerper" d="M-4-4h8l2 10h-4l-2 6h-1l-1-6h-4z"/></g></g>`;
const schild=(x,s)=>`<g transform="translate(${x} 214)"><line class="b-pfosten" x1="0" y1="0" x2="0" y2="${BODEN-214}"/><rect class="b-schild" x="-17" y="-26" width="34" height="26" rx="4"/>
  <path class="b-schild-z" d="${s<0?'M-11-20l22 14':s>0?'M-11-6l22-14':'M-11-13h22'}"/></g>`;

function szeneHTML(R,t,hebel,mitWagen=true){
  const segs=R.map((r,k)=>{const x0=X(k),y0=k?Y(R[k-1].gap):Y(0),x1=X(k+1),y1=Y(r.gap);
    return `<g class="b-seg ${r.zustand}">${stuetzen(x0,y0,x1,y1)}<path class="b-gleis" data-seg="${k}" d="${kurve(x0,y0,x1,y1)}${r.zustand==='looping'?loop(20):''}"/>
      ${r.zustand==='absturz'?[0,1,2].map(i=>figur(x1-30+i*16,BODEN-8,i)).join(''):''}${r.zustand==='looping'?`<circle class="b-hitze" cx="${x1}" cy="${y1-20}" r="30"/>`:''}</g>`}).join('');
  const yEnd=R.length?Y(R[R.length-1].gap):Y(0);
  const geist=t<N?`<path class="b-geist" d="M${X(R.length)} ${yEnd}L${X(N)} ${Y(0)}"/>`:'';
  const vor=A.map((a,k)=>k>=t&&k<=t+2?schild(X(k)+55,a.s):'').join('');
  const wirkt=hebel?[[t+1,hebel.g||hebel.s?'Staat':''],[t+2,hebel.z?'EZB':'']].filter(([k,l])=>l&&k<N)
    .map(([k,l])=>`<g transform="translate(${X(k)+55} 176)"><rect class="b-wirkt" x="-24" y="-13" width="48" height="18" rx="9"/><text class="b-wirkt-t" y="0" text-anchor="middle">${l}</text></g>`).join(''):'';
  const nr=A.map((a,k)=>`<text class="b-nr" x="${X(k)+55}" y="${BODEN+16}" text-anchor="middle">${k+1}</text>`).join('');
  const last=R.length?R[R.length-1]:null;
  return `<svg class="kj-bahn-svg" viewBox="0 -60 980 360" role="img" aria-label="Achterbahn der Konjunktur: ${R.length} von ${N} Abschnitten gebaut${last?`, zuletzt ${last.zustand==='absturz'?'eine zu steile Abfahrt':last.zustand==='looping'?'ein Looping':last.gap<0?'bergab':'bergauf'}`:''}">
    <defs><linearGradient id="b-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="b-sky1"/><stop offset="1" class="b-sky2"/></linearGradient></defs>
    <rect y="-60" width="980" height="360" fill="url(#b-sky)"/><circle class="b-sonne" cx="880" cy="20" r="26"/>
    <path class="b-berg2" d="M0 230C120 170 200 200 300 180S500 150 620 190 820 160 980 200V300H0z"/>
    <path class="b-berg" d="M0 250C140 220 260 240 380 226S600 236 720 222 900 236 980 230V300H0z"/>
    <g class="b-stadt"><rect x="700" y="206" width="16" height="30"/><path d="M698 206l10-16 10 16z"/><rect x="724" y="196" width="10" height="40"/><rect x="740" y="214" width="26" height="22"/><rect x="772" y="186" width="8" height="50"/></g>
    <rect class="b-boden" y="${BODEN}" width="980" height="${300-BODEN}"/>
    <g transform="translate(6 ${Y(0)+6})"><rect class="b-station" width="52" height="${BODEN-Y(0)-6}" rx="4"/><rect class="b-station-dach" x="-4" y="-8" width="60" height="10" rx="3"/><text class="b-station-t" x="26" y="20" text-anchor="middle">Saale-</text><text class="b-station-t" x="26" y="32" text-anchor="middle">Rad</text></g>
    ${vor}${geist}${segs}${wirkt}${nr}
    ${mitWagen?`<g class="b-wagen" data-wagen transform="translate(${X(R.length)} ${yEnd})"><g data-wagen-dreh><rect class="b-wagen-k" x="-22" y="-20" width="44" height="16" rx="5"/>
      ${Array.from({length:Math.min(5,Math.ceil((last?last.leute:BAHN.leute)/4))},(_,i)=>`<circle class="b-kopf" cx="${-16+i*8}" cy="-24" r="4"/>`).join('')}
      <circle class="b-rad" cx="-12" cy="-2" r="4"/><circle class="b-rad" cx="12" cy="-2" r="4"/></g></g>`:''}
  </svg>`;
}

/** Kleines Diagramm: deine Fahrt (Linie) gegen die Fahrt ohne Eingriff (gestrichelt) */
function vergleich(R){const P=passiv(),pt=(r,k)=>`${(30+k*60)} ${(70-r.gap*10).toFixed(1)}`;
  const linie=S=>'M30 70L'+S.map((r,k)=>pt(r,k+1)).join('L');
  return `<figure class="kj-vgl"><svg viewBox="0 0 570 140" role="img" aria-label="Linien: deine Fahrt im Vergleich zur Fahrt ohne Eingriff">
    <rect class="b-gut" x="30" y="${70-GRENZE*10}" width="480" height="${GRENZE*20}"/><line class="b-null" x1="30" x2="510" y1="70" y2="70"/>
    <path class="b-passiv" d="${linie(P)}"/><path class="b-du" d="${linie(R)}"/>
    <text class="b-achse" x="514" y="74">Trend</text></svg>
    <figcaption class="small kj-legende"><span class="kj-l du"></span>deine Fahrt <span class="kj-l passiv"></span>ohne Eingriff <span class="kj-l gut"></span>ruhiger Bereich</figcaption></figure>`}

const HEBEL=[
  {id:'z',t:'Leitzins',wer:'EZB',icon:'percent',o:['senken','halten','erhöhen'],lag:'wirkt erst in zwei Abschnitten'},
  {id:'g',t:'Staatsausgaben',wer:'Staat',icon:'account_balance',o:['weniger','gleich','mehr'],lag:'wirkt ab dem nächsten Abschnitt'},
  {id:'s',t:'Steuern',wer:'Staat',icon:'request_quote',o:['senken','gleich','erhöhen'],lag:'wirkt ab dem nächsten Abschnitt, etwas schwächer'}];
const TITEL={glatt:['Sanfte Fahrt','ok','task_alt'],runter:['Es geht bergab','amb','trending_down'],rauf:['Es geht bergauf','ok','trending_up'],
  absturz:['Zu steil: Rezession!','bad','warning'],looping:['Looping: Überhitzung!','bad','local_fire_department']};

export const achterbahn=()=>`<section class="aufgabe kj-ab" data-kj-bahn>
  <p class="aufgabe-kopf"><span class="ms sm" aria-hidden="true">attractions</span>Achterbahn-Ingenieur · Szenario</p>
  <div class="stack" data-bahn-buehne></div></section>`;

export function bindAchterbahn(root){
  $$('[data-kj-bahn]',root).forEach(box=>{if(box.dataset.gebunden)return;box.dataset.gebunden='1';binde(box)});
}

function binde(box){
  const leer=()=>({los:false,E:[],h:{z:0,g:0,s:0},zeig:false});
  let st={...leer(),...(store(KEY)||{})};
  const buehne=$('[data-bahn-buehne]',box), ruhig=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sichern=()=>store(KEY,st);

  function hud(R){const r=R[R.length-1]||{leute:BAHN.leute,u:BAHN.alq,pi:2,schuld:0};
    return `<div class="kj-hud">
      <div class="kj-mess"><span class="label-m"><span class="ms sm" aria-hidden="true">pedal_bike</span>Im Wagen: Beschäftigte bei ${BAHN.firma}</span><span class="title-l num">${r.leute}</span>
        <span class="kj-leute" aria-hidden="true">${Array.from({length:26},(_,i)=>`<span class="${i<r.leute?'an':''}"></span>`).join('')}</span></div>
      <div class="kj-mess"><span class="label-m"><span class="ms sm" aria-hidden="true">groups</span>Arbeitslosenquote Thüringen</span><span class="title-l num">${fmt(r.u,1)} %</span><span class="small muted">Spätindikator: reagiert verzögert</span></div>
      <div class="kj-mess ${r.pi>4?'heiss':''}"><span class="label-m"><span class="ms sm" aria-hidden="true">thermostat</span>Inflation</span><span class="title-l num">${fmt(r.pi,1)} %</span>
        <span class="kj-skala" aria-hidden="true"><span style="width:${clamp(r.pi/8*100,0,100)}%"></span><i style="left:25%"></i></span><span class="small muted">Ziel der EZB: 2 %</span></div>
      <div class="kj-mess"><span class="label-m"><span class="ms sm" aria-hidden="true">savings</span>Neue Staatsschulden</span><span class="title-l num">${r.schuld>0?'+':r.schuld<0?'−':''}${fmt(Math.abs(r.schuld*10),0)} Mrd. €</span><span class="small muted">${r.schuld>2?'Der Schuldenrucksack wird schwer':'zahlen später auch die Jüngeren'}</span></div></div>`}

  function hebelHTML(){return `<div class="kj-hebel">${HEBEL.map(h=>`<fieldset class="kj-hebel-f"><legend class="label-l"><span class="ms sm" aria-hidden="true">${h.icon}</span>${h.t} <span class="kj-wer">${h.wer}</span></legend>
    <div class="seg" role="group" aria-label="${h.t}">${h.o.map((o,k)=>`<button type="button" data-hebel="${h.id}" data-w="${k-1}" aria-pressed="${st.h[h.id]===k-1}">${o}</button>`).join('')}</div>
    <span class="small muted"><span class="ms sm" aria-hidden="true">schedule</span>${h.lag}</span></fieldset>`).join('')}</div>`}

  function vorschau(t){return `<div class="kj-vorschau" aria-label="Streckenvorschau">${[0,1,2].map(d=>{const k=t+d;if(k>=N)return '';const a=A[k];
    return `<div class="kj-vor ${a.s<0?'runter':a.s>0?'rauf':''}"><span class="label-m">${d===0?`Jetzt: Abschnitt ${k+1}`:d===1?`Danach: Abschnitt ${k+1}`:`Prognose: Abschnitt ${k+1}`}</span>
      <span class="kj-vor-k"><span class="ms" aria-hidden="true">${a.icon}</span><b>${esc(a.t)}</b></span><span class="small">${esc(a.vorschau)}${d===2?' (unsicher)':''}</span></div>`}).join('')}</div>`}

  function teile(r){const T=[['Schwung von vorher',r.teil.schwung],['Schock',r.teil.schock],['Staat',r.teil.staat],['EZB',r.teil.ezb]];
    return `<div class="kj-teile" aria-label="Woher kam die Steigung?">${T.map(([n,v])=>`<div class="kj-teil"><span class="small">${n}</span><span class="kj-teil-b"><span class="${v<0?'neg':'pos'}" style="width:${clamp(Math.abs(v)/3*50,0,50)}%"></span></span><span class="small num">${sgn(v,1)}</span></div>`).join('')}
      <div class="kj-teil sum"><span class="small"><b>Steigung gesamt</b></span><span class="kj-teil-b"><span class="${r.gap<0?'neg':'pos'}" style="width:${clamp(Math.abs(r.gap)/3*50,0,50)}%"></span></span><span class="small num"><b>${sgn(r.gap,1)}</b></span></div></div>`}

  function ergebnis(R){const r=R[R.length-1],[ti,k,ic]=TITEL[r.zustand],t=R.length-1,vorher=t?R[t-1].leute:BAHN.leute;
    const text={glatt:'Die Strecke verläuft nah am Trend. Saale-Rad hat gut zu tun, ohne zu überhitzen.',
      runter:`Die Aufträge sinken. ${BAHN.firma} baut Überstunden ab und stellt niemanden mehr ein.`,
      rauf:`Mehr Aufträge: ${BAHN.firma} holt neue Leute an Bord.`,
      absturz:`Die Abfahrt ist zu steil. ${Math.max(1,vorher-r.leute)} Leute springen ab: ${BAHN.firma} entlässt, die Arbeitslosigkeit wird bald steigen.`,
      looping:'Die Wirtschaft überhitzt: Fachkräfte fehlen, Material wird knapp, die Preise steigen kräftig.'}[r.zustand];
    return `<div class="fb kj-fb ${k}" role="status"><span class="ms" aria-hidden="true">${ic}</span><p><b>Abschnitt ${t+1}: ${ti}</b> ${text}${r.pi>4?` Die Inflation steigt auf ${fmt(r.pi,1)} %.`:''}</p></div>
      <h4 class="title-s">Woher kam die Steigung?</h4>${teile(r)}`}

  function zeige(fokus){
    const R=fahrt(st.E),t=R.length;
    if(!st.los){buehne.innerHTML=`${szeneHTML([],0,null)}
      <figure class="kj-fig kj-intro-bild"><img src="img/achterbahn.jpg" alt="Rote Achterbahn mit jubelnden Arbeitern in blauen Latzhosen über bewaldeten Hügeln, auf einem Berg eine Burg" width="1200" height="675"><figcaption>KI-generiertes Bild</figcaption></figure>
      <div class="kj-intro stack"><p class="body-l">Du bist <b>Ingenieur der Konjunktur-Achterbahn</b>. Im Wagen sitzen die ${BAHN.leute} Beschäftigten von <b>${BAHN.firma}</b>, einem Fahrradbauer aus ${BAHN.ort} (fiktiv). Die Strecke hat ${N} Abschnitte, jeder ist ein halbes Jahr.</p>
      <ul class="kj-regeln"><li><span class="ms" aria-hidden="true">trending_down</span><span><b>Zu steile Abfahrt = Rezession.</b> Leute fliegen aus dem Wagen, sie verlieren ihren Job.</span></li>
        <li><span class="ms" aria-hidden="true">local_fire_department</span><span><b>Zu steiler Anstieg = Looping.</b> Die Wirtschaft überhitzt, die Preise steigen.</span></li>
        <li><span class="ms" aria-hidden="true">schedule</span><span><b>Deine Hebel wirken verzögert:</b> Staatsausgaben und Steuern ab dem nächsten Abschnitt, der Leitzins der EZB erst zwei Abschnitte später.</span></li></ul>
      <p>Ziel: eine möglichst ruhige Fahrt. Schau dir die Streckenvorschau an und stell die Hebel rechtzeitig.</p>
      <button class="btn primary" type="button" data-start><span class="ms" aria-hidden="true">play_arrow</span>Bauen und losfahren</button></div>`;
      $('[data-start]',buehne).addEventListener('click',()=>{st.los=true;sichern();zeige('[data-bahn-frage]')});return}
    if(t>=N&&!st.zeig)return ende(R,fokus);
    buehne.innerHTML=`<div class="kj-bahn-wrap">${szeneHTML(R,t,st.zeig?null:st.h)}</div>${hud(R)}
      <div class="stack kj-bahn-frage" data-bahn-frage tabindex="-1">${st.zeig?ergebnis(R)+`<button class="btn primary" type="button" data-weiter><span class="ms" aria-hidden="true">${t<N?'arrow_forward':'emoji_events'}</span>${t<N?`Abschnitt ${t+1} planen`:'Zur Auswertung'}</button>`
        :`<h4 class="title-m">Abschnitt ${t+1} von ${N}: Stell deine Hebel</h4>${vorschau(t)}
        <p class="small muted">Abschnitt ${t+1} ist schon gebaut: Seine Steigung kommt aus dem Schock und deinen früheren Hebeln. Was du jetzt stellst, wirkt weiter hinten (siehe Markierungen unter der Strecke).</p>
        ${hebelHTML()}<button class="btn primary" type="button" data-fahr><span class="ms" aria-hidden="true">play_arrow</span>Abschnitt ${t+1} fahren</button>`}</div>`;
    $$('[data-hebel]',buehne).forEach(b=>b.addEventListener('click',()=>{st.h[b.dataset.hebel]=+b.dataset.w;sichern();
      $$(`[data-hebel="${b.dataset.hebel}"]`,buehne).forEach(x=>x.setAttribute('aria-pressed',x===b));
      $('.kj-bahn-wrap',buehne).innerHTML=szeneHTML(R,t,st.h)}));
    $('[data-fahr]',buehne)?.addEventListener('click',()=>{st.E.push({...st.h});st.zeig=true;sichern();zeige('[data-bahn-frage]');fahre(t)});
    $('[data-weiter]',buehne)?.addEventListener('click',()=>{st.zeig=false;sichern();zeige('[data-bahn-frage]')});
    if(fokus)$(fokus,buehne)?.focus({preventScroll:true});
  }

  // Wagen fährt den neuen Abschnitt ab (bei reduzierter Bewegung steht er gleich am Ende)
  function fahre(k){
    const p=$(`[data-seg="${k}"]`,buehne),w=$('[data-wagen]',buehne),d=$('[data-wagen-dreh]',buehne);if(!p||!w||!p.getTotalLength)return;
    const L=p.getTotalLength(),setz=l=>{const a=p.getPointAtLength(l),b=p.getPointAtLength(Math.min(L,l+1)),c=l>=L?p.getPointAtLength(Math.max(0,L-1)):a;
      const wi=Math.atan2(l>=L?a.y-c.y:b.y-a.y,l>=L?a.x-c.x:b.x-a.x)*180/Math.PI;w.setAttribute('transform',`translate(${a.x} ${a.y})`);d.setAttribute('transform',`rotate(${wi})`)};
    if(ruhig())return setz(L);
    box.classList.add('faehrt');setz(0);const t0=performance.now(),dauer=1800;
    const schritt=now=>{const q=Math.min(1,(now-t0)/dauer),e=q<.5?2*q*q:1-(-2*q+2)**2/2;setz(e*L);if(q<1)requestAnimationFrame(schritt);else box.classList.remove('faehrt')};
    requestAnimationFrame(schritt);
  }

  function ende(R,fokus){const {rau,sterne}=bewertung(R),Pb=bewertung(passiv());
    const tipps=[];
    if(R.some(r=>r.zustand==='looping'))tipps.push(['local_fire_department','Du hattest einen Looping. Wer im Abschwung Gas gibt und zu spät loslässt, heizt den nächsten Boom an. Die Hilfe kommt dann prozyklisch an.']);
    if(R.some(r=>r.zustand==='absturz'))tipps.push(['trending_down','Eine Abfahrt war zu steil. Weil die Hebel verzögert wirken, musst du schon gegensteuern, wenn der Frühindikator Gefälle zeigt, nicht erst im Tal.']);
    if(R.some(r=>r.pi>4))tipps.push(['thermostat','Die Inflation lag zeitweise über 4 %. Beim Energieschock gibt es einen Zielkonflikt: Wer Wachstum stützt, treibt auch die Preise.']);
    if(R[N-1].schuld>2)tipps.push(['savings','Du hast viele neue Schulden gemacht. Antizyklisch heißt auch: im Boom wieder sparen.']);
    if(!tipps.length)tipps.push(['workspace_premium','Stark: Du hast früh gegengesteuert und im Aufschwung rechtzeitig gebremst. Genau so wäre antizyklische Politik gedacht.']);
    buehne.innerHTML=`<div class="kj-bahn-wrap">${szeneHTML(R,N,null)}</div>
      <div class="stack kj-bahn-frage" data-bahn-frage tabindex="-1"><div class="kj-rang"><span class="kj-sterne" aria-label="${sterne} von 3 Sternen">${[1,2,3].map(i=>`<span class="ms${i<=sterne?' an':''}" aria-hidden="true">star</span>`).join('')}</span>
        <div><p class="label-l">Fahrt beendet · Unruhe ${fmt(rau,1)} (ohne Eingriff ${fmt(Pb.rau,1)})</p><p class="headline-s">${sterne===3?'Meister-Ingenieur der Konjunktur':sterne===2?'Solide gebaut':'Holprige Fahrt'}</p></div></div>
      ${vergleich(R)}${hud(R)}
      <ul class="kj-regeln">${tipps.map(([i,t])=>`<li><span class="ms" aria-hidden="true">${i}</span><span>${t}</span></li>`).join('')}</ul>
      <button class="btn outlined" type="button" data-nochmal><span class="ms" aria-hidden="true">replay</span>Neue Fahrt</button></div>`;
    $('[data-nochmal]',buehne).addEventListener('click',()=>{st=leer();st.los=true;sichern();zeige('[data-bahn-frage]')});
    if(fokus)$(fokus,buehne)?.focus({preventScroll:true});
  }
  zeige();
}
