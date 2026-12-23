import {chromium} from 'playwright-core';
const out=process.argv[2];
const b=await chromium.launch({channel:'chrome',args:['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:1600,height:1000}});
await p.goto('https://hub-3d-1214-uoniti.vercel.app/?mode=3d#floor=B1',{waitUntil:'domcontentloaded',timeout:60000});
await p.waitForTimeout(25000);
const js=t=>p.evaluate(t=>{const e=[...document.querySelectorAll('button,a,[role=button],li,div')].filter(e=>e.children.length<6&&e.innerText&&e.innerText.replace(/\s/g,'').includes(t.replace(/\s/g,''))).sort((a,b)=>a.innerText.length-b.innerText.length)[0];if(!e)return false;e.click();return e.tagName+':'+e.innerText.slice(0,30)},t);
console.log(await js('알겠어요'));await p.waitForTimeout(800);
console.log(await js('지하 1층'));await p.waitForTimeout(12000);
for(const [i,t] of ['히든 스페이스','계단 하부','B1–1F 연결계단'].entries()){console.log(t,await js(t));await p.waitForTimeout(10000);await p.screenshot({path:out+'/team_r'+i+'.png'})}
await b.close();
