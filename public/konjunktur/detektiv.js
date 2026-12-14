// Konjunktur-Detektiv: fünf Fallakten aus echten Jahren, das Jahr ist geschwärzt. Die Schüler lesen die Beweise
// (Schlagzeilen, Früh-, Präsenz- und Spätindikatoren, eine Stimme aus Thüringen), bestimmen die Phase, wählen das passende
// Mittel und tippen das Jahr. Dann die Auflösung mit dem, was wirklich geschah, und dem Jahr auf der echten BIP-Kurve.
// Am Ende: alle Fälle auf der Kurve und ein Detektiv-Rang. Allein, ohne Lernraum; Spielstand im Browser (kj-detektiv).
//   detektiv()            HTML der Werkstatt
//   bindDetektiv(root)    macht sie interaktiv
import { $, $$, esc, fmt, store } from '../shared/js/ui.js';
import { AKTEN, MITTEL, PHASEN, BIP } from './daten.js';
import { kopf, welle } from './bilder.js';

const KEY='kj-detektiv', MAX=6;
const ART={frueh:'Frühindikator',praesenz:'Präsenzindikator',spaet:'Spätindikator'};
const TREND={'1':'arrow_upward','-1':'arrow_downward','0':'trending_flat'};
const phaseT=id=>PHASEN.find(p=>p.id===id).t;

export const detektiv=()=>`<section class="aufgabe kj-det" data-kj-det>
  <p class="aufgabe-kopf"><span class="ms sm" aria-hidden="true">person_search</span>Konjunktur-Detektiv</p>
  <div class="stack" data-det-buehne></div></section>`;

/** Punkte einer Antwort: Phase 2, Mittel 2 (vertretbar 1), Jahr genau 2, um eins daneben 1 */
export function punkte(a,x){if(!x)return 0;
  return (x.p===a.phase?2:0)+(a.mittel.includes(x.m)?2:a.ok.includes(x.m)?1:0)+(x.j==null?0:x.j===a.jahr?2:Math.abs(x.j-a.jahr)===1?1:0)}
const rang=p=>p>=26?['Chefermittler der Konjunktur','workspace_premium']:p>=18?['Kommissar mit Spürnase','verified']:p>=10?['Detektiv in Ausbildung','search']:['Praktikant im Kommissariat','school'];

/** Echte BIP-Kurve 2007 bis 2026 als Säulen; mark: {jahr: 'ok'|'nah'|'aus'}; hell: hervorgehobenes Jahr */
export function bipKurve(mark={},hell){
  const J=Object.keys(BIP).map(Number),w=30,h0=90,k=11,W=J.length*w+40;
  return `<figure class="kj-bip"><svg viewBox="0 0 ${W} 190" role="img" aria-label="Säulendiagramm: reales BIP Deutschland, Veränderung zum Vorjahr, 2007 bis 2026${hell?`, hervorgehoben ${hell} mit ${fmt(BIP[hell],1)} %`:''}">
    ${[4,2,0,-2,-4,-6].map(v=>`<line class="kj-bip-raster" x1="34" x2="${W}" y1="${h0-v*k}" y2="${h0-v*k}"/><text class="kj-bip-achse" x="30" y="${h0-v*k+4}" text-anchor="end">${v>0?'+':v<0?'−':''}${Math.abs(v)}</text>`).join('')}
    ${J.map((j,i)=>{const v=BIP[j],x=40+i*w,y=v>=0?h0-v*k:h0,hh=Math.max(1.5,Math.abs(v)*k),m=mark[j];
      return `<g class="kj-bip-s${j===hell?' hell':''}${m?' fall '+m:''}${j===2026?' prognose':''}"><rect x="${x+4}" y="${y}" width="${w-8}" height="${hh}" rx="3"/>
      <text class="kj-bip-jahr" x="${x+w/2}" y="186" text-anchor="middle">${String(j).slice(2)}</text>${m?`<circle cx="${x+w/2}" cy="${v>=0?y-10:y+hh+10}" r="7"/>`:''}</g>`}).join('')}
    <line class="kj-bip-null" x1="34" x2="${W}" y1="${h0}" y2="${h0}"/></svg>
    <figcaption class="small muted">Reales BIP, Veränderung zum Vorjahr in % (Jahre 2007 bis 2026, 2026 Prognose). Quelle: Destatis, Sachverständigenrat</figcaption></figure>`;
}

function akteHTML(a,i,offen){
  return `<article class="kj-akte" aria-label="Fallakte ${i+1}">
    <header class="kj-akte-kopf"><span class="ms" aria-hidden="true">folder_open</span><span class="title-m">Fallakte ${i+1}</span>
      <span class="kj-jahr">${offen?`<span class="kj-stempel">${a.jahr}</span>`:'Jahr: <span class="kj-schwarz" aria-label="geschwärzt">████</span>'}</span></header>
    <figure class="kj-fig"><img src="img/${a.bild}.jpg" alt="${esc(a.alt)}" width="1200" height="675" loading="lazy"><figcaption>KI-generiertes Bild (Szenario)</figcaption></figure>
    <div class="kj-schnipsel">${a.schlagzeilen.map((s,k)=>`<p class="kj-zeitung z${k}">${esc(s)}</p>`).join('')}<p class="small muted">Schlagzeilen nachgestellt</p></div>
    <h4 class="title-s kj-beweise-t"><span class="ms sm" aria-hidden="true">fingerprint</span>Beweisstücke</h4>
    <div class="kj-beweise">${a.ind.map(b=>`<div class="kj-beweis ${b.art}"><span class="kj-tag">${ART[b.art]}</span>
      <span class="kj-beweis-k"><span class="ms" aria-hidden="true">${b.icon}</span><span class="label-l">${esc(b.name)}</span></span>
      <span class="kj-wert num">${esc(b.wert)}<span class="ms sm" aria-label="${b.trend>0?'steigt':b.trend<0?'fällt':'seitwärts'}">${TREND[b.trend]}</span></span>
      <span class="small">${esc(b.info)}</span></div>`).join('')}</div>
    <blockquote class="kj-zitat">${kopf(i)}<div><p>„${esc(a.zitat.t)}“</p><footer class="small">${esc(a.zitat.wer)} (erfunden, Szenario)</footer></div></blockquote>
  </article>`;
}

export function bindDetektiv(root){
  $$('[data-kj-det]',root).forEach(box=>{if(box.dataset.gebunden)return;box.dataset.gebunden='1';binde(box)});
}

function binde(box){
  const leer=()=>({i:0,s:'phase',x:{}});
  let st={...leer(),...(store(KEY)||{})};
  const buehne=$('[data-det-buehne]',box);
  const sichern=()=>store(KEY,st);
  const summe=()=>AKTEN.reduce((s,a)=>s+punkte(a,st.x[a.jahr]),0);

  function zeige(fokus){
    if(st.i>=AKTEN.length)return ende(fokus);
    const a=AKTEN[st.i],x=st.x[a.jahr]||(st.x[a.jahr]={});
    const fort=`<ol class="kj-fort" aria-label="Fortschritt">${AKTEN.map((b,k)=>`<li class="${k<st.i?'fertig':k===st.i?'jetzt':''}"><span class="ms sm" aria-hidden="true">${k<st.i?'task_alt':'folder'}</span><span class="sr-only">Akte ${k+1}${k<st.i?' gelöst':''}</span></li>`).join('')}<li class="kj-fort-p num">${summe()} Punkte</li></ol>`;
    let frage='';
    if(st.s==='phase')frage=`<h4 class="title-m">1 · In welcher Phase steckt die Wirtschaft?</h4>
      <div class="kj-phasen">${PHASEN.map(p=>`<button class="kj-opt" type="button" data-phase="${p.id}" ${x.p?'disabled':''} ${x.p===p.id?'aria-pressed="true"':''}>${welle(p.x)}<span class="label-l">${p.t}</span></button>`).join('')}</div>
      ${x.p?rueck(x.p===a.phase,x.p===a.phase?`Richtig: ${phaseT(a.phase)}.`:`Nicht ganz: Es ist der ${phaseT(a.phase)}.`,a.phaseE)+weiter('Weiter zum Mittel','mittel'):''}`;
    if(st.s==='mittel')frage=`<h4 class="title-m">2 · Was hilft jetzt am besten?</h4><p class="small muted">Diagnose: ${phaseT(a.phase)}. Wähle das Mittel, das du Staat oder EZB empfiehlst.</p>
      <div class="kj-mittel">${MITTEL.map((m,k)=>`<button class="kj-opt kj-m${x.m!=null?(a.mittel.includes(k)?' gut':a.ok.includes(k)?' okay':k===x.m?' falsch':''):''}" type="button" data-mittel="${k}" ${x.m!=null?'disabled':''} ${x.m===k?'aria-pressed="true"':''}>
        <span class="ms" aria-hidden="true">${m.icon}</span><span><span class="label-l">${m.t}</span><span class="small">${m.sub}</span></span></button>`).join('')}</div>
      ${x.m!=null?rueck(a.mittel.includes(x.m)?true:a.ok.includes(x.m)?null:false,a.mittel.includes(x.m)?'Treffer!':a.ok.includes(x.m)?'Vertretbar.':'Eher nicht.',a.m[x.m]+(a.mittel.includes(x.m)?'':` <b>Am besten passt:</b> ${a.mittel.map(k=>MITTEL[k].t).join(' oder ')}.`))+weiter('Weiter: Welches Jahr?','jahr'):''}`;
    if(st.s==='jahr')frage=`<h4 class="title-m">3 · Welches Jahr war das?</h4><p class="small muted">Genau getroffen: 2 Punkte, um ein Jahr daneben: 1 Punkt.</p>
      <div class="kj-jahrwahl"><label class="label-l" for="kj-j">Dein Tipp</label><output class="display-s num" for="kj-j" data-jahr-o>${x.jt||2015}</output>
      <input type="range" id="kj-j" min="2005" max="2025" step="1" value="${x.jt||2015}" data-jahr-r aria-valuetext="${x.jt||2015}"><div class="row kj-jahr-skala small muted"><span>2005</span><span>2025</span></div></div>
      <button class="btn primary" type="button" data-jahr-ok><span class="ms" aria-hidden="true">lock_open</span>Akte öffnen</button>`;
    if(st.s==='auf'){const p=punkte(a,x),mk={};mk[a.jahr]=p>=5?'ok':p>=3?'nah':'aus';
      frage=`<div class="kj-aufl"><p class="kj-aufl-stempel" aria-hidden="true">${a.jahr}</p><div class="stack"><h4 class="headline-s">${esc(a.titel)}</h4><p>${esc(a.text)}</p>
        <p class="small">Dein Tipp: ${x.j}${x.j===a.jahr?' – genau richtig!':Math.abs(x.j-a.jahr)===1?' – knapp daneben.':''} · <b class="num">${p} von ${MAX} Punkten</b></p></div></div>
        <h4 class="title-s">Was Staat und EZB wirklich taten</h4><ul class="kj-fakten">${a.fakten.map(f=>`<li><span class="ms sm" aria-hidden="true">check_circle</span><span>${esc(f)}</span></li>`).join('')}</ul>
        ${bipKurve(mk,a.jahr)}
        <button class="btn primary" type="button" data-naechste><span class="ms" aria-hidden="true">${st.i<AKTEN.length-1?'arrow_forward':'emoji_events'}</span>${st.i<AKTEN.length-1?'Nächste Akte':'Zur Auswertung'}</button>`}
    buehne.innerHTML=fort+akteHTML(a,st.i,st.s==='auf')+`<div class="kj-frage stack" data-frage tabindex="-1">${frage}</div>`;
    binden(a,x);
    if(fokus)$(fokus,buehne)?.focus();
  }
  const rueck=(ok,kopf,text)=>`<div class="fb kj-fb ${ok===true?'ok':ok===null?'amb':'bad'}" role="status"><span class="ms" aria-hidden="true">${ok===true?'check_circle':ok===null?'help':'cancel'}</span><p><b>${kopf}</b> ${text}</p></div>`;
  const weiter=(t,s)=>`<button class="btn primary" type="button" data-weiter="${s}"><span class="ms" aria-hidden="true">arrow_forward</span>${t}</button>`;

  function binden(a,x){
    $$('[data-phase]',buehne).forEach(b=>b.addEventListener('click',()=>{x.p=b.dataset.phase;sichern();zeige('[data-weiter]')}));
    $$('[data-mittel]',buehne).forEach(b=>b.addEventListener('click',()=>{x.m=+b.dataset.mittel;sichern();zeige('[data-weiter]')}));
    $$('[data-weiter]',buehne).forEach(b=>b.addEventListener('click',()=>{st.s=b.dataset.weiter;sichern();zeige('[data-frage]')}));
    const r=$('[data-jahr-r]',buehne);
    if(r)r.addEventListener('input',()=>{$('[data-jahr-o]',buehne).textContent=r.value;r.setAttribute('aria-valuetext',r.value);x.jt=+r.value});
    $('[data-jahr-ok]',buehne)?.addEventListener('click',()=>{x.j=+r.value;st.s='auf';sichern();zeige('[data-frage]');box.scrollIntoView?.({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})});
    $('[data-naechste]',buehne)?.addEventListener('click',()=>{st.i++;st.s='phase';sichern();zeige('[data-frage]');box.scrollIntoView?.({block:'start'})});
  }

  function ende(fokus){
    const p=summe(),[r,ic]=rang(p),mk={};
    AKTEN.forEach(a=>{const q=punkte(a,st.x[a.jahr]);mk[a.jahr]=q>=5?'ok':q>=3?'nah':'aus'});
    buehne.innerHTML=`<div class="kj-ende stack" data-frage tabindex="-1"><div class="kj-rang"><span class="ms" aria-hidden="true">${ic}</span><div><p class="label-l">Fall abgeschlossen · ${p} von ${AKTEN.length*MAX} Punkten</p><p class="headline-s">${r}</p></div></div>
      <h4 class="title-m">Deine Fälle auf der echten Konjunktur-Kurve</h4>${bipKurve(mk)}
      <p class="small kj-legende"><span class="kj-l ok"></span>gelöst <span class="kj-l nah"></span>halb gelöst <span class="kj-l aus"></span>daneben</p>
      <div class="tbl-wrap"><table class="kj-tab"><thead><tr><th>Jahr</th><th>Phase</th><th>Was half</th><th>Deine Punkte</th></tr></thead><tbody>
      ${AKTEN.map(a=>`<tr><td class="num">${a.jahr}</td><td>${phaseT(a.phase)}</td><td>${a.mittel.map(k=>MITTEL[k].t).join(', ')}</td><td class="num">${punkte(a,st.x[a.jahr])} / ${MAX}</td></tr>`).join('')}</tbody></table></div>
      <p>Siehst du das Muster? Zweimal fehlte Nachfrage (2009, 2020), da gab der Staat Gas. Im Boom 2011 und bei der Inflation 2022 wurde gebremst. Und 2023 drückten die Kosten, da half Angebotspolitik. <b>Erst die Diagnose, dann die Therapie.</b></p>
      <button class="btn outlined" type="button" data-nochmal><span class="ms" aria-hidden="true">replay</span>Nochmal ermitteln</button></div>`;
    $('[data-nochmal]',buehne).addEventListener('click',()=>{st=leer();sichern();zeige('[data-frage]')});
    if(fokus)$(fokus,buehne)?.focus();
  }
  zeige();
}
