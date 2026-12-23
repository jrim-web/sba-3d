import {chromium} from 'playwright-core';
const out=process.argv[2];
const b=await chromium.launch({channel:'chrome',args:['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:1600,height:1000}});
await p.goto('https://hub-3d-1214-uoniti.vercel.app/?mode=3d#floor=B1',{waitUntil:'domcontentloaded',timeout:60000});
await p.waitForTimeout(25000);
const js=t=>p.evaluate(t=>{const e=[...document.querySelectorAll('button')].filter(e=>e.innerText&&e.innerText.replace(/\s/g,'').startsWith(t.replace(/\s/g,''))).sort((a,b)=>a.innerText.length-b.innerText.length)[0];if(!e)return false;e.click();return e.innerText.replace(/\s+/g,' ').slice(0,40)},t);
const btns=()=>p.evaluate(()=>[...document.querySelectorAll('button')].map(e=>e.innerText.replace(/\s+/g,' ').trim()).filter(Boolean).join(' | '));
const S=async n=>{await p.waitForTimeout(9000);await p.screenshot({path:out+'/t3_'+n+'.png'})};
console.log(await js('알겠어요'));await p.waitForTimeout(800);
console.log(await js('B1'));await p.waitForTimeout(10000);
// history 3 views via group
console.log(await js('역사전시실유구'));await S('h1');
for(let i=2;i<=3;i++){console.log(await js('›'));await S('h'+i)}
console.log(await js('연결계단B1'));await S('s1');
for(let i=2;i<=4;i++){console.log(await js('›'));await S('s'+i)}
console.log(await js('B1 메인홀 복도'));await S('mh');
console.log(await js('역사전시실 전시 인트로'));await S('intro');
console.log(await js('층 위에서'));await S('b1top');
console.log(await js('1F'));await p.waitForTimeout(12000);
console.log('1F:',await btns());await S('f1top');
await b.close();
