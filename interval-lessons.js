/* Guitar Chord Lab 6.0: degree, interval and triad learning additions.
   Original self-contained SVG diagrams. No external libraries or assets. */
(()=>{
'use strict';
const d=window.lessonData, courses=window.courseData;
const H=s=>`<h3 class="teach-heading">${s}</h3>`;
const P=s=>`<p>${s}</p>`;
const note=(title,body)=>`<aside class="teach-fact"><strong>${title}</strong><p>${body}</p></aside>`;
const table=(heads,rows)=>`<div class="table-wrap"><table class="learn-table"><thead><tr>${heads.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const keyboard=(notes,caption,root=62,spell={})=>window.lessonKeyboard(notes,{start:60,end:72,root,spell,caption});
const naturalLetters=['C','D','E','F','G','A','B'];
const naturalPC=[0,2,4,5,7,9,11];
const roots=[['C',0],['C♯',1],['D',2],['E♭',3],['E',4],['F',5],['F♯',6],['G',7],['A♭',8],['A',9],['B♭',10],['B',11]];
const qualities=[
 {id:'major',name:'Major（メジャー）',suffix:'',third:4,fifth:7,steps:'4＋3',degrees:'1・3・5',ex:'D・F♯・A'},
 {id:'minor',name:'Minor（マイナー）',suffix:'m',third:3,fifth:7,steps:'3＋4',degrees:'1・♭3・5',ex:'D・F・A'},
 {id:'dim',name:'Diminished（ディミニッシュ）',suffix:'dim',third:3,fifth:6,steps:'3＋3',degrees:'1・♭3・♭5',ex:'D・F・A♭'},
 {id:'aug',name:'Augmented（オーギュメント）',suffix:'aug',third:4,fifth:8,steps:'4＋4',degrees:'1・3・♯5',ex:'D・F♯・A♯'}
];
const intervals=[['短3度 ♭3',3,3],['長3度 3',4,3],['減5度 ♭5',6,5],['完全5度 5',7,5],['増5度 ♯5',8,5]];
const mod=n=>(n%12+12)%12;
function spellInterval(rootName,rootPc,degree,semi){
 return window.MusicTheory.spell(rootName,degree,semi);
}
function noteInfo(rootPc,degree,semi){const [name]=roots.find(x=>x[1]===rootPc),sp=spellInterval(name,rootPc,degree,semi);return {pc:mod(rootPc+semi),name:sp};}
function triad(rootPc,q){const name=roots.find(x=>x[1]===rootPc)[0];const a=noteInfo(rootPc,3,q.third),b=noteInfo(rootPc,5,q.fifth);return {name,root:rootPc,pc:[rootPc,a.pc,b.pc],names:[name,a.name,b.name],midi:[60+rootPc,60+rootPc+q.third,60+rootPc+q.fifth]};}
function pianoFor(t,cap='赤：ルート　緑：3度　青：5度'){
 const spelling={};t.pc.forEach((n,i)=>spelling[n]=t.names[i]);
 return window.lessonKeyboard(t.midi,{start:60,end:84,root:t.root,spell:spelling,actual:false,caption:cap});
}
function fretboard(t){
 // Show every pitch-class location in 0..12F. These are FINDING locations, not a playable chord shape.
 const tuning=[4,11,7,2,9,4], pcs=t.pc, labels=t.names;
 let svg='<svg viewBox="0 0 660 214" aria-label="構成音が見つかるギター指板。上が1弦、下が6弦。0から12フレット" role="img">';
 for(let f=0;f<=12;f++) {let x=55+(f+.5)*43;svg+=`<text x="${x}" y="17" font-size="10" text-anchor="middle" fill="#53685e">${f}F</text><line x1="${x+21.5}" y1="30" x2="${x+21.5}" y2="204" stroke="${f===0?'#8a9b91':'#c7d5ce'}" stroke-width="${f===0?3:1}"/>`;
 if([3,5,7,9,12].includes(f))svg+=`<circle cx="${x}" cy="25" r="${f===12?4:2.7}" fill="#9caf9f"/>`;
 }
 for(let s=0;s<6;s++){let y=45+s*30;svg+=`<text x="7" y="${y+4}" font-size="11" fill="#476256">${s+1}弦</text><line x1="55" y1="${y}" x2="635" y2="${y}" stroke="#9dad9f" stroke-width="${.7+s*.21}"/>`;
 for(let f=0;f<=12;f++){let p=mod(tuning[s]+f),k=pcs.indexOf(p);if(k<0)continue;let x=55+(f+.5)*43,fill=['#ce4b4b','#378657','#427ab9'][k];svg+=`<circle cx="${x}" cy="${y}" r="11.5" fill="${fill}"/><text x="${x}" y="${y+4}" fill="#fff" font-size="${labels[k].length>2?8.5:10}" text-anchor="middle" font-weight="700">${labels[k]}</text>`;}
 }
 svg+='</svg>';return `<div class="triad-fret-scroll">${svg}</div><p class="note">上が1弦、下が6弦。色付きの位置は<strong>その音を出せる候補</strong>です。全部を同時に押さえるフォームではありません。0Fは開放弦です。</p>`;
}
function rootSelect(id,initial=2){return `<label class="triad-label">ルート音 <select id="${id}">${roots.map(([n,p])=>`<option value="${p}" ${initial===p?'selected':''}>${n}</option>`).join('')}</select></label>`;}
const linkFor=(root,quality)=>quality
 ? `tools.html?root=${root}&quality=&compare=1&compareRoot=${root}&compareQuality=${encodeURIComponent(quality)}#chords`
 : `tools.html?root=${root}&quality=#chords`;

// Existing 5-4: make the two coordinate systems (letter names and semitones) explicit.
Object.assign(d['5-4'],{
 goal:'度数と半音数を区別し、長・短・完全・増・減という音程の名前を自分で導ける。',
 intro:'以前弾いたCコードのルート音はC、Dコードのルート音はDです。音楽理論では「音名で何番目か（度数）」と「実際に何半音離れているか」を別々に調べます。この2つを混同しないことがコード作りの第一歩です。',
 theory:H('1. 度数は音名で、半音数は鍵盤で数える')+
 P('Cを<strong>1度</strong>としてC(1) → D(2) → E(3)と音名を数えると、CからEは3度。一方、半音数はCを<strong>0</strong>として、C→C♯→D→E♭→Eと鍵盤の隣を1つずつ移動すると<strong>4半音</strong>です。')+
 `<div class="mini-flow"><span>C＝1度</span><b>→</b><span>D＝2度</span><b>→</b><span>E＝3度</span></div>`+
 keyboard([60,64],'CとEの位置。間の黒鍵も数えると4半音。',0)+
 P('鍵盤で左右に隣り合う鍵は、白鍵か黒鍵かに関係なく半音差です。白鍵同士でも<strong>E–FとB–Cは半音</strong>。それ以外の隣り合う白鍵は間に黒鍵が1つあるので全音（2半音）です。')+
 `<div class="interval-gaps"><strong>隣の白鍵までの距離</strong><div>${['C→D','D→E','E→F','F→G','G→A','A→B','B→C'].map((n,i)=>`<span class="${i===2||i===6?'half':''}">${n}<b>${i===2||i===6?'半音':'全音'}</b></span>`).join('')}</div></div>`+
 H('2. 同じ「3度」でも距離は違う')+
 `<div class="piano-pair"><div><strong>短3度：C→E♭</strong>${keyboard([60,63],'音名はC・D・Eで3度 / 距離3半音',0,{3:'E♭'})}</div><div><strong>長3度：C→E</strong>${keyboard([60,64],'音名はC・D・Eで3度 / 距離4半音',0)}</div></div>`+
 P('EもE♭も「音名の文字」がEなので、どちらも3度です。<strong>長・短</strong>は、その3度が広いか狭いかを追加で教えてくれます。同じように「5度」と言うだけでは、完全5度なのか、減5度・増5度なのかは決まりません。')+
 table(['音程','度数表記','ルートからの半音数'],[['短3度','♭3','3'],['長3度','3','4'],['減5度','♭5','6'],['完全5度','5','7'],['増5度','♯5','8']])+
 note('「3」「5」だけで決まる場合は？','コードの構成音を度数で表すとき、1・3・5 の「3」は長3度（4半音）、「5」は完全5度（7半音）を表す慣習があります。ただし一般的な音程の話では、単に「3度」「5度」と言っても音程の種類は未確定です。')+
 H('3. ルートを変えて確かめる')+
 P('ルートをDにすればDから、GにすればGから数えます。文字で3度を決めてから、半音数で実際の高さを確かめましょう。')+
 `<div class="theory-widget" id="intervalExplorer">${rootSelect('intervalRoot')}<label class="triad-label">探す音程 <select id="intervalQuality">${intervals.map((x,i)=>`<option value="${i}" ${i===1?'selected':''}>${x[0]}</option>`).join('')}</select></label><div id="intervalView" aria-live="polite"></div></div>`+
 note('英語では','音と音の距離を interval（インターバル）と呼びます。root は「根・根本」という意味で、ほかの音を数える出発点です。'),
 tryText:'「ルート音」と「探す音程」を変え、鍵盤と指板で音の位置を比べます。右側の連動指板でもC→E♭→E→Gの距離を確認できます。',
 practice:['C→E♭（3半音）とC→E（4半音）を5弦の同じ弦上で弾き比べる。','Dをルートにして長3度のF♯、完全5度のAを鍵盤から導く。','5度でも♭5と♯5で高さが変わることを図で確認する。']
});

// Existing 5-5: include D major step-by-step and the two alternate derivations.
const majorMinorBase=d['5-5'].theory;
Object.assign(d['5-5'],{
 goal:'メジャーとマイナーの違いを理解し、DメジャーをD・F♯・Aと自分で導ける。',
 intro:'メジャーコードは<strong>ルート・長3度・完全5度（0・4・7半音）</strong>、マイナーコードは<strong>ルート・短3度・完全5度（0・3・7半音）</strong>の3音でできています。長3度と短3度はどちらも「3度」ですが、半音の距離が1つ違います。',
 theory:H('1. なぜDメジャーはD・F♯・Aなの？')+
 P('まずは音名だけで数えます。D(1) → E(2) → F(3) → G(4) → A(5)。だから3度の候補はF、5度の候補はAです。**ここではまだ♯を付けません。**'.replace(/\*\*/g,''))+
 `<div class="mini-flow"><span>D（1度）</span><b>→</b><span>E（2度）</span><b>→</b><span>F（3度）</span><b>→</b><span>G（4度）</span><b>→</b><span>A（5度）</span></div>`+
 P('次に半音数を確認します。D→Fは<strong>3半音</strong>ですが、メジャーコードの3度は<strong>4半音</strong>必要。そこでFを半音上げてF♯にします。一方、D→Aは最初から<strong>7半音</strong>なので、Aはそのままで完全5度です。')+
 keyboard([62,65,66,69],'赤D / 緑F♯ / 青A。Fは比較用。F♯を選ぶと4半音。',2,{6:'F♯'})+
 table(['候補','Dからの距離','必要な距離','結論'],[['3度：F','3半音','長3度＝4半音','F♯に変更'],['5度：A','7半音','完全5度＝7半音','AのままでOK']])+
 note('「途中に半音があるから、全部♯にする」ではない','D→Aの間にはE–Fという半音区間もあります。でも、それを全音に直す必要はありません。必要なのは<strong>出発点Dから最終的に4半音・7半音</strong>離れていること。各白鍵の間隔を同じにすることではありません。')+
 H('2. Dmなら何を変える？')+
 `<div class="piano-pair"><div><strong>D：D・F♯・A</strong>${keyboard([62,66,69],'0・4・7半音',2,{6:'F♯'})}</div><div><strong>Dm：D・F・A</strong>${keyboard([62,65,69],'0・3・7半音',2)}</div></div>`+
 P('メジャーからマイナーにするには、3度だけ半音下げます。ルートDと完全5度Aは変わりません。')+
 H('3. ギターの指板で「同じ音」を探す')+
 P('Dコードの形では、4弦0FがD、1弦2FがF♯、3弦2FがAなどを鳴らしています。D→Dmで1弦を2Fから1Fにすると、F♯からFに変わります。')+
 majorMinorBase+
 `<p><a class="theory-link" href="${linkFor(2,'') }" target="_blank" rel="noopener">コード研究でDメジャーを開き、構成音を確認する ↗</a></p>`,
 tryText:'鍵盤でDとDmを比較し、右の指板でDの1弦2F（F♯）→1F（F）への変化を確認します。',
 practice:['4弦の開放Dを鳴らす。','Dコードで1弦2FのF♯を鳴らし、1FのFに変える。','DとDmを交互に弾き、5度Aがそのままであることも探す。']
});

// Existing 5-6: explain stacking thirds before voicing and link the lab.
const voicingBase=d['5-6'].theory;
const dforms=[
 {title:'D',root:2,p:[2,3,2,0,-1,-1],f:['中','薬','人','','',''],sub:'開放D：D・F♯・A'},
 {title:'Dm',root:2,p:[1,3,2,0,-1,-1],f:['人','薬','中','','',''],sub:'開放Dm：D・F・A'},
 {title:'Ddim',root:2,p:[1,3,1,0,-1,-1],f:['人','薬','人','','',''],sub:'D・F・A♭（運指は参考）'},
 {title:'Daug',root:2,p:[2,3,3,0,-1,-1],f:['人','薬','中','','',''],sub:'D・F♯・A♯（A♯とB♭は同じ高さ）'}
];
Object.assign(d['5-6'],{
 goal:'長3度・短3度を積み重ね、Major・Minor・dim・augの4種類の三和音を導ける。',
 intro:'ここまでで「ルートから3度と5度を求める」方法を覚えました。実はもう一つ、3度の距離を2回積み重ねる方法でも三和音（トライアド）を作れます。5度はいつも7半音とは限りません。',
 theory:H('1. ルートから測る方法と、3度を積む方法')+
 P('Dメジャーなら、ルートDからF♯が4半音、DからAが7半音です。一方、<strong>D→F♯（長3度4半音）</strong>の上に、<strong>F♯→A（短3度3半音）</strong>を積んでも同じ音に到達します。2回目は<strong>F♯から数え直す</strong>のがポイントです。')+
 `<div class="stack-path"><span class="root">D</span><span class="distance">＋4半音<br>長3度</span><span class="third">F♯</span><span class="distance">＋3半音<br>短3度</span><span class="fifth">A</span></div>`+
 keyboard([62,66,69],'D→F♯：4半音、F♯→A：3半音、D→A：7半音',2,{6:'F♯'})+
 note('3度＋3度なのに、なぜ6度にならない？','音名をD・E・F♯（3度）とF♯・G・A（3度）で数えると、真ん中のF♯は2回登場しています。つなぐとD・E・F♯・G・Aの<strong>5度</strong>です。正しくは 3＋3−1＝5度。半音数の4＋3＝7とは、数えている対象が違います。')+
 H('2. 4種類の三和音を比較する')+
 table(['種類','度数','ルートからの半音','3度の積み重ね','Dをルートにした例'],qualities.map(q=>[q.name,q.degrees,`0・${q.third}・${q.fifth}`,q.steps,q.ex]))+
 P('<strong>MajorとMinorは3度が違い、5度は同じ。</strong>dimは短3度＋短3度で5度が狭くなり、augは長3度＋長3度で5度が広くなります。「5度＝必ず完全5度」ではないのです。')+
 `<div class="theory-widget" id="triadCompare"><div class="triad-controls">${rootSelect('triadRoot')}<p class="note">4種類を並べて比較。カードを押すと下の指板・鍵盤も切り替わります。</p></div><div class="triad-grid" id="triadCards"></div><div id="triadFocus" aria-live="polite"></div></div>`+
 note('DaugのA♯は、B♭ではないの？','ギターや鍵盤ではA♯とB♭は同じ高さ（異名同音）です。しかしDから数えた5度の文字はAなので、増5度として説明するときは<strong>A♯</strong>と書くのが理論的に正確です。')+
 H('3. コード名を英単語の意味で覚える')+
 table(['英単語','本来の意味','音楽での意味'],[['Major','大きい','長音程'],['Minor','小さい','短音程'],['Perfect','完全な','完全音程'],['Augment','増大させる','増音程＝広くする'],['Diminish','減少させる','減音程＝狭くする'],['Root','根・根本','基準音'],['Interval','間隔・距離','音程'],['Triad','3つ組','三和音']])+
 P('Dを基準にすれば、<strong>Dmは3度を半音下げる</strong>、<strong>Ddimは3度と5度をそれぞれ半音下げる</strong>、<strong>Daugは5度を半音上げる</strong>、と考えられます。これはDメジャーと比較した場合の話です。')+
 note('寄り道：augとAugust','英語のaugment（増大させる）とAugust（8月）は、ともにラテン語の「増やす・高める」に関係する語根を持つ言葉です。音程が広がるイメージを覚えるための余談です。')+
 H('4. 実際のギターでは？')+
 P('右の連動指板でもD・Dm・Ddim・Daugを選べます。3度と5度を変えるだけでも、演奏位置は変わります。押さえにくい形は無理に弾かず、まず構成音を1音ずつ探すだけでも十分です。')+
 `<p>同じ構成音でも高さや並べ方が変わる<strong>ボイシング</strong>については、<a href="#lesson-5-9">転回形・オンコード</a>、<a href="#lesson-6-1">複数の押さえ方</a>も参考になります。</p>`+
 `<p class="theory-link">理解できたら <a href="#lesson-5-10">音程・三和音の練習問題へ →</a></p>`+
 `<p class="note">補足：${voicingBase.includes('ボイシング')?'従来のボイシング解説は「転回形・オンコード」や「同じコードに複数の押さえ方がある理由」でも学べます。':'同じ構成音でも高さの配置で響きは変わります。'}</p>`,
 tryText:'4種類のカードを押して、ルートを固定したまま3度と5度が半音動く様子を確認しましょう。右の連動指板ではD・Dm・Ddim・Daugの実際のフォーム例も選べます。',
 practice:['D→Dm：1弦2FのF♯を1FのFにする。','D→Ddim：3度をF、5度をA♭にする。必要なら1音ずつ鳴らす。','D→Daug：5度をA♯にする。鍵盤図と指板の両方で探す。','コード研究のD・Dm・Ddim・Daugを比べてみる。'],
 type:'chord',examples:dforms
});

// Add a dedicated optional practice lesson after the existing nine theory lessons.
courses[4][2].push('音程・4種類の三和音を自分で作る練習');
d['5-10']={
 goal:'音程を自分で計算し、鍵盤の音を当て、4種類のコードを指板で探せる。',
 type:'chord',examples:dforms,
 intro:'答えを覚えるよりも、音名で度数を数える→半音数を確認する→構成音を探す、という順序を繰り返してみましょう。まずは答えを隠して考えてから、図を見て確かめます。',
 theory:H('5つの練習を好きな順番で')+P('正解が出ても、ギターを弾いて響きを確認してください。音が合っていれば、別の弦やフレットで探しても構いません。')+
 `<div class="theory-widget" id="triadQuiz"><label class="triad-label">問題 <select id="quizMode"><option value="interval">① 任意のルートから音程を探す</option><option value="build">② 4種類の三和音を作る</option><option value="recognize">③ 構成音からコード名を当てる</option><option value="transform">④ メジャーの音を動かして別コードにする</option><option value="guitar">⑤ ギター指板で構成音を探す</option></select></label><div id="quizArea"></div></div>`+
 `<p>さらに自由に試したいときは、右の「自由に試す」か <a href="${linkFor(2,'')}" target="_blank" rel="noopener">コード研究 ↗</a>で、押さえる場所と判定結果を比較しましょう。</p>`,
 tryText:'問題を選び、まず答えを考えてください。答え合わせの後に鍵盤・指板で位置を確認します。',
 practice:['まずはDをルートに短3度と完全5度を探す。','D・F♯・AからF♯をFに変え、Dmになることを確認する。','C・E♭・G♭の3音がどのコードになるか判断する。','6弦〜1弦のどこに構成音があるか、指板で2か所以上探す。']
};

function bindExtras(){
 const intervalRoot=document.getElementById('intervalRoot');
 if(intervalRoot){const sel=document.getElementById('intervalQuality');const out=document.getElementById('intervalView');function render(){let root=+intervalRoot.value,[label,semi,degree]=intervals[+sel.value],n=noteInfo(root,degree,semi),base=roots.find(x=>x[1]===root)[0];let tmp={name:base,root,pc:[root,n.pc],names:[base,n.name],midi:[60+root,60+root+semi]};out.innerHTML=`<h4>${base} → ${n.name}：${label}（${semi}半音）</h4><p>音名で数えると ${degree}度。実際の鍵盤では ${semi} 半音進みます。</p>${pianoFor(tmp,'赤：ルート、色付きの鍵盤：選んだ音程の到達音')}${fretboard(tmp)}<p><a class="theory-link" target="_blank" rel="noopener" href="${linkFor(root,'')}">このルート音をコード研究で調べる ↗</a></p>`;}
 // Make destination green for interval visual, not fifth blue.
 intervalRoot.onchange=render;sel.onchange=render;render();}
 const triadRoot=document.getElementById('triadRoot');
 if(triadRoot){const grid=document.getElementById('triadCards'),focus=document.getElementById('triadFocus');let active='major';function render(){const root=+triadRoot.value;grid.innerHTML=qualities.map(q=>{let t=triad(root,q);return `<button type="button" class="triad-card ${q.id===active?'active':''}" data-triad="${q.id}" aria-pressed="${q.id===active}"><strong>${t.name}${q.suffix}</strong><small>${q.name} / ${q.steps}半音</small><span>${t.names.join('・')}</span>${pianoFor(t,'')}</button>`;}).join('');let q=qualities.find(x=>x.id===active),t=triad(root,q);focus.innerHTML=`<div class="triad-focus-head"><h4>${t.name}${q.suffix}：${t.names.join('・')}</h4><p>ルートから：0・${q.third}・${q.fifth}半音 ／ 3度ずつ：${q.steps}半音</p></div>${fretboard(t)}<div class="triad-focus-links"><a target="_blank" rel="noopener" href="${linkFor(root,q.suffix)}">コード研究でメジャーと比較する ↗</a><a href="#lesson-5-10">理解度チェックへ →</a></div>`;grid.querySelectorAll('[data-triad]').forEach(b=>b.onclick=()=>{active=b.dataset.triad;render();if(root===2){const idx=qualities.findIndex(q=>q.id===active);const lessonButton=document.querySelector(`#examples [data-ex="${idx}"]`);if(lessonButton)lessonButton.click();}});}
 triadRoot.onchange=render;render();}
 const quizMode=document.getElementById('quizMode');if(quizMode)bindQuiz(quizMode,document.getElementById('quizArea'));
}
function bindQuiz(sel,out){let root=2,quality='dim',interval=4,answered=false,feedback='';const qMap={major:'メジャー',minor:'マイナー',dim:'ディミニッシュ',aug:'オーギュメント'};
 function opt(selId,items,current){return `<select id="${selId}">${items.map(([v,n])=>`<option value="${v}" ${v===String(current)?'selected':''}>${n}</option>`).join('')}</select>`;}
 const rootOpt=(id)=>opt(id,roots.map(([n,p])=>[String(p),n]),root);
 const qualityOpt=id=>opt(id,qualities.map(q=>[q.id,q.name]),quality);
 function resultMessage(text,ok){return `<p class="quiz-result ${ok?'correct':'incorrect'}" role="status">${text}</p>`}
 function showAnswer(rootPc,q){const t=triad(rootPc,q);return `<p><strong>答え：${t.name}${q.suffix}＝${t.names.join('・')}</strong>（0・${q.third}・${q.fifth}半音）</p>${pianoFor(t)}${fretboard(t)}`;}
 function render(){const mode=sel.value;answered=false;feedback=''; if(mode==='interval'){
 out.innerHTML=`<h4>① 指定した音程の到達音を考えよう</h4><div class="triad-controls"><label>ルート ${rootOpt('quizRoot')}</label><label>音程 ${opt('quizInterval',intervals.map((v,i)=>[String(i),v[0]]),interval)}</label></div><p>度数の文字を先に数え、そのあと半音の数を確認してみましょう。</p><button id="quizReveal" type="button">答えと図を表示</button><div id="quizResult"></div>`;
 document.getElementById('quizRoot').onchange=e=>{root=+e.target.value;render()};document.getElementById('quizInterval').onchange=e=>{interval=+e.target.value;render()};document.getElementById('quizReveal').onclick=()=>{const [l,semi,deg]=intervals[interval],n=noteInfo(root,deg,semi),r=roots.find(x=>x[1]===root)[0],t={name:r,root,pc:[root,n.pc],names:[r,n.name],midi:[60+root,60+root+semi]};document.getElementById('quizResult').innerHTML=`<p><strong>答え：${r} → ${n.name}（${l}：${semi}半音）</strong></p>${pianoFor(t)}${fretboard(t)}`};
 }else if(mode==='build'){
 out.innerHTML=`<h4>② ルートから3度・5度を選ぼう</h4><div class="triad-controls"><label>ルート ${rootOpt('quizRoot')}</label><label>作るコード ${qualityOpt('quizQuality')}</label></div><p>ルートからの半音数を選びます。</p><label>3度 ${opt('q3',[["3","3半音"],["4","4半音"]],"4")}</label> <label>5度 ${opt('q5',[["6","6半音"],["7","7半音"],["8","8半音"]],"7")}</label><div class="triad-quiz-actions"><button type="button" id="quizCheck">判定する</button><button type="button" id="quizReveal">答えを見る</button></div><div id="quizResult"></div>`;
 document.getElementById('quizRoot').onchange=e=>{root=+e.target.value;render()};document.getElementById('quizQuality').onchange=e=>{quality=e.target.value;render()};const q=qualities.find(x=>x.id===quality);const ans=()=>showAnswer(root,q);document.getElementById('quizCheck').onclick=()=>{const ok=+document.getElementById('q3').value===q.third&&+document.getElementById('q5').value===q.fifth;document.getElementById('quizResult').innerHTML=resultMessage(ok?'正解！ この半音数から構成音も考えましょう。':'もう一度。3度の種類と5度の種類を別々に確認しましょう。',ok)+(ok?ans():'')};document.getElementById('quizReveal').onclick=()=>document.getElementById('quizResult').innerHTML=ans();
 }else if(mode==='recognize'){
 const q=qualities.find(x=>x.id===quality),t=triad(root,q);out.innerHTML=`<h4>③ 3音からコードの種類を当てよう</h4><p>次の3音はどの種類のコードでしょう？</p><div class="triad-big-notes">${t.names.map((n,i)=>`<span class="c${i}">${n}</span>`).join('')}</div><label>種類 ${opt('quizGuess',qualities.map(q=>[q.id,q.name]),'major')}</label><div class="triad-quiz-actions"><button type="button" id="quizCheck">判定する</button><button type="button" id="quizNew">別の問題</button></div><div id="quizResult"></div>`;
 document.getElementById('quizCheck').onclick=()=>{let ok=document.getElementById('quizGuess').value===q.id;document.getElementById('quizResult').innerHTML=resultMessage(ok?'正解！':'違います。ルートからの3度と5度を数えてみましょう。',ok)+(ok?showAnswer(root,q):'')};document.getElementById('quizNew').onclick=()=>{root=(root+2)%12;quality=qualities[(qualities.findIndex(q=>q.id===quality)+1)%4].id;render()};
 }else if(mode==='transform'){
 out.innerHTML=`<h4>④ メジャーから別のコードにするには？</h4><p>Dメジャー（D・F♯・A）を、次のコードに変える場合の操作を選んでください。</p><label>変えたいコード ${opt('quizQuality',qualities.filter(x=>x.id!=='major').map(x=>[x.id,x.name]),quality==='major'?'minor':quality)}</label><div class="triad-quiz-actions">${[['t3','3度だけ半音下げる'],['t35','3度と5度を半音下げる'],['t5','5度だけ半音上げる']].map(([v,n])=>`<button data-guess-action="${v}" type="button">${n}</button>`).join('')}</div><div id="quizResult"></div>`;
 const qsel=document.getElementById('quizQuality');quality=qsel.value;qsel.onchange=e=>{quality=e.target.value;render()};const action={minor:'t3',dim:'t35',aug:'t5'};out.querySelectorAll('[data-guess-action]').forEach(b=>b.onclick=()=>{let q=qualities.find(x=>x.id===quality),ok=b.dataset.guessAction===action[q.id];document.getElementById('quizResult').innerHTML=resultMessage(ok?'正解！':'惜しいです。D・F♯・Aのうち何度の音が動くか考えましょう。',ok)+(ok?showAnswer(2,q):'')});
 }else{
 const q=qualities.find(x=>x.id===quality),t=triad(root,q);out.innerHTML=`<h4>⑤ 指板で構成音の場所を探そう</h4><div class="triad-controls"><label>ルート ${rootOpt('quizRoot')}</label><label>コード ${qualityOpt('quizQuality')}</label></div><p>音を1つずつ選び、その音名が出せるフレットを探してから答えを見る。最初は0〜5Fの範囲で探しても構いません。</p><div class="triad-big-notes">${t.names.map((n,i)=>`<span class="c${i}">${n}</span>`).join('')}</div><button type="button" id="quizReveal">指板で答えを確認</button><div id="quizResult"></div>`;
 document.getElementById('quizRoot').onchange=e=>{root=+e.target.value;render()};document.getElementById('quizQuality').onchange=e=>{quality=e.target.value;render()};document.getElementById('quizReveal').onclick=()=>document.getElementById('quizResult').innerHTML=fretboard(t)+`<p>上の丸は音の候補です。複数の弦に同じ音があるので、自分が弾きやすい位置を選んでみましょう。</p>`;
 }}
 sel.onchange=render;render();
}
// 6.2: show the difference between a sound key and a written chord degree.
d['5-4'].theory+=`<h3 class="teach-heading">応用：Bメジャーの3度はE♭ではなくD♯</h3>
<p>Bを1度として音名の文字を <strong>B(1) → C(2) → D(3)</strong> と数えるため、Bの3度は必ずD系の音名です。B→D♯は4半音の<strong>長3度</strong>。一方、同じ鍵盤でもB→E♭は<strong>減4度</strong>にあたり、3度を表していません。</p>
${window.lessonKeyboard([71,75,78],{start:60,end:84,root:11,spell:{11:'B',3:'D♯',6:'F♯'},caption:'Bメジャー＝B・D♯・F♯。D♯とE♭は同じ鍵盤だが、3度として正しい名前はD♯。'})}
<p>同じ規則で <strong>Baug＝B・D♯・F𝄪</strong>、<strong>Eaug＝E・G♯・B♯</strong>。5度を表すなら文字をF・Bのままにして、必要な半音だけ変化記号で調整します。コード研究でもルートBを選んで確かめられます。</p>
<p><a class="theory-link" href="tools.html?root=B&quality=#chords" target="_blank" rel="noopener">コード研究でBメジャーを表示する ↗</a></p>`;
window.bindIntervalLessons=bindExtras;
})();
