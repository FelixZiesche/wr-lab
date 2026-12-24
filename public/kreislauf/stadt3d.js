// Die Geldstadt in 3D (three.js, erst beim Öffnen geladen): eine weiße Modellstadt, farbig sind vor allem die Geldströme.
// Fünf Viertel stehen wie im Kreislauf-Diagramm: Haushalte, Staat, Unternehmen in der Mitte, Banken, Ausland.
//   baueStadt(buehne, {trotzdem, onSektor, onLangsam})  → Stadt oder null (kein WebGL oder nur langsame Software-Grafik)
//     setze({werte, luecke, d})  neue Beträge: Bögen werden dicker oder dünner, mehr oder weniger Münzen fließen
//     waehle(id|null)            nur die Ströme eines Viertels hervorheben
//     drehe(±1), zoom(±1), feier(), ende()
// Was man sieht: Bögen = Geldströme · Figuren auf dem Weg = Arbeit · Rauch und Licht = Produktion · Kisten = liegen gebliebene
// Waren · Münzstapel vor der Bank = gestautes Geld · Kran und Rohbau = Investitionen · Flügel der Schule = Staatsausgaben ·
// Container auf dem Schiff = Exporte und Importe. Alle Farben kommen aus den CSS-Rollen, im Dunkelmodus ist es Nacht.
import { SEKTOREN, STROEME } from './daten.js';

const ruhig=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const GELD=STROEME.filter(s=>s.art==='geld');
const ORT={h:[-12,-9.6,3.9],s:[12,-9.6,3.9],u:[0,0,4.6],b:[-12,9.6,3.7],a:[12.2,9.8,3.4]};   // x, z, Radius des Viertels
// Lage der Beträge auf den Bögen (0 = Anfang, 1 = Ende)
const LAGE={y:.3,ch:.42,sh:.5,in:.45,tdir:.62,zh:.3,tind:.35,zu:.5,cst:.75,kr:.5,x:.35,m:.4,xm:.42};
const NAME={h:[-15,0,-5.1],s:[15.2,0,-5.3],u:[.9,0,5.7],b:[-12.4,0,14.2],a:[12.6,0,14.4]};
const M=1/22;   // Maßstab der Abstände off aus dem Diagramm
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const SYM=s=>`${s.sym}${s.sub?`<sub>${s.sub}</sub>`:''}`;

let aktiv=null;   // nur eine Stadt zur Zeit, sonst sammeln sich beim Öffnen und Schließen WebGL-Kontexte an

export async function baueStadt(buehne,{trotzdem=false,onSektor,onLangsam}={}){
  const T=await import('../shared/vendor/three/three.module.min.js');
  if(!buehne.isConnected)return null;
  aktiv?.();aktiv=null;
  let r;
  const canvas=document.createElement('canvas');
  try{
    const o={alpha:true,antialias:true,failIfMajorPerformanceCaveat:!trotzdem,powerPreference:'high-performance'};
    const gl=canvas.getContext('webgl2',o);if(!gl)return null;
    r=new T.WebGLRenderer({canvas,context:gl,...o});
  }catch(e){return null}
  canvas.className='wst-canvas';canvas.setAttribute('aria-hidden','true');
  buehne.prepend(canvas);
  const schild=document.createElement('div');schild.className='wst-schilder';canvas.after(schild);

  /* ---------- Farben aus den CSS-Rollen ---------- */
  const probe=document.createElement('span');probe.hidden=true;buehne.append(probe);
  const rolle=n=>{probe.style.color='';probe.style.color=`var(${n})`;return new T.Color(getComputedStyle(probe).color)};
  const mix=(a,b,t)=>a.clone().lerp(b,t);
  const mat=n=>MAT[n]||(MAT[n]=new T.MeshLambertMaterial());
  const MAT={};
  let F={},nacht=false;
  function farben(){
    const bg=rolle('--md-surface-container-low');nacht=bg.getHSL({}).l<.4;
    const weiss=nacht?mix(rolle('--md-surface-container-highest'),rolle('--md-primary-container'),.35):new T.Color(1,1,1);
    const dach=(n,t=.5)=>mix(weiss,rolle(n),nacht?t*.75:t);
    const wiese=nacht?mix(rolle('--md-surface-container-high'),rolle('--md-wk-gut-container'),.35):mix(rolle('--md-surface-container-lowest'),rolle('--md-wk-gut-container'),.26);
    F={geld:rolle('--wst-muenze'),plus:rolle('--md-wk-plus'),minus:rolle('--md-wk-minus'),figur:rolle('--md-primary'),grau:rolle('--md-outline')};
    const setz={wand:weiss,wand2:mix(weiss,rolle('--md-outline-variant'),nacht?.2:.28),sockel:mix(rolle('--md-surface-container-highest'),rolle('--md-outline-variant'),.45),
      wiese,platz:mix(wiese,rolle('--md-surface-container-highest'),.8),strasse:mix(rolle('--md-surface-container-highest'),rolle('--md-outline-variant'),nacht?.6:.35),
      wasser:nacht?mix(rolle('--md-primary-container'),bg,.35):mix(rolle('--md-primary-container'),rolle('--md-primary'),.16),
      dachH:dach('--md-o-C',.5),dachU:dach('--md-wk-gut',.5),dachB:dach('--md-wk-b',.5),dachS:dach('--md-wk-s',.5),dachA:dach('--md-wk-a',.55),
      baum:mix(wiese,rolle('--md-wk-gut'),nacht?.3:.45),stamm:mix(weiss,rolle('--md-wk-a'),.5),metall:rolle('--md-outline'),
      kran:F.geld,kiste:mix(rolle('--md-wk-a'),rolle('--md-wk-geld-container'),.45),containerX:rolle('--md-wk-a'),containerM:rolle('--md-primary'),rumpf:nacht?rolle('--md-outline'):mix(rolle('--md-on-surface'),rolle('--md-outline'),.5)};
    Object.entries(setz).forEach(([n,c])=>mat(n).color.copy(c));
    const licht=rolle('--wst-muenze'),glas=mix(rolle('--md-primary-container'),rolle('--md-outline-variant'),.45);
    fenster.forEach((m,i)=>{m.color.copy(nacht?mix(licht,new T.Color(1,1,1),.25):glas);m.userData={an:m.color.clone(),aus:nacht?mix(bg,weiss,.35):mix(rolle('--md-outline'),bg,.15)}});
    himmel.color.copy(new T.Color(1,1,1));himmel.groundColor.copy(nacht?rolle('--md-surface-container'):new T.Color(.82,.84,.88));
    himmel.intensity=nacht?1.5:1.75;sonne.intensity=nacht?.9:2.1;sonne.color.copy(nacht?rolle('--md-primary'):new T.Color(1,.97,.92));
    schilder.forEach(s=>s());
    if(stand)setze(stand);
    r.shadowMap.needsUpdate=true;neu=true;
  }

  /* ---------- Szene, Licht, Kamera ---------- */
  const szene=new T.Scene(),kamera=new T.PerspectiveCamera(30,1,1,220);
  const himmel=new T.HemisphereLight(),sonne=new T.DirectionalLight();
  sonne.position.set(-16,26,10);sonne.castShadow=true;
  const handy=Math.min(innerWidth,innerHeight)<600;
  sonne.shadow.mapSize.setScalar(handy?1024:2048);sonne.shadow.radius=5;sonne.shadow.bias=-.0006;sonne.shadow.normalBias=.04;
  Object.assign(sonne.shadow.camera,{left:-24,right:24,top:22,bottom:-22,near:2,far:70});
  szene.add(himmel,sonne);
  r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.shadowMap.autoUpdate=false;
  r.setPixelRatio(Math.min(devicePixelRatio||1,handy?1.75:2));

  /* ---------- Baukasten: viele kleine Formen, pro Material ein Netz ---------- */
  const teile=new Map(),matrix=new T.Matrix4(),quat=new T.Quaternion(),oben=new T.Vector3(0,1,0);
  const fenster=[0,1,2,3].map(()=>new T.MeshBasicMaterial());fenster.forEach((m,i)=>{MAT['fenster'+i]=m});
  const schilder=[];
  function teil(n,g,x,y,z,ry=0){
    g=g.index?g.toNonIndexed():g;quat.setFromAxisAngle(oben,ry);
    g.applyMatrix4(matrix.compose(new T.Vector3(x,y,z),quat,new T.Vector3(1,1,1)));
    if(!teile.has(n))teile.set(n,[]);teile.get(n).push(g);
  }
  const box=(n,x,y,z,b,h,t,ry)=>teil(n,new T.BoxGeometry(b,h,t),x,y+h/2,z,ry);
  const zyl=(n,x,y,z,ru,ro,h,seg=20)=>teil(n,new T.CylinderGeometry(ro,ru,h,seg),x,y+h/2,z);
  // Satteldach: First läuft in x-Richtung
  function dach(n,x,y,z,b,h,t,ry){
    const a=b/2,c=t/2,p=[[-a,0,c],[a,0,c],[a,h,0],[-a,h,0],[-a,0,-c],[a,0,-c]];
    const f=[[0,1,2],[0,2,3],[5,4,3],[5,3,2],[1,5,2],[4,0,3],[4,5,1],[4,1,0]];
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(f.flat().flatMap(i=>p[i]),3));g.computeVertexNormals();
    teil(n,g,x,y,z,ry);
  }
  // Fensterreihen auf der Vorder- und Rückseite, verteilt auf vier Lichtgruppen
  let fn=0;
  function scheiben(x,y,z,b,t,spalten,reihen,dy=.62,gr=.24,ry=0){
    const c=Math.cos(ry),s=Math.sin(ry);
    for(const seite of [1,-1])for(let j=0;j<reihen;j++)for(let i=0;i<spalten;i++){
      const px=(i+.5)/spalten*b-b/2,pz=seite*(t/2+.012);
      box('fenster'+(fn++*7%4),x+px*c+pz*s,y+j*dy,z-px*s+pz*c,gr,gr*1.25,.02,ry);
    }
  }
  function haus(x,z,b,h,t,ry=0,n='dachH'){
    box('wand',x,0,z,b,h,t,ry);dach(n,x,h,z,b+.18,b*.42,t+.22,ry);scheiben(x,.35,z,b,t,2,h>1.2?2:1,.55,.22,ry);
  }
  // Ladenschild mit echter Schrift
  function tafel(text,x,y,z,b,h,hg,vg){
    const c=document.createElement('canvas');c.width=512;c.height=Math.round(512*h/b);
    const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
    const m=new T.Mesh(new T.PlaneGeometry(b,h),new T.MeshBasicMaterial({map:tex}));m.position.set(x,y,z);szene.add(m);
    schilder.push(()=>{const k=c.getContext('2d');k.fillStyle='#'+rolle(hg).getHexString();k.fillRect(0,0,c.width,c.height);
      k.fillStyle='#'+rolle(vg).getHexString();k.textAlign='center';k.textBaseline='middle';
      let p=c.height*.66;do{k.font=`600 ${p}px "Google Sans",sans-serif`;p-=4}while(k.measureText(text).width>c.width*.9&&p>10);
      k.fillText(text,c.width/2,c.height*.53);tex.needsUpdate=true;neu=true});
  }

  /* ---------- Platte, Wasser, Wege ---------- */
  const X=18.4,Z=15.6,E=2.4;
  const land=new T.Shape();
  land.moveTo(-X+E,-Z);land.lineTo(X-E,-Z);land.quadraticCurveTo(X,-Z,X,-Z+E);land.lineTo(X,2.2);
  land.bezierCurveTo(13,1.2,9.4,3.2,7.2,5);land.bezierCurveTo(4.4,7.2,.2,6.4,-1,9.4);land.bezierCurveTo(-1.8,11.6,-1.2,13.6,-2.4,Z);
  land.lineTo(-X+E,Z);land.quadraticCurveTo(-X,Z,-X,Z-E);land.lineTo(-X,-Z+E);land.quadraticCurveTo(-X,-Z,-X+E,-Z);
  const platte=new T.Shape();
  platte.moveTo(-X+E,-Z);platte.lineTo(X-E,-Z);platte.quadraticCurveTo(X,-Z,X,-Z+E);platte.lineTo(X,Z-E);platte.quadraticCurveTo(X,Z,X-E,Z);
  platte.lineTo(-X+E,Z);platte.quadraticCurveTo(-X,Z,-X,Z-E);platte.lineTo(-X,-Z+E);platte.quadraticCurveTo(-X,-Z,-X+E,-Z);
  const flach=(n,form,hoehe,y)=>{const g=new T.ExtrudeGeometry(form,{depth:hoehe,bevelEnabled:false,curveSegments:16});g.rotateX(Math.PI/2);teil(n,g,0,y,0)};
  flach('wasser',platte,.5,-.42);flach('sockel',platte,.55,-.9);flach('wiese',land,.5,0);
  zyl('wiese',ORT.a[0],-.42,ORT.a[1],4.4,4.1,.42,40);
  Object.entries(ORT).forEach(([id,[x,z,rad]])=>zyl('platz',x,0,z,rad-.3,rad-.3,.05,48));
  const weg=(a,b,w=1)=>{const [x1,z1]=ORT[a],[x2,z2]=ORT[b],l=Math.hypot(x2-x1,z2-z1);box('strasse',(x1+x2)/2,.005,(z1+z2)/2,l,.03,w,-Math.atan2(z2-z1,x2-x1))};
  weg('h','u',1.5);weg('s','u',1.1);weg('b','u',1.1);weg('h','s');weg('h','b');

  /* ---------- Haushalte: Häuser und ein Plattenbau ---------- */
  {const [x,z]=ORT.h;
    box('wand',x-.3,0,z-2.5,5,2.9,1.15);box('dachH',x-.3,2.9,z-2.5,5.15,.14,1.3);scheiben(x-.3,.35,z-2.5,5,1.15,9,4,.64,.26);
    haus(x-2.5,z-.2,1.35,1.15,1.2,.12);haus(x-.5,z-.4,1.3,1,1.15,-.06);haus(x+1.6,z-.5,1.35,1.3,1.2,.1);
    haus(x-1.9,z+1.7,1.35,1,1.2,-.1);haus(x+.1,z+1.75,1.3,1.25,1.15,.08)}
  /* ---------- Unternehmen: Fabrik, Mr. Kebab, Sporthaus, Kaianlage ---------- */
  {const [x,z]=ORT.u;
    box('wand',x-1.5,0,z-1.5,3.9,1.5,2.6);
    for(let i=0;i<3;i++){const g=new T.BufferGeometry(),b=1.3,h=.75,t=2.6,p=[[0,0,t/2],[b,0,t/2],[0,h,t/2],[0,0,-t/2],[b,0,-t/2],[0,h,-t/2]];
      g.setAttribute('position',new T.Float32BufferAttribute([[0,1,2],[4,3,5],[1,4,5],[1,5,2],[3,0,2],[3,2,5]].flat().flatMap(k=>p[k]),3));g.computeVertexNormals();teil('dachU',g,x-3.45+i*1.3,1.5,z-1.5)}
    scheiben(x-1.5,.45,z-1.5,3.9,2.6,6,1,.6,.34);
    zyl('wand2',x-2.9,0,z-3.1,.3,.22,4.4);zyl('wand2',x-1.9,0,z-3.1,.3,.22,3.7);zyl('dachU',x-2.9,4.1,z-3.1,.245,.235,.22);zyl('dachU',x-1.9,3.4,z-3.1,.245,.235,.22);
    box('wand',x+1.9,0,z+1,2.3,1.35,1.5);box('dachU',x+1.9,1.35,z+1,2.45,.12,1.65);box('dachU',x+1.9,.86,z+1.95,2.3,.07,.5);
    scheiben(x+1.9,.28,z+1,2.1,1.5,3,1,.6,.36);tafel('Mr. Kebab',x+1.9,1.13,z+1.79,1.9,.36,'--md-wk-gut','--md-on-wk-gut');
    box('wand',x+2.1,0,z-1.5,2.2,1.9,1.6);box('dachU',x+2.1,1.9,z-1.5,2.35,.12,1.75);scheiben(x+2.1,.3,z-1.5,2.1,1.6,3,2,.62,.34);tafel('Sporthaus',x+2.1,1.66,z-.68,1.6,.3,'--md-surface-container-lowest','--md-on-surface')}
  // Baustelle links der Fabrik: Rohbau wächst mit den Investitionen
  const bau={x:-7.4,z:-.2,stock:[],hoehe:0,arm:new T.Group()};
  box('platz',bau.x,.0,bau.z,3.4,.05,2.8);zyl('kran',bau.x-1.2,0,bau.z-.8,.09,.09,4.5,8);box('metall',bau.x-1.2,0,bau.z-.8,.6,.18,.6);
  {const a=new T.Mesh(new T.BoxGeometry(3.3,.12,.12),mat('kran'));a.position.x=.8;const g=new T.Mesh(new T.BoxGeometry(.4,.34,.34),mat('metall'));g.position.x=-.75;
    const s=new T.Mesh(new T.BoxGeometry(.03,1.3,.03),mat('metall'));s.position.set(1.9,-.65,0);const l=new T.Mesh(new T.BoxGeometry(.6,.14,.3),mat('wand2'));l.position.set(1.9,-1.35,0);
    bau.arm.add(a,g,s,l);bau.arm.position.set(bau.x-1.2,4.5,bau.z-.8);bau.arm.rotation.y=-.5;szene.add(bau.arm);
    for(let i=0;i<7;i++){const m=new T.Group(),d=new T.Mesh(new T.BoxGeometry(1.7,.1,1.5),mat('wand2'));m.add(d);
      for(const [px,pz] of [[-.7,-.6],[.7,-.6],[-.7,.6],[.7,.6]]){const p=new T.Mesh(new T.BoxGeometry(.13,.42,.13),mat('wand'));p.position.set(px,-.26,pz);m.add(p)}
      m.children.forEach(c=>{c.castShadow=c.receiveShadow=true});m.position.set(bau.x+.55,.52*(i+1),bau.z);m.scale.setScalar(.001);szene.add(m);bau.stock.push(m)}}
  /* ---------- Banken: Tempel mit Säulen, davor Platz für gestautes Geld ---------- */
  {const [x,z]=ORT.b;
    for(let i=0;i<3;i++)box('wand2',x,.12*i,z-.9,5-.36*i,.12,3.5-.36*i);
    box('wand',x,.36,z-1.3,3.6,2,1.9);for(let i=0;i<6;i++)zyl('wand',x-1.75+i*.7,.36,z+.15,.15,.13,1.9,14);
    box('wand',x,2.26,z-.75,4.3,.34,2.7);dach('dachB',x,2.6,z-.75,4.5,.95,2.9);tafel('Bank',x,2.43,z+.615,1.5,.27,'--md-wk-b-container','--md-on-wk-b-container');
    scheiben(x,.8,z-1.3,3.2,1.9,4,1,.6,.34)}
  /* ---------- Staat: Rathaus mit Uhrturm, Schule mit Flügeln ---------- */
  const fluegel=[];
  {const [x,z]=ORT.s;
    box('wand',x-1,0,z-1.6,3.6,1.8,1.7);dach('dachS',x-1,1.8,z-1.6,3.8,1,1.95);scheiben(x-1,.4,z-1.6,3.4,1.7,6,2,.7,.28);
    box('wand',x-1,0,z-.75,1.1,3.3,1.1);const sp=new T.ConeGeometry(.95,1.5,4);sp.rotateY(Math.PI/4);teil('dachS',sp,x-1,4.05,z-.75);
    zyl('dachS',x-1,0,z-.75,.01,.01,.01);{const u=new T.CylinderGeometry(.36,.36,.06,24);u.rotateX(Math.PI/2);teil('wand2',u,x-1,2.75,z-.18);}
    box('metall',x-1,2.75,z-.14,.05,.26,.03);box('metall',x-.92,2.73,z-.14,.2,.05,.03);
    box('wand',x+1.3,0,z+1.5,1.8,1.3,1.3);box('dachS',x+1.3,1.3,z+1.5,1.95,.12,1.45);tafel('Schule',x+1.3,1.12,z+2.17,1.2,.28,'--md-surface-container-lowest','--md-on-surface');scheiben(x+1.3,.32,z+1.5,1.6,1.3,3,1,.6,.32);
    // Anbauten: je mehr der Staat ausgibt, desto mehr stehen
    [[-.3,1.5],[-1.7,1.5],[2.4,-.4],[2.4,-2.1]].forEach(([dx,dz])=>{const g=new T.Group(),w=new T.Mesh(new T.BoxGeometry(1.25,1,1.2),mat('wand')),d=new T.Mesh(new T.BoxGeometry(1.35,.12,1.3),mat('dachS'));
      w.position.y=.5;d.position.y=1.06;g.add(w,d);[-.35,0,.35].forEach((f,i)=>{const s=new T.Mesh(new T.BoxGeometry(.22,.3,.02),fenster[i]);s.position.set(f,.52,.615);g.add(s)});
      [w,d].forEach(c=>{c.castShadow=c.receiveShadow=true});g.position.set(x+dx,0,z+dz);g.scale.y=.001;szene.add(g);fluegel.push(g)})}
  /* ---------- Ausland: Insel mit Skyline und Hafenkran ---------- */
  {const [x,z]=ORT.a;
    [[1.3,-1.2,1.1,4.6],[.1,-1.7,1,3.2],[2.1,.2,.9,3],[.9,.1,.85,2.2]].forEach(([dx,dz,b,h],i)=>{box('wand',x+dx,0,z+dz,b,h,b);box('dachA',x+dx,h,z+dz,b+.1,.14,b+.1);scheiben(x+dx,.4,z+dz,b,b,2,Math.floor(h/.62)-1,.62,.24);if(!i)zyl('metall',x+dx,h,z+dz,.05,.02,1.1,6)});
    zyl('wand',x+1.9,0,z+2,.36,.24,1.9);zyl('dachA',x+1.9,.7,z+2,.33,.31,.4);zyl('dachA',x+1.9,1.9,z+2,.3,.02,.4);
    box('metall',x-2.4,0,z+.5,.14,2.4,.14);box('metall',x-2.4,0,z+1.6,.14,2.4,.14);box('kran',x-2.9,2.4,z+1.05,2.7,.16,.3);box('containerX',x-1.4,0,z+1.7,.9,.36,.42);box('containerM',x-1.4,.36,z+1.7,.9,.36,.42);box('containerM',x-1.3,0,z+.7,.9,.36,.42)}
  // Im Hintergrund: Rundturm, wie er in Jena stehen könnte
  zyl('wand',-4.4,0,-13,1.05,1.05,5.6,36);zyl('dachB',-4.4,5.6,-13,1.1,1.1,.16,36);for(let i=0;i<8;i++)zyl('fenster'+(i%4),-4.4,.5+i*.62,-13,1.065,1.065,.2,36);
  // Bäume, mit festem Zufall verteilt und nie auf Wegen, Plätzen oder im Wasser
  {let s=7;const z01=()=>(s=(s*16807)%2147483647)/2147483647,strecken=[['h','u'],['s','u'],['b','u'],['h','s'],['h','b']];
    const nah=(px,pz)=>Object.values(ORT).some(([x,z,rad])=>Math.hypot(px-x,pz-z)<rad+.35)||Math.hypot(px-bau.x,pz-bau.z)<2.5||Math.hypot(px+4.4,pz+13)<1.7||(px>-2.6&&pz>4.6)||(px>5.6&&pz>.6)
      ||strecken.some(([a,b])=>{const [x1,z1]=ORT[a],[x2,z2]=ORT[b],l2=(x2-x1)**2+(z2-z1)**2,t=clamp(((px-x1)*(x2-x1)+(pz-z1)*(z2-z1))/l2,0,1);return Math.hypot(px-x1-t*(x2-x1),pz-z1-t*(z2-z1))<1.25});
    for(let n=0,i=0;n<64&&i<900;i++){const x=(z01()*2-1)*(X-.9),z=(z01()*2-1)*(Z-.9);if(nah(x,z))continue;const g=.65+z01()*.6;zyl('stamm',x,0,z,.07*g,.05*g,.4*g,6);
      const k=n%3?new T.IcosahedronGeometry(.46*g,1):new T.ConeGeometry(.42*g,1.15*g,9);teil('baum',k,x,(n%3?.72:.9)*g,z);n++}}

  for(const [n,l] of teile){
    const anz=l.reduce((a,g)=>a+g.attributes.position.count,0),p=new Float32Array(anz*3),no=new Float32Array(anz*3);let o=0;
    for(const g of l){p.set(g.attributes.position.array,o);no.set(g.attributes.normal.array,o);o+=g.attributes.position.array.length;g.dispose()}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(no,3));
    const m=new T.Mesh(g,mat(n)),hell=n.startsWith('fenster');m.castShadow=!hell&&!['wiese','platz','strasse','wasser','sockel'].includes(n);m.receiveShadow=!hell;szene.add(m);
  }

  /* ---------- Geldströme: Bögen mit Münzen ---------- */
  const SEG=44,RAD=8,vek=(x,y,z)=>new T.Vector3(x,y,z);
  const fluesse=GELD.map(s=>{
    const [ax,az,ar]=ORT[s.von],[bx,bz,br]=ORT[s.nach],l=Math.hypot(bx-ax,bz-az),dx=(bx-ax)/l,dz=(bz-az)/l,v=s.von<s.nach?1:-1,o=(s.off||0)*M*1.15*v,nx=-dz*o,nz=dx*o;
    const kr=s.id==='kr',h=kr?10.5:2.2+(l-ar-br)*.2,y0=.25;
    const p0=vek(ax+dx*ar+nx,y0,az+dz*ar+nz),p1=vek(bx-dx*br+nx,y0,bz-dz*br+nz);
    if(kr){p0.set(ax+.6,3.6,az-.9);p1.set(bx-1,5,bz-.75)}
    const c=(l-ar-br)*.22,k=new T.CubicBezierCurve3(p0,vek(p0.x+dx*c,p0.y+h*1.25,p0.z+dz*c),vek(p1.x-dx*c,p1.y+h*1.25,p1.z-dz*c),p1);
    const pkt=k.getSpacedPoints(SEG),fr=k.computeFrenetFrames(SEG,false),g=new T.BufferGeometry(),pos=new Float32Array((SEG+1)*RAD*3),nor=new Float32Array(pos.length),ix=[];
    for(let i=0;i<=SEG;i++)for(let j=0;j<RAD;j++){const w=j/RAD*Math.PI*2,n=fr.normals[i].clone().multiplyScalar(Math.cos(w)).addScaledVector(fr.binormals[i],Math.sin(w)),q=(i*RAD+j)*3;
      nor.set([n.x,n.y,n.z],q);if(i<SEG){const a=i*RAD+j,b=i*RAD+(j+1)%RAD;ix.push(a,b,a+RAD,b,b+RAD,a+RAD)}}
    g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('normal',new T.BufferAttribute(nor,3));g.setIndex(ix);
    const m=new T.MeshLambertMaterial({transparent:true,opacity:.36,side:T.DoubleSide,depthWrite:false}),netz=new T.Mesh(g,m);netz.frustumCulled=false;szene.add(netz);
    const spitze=new T.Mesh(new T.ConeGeometry(1,2.1,16),new T.MeshLambertMaterial({transparent:true}));szene.add(spitze);
    const el=document.createElement('span');el.className='wst-strom';el.setAttribute('aria-hidden','true');schild.append(el);
    return {s,pkt,nor,g,m,netz,spitze,el,laenge:k.getLength(),r:0,rZiel:0,wert:0,wertZiel:0,acc:Math.random(),d:0,anker:pkt[Math.round(SEG*(LAGE[s.id]??.5))]};
  });
  function rohr(f){
    const p=f.g.attributes.position.array,vor=f.wert>=0;
    for(let i=0;i<=SEG;i++){const c=f.pkt[i],t=vor?i/SEG:1-i/SEG,rr=f.r*(t>.955?0:1);for(let j=0;j<RAD;j++){const q=(i*RAD+j)*3;p[q]=c.x+f.nor[q]*rr;p[q+1]=c.y+f.nor[q+1]*rr;p[q+2]=c.z+f.nor[q+2]*rr}}
    f.g.attributes.position.needsUpdate=true;
    const e=vor?f.pkt[SEG]:f.pkt[0],v=vor?f.pkt[SEG-2]:f.pkt[2],ri=e.clone().sub(v).normalize(),gr=Math.max(.2,f.r*2.1);
    f.spitze.scale.setScalar(gr);f.spitze.position.copy(e).addScaledVector(ri,-gr*1.02);f.spitze.quaternion.setFromUnitVectors(oben,ri);
    f.netz.visible=f.spitze.visible=Math.abs(f.wert)>.15;
  }

  /* ---------- Instanzen: Münzen, Figuren, Rauch, Kisten, Stapel ---------- */
  const viele=(g,m,n)=>{const i=new T.InstancedMesh(g,m,n);i.count=0;i.frustumCulled=false;szene.add(i);return i};
  const muenzG=new T.CylinderGeometry(.44,.44,.1,22);muenzG.rotateX(Math.PI/2);
  const muenzM=new T.MeshLambertMaterial(),muenzen=viele(muenzG,muenzM,420),stapel=viele(new T.CylinderGeometry(.27,.27,.1,16),new T.MeshLambertMaterial(),140);
  const kisten=viele(new T.BoxGeometry(.52,.44,.52),mat('kiste'),60),rauch=viele(new T.IcosahedronGeometry(.3,1),new T.MeshLambertMaterial({transparent:true,opacity:.75}),28);
  // Figuren wie Spielfiguren: Kegelstumpf und Kopf in einem
  const figG=(()=>{const a=new T.CylinderGeometry(.11,.2,.5,10).toNonIndexed(),b=new T.SphereGeometry(.15,10,8).toNonIndexed();a.translate(0,.25,0);b.translate(0,.62,0);
    const g=new T.BufferGeometry();for(const n of ['position','normal']){const p=a.attributes[n].array,q=b.attributes[n].array,z=new Float32Array(p.length+q.length);z.set(p);z.set(q,p.length);g.setAttribute(n,new T.BufferAttribute(z,3))}return g})();
  const leute=viele(figG,new T.MeshLambertMaterial(),44);
  stapel.castShadow=kisten.castShadow=true;kisten.receiveShadow=stapel.receiveShadow=true;
  const flug=[],funken=[],FIG=26;
  const o3=new T.Object3D();
  const legen=(inst,i,x,y,z,gr=1,ry=0)=>{o3.position.set(x,y,z);o3.rotation.set(0,ry,0);o3.scale.setScalar(gr);o3.updateMatrix();inst.setMatrixAt(i,o3.matrix)};

  /* ---------- Schiff: bringt Exporte hin und Importe zurück ---------- */
  const schiff=new T.Group(),ladung=[];
  {const k=new T.Shape();k.moveTo(-1.5,-.42);k.lineTo(1,-.42);k.quadraticCurveTo(1.5,-.3,1.8,0);k.quadraticCurveTo(1.5,.3,1,.42);k.lineTo(-1.5,.42);k.closePath();
    const g=new T.ExtrudeGeometry(k,{depth:.42,bevelEnabled:false});g.rotateX(Math.PI/2);const ru=new T.Mesh(g,mat('rumpf'));ru.position.y=.36;
    const br=new T.Mesh(new T.BoxGeometry(.45,.75,.7),mat('wand'));br.position.set(-1.15,.72,0);schiff.add(ru,br);
    for(let i=0;i<9;i++){const c=new T.Mesh(new T.BoxGeometry(.5,.26,.34),mat('containerX'));c.position.set(-.55+(i%3)*.56,.5+Math.floor(i/6)*.27,(Math.floor(i/3)%2?.19:-.19));schiff.add(c);ladung.push(c)}
    schiff.position.y=-.42;szene.add(schiff)}
  const route=new T.CatmullRomCurve3([[4.6,7.4],[5.4,10],[7.2,12.9],[7.3,14.3],[4.4,13.6],[1.6,11.2],[2.2,8.6]].map(([x,z])=>vek(x,-.42,z)),true);

  /* ---------- Schilder (HTML über dem Bild) ---------- */
  const namen=Object.entries(SEKTOREN).map(([id,k])=>{const b=document.createElement('button');b.type='button';b.className='wst-name';b.dataset.wstSek=id;b.setAttribute('aria-pressed','false');
    b.innerHTML=`<span class="ms sm" aria-hidden="true">${k.icon}</span>${k.t}`;b.addEventListener('click',()=>onSektor?.(id));schild.append(b);
    return {id,b,p:vek(...NAME[id])}});
  const stau=['b','u'].map(id=>{const el=document.createElement('span');el.className='wst-stau';el.setAttribute('aria-hidden','true');el.hidden=true;schild.append(el);return {id,el,p:id==='b'?vek(ORT.b[0],2.1,ORT.b[1]+2.6):vek(-.6,2.3,3.7)}});
  const pr=vek(0,0,0);let messen=true;
  // Schilder an ihre Stelle im Bild setzen. Viertel und Stau stehen fest, die Beträge weichen einander nach oben oder unten aus.
  function beschrifte(){
    const auf=[...namen.map(x=>({el:x.b,p:x.p,fest:true,o:x})),...stau.filter(s=>!s.el.hidden).map(s=>({el:s.el,p:s.p,fest:true,o:s})),...fluesse.filter(f=>f.an).map(f=>({el:f.el,p:f.anker,o:f}))];
    for(const a of auf){if(messen||!a.o.b2){a.o.b2=a.el.offsetWidth/2;a.o.h2=a.el.offsetHeight/2}pr.copy(a.p).project(kamera);a.x=(pr.x+1)/2*B;a.y=(1-pr.y)/2*H;a.b=a.o.b2;a.h=a.o.h2}
    messen=false;
    // Was aus dem Bild gedreht oder gezoomt ist, bekommt kein Schild
    for(const a of auf)a.el.style.visibility=a.x<-8||a.x>B+8||a.y<-8||a.y>H+8?'hidden':'';
    const l=auf.filter(a=>a.b>0&&!a.el.style.visibility);
    for(let n=0;n<14;n++){let ruhe=true;
      for(let i=0;i<l.length;i++)for(let j=i+1;j<l.length;j++){const p=l[i],q=l[j];if(p.fest&&q.fest)continue;
        const ux=p.b+q.b+3-Math.abs(p.x-q.x),uy=p.h+q.h+2-Math.abs(p.y-q.y);if(ux<=0||uy<=0)continue;ruhe=false;
        const quer=ux<uy*.8,v=quer?(p.x<=q.x?-ux:ux):(p.y<=q.y?-uy:uy),k=quer?'x':'y',tp=p.fest?0:q.fest?1:.5;p[k]+=v*tp;q[k]-=v*(1-tp)}
      if(ruhe)break}
    for(const a of l)a.el.style.transform=`translate(-50%,-50%) translate(${clamp(a.x,a.b+2,Math.max(a.b+2,B-a.b-2)).toFixed(1)}px,${clamp(a.y,a.h+2,Math.max(a.h+2,H-a.h-2)).toFixed(1)}px)`;
  }

  /* ---------- Kamera ---------- */
  let B=1,H=1,neu=true,az=0,azZiel=0,el=.74,elZiel=.74,zo=1,zoZiel=1,abstand=60;
  const mitte=vek(0,.6,.4),ecken=[[-X,-1,-Z],[X,-1,-Z],[-X,-1,Z],[X,-1,Z],[-12,5,-Z],[12,5.6,-Z],[3,9.8,-1]].map(e=>vek(...e));
  const stelle=(a,e,d)=>{kamera.position.set(mitte.x+Math.sin(a)*Math.cos(e)*d,mitte.y+Math.sin(e)*d,mitte.z+Math.cos(a)*Math.cos(e)*d);kamera.lookAt(mitte);kamera.updateMatrixWorld()};
  function einpassen(){
    B=buehne.clientWidth||1;H=buehne.clientHeight||1;r.setSize(B,H,false);kamera.aspect=B/H;kamera.updateProjectionMatrix();
    let a=20,b=190;for(let i=0;i<22;i++){abstand=(a+b)/2;stelle(0,.74,abstand);ecken.every(e=>{pr.copy(e).project(kamera);return Math.abs(pr.x)<.985&&Math.abs(pr.y)<.97})?b=abstand:a=abstand}
    neu=messen=true;
  }
  const ro=new ResizeObserver(()=>{einpassen();if(ruhig())bild(0)});ro.observe(buehne);

  /* ---------- Neue Beträge ---------- */
  let stand=null,sek=null,Y=100,lk=0;
  function setze(st){
    stand=st;Y=st.werte.y;lk=st.luecke;
    for(const f of fluesse){
      const w=st.werte[f.s.id],d=st.d?.[f.s.id]||0;f.wertZiel=w;f.rZiel=.055+Math.sqrt(Math.abs(w))*.031;f.d=d;
      const c=d>0?F.plus:d<0?F.minus:F.geld;f.farbe=c;f.m.color.copy(c);f.spitze.material.color.copy(c);
      const an=!sek||f.s.von===sek||f.s.nach===sek;f.an=an;f.m.opacity=an?.36:.06;f.spitze.material.opacity=an?1:.12;
      f.el.className=`wst-strom${d>0?' plus':d<0?' minus':''}${an?'':' aus'}${sek||d?'':' ruhe'}`;
      f.el.innerHTML=`${SYM(f.s)} <b>${String(Math.round(w)).replace('-','−')}</b>`;
    }
    const g=Math.round(Math.abs(lk));
    stau.forEach(s=>{s.el.hidden=g<1||(s.id==='b'&&lk<0);s.el.textContent=lk>0?`${s.id==='b'?'Geldstau':'Warenstau'}: ${g} Mrd. €`:`Ausverkauft: ${g} Mrd. € zu wenig`});
    // Kisten vor der Fabrik und Münzen vor der Bank: gleich viel
    const nk=lk>.4?clamp(Math.round(lk*2.4),1,60):0;for(let i=0;i<nk;i++){const e=i<24?0:i<44?1:2,j=e===0?i:e===1?i-24:i-44,b=[8,7,6][e];legen(kisten,i,-2.3+(j%b)*.58+e*.29,.27+e*.45,3.05+Math.floor(j/b)*.58+e*.2,1,(i*37%10-5)*.02)}
    kisten.count=nk;kisten.instanceMatrix.needsUpdate=true;
    const ns=lk>.4?clamp(Math.round(lk*8),3,140):0;for(let i=0;i<ns;i++){const s=i%20;legen(stapel,i,ORT.b[0]-1.9+(s%7)*.62+(Math.floor(s/7)%2)*.3,.12+Math.floor(i/20)*.115,ORT.b[1]+1.95+Math.floor(s/7)*.6)}
    stapel.count=ns;stapel.instanceMatrix.needsUpdate=true;stapel.material.color.copy(F.geld);
    rauch.material.color.copy(mat('wand2').color);
    // Licht: Bei weniger Einkommen gehen Fenstergruppen aus
    const an=Y>=97?4:Y>=90?3:Y>=80?2:1;fenster.forEach((m,i)=>m.color.copy(i<an?m.userData.an:m.userData.aus));
    ladung.forEach((c,i)=>{c.userData={x:i<Math.round(st.werte.x/5),m:i<Math.round(st.werte.m/5)}});
    r.shadowMap.needsUpdate=true;neu=messen=true;
    if(ruhig())bild(0);
  }

  /* ---------- Ein Bild ---------- */
  const uhr={t:0,schiff:.1};
  function muenzFarbe(i,f){muenzen.setColorAt(i,f.farbe||F.geld)}
  function bild(dt){
    const still=ruhig(),k=still?1:1-Math.exp(-dt*3.2);uhr.t+=dt;
    az+=(azZiel-az)*(still?1:1-Math.exp(-dt*6));el+=(elZiel-el)*(still?1:1-Math.exp(-dt*6));zo+=(zoZiel-zo)*(still?1:1-Math.exp(-dt*6));
    stelle(az,el,abstand/zo);
    // Bögen
    for(const f of fluesse){const a=f.r;f.r+=(f.rZiel-f.r)*k;f.wert+=(f.wertZiel-f.wert)*k;if(Math.abs(f.r-a)>.0004||!f.fertig||(f.wert>=0)!==f.vor){f.fertig=true;f.vor=f.wert>=0;rohr(f)}}
    // Münzen
    let n=0;const TEMPO=5.2;
    if(still){for(const f of fluesse){if(!f.an||Math.abs(f.wert)<.4)continue;const m=clamp(Math.round(Math.abs(f.wert)*.16),1,16);for(let j=0;j<m&&n<420;j++){const t=((j+.5)/m)*.94,p=f.pkt[Math.round((f.wert>=0?t:1-t)*SEG)];legen(muenzen,n,p.x,p.y,p.z,1,.5);muenzFarbe(n,f);n++}}}
    else{
      for(const f of fluesse){f.acc+=Math.abs(f.wert)*.062*dt;while(f.acc>1){f.acc-=1;if(flug.length<400&&Math.abs(f.wert)>.3)flug.push({f,t:0,ph:Math.random()*6,vor:f.wert>=0})}}
      for(let i=flug.length-1;i>=0;i--){const m=flug[i];m.t+=TEMPO*dt/m.f.laenge;if(m.t>=.97){flug.splice(i,1);continue}
        if(!m.f.an)continue;const u=(m.vor?m.t:1-m.t)*SEG,a=Math.floor(u),q=u-a,p=m.f.pkt[a],b=m.f.pkt[Math.min(SEG,a+1)];
        legen(muenzen,n,p.x+(b.x-p.x)*q,p.y+(b.y-p.y)*q,p.z+(b.z-p.z)*q,Math.min(1,m.t*12,(.97-m.t)*14+.2),m.ph+uhr.t*2.6);muenzFarbe(n,m.f);n++}
      for(let i=funken.length-1;i>=0;i--){const m=funken[i];m.v.y-=11*dt;m.p.addScaledVector(m.v,dt);if(m.p.y<.1&&m.v.y<0){funken.splice(i,1);continue}if(n<420){legen(muenzen,n,m.p.x,m.p.y,m.p.z,1.1,uhr.t*6+m.ph);muenzen.setColorAt(n,F.geld);n++}}
    }
    muenzen.count=n;muenzen.instanceMatrix.needsUpdate=true;if(muenzen.instanceColor)muenzen.instanceColor.needsUpdate=true;
    // Figuren: Wer Arbeit hat, geht zwischen Haushalten und Unternehmen; wer keine hat, wartet vor den Häusern
    const arbeit=clamp(Math.round(Y*.22),2,FIG),[hx,hz,hr]=ORT.h,[ux,uz,ur]=ORT.u,l=Math.hypot(ux-hx,uz-hz),dx=(ux-hx)/l,dz=(uz-hz)/l;let fi=0;
    for(let i=0;i<FIG;i++){
      if(i<arbeit){const u=(i/FIG*2+(still?0:uhr.t*.045))%2,hin=u<1,t=hin?u:2-u,s=hr-.9+t*(l-hr-ur+1.3),q=(hin?.36:-.36)+((i*53%7)-3)*.035;
        legen(leute,fi,hx+dx*s-dz*q,.04+(still?0:Math.abs(Math.sin(uhr.t*7+i))*.07),hz+dz*s+dx*q);leute.setColorAt(fi++,F.figur)}
      else{const j=i-arbeit;legen(leute,fi,hx+2.5+(j%4)*.5-Math.floor(j/4)*.18,.05,hz+1.2+Math.floor(j/4)*.5);leute.setColorAt(fi++,j<FIG-22?F.grau:F.minus)}}
    if(lk<-.4){const q=clamp(Math.round(-lk*1.3),2,16);for(let j=0;j<q&&fi<44;j++){legen(leute,fi,1.9-j*.42+(j>9?(j-9)*.42:0),.05+(still?0:Math.max(0,Math.sin(uhr.t*5+j*1.7))*.1),2.75+(j>9?.75:0)+Math.sin(j*1.3)*.09);leute.setColorAt(fi++,F.plus)}}
    leute.count=fi;leute.instanceMatrix.needsUpdate=true;if(leute.instanceColor)leute.instanceColor.needsUpdate=true;
    // Rauch: mehr Produktion, mehr Wolken
    const nr=clamp(Math.round((Y-55)/45*14),2,28);for(let i=0;i<nr;i++){const t=(i/nr+(still?0:uhr.t*.16))%1,s=i%2;legen(rauch,i,-2.9+s+t*1.5+Math.sin(i*9+t*4)*.14,(s?3.9:4.6)+t*2.7,-3.1-t*.5,.35+Math.sin(Math.min(1,t*1.15)*Math.PI)*.95)}
    rauch.count=nr;rauch.instanceMatrix.needsUpdate=true;
    // Schiff
    if(!still)uhr.schiff=(uhr.schiff+dt*.032)%1;const sp=route.getPointAt(uhr.schiff),st=route.getTangentAt(uhr.schiff),hinweg=uhr.schiff<.5;
    schiff.position.set(sp.x,-.42+(still?0:Math.sin(uhr.t*1.6)*.03),sp.z);schiff.rotation.y=-Math.atan2(st.z,st.x);
    ladung.forEach(c=>{c.visible=hinweg?!!c.userData.x:!!c.userData.m;c.material=mat(hinweg?'containerX':'containerM')});
    // Baustelle und Schule wachsen
    if(stand){const inv=stand.werte.in,g=stand.werte.cst,ziel=clamp(inv/1.6,0,7);let bewegt=false;
      bau.stock.forEach((m,i)=>{const z=clamp(ziel-i,.001,1),v=m.scale.x+(z-m.scale.x)*k;if(Math.abs(v-m.scale.x)>.004)bewegt=true;m.scale.setScalar(v)});
      fluegel.forEach((m,i)=>{const z=clamp((g-13-i*5)/5,.001,1),v=m.scale.y+(z-m.scale.y)*k;if(Math.abs(v-m.scale.y)>.004)bewegt=true;m.scale.y=v;m.visible=v>.02});
      if(!still)bau.arm.rotation.y+=dt*.045*inv;if(bewegt)r.shadowMap.needsUpdate=true}
    r.render(szene,kamera);
    beschrifte();
    neu=false;
  }

  /* ---------- Bildschleife: nur wenn sichtbar, wird auf langsamen Geräten einfacher ---------- */
  let sichtbar=true,raf=0,zuletzt=0,messung=[],stufe=0,aus=false;
  const io=new IntersectionObserver(e=>{sichtbar=e.at(-1).isIntersecting;if(sichtbar)start()});io.observe(buehne);
  function tick(jetzt){
    raf=0;if(aus)return;if(!canvas.isConnected){ende();return}
    if(!sichtbar||document.hidden){zuletzt=0;return}
    if(ruhig()){if(neu)bild(0);raf=requestAnimationFrame(tick);return}
    const roh=zuletzt?(jetzt-zuletzt)/1000:.016;
    if(zuletzt&&roh<.012){raf=requestAnimationFrame(tick);return}   // höchstens etwa 60 bis 80 Bilder pro Sekunde
    zuletzt=jetzt;bild(Math.min(roh,.08));
    if(roh<1)messung.push(roh);
    if(messung.length>=45){const m=messung.slice(8).reduce((a,b)=>a+b,0)/(messung.length-8);messung=[];
      if(m>.045&&stufe===0){stufe=1;r.setPixelRatio(1);r.shadowMap.enabled=false;sonne.castShadow=false;szene.traverse(o=>{if(o.material)o.material.needsUpdate=true});einpassen()}
      else if(m>.14&&stufe===1&&!trotzdem){stufe=2;onLangsam?.();return}}
    raf=requestAnimationFrame(tick);
  }
  function start(){if(!raf&&!aus){zuletzt=0;raf=requestAnimationFrame(tick)}}
  const wach=()=>{if(!document.hidden)start()};document.addEventListener('visibilitychange',wach);

  /* ---------- Drehen: Ziehen mit Maus oder Finger, senkrecht wischen scrollt weiter die Seite ---------- */
  let zug=null;
  canvas.addEventListener('pointerdown',e=>{if(e.button)return;zug={x:e.clientX,y:e.clientY,a:azZiel,e:elZiel,weit:0,id:e.pointerId}});
  canvas.addEventListener('pointermove',e=>{if(!zug||e.pointerId!==zug.id)return;const dx=e.clientX-zug.x,dy=e.clientY-zug.y;zug.weit=Math.max(zug.weit,Math.hypot(dx,dy));
    if(zug.weit>6){canvas.setPointerCapture?.(e.pointerId);azZiel=zug.a-dx*.0065;if(e.pointerType==='mouse')elZiel=clamp(zug.e+dy*.004,.3,1.35);neu=true}});
  const los=e=>{if(zug&&zug.weit<=6&&e.type==='pointerup'){const b=canvas.getBoundingClientRect(),px=e.clientX-b.left,py=e.clientY-b.top;let best=null,bd=Math.max(48,B*.085);
      Object.entries(ORT).forEach(([id,[x,z]])=>{pr.set(x,.8,z).project(kamera);const d=Math.hypot((pr.x+1)/2*B-px,(1-pr.y)/2*H-py);if(d<bd){bd=d;best=id}});onSektor?.(best)}zug=null};
  canvas.addEventListener('pointerup',los);canvas.addEventListener('pointercancel',los);
  canvas.addEventListener('wheel',e=>{if(!e.ctrlKey)return;e.preventDefault();zoZiel=clamp(zoZiel*(1-e.deltaY*.01),.9,2.6);neu=true},{passive:false});

  // Hell oder dunkel, Systemeinstellung oder data-theme
  const mq=matchMedia('(prefers-color-scheme: dark)'),um=()=>farben();mq.addEventListener('change',um);
  const mo=new MutationObserver(um);mo.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});

  function ende(){
    if(aus)return;aus=true;if(aktiv===ende)aktiv=null;cancelAnimationFrame(raf);ro.disconnect();io.disconnect();mo.disconnect();mq.removeEventListener('change',um);document.removeEventListener('visibilitychange',wach);
    szene.traverse(o=>{o.geometry?.dispose();if(o.material)[].concat(o.material).forEach(m=>{m.map?.dispose();m.dispose()})});r.dispose();r.forceContextLoss();
    canvas.remove();schild.remove();probe.remove();
  }

  aktiv=ende;farben();einpassen();
  document.fonts?.load('600 48px "Google Sans"').then(()=>{if(!aus)schilder.forEach(s=>s())}).catch(()=>{});
  // Kurzer Anflug zum Start
  if(!ruhig()){az=-.55;el=.42;zo=.8}
  start();
  return {
    setze,
    waehle(id){sek=id;namen.forEach(x=>x.b.setAttribute('aria-pressed',String(x.id===id)));if(stand)setze(stand)},
    drehe(v){azZiel+=v*Math.PI/6;neu=true;if(ruhig())bild(0)},
    zoom(v){zoZiel=clamp(zoZiel*(v>0?1.25:.8),.9,2.6);neu=true;if(ruhig())bild(0)},
    feier(){if(ruhig())return;for(let i=0;i<90;i++){const w=Math.random()*6.28,v=1.5+Math.random()*4;funken.push({p:vek(ORT.s[0]-1,5,ORT.s[1]-.7),v:vek(Math.cos(w)*v,7+Math.random()*7,Math.sin(w)*v),ph:Math.random()*6})}},
    ende
  };
}
