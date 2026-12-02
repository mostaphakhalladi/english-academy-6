const assert=require('node:assert/strict'),{chromium}=require('playwright-core');
(async()=>{const b=await chromium.launch({channel:'msedge',headless:true});try{
const c=await b.newContext({viewport:{width:320,height:568}}),a=await c.newPage(),z=await c.newPage(),holder=await c.newPage(),url=process.env.TEST_URL||'http://127.0.0.1:18796/',key='english-academy-6-v1',lock=key+'-write',errors=[];for(const p of [a,z,holder])p.on('pageerror',e=>errors.push(e.message));
const boot=p=>p.locator('#stats .stat b').first().waitFor(),read=p=>p.evaluate(k=>localStorage.getItem(k),key);await a.goto(url);await boot(a);await a.locator('#theme').selectOption({label:require('./catalog.json')[0].name});await a.waitForFunction(k=>!!localStorage.getItem(k),key);await z.goto(url);await boot(z);await holder.goto(url);await boot(holder);
if(process.env.TAB_OFFLINE==='1'){await a.evaluate(async()=>{await navigator.serviceWorker.register('sw.js');await navigator.serviceWorker.ready;});await a.waitForFunction(()=>navigator.serviceWorker.controller?.state==='activated');await c.setOffline(true);}
assert.equal(await a.evaluate(()=>!!navigator.locks?.request),true);
await holder.evaluate(name=>new Promise(resolve=>navigator.locks.request(name,()=>{resolve();return new Promise(r=>window.releaseTestLock=r); })),lock);
const first=await read(a);
await a.locator('#limit').selectOption('15');await a.locator('#direction').selectOption('fr');
await holder.waitForFunction(async name=>(await navigator.locks.query()).pending.filter(x=>x.name===name).length===2,lock);
assert.equal(await read(a),first);assert.equal(await a.locator('body').getAttribute('data-save-pending'),'true');
await holder.evaluate(()=>window.releaseTestLock());await a.waitForFunction(()=>!document.body.hasAttribute('data-save-pending'));
const sequential=JSON.parse(await read(a));assert.equal(sequential.profiles.p1.prefs.limit,'15');assert.equal(sequential.profiles.p1.prefs.direction,'fr');await z.reload();await boot(z);await holder.reload();await boot(holder);
await holder.evaluate(name=>new Promise(resolve=>navigator.locks.request(name,()=>{resolve();return new Promise(r=>window.releaseTestLock=r); })),lock);
const initial=await read(a);
await Promise.all([a.locator('#limit').selectOption('10'),z.locator('#limit').selectOption('25')]);
await holder.waitForFunction(async name=>(await navigator.locks.query()).pending.filter(x=>x.name===name).length===2,lock);assert.equal(await read(a),initial);
await holder.evaluate(()=>window.releaseTestLock());
await holder.waitForFunction(async name=>{const q=await navigator.locks.query();return ![...q.held,...q.pending].some(x=>x.name===name);},lock);
const final=JSON.parse(await read(a));assert.ok(['10','25'].includes(final.profiles.p1.prefs.limit));
const loser=final.profiles.p1.prefs.limit==='10'?z:a,winner=loser===z?a:z;await loser.locator('dialog.storage-conflict[open]').waitFor();assert.equal(await winner.locator('dialog.storage-conflict[open]').count(),0);
const before=await read(a);await loser.evaluate(()=>{const x=document.getElementById('direction');x.value='fr';x.dispatchEvent(new Event('change'));});assert.equal(await read(a),before);assert.deepEqual(errors,[]);console.log('PASS '+(process.env.TAB_OFFLINE==='1'?'offline ':'')+'same-tab FIFO and genuinely overlapping writes: both queued, exactly one committed, stale writer suspended, no overwrite');await c.close();}finally{await b.close();}})().catch(e=>{console.error(e);process.exitCode=1;});