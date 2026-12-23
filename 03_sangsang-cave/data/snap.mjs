import {chromium} from '../../culture-gourmet/node_modules/playwright/index.mjs';
const [,,html,png,w,h]=process.argv;const b=await chromium.launch({channel:'chrome'});const p=await b.newPage({viewport:{width:+w,height:+h},deviceScaleFactor:1.5});
await p.goto('file:///'+html.replace(/\\/g,'/'));await p.waitForTimeout(400);await p.screenshot({path:png});await b.close();
