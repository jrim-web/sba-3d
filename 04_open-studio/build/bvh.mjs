// 작은 자체 BVH: 공유 배열에 평평하게 담아 워커마다 복사 없이 쓴다
export function build(pos,idx,leaf=4){
  const n=idx.length/3,bb=new Float32Array(n*6),ce=new Float32Array(n*3),ord=new Uint32Array(n);
  for(let t=0;t<n;t++){ord[t]=t;for(let k=0;k<3;k++){const a=pos[idx[t*3]*3+k],b=pos[idx[t*3+1]*3+k],c=pos[idx[t*3+2]*3+k];bb[t*6+k]=Math.min(a,b,c);bb[t*6+3+k]=Math.max(a,b,c);ce[t*3+k]=(bb[t*6+k]+bb[t*6+3+k])/2}}
  const N=new Float32Array(new SharedArrayBuffer(n*2*32)),I=new Int32Array(N.buffer);let nn=1;const st=[[0,0,n]];const B=16;
  const grow=(o,b,t)=>{for(let k=0;k<3;k++){if(b[t*6+k]<o[k])o[k]=b[t*6+k];if(b[t*6+3+k]>o[3+k])o[3+k]=b[t*6+3+k]}};const E=()=>[1e9,1e9,1e9,-1e9,-1e9,-1e9];const area=o=>{const x=o[3]-o[0],y=o[4]-o[1],z=o[5]-o[2];return x<0?0:x*y+y*z+z*x};
  while(st.length){const[id,s,e]=st.pop(),o=E(),co=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(let i=s;i<e;i++){const t=ord[i];grow(o,bb,t);for(let k=0;k<3;k++){const c=ce[t*3+k];if(c<co[k])co[k]=c;if(c>co[3+k])co[3+k]=c}}
    const p=id*8;N[p]=o[0];N[p+1]=o[1];N[p+2]=o[2];N[p+4]=o[3];N[p+5]=o[4];N[p+6]=o[5];
    let best=(e-s)*area(o),ax=-1,cut=0;if(e-s>leaf)for(let k=0;k<3;k++){const w=co[3+k]-co[k];if(w<1e-6)continue;const bins=[...Array(B)].map(E),cn=new Array(B).fill(0);for(let i=s;i<e;i++){const t=ord[i],q=Math.min(B-1,(ce[t*3+k]-co[k])/w*B|0);cn[q]++;grow(bins[q],bb,t)}
      const R=[];let a=E(),c=0;for(let q=B-1;q>0;q--){c+=cn[q];const x=bins[q];for(let j=0;j<3;j++){a[j]=Math.min(a[j],x[j]);a[3+j]=Math.max(a[3+j],x[3+j])}R[q]=[c,area(a)]}a=E();c=0;for(let q=0;q<B-1;q++){c+=cn[q];const x=bins[q];for(let j=0;j<3;j++){a[j]=Math.min(a[j],x[j]);a[3+j]=Math.max(a[3+j],x[3+j])}const cost=c*area(a)+R[q+1][0]*R[q+1][1]+area(o)*.5;if(c&&R[q+1][0]&&cost<best){best=cost;ax=k;cut=q}}}
    let m;if(ax<0){if(e-s<=12){I[p+3]=s;I[p+7]=e-s;continue}m=(s+e)>>1}else{const w=co[3+ax]-co[ax];let i=s,j=e-1;while(i<=j){if(Math.min(B-1,(ce[ord[i]*3+ax]-co[ax])/w*B|0)<=cut)i++;else{const t=ord[i];ord[i]=ord[j];ord[j--]=t}}m=i;if(m===s||m===e)m=(s+e)>>1}
    const l=nn;nn+=2;I[p+3]=l;I[p+7]=0;st.push([l,s,m],[l+1,m,e])}
  const T=new Float32Array(new SharedArrayBuffer(n*48));for(let i=0;i<n;i++){const t=ord[i],a=idx[t*3]*3,b=idx[t*3+1]*3,c=idx[t*3+2]*3,q=i*12;const e1=[0,1,2].map(k=>pos[b+k]-pos[a+k]),e2=[0,1,2].map(k=>pos[c+k]-pos[a+k]);let x=e1[1]*e2[2]-e1[2]*e2[1],y=e1[2]*e2[0]-e1[0]*e2[2],z=e1[0]*e2[1]-e1[1]*e2[0];const l=Math.hypot(x,y,z)||1;T.set([pos[a],pos[a+1],pos[a+2],x/l,...e1,y/l,...e2,z/l],q)}
  return{N,T,ord}}
export function tracer({N,T}){const I=new Int32Array(N.buffer),S=new Int32Array(96);const H={t:0,i:-1,x:0,y:0,z:0};
  // any=true 면 막힘 여부만
  return(ox,oy,oz,dx,dy,dz,far,any)=>{const ix=1/(dx||1e-12),iy=1/(dy||1e-12),iz=1/(dz||1e-12);let sp=0,id=0,best=far,hit=-1;
    const bx=(p)=>{const x0=(N[p]-ox)*ix,x1=(N[p+4]-ox)*ix,y0=(N[p+1]-oy)*iy,y1=(N[p+5]-oy)*iy,z0=(N[p+2]-oz)*iz,z1=(N[p+6]-oz)*iz;const a=Math.max(Math.min(x0,x1),Math.min(y0,y1),Math.min(z0,z1),0),b=Math.min(Math.max(x0,x1),Math.max(y0,y1),Math.max(z0,z1),best);return a<=b?a:1e9};
    if(bx(0)===1e9)return null;
    for(;;){const p=id*8,c=I[p+7];if(c>0){for(let i=I[p+3],e=i+c;i<e;i++){const q=i*12,ax=T[q+4],ay=T[q+5],az=T[q+6],cx=T[q+8],cy=T[q+9],cz=T[q+10];const px=dy*cz-dz*cy,py=dz*cx-dx*cz,pz=dx*cy-dy*cx,det=ax*px+ay*py+az*pz;if(det<1e-12&&det>-1e-12)continue;const f=1/det,sx=ox-T[q],sy=oy-T[q+1],sz=oz-T[q+2],u=f*(sx*px+sy*py+sz*pz);if(u<0||u>1)continue;const qx=sy*az-sz*ay,qy=sz*ax-sx*az,qz=sx*ay-sy*ax,v=f*(dx*qx+dy*qy+dz*qz);if(v<0||u+v>1)continue;const t=f*(cx*qx+cy*qy+cz*qz);if(t>1e-5&&t<best){if(any)return H;best=t;hit=i}}
        if(!sp)break;id=S[--sp];continue}
      const l=I[p+3],a=bx(l*8),b=bx(l*8+8);if(a===1e9&&b===1e9){if(!sp)break;id=S[--sp]}else if(b===1e9)id=l;else if(a===1e9)id=l+1;else if(a<b){S[sp++]=l+1;id=l}else{S[sp++]=l;id=l+1}}
    if(hit<0)return null;H.t=best;H.i=hit;H.x=ox+dx*best;H.y=oy+dy*best;H.z=oz+dz*best;return H}}
