const {buildRoom}=await import('./room_ch.mjs');import {buildContext} from './context.mjs';import {MATS} from './mats.mjs';
const r=buildRoom(MATS),c=buildContext(MATS);
const PTS={1:[7.93,0.733,1.056],2:[8.955,2.722,5.47],3:[10.574,0.01,7.93],4:[24.188,1.041,4.925],5:[18.845,1.529,1.215],6:[19.671,1.556,1.215],7:[19.046,2.752,4.393],8:[15.956,1.742,8.304]};
for(const [n,q] of Object.entries(PTS)){const out=[];
 for(const [tag,g] of [['room',r],['ctx',c]])for(const[m,p]of Object.entries(g.parts)){const P=p.pos;let best=1e9,bb=null;
  for(let i=0;i<p.idx.length;i+=3){const v=[0,1,2].map(k=>p.idx[i+k]*3);const xs=v.map(o=>P[o]),ys=v.map(o=>P[o+1]),zs=v.map(o=>P[o+2]);
   const dx=Math.max(Math.min(...xs)-q[0],0,q[0]-Math.max(...xs)),dy=Math.max(Math.min(...ys)-q[1],0,q[1]-Math.max(...ys)),dz=Math.max(Math.min(...zs)-q[2],0,q[2]-Math.max(...zs));const d=Math.hypot(dx,dy,dz);
   if(d<best){best=d;bb=[Math.min(...xs),Math.max(...xs),Math.min(...ys),Math.max(...ys),Math.min(...zs),Math.max(...zs)].map(x=>x.toFixed(2)).join(',')}}
  if(best<.03)out.push(`${tag}:${m} d${best.toFixed(3)} tri[${bb}]`)}
 console.log('#'+n,q.join(','),'\n  '+out.join('\n  '))}
