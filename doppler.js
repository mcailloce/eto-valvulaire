// Spectres Doppler simulés (calculés, sans enregistrement de patient). Orientation donnée pour l'ETT ; flip = s'inverse en ETO.
const DOP=(()=>{
const s=(t,a,b)=>t<a||t>b?0:(t-a)/(b-a),P=Math.PI;
const ej=(t,a,b,p)=>{const x=s(t,a,b);return x<=0?0:x<p?Math.sin(P/2*x/p):Math.cos(P/2*(x-p)/(1-p))};
const bell=(t,c,w)=>{const x=(t-c)/w;return Math.abs(x)>1?0:Math.cos(P/2*x)**1.3};
const wrap=(f)=>t=>f(((t%1)+1)%1);
const inflow=(E,A,dt,o={})=>t=>{const a=o.a||.48,pk=a+.06,x=t<pk?ej(t,a,a+.12,.5)*E:Math.max(0,E*(1-(t-pk)/dt));return Math.max(t<a?0:x,A*bell(t,.9,.075))};
const fr=(x,d=1)=>x.toFixed(d).replace('.',',').replace(/,0$/,'');
const mean=(f,a,b)=>{let n=0,c=0;for(let t=a;t<b;t+=.004){const v=f(t);if(Math.abs(v)>.05){n+=4*v*v;c++}}return c?n/c:0};
// chaque signal : paramètres -> {u,lo,hi,fl,L:[{f,m,d}],k:[repères],c:légende}
const S={
ao(v,l=1,p=.3){const f=t=>-v*ej(t,.1,.42,p);return{u:'m/s',lo:-5.4,hi:.8,fl:0,L:[{f,m:'c',d:.75},{f:t=>-l*ej(t,.1,.42,.35),m:'c',d:.6}],k:[{pt:[.1+.32*p,-v],t:'Vmax'}],c:`Vmax ${fr(v)} m/s, moyen ${Math.round(mean(f,.1,.42))} mmHg`}},
ratio(l,v,p=.35){return{u:'m/s',lo:-5.4,hi:.8,fl:0,L:[{f:t=>-v*ej(t,.1,.42,p),m:'c',d:.55},{f:t=>-l*ej(t,.1,.42,.35),m:'c',d:.9}],k:[{pt:[.1+.32*p,-v],t:'Aorte'},{pt:[1.24,-l],t:'CCVG',w:1}],c:`${fr(l)} / ${fr(v)} = ${fr(l/v,2)}`}},
pa(at,v=.9){const T=.33,p=at/330,n=at<80;return{u:'m/s',lo:-1.3,hi:.4,fl:1,L:[{f:t=>-v*(ej(t,.1,.1+T,p)-(n?.35*bell(t,.25,.045):0)),m:'p',d:.9}],k:[{sg:[.1,0,.1+T*p,-v],t:`${at} ms`}],c:`Accélération ${at} ms${n?', encoche':''}`}},
lvot(v){return{u:'m/s',lo:-1.5,hi:.4,fl:0,L:[{f:t=>-v*ej(t,.1,.42,.35),m:'p',d:.95}],k:[{pt:[.21,-v],t:'ITV = aire'}],c:`ITV ${Math.round(mean1(v))} cm`}},
dague(v){const f=t=>{const x=s(t,.1,.44);return x<=0?0:-v*(x<.35?.28*Math.sin(P/2*x/.35):x<.78?.28+.72*((x-.35)/.43)**2.2:Math.cos(P/2*(x-.78)/.22))};return{u:'m/s',lo:-5.4,hi:.8,fl:0,L:[{f,m:'c',d:.8}],k:[{pt:[.1+.34*.78,-v],t:'Pic tardif'}],c:`Vmax ${fr(v)} m/s, gradient ${Math.round(4*v*v)} mmHg`}},
ia(pht,v=4.2,d=.7){const f=t=>{const x=t<.44?t+1-.44:t-.44;return x>.64?0:(x<.03?v*x/.03:Math.max(0,v*(1-.293*(x-.03)*1000/pht)))};return{u:'m/s',lo:-1.2,hi:5.4,fl:0,L:[{f,m:'c',d},{f:t=>-1.1*ej(t,.12,.42,.35),m:'c',d:.5}],k:[{sg:[.47,v,.47+Math.min(.5,pht/1000*.95),v*(1-.293*Math.min(.5,pht/1000*.95)*1000/pht)],t:'Pente'}],c:`Demi-pression ${pht} ms`}},
dao(k){const r=k===0?t=>.22*bell(t,.48,.05):k===1?t=>.28*Math.max(0,1-Math.max(0,t-.46)/.26)*(t>.43?1:0):t=>t>.43||t<.04?.42*(1-.45*s(t,.43,1.04)):0;return{u:'m/s',lo:-1.2,hi:.8,fl:0,L:[{f:t=>-.95*ej(t,.1,.42,.3)+r(t),m:'p',d:.9}],k:[{pt:[k===0?.48:k===1?.52:.92,k===0?.22:k===1?.2:.27],t:k===2?'≥ 20 cm/s en fin de diastole':'Reflux'}],c:['Reflux bref','Reflux intermédiaire','Reflux holodiastolique'][k]}},
rm(E,pht,A=.0){const f=t=>{const q=t<.1?t+1:t,x=q-.48;let v=x<0||x>.6?0:x<.06?E*x/.06:Math.max(0,E*(1-.293*(x-.06)*1000/pht));if(A)v=Math.max(v,A*bell(t,.93,.07));return v};return{u:'m/s',lo:-.6,hi:3.2,fl:1,L:[{f,m:'c',d:.8}],k:[{sg:[.54,E,1.0,Math.max(0,E*(1-.293*460/pht))],t:'Pente'}],c:`Moyen ${Math.round(mean(f,.5,1))} mmHg, demi-pression ${pht} ms`}},
mit(E,A,dt,x){return{u:'m/s',lo:-.4,hi:1.9,fl:1,L:[{f:inflow(E,A,dt),m:'p',d:.9}],k:[{pt:[.54,E],t:'E'},{pt:[.9,A],t:'A'}],c:x||`E ${fr(E)}, A ${fr(A)} m/s, E/A ${fr(E/A)}`}},
im(k,v=5.2){const f=k===2?t=>-v*ej(t,.05,.47,.28):t=>-v*ej(t,k?.05:.05,k?.47:.3,.5)**.6;return{u:'m/s',lo:-6.2,hi:1.6,fl:1,L:[{f,m:'c',d:[.28,.6,1][k]},{f:inflow([.7,.9,1.4][k],[.8,.6,.4][k],.22),m:'c',d:.5}],k:[{pt:[k===2?.17:k?.26:.175,-v],t:['Bref, peu dense','Parabolique','Dense, pic précoce'][k]}],c:['Trace incomplète','Trace holosystolique','Trace dense triangulaire'][k]}},
dpdt(ms){const v=ms>40?3.8:5.2,r=ms/1000;const f=t=>{const x=t-.05;return x<0||t>.47?0:-(x<r*1.5?Math.min(v,Math.max(0,1+2*(x-r*.5)/r)):t<.38?v:v*Math.cos(P/2*(t-.38)/.09))};return{u:'m/s',lo:-6.2,hi:.8,fl:1,z:1,L:[{f,m:'c',d:.8}],k:[{sg:[.05+r*.5,-1,.05+r*1.5,-3],t:`${ms} ms`}],c:`dP/dt = 32 / ${ms} ms = ${Math.round(32000/ms/10)*10} mmHg/s`}},
vp(k){const a=[[.62,.42],[.32,.62],[-.32,.75]][k];return{u:'m/s',lo:-.8,hi:1,fl:0,L:[{f:t=>a[0]*bell(t,.27,.15)+a[1]*bell(t,.62,.14)-.2*bell(t,.93,.05),m:'p',d:.85}],k:[{pt:[.27,a[0]],t:'S'},{pt:[.62,a[1]],t:'D'}],c:['S > D','S < D','S inversée'][k]}},
vsh(k){const a=[[-.6,-.4],[-.25,-.55],[.35,-.7]][k];return{u:'m/s',lo:-1,hi:.8,fl:0,L:[{f:t=>a[0]*bell(t,.27,.15)+a[1]*bell(t,.62,.14)+.18*bell(t,.93,.05),m:'p',d:.85}],k:[{pt:[.27,a[0]],t:'S'},{pt:[.62,a[1]],t:'D'}],c:['S > D, vers le cœur','S amortie','S inversée : reflux'][k]}},
it(v,k=1){const f=k===2?t=>-v*ej(t,.05,.47,.25):t=>-v*ej(t,.05,.47,.5)**.65;return{u:'m/s',lo:-4.8,hi:1.2,fl:1,L:[{f,m:'c',d:[.3,.75,1][k]},{f:inflow([.45,.55,1.1][k],.35,.2),m:'c',d:.4}],k:[{pt:[k===2?.155:.26,-v],t:'Vmax'}],c:k===2?`Triangulaire, ${fr(v)} m/s`:`Vmax ${fr(v)} m/s, gradient ${Math.round(4*v*v)} mmHg`}},
rt(E,pht,A){return Object.assign(S.rm(E,pht,A),{lo:-.5,hi:2.4})},
tdi(e,sv,x,a=8){return{u:'cm/s',lo:-16,hi:14,fl:1,L:[{f:t=>sv*bell(t,.22,.13)-e*bell(t,.55,.07)-a*bell(t,.9,.06)+(sv*.5)*bell(t,.06,.03),m:'p',d:1}],k:[{pt:[.55,-e],t:'e’'},{pt:[.22,sv],t:'s’'}],c:x||`e’ ${fr(e)} cm/s`}},
st(sv){const r=S.tdi(sv>8?11:7,sv,`S’ ${fr(sv)} cm/s`);r.k=[{pt:[.22,sv],t:'S’'}];return r},
resp(p){const g=t=>1-(p/100)*(.5+.5*Math.sin(2*P*t/5-1.2));return{u:'m/s',lo:-.3,hi:1.4,fl:1,n:6,L:[{raw:t=>inflow(1*g(t),.55*g(t),.2)(((t%1)+1)%1),m:'p',d:.9}],k:[],c:`Variation de E : ${p} %`}},
tapse(mm){return{u:'mm',lo:-2,hi:34,fl:1,tm:1,k:[],mm,c:`TAPSE ${mm} mm`}}};
const mean1=v=>{let n=0;for(let t=.1;t<.42;t+=.004)n+=v*100*ej(t,.1,.42,.35)*.004;return n};
let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
function paint(cv,eto){const [n,...a]=JSON.parse(cv.dataset.d),r=S[n](...a),W=600,H=300,x0=46,by=258;cv.width=W;cv.height=H;const g=cv.getContext('2d'),nb=r.n||2;g.fillStyle='#050608';g.fillRect(0,0,W,H);
 const fl=eto&&r.fl?-1:1,lo=fl<0?-r.hi:r.lo,hi=fl<0?-r.lo:r.hi,Y=v=>8+(hi-v)/(hi-lo)*(by-16),X=t=>x0+t/(r.z?.62:nb)*(W-x0-6),TT=x=>(x-x0)/(W-x0-6)*(r.z?.62:nb);sd=7;
 if(r.tm){const im=g.getImageData(x0,0,W-x0,by),d=im.data;for(let x=0;x<W-x0;x++){const t=TT(x+x0)%1,m=fl*r.mm*(t<.4?Math.sin(P/2*Math.min(1,t/.36)):t<.62?Math.cos(P/2*(t-.4)/.22)*.78+.22:t<.86?.22:Math.max(0,.22*(1-(t-.86)/.1)));for(let y=0;y<by;y++){const v=Y(m)-y,b=Math.exp(-((v/5)**2))+.55*Math.exp(-(((v-16)/7)**2))+.4*Math.exp(-(((v+22)/9)**2))+.16,q=Math.min(255,b*(120+rnd()*170)),i=(y*(W-x0)+x)*4;d[i]=d[i+1]=d[i+2]=q}}g.putImageData(im,x0,0);
  const a1=Y(0),b1=Y(fl*r.mm),xx=X(.38);cal(xx,a1,xx,b1,`${r.mm} mm`)}
 else{const im=g.getImageData(x0,0,W-x0,by),d=im.data,y0=Y(0);let c=1;for(let x=0;x<W-x0;x++){const t=TT(x+x0),E=r.L.map(l=>fl*(l.raw?l.raw(t):wrap(l.f)(t)));c=.7*c+.3*(.75+rnd()*.5);for(let y=0;y<by;y++){const v=hi-(y-8)/(by-16)*(hi-lo);let b=rnd()<.05?.13*rnd():.02;r.L.forEach((l,i)=>{const e=E[i];if(Math.abs(e)<(hi-lo)*.012||v*e<=0)return;const q=v/e;if(q>1.03)return;const ed=q>1?.25:1;const z=l.m==='p'?(q>.68?1:q>.5?.16:.04):.45+.55*q**2;b=Math.max(b,l.d*z*ed*c*(.55+rnd()*.7))});if(Math.abs(y-y0)<5)b*=.25;const q=Math.min(255,b*255),i=(y*(W-x0)+x)*4;d[i]=q*.97;d[i+1]=q*.98;d[i+2]=q}}g.putImageData(im,x0,0);
  g.strokeStyle='#7e8696';g.beginPath();g.moveTo(x0,y0);g.lineTo(W,y0);g.stroke();
  for(const k of r.k){if(k.sg){const[t1,v1,t2,v2]=k.sg;line(X(t1),Y(fl*v1),X(t2),Y(fl*v2));tx(k.t,(X(t1)+X(t2))/2+8,(Y(fl*v1)+Y(fl*v2))/2-(fl*v1>0?16:-26),'left')}else{const[t,v]=k.pt,x=X(t),y=Y(fl*v);g.strokeStyle='#ffe14a';g.lineWidth=3;g.beginPath();g.moveTo(x-12,y);g.lineTo(x+12,y);g.stroke();const up=fl*v>=0;let ty=up?y-9:y+23;ty=Math.max(22,Math.min(by-6,ty));tx(k.t,Math.max(x0+6,x-14),ty,'left')}}}
 function line(a,b,c,d){g.strokeStyle='#ffe14a';g.lineWidth=3.5;g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke()}
 function cal(a,b,c,d,t){line(a,b,c,d);line(a-8,b,a+8,b);line(a-8,d,a+8,d);tx(t,a+12,(b+d)/2+6,'left')}
 function tx(t,x,y,al){g.font='600 21px Barlow,sans-serif';g.textAlign=al;g.lineWidth=5;g.strokeStyle='#050608';g.strokeText(t,x,y);g.fillStyle='#ffe14a';g.fillText(t,x,y)}
 const st=r.u==='cm/s'?5:r.u==='mm'?10:(hi-lo)>4?1:.5;g.font='500 17px Barlow,sans-serif';g.textAlign='right';g.fillStyle='#aab1bf';g.strokeStyle='#59606e';g.lineWidth=2;for(let v=Math.ceil(lo/st)*st;v<=hi+1e-6;v+=st){const y=Y(v);g.beginPath();g.moveTo(x0-5,y);g.lineTo(x0,y);g.stroke();if((hi-lo)/st<8||Math.abs(Math.round(v/st))%2===0)g.fillText(fr(Math.abs(v)),x0-8,Math.max(16,Math.min(by-2,y+6)))}
 g.strokeStyle='#58d68d';g.lineWidth=2;g.beginPath();for(let x=x0;x<W;x+=2){const t=((TT(x)%1)+1)%1,e=22*bell(t,.02,.018)+22*bell(t,1.02,.018)-6*bell(t,.05,.015)+6*bell(t,.34,.07)+4*bell(t,.87,.04);x===x0?g.moveTo(x,290-e):g.lineTo(x,290-e)}g.stroke();
 cv.setAttribute('aria-label',`Spectre simulé : ${r.c}`)}
return{leg:(n,...a)=>S[n](...a).c,all:(root,eto)=>root.querySelectorAll('canvas[data-d]').forEach(c=>{const k=c.dataset.d+eto;if(c.dataset.k!==k){c.dataset.k=k;paint(c,eto)}})}})();
// Bandes de spectres : clé -> [ce qu'il faut chercher, [[titre, code de grade, signal, ...paramètres]]]
const BD={
 vmax:['Vitesse maximale et heure du pic : précoce et triangulaire si le rétrécissement est léger, tardive et arrondie s’il est sévère. L’enveloppe interne, plus claire, est la CCVG.',[['Léger, < 3 m/s',1,'ao',2.6,1.1,.22],['Modéré, 3-3,9 m/s',2,'ao',3.5,1,.33],['Sévère, ≥ 4 m/s',3,'ao',4.7,.9,.52]]],
 ratio:['Comparer les deux enveloppes du même battement : CCVG et aorte. Plus l’écart est grand, plus le rétrécissement est serré.',[['Léger, > 0,5',1,'ratio',1.2,2.1,.25],['Modéré, 0,25-0,5',2,'ratio',1.1,3.2,.35],['Sévère, < 0,25',3,'ratio',.9,4.6,.5]]],
 itvr:['Sur prothèse : pic précoce et rapport ≥ 0,4 si elle fonctionne bien ; pic tardif et rapport ≤ 0,25 si elle est sténosée.',[['Normal, ≥ 0,4',0,'ratio',1.2,2.4,.22],['Douteux, 0,26-0,39',2,'ratio',1.1,3.2,.35],['Sténose, ≤ 0,25',3,'ratio',.9,4.4,.52]]],
 gpost:['Tracer l’enveloppe de la prothèse et retirer la vitesse sous-valvulaire si elle dépasse 1,5 m/s.',[['Attendu, ≤ 20 mmHg',0,'ao',2.4,1.1,.22],['Élevé, > 20 mmHg',2,'ao',3.4,1.1,.33],['Sténose, > 30 mmHg',3,'ao',4.1,1,.52]]],
 gplao:['Après plastie, le flux doit rester proche de la normale.',[['Attendu, < 10 mmHg',0,'ao',1.8,1.1,.25],['Inacceptable, > 15 mmHg',3,'ao',3.1,1.1,.35]]],
 pht:['Pente de décélération : plus elle est raide, plus l’aorte et le VG s’égalisent vite, plus l’IA est sévère.',[['Légère, > 500 ms',1,'ia',650,4.2,.4],['Modérée, 200-500 ms',2,'ia',330,4.2,.7],['Sévère, < 200 ms',3,'ia',160,4.2,1]]],
 dao:['Durée du reflux diastolique et vitesse en fin de diastole.',[['Légère, bref',1,'dao',0],['Modérée, intermédiaire',2,'dao',1],['Sévère, holodiastolique',3,'dao',2]]],
 rm:['Vitesse élevée et décélération lente. Tracer l’enveloppe pour le gradient moyen, la pente pour le temps de demi-pression.',[['Léger',1,'rm',1.3,130,1],['Modéré',2,'rm',1.75,190,1.5],['Sévère',3,'rm',2.3,300]]],
 mitp:['Décélération rapide et gradient bas si la valve ouvre bien ; plateau et gradient élevé si elle est sténosante.',[['Attendu',0,'rm',1.15,110,.8],['Élevé',2,'rm',1.75,190,1.5],['Sténose',3,'rm',2.3,300]]],
 imcw:['Densité, durée et forme : une trace dense et triangulaire à pic précoce traduit l’égalisation rapide des pressions.',[['Légère',1,'im',0],['Modérée',2,'im',1],['Sévère',3,'im',2,4.8]]],
 e:['Vitesse de l’onde E et équilibre E/A. Une onde A dominante écarte presque une IM sévère.',[['Légère, A dominante',1,'mit',.6,.9,.24],['Modérée, variable',2,'mit',.9,.7,.2],['Sévère, E > 1,2 m/s',3,'mit',1.5,.5,.17]]],
 vp:['Onde systolique S : dominante, amortie puis inversée.',[['Légère, S dominante',1,'vp',0],['Modérée, S amortie',2,'vp',1],['Sévère, S inversée',3,'vp',2]]],
 rt:['Flux diastolique accéléré, décélération lente.',[['Léger, ≤ 2 mmHg',1,'rt',.7,110,.55],['Modéré, 2,1-5 mmHg',2,'rt',1.3,175,1],['Sévère, > 5 mmHg',3,'rt',1.9,280]]],
 itcw:['Densité et forme. Une trace triangulaire à pic précoce, de vitesse basse, évoque une IT massive.',[['Légère',1,'it',2.4,0],['Modérée',2,'it',2.8,1],['Sévère',3,'it',2.3,2]]],
 vsh:['Onde S : vers le cœur, amortie, puis inversée. L’orientation dépend de l’axe : se repérer sur l’ECG.',[['Légère, S dominante',1,'vsh',0],['Modérée, S amortie',2,'vsh',1],['Sévère, S inversée',3,'vsh',2]]],
 dague:['Pic tardif, en dague, avec IM méso-télésystolique. À distinguer du profil arrondi d’un rétrécissement valvulaire.',[['Pas d’obstruction',0,'ao',1.3,.9,.3],['≥ 30 mmHg',2,'dague',3],['≥ 50 mmHg',3,'dague',4.3]]],
 trv:['Prendre la vitesse maximale sur une enveloppe complète. PAPS = 4 V² + pression de l’OD.',[['≤ 2,8 m/s',0,'it',2.4,1],['2,9-3,4 m/s',2,'it',3.2,1],['> 3,4 m/s',3,'it',4.1,1]]],
 at:['Temps du début au pic. Il se raccourcit et une encoche apparaît quand la pression pulmonaire monte.',[['Normal, > 105 ms',0,'pa',135],['80-105 ms',1,'pa',92],['60-79 ms',2,'pa',70],['< 60 ms',3,'pa',50]]],
 st:['Pic de l’onde S’, après la contraction isovolumétrique.',[['Normal, > 9,5 cm/s',0,'st',12],['7,3-9,5 cm/s',1,'st',8.3],['5,1-7,2 cm/s',2,'st',6],['≤ 5 cm/s',3,'st',4]]],
 stg:['Pic de l’onde s’ à l’anneau mitral latéral.',[['Normal, ≥ 8 cm/s',0,'st',10],['6-7,9 cm/s',1,'st',7],['< 6 cm/s',4,'st',4.5]]],
 ep:['Onde e’, premier déplacement diastolique.',[['Normale',0,'tdi',11,9],['Réduite',4,'tdi',4.5,6.5]]],
 ea:['Du profil normal à la restriction : E monte, A s’efface, la décélération se raccourcit.',[['Normal',0,'mit',.9,.6,.2],['Grade 1, E/A ≤ 0,8',1,'mit',.6,.9,.3],['Grade 2, E/A 0,8-2',2,'mit',.9,.7,.17],['Grade 3, E/A ≥ 2',3,'mit',1.4,.4,.12]]],
 vpd:['Rapport des ondes S et D.',[['S/D > 0,67',0,'vp',0],['S/D ≤ 0,67',4,'vp',1]]],
 dpdt:['Temps entre 1 et 3 m/s sur la montée de l’IM.',[['Normal, ≤ 27 ms',0,'dpdt',23],['Défaillance, > 32 ms',4,'dpdt',48]]],
 lvot:['Aire sous la courbe au Doppler pulsé, juste sous la valve.',[['ITV conservée',0,'lvot',1.05],['ITV basse',4,'lvot',.55]]],
 tapse:['Course de l’anneau tricuspide latéral en mode TM.',[['Normal, > 17 mm',0,'tapse',23],['13,1-17 mm',1,'tapse',15],['10,1-13 mm',2,'tapse',12],['≤ 10 mm',3,'tapse',8]]],
 resp:['Variation de l’onde E sur un cycle respiratoire, en respiration spontanée.',[['Normale, < 10 %',0,'resp',8],['Tamponnade, > 25 %',4,'resp',42]]],
 cst:['Onde e’ : conservée dans la constriction, effondrée dans la restriction.',[['Constriction, e’ > 8 cm/s',5,'tdi',12,8],['Restriction, e’ < 5 cm/s',5,'tdi',3.5,5,null,4]]]};
// Spectres liés aux mesures de la partie péri-CEC
const DM={vmaxra:'vmax',sva:'ratio',ratio:'ratio',phtia:'pht',gpost:'gpost',gplao:'gplao',gtavi:'gpost',seoi:'itvr',itvr:'itvr',iamaj:'pht',vpim:'vp',gplm:'mitp',gmrm:'rm',svm:'rm',gprm:'mitp',seom:'mitp',gclip:'mitp',vccvg:'dague',vccm:'dague',imnew:'imcw',imres:'imcw',vcim:'imcw',sorim:'imcw',vcit:'itcw',itres:'itcw',vsh:'vsh',paps:'trv',gmst:'rt',gplt:'rt',gprt:'rt',vd:'tapse',soria:'dao'};
const strip=(b,hit)=>{const x=BD[b];return `<p>${x[0]}</p><div class="dop">${x[1].map(([t,g,...a])=>`<figure class="c${g}${hit===g?' on':''}"><figcaption>${t}</figcaption><canvas data-d='${JSON.stringify(a)}' role="img"></canvas><span>${DOP.leg(...a)}</span></figure>`).join('')}</div><p class="sim">Spectres simulés pour l’apprentissage, pas des enregistrements réels.</p>`};
