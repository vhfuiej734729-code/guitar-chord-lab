/* Guitar Chord Lab 6.5.1 — E-type G / A-type C chord-shape comparison.
   Original inline SVG and JavaScript. No external assets or dependencies. */
(()=>{
'use strict';
const d=window.lessonData;
const midiOpen=[64,59,55,50,45,40]; // 1弦E4 → 6弦E2
const chromatic=['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B'];
const mod=n=>(n%12+12)%12;
const SHAPES={
  G:{title:'E型 3F：Gメジャー',short:'G',rootPc:7,rootMidi:43,shape:[3,3,4,5,5,3],expect:['G','D','B','G','D','G']},
  C:{title:'A型 3F：Cメジャー',short:'C',rootPc:0,rootMidi:48,shape:[3,5,5,5,3,-1],expect:['G','E','C','G','C','×']}
};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tone=(s,f)=>midiOpen[s]+f;
const name=(s,f)=>f<0?'×':chromatic[mod(tone(s,f))];
function role(key,s,f){
  if(f<0)return null;
  const interval=mod(tone(s,f)-SHAPES[key].rootMidi);
  return ({0:'1',4:'3',7:'5'})[interval]||'外';
}
const roleColor={1:'#ce4b4b',3:'#378657',5:'#427ab9','外':'#ae884b'};
function analyze(key,frets){
 const counts={1:0,3:0,5:0},sound=[];
 for(let s=0;s<6;s++)if(frets[s]>=0){const r=role(key,s,frets[s]);if(Object.hasOwn(counts,r))counts[r]++;sound.push({s,f:frets[s],note:name(s,frets[s]),midi:tone(s,frets[s]),role:r});}
 const missing=['1','3','5'].filter(r=>counts[r]===0),extra=sound.filter(n=>n.role==='外');
 const bass=sound.length?sound.reduce((a,b)=>a.midi<b.midi?a:b):null;
 const bassIsRoot=bass?.role==='1';
 return {counts,missing,extra,complete:missing.length===0&&extra.length===0,bass,bassIsRoot,sound};
}
function fretboard(key,frets,display,focus){
 const data=SHAPES[key],W=480,H=250,x=f=>70+(f-2)*92,y=s=>47+s*35,show=(r,n)=>display==='note'?n:r;
 const def=`<defs>${[['fifth','#427ab9'],['octave','#ce4b4b'],['third','#378657']].map(([id,c])=>`<marker id="fc-${key}-${id}" markerWidth="7" markerHeight="7" refX="5.6" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="${c}"/></marker>`).join('')}</defs>`;
 let svg=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${key==='G'?'E型3フレットG':'A型3フレットC'}。上が1弦、下が6弦。フレット2から6。色付きの丸は構成音。">${def}`;
 for(let f=2;f<=6;f++)svg+=`<text x="${x(f)}" y="17" text-anchor="middle" font-size="12" fill="#60766b">${f}F</text><line x1="${x(f)+46}" y1="33" x2="${x(f)+46}" y2="228" stroke="#becfc6"/>`;
 for(let s=0;s<6;s++)svg+=`<text x="7" y="${y(s)+4}" font-size="12" fill="#566e63">${s+1}弦</text><line x1="62" y1="${y(s)}" x2="466" y2="${y(s)}" stroke="#9caea8" stroke-width="${1+(s*.24)}"/>`;
 // Indexes are 0=1st (treble), 5=6th (bass). Both forms have the same conceptual anchors.
 const lines=key==='G'?{
   fifth:[{s:5,f:3},{s:4,f:5}],octave:[{s:5,f:3},{s:3,f:5}],third:[{s:3,f:5},{s:2,f:4}]
 }:{
   fifth:[{s:4,f:3},{s:3,f:5}],octave:[{s:4,f:3},{s:2,f:5}],third:[{s:2,f:5},{s:1,f:5}]
 };
 for(const [id,points] of Object.entries(lines)){
   if(focus!=='all'&&focus!==id&&!(focus==='correction'&&id==='third'))continue;
   if(points.some(p=>frets[p.s]!==p.f))continue;
   let [a,b]=points,col={fifth:'#427ab9',octave:'#ce4b4b',third:'#378657'}[id];
   // Offset end points to keep arrowheads visible next to the played notes.
   const ax=x(a.f),ay=y(a.s),bx=x(b.f),by=y(b.s),dx=bx-ax,dy=by-ay,len=Math.hypot(dx,dy)||1;
   svg+=`<path d="M${(ax+dx/len*19).toFixed(1)} ${(ay+dy/len*19).toFixed(1)}L${(bx-dx/len*22).toFixed(1)} ${(by-dy/len*22).toFixed(1)}" stroke="${col}" stroke-width="3" stroke-linecap="round" marker-end="url(#fc-${key}-${id})" opacity=".85" fill="none"/>`;
 }
 if(focus==='correction'&&key==='C'){
   // Reference only: C on 3rd string 5F to Eb on 2nd string 4F is minor third, not major.
   svg+=`<circle cx="${x(4)}" cy="${y(1)}" r="14" fill="none" stroke="#a9a29a" stroke-dasharray="3 3" stroke-width="2"/><text x="${x(4)}" y="${y(1)+4}" text-anchor="middle" font-size="10" fill="#8b8580">♭3</text><path d="M${x(4)+18} ${y(1)-18} L${x(5)-18} ${y(1)-18}" stroke="#d59a57" stroke-width="2.5" marker-end="url(#fc-${key}-third)"/><text x="${(x(4)+x(5))/2}" y="${y(1)-25}" text-anchor="middle" font-size="11" fill="#8f6039">+1F補正</text>`;
 }
 for(let s=0;s<6;s++){
   let f=frets[s],original=data.shape[s];
   if(original<0){svg+=`<text x="44" y="${y(s)+5}" font-size="16" fill="#a46e6e" text-anchor="middle">×</text>`;continue}
   if(f<0){svg+=`<circle cx="${x(original)}" cy="${y(s)}" r="15" fill="#f1f3f1" stroke="#bcc9c2" stroke-dasharray="3 3"/><text x="${x(original)}" y="${y(s)+5}" text-anchor="middle" fill="#8b9790" font-size="15">×</text>`;continue}
   const r=role(key,s,f),label=show(r,name(s,f)),font=label.length>=3?10:14;
   svg+=`<circle cx="${x(f)}" cy="${y(s)}" r="16" fill="${roleColor[r]}" stroke="white" stroke-width="1.5"/><text x="${x(f)}" y="${y(s)+4.5}" text-anchor="middle" font-size="${font}" font-weight="650" fill="white">${esc(label)}</text>`;
   if(focus==='crossFifth'&&f===3&&((key==='G'&&s===1)||(key==='C'&&s===0))){
     svg+=`<circle class="fc-cross-target" data-fc-cross-target="${key}" cx="${x(f)}" cy="${y(s)}" r="22" fill="none" stroke="#bd7836" stroke-width="3" stroke-dasharray="5 2"/>`;
   }
 }
 return svg+'</svg>';
}
function explanation(key,state){
 const a=analyze(key,state);const roleNames={1:'ルート（1）',3:'長3度（3）',5:'完全5度（5）'};
 const counted=`1：${a.counts[1]}個 ／ 3：${a.counts[3]}個 ／ 5：${a.counts[5]}個`;
 let reason='';
 if(a.complete){
   reason=`ルート・長3度・完全5度が揃っており、${key}メジャーの構成音は成立しています。`;
   const omitted=SHAPES[key].shape.flatMap((f,s)=>f>=0&&state[s]===-1?[s+1]:[]);
   if(omitted.length)reason+=` ${omitted.join('・')}弦を省略しても、同じ度数がほかの弦に残っています。`;
   if(!a.bassIsRoot)reason+=` ただし最低音は${a.bass.note}なので、響きは${key}/${a.bass.note}（オンコード）として捉えられます。`;
 }else{
   reason=`${a.missing.map(r=>roleNames[r]).join('・')}が完全に欠けるため、この形だけでは${key}メジャーの3音が揃いません。`;
   if(a.missing.includes('3'))reason+=' 長3度がないためメジャー／マイナーの区別がつきにくくなります。';
 }
 const duplicates=['1','3','5'].filter(r=>a.counts[r]>1).map(r=>`${roleNames[r]}が${a.counts[r]}か所`).join('、');
 return {ok:a.complete,summary:counted,reason,duplicates:duplicates||'現時点で同じ度数の重複はありません。'};
}
// Cross-shape comparison: D4 (G major fifth) -> G4 (C major fifth), both at fret 3.
// Open strings B3 -> E4 differ by a perfect fourth (5 semitones), as do roots G -> C.
function crossFifthBridge(states){
 const gOn=states.G[1]===3,cOn=states.C[0]===3;
 const circles=(key,x,note,on,label)=>`<g aria-label="${label} ${note} ${on?'鳴らす':'ミュート中'}"><circle cx="${x}" cy="76" r="29" fill="${on?'#427ab9':'#e5e7e5'}" stroke="${on?'#2f648d':'#b7bdb9'}" stroke-width="2"/><text x="${x}" y="72" text-anchor="middle" fill="${on?'white':'#707a74'}" font-size="19" font-weight="700">${on?note:'×'}</text><text x="${x}" y="90" text-anchor="middle" fill="${on?'white':'#707a74'}" font-size="12">5度</text></g>`;
 return `<div class="fc-cross-explain"><strong>フォーム間で対応する5度：同じ3Fを1本高音弦側へ</strong><div class="fc-cross-scroll"><svg class="fc-cross-svg" viewBox="0 0 580 137" role="img" aria-label="E型Gの2弦3フレット D（5度）から、A型Cの1弦3フレット G（5度）へ。2弦から1弦は完全4度で5半音の差があり、同じフレットなら補正は不要。"><defs><marker id="fc-cross-head" markerWidth="9" markerHeight="9" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="#bd7836"/></marker></defs><text x="123" y="24" font-size="15" fill="#375b51" text-anchor="middle">E型G　2弦3F</text><text x="457" y="24" font-size="15" fill="#375b51" text-anchor="middle">A型C　1弦3F</text>${circles('G',123,'D',gOn,'E型G')}${circles('C',457,'G',cOn,'A型C')}<path d="M162 76L414 76" stroke="#bd7836" stroke-width="3.5" marker-end="url(#fc-cross-head)" fill="none"/><rect x="209" y="42" width="162" height="24" rx="12" fill="#fff8eb"/><text x="290" y="59" fill="#8d5c2f" font-size="14" font-weight="700" text-anchor="middle">＋5半音・完全4度</text><text x="290" y="114" fill="#476458" font-size="13" text-anchor="middle">同じ3F＝フレット補正なし</text></svg></div><p>ルートも <strong>G → C（＋5半音）</strong>、5度の音も <strong>D → G（＋5半音）</strong>。両方を同じだけ高くすると、ルートから5度までの距離は7半音のままです。<strong>「同じ音名のまま移動する」のではなく、「5度という役割が保たれる」</strong>という意味です。${!gOn||!cOn?' ※現在、対応する位置のどちらかをミュートしています。':''}</p></div>`;
}
const header=s=>`<h3 class="teach-heading">${s}</h3>`;
const note=s=>`<p>${s}</p>`;
const detail=(heading,content)=>`<aside class="teach-fact"><strong>${heading}</strong><p>${content}</p></aside>`;
const sheet=(key)=>`<section class="fc-card" data-fc-card="${key}"><div class="fc-card-head"><div><strong>${SHAPES[key].title}</strong><span class="fc-template">${key==='G'?'1・5・1・3・5・1':'×・1・5・1・3・5'}</span></div><span class="fc-code">${key==='G'?'3–5–5–4–3–3':'×–3–5–5–5–3'}</span></div><div class="fc-graphic-scroll" data-fc-board></div><div class="fc-role-count" data-fc-count></div><div class="fc-buttons" data-fc-buttons role="group" aria-label="${key}の弦をミュート切り替え"></div><div class="fc-result" data-fc-result aria-live="polite"></div></section>`;

window.courseData[5][2].push('E型G・A型Cで学ぶ度数配置と重複音の省略');
d['6-12']={
 type:'concept',goal:'E型GとA型Cの各弦の度数を読み、3弦→2弦の補正と1弦省略が成立する理由を説明できる。',
 intro:'E型のGとA型のCは、どちらも3フレットを基準にした移動フォームです。色分けしたルート・3度・5度を比べると、共通する音程の規則と、重複している音が見つかります。',
 theory:
 header('1. 同じフレットから、2種類のコードを比較')+
 note('<strong>E型G：3–5–5–4–3–3</strong>（6弦→1弦）。構成音はG・D・G・B・D・G、度数は1・5・1・3・5・1。<br><strong>A型C：×–3–5–5–5–3</strong>。構成音は×・C・G・C・E・G、度数は×・1・5・1・3・5。')+
 `<div class="fc-lab" id="formCompareLab"><div class="fc-controls"><div class="fc-mode" role="group" aria-label="丸の文字"><button type="button" data-fc-display="degree" aria-pressed="true">度数表示</button><button type="button" data-fc-display="note" aria-pressed="false">音名表示</button></div><label>矢印で見る規則 <select data-fc-focus><option value="all">ルート→5度・8度・3度</option><option value="fifth">ルート→完全5度</option><option value="crossFifth">Gの2弦5度 → Cの1弦5度</option><option value="octave">ルート→オクターブ</option><option value="third">ルート→長3度</option><option value="correction">3弦→2弦の1F補正</option></select></label><button type="button" data-fc-reset>両方を元に戻す</button></div><div class="fc-legend"><span><i style="--fc-color:#ce4b4b"></i>ルート（1）</span><span><i style="--fc-color:#378657"></i>長3度（3）</span><span><i style="--fc-color:#427ab9"></i>完全5度（5）</span><small>丸の色は既存のコード研究と共通です</small></div><div class="fc-dual">${sheet('G')}${sheet('C')}</div><div data-fc-cross-bridge></div><div class="fc-explain" data-fc-focus-text aria-live="polite"></div></div>`+
 header('2. ルートから完全5度は「隣の高音弦＋2F」')+
 note('6弦3Fの<strong>G</strong>から5弦5Fの<strong>D</strong>は、開放弦間の5半音＋フレット差2半音＝7半音（完全5度）。5弦3Fの<strong>C</strong>から4弦5Fの<strong>G</strong>も、同じ5＋2＝7半音です。<strong>6→5弦と5→4弦の間は同じ音程なので、同じ位置関係を使い回せます。</strong>')+
 header('3. なぜ3弦→2弦だけ、1F補正するの？')+
 note('一般の隣接弦は5半音差ですが、<strong>3弦→2弦だけは4半音差</strong>です。同じ目的の音程を得るには、ほかの隣接弦で使う位置から<strong>2弦側を1F右にする</strong>必要があります。「2弦のすべての音を無条件に動かす」という意味ではありません。')+
 `<div class="fc-math"><div><strong>通常の隣接弦：G → B（長3度）</strong><p>4弦5F G → 3弦4F B<br>弦の差5 ＋ フレット差（−1）＝<b>4半音</b></p></div><div><strong>3弦→2弦：C → E（長3度）</strong><p>3弦5F C → 2弦5F E<br>弦の差4 ＋ フレット差0＝<b>4半音</b></p><small>通常の計算どおり2弦4FにするとE♭＝短3度（3半音）になるため、5Fへ＋1F補正します。</small></div></div>`+
 note('同じ完全5度でも、3弦5FのC → 2弦8FのGは4＋3＝7半音です。<a href="#lesson-5-3">指板上の音の規則性</a>で、ほかの音程も確かめられます。')+
 header('3-2. 2弦→1弦は、補正なしで5度の位置を移せる')+
 note('E型3FのGコードの<strong>2弦3FはD（Gの完全5度）</strong>。それに対応するA型3FのCコードの<strong>1弦3FはG（Cの完全5度）</strong>です。<strong>2弦→1弦も通常どおり5半音差</strong>なので、フレット番号は3Fのまま、弦を1本高音側にずらすだけで対応します。上の「フォーム間」の矢印で位置を見比べてください。')+
 `<div class="fc-math"><div><strong>E型Gの5度</strong><p>2弦3F = <b>D</b>（Gから7半音）</p></div><div><strong>A型Cの5度</strong><p>1弦3F = <b>G</b>（Cから7半音）</p></div></div>`+
 detail('ずれるのは「音の高さ」。5度という役割は同じ','2弦の開放Bから1弦の開放Eは5半音上。だから同じ3Fでも<strong>D → Gの5半音上</strong>になります。ルートもG → Cと5半音上がるので、<strong>ルートからの7半音（5度）は変わりません</strong>。3弦→2弦は4半音差のため1F補正が要りますが、<strong>2弦→1弦では補正が不要</strong>です。E型全体をそっくり1弦側へずらせばA型になる、という意味ではありません。')+
 header('4. 重複音とオクターブを確認')+
 note('E型Gでは、6弦3FのG2・4弦5FのG3・1弦3FのG4が、<strong>異なる高さの同じ音名G</strong>です。3つともコードの<strong>ルート（1）</strong>の役割を持っています。同様に、5弦5FのD3と2弦3FのD4は完全5度が重なっています。A型Cでも、5弦3FのC3と3弦5FのC4、4弦5FのG3と1弦3FのG4が重なっています。')+
 detail('6弦と1弦が同じフレットなら同じ音名','標準チューニングの6弦開放はE2、1弦開放はE4。同じ3フレットを押さえるとG2とG4になり、<strong>2オクターブ違い</strong>です。実際に鳴らす高さと、コード内での役割（1・3・5）は分けて考えます。')+
 header('5. 1弦を省略できる理由を試す')+
 note('Gの通常形3–5–5–4–3–3から<strong>3–5–5–4–3–×</strong>にしても、6弦・4弦にG、3弦にB、5弦・2弦にDが残ります。つまりG・B・Dがすべて残り、Gメジャーとして成立します。上の図で1弦をミュートし、次に3弦をミュートして結果の違いを確認してください。')+
 detail('3度を全部消すとどうなる？','E型Gでは3弦4FのBが<strong>唯一の長3度</strong>です。ここを消すと残りはGとDになり、Gメジャーの構成音3種類は揃いません。メジャーかマイナーかを決めにくい、パワーコードに近い響きになります。一方1弦のGはほかにもあるため、省略しても3種類の構成音が残ります。')+
 note('シェイクハンドや簡略フォームで1弦を弾かないことはありますが、<strong>必ず省略すべきという意味ではありません</strong>。運指のしやすさ、欲しい高音、前後のコードとのつながりに応じて選びます。いったん3音を揃え、重複音を省く練習から始めましょう。')+
 header('6. この比較をCAGEDと演奏に結びつける')+
 note('6弦ルートE型も5弦ルートA型も、フォームを平行移動しても1・3・5の並びは変わりません。一方、<strong>同じコードを別の形で弾く</strong>ことがCAGEDの別の活用方法です。まず各フォームのルート、次に5度、最後に3度を探せるようになりましょう。')+
 note('関連：<a href="#lesson-6-2">E型・A型の平行移動</a> ／ <a href="#lesson-6-3">CAGED</a> ／ <a href="#lesson-6-10">変形・省略の実験</a> ／ <a href="tools.html#chords" target="_blank" rel="noopener">コード研究で自由に比較 ↗</a>。'),
 tryText:'図の「音名／度数」と矢印を切り替えます。1弦をミュートしても成立すること、3度を消すと何が不足するかを実験します。',
 practice:['E型G（355433）を弾き、6弦・4弦・1弦のGを1本ずつ探す。','A型C（×35553）を弾き、5弦Cから4弦G（完全5度）を確認する。','2弦の長3度をCの3弦5Fから探し、4Fと5Fを聴き比べる。','E型Gの1弦をミュートし、ほかの構成音が残ることを確認する。','E型Gの3弦4Fだけをミュートして、長3度が消えることを耳と図で確認する。']
};
// Integrate with current lessons, keeping their existing diagrams and practice content.
for(const [id,title] of [['5-3','同じフレットとオクターブの実例'],['6-2','E型とA型を実際のフォームで比較'],['6-3','CAGEDのルート・3度・5度を比べる'],['6-9','暗記と指板の感覚を結びつける'],['6-10','重複音の省略をGコードでも体験']]){
 if(d[id])d[id].theory+=header(title)+note('E型3FのGとA型3FのCを<strong>並べた指板図・矢印・弦ごとのミュート</strong>で確かめられます。<a href="#lesson-6-12">比較教材「E型G・A型C」へ →</a>');
}
if(window.LearningPriority?.explicit)window.LearningPriority.explicit['6-12']='motor';
function bind(){
 const root=document.getElementById('formCompareLab');if(!root)return;
 const states={G:[...SHAPES.G.shape],C:[...SHAPES.C.shape]};let display='degree',focus='all';
 const focusText={
 all:'青は完全5度、赤はオクターブ、緑は長3度への移動です。色付きの丸は音の役割を表し、矢印は同じコード内でその関係を見つけるための補助線です。',
 fifth:'Gでは6弦3F→5弦5F、Cでは5弦3F→4弦5F。いずれも弦の差5半音＋フレット差2半音＝完全5度（7半音）です。',
 crossFifth:'E型Gの2弦3F=DはGの5度、A型Cの1弦3F=GはCの5度です。2弦→1弦は5半音（完全4度）なので、3Fのまま弦を1本高音側に移すだけ。ルートもG→Cと5半音上がるため、5度という役割が保たれます。3弦→2弦とは違い＋1F補正は不要です.',
 octave:'Gでは6弦3F→4弦5F、Cでは5弦3F→3弦5F。弦の差5＋5半音にフレット差2半音を足して12半音になります。',
 third:'Gでは4弦5FのG→3弦4FのB、Cでは3弦5FのC→2弦5FのE。どちらも4半音の長3度です。',
 correction:'Gは4弦5F→3弦4Fの長3度（5−1＝4半音）。Cは3弦5F→2弦5Fの長3度（4＋0＝4半音）。2弦4FだとE♭（短3度）になるため、通常より右へ1フレット補正します。'
 };
 function render(){
  root.querySelectorAll('[data-fc-display]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.fcDisplay===display)));
  root.querySelector('[data-fc-focus-text]').textContent=focusText[focus];
  const bridge=root.querySelector('[data-fc-cross-bridge]');if(bridge)bridge.innerHTML=crossFifthBridge(states);
  for(const key of ['G','C']){
   const card=root.querySelector(`[data-fc-card="${key}"]`),state=states[key],result=explanation(key,state);
   card.querySelector('[data-fc-board]').innerHTML=fretboard(key,state,display,focus);
   card.querySelector('[data-fc-count]').textContent=result.summary;
   card.querySelector('[data-fc-result]').innerHTML=`<strong class="${result.ok?'fc-ok':'fc-warn'}">${result.ok?'構成音は成立':'必要な構成音が不足'}</strong><p>${esc(result.reason)}</p><small>重複：${esc(result.duplicates)}</small>`;
   const labels=state.map((f,s)=>{const base=SHAPES[key].shape[s];return `<button type="button" data-fc-string="${s}" ${base<0?'disabled':''} aria-pressed="${f>=0}" aria-label="${s+1}弦 ${f<0?'ミュート':'鳴らす'}。押すと切り替え"><span>${s+1}弦</span><b>${f<0?'×':f+'F'}</b><small>${f>=0?esc(name(s,f)):'ミュート'}</small></button>`}).join('');
   card.querySelector('[data-fc-buttons]').innerHTML=labels;
  }
 }
 root.addEventListener('click',e=>{
  const disp=e.target.closest('[data-fc-display]');if(disp){display=disp.dataset.fcDisplay;render();return}
  if(e.target.closest('[data-fc-reset]')){for(const k of ['G','C'])states[k]=[...SHAPES[k].shape];render();return}
  const btn=e.target.closest('[data-fc-string]');if(btn&&!btn.disabled){const key=btn.closest('[data-fc-card]').dataset.fcCard,s=+btn.dataset.fcString;states[key][s]=states[key][s]<0?SHAPES[key].shape[s]:-1;render()}
 });
 root.querySelector('[data-fc-focus]').addEventListener('change',e=>{focus=e.target.value;render()});
 render();
}
window.FormCompareLogic=Object.freeze({SHAPES,role,name,tone,analyze,explanation,fretboard,crossFifthBridge});
window.bindFormCompareLessons=bind;
})();
