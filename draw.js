// Schémas originaux : secteur ETO, structures simplifiées, repère de mesure en jaune
const D=(()=>{
const f=n=>Math.round(n*10)/10,L=(p,o='')=>`<path d="M${p.map(q=>q.map(f)).join('L')}" ${o}/>`;
const W='stroke="#c9ced8" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"',W2=W.replace('"5"','"3"'),CV='fill="#1b1f28"';
const T=(x,y,t,a='middle',c='#aab1bf',s=11)=>`<text x="${f(x)}" y="${f(y)}" text-anchor="${a}" fill="${c}" font-size="${s}">${t}</text>`;
const cal=(a,b,t,dx=0,dy=0)=>{const d=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/d*5,ny=(b[0]-a[0])/d*5,o='stroke="#ffe14a" stroke-width="2.4" fill="none"';
 return L([a,b],o+' stroke-dasharray="5 3"')+[a,b].map(p=>L([[p[0]-nx,p[1]-ny],[p[0]+nx,p[1]+ny]],o)).join('')+(t?lab((a[0]+b[0])/2+dx,(a[1]+b[1])/2+dy,t):'')};
const lab=(x,y,t)=>`<text x="${f(x)}" y="${f(y)}" text-anchor="middle" fill="#ffe14a" font-size="14" font-weight="600" stroke="#050608" stroke-width="4" paint-order="stroke">${t}</text>`;
const jet=(p,q,w,c='#4d8dff')=>{const d=Math.hypot(q[0]-p[0],q[1]-p[1]),u=[(q[0]-p[0])/d,(q[1]-p[1])/d],n=[-u[1],u[0]];return `<path d="M${f(p[0]-n[0]*w/2)} ${f(p[1]-n[1]*w/2)}Q${f(p[0]+u[0]*d*.5-n[0]*w)} ${f(p[1]+u[1]*d*.5-n[1]*w)} ${f(q[0]-n[0]*w*1.6)} ${f(q[1]-n[1]*w*1.6)}Q${f(q[0]+u[0]*14)} ${f(q[1]+u[1]*14)} ${f(q[0]+n[0]*w*1.6)} ${f(q[1]+n[1]*w*1.6)}Q${f(p[0]+u[0]*d*.5+n[0]*w)} ${f(p[1]+u[1]*d*.5+n[1]*w)} ${f(p[0]+n[0]*w/2)} ${f(p[1]+n[1]*w/2)}Z" fill="${c}" opacity=".75"/>`};
const RED='#ff5a4d',BLU='#4d8dff';
const G=s=>`<g transform="translate(14 27) scale(.91)">${s}</g>`;
const sect=(b,over='',z=1)=>`<defs><clipPath id="@"><path d="M160 4L330 176A242 242 0 0 1 -10 176Z"/></clipPath></defs><g clip-path="url(#@)"><rect width="340" height="262" x="-10" fill="#2f3541"/>${z?G(b):b}</g>${z?G(over):over}`;
const poly=(d)=>`<path d="${d}" ${CV}/>`;
function lax(k,ph){
 const u=[.925,-.379],n=[.379,.925],c=[174,134],q=(s,r)=>[c[0]+u[0]*s+n[0]*r,c[1]+u[1]*s+n[1]*r];
 const A=q(0,-23),An=q(0,23),Po=[78,120],sys=ph!=='D';
 const deep=['tente','tarea','angfp','angfa'].includes(k),C=deep?[120,152]:[120,136],s=p=>p.map(f).join(' ');
 let b=poly(`M${s(Po)}C60 84 74 34 160 26C214 34 212 78 ${s(A)}Z`)
 +poly(`M${s(Po)}C40 150 36 215 78 236C120 245 165 205 ${s(q(-14,22))}L${s(An)}L${s(A)}Z`)
 +poly(`M${s(A)}Q${s(q(24,-44))} ${s(q(48,-25))}L${s(q(112,-29))}L${s(q(112,29))}L${s(q(48,25))}Q${s(q(24,44))} ${s(An)}Z`)
 +poly('M192 180C222 172 262 150 284 140L320 180C270 230 215 240 160 246C182 222 190 200 192 180Z')
 +`<path d="M${s(A)}Q${s(q(24,-44))} ${s(q(48,-25))}L${s(q(112,-29))}M${s(q(112,29))}L${s(q(48,25))}Q${s(q(24,44))} ${s(An)}L${s(q(-14,22))}" ${W2}/>`
 +T(150,56,'OG')+T(82,k==='csept'?222:205,'VG')+T(262,178,'VD')+T(...q(92,4),'Ao');
 // valve aortique
 if(k==='pos')b+=L([q(-12,-20),q(40,-24)],W2.replace('#c9ced8','#8fd0ff'))+L([q(-12,20),q(40,24)],W2.replace('#c9ced8','#8fd0ff'));
 else if(sys)b+=L([A,q(6,-19),q(24,-20)],W2)+L([An,q(6,19),q(24,20)],W2);
 else b+=L([A,q(9,-8),q(12,0),q(26,0)],W2)+L([An,q(9,8),q(12,0),q(26,0)],W2);
 // valve mitrale
 if(k==='sam')b+=`<path d="M${s(A)}Q138 124 132 134Q150 140 166 146" ${W2}/><path d="M${s(Po)}L128 134L130 146" ${W2}/>`+jet([134,130],[116,72],8);
 else if(k==='gap')b+=`<path d="M${s(A)}Q140 126 122 140" ${W2}/><path d="M${s(Po)}Q96 100 112 104" ${W2}/>`;
 else if(sys)b+=L([A,C,[C[0]+1,C[1]+13]],W2)+L([Po,C,[C[0]+1,C[1]+13]],W2);
 else b+=`<path d="M${s(A)}Q160 145 138 170" ${W2}/><path d="M${s(Po)}Q92 134 88 156" ${W2}/>`;
 const X={ann:()=>cal(A,An,'Anneau',-34,30),ccvg:()=>cal(q(-13,-19),q(-13,21),'CCVG',-32,28),sin:()=>cal(q(24,-33),q(24,33),'Sinus',10,50),jst:()=>cal(q(48,-25),q(48,25),'JST',16,42),asc:()=>cal(q(92,-28),q(92,28),'Ao asc.',-6,46),
 hjst:()=>cal(q(0,0),q(48,0),'',0,0)+lab(...q(24,-50),'Anneau - JST'),ost:()=>`<circle cx="${f(q(36,31)[0])}" cy="${f(q(36,31)[1])}" r="5" fill="#ff5a4d"/>`+cal(q(0,31),q(34,39),'Ostium droit',14,24),
 csept:()=>cal(C,[159,190],'C-sept',-34,18),sept:()=>cal([168,168],[186,178],'Septum',6,30),am:()=>cal(Po,A,'Anneau mitral',0,-10),al:()=>cal([A[0]-6,A[1]+3],[142,172],'FA',-26,0),pl:()=>cal([72,122],[82,158],'FP',-22,4),
 tente:()=>L([Po,A],'stroke="#ffe14a" stroke-width="1.6"')+cal([117,116],C,'Tente',0,-24),tarea:()=>`<path d="M${s(Po)}L${s(C)}L${s(A)}Z" fill="#ffe14a" fill-opacity=".45" stroke="#ffe14a"/>`+lab(120,108,'Surface de tente'),
 angfp:()=>L([Po,A],'stroke="#ffe14a" stroke-width="2"')+'<path d="M104 118Q105 130 98 136" fill="none" stroke="#ffe14a" stroke-width="2.6"/>'+lab(84,104,'Angle FP'),
 angfa:()=>L([Po,A],'stroke="#ffe14a" stroke-width="2"')+'<path d="M138 115Q136 128 144 134" fill="none" stroke="#ffe14a" stroke-width="2.6"/>'+lab(150,102,'Angle FA'),
 angle:()=>L([Po,A,q(100,-23)],'stroke="#ffe14a" stroke-width="2.4" fill="none"')+`<path d="M140 115A26 26 0 0 0 ${s(q(24,-23))}" fill="none" stroke="#ffe14a" stroke-width="2.4"/>`+lab(160,156,'Angle'),
 coapm:()=>cal([C[0]+9,C[1]],[C[0]+9,C[1]+14],'Coaptation',36,24),coapao:()=>cal(q(12,7),q(26,7),'Coaptation',6,46),cusp:()=>cal(q(0,31),q(24,33),'Cuspide',4,28),
 niv:()=>L([q(0,-34),q(0,34)],'stroke="#ffe14a" stroke-width="2.4" stroke-dasharray="4 3"')+cal(q(0,8),q(12,8),'',0,0)+lab(...q(-2,56),'Plan de l’anneau'),
 heff:()=>L([q(0,-32),q(0,32)],'stroke="#ffe14a" stroke-width="1.6" stroke-dasharray="4 3"')+cal(q(0,9),q(26,9),'Anneau - sommet',10,46),
 vcia:()=>jet(q(10,0),q(-46,6),10)+cal(q(2,-8),q(2,8),'',0,0)+lab(...q(-10,52),'Vena contracta'),
 vcim:()=>jet([120,130],[108,70],10)+cal([111,130],[130,128],'Vena contracta',0,34),pisa:()=>'<path d="M104 140A16 16 0 0 0 136 138" fill="#ff5a4d"/>'+jet([120,132],[108,70],10)+cal([120,140],[120,156],'r',14,4),
 gap:()=>cal([112,105],[122,139],'Écart',-34,0),sam:()=>`<circle cx="164" cy="146" r="11" fill="none" stroke="#ffe14a" stroke-width="2.6"/>`+lab(196,200,'SAM'),
 clip:()=>`<path d="M116 134v18M125 134v18" stroke="#ffe14a" stroke-width="4"/>`+lab(120,174,'Clip'),pos:()=>cal(q(-12,0),q(0,0),'',0,0)+lab(...q(0,54),'Sous l’anneau')};
 return sect(b,X[k]?X[k]():'')}
function sax(k,ph){
 let b=poly('M70 100C80 40 130 22 165 24C215 26 245 60 246 92L190 96Z')+poly('M58 118L126 128L128 180L70 214L30 160Z')+poly('M90 214C130 188 200 190 238 166L262 200L190 260L110 256Z')+poly('M214 130L262 108L300 140L244 170Z')
 +`<circle cx="166" cy="138" r="46" ${CV} stroke="#c9ced8" stroke-width="5"/>`+T(160,56,'OG')+T(76,160,'OD')+T(178,232,'VD')+T(262,140,'AP');
 const cm=[[166,184],[126,115],[206,115]];
 if(k==='plan')b+=`<path d="M166 176Q150 140 132 118Q166 128 200 118Q182 140 166 176Z" fill="#ffe14a" fill-opacity=".35" stroke="#ffe14a" stroke-width="2.6"/>`;
 else if(k==='reg')b+=cm.map(p=>L([p,[166+(p[0]-166)*.28,138+(p[1]-138)*.28]],W2)).join('')+'<path d="M166 151L155 131L177 131Z" fill="#4d8dff" stroke="#ffe14a" stroke-width="2.4"/>';
 else b+=cm.map(p=>L([p,[166,138]],W2)).join('');
 const o={plan:lab(166,108,'Ouverture'),reg:lab(166,112,'Orifice central'),fpv:'<path d="M203 175A53 53 0 0 0 219 138" stroke="#4d8dff" stroke-width="13" fill="none"/><path d="M212 184A65 65 0 0 0 231 138" stroke="#ffe14a" stroke-width="2.6" fill="none"/>'+lab(250,190,'Arc'),ost:'<path d="M206 112L232 100" stroke="#ff5a4d" stroke-width="7"/><path d="M160 184L154 206" stroke="#ff5a4d" stroke-width="7"/>'+lab(232,90,'TC')+lab(136,214,'CD')};
 return sect(b,o[k]||'',0)}
function c4(k,ph){
 const sys=ph!=='D';let b=poly('M138 106C130 60 150 26 196 28C246 34 236 84 222 112Z')+poly('M128 112C116 60 84 50 60 66C30 90 46 112 62 118Z')+poly('M142 112L222 114C250 160 236 220 190 246C160 240 154 180 142 112Z')+poly('M60 120L128 116C140 170 150 220 152 236C100 230 56 190 60 120Z')
 +`<path d="M134 108C142 170 154 220 168 246" stroke="#c9ced8" stroke-width="8" fill="none"/><path d="M134 108C124 74 132 50 138 34" ${W2}/>`+T(188,64,'OG')+T(84,90,'OD')+T(204,186,'VG')+T(104,k==='rv'?210:186,'VD');
 const tg=k==='gapt',tt=k==='tentt',c=[94,tt?142:128];
 b+=tg?L([[62,118],[78,138]],W2)+L([[130,116],[112,138]],W2):sys?L([[62,118],c,[95,c[1]+8]],W2)+L([[130,116],c],W2):L([[62,118],[72,148]],W2)+L([[130,116],[122,146]],W2);
 b+=sys?L([[142,111],[180,126],[222,114]],W2):L([[142,111],[160,148]],W2)+L([[222,114],[212,140]],W2);
 const o={ta:cal([62,118],[129,115],'Anneau',0,-10),tentt:L([[62,118],[130,116]],'stroke="#ffe14a" stroke-width="1.6"')+cal([94,117],[94,141],'Tente',0,-24),gapt:cal([78,138],[112,138],'Écart',0,22),rv:cal([63,140],[133,140],'VD basal',0,24),lat:'<path d="M232 128C246 164 238 200 218 224" stroke="#ffe14a" stroke-width="7" fill="none"/>'+lab(262,196,'Latérale'),punc:cal([148,50],[148,108],'35-45 mm',42,4)+'<circle cx="130" cy="50" r="5" fill="#ff5a4d"/>',vct:jet([94,122],[92,74],9)+cal([85,122],[104,121],'Fuite',-2,28),mobt:'<circle cx="95" cy="128" r="17" fill="none" stroke="#ffe14a" stroke-width="2.4"/>'+lab(95,168,'Coaptation')};
 return sect(b,o[k]||'')}
function bic(k,ph){
 const sys=ph!=='D';let b=poly('M104 112C80 60 120 24 164 26C216 26 236 66 216 112Z')+poly('M216 62C244 54 262 70 262 84C246 92 230 92 218 90Z')+poly('M104 112L216 112C246 160 224 226 164 246C104 226 78 160 104 112Z')+T(150,62,'OG')+T(160,200,'VG')+T(240,106,'Auricule');
 b+=k==='mobm'?`<path d="M104 112h112" stroke="#8fd0ff" stroke-width="6"/>`+L([[140,114],[136,146]],W2)+L([[180,114],[184,146]],W2):sys?`<path d="M104 112Q122 128 134 122Q160 ${k==='wid'?84:134} 186 122Q200 128 216 112" ${W2}/>`:L([[104,112],[118,138]],W2)+L([[216,112],[202,138]],W2)+`<path d="M130 132Q160 146 190 132" ${W2}/>`;
 if(!sys||k==='vcb')b+=T(100,140,'P3')+T(222,140,'P1')+T(160,160,'A2');
 const o={am60:cal([104,112],[216,112],'Commissure à commissure',0,-12),base:cal([122,112],[198,112],'Base du FA (× 0,8)',0,-12),aag:'<circle cx="244" cy="76" r="17" fill="none" stroke="#ffe14a" stroke-width="2.6"/>'+lab(238,48,'Auricule'),wid:cal([134,122],[186,122],'Largeur',0,26),fpvm:jet([222,106],[196,66],7)+'<circle cx="219" cy="110" r="9" fill="none" stroke="#ffe14a" stroke-width="2.4"/>'+lab(250,140,'Fuite'),mobm:lab(160,172,'Ailettes'),vcb:'<path d="M160 118v22" stroke="#8fd0ff" stroke-width="9"/>'+jet([184,122],[196,72],7)+cal([176,124],[194,120],'Fuite',8,34)};
 return sect(b,o[k]||'')}
function rv(k,ph){
 const sys=ph!=='D';let b=poly('M92 88C96 40 140 22 176 24C220 30 238 60 230 84Z')+poly('M88 92C60 84 34 110 44 146L92 160L122 128Z')+poly('M44 150L118 162C150 200 190 196 214 164L252 152C254 200 190 252 130 250C80 240 40 200 44 150Z')+poly('M216 160L252 150L276 100L240 96Z')+`<circle cx="166" cy="128" r="37" ${CV} stroke="#c9ced8" stroke-width="4"/>`+T(166,132,'Ao')+T(166,58,'OG')+T(74,122,'OD')+T(140,226,'VD')+T(254,122,'AP');
 b+=sys?L([[46,150],[82,166],[118,162]],W2):L([[46,150],[60,184]],W2)+L([[118,162],[104,190]],W2);b+=L([[216,160],[234,150],[252,152]],W2);
 const o={ta60:cal([46,150],[118,162],'Grand diamètre',10,-16),vcit:jet([82,162],[84,110],10)+cal([72,163],[93,163],'Vena contracta',26,28)};return sect(b,o[k]||'')}
function bicav(k){
 let b=poly('M70 84C100 40 210 30 252 80L230 100C190 92 130 94 88 104Z')+poly('M30 150L88 116C130 104 190 102 234 112L300 120L296 150L236 156C220 200 120 210 92 176L30 186Z')+`<path d="M84 110C130 96 190 94 234 106" stroke="#c9ced8" stroke-width="5" fill="none"/>`+T(160,72,'OG')+T(160,156,'OD')+T(62,164,'VCI')+T(268,140,'VCS');
 const o={vci:cal([72,128],[80,182],'VCI',-22,4),punc2:jet([156,96],[160,134],9)+'<circle cx="156" cy="98" r="11" fill="none" stroke="#ffe14a" stroke-width="2.6"/>'+lab(200,90,'Shunt')};return sect(b,o[k]||'',0)}
function tgsax(k,ph){
 const r=ph==='S'?36:52;let b=poly('M44 150C40 90 90 70 118 78C96 110 96 176 122 206C80 214 46 190 44 150Z')+`<circle cx="186" cy="142" r="78" fill="#6b7382"/><circle cx="186" cy="142" r="${k==='planm'?58:r}" ${CV}/>`+T(74,150,'VD');
 if(k==='planm')b+='<path d="M144 142Q186 108 228 142Q186 176 144 142Z" fill="none" stroke="#c9ced8" stroke-width="7"/><ellipse cx="186" cy="142" rx="24" ry="8" fill="#ffe14a" fill-opacity=".5" stroke="#ffe14a" stroke-width="2.4"/>';
 else b+=`<circle cx="${186+r*.5}" cy="${142-r*.62}" r="9" fill="#8d96a6"/><circle cx="${186+r*.5}" cy="${142+r*.62}" r="9" fill="#8d96a6"/>`;
 const o={dtd:cal([134,142],[238,142],'DTD',0,-10),dts:cal([150,142],[222,142],'DTS',0,-10),ep:cal([109,142],[133,142],'Septum',0,-12)+cal([186,195],[186,219],'Paroi',34,6),planm:lab(186,112,'Orifice')};return sect(b,o[k]||'',0)}
function tg(k){
 let b=poly('M120 40C80 70 78 140 118 172L176 184C222 150 226 80 190 44Z')+poly('M118 172L176 184L172 204Q186 222 168 238L140 262L98 262L106 226Q92 206 112 196Z')+poly('M184 186C220 160 250 130 246 110L292 150C280 200 230 240 190 250Z')+`<path d="M118 172L112 196Q92 206 106 226L98 262M176 184L172 204Q186 222 168 238L160 262" ${W2}/>`+L([[112,196],[128,206]],W2)+L([[172,204],[154,208]],W2)+T(110,100,'VG')+T(224,212,'OG')+T(120,250,'Ao');
 const beam='<path d="M160 6L136 262" stroke="#ffe14a" stroke-width="2" stroke-dasharray="7 4"/>';
 const o={cw:beam+lab(212,100,'Doppler continu'),pw:beam+'<path d="M134 176h22M133 188h22" stroke="#ffe14a" stroke-width="3"/>'+lab(222,176,'Pulsé, 5 mm sous la valve')};return sect(b,o[k]||'',0)}
function spec(k){
 const ax=y=>`<path d="M30 ${y}H300" stroke="#7e8696" stroke-width="1.5"/>`,fl='fill="#dfe3ea" fill-opacity=".55" stroke="#eef0f4" stroke-width="1.6"';let g='';
 const F={as:()=>ax(50)+[60,190].map(x=>`<path d="M${x} 50Q${x+22} 210 ${x+42} 212Q${x+64} 208 ${x+84} 50Z" ${fl}/><path d="M${x} 50Q${x+24} 92 ${x+42} 92Q${x+62} 92 ${x+84} 50Z" fill="#fff"/>`).join('')+cal([102,50],[102,212],'Aorte',-46,30)+cal([232,50],[232,92],'CCVG',0,46),
 pht:()=>ax(212)+[40,180].map(x=>`<path d="M${x} 212L${x+8} 50L${x+100} 130L${x+106} 212Z" ${fl}/>`).join('')+L([[48,50],[148,137]],'stroke="#ffe14a" stroke-width="3"')+lab(118,82,'Pente'),
 phtm:()=>ax(212)+[40,180].map(x=>`<path d="M${x} 212L${x+12} 70L${x+100} 140L${x+106} 212Z" ${fl}/>`).join('')+L([[52,70],[140,140]],'stroke="#ffe14a" stroke-width="3"')+lab(122,92,'Demi-pression'),
 e:()=>ax(212)+[40,180].map(x=>`<path d="M${x} 212Q${x+14} 78 ${x+24} 78Q${x+40} 90 ${x+58} 168Q${x+72} 120 ${x+80} 122Q${x+92} 130 ${x+102} 212Z" ${fl}/>`).join('')+cal([64,212],[64,78],'E',0,-76)+lab(178,60,'Enveloppe = gradient moyen'),
 tr:()=>ax(50)+[60,190].map(x=>`<path d="M${x} 50Q${x+16} 196 ${x+42} 198Q${x+68} 196 ${x+84} 50Z" ${fl}/>`).join('')+cal([102,50],[102,198],'V max',0,90)};
 return '<rect width="340" height="262" x="-10" fill="#050608"/>'+F[k]()}
const fn={lax,sax,'4c':c4,bic,rv,bicav,tgsax,tg,spec};let id=0;
return (v,k,ph,t)=>`<svg viewBox="0 0 320 262" role="img" aria-label="${t||'Schéma'}">${fn[v](k,ph).replace(/@/g,"c"+(++id))}</svg>`})();
