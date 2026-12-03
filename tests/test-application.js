'use strict';
const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('node:assert/strict');
const base=path.join(__dirname,'..'),ctx={console};ctx.window=ctx;vm.createContext(ctx);
for(const f of ['music-theory.js','lessons.js','illustrated-lessons.js','beginner-lessons.js','theory-lessons.js','interval-lessons.js','extended-chords-lessons.js','fretboard-logic.js','fretboard-lessons.js','application-lessons.js'])vm.runInContext(fs.readFileSync(path.join(base,f),'utf8'),ctx,{filename:f});
const M=ctx.MusicTheory,V=ctx.VoicingLogic,L=ctx.FretboardLogic;
assert.equal(ctx.courseData.length,8,'parts preserved');
const ids=ctx.courseData.flatMap((part,i)=>part[2].map((_,j)=>`${i+1}-${j+1}`));
assert.equal(ids.length,73);for(const id of ids){assert.ok(ctx.lessonData[id]?.goal,`missing lesson: ${id}`);assert.ok(ctx.LearningPriority.view(id,ctx.lessonData[id]).includes('達成の目安'),`missing priority view: ${id}`);}
assert.equal(M.PLAIN[L.mod(L.midi(5,3))],'G','6弦3F must be G');
assert.equal(M.PLAIN[L.mod(L.midi(5,4))],'G♯','6弦4F must be G♯');
assert.equal(M.chord('B','aug').map(x=>x.name).join('・'),'B・D♯・F𝄪','chord spelling retained');
assert.equal(M.chord('C♯','').map(x=>x.name).join('・'),'C♯・E♯・G♯');
const qualities=['','m','dim','aug','sus4','sus2'];let formcount=0;
for(const shape of ['A','E'])for(const q of qualities){
 const a=V.qForm(shape,q),result=V.verify(a,q);assert.equal(result.complete,true,`${shape}: B${q} incorrectly voiced`);assert.equal(result.missing.length,0);assert.equal(result.extra.length,0);formcount++;
}
const aug=V.qForm('A','aug');assert.deepEqual(Array.from(aug),[3,4,4,5,2,-1]);
const omitted=V.prepareForm('A','aug','omit1');assert.equal(V.verify(omitted,'aug').complete,true,'omit repeated #5');
assert.equal(V.verify(V.prepareForm('A','aug','high3'),'aug').complete,true,'upper three-note voicing');
const dropThird=V.prepareForm('A','aug','omit2');assert.equal(V.verify(dropThird,'aug').missing[0].name,'D♯','omit only 3rd');
const mixed=V.prepareForm('A','aug','mixed');assert.equal(V.verify(mixed,'aug').extra[0],6,'natural fifth mixed in');
for(const s of [0,1,2,3,4]){const a=V.prepareForm('A','aug','full');a[s]=-1;const result=V.verify(a,'aug');assert.equal(result.missing.length,s===1?1:0,`mute ${s+1} string`)}
const html=fs.readFileSync(path.join(base,'tools.html'),'utf8');
assert.match(html,/const note=on\?\(baseSpell\[n\]\|\|N\[n\]\)/,'chord spelling must be scoped to pressed note');
assert.match(html,/N=\['C','C♯','D','D♯'/,'general labels should be sharp-first');
console.log(`PASS: ${ids.length} lessons and learning priorities, ${formcount} A/E shapes, repeated-note omission, extra-note detection, generic sharp notation`);
