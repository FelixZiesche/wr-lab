// Lernwerkstatt Konjunktur: kleine SVG-Grafiken für den Konjunktur-Detektiv (Porträt der Stimmen, Konjunkturwelle).
// Farben nur über Klassen (konjunktur.css, M3-Farbrollen), damit hell und dunkel funktionieren.

/** Kleines Porträt für eine erfundene Stimme (Kopf, Haare, Oberkörper), Variante nach Nummer */
export const kopf=n=>`<svg class="kj-kopf" viewBox="0 0 48 48" aria-hidden="true"><circle class="s-a2" cx="24" cy="24" r="24"/>
  <path class="s-t" d="M8 46c2-10 8-14 16-14s14 4 16 14z"/><circle class="s-haut" cx="24" cy="20" r="9"/>
  <path class="s-haar${n%2}" d="${n%2?'M14 20c0-8 4-12 10-12s10 4 10 12c-2-4-6-6-10-6s-8 2-10 6z':'M14 22c-2-10 4-15 10-15 7 0 12 5 10 15-1-5-4-8-10-8-5 0-9 3-10 8z'}"/></svg>`;

/** Mini-Konjunkturwelle mit Punkt an der Stelle x (0 bis 1) für die Phasen-Knöpfe */
export const welle=x=>{const y=t=>20-12*Math.sin(t*2*Math.PI+0.3);
  const d=Array.from({length:41},(_,i)=>`${i?'L':'M'}${(i*2).toFixed(1)} ${y(i/40).toFixed(1)}`).join('');
  return `<svg class="kj-welle" viewBox="-4 0 88 40" aria-hidden="true"><path d="${d}"/><circle cx="${80*x}" cy="${y(x)}" r="5"/></svg>`};
