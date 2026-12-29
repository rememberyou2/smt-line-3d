/* ===== 依 ZS 送料器照片：side(z,y) 外形，原點在吸附位置，往外為 +z ===== */
function ZsFeeder(amber,w=.34){const{PI,cyl,ext,mesh,node}=E3,{B,C}=K3;const S=(P,c,x=0,t=w,r=.4,m=.3)=>node(mesh(ext(P.map(q=>[-q[0],q[1]]),t),c,r,m),{p:[x,0,0],r:[0,PI/2,0]}),AL='#bcc3c8',BK='#1d2125',hd=amber?'#e2a21c':'#24292e';
const o=[S([[-.12,-.7],[-.12,-.04],[1.3,-.06],[1.3,-.74]],AL,0,w,.38,.75),S([[1.25,-.74],[1.25,-.06],[2.75,.08],[2.75,-.3],[1.7,-.85]],AL,0,w,.38,.75),
 S([[2.1,-.95],[2.35,-.4],[2.75,-.06],[3.12,-.1],[3.12,-.95]],BK,0,w*.98,.55,0),S([[1.4,-1.4],[1.4,-.95],[1.6,-.7],[3.12,-.8],[3.12,-1.22]],BK,0,w*.98,.55,0),S([[2.32,-1.2],[2.32,-.78],[2.42,-.68],[2.62,-.68],[2.74,-.88],[3.08,-.9],[3.08,-1.14]],'#756c66',0,w+.02,.35,.7),S([[1.78,-.82],[1.78,-.36],[2.1,-.44],[2.1,-.84]],BK,0,w+.03,.5,0),
 S([[-.25,-.4],[-.25,.02],[-.05,.02],[-.1,-.4]],BK,0,w*.98,.5,0),B(w*.8,.06,1.2,'#8f8780',[0,-.02,.62],.3,.85),B(w*.62,.03,1.0,'#e8dcb8',[0,.012,.42],.85)];
for(const k of[-1,1]){const x=k*(w/2+.012);o.push(C(.27,.27,.03,'#8b9298',[x-.015,-.3,.42],.3,.9,{r:[0,0,-PI/2]}),C(.2,.2,.04,'#5f666c',[x-.02,-.3,.42],.3,.8,{r:[0,0,-PI/2]}),C(.05,.05,.06,'#d5dadd',[x-.03,-.3,.42],.2,.9,{r:[0,0,-PI/2]}));
 for(const[z,y,a,l]of[[1.1,-.4,.7,.6],[1.5,-.42,-.7,.6],[1.95,-.22,.75,.5],[2.3,-.12,-.6,.42]])o.push(B(.02,.04,l,'#e3e7ea',[k*(w/2+.005),y,z],.3,.8,{r:[a,0,0]}));o.push(B(.012,.24,.24,'#f6f6f4',[k*(w/2+.008),-.5,2.88],.6),B(.014,.06,.22,'#c9211a',[k*(w/2+.009),-.41,2.88],.5))}
/* 只有近看會用到的細節：齒輪齒、定位銷、螺絲 */
if(amber)for(const k of[-1,1]){const x=k*(w/2+.01);for(let n=0;n<24;n++){const t=n*PI/12;o.push(B(.03,.05,.035,'#c5cbd0',[x,-.3+Math.cos(t)*.285,.42+Math.sin(t)*.285],.3,.9,{r:[t,0,0]}))}for(const[z,y]of[[1.18,-.62],[1.3,-.2],[1.84,-.42],[2.04,-.78],[2.4,-1.1],[3,-1.1],[1.55,-1.05],[1.55,-1.3],[-.02,-.6],[.12,-.62]])o.push(C(.03,.03,.03,'#e8ecee',[x-(k<0?.02:0),y,z],.25,.9,{r:[0,0,-PI/2],seg:12}))}
if(amber)o.push(C(.045,.03,.16,'#d5dadd',[0,-.42,-.12],.2,.95,{r:[-PI/2,0,0]}),C(.045,.03,.16,'#d5dadd',[0,-.6,-.12],.2,.95,{r:[-PI/2,0,0]}));
/* 提把、壓桿 */
o.push(B(w*.7,.5,.13,hd,[0,.3,2.5],.5,0,{r:[-.35,0,0]}),B(w*.7,.14,.6,hd,[0,.52,2.18],.5,0,{r:[.12,0,0]}),B(w*.7,.2,.12,hd,[0,.4,1.88],.5),B(w*.6,.1,.75,'#8a8078',[0,.2,3.1],.35,.8,{r:[-.55,0,0]}),B(w*.6,.1,.5,BK,[0,-.02,3.25],.5,0,{r:[.35,0,0]}));return o}
/* ===== 整機 3D 場景 ===== */
function Machine3(cv){const{PI,box,lathe,cyl,sph,torus,plane,ext,mesh,node,grp,bake,make,orbit,eyeAt}=E3,{B,C,cv:canvas,chip}=K3;
const cen=[0,.6,.5];const g=make(cv,{bg:'#1b2126',center:cen,radius:7.4,fog:.013,light:[-.4,1,.5]});if(!g)return null;
const WH='#e9e7e1',DK='#23292e',MT='#aeb7be';
const F=[-1.2,2.75],D=[-2.8,1.45],CM=[.2,1.5],S=[2.2,1.5],BD=[.5,-.2],FI=[-.9,.55];
/* 機身：依外形尺寸圖 1374×1948×1445 mm，傳送高度 900 mm（1 單位約 113 mm）*/
const GD=-6.7,TP=5.5,st=[B(10.9,.12,14,'#3a434b',[0,.06,-3],.5,.4),B(10.9,5.4,12.6,'#2b3238',[0,-3.1,-3],.6)],shell=[],fs=[],bk=[],Z=(P,w,c,x,rr=.45,m=0)=>node(mesh(ext(P.map(q=>[-q[0],q[1]]),w),c,rr,m),{p:[x,0,0],r:[0,PI/2,0]});
st.push(B(110,.1,110,'#2b3238',[0,GD-.05,0],.8));
for(const k of[-1,1]){shell.push(B(.35,5.7,16.4,WH,[k*6.02,-3.05,-3],.4,0,{b:.1}),B(.35,2.0,16.4,WH,[k*6.02,4.5,-3],.4,0,{b:.1}),B(.35,3.5,9.5,WH,[k*6.02,1.75,-6.4],.4,0,{b:.02}),B(.35,3.5,3.9,WH,[k*6.02,1.75,3.2],.4,0,{b:.02}),B(.35,1.7,3,WH,[k*6.02,2.68,-.2],.4,0,{b:.02}),B(.35,.62,3,WH,[k*6.02,.1,-.2],.4,0,{b:.02}),B(.4,.08,3,'#111418',[k*6.02,1.82,-.2],.6),B(.4,.08,3,'#111418',[k*6.02,.42,-.2],.6),
 B(.36,.03,16.3,'#9b9890',[k*6.025,-.2,-3],.6));fs.push(B(1.35,5.6,.9,WH,[k*5.5,-3,4.75],.4,0,{b:.1}),B(1.35,5.6,.9,WH,[k*5.5,2.66,4.75],.4,0,{b:.1}),B(1.36,.03,.91,'#9b9890',[k*5.5,-.18,4.75],.6));
 for(const z of[3.6,-9.6])shell.push(C(.6,.75,.25,'#121518',[k*5.2,GD,z],.5),C(.2,.2,.7,'#6b757d',[k*5.2,GD+.2,z],.3,.9));
 for(let a=0;a<6;a++)for(let b=0;b<4;b++)fs.push(B(.1,.1,.03,'#4b4a46',[k*5.5+(a-2.5)*.15,2.0-b*.15,5.21],.7,0,{b:.005}));fs.push(C(.13,.13,.08,'#15181b',[k*5.5,2.75,5.18],.4,0,{r:[PI/2,0,0]}));
 st.push(B(.5,2.2,13,'#8d99a3',[k*5.3,1.4,-3.4],.4,.6),B(.16,.1,13,MT,[k*5.2,2.55,-3.4],.2,.95),B(.16,.1,13,MT,[k*5.42,2.55,-3.4],.2,.95))}
fs.push(C(.34,.34,.18,'#15181b',[5.6,-1.0,5.16],.4,0,{r:[PI/2,0,0]}),B(.12,.6,.14,'#2b3238',[5.6,-1.0,5.42],.4,0,{r:[0,0,.7]}),B(.7,.18,.03,'#e2571c',[5.6,-1.65,5.21],.5),B(.8,.42,.05,'#c9ced2',[-5.6,-1.0,5.21],.5));
/* 上蓋後半、背板、後側 */
shell.push(B(11.7,.3,9.4,WH,[0,TP-.15,-3],.4,0,{b:.1}));
/* 兩台料車 */
for(const cx of[-2.4,2.4]){const W=4.35;for(const k of[-1,1]){const x=cx+k*W/2;bk.push(Z([[5.1,-.5],[6.3,-.5],[8.55,-1.3],[8.75,-1.65],[8.0,-2.9],[5.1,-2.3]],.12,'#1c2024',x),Z([[7.5,-5],[7.5,-2.3],[8.0,-2.9],[8.0,-5]],.12,'#1c2024',x),Z([[5.2,-5],[5.2,-2.2],[5.6,-2.2],[5.6,-5]],.12,'#1c2024',x));for(const z of[5.6,7.6])bk.push(C(.24,.24,.16,'#2b3035',[x-k*.25-.08,GD+.25,z],.5,0,{r:[0,0,-PI/2]}),B(.2,.3,.3,MT,[x-k*.25,GD+.52,z],.3,.9))}
 bk.push(B(W,1.35,2.8,'#1a1e22',[cx,-5.45,6.6],.5,0,{b:.05}),B(1.1,.3,.05,'#0a0c0e',[cx,-5.3,8.01],.7),B(.8,.08,.07,'#59636b',[cx,-5.2,8.03],.4,.5),B(W,.1,2.2,'#2b3238',[cx,-1.5,5.3],.5,.3),B(W,.14,.14,MT,[cx,-1.15,6.3],.25,.95),B(W,.14,.14,MT,[cx,-1.95,7.35],.25,.95),B(W,.18,.18,MT,[cx,-2.65,8.1],.25,.95));
 for(let a=0;a<20;a++){const x=cx-W/2+.2+a*(W-.4)/19;bk.push(B(.03,.03,2.4,MT,[x,-1.9,7.2],.25,.95,{r:[.7,0,0],b:.005}))}for(let a=0;a<11;a++)bk.push(B(.03,1.9,2.1,'#4b545b',[cx-W/2+.2+a*(W-.4)/10,-3.8,6.6],.4,.6,{b:.005}))}
bk.push(...[-2.42,2.42].map(x=>B(4.3,.32,.75,'#4b565f',[x,.28,3.3],.45,.5)),B(.42,3.2,1.6,'#1c2024',[0,-.6,4.6],.5,0,{b:.05}),B(10,.5,1,'#1f2429',[0,-1.05,4.4],.5));
/* 警示燈桿 */
shell.push(C(.07,.07,1.3,MT,[-4.6,TP,1],.3,.9),...[-1.4,4.4].map(x=>C(.14,.14,.5,'#e8e6e0',[x,TP,.6],.4)));
/* 傳送軌：在 x=2.43 分兩段 */
for(const z of[-1.32,.92])for(const[a,b]of[[-5.6,2.4],[2.46,5.9]]){st.push(B(b-a,.32,.16,'#b9c2c9',[(a+b)/2,.86,z],.3,.8),B(b-a,.05,.12,'#15181b',[(a+b)/2,.86,z+(z<0?.14:-.14)],.8));for(let x=a+.6;x<b;x+=1.5)st.push(B(.18,.7,.18,'#6b757d',[x,.4,z],.4,.6))}
/* 送料器列：中間支柱隔成左右兩區 */
/* 料帶：凹槽節距 PT，元件嵌在槽內，頂面與料帶齊平（吸附高度 +0.10）*/
const PT=.17,CH=()=>chip(.14,.07,.08),CY=.066,tpG=bake(grp([B(.037,.095,PT,'#cdbd96',[-.0965,.0525,0],.9,0,{b:0}),B(.017,.095,PT,'#cdbd96',[.0865,.0525,0],.9,0,{b:0}),B(.156,.095,PT-.096,'#cdbd96',[0,.0525,PT/2],.9,0,{b:0}),B(.156,.02,PT,'#8d7d56',[0,.017,0],.95,0,{b:0}),C(.014,.014,.003,'#14181c',[-.097,.0985,PT/2],.9,0,{seg:10})])).g;
const guide=()=>[B(.27,.17,.15,'#1d2125',[0,.035,-.235],.5,0,{b:.02}),B(.25,.014,.62,'#8f979e',[0,.111,.74],.3,.85,{b:.003}),...[-1,1].map(k=>B(.018,.1,1.2,'#9aa3aa',[k*.127-.004,.045,.44],.35,.8,{b:.003}))];
const FS=.75,FD=.32,fb=bake(grp([grp(ZsFeeder(false,.27),{s:[1,FS,FS]}),...guide(),...[-1,0,1,2,3].map(j=>node(tpG,{p:[0,0,j*PT]})),...[0,1,2].map(j=>{const q=CH();q.p=[0,CY,j*PT];return q})])),wt=mesh(box(.14,.07,.12,.012),'#383f46',.45),reel=bake(grp([C(.85,.85,.03,'#3b454d',[-.09,0,0],.4,0,{r:[0,0,-PI/2]}),C(.85,.85,.03,'#3b454d',[.06,0,0],.4,0,{r:[0,0,-PI/2]}),C(.72,.72,.14,'#d8c99c',[-.07,0,0],.8,0,{r:[0,0,-PI/2]}),C(.2,.2,.2,'#111418',[-.1,0,0],.5,0,{r:[0,0,-PI/2]})]));
const tail=()=>[[5.1,.75,6.4,-.75],[6.4,-.75,7.25,-1.9],[7.25,-1.9,7.0,-3.1]].map(([z0,y0,z1,y1])=>B(.17,.02,Math.hypot(z1-z0,y1-y0)+.03,'#d8c99c',[0,(y0+y1)/2,(z0+z1)/2],.8,0,{r:[-Math.atan2(y1-y0,z1-z0),0,0],b:.004}));
for(let k=-9;k<=17;k++){const x=-1.2+k*FD;if(Math.abs(x)<.35)continue;bk.push(node(reel.g,{p:[x,-3.75,6.7]}),grp(tail(),{p:[x,0,0]}));if(k)bk.push(node(fb.g,{p:[x,1,2.75]}))}
/* 後側橫樑與貼裝頭（停著）*/
/* 吸嘴站、相機 */
const nozG=K3.nozSolid(.092,.105).g,SX=[-1.08,-.72,-.36,0,.36,.72];
bk.push(B(2.9,1.1,1.1,'#4b565f',[S[0]-.2,.67,S[1]],.4,.5,{b:.05}),B(2.7,.06,.95,MT,[S[0]-.2,1.24,S[1]],.25,.9));for(const x of SX)for(const z of[-.26,0,.26]){bk.push(C(.1,.1,.012,'#0c0f11',[S[0]+x,1.268,S[1]+z],.9));if(z||(x&&x!==.36))bk.push(node(nozG,{p:[S[0]+x,1.06,S[1]+z]}))}
bk.push(B(1.3,.62,1.1,'#262d33',[CM[0],.43,CM[1]],.45,.2,{b:.06}),B(1,.06,.86,'#11161a',[CM[0],.76,CM[1]],.4),C(.2,.17,.1,'#9aa5ad',[CM[0],.76,CM[1]],.2,.95),C(.15,.15,.02,'#0b2c44',[CM[0],.86,CM[1]],.05,.6));
const sh3=bake(grp(shell),{ns:1}),fsG=bake(grp(fs),{ns:1}).g,bkG=bake(grp(bk)).g;const root=grp([bake(grp(st)),sh3,node(fsG,{ns:1}),node(bkG)]),add=(q,p=root)=>(p.k.push(q),q);
const wallT=canvas(1024,128);{const x=wallT.cv.getContext('2d');x.fillStyle='#e9e7e1';x.fillRect(0,0,1024,128);x.fillStyle='#24303c';x.font='italic 800 92px Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('YRM20',512,68)}
add(node(mesh(plane(2.1,.26)),{p:[-5.5,4.85,5.215],s:[.56,.75,1],tex:wallT}));
/* 後側：同一組外殼、料車、送料器轉 180 度；跟拍時用隔板擋住後半部 */
const rear=add(grp([node(fsG,{ns:1}),node(fb.g,{p:[-1.2,1,2.75]}),node(mesh(plane(2.1,.26)),{p:[-5.5,4.85,5.215],s:[.56,.75,1],tex:wallT})],{p:[0,0,-6],r:[0,PI,0]})),rbk=node(bkG),divi=add(B(10.4,5,.15,'#59636b',[0,2.7,-7.6],.6));rear.k.push(rbk);
/* 動態零件 */
const ring=add(node(mesh(torus(.4,.035,40),'#fff2cc',.4),{p:[CM[0],.8,CM[1]]}));const cone=add(node(mesh(lathe([[.32,0],[.16,1]],{seg:28}),'#ffffff',.9),{a:.2,add:1,ns:1}));
const bin=add(bake(grp([B(1.1,.05,.8,'#59636c',[0,-.42,0]),...[-1,1].flatMap(k=>[B(.05,.9,.8,'#6b767f',[k*.53,0,0],.5),B(1.1,.9,.05,'#6b767f',[0,0,k*.38],.5)]),...[[-.3,.1],[.2,-.1],[.05,.2],[-.1,-.2],[.35,.12]].map(([x,z],k)=>node(wt,{p:[x,-.36,z],r:[.3*k,k,.4]}))])));
const board=add(grp([bake(grp([B(3.2,.06,1.96,'#126339',[0,0,0],.4,0,{b:.01}),...[[-.9,-.5,.5,.5],[.75,-.45,.62,.42],[1.1,.35,.36,.5],[-.35,.62,.4,.26]].map(([x,z,w,d])=>B(w,.12,d,'#1c2024',[x,.09,z],.4)),...Array.from({length:26},(_,k)=>B(.09,.05,.05,k%3?'#d8c9a0':'#3a4149',[-1.4+k*.112,.055,-.86+(k%2)*.12],.5)),...Array.from({length:18},(_,k)=>B(.03,.015,.12,'#e8edf0',[-1.12+(k%9)*.055,.035,k<9?-.79:-.21],.2,.9)),...[-1,1].map(k=>B(.055,.03,.11,'#d5dadd',[k*.064,.035,0],.3,.8))]))]));
const fidO=add(node(mesh(cyl(.075,.075,.012),'#ffe9b0',.25,.8),{p:[FI[0]-BD[0],.03,FI[1]-BD[1]]}),board),fmN=add(chip(.17,.07,.095),board);fmN.p=[0,.083,0];
const fd=add(grp([bake(grp([grp(ZsFeeder(true,.27),{s:[1,FS,FS]}),...guide()]))]));const FP=[F[0],.24,F[1]+.1];fd.p=FP;fd.k[0].p=[0,1-FP[1],-.1];
const fch=[0,1,2,3,4].map(()=>add(CH(),fd)),ftp=[-1,0,1,2,3,4].map(()=>add(node(tpG),fd)),led=add(node(mesh(sph(12,8),'#101010',.3),{p:[0,1-FP[1]+.075,1.94],s:.055}),fd);
const stN=[0,.36].map(x=>add(node(nozG,{p:[S[0]+x,1.06,S[1]]})));
/* XY 軸與貼裝頭 */
const beam=add(grp([bake(grp([B(10.9,.62,.5,'#d3d8db',[0,2.92,-.72],.3,.55,{b:.05}),B(10.4,.1,.08,MT,[0,3.12,-.44],.2,.95),B(10.4,.1,.08,MT,[0,2.72,-.44],.2,.95),B(10.4,.16,.04,'#1f4fb8',[0,2.92,-.46],.3),...[-1,1].map(k=>B(.9,.36,.9,'#343d44',[k*5.2,2.74,-.72],.4,.3)),B(1,.12,.04,'#15181b',[1.6,3,-.45],.5),B(.5,.26,.03,'#f2c230',[2.7,3,-.455],.5),B(.26,.26,.03,'#111418',[3.15,3,-.455],.5),B(10,.06,.4,'#30383f',[0,3.27,-.76],.6)]))]));
const links=Array.from({length:34},()=>add(B(.2,.1,.3,'#15191c',[0,0,-.76],.5),beam));
const tube=(P,rr,c)=>P.slice(1).map((q,i)=>{const a=P[i],dy=q[1]-a[1],dz=q[2]-a[2];return node(mesh(cyl(rr,rr,Math.hypot(dy,dz)+.02,8),c,.35),{p:a,r:[Math.atan2(dz,dy),0,0]})});
const NX=Array.from({length:10},(_,k)=>(k-4)*.24).filter(x=>Math.abs(x)>.01),AX=[...NX,0];
/* 10 軸貼裝頭：上方綠色電路板、電磁閥、線槽、氣管，下方 Z 軸模組，背後電控盒 */
const headBody=()=>grp([B(2.75,.7,.16,'#8b8580',[.12,2.62,-.12],.4,.5),B(2.6,2.1,.2,'#a9a49d',[.12,3.95,-.34],.4,.6),B(1.05,.62,.5,'#4a423e',[-.52,2.55,.16],.4,.25,{b:.03}),B(1.05,.62,.5,'#4a423e',[.76,2.55,.16],.4,.25,{b:.03}),B(.16,.6,.4,'#c9cdd2',[.12,2.55,.16],.3,.8),B(2.6,.1,.6,'#c4c1bb',[.12,2.92,.14],.35,.7),B(2.7,.06,.5,'#5d5650',[.12,2.22,.08],.4,.4),
 ...AX.flatMap(x=>[C(.04,.04,.5,MT,[x,1.98,0],.2,.95),C(.075,.075,.2,'#d5dadd',[x,2.97,.12],.25,.9),B(.2,.34,.34,'#22262b',[x,4.18,.02],.45),B(.2,.26,.3,'#3a3f52',[x,4.5,0],.5),B(.07,.16,.1,'#d873c0',[x,4.7,.16],.5),...tube([[x,3.14,.12],[x,3.05,.42],[x,3.14,.62],[x,3.5,.68],[x,3.86,.5],[x,4.02,.2]],.032,'#8fd0c6')]),
 B(2.6,.22,.1,'#9b9298',[.12,3.98,.26],.4,.4),B(2.7,.34,.06,'#cfcac3',[.12,3.62,.78],.35,.6),...[-1,1].map(k=>B(.06,.34,.9,'#cfcac3',[.12+k*1.35,3.62,.36],.35,.6)),B(2.6,.09,.2,'#3f9a48',[.12,4.8,.2],.45),B(2.3,.07,.07,'#c9ccce',[.12,5.05,.1],.25,.9),
 B(1.9,1.1,.95,'#c9c6c0',[.12,4.45,-1.5],.35,.6),...Array.from({length:21},(_,k)=>B(.09,.28,.02,'#2b2f33',[-.68+(k%7)*.27,4.1+(k/7|0)*.35,-1.02],.7,0,{b:.004})),...Array.from({length:12},(_,k)=>B(.02,.28,.08,'#2b2f33',[1.08,4.1+(k/4|0)*.35,-1.8+(k%4)*.2],.7,0,{b:.004})),
 B(.5,.45,.75,'#d5d3ce',[1.85,2.45,0],.35,.5),C(.14,.14,.2,'#59636b',[1.85,2.06,0],.2,.9),B(.3,.2,.6,'#5a4a42',[-1.4,2.18,.1],.4,.2),B(.02,.14,.24,'#b9b2e0',[-1.24,2.18,.12],.3)]);
const headG=bake(headBody()).g;{const q=bake(grp([B(10.6,.62,.5,'#d3d8db',[0,2.92,-.72],.3,.55,{b:.05}),B(10.4,.16,.04,'#1f4fb8',[0,2.92,-.46],.3),node(headG,{p:[-1.2,0,0]}),...NX.map(x=>node(nozG,{p:[-1.2+x,1.75,0]}))]));q.p=[0,0,.6];rear.k.push(q)}
const head=add(grp([node(headG),bake(grp(NX.map(x=>node(nozG,{p:[x,1.75,0]}))))]));
const lens=add(node(mesh(cyl(.6,.09,1),'#ffffff',.9),{a:.2,add:1,ns:1}),head);
const vb=[0,1,2,3,4,5].map(k=>add(node(mesh(box(.12,.05,.02,.008),'#ffffff',.4),{p:[.12,2.36+k*.08,.38]}),head));
const sp=add(grp([]),head),rod=add(bake(grp([C(.042,.042,1.3,MT,[0,.36,0],.18,.95),C(.07,.07,.1,'#59646d',[0,.33,0],.4,.7)])),sp),nz=add(node(nozG),sp),dirt=add(node(mesh(sph(10,6),'#7a4c28',.5),{s:[.065,.045,.065]}),sp),hp=add(chip(.17,.07,.095),sp),fall=add(chip(.17,.07,.095));
/* 操作面板、警示燈 */
const pan=add(grp([],{p:[4.95,4.35,5.62],s:1.45}));pan.k.push(bake(grp([B(1.5,1.7,.16,'#262d33',[0,0,0],.4,0,{b:.05}),...['#f4f6f7','#f4f6f7','#f4f6f7','#f2c230','#e0343c','#2fae57'].map((c,k)=>B(.1,.11,.05,c,[-.6+k*.145,-.56,.09],.4)),B(.36,.38,.06,'#f2c230',[.5,-.58,.08],.5)])));
const scT=canvas(512,360),scr=add(node(mesh(plane(1.32,.94)),{p:[0,.24,.085],tex:scT}),pan),es=add(grp([node(mesh(cyl(.11,.11,.12),'#9c150d',.4)),node(mesh(cyl(.17,.15,.07),'#e8251a',.3),{p:[0,.1,0]})],{p:[.5,-.58,.1],r:[PI/2,0,0],s:.8}),pan);
rear.k.push(grp([pan.k[0],node(scr.g,{p:scr.p,tex:scT}),es],{p:pan.p,s:pan.s}),node(ring.g,{p:[CM[0],.8,CM[1]],t:[.1,.09,.06]}),node(bin.g,{p:[D[0],.62,D[1]]}));
const lamp=['#d9281c','#d8a21c','#24b060'].map((c,k)=>add(node(mesh(cyl(.16,.16,.24),c,.3),{p:[-4.6,TP+1.8-k*.25,1]})));
const mark=add(node(mesh(torus(1,.035,48),'#ff3b2e',.4),{ns:1,e:[1.6,.08,.04]}));
/* 前蓋與後門：靠機台中間那側為轉軸，可開可關 */
const HZ=1.7,mkHood=(P,open)=>{const hood=add(grp([bake(grp([B(11.7,.3,3.5,WH,[0,-.15,1.78],.4,0,{b:.1}),B(9.6,.22,.3,'#1b1f23',[0,-.42,3.42],.4),B(9.6,.2,.3,'#1b1f23',[0,-2.15,3.42],.4),...[-1,1].map(k=>B(.3,1.9,.3,'#1b1f23',[k*4.65,-1.3,3.42],.4)),B(9.7,.5,.5,'#1f3fa0',[0,-2.5,3.5],.35,.1,{b:.1}),B(8.6,.16,.3,'#101a3a',[0,-2.52,3.72],.4),B(9.1,.3,.7,'#1f3fa0',[0,-2.85,3.45],.35,.1,{b:.1})]),{ns:1}),node(mesh(box(9.1,1.6,.05,.01),'#0d1418',.08),{p:[0,-1.28,3.45],a:.5,ns:1})],{p:[0,TP,HZ]}),P);
const strut=[-1,1].map(k=>add(node(mesh(cyl(.05,.05,1),'#2b3035',.4,.6),{ns:1}),P));const o={open,want:open,step(to,dt,still){o.open=still?to:o.open+(to-o.open)*(1-Math.exp(-dt/350));const ha=o.open*1.13;hood.r=[-ha,0,0];strut.forEach((q,k)=>{const y0=3.4,z0=4.4,l=2.6,ty=TP+l*Math.sin(ha),tz=HZ+l*Math.cos(ha),dy=ty-y0,dz=tz-z0;q.v=o.open>.3;q.p=[(k?1:-1)*4.95,y0,z0];q.r=[Math.atan2(dz,dy),0,0];q.s=[1,Math.hypot(dy,dz),1]})}};return o};
const HF=mkHood(root,1),HR=mkHood(rear,0);let view=0;const facing=()=>Math.cos(.42+(view?PI:0)+orb.az)<0?1:0;
let key='';const screen=(t,er)=>{const k=t+er;if(k===key)return;key=k;const x=scT.cv.getContext('2d');x.fillStyle=er?'#b3190f':'#1f4f9e';x.fillRect(0,0,512,360);x.fillStyle='rgba(255,255,255,.16)';x.fillRect(0,0,512,56);x.fillStyle='#fff';x.textAlign='left';x.font='600 30px "Microsoft JhengHei",sans-serif';x.fillText(er?'錯誤':'生產中',20,39);x.textAlign='center';x.font=`800 ${er?96:76}px "Microsoft JhengHei",sans-serif`;x.fillText(t,256,226);scT.n++};
const at=(h,sc)=>{if(sc==='mark'&&h===600)return FI;const L=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];if(h<=226)return L(F,D,(h-100)/126);if(h<=320)return L(D,CM,(h-226)/94);
 if(sc==='nozzle'){if(h<=430)return L(CM,S,(h-320)/110);if(h<=448)return[S[0]+(h-430)*.02,S[1]];return L(S,BD,(h-448)/212)}return L(CM,BD,(h-320)/340)};
const orb=orbit(cv);let cam=null,mode='follow';
/* a,b：前後兩步狀態；e：進度；s：內插狀態；c：情境 */
function draw(s,a,b,e,c,dt){const T=c.T,A=at(a.hx,c.sc),Q=at(b.hx,c.sc),j=s.sh&&c.sc==='axis'?Math.sin(T/22)*.04:0,X=A[0]+(Q[0]-A[0])*e+j,Z=A[1]+(Q[1]-A[1])*e;
 head.p=[X,0,Z];beam.p=[0,0,Z];const tl=c.why==='tilt',tip=1.75-(tl&&s.hx<105?Math.min(1,s.hz/65)*.575:s.hz/98*.72);sp.p=[0,tip,0];nz.v=!!s.nz;dirt.v=!!s.dirt&&!!s.nz;
 const x0=-4.6,hX=X-.2,mid=(hX+x0+5.2)/2-1.2;links.forEach((q,k)=>{const n=links.length,L1=Math.max(.3,hX-mid),R=.16,arc=PI*R,L2=n*.2-arc-L1,u=k*.2;let x,y,r=0;if(u<L1){x=hX-u;y=3.68}else if(u<L1+arc){const t=(u-L1)/R;x=mid-Math.sin(t)*R;y=3.52+Math.cos(t)*R;r=t}else{x=mid+(u-L1-arc);y=3.36}q.p=[x,y,-.76];q.r=[0,0,r];q.v=x<5&&x>-5&&u<L1+arc+Math.max(0,L2)});
 hp.v=!!s.p&&!s.py;hp.p=[0,s.pr>45?-.085:-.035,0];hp.r=[0,-s.an*PI/180,s.pr*PI/180];fall.v=!!s.p&&s.py>0;fall.p=[X,tip-.05-s.py/150*1.3,Z];fall.r=[s.py*.03,s.py*.01,s.py*.025];
 const n0=Math.ceil(s.tp-.001),em=c.sc==='empty'&&!c.good;fd.r=[s.ft*PI/180,0,0];const of=c.why==='off'?-.026:0;ftp.forEach((q,k)=>{q.p=[0,1-FP[1],-.1+of+(k-1+n0-s.tp)*PT]});fch.forEach((q,k)=>{const n=n0-1+k,up=tl&&n===n0;q.p=[0,1-FP[1]+(up?.1:CY),-.1+of+(k-1+n0-s.tp)*PT];q.r=[0,0,up?PI/2:0];q.v=n>n0?!em:n===n0?!!s.pk:!!s.lf});led.e=s.com===2||s.ft<-1?[2,.1,.05]:[.1,1.6,.5];
 stN[0].v=!s.nz||!!s.n2;stN[1].v=!s.n2;board.p=[BD[0]+s.bx*.01667,s.sh&&c.sc==='board'?.905+Math.sin(T/40)*.01:.9,BD[1]];fmN.v=!!s.fm;fidO.e=s.ml?[.6,.5,.25]:null;fidO.t=c.sc==='mark'&&!c.good?[.35,.28,.2]:null;
 bin.p=[D[0],.62,D[1]+s.db*.02];ring.e=s.cl?[3,2.5,1.6]:[.1,.09,.06];cone.v=!!s.cl;cone.p=[CM[0],.82,CM[1]];lens.v=!!s.ml;lens.p=[0,.95,0];lens.s=[.5,1.3,.5];if(c.sc==='macs')lens.p[1]=1.05;
 vb.forEach((q,k)=>{const on=s.vac*6>k+.3;q.t=[.12,.14,.16];q.e=on?(s.vac>.5?[.1,.8,1.8]:[1.8,.15,.08]):null});
 const bl=T%700<420||c.still,er=s.al||s.com===5;lamp[0].e=s.al&&bl?[2.6,.1,.05]:null;lamp[2].e=s.al?null:[.05,1.1,.35];screen(er?c.code:'運轉中',er);es.k[1].p=[0,s.big?.05:.1,0];es.k[1].e=s.big&&bl?[1.4,.06,.03]:null;
 /* 上蓋 */
 const all=mode==='all',ca=!cam||c.still||c.snap?(all?.42+(view?PI:0):.5):cam[3],back=Math.cos(ca+orb.az)<0;HF.step(all?HF.want:1,dt,c.still);HR.step(all?HR.want:0,dt,c.still);const open=HF.open;rbk.v=all||back;divi.v=!all;
 {const k=all?Math.cos(ca+orb.az-.42):1;g.light([-.4*k,1,.5*k])}
 g.radius(mode==='all'?15:7.4);cen[1]=all?-1:.6;cen[2]=all?-3:.5;
 /* 鏡頭 */
 let t=[X,1.25,Z],az=.5,el=.5,d=5.4,hot=[X,tip-.02,Z],hr=.34;const V=s.w;
 if(V==='seat'||V==='link'){t=[F[0],.9,4.05];az=.85;el=.42;d=4.7;hot=[F[0],V==='seat'?.95-s.ft*.01:.3,V==='seat'?4.9:2.6];hr=.5}
 else if(V==='door'){t=[D[0]+.5,.9,D[1]];az=-.35;el=.75;d=5;hot=[D[0],1.12,D[1]+s.db*.02];hr=.7}
 else if(V==='belt'){t=[2,.9,-.1];az=-.42;el=.95;d=5.6;hot=[2.43,1.0,.9];hr=.3}
 else if(V==='circ'){if(s.big||s.al){t=[3.7,3.9,4.6];az=.2;el=.12;d=8;hot=[5.6,3.5,5.7];hr=0}else{t=[0,1.2,.5];d=11}}
 else if(V==='data'){t=[4.3,4.1,5];az=.12;el=.1;d=7;hr=0}
 else if(V==='servo'){t=[X*.6,1.9,Z];az=.35;el=.42;d=7.5;hr=0}
 else if(V==='fid')hr=.2;else if(V==='stn'){az=.4;el=.42;d=4.6}
 if(c.sc==='macs'&&V==='fid')hot=[X,1.03,Z];if(c.sc==='mark')hot=[FI[0],.95,FI[1]];
 if(mode==='all'){t=[0,.6,view?-6.6:.6];az=.42+(view?PI:0);el=.2;d=33}else if(s.al&&!['circ','data'].includes(V)){d*=1.25}
 if(cv.clientWidth<520)d*=mode==='all'?1.25:1.08;
 mark.v=!!c.bad&&hr>0;mark.p=hot;mark.s=hr*(1+.12*Math.sin(T/160));
 const w=[...t,az,el,d];if(!cam||c.still||c.snap)cam=w;else{const k=1-Math.exp(-dt/320);cam=cam.map((q,i)=>q+(w[i]-q)*k)}
 g.render(root,{eye:eyeAt(cam,cam[3]+orb.az,cam[4]+orb.el,cam[5]*orb.z),tgt:cam.slice(0,3),fov:.6});
 const L=all&&back?[['後側操作面板',[-4.95,5.75,-11.7]],['後側料車',[2.4,-3,-14.2]],HR.open<.5?['後門（關）',[1,4.2,-11.3]]:['後門（開）',[0,7.6,-11]],...(HR.open<.5?[]:[['後側送料器',[3.2,1.2,-11.6]],['後側貼裝頭',[1.2,4.4,-7.2]]])]:all?open<.5?[['操作面板',[4.95,5.75,5.7]],['料車',[-2.4,-3,8.2]],['前蓋（關）',[-1,4.2,5.3]]]:[['送料器',[-3.2,1.2,5.6]],['貼裝頭',[X,4.4,Z+.6]],['操作面板',[4.95,5.75,5.7]],['料車',[-2.4,-3,8.2]],['前蓋（開）',[0,7.6,5]]]:
  V==='seat'||V==='link'?[['這一支送料器',[F[0],1.5,F[1]+.9]]]:V==='door'?[['廢棄箱',[D[0],1.35,D[1]+.5]]]:V==='belt'?[['軌道接縫',[2.43,1.3,.95]],['基板',board.p.map((q,k)=>k===1?1.15:q)]]:V==='data'?[]:
  [['送料器',[F[0],1.35,F[1]+1.1]],['廢棄箱',[D[0]-.45,1.15,D[1]-.2]],['辨識相機',[CM[0]-.75,.95,CM[1]]],['吸嘴站',[S[0]+.9,1.6,S[1]]],['基板',[1.7,1.15,-.6]]];return L}
return{draw,orb,proj:g.proj,mode(m){mode=m;view=0;orb.reset()},look(){view=facing()?0:1;orb.reset()},hood(){const h=facing()?HR:HF;h.want=h.want?0:1},state:()=>[facing(),(facing()?HR:HF).want],g}}

/* ===== 近看 3D 場景（座標：每 50px 為 1，原點在 (240,250)）===== */
const NEAR3=new Set(['tape','pcb','fly','bin','stn','seat','belt','door']);
function Near3(cv){const{PI,box,lathe,cyl,sph,torus,mesh,node,grp,bake,make,orbit,eyeAt}=E3,{B,C,chip,nozzle,tape,pcb,BLUE,RED}=K3;
const g=make(cv,{bg:'#161b20',center:[0,1.6,0],radius:7.5,light:[-.35,1,.7],fog:.022});if(!g)return null;
const DK='#2b3238',MT='#aeb7be',root=grp([B(40,.1,30,'#232a30',[0,-2.6,-6],.8)]),V={},R='r',Y='y',GR='g';
const N=nozzle(),HP=chip(),TP=tape(),PB=pcb();root.k.push(N.n,HP);const reg=(k,n)=>(root.k.push(n),V[k]=n);
reg('tape',TP.n);reg('pcb',PB.n);
const lines=Array.from({length:14},(_,k)=>node(mesh(box(1.1,.03,.03,.01),'#8d99a3',.6),{a:.5,ns:1}));reg('fly',grp(lines));
/* 廢棄箱 */
const wall=(w,h,d,p,a=1)=>B(w,h,d,'#6b767f',p,.4,.1,{a});const junk=Array.from({length:9},(_,k)=>{const c=chip(1.1,.42,.6);c.p=[-1.6+k%4*1.05,-1.55+(k>4?.42:0),-.7+(k*7%5)*.35];c.r=[.3*Math.sin(k*3),k*1.3,.35*Math.cos(k*2)];return c});
reg('bin',grp([bake(grp([wall(5,.12,3,[0,-1.9,0]),wall(.12,3,3,[-2.5,-.4,0]),wall(.12,3,3,[2.5,-.4,0]),wall(5,3,.12,[0,-.4,-1.5]),B(5.4,.18,.2,MT,[0,1.1,-1.55],.3,.8),...[-1,1].map(k=>B(.2,.18,3.2,MT,[k*2.6,1.1,0],.3,.8)),...junk])),wall(5,2.9,.06,[0,-.45,1.5],.22),B(5.4,.18,.12,MT,[0,1.1,1.55],.3,.8)]));
/* 吸嘴站：剖面 */
const nzI=bake(grp([node(mesh(lathe([[.05,-1.32],[.16,-1.32],[.17,-.96],[.34,0]],{seg:32}),'#ece5d6',.45)),node(mesh(lathe([[.34,0],[.64,0],[.64,.2],[.2,.21]],{seg:32}),'#2a3036',.55)),node(mesh(lathe([[.2,.2],[.2,.52],[0,.52]],{seg:28}),'#c9d0d6',.28,.95))])).g;
const hole=[-2.2,0,2.2],blk=bake(grp([B(16,2.6,1.1,'#4b565f',[0,-.3,-1.2],.45,.4,{b:.03}),...[[-8,-2.64],[-1.76,-.44],[.44,1.76],[2.64,8]].map(([a,b])=>B(b-a,2.6,1.35,'#59646d',[(a+b)/2,-.3,0],.4,.45,{b:.03})),B(16,.5,1.35,'#4b565f',[0,-1.6,0],.5,.4)]));
const nI=[0,1,2,3].map(()=>node(nzI)),deb=grp([node(mesh(sph(14,8),'#7a4c28',.85),{p:[-.35,1.08,.2],s:[.3,.17,.26]}),node(mesh(sph(12,8),'#93613a',.85),{p:[-.12,1.05,.35],s:[.18,.13,.2]})]);
const hold=bake(grp([node(mesh(E3.shell([[.48,-.28],[.48,.5],[.36,.9],[.36,6]],[[.23,-.28],[.23,.55],[.1,.75],[.1,6]],1.25,2*PI-.65),'#c9d0d6',.25,.95))]));reg('stn',grp([blk,...nI,deb,hold]));
/* 送料器安裝座 */
const SB=bake(grp([B(16,1,4,'#59646d',[0,-.14,0],.4,.5),B(16,.05,1.2,MT,[0,.37,0],.25,.9),B(.7,1.1,1.6,'#8d99a3',[3.6,.9,0],.35,.7)]));const FB=grp([bake(grp([grp(ZsFeeder(true,.5),{p:[-.35,1.4,0],r:[0,-PI/2,0],s:[1.35,1,1.42]})]))],{p:[3.2,.37,0]});
SB.k.push(B(2.45,.66,1.15,'#4b565f',[2.2,.69,0],.45,.5,{b:.04}));
const FO=chip(.6,.28,.4),beam=node(mesh(cyl(.05,.05,1,12),'#000000',.4),{r:[0,0,-PI/2],ns:1}),glow=node(mesh(cyl(.14,.14,1,12),'#000000',.4),{r:[0,0,-PI/2],ns:1,a:.2,add:1});reg('seat',grp([SB,FB,FO,beam,glow,...[-1,1].map(k=>bake(grp([B(.45,.6,.6,DK,[k*4.35,2.72,0],.4),B(.14,4,.14,MT,[k*4.5,.8,-.5],.3,.9)])))]));
/* 傳送軌 */
const rail=()=>grp([]),RL=[[-9,-.28],[.2,9]].map(([a,b])=>{const q=grp([bake(grp([B(b-a,1.4,.25,'#8d99a3',[(a+b)/2,-.75,-1.5],.35,.7),B(b-a,.3,.9,'#1b1f23',[(a+b)/2,-.15,-.9],.8,0,{b:.05})]))]);for(let x=a<0?b-.7:a+.7;a<0?x>-6:x<6;x+=a<0?-1.3:1.3)q.k.push(grp([bake(grp([C(.36,.36,.9,MT,[0,-.45,0],.25,.9),B(.5,.1,.04,DK,[0,.47,0],.5,0,{r:[PI/2,0,0]})]))],{p:[x,-.68,-.9],r:[PI/2,0,0]}));return q}),marks=Array.from({length:22},()=>B(.12,.02,.86,'#7f8a93',[0,0,-.9],.6));
const PC=bake(grp([B(14,.26,3.6,'#126339',[7,.13,.4],.4,0,{b:.03}),B(1.1,.3,1,'#1b1f23',[1.6,.4,.3],.45),B(.7,.2,.5,'#1b1f23',[3.4,.36,1.2],.45),B(.7,.2,.5,'#1b1f23',[4.6,.36,-.4],.45),...Array.from({length:10},(_,k)=>B(.18,.12,.12,'#d8c9a0',[.7+k*.4,.32,1.8],.5))]));
const sb=node(mesh(cyl(.05,.05,1,12),'#000000',.4),{ns:1}),sens=bake(grp([B(.6,.5,.6,DK,[-3.4,3.35,0],.4),B(.12,5,.12,MT,[-3.4,1.2,-1.8],.3,.9),B(.12,.12,1.8,MT,[-3.4,3.5,-.9],.3,.9)])),snag=node(mesh(torus(.55,.05,36),'#ff3b2e',.4),{r:[PI/2,0,0],ns:1,e:[1.6,.08,.04]});reg('belt',grp([...RL,...marks,PC,sb,sens,snag]));
/* 廢棄箱定位 */
const DB=bake(grp([wall(4.6,.12,3,[2.3,.2,0]),wall(.12,2.9,3,[0,1.6,0]),wall(.12,2.9,3,[4.6,1.6,0]),wall(4.6,2.9,.12,[2.3,1.6,-1.5]),wall(4.6,2.9,.12,[2.3,1.6,1.5]),B(5,.25,3.4,MT,[2.3,3.1,0],.3,.7),B(1.5,.2,.9,'#d9a441',[-.6,1.9,1.2],.3,.7)])),sl=node(mesh(sph(14,8),'#101010',.3),{p:[-3.5,2.75,1.2],s:.14});
reg('door',grp([DB,bake(grp([B(16,.6,6,'#4b565f',[0,-.2,0],.5,.3),B(1.3,.4,1.2,DK,[-3,2.4,1.2],.4),B(1.3,.4,1.2,DK,[-3,1.4,1.2],.4),B(.4,1.4,1.2,DK,[-3.5,1.9,1.2],.4),B(.3,1.4,.3,MT,[-3.5,.7,1.2],.3,.9)])),sl]));
const orb=orbit(cv);let cam=null,last='';const G0=[.04,1.5,.35],R0=[2.4,.12,.06];
function draw(v,s,why,c,dt){const T=c.T;for(const k in V)V[k].v=k===v;let L=[],nv=false,hv=false,t=[0,1.75,0],az=.32,el=.3,d=9.6;const tip=(x,y)=>{N.n.p=[x,y,0];nv=true},held=(x,y,r,an=0)=>{HP.p=[x,y,0];HP.r=[0,an,r];hv=true},up=(x,y)=>[x,y,.5];
 if(v==='tape'){const x=-(s.hx-100)*.024,y=Math.max((250-(206-(88-s.hz)))/50,why==='tilt'?1.64:0),sh=why==='off'?-.42:why==='edge'?-.2:0,em=c.sc==='empty'&&!c.good;TP.set(s.tp,sh,(n,n0)=>n>n0?!em:n===n0?s.pk:s.lf,why==='cover',why==='tilt');tip(x,y);
  const bad=['off','crack','high','cover'].includes(why);const lk=s.vac>.04&&why!=='clog'&&!s.p&&(bad||em)?(why==='off'||why==='crack'?1:2):0;N.set(s.vac,why,T,lk);if(s.p)held(x+(why==='edge'?-.2:0),y-(s.pr>45?.64:.27),s.pr*PI/180,PI/2);t=[.25,1.8,-.1];az=.4;el=.42;d=9.4;
  L.push(why==='cover'?['蓋帶仍蓋著',[-2.2,1,1.3],R]:['上蓋帶',[4.6,2.7,0]],['料帶',[-2.6,.9,1.5]],['定位孔',[1.5,.9,-2.5]]);if(why==='off'&&s.tp>.9)L.push(['元件偏了',[-.5,.87,1.35],R]);if(why==='clog'&&y<3)L.push(['通道內有異物',[x+1.5,y+1.05,.3],R]);if(why==='crack')L.push(['缺角漏氣',[x+1.4,y+.55,.3],R]);if(why==='high'&&s.hz>50)L.push(['沒有碰到元件',[-1.9,1.3,.6],R]);if(em&&s.tp>.9)L.push(['料袋是空的',[0,.87,1.7],R]);if(why==='tilt'&&s.pk&&s.tp>.9)L.push(['元件立起來了',[-1.7,1.5,.4],R])}
 if(v==='pcb'){const x=(s.hx-660)*.024,y=(250-(196-(98-s.hz)*1.1))/50-.09;PB.set(s.fm||s.hz>95,why==='dry');tip(x,y);N.set(s.vac,why,T,0);if(s.fm)held(0,.72,0);else if(s.p)held(x,y-.27,0);
  L.push(['基板',[-2.6,-.1,2.2]],[why==='dry'?'錫膏太乾':'錫膏',[1.6,.5,.4],why==='dry'?R:'']);if(why==='high'&&s.hz>70)L.push(['沒有碰到錫膏',[-1.9,.85,.5],R]);if(why==='stick')L.push(['黏性髒污',[x+1.4,y+.2,.3],R])}
 if(v==='fly'){const y=2.1,k=why==='edge'?.36:0,f=s.py/50;lines.forEach((q,n)=>{const u=((n*1.37-T*.006)%12+12)%12;q.p=[u-6,.2+(n*1.7%5),-1.5-(n%3)]});tip(0,y);N.set(s.vac,why==='crack'?why:'',T,s.vac>.04?(why==='crack'?1:-1):0);const tl=s.vac<.7?(.8-s.vac)*(why==='edge'?26:10):0;if(s.p&&s.py<149){held(k-f*.35,y-.27-f*1.5,-(tl+s.py)*PI/180);HP.r[0]=s.py*.01}
  L.push([s.py>1?'吸嘴已經空了':why==='crack'?'缺角漏氣':'偏心，封口不穩',[why==='crack'||s.py>1?1.6:-1.7,y+.4,.3],R])}
 if(v==='bin'){const y=2.75,f=s.py/150;tip(0,y);N.set(s.vac,'',T,0);if(s.p&&f<.99){held(-f*.3,y-(s.pr>45?.64:.27)-f*3.6,s.pr*PI/180+f*1.4)}L.push(['廢棄箱',[2.9,.2,1.4]]);t=[0,.7,0];el=.42;d=11}
 if(v==='stn'){const db=why==='debris',x=(s.hx-430)*.122,Yy=1.04+(88-s.hz)*.026+(s.nz&&!s.n2&&db&&s.hz>60?.3:0);nI[0].p=[-2.2,1.04,0];nI[1].v=!s.nz||!!s.n2;nI[1].p=[0,1.04+(db?.2:0),0];nI[1].r=[0,0,db?.16:0];nI[2].v=!s.n2;nI[2].p=[2.2,1.04,0];nI[3].v=!!s.nz;nI[3].p=[x,Yy,0];deb.v=db;hold.p=[x,Yy,0];
  L.push(['站孔剖面',[-1.1,-.4,.8]]);if(db)L.push(['異物',[-1.3,1.5,.4],R]);if(why==='stay'&&c.i>2)L.push(['吸嘴還在軸上',[x+1.7,Yy+.1,.4],R]);t=[0,1.3,0];el=.38;d=10}
 if(v==='seat'){const cut=s.ft<-6;FB.r=[0,0,s.ft*PI/180];FO.v=!!s.fo;FO.p=[-2.3,.52,0];FO.s=s.ft<-1?1:.5;if(s.ft>=-1)FO.p[1]=.42;const x1=cut?-1.75:4.1;for(const q of[beam,glow]){q.p=[-4.1,2.72,0];q.s=[1,x1+4.1,1];q.e=cut?R0:G0}
  L.push([cut?'光束被擋住':'檢查光束暢通',[.6,3.3,0],cut?R:GR],['送料器',[1.2,1.05,.7]]);if(s.fo)L.push(['異物',[-2.3,.05,.9],Y]);t=[0,1.6,0];az=.28;el=.22;d=10.5}
 if(v==='belt'){const gd=c.good,h=gd?0:.18,X=(s.bx-224)*.032+(s.sh?Math.sin(T/40)*.05:0),mv=s.al||(gd&&s.bx<1)?0:T/500,det=X<-3.4;RL[0].p=[0,1.2+h,0];RL[1].p=[0,1.2,0];RL.forEach(q=>q.k.slice(1).forEach(r=>r.r=[PI/2,mv*3,0]));marks.forEach((m,k)=>{const x=((k*.6-mv)%13.2+13.2)%13.2-6.6;m.p=[x,1.215+(x<-.25?h:0),-.9];m.v=x<-.35||x>.3});PC.p=[X,1.22,0];PC.r=[0,0,!gd&&s.bx<232?.012:0];
  sb.p=[-3.4,det?1.6:1.2+h,0];sb.s=[1,3.1-(det?1.6:1.2+h),1];sb.e=det?G0:[2,1.3,.1];snag.v=!gd&&s.bx<232;snag.p=[0,1.3,1.4];L.push([det?'感測器：有基板':'感測器：沒有基板',[-2.1,3.45,0],det?GR:''],['軌道接縫',[0,.3,.2]]);if(snag.v)L.push(['板邊被頂住',[.1,2.35,.8],R]);t=[0,1.5,0];el=.36;d=10.5}
 if(v==='door'){const x=-1.8+s.db*.05,on=s.db<4;DB.p=[x,0,0];sl.e=on?G0:R0;L.push([on?'感測器：有訊號':'感測器：沒有訊號',[-2.9,3.15,1.2],on?GR:R],['廢棄箱',[x+2.4,1.7,1.7]]);t=[0,1.5,0];el=.34;d=11}
 N.n.v=nv;HP.v=hv;const w=[...t,az,el,d];if(!cam||last!==v||c.still||c.snap)cam=w;else{const k=1-Math.exp(-dt/300);cam=cam.map((q,i)=>q+(w[i]-q)*k)}last=v;
 g.render(root,{eye:eyeAt(cam,cam[3]+orb.az,cam[4]+orb.el,cam[5]*orb.z),tgt:cam.slice(0,3),fov:.55});return L}
return{draw,orb,proj:g.proj}}
