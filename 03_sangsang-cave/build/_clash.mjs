import {Geo} from './geo.mjs';
const boxes=[];const ob=Geo.prototype.box;
Geo.prototype.box=function(m,c,s,o={}){const q=Math.abs(Math.sin(o.ry||0))>.99,sx=q?s[2]:s[0],sz=q?s[0]:s[2];if(!o.rz&&(!o.ry||q||Math.abs(Math.sin(o.ry))<.01))boxes.push({m,x0:c[0]-sx/2,x1:c[0]+sx/2,y0:c[1]-s[1]/2,y1:c[1]+s[1]/2,z0:c[2]-sz/2,z1:c[2]+sz/2,st:new Error().stack.split('\n').slice(2).map(l=>l.match(/room_F3\.mjs:(\d+)/)?.[1]).find(Boolean)});return ob.call(this,m,c,s,o)};
const oc=Geo.prototype.cyl;Geo.prototype.cyl=function(m,a,b,r1,r2,o={}){const r=Math.max(r1,r2);boxes.push({m,cyl:1,x0:Math.min(a[0],b[0])-r,x1:Math.max(a[0],b[0])+r,y0:Math.min(a[1],b[1]),y1:Math.max(a[1],b[1]),z0:Math.min(a[2],b[2])-r,z1:Math.max(a[2],b[2])+r,st:new Error().stack.split('\n').slice(2).map(l=>l.match(/room_F3\.mjs:(\d+)/)?.[1]).find(Boolean)});return oc.call(this,m,a,b,r1,r2,o)};
const {buildRoom}=await import('./room_F3.mjs');buildRoom();
const cols=[[16.06,16.86,.13,.93],[16.31,16.61,8.28,8.58],[8.48,8.63,2.85,3.0],[8.48,8.63,4.8,4.96],[24.06,24.66,.23,.83],[24.21,24.51,8.28,8.58]];
const E=.005,out=new Map();
for(const b of boxes){if(b.x1<8.6)continue;if(b.y1<.02)continue;
  const hit=[];for(const c of cols)if(b.x0<c[1]-E&&b.x1>c[0]+E&&b.z0<c[3]-E&&b.z1>c[2]+E)hit.push('col'+c.join('/'));
  if(b.z1>8.725)hit.push('southWall z1='+b.z1.toFixed(3));if(b.x1>24.385)hit.push('eastWall x1='+b.x1.toFixed(3));if(b.z0<.75&&b.x0>17.2)hit.push('northWall z0='+b.z0.toFixed(3));
  if(b.y1>3.0)hit.push('ceil y1='+b.y1.toFixed(2));
  if(hit.length){const k=b.st+' '+b.m+' '+hit.join(',');out.set(k,(out.get(k)||0)+1)}}
for(const[k,n]of out)console.log(n,k);
