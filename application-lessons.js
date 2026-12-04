/* Guitar Chord Lab 6.4 — theory-to-playing, omission and voicing.
   Original code. All diagrams are inline SVG, no external assets. */
(()=>{
'use strict';
const M=window.MusicTheory, L=window.FretboardLogic, d=window.lessonData;
const h=s=>`<h3 class="teach-heading">${s}</h3>`,p=s=>`<p>${s}</p>`;
const callout=(name,s)=>`<aside class="teach-fact"><strong>${name}</strong><p>${s}</p></aside>`;
const table=(headers,rows)=>`<div class="table-wrap"><table class="learn-table"><thead><tr>${headers.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const qInfo=[['','メジャー','1・3・5'],['m','マイナー','1・♭3・5'],['dim','dim','1・♭3・♭5'],['aug','aug','1・3・♯5'],['sus4','sus4','1・4・5'],['sus2','sus2','1・2・5']];
window.courseData[5][2].push('暗記・理解・指板の感覚を使い分ける','コードフォームを変形・省略してみる','フォーム変形とボイシングの理解度チェック');

d['6-9']={
 type:'concept',goal:'暗記・感覚・理解・後回しを区別し、演奏中に何を考えるべきか説明できる。',
 intro:'「すべて覚える」か「演奏中に毎回計算する」かの二択ではありません。頻出の基礎は即答できるまで覚え、仕組みを理解して、指板上で自然に手が動くように練習します。',
 theory:
 h('1. まず「今日の練習で使う知識」を3つに絞ろう')+
 p('例えばGコードを弾くとき。①6弦3FがGだと<strong>すぐ分かる</strong>、②ルートから完全5度を<strong>形で探せる</strong>、③なぜその音が5度なのか<strong>説明できる</strong>。この3つは違う能力です。全部を同時に丸暗記する必要はありません。')+
 `<div class="study-route"><article><b>① 要暗記</b><h4>毎回調べると演奏が止まること</h4><p>まず開放弦E・A・D・G・B・Eと、6・5弦の3・5・7Fを覚えよう。E→FとB→Cだけは白鍵同士なのに半音。<strong>なぜかは <a href="#lesson-5-2">半音・全音</a> を見よう。</strong></p><p><a href="#lesson-1-2">弦の番号</a> ／ <a href="#lesson-5-3">指板上の音</a> ／ <a href="#lesson-6-8">音名当てドリル</a></p><small>達成の目安：6弦3F＝G、5弦3F＝Cなどを、数秒で言える</small></article><article><b>② 感覚・形で習得</b><h4>指板を見て指が動くこと</h4><p>6弦3FのGから、5弦5Fへ移るとD（完全5度）。<strong>「細い弦へ1本、右へ2F」</strong>を形で覚える。慣れたら数えなくても押さえられます。</p><p><a href="#lesson-6-5">パワーコード</a> ／ <a href="#lesson-6-2">A・E型の移動</a> ／ <a href="#lesson-6-12">E型G・A型Cの比較</a></p><small>達成の目安：音程の数字を数えなくても、完全5度をすぐ指せる</small></article><article><b>③ 理解優先</b><h4>必要なとき自分で作れること</h4><p>「Baugの音は？」と聞かれたら、Bから長3度と増5度を導いて<strong>B・D♯・F𝄪</strong>と答えられれば十分。毎回暗記しておく必要はありません。</p><p><a href="#lesson-5-6">コードの成り立ち</a> ／ <a href="#lesson-5-10">三和音の問題</a> ／ <a href="#lesson-6-10">フォームの変形</a></p><small>達成の目安：時間がかかっても、理由を言いながら導ける</small></article><article><b>④ 今は後回しでOK</b><h4>必要な曲に出てから学ぶこと</h4><p>高度な代理コード、特殊チューニング、全コードの全ポジションなど。<strong>「知らなくてはいけない」ではなく「必要になったら調べられる」</strong>を目指しましょう。</p><p><a href="#lesson-7-5">コード進行の実例</a> ／ <a href="#lesson-8-1">音作り</a></p><small>達成の目安：今の練習を妨げず、必要な分野を選べる</small></article></div>`+
 callout('いきなり全部は覚えなくて大丈夫','このページは各教材の「地図」です。E–F・B–Cは半音の例、4・5・7・12はルートからの半音数です。意味が分からない言葉があったら、近くのリンク先で実例を確認してから戻ってきてください。')+
 callout('これは初心者向けの優先度です','理解した内容は、使ううちに自然に暗記されます。逆に「要暗記」でも最初から全問即答できなくて大丈夫。頻繁に弾くコード・曲に応じて優先度は変わります。')+
 h('2. Baugを4通りの方法で考える')+
 table(['段階','頭の中でしていること','役割'],[
 ['① 音名から','B・D♯・F𝄪を導き、指板上でそれぞれ探す','理論を確認する'],
 ['② 相対位置から','Bを5弦2Fに置き、長3度と増5度の場所を探す','音程を利用する'],
 ['③ フォームを変形','A型Bの3度はそのまま、5度をすべて半音上げる','既知の形を応用する'],
 ['④ 形を直接覚える','Baugの押さえ方を見たらすぐ手が動く','実際に演奏する']
 ])+
 p('これらは<strong>同じコードを別の視点から扱っている</strong>だけです。演奏中にF𝄪という音名を思い浮かべる必要はありません。ただし、「なぜその形か？」を説明できると、曲やポジションが変わっても応用しやすくなります。')+
 callout('音名は住所、度数は相対座標','例えばBを基準に「長3度」という位置を知っていれば、Bの構成音を暗記していなくてもD♯が探せます。演奏時はその位置を指の形として記憶することもできます。')+
 h('3. 隣の弦にも位置関係を使い回せる')+
 table(['音程','通常の隣の高音弦','3弦→2弦だけ'],[['短3度（♭3）','−2F','−1F'],['長3度（3）','−1F','0F'],['完全4度（4）','0F','＋1F'],['減5度（♭5）','＋1F','＋2F'],['完全5度（5）','＋2F','＋3F'],['増5度（♯5）','＋3F','＋4F']])+
 p('通常は隣の高音弦が5半音高く、3弦→2弦だけ4半音高いので、<strong>この区間だけ1F右へ補正</strong>すれば同じ音程が作れます。6弦→5弦と5弦→4弦は同じ形を使い回せます。詳しくは<a href="#lesson-5-3">指板上の音の規則性</a>。')+
 `<div class="half-step-counter" id="halfStepCounter"><h4>0Fから右へ数えて、弦の差を確かめよう</h4><p>「半音4つ」とは、<strong>0Fから1F・2F・3F・4Fへ4回移動</strong>すること。鍵盤の白・黒の区別は不要です。</p><div class="half-step-modes"><button type="button" data-half-mode="4" aria-pressed="true">3弦G → 2弦B：4半音</button><button type="button" data-half-mode="5" aria-pressed="false">4弦D → 3弦G：5半音</button></div><div data-half-result aria-live="polite"></div><div data-half-board></div><p class="note">右のフレット数は音の距離を測る「ものさし」。隣の弦の開放音と同じ高さに到達したら一致です。</p></div>`+

 h('4. 理解と演奏を往復させる')+
 `<div class="practice-ladder">${['基礎を覚える','なぜそうなるか理解','指板の位置で導く','フォームとして認識','必要なら変形・省略','繰り返して感覚にする','曲やセッションで応用'].map((n,i)=>`<span>${i+1}. ${n}</span>`).join('')}</div>`+
 p('全てのコードの音名を暗記するより、まず6弦・5弦のルート、長短3度、完全5度を結びつけましょう。次に<a href="#lesson-6-10">フォーム変形と省略</a>へ進んでください。'),
 tryText:'好きなコードを1つ選び、①音名②音程③フォームの3方向から説明してみましょう。',
 practice:['6弦・5弦の3・5・7Fの音名をすぐ言う。','5弦2Fをルートにして、長3度・完全5度・増5度の位置を指で指す。','Bコードを押さえ、5度がどの弦にあるか探す。','答えが言えなければ計算してよい。最後に同じ形を繰り返して弾く。']
};

d['6-10']={
 type:'concept',goal:'フォーム内の度数を読み取り、必要な構成音を残しながら変形・重複音の省略ができる。',
 intro:'同じBaugでも、すべての弦を鳴らす必要はありません。「コード名が成立する条件」と「弾きやすいフォーム」を分けて考えます。指板の各弦をミュートして結果を確かめてみましょう。',
 theory:
 h('1. フォームはR・3・5のテンプレート')+
 p('A型のメジャーフォームは低音弦から <strong>×・R・5・R・3・5</strong>。同じ形を2F・3F・5Fへ移せばB・C・Dになりますが、度数は変わりません。E型は低音側からR・5・R・3・5・R。この型でもルートが変わっても度数の配置は共通です。')+
 table(['変形','元の長3度／完全5度から'],[['マイナー','長3度を半音下げて♭3にする'],['dim','長3度と完全5度をそれぞれ半音下げる'],['aug','完全5度を半音上げて♯5にする'],['sus4','長3度を上げ、完全4度に置き換える'],['sus2','長3度を下げ、長2度に置き換える']])+
 callout('同じ5度が2つあれば2つとも変更','ある弦だけを♯5にして、別の弦の完全5度を元のまま鳴らすと、基本の三和音にない音が混ざります。変化させるかミュートして、意図した構成音を揃えます。')+
 h('2. BとBaugを比べよう')+
 table(['弦','B（A型）','Baug（A型・全音）','Baug（1弦省略）'],[['6弦','×','×','×'],['5弦','R（2F）','R（2F）','R（2F）'],['4弦','5（4F）','♯5（5F）','♯5（5F）'],['3弦','R（4F）','R（4F）','R（4F）'],['2弦','3（4F）','3（4F）','3（4F）'],['1弦','5（2F）','♯5（3F）','×']])+
 p('Baugの構成音は<strong>B・D♯・F𝄪</strong>。F𝄪は鍵盤・普通の指板ではGと同じ高さです。4弦5Fですでに♯5が鳴っていれば、1弦3Fを省略しても3種類の音が残ります。2弦4Fを省略すると長3度のD♯が消えてしまいます。')+
 `<div class="voicing-lab" id="voicingLab"><h4>弾く弦を変えて、コードが成立するか試す</h4><div class="voicing-controls"><label>コードの基準形 <select data-voice-shape><option value="A">A型（5弦ルートB）</option><option value="E">E型（6弦ルートB）</option></select></label><label>コード種類 <select data-voice-quality>${qInfo.map(([k,n])=>`<option value="${k}" ${k==='aug'?'selected':''}>B${k||'（メジャー）'}：${n}</option>`).join('')}</select></label><label>ボイシング <select data-voice-preset></select></label><label>丸の表示 <select data-voice-display><option value="degree">度数</option><option value="note">構成音名（理論表記）</option></select></label></div><div data-voice-result class="voicing-result" aria-live="polite"></div><div class="voicing-legend"><span><i style="background:#ce4b4b"></i>R</span><span><i style="background:#378657"></i>3度・2度・4度</span><span><i style="background:#427ab9"></i>5度</span><span><i style="background:#b78d42"></i>コード外</span></div><div data-voice-board class="voicing-board"></div><div data-voice-strings class="voice-string-grid" role="group" aria-label="弦ごとのミュート切り替え"></div><p class="voicing-help">弦のボタンを押すとミュート／復帰します。音名を表示するときだけ、E♯・F𝄪などの理論上の音名になります。</p><div data-voice-details></div></div>`+
 h('3. 省略には2種類ある')+
 table(['種類','意味','例'],[['重複音の省略','同じ度数が複数弦にあるとき、一部を鳴らさない。構成音の種類は変わらない','Baugの1弦♯5をミュート'],['構成音自体の省略','特定の度数が全部なくなる。文脈によっては使えるが響きや機能が変わる','バンドでベースがRを弾くなら、ギターはR省略も可能']])+
 p('初心者は<strong>まず必要な構成音をすべて残し、重複だけ省く</strong>ことから始めましょう。一般のメジャーコードでは完全5度を省くこともありますが、長3度・短3度は長短を区別する音、dimやaugの変化した5度はコードの個性を示す音です。むやみに省略すると別のコードに聴こえます。')+
 h('4. どの形を選ぶのか')+
 table(['段階','フォーム選択の基準'],[['最初','覚えた形で正確に弾く'],['理論を学び始める','各弦のR・3・5を把握する'],['応用','必要な音を残し、無理のない形にする'],['実践','前後のコードと響き、音域、弾きやすさを比較する'],['さらに先','ベース・鍵盤との音域、ボイスリーディングまで意識する']])+
 p('押さえ方は音を揃えるだけでは決まりません。コードチェンジを楽にする、高音だけ鳴らす、前後の声部の移動を短くする、ほかの楽器と音域を分ける、といった理由でも選びます。これがボイシング（Voicing）とボイスリーディング（Voice Leading）の入口です。')+
 callout('参考フォームと実際に使う形は別','図のA型・E型で全構成音を変形させたフォームは、理論を比較するための候補です。指の届きやすさまで保証しません。Baugなら「× 2 5 4 4 ×」や高音3弦だけの「× × × 4 4 3」も試せます。響きと弾きやすさは実機で確かめましょう。')+
 p('関連：<a href="#lesson-6-3">CAGED</a> ／ <a href="#lesson-6-7">フォームの選び方</a> ／ <a href="#lesson-5-8">和音の省略</a> ／ <a href="#lesson-6-11">理解度チェック</a>'),
 tryText:'初期状態はBaug。まず1弦をミュートし、必要なR・3・♯5が残ることを確認します。次に2弦をミュートして、長3度が欠けることを確認します。',
 practice:['A型Bを鳴らす。4弦と1弦の完全5度を半音上げた形を指板図で確認する。','Baugの1弦をミュートして鳴らす。2弦をミュートした場合と聴き比べる。','×××443（高音3弦）と×2544×（低音寄り）を比べる。','E型のR・3・5の配置を探し、6-3のCAGEDとつなげる。']
};

d['6-11']={
 type:'concept',goal:'フォームの構成音・変形・重複音の省略を見て、理由まで答えられる。',
 intro:'コードの構成音を一つずつ暗記するより、必要な音が残っているかを判断する練習です。すぐに正解できなくても、度数とフレットから導き出せれば合格です。',
 theory:h('7問の確認ドリル')+
 `<div class="voicing-quiz" id="voicingQuiz"><div class="voicing-quiz-progress" data-quiz-number></div><p data-quiz-question></p><div data-quiz-options class="voice-quiz-options"></div><div data-quiz-feedback class="voice-quiz-feedback" aria-live="polite"></div><button type="button" data-quiz-next>次の問題 →</button></div>`+
 p('正解した理由を口に出して説明し、<a href="#lesson-6-10">フォーム変形の実験</a>で実際に同じ弦を変更・ミュートすると定着しやすくなります。'),
 tryText:'「なぜ」を言葉にしてから答えを選んでください。複数の形が同じコードになることも確認します。',
 practice:['Baugの1弦をミュートして構成音を答える。','Baugの2弦をミュートした場合、何が不足するか答える。','E型Bの3度がどの弦にあるか探す。','A型BとE型Bを比較し、同じR・3・5でも配置が違うことを確認する。']
};

// Add cross links without duplicating long explanations already in the curriculum.
for(const [id,section] of [
 ['5-6','コードの仕組みを理解してから演奏へ'],
 ['5-8','重複音と構成音そのものの省略'],
 ['6-2','音程の理屈から実際のフォームへ'],
 ['6-3','CAGEDの度数を使って変形する'],
 ['6-7','ボイシングとコードチェンジの応用']
]) if(d[id])d[id].theory+=h(section)+p('フォーム内のR・3・5を意識する練習は<a href="#lesson-6-10">コードフォームの変形・省略</a>で、暗記と理解の優先度は<a href="#lesson-6-9">学習の進め方</a>で確認できます。');

const TYPES={memory:{title:'要暗記',criterion:'よく使う形・音名・間隔を迷わず言える／弾ける'},motor:{title:'感覚で習得',criterion:'頭の中で毎回数えなくても指板や手で再現できる'},reason:{title:'理解優先',criterion:'必要になったら仕組みから自力で導ける'},later:{title:'後回し可',criterion:'存在を知り、必要になったとき調べられる'}};
const explicit={
 '1-2':'memory','1-4':'motor','2-2':'motor','2-4':'motor','2-5':'motor',
 '3-2':'memory','3-3':'motor','3-4':'memory','3-5':'memory','3-6':'motor','3-8':'motor',
 '4-1':'motor','4-2':'motor','4-3':'motor','4-4':'motor','4-5':'motor','4-6':'motor','4-7':'motor',
 '5-1':'memory','5-2':'memory','5-3':'motor','5-4':'memory','5-5':'reason','5-6':'reason','5-7':'reason','5-8':'reason','5-9':'reason','5-10':'reason',
 '6-1':'reason','6-2':'motor','6-3':'motor','6-4':'motor','6-5':'motor','6-6':'motor','6-7':'reason','6-8':'motor','6-9':'reason','6-10':'reason','6-11':'motor',
 '7-1':'reason','7-2':'reason','7-3':'reason','7-4':'reason','7-5':'later','7-6':'reason','7-7':'motor','7-8':'motor',
 '8-1':'later','8-2':'reason','8-3':'motor','8-4':'later','8-5':'later','8-6':'later','8-7':'reason','8-8':'later','8-9':'motor','8-10':'later'
};
window.LearningPriority=Object.freeze({TYPES,explicit,view(id,d){const typ=TYPES[explicit[id]||(+id.split('-')[0]<=3?'motor':'reason')];return `<div class="learn-priority"><strong>${typ.title}</strong><span>達成の目安：${d.goal||typ.criterion}</span><small>学習方針：${typ.criterion}</small></div>`;}});

// Interactive shape lab: sound pitch is evaluated independently of spelling.
const baseA=[2,4,4,4,2,-1],baseE=[7,7,8,9,9,7];
const mod=M.mod,pc=(s,f)=>mod(L.midi(s,f)), escaped=s=>String(s).replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]));
function qForm(shape,q){const base=(shape==='A'?baseA:baseE);return base.map((f,s)=>{if(f<0)return -1;const role=mod(pc(s,f)-M.pc('B'));const shift=role===4?(q==='m'||q==='dim'?-1:q==='sus4'?1:q==='sus2'?-2:0):role===7?(q==='aug'?1:q==='dim'?-1:0):0;return f+shift;});}
function prepareForm(shape,q,preset){let a=qForm(shape,q);if(preset==='omit1')a[0]=-1;else if(preset==='omit2')a[1]=-1;else if(preset==='high3'){for(let i=3;i<6;i++)a[i]=-1} else if(preset==='mixed'&&q==='aug'){a[0]=(shape==='A'?baseA:baseE)[0]};return a}
function verify(a,q){const wanted=M.chord('B',q),byPc=Object.fromEntries(wanted.map(t=>[t.pc,t]));const sounded=a.flatMap((f,s)=>f<0?[]:[{s,f,pc:pc(s,f)}]);const present=new Map;for(const t of sounded)present.set(t.pc,(present.get(t.pc)||0)+1);
 const missing=wanted.filter(t=>!present.has(t.pc)),extra=[...present.keys()].filter(x=>!(x in byPc)),duplicate=wanted.filter(t=>(present.get(t.pc)||0)>1);
 return {wanted,byPc,sounded,missing,extra,duplicate,complete:!missing.length&&!extra.length};}
function renderLab(){const root=document.getElementById('voicingLab');if(!root)return;const get=q=>root.querySelector(q),shape=get('[data-voice-shape]').value,q=get('[data-voice-quality]').value,display=get('[data-voice-display]').value,sel=get('[data-voice-preset]');let preset=sel.value||'full';if(q!=='aug'&&preset==='mixed'){preset='full';sel.value='full'}
 const a=root._active||prepareForm(shape,q,preset),v=verify(a,q),rootName='B'+(q||'（メジャー）'),selected=[];const roles=Object.fromEntries(v.wanted.map(t=>[t.pc,M.chordDegreeLabel(t.degree,t.semitones)]));
 let result=v.complete?'必要な構成音がすべて揃っています。':'構成音を確認してください。';if(v.missing.length)result+=' 不足：'+v.missing.map(t=>t.name).join('・')+'。';if(v.extra.length)result+=' コード外の音：'+v.extra.map(n=>M.PLAIN[n]).join('・')+'。';if(v.complete&&v.duplicate.length)result+=' 重複：'+v.duplicate.map(t=>t.name).join('・')+'（一部省略可能）。';
 get('[data-voice-result]').innerHTML=`<strong>${rootName}：${v.wanted.map(t=>t.name).join('・')}</strong><span class="voice-status ${v.complete?'ok':'warn'}">${v.complete?'構成音は成立':'要確認'}</span><p>${result}</p>`;
 const fList=a.filter(f=>f>=0),lo=Math.max(0,Math.min(...fList)-1),hi=Math.min(15,Math.max(...fList)+2),w=64+(hi-lo+1)*44,y=s=>38+s*29,x=f=>60+(f-lo+.5)*44;
 let svg=`<div class="voice-scroll"><svg viewBox="0 0 ${w} 202" role="img" aria-label="${rootName}の6弦のフォーム。上から1弦。各弦の位置と度数を表示">`;
 for(let f=lo;f<=hi;f++){svg+=`<text x="${x(f)}" y="15" text-anchor="middle" fill="#60736c" font-size="11">${f}F</text><line x1="${x(f)+22}" y1="24" x2="${x(f)+22}" y2="186" stroke="#b0c5bb"/>`}
 for(let s=0;s<6;s++){const f=a[s];svg+=`<text x="5" y="${y(s)+3}" font-size="11" fill="#60736c">${s+1}弦</text><line x1="60" y1="${y(s)}" x2="${w-10}" y2="${y(s)}" stroke="#9aaea6" stroke-width="${1+s*.2}"/>`;
  if(f<0){svg+=`<text x="42" y="${y(s)+4}" text-anchor="middle" fill="#b66" font-size="12">×</text>`;continue}
  const n=pc(s,f),role=roles[n]||'追加音',color=role==='R'?'#ce4b4b':role==='3'||role==='♭3'||role==='2'||role==='4'?'#378657':['5','♭5','♯5'].includes(role)?'#427ab9':'#b78d42';const name=v.byPc[n]?.name||M.PLAIN[n],label=display==='degree'?role:name;
  svg+=`<circle cx="${x(f)}" cy="${y(s)}" r="14" fill="${color}"/><text x="${x(f)}" y="${y(s)+4}" text-anchor="middle" font-size="${label.length>2?9:12}" font-weight="600" fill="white">${escaped(label)}</text>`;
 }
 svg+='</svg></div>';get('[data-voice-board]').innerHTML=svg;
 let rows='';for(let s=5;s>=0;s--){const f=a[s],normal=qForm(shape,q)[s],n=f>=0?pc(s,f):null,info=n===null?'×（ミュート）':`${f}F：${v.byPc[n]?.name||M.PLAIN[n]} / ${roles[n]||'コード外'}`;rows+=`<button type="button" data-voice-string="${s}" ${normal<0?'disabled':''} aria-pressed="${f>=0}">${s+1}弦 <strong>${info}</strong></button>`}get('[data-voice-strings]').innerHTML=rows;
 const counts=v.wanted.map(t=>`${M.chordDegreeLabel(t.degree,t.semitones)} ${t.name}：${v.sounded.filter(x=>x.pc===t.pc).length}音`);
 get('[data-voice-details]').innerHTML=`<div class="voice-tally"><strong>残っている構成音の数</strong><p>${counts.join(' ／ ')}</p><small>重複した同じ度数はオクターブ違いでも1種類として数えます。音の高さや並び方（ボイシング）は変わります。</small></div>`;
}
function bindLab(){const root=document.getElementById('voicingLab');if(!root)return;const get=q=>root.querySelector(q),shape=get('[data-voice-shape]'),q=get('[data-voice-quality]'),preset=get('[data-voice-preset]'),disp=get('[data-voice-display]');
 function setPresets(initial){const arr=[['full','全構成音を鳴らす'],['omit1','1弦を省略'],['omit2','2弦を省略'],['high3','高音3弦だけ']];if(q.value==='aug')arr.push(['mixed','1弦だけ元の5度のまま（混在例）']);preset.innerHTML=arr.map(([a,b])=>`<option value="${a}">${b}</option>`).join('');preset.value=initial}
 function redraw(){root._active=prepareForm(shape.value,q.value,preset.value);renderLab()}
 shape.onchange=()=>{setPresets('full');redraw()};q.onchange=()=>{setPresets('full');redraw()};preset.onchange=redraw;disp.onchange=renderLab;
 get('[data-voice-strings]').onclick=e=>{const btn=e.target.closest('[data-voice-string]');if(!btn||btn.disabled)return;const s=+btn.dataset.voiceString;root._active[s]=root._active[s]<0?qForm(shape.value,q.value)[s]:-1;renderLab()};setPresets('full');q.value='aug';setPresets('full');redraw();}

const questions=[
 {q:'Baugを理論上の音名で正しく表すと？',a:['B・D♯・F𝄪','B・E♭・G','B・D♯・F♯'],correct:0,why:'長3度の文字はD、増5度の文字はFです。F𝄪は通常の指板ではGと同じ高さですが、Bからの5度なのでF𝄪と書きます。'},
 {q:'B（A型）の4弦4Fと1弦2Fはどちらも何度？',a:['ルート','完全5度','長3度'],correct:1,why:'どちらもF♯で、Bから7半音上の完全5度。5度が2か所あるため、augでは両方上げるか、どちらかをミュートします。'},
 {q:'Baugの1弦3FをミュートしてもBaugのままでよいのは？',a:['4弦5Fに増5度が残るから','完全5度は不要だから','ベースがBを弾くから'],correct:0,why:'B・D♯・F𝄪が残り、構成音がすべて揃っています。これは重複音の省略です。'},
 {q:'Baug（× 2 5 4 4 3）の2弦4Fだけをミュートすると？',a:['ルートがなくなる','長3度がなくなる','増5度がなくなる'],correct:1,why:'2弦4FのD♯だけが長3度です。ここを消すとBとF𝄪だけになり、長3度が完全に欠けます。'},
 {q:'Baugに変えたのに1弦をBメジャーの2Fのまま鳴らすと？',a:['完全5度が追加で混ざる','増5度が全部消える','メジャーセブンスになる'],correct:0,why:'1弦2FはF♯（完全5度）、4弦5FはF𝄪（増5度）。通常のBaugの三和音以外の音が混在します。'},
 {q:'3弦のルートから2弦へ完全5度を探す場合は？',a:['同じフレット','＋2フレット','＋3フレット'],correct:2,why:'標準チューニングの3→2弦だけ4半音差。完全5度は7半音なので3フレット足します。'},
 {q:'E型やA型で最も優先して覚える目印は？',a:['全音名の異名同音','6弦／5弦のルート音とR・3・5の配置','全ての増減コードの音名'],correct:1,why:'頻出のルートと度数の配置を覚えると、コードを平行移動したり3度・5度を変形したりできます。'}
];
function bindQuiz(){const root=document.getElementById('voicingQuiz');if(!root)return;const get=q=>root.querySelector(q);let i=0,selected=-1,score=0;
 function draw(){const a=questions[i];get('[data-quiz-number]').textContent=`${i+1} / ${questions.length} 問　正解 ${score} 問`;get('[data-quiz-question]').innerHTML=`<strong>${a.q}</strong>`;get('[data-quiz-options]').innerHTML=a.a.map((t,j)=>`<button type="button" data-vq="${j}">${t}</button>`).join('');get('[data-quiz-feedback]').textContent='選択して理由を確認してください。';get('[data-quiz-feedback]').className='voice-quiz-feedback';get('[data-quiz-next]').textContent=i===questions.length-1?'もう一度 →':'次の問題 →';selected=-1;}
 get('[data-quiz-options]').onclick=e=>{const b=e.target.closest('[data-vq]');if(!b||selected>=0)return;selected=+b.dataset.vq;const a=questions[i],correct=selected===a.correct;if(correct)score++;get('[data-quiz-feedback]').className='voice-quiz-feedback '+(correct?'right':'wrong');get('[data-quiz-feedback]').textContent=(correct?'正解！ ':'正解は「'+a.a[a.correct]+'」。 ')+a.why;get('[data-quiz-options]').querySelectorAll('button').forEach((b,j)=>{b.disabled=true;if(j===a.correct)b.classList.add('correct')});get('[data-quiz-number]').textContent=`${i+1} / ${questions.length} 問　正解 ${score} 問`};
 get('[data-quiz-next]').onclick=()=>{i++;if(i>=questions.length){i=0;score=0}draw()};draw();}
window.VoicingLogic=Object.freeze({qForm,prepareForm,verify});
window.bindApplicationLessons=()=>{bindLab();bindQuiz()};
})();
