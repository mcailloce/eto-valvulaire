// Schémas originaux : secteur ETO, structures simplifiées, repère de mesure en jaune
const D=(()=>{
const f=n=>Math.round(n*10)/10,L=(p,o='')=>`<path d="M${p.map(q=>q.map(f)).join('L')}" ${o}/>`;
const W='stroke="#c9ced8" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"',W2=W.replace('"5"','"3"'),CV='fill="#1b1f28"';
const T=(x,y,t,a='middle',c='#aab1bf',s=11)=>`<text x="${f(x)}" y="${f(y)}" text-anchor="${a}" fill="${c}" font-size="${s}">${t}</text>`;
const cal=(a,b,t,dx=0,dy=0)=>{const d=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/d*5,ny=(b[0]-a[0])/d*5,o='stroke="#ffe14a" stroke-width="2.4" fill="none"';
 return L([a,b],o+' stroke-dasharray="5 3"')+[a,b].map(p=>L([[p[0]-nx,p[1]-ny],[p[0]+nx,p[1]+ny]],o)).join('')+(t?lab((a[0]+b[0])/2+dx,(a[1]+b[1])/2+dy,t):'')};
const lab=(x,y,t)=>`<text x="${f(x)}" y="${f(y)}" text-anchor="middle" fill="#ffe14a" font-size="14" font-weight="600" stroke="#050608" stroke-width="4" paint-order="stroke">${t}</text>`;
const jet=(p,q,w,c='#4d8dff')=>{const d=Math.hypot(q[0]-p[0],q[1]-p[1]),u=[(q[0]-p[0])/d,(q[1]-p[1])/d],n=[-u[1],u[0]];return `<path d="M${f(p[0]-n[0]*w/2)} ${f(p[1]-n[1]*w/2)}Q${f(p[0]+u[0]*d*.5-n[0]*w)} ${f(p[1]+u[1]*d*.5-n[1]*w)} ${f(q[0]-n[0]*w*1.6)} ${f(q[1]-n[1]*w*1.6)}Q${f(q[0]+u[0]*14)} ${f(q[1]+u[1]*14)} ${f(q[0]+n[0]*w*1.6)} ${f(q[1]+n[1]*w*1.6)}Q${f(p[0]+u[0]*d*.5+n[0]*w)} ${f(p[1]+u[1]*d*.5+n[1]*w)} ${f(p[0]+n[0]*w/2)} ${f(p[1]+n[1]*w/2)}Z" fill="${c}" opacity=".75"/>`};
const tr=d=>`<path d="${d}" fill="#ffe14a" fill-opacity=".22" stroke="#ffe14a" stroke-width="2.4"/>`,dk=(x1,x2,ys,xs)=>ys.map((y,i)=>{const [p,z]=xs?xs[i]:[x1+(y-118)*.22,x2-(y>180?(y-180)*.9:0)];return L([[p,y],[z,y]],'stroke="#ffe14a" stroke-width="1" opacity=".7"')}).join('');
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
 csept:()=>cal(C,[159,190],'C-sept',-34,18),sept:()=>cal([168,168],[186,178],'Septum',6,30),am:()=>cal(Po,A,'Anneau mitral',0,-10),al:()=>cal([A[0]-6,A[1]+3],[142,172],'FA',-26,0),alam:()=>cal(Po,A,'Anneau',0,-10)+cal([A[0]-6,A[1]+3],[142,172],'FA',-26,0),pl:()=>cal([72,122],[82,158],'FP',-22,4),
 tente:()=>L([Po,A],'stroke="#ffe14a" stroke-width="1.6"')+cal([117,116],C,'Tente',0,-24),tarea:()=>`<path d="M${s(Po)}L${s(C)}L${s(A)}Z" fill="#ffe14a" fill-opacity=".45" stroke="#ffe14a"/>`+lab(120,108,'Surface de tente'),
 angfp:()=>L([Po,A],'stroke="#ffe14a" stroke-width="2"')+'<path d="M104 118Q105 130 98 136" fill="none" stroke="#ffe14a" stroke-width="2.6"/>'+lab(84,104,'Angle FP'),
 angfa:()=>L([Po,A],'stroke="#ffe14a" stroke-width="2"')+'<path d="M138 115Q136 128 144 134" fill="none" stroke="#ffe14a" stroke-width="2.6"/>'+lab(150,102,'Angle FA'),
 angle:()=>L([Po,A,q(100,-23)],'stroke="#ffe14a" stroke-width="2.4" fill="none"')+`<path d="M140 115A26 26 0 0 0 ${s(q(24,-23))}" fill="none" stroke="#ffe14a" stroke-width="2.4"/>`+lab(160,156,'Angle'),
 coapm:()=>cal([C[0]+9,C[1]],[C[0]+9,C[1]+14],'Coaptation',36,24),coapao:()=>cal(q(12,7),q(26,7),'Coaptation',6,46),cusp:()=>cal(q(0,31),q(24,33),'Cuspide',4,28),
 niv:()=>L([q(0,-34),q(0,34)],'stroke="#ffe14a" stroke-width="2.4" stroke-dasharray="4 3"')+cal(q(0,8),q(12,8),'',0,0)+lab(...q(-2,56),'Plan de l’anneau'),
 heff:()=>L([q(0,-32),q(0,32)],'stroke="#ffe14a" stroke-width="1.6" stroke-dasharray="4 3"')+cal(q(0,9),q(26,9),'Anneau - sommet',10,46),
 vcia:()=>jet(q(10,0),q(-46,6),10)+cal(q(2,-8),q(2,8),'',0,0)+lab(...q(-10,52),'Vena contracta'),
 jetl:()=>jet(q(10,0),q(-52,3),13)+cal(q(-13,-19),q(-13,21),'',0,0)+L([q(-20,-9),q(-20,10)],'stroke="#fff" stroke-width="4"')+lab(...q(-10,56),'Jet (blanc) / CCVG (jaune)'),
 pisaa:()=>jet(q(8,0),q(-46,6),10)+`<path d="M${s(q(12,-14))}A14 14 0 0 1 ${s(q(12,14))}Z" fill="#ff5a4d"/>`+cal(q(12,0),q(26,0),'',0,0)+lab(...q(30,-46),'r, côté aorte'),
 flap:()=>`<path d="M${s(q(30,20))}Q${s(q(60,-6))} ${s(q(80,6))}T${s(q(112,-4))}" stroke="#ffe14a" stroke-width="4" fill="none"/>`+lab(...q(70,52),'Membrane'),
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
 const o={ta:cal([62,118],[129,115],'Anneau',0,-10),tentt:L([[62,118],[130,116]],'stroke="#ffe14a" stroke-width="1.6"')+cal([94,117],[94,141],'Tente',0,-24),gapt:cal([78,138],[112,138],'Écart',0,22),rv:cal([63,140],[133,140],'VD basal',0,24),rvm:cal([73,170],[138,170],'VD médian',0,22),rvfac:tr('M66 124L128 120C138 170 146 214 148 230C104 224 62 186 66 124Z')+lab(108,200,'Surface du VD'),ratio:cal([63,140],[133,140],'VD',0,20)+cal([152,142],[230,142],'VG',0,20),simp:tr('M147 116L220 118C244 160 230 212 190 238C164 232 158 176 147 116Z')+dk(150,232,[134,150,166,182,198,214])+lab(196,182,'Volume du VG'),ra:tr('M126 108C114 62 84 56 62 71C38 92 52 108 64 113Z')+lab(88,92,'Surface de l’OD'),
 pisat:jet([95,122],[90,74],9)+'<path d="M79 126A16 16 0 0 0 111 126Z" fill="#ff5a4d"/>'+cal([95,126],[95,142],'r, côté VD',40,18),rac:'<path d="M46 108C60 96 66 84 60 68" stroke="#ffe14a" stroke-width="5" fill="none"/><path d="M22 128C10 90 36 56 60 58C54 80 44 96 34 112Z" fill="#5a7fb5"/>'+lab(92,140,'Collapsus de l’OD'),clot:'<path d="M148 44C160 22 200 14 232 34C224 48 180 44 156 62Z" fill="#8a4a44" stroke="#ffe14a" stroke-width="2"/>'+lab(196,86,'Caillot, OG comprimée'),lat:'<path d="M232 128C246 164 238 200 218 224" stroke="#ffe14a" stroke-width="7" fill="none"/>'+lab(262,196,'Latérale'),punc:cal([148,50],[148,108],'35-45 mm',42,4)+'<circle cx="130" cy="50" r="5" fill="#ff5a4d"/>',vct:jet([94,122],[92,74],9)+cal([85,122],[104,121],'Fuite',-2,28),mobt:'<circle cx="95" cy="128" r="17" fill="none" stroke="#ffe14a" stroke-width="2.4"/>'+lab(95,168,'Coaptation')};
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
 const r=ph==='S'?36:52;let b=poly('M44 150C40 90 90 70 118 78C96 110 96 176 122 206C80 214 46 190 44 150Z')+`<circle cx="186" cy="142" r="78" fill="#6b7382"/><circle cx="186" cy="142" r="${k==='planm'||k==='dbl'?58:r}" ${CV}/>`+T(74,150,'VD');
 if(k==='planm')b+='<path d="M144 142Q186 108 228 142Q186 176 144 142Z" fill="none" stroke="#c9ced8" stroke-width="7"/><ellipse cx="186" cy="142" rx="24" ry="8" fill="#ffe14a" fill-opacity=".5" stroke="#ffe14a" stroke-width="2.4"/>';
 else if(k==='dbl')b+='<path d="M140 142Q163 116 186 138Q209 116 232 142Q209 168 186 146Q163 168 140 142Z" fill="none" stroke="#c9ced8" stroke-width="6"/><ellipse cx="162" cy="142" rx="12" ry="7" fill="#ffe14a" fill-opacity=".5" stroke="#ffe14a" stroke-width="2.4"/><ellipse cx="210" cy="142" rx="12" ry="7" fill="#ffe14a" fill-opacity=".5" stroke="#ffe14a" stroke-width="2.4"/>';
 else b+=`<circle cx="${186+r*.5}" cy="${142-r*.62}" r="9" fill="#8d96a6"/><circle cx="${186+r*.5}" cy="${142+r*.62}" r="9" fill="#8d96a6"/>`;
 if(k==='sept'||k==='ie')b=poly('M40 150C30 84 96 56 140 74C124 100 124 184 142 210C80 226 44 200 40 150Z')+'<circle cx="194" cy="142" r="74" fill="#6b7382"/><path d="M156 96C184 78 238 96 240 142C238 188 184 206 156 188Z" fill="#1b1f28"/>'+T(84,150,'VD');
 if(k==='eff')b='<circle cx="180" cy="142" r="100" fill="#5a7fb5"/>'+b;
 const o={ie:cal([156,142],[240,142],'D1',18,-10)+cal([196,88],[196,196],'D2',18,34),sept:'<path d="M156 92V192" stroke="#ffe14a" stroke-width="4"/>'+lab(200,146,'Septum plat'),fac:tr('M186 108A34 34 0 1 1 185.9 108Z')+lab(186,146,'Surface'),eff:cal([186,221],[186,240],'Épanchement',0,-8),dtd:cal([134,142],[238,142],'DTD',0,-10),dts:cal([150,142],[222,142],'DTS',0,-10),ep:cal([109,142],[133,142],'Septum',0,-12)+cal([186,195],[186,219],'Paroi',34,6),planm:lab(186,112,'Orifice'),dbl:lab(186,108,'Deux orifices')};return sect(b,o[k]||'',0)}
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
const wall='fill="#6b7382"';
// ===== Coupes ETT : sonde sur le thorax, en haut de l'image
function plax(k,ph){
 const u=[.985,-.17],n=[.17,.985],A=[178,104],q=(s,r)=>[A[0]+u[0]*s+n[0]*r,A[1]+u[1]*s+n[1]*r],An=q(0,42),Po=[176,200],s=p=>p.map(f).join(' '),sys=ph==='S',hc=k==='sept'||k==='sam',up=(sys?9:0)+(hc?8:0),dn=sys?12:0,C=[158,174];
 let b='<path d="M58 132L176 90L184 112L170 220L70 236L30 190Z" '+wall+'/>'
 
 +poly(`M96 88C122 60 190 50 220 62L236 88Q200 84 176 90L62 130L70 102Z`)
 +poly(`M${s(A)}L${s(An)}L${s(Po)}C150 ${212-dn} 110 ${218-dn} 60 ${214-dn}C40 190 44 160 62 ${144+up}Q130 ${116+up} ${s(A)}Z`)
 +(k==='eff'?'<path d="M44 222Q110 236 174 212L170 230Q110 256 44 238Z" fill="#5a7fb5"/>':'')+poly(`M${s(A)}Q${s(q(20,-9))} ${s(q(38,-2))}L${s(q(100,-4))}L${s(q(100,46))}L${s(q(38,44))}Q${s(q(20,51))} ${s(An)}Z`)
 +poly(`M${s(An)}Q${s(q(20,56))} ${s(q(38,50))}L${s(q(76,52))}C280 190 262 212 220 214C196 214 182 208 ${s(Po)}Z`)
 +'<circle cx="238" cy="226" r="11" '+CV+' stroke="#c9ced8" stroke-width="3"/>'
 +`<path d="M${s(A)}Q${s(q(20,-9))} ${s(q(38,-2))}L${s(q(100,-4))}M${s(q(100,46))}L${s(q(38,44))}Q${s(q(20,51))} ${s(An)}" ${W2}/>`
 +T(116,88,'VD')+T(82,184,'VG')+T(...q(k==='asc'||k==='flap'?26:70,25),'Ao')+T(228,190,'OG');
 b+=sys?L([A,q(5,4),q(22,3)],W2)+L([An,q(5,38),q(22,39)],W2):L([A,q(8,14),q(11,21),q(22,21)],W2)+L([An,q(8,28),q(11,21)],W2);
 if(k==='sam')b+=`<path d="M${s(An)}Q160 150 146 136Q150 156 158 174" ${W2}/>`+L([Po,[160,184],[156,174]],W2)+jet([160,176],[214,196],8);
 else b+=sys?L([An,C,[C[0]-9,C[1]+1]],W2)+L([Po,C],W2):`<path d="M${s(An)}Q160 146 136 154" ${W2}/><path d="M${s(Po)}Q160 200 146 194" ${W2}/>`;
 const X={ep:()=>cal([110,113],[114,127],'Septum',-46,-2)+cal([116,127],[126,214],'DTD',-24,2)+cal([126,216],[128,227],'Paroi',44,14),dtd:()=>cal([116,127],[126,214],'DTD',-26,2),dts:()=>cal([117,136],[125,202],'DTS',-26,2),sept:()=>cal([114,112],[119,134],'Septum',-48,4),
 ccvg:()=>cal(q(-9,2),q(-9,40),'CCVG',-34,6),asc:()=>cal(q(62,-3),q(62,45),'Ao asc.',4,40),
 vc:()=>jet(q(10,21),q(-54,30),9)+cal(q(0,13),q(0,29),'',0,0)+lab(...q(20,-26),'Vena contracta'),
 jetl:()=>jet(q(10,21),q(-58,26),14)+cal(q(-11,2),q(-11,40),'',0,0)+L([q(-17,12),q(-17,32)],'stroke="#fff" stroke-width="4"')+lab(...q(-2,-44),'Jet (blanc) / CCVG (jaune)'),
 pisaa:()=>jet(q(8,21),q(-50,30),9)+`<path d="M${s(q(11,8))}A13 13 0 0 1 ${s(q(11,34))}Z" fill="#ff5a4d"/>`+cal(q(11,21),q(24,21),'',0,0)+lab(...q(34,-24),'r, côté aorte'),
 vcim:()=>jet([163,175],[232,186],9)+cal([168,166],[166,184],'',0,0)+lab(148,240,'Vena contracta'),
 sam:()=>'<circle cx="146" cy="138" r="11" fill="none" stroke="#ffe14a" stroke-width="2.6"/>'+lab(110,164,'SAM'),
 eff:()=>cal([116,228],[116,244],'',0,0)+lab(104,206,'Épanchement'),rvc:()=>'<path d="M96 90Q150 86 212 66" stroke="#ffe14a" stroke-width="5" fill="none"/>'+lab(160,46,'Collapsus du VD'),
 flap:()=>`<path d="M${s(q(30,8))}Q${s(q(54,34))} ${s(q(72,18))}T${s(q(100,22))}" stroke="#ffe14a" stroke-width="4" fill="none"/>`+lab(...q(56,-18),'Membrane')};
 return sect(b,X[k]?X[k]():'',0)}
function psax(k,ph){
 const d=k==='ie'||k==='sept',r=ph==='S'?34:48;let b=(k==='eff'?'<circle cx="184" cy="148" r="92" fill="#0b0d12"/>':'')+(d?poly('M118 214C54 210 40 130 78 92C110 58 172 44 206 66C160 86 124 130 118 214Z'):poly('M126 206C66 204 54 142 84 102C110 70 150 58 178 70C140 86 116 140 126 206Z'))+'<circle cx="188" cy="146" r="72" '+wall+'/>';
 if(d)b+='<path d="M160 190L222 98C250 116 250 160 230 182C210 202 184 204 160 190Z" fill="#1b1f28"/>';
 else if(k==='planm')b+='<circle cx="188" cy="146" r="52" '+CV+'/><path d="M144 148Q188 112 232 148Q188 184 144 148Z" fill="none" stroke="#c9ced8" stroke-width="7"/><ellipse cx="188" cy="148" rx="25" ry="8" fill="#ffe14a" fill-opacity=".5" stroke="#ffe14a" stroke-width="2.4"/>';
 else b+=`<circle cx="188" cy="146" r="${r}" ${CV}/><circle cx="${188+r*.72}" cy="${146+r*.5}" r="9" fill="#8d96a6"/><circle cx="${188-r*.6}" cy="${146+r*.64}" r="9" fill="#8d96a6"/>`;
 b+=T(d?92:98,150,'VD');
 const o={planm:lab(188,116,'Orifice'),fac:tr('M188 114A32 32 0 1 1 187.9 114Z')+lab(188,150,'Surface'),ie:cal([191,144],[237,175],'D1',26,18)+cal([171,190],[231,104],'D2',-4,-26),sept:'<path d="M160 190L222 98" stroke="#ffe14a" stroke-width="4"/>'+lab(206,158,'Septum plat')};
 return sect(b,o[k]||'',0)}
function psaxb(k){
 let b=poly('M84 150C60 110 92 62 150 56C200 52 232 74 236 104L206 116C196 92 176 88 160 88C130 88 118 108 120 132Z')+poly('M206 116L236 104C252 124 256 142 262 156L286 176L272 190L250 176L236 204L220 196L232 164C224 148 214 134 206 116Z')+poly('M82 154L122 140L142 164L140 200C110 216 74 200 82 154Z')+poly('M146 168C176 176 200 164 210 146C232 170 226 214 186 220C156 218 142 200 146 168Z')
 +`<circle cx="164" cy="128" r="36" ${CV} stroke="#c9ced8" stroke-width="5"/>`+[[164,164],[133,110],[195,110]].map(p=>L([p,[164,128]],W2)).join('')+L([[206,116],[220,114],[236,104]],W2)+L([[82,152],[100,142],[122,138]],W2)+T(146,76,'VD')+T(108,182,'OD')+T(186,202,'OG')+T(164,118,'Ao')+T(268,146,'AP');
 const o={pa:cal([219,146],[251,134],'Tronc pulmonaire',-10,-66)};return sect(b,o[k]||'',0)}
function a4c(k,ph){
 const sys=ph!=='D',big=k==='ratio'?0:0;let b='<path d="M160 26C216 28 254 100 244 160L74 156C82 104 116 52 160 26Z" '+wall+'/>'
 +poly('M164 42C204 46 238 104 230 160L158 160C162 120 162 84 164 42Z')+poly('M146 66C122 76 92 112 86 154L146 154C150 126 150 96 146 66Z')
 +poly('M158 164L230 164C244 196 230 234 196 236C162 236 150 200 158 164Z')+poly('M86 158L148 158C152 196 144 226 116 228C84 226 74 190 86 158Z')
 +T(202,110,'VG')+T(k==='rvm'||k==='rvfac'?118:122,k==='rvb'||k==='ratio'?110:138,'VD')+T(196,212,'OG')+T(114,206,'OD');
 b+=sys?L([[158,161],[192,150],[230,161]],W2)+L([[86,155],[118,146],[148,155]],W2):L([[158,161],[174,128]],W2)+L([[230,161],[218,132]],W2)+L([[86,155],[102,128]],W2)+L([[148,155],[138,126]],W2);
 const o={rvb:cal([91,140],[147,140],'VD basal',0,24),rvm:cal([106,108],[149,108],'VD médian',-34,-10),rvfac:tr('M144 74C122 82 97 114 91 150L143 150C146 126 146 98 144 74Z')+lab(108,126,'Surface du VD'),ratio:cal([91,140],[147,140],'VD',0,-10)+cal([161,140],[230,140],'VG',0,-10),
 simp:tr('M168 48C200 54 232 106 226 156L162 156C166 120 166 84 168 48Z')+dk(162,230,[64,80,96,112,128,144],[[168,186],[167,202],[166,212],[166,219],[165,223],[164,226]])+lab(196,106,'Volume du VG'),la:tr('M162 168L226 168C238 196 226 230 196 231C166 231 155 200 162 168Z')+lab(196,206,'Volume de l’OG'),ra:tr('M90 162L144 162C147 196 140 222 116 223C88 221 79 190 90 162Z')+lab(112,200,'Surface de l’OD'),
 pisam:jet([192,154],[198,214],9)+'<path d="M176 150A16 16 0 0 1 208 150Z" fill="#ff5a4d"/>'+cal([192,150],[192,134],'r, côté VG',8,-14),pisat:jet([118,150],[116,206],9)+'<path d="M103 146A15 15 0 0 1 133 146Z" fill="#ff5a4d"/>'+cal([118,146],[118,131],'r, côté VD',0,-12),vct:jet([118,150],[116,206],9)+cal([109,154],[127,154],'',0,0)+lab(112,126,'Vena contracta'),
 rac:'<path d="M50 176C52 150 70 152 80 160C78 176 82 190 98 196C84 214 60 214 50 176Z" fill="#5a7fb5"/><path d="M82 162C78 176 84 190 100 198" stroke="#ffe14a" stroke-width="5" fill="none"/>'+lab(104,248,'Collapsus de l’OD')};
 return sect(b,o[k]||'',0)}
function sc(k){
 let b='<path d="M0 60H330V262H0Z" fill="#4a5160"/>'+poly('M20 150L190 146C200 120 250 112 290 130L300 210C250 222 206 210 192 178L20 184Z')+poly('M120 104L166 146L146 147L104 110Z')+T(110,90,'Foie','middle','#dfe3ea')+T(70,172,'VCI')+T(248,170,'OD');
 return sect(b,k==='vci'?cal([158,147],[159,180],'VCI, à 1-2 cm de l’OD',-20,32):'',0)}
function ssn(k){
 let b=poly('M60 236L62 160C64 90 110 66 164 68C224 70 262 108 262 170L258 236L222 236L222 172C220 132 196 110 162 110C122 112 104 132 102 168L100 236Z')+'<circle cx="158" cy="146" r="17" '+CV+' stroke="#c9ced8" stroke-width="3"/>'+[[112,82],[156,68],[200,76]].map(p=>`<path d="M${p[0]} ${p[1]+8}L${p[0]+(p[0]-156)*.12} 34" stroke="#1b1f28" stroke-width="13"/>`).join('')+T(82,206,'Ao asc.')+T(242,206,'Ao desc.')+T(158,150,'AP dr.');
 return sect(b,k==='arch'?cal([134,70],[142,113],'Crosse',52,2):k==='flap'?'<path d="M86 190C80 110 130 86 172 90C220 94 240 130 240 200" stroke="#ffe14a" stroke-width="4" fill="none"/>'+lab(160,200,'Membrane'):'',0)}
// ===== ETO, aorte et artère pulmonaire
function uao(k){
 if(k==='desc'){const b='<circle cx="160" cy="92" r="44" '+CV+' stroke="#c9ced8" stroke-width="5"/>'+T(160,76,'Ao desc.');return sect(b,cal([118,96],[202,96],'Diamètre',0,24),0)}
 if(k==='arch'){const b=poly('M80 92C120 60 210 56 262 108L236 146C200 108 140 104 96 134Z')+T(116,106,'Crosse');return sect(b,cal([170,71],[166,112],'Diamètre',34,34),0)}
 const b=poly('M88 86C130 62 190 58 224 78C254 100 262 150 256 206L214 206C216 160 208 126 186 114C158 104 124 108 94 116Z')+`<circle cx="152" cy="156" r="36" ${CV} stroke="#c9ced8" stroke-width="5"/><circle cx="92" cy="146" r="15" ${CV} stroke="#c9ced8" stroke-width="4"/>`+T(152,160,'Ao asc.')+T(92,150,'VCS')+T(126,92,'AP dr.');
 return sect(b,cal([214,166],[258,160],'Tronc pulmonaire',-30,62),0)}
const fn={plax,psax,psaxb,a4c,sc,ssn,uao,lax,sax,'4c':c4,bic,rv,bicav,tgsax,tg,spec};let id=0;
return (v,k,ph,t)=>`<svg viewBox="0 0 320 262" role="img" aria-label="${t||'Schéma'}">${fn[v](k,ph).replace(/@/g,"c"+(++id))}</svg>`})();
