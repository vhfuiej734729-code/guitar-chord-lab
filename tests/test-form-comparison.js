/* Ver.6.5.1 comparison lab regression checks — self-contained, no NPM. */
const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('node:assert/strict');
const dir=path.resolve(__dirname,'..');
const ctx=vm.createContext({console});ctx.window=ctx;
for(const file of ['music-theory.js','lessons.js','illustrated-lessons.js','beginner-lessons.js','theory-lessons.js','interval-lessons.js','extended-chords-lessons.js','fretboard-logic.js','fretboard-lessons.js','application-lessons.js','form-comparison-lessons.js']) vm.runInContext(fs.readFileSync(path.join(dir,file),'utf8'),ctx,{filename:file});
const L=ctx.FormCompareLogic;assert(L,'missing comparison logic');
const G=[3,3,4,5,5,3], C=[3,5,5,5,3,-1];
assert.equal(ctx.courseData.flatMap(x=>x[2]).length,74,'lesson count');
assert(ctx.lessonData['6-12'],'new lesson missing');
assert.equal(ctx.courseData[5][2].at(-1),'E型G・A型Cで学ぶ度数配置と重複音の省略');
const obs=(key,frets)=>frets.slice().reverse().map((f,j)=>f<0?'×':L.name(5-j,f));
assert.deepEqual(obs('G',G),['G','D','G','B','D','G']);
assert.deepEqual(obs('C',C),['×','C','G','C','E','G']);
assert.deepEqual(G.slice().reverse().map((f,j)=>L.role('G',5-j,f)),['1','5','1','3','5','1']);
assert.deepEqual(C.slice().reverse().map((f,j)=>L.role('C',5-j,f)),[null,'1','5','1','3','5']);
const count=(key,shape)=>L.analyze(key,shape).counts;
assert.equal(JSON.stringify(count('G',G)),JSON.stringify({1:3,3:1,5:2}));
assert.equal(JSON.stringify(count('C',C)),JSON.stringify({1:2,3:1,5:2}));
const gm=G.slice();gm[0]=-1;assert(L.analyze('G',gm).complete,'omit first string should retain complete G major');
const g3=G.slice();g3[2]=-1;assert(!L.analyze('G',g3).complete);assert.deepEqual(Array.from(L.analyze('G',g3).missing),['3']);
const cm=C.slice();cm[0]=-1;assert(L.analyze('C',cm).complete);
const c3=C.slice();c3[1]=-1;assert.deepEqual(Array.from(L.analyze('C',c3).missing),['3']);
const gb=G.slice();gb[5]=-1;assert.equal(L.analyze('G',gb).bass.note,'D');assert.equal(L.analyze('G',gb).bassIsRoot,false);
// Adjacent-string semitone difference and special correction.
const semis=(s1,f1,s2,f2)=>L.tone(s2,f2)-L.tone(s1,f1);
assert.equal(semis(5,3,4,5),7); // G2 -> D3
assert.equal(semis(4,3,3,5),7); // C3 -> G3
assert.equal(semis(3,5,2,4),4); // G3 -> B3
assert.equal(semis(2,5,1,5),4); // C4 -> E4
assert.equal(semis(2,5,1,4),3); // C4 -> Eb4: wrong for major third
assert.equal(semis(2,5,1,8),7); // C4 -> G4
assert.equal(semis(5,3,3,5),12);
assert.equal(semis(4,3,2,5),12);
assert.equal(semis(5,3,0,3),24);
// Cross-shape fifth: G-shape 2nd string 3F (D4) -> C-shape 1st string 3F (G4).
// Both are fifths of their respective roots; the adjacent 2nd/1st strings are P4 apart.
assert.equal(L.name(1,3),'D');
assert.equal(L.name(0,3),'G');
assert.equal(L.role('G',1,3),'5');
assert.equal(L.role('C',0,3),'5');
assert.equal(semis(1,3,0,3),5);
assert.equal(semis(5,3,4,3),5); // roots G2 -> C3
assert.equal(semis(5,3,1,3),19); // G2 -> D4 = 12+7
assert.equal(semis(4,3,0,3),19); // C3 -> G4 = 12+7
const bridge=L.crossFifthBridge({G,C});
assert(bridge.includes('E型G　2弦3F'));
assert(bridge.includes('A型C　1弦3F'));
assert(bridge.includes('marker-end="url(#fc-cross-head)"'));
assert(bridge.includes('同じ3F＝フレット補正なし'));
const mutedG=G.slice();mutedG[1]=-1;const mutedC=C.slice();mutedC[0]=-1;
const mutedBridge=L.crossFifthBridge({G:mutedG,C:mutedC});
assert(mutedBridge.includes('ミュート')); // no crash if string target muted

for(const [key,shape] of [['G',G],['C',C]])for(const mode of ['degree','note'])for(const focus of ['all','fifth','octave','third','correction','crossFifth']){
 const svg=L.fretboard(key,shape,mode,focus);assert(svg.includes('<svg'));assert(svg.includes('</svg>'));
 if(mode==='degree')assert(svg.includes('>3</text>'));
 if(mode==='note')assert(svg.includes('>G</text>'));
}
for(const id of ['5-3','6-2','6-3','6-9','6-10'])assert(ctx.lessonData[id].theory.includes('#lesson-6-12'),`crosslink ${id}`);
assert(ctx.lessonData['6-12'].theory.includes('data-fc-card="G"'));
assert(ctx.lessonData['6-12'].theory.includes('data-fc-card="C"'));
assert(ctx.lessonData['6-12'].theory.includes('data-fc-cross-bridge'));
assert(ctx.lessonData['6-12'].theory.includes('2弦→1弦は、補正なし'));
assert(ctx.lessonData['6-12'].theory.includes('G → C'));

// DOM-independent interaction simulation: exercise actual event bindings.
const makeEl=()=>({innerHTML:'',textContent:'',attrs:{},events:{},value:'',dataset:{},
  setAttribute(k,v){this.attrs[k]=v},addEventListener(k,f){this.events[k]=f}});
const cards={G:{},C:{}};
for(const key of ['G','C']){
  cards[key].els=Object.fromEntries(['[data-fc-board]','[data-fc-count]','[data-fc-result]','[data-fc-buttons]'].map(k=>[k,makeEl()]));
  cards[key].querySelector=q=>cards[key].els[q];
}
const focusEl=makeEl();const focusTextEl=makeEl();const bridgeEl=makeEl();
const modeElements=['degree','note'].map(val=>({...makeEl(),dataset:{fcDisplay:val}}));
const fakeRoot={events:{},addEventListener(k,f){this.events[k]=f},
  querySelectorAll(q){assert.equal(q,'[data-fc-display]');return modeElements},
  querySelector(q){if(q==='[data-fc-focus]')return focusEl;if(q==='[data-fc-focus-text]')return focusTextEl;if(q==='[data-fc-cross-bridge]')return bridgeEl;
    const k=q.match(/^\[data-fc-card="([GC])"\]$/)?.[1];return k?cards[k]:null}};
ctx.document={getElementById:id=>id==='formCompareLab'?fakeRoot:null};
ctx.bindFormCompareLessons();
assert(bridgeEl.innerHTML.includes('同じ3F＝フレット補正なし'));
assert(cards.G.els['[data-fc-result]'].innerHTML.includes('構成音は成立'));
assert(cards.C.els['[data-fc-board]'].innerHTML.includes('<svg'));
const simulateString=(key,s)=>fakeRoot.events.click({target:{closest:sel=>sel==='[data-fc-string]'?
  {disabled:false,dataset:{fcString:String(s)},closest:q=>q==='[data-fc-card]'?{dataset:{fcCard:key}}:null}:null}});
simulateString('G',0);assert(cards.G.els['[data-fc-result]'].innerHTML.includes('構成音は成立'));
simulateString('G',2);assert(cards.G.els['[data-fc-result]'].innerHTML.includes('構成音が不足'));
focusEl.events.change({target:{value:'correction'}});
assert(focusTextEl.textContent.includes('2弦'));
assert(cards.C.els['[data-fc-board]'].innerHTML.includes('+1F補正'));
focusEl.events.change({target:{value:'crossFifth'}});
assert(focusTextEl.textContent.includes('＋1F補正は不要'));
assert(cards.G.els['[data-fc-board]'].innerHTML.includes('data-fc-cross-target="G"'));
assert(cards.C.els['[data-fc-board]'].innerHTML.includes('data-fc-cross-target="C"'));

fakeRoot.events.click({target:{closest:sel=>sel==='[data-fc-reset]'?{}:null}});
assert(cards.G.els['[data-fc-result]'].innerHTML.includes('構成音は成立'));
fakeRoot.events.click({target:{closest:sel=>sel==='[data-fc-display]'?{dataset:{fcDisplay:'note'}}:null}});
assert(cards.G.els['[data-fc-board]'].innerHTML.includes('>B</text>'));
console.log('Ver.6.5.1 comparison test passed: 74 lessons, both forms, pitch/roles, missing notes, inversion, string correction, SVG and crosslinks.');
