// Lernwerkstatt Konjunktur: eigene SVG-Illustrationen für die Fallakten des Konjunktur-Detektivs.
// Farben nur über Klassen (konjunktur.css, M3-Farbrollen), damit hell und dunkel funktionieren.
import { esc } from '../shared/js/ui.js';

const auto=(x,y,k='a')=>`<g transform="translate(${x} ${y})"><rect class="s-${k}" x="0" y="8" width="54" height="16" rx="6"/><path class="s-${k}" d="M10 9l7-9h18l9 9z"/><path class="s-glas" d="M15 8l4-6h7v6zM29 8V2h6l5 6z"/><circle class="s-reifen" cx="13" cy="24" r="6"/><circle class="s-reifen" cx="42" cy="24" r="6"/></g>`;
const virus=(x,y,r)=>`<g class="s-virus" transform="translate(${x} ${y})"><circle r="${r}"/>${[0,45,90,135,180,225,270,315].map(w=>`<g transform="rotate(${w})"><line x1="${r}" x2="${r+5}"/><circle cx="${r+6}" r="2.2"/></g>`).join('')}</g>`;
const rauch=(x,y)=>`<g class="s-rauch"><circle cx="${x}" cy="${y}" r="7"/><circle cx="${x+8}" cy="${y-10}" r="9"/><circle cx="${x+20}" cy="${y-20}" r="11"/></g>`;
const fabrik=(x,y,schornsteinRauch)=>`<g transform="translate(${x} ${y})"><rect class="s-t" x="62" y="-20" width="12" height="40"/><rect class="s-t" x="84" y="-10" width="12" height="30"/>
  <path class="s-t2" d="M0 20l30-18v18l30-18v18l30-18v18h20v60H0z"/>${[14,44,74].map(a=>`<rect class="s-glas" x="${a}" y="44" width="18" height="14" rx="2"/>`).join('')}
  ${schornsteinRauch?rauch(70,-30)+rauch(92,-20):''}</g>`;

const SZENEN={
  krise:()=>`<rect class="s-himmel" width="400" height="200"/><circle class="s-wolke" cx="70" cy="40" r="16"/><circle class="s-wolke" cx="92" cy="36" r="20"/><circle class="s-wolke" cx="116" cy="42" r="14"/>
    <rect class="s-boden" y="160" width="400" height="40"/>
    <g transform="translate(250 60)"><path class="s-a2" d="M0 30L60 6l60 24z"/><rect class="s-a2" x="6" y="30" width="108" height="8"/>${[14,40,66,92].map(a=>`<rect class="s-a2" x="${a}" y="40" width="14" height="52"/>`).join('')}<rect class="s-a2" x="2" y="92" width="116" height="8"/>
      <text class="s-text" x="60" y="27" text-anchor="middle" font-size="11" font-weight="700">BANK</text><path class="s-riss" d="M58 6l-6 18 10 14-8 20 10 16-6 26"/></g>
    ${auto(20,128,'grau')}${auto(84,128,'grau')}${auto(148,128,'grau')}${auto(52,100,'grau')}${auto(116,100,'grau')}
    <path class="s-pfeil-rot" d="M30 30l60 40 40-20 70 70"/><path class="s-rot" d="M214 112l-4 26-24-8z"/>`,
  boom:()=>`<rect class="s-himmel" width="400" height="200"/><circle class="s-sonne" cx="340" cy="40" r="22"/>
    <rect class="s-boden" y="160" width="400" height="40"/>${fabrik(20,80,true)}
    <g class="s-kran"><line x1="200" y1="160" x2="200" y2="30"/><line x1="160" y1="34" x2="300" y2="34"/><line x1="200" y1="30" x2="300" y2="34"/><line x1="276" y1="34" x2="276" y2="88"/></g>
    <rect class="s-d" x="252" y="88" width="48" height="26" rx="3"/><rect class="s-d2" x="258" y="94" width="36" height="4"/><rect class="s-d2" x="258" y="102" width="36" height="4"/>
    <g transform="translate(150 118)"><rect class="s-ok" width="120" height="30" rx="6"/><text class="s-auf-ok" x="60" y="20" text-anchor="middle" font-size="13" font-weight="700">Wir stellen ein!</text></g>
    <path class="s-pfeil-gruen" d="M290 160l30-40 20 14 40-70"/><path class="s-ok" d="M392 50l-20 2 14 16z"/>`,
  lockdown:()=>`<rect class="s-himmel" width="400" height="200"/><rect class="s-boden" y="166" width="400" height="34"/>
    ${[10,140,270].map((x,i)=>`<g transform="translate(${x} 40)"><rect class="s-t2" width="120" height="126"/><rect class="s-t" y="-8" width="120" height="14" rx="3"/>
      <rect class="s-rollo" x="12" y="30" width="96" height="96"/>${[40,52,64,76,88,100,112].map(y=>`<line class="s-linie" x1="12" x2="108" y1="${y}" y2="${y}"/>`).join('')}
      ${i===1?`<g transform="translate(26 56)"><rect class="s-rot" width="68" height="24" rx="4"/><text class="s-auf-rot" x="34" y="16" text-anchor="middle" font-size="11" font-weight="700">Geschlossen</text></g>`:''}</g>`).join('')}
    ${virus(60,22,7)}${virus(210,16,9)}${virus(345,26,6)}${virus(300,186,5)}`,
  energie:()=>`<rect class="s-himmel" width="400" height="200"/><rect class="s-boden" y="160" width="400" height="40"/>
    <rect class="s-a2" x="0" y="128" width="190" height="12" rx="6"/><circle class="s-a" cx="150" cy="134" r="12"/><rect class="s-a" x="146" y="112" width="8" height="12"/>
    <g transform="translate(40 30)"><path class="s-flamme" d="M50 120C10 110 0 70 30 40c0 20 10 26 18 28C40 40 50 14 72 0c-6 30 30 46 26 80-2 22-20 38-48 40z"/><path class="s-flamme2" d="M52 116c-18-6-20-28-6-42 2 12 8 16 14 16-2-14 4-28 16-36-2 20 14 28 10 46-2 10-14 18-34 16z"/></g>
    <g transform="translate(220 40) rotate(-12)"><path class="s-warn2" d="M0 20L20 0h90v60H20z"/><circle class="s-himmel" cx="22" cy="30" r="5"/><text class="s-text" x="66" y="40" text-anchor="middle" font-size="24" font-weight="700">€€€</text></g>
    <path class="s-pfeil-rot" d="M230 150l50-30 30 10 50-50"/><path class="s-rot" d="M372 66l-4 26-20-14z"/>
    <g transform="translate(358 96)"><rect class="s-weiss" x="-7" y="0" width="14" height="52" rx="7"/><rect class="s-rot" x="-3" y="6" width="6" height="44" rx="3"/><circle class="s-rot" cx="0" cy="56" r="10"/></g>`,
  flaute:()=>`<rect class="s-himmel" width="400" height="200"/><rect class="s-boden" y="160" width="400" height="40"/>${fabrik(14,80,false)}
    <g class="s-kran"><line x1="190" y1="160" x2="190" y2="40"/><line x1="160" y1="44" x2="280" y2="44"/><line x1="260" y1="44" x2="260" y2="84"/></g>
    <g transform="translate(236 84)"><path class="s-gewicht" d="M8 0h32l8 40H0z"/><text class="s-auf-gewicht" x="24" y="30" text-anchor="middle" font-size="20" font-weight="700">%</text></g>
    <path class="s-linie-dick" d="M150 150h240"/><g transform="translate(300 126)"><path class="s-d" d="M0 24h44c4 0 6-4 2-6L36 14"/><circle class="s-warn2" cx="22" cy="12" r="12"/><path class="s-schnecke" d="M22 12m-6 0a6 6 0 1 0 12 0a6 6 0 1 0-12 0"/><line class="s-linie" x1="40" y1="14" x2="46" y2="2"/><line class="s-linie" x1="44" y1="16" x2="52" y2="6"/></g>
    <g transform="translate(150 128)"><rect class="s-warn" width="80" height="22" rx="4"/><text class="s-auf-warn" x="40" y="15" text-anchor="middle" font-size="11" font-weight="700">Baustopp</text></g>`
};

/** Szene als SVG mit Alternativtext */
export const szene=(k,alt)=>`<svg class="kj-sz" viewBox="0 0 400 200" role="img" aria-label="${esc(alt)}">${SZENEN[k]()}</svg>`;

/** Kleines Porträt für eine erfundene Stimme (Kopf, Haare, Oberkörper), Variante nach Nummer */
export const kopf=n=>`<svg class="kj-kopf" viewBox="0 0 48 48" aria-hidden="true"><circle class="s-a2" cx="24" cy="24" r="24"/>
  <path class="s-t" d="M8 46c2-10 8-14 16-14s14 4 16 14z"/><circle class="s-haut" cx="24" cy="20" r="9"/>
  <path class="s-haar${n%2}" d="${n%2?'M14 20c0-8 4-12 10-12s10 4 10 12c-2-4-6-6-10-6s-8 2-10 6z':'M14 22c-2-10 4-15 10-15 7 0 12 5 10 15-1-5-4-8-10-8-5 0-9 3-10 8z'}"/></svg>`;

/** Mini-Konjunkturwelle mit Punkt an der Stelle x (0 bis 1) für die Phasen-Knöpfe */
export const welle=x=>{const y=t=>20-12*Math.sin(t*2*Math.PI+0.3);
  const d=Array.from({length:41},(_,i)=>`${i?'L':'M'}${(i*2).toFixed(1)} ${y(i/40).toFixed(1)}`).join('');
  return `<svg class="kj-welle" viewBox="-4 0 88 40" aria-hidden="true"><path d="${d}"/><circle cx="${80*x}" cy="${y(x)}" r="5"/></svg>`};
