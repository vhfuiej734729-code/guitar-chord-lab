/* Guitar Chord Lab 6.3 — standard-tuning fretboard mathematics.
   Original code, no external assets or dependencies.
   String index: 0=1st (E4) ... 5=6th (E2). All pitches are MIDI note numbers. */
(function(global){
'use strict';
const TUNING=Object.freeze([64,59,55,50,45,40]);
const mod=n=>(n%12+12)%12;
const SHAPES=Object.freeze({
 A:Object.freeze({name:'A型',root:'A',rootIndex:4,frets:Object.freeze([0,2,2,2,0,-1])}),
 E:Object.freeze({name:'E型',root:'E',rootIndex:5,frets:Object.freeze([0,0,1,2,2,0])})
});
function assertString(s){if(!Number.isInteger(s)||s<0||s>5)throw Error('弦番号が不正です')}
function midi(s,f){assertString(s);if(!Number.isInteger(f)||f<0)throw Error('フレット番号が不正です');return TUNING[s]+f}
function neighbour(s,f,semitones){assertString(s);if(s===0)return null;const t=s-1, fret=midi(s,f)+semitones-TUNING[t];return {s:t,f:fret,possible:fret>=0,interval:semitones}}
function octave(s,f){assertString(s);if(s<2)return null;const t=s-2, fret=midi(s,f)+12-TUNING[t];return{s:t,f:fret,possible:fret>=0,interval:12}}
function shifted(shapeName,step){const base=SHAPES[shapeName];if(!base||!Number.isInteger(step)||step<0||step>12)throw Error('移動量が不正です');return {
 name:base.name,step,rootIndex:base.rootIndex,rootPc:mod(midi(base.rootIndex,base.frets[base.rootIndex])+step),
 frets:base.frets.map(f=>f<0?-1:f+step)
};}
function role(rootPc,pc){const n=mod(pc-rootPc);return n===0?'R':n===3?'♭3':n===4?'3':n===6?'♭5':n===7?'5':n===8?'♯5':null}
function positionsOf(pc,{strings=[0,1,2,3,4,5],maxFret=12}={}){return strings.flatMap(s=>{assertString(s);return Array.from({length:maxFret+1},(_,f)=>({s,f,pc:mod(midi(s,f))})).filter(x=>x.pc===mod(pc))})}
global.FretboardLogic=Object.freeze({TUNING,SHAPES,mod,midi,neighbour,octave,shifted,role,positionsOf});
})(typeof window==='undefined'?globalThis:window);
