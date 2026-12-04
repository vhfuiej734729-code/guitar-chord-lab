'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const dir=path.join(__dirname,'..'),ctx={};ctx.window=ctx;vm.createContext(ctx);
for(const f of ['music-theory.js','lessons.js','illustrated-lessons.js','beginner-lessons.js','theory-lessons.js','interval-lessons.js','extended-chords-lessons.js','fretboard-logic.js','fretboard-lessons.js','application-lessons.js','form-comparison-lessons.js','audio-lab.js','scale-lessons.js','band-lessons.js'])vm.runInContext(fs.readFileSync(path.join(dir,f),'utf8'),ctx,{filename:f});
const ids=ctx.courseData.flatMap((c,i)=>c[2].map((_,j)=>`${i+1}-${j+1}`));
assert.equal(ids.length,75);ids.forEach(id=>assert.ok(ctx.lessonData[id],id));assert.equal(ctx.courseData[6][2][8],'バンド全体で考える音楽理論');
const l1=ctx.lessonData['7-1'].theory,l2=ctx.lessonData['7-2'].theory,l9=ctx.lessonData['7-9'].theory;
for(const phrase of ['scale-food-plates','scale-food-chart','scale-drama','scale-dish-name','scale-drama-card','scale-distance','scale-colors','scaleCoaster','scale-week','scaleMelody','C→Amを続けて比較'])assert.ok(l1.includes(phrase),phrase);
for(const phrase of ['bandKeyCompare','keyModDemo','キーは人によって','D♭','band-landing-diagram'])assert.ok(l2.includes(phrase),phrase);
for(const phrase of ['bandBassLab','bandOrchestra','bandLineLab','band-building','C/E','C/G','Am7','C/A','楽器ごと','C・E・G','ベース'])assert.ok(l9.includes(phrase),phrase);
for(const [name,n,pcs] of [['C',48,['C','E','G']],['E',52,['C','E','G']],['G',55,['C','E','G']],['A',57,['A','C','E','G']]]){assert.equal(ctx.BandLessons.keys[name].bass,name);assert.equal(n%12,ctx.MusicTheory.pc(name));assert.deepEqual(Array.from(ctx.BandLessons.keys[name].notes),pcs);}
const index=fs.readFileSync(path.join(dir,'index.html'),'utf8'),site=fs.readFileSync(path.join(dir,'site.js'),'utf8');
for(const f of ['audio-lab.js','band-lessons.js','band-lessons.css'])assert.ok(index.includes(f));assert.ok(site.includes('bindBandLessons')&&site.includes('stopBandLessons'));
for(const f of ['band-lessons.js','scale-lessons.js','audio-lab.js','site.js'])require('node:child_process').execFileSync('node',['--check',path.join(dir,f)]);
console.log('PASS: 75 lessons; 7-1 diagrams and audio UI; 7-2 key/modulation; 7-9 band, chords and bass; syntax and links');
