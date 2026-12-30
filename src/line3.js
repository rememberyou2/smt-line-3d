/* ===== SMT 整線 3D：1 單位約 113 mm，板子往 +x 走，正面朝 +z，傳送面 y=.9（和 YRM20 模型同一套座標）===== */
const stub3=()=>({render(){},proj:()=>null,radius(){},light(){}});
function Line3(cv){const{PI,hex,box,lathe,cyl,sph,torus,plane,mesh,node,grp,bake,make,eyeAt}=E3,{B,C,cv:canvas}=K3;
const cen=[0,0,0],g=make(cv,{bg:'#1b2126',center:cen,radius:74,fog:.0034,light:[-.4,1,.5],sms:4096});if(!g)return null;
const WH='#e9e7e1',DK='#23292e',MT='#aeb7be',BL='#1f3fa0',GD=-6.7,Y0=.9,ZC=-.2;
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sm=x=>{x=clamp(x);return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k,mod=(a,n)=>((a%n)+n)%n;
const root=grp([]),add=(q,p=root)=>(p.k.push(q),q);
const FT='"Microsoft JhengHei","Noto Sans TC","PingFang TC",sans-serif';
const sign=(t,w,h,bg,fg='#fff',px=300)=>{const T=canvas(Math.round(px*w/h/2.4)*1,Math.round(px/2.4)),x=T.cv.getContext('2d'),H=T.cv.height;x.fillStyle=bg;x.fillRect(0,0,T.cv.width,H);x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';x.font=`700 ${H*.6}px ${FT}`;x.fillText(t,T.cv.width/2,H*.54);return node(mesh(plane(w,h)),{tex:T})};

/* ---- 站別與排列 ---- */
const ST=[['load',11.8],['print',14.5],['c1',4],['spi',8],['m1',12.4],['c2',4],['m2',12.4],['insp',8.8],['oven',39.2],['cool',6],['aoi',11.1],['unload',17.6]].map(([id,w])=>({id,w}));
{const G=.45,L=ST.reduce((a,s)=>a+s.w+G,-G);let x=-L/2;for(const s of ST){s.x=x+s.w/2;x+=s.w+G}ST.len=L}
const by=Object.fromEntries(ST.map(s=>[s.id,s]));

/* 機身銘牌，編號沿用產線順序。 */
const plateText={
 load:['送板機','SLD-880A'],print:['錫膏印刷機','YRP10'],c1:['接駁台 A','SBC-100A'],
 spi:['錫膏檢查機','YSi-SP  /  SPI'],m1:['貼片機 1','YRM20'],c2:['接駁台 B','SBC-100A'],
 m2:['貼片機 2','YRM20'],insp:['爐前目檢','SWT-100A'],oven:['迴焊爐','TAMURA  TNV Ver. III'],
 cool:['冷卻接駁','SBC-100A'],aoi:['外觀檢查機','YRi-V  /  AOI'],unload:['收板機','SUD-880C']
};
function nameplate(id,x,y,z,w,h,parent=root){
 const [label,model]=plateText[id],number=String(ST.indexOf(by[id])+1).padStart(2,'0');
 const W=800,H=Math.round(W*h/w),T=canvas(W,H),ctx=T.cv.getContext('2d');
 ctx.fillStyle='#102533';ctx.fillRect(0,0,W,H);
 ctx.fillStyle='#61e4cb';ctx.fillRect(0,0,167,H);
 ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.fillStyle='#0c2531';ctx.font='800 108px Arial';ctx.fillText(number,83,H*.52,142);
 ctx.fillStyle='#ffffff';ctx.font='800 '+Math.round(H*.49)+'px '+FT;ctx.fillText(label,482,H*.334,579);
 ctx.fillStyle='#9ae8dd';ctx.font='700 '+Math.round(H*.264)+'px Arial';ctx.fillText(model,482,H*.799,578);
 add(grp([B(w+.09,h+.09,.075,'#a5b8bf',[0,0,.04],.36,.48,{b:.035}),
 node(mesh(plane(w,h)),{p:[0,0,.084],tex:T})],{p:[x,y,z]}),parent);
}

/* ---- 板子行程：每片板走同一條時間曲線，只差一個節拍 TK，所以任何時間點都能直接算出來 ---- */
const TK=10,OV=33,VO=.66,stops=[['load',3.7,4.2],['print',0,7],['spi',0,6],['m1',.5,8],['m2',.5,8],['insp',0,4],['cool',0,3],['aoi',0,6],['unload',-.8,.8]];
const segs=[],A={};{let t=0,x=0;const go=(x1,d,o={})=>{segs.push({t0:t,t1:t+d,x0:x,x1,...o});t+=d;x=x1};
 stops.forEach(([id,o,d],i)=>{const X=by[id].x+o;if(!i)x=X;else if(id==='cool'){const a=by.oven.x-OV/2-1,b=by.oven.x+OV/2+1;go(a,1.5*(a-x)/7,{e:1});A.oven=t;go(b,(b-a)/VO,{id:'oven'});go(X,1.5*(X-x)/7,{e:1})}else go(X,1.5*(X-x)/7,{e:1});A[id]=t;go(X,d,{id})});segs.T=t}
const D=Object.fromEntries(stops.map(s=>[s[0],s[2]]));
function posAt(u){for(const s of segs)if(u<s.t1){const k=(u-s.t0)/(s.t1-s.t0);return{x:mix(s.x0,s.x1,s.e?sm(k):k),id:s.id,s:u-s.t0}}return null}
/* 某站現在的節拍：s 秒數、n 第幾片 */
const phase=(id,t)=>{const d=t-A[id];return{s:mod(d,TK),n:Math.floor(d/TK)}};

/* ---- 板子 ---- */
const CL=[[-1.15,.45],[-.2,-.05],[.35,.5],[.1,-.7]],IC=[[-.9,-.5,.5,.5],[.75,-.45,.62,.42],[1.1,.35,.36,.5],[-.35,.62,.4,.26]];
const cp=[0,1,2,3,4,5].map(k=>[(k%3-1)*.17,(k>2?.5:-.5)*.2]),pads=[];
for(const[x,z]of CL)for(const[a,b]of cp)for(const k of[-1,1])pads.push([x+a+k*.045,z+b,.035,.06]);
for(const[x,z,w,d]of IC)for(let k=0,n=Math.round(w/.07);k<n;k++)for(const e of[-1,1])pads.push([x-w/2+(k+.5)*w/n,z+e*(d/2+.035),.03,.08]);
const PB=(c,h,r,m)=>bake(grp(pads.map(([x,z,w,d])=>B(w,h,d,c,[x,.03+h/2,z],r,m,{b:.002})))).g;
const G={base:bake(grp([B(3.2,.06,1.96,'#12693c',[0,0,0],.4,0,{b:.008}),...[-.86,.86].flatMap(z=>[-1.48,1.48].map(x=>C(.05,.05,.004,'#d99a3a',[x,.03,z],.3,.9,{seg:14}))),...IC.map(([x,z,w,d])=>B(w*.8,.004,d*.7,'#1d8450',[x,.031,z],.5,0,{b:0})),...[-.25,.15].map(z=>B(2.8,.004,.012,'#2b9a62',[0,.031,z],.5,0,{b:0}))])).g,
 gold:PB('#d99a3a',.004,.3,.9),paste:PB('#8d959b',.022,.85,.1),sold:PB('#eef2f4',.02,.12,.95),
 A:CL.map(([x,z])=>bake(grp(cp.flatMap(([a,b],k)=>[B(.075,.05,.06,k%2?'#2f353b':'#c9b78c',[x+a,.06,z+b],.5,0,{b:.006}),...[-1,1].map(e=>B(.022,.052,.062,'#e4e8ea',[x+a+e*.045,.06,z+b],.25,.9,{b:.004}))]))).g),
 I:IC.map(([x,z,w,d])=>bake(grp([B(w,.11,d,'#1c2024',[x,.09,z],.42,0,{b:.012}),C(.025,.025,.004,'#7d868d',[x-w/2+.07,.145,z-d/2+.07],.5,0,{seg:12})])).g)};
const mkBoard=()=>{const q=grp([node(G.base),node(G.gold),node(G.paste),node(G.sold),...G.A.map(m=>node(m)),...G.I.map(m=>node(m))]);
 q.look=(pr,a,i,so)=>{q.k[1].v=!pr;q.k[2].v=pr&&!so;q.k[3].v=so;for(let k=0;k<4;k++){q.k[4+k].v=a>k;q.k[8+k].v=i>k}};return q};
const BO=Array.from({length:Math.ceil(segs.T/TK)+2},()=>add(mkBoard()));

/* ---- 共用：軌道、機櫃 ---- */
const rails=(a,b)=>[-1.12,.72].flatMap((z,i)=>[B(b-a,.32,.16,'#b9c2c9',[(a+b)/2,.86,z+(i?.2:-.2)],.3,.8),B(b-a,.05,.12,'#15181b',[(a+b)/2,.86,z+(i?.06:-.06)],.8)]);
const lamps=(x,z,y=5.7)=>grp([C(.07,.07,1.1,MT,[x,y,z],.3,.9),...['#24b060','#d8a21c','#d9281c'].map((c,k)=>node(mesh(cyl(.17,.17,.26),c,.3),{p:[x,y+1.1+k*.27,z]}))]);
const title=(x,t,c='#1f4f9e')=>{x.fillStyle=c;x.fillRect(0,0,384,58);x.fillStyle='#fff';x.font=`700 34px ${FT}`;x.textAlign='left';x.textBaseline='middle';x.fillText(t,16,31)};
const M={};

const NS=12,PT=.27;

/* ---- YAMAHA 三台：外形依型錄尺寸圖（橫向 113 mm、直向 118 mm 為 1 單位，與 YRM20 模型一致）---- */
const DG='#3d3f45',CK='#26272c',tex3=(w,h)=>{const T=canvas(384,300);return{T,n:node(mesh(plane(w,h)),{tex:T})}};
const model=(t,w,h,bg)=>{const T=canvas(512,Math.round(512*h/w)),x=T.cv.getContext('2d'),H=T.cv.height;x.fillStyle=bg;x.fillRect(0,0,512,H);x.fillStyle='#5b5f66';x.font=`italic 800 ${H*.74}px Arial,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(t,256,H*.54);return node(mesh(plane(w,h)),{tex:T})};
const knob=(x,y,z,r=.36)=>[B(r*2.6,r*2.6,.05,'#d3d5d6',[x,y,z],.4,.2),C(r,r,.2,'#111417',[x,y,z],.4,0,{r:[PI/2,0,0]}),B(r*.35,r*1.8,.14,'#30353a',[x,y,z+.24],.4,0,{r:[0,0,.6]})],stick=(x,y,z,w=.62)=>[B(w,.13,.03,'#e8701c',[x,y+.12,z],.5,0,{b:0}),B(w,.24,.03,'#f4f4f0',[x,y-.07,z],.5,0,{b:0})],estop=(x,y,z)=>[B(.5,.5,.1,'#f2c230',[x,y,z],.5),C(.17,.17,.22,'#e8251a',[x,y,z+.04],.3,0,{r:[PI/2,0,0]})];
const foot=(x,z)=>[C(.62,.72,.2,'#15181b',[x,GD,z],.5),C(.3,.3,.55,'#23272b',[x,GD+.18,z],.5)];
const pole=(x,z,y)=>{const q=grp([C(.05,.05,.3,MT,[x,y,z],.3,.9),C(.19,.19,.75,'#ecebe6',[x,y+.25,z],.4),...['#24b060','#e8872a','#d9281c'].map((c,k)=>node(mesh(cyl(.19,.19,.36),c,.3),{p:[x,y+1+k*.37,z]}))]);return q};
const face=(n,T,lp)=>({n,key:'',lamp:v=>{lp.k[2].e=v?[.05,1.3,.4]:null;lp.k[3].e=v?null:[1.3,.75,.05]},scr(k,f){if(k===this.key)return;this.key=k;const x=T.cv.getContext('2d');x.fillStyle='#12324f';x.fillRect(0,0,384,300);f(x);T.n++}});
/* YRP10 與 YRi-V 同一家族：白立柱、深灰門板、可上掀的前蓋、藍色把手 */
function family(s,o){const{bw,zb,top,lip,seam,name,inner,glass}=o,zf=5.2,h=bw/2,cw=bw*.18,W=bw-2*cw,D=zf-zb,zc=(zf+zb)/2,H=top+6.1,hz=1.4,n=add(grp([],{p:[s.x,0,0]}));
 const st=[B(bw,5.5,D-.5,WH,[0,-3.35,zc-.25],.4,0,{b:.1}),B(bw-.5,.25,D-1,'#2f373e',[0,-.5,zc-.3],.6,.2),...rails(-s.w/2-.23,s.w/2+.23),B(W,lip+6-.04,.5,DG,[0,(lip-6)/2,zf-.32],.5,.1,{b:.04}),B(W,.05,.06,'#1c1d21',[0,seam,zf-.07],.6,0,{b:0}),B(.04,lip+5.8,.06,'#1c1d21',[W/2-.35,(lip-6)/2,zf-.08],.6,0,{b:0})];
 for(const k of[-1,1])for(const z of[zf-1.6,zb+1.6])st.push(...foot(k*(h-1.3),z));
 const sh=[B(bw,top+.6,.3,WH,[0,(top-.6)/2,zb+.15],.4),B(bw,.3,hz-zb,WH,[0,top-.15,(hz+zb)/2],.4,0,{b:.1})];
 for(const k of[-1,1]){const x=k*(h-.15);sh.push(B(.3,1.1,D-.3,WH,[x,-.1,zc],.4,0,{b:.02}),B(.3,top-2.1,D-.3,WH,[x,(top+2.1)/2,zc],.4,0,{b:.05}),B(.3,1.7,zf-1.8,WH,[x,1.28,(zf+1.5)/2],.4,0,{b:.01}),B(.3,1.7,-2-zb,WH,[x,1.28,(zb-2)/2],.4,0,{b:.01}),
  B(cw,seam+6.05,1.1,WH,[k*(h-cw/2),(seam-6.1)/2,zf-.55],.4,0,{b:.12}),B(cw,top-seam-.05,1.1,WH,[k*(h-cw/2),(top+seam)/2,zf-.55],.4,0,{b:.12}))}
 add(bake(grp([...st,...o.deco({h,cw,zf,W})])),n);add(bake(grp(sh),{ns:1}),n);inner.forEach(q=>add(q,n));
 const hh=top-lip,hood=add(grp([bake(grp([B(W,.32,zf-hz,CK,[0,-.16,(zf-hz)/2],.4,0,{b:.12}),B(W,.75,.4,CK,[0,-.5,zf-hz-.2],.4,0,{b:.14}),B(W,.3,.3,CK,[0,-hh+1.05,zf-hz-.2],.4),...[-1,1].map(k=>B(.4,hh-1,.4,CK,[k*(W/2-.2),-hh/2+.25,zf-hz-.2],.4,0,{b:.1})),B(W,.62,.62,BL,[0,-hh+.62,zf-hz-.02],.32,.15,{b:.16}),B(W-1.6,.34,.5,'#16307e',[0,-hh+.22,zf-hz+.02],.35,.1,{b:.1}),B(W,.7,.14,CK,[0,-hh+.15,zf-hz-.06],.5,0,{b:.02})]),{ns:1}),node(mesh(box(W-.7,hh-1.5,.05,.01),'#07090b',.06),{p:[0,-hh/2+.15,zf-hz-.12],a:glass,ns:1})],{p:[0,top,hz]}),n);
 const nm=add(model(name,cw*.72,cw*.72*.24,'#dcdbd6'),n);nm.p=[-h+cw/2,top-.75,zf+.012];const lp=add(pole(-h+bw*.3,1,top-.05),n);
 return{n,h,cw,zf,W,lp,open:v=>{hood.r=[-1.12*v,0,0]}}}

/* YRP10：機身寬 1258、含兩側輸送帶 1640、深 1840、高 1525 mm */
{const s=by.print,fr=[-1,1].flatMap(k=>[B(6.6,.28,.4,'#c3cbd1',[0,1.62,ZC+k*2.9],.3,.8),B(.4,.28,5.8,'#c3cbd1',[k*3.1,1.62,ZC],.3,.8),B(.3,.3,9.6,'#59646d',[k*3.7,1.6,-1.1],.4,.5),B(.3,1.9,.4,'#59646d',[k*3.7,.6,3.2],.4,.5),B(.3,.34,12,MT,[k*4.3,4.1,-3.2],.25,.9),B(.5,4.4,.6,'#6b757d',[k*4.3,1.8,-7],.4,.5)]);
 const holes=pads.map(([x,z,w,d])=>B(w,.004,d,'#22282d',[x,1.587,ZC+z],.8,0,{b:0})),sten=bake(grp([...fr,B(5.8,.02,5.4,'#dfe4e7',[0,1.575,ZC],.16,.95,{b:0}),...holes]));
 const tab=grp([bake(grp([B(3.1,.18,1.35,'#59646d',[0,-.42,0],.35,.7),B(1,3,.8,'#30383f',[0,-1.9,0],.4,.5),...Array.from({length:24},(_,k)=>C(.035,.035,.5,'#d5dadd',[-1.32+k%8*.377,-.35,-.5+(k>>3)*.5],.2,.95,{seg:8}))]))]);
 /* 3S 頭：一支刮刀，依行進方向擺動改變攻角 */
 const blade=bake(grp([B(4,.75,.06,'#dfe4e7',[0,-.55,0],.15,.95),B(4.2,.36,.34,'#aeb7be',[0,-.15,0],.3,.8),...[-1,1].map(k=>B(.12,.75,.5,'#8d99a3',[k*2.1,-.45,0],.3,.8))]));
 const roll=node(mesh(cyl(.14,.14,3.2,16),'#8d959b',.8,.1),{r:[0,0,-PI/2]}),sq=grp([bake(grp([B(9,.8,.8,'#d3d8db',[0,4.4,0],.3,.5),B(9,.12,.05,BL,[0,4.4,.42],.3),B(1.7,1.6,1.1,'#c9ccce',[0,3.7,.1],.35,.3,{b:.08}),B(.9,.5,1.2,'#30383f',[0,3.05,.1],.4,.4),C(.24,.24,1.15,'#7fb7d8',[1.75,3.2,.5],.2,.1),C(.26,.26,.16,'#2b3238',[1.75,4.3,.5],.4),C(.09,.05,.4,'#d5dadd',[1.75,2.82,.5],.3,.8),B(.7,.35,.5,'#30383f',[1.75,4.05,.3],.4,.3)])),grp([blade],{p:[0,2.9,0]})]);
 const S=tex3(2.06,1.5),c=family(s,{bw:11.1,zb:-11.1,top:6.2,lip:1.2,seam:-1.2,name:'YRP10',glass:.38,inner:[sten,tab,sq,roll],deco:({h,cw,zf})=>[
  /* 兩側輸送帶罩 */
  ...[-1,1].flatMap(k=>{const w=s.w/2-h,x=k*(h+w/2);return[B(w,3.3,.14,WH,[x,.45,2.7],.4,0,{b:.04}),B(w,3.3,.14,WH,[x,.45,-3.3],.4,0,{b:.04}),B(w,.14,6.1,WH,[x,2.1,-.3],.4,0,{b:.04}),B(w,.14,6.1,WH,[x,-1.2,-.3],.4,0,{b:.04}),B(w-.5,.7,.04,'#2b3035',[x+k*.1,1.25,2.79],.3,.1)]}),
  /* 左柱：清潔液與瓶子的小窗；右柱：旋鈕、警示貼 */
  B(.95,2.9,.05,'#8b9096',[-h+cw/2+.05,.2,zf+.005],.5,.1),B(.78,2.7,.05,'#c9ccce',[-h+cw/2+.05,.2,zf+.02],.4),C(.2,.2,.95,'#f3f3ee',[-h+cw/2-.08,-.35,zf+.12],.35),C(.07,.07,.25,'#f3f3ee',[-h+cw/2-.08,.6,zf+.12],.35),...stick(-h+cw/2+.05,-.75,zf+.33,.55),B(.8,.4,.04,'#24282c',[-h+cw/2+.05,2.6,zf+.02],.4),...stick(-h+cw/2+.05,1.8,zf+.02),
  ...knob(h-cw/2+.1,-.35,zf+.02,.34),...stick(h-cw/2+.1,-.98,zf+.02),...stick(h-cw/2+.1,-1.75,zf+.02),...stick(-h+cw+.75,.5,zf-.05,.66),...[0,1].map(k=>B(.12,.24,.04,'#30353a',[h-cw/2-.55+k*.28,-.1,zf+.02],.4))]});
 const pan=add(grp([bake(grp([B(2.5,2.55,.3,'#2a2c31',[0,0,0],.4,0,{b:.08}),...['#f4f6f7','#4da3ff','#f2c230','#e0343c','#2fae57'].map((q,k)=>B(.18,.17,.06,q,[-.95+k*.27,-.98,.15],.4)),...estop(.88,-.95,.14)])),S.n],{p:[c.h-c.cw/2+.35,4.35,c.zf+.35]}),c.n);S.n.p=[0,.3,.16];add(B(.4,.4,.5,DK,[c.h-c.cw/2,4.35,c.zf+.1]),c.n);
 const f=face(c.n,S.T,c.lp);M.print={hood:c.open,step(q,busy){const lift=busy?sm(q.s)*(1-sm((q.s-4.6)/1.1)):0,k=sm((q.s-1.3)/2.9),d=mod(q.n,2)?1:-1,z=busy||q.s<8?mix(-1.75,1.75,k)*d:1.75*d;
  tab.p=[0,.72+lift*.62,ZC];sq.p=[0,0,ZC+z];const on=busy?sm((q.s-1)/.3)*(1-sm((q.s-4.3)/.3)):0,sw=sq.k[1];sw.p[1]=mix(2.95,2.44,on);sw.r=[d*.5,0,0];roll.p=[0-1.6,1.71,ZC+z-d*.135];
  f.lamp(busy);const t=!busy?'等板':q.s<1.2?'頂板對位':q.s<4.4?'刮刀印刷':q.s<5.8?'脫模':'出板';f.scr(t,x=>{title(x,'YRP10');x.textAlign='center';x.font=`800 62px ${FT}`;x.fillText(t,192,180)});return lift*.62}}}

/* 檢查畫面 */
function shot(id,n,busy,ok,x){title(x,id==='spi'?'YSi-SP':'YRi-V');x.fillStyle='#12693c';x.fillRect(42,76,300,150);const cl=['#3b82f6','#22c55e','#22c55e','#eab308'];for(let k=0;k<n;k++){const X=42+(k>>2&1?3-k%4:k%4)*75,Y=76+(k>>2)*37.5;if(id==='spi')for(let j=0;j<6;j++){x.fillStyle=cl[(k*7+j*3)%4];x.fillRect(X+8+(j%3)*22,Y+6+(j>2?16:0),14,9)}else{x.strokeStyle='#7dffa8';x.lineWidth=3;x.strokeRect(X+8,Y+6,58,25)}}x.fillStyle='#fff';x.textAlign='center';x.font=`700 36px ${FT}`;x.fillText(!busy?'等板':ok?'合格':'掃描中',192,264)}
/* 光學頭：SPI＝中央相機＋兩側斜向投影＋環形光；AOI＝相機＋8 方向投影 */
function optics(id,s,zf,zb,hy){const h=s.w/2,z0=.95,L=zf-zb-1.6,bm=grp([bake(grp([B(s.w-1.3,.7,.7,'#d3d8db',[0,hy,0],.3,.55),B(s.w-1.6,.12,.05,BL,[0,hy,.37],.3)]))]),hd=grp([]),lit=[];
 const cone=(c,a,r0=.75)=>node(mesh(lathe([[r0,0],[.3,1]],{seg:28}),c,.9),{a,add:1,ns:1,p:[0,.95,z0],s:[1,1.3,1]});
 if(id==='spi'){hd.k.push(bake(grp([B(1.2,.8,1,'#30343a',[0,hy+.25,z0],.4,.3,{b:.05}),C(.27,.27,.8,'#15181b',[0,hy-.9,z0],.35,.3),...[-1,1].flatMap(k=>[node(mesh(cyl(.27,.27,1.15),'#1d2024',.3,.3),{p:[k*1.0,2.55,z0],r:[0,0,-k*.62]}),B(1.2,.18,.5,'#8d99a3',[k*.8,hy-.05,z0-.3],.35,.7),B(.16,.7,.4,'#8d99a3',[k*1.32,hy-.35,z0-.3],.35,.7)])])));
  const r=node(mesh(torus(.5,.07,40),'#7cc4ff',.3),{p:[0,2.05,z0]});hd.k.push(r);lit.push([r,[.3,.9,1.8]]);for(const k of[-1,1]){const q=node(mesh(lathe([[.62,0],[.22,1]],{seg:24}),'#8fd0ff',.9),{a:.2,add:1,ns:1,p:[k*.05,.95,z0],r:[0,0,-k*.5],s:[1,1.95,1]});hd.k.push(q);lit.push([q])}}
 else{hd.k.push(bake(grp([B(1.5,1.5,1.2,'#30343a',[0,hy+.35,z0],.4,.3,{b:.08}),C(.5,.62,.7,'#6b7178',[0,hy-1.05,z0],.35,.5),C(.3,.3,.4,'#15181b',[0,hy-1.4,z0],.3,.3),...Array.from({length:8},(_,k)=>{const a=k*PI/4;return grp([B(.34,1.1,.42,'#8d949b',[0,hy-1.35,.86],.35,.5,{b:.1}),B(.28,.6,.34,'#5f666d',[0,hy-2.02,.72],.35,.5,{r:[.45,0,0],b:.08})],{p:[0,0,z0],r:[0,a,0]})})])));
  for(let k=0;k<8;k++){const a=k*PI/4,q=node(mesh(cyl(.1,.1,.05,12),'#cfe6ff',.3),{p:[Math.sin(a)*.6,hy-2.32,z0+Math.cos(a)*.6]});hd.k.push(q);lit.push([q,[1.2,1.7,2.4],k])}const q=cone('#ffffff',.26);hd.k.push(q);lit.push([q])}
 bm.k.push(hd);const rl=bake(grp([-1,1].flatMap(k=>[B(.4,.35,L,MT,[k*(h-.8),hy-.5,(zf+zb)/2],.25,.9),...[zb+1.5,zf-1.6].map(z=>B(.4,hy-.7,.5,'#59646d',[k*(h-.8),(hy-1.3)/2,z],.4,.5))])));
 return{n:[rl,bm],step(q,busy,f){const a=busy?clamp((q.s-.4)/5):1,r=Math.min(3,Math.floor(a*4)),g0=sm((a*4-r)*1.25),on=busy&&q.s>.35&&q.s<5.5,x=on?mix(-1.1,1.1,r%2?1-g0:g0):-1.1,z=ZC-.7+r*.46;bm.p=[0,0,(on?z:ZC-2)-z0];hd.p=[x,0,0];
  for(const[e,c,k]of lit)if(c)e.e=on&&(k===undefined||Math.floor(q.s*16)%8===k||Math.floor(q.s*16+4)%8===k)?c:null;else e.v=on;f.lamp(busy);const n=on?Math.floor(a*16):busy&&q.s>=5.5?16:0;f.scr(n+'/'+busy,c=>shot(id,n,busy,n===16,c))}}}

/* YSi-SP：904 × 1080 × 1478 mm，灰色機身、右前藍色直條，螢幕所在的上門往右側開 */
{const s=by.spi,w=s.w,h=w/2,zf=4.1,zb=-5.5,D=zf-zb,zc=(zf+zb)/2,top=5.8,GY='#aeb3b7',lf=1.95,n=add(grp([],{p:[s.x,0,0]})),op=optics('spi',s,zf-.4,zb,4.1);
 const st=[B(w,5.5,D-.3,'#c6c9ca',[0,-3.35,zc-.15],.45,0,{b:.05}),B(w-.5,.25,D-1,'#2f373e',[0,-.5,zc],.6,.2),...rails(-h-.23,h+.23),B(w-.62,6.1,.3,GY,[-.27,-3,zf-.1],.45,.1,{b:.04}),B(w-.7,.09,.34,'#e9f4f4',[-.27,.12,zf-.08],.3),B(.26,12,.42,'#2b3c94',[h-.36,-.1,zf-.18],.35,.1,{b:.04}),B(.22,12,.5,'#c6c9ca',[h-.11,-.1,zf-.25],.45,0,{b:.08}),B(1.05,1.05,.06,'#24282c',[-h+1.35,-1.55,zf+.06],.4),...knob(-h+1.35,-1.6,zf+.08,.3).slice(1),
  B(lf,5.5,.3,GY,[-h+lf/2+.02,3.02,zf-.1],.45,.1,{b:.04}),B(lf,.04,.32,'#8b9096',[-h+lf/2,5,zf-.1],.6,0,{b:0}),C(.27,.27,.06,'#d8b43a',[-h+.5,5.36,zf+.04],.4,0,{r:[PI/2,0,0]}),C(.19,.19,.22,'#e8251a',[-h+.5,5.36,zf+.06],.3,0,{r:[PI/2,0,0]}),B(.62,.8,.03,'#f5f5f0',[-h+.55,.95,zf+.06],.5,0,{b:0}),B(.46,.42,.03,'#f2c230',[-h+.55,1.08,zf+.07],.5,0,{b:0})];
 for(const k of[-1,1])for(const z of[zf-.7,zb+.6])st.push(C(.28,.3,.14,MT,[k*(h-.5),GD,z],.3,.8),C(.09,.09,.6,MT,[k*(h-.5),GD+.1,z],.25,.9));
 const sh=[B(w,.28,D,'#c6c9ca',[0,top-.14,zc],.45,0,{b:.08}),B(w,6.2,.25,'#c6c9ca',[0,2.6,zb+.12],.45)];for(const k of[-1,1]){const x=k*(h-.13);sh.push(B(.26,1.1,D-.2,'#c6c9ca',[x,-.1,zc-.1],.45,0,{b:.02}),B(.26,top-1.9,D-.2,'#c6c9ca',[x,(top+1.9)/2,zc-.1],.45,0,{b:.02}),B(.26,1.5,zf-1.7,'#c6c9ca',[x,1.18,(zf+1.5)/2-.1],.45,0,{b:.01}),B(.26,1.5,-2-zb,'#c6c9ca',[x,1.18,(zb-2)/2],.45,0,{b:.01}))}
 add(bake(grp(st)),n);add(bake(grp(sh),{ns:1}),n);op.n.forEach(q=>add(q,n));
 const dw=w-lf-.55,S=tex3(2.75,2.1),dr=add(grp([bake(grp([B(dw,5.5,.28,GY,[-dw/2,3.02,-.1],.45,.1,{b:.04}),B(dw,3.4,.75,'#b8bdc0',[-dw/2,3.95,.3],.45,.1,{b:.16}),B(3.2,2.55,.14,'#2a2c31',[-dw/2-.1,4.15,.69],.4,0,{b:.06})]),{ns:1}),S.n],{p:[h-.5,0,zf]}),n);S.n.p=[-dw/2-.1,4.15,.77];const nm=add(model('YSi-SP',1.1,.26,'#c4c8ca'),dr);nm.p=[-.62,2.62,.69];
 const f=face(n,S.T,add(pole(-h+w*.25,.5,top-.05),n));M.spi={hood:v=>{dr.r=[0,1.45*v,0]},step:(q,b)=>op.step(q,b,f)}}

/* YRi-V：1252 × 1497 × 1614 mm，黑色前蓋、可轉開 90 度的大螢幕、鍵盤架 */
{const s=by.aoi,op=optics('aoi',s,4.6,-8,4.7),S=tex3(4.2,2.7),c=family(s,{bw:s.w,zb:-8,top:7,lip:1.6,seam:-1.9,name:'YRi-V',glass:.8,inner:op.n,deco:({h,cw,zf})=>[
  ...[-1,1].flatMap(k=>Array.from({length:20},(_,i)=>B(.15,.13,.03,'#4b4a46',[k*(h-cw/2)+(i%5-2)*.22,3.6-(i/5|0)*.2,zf+.01],.7,0,{b:.004}))),B(1.25,1.5,.03,'#dfddd6',[-h+cw/2,2,zf+.01],.45),B(.42,.32,.05,'#24282c',[-h+cw/2-.3,-1.2,zf+.02],.4),
  B(.3,.36,.05,'#d3d5d6',[h-cw/2-.4,2.55,zf+.02],.4),...estop(h-cw/2+.35,2.55,zf+.04),...knob(h-cw/2+.2,-1.05,zf+.02,.34),...stick(h-cw/2+.2,-1.65,zf+.02),...stick(h-cw/2+.2,-2.3,zf+.02),...stick(h-cw-.55,-2.3,zf-.05),
  B(2.9,.12,1.1,'#efeee9',[h-cw/2-.75,1.05,zf+.95],.4,0,{b:.04}),B(2.1,.07,.65,'#d9dadb',[h-cw/2-1,1.14,zf+.95],.5,0,{b:.02}),...Array.from({length:4},(_,r)=>B(1.95,.03,.1,'#8b9096',[h-cw/2-1,1.18,zf+.74+r*.14],.6,0,{b:.004})),C(.17,.13,.12,'#f4f4f0',[h-cw/2+.42,1.1,zf+.95],.35),B(.2,.7,.2,MT,[h-cw/2+.1,.7,zf+.12],.3,.8)]});
 const mon=add(grp([bake(grp([B(4.5,3,.28,'#141518',[-2.25,0,0],.35,0,{b:.07}),B(.5,.5,.5,DK,[-.2,0,-.25],.4,.3)])),S.n],{p:[c.h+.15,5.45,c.zf+.6]}),c.n);S.n.p=[-2.25,.06,.15];
 const f=face(c.n,S.T,c.lp);M.aoi={hood(v){c.open(v);mon.r=[0,1.2*v,0]},step:(q,b)=>op.step(q,b,f)}}

/* ---- 昇士達 SLD-880A 送板機／SUD-880C 收板機：升降料架在直立機身內，旁邊上下兩層料架輸送台 ---- */
const GY='#d6d8da',AL='#c6ccd1',brand=(t,w,h,bg,col='#23272b',f='800')=>{const T=canvas(512,Math.round(512*h/w)),x=T.cv.getContext('2d'),H=T.cv.height;x.fillStyle=bg;x.fillRect(0,0,512,H);x.font=`${f} ${H*.78}px Arial,sans-serif`;x.textAlign='left';x.textBaseline='middle';let a=(512-x.measureText(t).width)/2;for(const[i,c]of[...t].entries()){x.fillStyle=t==='SUNSDA'&&!i?'#d0312d':col;x.fillText(c,a,H*.54);a+=x.measureText(c).width}return node(mesh(plane(w,h)),{tex:T})};
const pad=(x,z)=>[C(.36,.28,.22,MT,[x,GD,z],.3,.9),C(.1,.1,.7,MT,[x,GD+.2,z],.25,.9)],caster=(x,z)=>[C(.36,.36,.28,'#17191c',[x-.14,GD+.36,z],.6,0,{r:[0,0,-PI/2]}),B(.4,.5,.3,MT,[x,GD+.85,z],.3,.8)];
function rack(s,name,dir,mx){const c=-dir,h=s.w/2,n=add(grp([],{p:[s.x,0,0]})),zf=2.9,zb=-3.3,LC=7.4,MH=NS*PT+.55,xl=mx-c*2.1,xc=mx+c*2.1,cx=mx+c*(2.2+LC/2),xp=mx+c*7.6;
 const mk=full=>bake(grp([B(3.5,MH,.08,'#30383f',[0,0,-1.14],.5,.2),...[-1.55,0,1.55].map(x=>B(.3,MH,.08,'#30383f',[x,0,1.14],.5,.2)),...[-1,1].map(k=>B(3.6,.14,2.5,BL,[0,k*MH/2,0],.4,.2)),...Array.from({length:NS},(_,j)=>[-1,1].map(k=>B(3.4,.03,.16,'#9aa5ad',[0,(j-(NS-1)/2)*PT-.05,k*1.03],.4,.7,{b:.004}))).flat(),...(full?Array.from({length:NS},(_,j)=>B(3.2,.05,1.96,'#12693c',[0,(j-(NS-1)/2)*PT,0],.4,0,{b:.006})):[])]));
 const st=[B(4.4,.6,6.2,'#97a0ab',[mx,-5.5,ZC],.45,0,{b:.06}),B(4.2,.2,6,DK,[mx,-5.15,ZC],.6),B(4.4,9.8,.2,GY,[mx,-.35,zb+.1],.4),B(4.4,.18,6.2,GY,[mx,4.55,ZC],.4,0,{b:.06}),B(4.4,1.45,.24,GY,[mx,3.85,zf-.12],.4,0,{b:.05}),
  B(.2,5.65,6.2,GY,[xl,-2.4,ZC],.4,0,{b:.03}),B(.2,3.1,6.2,GY,[xl,3.05,ZC],.4,0,{b:.03}),B(.2,1.1,1.65,GY,[xl,.97,2.07],.4,0,{b:.01}),B(.2,1.1,1.5,GY,[xl,.97,-2.55],.4,0,{b:.01}),
  B(.2,9.8,1.1,GY,[xc,-.35,2.35],.4,0,{b:.03}),B(.2,9.8,.8,GY,[xc,-.35,-2.9],.4,0,{b:.03}),B(.2,1.45,6.2,GY,[xc,3.85,ZC],.4,0,{b:.03}),
  B(1.3,9.2,.4,'#4b565f',[mx,-.5,-2.75],.4,.5),...[-.45,.45].map(x=>B(.12,9,.12,MT,[mx+x,-.5,-2.45],.2,.95)),
  B(2.3,.05,1.5,'#2c6f78',[mx+.45,4.66,1.7],.35,0,{b:.01}),...Array.from({length:8},(_,k)=>B(.24,.05,.24,['#f4f6f7','#2fae57','#f2c230','#e0343c'][k%4],[mx-.3+k%4*.48,4.7,1.4+(k>>2)*.55],.4,0,{b:.01})),C(.32,.32,.1,'#f2c230',[mx-1.5,4.63,1.9],.5),C(.24,.28,.3,'#e8251a',[mx-1.5,4.72,1.9],.3),C(.2,.09,.45,MT,[mx-1.5,4.62,.7],.3,.9),C(.06,.06,2.3,MT,[mx-1.5,4.8,.7],.2,.95)];
 for(const k of[-1,1])for(const z of[2.1,-2.6])st.push(...pad(mx+k*1.8,z),...caster(mx+k*1.05,z-.3));
 /* 上下兩層料架輸送台、圓柱立柱 */
 for(const y of[2.2,-4.45]){for(const z of[2.45,-2.85])st.push(B(LC,.75,.28,AL,[cx,y,z],.3,.75,{b:.05}));st.push(B(LC-.1,.12,5.1,'#a4acb3',[cx,y-.2,ZC],.45,.5,{b:.01}),...[-.95,.55].map(z=>B(LC-.2,.12,.22,'#17191c',[cx,y+.16,z],.8,0,{b:.02})),B(.2,.75,5.4,AL,[mx+c*(2.2+LC-.1),y,ZC],.3,.75,{b:.04}))}
 for(const z of[2.75,-3.15])st.push(C(.34,.34,9,AL,[xp,GD+.65,z],.25,.85),...pad(xp,z),...caster(xp-c*.9,z>0?z-.7:z+.7));
 for(const x of[mx+c*2.45,xp-c*.45])st.push(B(.16,5.9,.12,AL,[x,-1.15,2.5],.3,.7));for(const y of[1.7,-4])st.push(B(5,.16,.12,AL,[mx+c*4.8,y,2.5],.3,.7));
 if(dir>0)st.push(...rails(mx+1.9,h+.23));else{const a=-h-.23,b=mx-1.9,x=(-h+mx-2.2)/2,w=mx-2.2+h;st.push(...rails(a,b));for(const z of[1.3,-1.7])st.push(B(w,1.05,.22,GY,[x,.35,z],.4,0,{b:.04}),node(mesh(E3.ext([[-3.6,-.15],[0,-1.75],[0,-.15]],.2),GY,.4),{p:[mx-2.2,0,z]}),C(.16,.16,6,MT,[-h+1.3,GD+.6,z],.3,.85),...pad(-h+1.3,z));
  st.push(B(1.4,.7,.7,'#1b1e22',[mx-3.1,1.75,1.7],.45,0,{r:[0,0,.45],b:.06}),B(.6,.9,.5,GY,[mx-2.8,1.15,1.6],.4),C(.13,.13,.1,'#17191c',[-h+1.4,.4,1.38],.4,0,{r:[PI/2,0,0]}))}
 add(bake(grp(st)),n);
 add(node(mesh(box(4.9,5.6,.05,.01),'#b9bfc3',.5,.4),{p:[mx+c*4.8,-1.15,2.48],a:.42,ns:1}),n);
 for(const[y,f]of[[2.2,dir>0],[-4.45,dir<0]]){const m=add(mk(f),n);m.p=[cx+c*.3,y+.24+MH/2+.07,ZC]}
 const door=add(grp([bake(grp([B(4.3,8.25,.2,GY,[-2.15,0,0],.4,0,{b:.05}),B(.12,.8,.12,'#59636b',[-3.95,.2,.14],.35,.6)]))],{p:[mx+2.15,-1.03,zf-.1]}),n);
 const t1=add(brand('SUNSDA',1.35,.32,GY),door);t1.p=[-2.15,3.55,.11];nameplate(s.id,mx,3.86,zf,4.04,1.2,n);
 const mag=add(grp([mk(0),B(3.4,.25,2.6,'#6b757d',[0,-MH/2-.2,-.1],.4,.6)]),n),bs=Array.from({length:NS},(_,j)=>add(mkBoard(),mag));bs.forEach((b,j)=>{b.p=[0,(j-(NS-1)/2)*PT,0];b.look(dir<0,dir<0?4:0,dir<0?4:0,dir<0)});
 if(dir>0)add(B(1.8,.3,.4,DK,[mx-4.7,Y0,ZC],.4,.4),n);
 const rod=dir>0?add(bake(grp([node(mesh(cyl(.07,.07,5,12),MT,.2,.95),{r:[0,0,-PI/2],p:[-5,0,0]}),B(.12,.2,.7,'#e2571c',[0,0,0],.5)])),n):null;
 const lp=add(pole(mx-1.5,.7,7),n);lp.k[2].e=[.05,1.3,.4];
 return{n,mx,mag,bs,rod,hood(v){door.r=[0,1.95*v,0]},set(p){mag.p=[mx,Y0+((NS-1)/2-p)*PT,ZC]}}}
M.load=rack(by.load,'SLD-880A',1,3.7);M.unload=rack(by.unload,'SUD-880C',-1,-.8);

/* ---- 貼片機：沿用 YRM20 模型，第二台共用同一份幾何，只換姿態 ---- */
const YM=Machine3(document.createElement('canvas'));YM.mode('all');const B0=YM.BD.slice();
const copy=q=>({...q,k:q.k.map(copy)}),sync=(a,b)=>{b.p=a.p.slice();b.r=a.r.slice();b.s=a.s;b.v=a.v;b.a=a.a;b.e=a.e;b.t=a.t;a.k.forEach((c,i)=>sync(c,b.k[i]))};
const y1=copy(YM.root),y2=copy(YM.root);for(const[id,y]of[['m1',y1],['m2',y2]]){y.p=[by[id].x,0,0];add(y)}
const iF=YM.root.k.indexOf(YM.front),iR=YM.root.k.indexOf(YM.rear),iB=YM.rear.k.indexOf(YM.rbk);
const base={dirt:0,py:0,an:0,ft:0,com:0,n2:0,sh:0,bx:0,fm:0,ml:0,db:0,al:0,big:0,lf:0,w:'x',fo:0,nz:1};
function mounter(id,y,T,hood){const q=phase(id,T),busy=q.s<D[id],c=busy?Math.floor(q.s/2):3,u=busy?q.s/2-c:1,tgt=id==='m1'?CL:IC;YM.BD[0]=B0[0]+tgt[c][0];YM.BD[1]=B0[1]+tgt[c][1];
 const tri=(a,b)=>{const k=(u-a)/(b-a);return k<=0||k>=1?0:sm(Math.min(k,1-k)*2.6)},hx=u<.24?100:u<.56?mix(100,660,sm((u-.24)/.32)):u<.78?660:mix(660,100,sm((u-.78)/.22)),p=u>.12&&u<.67&&busy,N=q.n*4+c;
 const s={...base,hx,hz:98*Math.max(tri(0,.24),tri(.56,.78)),p,pr:0,vac:p?1:0,cl:hx>300&&hx<360&&p?1:0,tp:N+sm((u-.2)/.1),pk:u<.12||u>.2};if(!busy){s.tp=N+1;s.pk=1}
 YM.HF.open=YM.HF.want=hood;YM.HR.open=YM.HR.want=0;YM.draw(s,s,s,0,{T:T*1000,sc:'',good:1,why:'',code:'',bad:0,still:false,snap:false,i:0},16);YM.board.v=false;const P=y.p;sync(YM.root,y);y.p=P;/* 看不到的那一側料車不畫，省一半頂點 */const c0=Math.cos(cam.now?cam.now.az:0);y.k[iF].v=c0>-.3;y.k[iR].k[iB].v=c0<.3}

/* ---- 昇士達 SBC-100A 輸送機、SWT-100A 工作機：圓弧鋁材、側邊立柱、背板與控制箱 ---- */
for(const id of['c1','c2','insp','cool']){const s=by[id],h=s.w/2,n=add(grp([],{p:[s.x,0,0]})),W=id==='insp',px=h-.6,bw=Math.min(2,s.w*.3),k=[...rails(-h-.23,h+.23)];
 for(const z of[1.25,-1.75])k.push(B(s.w-.1,.68,.3,AL,[0,.55,z],.28,.75,{b:.05}),node(mesh(cyl(.17,.17,s.w-.1,16),AL,.25,.8),{r:[0,0,-PI/2],p:[-h+.05,.86,z]}));
 for(const a of[-1,1]){const x=a*px;k.push(C(.32,.32,5.6,AL,[x,-5.3,.95],.25,.8),C(.32,.32,5.6,AL,[x,-5.3,-1.45],.25,.8),B(.34,5.5,2.2,'#adb5bc',[x,-2.6,-.25],.35,.7,{b:.03}),...[-.8,-.25,.3].map(z=>B(.38,5.4,.07,'#6f7880',[x,-2.6,z],.5,.5,{b:.01})),B(.46,.62,5,AL,[x,-5.5,-.25],.3,.75,{b:.05}),node(mesh(cyl(.32,.32,5,18),AL,.25,.8),{r:[PI/2,0,0],p:[x,-5.15,-2.75]}),B(.48,.64,.05,'#0d0f11',[x,-5.5,2.27],.6,0,{b:.01}),C(.33,.33,.05,'#0d0f11',[x,-5.15,2.24],.6,0,{r:[PI/2,0,0]}),...pad(x,1.8),...pad(x,-2.3))}
 const iw=2*px-.5;k.push(B(iw,3.7,.14,'#c3c8cc',[0,-3.2,-1.2],.45,.1,{b:.02}),B(iw,.4,2.3,'#c3c8cc',[0,-5.15,-.1],.45,.1,{b:.04}),B(bw,2.7,1.1,'#cfd3d6',[px-.45-bw/2,-3.35,-.4],.4,0,{b:.05}),B(.26,.1,.2,'#d9281c',[px-.7,-1.96,-.2],.4));
 k.push(B(.62,.12,.1,'#17191c',[h-1.35,.6,1.5],.4,0,{r:[0,0,-.7]}),C(.14,.14,.2,'#17191c',[h-1.6,.8,1.4],.4,0,{r:[PI/2,0,0]}),C(.09,.09,.42,'#17191c',[h-1.12,.4,1.5],.4,0,{r:[PI/2,0,0]}),C(.05,.05,.7,MT,[-h+.5,.9,1.25],.3,.9),B(.36,.2,.3,'#4b565f',[-h+.58,1.62,1.2],.4,.3));
 if(W){for(const a of[-1,1])k.push(C(.13,.13,8.1,'#eef0f1',[a*(h-1),.8,-1.95],.35,.2),B(.24,.24,1.4,'#eef0f1',[a*(h-1),8.85,-1.35],.35,.2,{b:.08}));
  k.push(B(s.w-1.5,2.8,.12,'#0d5a49',[0,4.4,-1.78],.6,0,{b:.02}),B(s.w-.3,.8,1.9,'#e8eaeb',[0,8.9,-.35],.4,0,{b:.12}),B(s.w-.4,1.6,.12,'#0d5a49',[0,-.75,1.62],.55,0,{b:.02}),C(.2,.2,.05,'#e0b93a',[-h+.75,-1.15,1.67],.35,.6,{r:[PI/2,0,0]}));
  for(const z of[-.75,.05])add(node(mesh(box(s.w-1.2,.1,.3,.04),'#ffffff',.3),{p:[0,8.47,z],e:[1.1,1.15,1.2]}),n);
  const T=canvas(1024,392),x=T.cv.getContext('2d');x.fillStyle='#0f6551';x.fillRect(0,0,1024,392);x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.font=`700 118px ${FT}`;x.fillText('爐前目檢',512,112);x.fillStyle='#f6d873';x.font=`700 62px ${FT}`;x.fillText('缺件　偏移　側立　極性',512,226);x.fillStyle='#fff';x.font=`400 46px ${FT}`;x.fillText('發現不良先攔下，不進爐',512,322);add(node(mesh(plane(s.w-1.7,2.6)),{tex:T,p:[0,4.4,-1.71]}),n)}
 if(id==='cool'){M.fan=[-1.4,1.4].map(x=>{k.push(B(2.3,.5,2.3,DK,[x,3.6,ZC],.4,.3),B(.18,3,.18,MT,[x,2.2,-1.75],.25,.9),node(mesh(torus(.95,.06,32),MT,.3,.9),{p:[x,3.32,ZC]}));return add(bake(grp([0,1,2,3,4].map(a=>node(mesh(box(.85,.04,.34,.01),'#cfd5d9',.35,.3),{p:[Math.cos(a*PI*.4)*.45,0,-Math.sin(a*PI*.4)*.45],r:[.25,a*PI*.4,0]})))),n)});M.fan.forEach((f,i)=>f.p=[i?1.4:-1.4,3.28,ZC])}
 add(bake(grp(k)),n);const pw=W?5:id==='cool'?4.6:3.6;
 if(!W) add(B(pw,.28,.12,AL,[0,.09,1.34],.36,.5),n);
 nameplate(id,0,W?-.73:-.56,W?1.69:1.42,pw,W?1.36:1.18,n)}

/* ---- 迴焊爐：8 個加熱區＋2 個冷卻區 ---- */
const ZN=[150,165,175,185,200,225,250,245,0,0],PF=[[0,25],[.2,150],[.5,190],[.62,217],[.74,245],[.83,217],[1,60]];
const temp=f=>{f=clamp(f);for(let i=1;i<PF.length;i++)if(f<=PF[i][0]){const[a,b]=[PF[i-1],PF[i]];return mix(a[1],b[1],(f-a[0])/(b[0]-a[0]))}return 60};
/* 外形依 TAMURA 官網 TNV Ver.Ⅲ 照片：白色機身、上半部是前緣有斜面的長上蓋，入口端有螢幕、按鍵盒和鍵盤架。長度是示意 */
{const s=by.oven,n=add(grp([],{p:[s.x,0,0]})),h=OV/2,H=s.w/2,e=H-h,zw=OV/ZN.length,X=k=>-h+(k+.5)*zw,heat=t=>{const k=clamp((t-150)/100);return t?[mix(.5,1.9,k),mix(.3,.07,k),.01]:[.02,.3,.75]};
 const W='#f1f1ee',zf=5,zb=-5.4,yt=1.95,yb=-5.5,ix=-H+e/2,
  prof=(P,w,x)=>node(mesh(E3.ext(P.map(([z,y])=>[-z,y]),w),W,.38),{r:[0,PI/2,0],p:[x,0,0]}),slab=(w,z0,z1,x)=>B(w,.14,z1-z0,W,[x,yt-.07,(z0+z1)/2],.4,0,{b:.03});
 const st=[B(s.w,4.8,10.4,W,[0,(yb-.7)/2,ZC],.4,0,{b:.05}),B(OV,.2,9.8,'#2f373e',[0,-.62,ZC],.6,.3),...rails(-H-.23,H+.23),
  ...[zf-.12,zb+.12].map(z=>B(s.w,yt+.8,.24,W,[0,(yt-.8)/2,z],.4,0,{b:.04})),slab(OV,3.3,zf,0),slab(OV,zb,-4.4,0),
  ...[3.05,-3.65].map(z=>B(OV,1.9,1,'#b9c2c9',[0,.45,z],.35,.75,{b:.03}))];
 for(const k of[-1,1]){const x=k*(h+e/2),xe=k*(H-.1);st.push(slab(e,zb,zf,x),B(.2,1,10.4,W,[xe,-.25,ZC],.4,0,{b:.02}),B(.2,1.7,2.9,W,[xe,1.05,3.52],.4,0,{b:.02}),B(.2,1.7,2.9,W,[xe,1.05,-3.92],.4,0,{b:.02}));
  for(const z of[3.7,-4.1])st.push(C(.24,.24,.12,'#f2c230',[k*(H-.55),yt,z],.5),C(.2,.24,.26,'#e8251a',[k*(H-.55),yt+.1,z],.3))}
 /* 入口端矮罩、出口端矮罩 */
 st.push(prof([[2,yt],[-4.4,yt],[-4.4,4.6],[-3.9,5.1],[1.2,5.1],[2,4.2]],e-.06,ix),prof([[3.4,yt],[-4.4,yt],[-4.4,4.1],[-3.9,4.5],[2.5,4.5],[3.4,3.5]],e-.06,h+e/2));
 /* 門板接縫、黑色嵌入把手、底部直條散熱孔、可調腳 */
 const dr=[-H,-H+7.4,-H+16.2,-H+24.6,-H+32.4,H];for(let i=0;i<5;i++){const a=dr[i],b=dr[i+1];if(i)st.push(B(.05,7.1,.03,'#a9adb0',[a,-1.75,zf+.005],.6,0,{b:0}));for(const x of i?[a+1.1,b-1.1]:[b-1.1])st.push(B(.9,.42,.05,'#c9ccce',[x,.95,zf+.01],.4,0,{b:.02}),B(.76,.3,.06,'#17191c',[x,.95,zf+.02],.4,0,{b:.02}));
  for(let x=a+.55;x<b-.5;x+=.17)st.push(B(.07,.42,.02,'#8f9498',[x,-4.6,zf+.005],.7,0,{b:0}))}
 for(let i=0;i<6;i++)for(const z of[4.2,-4.6]){const x=mix(-H+1.2,H-1.2,i/5);st.push(C(.62,.22,.34,MT,[x,GD,z],.25,.9),C(.11,.11,1.1,MT,[x,GD+.2,z],.25,.9))}
 /* 入口端正面：品牌字、黑窗、三個旋鈕、圓形散熱孔、鍵盤架 */
 st.push(B(1.15,.5,.05,'#17191c',[-H+4,.42,zf+.01],.3,0,{b:.03}),...[-.45,-1.35,-2.25].flatMap(y=>[C(.27,.27,.05,'#c9ccce',[-H+2.3,y,zf],.4,0,{r:[PI/2,0,0]}),C(.22,.22,.12,'#17191c',[-H+2.3,y,zf],.35,0,{r:[PI/2,0,0]})]),C(.78,.78,.03,'#dcdedd',[-H+5.7,.15,zf],.5,0,{r:[PI/2,0,0]}));
 for(let a=-4;a<5;a++)for(let b=-4;b<5;b++){const x=(a+(b&1)/2)*.17,y=b*.15;if(Math.hypot(x,y)<.68)st.push(C(.055,.055,.01,'#3a3f44',[-H+5.7+x,.15+y,zf+.03],.8,0,{r:[PI/2,0,0],seg:8}))}
 st.push(B(4.7,.12,1.5,'#e4e5e3',[-H+3.7,1.3,zf+.72],.4,0,{b:.03}),B(4.7,.3,.08,'#d3d5d6',[-H+3.7,1.36,zf+1.46],.35,.3,{b:.02}),B(3.3,.1,.95,'#c9ccce',[-H+3.2,1.42,zf+.75],.5,0,{b:.03}),...Array.from({length:4},(_,r)=>B(3.1,.04,.15,'#8b9096',[-H+3.2,1.48,zf+.44+r*.2],.6,0,{b:.005})),node(mesh(sph(14,8),'#1d2024',.35),{p:[-H+5.4,1.42,zf+.8],s:[.2,.12,.32]}));
 /* 按鍵盒與螢幕支架 */
 st.push(B(2.3,1.75,1.5,W,[-H+1.95,yt+.87,2.75],.4,0,{b:.08}),B(1.75,.8,.04,'#dfe6e2',[-H+1.95,yt+1,3.51],.5,0,{b:.01}),...Array.from({length:12},(_,k)=>B(.17,.17,.06,k<6?'#2fae57':k<10?'#e0343c':'#4b5560',[-H+1.3+k%6*.26,yt+1.17-(k/6|0)*.32,3.54],.4,0,{b:.02})),B(.3,1.5,.3,MT,[-H+1.95,yt+2.2,2.75],.3,.7),B(.7,.7,.5,DK,[-H+1.95,yt+3.3,2.9],.4,.3));
 const sk=(k,x)=>[B(.55,.32,.02,'#e8872a',[x,k,0],.5,0,{b:0}),B(.55,.55,.02,'#f7f7f3',[x,k-.44,0],.5,0,{b:0}),B(.24,.24,.03,'#e8872a',[x,k-.4,0],.5,0,{b:0,r:[0,0,PI/4]})];
 for(const x of[-H+7.75,H-14.25])st.push(grp(sk(-.1,0),{p:[x,.95,zf+.02]}));
 add(bake(grp(st)),n);
 const lg=T=>{const x=T.cv.getContext('2d');x.fillStyle=W;x.fillRect(0,0,512,110);x.fillStyle='#12308c';x.font='800 92px Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('TAMURA',256,60);return T};
 add(node(mesh(plane(2.3,.5)),{tex:lg(canvas(512,110)),p:[-H+1.9,.42,zf+.03]}),n);
 /* 螢幕：各區設定溫度 */
 {const T=canvas(512,400),x=T.cv.getContext('2d');x.fillStyle='#1f5fb4';x.fillRect(0,0,512,400);x.fillStyle='#0d2f63';x.fillRect(0,0,512,48);x.fillStyle='#fff';x.textBaseline='middle';x.textAlign='left';x.font=`700 28px ${FT}`;x.fillText('迴焊爐　運轉中',16,26);x.fillStyle='#e9edf0';x.fillRect(28,72,456,110);
  ZN.forEach((t,k)=>{const a=40+k*43.5;for(const y of[84,140]){x.fillStyle=t?`hsl(${mix(38,4,clamp((t-150)/95))} 80% 48%)`:'#2a86d6';x.fillRect(a,y,37,30)}x.fillStyle='#12324f';x.fillRect(20+k%5*96,212+(k/5|0)*88,86,72);x.fillStyle='#fff';x.textAlign='center';x.font='700 20px Arial';x.fillText(k+1,63+k%5*96,228+(k/5|0)*88);x.font=`700 30px ${FT}`;x.fillText(t||'冷卻',63+k%5*96,260+(k/5|0)*88)});x.fillStyle='#2fae57';x.fillRect(28,122,456,8);
  add(grp([B(3.9,3.1,.25,'#141518',[0,0,0],.35,0,{b:.06}),node(mesh(plane(3.6,2.8)),{tex:T,p:[0,.02,.135]})],{p:[-H+1.95,yt+3.95,3.35],r:[-.08,0,0]}),n)}
 add(B(.13,2.3,.13,MT,[-H+.75,6.2,.3],.3,.9),n);const lp=add(pole(-H+.75,.3,7.3),n);lp.k[2].e=[.05,1.3,.4];
 const hg=mesh(box(zw-.16,.55,5.4,.05),'#33383d',.6,.3),noz=bake(grp(Array.from({length:40},(_,i)=>C(.09,.09,.02,'#15181b',[-1.35+(i%8)*.386,0,-1.8+(i>>3)*.9],.8,0,{seg:8})))).g;
 /* 長上蓋：軸在後緣，往後掀 */
 const LZ=[[8,.55],[0,.55],[0,3.4],[.5,3.95],[6.7,3.95],[8,2.05]],lid=add(grp([bake(grp([prof(LZ,OV-.04,0),B(OV-.04,.6,.14,W,[0,.3,7.93],.4,0,{b:0}),B(OV-.04,.6,.14,W,[0,.3,.07],.4,0,{b:0}),...[-1,1].map(k=>B(.14,.6,2.2,W,[k*(h-.09),.3,6.9],.4,0,{b:0})),B(.05,2.05,.03,'#b4b7b9',[-2,1.02,8.01],.6,0,{b:0}),...[3.2,4.3].map(x=>grp(sk(1.55,0),{p:[x,0,8.02]}))])),...ZN.map((t,k)=>node(hg,{p:[X(k),.24,4.2],e:heat(t).map(v=>v*.55)})),...ZN.map((t,k)=>node(noz,{p:[X(k),-.045,4.2]}))],{p:[0,yt,-4.4]}),n);
 ZN.forEach((t,k)=>{add(node(hg,{p:[X(k),0,ZC],e:heat(t).map(v=>v*.55)}),n);add(node(noz,{p:[X(k),.282,ZC]}),n)});
 /* 溫區條：開蓋時才出現在前緣檯面，關蓋保持照片的白色外觀 */
 const T=canvas(4096,120),x=T.cv.getContext('2d'),Q=409.6;ZN.forEach((t,k)=>{x.fillStyle=t?`hsl(${mix(38,4,clamp((t-150)/95))} 78% ${mix(44,38,clamp((t-150)/95))}%)`:'#1d5f9e';x.fillRect(k*Q,0,Q-8,120);x.fillStyle='#fff';x.font=`700 88px ${FT}`;x.textAlign='center';x.textBaseline='middle';x.fillText(t?`${t}℃`:'冷卻',k*Q+Q/2,64)});
 const strip=add(node(mesh(plane(OV,1.25)),{tex:T,p:[0,yt+.02,4.32],r:[-PI/2,0,0]}),n);
 M.oven={hood(v){lid.r=[-.95*v,0,0];strip.v=v>.05}}}

nameplate('print',by.print.x,-3.38,5.14,6.1,1.98);
nameplate('spi',by.spi.x-.24,-3.75,4.16,6,1.94);
nameplate('aoi',by.aoi.x,-3.95,5.14,6.25,1.9);
nameplate('oven',by.oven.x+.8,-1.45,5.01,7.7,2.34);
for(const id of ['m1','m2']){
 const x=by[id].x;
 for(const k of [-1,1])add(B(.15,.85,.32,MT,[x+k*1.85,-2.95,8.18],.3,.7));
 nameplate(id,x,-3.38,8.35,5.9,1.63);
}

/* ---- Q 版作業員：腳底 y=0、面向 +z、全高約 12.4（大頭短身，不照真人比例）---- */
const SKIN='#f0c09a',ell=(c,p,q,r=.6,o={})=>node(mesh(sph(o.seg||22,o.n||12),c,r),{p,s:q,r:o.r||[0,0,0]});
function chibi({coat,trim,cap:cc,hair,bun}){
 const arc=(R,r,a,c,p)=>node(mesh(lathe(Array.from({length:9},(_,i)=>[R+r*Math.cos(i*PI/4),r*Math.sin(i*PI/4)]),{seg:14,a0:-a,a1:a,smooth:1}),c,.6),{p,r:[PI/2,0,0]});
 const dome=(R,a)=>lathe(Array.from({length:12},(_,i)=>{const q=a*(1-i/11);return[R*Math.sin(q),R*Math.cos(q)]}),{seg:30,smooth:1});
 const hd=[ell(SKIN,[0,0,0],[2.6,2.4,2.5]),ell(hair,[0,.05,-.24],[2.72,2.46,2.55],.7),...[-1,1].flatMap(k=>[ell(SKIN,[k*2.62,-.3,.25],[.3,.48,.4]),ell('#1d2024',[k*.95,-.28,2.27],[.36,.56,.16],.25),ell('#ffffff',[k*.95+.12,-.05,2.42],[.13,.17,.06],.3,{seg:12,n:8}),ell('#ffffff',[k*.95-.12,-.5,2.4],[.07,.08,.05],.3,{seg:10,n:6}),ell('#ee9288',[k*1.55,-.98,1.83],[.4,.24,.12],.8,{r:[0,k*.6,0]})]),
  ...[-1.5,-.75,0,.75,1.5].map((x,i)=>ell(hair,[x,.72,2.13-Math.abs(x)*.29],[.5,.42,.3],.7,{r:[0,x*.35,i%2?.25:-.2]})),arc(.36,.055,1.15,'#a8432f',[0,-.82,2.36]),
  node(mesh(dome(2.86,1.32),cc,.6),{p:[0,.12,-.1]}),node(mesh(torus(2.78,.14,36),trim,.5),{p:[0,.84,-.1]}),ell(cc,[0,.86,2.55],[1.75,.13,1.15],.5,{r:[.16,0,0]}),ell(trim,[0,3,-.1],[.24,.16,.24],.5,{seg:12,n:8})];
 if(bun)for(const k of[-1,1])hd.push(ell(hair,[k*2.35,-1.2,-1],[.95,.95,.95],.7),node(mesh(torus(.5,.14,20),trim,.5),{p:[k*2.05,-1,-.75],r:[0,0,k*1.1]}));
 const bd=[node(mesh(lathe([[0,2.5],[1.72,2.5],[1.76,2.65],[1.62,4],[1.4,5.6],[1.15,6.4],[.7,6.85],[0,6.95]],{seg:32,smooth:1}),coat,.65)),node(mesh(torus(.86,.19,28),trim,.5),{p:[0,6.72,0]}),B(.07,3.7,.06,trim,[0,4.4,1.52],.5,0,{r:[-.14,0,0],b:.01}),...[3.4,4.3,5.2].map(y=>ell('#f4f6f7',[.2,y,1.76-(y-3)*.13],[.1,.1,.05],.4,{seg:10,n:6})),
  ...[-1,1].map(k=>B(.85,.75,.08,trim,[k*.85,3.5,1.42],.6,0,{r:[-.12,k*.5,0],b:.03})),B(.62,.82,.06,'#f4f6f7',[-.66,5.15,1.3],.4,0,{r:[-.15,-.42,0],b:.02}),B(.4,.3,.03,BL,[-.67,5.25,1.35],.4,0,{r:[-.15,-.42,0],b:.005})];
 const leg=bake(grp([C(.68,.74,2.1,'#3b4a5c',[0,-2.3,0],.7),ell('#f1f1ec',[0,-2.95,.28],[.74,.46,1.05],.5),ell('#8d99a3',[0,-3.28,.28],[.78,.1,1.1],.7)])).g;
 const L=[-1,1].map(k=>node(leg,{p:[k*.8,3.38,0]})),arms=[-1,1].map(k=>{const f=grp([bake(grp([C(.45,.42,1.25,coat,[0,-1.25,0],.65),node(mesh(torus(.44,.1,20),trim,.5),{p:[0,-1.2,0]}),ell(SKIN,[0,-1.6,0],[.5,.52,.5]),ell(SKIN,[-k*.42,-1.45,.15],[.18,.3,.18],.6,{seg:12,n:8}),...(k>0?[node(mesh(torus(.45,.08,20),'#1f4f9e',.4),{p:[0,-1.36,0]})]:[])]))],{p:[0,-1.45,0]});
  return grp([bake(grp([ell(coat,[0,0,0],[.62,.6,.6],.65),C(.45,.56,1.45,coat,[0,-1.45,0],.65),ell(coat,[0,-1.45,0],[.46,.46,.46],.65)])),f],{p:[k*1.28,6.05,0]})});
 const head=grp([bake(grp(hd),{e:[.075,.052,.038]})],{p:[0,9.05,0]}),up=grp([bake(grp(bd)),head,...arms]),n=add(grp([up,...L]));
 /* a：左右手 [前舉, 側張, 手肘]；w：步伐相位 */
 return{n,up,head,arms,pose({a=[[0,.2,-.2],[0,.2,-.2]],h=[0,0,0],lean=0,w=null,hop=0}){const sw=w===null?0:Math.sin(w);a.forEach((q,i)=>{arms[i].r=[q[0],0,(i?1:-1)*q[1]];arms[i].k[1].r=[q[2],0,0]});head.r=h;up.r=[lean,0,sw*.04];up.p=[0,w===null?0:Math.abs(Math.cos(w))*.2,0];L.forEach((q,i)=>q.r=[(i?-1:1)*sw*.62,0,0]);n.p[1]+=hop}}}
const mixA=(p,q,k)=>p.map((r,i)=>r.map((v,j)=>mix(v,q[i][j],k))),REST=[[0,.2,-.2],[0,.2,-.2]],men={};
/* 目檢員：板子停在燈架下時檢查，看完轉身舉 OK 牌 */
{const c=chibi({coat:'#8cc4e8',trim:'#1f4f9e',cap:'#2f6fb5',hair:'#33261f'}),X=by.insp.x+2.5,F=GD+1.5;
 add(bake(grp([B(4.4,.75,3.4,'#59646d',[X,GD+1.125,5],.5,.3),B(4.4,.75,4.6,'#6b757d',[X,GD+.375,5.6],.5,.3),B(4.4,.04,.25,'#e3b71f',[X,GD+1.5,6.55],.6,0,{b:0}),B(4.4,.04,.25,'#e3b71f',[X,GD+.75,7.75],.6,0,{b:0})])));
 const T=canvas(256,256),x=T.cv.getContext('2d');x.fillStyle='#1f9d55';x.fillRect(0,0,256,256);x.fillStyle='#fff';x.font='800 128px Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('OK',128,136);
 const pd=add(grp([bake(grp([C(.1,.1,1.7,'#e9e7e1',[0,-1.2,0],.5),B(2.2,2.2,.14,'#f4f6f7',[0,1.4,0],.5)])),node(mesh(plane(1.94,1.94)),{tex:T,p:[0,1.4,.08]})],{p:[0,-1.7,.1],r:[PI,0,0]}),c.arms[0].k[1]);
 men.w1={c,get p(){return[X,4.9]},step(t){const q=phase('insp',t),s=q.s,tr=sm((s-4)/.7)*(1-sm((s-8.8)/.7)),up=sm((s-4.7)/.5)*(1-sm((s-8.2)/.5)),sc=Math.sin(s*2.4);
  c.n.p=[X,F,4.9];c.n.r=[0,PI+.42+tr*(PI-.42),0];pd.v=tr>.5;
  const look=[[-1.42+sc*.07,-.12,-.12],[-1.42-sc*.07,-.12,-.12]],ok=[[-2.75,.72,-.1+Math.sin(t*7)*.12],[-.35,.75,-1.3]];
  c.pose({a:mixA(mixA(look,REST,tr),ok,up),h:[mix(s<4?.26:.1,-.06,tr),mix(s<4?sc*.16:0,0,tr),up*Math.sin(t*3.5)*.09],lean:mix(.05,0,tr),hop:up*Math.abs(Math.sin((s-5.2)*PI*1.2))*(s>5.2&&s<6.87?.55:0)});
  this.say=s<4?'檢查板子':up>.3?'沒問題，放行':'等下一片'}}}
/* 物料員：從料車拿料盤，走到兩台貼片機前補料，再回來 */
{const c=chibi({coat:'#f3d36b',trim:'#c2410c',cap:'#e8872a',hair:'#5a3a26',bun:1}),x0=by.c2.x,ZW=11.7,reel=q=>bake(grp([...[-.24,.24].map(z=>C(1.15,1.15,.07,q,[0,0,z-.035],.4,0,{r:[PI/2,0,0],seg:30})),C(.85,.85,.4,'#d9ccb0',[0,0,-.2],.8,0,{r:[PI/2,0,0],seg:24}),C(.32,.32,.6,'#f4f6f7',[0,0,-.3],.5,0,{r:[PI/2,0,0]})]));
 const cz=ZW-3.7,k=[...[0,2.7].map(y=>B(3.9,.2,2.6,'#8d99a3',[x0,GD+1+y,cz],.4,.6)),...[-1,1].flatMap(a=>[-1,1].flatMap(b=>[B(.16,5.6,.16,MT,[x0+a*1.85,GD+3.4,cz+b*1.2],.3,.9),C(.3,.3,.3,'#15181b',[x0+a*1.7,GD+.3,cz+b*1.05],.6,0,{r:[PI/2,0,0]})])),B(3.9,.16,.16,MT,[x0,GD+6.2,cz+1.2],.3,.9)];
 for(const y of[2.3,5])for(let i=0;i<5;i++){const r=reel(['#2f6fb5','#23292e','#2f6fb5','#e9e7e1','#23292e'][(i+(y>3?2:0))%5]);r.p=[x0-1.4+i*.7,GD+y,cz];r.r=[0,PI/2,0];k.push(r)}add(bake(grp(k)));
 const rl=add(reel('#2f6fb5'),c.up),x1=by.m1.x+3,x2=by.m2.x+3,V=3.3,Q=[];let e=0;const S=(d,o)=>{Q.push({t0:e,t1:e+d,...o});e+=d};
 const trip=(X,nm)=>{const d=Math.abs(X-x0)/V,a=X<x0?PI*1.5:PI/2;S(3,{x:x0,r:PI,a:'pick',say:'拿料盤'});S(.45,{x:x0,r:PI,r1:a,b:1});S(d,{x:x0,x1:X,r:a,b:1,a:'walk',say:'送料到'+nm});S(.45,{x:X,r:a,r1:PI,b:1});S(4.6,{x:X,r:PI,a:'load',say:nm+'補料'});const z=X<x0?PI/2:PI*1.5;S(.45,{x:X,r:PI,r1:z});S(d,{x:X,x1:x0,r:z,a:'walk',say:'回料車'});S(.45,{x:x0,r:z,r1:PI})};
 trip(x1,'第一台');trip(x2,'第二台');S(.6,{x:x0,r:PI,r1:PI*2});S(40-e-.6,{x:x0,r:0,a:'wave',say:'等補料通知'});S(.6,{x:x0,r:0,r1:PI});
 let px=x0;const HOLD=[[-1.05,-.02,-.55],[-1.05,-.02,-.55]],OUT=[[-1.5,-.1,-.05],[-1.5,-.1,-.05]];
 men.w2={c,get p(){return[px,ZW]},step(t){const u=mod(t,40),q=Q.find(q=>u<q.t1)||Q[Q.length-1],s=u-q.t0,f=s/(q.t1-q.t0);px=q.x1===undefined?q.x:mix(q.x,q.x1,f);c.n.p=[px,GD,ZW];c.n.r=[0,q.r1===undefined?q.r:mix(q.r,q.r1,sm(f)),0];if(q.say)this.say=q.say;
  let a=q.b?HOLD:REST,h=[0,0,0],w=null,lean=0,has=!!q.b,out=0;
  if(q.a==='walk'){w=Math.abs(px-q.x)*2.1;if(!q.b)a=[[Math.sin(w)*-.6,.18,-.35],[Math.sin(w)*.6,.18,-.35]]}
  if(q.a==='pick'){const g=sm(s/1.1),b=sm((s-1.5)/1.1);a=mixA(mixA(REST,OUT,g),HOLD,b);has=s>1.3;out=1-b;lean=.14*g*(1-b);h=[.2*g*(1-b),0,0]}
  if(q.a==='load'){const g=sm(s/1.1),b=sm((s-3.6)/.9);a=mixA(mixA(HOLD,OUT,g),REST,b);has=s<1.7;out=g;lean=.14*g*(1-b);h=[.18*g*(1-b),0,0];if(s>1.7&&s<3.6){const j=Math.sin((s-1.7)*9)*.12;a=a.map((r,i)=>[r[0]+(i?j:-j),r[1],r[2]])}}
  if(q.a==='wave'){const g=sm(s/.5)*(1-sm((s-(q.t1-q.t0)+.6)/.5));a=mixA(REST,[[-.1,.25,-.2],[-2.75,.45+Math.sin(t*8)*.22,-.25]],g);h=[-.05*g,0,Math.sin(t*4)*.08*g]}
  rl.v=has;rl.p=[0,mix(4.5,5.9,out),mix(2.35,3.2,out)];c.pose({a,h,w,lean})}}}

/* Kachaka Pro 示意。車頭朝 +z，料架沿外側走道運送料盤。 */
const amr=(()=>{
 const lane=19.5,stops=[by.print.x,by.m1.x,by.m2.x],labels=['備料區','YRM20 第一台','YRM20 第二台'];
 const robot=add(grp([])),white='#f0f3f2',black='#18242c',aqua='#18bcaa';
 const boxAt=(w,h,d,c,x,y,z,b=.04)=>B(w,h,d,c,[x,y,z],.42,0,{b});
 const body=[boxAt(2.12,.86,3.42,white,0,.58,0,.28),boxAt(2,.26,3.25,black,0,.2,0,.1),
 boxAt(1.88,.42,.28,black,0,.57,1.61,.12),boxAt(1.54,.085,.12,aqua,0,.89,1.6),
 C(.41,.41,.08,black,[0,1,.55],.4),C(.17,.17,.06,aqua,[0,1.01,-1],.4)];
 for(const k of [-1,1]){
 body.push(C(.105,.105,.045,'#4589ad',[k*.47,.58,1.75],.16,.6,{r:[PI/2,0,0]}),
 C(.28,.28,.14,black,[k*.87,.28,-.2],.6,0,{r:[0,0,-k*PI/2]}));
 }
 const light=add(boxAt(.82,.06,.055,aqua,0,.58,1.76),robot);
 for(const y of [1.36,4.58]){
 body.push(boxAt(3.7,.22,5.3,white,0,y,0,.09),boxAt(3.44,.05,5,black,0,y+.12,0,.02));
 for(const k of [-1,1])body.push(boxAt(.1,.35,5.15,white,k*1.78,y+.19,0),boxAt(3.55,.35,.1,white,0,y+.19,k*2.56));
 }
 for(const k of [-1,1]){
 for(const j of [-1,1]){
 const x=k*1.59,z=j*2.37;
 body.push(C(.105,.105,3.23,MT,[x,1.44,z],.32,.6),C(.115,.115,.68,MT,[x,.62,z],.32,.65),
 C(.34,.34,.22,black,[x-.11,.34,z],.54,0,{r:[0,0,-PI/2]}),
 C(.15,.15,.24,MT,[x-.12,.34,z],.4,.5,{r:[0,0,-PI/2]}));
 }
 body.push(boxAt(.15,.82,4.9,black,k*1.72,4.28,0));
 const badge=add(sign('Kachaka  /  AMR 01',4.72,.72,black,'#85f9e2'),robot);
 badge.p=[k*1.802,4.28,0];badge.r=[0,k*PI/2,0];
 }
 body.push(boxAt(3.12,.82,4.5,'#167c89',0,1.96,0,.1),boxAt(3.24,.13,4.62,aqua,0,2.39,0));
 add(bake(grp(body)),robot);
 const loads=[-1,1].map(k=>{
 const reels=[boxAt(3.12,.42,2.16,'#205686',0,4.99,k*1.15)];
 for(let i=-2;i<=2;i++){
 const axis={r:[0,0,-PI/2]},x=i*.56,z=k*1.15;
 reels.push(C(.78,.78,.36,'#d5b47c',[x-.18,5.92,z],.6,0,axis));
 for(const side of [-1,1])reels.push(C(.94,.94,.06,i%2?white:'#3473ac',[x+side*.21-.03,5.92,z],.4,0,axis));
 reels.push(C(.2,.2,.52,black,[x-.26,5.92,z],.4,0,axis));
 }
 return add(bake(grp(reels)),robot);
 });
 const start=stops[0],end=stops[2];
 for(const side of [-1,1])add(boxAt(end-start+9,.025,.09,'#69caca',(start+end)/2,GD+.02,lane+side*3.6));
 stops.forEach((x,i)=>{
 const label=add(sign(['AMR  備料區','AMR  01','AMR  02'][i],6,1.35,'#143f48','#a6fff3'));
 label.p=[x,GD+.04,lane+4.5];label.r=[-PI/2,0,0];
 for(const k of [-1,1])add(boxAt(.13,.04,6.5,aqua,x+k*3.3,GD+.03,lane));
 });
 const phases=[];let total=0;
 function segment(dt,from,to,yaw,turn,msg,cargo){
 phases.push({start:total,end:total+dt,from,to,yaw,turn,msg,cargo});total+=dt;
 }
 const right=PI/2,left=3*PI/2;
 segment(5,0,0,right,0,'備料區 · 裝載料盤',0);
 segment(10,0,1,right,0,'前往 YRM20 第一台',2);
 segment(5,1,1,right,0,'第一台 · 交付料盤',2);
 segment(7,1,2,right,0,'前往 YRM20 第二台',1);
 segment(5,2,2,right,0,'第二台 · 交付料盤',1);
 segment(3,2,2,right,PI,'空車掉頭',0);
 segment(15,2,0,left,0,'返回備料區',0);
 segment(3,0,0,left,PI,'對準備料區',0);
 return {lane,x:start,say:'',step(t){
 const u=mod(t,total),q=phases.find(a=>u<a.end),f=(u-q.start)/(q.end-q.start);
 this.x=mix(stops[q.from],stops[q.to],sm(f));this.say=q.msg;
 robot.p=[this.x,GD,lane];robot.r=[0,q.yaw+q.turn*sm(f),0];
 let count=q.cargo;
 if(q.start===0)count=Number(f>.28)+Number(f>.7);
 else if(!q.turn&&q.from===q.to&&f>.58)count--;
 loads.forEach((item,i)=>item.v=i<count);
 light.e=q.from===q.to?[1,.38,.04]:[.02,1,.7];
 }};
})();

/* ---- 廠房地面 ---- */
{const L=ST.len,k=[B(520,.1,300,'#39434b',[0,GD-.05,-40],.62)];for(const z of[13,-17])k.push(B(L+14,.02,.35,'#e3b71f',[0,GD+.01,z],.7,0,{b:0}));for(const x of[-1,1])k.push(B(.35,.02,30.35,'#e3b71f',[x*(L/2+7),GD+.01,-2],.7,0,{b:0}));
 for(let x=-L/2;x<L/2;x+=9)k.push(B(1.6,.02,.3,'#c9d0d6',[x,GD+.01,17],.7,0,{b:0}),B(.7,.02,.7,'#c9d0d6',[x+1.1,GD+.01,17],.7,0,{b:0,r:[0,PI/4,0]}));add(bake(grp(k)))}

/* ---- 每格更新 ---- */
const hoods={},cap=['load','print','spi','m1','m2','oven','aoi','unload'];cap.forEach(i=>hoods[i]=0);const cam={v:null,az:0,el:0,z:1,px:0,pz:0};
const count=t=>Math.floor((t-segs.T)/TK)+1;
function board(t,n){const p=posAt(t-n*TK);return p}
function draw(t,want,view,dt,snap){
 for(const i of cap){const w=want(i)?1:0;hoods[i]=snap?w:hoods[i]+(w-hoods[i])*(1-Math.exp(-dt/320));if(Math.abs(w-hoods[i])<.002)hoods[i]=w;if(M[i]?.hood)M[i].hood(hoods[i])}
 mounter('m1',y1,t,hoods.m1);mounter('m2',y2,t,hoods.m2);
 const pr=phase('print',t),lift=M.print.step(pr,pr.s<D.print);for(const i of['spi','aoi']){const q=phase(i,t);M[i].step(q,q.s<D[i])}
 M.fan.forEach((f,i)=>f.r=[0,t*9+i,0]);men.w1.step(t);men.w2.step(t);amr.step(t);
 /* 送板 */
 {const q=phase('load',t),j=mod(q.n,NS),k=sm(q.s/(j?1.4:3.4));M.load.set(j?j-1+k:(1-k)*(NS-1));M.load.bs.forEach((b,i)=>b.v=q.s<D.load?i>=j:i>j);const lx=by.load.x,mx=M.load.mx,bx=posAt(q.s).x,go=q.s>=D.load-.6;let tip=mx-1.75;if(q.s>=D.load)tip=Math.min(bx-lx-1.68,mx+1.75);else if(go)tip=mix(mx-2.3,mx-1.75,(q.s-D.load+.6)/.6);else tip=mx-2.3;if(q.s>D.load+1)tip=mix(mx+1.75,mx-2.3,sm((q.s-D.load-1)/1.1));M.load.rod.p=[tip,Y0,ZC]}
 /* 收板 */
 {const d=t-A.unload-D.unload,n=Math.floor(d/TK),s=mod(d,TK),j=mod(n,NS),l=j===NS-1,k=sm((s-.4)/(l?3.4:1.4));M.unload.set(l?mix(NS-1,0,k):j+k);M.unload.bs.forEach((b,i)=>b.v=i<=j&&!(l&&s>2.1))}
 const n0=Math.ceil((t-segs.T)/TK),live=[];BO.forEach((b,i)=>{const n=n0+i,u=t-n*TK,p=u>=D.load?posAt(u):null;b.v=!!p;if(!p)return;live.push([n,p,u]);const f=(p.x-by.oven.x)/OV+.5,c=id=>clamp(Math.floor((u-A[id])/2+.34),0,4);
  b.p=[p.x,Y0+(p.id==='print'?lift:0),ZC];b.look(u>A.print+4.3,c('m1'),c('m2'),f>.64);const T=f>0&&f<1?clamp((temp(f)-150)/95):0;b.k[0].e=T?[T*.09,T*.018,0]:null});
 /* 鏡頭 */
 const v=view(live),w=[...v.t,v.az,v.el,v.d];if(!cam.v||snap)cam.v=w;else{const k=1-Math.exp(-dt/(v.fast?160:420));cam.v=cam.v.map((q,i)=>q+(w[i]-q)*k)}
 const V=cam.v,el=clamp(V[4]+cam.el,.06,1.45),dd=V[5]*cam.z,tg=[V[0]+cam.px,V[1],V[2]+cam.pz],near=dd<60;cen[0]=near?tg[0]:0;cen[2]=near?0:-2;g.radius(near?Math.max(17,dd*.62):76);
 cam.now={az:V[3]+cam.az,d:dd};const eye=eyeAt(tg,V[3]+cam.az,el,dd);
 /* 近看板子時，擋在鏡頭和目標之間的作業員先不畫 */
 for(const m of Object.values(men)){const[mx,mz]=m.p,dx=tg[0]-eye[0],dz=tg[2]-eye[2],k=clamp(((mx-eye[0])*dx+(mz-eye[2])*dz)/(dx*dx+dz*dz||1),0,.8);m.c.n.v=v.man||(!v.mount&&dd>22)||Math.hypot(eye[0]+dx*k-mx,eye[2]+dz*k-mz)>(v.mount?7:4)}
 g.render(root,{eye,tgt:tg,fov:.6});return live}
return{plateText,amr,men,ST,by,A,D,TK,segs,posAt,phase,count,temp,draw,cam,proj:g.proj,OV}}
