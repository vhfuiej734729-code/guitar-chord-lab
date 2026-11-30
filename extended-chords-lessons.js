/* Guitar Chord Lab 6.1 — advanced chord beginner lesson.
   All graphics are original SVG built in the browser; no external libraries/assets. */
(()=>{
'use strict';
const d=window.lessonData;
const H=s=>`<h3 class="teach-heading">${s}</h3>`;
const P=s=>`<p>${s}</p>`;
const fact=(h,s)=>`<aside class="teach-fact"><strong>${h}</strong><p>${s}</p></aside>`;
const table=(heads,rows)=>`<div class="table-wrap"><table class="learn-table"><thead><tr>${heads.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(a=>`<tr>${a.map(v=>`<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const mod=n=>(n%12+12)%12;
const letters=['C','D','E','F','G','A','B'], natural=[0,2,4,5,7,9,11];
const roots=[['C',0],['C♯',1],['D',2],['E♭',3],['E',4],['F',5],['F♯',6],['G',7],['A♭',8],['A',9],['B♭',10],['B',11]];
const types=[
 {id:'major',suffix:'',title:'メジャー（基準）',intervals:[[1,0],[3,4],[5,7]],desc:'ルート・長3度・完全5度。ほかのコードを比べる出発点。',change:'基準：1・3・5'},
 {id:'7',suffix:'7',title:'セブンス（7th）',intervals:[[1,0],[3,4],[5,7],[7,10]],desc:'メジャー三和音に短7度（♭7）を足す。7という表記は、通常ドミナント7thを指す。',change:'1・3・5 ＋ ♭7'},
 {id:'M7',suffix:'M7',title:'メジャーセブンス（M7）',intervals:[[1,0],[3,4],[5,7],[7,11]],desc:'メジャー三和音に長7度（7）を足す。「M」は長7度の意味。',change:'1・3・5 ＋ 7'},
 {id:'m7',suffix:'m7',title:'マイナーセブンス（m7）',intervals:[[1,0],[3,3],[5,7],[7,10]],desc:'短3度のマイナー三和音に短7度（♭7）を足す。3度と7度の両方を確認。',change:'1・♭3・5 ＋ ♭7'},
 {id:'sus4',suffix:'sus4',title:'サスフォー（sus4）',intervals:[[1,0],[4,5],[5,7]],desc:'3度を4度に置き換える。3度は残さない。susは suspended（保留された）の略。',change:'1・4・5（3度はなし）'},
 {id:'add9',suffix:'add9',title:'アドナイン（add9）',intervals:[[1,0],[3,4],[5,7],[9,14]],desc:'長3度を残して9度を足す。9度は2度を1オクターブ上に伸ばした音程。',change:'1・3・5 ＋ 9'}
];
const fmtDegree=(deg,semi)=>{if(deg===1)return '1';if(deg===3)return semi===3?'♭3':'3';if(deg===4)return '4';if(deg===5)return '5';if(deg===7)return semi===10?'♭7':'7';if(deg===9)return '9';return String(deg)};
function spell(rootName,rootPc,degree,semitones){
 const i=(letters.indexOf(rootName[0])+(degree-1))%7;
 const delta=mod(rootPc+semitones-natural[i]);
 const diff=delta<=6?delta:delta-12;
 return letters[i]+(diff>0?'♯'.repeat(diff):'♭'.repeat(-diff));
}
function chord(rootPc,type){
 const rootName=roots.find(r=>r[1]===rootPc)[0];
 const names=type.intervals.map(([deg,s])=>spell(rootName,rootPc,deg,s));
 const midi=type.intervals.map(([,s])=>60+rootPc+s);
 return {rootPc,rootName,type,names,midi,pc:midi.map(mod), degrees:type.intervals.map(([deg,s])=>fmtDegree(deg,s))};
}
function piano(t,caption='赤＝ルート、緑＝3度、青＝5度、紫＝7度、金＝追加音'){
 const spelling={}; t.pc.forEach((pc,i)=>spelling[pc]=t.names[i]);
 return window.lessonKeyboard(t.midi,{start:60,end:Math.max(84,Math.ceil((Math.max(...t.midi)+1)/12)*12),root:t.rootPc,spell:spelling,caption});
}
function fretboard(t){
 // Pitch-class locations, NOT a single guitar fingering.
 const tune=[4,11,7,2,9,4], colors=['#ce4b4b','#378657','#427ab9','#9765b4'];
 let out='<svg viewBox="0 0 667 226" role="img" aria-label="構成音を探す指板。上が1弦。0〜12フレット">';
 for(let f=0;f<=12;f++){
   let x=62+(f+.5)*44;
   out+=`<text x="${x}" y="17" fill="#526a5e" font-size="11" text-anchor="middle">${f}F</text><line x1="${x+22}" x2="${x+22}" y1="30" y2="211" stroke="${f===0?'#72897f':'#c6d5cc'}" stroke-width="${f===0?3:1}"/>`;
   if([3,5,7,9,12].includes(f))out+=`<circle cx="${x}" cy="25" r="${f===12?4:2.7}" fill="#8ba99a"/>`;
 }
 for(let s=0;s<6;s++){
   const y=46+s*31;
   out+=`<text x="7" y="${y+4}" fill="#50645b" font-size="11">${s+1}弦</text><line x1="62" x2="655" y1="${y}" y2="${y}" stroke="#91a59a" stroke-width="${.7+s*.19}"/>`;
   for(let f=0;f<=12;f++){
     const pc=mod(tune[s]+f),index=t.pc.indexOf(pc);if(index<0)continue;
     const x=62+(f+.5)*44,label=t.names[index],color=colors[index]||'#b18737';
     out+=`<circle cx="${x}" cy="${y}" r="11.8" fill="${color}"/><text x="${x}" y="${y+4}" font-size="${label.length>2?8.5:10.5}" text-anchor="middle" fill="#fff" font-weight="700">${label}</text>`;
   }
 }
 return `<div class="triad-fret-scroll">${out}</svg></div><p class="note">色丸は構成音が見つかる場所です。<strong>全部を同時に押さえるコードフォームではありません。</strong> 上が1弦、0Fは開放弦です。</p>`;
}
const c=chord(0,types[0]),c7=chord(0,types[1]),cm7=chord(0,types[2]);
const eaug={rootPc:4,names:['E','G♯','B♯'],midi:[64,68,72],pc:[4,8,0]};
const original=d['5-7'];
Object.assign(original,{
 goal:'7th・M7・m7・sus4・add9の構成音を、自分で導いてギターで確かめる。',
 intro:'C・E・Gという基本の3音が分かれば、次は「7度を足す」「3度を別の音に置き換える」「9度を足す」という3つの操作で、よく使うコードを理解できます。まずCコードを基準にして、何の音が増減するかを見てみましょう。',
 theory:
 H('1. まず「7度」ってどの音？')+
 P('Cを1度として、<strong>C(1) → D(2) → E(3) → F(4) → G(5) → A(6) → B(7)</strong>と音名を数えます。だから、Cから見た7度の音名の文字はBです。そこから半音の距離を確認します。')+
 `<div class="mini-flow"><span>C＝1度</span><b>→</b><span>D＝2度</span><b>→</b><span>E＝3度</span><b>→</b><span>F＝4度</span><b>→</b><span>G＝5度</span><b>→</b><span>A＝6度</span><b>→</b><span>B＝7度</span></div>`+
 `<div class="piano-pair"><div><strong>C→B♭：短7度（10半音）</strong>${window.lessonKeyboard([60,70],{start:60,end:72,root:0,spell:{10:'B♭'},caption:'7度の文字はBのまま。半音低いB♭。'})}</div><div><strong>C→B：長7度（11半音）</strong>${window.lessonKeyboard([60,71],{start:60,end:72,root:0,caption:'B♭より半音高いB。'})}</div></div>`+
 P('どちらも音名では7度。<strong>短7度は10半音、長7度は11半音</strong>です。「7度」と「7半音」は別物なので注意してください。')+
 H('2. 「7」「M7」「m7」は、何が違う？')+
 table(['コード','構成音（Cを基準）','基準のCからの半音数','覚え方'],[
 ['C','C・E・G','0・4・7','まずは三和音'],
 ['C7','C・E・G・B♭','0・4・7・10','Cに短7度を加える'],
 ['CM7','C・E・G・B','0・4・7・11','Cに長7度を加える'],
 ['Cm7','C・E♭・G・B♭','0・3・7・10','Cmに短7度を加える']
 ])+
 P('ここは初心者が混乱しやすいところです。<strong>C7の「7」は長7度ではなく短7度</strong>を意味します。コード名で「7」とだけ書くと、一般的にはメジャー三和音＋短7度の「ドミナントセブンス」を指す約束だからです。<strong>CM7の「M」は長7度</strong>を表し、<strong>Cm7の小文字mはマイナー三和音</strong>を表します。')+
 fact('曲でどんな場面に使う？','C7→Fは解決する感じを作りやすい定番の動きです。CM7は少し浮遊感のある響き、Cm7は柔らかいマイナーの響きを作れます。ただし印象は弾き方や前後のコードでも変わるので、聴いて確かめましょう。')+
 P('例えばC7→CM7はB♭だけをBに上げます。一方C7→Cm7はEだけをE♭に下げます。名前の記号を丸暗記するより、<strong>3度と7度のどちらが変わったのか</strong>を見ると理解しやすいです。')+
 H('3. sus4は「足す」のではなく「入れ替える」')+
 P('Csus4は<strong>C・F・G（1・4・5）</strong>。Cの3度Eを、4度Fに置き換えます。<strong>EとFを両方残すのが基本ではありません</strong>。英語のsusは「suspended（吊られた・保留された）」から来ています。FがEに戻るCsus4→Cの動きは、ギターでも試しやすい例です。')+
 H('4. add9は3度を残して9度を「加える」')+
 P('Cadd9は<strong>C・E・G・D（1・3・5・9）</strong>です。addは「加える」。3度のEを消さずに、9度のDを足します。Cから2度はDですが、同じDを<strong>1オクターブ高い位置</strong>まで広げると9度になります。距離では14半音です。ギターの実際のフォームでは9度の音を低めのオクターブに置くこともあります。')+
 `<div class="piano-pair"><div><strong>Csus4：EをFに交換</strong>${piano(chord(0,types[4]),'C・F・G（3度を置き換える）')}</div><div><strong>Cadd9：Eを残してDを追加</strong>${piano(chord(0,types[5]),'C4・E4・G4・D5。D5はC4から14半音。')}</div></div>`+
 fact('よくある勘違い','sus4は4度を<strong>追加</strong>するコードではありません。一方add9は3度を<strong>残したまま9度を追加</strong>します。「7th」「M7」「m7」とは、増減させる場所も意味も違います。')+
 H('5. 鍵盤と指板で6つを切り替える')+
 P('ルート音を変えても考え方は同じです。まず音名で度数を決め、そのコードに必要な半音数へ調整します。色付きの丸が実際にどこにあるか、鍵盤と指板で確認しましょう。')+
 `<div class="theory-widget" id="extendedChords"><label class="triad-label">ルート音 <select id="extRoot">${roots.map(([n,pc])=>`<option value="${pc}">${n}</option>`).join('')}</select></label><div class="ext-choices" id="extChoices" role="group" aria-label="コードの種類"></div><div id="extResult" aria-live="polite"></div></div>`+
 H('6. 異名同音：鍵盤では同じでも、音名の役割は違う')+
 P('12平均律の鍵盤では<strong>E♯＝F、B♯＝C</strong>と同じ高さです。逆にF♭＝E、C♭＝Bも同じ高さになります。ただし、譜面上は<strong>何度の音かを示すため、使い分ける</strong>ことがあります。')+
 P('例えばEaugはE・G♯・B♯です。Eから数えるとE(1)・F(2)・G(3)・A(4)・B(5)。だから増5度は<strong>B♯</strong>（8半音）と書きます。鍵盤上ではCと同じ場所でも、E・G♯・Cと書くと、EからCは<strong>6度</strong>と読まれます。')+
 `<div class="piano-pair"><div><strong>E♯とF：同じ鍵盤</strong>${window.lessonKeyboard([65],{start:60,end:72,spell:{5:'E♯'},caption:'Fの鍵盤を、Eの半音上として読むとE♯。'})}</div><div><strong>B♯とC：同じ鍵盤</strong>${window.lessonKeyboard([72],{start:60,end:72,spell:{0:'B♯'},caption:'Cの鍵盤を、Bの半音上として読むとB♯。'})}</div></div>`+
 window.lessonKeyboard(eaug.midi,{start:60,end:84,root:4,spell:{4:'E',8:'G♯',0:'B♯'},caption:'Eaug＝E・G♯・B♯。B♯の鍵盤はCと同じ。増5度（8半音）を表すのでB♯と書く。'})+
 fact('音が同じなら、好きな名前でいい？','実際に鳴る高さだけを扱う場合は「B♯もCも同じ鍵盤」と考えて大丈夫です。ただし、<strong>コードの構成音を導いたり、楽譜で音程を説明したりするときはB♯</strong>が適切です。この違いは <a href="#lesson-5-4">5-4 度数と半音数</a>と<a href="#lesson-5-6">5-6 三和音</a>の復習にもなります。')+
 H('7. 答えを隠して確かめよう')+
 `<details class="teach-question"><summary>問題①　C7とCM7で違うのは何の音？</summary><p>C7のB♭が、CM7ではBに半音上がります。どちらも7度ですが、短7度と長7度の違いです。</p></details>`+
 `<details class="teach-question"><summary>問題②　Csus4とCadd9は「E」を残す？</summary><p>Csus4はEをFに置き換えるので、基本形ではEを残しません。Cadd9はEを残し、Dを追加します。</p></details>`+
 `<details class="teach-question"><summary>問題③　Eaugの増5度はなぜCではなくB♯？</summary><p>EからBは5度、EからCは6度だからです。B♯はCと同じ高さですが、増5度という音程名が分かるようB♯と書きます。</p></details>`+
 `<p><a class="theory-link" href="tools.html?root=0&quality=&compare=1&compareRoot=0&compareQuality=7#chords" target="_blank" rel="noopener">コード研究でCとC7を比較する ↗</a>　<a class="theory-link" href="#lesson-5-10">音程・三和音の復習問題へ →</a></p>`,
 tryText:'上の切り替えで「C→C7→CM7→Cm7→Csus4→Cadd9」を比べましょう。鍵盤のどの音が増えたり移動したりしたかを確認してから、右の連動指板でフォームを選んで実際に弾きます。',
 practice:[
 '開放Cを鳴らし、C7・CM7・Cm7を順に弾く。3度と7度の位置の違いを探す。',
 'Csus4を弾いてCに戻す。どの音が半音下がるかを耳と指で確認する。',
 'Cadd9を弾き、増えたDを別の弦でも探す。3度のEが残っていることも確かめる。',
 'EaugのE・G♯・B♯を鍵盤で確認。ギターではB♯と同じ高さのCの位置を探してみる。'
 ]
});
function bind(){
 const root=document.getElementById('extRoot'),choices=document.getElementById('extChoices'),out=document.getElementById('extResult');if(!root||!choices||!out)return;
 let active='major';
 function render(){
  const rootPc=+root.value,q=types.find(t=>t.id===active),c=chord(rootPc,q);
  choices.innerHTML=types.map(t=>`<button type="button" data-ext="${t.id}" aria-pressed="${t.id===active}">${c.rootName}${t.suffix}</button>`).join('');
  out.innerHTML=`<h4>${c.rootName}${q.suffix}：${q.title}</h4><p><strong>構成音：</strong>${c.names.join('・')}　／　<strong>度数：</strong>${c.degrees.join('・')}</p><p>${q.desc}</p><p><strong>基本形からの変化：</strong>${q.change}</p>${piano(c)}${fretboard(c)}<p><a href="tools.html?root=${rootPc}&quality=&compare=1&compareRoot=${rootPc}&compareQuality=${encodeURIComponent(q.suffix)}#chords" target="_blank" rel="noopener">コード研究でメジャーと比較する ↗</a></p>`;
  choices.querySelectorAll('[data-ext]').forEach(b=>b.onclick=()=>{
   active=b.dataset.ext;render();
   if(rootPc===0){const ids={major:0,'7':1,M7:2,m7:3,sus4:4,add9:5};
    const ex=document.querySelector(`#examples [data-ex="${ids[active]}"]`);if(ex)ex.click();}
  });
 }
 root.onchange=render;render();
}
window.bindExtendedChords=bind;
})();
