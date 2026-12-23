// 가구 부품: 파이프 · 회전체 · 곡선 띠 · 서가 · 의자 · 램프
import {V} from './geo.mjs';
export const rng=s=>()=>(s=(s*16807)%2147483647)/2147483647;
export function kit(g){const R=rng(4242),PI=Math.PI;
  // 둥근 모서리 파이프
  const pipe=(m,pts,r=.016,rad=.1,o={})=>{const P=[];for(let i=0;i<pts.length;i++){const p=pts[i];if(i===0||i===pts.length-1||!rad){P.push(p);continue}
      const a=V.norm(V.sub(pts[i-1],p)),b=V.norm(V.sub(pts[i+1],p)),q=Math.min(rad,V.len(V.sub(pts[i-1],p))*.49,V.len(V.sub(pts[i+1],p))*.49),n=5;const A=V.add(p,V.mul(a,q)),B=V.add(p,V.mul(b,q));for(let k=0;k<=n;k++){const t=k/n;P.push(V.add(V.add(V.mul(A,(1-t)*(1-t)),V.mul(p,2*t*(1-t))),V.mul(B,t*t)))}}
    const S=[0];for(let i=1;i<P.length;i++)S.push(S[i-1]+V.len(V.sub(P[i],P[i-1])));const L=S.at(-1),seg=o.seg||8;let e=null;const F=P.map((p,i)=>{const t=V.norm(V.sub(P[Math.min(P.length-1,i+1)],P[Math.max(0,i-1)]));e=e??V.cross(t,Math.abs(t[1])<.9?[0,1,0]:[1,0,0]);e=V.norm(V.sub(e,V.mul(t,V.dot(e,t))));return[e,V.cross(t,e)]});
    const vs=S.map(s=>s/L);g.patch(m,[...Array(seg+1)].map((_,i)=>i/seg),vs,(u,v)=>{const i=vs.indexOf(v),A=u*PI*2,n=V.add(V.mul(F[i][0],Math.cos(A)),V.mul(F[i][1],Math.sin(A)));return{p:V.add(P[i],V.mul(n,r)),n}},2*PI*r,L,{dens:o.dens??6,unlit:o.unlit})};
  // 회전체 [[r,y]...]
  const lathe=(m,c,pr,o={})=>{const seg=o.seg||18;const sn=i=>{const t=k=>{const a=pr[k],b=pr[k+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return[(b[1]-a[1])/l,-(b[0]-a[0])/l]};if(i<=0)return t(0);if(i>=pr.length-1)return t(pr.length-2);const a=t(i-1),b=t(i),l=Math.hypot(a[0]+b[0],a[1]+b[1]);return[(a[0]+b[0])/l,(a[1]+b[1])/l]};for(let i=0;i<pr.length-1;i++){const S=o.smooth&&i<o.smooth-1?[sn(i),sn(i+1)]:null;const[a,b]=[pr[i],pr[i+1]],dr=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dr,dy);const s=o.flip?-1:1;
      g.patch(m,[...Array(seg+1)].map((_,k)=>k/seg),[0,1],(u,v)=>{const A=u*PI*2,r=a[0]+dr*v;return{p:[c[0]+Math.cos(A)*r,c[1]+a[1]+dy*v,c[2]+Math.sin(A)*r],n:S?V.norm([Math.cos(A)*(S[0][0]*(1-v)+S[1][0]*v)*s,(S[0][1]*(1-v)+S[1][1]*v)*s,Math.sin(A)*(S[0][0]*(1-v)+S[1][0]*v)*s]):[Math.cos(A)*dy/l*s,-dr/l*s,Math.sin(A)*dy/l*s]}},PI*(a[0]+b[0]),l,{dens:o.dens??7,unlit:o.unlit})}};
  // 길(평면 곡선): 진행 방향 왼쪽 법선 (-dz,dx) 이 바깥
  const road=(pts,rad)=>{const O=[];const push=(p,n)=>{const l=O.at(-1);if(l&&Math.hypot(l.p[0]-p[0],l.p[1]-p[1])<1e-4&&Math.abs(l.n[0]-n[0])+Math.abs(l.n[1]-n[1])<1e-3)return;O.push({p,n})};
    const D=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]);return[(b[0]-a[0])/l,(b[1]-a[1])/l]};
    for(let i=0;i<pts.length;i++){const p=pts[i],r=rad[i]||0;if(i===0){const d=D(p,pts[1]);push(p,[-d[1],d[0]]);continue}if(i===pts.length-1){const d=D(pts[i-1],p);push(p,[-d[1],d[0]]);continue}
      const a=D(pts[i-1],p),b=D(p,pts[i+1]),n0=[-a[1],a[0]],n1=[-b[1],b[0]];if(!r){push(p,n0);push(p,n1);continue}
      const C=[p[0]-a[0]*r-n0[0]*r,p[1]-a[1]*r-n0[1]*r],k=Math.max(6,Math.round(r*9));for(let q=0;q<=k;q++){const t=q/k*PI/2,n=[n0[0]*Math.cos(t)+n1[0]*Math.sin(t),n0[1]*Math.cos(t)+n1[1]*Math.sin(t)];push([C[0]+n[0]*r,C[1]+n[1]*r],n)}}
    let s=0;O.forEach((q,i)=>{if(i)s+=Math.hypot(q.p[0]-O[i-1].p[0],q.p[1]-O[i-1].p[1]);q.s=s});return O};
  const cut=(P,s0,s1)=>{const at=s=>{for(let i=1;i<P.length;i++)if(P[i].s>=s-1e-6&&P[i].s>P[i-1].s){const a=P[i-1],b=P[i],t=(s-a.s)/(b.s-a.s),n=[a.n[0]+(b.n[0]-a.n[0])*t,a.n[1]+(b.n[1]-a.n[1])*t],l=Math.hypot(...n);return{p:[a.p[0]+(b.p[0]-a.p[0])*t,a.p[1]+(b.p[1]-a.p[1])*t],n:[n[0]/l,n[1]/l],s}}return P.at(-1)};
    return[at(s0),...P.filter(q=>q.s>s0+1e-4&&q.s<s1-1e-4),at(s1)]};
  const near=(P,x,z)=>{let b=[1e9,0];for(let i=1;i<P.length;i++){const a=P[i-1],c=P[i],d=[c.p[0]-a.p[0],c.p[1]-a.p[1]],L2=d[0]**2+d[1]**2;if(L2<1e-9)continue;const t=Math.max(0,Math.min(1,((x-a.p[0])*d[0]+(z-a.p[1])*d[1])/L2)),e=Math.hypot(a.p[0]+d[0]*t-x,a.p[1]+d[1]*t-z);if(e<b[0])b=[e,a.s+(c.s-a.s)*t]}return b[1]};
  const uS=P=>{const a=P[0].s,L=P.at(-1).s-a;const r=P.map(q=>(q.s-a)/L);for(let i=1;i<r.length;i++)if(r[i]<=r[i-1])r[i]=r[i-1]+1e-6;return[r,L]};
  // d>0 안쪽으로 들어간 세로 띠
  const ribbon=(m,P,d,y0,y1,o={})=>{const[us,L]=uS(P),s=o.inn?-1:1;g.patch(m,us,[0,1],(u,v)=>{const q=P[us.indexOf(u)];return{p:[q.p[0]-q.n[0]*d,y0+(y1-y0)*v,q.p[1]-q.n[1]*d],n:[q.n[0]*s,0,q.n[1]*s]}},L,y1-y0,{dens:14,...o})};
  const flat=(m,P,d0,d1,y,up=1,o={})=>{const[us,L]=uS(P);g.patch(m,us,[0,1],(u,v)=>{const q=P[us.indexOf(u)],d=d0+(d1-d0)*v;return{p:[q.p[0]-q.n[0]*d,y,q.p[1]-q.n[1]*d],n:[0,up,0]}},L,Math.abs(d1-d0),{dens:14,...o})};
  const solid=(x0,x1,z0,z1)=>g.solids.push([x0,x1,z0,z1].map(v=>+v.toFixed(3)));
  // 갓등: 아래로만 빛난다
  const dome=(x,y,z,s=.16,m='red',L=26)=>{{const pr=[];for(let k=0;k<=9;k++){const a=k/9*PI/2*.86;pr.push([s*(.3+.7*Math.cos(a)),s*1.02*Math.sin(a)/Math.sin(PI/2*.86)])}pr.push([s*.27,s*1.12],[s*.25,s*1.5],[.02,s*1.56]);lathe(m,[x,y,z],pr,{seg:44,smooth:10})};lathe('shadeIn',[x,y+.002,z],[[s*.985,0],[s*.92,s*.4],[s*.6,s*.78],[.01,s*.95]],{seg:28,flip:1,unlit:true});g.disc('lampIn',[x,y+s*.3,z],s*.5,[0,-1,0],{unlit:true,seg:14});const q=s*.75;g.light([x-q/2,y+.004,z-q/2],[q,0,0],[0,0,q],L*4,[0,-1,0],{warm:1})};
  const drum=(x,y,z,r=.17,h=.2,m='red',L=22)=>{g.cyl(m,[x,y,z],[x,y+h,z],r,r,{seg:36,caps:false,dens:8});g.disc(m,[x,y+h,z],r,[0,1,0],{seg:36,dens:4});g.disc('lampIn',[x,y+.02,z],r*.97,[0,-1,0],{unlit:true,seg:36});g.light([x-r*.6,y-.004,z-r*.6],[r*1.2,0,0],[0,0,r*1.2],L*3.4,[0,-1,0],{warm:1})};
  // 서가: c=바닥 가운데, ry=앞 방향(0=+z). tiers=단 수
  const shelf=(c,ry,W,D,H,tiers,m,o={})=>{const cs=Math.cos(ry),sn=Math.sin(ry),U=[cs,0,-sn],N=[sn,0,cs],at=(a,y,d)=>[c[0]+U[0]*a+N[0]*d,c[1]+y,c[2]+U[2]*a+N[2]*d],t=.024,k0=o.kick??.08,bx=(a,y,d,s,mm=m,q={})=>g.box(mm,at(a,y,d),s,{ry,dens:o.dens??8,...q});
    const dbl=!!o.double,dd=dbl?D/2:D,sides=dbl?[1,-1]:[1];const n=Math.max(1,Math.round(W/(o.bay??.9))),bw=W/n,th=(H-k0-t)/tiers;
    if(k0>.02)bx(0,k0/2,0,[W-.04,k0,D-.06],o.kickM??'dark',{skip:'y+y-'});
    for(let i=0;i<=tiers;i++)bx(0,k0+i*th+t/2,0,o.tierM&&i>0&&i<tiers?[W-.01,.012,D-.01]:[W,t,D],o.tierM&&i>0&&i<tiers?o.tierM:m);
    for(let i=0;i<=n;i++){const e=i===0||i===n;bx(-W/2+i*bw+(i===0?t/2:i===n?-t/2:0),k0+(H-k0)/2,0,[t,H-k0,e?D+.004:D-.03],m,{skip:'y+y-',dens:e?10:6})}
    if(dbl)bx(0,k0+(H-k0)/2,0,[W-t,H-k0-t,.012],o.back??m,{skip:'x+x-y+y-',dens:5});else if(!o.open)bx(0,k0+(H-k0)/2,-D/2+.008,[W-t,H-k0,.016],o.back??m,{skip:'x+x-y+y-',dens:7});
    for(const s of sides)for(let j=0;j<tiers;j++)for(let i=0;i<n;i++){const y=k0+j*th+t+.001,a0=-W/2+i*bw+(i===0?t:t/2),w=bw-t*1.6,zf=dbl?D/2:D/2;
        if(o.skip&&o.skip(i,j,s))continue;
        if(R()<((s<0?o.face2:undefined)??o.face??.14)&&th>.27){const cw=.175,k=Math.max(w>cw?1:0,Math.floor(w/(cw+.05)));for(let q=0;q<k;q++){const a=a0+w*(q+.5)/k;g.cover(at(s>0?a:a,y,s*(zf-.085)),cw,Math.min(.245,th-.05),ry+(s<0?PI:0),.16,Math.floor(R()*32))}}
        else{const p=at(s>0?a0:a0+w,y,s*zf);g.books([p[0],p[1],p[2]],s>0?U:V.mul(U,-1),V.mul(N,s),w,th-t,R,{fam:o.fam??0,gap:o.gap,depth:Math.min(.17,dd-.05)})}}
    if(o.solid!==false){const hx=(Math.abs(cs)*W+Math.abs(sn)*D)/2,hz=(Math.abs(sn)*W+Math.abs(cs)*D)/2;solid(c[0]-hx,c[0]+hx,c[2]-hz,c[2]+hz)}
    return at};
  const stoolRed=(x,z,h=.74)=>{g.cyl('vinylRed',[x,h-.075,z],[x,h-.01,z],.178,.178,{seg:20,dens:8});g.ell('vinylRed',[x,h-.012,z],[.172,.022,.172],{seg:18,dens:6});g.cyl('steel',[x,h-.092,z],[x,h-.07,z],.184,.184,{seg:20,dens:4});g.cyl('steel',[x,.02,z],[x,h-.09,z],.028,.028,{seg:10,caps:false});g.cyl('steel',[x,0,z],[x,.022,z],.2,.19,{seg:20});ringY('steel',x,.26,z,.14,.011)};
  const globe=(x,y,z,r=.11,L=20)=>{g.ell('milk',[x,y,z],[r,r*.92,r],{seg:20,nv:10,unlit:true});g.cyl('steel',[x,y+r*.82,z],[x,y+r*1.05,z],r*.34,r*.3,{seg:14});g.light([x-r*.7,y-r*.95,z-r*.7],[r*1.4,0,0],[0,0,r*1.4],L*3,[0,-1,0],{warm:1})};
  const ringY=(m,x,y,z,r,t,o={})=>pipe(m,[...Array(17)].map((_,i)=>[x+Math.cos(i/16*PI*2)*r,y,z+Math.sin(i/16*PI*2)*r]),t,0,{seg:6,...o});
  const stoolOak=(x,z,h=.46,r=.165,seat='oak',leg='burg')=>{g.cyl(seat,[x,h-.034,z],[x,h,z],r,r,{seg:20,dens:8});for(let i=0;i<4;i++){const a=PI/4+i*PI/2;g.cyl(leg,[x+Math.cos(a)*r*1.02,0,z+Math.sin(a)*r*1.02],[x+Math.cos(a)*r*.72,h-.03,z+Math.sin(a)*r*.72],.012,.012,{seg:7,caps:false})}ringY(leg,x,h*.38,z,r*.92,.008,{seg:5})};
  const chair=(x,z,ry,seat='vinyl',fr='steel')=>{const cs=Math.cos(ry),sn=Math.sin(ry),T=(r,y,f)=>[x+cs*r+sn*f,y,z-sn*r+cs*f];
    for(const s of[-1,1])pipe(fr,[T(s*.2,.005,.2),T(s*.195,.43,.19),T(s*.195,.43,-.18),T(s*.185,.82,-.25)],.011,.06,{seg:7}),pipe(fr,[T(s*.195,.43,-.12),T(s*.205,.005,-.22)],.011,0,{seg:7});
    g.box(seat,T(0,.455,.01),[.41,.045,.41],{ry,r:.02,dens:7});const c=T(0,.71,-.225);g.box(seat,c,[.4,.2,.035],{ry,rx:-.17,r:.015,dens:7})};
  const lounge=(x,z,ry,m='vinylPink')=>{const cs=Math.cos(ry),sn=Math.sin(ry),T=(r,y,f)=>[x+cs*r+sn*f,y,z-sn*r+cs*f];g.box(m,T(0,.33,.04),[.6,.2,.66],{ry,r:.06,dens:9});g.box(m,T(0,.56,-.31),[.78,.62,.17],{ry,r:.07,rx:-.12,dens:9});for(const s of[-1,1]){g.box(m,T(s*.35,.4,.02),[.13,.36,.7],{ry,r:.055,dens:8})}g.box('steel',T(0,.16,.0),[.66,.03,.62],{ry});for(const a of[-1,1])for(const b of[-1,1])g.cyl('steel',T(a*.3,0,b*.27),T(a*.3,.16,b*.27),.012,.012,{seg:7});const h=.42;solid(x-h,x+h,z-h,z+h)};
  const slab=(c,s,o={})=>{ // 합판 마구리에 빨간 상판
    const r=o.r??.05;g.box(o.edge??'red',[c[0],c[1]-.016,c[2]],[s[0],.032,s[1]],{skip:'y+',dens:9});g.quad(o.top??'birch',[c[0]-s[0]/2,c[1]+.0005,c[2]+s[1]/2],[s[0],0,0],[0,0,-s[1]],{dens:16})};
  const pedestal=(x,z,h,r=.05,m='burg')=>{g.cyl(m,[x,.015,z],[x,h,z],r,r,{seg:16,caps:false,dens:8});g.cyl(m,[x,0,z],[x,.018,z],.23,.22,{seg:22,dens:6})};
  const openBook=(x,y,z,ry,s=1)=>{const cs=Math.cos(ry),sn=Math.sin(ry);for(const q of[-1,1]){const U=[cs*.15*s,.0,-sn*.15*s],W=[-sn*.22*s,0,-cs*.22*s];const a=[x-sn*-.11*s,y+.012,z+cs*.11*s],e=q<0?V.sub(a,U):a;g.quad('paper',[e[0],e[1]+(q<0?.004:0),e[2]],[U[0],q<0?-.004:.004,U[2]],W,{dens:7})}};
  const stack=(x,y,z,n,ry=0)=>{for(let i=0;i<n;i++){const m=['redMat','cream','oak','burg','blue','coral','black'][Math.floor(R()*7)],t=.018+R()*.016;g.box(m,[x,y+t/2,z],[.15+R()*.04,t,.21+R()*.03],{ry:ry+(R()-.5)*.5,dens:5});y+=t+.001}return y};
  const mug=(x,y,z,m='plate')=>{g.cyl(m,[x,y,z],[x,y+.085,z],.036,.04,{seg:12,dens:6})};
  const plate=(x,y,z,r=.12)=>{g.cyl('plate',[x,y,z],[x,y+.014,z],r*.7,r,{seg:20,dens:6})};
  const cloche=(x,y,z)=>{plate(x,y,z,.19);stack(x,y+.015,z,3,R()*3);const n=18;g.patch('showGlass',[...Array(n+1)].map((_,i)=>i/n),[0,.25,.5,.75,1],(u,v)=>{const a=u*PI*2,b=v*PI/2*.999,k=[Math.cos(a)*Math.cos(b),Math.sin(b),Math.sin(a)*Math.cos(b)];return{p:[x+k[0]*.165,y+.016+k[1]*.2,z+k[2]*.165],n:k}},1,.3,{unlit:true});g.ell('steel',[x,y+.232,z],.016,{seg:8})};
  return{globe,pipe,lathe,road,cut,near,ribbon,flat,solid,dome,drum,shelf,stoolRed,stoolOak,ringY,chair,lounge,slab,pedestal,openBook,stack,mug,plate,cloche,R}}
