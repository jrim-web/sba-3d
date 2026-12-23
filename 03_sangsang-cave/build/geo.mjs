// 조각(차트) 단위 기하 도구: 모든 면이 자기 라이트맵 자리를 가진다
export const V={add:(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul:(a,s)=>[a[0]*s,a[1]*s,a[2]*s],
 dot:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],
 len:a=>Math.hypot(...a),norm:a=>{const l=Math.hypot(...a)||1;return[a[0]/l,a[1]/l,a[2]/l]}};
export class Geo{
  constructor(dens=14){this.dens=dens;this.parts={};this.charts=[];this.lights=[];this.solids=[];this.two=false}
  part(m){return this.parts[m]??={pos:[],nor:[],uv:[],lm:[],idx:[]}}
  chart(w,h,o={}){const d=o.dens??this.dens,dv=o.densV??d;
    this.charts.push({nu:Math.max(o.min??2,Math.min(2000,Math.round(w*d)+1)),nv:Math.max(o.min??2,Math.min(2000,Math.round(h*dv)+1)),two:!!(o.two??this.two)});return this.charts.length-1}
  // f(u,v)->{p,n}; 법선 방향 = du×dv 가 아니어도 n 을 믿고 감김을 맞춘다
  patch(m,us,vs,f,w,h,o={}){
    const P=this.part(m),c=o.unlit?-1:this.chart(w,h,o),b=P.pos.length/3;
    const uo=o.uv0??[0,0];
    for(const v of vs)for(const u of us){const r=f(u,v);P.pos.push(...r.p);P.nor.push(...r.n);o.uvn?P.uv.push(u,v):P.uv.push(uo[0]+u*w,uo[1]+v*h);P.lm.push(c,u,v)}
    const n=us.length;
    for(let j=0;j<vs.length-1;j++)for(let i=0;i<n-1;i++){const a=b+j*n+i,q=[a,a+1,a+n+1,a+n];
      const g=k=>P.pos.slice(k*3,k*3+3);const fn=V.cross(V.sub(g(q[1]),g(q[0])),V.sub(g(q[3]),g(q[0])));const fn2=V.len(fn)>1e-9?fn:V.cross(V.sub(g(q[2]),g(q[1])),V.sub(g(q[3]),g(q[1])));
      const nn=P.nor.slice(q[0]*3,q[0]*3+3);
      if(V.dot(fn2,nn)>=0)P.idx.push(q[0],q[1],q[2],q[0],q[2],q[3]);else P.idx.push(q[0],q[2],q[1],q[0],q[3],q[2])}
    return c}
  quad(m,p,U,W,o={}){const n=V.norm(V.cross(U,W));return this.patch(m,[0,1],[0,1],(u,v)=>({p:V.add(p,V.add(V.mul(U,u),V.mul(W,v))),n}),V.len(U),V.len(W),o)}
  box(m,c,s,o={}){
    const ry=o.ry||0,cs=Math.cos(ry),sn=Math.sin(ry),rx=o.rx||0,cx=Math.cos(rx),sx=Math.sin(rx),r=Math.min(o.r||0,...s.map(x=>x/2));
    const R=p=>{const y=p[1]*cx-p[2]*sx,z=p[1]*sx+p[2]*cx;return[p[0]*cs+z*sn,y,-p[0]*sn+z*cs]};
    const h=s.map(x=>x/2),ax=[[0,1,2],[2,1,0],[0,2,1]];const skip=o.skip||'';
    for(const[a,b,n]of ax)for(const sg of[1,-1]){
      const name='xyz'[n]+(sg>0?'+':'-');if(skip.includes(name))continue;
      const line=(H)=>r?[0,.35,.7,1].map(t=>t*r/(2*H)).concat([0,.3,.65,1].map(t=>1-(1-t)*r/(2*H))):[0,1];
      this.patch(o.mats?.[name]??m,line(h[a]),line(h[b]),(u,v)=>{const q=[0,0,0];q[a]=(u*2-1)*h[a];q[b]=(v*2-1)*h[b];q[n]=sg*h[n];let N=[0,0,0],p=q;
        if(r){const inn=q.map((x,i)=>Math.max(-(h[i]-r),Math.min(h[i]-r,x)));N=V.norm(V.sub(q,inn));p=V.add(inn,V.mul(N,r))}else N[n]=sg;
        return{p:V.add(R(p),c),n:R(N)}},s[a],s[b],o)}
    if(o.solid){const e=[Math.abs(h[0]*cs)+Math.abs(h[2]*sn),Math.abs(h[0]*sn)+Math.abs(h[2]*cs)];this.solids.push([c[0]-e[0],c[0]+e[0],c[2]-e[1],c[2]+e[1]].map(x=>+x.toFixed(3)))}
  }
  cyl(m,a,b,r1,r2=r1,o={}){
    const d=V.sub(b,a),L=V.len(d),w=V.norm(d),t=Math.abs(w[1])<.9?[0,1,0]:[1,0,0],e1=V.norm(V.cross(t,w)),e2=V.cross(w,e1),seg=o.seg||14;
    const us=[...Array(seg+1)].map((_,i)=>i/seg),dir=u=>{const A=u*Math.PI*2;return V.add(V.mul(e1,Math.cos(A)),V.mul(e2,Math.sin(A)))};
    this.patch(m,us,[0,1],(u,v)=>{const k=dir(u);return{p:V.add(V.add(a,V.mul(d,v)),V.mul(k,r1+(r2-r1)*v)),n:V.norm(V.add(k,V.mul(w,(r1-r2)/L)))}},Math.PI*(r1+r2),L,o);
    if(o.caps!==false)for(const[c,r,s]of[[a,r1,-1],[b,r2,1]])if(r>.004)this.disc(m,c,r,V.mul(w,s),{...o,seg});
    if(o.solid){const R=Math.max(r1,r2);this.solids.push([a[0]-R,a[0]+R,a[2]-R,a[2]+R])}
  }
  disc(m,c,r,n,o={}){const ri=o.ri||0,t=Math.abs(n[1])<.9?[0,1,0]:[1,0,0],e1=V.norm(V.cross(t,n)),e2=V.cross(n,e1),seg=o.seg||24;
    const P=this.part(m),ch=o.unlit?-1:this.chart(2*r,2*r,o),b=P.pos.length/3;
    for(let i=0;i<=seg;i++)for(const q of[ri,r]){const A=i/seg*Math.PI*2,x=Math.cos(A)*q,y=Math.sin(A)*q;P.pos.push(...V.add(c,V.add(V.mul(e1,x),V.mul(e2,y))));P.nor.push(...n);P.uv.push(x,y);P.lm.push(ch,x/(2*r)+.5,y/(2*r)+.5)}
    for(let i=0;i<seg;i++){const a=b+i*2;P.idx.push(a,a+1,a+3,a,a+3,a+2)}}
  ell(m,c,r,o={}){const R=Array.isArray(r)?r:[r,r,r],nu=o.seg||16,nv=o.nv||8;
    this.patch(m,[...Array(nu+1)].map((_,i)=>i/nu),[...Array(nv+1)].map((_,i)=>i/nv),(u,v)=>{const A=u*Math.PI*2,B=(v-.5)*Math.PI*.999,k=[Math.cos(A)*Math.cos(B),Math.sin(B),Math.sin(A)*Math.cos(B)];
      return{p:[c[0]+k[0]*R[0],c[1]+k[1]*R[1],c[2]+k[2]*R[2]],n:V.norm([k[0]/R[0],k[1]/R[1],k[2]/R[2]])}},Math.PI*2*R[0],Math.PI*R[1],o)}
  // 임의 평면 다각형(삼각형 묶음)
  poly(m,pts,tris,o={}){
    let n=[0,0,0];for(const t of tris)n=V.add(n,V.cross(V.sub(pts[t[1]],pts[t[0]]),V.sub(pts[t[2]],pts[t[0]])));if(V.len(n)<1e-7)return;n=V.norm(n);
    const e1=Math.abs(n[1])>.9?[1,0,0]:V.norm(V.cross([0,1,0],n)),e2=V.cross(n,e1),q=pts.map(p=>[V.dot(p,e1),V.dot(p,e2)]);
    const lo=[0,1].map(i=>Math.min(...q.map(a=>a[i]))),hi=[0,1].map(i=>Math.max(...q.map(a=>a[i]))),w=Math.max(hi[0]-lo[0],.001),h=Math.max(hi[1]-lo[1],.001);
    const P=this.part(m),c=o.unlit?-1:this.chart(w,h,o),b=P.pos.length/3;
    pts.forEach((p,i)=>{P.pos.push(...p);P.nor.push(...n);P.uv.push(...q[i]);P.lm.push(c,(q[i][0]-lo[0])/w,(q[i][1]-lo[1])/h)});
    for(const t of tris)P.idx.push(b+t[0],b+t[1],b+t[2])}
  // p=왼쪽 아래 앞모서리, U=가로 단위벡터, n=앞 방향, W=길이, H=칸 높이, rnd, o.face=표지 보이게 세우기
  books(p,U,n,W,H,rnd,o={}){const P=this.part('book'),c=this.chart(W,H,{dens:o.dens??9,min:2}),Y=[0,1,0],dp=o.depth??.17;let x=.01;
    const vtx=(q,N,u,v,lu,lv)=>{P.pos.push(...q);P.nor.push(...N);P.uv.push(u,v);P.lm.push(c,Math.max(0,Math.min(1,lu)),Math.max(0,Math.min(1,lv)));return P.pos.length/3-1};
    const at=(a,y,d)=>[p[0]+U[0]*a+n[0]*d,p[1]+y,p[2]+U[2]*a+n[2]*d];const tri=(a,b,e,f,N)=>{const g=k=>P.pos.slice(k*3,k*3+3),m=V.cross(V.sub(g(b),g(a)),V.sub(g(e),g(a)));V.dot(m,N)>=0?P.idx.push(a,b,e,a,e,f):P.idx.push(a,e,b,a,f,e)};
    const R=V.mul(U,-1);let cluster=0;const fam=o.fam??0;let cell=0;
    while(x<W-.02){if(cluster<=0){if(rnd()<(o.gap??.1)){x+=.05+rnd()*.16}cluster=4+Math.floor(rnd()*9);cell=-1}
      cluster--;const t=.016+rnd()*.026;if(x+t>W-.008)break;const h=Math.min(H-.02,(o.hmin??.19)+rnd()*(o.hvar??.07)),d=-.012-rnd()*.022,cx=Math.floor(rnd()*64),cy=fam*2+Math.floor(rnd()*2),u0=(cx+.06)/64,u1=(cx+.94)/64,v0=1-(cy+.98)/8,v1=1-(cy+.02)/8,a=x/W,b=(x+t)/W,w=h/H;
      tri(vtx(at(x,0,d),n,u0,v0,a,0),vtx(at(x+t,0,d),n,u1,v0,b,0),vtx(at(x+t,h,d),n,u1,v1,b,w),vtx(at(x,h,d),n,u0,v1,a,w),n);
      tri(vtx(at(x,h,d),Y,u0,v0+.002,a,w),vtx(at(x+t,h,d),Y,u1,v0+.002,b,w),vtx(at(x+t,h,d-dp),Y,u1,v0+.004,b,w),vtx(at(x,h,d-dp),Y,u0,v0+.004,a,w),Y);
      for(const[q,N,l]of[[x,R,a],[x+t,U,b]])tri(vtx(at(q,0,d),N,u0+.004,v0,l,0),vtx(at(q,h,d),N,u0+.004,v1,l,w),vtx(at(q,h,d-.05),N,u0+.005,v1,l,w),vtx(at(q,0,d-.05),N,u0+.005,v0,l,0),N);
      x+=t+.0008}}
  // 표지가 보이는 책/잡지: c=아래 가운데, ry=방향(0=+z), tilt
  cover(c,w,h,ry,tilt,k,o={}){const cs=Math.cos(ry),sn=Math.sin(ry),U=[cs,0,-sn],F=[sn,0,cs],Up=[-F[0]*Math.sin(tilt),Math.cos(tilt),-F[2]*Math.sin(tilt)],N=V.norm(V.cross(U,Up)),p=V.add(c,V.mul(U,-w/2)),P=this.part('cover');
    const b=P.uv.length;this.patch('cover',[0,1],[0,1],(u,v)=>({p:V.add(p,V.add(V.mul(U,w*u),V.mul(Up,h*v))),n:N}),w,h,{dens:o.dens??5,uvn:1});
    const i=k%8,j=Math.floor(k/8)%4;for(let q=b;q<P.uv.length;q+=2){P.uv[q]=(i+.01+P.uv[q]*.98)/8;P.uv[q+1]=1-(j+.99-P.uv[q+1]*.98)/4}
    const t=.014,bk=V.mul(N,-t);this.quad('paper',V.add(p,V.add(bk,V.mul(U,w))),V.mul(U,-w),V.mul(Up,h),{dens:3});for(const[a,e]of[[p,Up],[V.add(p,V.mul(U,w)),Up]])this.quad('paper',a,bk,V.mul(e,h),{dens:3,two:true});this.quad('paper',V.add(p,V.mul(Up,h)),V.mul(U,w),bk,{dens:3})}
  light(p,U,W,L,n,o={}){this.lights.push({...o,p,U,W,L,n:n||V.norm(V.cross(U,W)),A:V.len(V.cross(U,W))})}
}
// 선반 쌓기 방식으로 라이트맵 자리를 잡는다
export function packCharts(charts,size){
  const order=charts.map((_,i)=>i).sort((a,b)=>charts[b].nv-charts[a].nv||charts[b].nu-charts[a].nu);let x=0,y=0,row=0;
  for(const i of order){const c=charts[i];if(x+c.nu+1>size){x=0;y+=row+1;row=0}c.x=x;c.y=y;x+=c.nu+1;row=Math.max(row,c.nv)}
  return y+row+1}
