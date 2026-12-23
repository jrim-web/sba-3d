// node build/bake.mjs [spp] [day,eve] — 라이트맵을 CPU 경로추적으로 굽고 out/*.bin 으로 낸다
import fs from 'node:fs';import os from 'node:os';import {Worker} from 'node:worker_threads';import {build} from './bvh.mjs';
import {packCharts,V} from './geo.mjs';const {buildRoom}=await import(process.env.ROOM||'./room.mjs');import {buildContext} from './context.mjs';import {MATS,lin,SUN} from './mats.mjs';
const SPP=+(process.argv[2]||48),MODES=(process.argv[3]||'day,eve').split(','),DK=+(process.env.DK||1.6),doCtx=process.env.CTX!=='0';
const ctx=buildContext(MATS);const t0=Date.now();fs.mkdirSync('out',{recursive:true});
const names=()=>Object.keys(MATS);
async function bake(target,other,name,size,spp,eve){const room=!name.startsWith('ctx');const SET=name.endsWith('line')?'line':'sq',HIDE=SET==='line'?['trimSq','panelSq']:['lineLed'];
  for(const c of target.charts)if(!c.scaled&&room){c.nu=c.nu<=3?c.nu:Math.min(size-2,Math.round(c.nu*DK));c.nv=c.nv<=3?c.nv:Math.min(size-2,Math.round(c.nv*DK));c.scaled=1}
  const H=packCharts(target.charts,size);const h2=Math.ceil(H/4)*4;
  // 장면 삼각형
  const occ=[];let nv=0,ni=0;for(const g of[target,...[].concat(other)])for(const[m,p]of Object.entries(g.parts)){if(MATS[m]?.glass||MATS[m]?.wash||m==='glassFar'||HIDE.includes(m))continue;occ.push([m,p]);nv+=p.pos.length;ni+=p.idx.length}
  const pos=new Float32Array(nv),idx=new Uint32Array(ni);let a=0,b=0;const mt=[];const N=names();for(const[m,p]of occ){pos.set(p.pos,a);const o=a/3;for(let i=0;i<p.idx.length;i++)idx[b+i]=p.idx[i]+o;mt.push([b/3,N.indexOf(m)]);a+=p.pos.length;b+=p.idx.length}
  const tm0=new Uint16Array(ni/3);for(let q=0;q<mt.length;q++)tm0.fill(mt[q][1],mt[q][0],q+1<mt.length?mt[q+1][0]:ni/3);
  const bvh=build(pos,idx),triMat=Uint16Array.from(bvh.ord,t=>tm0[t]);
  const alb=new Float32Array(N.length*3);N.forEach((m,i)=>alb.set((MATS[m].glow?[0,0,0]:(([r,g,b])=>{const y=.2126*r+.7152*g+.0722*b,k=.78;return[r+(y*1.25-r)*k,g+(y*1.25-g)*k,b+(y*1.25-b)*k]})(lin(MATS[m].c))).map(x=>Math.min(.86,x)),i*3));const two=N.map(m=>!!MATS[m].two||m==='glassFar');
  const lights=[...target.lights,...[].concat(other).flatMap(o=>o.lights)].filter(l=>!l.set||l.set===SET).map(l=>({...l,L:l.L*(eve?(l.out?.22:l.ceil?.2:1.4):1),warm:l.warm?1:0,c:V.add(l.p,V.mul(V.add(l.U,l.W),.5)),ext:Math.max(V.len(l.U),V.len(l.W))*.5}));
  // 텍셀 위치
  const W=size,cov=new Uint8Array(W*h2),TP=new Float32Array(W*h2*3),TN=new Float32Array(W*h2*3),TU=new Float32Array(W*h2*3),TV=new Float32Array(W*h2*3),TT=new Uint8Array(W*h2);
  for(const[m,p]of Object.entries(target.parts))for(let t=0;t<p.idx.length;t+=3){const I=[p.idx[t],p.idx[t+1],p.idx[t+2]],ci=p.lm[I[0]*3];if(ci<0)continue;const c=target.charts[ci];
    const q=I.map(i=>[p.lm[i*3+1]*(c.nu-1),p.lm[i*3+2]*(c.nv-1)]),Q=I.map(i=>p.pos.slice(i*3,i*3+3)),M=I.map(i=>p.nor.slice(i*3,i*3+3));
    const d=(q[1][0]-q[0][0])*(q[2][1]-q[0][1])-(q[2][0]-q[0][0])*(q[1][1]-q[0][1]);if(Math.abs(d)<1e-10)continue;
    const e1=V.sub(Q[1],Q[0]),e2=V.sub(Q[2],Q[0]),du=V.mul(V.sub(V.mul(e1,q[2][1]-q[0][1]),V.mul(e2,q[1][1]-q[0][1])),1/d),dv=V.mul(V.sub(V.mul(e2,q[1][0]-q[0][0]),V.mul(e1,q[2][0]-q[0][0])),1/d);
    const x0=Math.max(0,Math.ceil(Math.min(...q.map(z=>z[0]))-.5)),x1=Math.min(c.nu-1,Math.floor(Math.max(...q.map(z=>z[0]))+.5)),y0=Math.max(0,Math.ceil(Math.min(...q.map(z=>z[1]))-.5)),y1=Math.min(c.nv-1,Math.floor(Math.max(...q.map(z=>z[1]))+.5));
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){let w1=((x-q[0][0])*(q[2][1]-q[0][1])-(q[2][0]-q[0][0])*(y-q[0][1]))/d,w2=((q[1][0]-q[0][0])*(y-q[0][1])-(x-q[0][0])*(q[1][1]-q[0][1]))/d,w0=1-w1-w2;const mn=Math.min(w0,w1,w2),o=(c.y+y)*W+c.x+x;const full=mn>-1e-5;if(cov[o]===2||(cov[o]===1&&!full))continue;if(!full&&mn<-1.5)continue;
      if(!full){w0=Math.max(0,w0);w1=Math.max(0,w1);w2=Math.max(0,w2);const s=w0+w1+w2;w0/=s;w1/=s;w2/=s}
      cov[o]=full?2:1;TT[o]=c.two?1:0;const n=V.norm([0,1,2].map(k=>M[0][k]*w0+M[1][k]*w1+M[2][k]*w2));let P=[0,1,2].map(k=>Q[0][k]*w0+Q[1][k]*w1+Q[2][k]*w2);
      // 가장자리 텍셀은 안쪽으로 1/4 텍셀 당긴다
      const ux=x===0?.25:x===c.nu-1?-.25:0,vy=y===0?.25:y===c.nv-1?-.25:0;P=V.add(P,V.add(V.mul(du,ux),V.mul(dv,vy)));
      const ju=ux||!full?.4:.95,jv=vy||!full?.4:.95;TP.set(P,o*3);TN.set(n,o*3);TU.set(V.mul(du,ju),o*3);TV.set(V.mul(dv,jv),o*3)}}
  const list=[];for(let o=0;o<cov.length;o++)if(cov[o])list.push(o);
  const E=new Float32Array(W*h2*4),B=512,jobs=Math.ceil(list.length/B);let next=0,done=0;const nW=Math.max(4,os.cpus().length-4);
  console.log(name,'tri',ni/3,'texel',list.length,'atlas',W,h2,'lights',lights.length,'workers',nW);
  await new Promise(res=>{const mk=i=>{const w=new Worker(new URL('./worker.mjs',import.meta.url),{workerData:{bvh:{N:bvh.N,T:bvh.T},triMat,alb,two,lights,sun:SUN,eve,seed:i*7919+13}});
      const feed=()=>{if(next>=jobs){w.terminate();return}const j=next++,L=list.slice(j*B,(j+1)*B),g=A=>{const r=new Float32Array(L.length*3);L.forEach((o,k)=>r.set(A.subarray(o*3,o*3+3),k*3));return r};w.postMessage({job:j,P:g(TP),N:g(TN),DU:g(TU),DV:g(TV),TW:Uint8Array.from(L,o=>TT[o]),spp})};
      w.on('message',({job,E:e})=>{for(let k=0;k<e.length/4;k++)E.set(e.subarray(k*4,k*4+4),list[job*B+k]*4);if(++done===jobs)res();feed()});w.on('error',e=>{console.error(e);process.exit(1)});feed()};for(let i=0;i<nW;i++)mk(i)});
  // 뒷면을 많이 본 텍셀(물체 속)은 이웃으로 채우고, 조각 안에서만 살짝 다듬는다
  const ok=new Uint8Array(W*h2);for(const o of list)ok[o]=E[o*4+3]>.6?1:0;
  for(const c of target.charts){for(let it=0;it<Math.max(c.nu,c.nv);it++){const add=[];let miss=0;for(let y=0;y<c.nv;y++)for(let x=0;x<c.nu;x++){const o=(c.y+y)*W+c.x+x;if(ok[o])continue;miss++;let s=[0,0,0],n=0;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const X=x+i,Y=y+j;if(X<0||Y<0||X>=c.nu||Y>=c.nv)continue;const q=(c.y+Y)*W+c.x+X;if(ok[q]){n++;for(let k=0;k<3;k++)s[k]+=E[q*4+k]}}if(n)add.push([o,s.map(v=>v/n)])}
      if(!add.length)break;for(const[o,s]of add){E.set(s,o*4);ok[o]=1}}
    // 잡음 제거: 먼저 흐린 안내 그림(3×3)을 만들고, 그 밝기 차로만 경계를 지킨다
    if(c.nu>4&&c.nv>4)for(let pass=0;pass<3;pass++){const nu=c.nu,nv=c.nv,st=1<<pass,A=new Float32Array(nu*nv*3),G=new Float32Array(nu*nv);
      for(let y=0;y<nv;y++)for(let x=0;x<nu;x++){const o=((c.y+y)*W+c.x+x)*4;for(let q=0;q<3;q++)A[(y*nu+x)*3+q]=E[o+q]}
      for(let y=0;y<nv;y++)for(let x=0;x<nu;x++){let s=0,w=0;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const X=x+i,Y=y+j;if(X<0||Y<0||X>=nu||Y>=nv)continue;const g=(i?1:2)*(j?1:2),q=(Y*nu+X)*3;s+=g*Math.sqrt(A[q]+A[q+1]+A[q+2]);w+=g}G[y*nu+x]=s/w}
      const tol=(SPP>70?[.1,.06,.04]:[.16,.1,.07])[pass];for(let y=0;y<nv;y++)for(let x=0;x<nu;x++){const l0=G[y*nu+x]+.1;let s=[0,0,0],w=0;for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){const X=x+i*st,Y=y+j*st;if(X<0||Y<0||X>=nu||Y>=nv)continue;const q=Y*nu+X,g=Math.exp(-(i*i+j*j)/2.6-(((G[q]+.1)/l0-1)/tol)**2);w+=g;for(let z=0;z<3;z++)s[z]+=A[q*3+z]*g}const o=((c.y+y)*W+c.x+x)*4;for(let z=0;z<3;z++)E[o+z]=s[z]/w}}}
  // 내보내기: 8비트 sqrt 부호화(최대 MAX)
  const MAX=16,rgb=Buffer.alloc(W*h2*3);for(let o=0;o<W*h2;o++)for(let k=0;k<3;k++)rgb[o*3+k]=Math.min(255,Math.round(255*Math.sqrt(Math.min(1,Math.max(0,E[o*4+k])/MAX))));
  fs.writeFileSync(`out/${name}.rgb`,rgb);writeGeo(target,name,W,h2);console.log(name,'done',((Date.now()-t0)/1000).toFixed(0)+'s')}
function writeGeo(g,name,W,H){const meta={w:W,h:H,parts:[],solids:g.solids,mob:g.mob||[]},bufs=[];let off=0;const push=a=>{const b=Buffer.from(a.buffer,a.byteOffset,a.byteLength),pad=(4-b.length%4)%4;bufs.push(b,Buffer.alloc(pad));const r=off;off+=b.length+pad;return r};
  const R=name.startsWith('ctx')?100:64;meta.range=R;
  for(const[m,p]of Object.entries(g.parts)){const n=p.pos.length/3,P=new Int16Array(n*3),N=new Int8Array(n*3),U=new Float32Array(n*2),L=new Uint16Array(n*2);
    for(let i=0;i<n*3;i++){P[i]=Math.round(Math.max(-1,Math.min(1,p.pos[i]/R))*32767);N[i]=Math.round(p.nor[i]*127)}U.set(p.uv);for(let i=0;i<n;i++){const ci=p.lm[i*3];if(ci<0)continue;const c=g.charts[ci];L[i*2]=Math.round((c.x+.5+p.lm[i*3+1]*(c.nu-1))/W*65535);L[i*2+1]=Math.round((c.y+.5+p.lm[i*3+2]*(c.nv-1))/H*65535)}
    meta.parts.push({m,n,p:push(P),nr:push(N),u:push(U),l:push(L),i:push(Uint32Array.from(p.idx)),ni:p.idx.length})}
  fs.writeFileSync(`out/${name}.bin`,Buffer.concat(bufs));fs.writeFileSync(`out/${name}.json`,JSON.stringify(meta))}
// ── 12-22 냉장고 입구 대안만 굽는다: 안마다 본 모델에서 그 안의 CLIP 상자 속 삼각형 · 빛을 걷어 내고(가림 · 빛으로만 씀) 대안을 굽는다
const {buildFridge,CLIPS}=await import('./fridge_var.mjs');
const room0=buildRoom();
const cut=C=>{const inC=(x,y,z)=>x>C[0]&&x<C[1]&&y>C[2]&&y<C[3]&&z>C[4]&&z<C[5],parts={};
  for(const[m,p]of Object.entries(room0.parts)){const I=[];for(let t=0;t<p.idx.length;t+=3){const c=[0,1,2].map(k=>(p.pos[p.idx[t]*3+k]+p.pos[p.idx[t+1]*3+k]+p.pos[p.idx[t+2]*3+k])/3);if(!inC(...c))I.push(p.idx[t],p.idx[t+1],p.idx[t+2])}parts[m]={...p,idx:I}}
  return {parts,lights:room0.lights.filter(l=>{const c=V.add(l.p,V.mul(V.add(l.U,l.W),.5));return !inC(...c)})}};
for(const kind of Object.keys(CLIPS))buildFridge(kind);   // 재질 · 글자판은 늘 두 안 모두 등록(일부만 구워도 mats.json 에서 빠지지 않게)
for(const kind of(process.env.KINDS||'mart,silver').split(',')){const F=buildFridge(kind);const room=cut(CLIPS[kind]);
  for(const m of MODES)await bake(F,[room,ctx],`var_${kind}_${m}`,1024,SPP,m==='eve');fs.writeFileSync(`out/var_${kind}_clip.json`,JSON.stringify(CLIPS[kind]))}
fs.writeFileSync('out/mats.json',JSON.stringify(MATS));
