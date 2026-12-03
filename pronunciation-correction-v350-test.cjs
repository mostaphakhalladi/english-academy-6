const {persisted}=require('./test-storage-sync.cjs');
const assert=require('node:assert/strict'),{chromium}=require('playwright-core');
(async()=>{const b=await chromium.launch({channel:'msedge',headless:true});try{
const c=await b.newContext({viewport:{width:320,height:568},isMobile:true,hasTouch:true}),p=await c.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
await p.addInitScript(()=>{window.spoken=[];Math.random=()=>.99999;Object.defineProperty(window.speechSynthesis,'speak',{value:u=>window.spoken.push(u.text)});Object.defineProperty(window.speechSynthesis,'cancel',{value:()=>{}});});
await p.goto(process.env.TEST_URL||'http://127.0.0.1:18796/');await p.locator('#stats .stat b').first().waitFor();
assert.match(await p.locator('footer').innerText(),/Version 3\.50/);
const btn=n=>p.getByRole('button',{name:n,exact:true}),input=p.getByRole('textbox',{name:'Écris la phrase anglaise'}),spoken=()=>persisted(p,()=>spoken.at(-1)),count=()=>persisted(p,()=>spoken.length),progress=()=>persisted(p,()=>JSON.parse(localStorage.getItem('english-academy-6-v1')).profiles.p1.progress);
const cards=await p.evaluate(async()=>Academy.catalog(await(await fetch('catalog.json')).json()));
await p.locator('#theme').selectOption({label:'At School — À l’école'});await p.locator('[data-mode=learn]').click();await btn('Commencer un lot de 10').click();
for(let i=0;i<10;i++)await btn(i===9?'Terminer le lot':'Suivante').click();
await btn('Dictée de ce lot').click();const wrong=[];
async function answer(ok){
const phrase=await spoken(),id=cards.find(x=>x.en===phrase).id,n=await count(),before=(await progress())[id];
await input.fill(ok?phrase:phrase+'!');await btn('Vérifier').click();
let after=(await progress())[id];assert.equal(after.correct,before.correct+(ok?1:0));assert.equal(after.wrong,before.wrong+(ok?0:1));assert.equal(after.error,!ok);assert.ok(after.card&&after.card.due);
if(ok){await p.waitForFunction(n=>spoken.length>n||!document.body.classList.contains('activity-focus'),n);return {phrase,id};}
const panel=p.locator('.dictation-correction');await panel.waitFor();assert.match(await panel.innerText(),/Ponctuation/);assert.ok(await panel.locator('.dictation-summary').isVisible());assert.ok(await panel.locator('.dictation-legend').isVisible());assert.equal(await p.evaluate(()=>document.activeElement?.textContent),'Correction détaillée');const heading=await panel.locator('h3').boundingBox(),bar=await p.locator('#activity-bar').boundingBox();assert.ok(heading.y>=bar.y+bar.height-1,JSON.stringify({heading,bar}));
assert.equal(await btn('Vérifier').isDisabled(),true);assert.equal(await input.isDisabled(),true);assert.equal(await btn('Question suivante').count(),1);
await p.evaluate(()=>document.querySelector('#screen button:disabled')?.click());await p.waitForTimeout(2000);assert.deepEqual((await progress())[id],after);assert.equal(await count(),n);assert.ok(await panel.isVisible());assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
await panel.getByRole('button',{name:'Prononcer la phrase',exact:true}).click();assert.equal(await p.locator('.pronunciation-model').innerText(),phrase);await btn('Modèle lent').click();assert.equal(await spoken(),phrase);await p.waitForTimeout(1700);assert.ok(await p.locator('.pronunciation-dialog').isVisible());await btn('Fermer la prononciation').click();assert.ok(await panel.isVisible());assert.deepEqual((await progress())[id],after);await btn('Question suivante').click();await panel.waitFor({state:'detached'});return {phrase,id};}
for(let i=0;i<10;i++){const ok=i!==0&&i!==9;const r=await answer(ok);if(!ok)wrong.push(r);}
assert.match(await p.locator('#screen').innerText(),/Reprise des erreurs/);assert.equal(await spoken(),wrong[0].phrase);
await answer(false);assert.equal(await spoken(),wrong[1].phrase);await answer(true);assert.match(await p.locator('#screen').innerText(),/tour 3/);assert.equal(await spoken(),wrong[0].phrase);await answer(true);
await p.getByRole('heading',{name:'Session terminée',exact:true}).waitFor();assert.match(await p.locator('#screen').innerText(),/8 bonne.*sur 10 au premier essai/);assert.match(await p.locator('#screen').innerText(),/10 \/ 10 réussies après reprise/);assert.match(await p.locator('#screen').innerText(),/3 erreur/);assert.ok(await p.locator('main>nav').isVisible());
const saved=await progress();assert.equal(saved[wrong[0].id].wrong,2);assert.equal(saved[wrong[1].id].wrong,1);assert.equal(saved[wrong[0].id].error,false);assert.equal(saved[wrong[1].id].error,false);
await p.reload();await p.locator('#stats .stat b').first().waitFor();assert.deepEqual(await progress(),saved);assert.deepEqual(errors,[]);console.log('PASS complete dictation: first and final error, repeated retry, accurate grade and FSRS, duplicate prevention, persistent profile after reload, 320px mobile, zero JS errors');
}finally{await b.close();}})().catch(e=>{console.error(e);process.exitCode=1;});