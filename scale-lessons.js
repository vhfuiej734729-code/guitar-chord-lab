/* Guitar Chord Lab 6.7.1. Original instructional graphics and WebAudio sounds.
   No external media, framework, or third-party assets. */
(()=>{
'use strict';
const d=window.lessonData;
const MOD=n=>(n%12+12)%12;
const scales={
 'C-major':{title:'Cメジャー',root:'C',rootMidi:60,notes:['C','D','E','F','G','A','B','C'],semitones:[0,2,4,5,7,9,11,12],degrees:['1','2','3','4','5','6','7','8'],pattern:['全','全','半','全','全','全','半'],chord:[48,52,55]},
 'A-minor':{title:'Aナチュラルマイナー',root:'A',rootMidi:57,notes:['A','B','C','D','E','F','G','A'],semitones:[0,2,3,5,7,8,10,12],degrees:['1','2','♭3','4','5','♭6','♭7','8'],pattern:['全','半','全','全','半','全','全'],chord:[45,48,52]},
 'C-minor':{title:'Cナチュラルマイナー',root:'C',rootMidi:60,notes:['C','D','E♭','F','G','A♭','B♭','C'],semitones:[0,2,3,5,7,8,10,12],degrees:['1','2','♭3','4','5','♭6','♭7','8'],pattern:['全','半','全','全','半','全','全'],chord:[48,51,55]}
};
const h=s=>`<h3 class="teach-heading">${s}</h3>`;
const p=s=>`<p>${s}</p>`;
const tip=(a,b)=>`<aside class="teach-fact"><strong>${a}</strong><p>${b}</p></aside>`;
const table=(head,rows)=>`<div class="table-wrap"><table class="learn-table"><thead><tr>${head.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const days=(start,arr)=>`<div class="scale-week"><div class="scale-week-caption">${start}始まり</div><div class="scale-week-row">${arr.map(([day,t],i)=>`<div class="scale-week-day ${t==='休み'?'rest':''}"><strong>${day}</strong><small>${t}</small></div>`).join('')}</div></div>`;
const allDays=days('月曜日',[['月','仕事'],['火','仕事'],['水','休み'],['木','仕事'],['金','仕事'],['土','仕事'],['日','休み']])+days('土曜日',[['土','仕事'],['日','休み'],['月','仕事'],['火','仕事'],['水','休み'],['木','仕事'],['金','仕事']]);
const compareTable=table(['基準','音名（主音→主音）','度数','主音からの半音数'],[
 ['Cメジャー','C D E F G A B C','1 2 3 4 5 6 7 8','0・2・4・5・7・9・11・12'],
 ['Aナチュラルマイナー','A B C D E F G A','1 2 ♭3 4 5 ♭6 ♭7 8','0・2・3・5・7・8・10・12'],
 ['Cナチュラルマイナー','C D E♭ F G A♭ B♭ C','1 2 ♭3 4 5 ♭6 ♭7 8','0・2・3・5・7・8・10・12']]);

const viz=`<div id="scaleLab" class="scale-lab"><h4>実験：基準音を切り替えてみる</h4><p>まずCメジャーとAマイナーを切り替えてください。<strong>鍵盤の選ばれる7音は同じ</strong>でも、赤い主音と度数が変わります。Cマイナーでは使用する音そのものが変わります。</p><div class="scale-lab-modes" role="group" aria-label="スケール選択"><button type="button" data-scale-mode="C-major" aria-pressed="true">Cメジャー</button><button type="button" data-scale-mode="A-minor" aria-pressed="false">Aナチュラルマイナー</button><button type="button" data-scale-mode="C-minor" aria-pressed="false">Cナチュラルマイナー</button></div><div class="scale-lab-options"><label>指板の表示 <select data-scale-display><option value="note">音名</option><option value="degree">度数</option></select></label><label>再生の速さ <select data-scale-speed><option value="650">ゆっくり</option><option value="410" selected>標準</option><option value="260">速め</option></select></label><label>音の輪郭 <select data-scale-articulation><option value="clear" selected>くっきり（推奨）</option><option value="soft">やさしい音</option></select></label></div><div data-scale-summary class="scale-summary" aria-live="polite"></div><div data-scale-steps class="scale-steps-demo"></div><div class="scale-board-title">鍵盤：赤は主音、黄色枠は再生中の音</div><div data-scale-piano class="scale-piano"></div><div class="scale-board-title">指板：同じスケール音の位置（標準チューニング・0〜12F）</div><div data-scale-board class="scale-board"></div><div class="scale-lab-actions"><button type="button" data-scale-play="plain">▶ スケールを順に聴く</button><button type="button" data-scale-play="drone">▶ 主音を低く鳴らし続けて聴く</button><button type="button" data-scale-play="chord">▶ 主和音を鳴らしてから聴く</button><button type="button" data-scale-stop>■ 停止</button></div><p class="scale-audio-note" data-scale-audio-status aria-live="polite">高音のメロディーと低音の伴奏を分け、短い余韻で鳴らします。端末の音量は小さめから調整してください。</p></div>`;
const coaster=`<div id="scaleCoaster" class="scale-coaster"><h4>同じ2つの山。乗り場が違うと？</h4><p>大きい山と小さい山が1つずつある、<strong>同じ周回コース</strong>です。出発する乗り場だけを変えて、一周する順番を比べます。</p><div data-scale-coaster></div><small>※山の高さは音の高低や全音・半音を示すものではありません。音階の正確な間隔は上の「曜日の例」と鍵盤図で確認してください。</small></div>`;
// Small, original inline SVG drawings. No image download or third-party media.
// Both dishes show similar ingredients; dish size and leading ingredient change.
const foodBeefSvg=`<svg viewBox="0 0 260 164" role="img" aria-label="牛肉がたっぷり盛られた甘辛い肉料理、横に小さなじゃがいもとにんじん">
  <ellipse cx="130" cy="129" rx="114" ry="27" fill="#e8e9e2" stroke="#aeb9af" stroke-width="2"/>
  <ellipse cx="130" cy="113" rx="108" ry="40" fill="#faf9f3" stroke="#d3d4ca" stroke-width="2"/>
  <ellipse cx="130" cy="115" rx="96" ry="30" fill="#c98f61" opacity=".24"/>
  <!-- potatoes and vegetables are present, but not the focus -->
  <path d="M34 111q7-19 24-14l11 12-11 17-20-2z" fill="#e4c479" stroke="#bd9a55" stroke-width="1.7"/>
  <path d="M194 99l25 6-2 19-27 2z" fill="#e9c67c" stroke="#bb9b58" stroke-width="1.7"/>
  <path d="M64 95l17-12 10 15-14 13zM185 119l15-13 13 14-17 11z" fill="#dd935e"/>
  <!-- glossy, folded slices of beef, layered as the main subject -->
  <path d="M51 90q16-25 40-18t41-4q21-7 34 15t41 10l8 17q-22 25-49 12t-47 8q-26 14-52-3T51 90z" fill="#9c573b" stroke="#77422f" stroke-width="2.4"/>
  <path d="M47 97q18-9 36 0t30-11q14-14 34-5t36 3q25-3 38 18l-8 11q-16-9-35 0t-36-6q-20-10-40 7t-43-1z" fill="#bb764d" stroke="#8d5134" stroke-width="1.8"/>
  <path d="M57 99q15-7 31 3t31-9q14-9 26 1t34-1q16-5 30 5M69 119q20 8 33-3t32-4q16 10 27 4t34 2M77 80q15-12 31-5t28-1" stroke="#eab68a" stroke-width="4" fill="none" stroke-linecap="round" opacity=".95"/>
  <path d="M60 108q10 7 16-2t18-4M152 90q12-7 20 4t17 2" stroke="#f7d6b3" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8"/>
  <path d="M106 72q6-12 13-2t12-5q8-7 13 4M100 75q-1-12 8-11" stroke="#639268" stroke-width="4.5" fill="none" stroke-linecap="round"/>
</svg>`;
const foodPotatoSvg=`<svg viewBox="0 0 260 164" role="img" aria-label="ごろっとした大きなじゃがいもが主役の肉じゃが、牛肉と玉ねぎとにんじんも入った煮物">
  <!-- bowl / broth -->
  <path d="M18 105Q23 145 68 153H192Q237 145 242 105Z" fill="#f4f6f3" stroke="#aebcb2" stroke-width="2"/>
  <ellipse cx="130" cy="105" rx="112" ry="40" fill="#fbfaf5" stroke="#b5bcb1" stroke-width="2"/>
  <ellipse cx="130" cy="105" rx="102" ry="32" fill="#c99a5a" opacity=".72"/>
  <!-- beef is present, secondary -->
  <path d="M52 105q8-22 26-13t25 6q11 0 14 12l-12 16q-15-14-25-5t-24 0zM158 90q15-12 25 4t24 7l-1 12q-24 0-30 10l-22-8z" fill="#9b6043" stroke="#82503b" stroke-width="1.5"/>
  <path d="M55 108q12-6 23 0t20 5M162 100q12-7 24 8" fill="none" stroke="#d89f73" stroke-width="3" stroke-linecap="round"/>
  <!-- visibly large potato chunks -->
  <path d="M54 68q2-19 26-23l29 13 3 28-16 25-29-2-17-21z" fill="#f1cf81" stroke="#c69f50" stroke-width="2.4"/>
  <path d="M116 58q18-23 43-10l19 18-6 29-27 13-26-15z" fill="#ebc373" stroke="#c69d4b" stroke-width="2.4"/>
  <path d="M100 101l21-20 30 3 16 22-16 21-32-2z" fill="#f0d68f" stroke="#c2a05b" stroke-width="2"/>
  <path d="M65 69l15-12 18 9M129 62l15-7 19 13M111 108l16-12 24 6" stroke="#fff0b6" stroke-width="3.3" fill="none" stroke-linecap="round"/>
  <path d="M185 115l22-7 7 16-22 7zM37 115l14-10 13 11-17 11z" fill="#e59b62" stroke="#c3794e" stroke-width="1.5"/>
  <path d="M139 48l10-10 12 11 14-10M150 44l7-13" stroke="#638e69" stroke-width="4.5" fill="none" stroke-linecap="round"/>
  <path d="M73 154q57 8 116 0" stroke="#cfdbd3" stroke-width="2" fill="none"/>
</svg>`;
const foodAnalogy=`<div class="scale-food-chart"><div class="scale-food-plates">
<article><b>牛肉が主役</b><span class="scale-dish-name">牛肉たっぷりの甘辛煮</span>${foodBeefSvg}<small>薄切り肉が目立つ盛り付け</small></article>
<article><b>じゃがいもが主役</b><span class="scale-dish-name">肉じゃが</span>${foodPotatoSvg}<small>大きなじゃがいもが主役</small></article>
</div><div class="scale-food-shared"><strong>共通の材料</strong><span>🥩 牛肉</span><span>🥔 じゃがいも</span><span>🧅 玉ねぎ</span><span>🥕 にんじん</span><small>※料理の一例です</small></div></div>`;
function dramaScene(hero){
 const isC=hero==='C';
 const roles=isC?[['E','親友'],['B','彼女'],['D','幼なじみ'],['F','ライバル'],['A','上司']]:[['E','上司'],['B','同僚'],['D','後輩'],['F','ライバル'],['C','部下']];
 const coords=[[122,31],[209,77],[172,164],[67,164],[34,77]];
 const lines=coords.map(([x,y])=>`<line x1="122" y1="101" x2="${x}" y2="${y}" stroke="#a7c5b4" stroke-width="2.2"/>`).join('');
 const nodes=roles.map(([letter,role],i)=>{const [x,y]=coords[i];const tagY=y<50?y+32:y<110?y+31:y+29;return `<circle cx="${x}" cy="${y}" r="19" fill="#edf4ec" stroke="#84ae95" stroke-width="1.8"/><text x="${x}" y="${y+5}" font-size="15" font-weight="750" text-anchor="middle" fill="#376552">${letter}</text><text x="${x}" y="${tagY}" font-size="11" font-weight="650" text-anchor="middle" fill="#4f6459">${role}</text>`;}).join('');
 return `<article class="scale-drama-card"><b>${hero}が主人公</b><svg viewBox="0 0 244 205" role="img" aria-label="${hero}が主人公。${roles.map(([n,r])=>n+'は'+r).join('、')}"><rect x="1" y="1" width="242" height="203" rx="12" fill="#fcfdfb"/>${lines}${nodes}<circle cx="122" cy="101" r="29" fill="#327b63" stroke="#f5fbf6" stroke-width="4"/><text x="122" y="106" text-anchor="middle" font-size="19" font-weight="750" fill="white">${hero}</text><text x="122" y="121" text-anchor="middle" font-size="9" fill="white">主役</text></svg><small>Eの役割：${isC?'親友（Cから見た関係）':'上司（Aから見た関係）'}</small></article>`;
}
const dramaAnalogy=`<div class="scale-drama">${dramaScene('C')}${dramaScene('A')}</div>`;

const melody=`<div id="scaleMelody" class="scale-melody"><h4>同じメロディー、伴奏だけ切り替え</h4><div class="scale-melody-notes">E → G → A → G → E</div><div class="scale-melody-buttons"><button type="button" data-scale-melody="C">▶ Cコードと一緒に聴く</button><button type="button" data-scale-melody="Am">▶ Amコードと一緒に聴く</button><button type="button" data-scale-melody="compare">▶ C→Amを続けて比較（おすすめ）</button><button type="button" data-scale-melody="alone">▶ メロディーのみ</button><button type="button" data-scale-stop>■ 停止</button></div><div data-scale-melody-desc aria-live="polite">C伴奏：3・5・6・5・3 ／ Am伴奏：5・♭7・1・♭7・5。音は変えず、役割と響きを比べましょう。</div></div>`;
d['7-1'].goal='同じ7音でも主音を変えると役割と響きが変わることを、日常の例え・音程の数え方・実音で説明できる。';
d['7-1'].intro='「C・D・E・F・G・A・B」と「A・B・C・D・E・F・G」は同じ7音です。なのに片方はメジャー、もう片方はマイナー。実は、音を取り替えるのではなく「どこを家（主音）にして、その周りの音を見るか」が違います。';
d['7-1'].theory=
 h('1. まず「音」「コード」「スケール」「キー」を区別する')+
 table(['言葉','何を表す？','例'],[['音名','1つの音についた名前','A・C・E'],['コード（和音）','複数の音を重ねたまとまり','Am＝A・C・E'],['スケール（音階）','主音から一定の規則で並ぶ音の集合','Cメジャー＝C D E F G A B'],['キー（調）','曲の中心と長調・短調などの調性','キーCメジャー'],['度数','基準から見た音名の順番・役割','長3度／完全5度'],['半音数','実際に何半音離れているか','4半音／7半音']])+
 p('Aという<strong>単音だけで「明るいA」「暗いA」と決まるわけではありません</strong>。「Aメジャー／Aマイナー」はコードや音階、キーの関係を表す言葉です。主音は音階・曲の中心、ルートは個々のコードの基準です。詳しくは<a href="#lesson-5-4">度数と音程</a>・<a href="#lesson-7-2">キー</a>を参照してください。')+
 h('2. いちばん分かりやすい例え：1週間の始まりを変える')+
 p('水曜と日曜が休みの仕事を想像してください。働く曜日は変えず、月曜始まりと土曜始まりで1週間の区切りを変えます。<strong>休みが何日目に来るか</strong>だけが変わります。')+
 `<div class="scale-analogy"><div class="scale-analogy-title">曜日は固定、数え始めだけ変える</div>${allDays}<div class="scale-pattern"><span>Cメジャー</span><b>全・全・半・全・全・全・半</b></div><div class="scale-pattern"><span>Aナチュラルマイナー</span><b>全・半・全・全・半・全・全</b></div><p>「仕事」を全音、「休み」を半音に見立てると、<strong>同じ循環なのに始点でパターンが変わる</strong>ことが分かります。音自体に仕事・休み、良し悪しの性質があるわけではありません。</p></div>`+
 h('3. CメジャーとAマイナーを、音の「距離」で比べる')+
 p('一度だけEに注目しましょう。同じEという音でも、Cを家にすれば<strong>C→Eは4半音・長3度</strong>、Aを家にすれば<strong>A→Eは7半音・完全5度</strong>。Eの鍵盤は移動していません。基準が変わるとその音の役割が変わります。')+
 compareTable+
 p('Cメジャーの1・3・5番目はC・E・G（Cコード）。Aナチュラルマイナーの1・3・5番目はA・C・E（Amコード）。<strong>スケールは音の候補、コードはそこから取り出して重ねる和音</strong>です。')+
 viz+
 h('4. 山は2つだけ：同じジェットコースター、違う乗り場')+
 coaster+
 p('同じ大きな山と小さな山を一周するだけでも、<strong>先に体験する山</strong>が変わると印象が変わります。こちらは体験の例えです。<strong>スケールの全音・半音の規則は曜日の例</strong>で理解しましょう。また、実際の曲での主音は単純に最初の一音で決まるわけではありません。')+
 h('5. 他の例えでも考えてみる')+
 `<div class="scale-analogy-list"><details open><summary>🍲 同じ食材でも主役が違う</summary>${foodAnalogy}<p>材料が似ていても、牛肉を目立たせた料理と、じゃがいもを大きく見せた肉じゃがでは印象が違います。音楽でも同じ音の集合で、何が中心かによって感じ方が変わります。<em>これは印象の例えで、音程の計算そのものではありません。</em></p></details><details open><summary>🏠 自宅と駅の距離：Eは同じ住所</summary><div class="scale-distance"><span>自宅 C</span><div><i style="width:57%"></i><small>400m（C→E：4半音）</small></div><strong>駅 E</strong></div><div class="scale-distance"><span>自宅 A</span><div><i style="width:100%"></i><small>700m（A→E：7半音）</small></div><strong>駅 E</strong></div><p>駅は同じ場所にあります。自宅をどちらにするかで<strong>距離</strong>が変わります。音名は住所、主音は家、半音数は距離、度数は位置関係です。数字は理解のための例です。</p></details><details><summary>🎨 同じ灰色でも、背景で違って見える</summary><div class="scale-colors"><div style="background:#eeeeee"><span style="background:#888888"></span></div><div style="background:#222222"><span style="background:#888888"></span></div></div><p>中央の灰色はどちらも<strong>#888888</strong>。変わるのは背景だけ。音の高さが同じでも、周囲の和音や文脈で感じ方が変わる例です。</p></details><details open><summary>🎭 ドラマの主人公が変わる</summary>${dramaAnalogy}<p>同じ登場人物のEでも、Cを中心に見れば「親友」、Aを中心に見れば「上司」。人物が変身したわけではなく、<strong>関係を見る基準</strong>が変わった例えです。音楽では同じEがCの長3度（4半音）、Aの完全5度（7半音）になります。</p></details></div>`+
 tip('例えはそれぞれ説明する内容が違う','曜日＝全音・半音の循環、ジェットコースター＝始点と帰着点、家と駅＝基準音からの距離、食材／主人公＝主役と役割、灰色＝前後の文脈で変わる感じ方を示します。')+
 h('6. 実際の曲は「最初の音」だけでは決まらない')+
 p('例えば曲がEの音から始まっても、キーがEとは限りません。メロディーがどこに落ち着くか、どのコードで区切られるか、伴奏が何を中心にしているかなど<strong>全体の流れ</strong>で判断します。ジェットコースターの「乗り場」は、実際の曲では最初の一音ではなく、音楽の帰る場所です。')+
 h('7. 同じメロディーでも伴奏を変えたら？')+
 p('共通メロディーはE→G→A→G→E。まず「メロディーのみ」を聴き、次にC→Amの連続比較を使ってください。音名と高さと順番を一切変えず、<strong>CコードとAmコード</strong>を伴奏にして聴き比べます。1つのコードだけで曲全体のキーが確定するわけではなく、ここでは音の役割と響きの比較をします。')+
 melody+
 h('8. CとAだけでなく、CメジャーとCマイナーも比べる')+
 p('CメジャーとAマイナーは<strong>使う音が同じで主音が違う</strong>例。CメジャーとCナチュラルマイナーは<strong>主音が同じで3・6・7度が半音低い</strong>例です。スケール実験の3つのボタンを行き来し、まず「何が同じで何が変わるか」を確認してください。')+
 tip('ここで暗記すること','メジャースケールは全・全・半・全・全・全・半を覚える。ナチュラルマイナーは全・半・全・全・半・全・全を理解してから覚える。各キーの全音名は必要に応じて導き、指板上の形と耳の感覚は実際に弾いて身につけましょう。')+
 p('関連：<a href="#lesson-5-4">音程の数え方</a> ／ <a href="#lesson-5-5">メジャーとマイナーコード</a> ／ <a href="#lesson-6-2">フォームの平行移動</a> ／ <a href="#lesson-7-2">キーとは何か</a> ／ <a href="#lesson-7-9">バンド全体の和音</a> ／ <a href="tools.html#scales" target="_blank" rel="noopener">スケール研究 ↗</a>');
d['7-1'].tryText='① 月曜始まりと土曜始まりの曜日を比べる → ② 実験でCメジャー／Aマイナーを切り替え、Eの度数を見る → ③ スケールと伴奏を聴き比べる、の順に進めましょう。';
d['7-1'].practice=['CメジャーをCからCまで弾く。AマイナーをAからAまで弾き、帰ってくる音の違いに注目する。','Cコードの構成音C・E・GとAmのA・C・Eを一音ずつ弾く。','同じメロディーE→G→A→G→Eを、CとAmの伴奏それぞれで聴く。','CメジャーとCナチュラルマイナーを聴き、特にEとE♭の違いに注意する。'];

// These two controls are independent from the existing lesson sidebar.
function bindHalfStepCounter(){const root=document.getElementById('halfStepCounter');if(!root)return;let n=4;const draw=()=>{const from=n===4?'G':'D',to=n===4?'B':'G',notes=n===4?['G','G♯','A','A♯','B']:['D','D♯','E','F','F♯','G'];root.querySelector('[data-half-result]').innerHTML=`<strong>${from} → ${to} は ${n} 半音</strong>。0Fを出発点（0半音）として、右へ${n}マス進みます。`;root.querySelector('[data-half-board]').innerHTML=`<div class="half-step-frets">${notes.map((a,i)=>`<div class="half-step-fret ${i===0||i===n?'endpoint':''}"><small>${i}F</small><b>${a}</b><small>${i}半音</small></div>`).join('')}</div><div class="half-step-board"><svg viewBox="0 0 390 152" role="img" aria-label="${n===4?'3弦Gから4フレット分右へ進むと2弦開放B':'4弦Dから5フレット分右へ進むと3弦開放G'}"><text x="5" y="40" font-size="12" fill="#436656">${n===4?'2弦':'3弦'}</text><text x="5" y="114" font-size="12" fill="#436656">${n===4?'3弦':'4弦'}</text>${Array.from({length:6},(_,i)=>`<line x1="${58+i*53}" y1="24" x2="${58+i*53}" y2="130" stroke="#d1e2d5"/>`).join('')}<line x1="58" y1="37" x2="370" y2="37" stroke="#9ab3a4" stroke-width="2"/><line x1="58" y1="109" x2="370" y2="109" stroke="#9ab3a4" stroke-width="2"/><line x1="76" y1="109" x2="${76+n*53}" y2="109" stroke="#de9b43" stroke-width="4"/>${Array.from({length:6},(_,i)=>`<text x="${76+i*53}" y="145" font-size="10" text-anchor="middle" fill="#506d5e">${i}F</text>`).join('')}${notes.map((t,i)=>`<circle cx="${76+i*53}" cy="109" r="${i===n?15:13}" fill="${i===n?'#bf6661':'#417f69'}"/><text x="${76+i*53}" y="113" text-anchor="middle" font-size="${t.length>1?10:12}" fill="#fff" font-weight="700">${t}</text>`).join('')}<circle cx="76" cy="37" r="15" fill="#bf6661"/><text x="76" y="41" font-size="13" text-anchor="middle" fill="#fff" font-weight="700">${to}</text><path d="M${76+n*53} 91 Q${76+n*53+15} 10 102 37" fill="none" stroke="#bf6661" stroke-dasharray="4 4" stroke-width="2"/><text x="207" y="23" font-size="11" text-anchor="middle" fill="#af6d36">同じ高さに到達</text></svg></div><div class="half-step-arrow">0F → ${n}F：<strong>${n}マス</strong>。${n===4?'3弦0F（G）を3弦4F（B）まで進むと、2弦0F（B）と同音。':'4弦0F（D）を4弦5F（G）まで進むと、3弦0F（G）と同音。'}</div>`;root.querySelectorAll('[data-half-mode]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.halfMode===n)));};root.querySelectorAll('[data-half-mode]').forEach(b=>b.onclick=()=>{n=+b.dataset.halfMode;draw()});draw();}
window.bindHalfStepCounter=bindHalfStepCounter;

function bindScaleLessons(){const root=document.getElementById('scaleLab');if(!root)return;const coast=document.getElementById('scaleCoaster'),melody=document.getElementById('scaleMelody');let which='C-major',show='note',active=-1,timers=[],generation=0;const audio=new window.GuitarAudioLab();
const get=(sel)=>root.querySelector(sel);
function stop(){generation++;for(const t of timers)clearTimeout(t);timers=[];audio.stop();const el=get('[data-scale-audio-status]');if(el)el.textContent='停止中。再生ボタンで聴き比べられます。';}
window.stopScaleLab=stop;
const timeouts=(fn,delay)=>{const t=setTimeout(fn,delay);timers.push(t)};
function current(){return scales[which]}
function summary(){const s=current();return `<strong>${s.title}（主音 ${s.root}）</strong><span>${s.notes.join(' ・ ')}</span><small>全音・半音の並び：${s.pattern.join(' ・ ')} ／ 1つ目からの距離：${s.semitones.join('・')}半音</small>`;}
function piano(){const s=current(),selected=s.semitones.slice(0,7).map(n=>MOD(s.rootMidi+n)),whitePcs=[0,2,4,5,7,9,11],isWhite=n=>whitePcs.includes(MOD(n)),white=[];for(let n=57;n<=74;n++)if(isWhite(n))white.push(n);const w=white.length*37,labels={};s.notes.forEach((n,i)=>{labels[MOD(s.rootMidi+s.semitones[i])]=n});let svg=`<svg viewBox="0 0 ${w} 124" role="img" aria-label="${s.title}の鍵盤：主音と再生中の音を強調">`;
for(const [i,n] of white.entries()){const pc=MOD(n),hit=selected.includes(pc),isRoot=pc===MOD(s.rootMidi),isActive=active>=0&&pc===MOD(s.rootMidi+s.semitones[active]);svg+=`<rect x="${i*37+.7}" y="2" width="36" height="103" rx="3" fill="${isRoot?'#c75f62':hit?'#d9eae0':'#fff'}" stroke="${isActive?'#d59a38':'#afc2b5'}" stroke-width="${isActive?3:1}"/><text x="${i*37+18}" y="97" text-anchor="middle" font-size="12" font-weight="${hit?750:400}" fill="${isRoot?'#fff':'#38584b'}">${hit?(labels[pc]||''):''}</text>`;}
for(let n=57;n<=74;n++)if(!isWhite(n)){const prior=white.indexOf(n-1);if(prior<0)continue;const x=(prior+1)*37-11,pc=MOD(n),hit=selected.includes(pc),rootPc=pc===MOD(s.rootMidi),isActive=active>=0&&pc===MOD(s.rootMidi+s.semitones[active]);svg+=`<rect x="${x}" y="2" width="22" height="62" rx="3" fill="${rootPc?'#c75f62':hit?'#477b68':'#303e39'}" stroke="${isActive?'#f7bb49':'#253c34'}" stroke-width="${isActive?3:1}"/><text x="${x+11}" y="51" text-anchor="middle" font-size="9" font-weight="700" fill="white">${hit?(labels[pc]||''):''}</text>`;}return svg+'</svg>';
}
function board(){const s=current(),pcRoot=MOD(s.rootMidi),pcs=s.semitones.slice(0,7).map(x=>MOD(s.rootMidi+x)),labelMap={},degreeMap={};pcs.forEach((pc,i)=>{labelMap[pc]=s.notes[i];degreeMap[pc]=s.degrees[i]});const width=66+13*40+12, x=f=>66+f*40+19, y=s=>35+s*28;let svg=`<svg viewBox="0 0 ${width} 208" role="img" aria-label="0から12フレットの音名・度数を示す指板"><text x="7" y="13" font-size="10" fill="#53695f">弦</text>`;
for(let f=0;f<=12;f++){svg+=`<text x="${x(f)}" y="13" font-size="11" text-anchor="middle" fill="#50665b">${f}F</text><line x1="${x(f)+20}" y1="24" x2="${x(f)+20}" y2="188" stroke="${f===0?'#739383':'#d7e5dc'}" stroke-width="${f===0?2:1}"/>`;}
for(let si=0;si<6;si++){svg+=`<text x="9" y="${y(si)+4}" font-size="11" fill="#4e6459">${si+1}弦</text><line x1="66" y1="${y(si)}" x2="${width-10}" y2="${y(si)}" stroke="#aec3b4" stroke-width="${1+si*.15}"/>`;for(let f=0;f<=12;f++){const n=[64,59,55,50,45,40][si]+f,pc=MOD(n);if(!pcs.includes(pc))continue;const rootPcHit=pc===pcRoot,activeHit=active>=0&&pc===MOD(s.rootMidi+s.semitones[active]);const label=show==='degree'?degreeMap[pc]:labelMap[pc];svg+=`<circle cx="${x(f)}" cy="${y(si)}" r="${activeHit?13:11}" fill="${rootPcHit?'#c75f62':'#427e6e'}" stroke="${activeHit?'#f4bc48':'#fff'}" stroke-width="${activeHit?3.4:1}"/><text x="${x(f)}" y="${y(si)+3.8}" text-anchor="middle" font-size="${label.length>2?8.6:10.5}" font-weight="700" fill="white">${label}</text>`;}}return svg+'</svg>';
}
function coaster(){
 // Two segments (one tall, one small) are IDENTICAL in both examples;
 // only the circular starting cut changes: tall→small vs small→tall.
 const course=(first,second,color,title)=>{
   const base=100,x0=20,w=140;
   const shape=(kind,i)=>{const x=x0+i*w,top=kind==='大きい山'?24:60;return `C ${x+33} ${base} ${x+37} ${top} ${x+70} ${top} C ${x+103} ${top} ${x+108} ${base} ${x+w} ${base}`;};
   const d=`M ${x0} ${base} ${shape(first,0)} ${shape(second,1)}`;
   const names=[first,second];
   return `<div class="scale-ride-panel"><strong>${title}</strong><svg viewBox="0 0 324 151" role="img" aria-label="${title}：${first}、その後${second}を通り、同じ乗り場へ戻る"><path d="M20 100H300" fill="none" stroke="#dae6dd" stroke-width="1.8" stroke-dasharray="5 4"/><path d="${d}" fill="none" stroke="${color}" stroke-width="5" stroke-linecap="round"/>${names.map((name,i)=>`<text x="${x0+70+i*w}" y="${name==='大きい山'?17:53}" text-anchor="middle" font-size="12" font-weight="700" fill="#466459">${name}</text>`).join('')}<circle cx="20" cy="100" r="6" fill="${color}"/><circle cx="300" cy="100" r="6" fill="${color}"/><text x="20" y="124" font-size="12" fill="#4d6259">スタート</text><text x="300" y="124" text-anchor="end" font-size="12" fill="#4d6259">ゴール</text><path d="M145 135h32m-8-6 8 6-8 6" stroke="${color}" stroke-width="2" fill="none" stroke-linecap="round"/></svg><small>${first} → ${second} → 元の乗り場</small></div>`;
 };
 return `<div class="scale-ride-grid">${course('大きい山','小さい山','#3f846d','C乗り場から一周')}${course('小さい山','大きい山','#5485ab','A乗り場から一周')}</div><p class="scale-ride-point"><strong>同じ大きな山が1つ、小さな山が1つ。</strong> 変わるのは体験する順番だけです。曜日の例と違い、音階の7つの間隔を表した図ではありません。</p>`;
}
function render(){const s=current();get('[data-scale-summary]').innerHTML=summary();get('[data-scale-steps]').innerHTML=s.notes.map((n,i)=>`<button type="button" data-scale-step="${i}" aria-pressed="${i===active}"><small>${s.degrees[i]}度</small><strong>${n}</strong><span>${s.semitones[i]}半音</span></button>`).join('');get('[data-scale-piano]').innerHTML=piano();get('[data-scale-board]').innerHTML=board();root.querySelectorAll('[data-scale-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.scaleMode===which)));if(coast)coast.querySelector('[data-scale-coaster]').innerHTML=coaster();}
function tone(n,role,dur,vol=1){audio.note(n,role,dur,vol*(get('[data-scale-articulation]').value==='soft'?.60:1));}
function ch(n,dur=.48,vol=1){audio.chord(n,dur,vol*(get('[data-scale-articulation]').value==='soft'?.55:1));}
function ensure(){if(!audio.ready()){get('[data-scale-audio-status]').textContent='このブラウザではWeb Audioを利用できません。';return false;}return true;}
function play(whichPlay){stop();if(!ensure())return;const gen=generation,stepDelay=+(get('[data-scale-speed]').value),s=current();let lag=0;
get('[data-scale-audio-status]').textContent=whichPlay==='drone'?'低い主音の上で、一音ずつ輪郭を聴いてください。':whichPlay==='chord'?'主和音→スケールを再生中':'スケールを再生中';
if(whichPlay==='chord'){ch(s.chord.map(n=>n+12),.43,.87);lag=590;}
if(whichPlay==='drone'){tone(s.rootMidi-12,'bass',stepDelay*8/1000+.25,.34);}
s.semitones.forEach((semi,i)=>timeouts(()=>{if(gen!==generation)return;active=i;tone(s.rootMidi+semi,'lead',Math.min(.28,stepDelay/1000*.67),1.10);render();},lag+i*stepDelay));
timeouts(()=>{if(gen===generation){active=-1;render();get('[data-scale-audio-status]').textContent='再生が終わりました。';}},lag+8*stepDelay+150);}
function playMelody(kind){stop();if(!ensure())return;const gen=generation,ms=[64,67,69,67,64],desc=melody.querySelector('[data-scale-melody-desc]');const sample=kind==='compare'?['C','Am']:kind==='alone'?['none']:[kind];
const labels={C:'Cコード：Eは長3度、Gは完全5度、Aは長6度',Am:'Amコード：Eは完全5度、Gは短7度、Aはルート',none:'メロディーだけ（伴奏なし）'};
desc.textContent=sample.map(x=>labels[x]).join(' ／ ')+'。メロディーE→G→A→G→Eは完全に同じです。';
sample.forEach((name,round)=>{const base=round*3100,notes=name==='C'?[60,64,67]:[57,60,64],bass=name==='C'?48:45;
 if(name!=='none')for(const at of [0,1380])timeouts(()=>{if(gen!==generation)return;ch(notes,.50,.85);tone(bass,'bass',.47,.62);},base+at);
 ms.forEach((n,i)=>timeouts(()=>{if(gen!==generation)return;tone(n,'lead',.27,1.10);get('[data-scale-audio-status]').textContent=`${name==='none'?'メロディーのみ':name+'伴奏'}：${['E','G','A','G','E'][i]}（${i+1}/5）`;},base+230+i*440));
 });
timeouts(()=>{if(gen===generation)get('[data-scale-audio-status]').textContent='聴き比べ終了。CとAmで帰る場所の違いを感じてみましょう。'},sample.length*3100+80);}
root.addEventListener('click',e=>{const mode=e.target.closest('[data-scale-mode]'),step=e.target.closest('[data-scale-step]'),playButton=e.target.closest('[data-scale-play]');if(mode){stop();which=mode.dataset.scaleMode;active=-1;render()}else if(step){stop();active=+step.dataset.scaleStep;render();}else if(playButton)play(playButton.dataset.scalePlay);});get('[data-scale-display]').onchange=e=>{show=e.target.value;render()};root.querySelector('[data-scale-stop]').onclick=()=>{stop();active=-1;render()};if(melody){melody.querySelectorAll('[data-scale-melody]').forEach(b=>b.onclick=()=>playMelody(b.dataset.scaleMelody));melody.querySelector('[data-scale-stop]').onclick=()=>{stop();active=-1;render()}}render();}
window.bindScaleLessons=bindScaleLessons;
window.ScaleLessonData=scales; // deterministic reference for regression checks
})();
