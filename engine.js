(function(g){'use strict';
const normalize=s=>String(s).normalize('NFKC').toLowerCase().replace(/[’‘]/g,"'").replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const idFor=s=>normalize(s);
function catalog(packs){const m=new Map();for(const pack of packs)for(const item of pack.items){if(!item.en||!item.fr)continue;const id=idFor(item.en);if(!id)continue;const x=m.get(id)||{id,en:item.en,fr:item.fr,translations:[],groups:[]};if(!x.translations.some(t=>normalize(t)===normalize(item.fr)))x.translations.push(item.fr);if(!x.groups.some(t=>t.theme===pack.name&&t.section===item.section))x.groups.push({theme:pack.name,section:item.section||'Général'});m.set(id,x);}return Array.from(m.values());}
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function quiz(item,pool,dir){const field=dir==='en'?'fr':'en',prompt=dir==='en'?item.en:item.fr,correct=item[field];const valid=new Set((dir==='en'?item.translations:[item.en]).map(normalize));const targetFr=new Set(item.translations.map(normalize));const seen=new Set(valid);const choices=[];
const length=s=>normalize(s).split(' ').length;
const targetLength=length(correct);const ranked=shuffle(pool).map(x=>({x,distance:Math.abs(length(x[field])-targetLength)})).sort((a,b)=>a.distance-b.distance);for(const {x} of ranked){if(x.id===item.id||x.translations.some(t=>targetFr.has(normalize(t)))||seen.has(normalize(x[field])))continue;seen.add(normalize(x[field]));choices.push(x[field]);if(choices.length===3)break;}
return {prompt,correct,choices:shuffle([correct,...choices]),dir};}
function entry(){return {studied:false,correct:0,wrong:0,streak:0,error:false,card:null};}
function review(old,correct,now=new Date()){const x={...entry(),...old,studied:true};const card=x.card?{...x.card,due:new Date(x.card.due),last_review:x.card.last_review?new Date(x.card.last_review):undefined}:g.FSRS.createEmptyCard(now);const r=g.FSRS.fsrs().repeat(card,now)[correct?g.FSRS.Rating.Good:g.FSRS.Rating.Again];x.card=r.card;x.correct+=correct?1:0;x.wrong+=correct?0:1;x.streak=correct?x.streak+1:0;x.error=!correct;return x;}
const due=(x,now=Date.now())=>!!x?.studied&&!!x.card&&new Date(x.card.due).getTime()<=now;
const mastered=x=>!!x&&x.streak>=3&&x.card?.state===g.FSRS.State.Review;
function parsePack(name,raw){const items=[];let section='Général';for(const line of raw.split(/\r?\n/)){const head=line.match(/^#+\s+(.*)$/);if(head){section=head[1].replace(/^\d+\.\s*/,'').trim();continue;}const clean=line.replace(/^\s*\d+\.\s*/,'').replace(/\*\*/g,'').trim();const m=clean.match(/^(.+?)\s+(?:—|–|\|)\s+(.+)$/);if(m&&m[1].length<300&&m[2].length<500)items.push({en:m[1].trim(),fr:m[2].trim(),section});}return {name,items};}
function normalizedMeaning(s){return s.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'').replace(/\([^)]*\)/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();}
function senses(s){return new Set(s.split(/[;,]/).map(normalizedMeaning).filter(Boolean));}
g.Academy={senses,normalize,idFor,catalog,shuffle,quiz,entry,review,due,mastered,parsePack};})(globalThis);