// Run: node tests/test-music-spelling.js (no dependencies)
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const ctx={};vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../music-theory.js'),'utf8'),ctx);
const M=ctx.MusicTheory;
const cases=[
 ['A','','A C♯ E'],['B','','B D♯ F♯'],['B','m','B D F♯'],
 ['B','dim','B D F'],['B','aug','B D♯ F𝄪'],['E','aug','E G♯ B♯'],
 ['C♯','','C♯ E♯ G♯'],['G♭','','G♭ B♭ D♭'],['C','dim','C E♭ G♭'],
 ['C♯','M7','C♯ E♯ G♯ B♯'],['C♯','7','C♯ E♯ G♯ B'],
 ['B','7','B D♯ F♯ A'],['B','M7','B D♯ F♯ A♯'],['B','m7','B D F♯ A'],
 ['B','sus4','B E F♯'],['B','add9','B D♯ F♯ C♯'],
 ['C♭','','C♭ E♭ G♭'],['F♭','','F♭ A♭ C♭'],
 ['F♯','dim7','F♯ A C E♭'],['D♭','dim7','D♭ F♭ A𝄫 C𝄫']
];
for(const [r,q,expected] of cases)assert.equal(M.chord(r,q).map(x=>x.name).join(' '),expected,`${r}${q}`);
let checked=0;
for(const root of M.ROOTS){
 for(const q of Object.keys(M.CHORD)){
  const tones=M.chord(root,q);
  for(let i=0;i<tones.length;i++){
   const t=tones[i],expected=M.CHORD[q][i],letters=M.LETTERS;
   assert.equal(M.pc(t.name),M.mod(M.pc(root)+expected[1]),`${root}${q}: ${t.name} wrong pitch`);
   assert.equal(t.name[0],letters[(letters.indexOf(root[0])+expected[0]-1)%7],`${root}${q}: ${t.name} wrong letter`);
   checked++;
  }
 }
 for(const q of Object.keys(M.SCALES)){
  const tones=M.scale(root,q);
  for(let i=0;i<tones.length;i++){
   const t=tones[i],expected=M.SCALES[q][i];
   assert.equal(M.pc(t.name),M.mod(M.pc(root)+expected[1]));
   assert.equal(t.name[0],M.LETTERS[(M.LETTERS.indexOf(root[0])+expected[0]-1)%7]);
   checked++;
  }
 }
 for(const item of M.diatonic(root,'major')){
  assert.notEqual(item.quality,'?');
  for(let i=0;i<3;i++)assert.equal(M.pc(item.notes[i]),item.pcs[i]);
  checked++;
 }
}
assert.deepEqual(Array.from(M.scale('G♭','major'),x=>x.name),['G♭','A♭','B♭','C♭','D♭','E♭','F']);
console.log(`PASS: ${cases.length} reference cases + ${checked} root/quality/scale/diatonic assertions`);
