// node build/shot1217.mjs <html> <outdir> <jobs.json>
// job: {name,pos,tgt,fov,w,h, up?, clip?:[h,xmin,xmax,zmin,zmax], expo?, proj?:{mode:'pano'|'walls', pano?:png, N?,E?,S?,W?:png}}
// 원본 모델은 건드리지 않고, 캡처 순간 페이지 안에서만 투사면을 더한다.
import {chromium} from 'playwright-core';import {pathToFileURL} from 'node:url';import path from 'node:path';import fs from 'node:fs';
const[,,f,o,jf]=process.argv;fs.mkdirSync(o,{recursive:true});const jobs=JSON.parse(fs.readFileSync(jf,'utf8'));
const b=await chromium.launch({channel:'chrome',args:['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:1600,height:900}});
p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>{if(m.type()==='error')console.log('CONSOLE',m.text())});
await p.goto(pathToFileURL(path.resolve(f)).href);await p.waitForFunction('window.__app?.ready',null,{timeout:180000});await p.evaluate(()=>__app.setMode('day'));
const du=fp=>'data:image/png;base64,'+fs.readFileSync(fp).toString('base64');
for(const j of jobs){const t0=Date.now();
  const proj=j.proj?{mode:j.proj.mode,img:Object.fromEntries(Object.entries(j.proj).filter(([k])=>k!=='mode'&&k!=='gain').map(([k,v])=>[k,du(v)]))}:null;
  const u=await p.evaluate(async(j)=>{const T=await import('three');const A=__app,c=A.camera,r=A.renderer;
    // 이전 투사 제거
    A.scene.children.filter(x=>x.userData?.proj1217).forEach(x=>{A.scene.remove(x);x.traverse(m=>{m.geometry?.dispose();m.material?.map?.dispose();m.material?.dispose()})});
    if(!window.__e0)window.__e0=r.toneMappingExposure;r.toneMappingExposure=j.expo??window.__e0;
    A.goView(0);const cp=r.clippingPlanes;
    if(j.clip){const[h,x0,x1,z0,z1]=j.clip;cp[0].constant=h;cp[1].constant=-x0;cp[2].constant=x1;cp[3].constant=-z0;cp[4].constant=z1}else cp.forEach(pl=>pl.constant=1000);
    if(j.proj){const H=4.7,LN=27.22,LE=15.28;const OFF={N:0,E:LN,S:LN+LE,W:2*LN+LE},PER=2*(LN+LE),LEN={N:LN,E:LE,S:LN,W:LE};
      // [벽, 시작xz, 끝xz, y0, y1, 벽 시작점부터 거리 t0, t1]
      const SEG=[['N',[1.29,20.232],[16.06,20.232],0,H,0,14.77],['N',[19.95,21.428],[26.54,21.428],2.66,H,18.66,25.25],['N',[26.54,20.808],[28.51,20.808],2.42,H,25.25,27.22],
        ['E',[28.498,20.22],[28.498,35.5],0,H,0,LE],['S',[28.51,35.488],[1.29,35.488],0,H,0,LN],['W',[1.302,35.5],[1.302,20.22],0,H,0,LE]];
      const g=new T.Group();g.userData.proj1217=1;
      const load=src=>new Promise(res=>{const im=new Image();im.onload=()=>{const tx=new T.Texture(im);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=8;tx.generateMipmaps=true;tx.needsUpdate=true;res(tx)};im.src=src});
      const tex={};for(const k of Object.keys(j.proj.img))tex[k]=await load(j.proj.img[k]);
      for(const[k,a,bb,y0,y1,t0,t1]of SEG){let tx,u0,u1;
        if(tex.pano){tx=tex.pano;u0=(OFF[k]+t0)/PER;u1=(OFF[k]+t1)/PER}else{tx=tex[k];u0=t0/LEN[k];u1=t1/LEN[k]}
        const v0=y0/H,v1=y1/H,geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute([a[0],y0,a[1],bb[0],y0,bb[1],bb[0],y1,bb[1],a[0],y1,a[1]],3));
        geo.setAttribute('uv',new T.Float32BufferAttribute([u0,v0,u1,v0,u1,v1,u0,v1],2));geo.setIndex([0,1,2,0,2,3]);
        const m=new T.Mesh(geo,new T.MeshBasicMaterial({map:tx,toneMapped:false,side:T.DoubleSide,fog:false}));m.material.color.setScalar(j.proj.gain??1);g.add(m)}
      A.scene.add(g)}
    c.up.set(...(j.up||[0,1,0]));c.position.set(...j.pos);c.lookAt(...j.tgt);c.fov=j.fov;c.updateProjectionMatrix();
    const out=A.capture(j.w||2560,j.h||1440);c.up.set(0,1,0);return out},{...j,proj:proj&&{...proj,gain:j.proj.gain}});
  fs.writeFileSync(`${o}/c_${j.name}.png`,Buffer.from(u.split(',')[1],'base64'));console.log(j.name,Date.now()-t0,'ms')}
await b.close();
