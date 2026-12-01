const fs=require('node:fs'),assert=require('node:assert/strict'),rows=JSON.parse(fs.readFileSync('activity-definitions-source.json','utf8'));
assert.equal(rows.length,109);const keys=new Set([...rows.map(r=>r[0]),'his']),p='definitions-fr-source.txt';
let lines=fs.readFileSync(p,'utf8').replace(/^\uFEFF/,'').split(/\r?\n/).filter(Boolean).filter(l=>!keys.has(l.slice(0,l.indexOf('|'))));
lines.push(...rows.map(r=>r[0]+'|'+r[4]));lines.push('his|Déterminant possessif qui indique l’appartenance à un garçon, à un homme ou à un animal masculin.');
fs.writeFileSync(p,lines.join('\n')+'\n');console.log('Repaired 109 activity French definitions and his.');