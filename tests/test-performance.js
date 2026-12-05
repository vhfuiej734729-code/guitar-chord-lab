const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const root=path.resolve(__dirname,'..');
const ctx={window:{},document:{addEventListener(){}},setInterval,clearInterval,setTimeout,clearTimeout,console};ctx.window=ctx;vm.createContext(ctx);
for(const f of ['music-theory.js','lessons.js','illustrated-lessons.js','beginner-lessons.js','theory-lessons.js','interval-lessons.js','extended-chords-lessons.js','fretboard-logic.js','fretboard-lessons.js','application-lessons.js','form-comparison-lessons.js','audio-lab.js','scale-lessons.js','band-lessons.js','performance-lessons.js','picking-drill.js']){vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f})}
const lessons=ctx.lessonData,cd=ctx.courseData;
for(const id of ['4-8','4-9','4-10','4-11']){assert(lessons[id],id);assert(lessons[id].theory.length>1000,id+' content');assert(lessons[id].practice.length>=3,id+' practices')}
assert.equal(cd[3][2].length,11);const total=cd.reduce((sum,c)=>sum+c[2].length,0);assert.equal(total,79);
assert.equal(Object.keys(lessons).length,79);assert(lessons['7-2'].theory.includes('その人らしさ'));
assert(lessons['8-1'].theory.includes('拾われないわけではありません'));assert(lessons['4-9'].theory.includes('55BPM'));
assert(lessons['4-10'].theory.includes('Aメジャー'));assert(lessons['4-8'].theory.includes('おにぎり型'));
assert(lessons['1-4'].theory.includes('少し低く'));assert(lessons['7-9'].theory.includes('Cmaj7'));
assert(ctx.LearningPriority.view('4-8',lessons['4-8']).includes('感覚で習得'));
const dbg=ctx.PickingDrillDebug,all=['up','down','mixed','single','cscale','ascale','ctones','atones'];
for(let start=1;start<=12;start++) for(const pattern of all){const notes=dbg.makeSequence(pattern,start);assert(notes.length>0,pattern+' '+start);assert(notes.every(n=>n.f>=start&&n.f<=start+3));assert(notes.every(n=>[0,1,2,3,4,5].includes(n.s)));assert(notes.every(n=>n.n===[64,59,55,50,45,40][n.s]+n.f));assert(dbg.drawBoard(notes,notes[0]).includes('<svg'));
 if(pattern==='single')assert(notes.every(n=>n.s===5));if(pattern==='up'||pattern==='single')assert(notes[0].s===5&&notes[0].f===start);
 if(pattern==='down')assert(notes[0].s===0&&notes[0].f===start+3);
 let pcs={cscale:[0,2,4,5,7,9,11],ascale:[9,11,1,2,4,6,8],ctones:[0,4,7,11],atones:[9,1,4,8]}[pattern];
 if(pcs)assert(notes.every(n=>pcs.includes(n.n%12)),pattern+' quality');
}
for(const f of ['index.html','phrases.html']){const txt=fs.readFileSync(path.join(root,f),'utf8');assert(txt.includes('picking-drill.js'),f);assert(txt.includes('performance-lessons.css'),f)}
console.log('PASS 79 lessons, lesson links, priority badges, drill patterns over all 12 positions (96 cases), tuning/degree/spelling, integration');
