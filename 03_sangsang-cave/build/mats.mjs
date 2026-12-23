// 재질표: 굽기(알베도)와 화면이 같이 쓴다
export const MATS={
 floorIn:{c:'#a9a298',r:.5,tex:'mortar'},lobbyFloor:{c:'#b9b4ab',r:.35,tex:'slab'},pave:{c:'#a8a49c',r:.75,tex:'slab'},paint:{c:'#f3ecdf',r:.9},ceil:{c:'#f1eee7',r:.95,tex:'acoustic'},base:{c:'#8c8a86',r:.6},dark:{c:'#232021',r:.7},trim:{c:'#f3f2ee',r:.6},
 red:{c:'#c9211b',r:.24},redMat:{c:'#c62a1f',r:.6},burg:{c:'#7a1d1c',r:.4},coral:{c:'#dd5a4c',r:.5},vinyl:{c:'#d8685c',r:.4,tex:'vinyl'},vinylRed:{c:'#c9211b',r:.28,tex:'vinyl'},birch:{c:'#e2c397',r:.42,tex:'wood'},ivory:{c:'#f0e8dc',r:.35},vinylPink:{c:'#dc8279',r:.45,tex:'vinyl'},
 oak:{c:'#d3b184',r:.5,tex:'wood'},ply:{c:'#dcc096',r:.6,tex:'ply'},laminate:{c:'#d0483b',r:.3},cream:{c:'#f3ead9',r:.5},
 tileCream:{c:'#efe5d3',r:.14,tex:'tileCream',avg:1},tileRed:{c:'#b9281e',r:.13,tex:'tileDark',avg:1},mosaic:{c:'#7a231d',r:.2,tex:'mosaic',avg:1},
 steel:{c:'#e3e6e9',r:.1,m:.9},ss:{c:'#dfe2e5',r:.2,m:.75},lacq:{c:'#f2eadd',r:.18},tufted:{c:'#b81e18',r:.3,tex:'tuft'},vinylCream:{c:'#efe4d2',r:.36,tex:'vinyl'},milk:{c:'#fff3e2',glow:1.9},counterTop:{c:'#e9e2d5',r:.3,tex:'terrazzo'},black:{c:'#1d1d1f',r:.5},screen:{c:'#20242b',r:.2},
 book:{c:'#a8927c',r:.62,tex:'spine',avg:1},cover:{c:'#b59a80',r:.5,tex:'cover',avg:1},paper:{c:'#f4efe4',r:.8},
 orange:{c:'#e08a3c',r:.5},blue:{c:'#34508f',r:.45},plate:{c:'#fbf7ee',r:.2},plant:{c:'#54743f',r:.8,two:1},soil:{c:'#4a3a2e',r:.9},
 lampIn:{c:'#ffe0b0',glow:3.2},shadeIn:{c:'#fff0d8',glow:1.5},fascia:{c:'#fff1dc',glow:1.05},letter:{c:'#d8211a',glow:1.0},amber:{c:'#ffd09a',glow:1.5},halo:{c:'#ffe2b8',glass:1},neonIv:{c:'#ffe9c8',glow:2.2},glowW:{c:'#fff1da',glow:2.2},panel:{c:'#fff4e4',glow:2.4},neon:{c:'#ff5a3c',glow:2.6},
 inkU:{c:'#3c3d42',unlit:1},
 mus:{c:'#d4a22a',r:.7,tex:'fab'},butter:{c:'#d4a22a',r:.3},butF:{c:'#d4a22a',r:.75,tex:'fab'},cob:{c:'#23408e',r:.3},cobF:{c:'#23408e',r:.75,tex:'fab'},sky:{c:'#a9cfea',r:.5},
 pinkF:{c:'#ebc3b8',r:.8,tex:'fab'},pink:{c:'#ebc3b8',r:.45},sage:{c:'#7a1f1f',r:.3},sageF:{c:'#7a1f1f',r:.75,tex:'fab'},ter:{c:'#9e2b25',r:.4},terF:{c:'#9e2b25',r:.8,tex:'fab'},
 redF:{c:'#c8281e',r:.72,tex:'fab'},redP:{c:'#c63a2a',r:.3},crF:{c:'#f2ebdd',r:.78,tex:'fab'},cr:{c:'#f2ebdd',r:.35},ink:{c:'#1d1d1f',r:.45},cork:{c:'#c99a63',r:.85,tex:'mortar'},plinth:{c:'#e3e6e9',r:.1,m:.9},
 lino:{c:'#efe2cb',r:.55,tex:'mortar'},chips:{c:'#ece6dc',r:.22,tex:'chips',avg:1},checkB:{c:'#8890a8',r:.25,tex:'checkB',avg:1},floorMk:{c:'#f1e9dc',r:.4,tex:'mortar'},
 stripeB:{c:'#8f9fe0',r:.5,tex:'stripeB',avg:1},stripeR:{c:'#e48b84',r:.45,tex:'stripeR',avg:1},carpetP:{c:'#6e1e22',r:.92,tex:'fab'},matG:{c:'#8c8780',r:.9,tex:'fab'},wallP:{c:'#b9737a',r:.85},wallB:{c:'#f2ebdd',r:.6},
 lband:{c:'#ffe2b0',glow:4.2},screenG:{c:'#bfe3ff',glow:1.7},vendG:{c:'#fff2cf',glow:1.5},fridgeG:{c:'#eaf6ff',glow:1.4},peep:{c:'#3a2a34',r:.3},
 // v3 — 레퍼런스 기준 다색 레트로 팝
 skyB:{c:'#9cc3e4',r:.3},skyRes:{c:'#b3cfe6',r:.3,tex:'mortar'},violet:{c:'#3d3470',r:.6},skyF:{c:'#7fa9d6',r:.9,tex:'fab'},ultra:{c:'#2c3a86',r:.55},ultraF:{c:'#2a3780',r:.9,tex:'fab'},tomato:{c:'#d8402e',r:.35},tomF:{c:'#d4452f',r:.78,tex:'fab'},
 ora:{c:'#f08a2c',r:.3},oraF:{c:'#f08a2c',r:.75,tex:'fab'},yel:{c:'#e8b23a',r:.35},yelF:{c:'#e3ad3a',r:.8,tex:'fab'},sageG:{c:'#8db58a',r:.3},sageGF:{c:'#8db58a',r:.75,tex:'fab'},
 pinkS:{c:'#f2b5b0',r:.35},pinkSF:{c:'#f2b5b0',r:.78,tex:'fab'},terr:{c:'#c9603a',r:.5},terrF:{c:'#c9603a',r:.85,tex:'fab'},
 tileS:{c:'#35529c',r:.15,tex:'tileS',avg:1},peg:{c:'#f2a060',r:.4,tex:'peg',avg:1},checkO:{c:'#f4b98a',r:.25,tex:'checkO',avg:1},pixB:{c:'#a9b9d6',r:.2,tex:'pixB',avg:1},pixA:{c:'#b9c3cf',r:.2,tex:'pixA',avg:1},
 lin:{c:'#fff6e6',glow:2.6},neonO:{c:'#ffb070',glow:1.8},
 film0:{c:'#9cc3e4',glass:1},film1:{c:'#f2c33c',glass:1},film2:{c:'#f2b5b0',glass:1},film3:{c:'#f08a2c',glass:1},
 walnut:{c:'#6b4430',r:.45,tex:'wood'},brass:{c:'#c9a45a',r:.2,m:.85},ceilR:{c:'#8e2a26',r:.9},pixR:{c:'#d98a80',r:.2,tex:'pixR',avg:1},
 vblue:{c:'#4a6184',r:.6},vblueF:{c:'#465d80',r:.85,tex:'fab'},navyD:{c:'#2c305c',r:.45},navyDF:{c:'#2b2f59',r:.88,tex:'fab'},must:{c:'#c4922a',r:.6},mustF:{c:'#bf8e2c',r:.82,tex:'fab'},olive:{c:'#77763a',r:.42},oliveF:{c:'#727238',r:.86,tex:'fab'},orangeB:{c:'#cf6a2c',r:.36},orangeBF:{c:'#c9662b',r:.82,tex:'fab'},pinkD:{c:'#d8908a',r:.4},pinkDF:{c:'#d18a84',r:.85,tex:'fab'},sigRed:{c:'#b8392a',r:.32},
 mustGlow:{c:'#f3c766',glow:1.5},
 verm:{c:'#d4402b',r:.26},vermG:{c:'#d4402b',r:.14},mustG:{c:'#dfa92f',r:.18},cobaltG:{c:'#2f4d9c',r:.16},vermF:{c:'#cf3f2b',r:.8,tex:'fab'},cobalt:{c:'#2f4d9c',r:.32},cobaltF:{c:'#2e4a96',r:.86,tex:'fab'},tang:{c:'#ec8a32',r:.34},tangF:{c:'#e6862f',r:.82,tex:'fab'},vpink:{c:'#e2a39f',r:.4},vpinkF:{c:'#dc9d99',r:.86,tex:'fab'},mustY:{c:'#dfa92f',r:.34},mustYF:{c:'#d9a42e',r:.82,tex:'fab'},oliveG:{c:'#7c8a3c',r:.36},oliveGF:{c:'#778538',r:.86,tex:'fab'},skyV:{c:'#9bbde0',r:.34},skyVF:{c:'#94b6da',r:.86,tex:'fab'},
 ceilFab:{c:'#eee8dd',r:.95,tex:'fab'},glass:{c:'#dfe9ea',glass:1},showGlass:{c:'#eef4f4',glass:1}};
export const lin=h=>[1,3,5].map(i=>{const c=parseInt(h.slice(i,i+2),16)/255;return c<=.04045?c/12.92:((c+.055)/1.055)**2.4});
export const SUN=(()=>{const d=[.52,.62,.58],l=Math.hypot(...d);return d.map(x=>x/l)})();
// 글자판(빛나는 판): 화면에서 캔버스로 그린다
export function label(name,o){MATS['L:'+name]={c:'#ffffff',glow:o.glow??1.15,label:o,...(o.bg==='none'?{glass:1}:{})};return 'L:'+name}
