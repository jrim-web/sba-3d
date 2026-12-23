// 1217f: 메탈메쉬 · 와이어넷을 가는 선(무광 SST, unlit 양면)으로 그린다 — 알파 텍스처 대신(뷰어 수정 없이)
// tri: 평면 위 세 점, O: 무늬 정렬 원점(같은 면은 같은 O), sp: 선 간격, angs: 선 방향(수평 기준 rad), w: 선 굵기
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nrm=a=>{const l=Math.hypot(...a)||1;return[a[0]/l,a[1]/l,a[2]/l]};
export function wireTri(g,m,tri,O,sp,angs,w){const n=nrm(crs(sub(tri[1],tri[0]),sub(tri[2],tri[0])));let u=crs([0,1,0],n);if(Math.hypot(...u)<1e-6)u=[1,0,0];u=nrm(u);const v=crs(n,u);
  const q=p=>{const d=sub(p,O);return[dot(d,u),dot(d,v)]},T=tri.map(q),X=(a,b)=>[O[0]+u[0]*a+v[0]*b,O[1]+u[1]*a+v[1]*b,O[2]+u[2]*a+v[2]*b];let k=0;
  for(const an of angs){const nn=[-Math.sin(an),Math.cos(an)],pr=T.map(p=>p[0]*nn[0]+p[1]*nn[1]),c0=Math.ceil(Math.min(...pr)/sp)*sp,c1=Math.max(...pr);
    for(let c=c0;c<c1;c+=sp){const pts=[];for(let i=0;i<3;i++){const P=T[i],Q=T[(i+1)%3],fp=pr[i]-c,fq=pr[(i+1)%3]-c;if(fp*fq<0||(fp===0&&fq!==0)){const t=fp/(fp-fq);pts.push([P[0]+(Q[0]-P[0])*t,P[1]+(Q[1]-P[1])*t])}}
      if(pts.length<2)continue;const s0=X(...pts[0]),s1=X(...pts[1]),U=sub(s1,s0);if(Math.hypot(...U)<.005)continue;const ac=[(u[0]*nn[0]+v[0]*nn[1])*w,(u[1]*nn[0]+v[1]*nn[1])*w,(u[2]*nn[0]+v[2]*nn[1])*w];
      g.quad(m,[s0[0]-ac[0]/2,s0[1]-ac[1]/2,s0[2]-ac[2]/2],U,ac,{unlit:true});g.quad(m,[s0[0]+ac[0]/2,s0[1]+ac[1]/2,s0[2]+ac[2]/2],U,[-ac[0],-ac[1],-ac[2]],{unlit:true});k++}}return k}
