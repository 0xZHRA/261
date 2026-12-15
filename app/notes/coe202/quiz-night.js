/* Interactive tools for this guide, carried over unchanged. */

{
/* ---------- svg helpers ---------- */
let UID=0;
const T=(x,y,s,a='middle',c='')=>`<text x="${x}" y="${y}" text-anchor="${a}"${c?` class="${c}"`:''}>${s}</text>`;
const Wl=(...p)=>`<polyline class="w" points="${p.map(q=>q.join(',')).join(' ')}"/>`;
const DOT=(x,y)=>`<circle class="dot" cx="${x}" cy="${y}" r="3"/>`;
const pinsY=(y,h,n)=>Array.from({length:n},(_,k)=>y+h*(k+1)/(n+1));
function AND(x,y,o={}){const n=o.n||2,h=Math.max(30,n*12),ys=pinsY(y,h,n);let s=`<path class="g" d="M${x} ${y}h${h/2+5}a${h/2} ${h/2} 0 0 1 0 ${h}h-${h/2+5}z"/>`;let ox=x+h+5;if(o.inv){s+=`<circle class="g" cx="${ox+4}" cy="${y+h/2}" r="4"/>`;ox+=8}return{s,i:ys.map(v=>[x,v]),o:[ox,y+h/2]}}
function OR(x,y,o={}){const n=o.n||2,h=Math.max(30,n*12),ys=pinsY(y,h,n);let s='';const bx=o.xor?x-7:x;if(o.xor)s+=`<path class="w" d="M${x-7} ${y}q12 ${h/2} 0 ${h}"/>`;s+=`<path class="g" d="M${x} ${y}q12 ${h/2} 0 ${h}q26 0 40 ${-h/2}q-14 ${-h/2} -40 ${-h/2}z"/>`;let ox=x+40;if(o.inv){s+=`<circle class="g" cx="${ox+4}" cy="${y+h/2}" r="4"/>`;ox+=8}return{s,i:ys.map(v=>{const t=(v-y)/h;return[bx+24*t*(1-t),v]}),o:[ox,y+h/2]}}
function NOT(x,y){return{s:`<path class="g" d="M${x} ${y-10}L${x+20} ${y}L${x} ${y+10}z"/><circle class="g" cx="${x+24}" cy="${y}" r="4"/>`,i:[[x,y]],o:[x+28,y]}}
function FF(x,y,type,name,o={}){const w=64,h=88;let s=`<rect class="g" x="${x}" y="${y}" width="${w}" height="${h}" rx="2"/>`;const ins=type==='JK'?['J','K']:[type];const r={i:[[x,y+20]],q:[x+w,y+20],qn:[x+w,y+68]};s+=T(x+8,y+25,ins[0],'start');if(ins[1]){s+=T(x+8,y+73,ins[1],'start');r.i.push([x,y+68])}s+=`<path class="w" d="M${x} ${y+37}l10 7l-10 7"/>`;let cx=x;if(o.neg){s+=`<circle class="g" cx="${x-4}" cy="${y+44}" r="4"/>`;cx=x-8}r.c=[cx,y+44];s+=T(x+w-7,y+25,'Q','end')+T(x+w-7,y+73,"Q'",'end');if(name)s+=T(x+w/2,y-7,name,'middle','nm');r.s=s;return r}
function MUX(x,y,n){const h=n*20+20;let s=`<path class="g" d="M${x} ${y}L${x+44} ${y+14}L${x+44} ${y+h-14}L${x} ${y+h}z"/>`;const i=[];for(let k=0;k<n;k++){const yy=y+20+k*20;i.push([x,yy]);s+=T(x+6,yy+4,k,'start','sm')}return{s,i,o:[x+44,y+h/2],sel:[x+22,y+h-7]}}
const IN=(p,l,len=28)=>Wl([p[0]-len,p[1]],p)+T(p[0]-len-4,p[1]+4,l,'end');
const OUT=(p,l,len=24)=>Wl(p,[p[0]+len,p[1]])+T(p[0]+len+4,p[1]+4,l,'start');
const CLK=(p)=>Wl([p[0]-26,p[1]],p)+T(p[0]-13,p[1]+15,'CLK','middle','sm');
const svg=(w,h,inner,label)=>`<svg class="sch" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${inner}</svg>`;
const wireTo=(a,b,mx)=>a[1]===b[1]?Wl(a,b):Wl(a,[mx,a[1]],[mx,b[1]],b);

const SCH={
gates(){let s='';const items=[['AND',AND(20,20)],['OR',OR(130,20)],['NOT',NOT(240,35)],['NAND',AND(20,90,{inv:1})],['NOR',OR(130,90,{inv:1})],['XOR',OR(250,90,{xor:1})],['XNOR',OR(360,90,{xor:1,inv:1})]];
 items.forEach(([n,g])=>{s+=g.s;g.i.forEach(p=>s+=Wl([p[0]-12,p[1]],p));s+=Wl(g.o,[g.o[0]+12,g.o[1]]);const bb=n==='NOT'?[g.i[0][0]+14,g.i[0][1]+28]:[g.i[0][0]+20,g.i[0][1]+36];s+=T(bb[0],bb[1],n,'middle','nm')});
 return svg(430,160,s,'Gate symbols')},
nor(){const g1=OR(120,30,{inv:1}),g2=OR(120,130,{inv:1});let s=g1.s+g2.s;s+=IN(g1.i[0],'R',70)+IN(g2.i[1],'S',70);
 s+=Wl(g1.o,[250,45])+T(256,49,'Q','start','nm')+Wl(g2.o,[250,145])+T(256,149,"Q'",'start','nm');
 s+=DOT(190,45)+Wl([190,45],[190,72],[100,118],[100,g2.i[0][1]],g2.i[0]);
 s+=DOT(190,145)+Wl([190,145],[190,118],[100,72],[100,g1.i[1][1]],g1.i[1]);
 return svg(290,185,s,'NOR SR latch')},
dlatch(){const a=AND(100,30,{inv:1}),b=AND(100,130,{inv:1}),c=AND(200,30,{inv:1}),d=AND(200,130,{inv:1}),n=NOT(40,150);let s=a.s+b.s+c.s+d.s+n.s;
 s+=T(4,44,'D','start','nm')+Wl([16,40],a.i[0])+DOT(28,40)+Wl([28,40],[28,150],n.i[0])+Wl(n.o,b.i[1]);
 s+=T(4,99,'C','start','nm')+Wl([16,95],[80,95])+DOT(80,95)+Wl(a.i[1],[80,50],[80,140],b.i[0]);
 s+=Wl(a.o,[160,45],[160,40],c.i[0])+T(166,34,"S'",'start','sm')+Wl(b.o,[160,145],[160,150],d.i[1])+T(166,164,"R'",'start','sm');
 s+=Wl(c.o,[320,45])+T(326,49,'Q','start','nm')+Wl(d.o,[320,145])+T(326,149,"Q'",'start','nm');
 s+=DOT(262,45)+Wl([262,45],[262,72],[180,118],[180,140],d.i[0]);
 s+=DOT(262,145)+Wl([262,145],[262,118],[180,72],[180,50],c.i[1]);
 return svg(350,185,s,'Gated D latch built from NAND gates')},
ffs(){let s='';const a=FF(40,40,'D','D flip-flop'),b=FF(170,40,'JK','JK flip-flop'),c=FF(300,40,'T','T flip-flop'),d=FF(430,40,'D','',{neg:1});
 [a,b,c].forEach(f=>{s+=f.s+Wl([f.c[0]-14,f.c[1]],f.c)});s+=d.s+Wl([d.c[0]-10,d.c[1]],d.c);
 s+=T(462,25,'falling edge','middle','nm');
 s+=`<circle class="g" cx="462" cy="34" r="4"/>`+Wl([462,30],[462,18])+T(470,16,"PRE'",'start','sm');
 s+=`<circle class="g" cx="462" cy="132" r="4"/>`+Wl([462,136],[462,148])+T(470,152,"CLR'",'start','sm');
 s+=T(72,150,'rising edge','middle','sm')+T(202,150,'rising edge','middle','sm')+T(332,150,'rising edge','middle','sm');
 return svg(530,160,s,'Flip-flop symbols')},
jkFromD(){const f=FF(260,40,'D','');const a1=AND(110,20),a2=AND(110,80),o=OR(190,45);let s=f.s+a1.s+a2.s+o.s;
 s+=IN(a1.i[0],'J')+IN(a1.i[1],"Q'")+IN(a2.i[0],"K'")+IN(a2.i[1],'Q');
 s+=Wl(a1.o,[165,35],[165,o.i[0][1]],o.i[0])+Wl(a2.o,[175,95],[175,o.i[1][1]],o.i[1])+wireTo(o.o,f.i[0],245)+CLK(f.c)+OUT(f.q,'Q')+OUT(f.qn,"Q'");
 return svg(380,150,s,'JK flip-flop built from a D flip-flop')},
tFromD(){const f=FF(200,30,'D','');const x=OR(120,35,{xor:1});let s=f.s+x.s+IN(x.i[0],'T',30)+IN(x.i[1],'Q',30)+wireTo(x.o,f.i[0],180)+CLK(f.c)+OUT(f.q,'Q')+OUT(f.qn,"Q'");return svg(320,130,s,'T flip-flop from D flip-flop')},
anaD(){const fa=FF(310,20,'D','A'),fb=FF(310,150,'D','B');let s=fa.s+fb.s;
 const a1=AND(120,10),a2=AND(120,60),o1=OR(200,25),a3=AND(200,155),o2=OR(120,235),a4=AND(200,240);s+=a1.s+a2.s+o1.s+a3.s+o2.s+a4.s;
 s+=IN(a1.i[0],'A')+IN(a1.i[1],'x')+IN(a2.i[0],'B')+IN(a2.i[1],'x');
 s+=Wl(a1.o,[175,25],[175,o1.i[0][1]],o1.i[0])+Wl(a2.o,[185,75],[185,o1.i[1][1]],o1.i[1])+Wl(o1.o,fa.i[0])+T(275,34,'DA','middle','sm');
 s+=IN(a3.i[0],"A'")+IN(a3.i[1],'x')+Wl(a3.o,fb.i[0])+T(275,164,'DB','middle','sm');
 s+=IN(o2.i[0],'A')+IN(o2.i[1],'B')+Wl(o2.o,a4.i[0])+IN(a4.i[1],"x'",30)+OUT(a4.o,'y',60);
 s+=CLK(fa.c)+CLK(fb.c)+OUT(fa.q,'A',20)+OUT(fa.qn,"A'",20)+OUT(fb.q,'B',20)+OUT(fb.qn,"B'",20);
 return svg(430,285,s,'Analysis example with D flip-flops')},
anaJK(){const fa=FF(310,20,'JK','A'),fb=FF(310,160,'JK','B');let s=fa.s+fb.s;
 const a1=AND(220,73),x1=OR(222,213,{xor:1}),a2=AND(200,280);s+=a1.s+x1.s+a2.s;
 s+=IN(fa.i[0],'B',50)+IN(a1.i[0],'B')+IN(a1.i[1],"x'")+Wl(a1.o,fa.i[1]);
 s+=IN(fb.i[0],"x'",50)+IN(x1.i[0],'A',30)+IN(x1.i[1],'x',30)+Wl(x1.o,fb.i[1]);
 s+=IN(a2.i[0],'A')+IN(a2.i[1],'B')+OUT(a2.o,'z',60);
 s+=CLK(fa.c)+CLK(fb.c)+OUT(fa.q,'A',20)+OUT(fa.qn,"A'",20)+OUT(fb.q,'B',20)+OUT(fb.qn,"B'",20);
 return svg(430,320,s,'Analysis example with JK flip-flops')},
mealy101(){const fa=FF(250,20,'D','A'),fb=FF(250,150,'D','B');const a1=AND(150,25),a2=AND(150,262);let s=fa.s+fb.s+a1.s+a2.s;
 s+=IN(a1.i[0],'B')+IN(a1.i[1],"x'")+Wl(a1.o,fa.i[0])+IN(fb.i[0],'x',60)+IN(a2.i[0],'A')+IN(a2.i[1],'x')+OUT(a2.o,'z',60);
 s+=CLK(fa.c)+CLK(fb.c)+OUT(fa.q,'A',18)+OUT(fb.q,'B',18);return svg(360,300,s,'Mealy 101 detector circuit')},
moore101(){const fa=FF(270,20,'JK','A'),fb=FF(270,160,'JK','B');const a1=AND(170,25),xn=OR(172,73,{xor:1,inv:1}),a2=AND(170,282);let s=fa.s+fb.s+a1.s+xn.s+a2.s;
 s+=IN(a1.i[0],'B')+IN(a1.i[1],"x'")+Wl(a1.o,fa.i[0])+IN(xn.i[0],'B',30)+IN(xn.i[1],'x',30)+Wl(xn.o,fa.i[1]);
 s+=IN(fb.i[0],'x',60)+IN(fb.i[1],"x'",60)+IN(a2.i[0],'A')+IN(a2.i[1],'B')+OUT(a2.o,'z',60);
 s+=CLK(fa.c)+CLK(fb.c)+OUT(fa.q,'A',18)+OUT(fb.q,'B',18);return svg(380,322,s,'Moore 101 detector circuit with JK flip-flops')},
tcount(){const f=[FF(250,20,'T','A'),FF(250,150,'T','B'),FF(250,280,'T','C')];const g=[OR(162,25,{xor:1}),OR(162,155,{xor:1}),OR(162,285,{xor:1,inv:1})];const ins=[['A','B'],['B','C'],['A','C']];let s='';
 f.forEach((ff,k)=>{s+=ff.s+g[k].s+IN(g[k].i[0],ins[k][0],30)+IN(g[k].i[1],ins[k][1],30)+wireTo(g[k].o,ff.i[0],230)+CLK(ff.c)+OUT(ff.q,'ABC'[k],18)});
 return svg(360,385,s,'Counter 0 1 3 7 6 4 with T flip-flops')},
ripple(){let s='';const f=[0,1,2,3].map(k=>FF(250,20+k*130,'T','FF'+k,{neg:1}));
 f.forEach((ff,k)=>{s+=ff.s+Wl([238,ff.i[0][1]],ff.i[0])+T(233,ff.i[0][1]+4,'1','end','sm');s+=DOT(330,ff.q[1])+OUT(ff.q,'Q'+k,40);
  if(k===0)s+=Wl([ff.c[0]-40,ff.c[1]],ff.c)+T(ff.c[0]-44,ff.c[1]+4,'CLK','end');
  else{const p=f[k-1];s+=Wl([330,p.q[1]],[330,p.q[1]+86],[214,p.q[1]+86],[214,ff.c[1]],ff.c)}});
 return svg(390,545,s,'4-bit ripple counter')},
sync(){let s='';const f=[0,1,2,3].map(k=>FF(250,20+k*130,'T','Q'+k));
 f.forEach((ff,k)=>{s+=ff.s+CLK(ff.c)+OUT(ff.q,'Q'+k,22)});
 s+=IN(f[0].i[0],'E',60);
 const a=[AND(150,155),AND(150,285),AND(150,415),AND(150,545)];a.forEach(g=>s+=g.s);
 s+=IN(a[0].i[0],'E')+IN(a[0].i[1],'Q0');
 for(let k=0;k<3;k++){s+=Wl(a[k].o,f[k+1].i[0])+T(222,a[k].o[1]-6,'T'+(k+1),'middle','sm');s+=DOT(200,a[k].o[1])+Wl([200,a[k].o[1]],[200,a[k].o[1]+80],[130,a[k].o[1]+80],[130,a[k+1].i[0][1]],a[k+1].i[0])+IN(a[k+1].i[1],'Q'+(k+1))}
 s+=OUT(a[3].o,'Carry out',30);
 return svg(390,590,s,'4-bit synchronous counter with enable')},
loadreg(){let s='';for(let k=0;k<4;k++){const y=20+k*110,b=3-k;const m=MUX(110,y,2),ff=FF(220,y+10,'D','Q'+b);s+=m.s+ff.s+IN(m.i[0],'Q'+b,26)+IN(m.i[1],'I'+b,26)+Wl(m.o,ff.i[0])+Wl(m.sel,[m.sel[0],y+74])+T(m.sel[0],y+88,'Load','middle','sm')+CLK(ff.c)+OUT(ff.q,'Q'+b,22)}
 return svg(340,460,s,'4-bit register with parallel load')},
shift(){let s='';const f=[0,1,2,3].map(k=>FF(70+k*120,30,'D','Q'+(3-k)));
 f.forEach((ff,k)=>{s+=ff.s+CLK(ff.c);if(k<3)s+=Wl(ff.q,f[k+1].i[0])});
 s+=IN(f[0].i[0],'SI',40)+OUT(f[3].q,'SO',30);return svg(560,145,s,'4-bit shift register')},
usr(){const m=MUX(250,20,4),ff=FF(340,40,'D','Qi');let s=m.s+ff.s;const L=['Qi  (hold)','Qi+1  (shift right)','Qi−1  (shift left)','Ii  (load)'];
 m.i.forEach((p,k)=>s+=IN(p,L[k],30));s+=wireTo(m.o,ff.i[0],310)+Wl(m.sel,[m.sel[0],128])+T(m.sel[0],144,'s1 s0','middle','sm')+CLK(ff.c)+OUT(ff.q,'Qi',22);
 return svg(460,150,s,'Universal shift register bit slice')}
};
document.querySelectorAll('[data-sch]').forEach(el=>{try{el.innerHTML=SCH[el.dataset.sch]()}catch(e){el.textContent='(diagram failed: '+e.message+')'}});

/* ---------- K-maps ---------- */
const COL=[0,1,3,2];
function kmap(title,vars,cells,groups=[]){
 const ring=i=>{const g=groups.filter(G=>G.c.includes(i));if(!g.length)return'';return` style="box-shadow:${g.map((G,j)=>`inset 0 0 0 ${3+j*4}px var(--${G.col})`).join(',')}"`};
 let h=`<div class="km"><div class="cap">${title}</div><table><tr><th>${vars[0]} \\ ${vars[1]}${vars[2]}</th>${COL.map(c=>`<th>${(c>>1)&1}${c&1}</th>`).join('')}</tr>`;
 for(let r=0;r<2;r++){h+=`<tr><th>${r}</th>`;COL.forEach(c=>{const i=r*4+c;h+=`<td${ring(i)}><small>m${i}</small>${cells[i]}</td>`});h+='</tr>'}
 return h+'</table></div>'}
const put=(id,h)=>{const e=document.getElementById(id);if(e)e.innerHTML=h};
put('kmapRef',kmap('Example map (A, B, x)',['A','B','x'],['0','0','1','0','0','0','X','X'],[{c:[2,6],col:'red'}]));
put('kmXY',kmap('Q+ (X, Y, Q)',['X','Y','Q'],['1','1','0','1','1','0','0','0'],[{c:[1,3],col:'red'},{c:[0,4],col:'blue'}]));
put('kmM101',kmap('D<sub>A</sub>',['A','B','x'],['0','0','1','0','0','0','X','X'],[{c:[2,6],col:'red'}])+kmap('D<sub>B</sub>',['A','B','x'],['0','1','0','1','0','1','X','X'],[{c:[1,3,5,7],col:'red'}])+kmap('z',['A','B','x'],['0','0','0','0','0','1','X','X'],[{c:[5,7],col:'red'}]));
put('kmMo101',kmap('J<sub>A</sub>',['A','B','x'],['0','0','1','0','X','X','X','X'],[{c:[2,6],col:'red'}])+kmap('K<sub>A</sub>',['A','B','x'],['X','X','X','X','1','0','0','1'],[{c:[0,4],col:'red'},{c:[3,7],col:'blue'}])+kmap('J<sub>B</sub>',['A','B','x'],['0','1','X','X','0','1','X','X'],[{c:[1,3,5,7],col:'red'}])+kmap('K<sub>B</sub>',['A','B','x'],['X','X','1','0','X','X','1','0'],[{c:[0,2,4,6],col:'red'}]));
put('kmCnt',kmap('T<sub>A</sub> = A ⊕ B',['A','B','C'],['0','0','X','1','1','X','0','0'],[{c:[2,3],col:'red'},{c:[4,5],col:'blue'}])+kmap('T<sub>B</sub> = B ⊕ C',['A','B','C'],['0','1','X','0','0','X','1','0'],[{c:[1,5],col:'red'},{c:[2,6],col:'blue'}])+kmap("T<sub>C</sub> = A'C' + AC",['A','B','C'],['1','0','X','0','0','X','0','1'],[{c:[0,2],col:'red'},{c:[5,7],col:'blue'}]));

/* ---------- state diagrams ---------- */
function stateDiagram(states,edges,hi){
 const id='ah'+(UID++);const n=states.length;const W=440,H=n>4?460:n===3?360:400;const cx=W/2,cy=H/2+(n===3?18:0);const R=n<=3?120:n<=4?128:165,r=26;
 const start=n===3?-Math.PI/2:n===4?-3*Math.PI/4:-Math.PI/2;
 const P=states.map((s,k)=>{const a=start+2*Math.PI*k/n;return{x:cx+R*Math.cos(a),y:cy+R*Math.sin(a),a}});
 const m=new Map();edges.forEach(e=>{const k=e.f+'>'+e.t;if(m.has(k))m.get(k).l.push(e.l);else m.set(k,{f:e.f,t:e.t,l:[e.l]})});
 let s=`<svg class="sd" viewBox="0 0 ${W} ${H}" role="img" aria-label="State diagram"><defs><marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>`;
 let labels='';
 m.forEach(e=>{const A=P[e.f],B=P[e.t];const lab=e.l.filter(x=>x!=='').join(', ');
  if(e.f===e.t){const a=A.a,d=r+48;const p1=[A.x+r*Math.cos(a-.45),A.y+r*Math.sin(a-.45)],p2=[A.x+(r+2)*Math.cos(a+.45),A.y+(r+2)*Math.sin(a+.45)];const c1=[A.x+d*Math.cos(a-.7),A.y+d*Math.sin(a-.7)],c2=[A.x+d*Math.cos(a+.7),A.y+d*Math.sin(a+.7)];
   s+=`<path class="arc" d="M${p1} C${c1} ${c2} ${p2}" marker-end="url(#${id})"${hi===e.f+'>'+e.t?' style="stroke:var(--red);stroke-width:3.2"':''}/>`;if(lab)labels+=T((A.x+(d+14)*Math.cos(a)).toFixed(1),(A.y+(d+14)*Math.sin(a)+5).toFixed(1),lab,'middle','lbl');return}
  const dx=B.x-A.x,dy=B.y-A.y,L=Math.hypot(dx,dy),nx=-dy/L,ny=dx/L,k=.2*L;const C=[(A.x+B.x)/2+nx*k,(A.y+B.y)/2+ny*k];
  const ua=Math.atan2(C[1]-A.y,C[0]-A.x),ub=Math.atan2(C[1]-B.y,C[0]-B.x);const p1=[A.x+r*Math.cos(ua),A.y+r*Math.sin(ua)],p2=[B.x+(r+2)*Math.cos(ub),B.y+(r+2)*Math.sin(ub)];
  s+=`<path class="arc" d="M${p1.map(v=>v.toFixed(1))} Q${C.map(v=>v.toFixed(1))} ${p2.map(v=>v.toFixed(1))}" marker-end="url(#${id})"${hi===e.f+'>'+e.t?' style="stroke:var(--red);stroke-width:3.2"':''}/>`;
  if(lab){const mx=.25*A.x+.5*C[0]+.25*B.x+nx*12,my=.25*A.y+.5*C[1]+.25*B.y+ny*12;labels+=T(mx.toFixed(1),(my+5).toFixed(1),lab,'middle','lbl')}});
 states.forEach((st,k)=>{s+=`<circle class="node" cx="${P[k].x.toFixed(1)}" cy="${P[k].y.toFixed(1)}" r="${r}"/>`+T(P[k].x.toFixed(1),(P[k].y+5).toFixed(1),st,'middle','nm')});
 return s+labels+'</svg>'}
const sd=(id,st,ed)=>put(id,stateDiagram(st,ed.map(([f,t,l])=>({f,t,l}))));
// example 1 (D Mealy): order 00,01,11,10
sd('sdAnaD',['00','01','11','10'],[[0,0,'0/0'],[0,1,'1/0'],[1,0,'0/1'],[1,2,'1/0'],[3,0,'0/1'],[3,3,'1/0'],[2,0,'0/1'],[2,3,'1/0']]);
sd('sdAnaJK',['00/0','01/0','11/1','10/0'],[[0,1,'0'],[0,0,'1'],[1,2,'0'],[1,3,'1'],[3,2,'0'],[3,3,'1'],[2,0,'0'],[2,2,'1']]);
sd('sdP71',['00/0','01/0','11/1','10/0'],[[0,0,'0'],[0,1,'1'],[1,1,'0'],[1,3,'1'],[3,3,'0'],[3,2,'1'],[2,2,'0'],[2,0,'1']]);
sd('sdM101',['S0','S1','S2'],[[0,0,'0/0'],[0,1,'1/0'],[1,2,'0/0'],[1,1,'1/0'],[2,0,'0/0'],[2,1,'1/1']]);
sd('sdMo101',['S0/0','S1/0','S2/0','S3/1'],[[0,0,'0'],[0,1,'1'],[1,2,'0'],[1,1,'1'],[2,0,'0'],[2,3,'1'],[3,2,'0'],[3,1,'1']]);
sd('sdP81',['S0','S1','S2'],[[0,0,'0/0'],[0,1,'1/0'],[1,0,'0/0'],[1,2,'1/0'],[2,0,'0/1'],[2,2,'1/0']]);
sd('sdP83',['S0/0','S1/0','S2/1'],[[0,0,'0'],[0,1,'1'],[1,0,'0'],[1,2,'1'],[2,0,'0'],[2,2,'1']]);

/* ---------- waveforms ---------- */
function waveSVG(rows,o){const N=o.N,u=o.u||28,lab=o.lab||86,rh=46;const W=lab+N*u+10,H=rows.length*rh+10;
 let s=`<svg class="wave" viewBox="0 0 ${W} ${H}" style="width:100%;min-width:${Math.min(W,600)}px;height:auto" role="img" aria-label="${o.label||'timing diagram'}">`;
 (o.shade||[]).forEach(([a,b])=>s+=`<rect class="hiph" x="${lab+a*u}" y="2" width="${(b-a)*u}" height="${H-4}"/>`);
 (o.marks||[]).forEach(t=>s+=`<line class="mk" x1="${lab+t*u}" y1="4" x2="${lab+t*u}" y2="${H-4}"/>`);
 rows.forEach((r,i)=>{const top=i*rh+8,hi=top+6,lo=top+rh-16;
  if(r.bad)r.bad.forEach((b,t)=>{if(b)s+=`<rect class="bad" x="${lab+t*u}" y="${top}" width="${u}" height="${rh-6}"/>`});
  s+=`<text x="6" y="${(hi+lo)/2+5}" class="${r.lc||'nm'}">${r.n}</text>`;
  let d=`M${lab} ${r.v[0]?hi:lo}`;for(let t=0;t<N;t++){const y=r.v[t]?hi:lo;if(t>0&&r.v[t]!==r.v[t-1])d+=`V${y}`;d+=`H${lab+(t+1)*u}`}
  s+=`<path class="${r.c||'sig'}" d="${d}"/>`;
  if(r.click)for(let t=0;t<N;t++)s+=`<rect class="cell" data-t="${t}" x="${lab+t*u}" y="${top}" width="${u}" height="${rh-6}"><title>slot ${t}</title></rect>`;});
 if(o.ticks)for(let t=0;t<=N;t+=2)s+=`<text x="${lab+t*u}" y="${H-1}" text-anchor="middle" class="sm">${t}</text>`;
 return s+'</svg>'}
const NT=24,clk=Array.from({length:NT},(_,t)=>t%4>=2?1:0);
const rising=t=>t>0&&clk[t]===1&&clk[t-1]===0, falling=t=>t>0&&clk[t]===0&&clk[t-1]===1;
const highs=[];for(let t=0;t<NT;t++)if(clk[t]&&(t===0||!clk[t-1])){let e=t;while(e<NT&&clk[e])e++;highs.push([t,e])}
function simulate(dev,inp){const q=[];let v=0,ev=[];for(let t=0;t<NT;t++){
 if(dev==='latch'){if(clk[t]){if(inp.D[t]!==v&&t>0)ev.push(`t=${t}: CLK is high, so Q follows D → ${inp.D[t]}`);v=inp.D[t]}}
 else if(dev==='sr'){if(inp.S[t]&&v!==1){v=1;ev.push(`t=${t}: S=1 → Q set to 1`)}else if(inp.R[t]&&v!==0){v=0;ev.push(`t=${t}: R=1 → Q reset to 0`)}}
 else{const edge=dev.endsWith('n')?falling(t):rising(t);if(edge){const old=v;
  if(dev.startsWith('d')){v=inp.D[t];ev.push(`edge at t=${t}: D=${inp.D[t]} → Q=${v}`)}
  else if(dev.startsWith('t')){if(inp.T[t])v=1-v;ev.push(`edge at t=${t}: T=${inp.T[t]} → ${inp.T[t]?'toggle':'hold'} → Q=${v}`)}
  else{const J=inp.J[t],K=inp.K[t];if(J&&K)v=1-v;else if(J)v=1;else if(K)v=0;ev.push(`edge at t=${t}: J=${J}, K=${K} → ${J&&K?'toggle':J?'set':K?'reset':'hold'} → Q=${v}`)}
  void old}}
 q.push(v)}return{q,ev}}
function randSig(p=.38){let v=Math.random()<.5?1:0;const a=[];for(let t=0;t<NT;t++){if(t%2===1&&t>0&&Math.random()<p)v=1-v;a.push(v)}return a}
function pulses(){const a=Array(NT).fill(0);for(let t=1;t<NT;t+=2)if(Math.random()<.22){const L=1+Math.floor(Math.random()*3);for(let k=t;k<Math.min(NT,t+L);k++)a[k]=1}return a}
// hero
{const D=[0,0,0,1,1,1,1,0,0,0,0,1,1,0,0,1,1,1,1,1,1,0,0,0];const L=simulate('latch',{D}).q,F=simulate('dp',{D}).q;
 put('hero',waveSVG([{n:'CLK',v:clk},{n:'D',v:D},{n:'Q latch',v:L,c:'ans',lc:'rd'},{n:'Q flip-flop',v:F,c:'ans',lc:'rd'}],{N:NT,u:32,lab:104,shade:highs,marks:[...Array(NT).keys()].filter(rising),ticks:1,label:'D latch versus rising-edge D flip-flop'}))}
// ripple waveform
{const N=32,c=Array.from({length:N},(_,t)=>t%4<2?1:0);const q0=[],q1=[],q2=[];let a=0,b=0,d=0;for(let t=0;t<N;t++){if(t>0&&c[t-1]===1&&c[t]===0){const o0=a;a=1-a;if(o0===1){const o1=b;b=1-b;if(o1===1)d=1-d}}q0.push(a);q1.push(b);q2.push(d)}
 const mk=[];for(let t=1;t<N;t++)if(c[t-1]===1&&c[t]===0)mk.push(t);
 put('rippleWave',waveSVG([{n:'CLK',v:c},{n:'Q0',v:q0,c:'ans',lc:'rd'},{n:'Q1',v:q1,c:'ans',lc:'rd'},{n:'Q2',v:q2,c:'ans',lc:'rd'}],{N,u:16,lab:50,marks:mk,label:'Ripple counter waveforms'}))}

/* ---------- timing trainer ---------- */
const DEV=[['latch','D latch (C = CLK)'],['dp','D flip-flop ↑'],['dn','D flip-flop ↓'],['jkp','JK flip-flop ↑'],['jkn','JK flip-flop ↓'],['tp','T flip-flop ↑'],['sr','SR latch (NOR)']];
let dev='dp',inp={},guess=Array(NT).fill(0),showAns=false,bad=null;
const devBox=document.getElementById('trDev');
devBox.innerHTML=DEV.map(([k,l])=>`<button data-dev="${k}">${l}</button>`).join('');
function newInputs(){inp={D:randSig(),J:randSig(.3),K:randSig(.3),T:randSig(.3)};const S=pulses(),R=pulses();for(let t=0;t<NT;t++)if(S[t]&&R[t])R[t]=0;inp.S=S;inp.R=R;guess=Array(NT).fill(0);showAns=false;bad=null;
 document.getElementById('trMsg').textContent='';document.getElementById('trMsg').className='msg';document.getElementById('trWhy').innerHTML='';drawTr()}
function drawTr(){devBox.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.dev===dev));
 const rows=[];if(dev!=='sr')rows.push({n:'CLK',v:clk});
 if(dev==='latch'||dev[0]==='d')rows.push({n:'D',v:inp.D});else if(dev[0]==='j'){rows.push({n:'J',v:inp.J});rows.push({n:'K',v:inp.K})}else if(dev[0]==='t')rows.push({n:'T',v:inp.T});else{rows.push({n:'S',v:inp.S});rows.push({n:'R',v:inp.R})}
 rows.push({n:'Your Q',v:guess,c:'gs',click:1,bad});
 if(showAns)rows.push({n:'Answer Q',v:simulate(dev,inp).q,c:'ans',lc:'rd'});
 const o={N:NT,u:30,lab:92,ticks:1,label:'Timing drill'};if(dev==='latch')o.shade=highs;else if(dev!=='sr')o.marks=[...Array(NT).keys()].filter(dev.endsWith('n')?falling:rising);
 document.getElementById('trWave').innerHTML=waveSVG(rows,o)}
devBox.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;dev=b.dataset.dev;guess=Array(NT).fill(0);showAns=false;bad=null;document.getElementById('trMsg').textContent='';document.getElementById('trWhy').innerHTML='';drawTr()});
document.getElementById('trWave').addEventListener('click',e=>{const c=e.target.closest('.cell');if(!c)return;const t=+c.dataset.t;guess[t]=1-guess[t];bad=null;drawTr()});
document.getElementById('trCheck').addEventListener('click',()=>{const a=simulate(dev,inp).q;bad=a.map((v,t)=>v!==guess[t]);const ok=bad.filter(x=>!x).length;const m=document.getElementById('trMsg');
 m.textContent=ok===NT?'Perfect: all 24 time slots are right.':`${ok} of 24 slots are right. The red slots are wrong. Look again at the edges, or press Show answer.`;m.className='msg'+(ok===NT?'':' err');drawTr()});
document.getElementById('trShow').addEventListener('click',()=>{showAns=true;const r=simulate(dev,inp);document.getElementById('trWhy').innerHTML='<b>Why:</b> Q starts at 0. '+(r.ev.length?r.ev.join(' · '):'nothing changes Q.');drawTr()});
document.getElementById('trNew').addEventListener('click',newInputs);
document.getElementById('trClear').addEventListener('click',()=>{guess=Array(NT).fill(0);bad=null;drawTr()});
newInputs();

/* ---------- expression parser ---------- */
function parse(src,vars){const s=src.replace(/\s+/g,'').replace(/[’`´]/g,"'").replace(/[·*&]/g,'.').replace(/⊕/g,'^').replace(/\|/g,'+').replace(/X/g,'x');let i=0;
 if(!s)throw Error('empty');const pk=()=>s[i];
 const or=()=>{let a=xr();while(pk()==='+'){i++;const l=a,b=xr();a=e=>l(e)|b(e)}return a};
 const xr=()=>{let a=an();while(pk()==='^'){i++;const l=a,b=an();a=e=>l(e)^b(e)}return a};
 const an=()=>{let a=un();while(i<s.length&&(pk()==='.'||/[A-Za-z01(~!]/.test(pk()))){if(pk()==='.')i++;const l=a,b=un();a=e=>l(e)&b(e)}return a};
 const un=()=>{let ng=0;while(pk()==='~'||pk()==='!'){ng^=1;i++}let a=pr();while(pk()==="'"){i++;const l=a;a=e=>1-l(e)}if(ng){const l=a;a=e=>1-l(e)}return a};
 const pr=()=>{const c=pk();if(c==='('){i++;const a=or();if(pk()!==')')throw Error('a ")" is missing');i++;return a}
  if(c==='0'||c==='1'){i++;const v=+c;return()=>v}
  if(c&&/[A-Za-z]/.test(c)){i++;if(!vars.includes(c))throw Error(`"${c}" isn't a signal here (use ${vars.join(', ')})`);return e=>e[c]}
  throw Error(c?`unexpected "${c}"`:'expression ends too early')};
 const f=or();if(i<s.length)throw Error(`unexpected "${s[i]}"`);return f}

/* ---------- analysis tool ---------- */
const PRE=[
 {type:'D',n:2,x:1,eq:{DA:'Ax + Bx',DB:"A'x"},z:"(A+B)x'",seq:'1 1 0 1 0'},
 {type:'JK',n:2,x:1,eq:{JA:'B',KA:"Bx'",JB:"x'",KB:'A^x'},z:'AB',seq:'0 0 1 0 1'},
 {type:'D',n:2,x:1,eq:{DA:"Bx'",DB:'x'},z:'Ax',seq:'1 0 1 0 1 1 0 1'},
 {type:'T',n:3,x:0,eq:{TA:'A^B',TB:'B^C',TC:"(A^C)'"},z:'',seq:''}];
const $=id=>document.getElementById(id);
const FN=['A','B','C'];
function fieldNames(){const t=$('anType').value,n=+$('anN').value;const r=[];for(let k=0;k<n;k++){if(t==='JK'){r.push('J'+FN[k],'K'+FN[k])}else r.push(t+FN[k])}return r}
function buildFields(vals={}){const names=fieldNames();$('anFields').innerHTML=names.map(nm=>`<label>${nm.replace(/^([A-Z]+)([ABC])$/,'$1<sub>$2</sub>')} = <input type="text" id="f_${nm}" value="${(vals[nm]||'').replace(/"/g,'&quot;')}" autocomplete="off" spellcheck="false"></label>`).join('')+`<label>Output z = <input type="text" id="f_z" value="${(vals.z||'').replace(/"/g,'&quot;')}" autocomplete="off" spellcheck="false" placeholder="optional"></label>`;
 $('anFields').querySelectorAll('input').forEach(el=>el.addEventListener('input',runAna))}
function loadPre(p){$('anType').value=p.type;$('anN').value=p.n;$('anX').checked=!!p.x;buildFields({...p.eq,z:p.z});$('anSeq').value=p.seq;fillStart();runAna()}
function fillStart(){const n=+$('anN').value;$('anStart').innerHTML=Array.from({length:1<<n},(_,k)=>`<option value="${k}">${k.toString(2).padStart(n,'0')}</option>`).join('')}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function runAna(){const t=$('anType').value,n=+$('anN').value,hx=$('anX').checked;const vars=FN.slice(0,n).concat(hx?['x']:[]);const msg=$('anMsg');
 let F={},zf=null;try{for(const nm of fieldNames()){const v=$('f_'+nm).value;try{F[nm]=parse(v,vars)}catch(e){throw Error(`${nm}: ${e.message}`)}}const zv=$('f_z').value.trim();if(zv){try{zf=parse(zv,vars)}catch(e){throw Error('z: '+e.message)}}}
 catch(e){msg.textContent=e.message;msg.className='msg err';$('anTable').innerHTML='';$('anSD').innerHTML='';$('anTrace').innerHTML='';return}
 const xs=hx?[0,1]:[null];const code=k=>k.toString(2).padStart(n,'0');const rows=[];
 for(let st=0;st<(1<<n);st++)for(const x of xs){const e={};for(let k=0;k<n;k++)e[FN[k]]=(st>>(n-1-k))&1;if(x!==null)e.x=x;
  const ins={};let nx=0;for(let k=0;k<n;k++){const Q=e[FN[k]];let q;
   if(t==='D'){ins['D'+FN[k]]=F['D'+FN[k]](e);q=ins['D'+FN[k]]}
   else if(t==='T'){ins['T'+FN[k]]=F['T'+FN[k]](e);q=Q^ins['T'+FN[k]]}
   else{const J=F['J'+FN[k]](e),K=F['K'+FN[k]](e);ins['J'+FN[k]]=J;ins['K'+FN[k]]=K;q=(J&(1-Q))|((1-K)&Q)}
   nx|=q<<(n-1-k)}
  rows.push({st,x,ins,nx,z:zf?zf(e):null})}
 let mealy=false;if(zf&&hx)for(let st=0;st<(1<<n);st++){const a=rows.find(r=>r.st===st&&r.x===0),b=rows.find(r=>r.st===st&&r.x===1);if(a.z!==b.z)mealy=true}
 msg.className='msg';msg.textContent=zf?(mealy?'Mealy: z changes with x, so outputs go on the arrows (x/z).':'Moore: z depends only on the state, so outputs go inside the circles.'):'No output given: the diagram shows the states only.';
 const inNames=fieldNames();
 let h=`<table><tr><th>${FN.slice(0,n).join(' ')}</th>${hx?'<th>x</th>':''}${inNames.map((nm,j)=>`<th class="${j===0?'sep':''}">${nm.replace(/^([A-Z]+)([ABC])$/,'$1<sub>$2</sub>')}</th>`).join('')}<th class="sep">Next</th>${zf?'<th class="sep">z</th>':''}</tr>`;
 rows.forEach(r=>{h+=`<tr><td>${code(r.st)}</td>${hx?`<td>${r.x}</td>`:''}${inNames.map((nm,j)=>`<td class="${j===0?'sep':''}">${r.ins[nm]}</td>`).join('')}<td class="sep r">${code(r.nx)}</td>${zf?`<td class="sep">${r.z}</td>`:''}</tr>`});
 $('anTable').innerHTML=h+'</table>';
 const order=n===2?[0,1,3,2]:[0,1,3,2,6,7,5,4];const pos=new Map(order.map((s,k)=>[s,k]));
 const labs=order.map(s=>{if(zf&&!mealy){const r=rows.find(q=>q.st===s);return code(s)+'/'+r.z}return code(s)});
 const ed=rows.map(r=>({f:pos.get(r.st),t:pos.get(r.nx),l:hx?(zf&&mealy?`${r.x}/${r.z}`:`${r.x}`):(zf&&mealy?'/'+r.z:'')}));
 $('anSD').innerHTML=stateDiagram(labs,ed);
 // trace
 const seq=$('anSeq').value.trim();if(!hx||!seq){$('anTrace').innerHTML=hx?'':traceCounter(rows,code);return}
 const bits=seq.replace(/[^01]/g,'').split('').map(Number);let st=+$('anStart').value||0;
 let tr=`<table><tr><th>Clock</th><th>State</th><th>x</th>${zf?'<th>z</th>':''}<th>Next</th></tr>`;
 bits.forEach((b,k)=>{const r=rows.find(q=>q.st===st&&q.x===b);tr+=`<tr><td>${k+1}</td><td>${code(st)}</td><td>${b}</td>${zf?`<td class="r">${r.z}</td>`:''}<td>${code(r.nx)}</td></tr>`;st=r.nx});
 $('anTrace').innerHTML=tr+'</table>'}
function traceCounter(rows,code){let st=+$('anStart').value||0;const seen=[];while(!seen.includes(st)&&seen.length<9){seen.push(st);st=rows.find(r=>r.st===st).nx}
 return `<p><b>Sequence from ${code(seen[0])}:</b> ${seen.map(code).join(' → ')} → ${code(st)}${seen.includes(st)?' (repeats)':''}</p>`}
$('anType').addEventListener('change',()=>{buildFields();runAna()});
$('anN').addEventListener('change',()=>{buildFields();fillStart();runAna()});
$('anX').addEventListener('change',runAna);$('anSeq').addEventListener('input',runAna);$('anStart').addEventListener('change',runAna);
document.querySelectorAll('[data-pre]').forEach(b=>b.addEventListener('click',()=>loadPre(PRE[+b.dataset.pre])));
loadPre(PRE[0]);

/* ---------- universal shift register drill ---------- */
const MODES=[['00','Hold'],['01','Shift right'],['10','Shift left'],['11','Load']];let mode='11',srIn=0,slIn=0,I=[1,0,1,0],Q=[0,0,0,0],hist=[];
$('usMode').innerHTML=MODES.map(([k,l])=>`<button data-m="${k}">${k} ${l}</button>`).join('');
const drawUS=()=>{$('usMode').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.m===mode));$('usSR').textContent=srIn;$('usSL').textContent=slIn;
 $('usI').innerHTML=I.map((v,k)=>`<button data-i="${k}" aria-label="I${3-k}">${v}</button>`).join(' ');
 let h=`<table><tr><th>Edge</th><th>s1 s0</th><th>Operation</th><th>Inputs used</th><th>Q3 Q2 Q1 Q0</th></tr><tr><td>start</td><td></td><td></td><td></td><td><b>${Q.join(' ')}</b></td></tr>`;
 hist.forEach((r,k)=>h+=`<tr><td>${k+1}</td><td>${r.m}</td><td>${r.op}</td><td>${r.used}</td><td><b class="red">${r.q.join(' ')}</b></td></tr>`);$('usHist').innerHTML=h+'</table>'};
let Q0=[0,0,0,0];
$('usMode').addEventListener('click',e=>{const b=e.target.closest('button');if(b){mode=b.dataset.m;drawUS()}});
$('usSR').addEventListener('click',()=>{srIn^=1;drawUS()});$('usSL').addEventListener('click',()=>{slIn^=1;drawUS()});
$('usI').addEventListener('click',e=>{const b=e.target.closest('button');if(b){I[+b.dataset.i]^=1;drawUS()}});
$('usClk').addEventListener('click',()=>{const cur=hist.length?hist[hist.length-1].q:Q;let n,op,used='';
 if(mode==='00'){n=[...cur];op='Hold'}else if(mode==='01'){n=[srIn,cur[0],cur[1],cur[2]];op='Shift right';used='SRin = '+srIn}else if(mode==='10'){n=[cur[1],cur[2],cur[3],slIn];op='Shift left';used='SLin = '+slIn}else{n=[...I];op='Load';used='I = '+I.join('')}
 hist.push({m:mode,op,used,q:n});drawUS()});
$('usReset').addEventListener('click',()=>{hist=[];Q=[...Q0];drawUS()});
drawUS();
/* ---------- analysis walkthrough ---------- */
{
const ROWS=[...Array(8).keys()].map(m=>({A:m>>2&1,B:m>>1&1,x:m&1}));let cur=-1,filled=0,custom=null;
const calc=r=>{const a1=r.A&r.x,a2=r.B&r.x,DA=a1|a2,DB=(1-r.A)&r.x,o2=r.A|r.B,y=o2&(1-r.x);return{a1,a2,DA,DB,o2,y}};
const cl=v=>v?'v1':'v0';
function sch(r,v){const L=(val,...p)=>`<polyline class="w${val?' on':''}" points="${p.map(a=>a.join(',')).join(' ')}"/>`;
 const I=(p,l,val,len=28)=>L(val,[p[0]-len,p[1]],p)+T(p[0]-len-4,p[1]+4,`${l}=${val}`,'end',cl(val));
 const fa=FF(310,20,'D','A'),fb=FF(310,150,'D','B');let s=fa.s+fb.s;
 const a1=AND(120,10),a2=AND(120,60),o1=OR(200,25),a3=AND(200,155),o2=OR(90,235),a4=AND(200,240);s+=a1.s+a2.s+o1.s+a3.s+o2.s+a4.s;
 s+=I(a1.i[0],'A',r.A)+I(a1.i[1],'x',r.x,64)+I(a2.i[0],'B',r.B)+I(a2.i[1],'x',r.x,64);
 s+=L(v.a1,a1.o,[175,25],[175,o1.i[0][1]],o1.i[0])+L(v.a2,a2.o,[185,75],[185,o1.i[1][1]],o1.i[1])+L(v.DA,o1.o,fa.i[0])+T(272,33,'DA='+v.DA,'middle',cl(v.DA));
 s+=I(a3.i[0],"A'",1-r.A)+I(a3.i[1],'x',r.x,64)+L(v.DB,a3.o,fb.i[0])+T(272,163,'DB='+v.DB,'middle',cl(v.DB));
 s+=I(o2.i[0],'A',r.A)+I(o2.i[1],'B',r.B,64)+L(v.o2,o2.o,a4.i[0])+I(a4.i[1],"x'",1-r.x,40)+L(v.y,a4.o,[292,255])+T(298,259,'y='+v.y,'start',cl(v.y));
 s+=CLK(fa.c)+CLK(fb.c)+L(r.A,fa.q,[396,fa.q[1]])+T(400,fa.q[1]+4,'A='+r.A,'start',cl(r.A))+L(1-r.A,fa.qn,[396,fa.qn[1]])+T(400,fa.qn[1]+4,"A'="+(1-r.A),'start',cl(1-r.A));
 s+=L(r.B,fb.q,[396,fb.q[1]])+T(400,fb.q[1]+4,'B='+r.B,'start',cl(r.B))+L(1-r.B,fb.qn,[396,fb.qn[1]])+T(400,fb.qn[1]+4,"B'="+(1-r.B),'start',cl(1-r.B));
 return svg(470,285,`<g transform="translate(20,0)">${s}</g>`,'Analysis circuit with live values')}
const POS=[0,1,3,2];
function draw(){const r=custom||ROWS[Math.max(cur,0)],v=calc(r),code=''+r.A+r.B,nx=''+v.DA+v.DB;
 $('awSet').innerHTML=['A','B','x'].map(k=>`<button data-k="${k}">${k}=${r[k]}</button>`).join(' ');
 $('awSch').innerHTML=sch(r,v);
 const R=c=>`<b class="${cl(c)}">${c}</b>`;
 $('awSay').innerHTML=(cur<0&&!custom)?'Press <b>Next row</b> to start with row 1 (A=0, B=0, x=0).':
 `<p><b>${custom?'Your row':'Row '+(cur+1)}: the flip-flops hold A=${r.A}, B=${r.B} (state <b>${code}</b>) and the input is x=${r.x}.</b></p>
 <p>D<sub>A</sub> = A·x + B·x = ${r.A}·${r.x} + ${r.B}·${r.x} = ${R(v.DA)} &nbsp;→ D flip-flop copies it, so <b>A+ = ${v.DA}</b></p>
 <p>D<sub>B</sub> = A'·x = ${1-r.A}·${r.x} = ${R(v.DB)} &nbsp;→ <b>B+ = ${v.DB}</b></p>
 <p>y = (A + B)·x' = (${r.A}+${r.B})·${1-r.x} = ${R(v.y)}</p>
 <p><b>So:</b> from state <b>${code}</b> with x=${r.x}, the next clock moves us to <b class="red">${nx}</b> and the output is <b>${v.y}</b>. On the diagram that's an arrow from ${code} to ${nx} labelled <b class="red">${r.x}/${v.y}</b> (x/y).</p>`;
 let h='<table><tr><th>A</th><th>B</th><th>x</th><th class="sep">A+</th><th>B+</th><th class="sep">y</th></tr>';
 ROWS.forEach((q,k)=>{const f=k<filled,w=calc(q),hl=!custom&&k===cur;h+=`<tr class="${hl?'hl':''}"><td>${q.A}</td><td>${q.B}</td><td>${q.x}</td><td class="sep">${f?w.DA:'?'}</td><td>${f?w.DB:'?'}</td><td class="sep">${f?w.y:'?'}</td></tr>`});
 $('awTab').innerHTML=h+'</table>';
 const ed=ROWS.slice(0,filled).map(q=>{const w=calc(q);return{f:POS[q.A*2+q.B],t:POS[w.DA*2+w.DB],l:`${q.x}/${w.y}`}});
 const hk=(cur>=0&&!custom)?POS[r.A*2+r.B]+'>'+POS[v.DA*2+v.DB]:null;
 $('awSD').innerHTML=stateDiagram(['00','01','11','10'],ed,hk)+(filled===8?'<p class="mini">All 8 rows done: that\'s the full state diagram. Every state has exactly 2 arrows leaving it (one for x=0, one for x=1).</p>':'')}
$('awNext').addEventListener('click',()=>{custom=null;if(cur<7)cur++;filled=Math.max(filled,cur+1);draw()});
$('awPrev').addEventListener('click',()=>{custom=null;if(cur>0)cur--;draw()});
$('awAll').addEventListener('click',()=>{custom=null;filled=8;cur=7;draw()});
$('awReset').addEventListener('click',()=>{custom=null;filled=0;cur=-1;draw()});
$('awSet').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const r={...(custom||ROWS[Math.max(cur,0)])};r[b.dataset.k]^=1;const k=r.A*4+r.B*2+r.x;custom=null;cur=k;filled=Math.max(filled,k+1);draw()});
draw();
}
/* ---------- flip-flop conversion lab ---------- */
{
const FD={D:{ins:['D'],nx:(i,Q)=>i.D},T:{ins:['T'],nx:(i,Q)=>i.T^Q},JK:{ins:['J','K'],nx:(i,Q)=>i.J&&i.K?1-Q:i.J?1:i.K?0:Q}};
const EXC={D:(q,n)=>({D:n}),T:(q,n)=>({T:q^n}),JK:(q,n)=>q===0?{J:n,K:'X'}:{J:'X',K:1-n}};
const NAMEFF={D:'D',T:'T',JK:'JK'};
const say=(want,i,Q,n)=>{if(want==='JK'){const c=i.J&&i.K?'toggle':i.J?'set':i.K?'reset':'hold';return `J=${i.J}, K=${i.K} means <b>${c}</b>, so Q goes ${Q} → ${n}.`}
 if(want==='T')return `T=${i.T} means <b>${i.T?'flip':'hold'}</b>, so Q goes ${Q} → ${n}.`;return `D=${i.D} means <b>copy D</b>, so Q goes ${Q} → ${n}.`};
const C={
 JK_D:{eq:"D = JQ' + K'Q",g:{D:[{c:[4,6],col:'red',t:"JQ'"},{c:[1,5],col:'blue',t:"K'Q"}]},f:(i,Q)=>({D:(i.J&(1-Q))|((1-i.K)&Q)})},
 JK_T:{eq:"T = JQ' + KQ",g:{T:[{c:[4,6],col:'red',t:"JQ'"},{c:[3,7],col:'blue',t:'KQ'}]},f:(i,Q)=>({T:(i.J&(1-Q))|(i.K&Q)})},
 T_D:{eq:"D = T'Q + TQ' = T ⊕ Q",g:{D:[{c:[1],col:'red',t:"T'Q"},{c:[2],col:'blue',t:"TQ'"}]},f:(i,Q)=>({D:i.T^Q})},
 D_T:{eq:"T = D'Q + DQ' = D ⊕ Q",g:{T:[{c:[1],col:'red',t:"D'Q"},{c:[2],col:'blue',t:"DQ'"}]},f:(i,Q)=>({T:i.D^Q})},
 D_JK:{eq:"J = D,  K = D'",g:{J:[{c:[2,3],col:'red',t:'D'}],K:[{c:[0,1],col:'red',t:"D'"}]},f:(i,Q)=>({J:i.D,K:1-i.D})},
 T_JK:{eq:'J = T,  K = T',g:{J:[{c:[2,3],col:'red',t:'T'}],K:[{c:[2,3],col:'red',t:'T'}]},f:(i,Q)=>({J:i.T,K:i.T})}};
let want='JK',have='D',filled=0,Q=0,inp={},log=[];
const $=id=>document.getElementById(id);
const rowsOf=()=>{const ins=FD[want].ins,n=ins.length+1,R=[];for(let m=0;m<(1<<n);m++){const i={};ins.forEach((v,k)=>i[v]=(m>>(n-1-k))&1);const q=m&1,nx=FD[want].nx(i,q);R.push({m,i,q,nx,e:EXC[have](q,nx)})}return R};
function kmap2(title,vars,cells,groups){const ring=i=>{const g=groups.filter(G=>G.c.includes(i));return g.length?` style="box-shadow:${g.map((G,j)=>`inset 0 0 0 ${3+j*4}px var(--${G.col})`).join(',')}"`:''};
 let h=`<div class="km km2"><div class="cap">${title}</div><table><tr><th>${vars[0]} \\ ${vars[1]}</th><th>0</th><th>1</th></tr>`;for(let r=0;r<2;r++){h+=`<tr><th>${r}</th>`;for(let c=0;c<2;c++){const i=r*2+c;h+=`<td${ring(i)}><small>m${i}</small>${cells[i]}</td>`}h+='</tr>'}return h+'</table></div>'}
function draw(){
 $('cvWant').innerHTML=['JK','T','D'].map(k=>`<button data-w="${k}" class="${k===want?'on':''}">${k} flip-flop</button>`).join(' ');
 $('cvHave').innerHTML=['D','T','JK'].map(k=>`<button data-h="${k}" class="${k===have?'on':''}" ${k===want?'disabled style="opacity:.35"':''}>${k} flip-flop</button>`).join(' ');
 const R=rowsOf(),ins=FD[want].ins,hin=FD[have].ins,cur=Math.min(filled,R.length)-1;
 let h=`<table class="cvt"><tr>${ins.map(v=>`<th>${v}</th>`).join('')}<th>Q</th><th>Q+</th>${hin.map((v,k)=>`<th class="h r${k===0?' sep':''}">${v}</th>`).join('')}</tr>`;
 R.forEach((r,k)=>{const f=k<filled;h+=`<tr class="${k===cur?'hl':''}">${ins.map(v=>`<td>${r.i[v]}</td>`).join('')}<td>${r.q}</td><td>${f?r.nx:'?'}</td>${hin.map((v,j)=>`<td class="h r${j===0?' sep':''}">${f?r.e[v]:'?'}</td>`).join('')}</tr>`});
 $('cvTable').innerHTML=h+'</table>';
 const er=cur>=0?R[cur]:null;
 $('cvExc').innerHTML=`<p class="mini" style="margin:0"><b>Excitation table of the ${NAMEFF[have]} flip-flop</b> (what you have)</p><table><tr><th>Q → Q+</th>${hin.map(v=>`<th>${v}</th>`).join('')}</tr>`+[[0,0],[0,1],[1,0],[1,1]].map(([q,n])=>{const e=EXC[have](q,n);return`<tr class="${er&&er.q===q&&er.nx===n?'hl':''}"><td>${q} → ${n}</td>${hin.map(v=>`<td>${e[v]}</td>`).join('')}</tr>`}).join('')+'</table>';
 $('cvSay').innerHTML=er?`<b>Row ${cur+1}:</b> ${say(want,er.i,er.q,er.nx)} To make a ${NAMEFF[have]} flip-flop go ${er.q} → ${er.nx}, the highlighted excitation row says <span class="red">${hin.map(v=>v+' = '+er.e[v]).join(', ')}</span>.`+(cur===R.length-1?' <b>Table done. Now go to Step 3.</b>':''):'Press <b>Fill next row</b> to start.';
 const key=want+'_'+have,cv=C[key],done=filled>=R.length;
 $('cvK').innerHTML=hin.map(v=>{const cells=R.map(r=>filled>r.m||done?String(r.e[v]):'?');const g=done?cv.g[v]:[];return ins.length===2?kmap(v+' (fill the table first)'.replace(done?' (fill the table first)':'@',''),[ins[0],ins[1],'Q'],cells,g):kmap2(done?v:v+' (fill the table first)',[ins[0],'Q'],cells,g)}).join('')+(done?`<p class="mini">${hin.map(v=>cv.g[v].map(G=>`<span style="color:var(--${G.col});font-weight:700">${G.t}</span>`).join(' + ')).join(' &nbsp;|&nbsp; ')} &nbsp;(each colored ring is one group)</p>`:'');
 $('cvEq').textContent=done?cv.eq:'';
 $('cvIn').innerHTML=ins.map(v=>`<span>${v}</span><button data-in="${v}">${inp[v]}</button>`).join(' ');
 $('cvSch').innerHTML=sch();
 $('cvLog').innerHTML=log.slice(-6).map(x=>`<div>${x}</div>`).join('')}
function sch(){const i=inp,q=Q,qn=1-q,hv=C[want+'_'+have].f(i,q);
 const L=(v,...p)=>`<polyline class="w${v?' on':''}" points="${p.map(a=>a.join(',')).join(' ')}"/>`;
 const V=(x,y,v,a='middle')=>T(x,y,v,a,v?'v1':'v0');
 const ff=FF(270,40,have,'');let s=`<rect class="box" x="6" y="6" width="400" height="176" rx="10"/>`+T(14,176,`your new ${NAMEFF[want]} flip-flop`,'start','bl')+ff.s;
 s+=Wl([ff.c[0]-26,ff.c[1]],ff.c)+T(ff.c[0]-13,ff.c[1]+15,'CLK','middle','sm');
 s+=L(q,ff.q,[ff.q[0]+40,ff.q[1]])+T(ff.q[0]+44,ff.q[1]+4,'Q','start','nm')+V(ff.q[0]+20,ff.q[1]-6,q);
 s+=L(qn,ff.qn,[ff.qn[0]+40,ff.qn[1]])+T(ff.qn[0]+44,ff.qn[1]+4,"Q'",'start','nm')+V(ff.qn[0]+20,ff.qn[1]-6,qn);
 const P1=ff.i[0],P2=ff.i[1];const lab=(x,y,t,v)=>T(x,y+4,t,'end','nm')+V(x-(t.length>1?24:16),y-8,v);
 const key=want+'_'+have;
 if(key==='JK_D'||key==='JK_T'){const a1=AND(150,22),a2=AND(150,92),o=OR(215,57),n=key==='JK_D'?NOT(60,102):null;s+=a1.s+a2.s+o.s;
  const g1=i.J&qn,k2=key==='JK_D'?1-i.K:i.K,g2=k2&q,out=g1|g2;
  s+=L(i.J,[40,a1.i[0][1]],a1.i[0])+lab(36,a1.i[0][1],'J',i.J);
  s+=L(qn,[120,a1.i[1][1]],a1.i[1])+lab(116,a1.i[1][1],"Q'",qn);
  if(n){s+=n.s+L(i.K,[40,102],n.i[0])+lab(36,102,'K',i.K)+L(k2,n.o,a2.i[0])}else s+=L(i.K,[40,a2.i[0][1]],a2.i[0])+lab(36,a2.i[0][1],'K',i.K);
  s+=L(q,[120,a2.i[1][1]],a2.i[1])+lab(116,a2.i[1][1],'Q',q);
  s+=L(g1,a1.o,[198,a1.o[1]],[198,o.i[0][1]],o.i[0])+L(g2,a2.o,[205,a2.o[1]],[205,o.i[1][1]],o.i[1]);
  s+=L(out,o.o,[262,o.o[1]],[262,P1[1]],P1)+V(250,P1[1]-6,out)}
 else if(key==='T_D'||key==='D_T'){const x=OR(170,45,{xor:1});const a=key==='T_D'?'T':'D';s+=x.s+L(i[a],[60,x.i[0][1]],x.i[0])+lab(56,x.i[0][1],a,i[a])+L(q,[120,x.i[1][1]],x.i[1])+lab(116,x.i[1][1],'Q',q);const out=i[a]^q;s+=L(out,x.o,P1)+V(240,P1[1]-6,out)}
 else{const a=key==='D_JK'?'D':'T';const v=i[a];s+=L(v,[50,P1[1]],P1)+lab(46,P1[1],a,v)+`<circle class="dot${v?' on':''}" cx="110" cy="${P1[1]}" r="3.5"/>`;
  if(key==='D_JK'){const n=NOT(160,P2[1]);s+=n.s+L(v,[110,P1[1]],[110,P2[1]],n.i[0])+L(1-v,n.o,P2)+V(225,P2[1]-6,1-v)}else{s+=L(v,[110,P1[1]],[110,P2[1]],P2)+V(225,P2[1]-6,v)}
  s+=V(225,P1[1]-6,v)}
 s+=T(ff.i[0][0]+32,ff.i[0][1]-28,hv[FD[have].ins[0]]!==undefined?'inside: '+FD[have].ins.map(k=>k+'='+hv[k]).join(', '):'','middle','sm');
 return svg(420,190,s,'Conversion circuit')}
function reset(){filled=0;Q=0;inp={};FD[want].ins.forEach(v=>inp[v]=0);log=[];$('cvRes').textContent='';draw()}
$('cvWant').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;want=b.dataset.w;if(want===have)have=want==='D'?'T':'D';if(!C[want+'_'+have])have='D';reset()});
$('cvHave').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;have=b.dataset.h;reset()});
$('cvNext').addEventListener('click',()=>{filled=Math.min(filled+1,rowsOf().length);draw()});
$('cvAll').addEventListener('click',()=>{filled=rowsOf().length;draw()});
$('cvReset').addEventListener('click',()=>{filled=0;draw()});
$('cvIn').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;inp[b.dataset.in]^=1;draw()});
$('cvQ0').addEventListener('click',()=>{Q=0;log=[];$('cvRes').textContent='';draw()});
$('cvClk').addEventListener('click',()=>{const hv=C[want+'_'+have].f(inp,Q),nq=FD[have].nx(hv,Q),ex=FD[want].nx(inp,Q);
 const r=$('cvRes');r.className='msg';r.innerHTML=`${say(want,inp,Q,ex)} The gates gave the ${NAMEFF[have]} flip-flop ${FD[have].ins.map(k=>k+' = '+hv[k]).join(', ')}, so Q became <b>${nq}</b>. ${nq===ex?'<span class="red">✓ It behaves exactly like a real '+NAMEFF[want]+' flip-flop.</span>':'✗ mismatch'}`;
 log.push(`${FD[want].ins.map(k=>k+'='+inp[k]).join(' ')}: Q ${Q} → ${nq} ${nq===ex?'✓':'✗'}`);Q=nq;draw()});
reset();
}
}
