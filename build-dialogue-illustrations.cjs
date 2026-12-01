const fs=require('fs'),a=require('./visual/illustrations.json'),v=new Set(require('./vocabulary.json').map(x=>x.word));
const groups={
restaurant:['menu','fork','plate','spoon','glass','soup','bread','chicken','dessert','bill','water','table'],
doctor:['doctor','clinic','fever','cough','tissue','medicine','headache','throat','stomach','pain','nurse','water'],
hotel:['hotel','room','key','bed','towel','blanket','elevator','pool','breakfast','luggage','taxi','receipt'],
airport:['airport','passport','ticket','bag','belt','gate','plane','seat','water','window','suitcase','exit']
};
const palettes={restaurant:'#f5e6d6',doctor:'#e2eff0',hotel:'#e8e7f3',airport:'#dcecf5'};
function shape(w){
const p={
menu:'<rect x="21" y="10" width="54" height="76" rx="5" fill="#fffaf0" stroke="#9b7656" stroke-width="4"/><path d="M32 29h32M32 42h32M32 55h23" stroke="#c18d62" stroke-width="4"/><path d="M42 18h12" stroke="#7a9e83" stroke-width="5"/>',
fork:'<path d="M28 10v27m10-27v27m10-27v27m-20-13h20v10q0 12-10 12v40" stroke="#7d8e9a" stroke-width="5" fill="none" stroke-linecap="round"/>',
plate:'<circle cx="48" cy="49" r="37" fill="#fff" stroke="#91a5b1" stroke-width="5"/><circle cx="48" cy="49" r="25" fill="#f5ead9" stroke="#c4b49b" stroke-width="3"/>',
spoon:'<ellipse cx="48" cy="24" rx="13" ry="18" fill="#cbd7dd" stroke="#7d8e9a" stroke-width="4"/><path d="M48 42v43" stroke="#7d8e9a" stroke-width="6" stroke-linecap="round"/>',
glass:'<path d="M23 14h50l-6 68H29z" fill="#c8e7ef" fill-opacity=".8" stroke="#7797a6" stroke-width="4"/><path d="M27 52h42" stroke="#81bfd0" stroke-width="5"/>',
soup:'<path d="M15 47h66q-3 32-33 32T15 47z" fill="#e5b46c" stroke="#987449" stroke-width="4"/><path d="M24 43q-9-10 0-18m24 18q-9-10 0-18m24 18q-9-10 0-18" stroke="#d59a67" stroke-width="4" fill="none"/>',
bread:'<path d="M14 55q-3-30 20-38 28-11 46 14 12 28-8 43H22Q12 68 14 55z" fill="#d7a260" stroke="#95683f" stroke-width="4"/><path d="M35 25q-9 12-4 22m22-28q-8 11-3 22m19-11q-7 9-2 19" stroke="#f2d49e" stroke-width="6" fill="none"/>',
chicken:'<path d="M25 38q4-22 28-21 24 1 23 25-1 23-25 29-24 4-26-33z" fill="#d89b63" stroke="#966541" stroke-width="4"/><path d="M22 65 11 76m10-18L9 65m67 1 9 11m-9-18 10 7" stroke="#f2e5d1" stroke-width="8" stroke-linecap="round"/>',
dessert:'<path d="M20 69h56L69 35H27z" fill="#e8a9a8" stroke="#9d7270" stroke-width="4"/><path d="M26 47h45M32 35q16-18 32 0" stroke="#fff4e9" stroke-width="6" fill="none"/><circle cx="48" cy="20" r="8" fill="#c85d65"/>',
bill:'<path d="M22 9h52v78l-8-5-9 5-9-5-9 5-9-5-8 5z" fill="#fff" stroke="#8496a0" stroke-width="4"/><path d="M32 28h32m-32 13h32m-32 13h25m-25 13h32" stroke="#9eafb7" stroke-width="4"/>',
water:'<path d="M35 10h26v12H35zM29 22h38v62H29z" fill="#b8e0ee" stroke="#6e9bad" stroke-width="4"/><path d="M33 52h30" stroke="#fff" stroke-width="5"/>',
table:'<path d="M13 34h70v12H13zM22 46v37m52-37v37" stroke="#9a7654" stroke-width="6" fill="#d5b18b" stroke-linecap="round"/>',
doctor:'<circle cx="48" cy="25" r="15" fill="#e8bd9a" stroke="#8195a1" stroke-width="3"/><path d="M20 87q0-44 28-44t28 44z" fill="#fff" stroke="#8195a1" stroke-width="4"/><path d="M48 55v20m-10-10h20" stroke="#d96e74" stroke-width="6"/>',
clinic:'<path d="M13 83V31L48 10 83 31v52z" fill="#fff" stroke="#7993a0" stroke-width="4"/><path d="M40 45h16v27H40zM48 36v18m-9-9h18" stroke="#d96f75" stroke-width="5" fill="none"/>',
fever:'<rect x="42" y="12" width="12" height="56" rx="6" fill="#fff" stroke="#8196a2" stroke-width="4"/><circle cx="48" cy="74" r="13" fill="#de7474" stroke="#8196a2" stroke-width="4"/><path d="M48 32v39" stroke="#de7474" stroke-width="6"/>',
cough:'<circle cx="43" cy="39" r="25" fill="#e9bd9a" stroke="#987461" stroke-width="4"/><path d="M32 50q11-9 22 0" stroke="#9c5e5e" stroke-width="4" fill="none"/><path d="M70 26q15-10 15 5m-16 8q15-6 15 7" stroke="#84a6b4" stroke-width="4" fill="none"/>',
tissue:'<rect x="14" y="32" width="68" height="50" rx="8" fill="#fff" stroke="#8ca2ad" stroke-width="4"/><path d="M33 32q4-25 29-18 16 6 9 24" fill="#f7f7f2" stroke="#8ca2ad" stroke-width="3"/><path d="M48 47q-9 12 0 22 9-10 0-22z" fill="#b7ddea"/>',
medicine:'<rect x="27" y="33" width="42" height="51" rx="7" fill="#f3d98b" stroke="#927d4e" stroke-width="4"/><rect x="35" y="17" width="26" height="17" rx="3" fill="#d0d8dd" stroke="#81919b" stroke-width="3"/><path d="M48 45v24m-12-12h24" stroke="#fff" stroke-width="5"/>',
headache:'<circle cx="48" cy="49" r="33" fill="#e9bd9a" stroke="#987461" stroke-width="4"/><path d="M29 38l11 4m27-4-11 4M35 65q13-9 26 0" stroke="#76564a" stroke-width="4" fill="none"/><path d="m18 18 8 7m-1-17 2 10m46-8-4 10m10-1-9 6" stroke="#df7c72" stroke-width="4"/>',
throat:'<path d="M32 11q16-9 32 0v29q-2 13-16 13T32 40z" fill="#e9bd9a" stroke="#987461" stroke-width="4"/><path d="M38 48v23q10 12 20 0V48" fill="#d88b92" stroke="#987461" stroke-width="3"/><path d="M48 55v20" stroke="#fff" stroke-width="5"/>',
stomach:'<path d="M42 13q-8 24 7 29 15 3 20 17 7 20-13 26-22 8-35-8-9-14 2-27 10-10 5-29z" fill="#e7a4a6" stroke="#9e6a76" stroke-width="4"/><path d="M45 42q-8 13 7 18" stroke="#f7d8d4" stroke-width="4" fill="none"/>',
pain:'<path d="M48 9 58 34 85 34 64 52 72 81 48 64 24 81 32 52 11 34 38 34z" fill="#e17b77" stroke="#a45d5b" stroke-width="4"/>',
nurse:'<circle cx="48" cy="27" r="15" fill="#e8bd9a" stroke="#8195a1" stroke-width="3"/><path d="M19 88q0-44 29-44t29 44z" fill="#b7d6df" stroke="#8195a1" stroke-width="4"/><path d="M48 56v20m-10-10h20" stroke="#fff" stroke-width="5"/>',
hotel:'<rect x="19" y="20" width="58" height="67" fill="#d8c1a6" stroke="#8b755f" stroke-width="4"/><path d="M29 30h13v14H29zm25 0h13v14H54zM29 54h13v14H29zm25 0h13v14H54z" fill="#a9cddd"/><path d="M42 87V68h13v19" fill="#8b755f"/>',
room:'<rect x="20" y="9" width="56" height="78" rx="3" fill="#c9b49b" stroke="#836f5b" stroke-width="4"/><rect x="29" y="18" width="38" height="29" fill="#c5e0eb"/><path d="M48 9v78" stroke="#836f5b" stroke-width="3"/><circle cx="62" cy="59" r="3" fill="#836f5b"/>',
key:'<circle cx="31" cy="37" r="17" fill="none" stroke="#c39a4b" stroke-width="8"/><path d="M45 48 80 81m-7-8 9-9m-18 0 8-9" stroke="#c39a4b" stroke-width="8" stroke-linecap="round"/>',
bed:'<path d="M10 38h76v43H10z" fill="#9db6c7" stroke="#647f90" stroke-width="4"/><path d="M10 54h76" stroke="#fff" stroke-width="5"/><rect x="16" y="28" width="24" height="22" rx="6" fill="#fff"/><path d="M10 81v8m76-8v8" stroke="#647f90" stroke-width="5"/>',
towel:'<path d="M20 15h55v66H20z" fill="#d8edf2" stroke="#7999a7" stroke-width="4"/><path d="M20 29h55M20 66h55" stroke="#fff" stroke-width="5"/><path d="M28 15v66m39-66v66" stroke="#b2d0da" stroke-width="2"/>',
blanket:'<path d="M13 21h70v65H13z" fill="#b6a8ce" stroke="#796c91" stroke-width="4"/><path d="M13 42h70M13 64h70M36 21v65m24-65v65" stroke="#e9e1f3" stroke-width="4"/>',
elevator:'<rect x="18" y="9" width="60" height="80" rx="4" fill="#c5d3d9" stroke="#6e8490" stroke-width="4"/><path d="M48 10v78M25 48l7-11 7 11m18 0 7-11 7 11" fill="none" stroke="#8299a5" stroke-width="4"/>',
pool:'<rect x="9" y="20" width="78" height="65" rx="8" fill="#8bc9df" stroke="#6a9eae" stroke-width="4"/><path d="M11 45q12-10 24 0t24 0 26 0M11 63q12-10 24 0t24 0 26 0" stroke="#fff" stroke-width="5" fill="none"/>',
breakfast:'<ellipse cx="48" cy="64" rx="38" ry="20" fill="#fff" stroke="#9aadb5" stroke-width="4"/><circle cx="34" cy="57" r="10" fill="#e5c66e"/><circle cx="58" cy="56" r="10" fill="#d58d62"/><path d="M20 33h56" stroke="#9aadb5" stroke-width="4"/>',
luggage:'<rect x="20" y="26" width="56" height="60" rx="8" fill="#c58b69" stroke="#805b49" stroke-width="4"/><path d="M34 26V14h28v12m-14 0v60" fill="none" stroke="#805b49" stroke-width="4"/><circle cx="32" cy="87" r="4" fill="#5e6e79"/><circle cx="64" cy="87" r="4" fill="#5e6e79"/>',
taxi:'<path d="M12 43h72l-8-21H28z" fill="#efce69" stroke="#8b7544" stroke-width="4"/><rect x="9" y="42" width="78" height="28" rx="7" fill="#e8c253" stroke="#8b7544" stroke-width="4"/><circle cx="28" cy="72" r="8" fill="#53616a"/><circle cx="69" cy="72" r="8" fill="#53616a"/><rect x="40" y="13" width="18" height="11" fill="#fff" stroke="#8b7544" stroke-width="3"/>',
receipt:'<path d="M22 9h52v78l-8-5-9 5-9-5-9 5-9-5-8 5z" fill="#fff" stroke="#8496a0" stroke-width="4"/><path d="M32 28h32m-32 13h32m-32 13h25m-25 13h32" stroke="#9eafb7" stroke-width="4"/>',
airport:'<path d="M10 78V35l38-25 38 25v43z" fill="#d3e3eb" stroke="#7894a2" stroke-width="4"/><path d="M25 48h46v30H25z" fill="#9fc6d8"/><path d="M39 48V35h18v13" fill="#fff" stroke="#7894a2" stroke-width="3"/>',
passport:'<rect x="20" y="9" width="56" height="78" rx="5" fill="#648a78" stroke="#416451" stroke-width="4"/><circle cx="48" cy="47" r="16" fill="none" stroke="#ead9a7" stroke-width="3"/><path d="M31 72h34" stroke="#ead9a7" stroke-width="3"/>',
ticket:'<path d="M10 23h76v50H10q8-12 0-25 8-13 0-25z" fill="#f0d58c" stroke="#9a804d" stroke-width="4"/><path d="M66 24v48" stroke="#9a804d" stroke-width="3" stroke-dasharray="5 4"/><path d="M22 40h34m-34 12h34" stroke="#9a804d" stroke-width="4"/>',
bag:'<path d="M18 30h60v55H18z" fill="#91afc4" stroke="#5c768b" stroke-width="4"/><path d="M34 30V16h28v14" fill="none" stroke="#5c768b" stroke-width="4"/><path d="M48 32v52" stroke="#d9e7ef" stroke-width="3"/>',
belt:'<rect x="8" y="36" width="80" height="28" rx="6" fill="#81929b" stroke="#566a75" stroke-width="4"/><circle cx="21" cy="50" r="5" fill="#e5edf0"/><circle cx="42" cy="50" r="5" fill="#e5edf0"/><circle cx="63" cy="50" r="5" fill="#e5edf0"/><circle cx="82" cy="50" r="5" fill="#e5edf0"/>',
gate:'<rect x="12" y="12" width="72" height="72" rx="7" fill="#6d8797" stroke="#496474" stroke-width="4"/><text x="48" y="42" text-anchor="middle" font-size="18" fill="#fff" font-weight="bold">GATE</text><text x="48" y="68" text-anchor="middle" font-size="22" fill="#f5d783">12</text>',
plane:'<path d="m7 44 31-8 12-26 8 2-5 24 32 12-2 7-34-7-9 36-7 1 2-37-26 4z" fill="#e5edf3" stroke="#758b9a" stroke-width="4"/>',
seat:'<path d="M25 17q0-8 9-8h13q8 0 8 9v24H35V24h-7v26h48q8 0 8 8v5H28q-9 0-9-9V22q0-5 6-5z" fill="#91abc1" stroke="#5b7489" stroke-width="4"/><path d="M28 65v20m43-20v20" stroke="#5b7489" stroke-width="5"/>',
window:'<rect x="12" y="10" width="72" height="76" rx="7" fill="#bce0ed" stroke="#718c9a" stroke-width="5"/><path d="M48 12v72M14 48h68" stroke="#718c9a" stroke-width="5"/><circle cx="66" cy="26" r="8" fill="#f3cf7b"/>',
exit:'<rect x="9" y="21" width="78" height="54" rx="5" fill="#6c9b7c" stroke="#4b765b" stroke-width="4"/><path d="M21 49h43m-15-14 15 14-15 14" fill="none" stroke="#fff" stroke-width="6"/><text x="47" y="18" text-anchor="middle" font-size="11" fill="#4b765b">EXIT</text>'
};
return p[w];
}
let added=0;for(const [kind,words] of Object.entries(groups))for(let i=0;i<words.length;i++){const w=words[i];if(!v.has(w))throw Error('word missing from lexicon '+w);if(!require('./visual/definitions.json')[w]?.fr||!require('./visual/definitions.json')[w]?.en||!require('./visual/definitions.json')[w]?.ar)throw Error('translation missing '+w);const path='visual/custom/'+kind+'-'+w+'.svg',bg=palettes[kind];fs.writeFileSync(path,'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect width="96" height="96" rx="16" fill="'+bg+'"/>'+shape(w)+'</svg>');a[w]={src:path,source:'English Academy 6',kind:'illustration'};added++;}fs.writeFileSync('visual/illustrations.json',JSON.stringify(a,null,2));console.log('Generated',added,'original dialogue illustrations; total',Object.keys(a).length,'unique',new Set(Object.values(a).map(x=>x.src)).size);