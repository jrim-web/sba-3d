// 검수용: 평면 절단(y=1.2), 천장 기구(아래에서 본 것), 필로티측 입면 선
import fs from 'node:fs';import {buildRoom} from './room.mjs';
const out={};const g=buildRoom('closed'),skip=/curtain|white|cushion|softBlk|softIn|softFace|metalBlk|rug|paper|ink|book|mug|coffee|signFace|bronze/;
const slice=(G,y,rx)=>{const S=[];for(const[m,p]of Object.entries(G.parts)){if(rx.test(m))continue;for(let t=0;t<p.idx.length;t+=3){const v=[0,1,2].map(k=>p.pos.slice(p.idx[t+k]*3,p.idx[t+k]*3+3)),q=[];for(let k=0;k<3;k++){const a=v[k],b=v[(k+1)%3];if((a[1]-y)*(b[1]-y)<0){const s=(y-a[1])/(b[1]-a[1]);q.push([a[0]+(b[0]-a[0])*s,a[2]+(b[2]-a[2])*s])}}if(q.length===2)S.push([m,...q[0],...q[1]])}}return S};
out.plan=slice(g,1.2,skip);out.planOpen=slice(buildRoom('live'),1.2,skip);
const ed=(G,flt,pr)=>{const S=[];for(const[m,p]of Object.entries(G.parts))for(let t=0;t<p.idx.length;t+=3){const v=[0,1,2].map(k=>p.pos.slice(p.idx[t+k]*3,p.idx[t+k]*3+3));if(!flt(m,v))continue;S.push([m,v.map(pr)])}return S};
out.ceil=ed(g,(m,v)=>/panel|trim|steel|speaker|paint/.test(m)&&v.every(p=>p[1]>3.45&&p[1]<3.501)&&!(m==='paint'&&Math.abs(v[0][0]-v[1][0])>3),p=>[p[0],p[2]]);
out.elev=ed(g,(m,v)=>/frame|frameDark|glass/.test(m)&&v.every(p=>p[2]<.21&&p[2]>-.01),p=>[p[0],p[1]]);
fs.writeFileSync('out/lines.json',JSON.stringify(out));console.log(out.plan.length,out.ceil.length,out.elev.length)
