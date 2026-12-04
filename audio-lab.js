/* Guitar Chord Lab 6.7 — original real-time Web Audio tones. No sound files. */
(()=>{'use strict';
const freq=n=>440*Math.pow(2,(n-69)/12);
class AudioLab{
 constructor(){this.ctx=null;this.output=null;this.parts=[];this.timers=[];this.token=0;}
 ready(){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;
  if(!this.ctx){this.ctx=new AC();const compressor=this.ctx.createDynamicsCompressor();compressor.threshold.value=-21;compressor.knee.value=13;compressor.ratio.value=3;compressor.attack.value=.002;compressor.release.value=.18;
   this.output=this.ctx.createGain();this.output.gain.value=.72;this.output.connect(compressor);compressor.connect(this.ctx.destination);}
  if(this.ctx.state==='suspended')this.ctx.resume();return true;}
 stop(){this.token++;this.timers.forEach(clearTimeout);this.timers=[];const time=this.ctx?.currentTime||0;for(const item of this.parts){try{item.gain.gain.cancelScheduledValues(time);item.gain.gain.setTargetAtTime(.0001,time,.009);item.oscs.forEach(o=>o.stop(time+.05))}catch(_){}}this.parts=[];}
 later(fn,delay){let tok=this.token;const t=setTimeout(()=>{if(tok===this.token)fn()},delay);this.timers.push(t);}
 note(midi,kind='lead',duration=.30,volume=1,offset=0){if(!this.ready())return;const ctx=this.ctx,t=ctx.currentTime+offset, seconds=Math.max(.07,duration);
  const configs={lead:{a:.005,d:.09,s:.19,peak:.16,lp:2500,waves:[['triangle',.9],['square',.12]]},chord:{a:.009,d:.085,s:.12,peak:.087,lp:1650,waves:[['triangle',1],['square',.08]]},bass:{a:.008,d:.14,s:.23,peak:.17,lp:950,waves:[['triangle',1],['square',.23]]}};
  const c=configs[kind]||configs.lead,filter=ctx.createBiquadFilter(),gain=ctx.createGain(),oscs=[];filter.type='lowpass';filter.frequency.value=c.lp;filter.Q.value=.4;filter.connect(gain);gain.connect(this.output);
  const peak=Math.max(.0002,c.peak*volume),hold=Math.min(seconds*.55,c.s),attack=c.a;
  gain.gain.setValueAtTime(.0001,t);gain.gain.linearRampToValueAtTime(peak,t+attack);gain.gain.exponentialRampToValueAtTime(Math.max(.0002,peak*.45),t+attack+c.d);gain.gain.setValueAtTime(Math.max(.0002,peak*.45),t+Math.max(attack+c.d,seconds-hold));gain.gain.exponentialRampToValueAtTime(.0001,t+seconds);
  c.waves.forEach(([wave,amp])=>{const o=ctx.createOscillator(),og=ctx.createGain();o.type=wave;o.frequency.value=freq(midi);og.gain.value=amp;o.connect(og);og.connect(filter);o.start(t);o.stop(t+seconds+.025);oscs.push(o);});
  const part={gain,oscs};this.parts.push(part);oscs[0].onended=()=>{this.parts=this.parts.filter(x=>x!==part);try{gain.disconnect();filter.disconnect()}catch(_){}};
 }
 chord(notes,duration=.45,volume=1){notes.forEach((n,i)=>this.note(n,'chord',duration,volume*.8,i*.019));}
 bass(note,duration=.45,volume=1){this.note(note,'bass',duration,volume);}
}
window.GuitarAudioLab=AudioLab;
})();
