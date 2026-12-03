/* Guitar Chord Lab 6.3 — visual fretboard rules, transposition, CAGED, practice.
   Self-contained SVG and native controls. No external assets or code. */
(()=>{
'use strict';
const L=window.FretboardLogic, M=window.MusicTheory, d=window.lessonData;
const H=t=>`<h3 class="teach-heading">${t}</h3>`, P=t=>`<p>${t}</p>`;
const fact=(t,v)=>`<aside class="teach-fact"><strong>${t}</strong><p>${v}</p></aside>`;
const table=(h,rows)=>`<div class="table-wrap"><table class="learn-table"><thead><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const palette={R:'#ce4b4b','♭3':'#378657','3':'#378657','4':'#ac8145','♭5':'#427ab9','5':'#427ab9','♯5':'#427ab9','8':'#ce4b4b'};
const fmtStr=s=>`${s+1}弦`, toneName=pc=>M.PLAIN[L.mod(pc)];
const part=d['5-3'];
Object.assign(part,{
 goal:'標準チューニングの弦間隔から、同音・オクターブ・3度・5度の位置を自力で探せる。',
 intro:'ギターは、どの弦でも1フレット進むと半音上がります。さらに弦を移ったときに何半音変わるかを知ると、音名を全部丸暗記しなくても位置を計算できます。3弦→2弦だけ例外になる点が鍵です。',
 theory:
 H('1. 隣り合う弦の距離を知る')+
 table(['太い弦 → 細い弦','開放弦','音程','半音数'],[['6弦→5弦','E→A','完全4度','5'],['5弦→4弦','A→D','完全4度','5'],['4弦→3弦','D→G','完全4度','5'],['3弦→2弦','G→B','長3度（例外）','4'],['2弦→1弦','B→E','完全4度','5']])+
 P('この関係は<strong>同じフレット上でも変わりません</strong>。例えば3Fを横に追うと、太い方からG・C・F・A♯・D・G。3弦のA♯から2弦のDだけは4半音差です（B♭と同じ高さ）。')+
 `<div class="fb-lab" id="fbTuning"><h4>同じフレットを6弦から1弦まで見てみる</h4><div class="fb-controls"><label>フレット <select data-fb-tune-fret>${[0,3,5,7,9,12].map(f=>`<option value="${f}" ${f===3?'selected':''}>${f===0?'開放（0F）':f+'F'}</option>`).join('')}</select></label></div><div data-fb-result></div><div data-fb-board></div><div class="fb-piano" data-fb-piano></div></div>`+
 fact('鍵盤との違い','ピアノでは黒鍵の有無で見た目の幅が異なりますが、隣の鍵の音の距離は常に半音。ギターでは、<strong>どの弦も同じフレット数だけ動かせば同じ半音数だけ変化</strong>します。')+
 H('2. オクターブは「弦の差＋フレットの差」で12半音')+
 P('6弦→4弦、5弦→3弦では、弦を2本細い方へ移動すると10半音高くなるので、さらに<strong>2フレット上げて12半音＝1オクターブ</strong>です。4弦→2弦、3弦→1弦では途中に3弦→2弦の4半音区間が入るので、弦2本で9半音。<strong>3フレット上げる</strong>必要があります。')+
 table(['起点','オクターブ上','計算'],[['6弦3F G2','4弦5F G3','5＋5＋2＝12'],['5弦3F C3','3弦5F C4','5＋5＋2＝12'],['4弦1F D♯3','2弦4F D♯4','5＋4＋3＝12'],['3弦2F A3','1弦5F A4','4＋5＋3＝12']])+
 `<div class="fb-lab" id="fbOctave"><h4>2本先の弦で1オクターブを探す</h4><div class="fb-controls"><label>起点の弦 <select data-fb-source>${[5,4,3,2].map(s=>`<option value="${s}">${fmtStr(s)}</option>`).join('')}</select></label><label>起点 <input data-fb-fret type="range" min="0" max="10" value="3"><output data-fb-fret-output>3F</output></label><label>丸の表示 <select data-fb-display><option value="degree">度数</option><option value="note">音名</option></select></label></div><div data-fb-result></div><div data-fb-board></div></div>`+
 P('1弦と6弦は同じフレットで同じ音名ですが、<strong>2オクターブ</strong>離れています。また同じ弦で12F上げると1オクターブ、12F以降は同じ音名の並びが繰り返されます。')+
 H('3. ルートから3度・4度・5度の位置を計算する')+
 P('例えば6弦3FのGから5弦5FのDへ移ると、弦で5半音＋フレットで2半音＝7半音なので完全5度。3弦から2弦なら弦が4半音差なので、完全5度にするには<strong>3フレット</strong>進みます。')+
 `<div class="fb-lab" id="fbIntervals"><h4>ルートから音程を探す</h4><div class="fb-controls"><label>ルートの弦 <select data-fb-source>${[5,4,3,2].map(s=>`<option value="${s}">${fmtStr(s)}</option>`).join('')}</select></label><label>フレット <input data-fb-fret type="range" min="3" max="10" value="3"><output data-fb-fret-output>3F</output></label><label>探す音程 <select data-fb-interval>${[['短3度（♭3）',3,3],['長3度（3）',4,3],['完全4度（4）',5,4],['減5度（♭5）',6,5],['完全5度（5）',7,5],['増5度（♯5）',8,5],['オクターブ（8）',12,8]].map(([n,semi,deg])=>`<option value="${semi}" data-degree="${deg}" ${semi===7?'selected':''}>${n}</option>`).join('')}</select></label><label>丸の表示 <select data-fb-display><option value="degree">度数</option><option value="note">音名</option></select></label></div><div data-fb-result></div><div data-fb-board></div></div>`+
 H('4. 覚える順番を決める')+
 table(['段階','練習すること','理由'],[['STEP 1','6弦・5弦の音名と3・5・7・9・12F','E型・A型のルートが探しやすくなる'],['STEP 2','2本先＋2F／＋3Fのオクターブ','ほかの弦へ音名の知識を広げられる'],['STEP 3','1本先の完全5度','パワーコードを理解できる'],['STEP 4','短3度・長3度','メジャーとマイナーの違いが見える'],['STEP 5','CAGEDのフォーム内のR・3・5','形と理論が結び付く'],['STEP 6','スケールの音との関係','ソロやアドリブに応用できる']])+
 table(['フレット','6弦','5弦'],[['0F','E','A'],['3F','G','C'],['5F','A','D'],['7F','B','E'],['9F','C♯','F♯'],['12F','E','A']])+
 fact('丸暗記も最終的には必要','規則性は最初の足掛かり。繰り返し使うと音名が直接見えるようになります。位置の暗記だけでなく、<a href="#lesson-6-8">指板ドリル（4-8）</a>でも確かめましょう。'),
 tryText:'同じフレットの6つの音、オクターブの線、各音程の線を切り替え、右の指板でも同じ場所を探してください。',
 practice:['6弦と5弦の3・5・7Fを音名で言ってから弾く。','6弦3F→4弦5F、3弦2F→1弦5Fでオクターブを試す。','6弦3F→5弦5Fで完全5度を鳴らし、3弦→2弦でも+3Fになることを確かめる。']
});
const move=d['6-2'];
Object.assign(move,{
 goal:'すべての音を同じ半音数だけ移せば度数が保たれる理由を、A型・E型フォームで説明できる。',
 intro:'A型やE型のフォームが横に動かせるのは、指の形がたまたま似ているからではありません。構成音を全て同じフレット数だけ動かすと、音同士の距離（4半音、7半音など）が変わらないからです。',
 theory:
 H('1. 「移動しても長3度・完全5度が残る」仕組み')+
 P('すべての弦で1Fは半音差。例えばA型のフォームを2F右へ移動すると、A・C♯・Eはそれぞれ2半音上がってB・D♯・F♯になります。音の高さは変わりますが、<strong>ルート→長3度＝4半音、ルート→完全5度＝7半音</strong>という関係は変わりません。')+
 table(['役割','Aの原型','2F移動したB','変化'],[['ルート（1）','A','B','＋2半音'],['長3度（3）','C♯','D♯','＋2半音'],['完全5度（5）','E','F♯','＋2半音']])+
 fact('開放弦を忘れずに','開放弦は0Fで音が鳴ります。フォームの一部だけを動かし、開放弦を鳴らしたままでは、すべてが同じだけ移動したことになりません。セーハやカポなどで<strong>元の開放弦に相当する音も移動</strong>させます。')+
 `<div class="fb-lab" id="fbMove"><h4>フォームを動かす実験</h4><div class="fb-controls"><label>元の形 <select data-fb-shape><option value="A">A型（5弦ルート）</option><option value="E">E型（6弦ルート）</option></select></label><label>右へ <input type="range" data-fb-shift min="0" max="10" value="2" step="1"><output data-fb-shift-output>2F</output></label><label>丸の表示 <select data-fb-display><option value="degree">度数（R・3・5）</option><option value="note">音名</option></select></label></div><div data-fb-result></div><div class="fb-role-legend"><span style="--role:#ce4b4b">ルート</span><span style="--role:#378657">長3度</span><span style="--role:#427ab9">完全5度</span></div><div data-fb-board></div><div class="fb-piano" data-fb-piano></div></div>`+
 H('2. E型とA型のどこがルート？')+
 P('E型では6弦、A型では5弦の最低音側をまずルートと考えます。セーハで開放弦に相当する音も上げると、E型の1FはF、3FはG。A型の2FはB、3FはCになります。3弦と2弦の間が他の弦と違うので、フォームの中ではフレットをずらした音が出てきますが、<strong>フォーム全体の移動</strong>はどの弦も同じフレット数です。')+
 P('同じフォームを移すとコードの<strong>ルート名</strong>が変わります。一方、同じコードでフォームをC型→A型→G型…と変えるのがCAGEDの別の考え方です。<a href="#lesson-6-3">次のCAGED教材</a>でつなげます。'),
 tryText:'A型で「右へ2F」にし、B・D♯・F♯がR・3・5のままなのを確認。音名と度数を切り替え、E型でも試します。',
 practice:['Aの開放形を鳴らし、全ての押弦・開放弦を2F上げてBにする。','A型の3F（C）で5弦ルートと3度・5度を探す。','E型のF→Gを同じフォームのまま2F移動する。']
});
const caged=d['6-3'];
caged.theory+=H('各フォームのルート・3度・5度を色で確認')+
 P('次の図では<strong>コード名はCのまま</strong>、フォームだけを変えます。赤RがC、緑3がE、青5がG。すべての形がC・E・Gでできていることを確認してください。')+
 `<div class="fb-lab" id="fbCaged"><h4>Cコードを5つの形で探す</h4><div class="fb-caged-buttons" role="group" aria-label="CAGEDの型">${['C型','A型','G型','E型','D型'].map((n,i)=>`<button data-fb-caged="${i}" aria-pressed="${i===0}">${n}</button>`).join('')}</div><div class="fb-controls"><label>丸の表示 <select data-fb-display><option value="degree">度数</option><option value="note">音名</option></select></label><label><input type="checkbox" data-fb-flat-third> 短3度（♭3）の候補も見る</label></div><div data-fb-result></div><div class="fb-role-legend"><span style="--role:#ce4b4b">R＝C</span><span style="--role:#378657">3＝E</span><span style="--role:#427ab9">5＝G</span></div><div data-fb-board></div></div>`+
 P('CAGEDの名前は<strong>C・A・G・E・Dの5つの原型</strong>に由来します。5つの形が指板上で重なりながら連続します。同じコードでもルートの場所が変わり、響く音域や運指は変わります。緑の短3度候補はメジャーの長3度を半音下げた位置で、すべてがそのまま弾けるCmフォームになるとは限りません。G型・C型は押弦が難しいので、部分的な3音フォームから始めても大丈夫です。')+
 fact('マイナーはどうする？','どの型でもメジャーの長3度を短3度にすれば構成音の理論は同じ。ただし<strong>開放弦や隣接弦の都合で、指を1本動かすだけでは成立しないフォーム</strong>もあります。無理に元の形を保つのではなく、<a href="#lesson-6-4">4-4のマイナーフォーム</a>と比較しましょう。')+
 P('CAGEDの各ルートを知ると、隣の形に移るときの目印になります。まずA型とE型のルートから始め、指板上にある別のCをつないでみましょう。');
caged.practice.push('上の切り替え図で、各フォームのR・3・5を音名に切り替えて探す。');
const power=d['6-5'];
power.theory+=H('なぜパワーコードは同じ形で動かせる？')+
 P('6弦3F（G）から5弦5F（D）は、弦を移る5半音＋フレットを2つ進む2半音＝完全5度の7半音。さらに4弦5F（G）を足すと1オクターブ上のルートです。3度は鳴らないので、<strong>G5はGメジャーかGマイナーかを決めません</strong>。')+
 fact('3弦ルートのときは例外','3弦→2弦は4半音差。完全5度を作るなら3F先へ進みます。どの弦でも無条件に「1本細い方へ＋2F」と暗記しないで、チューニングの差から計算しましょう。');
window.courseData[5][2].push('指板の音名・音程・CAGEDの理解度チェック');
d['6-8']={
 goal:'音名探し、オクターブ、音程、コードフォーム、構成音を自分で答えられる。',
 type:'concept',
 intro:'暗記だけでなく「弦の差＋フレットの差」で答えを導く練習です。初級は6・5弦を基準にし、オクターブや音程の移動先ではほかの弦も使います。中級は全弦、応用では音程とコードの役割も混ぜます。指板の丸をタップするか、選択肢で答えてください。',
 theory:H('まずは7種類のドリルに挑戦')+
 P('1. 音名から場所を探す／2. 弦・フレットから音名を答える／3. オクターブ上・下を探す／4. ルートから音程を探す／5. A型・E型を動かしてコードを作る／6. フォーム内のR・3・5を判定する／7. 同じ音名の場所を複数探す。')+
 `<div class="fb-lab fb-quiz" id="fbQuiz"><div class="fb-controls"><label>難しさ <select data-fb-level><option value="0">初級：6弦・5弦</option><option value="1">中級：全弦</option><option value="2">応用：音程・フォーム</option></select></label><label>問題 <select data-fb-kind>${['音名から指板上の場所を探す','弦・フレットから音名を答える','オクターブ上・下を探す','ルートから音程を探す','指定コードをA型・E型で作る','コードフォーム内のR・3・5を当てる','同じ音名の位置を複数探す'].map((n,i)=>`<option value="${i}">${i+1}. ${n}</option>`).join('')}</select></label><button type="button" data-fb-next>次の問題 ↻</button></div><div data-fb-result aria-live="polite"></div><div data-fb-quiz-answer></div><div data-fb-board></div><div class="fb-feedback" data-fb-feedback aria-live="polite">答えを選ぶと、ここに理由が表示されます。</div></div>`+
 fact('ギターで確認','指板上で答えられたら実際にその弦・フレットを弾いてみましょう。練習問題の指板は<strong>標準チューニング</strong>を前提にしています。')+
 P('復習：<a href="#lesson-5-3">弦間の音程・オクターブの規則</a> ／ <a href="#lesson-6-2">A型・E型の平行移動</a> ／ <a href="#lesson-6-3">CAGEDの5フォーム</a>。'),
 tryText:'最初は初級で6弦・5弦の音名から始め、慣れてから中級・応用に進んでください。',
 practice:['6弦3F・5F・7F、5弦3F・5F・7Fの音名を指で指しながら答える。','オクターブと完全5度をギターで続けて鳴らす。','A型BとE型Gで、R・3・5の音を一つずつ鳴らす。']
};
function escaped(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function noteMidi(m){return toneName(m)+String(Math.floor(m/12)-1)}
function opts({min=0,max=15,points=[],arrows=[],clickable=false,strings=[0,1,2,3,4,5],selected=[]}={}){
 const w=68+(max-min+1)*45+12,x=f=>68+(f-min+.5)*45,y=s=>47+s*30;
 let out=`<div class="fb-scroll"><svg viewBox="0 0 ${w} 239" role="img" aria-label="ギター指板。上が1弦、下が6弦。フレット番号と色分けされた音を表示">`;
 for(let f=min;f<=max;f++){out+=`<text x="${x(f)}" y="18" fill="#50685b" font-size="11" text-anchor="middle">${f}F</text><line x1="${x(f)+22.5}" y1="30" x2="${x(f)+22.5}" y2="211" stroke="${f===0?'#81998d':'#ccdad0'}" stroke-width="${f===0?3:1}"/>`;if([3,5,7,9,12,15].includes(f))out+=`<circle cx="${x(f)}" cy="29" r="2.6" fill="#a4bbae"/>`;}
 for(let s=0;s<6;s++){out+=`<text x="13" y="${y(s)+4}" font-size="11" fill="#47665b">${fmtStr(s)}</text><line x1="68" y1="${y(s)}" x2="${w-6}" y2="${y(s)}" stroke="#91a59a" stroke-width="${1+s*.24}"/>`;}
 for(const a of arrows){if(a.a.f<min||a.b.f>max||a.b.f<min||a.a.f>max)continue;const x1=x(a.a.f),y1=y(a.a.s),x2=x(a.b.f),y2=y(a.b.s);out+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#bf9864" stroke-width="3" stroke-dasharray="6 4"/><circle cx="${(x1+x2)/2}" cy="${(y1+y2)/2}" r="4" fill="#bf9864"/>`;}
 const pm=new Map(points.map(p=>[`${p.s}:${p.f}`,p]));
 for(let s=0;s<6;s++)for(let f=min;f<=max;f++){
  const p=pm.get(`${s}:${f}`),allowed=clickable&&strings.includes(s);if(!p&&!allowed)continue;
  const label=p?.label||'',fill=p?.color||'#d3e1d8',sel=selected.includes(`${s}:${f}`),r=p?12.3:6;
  const circle=`<circle cx="${x(f)}" cy="${y(s)}" r="${r}" fill="${fill}" stroke="${p?.focused?'#d59a57':sel?'#2a6759':'#f5faf6'}" stroke-width="${p?.focused||sel?3.5:1}"/>`;
  const labelText=p?`<text x="${x(f)}" y="${y(s)+3.5}" font-weight="700" fill="${p.color?'#fff':'#416150'}" text-anchor="middle" font-size="${label.length>=3?8:10}">${escaped(label)}</text>`:'';
  if(allowed)out+=`<g class="fb-cell" data-fb-cell="${s}:${f}" tabindex="0" role="button" aria-label="${fmtStr(s)} ${f}フレット ${p?.label||''}"><rect x="${x(f)-21}" y="${y(s)-15}" width="42" height="30" fill="transparent"/>${circle}${labelText}</g>`;
  else if(p)out+=circle+labelText;
 }
 out+='</svg></div>';return out;
}
const one=(s,f,label='R',color=palette.R)=>({s,f,label,color});
function piano(midi,caption){return window.lessonKeyboard(midi,{start:Math.floor(Math.min(...midi)/12)*12,end:Math.ceil((Math.max(...midi)+1)/12)*12,actual:true,caption})}
function setText(node,s){node.textContent=s}
const get=(el,q)=>el.querySelector(q);
function bindTuning(){const root=document.getElementById('fbTuning');if(!root)return;const input=get(root,'[data-fb-tune-fret]');function draw(){const f=+input.value,pts=[5,4,3,2,1,0].map(s=>one(s,f,noteMidi(L.midi(s,f)),palette.R));get(root,'[data-fb-board]').innerHTML=opts({min:Math.max(0,f-1),max:f+2,points:pts});const sounding=pts.map(p=>toneName(L.midi(p.s,p.f)));get(root,'[data-fb-result]').innerHTML=`<div class="fb-reading"><strong>${f===0?'開放':f+'F'}：</strong>${sounding.join(' → ')}（6弦→1弦）<br>弦を移る差はいつも 5・5・5・<strong>4</strong>・5 半音です。</div>`;get(root,'[data-fb-piano]').innerHTML=piano([5,4,3,2,1,0].map(s=>L.midi(s,f)),'6本の弦の実音を鍵盤に対応させた図。黒鍵も含めて半音の距離を数える。');}
 input.onchange=draw;draw()}
function bindOctave(){const root=document.getElementById('fbOctave');if(!root)return;const sel=get(root,'[data-fb-source]'),fret=get(root,'[data-fb-fret]'),display=get(root,'[data-fb-display]');function draw(){const s=+sel.value,f=+fret.value,t=L.octave(s,f);get(root,'[data-fb-fret-output]').textContent=f+'F';const label=toneName(L.midi(s,f));get(root,'[data-fb-board]').innerHTML=opts({min:Math.max(0,Math.min(f,t.f)-2),max:Math.min(17,Math.max(f,t.f)+3),points:[one(s,f,display.value==='note'?label:'R'),one(t.s,t.f,display.value==='note'?label:'8')],arrows:[{a:{s,f},b:t}]});const dist=L.TUNING[t.s]-L.TUNING[s];get(root,'[data-fb-result]').innerHTML=`<div class="fb-reading"><strong>${fmtStr(s)}${f}F (${label}) → ${fmtStr(t.s)}${t.f}F (${label})</strong><br>弦を2本移る：${dist}半音 ＋ フレットを${t.f-f}つ進む：${t.f-f}半音 ＝ <strong>12半音</strong>。${dist===9?'3弦→2弦の例外をまたぐので＋3F。':'通常の＋2F。'}</div>`;}
 sel.onchange=draw;fret.oninput=draw;display.onchange=draw;draw()}

const INTERVALS={3:{name:'短3度',role:'♭3',degree:3},4:{name:'長3度',role:'3',degree:3},5:{name:'完全4度',role:'4',degree:4},6:{name:'減5度',role:'♭5',degree:5},7:{name:'完全5度',role:'5',degree:5},8:{name:'増5度',role:'♯5',degree:5},12:{name:'1オクターブ',role:'8',degree:8}};
function bindIntervals(){const root=document.getElementById('fbIntervals');if(!root)return;const source=get(root,'[data-fb-source]'),fre=get(root,'[data-fb-fret]'),iv=get(root,'[data-fb-interval]'),display=get(root,'[data-fb-display]');function draw(){const s=+source.value,f=+fre.value,semi=+iv.value,I=INTERVALS[semi],t=semi===12?L.octave(s,f):L.neighbour(s,f,semi);get(root,'[data-fb-fret-output]').textContent=f+'F';const p=L.midi(s,f),letter=M.choose(L.mod(p)),target=M.spell(letter,I.degree,semi),baseSemi=L.TUNING[t.s]-L.TUNING[s];get(root,'[data-fb-result]').innerHTML=`<div class="fb-reading">${fmtStr(s)}${f}F（${letter}）から<strong>${I.name}（${semi}半音）</strong>＝ <strong>${target}</strong>。<br>弦の差${baseSemi}半音 ＋ フレットの差${t.f-f}半音 ＝ ${semi}半音。${t.f<0?'ナットより左になるので、この弦での押さえ方は使えません。別の弦で探しましょう。':''}</div>`;const pts=[one(s,f,display.value==='note'?letter:'R')];if(t.possible)pts.push(one(t.s,t.f,display.value==='note'?target:I.role,palette[I.role]));get(root,'[data-fb-board]').innerHTML=opts({min:0,max:Math.max(13,f,t.possible?t.f:0)+1,points:pts,arrows:t.possible?[{a:{s,f},b:t}]:[]});}
 source.onchange=draw;fre.oninput=draw;iv.onchange=draw;display.onchange=draw;draw()}

function chordColor(rootPc,s,f){return palette[L.role(rootPc,L.midi(s,f))]||'#a4b4a7'}
function chordPoints(p,rootName,display='degree'){
 const rootPc=M.pc(rootName),mapping=M.chordMap(rootName,'');return p.flatMap((f,s)=>f<0?[]:[{s,f,label:display==='degree'?L.role(rootPc,L.midi(s,f)):mapping[L.mod(L.midi(s,f))],color:chordColor(rootPc,s,f)}])
}
function bindMove(){const root=document.getElementById('fbMove');if(!root)return;const shape=get(root,'[data-fb-shape]'),shift=get(root,'[data-fb-shift]'),disp=get(root,'[data-fb-display]');function draw(){const b=L.SHAPES[shape.value],st=+shift.value,a=L.shifted(shape.value,st),rootName=M.choose(a.rootPc),base=M.chord(b.root,''),tones=M.chord(rootName,''),points=chordPoints(a.frets,rootName,disp.value);get(root,'[data-fb-shift-output]').textContent=st+'F';get(root,'[data-fb-result]').innerHTML=`<div class="fb-reading"><strong>${b.name}・${b.root} → ${rootName}（＋${st}半音）</strong><br>${base.map(t=>t.name).join('・')} → <strong>${tones.map(t=>t.name).join('・')}</strong><br>変化しても 1→3＝4半音、1→5＝7半音。${st?'開放弦の位置も'+st+'Fへ上げています。':'元の開放形です。'}</div>`;get(root,'[data-fb-board]').innerHTML=opts({min:0,max:Math.max(7,...a.frets.filter(f=>f>=0))+2,points});const p=[60+a.rootPc,64+a.rootPc,67+a.rootPc],spell={};tones.forEach(t=>spell[t.pc]=t.name);get(root,'[data-fb-piano]').innerHTML=window.lessonKeyboard(p,{start:60,end:84,root:a.rootPc,spell,caption:`${rootName}の三和音。色と音名は指板と同じ役割です。`});const link=get(root,'[data-fb-research]');if(link)link.href=`tools.html?root=${a.rootPc}&quality=#chords`;}
 const link=document.createElement('p');link.innerHTML='<a data-fb-research href="tools.html#chords" target="_blank" rel="noopener">現在のコードをコード研究で開く ↗</a>';root.append(link);shape.onchange=draw;shift.oninput=draw;disp.onchange=draw;draw()}
function bindCaged(){const root=document.getElementById('fbCaged');if(!root)return;const buttons=root.querySelectorAll('[data-fb-caged]'),disp=get(root,'[data-fb-display]'),flat=get(root,'[data-fb-flat-third]'),names=['C型','A型','G型','E型','D型'];let idx=0;function draw(){buttons.forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.fbCaged===idx)));const e=d['6-3'].examples[idx],pts=chordPoints(e.p,'C',disp.value),r=pts.filter(p=>p.color===palette.R),lo=Math.max(0,Math.min(...e.p.filter(f=>f>=0))-1),hi=Math.max(...e.p.filter(f=>f>=0))+2;
 let missed=0; if(flat.checked){const thirds=pts.filter(p=>p.color===palette['3']);for(const p of thirds){if(p.f<=0){missed++;continue}pts.push({s:p.s,f:p.f-1,label:disp.value==='degree'?'♭3':'E♭',color:'#378657',focused:true});}}
 get(root,'[data-fb-board]').innerHTML=opts({min:lo,max:hi,points:pts});get(root,'[data-fb-result]').innerHTML=`<div class="fb-reading"><strong>${names[idx]}のCメジャー：</strong>構成音 C（R）・E（3）・G（5）。<br>ルートCの位置：${r.map(p=>fmtStr(p.s)+p.f+'F').join('、')}。5つのフォームは音域がずれながら隣接します。${flat.checked?`<br>金色の枠＝短3度E♭の位置候補。${missed?'開放Eを半音下げる位置はナットの左側なので、押さえ方を作り直します。':''}<strong>表示した位置をすべて同時に押さえるCmフォームではありません。</strong>`:''}</div>`;}
 buttons.forEach(b=>b.onclick=()=>{idx=+b.dataset.fbCaged;draw();const ex=document.querySelector(`#examples [data-ex="${idx}"]`);if(ex)ex.click()});disp.onchange=draw;flat.onchange=draw;draw()}

const QUIZ_KINDS=['場所を探す','音名を答える','オクターブ','音程','フォーム','構成音','複数の場所'];
function bindQuiz(){const root=document.getElementById('fbQuiz');if(!root)return;
 const level=get(root,'[data-fb-level]'),kind=get(root,'[data-fb-kind]'),answer=get(root,'[data-fb-quiz-answer]'),board=get(root,'[data-fb-board]'),result=get(root,'[data-fb-result]'),feedback=get(root,'[data-fb-feedback]');let step=0,task=null,chosen=new Set();
 const levels=()=>+level.value;
 const allowed=()=>levels()===0&&![2,3].includes(task?.k)?[4,5]:[0,1,2,3,4,5];
 const samples=['G','C','A','D','E','B','F♯'];
 function explain(ok,msg){feedback.className='fb-feedback '+(ok?'correct':'incorrect');feedback.textContent=(ok?'正解！ ':'もう一度確認： ')+msg}
 function updateBoard(points=[],clickable=false,min=0,max=12){board.innerHTML=opts({min,max,points,clickable,strings:allowed(),selected:[...chosen]});}
 function taskNew(){chosen.clear();feedback.className='fb-feedback';feedback.textContent='答えを選ぶと理由が表示されます。';const lv=levels(),k=+kind.value,n=step;
  const s=allowed()[n%allowed().length],f=[3,5,7,9,0,12][n%6],base=L.midi(s,f);
  const name=samples[n%samples.length];
  task={k,lv,s,f,base,name};
  answer.innerHTML='';
  if(k===0){result.innerHTML=`<div class="fb-reading">指板から <strong>${name}</strong> の位置を1つ選んでください。${lv===0?'6弦・5弦だけが選択可能です。':''}</div>`;updateBoard([],true);}
  if(k===1){result.innerHTML=`<div class="fb-reading"><strong>${fmtStr(s)}${f}F</strong> の音名は？</div>`;answer.innerHTML=`<div class="fb-controls"><label>音名 <select data-fb-note-answer>${M.PLAIN.map((x,i)=>`<option value="${i}">${x}</option>`).join('')}</select></label><button type="button" data-fb-check>答え合わせ</button></div>`;updateBoard([one(s,f,'?', '#bc9459')]);get(answer,'[data-fb-check]').onclick=()=>{const ok=+get(answer,'[data-fb-note-answer]').value===L.mod(base);explain(ok,`${fmtStr(s)}の開放音${toneName(L.TUNING[s])}から${f}半音上がった${toneName(base)}です。`)};}
  if(k===2){const sources=lv===0?[[5,3],[4,3]]:[[5,3],[4,3],[3,1],[2,2]];let [os,of]=sources[n%sources.length],target=L.octave(os,of);let above=true;if(lv===2&&n%2===1){above=false;[os,of]=[target.s,target.f]};const t=above?L.octave(os,of):{s:os+2,f:L.midi(os,of)-12-L.TUNING[os+2]};task={...task,s:os,f:of,base:L.midi(os,of),target:t,above};result.innerHTML=`<div class="fb-reading">${fmtStr(os)}${of}F (${toneName(task.base)}) の<strong>1オクターブ${above?'上':'下'}</strong>を、別の弦で探してください。</div>`;updateBoard([one(os,of,'R')],true,0,15);}
  if(k===3){const intervals=lv===0?[3,4,7]:lv===1?[3,4,5,7,12]:[3,4,5,6,7,8,12],iv=intervals[n%intervals.length],source=lv===0?5:[5,4,3,2][n%4],pos=lv===0?3:3+(n%4),t=iv===12?L.octave(source,pos):L.neighbour(source,pos,iv);task={...task,s:source,f:pos,base:L.midi(source,pos),iv,target:t};result.innerHTML=`<div class="fb-reading">${fmtStr(source)}${pos}F（${toneName(task.base)}）から <strong>${INTERVALS[iv].name}（${iv}半音）</strong>の音を探してください。</div>`;updateBoard([one(source,pos,'R')],true,0,17);}
  if(k===4){const form=n%2===0?'A':'E',move=[2,3,5,7][n%4],a=L.shifted(form,move),nm=M.choose(a.rootPc);task={...task,form,move,a,nm};result.innerHTML=`<div class="fb-reading"><strong>${nm}メジャー</strong>を<strong>${form}型</strong>で作りたい。${form}の開放形を右へ何フレット動かす？</div>`;answer.innerHTML=`<div class="fb-controls"><label>移動量 <select data-fb-shift-answer>${Array.from({length:11},(_,i)=>`<option value="${i}">${i}F</option>`).join('')}</select></label><button type="button" data-fb-check>答え合わせ</button></div>`;const initial=L.shifted(form,0),orig=M.choose(initial.rootPc);updateBoard(chordPoints(initial.frets,orig,'degree'),false,0,14);get(answer,'[data-fb-check]').onclick=()=>{const ok=+get(answer,'[data-fb-shift-answer]').value===move;explain(ok,`${form}型は${L.SHAPES[form].root}から${move}半音上げると${nm}。${M.chord(nm,'').map(t=>t.name).join('・')}になり、R・3・5の間隔は不変です。`);updateBoard(chordPoints(a.frets,nm,'degree'),false,0,Math.max(14,...a.frets))};}
  if(k===5){const form=n%2===0?'A':'E',move=[2,3,5][n%3],a=L.shifted(form,move),nm=M.choose(a.rootPc),pts=chordPoints(a.frets,nm,'degree'),selected=pts.find((x,i)=>x.label===(['R','3','5'][n%3]))||pts[0];task={...task,form,move,a,nm,selected};result.innerHTML=`<div class="fb-reading">${nm}メジャー・${form}型。<strong>金色の枠で囲んだ「？」は何度の音？</strong></div>`;updateBoard(pts.map(p=>p.s===selected.s&&p.f===selected.f?{...p,label:'?',focused:true}:p),false,0,13);answer.innerHTML='<div class="fb-answer">'+[['R','ルート'],['3','長3度'],['5','完全5度']].map(([v,x])=>`<button data-fb-role="${v}">${x}</button>`).join('')+'</div>';answer.querySelectorAll('[data-fb-role]').forEach(b=>b.onclick=()=>{const ok=b.dataset.fbRole===selected.label;explain(ok,`${fmtStr(selected.s)}${selected.f}Fは${M.chordMap(nm,'')[L.mod(L.midi(selected.s,selected.f))]}。ルート${nm}から${selected.label==='R'?0:selected.label==='3'?4:7}半音なので${selected.label}です。`);updateBoard(pts,false,0,13)});}
  if(k===6){task.required=lv===0?2:3;result.innerHTML=`<div class="fb-reading"><strong>${name}</strong>を出せる位置を<strong>${task.required}か所</strong>探してください。${lv===0?'初級では6・5弦から各1か所ずつです。':''}タップすると選択、再タップで解除します。<span data-fb-count>0 / ${task.required}</span></div>`;updateBoard([],true);}
 }
 function cellClick(el){if(!task)return;const k=task.k;if(![0,2,3,6].includes(k))return;const [s,f]=el.dataset.fbCell.split(':').map(Number),p=L.midi(s,f),code=s+':'+f;
  if(k===0){const ok=L.mod(p)===M.pc(task.name);explain(ok,`${fmtStr(s)}${f}Fは${toneName(p)}。指定された${task.name}と${ok?'同じ音名です。':'異なります。半音ずつ数え直しましょう。'}`);const pts=[one(s,f,toneName(p),ok?palette.R:'#b89457')];updateBoard(pts,true);}
  if(k===2||k===3){if(s===task.s&&f===task.f){explain(false,'起点と同じ場所です。別の弦で探しましょう。');return}const sem=k===2?(task.above?12:-12):task.iv,ok=p-task.base===sem,why=k===2?`差は${sem}半音`:`差は${sem}半音`;
   const correct={s:task.target.s,f:task.target.f};const pts=[one(task.s,task.f,'R'),one(s,f,ok?(k===2?'8':INTERVALS[task.iv].role):'?',ok?palette['5']:'#b89457')];explain(ok,`${fmtStr(s)}${f}Fは起点との${Math.abs(p-task.base)}半音差。目標の${why}と照合してください。${ok?'':'別の弦・フレットも探せます。'}`);updateBoard(pts,true,0,k===3?17:15);return;}
  if(k===6){if(chosen.has(code))chosen.delete(code);else chosen.add(code);const selected=[...chosen].map(c=>{const [st,fr]=c.split(':').map(Number);return one(st,fr,toneName(L.midi(st,fr)),palette.R)});updateBoard(selected,true);get(result,'[data-fb-count]').textContent=`${chosen.size} / ${task.required}`;if(chosen.size>=task.required){const arr=[...chosen].map(c=>c.split(':').map(Number)),ok=arr.every(([st,fr])=>L.mod(L.midi(st,fr))===M.pc(task.name));explain(ok,ok?'選んだ位置はすべて同じ音名です。弦が違っても同じ音を探せました。':'選んだ3か所のうち音名が違う位置があります。1つずつ確認してみましょう。')};}
 }
 board.onclick=e=>{const cell=e.target.closest('[data-fb-cell]');if(cell)cellClick(cell)};board.onkeydown=e=>{const cell=e.target.closest('[data-fb-cell]');if(cell&&(e.key==='Enter'||e.key===' ')){e.preventDefault();cellClick(cell)}};
 level.onchange=()=>{step=0;taskNew()};kind.onchange=()=>{step=0;taskNew()};get(root,'[data-fb-next]').onclick=()=>{step++;taskNew()};taskNew();
}
window.bindFretboardLessons=()=>{bindTuning();bindOctave();bindIntervals();bindMove();bindCaged();bindQuiz()};
})();
