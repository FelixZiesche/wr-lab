// Rechenmodell der Geldstadt: der erweiterte Kreislauf (Stufe 4) als kleine Simulation. Kein HTML, kein 3D, nur Zahlen.
//   stroeme(Y, r)      alle 13 Geldströme beim Volkseinkommen Y und den Reglern r, dazu die Lücke (gedachte Mrd. €)
//   ziel(r)            Volkseinkommen, bei dem jeder Sektor wieder ausgeglichen ist
//   naechste(Y, r)     Volkseinkommen der nächsten Runde
//
// Regel: Was die Unternehmen in einer Runde einnehmen, zahlen sie in der nächsten Runde als Einkommen (Y) aus.
// Lücke > 0: Waren bleiben liegen. Genau so viel Geld staut sich bei den Banken, denn dann gilt S > I + KR + (X − M).
// Lücke < 0: Die Nachfrage ist größer als die Produktion, und die Banken verleihen mehr, als gespart wird.
//
// Mit den Startwerten kommen genau die Zahlen aus STUFEN[4] heraus (y 100, ch 80, sh 15, …), die die Schüler vorher ausrechnen.
// Annahmen: Steuersätze, Sparquote und Importanteil sind fest, Transfers (20) und Subventionen (5) ändern sich nicht,
// die Investitionen hängen nur am Leitzins. Preise, Löhne pro Stunde und Kapazitätsgrenzen fehlen im Modell.
import { STUFEN } from './daten.js';

const W=STUFEN[4].werte;
const NETTO=W.y+W.zh-W.tdir;       // verfügbares Einkommen am Start: 95
const TIND=W.tind/W.ch;            // indirekte Steuern je Euro Konsum
const IMP=W.m/W.y;                 // Importe je Euro Einkommen
const ZINSWIRKUNG=1.6;             // Mrd. € weniger Investitionen je Prozentpunkt Leitzins
export const UEBERHITZT=115;       // darüber weist die Seite auf die Grenze des Modells hin (Preise fehlen)

/* Regler: start ist die Einstellung, bei der alles ausgeglichen ist */
export const REGLER_START={s:16,t:25,g:W.cst,i:2.75,x:W.x};
// Angezeigt wird die Sparquote ganzzahlig (16 %), gerechnet mit dem genauen Startwert 15 von 95
const quote=s=>s/REGLER_START.s*(W.sh/NETTO);

export function stroeme(Y,r){
  const tdir=Y*r.t/100,netto=Y+W.zh-tdir,sh=netto*quote(r.s),ch=netto-sh,tind=ch*TIND;
  const inv=Math.max(0,W.in-ZINSWIRKUNG*(r.i-REGLER_START.i)),m=Y*IMP;
  const kr=W.zh+W.zu+r.g-tdir-tind,xm=r.x-m;
  return {werte:{y:Y,ch,sh,tdir,zh:W.zh,tind,zu:W.zu,cst:r.g,in:inv,kr,x:r.x,m,xm},luecke:sh-inv-kr-xm};
}
export const naechste=(Y,r)=>Y-stroeme(Y,r).luecke;
// Die Lücke wächst gleichmäßig mit Y, darum reichen zwei Punkte für die Nullstelle
export function ziel(r){const a=stroeme(0,r).luecke,b=stroeme(100,r).luecke;return -a*100/(b-a)}

/* Missionen: r = Regler nach dem Ereignis, fest = gesperrte Regler, min = tiefster erlaubter Wert, ziele prüfen die ausgeglichene Stadt */
export const erfuellt=(z,w)=>{const v=Math.round(w[z.strom]*10)/10;return z.min!=null?v>=z.min:v<=z.max};
