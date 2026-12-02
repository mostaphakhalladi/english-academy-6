(function(g){'use strict';
const A=g.Academy;
const spelling=s=>String(s).normalize('NFKC').toLowerCase().replace(/[’‘]/g,"'").replace(/[^\p{L}\p{N}'-]+/gu,' ').trim();
function group(list,start,kind){const items=[];const used=new Set();const limit=kind==='word'&&list[start].level===1?3:4;for(let i=start;i<list.length&&items.length<limit;i++){const w=list[i];if(kind==='word'&&w.level!==list[start].level)break;const senses=kind==='word'?[...A.senses(w.meaning)]:w.translations.map(A.normalize).filter(Boolean);if(!senses.length||senses.some(s=>used.has(s)))break;senses.forEach(s=>used.add(s));items.push(w);}return items;}
function board(ctx,items,kind,onAttempt,onDone){const area=ctx.el('div',undefined,'match-board'),left=ctx.el('div'),right=ctx.el('div'),message=ctx.el('p','Choisis un élément anglais, puis son équivalent français.','muted');message.setAttribute('role','status');let selected=null;const graded=new Set(),done=new Set(),buttons=new Map();const en=w=>kind==='word'?w.word:w.en,fr=w=>kind==='word'?w.meaning:w.fr;left.append(ctx.el('h3','English'));right.append(ctx.el('h3','Français'));
for(const w of items){const b=ctx.button(en(w),()=>{if(done.has(w))return;selected=w;for(const [x,p] of buttons){p.en.setAttribute('aria-pressed',String(x===w));p.en.classList.toggle('match-selected',x===w);}message.textContent='Choisis la traduction de : '+en(w);},'match-option match-en');b.setAttribute('aria-pressed','false');buttons.set(w,{en:b});left.append(b);}
for(const w of A.shuffle(items)){const b=ctx.button(fr(w),()=>{if(!selected||done.has(w))return;const target=selected,ok=w===target;if(!graded.has(target)){graded.add(target);onAttempt(target,ok);}if(ok){done.add(target);const pair=buttons.get(target);pair.en.disabled=pair.fr.disabled=true;pair.en.classList.remove('match-selected');pair.en.classList.add('match-done');pair.fr.classList.add('match-done');pair.en.setAttribute('aria-pressed','false');selected=null;message.textContent=done.size===items.length?'Toutes les paires sont associées !':'Bravo ! Choisis le prochain élément anglais.';if(done.size===items.length)advance(area,onDone);}else{message.textContent='Essaie encore. Cette erreur sera à réviser.';b.classList.add('match-wrong');setTimeout(()=>b.classList.remove('match-wrong'),500);}},'match-option match-fr');buttons.get(w).fr=b;right.append(b);}
area.append(left,right);ctx.screen.append(area,message);}
function initRetry(s){s.total=s.q.length;s.round=1;s.pending=[];s.recovered=0;s.attemptErrors=0;return s;}
function track(s,item,ok){if(!ok){s.attemptErrors++;s.pending.push(item);}if(s.round===1){if(ok)s.correct++;else{s.wrong++;s.missed.push(item);}}else if(ok)s.recovered++;}
function retry(s){if(!s.pending.length)return false;s.q=[...new Set(s.pending)];s.pending=[];s.i=0;s.round++;s.answered=false;return true;}
function progress(s){return (s.i+1)+' / '+s.q.length+(s.round>1?' · Reprise des erreurs (tour '+s.round+')':' · '+s.correct+' réussites · '+s.wrong+' erreurs');}
function advance(anchor,fn,ok=true){setTimeout(()=>{if(anchor.isConnected)fn();},ok?650:1500);}

function dictationText(s){return String(s).normalize('NFC').replace(/[’‘]/g,"'").trim();}
function dictationDiff(actual,expected){
const a=Array.from(dictationText(actual)),b=Array.from(dictationText(expected)),n=a.length,m=b.length;
const d=Array.from({length:n+1},()=>new Uint16Array(m+1));
for(let i=n;i>=0;i--)for(let j=m;j>=0;j--){if(i===n)d[i][j]=m-j;else if(j===m)d[i][j]=n-i;else d[i][j]=a[i]===b[j]?d[i+1][j+1]:1+Math.min(d[i+1][j+1],d[i+1][j],d[i][j+1]);}
const edits=[];let i=0,j=0;
while(i<n||j<m){if(i<n&&j<m&&a[i]===b[j]){edits.push({kind:'same',actual:a[i++],expected:b[j++]});continue;}
let kind,x='',y='',pos=j+1;
if(i<n&&j<m&&d[i][j]===1+d[i+1][j+1]){x=a[i++];y=b[j++];kind='replace';}
else if(j<m&&d[i][j]===1+d[i][j+1]){y=b[j++];kind='missing';}
else{x=a[i++];kind='extra';}
const category=x&&y&&x.toLowerCase()===y.toLowerCase()?'Majuscule/minuscule':/^\s$/.test(x)||/^\s$/.test(y)?'Espace':/[\p{P}\p{S}]/u.test(x+y)?'Ponctuation':'Lettre ou chiffre';
edits.push({kind,actual:x,expected:y,pos,category});}
return {ok:d[0][0]===0,edits};
}
function dictationCorrection(ctx,actual,expected,result,onNext,kind='dictation'){
const panel=ctx.el('section',undefined,'dictation-correction'),heading=ctx.el('h3','Correction détaillée');panel.setAttribute('aria-label',kind==='letters'?'Correction du mot':'Correction de la dictée');heading.tabIndex=-1;
const given=ctx.el('p',undefined,'dictation-line'),model=ctx.el('p',undefined,'dictation-line');
given.setAttribute('aria-label','Ta réponse');model.setAttribute('aria-label','Réponse correcte');
const show=c=>c===' '?'␣':c==='\n'?'↵':c==='\t'?'⇥':c;
for(const e of result.edits){if(e.kind==='same'){given.append(document.createTextNode(e.actual));model.append(document.createTextNode(e.expected));continue;}
if(e.actual)given.append(ctx.el('span',show(e.actual),'dictation-wrong'));
else given.append(ctx.el('span','▯','dictation-missing'));
if(e.expected)model.append(ctx.el('span',show(e.expected),'dictation-right'));}
const list=ctx.el('ul',undefined,'dictation-errors');
for(const e of result.edits.filter(x=>x.kind!=='same')){const x='« '+show(e.actual)+' »',y='« '+show(e.expected)+' »';list.append(ctx.el('li',e.category+' — position '+e.pos+' : '+(e.kind==='missing'?'ajouter '+y:e.kind==='extra'?'retirer '+x:x+' → '+y)));}
const next=ctx.button('Question suivante',()=>{if(next.disabled||!panel.isConnected)return;next.disabled=true;onNext();});
const total=result.edits.filter(e=>e.kind!=='same').length;panel.append(heading,ctx.el('p',total+' correction'+(total>1?'s':'')+' à observer avant de continuer.','dictation-summary'),ctx.el('strong','Ta réponse'),given,ctx.el('strong','Réponse correcte'),model,ctx.el('p','▯ = caractère manquant · ␣ = espace','dictation-legend'),list,next);ctx.screen.append(panel);heading.focus({preventScroll:true});panel.scrollIntoView({block:'start'});
return panel;
}

function reviewContinuation(ctx,mode,eligible,start,empty,kind){const n=eligible().length,box=ctx.el('section',undefined,'review-continuation');box.append(ctx.el('h3',mode==='due'?'Révisions restantes':'Erreurs restantes'),ctx.el('p',n?n+' '+kind+'(s) à revoir dans la sélection actuelle.':mode==='due'?'Aucune autre révision arrivée à échéance dans cette sélection.':'Toutes les erreurs de cette sélection sont corrigées.','muted'));if(n)box.append(ctx.button('Réviser le lot suivant',()=>{const items=eligible();if(items.length)start(items);else empty();}));ctx.screen.append(box);}
function reviewDashboard(ctx,s){const box=ctx.el("section",undefined,"review-dashboard");box.append(ctx.el("h3","Mes révisions"),ctx.el("p","Thème, sous-thème et niveau de vocabulaire sélectionnés. Les erreurs et les révisions échues peuvent se recouper.","muted"));const grid=ctx.el("div",undefined,"review-dashboard-grid");for(const [n,label,mode,initial] of [[s.phraseDue,"Phrases à réviser","due"],[s.wordDue,"Mots à réviser","vocab","due"],[s.phraseErrors,"Erreurs de phrases","errors"],[s.wordErrors,"Erreurs de mots","vocab","errors"]]){const card=ctx.el("article",undefined,"review-dashboard-item");const b=ctx.button(label,()=>ctx.go(mode,initial),"secondary");b.disabled=!n;card.append(ctx.el("strong",String(n)),b);const key=mode==="vocab"?(initial==="due"?"wordDue":"wordErrors"):(mode==="due"?"phraseDue":"phraseErrors"),outside=(s.all?.[key]??n)-n;if(outside>0)card.append(ctx.el("small","+"+outside+" hors sélection","review-outside"));grid.append(card);}box.append(grid);if(ctx.showAllReviews&&s.all&&Object.keys(s.all).some(k=>s.all[k]>s[k])){box.append(ctx.el("p","D’autres éléments sont à réviser dans tes autres thèmes ou niveaux.","muted"),ctx.button("Afficher tous les thèmes et niveaux",()=>ctx.showAllReviews(),"secondary review-all"));}ctx.screen.append(box);}
function batchScope(b,size){if(!b||typeof b.key!=="string"||!Array.isArray(b.ids)||!b.ids.length||b.ids.length>25||!b.ids.every(x=>typeof x==="string")||new Set(b.ids).size!==b.ids.length||!Number.isInteger(b.i)||b.i<0||b.i>=b.ids.length)return null;try{const a=JSON.parse(b.key);return Array.isArray(a)&&a.length===size&&a.every(x=>typeof x==="string")?a:null;}catch{return null;}}
function batchList(p,kind){const size=kind==="phrase"?2:3,k=kind+"Batch",archive=Array.isArray(p[k+"Archive"])?p[k+"Archive"]:[],m=new Map();for(const b of [p[k],...archive])if(batchScope(b,size)&&!m.has(b.key))m.set(b.key,b);return [...m.values()];}
function saveBatch(p,kind,key,b){const k=kind+"Batch",rest=batchList(p,kind).filter(x=>x.key!==key);if(b&&batchScope(b,kind==="phrase"?2:3)){p[k]=b;p[k+"Archive"]=rest;}else{const latest=rest.shift();if(latest)p[k]=latest;else delete p[k];if(rest.length)p[k+"Archive"]=rest;else delete p[k+"Archive"];}}
function resumeDashboard(ctx,items){if(!items.length)return;const box=ctx.el("section",undefined,"resume-dashboard");box.append(ctx.el("h3","Reprendre mes apprentissages"),ctx.el("p","Retrouve tes lots interrompus, même si tu as changé de thème.","muted"));for(const x of items){const card=ctx.el("article",undefined,"resume-item"),bar=ctx.el("div",undefined,"progress"),fill=ctx.el("span");fill.style.width=100*x.i/x.total+"%";bar.append(fill);card.append(ctx.el("strong",x.kind==="phrase"?"Lot de phrases":"Lot de mots"),ctx.el("p",x.theme+" · "+x.section+(x.level?" · "+x.level:""),"muted"),ctx.el("p",(x.i+1)+" / "+x.total+" — prochaine carte"),bar,ctx.button(x.kind==="phrase"?"Reprendre mes phrases":"Reprendre mes mots",()=>ctx.resumeSaved(x.kind,x.key)));if(ctx.discardSaved)card.append(ctx.button("Retirer ce lot",()=>ctx.discardSaved(x.kind,x.key),"secondary resume-discard"));box.append(card);}ctx.screen.append(box);}
function orderTokens(text){return text.trim().split(/\s+/).filter(Boolean);}
function orderMatches(chosen,words){return chosen.length===words.length&&chosen.every((x,i)=>x.word===words[i]);}
function orderItems(words){const items=A.shuffle(words.map((word,i)=>({word,i})));if(orderMatches(items,words)){const j=items.findIndex(x=>x.word!==items[0].word);if(j>0)[items[0],items[j]]=[items[j],items[0]];}return items;}
function choiceCorrection(ctx,choice,correct,en,fr,onNext){const panel=ctx.el('section',undefined,'choice-correction'),h=ctx.el('h3','Correction de la réponse');panel.setAttribute('aria-label','Correction du QCM');h.tabIndex=-1;const next=ctx.button('Question suivante',()=>{if(next.disabled||!panel.isConnected)return;next.disabled=true;onNext();});panel.append(h,ctx.el('strong','Ta réponse'),ctx.el('p',choice,'choice-wrong'),ctx.el('strong','Bonne réponse'),ctx.el('p',correct,'choice-right'));if(en!==correct)panel.append(ctx.el('p',en,'choice-example'));if(fr!==correct)panel.append(ctx.el('p',fr,'muted'));panel.append(ctx.el('p','Cette question sera reposée en fin de lot.','muted'),next);ctx.screen.append(panel);h.focus({preventScroll:true});panel.scrollIntoView({block:'start'});return panel;}
g.StudyGames={choiceCorrection,orderTokens,orderMatches,orderItems,batchList,saveBatch,batchScope,resumeDashboard,reviewDashboard,spelling,group,board,initRetry,track,retry,progress,advance,dictationDiff,dictationCorrection,reviewContinuation};})(globalThis);
