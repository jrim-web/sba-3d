// 재질표: 굽기(알베도)와 화면이 같이 쓴다
export const MATS={
 floorIn:{c:'#b3ada2',r:.5,tex:'mortar'},paint:{c:'#f1eee8',r:.9},base:{c:'#8c8a86',r:.6},roofTop:{c:'#a5a29b',r:.9},
 frame:{c:'#3b3e41',r:.42,m:.55},frameDark:{c:'#2c2e30',r:.4,m:.55},steel:{c:'#b9bbbd',r:.28,m:.95},bronze:{c:'#54575a',r:.36,m:.75},metalBlk:{c:'#222325',r:.45,m:.4},
 trim:{c:'#f3f2ee',r:.6},dark:{c:'#1d1e1f',r:.7},louver:{c:'#dcdbd6',r:.6},speaker:{c:'#d5d4cf',r:.8},
 curtain:{c:'#dfd4bf',r:.95,tex:'linen'},curtainHead:{c:'#e8dfcc',r:.85},alu:{c:'#c3c5c6',r:.32,m:.7},white:{c:'#f7f7f5',r:.5},pouf:{c:'#e9e0cc',r:.5,tex:'leather'},poufSeam:{c:'#ddd2bb',r:.45},cushion:{c:'#e6dfd1',r:.95,tex:'weave'},book1:{c:'#46566b',r:.6},book2:{c:'#c9704a',r:.6},mug:{c:'#e9e4da',r:.3},coffee:{c:'#3a2416',r:.2},
 rug:{c:'#4b5468',r:1,tex:'carpet'},rugLine:{c:'#b9ab8d',r:1},softBlk:{c:'#1f2022',r:.85},softIn:{c:'#e8e6e0',r:.8},
 ink:{c:'#3c3d42',unlit:1},glass:{c:'#dfe9ea',glass:1},panel:{c:'#fff6e8',glow:2.6},softFace:{c:'#fff3e0',glow:2.6},signFace:{c:'#fff4df',glow:3.4},cove:{c:'#fff1dc',glow:3.4},
 tactile:{c:'#d9b64a',r:.7,tex:'dots'},band:{c:'#ffffff',glass:1,band:1},paveN:{c:'#c4c0b9',r:.72,tex:'slabN'},
 paveA:{c:'#cbc7c1',r:.7,tex:'bond'},paveB:{c:'#c4c0b9',r:.72,tex:'slab'}};
export const lin=h=>[1,3,5].map(i=>{const c=parseInt(h.slice(i,i+2),16)/255;return c<=.04045?c/12.92:((c+.055)/1.055)**2.4});
export const SUN=(()=>{const d=[.38,.74,-.56],l=Math.hypot(...d);return d.map(x=>x/l)})();
