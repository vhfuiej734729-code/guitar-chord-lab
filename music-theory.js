/* Guitar Chord Lab 6.4 — pitch classes (sounds) and written note names are distinct.
   Original implementation, no third-party code/dependencies. */
(function(global){
 'use strict';
 const LETTERS=['C','D','E','F','G','A','B'];
 const NATURAL=[0,2,4,5,7,9,11];
 // Generic fretboard/keyboard labels are sharp-first, not harmonic spellings.
 const PLAIN=['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B'];
 const ROOTS=['C','C♯','D♭','D','D♯','E♭','E','E♯','F♭','F','F♯','G♭','G','G♯','A♭','A','A♯','B♭','B','B♯','C♭'];
 const CHORD={
  '':[[1,0],[3,4],[5,7]],m:[[1,0],[3,3],[5,7]],
  '7':[[1,0],[3,4],[5,7],[7,10]],M7:[[1,0],[3,4],[5,7],[7,11]],
  m7:[[1,0],[3,3],[5,7],[7,10]],sus4:[[1,0],[4,5],[5,7]],
  sus2:[[1,0],[2,2],[5,7]],add9:[[1,0],[3,4],[5,7],[9,14]],
  '6':[[1,0],[3,4],[5,7],[6,9]],m6:[[1,0],[3,3],[5,7],[6,9]],
  dim:[[1,0],[3,3],[5,6]],aug:[[1,0],[3,4],[5,8]],
  'm7♭5':[[1,0],[3,3],[5,6],[7,10]],dim7:[[1,0],[3,3],[5,6],[7,9]],
  '5':[[1,0],[5,7]]
 };
 const SCALES={
  major:[[1,0],[2,2],[3,4],[4,5],[5,7],[6,9],[7,11]],
  minor:[[1,0],[2,2],[3,3],[4,5],[5,7],[6,8],[7,10]],
  pmajor:[[1,0],[2,2],[3,4],[5,7],[6,9]],
  pminor:[[1,0],[3,3],[4,5],[5,7],[7,10]],
  blues:[[1,0],[3,3],[4,5],[5,6],[5,7],[7,10]],
  harmonic:[[1,0],[2,2],[3,3],[4,5],[5,7],[6,8],[7,11]]
 };
 const mod=n=>(n%12+12)%12;
 function accidentals(s){let delta=0;for(const a of s){if(a==='♯'||a==='#'||a==='＃')delta++;else if(a==='♭'||a==='b')delta--;else if(a==='𝄪'||a==='x')delta+=2;else if(a==='𝄫')delta-=2;else throw Error('未対応の変化記号: '+a)}return delta}
 function pc(name){if(typeof name!=='string'||!LETTERS.includes(name[0]))throw Error('音名が不正です: '+name);return mod(NATURAL[LETTERS.indexOf(name[0])]+accidentals(name.slice(1)))}
 function normalizedAlter(target){let diff=mod(target+6)-6;return diff===-6?6:diff}
 function accidentalText(diff){if(diff===0)return '';const two=Math.floor(Math.abs(diff)/2),one=Math.abs(diff)%2;return (diff>0?'𝄪':'𝄫').repeat(two)+(diff>0?'♯':'♭').repeat(one)}
 // degree is an INCLUSIVE letter count (1=root, 3=third, 5=fifth, 9=ninth).
 function spell(root,degree,semitones){if(!Number.isInteger(degree)||degree<1||!Number.isInteger(semitones))throw Error('Invalid interval');const start=LETTERS.indexOf(root[0]);const letter=(start+degree-1)%7;const pitch=mod(pc(root)+semitones);return LETTERS[letter]+accidentalText(normalizedAlter(pitch-NATURAL[letter]))}
 function tones(root,formula){return formula.map(([d,s])=>({degree:d,semitones:s,pc:mod(pc(root)+s),name:spell(root,d,s)}))}
 function chord(root,quality=''){if(!Object.prototype.hasOwnProperty.call(CHORD,quality))throw Error('未対応のコード種類: '+quality);return tones(root,CHORD[quality])}
 function scale(root,kind='major'){if(!Object.prototype.hasOwnProperty.call(SCALES,kind))throw Error('未対応の音階: '+kind);return tones(root,SCALES[kind])}
 function mapFromTones(items){const map={};for(const n of items)map[n.pc]=n.name;return map}
 const chordMap=(root,quality)=>mapFromTones(chord(root,quality));
 const scaleMap=(root,kind)=>mapFromTones(scale(root,kind));
 function chordDegreeLabel(degree,semi){if(degree===1)return 'R';if(degree===3)return semi===3?'♭3':semi===4?'3':'3('+semi+'半音)';if(degree===5)return semi===6?'♭5':semi===7?'5':semi===8?'♯5':'5('+semi+'半音)';if(degree===7)return semi===9?'𝄫7':semi===10?'♭7':semi===11?'7':'7('+semi+'半音)';if(degree===9)return '9';return String(degree)}
 const chordDegreeMap=(root,quality)=>{const m={};for(const t of chord(root,quality))m[t.pc]=chordDegreeLabel(t.degree,t.semitones);return m};
 function choose(rootPc, preference){if(preference&&pc(preference)===mod(rootPc))return preference;return PLAIN[mod(rootPc)]}
 // For seven-note scales, derive each diatonic chord by skipping scale degrees.
 function diatonic(root,scaleKind='major'){
  const s=scale(root,scaleKind);if(s.length!==7)throw Error('Diatonic requires a seven-tone scale');
  return s.map((n,i)=>{const t=[s[i],s[(i+2)%7],s[(i+4)%7]],intervals=t.map(x=>mod(x.pc-n.pc));const q=Object.keys(CHORD).filter(k=>['','m','dim','aug'].includes(k)).find(k=>CHORD[k].map(v=>mod(v[1])).join(',')===intervals.join(','));return{root:n.name,quality:q===undefined?'?':q,notes:t.map(x=>x.name),pcs:t.map(x=>x.pc)};});
 }
 global.MusicTheory=Object.freeze({LETTERS,NATURAL,PLAIN,ROOTS,CHORD,SCALES,mod,pc,spell,tones,chord,scale,chordMap,scaleMap,chordDegreeMap,chordDegreeLabel,choose,diatonic});
})(typeof window==='undefined'?globalThis:window);
