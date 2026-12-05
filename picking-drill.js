/* Guitar Chord Lab 6.8 — original chromatic/scale/chord-tone picking drill.
   No remote samples or external dependencies. On-screen examples are guides, not mic grading. */
(()=>{
'use strict';
const open=[64,59,55,50,45,40],sharps=['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B'];
const mod=n=>(n%12+12)%12;
const selections={
 up:'クロマチック 1→4（6弦→1弦）',
 down:'クロマチック 4→1（1弦→6弦）',
 mixed:'クロマチック 1→3→2→4',
 single:'6弦だけをオルタネイト',
 cscale:'Cメジャースケールの音',
 ascale:'Aメジャースケールの音',
 ctones:'Cmaj7の1・3・5・7',
 atones:'Amaj7の1・3・5・7'
};
const chordSets={cscale:[0,2,4,5,7,9,11],ascale:[9,11,1,2,4,6,8],ctones:[0,4,7,11],atones:[9,1,4,8]};
function makeSequence(pattern='up',start=1){const first=Math.max(1,Math.min(12,+start||1));let order=pattern==='down'?[3,2,1,0]:pattern==='mixed'?[0,2,1,3]:[0,1,2,3];let strings=pattern==='down'?[0,1,2,3,4,5]:pattern==='single'?[5]:[5,4,3,2,1,0];const target=chordSets[pattern];const out=[];
 for(const s of strings){for(const ix of order){const f=first+ix,n=open[s]+f;if(target&&!target.includes(mod(n)))continue;out.push({s,f,n,name:sharps[mod(n)]})}}
 return out;
}
function drawBoard(notes,active){const min=Math.max(0,Math.min(...notes.map(n=>n.f),1)-1),max=Math.min(16,Math.max(...notes.map(n=>n.f),4)+1),w=66+(max-min+1)*46,h=206;
 let a=`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="右から左ではなく、フレット番号が右へ大きくなる指板。上から1弦、下が6弦。現在の音を黄色の枠で表示">`;
 for(let f=min;f<=max;f++){const x=60+(f-min+.5)*46;a+=`<text x="${x}" y="17" fill="#65766d" font-size="11" text-anchor="middle">${f}F</text><line x1="${x+23}" y1="28" x2="${x+23}" y2="194" stroke="#b6c5ba"/>`}
 for(let s=0;s<6;s++){const y=40+s*30;a+=`<text x="4" y="${y+4}" fill="#516c5d" font-size="11">${s+1}弦</text><line x1="60" y1="${y}" x2="${w-8}" y2="${y}" stroke="#aebdb2" stroke-width="${1+s*.2}"/>`}
 const uniq=new Map(notes.map(n=>[n.s+'-'+n.f,n]));for(const n of uniq.values()){const x=60+(n.f-min+.5)*46,y=40+n.s*30;const yes=active&&active.s===n.s&&active.f===n.f;a+=`<circle cx="${x}" cy="${y}" r="${yes?15:11}" fill="${yes?'#216e59':'#719d86'}" stroke="${yes?'#f0b85e':'#fff'}" stroke-width="${yes?4:1}"/><text x="${x}" y="${y+4}" text-anchor="middle" fill="#fff" font-size="${yes?12:10}">${n.f}</text>`}
 return a+'</svg>';
}
let context=null;const instances=new Set;
function audioReady(){if(!context)context=new (window.AudioContext||window.webkitAudioContext)();return context.resume().then(()=>context)}
function osc(freq,t,len,gain,kind='triangle'){
 const o=context.createOscillator(),v=context.createGain();o.type=kind;o.frequency.setValueAtTime(freq,t);v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(gain,t+.004);v.gain.exponentialRampToValueAtTime(.0001,t+Math.max(.020,len));o.connect(v);v.connect(context.destination);o.start(t);o.stop(t+len+.008);return o;
}
function playNote(n,t,len){const hz=440*Math.pow(2,(n.n-69)/12);osc(hz,t,Math.max(.04,len),.045,'triangle');osc(hz*2,t,Math.max(.03,len*.65),.012,'sine')}
function playClick(t,strong){osc(strong?1480:1050,t,.035,strong?.045:.025,'sine')}
function build(root){if(root.dataset.pickingBound)return;root.dataset.pickingBound='1';const mini=root.dataset.pickingDrill==='mini';root.classList.add('picking-drill');if(mini)root.classList.add('picking-drill-mini');
 root.innerHTML=`<h3>基礎ピッキング練習 <small>（右手＋左手の連動）</small></h3><p>最初は55BPM・4分音符から。フレット幅を確かめ、ダウン・アップを交互に。メトロノームを使いながら少しずつ音数を増やします。</p>
 <div class="picking-drill-controls"><label>練習内容<select data-pick-pattern>${Object.entries(selections).map(([a,b])=>`<option value="${a}">${b}</option>`).join('')}</select></label>
 <label>開始フレット<select data-pick-start>${[1,2,3,4,5,6,7,8,9,10,11,12].map(n=>`<option value="${n}">${n}〜${n+3}F</option>`).join('')}</select></label>
 <label>BPM<input type="number" min="30" max="160" value="55" data-pick-bpm></label>
 <label>音符<select data-pick-div><option value="1">4分：1拍1音</option><option value="2">8分：1拍2音</option><option value="4">16分：1拍4音</option><option value="8">32分：1拍8音（応用）</option></select></label>
 <label>クリック<select data-pick-click><option value="all">毎拍</option><option value="24">2拍・4拍だけ</option><option value="off">なし</option></select></label></div>
 <div class="picking-drill-actions"><button type="button" data-pick-play>▶ 見本を再生</button><button type="button" data-pick-step>次の音 →</button><button type="button" data-pick-stop>■ 停止</button></div>
 <div data-pick-status class="picking-drill-status" aria-live="polite"></div><div data-pick-board class="picking-drill-board"></div><div data-pick-notes class="picking-notes" aria-label="順に弾く音とダウンアップ方向"></div>
 <p class="picking-drill-foot">1音目は↓、2音目は↑。これは位置とタイミングの見本です。マイクでの演奏判定は行いません。32分音符は速いため、痛みや力みが出る場合は遅くして練習してください。</p>`;
 const $=q=>root.querySelector(q);let notes=[],idx=-1,timer=null,pending=[],step=0,nextT=0,lastError='';const get=k=>$(`[data-pick-${k}]`),bpm=()=>Math.max(30,Math.min(160,+get('bpm').value||55)),sub=()=>+get('div').value;
 function render(){const n=notes[idx];get('board').innerHTML=drawBoard(notes,n);get('notes').innerHTML=notes.map((n,i)=>`<span class="${idx===i?'active':''}"><b>${i%2===0?'↓':'↑'}　${n.s+1}弦</b><small>${n.f}F・${n.name}</small></span>`).join('');get('status').textContent=lastError|| (n?`${idx+1}/${notes.length}｜${n.s+1}弦 ${n.f}F（${n.name}）｜${idx%2===0?'ダウン↓':'アップ↑'}`:`${notes.length}音を順に弾く。まずはゆっくり正確に。`);}
 function stop(){if(timer!==null){clearInterval(timer);timer=null;}pending.forEach(clearTimeout);pending=[];get('play').textContent='▶ 見本を再生';}
 function reset(){stop();idx=-1;step=0;lastError='';notes=makeSequence(get('pattern').value,+get('start').value);render();}
 function tick(){if(!context)return;const span=60/bpm()/sub(),ahead=context.currentTime+.12;
  while(nextT<ahead&&timer!==null){const event=step,at=nextT,part=event%notes.length,beat=Math.floor(event/sub())%4,n=notes[part];playNote(n,at,Math.min(.18,span*.68));if(event%sub()===0){const mode=get('click').value;if(mode==='all'||mode==='24'&&(beat===1||beat===3))playClick(at,beat===0)}
   const delay=Math.max(0,(at-context.currentTime)*1000);pending.push(setTimeout(()=>{if(timer!==null){idx=part;render()}},delay));if(pending.length>45)pending=pending.slice(-45);step++;nextT+=span;}}
 get('play').onclick=async()=>{if(timer!==null){stop();return}try{await audioReady();if(!root.isConnected)return;stop();lastError='';step=0;idx=-1;nextT=context.currentTime+.075;timer=setInterval(tick,25);get('play').textContent='■ 再生中（停止）';tick();}catch(e){lastError='音声を再生できません。ブラウザの音声設定を確認してください。';render();}};
 get('step').onclick=()=>{stop();idx=(idx+1)%notes.length;render()};get('stop').onclick=stop;
 root.querySelectorAll('select,input').forEach(el=>{el.onchange=()=>{if(el===get('bpm'))el.value=bpm();reset()}});reset();const instance={root,stop};instances.add(instance);
}
function bind(){for(const el of document.querySelectorAll('[data-picking-drill]'))build(el)}
function cleanup(){for(const x of instances){x.stop();if(!x.root.isConnected){instances.delete(x)}}}
window.bindPickingDrills=bind;window.stopPickingDrills=cleanup;
window.PickingDrillDebug=Object.freeze({makeSequence,drawBoard,selections});
document.addEventListener('DOMContentLoaded',bind);
})();
