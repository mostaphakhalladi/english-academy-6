const fs=require('fs'),a=require('./visual/illustrations.json'),v=new Set(require('./vocabulary.json').map(x=>x.word));
const groups={body:['head','eyes','ears','nose','mouth','teeth','heart','lungs','hand','arm','leg','feet'],emotions:['happy','nervous','proud','worried','surprised','calm','excited','disappointed','embarrassed','lonely','relieved','grateful'],communication:['question','answer','message','speak','listen','write','read','friend','group','idea','book','phone'],technology:['computer','phone','tablet','keyboard','screen','headphones','camera','robot','charger','password','file','website']};
const palette={body:['#e9d9d1','#d9e9f1','#eadfc9'],emotions:['#f6e0c8','#e7e4f2','#dcecdf'],communication:['#e0edf5','#f1e4d8','#e5e9f4'],technology:['#dce8f4','#e5e3f2','#e5eee7']};
function svg(kind,w,i){const bg=palette[kind][i%palette[kind].length],base='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect width="96" height="96" rx="16" fill="'+bg+'"/>',shapes={};
if(kind==='body'){
Object.assign(shapes,{
head:'<ellipse cx="48" cy="44" rx="25" ry="31" fill="#e9b998" stroke="#8d6b58" stroke-width="3"/><path d="M25 35q2-28 25-25 20 3 22 27-13-10-25-10-12 12-22 8" fill="#654c43"/><path d="M39 47h2m14 0h2m-16 13q9 7 18 0" stroke="#76564a" stroke-width="3" fill="none"/>',
eyes:'<path d="M12 48q18-28 36 0-18 28-36 0m36 0q18-28 36 0-18 28-36 0" fill="#fff" stroke="#6b8293" stroke-width="3"/><circle cx="30" cy="48" r="8" fill="#78a9bd"/><circle cx="66" cy="48" r="8" fill="#78a9bd"/><circle cx="30" cy="48" r="3" fill="#253849"/><circle cx="66" cy="48" r="3" fill="#253849"/>',
ears:'<path d="M29 20q-20-4-19 25 2 28 19 27 11-4 8-19-3-8-9-8-5-11 4-16" fill="#e9b998" stroke="#946e5c" stroke-width="4"/><path d="M67 20q20-4 19 25-2 28-19 27-11-4-8-19 3-8 9-8 5-11-4-16" fill="#e9b998" stroke="#946e5c" stroke-width="4"/>',
nose:'<path d="M49 18 36 59q-3 10 13 11 15 0 13-10z" fill="#e8b89e" stroke="#9c7462" stroke-width="3"/><path d="M39 71q9-7 18 0" stroke="#9c7462" stroke-width="3" fill="none"/>',
mouth:'<path d="M13 45q35-30 70 0-35 37-70 0z" fill="#fff" stroke="#a46e6d" stroke-width="4"/><path d="M13 45q35 18 70 0" stroke="#a46e6d" stroke-width="3"/><path d="M25 51q23 19 46 0" fill="#d97880"/>',
teeth:'<path d="M18 27q30-20 60 0v38q-30 23-60 0z" fill="#d9797d" stroke="#9b5f63" stroke-width="3"/><path d="M24 30h48v24q-24 13-48 0z" fill="#fff" stroke="#bac5c9" stroke-width="2"/><path d="M36 30v24m12-24v27m12-27v24" stroke="#b3bec2" stroke-width="2"/>',
heart:'<path d="M48 79 15 48Q5 22 28 18q14-1 20 14 9-17 23-14 23 4 10 30z" fill="#d96f79" stroke="#994c58" stroke-width="4"/><path d="M13 49h20l8-16 13 31 8-15h21" fill="none" stroke="#fff" stroke-width="4"/>',
lungs:'<path d="M46 20v25q-10-16-18-8-12 12-15 34-1 13 14 12 19-2 19-29m4-34v25q10-16 18-8 12 12 15 34 1 13-14 12-19-2-19-29" fill="#db8c91" stroke="#915a68" stroke-width="4"/><path d="M48 15v35" stroke="#668697" stroke-width="5"/>',
hand:'<path d="M30 82q-8-5-7-20l-2-23q0-7 6-7 6 0 7 7l1 13-1-34q0-7 6-7t7 7v32-39q0-7 6-7t6 7v40-31q0-7 6-7t6 7v46q0 18-18 20z" fill="#e7b795" stroke="#936e59" stroke-width="3"/>',
arm:'<path d="M17 70q12 9 26 0l12-18q4-7 11-4 8 4 2 13L53 83q-14 12-31 0z" fill="#e9b998" stroke="#916b58" stroke-width="4"/><path d="M42 70q0-13 13-18" stroke="#c58f76" stroke-width="3" fill="none"/>',
leg:'<path d="M27 12h25l-3 40-8 31H22l7-34z" fill="#8aaac6" stroke="#617d97" stroke-width="3"/><path d="M52 12h20l-5 40 7 31H51l-7-31z" fill="#8aaac6" stroke="#617d97" stroke-width="3"/>',
feet:'<path d="M13 59q15-8 20-34 8-11 14 2l3 32q2 15-11 19H16q-10-5-3-19zm45 0q15-8 20-34 8-11 14 2l3 32q2 15-11 19H61q-10-5-3-19z" fill="#e7b795" stroke="#916b58" stroke-width="3"/>'
});
}else if(kind==='emotions'){
const faces={
happy:['<path d="M28 42q8-10 16 0m8 0q8-10 16 0" stroke="#536a74" stroke-width="4" fill="none"/>','<path d="M30 57q18 22 36 0" stroke="#b65d68" stroke-width="5" fill="none"/>'],
nervous:['<path d="M28 38q8-5 16 2m8-2q8-5 16 2" stroke="#536a74" stroke-width="4" fill="none"/>','<ellipse cx="48" cy="62" rx="7" ry="10" fill="#a65f68"/>'],
proud:['<path d="M28 41q8-9 16-1m8 1q8-9 16-1" stroke="#536a74" stroke-width="4" fill="none"/>','<path d="M33 57q15 7 30-2" stroke="#ad5f68" stroke-width="5" fill="none"/>'],
worried:['<path d="M27 35l17 7m25-7-17 7" stroke="#536a74" stroke-width="4"/><circle cx="36" cy="47" r="3" fill="#354b58"/><circle cx="60" cy="47" r="3" fill="#354b58"/>','<path d="M36 69q12-14 24 0" stroke="#ad5f68" stroke-width="4" fill="none"/>'],
surprised:['<circle cx="36" cy="44" r="6" fill="#fff" stroke="#536a74" stroke-width="3"/><circle cx="60" cy="44" r="6" fill="#fff" stroke="#536a74" stroke-width="3"/>','<ellipse cx="48" cy="65" rx="8" ry="12" fill="#ad5f68"/>'],
calm:['<path d="M28 44h16m8 0h16" stroke="#536a74" stroke-width="4"/>','<path d="M35 61q13 6 26 0" stroke="#ad5f68" stroke-width="4" fill="none"/>'],
excited:['<path d="M28 41l8 7 8-7m8 0 8 7 8-7" stroke="#536a74" stroke-width="4" fill="none"/>','<path d="M31 57q17 24 34 0" stroke="#ad5f68" stroke-width="5" fill="none"/>'],
disappointed:['<path d="M28 40l15 5m25-5-15 5" stroke="#536a74" stroke-width="4"/>','<path d="M34 70q14-14 28 0" stroke="#ad5f68" stroke-width="4" fill="none"/>'],
embarrassed:['<path d="M28 43q8-7 16 0m8 0q8-7 16 0" stroke="#536a74" stroke-width="4" fill="none"/><circle cx="24" cy="58" r="6" fill="#dc8b91"/><circle cx="72" cy="58" r="6" fill="#dc8b91"/>','<path d="M37 67q11-6 22 0" stroke="#ad5f68" stroke-width="4" fill="none"/>'],
lonely:['<path d="M28 43q8-5 16 0m8 0q8-5 16 0" stroke="#536a74" stroke-width="4" fill="none"/>','<path d="M37 70q11-8 22 0" stroke="#ad5f68" stroke-width="4" fill="none"/>'],
relieved:['<path d="M28 40q8 8 16 0m8 0q8 8 16 0" stroke="#536a74" stroke-width="4" fill="none"/>','<path d="M34 59q14 17 28 0" stroke="#ad5f68" stroke-width="4" fill="none"/>'],
grateful:['<path d="M29 41q7-7 14 0m10 0q7-7 14 0" stroke="#536a74" stroke-width="4" fill="none"/>','<path d="M35 60q13 15 26 0" stroke="#ad5f68" stroke-width="4" fill="none"/>']
};const f=faces[w];shapes[w]='<circle cx="48" cy="49" r="33" fill="#f0bd91" stroke="#956d5a" stroke-width="3"/>'+f[0]+f[1];
}else if(kind==='communication'){
Object.assign(shapes,{
question:'<path d="M12 20q0-8 8-8h56q8 0 8 8v35q0 8-8 8H44L28 78V63h-8q-8 0-8-8z" fill="#fff" stroke="#6a8495" stroke-width="4"/><text x="48" y="51" text-anchor="middle" font-size="42" font-weight="bold" fill="#6a8495">?</text>',
answer:'<path d="M12 20q0-8 8-8h56q8 0 8 8v35q0 8-8 8H44L28 78V63h-8q-8 0-8-8z" fill="#fff" stroke="#6a9a84" stroke-width="4"/><path d="m28 41 13 13 28-28" fill="none" stroke="#6a9a84" stroke-width="7" stroke-linecap="round"/>',
message:'<rect x="10" y="18" width="76" height="55" rx="10" fill="#fff" stroke="#728c9b" stroke-width="4"/><path d="m12 25 36 28 36-28" fill="none" stroke="#728c9b" stroke-width="4"/>',
speak:'<path d="M13 38h18l25-19v58L31 58H13z" fill="#8bb5cc" stroke="#56798e" stroke-width="4"/><path d="M65 34q18 14 0 28m7-38q28 24 0 48" fill="none" stroke="#56798e" stroke-width="4"/>',
listen:'<path d="M15 48a33 33 0 0 1 66 0v20q0 12-13 12H58V62h15V48a25 25 0 0 0-50 0v14h15v18H28Q15 80 15 68z" fill="#87acc5" stroke="#57788f" stroke-width="4"/>',
write:'<path d="M18 70 29 43 65 12l18 18-36 31z" fill="#efc56e" stroke="#897048" stroke-width="4"/><path d="m29 43 18 18M18 70l-4 13 13-4" stroke="#897048" stroke-width="3"/>',
read:'<path d="M8 20q21-9 40 4 19-13 40-4v55q-21-9-40 4-19-13-40-4z" fill="#87a8c5" stroke="#536e86" stroke-width="4"/><path d="M48 24v55" stroke="#eff5f8" stroke-width="4"/>',
friend:'<circle cx="34" cy="35" r="15" fill="#e8b894"/><circle cx="64" cy="35" r="15" fill="#d9a47e"/><path d="M10 82q2-28 24-28t24 28m-2 0q2-28 24-28t24 28" fill="#8daec5" stroke="#617c92" stroke-width="3"/>',
group:'<circle cx="25" cy="34" r="12" fill="#e9b993"/><circle cx="48" cy="27" r="14" fill="#d9a37c"/><circle cx="72" cy="34" r="12" fill="#edc6a4"/><path d="M5 82q0-24 20-24t20 24m-9 0q0-30 12-30t12 30m0 0q0-24 20-24t20 24" fill="#89a9c2" stroke="#607b92" stroke-width="3"/>',
idea:'<path d="M48 8a28 28 0 0 0-17 50q7 5 7 17h20q0-12 7-17A28 28 0 0 0 48 8z" fill="#f1d477" stroke="#977c42" stroke-width="4"/><path d="M38 79h20m-18 7h16" stroke="#977c42" stroke-width="4"/><path d="M48 21v18m-9-9h18" stroke="#fff" stroke-width="4"/>',
book:'<path d="M8 17q20-8 40 5 20-13 40-5v62q-20-8-40 5Q28 71 8 79z" fill="#87a8c5" stroke="#536e86" stroke-width="4"/><path d="M48 22v62" stroke="#f3f6f7" stroke-width="4"/>',
phone:'<rect x="26" y="7" width="44" height="82" rx="8" fill="#627d96" stroke="#42596c" stroke-width="4"/><rect x="31" y="16" width="34" height="62" fill="#c8e5ef"/><circle cx="48" cy="83" r="3" fill="#fff"/>'
});
}else{
Object.assign(shapes,{
computer:'<rect x="8" y="15" width="80" height="52" rx="5" fill="#617e98" stroke="#415d74" stroke-width="4"/><rect x="14" y="21" width="68" height="39" fill="#c6e3ef"/><path d="M48 67v12m-19 0h38" stroke="#415d74" stroke-width="5"/>',
phone:'<rect x="26" y="7" width="44" height="82" rx="8" fill="#617e98" stroke="#415d74" stroke-width="4"/><rect x="31" y="16" width="34" height="62" fill="#c6e3ef"/><circle cx="48" cy="83" r="3" fill="#fff"/>',
tablet:'<rect x="13" y="7" width="70" height="82" rx="8" fill="#617e98" stroke="#415d74" stroke-width="4"/><rect x="19" y="15" width="58" height="64" fill="#c6e3ef"/><circle cx="48" cy="84" r="2" fill="#fff"/>',
keyboard:'<rect x="7" y="25" width="82" height="48" rx="6" fill="#9aaebc" stroke="#536b7d" stroke-width="4"/>'+Array.from({length:3},(_,r)=>Array.from({length:8},(_,c)=>'<rect x="'+(13+c*9)+'" y="'+(32+r*11)+'" width="6" height="6" rx="1" fill="#fff"/>').join('')).join('')+'<rect x="30" y="66" width="36" height="4" rx="2" fill="#fff"/>',
screen:'<rect x="8" y="9" width="80" height="60" rx="5" fill="#536f88" stroke="#3f596f" stroke-width="4"/><rect x="14" y="15" width="68" height="48" fill="#bfe0ed"/><path d="M48 69v10m-20 0h40" stroke="#536f88" stroke-width="5"/>',
headphones:'<path d="M13 49V39a35 35 0 0 1 70 0v10" fill="none" stroke="#536f88" stroke-width="8"/><rect x="8" y="45" width="18" height="32" rx="7" fill="#8eabc2"/><rect x="70" y="45" width="18" height="32" rx="7" fill="#8eabc2"/>',
camera:'<rect x="9" y="28" width="78" height="52" rx="9" fill="#7f9db4" stroke="#526b7f" stroke-width="4"/><path d="M27 28 34 17h27l8 11" fill="#7f9db4" stroke="#526b7f" stroke-width="4"/><circle cx="49" cy="53" r="18" fill="#d4e7ee" stroke="#526b7f" stroke-width="5"/><circle cx="49" cy="53" r="8" fill="#7aa2b8"/>',
robot:'<rect x="23" y="28" width="50" height="48" rx="10" fill="#a7bbc9" stroke="#566e80" stroke-width="4"/><path d="M48 28V15m-8 0h16" stroke="#566e80" stroke-width="4"/><circle cx="38" cy="48" r="5" fill="#fff"/><circle cx="58" cy="48" r="5" fill="#fff"/><path d="M37 64h22" stroke="#566e80" stroke-width="4"/>',
charger:'<rect x="25" y="24" width="46" height="53" rx="8" fill="#96b2c4" stroke="#536c80" stroke-width="4"/><path d="M37 24V11m22 13V11" stroke="#536c80" stroke-width="4"/><path d="m48 38-10 17h10l-2 12 14-20H50z" fill="#f0d078"/>',
password:'<rect x="12" y="22" width="72" height="52" rx="8" fill="#9cb5c7" stroke="#526d81" stroke-width="4"/><circle cx="48" cy="41" r="8" fill="#fff"/><path d="M35 67V58q13-18 26 0v9" fill="#fff"/><path d="M48 13v9" stroke="#526d81" stroke-width="4"/>',
file:'<path d="M19 9h37l22 22v55H19z" fill="#fff" stroke="#71899b" stroke-width="4"/><path d="M56 9v23h22" fill="#c5dce8" stroke="#71899b" stroke-width="4"/><path d="M29 49h38m-38 11h38m-38 11h28" stroke="#8da6b7" stroke-width="4"/>',
website:'<rect x="8" y="15" width="80" height="66" rx="6" fill="#fff" stroke="#637f94" stroke-width="4"/><path d="M8 31h80" stroke="#637f94" stroke-width="4"/><circle cx="18" cy="23" r="3" fill="#d98282"/><circle cx="28" cy="23" r="3" fill="#edc76d"/><circle cx="38" cy="23" r="3" fill="#8dbb9c"/><path d="M21 46h54M21 56h37M21 66h45" stroke="#9eb5c5" stroke-width="4"/>'
});
}
const p=shapes[w];if(!p)throw Error('No drawing '+kind+'/'+w);return base+p+'</svg>';}
let added=0;for(const [kind,words] of Object.entries(groups))for(let i=0;i<words.length;i++){const w=words[i];if(!v.has(w))throw Error('word not in vocabulary '+w);const path='visual/custom/'+kind+'-'+w+'.svg';fs.writeFileSync(path,svg(kind,w,i));a[w]={src:path,source:'English Academy 6',kind:'illustration'};added++;}fs.writeFileSync('visual/illustrations.json',JSON.stringify(a,null,2));console.log('New dedicated illustrations',added,'; total',Object.keys(a).length,'; unique sources',new Set(Object.values(a).map(x=>x.src)).size);