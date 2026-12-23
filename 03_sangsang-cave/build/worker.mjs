import {parentPort,workerData as D} from 'node:worker_threads';import {tracer} from './bvh.mjs';
const tr=tracer(D.bvh),TT=D.bvh.T,triMat=D.triMat,alb=D.alb,L=D.lights,SUN=D.sun;const hit=(p,d,far,any)=>tr(p[0],p[1],p[2],d[0],d[1],d[2],far,any);
let s=D.seed;const rnd=()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const EVE=!!D.eve;const sky=d=>{const y=d[1];if(EVE){const k=Math.pow(1-Math.max(0,y),3);return y<0?[.05,.05,.06]:[.13+k*.3,.17+k*.22,.32+k*.14]}if(y<0)return[1.3,1.27,1.2];const k=Math.pow(1-y,2.5);return[3.1+k*1.4,3.22+k*1.25,3.6+k*.8]};
let GT=1;const GT1=+(process.env.GT1||1);const PC=[4096,0];const W=new Float64Array(L.length);
function nee(p,n,out,thr){ // 직접광 1표본: 세기·거리·각도로 고른다
  let sum=0;for(let i=0;i<L.length;i++){const l=L[i],dx=l.c[0]-p[0],dy=l.c[1]-p[1],dz=l.c[2]-p[2],d2=dx*dx+dy*dy+dz*dz;const cl=-(dx*l.n[0]+dy*l.n[1]+dz*l.n[2]),cn=dx*n[0]+dy*n[1]+dz*n[2]+l.ext;sum+=cl>0&&cn>0&&(!l.zb||(p[0]>l.zb[0]&&p[0]<l.zb[1]&&p[2]>l.zb[2]&&p[2]<l.zb[3]&&(l.zb.length<6||(p[1]>l.zb[4]&&p[1]<l.zb[5]))))?l.L*l.A*cl*(cn+.05)/(d2*d2+.02):0;W[i]=sum}
  if(sum>0){const r=rnd()*sum;let i=0;while(W[i]<r)i++;const pr=(W[i]-(i?W[i-1]:0))/sum,l=L[i],a=rnd(),b=rnd();const q=[l.p[0]+l.U[0]*a+l.W[0]*b-p[0],l.p[1]+l.U[1]*a+l.W[1]*b-p[1],l.p[2]+l.U[2]*a+l.W[2]*b-p[2]],d2=q[0]*q[0]+q[1]*q[1]+q[2]*q[2],d=Math.sqrt(d2),w=[q[0]/d,q[1]/d,q[2]/d],cn=w[0]*n[0]+w[1]*n[1]+w[2]*n[2],cl=-(w[0]*l.n[0]+w[1]*l.n[1]+w[2]*l.n[2]);
    if(cn>0&&cl>0&&!hit(p,w,d-.012,true)){const e=Math.min(24,l.L*l.A*cn*cl/Math.max(d2,.004)/pr);out[0]+=thr[0]*e;out[1]+=thr[1]*e*(l.warm?.84:.965);out[2]+=thr[2]*e*(l.warm?.6:.91)}}
  const j=[SUN[0]+(rnd()-.5)*.03,SUN[1]+(rnd()-.5)*.03,SUN[2]+(rnd()-.5)*.03],cs=j[0]*n[0]+j[1]*n[1]+j[2]*n[2];if(!EVE&&cs>0&&!hit(p,j,300,true)){out[0]+=thr[0]*cs*10*GT;out[1]+=thr[1]*cs*9.3*GT;out[2]+=thr[2]*cs*8.2*GT}}
function cosDir(n){const u=rnd()*2-1,a=rnd()*6.2831853,q=Math.sqrt(1-u*u);let x=n[0]+q*Math.cos(a),y=n[1]+q*Math.sin(a),z=n[2]+u;const l=Math.hypot(x,y,z)||1;return[x/l,y/l,z/l]}
function path(p,n,out){ // out 에 조도(E) 누적
  GT=p[1]>5.3?GT1:1;const thr=[1,1,1];nee(p,n,out,thr);let back=0;
  for(let b=0;b<4;b++){const d=cosDir(n),h=hit(p,d,300);if(!h){const c=sky(d);for(let k=0;k<3;k++)out[k]+=thr[k]*Math.PI*c[k]*GT;break}
    const q=h.i*12;let m=[TT[q+3],TT[q+7],TT[q+11]];const bf=m[0]*d[0]+m[1]*d[1]+m[2]*d[2]>0;if(bf){if(b===0&&!D.two[triMat[h.i]])back=1;m=[-m[0],-m[1],-m[2]]}
    const A=triMat[h.i]*3;p=[h.x+m[0]*.0015,h.y+m[1]*.0015,h.z+m[2]*.0015];n=m;for(let k=0;k<3;k++)thr[k]*=alb[A+k];
    if(b<3)nee(p,n,out,thr);if(Math.max(...thr)<.02)break}
  return back}
parentPort.on('message',({job,P,N,DU,DV,TW,spp})=>{const n=P.length/3,E=new Float32Array(n*4);
  for(let i=0;i<n;i++){const o=i*3;const run=sg=>{const out=[0,0,0];let bk=0;const nn=[N[o]*sg,N[o+1]*sg,N[o+2]*sg];
      for(let k=0;k<spp;k++){const a=rnd()-.5,b=rnd()-.5;bk+=path([P[o]+DU[o]*a+DV[o]*b+nn[0]*.002,P[o+1]+DU[o+1]*a+DV[o+1]*b+nn[1]*.002,P[o+2]+DU[o+2]*a+DV[o+2]*b+nn[2]*.002],nn,out)}return[out[0]/spp,out[1]/spp,out[2]/spp,1-bk/spp]};
    let r=run(1);if(TW[i]){const q=run(-1);if(q[0]+q[1]+q[2]>r[0]+r[1]+r[2])r=q;r[3]=1}
    E.set(r,i*4)}
  parentPort.postMessage({job,E},[E.buffer])});
