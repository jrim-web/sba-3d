const {buildRoom}=await import('./room_ch.mjs');import {buildContext} from './context.mjs';import {MATS} from './mats.mjs';
const r=buildRoom(MATS),c=buildContext(MATS);
for(const [tag,g] of [['room',r],['ctx',c]])for(const[m,p]of Object.entries(g.parts)){const P=p.pos;
  // 삼각형 단위로 영역 안 + 수평면(위/아래) 조각 찾기
  const hits={};for(let i=0;i<p.idx.length;i+=3){const v=[0,1,2].map(k=>p.idx[i+k]*3);const xs=v.map(o=>P[o]),ys=v.map(o=>P[o+1]),zs=v.map(o=>P[o+2]);
    const cx=(xs[0]+xs[1]+xs[2])/3,cy=(ys[0]+ys[1]+ys[2])/3,cz=(zs[0]+zs[1]+zs[2])/3;
    if(cx>4.7&&cx<8.6&&cz>6.0&&cz<8.11&&cy>2.45&&cy<3.98){const k=cy.toFixed(2)+' z'+Math.min(...zs).toFixed(2)+'~'+Math.max(...zs).toFixed(2)+' x'+Math.min(...xs).toFixed(2)+'~'+Math.max(...xs).toFixed(2);hits[k]=1}}
  const ks=Object.keys(hits);if(ks.length)console.log(tag,m,ks.length,ks.slice(0,6).join(' | '))}
