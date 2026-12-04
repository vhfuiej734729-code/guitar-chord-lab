/* Guitar Chord Lab Ver.6.7. Original music-learning diagrams and generated audio. */
(()=>{'use strict';
const d=window.lessonData,course=window.courseData;
if(!d||!course)return;
const h=s=>`<h3 class="teach-heading">${s}</h3>`;
const p=s=>`<p>${s}</p>`;
const tip=(title,body)=>`<aside class="teach-fact"><strong>${title}</strong><p>${body}</p></aside>`;
const tab=(head,rows)=>`<div class="table-wrap"><table class="learn-table"><thead><tr>${head.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const link=(id,label)=>`<a href="#lesson-${id}">${label}</a>`;
const roles=[['🎤','ボーカル','メロディー・言葉・感情'],['🎸','リードギター','メロディー・ソロ・装飾'],['🎸','リズムギター','コード・拍・音色'],['🎹','キーボード','和音・メロディー・空間'],['🎼','ベース','低音の支え・次の音への動き'],['🥁','ドラム','拍・グルーヴ・推進力']];
const bandMap=`<div class="band-roles" role="img" aria-label="ボーカル・ギター・鍵盤・ベース・ドラムが一つの楽曲を作る。役割は曲によって変わる">${roles.map(([icon,title,sub])=>`<div class="band-role"><span>${icon}</span><b>${title}</b><small>${sub}</small></div>`).join('')}</div><div class="band-join"><span>メロディー</span><span>和音</span><span>低音</span><span>リズム</span><strong>一つの楽曲へ合流</strong></div>`;
const building=`<div class="band-building" role="img" aria-label="ベースを土台に、ギターと鍵盤が和音を作り、歌とリードギターが上に重なる建物の例え"><div class="band-roof">🎤 歌・リードギター（目立つ表現）</div><div class="band-floor">🎸 ギター　＋　🎹 キーボード（音の配置）</div><div class="band-foundation">🎼 ベース（低音の土台）</div><div class="band-ground">🥁 ドラム（拍・グルーヴ）</div></div>`;
const scaleStart=`<div class="band-key-flow" role="img" aria-label="繰り返しが音楽的な帰る場所を作り、転調で期待が変わる"><span>① 基準を感じる</span><b>→</b><span>② 繰り返して予想する</span><b>→</b><span>③ 転調で予想が変わる</span><b>→</b><span>④ 驚き・解放感</span></div>`;
const landings=`<div class="band-landing-diagram" role="img" aria-label="普通の高音は元の床へ戻り、転調では新しい高い床が帰る場所になる"><div><b>高い音を弾く</b><svg viewBox="0 0 300 136"><path d="M12 107 H288" stroke="#aac7b4" stroke-width="7"/><path d="M36 101 Q96 -15 155 101" fill="none" stroke="#ca8d46" stroke-width="4"/><path d="M155 101 Q211 24 266 101" fill="none" stroke="#ca8d46" stroke-width="4"/><text x="150" y="128" text-anchor="middle" fill="#416657" font-size="12">同じ床へ着地＝基準はそのまま</text></svg></div><div><b>上への転調</b><svg viewBox="0 0 300 136"><path d="M10 110 H132 V81 H288" fill="none" stroke="#aac7b4" stroke-width="7"/><path d="M40 103 Q87 15 132 75 Q178 1 246 75" stroke="#ca8d46" stroke-width="4" fill="none"/><text x="150" y="128" text-anchor="middle" fill="#416657" font-size="12">高い床が新しい帰着点</text></svg></div></div>`;
const keyProg=`<div class="band-key-compare" id="bandKeyCompare"><h4>実験：同じ進行の「主人公」を変える</h4><div class="band-buttonline"><button type="button" data-key-home="C" aria-pressed="true">中心をCと見る</button><button type="button" data-key-home="Am" aria-pressed="false">中心をAと見る</button></div><div data-key-roman class="band-roman" aria-live="polite"></div><p>コードはC→G→Am→Fのまま。メロディーの着地点、コードの長さ、ベース、終わり方などで「どこが帰る場所か」は変わります。<strong>ボタンだけで実際の曲のキーが決まるわけではありません。</strong></p></div>`;
const modDemo=`<div class="band-module" id="keyModDemo"><h4>実験：高い音と、キーが半音上がることの違い</h4><div class="band-key-timeline"><span>C：1番サビ</span><span>C：2番サビ</span><span>C：3番サビ</span><strong>D♭：ラスサビ</strong></div><div class="band-buttonline"><button type="button" data-mod-play="high">▶ 高い1音（キーはCのまま）</button><button type="button" data-mod-play="up">▶ サビ全体を半音上げる</button><button type="button" data-mod-stop>■ 停止</button></div><p data-mod-status aria-live="polite">元のフレーズ C–D–E–G–C。転調後 D♭–E♭–F–A♭–D♭。和音・着地点も一緒に動かすと、新しい場所が中心になります。</p></div>`;
d['7-2'].goal='キーは曲の「帰る場所」であり、同じコードでも解釈が変わり得ること、転調と単なる高音の違いを聴いて理解する。';
d['7-2'].theory+=
 h('キーは人によって違って聞こえる？')+
 p('「戻ると落ち着く音」は聞き手の経験や前後の音楽によって感じ方が分かれることがあります。しかし、キーは単なる好みではなく、<strong>着地する旋律、長く鳴る和音、ベース、繰り返し、緊張が解ける場所</strong>といった手がかりを総合して判断します。調性が曖昧な曲もあり、無理に一つに決めない方がよい場合もあります。')+
 keyProg+
 tab(['どこを見る？','判断の手がかり'],[['メロディー','長く伸ばす音や句末で落ち着く音'],['和音と時間','よく戻るコード・長く続くコード'],['ベース','低音がどこへ向かい、何を強調するか'],['曲の区切り','緊張がほどけるように感じる部分']])+
 h('キーがあるから「予想」と「意外性」が生まれる')+
 p('繰り返すほど、耳には音楽の帰る場所や次の展開への期待ができます。だから変化が際立ちます。「安定を知っているから不安定を感じる」「帰る場所があるから、そこから離れる体験が生まれる」と捉えてください。')+scaleStart+
 h('ラスサビで転調すると印象が変わるのはなぜ？')+
 p('例として、同じサビをCメジャーで3回聴き、ラスサビだけD♭メジャーへ上げるとします。メロディーとコードの相対関係は同じでも、<strong>新しい主音と和音の高さが半音上</strong>になります。これまでのサビを知っている安心感と、予想しなかった高さが重なり、印象が強くなることがあります。')+
 landings+modDemo+
 tip('単なる高音と転調は違う','Cメジャーのまま高いGを弾いても、普通はキーCのままです。転調では曲や一部分の中心がD♭などへ移り、和音や解決の仕方も変化します。転調は下方向や遠いキーへもでき、必ずしも盛り上げが目的ではありません。')+
 p(`バンドのベースがキーの感じ方を支える理由は、次の${link('7-9','「バンド全体で考える音楽理論」')}で実験できます。`);
d['7-2'].practice=[...d['7-2'].practice||[], 'C→G→Am→Fを弾いて、Cを終点にする場合とAmを終点にする場合の落ち着き方を聴く。','ラスサビを半音上げる実験を聴き、単に高い音を一つ入れる場合と比較する。'];

// New Part 5 lesson (displayed as number 7-9 in the app's established numbering)
if(!course[6][2].includes('バンド全体で考える音楽理論'))course[6][2].push('バンド全体で考える音楽理論');
const bassLab=`<div class="band-module" id="bandBassLab"><h4>実験：ギターCを固定して、ベース音だけ変える</h4><p>ギターは毎回 <b>C・E・G</b> を鳴らします。低い音を選ぶと、全体の和音がどう変わるでしょうか。</p><div class="band-buttonline" role="group" aria-label="ベース音"><button type="button" data-bass-root="C" aria-pressed="true">ベース C</button><button type="button" data-bass-root="E" aria-pressed="false">ベース E</button><button type="button" data-bass-root="G" aria-pressed="false">ベース G</button><button type="button" data-bass-root="A" aria-pressed="false">ベース A</button></div><div class="band-bass-result" data-bass-result aria-live="polite"></div><div class="band-board-title">音の高さと担当：緑＝ギター、橙＝ベース、重なる場合は二重の囲み</div><div data-bass-keyboard class="band-keyboard"></div><div class="band-buttonline"><button type="button" data-bass-audition="guitar">▶ ギターのみ</button><button type="button" data-bass-audition="bass">▶ ベースのみ</button><button type="button" data-bass-audition="both">▶ ギター＋ベース</button><button type="button" data-bass-audition="compare">▶ C→Aを連続比較</button><button type="button" data-bass-stop>■ 停止</button></div><p class="band-audio-status" data-bass-status aria-live="polite">低音も聴き取りやすいよう、ベースは中低音域を使った合成音です。実物のベース音源ではありません。</p><small>※C/Aは「Cの和音の上にAを置く」という記述。全体の音A・C・E・GはAm7として解釈できます。実際のコード名は文脈でも変わります。</small></div>`;
const instrumentLab=`<div class="band-module" id="bandOrchestra"><h4>実験：楽器ごとに音を分担する</h4><div class="band-buttonline" role="group" aria-label="バンドのコード例"><button type="button" data-orchestra-mode="C" aria-pressed="true">Cを分担</button><button type="button" data-orchestra-mode="Am7" aria-pressed="false">Am7を分担</button></div><div data-orchestra-instruments class="band-instruments"></div><div data-orchestra-result class="band-bass-result" aria-live="polite"></div><div class="band-buttonline"><button type="button" data-orchestra-play>▶ 残した楽器を鳴らす</button><button type="button" data-orchestra-stop>■ 停止</button></div><small>楽器のチェックを外すと構成音がどこまで残るか確認できます。音を一つずつ担当する考え方の模型です。</small></div>`;
const bassLineLab=`<div class="band-module" id="bandLineLab"><h4>実験：ルート音だけ／次のコードへ向かうベース</h4><div class="band-line-notation"><div><b>ルートだけ</b><span>C C C C ｜ F F F F</span></div><div><b>次へ向かう</b><span>C C D E ｜ F F F F</span></div></div><div class="band-buttonline"><button type="button" data-bassline="root">▶ ルートだけ</button><button type="button" data-bassline="walk">▶ DとEを経由</button><button type="button" data-bassline-stop>■ 停止</button></div><p data-bassline-status aria-live="polite">どちらもC→Fの進行です。後者はD・Eを使ってFへ向かう流れを作ります。</p></div>`;
const bandQuiz=`<details class="band-quiz" open><summary>理解度チェック：音をどのように分担する？</summary><div class="band-quiz-grid">${[
 ['ギター E・G ＋ ベース C','C（C・E・G）'],
 ['ギター C・E・G ＋ ベース A','Am7（A・C・E・G）として解釈可能'],
 ['ギター C・E・G ＋ ベース E','C/E：最低音Eの第1転回形'],
 ['ベース Cだけ ＋ ギター Eだけ','Cの完全な三和音ではない（Gがない）'],
 ['Cコードでベース Dを一瞬通る','経過音として自然に使えることがある'],
 ['キーCの曲の途中でGコード','コードのルートはG。曲全体の主音Cは変わらない']
 ].map(([q,a],i)=>`<details><summary>問${i+1}：${q}</summary><p><b>答え：</b>${a}</p></details>`).join('')}</div></details>`;
d['7-9']={type:'concept',goal:'ベース音・ギター・鍵盤を分担するとバンド全体の和音が変わることを、音と図で説明できる。',intro:'ギターがコードの全構成音を一人で鳴らさなくても、ベースや鍵盤と合わせて和音を作れます。ベース音は単なる「低いルート」だけではなく、曲の進行や和音の解釈にも関わります。',theory:
 h('1. バンドでは一つの音楽を分担している')+bandMap+
 p('ボーカル、リードギター、リズムギター、鍵盤、ベース、ドラムにはよくある役割がありますが、役割は固定ではありません。ベースは和音の低音とドラムのリズムをつなぐ重要な存在です。')+
 h('2. 3種類の「中心」を混同しない')+
 tab(['用語','何の中心？','C→G→Am→F（キーC）'],[['キーの主音','曲やその部分の帰る場所','C（進行中も同じ）'],['コードのルート','その瞬間の和音の基準','C→G→A→F'],['ベース音','実際に鳴る最低音','よくC→G→A→Fだが別の音も可']])+
 p('ベースがC→G→A→Fと移動しても、曲全体が毎回転調するわけではありません。')+
 h('3. ベースだけ変えると全体の和音は？')+
 bassLab+
 h('4. 分数コードと転回形')+
 tab(['表記','低い音','全体の構成音'],[['C','C','C・E・G'],['C/E','E','E・G・C（第1転回形）'],['C/G','G','G・C・E（第2転回形）'],['C/A → Am7','A','A・C・E・G（文脈で解釈）']])+
 p('スラッシュ前は上に乗る和音、後はベース音です。最低音が和音の構成音なら転回形として説明できますが、<strong>すべての分数コードが転回形とは限りません。</strong>')+
 h('5. 音を分けてもコードは成立する')+
 instrumentLab+
 p('例えばCなら、ギターがE・G、ベースがCを担当すれば全体でC・E・Gが揃います。Am7ならベースA、ギターC・E、鍵盤Gを担当して全体でA・C・E・Gが揃います。「ギターが根音を省く」と「ギター内の重複音を省く」は違います。')+
 tip('省略は必ずしも簡略化だけが目的ではない','他の楽器と低音が重ならないようにする、コードチェンジを滑らかにする、高音を活かす、音の密度を調節するなどの理由があります。ただしベースがいるから必ずルートを省略するわけではありません。')+
 h('6. ベースはルートだけではない')+bassLineLab+
 p('ルート・3度・5度・オクターブのほか、スケール音、経過音、次の和音へ向かうアプローチ音も使えます。バスドラムとリズムを合わせると、音程と拍の両方からグルーヴを作れます。')+
 h('7. ベースも「帰る場所」を支える')+
 tab(['Cメジャーを感じやすい流れ','Aマイナーを感じやすい流れ'],[['C→F→G→C','Am→Dm→Em→Am'],['低音 C→F→G→C','低音 A→D→E→A']])+
 p('同じC・D・E・F・G・A・Bの7音を主に使っていても、どこへ向かい何で落ち着くかが違います。ベースだけでキーを確定するのではなく、メロディー・和音・リズムと合わせて考えます。なおAマイナーではEmをE7に変え、G♯を使ってAへの解決を強めることもあります。')+
 h('8. 例え：同じ構造でも土台で印象が変わる')+building+
 p('ベースを建物の土台、ギター・鍵盤を構造、歌やソロを見た目として考えると、土台の変化が全体の印象に影響することが想像できます。ただしベースのリズム面の仕事を完全に表す比喩ではありません。')+
 h('9. 練習問題と次のステップ')+bandQuiz+
 p(`関連：${link('7-1','7-1 スケール')} ／ ${link('7-2','7-2 キー・転調')} ／ ${link('6-10','6-10 フォーム変形と省略')} ／ ${link('3-9','3-9 転回形')} ／ <a href="session.html">セッション練習</a>。次は「ボイシング」「ボイスリーディング」「バンドアレンジ」へつなげられます。`)+
 tip('どこまで覚える？','「C/Eは低い音がE」「コードのルートとキーの主音は別」を覚え、楽器分担の理由を説明できれば十分です。ベースの自然な動きやキーの感じ方は、演奏と耳で少しずつ身につけましょう。'),
 tryText:'① ベースをC→E→G→Aと切り替える → ② ギター・ベース・鍵盤の担当音を外す → ③ ベースラインを聴き比べる。',
 practice:['ベースC・ギターE/GでCコードが成立することを確認する。','同じギターC・E・GにAのベースを足したAm7を聴く。','CからFへ向かうベースをルートだけの場合と経過音を入れる場合で比べる。','好きな曲でベースがどこから来てどこへ向かい、どこで落ち着くか意識して聴く。']};

const pc=n=>(n%12+12)%12,notes={C:48,E:52,G:55,A:57},keys={C:{name:'C',whole:['C','E','G'],bass:'C',notes:['C','E','G'],description:'根音位置。最低音C、構成音はC・E・G。'},E:{name:'C/E',whole:['C','E','G'],bass:'E',notes:['C','E','G'],description:'第1転回形。最低音だけEに変化。'},G:{name:'C/G',whole:['C','E','G'],bass:'G',notes:['C','E','G'],description:'第2転回形。最低音だけGに変化。'},A:{name:'Am7（C/A）',whole:['A','C','E','G'],bass:'A',notes:['A','C','E','G'],description:'A・C・E・Gが揃うのでAm7としても解釈できる。'}};
function keyboard(bass){const white=[0,2,4,5,7,9,11],all=Array.from({length:25},(_,i)=>48+i),whites=all.filter(n=>white.includes(pc(n)));let svg=`<svg viewBox="0 0 ${whites.length*31} 139" role="img" aria-label="ベース${bass}とギターのC E Gの鍵盤の位置：低いベースとギターの高さを分けて表示">`;
 const l={48:'C3',52:'E3',55:'G3',57:'A3',60:'C4',64:'E4',67:'G4'},bn=notes[bass],guit=[60,64,67];
 whites.forEach((n,i)=>{const guitar=guit.includes(n),bassHit=n===bn;svg+=`<rect x="${i*31+.5}" y="1" width="30" height="113" rx="2" fill="${guitar?'#cce6d6':bassHit?'#f7dca7':'#fff'}" stroke="${bassHit?'#bf7528':'#a1b4a9'}" stroke-width="${bassHit?2:1}"/>`;if(guitar||bassHit)svg+=`<text x="${i*31+15}" y="102" text-anchor="middle" fill="#265743" font-size="11" font-weight="700">${l[n]}</text>`;});
 all.filter(n=>!white.includes(pc(n))).forEach(n=>{const prior=whites.indexOf(n-1);if(prior<0)return;svg+=`<rect x="${(prior+1)*31-10}" y="1" width="19" height="65" rx="2" fill="#2e4440" stroke="#16312c"/>`;});
 svg+=`<text x="6" y="134" fill="#526e5b" font-size="11">低音 C3〜 ／ ギター C4・E4・G4（1オクターブ上）</text></svg>`;return svg;}
function bindBandLessons(){let active=[];const audio=new window.GuitarAudioLab(),schedule=(fn,ms)=>audio.later(fn,ms);
 function stop(){audio.stop();}
 window.stopBandLessons=stop;
 const mod=document.getElementById('keyModDemo'),compare=document.getElementById('bandKeyCompare');
 if(compare){const roles={C:['Ⅰ','Ⅴ','Ⅵm','Ⅳ'],Am:['♭Ⅲ','♭Ⅶ','Ⅰm','♭Ⅵ']};const render=v=>{compare.querySelector('[data-key-roman]').innerHTML=['C','G','Am','F'].map((n,i)=>`<span><b>${n}</b><small>${roles[v][i]}</small></span>`).join('');compare.querySelectorAll('[data-key-home]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.keyHome===v)));};compare.querySelectorAll('[data-key-home]').forEach(b=>b.onclick=()=>render(b.dataset.keyHome));render('C');}
 if(mod){let live=false;const status=mod.querySelector('[data-mod-status]');mod.querySelectorAll('[data-mod-play]').forEach(b=>b.onclick=()=>{stop();if(!audio.ready()){status.textContent='Web Audio非対応のブラウザです。';return;}
  const mode=b.dataset.modPlay,base=[60,62,64,67,72],sequence=mode==='high'?[60,62,64,79,72]:[61,63,65,68,73];status.textContent=mode==='high'?'Cのコードを保ち、メロディーの1音だけ高くする例。キーはC。':'同じサビの音程パターンを保って、和音もD♭メジャーに移す例。';
  const rounds=mode==='high'?[[60,64,67],[61,65,68]]:[[60,64,67],[61,65,68]];
  schedule(()=>{audio.chord([60,64,67],.42,.8);base.forEach((n,i)=>schedule(()=>audio.note(n,'lead',.19,1.05),180+i*300));},0);
  schedule(()=>{audio.chord(mode==='high'?[60,64,67]:[61,65,68],.45,.8);sequence.forEach((n,i)=>schedule(()=>audio.note(n,'lead',.20,1.05),180+i*300));},2100);
  schedule(()=>status.textContent+=' 再生終了。',4200);
 });mod.querySelector('[data-mod-stop]').onclick=()=>{stop();status.textContent='停止しました。'};}
 const lab=document.getElementById('bandBassLab');if(lab){let bass='C';const result=lab.querySelector('[data-bass-result]'),status=lab.querySelector('[data-bass-status]');
 const draw=()=>{const state=keys[bass];result.innerHTML=`<strong>${state.name}</strong><span>ギター：C・E・G　＋　ベース：${bass}</span><small>バンド全体：${state.notes.join('・')}　／　${state.description}</small>`;lab.querySelector('[data-bass-keyboard]').innerHTML=keyboard(bass);lab.querySelectorAll('[data-bass-root]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.bassRoot===bass)));};
 lab.querySelectorAll('[data-bass-root]').forEach(b=>b.onclick=()=>{stop();bass=b.dataset.bassRoot;draw()});
 function sample(note,method){if(method!=='bass')audio.chord([60,64,67],.65,.90);if(method!=='guitar')audio.note(notes[note],'bass',.70,.92);}
 lab.querySelectorAll('[data-bass-audition]').forEach(b=>b.onclick=()=>{stop();if(!audio.ready()){status.textContent='このブラウザではWeb Audioを利用できません。';return;}const mode=b.dataset.bassAudition;if(mode==='compare'){
 status.textContent='Cのベース→Aのベースを、同じギターの音と交互に再生します。';sample('C','both');schedule(()=>sample('A','both'),1100);
 }else{sample(bass,mode);status.textContent=`${bass}のベースとギターC・E・G：${mode==='both'?'同時':mode==='bass'?'ベースのみ':'ギターのみ'}を再生中`;}});
 lab.querySelector('[data-bass-stop]').onclick=()=>{stop();status.textContent='停止しました。'};draw();}
 const orchestra=document.getElementById('bandOrchestra');if(orchestra){let mode='C',enabled={bass:true,guitar:true,keys:true};const data={C:{bass:[48],guitar:[64,67],keys:[],expected:[0,4,7],label:'C（1・3・5）'},Am7:{bass:[57],guitar:[60,64],keys:[67],expected:[9,0,4,7],label:'Am7（1・♭3・5・♭7）'}};
 function draw(){const selected=data[mode],on=Object.entries(enabled).flatMap(([role,yes])=>yes?selected[role]:[]),missing=selected.expected.filter(x=>!on.some(n=>pc(n)===x)),label=mode==='C'?{0:'C（ルート）',4:'E（3度）',7:'G（5度）'}:{9:'A（ルート）',0:'C（♭3）',4:'E（5度）',7:'G（♭7）'};
 orchestra.querySelector('[data-orchestra-instruments]').innerHTML=[['bass','🎼 ベース'],['guitar','🎸 ギター'],['keys','🎹 鍵盤']].map(([key,title])=>`<label><input type="checkbox" data-inst="${key}" ${enabled[key]?'checked':''}><strong>${title}</strong><span>${selected[key].length?selected[key].map(n=>({48:'C3',57:'A3',60:'C4',64:'E4',67:'G4'})[n]).join('・'):'休み'}</span></label>`).join('');
 orchestra.querySelector('[data-orchestra-result]').innerHTML=`<strong>${selected.label}</strong><small>現在鳴る音：${on.length?on.map(n=>({48:'C',57:'A',60:'C',64:'E',67:'G'})[n]).join('・'):'なし'}</small><small>${missing.length?'足りない音：'+missing.map(x=>label[x]).join('・'):'必要な構成音は揃っています。'}</small>`;
 orchestra.querySelectorAll('[data-orchestra-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.orchestraMode===mode)));
 }
 orchestra.querySelectorAll('[data-orchestra-mode]').forEach(b=>b.onclick=()=>{stop();mode=b.dataset.orchestraMode;enabled={bass:true,guitar:true,keys:true};draw()});orchestra.addEventListener('change',e=>{if(e.target.matches('[data-inst]')){stop();enabled[e.target.dataset.inst]=e.target.checked;draw()}});orchestra.querySelector('[data-orchestra-play]').onclick=()=>{stop();if(!audio.ready())return;const a=data[mode];Object.entries(enabled).forEach(([k,on])=>{if(on){a[k].forEach(n=>audio.note(n,k==='bass'?'bass':'chord',.8,1));}})};orchestra.querySelector('[data-orchestra-stop]').onclick=stop;draw();}
 const line=document.getElementById('bandLineLab');if(line){const status=line.querySelector('[data-bassline-status]');line.querySelectorAll('[data-bassline]').forEach(b=>b.onclick=()=>{stop();if(!audio.ready())return;const walk=b.dataset.bassline==='walk',notes=walk?[48,48,50,52,53,53,53,53]:[48,48,48,48,53,53,53,53];status.textContent=walk?'C・C・D・E → Fの経過音あり。':'C・C・C・C → Fのルートだけ。';notes.forEach((n,i)=>schedule(()=>{if(i===0)audio.chord([60,64,67],.34,.72);if(i===4)audio.chord([65,69,72],.34,.72);audio.bass(n,.26,.9);},i*330));});line.querySelector('[data-bassline-stop]').onclick=()=>{stop();status.textContent='停止しました。'};}
}
window.bindBandLessons=bindBandLessons;
window.BandLessons={keys,roles};
})();
