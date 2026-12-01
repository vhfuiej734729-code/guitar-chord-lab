const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm'),path=require('path');
const base=path.resolve(__dirname,'..');const context={window:{}};vm.createContext(context);
for(const file of ['music-theory.js','fretboard-logic.js'])vm.runInContext(fs.readFileSync(path.join(base,file),'utf8'),context,{filename:file});
const M=context.window.MusicTheory,L=context.window.FretboardLogic;
for(let s=0;s<6;s++)for(let f=0;f<=17;f++)assert.equal(L.midi(s,f),L.TUNING[s]+f);
for(let s=1;s<6;s++)for(let f=0;f<=12;f++){
 const sem=s===2?4:5;assert.equal(L.midi(s-1,f)-L.midi(s,f),sem);
 for(const iv of [3,4,5,6,7,8,12]){const t=L.neighbour(s,f,iv);assert.equal(L.TUNING[t.s]+t.f-L.midi(s,f),iv);assert.equal(t.f-f,iv-sem)}
}
for(let s=2;s<6;s++)for(let f=0;f<=14;f++){
 const t=L.octave(s,f);assert.equal(L.midi(t.s,t.f)-L.midi(s,f),12);assert.equal(t.f-f,[3,3,2,2][s-2]);
}
const octaveCases=[[[5,3],[3,5]],[[4,3],[2,5]],[[3,1],[1,4]],[[2,2],[0,5]]];
for(const [a,b] of octaveCases){const t=L.octave(...a);assert.equal(t.s,b[0]);assert.equal(t.f,b[1]);}
assert.deepEqual([...L.shifted('A',2).frets],[2,4,4,4,2,-1]);
assert.deepEqual([...L.shifted('E',3).frets],[3,3,4,5,5,3]);
assert.deepEqual(Array.from(M.chord('B',''),x=>x.name),['B','D♯','F♯']);
for(const shape of ['A','E'])for(let k=0;k<=10;k++){
 const shift=L.shifted(shape,k),base=L.SHAPES[shape],name=M.choose(shift.rootPc),tones=M.chord(name,'');
 for(let s=0;s<6;s++){
  if(base.frets[s]<0){assert.equal(shift.frets[s],-1);continue}
  assert.equal(shift.frets[s]-base.frets[s],k);
  const dist=L.mod(L.midi(s,shift.frets[s])-shift.rootPc);assert.ok([0,4,7].includes(dist),`${shape}+${k} string ${s} ${dist}`);
  assert.ok(tones.some(x=>x.pc===L.mod(L.midi(s,shift.frets[s]))));
 }
}
assert.equal(L.midi(0,3)-L.midi(5,3),24,'1st and 6th same fret are 2 octaves apart');
for(let s=0;s<6;s++)for(let f=0;f<=10;f++)assert.equal(L.midi(s,f+12)-L.midi(s,f),12);
const caged=[[-1,3,2,0,1,0],[-1,3,5,5,5,3],[8,7,5,5,5,8],[8,10,10,9,8,8],[-1,-1,10,12,13,12]];
// Original published page arrays use 1st→6th ordering; verify each is a C major voicing.
const source=[ [0,1,0,2,3,-1],[3,5,5,5,3,-1],[8,5,5,5,7,8],[8,8,9,10,10,8],[12,13,12,10,-1,-1] ];
for(let i=0;i<5;i++)for(let s=0;s<6;s++)if(source[i][s]>=0)assert.ok([0,4,7].includes(L.mod(L.midi(s,source[i][s]))),`${i} ${s}`);
console.log('PASS fretboard: tuning, full-fret octaves, interval cross-string rules, A/E shifts 0..10, five CAGED forms, 6.2 spelling.');
