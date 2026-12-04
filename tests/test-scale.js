'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const dir=path.join(__dirname,'..'),ctx={};ctx.window=ctx;vm.createContext(ctx);
for(const f of ['music-theory.js','lessons.js','illustrated-lessons.js','beginner-lessons.js','theory-lessons.js','interval-lessons.js','extended-chords-lessons.js','fretboard-logic.js','fretboard-lessons.js','application-lessons.js','form-comparison-lessons.js','scale-lessons.js','band-lessons.js'])vm.runInContext(fs.readFileSync(path.join(dir,f),'utf8'),ctx,{filename:f});
assert.equal(ctx.courseData.reduce((n,c)=>n+c[2].length,0),75);
for(const [id,semis,notes] of [['C-major',[0,2,4,5,7,9,11,12],['C','D','E','F','G','A','B','C']],['A-minor',[0,2,3,5,7,8,10,12],['A','B','C','D','E','F','G','A']],['C-minor',[0,2,3,5,7,8,10,12],['C','D','E♭','F','G','A♭','B♭','C']]]){
 const d=ctx.ScaleLessonData[id];assert.deepEqual(Array.from(d.semitones),semis);assert.deepEqual(Array.from(d.notes),notes);
 const pcs=d.notes.map(n=>ctx.MusicTheory.pc(n));assert.deepEqual(Array.from(pcs),Array.from(semis.map(n=>ctx.MusicTheory.mod(ctx.MusicTheory.pc(d.root)+n))));
}
const unique=d=>new Set(d.notes.slice(0,7).map(n=>ctx.MusicTheory.pc(n)));
assert.equal([...unique(ctx.ScaleLessonData['C-major'])].filter(n=>!unique(ctx.ScaleLessonData['A-minor']).has(n)).length,0);
assert.equal([...unique(ctx.ScaleLessonData['C-major'])].filter(n=>!unique(ctx.ScaleLessonData['C-minor']).has(n)).length,3);
assert.equal(ctx.MusicTheory.pc('E')-ctx.MusicTheory.pc('C'),4);
assert.equal(ctx.MusicTheory.pc('E')-ctx.MusicTheory.pc('A')+12,7);
assert.match(ctx.lessonData['6-9'].theory,/0Fから1F・2F・3F・4F/);
assert.match(ctx.lessonData['6-9'].theory,/halfStepCounter/);
for(const w of ['曜日は固定','7. 同じメロディー','1週間','ジェットコースター','自宅','灰色','主音','7-2'])assert.ok(ctx.lessonData['7-1'].theory.includes(w),w);
assert.match(ctx.lessonData['7-1'].theory,/scaleMelody/);
const index=fs.readFileSync(path.join(dir,'index.html'),'utf8'),site=fs.readFileSync(path.join(dir,'site.js'),'utf8');
for(const f of ['scale-lessons.js','scale-lessons.css','band-lessons.js','band-lessons.css','audio-lab.js'])assert.ok(index.includes(f));
for(const fn of ['bindScaleLessons','bindHalfStepCounter','stopScaleLab'])assert.ok(site.includes(fn));
console.log('PASS: 75 lessons, three scale configurations, note spellings, pitch classes, hearing lessons and hook wiring');
