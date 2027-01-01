/* ===== AUDIO PERMAINAN ===== */
let AC=null,master=null,comp=null;
const mus={bus:null,next:0,step:0,on:false};
const CH=[[220,261.63,329.63,440],[174.61,220,261.63,349.23],[146.83,174.61,220,293.66],[164.81,196,246.94,329.63]];
let windGain=null,fanGain=null,statGain=null,hbT=0,lastTick=0,mbTimer=null,droneGain=null,dissDroneGain=null,holdGain=null;
$('vol').oninput=e=>{vol=+e.target.value;menuMusic.volume=Math.min(1,vol*.85);if(master)master.gain.value=vol*2.6;};
$('sens').oninput=e=>{sens=+e.target.value;};
$('bright').oninput=e=>{brightV=+e.target.value;};
// Audio berarah: jika pos diberi, bunyi datang dari arah sebenar dalam ruang 3D.
// Bunyi dari tingkat lain diredam (lowpass) supaya terasa di atas/bawah.
function outFor(pos){
  if(!pos||!AC||!master)return master;
  const p=AC.createPanner();p.panningModel='HRTF';p.distanceModel='inverse';p.refDistance=2;p.maxDistance=40;p.rolloffFactor=1.1;
  p.positionX.value=pos.x;p.positionY.value=(pos.y||0)+1;p.positionZ.value=pos.z;
  p.connect(master);
  if(pos.lv!==undefined&&pos.lv!==player.lv){const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=700;lp.connect(p);return lp;}
  return p;
}
const SFXBOOST=1.55; // gandaan global — bunyi pelik/kejutan lebih kuat tanpa ubah satu-satu
function noise(dur,gain,type,freq,to,pos){
  if(!AC)return;gain*=SFXBOOST;
  const len=Math.floor(AC.sampleRate*dur),buf=AC.createBuffer(1,len,AC.sampleRate),d=buf.getChannelData(0);
  for(let i=0;i<len;i++)d[i]=Math.random()*2-1;
  const s=AC.createBufferSource();s.buffer=buf;
  const f=AC.createBiquadFilter();f.type=type;f.frequency.value=freq;f.Q.value=2;
  if(to)f.frequency.linearRampToValueAtTime(to,AC.currentTime+dur);
  const g=AC.createGain();g.gain.setValueAtTime(gain,AC.currentTime);g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+dur);
  s.connect(f);f.connect(g);g.connect(outFor(pos));s.start();
}
function tone(f,dur,gain,type,to,delay,pos){
  if(!AC)return;gain*=SFXBOOST;const t=AC.currentTime+(delay||0);
  const o=AC.createOscillator(),g=AC.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);
  if(to)o.frequency.exponentialRampToValueAtTime(to,t+dur);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(gain,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  o.connect(g);g.connect(outFor(pos));o.start(t);o.stop(t+dur+.05);
}
// saat sunyi: muzik diturunkan sebelum kejutan, supaya telinga menunggu
let silence=0,fxOn=true;
function quietThen(sec,fn){silence=Math.max(silence,sec);setTimeout(()=>{if(state==='playing')fn();},sec*1000);}
const SFX={
  thud:(p)=>{noise(.7,2.4,'lowpass',150,null,p);tone(60,.5,1.2,'sine',35,0,p);},
  slam:()=>{noise(.5,2.6,'lowpass',220);noise(.35,1.6,'highpass',1400);tone(80,.4,1.4,'sine',40);},
  whisper:()=>noise(2.4,1,'bandpass',1500,2700),
  scream:()=>{tone(700,1.3,1.1,'sawtooth',2100);tone(720,1.3,.9,'square',1500);noise(1.3,1.5,'bandpass',1800,3200);},
  stinger:()=>{tone(110,1.1,1.3,'sawtooth',55);tone(116,1.1,1.1,'sawtooth',57);noise(.9,1.8,'bandpass',2200,900);tone(1800,.5,.6,'square',1200);},
  metal:()=>noise(.9,1.1,'highpass',2400),
  click:()=>noise(.06,.5,'highpass',3000),
  tap:()=>{noise(.045,.45,'bandpass',1700,900);tone(760,.05,.28,'square');},
  step:()=>noise(.12,.34*(traitQuiet?.5:1),'lowpass',480),
  gstep:(p)=>{noise(.18,.9,'lowpass',260,null,p);tone(70,.2,.6,'sine',45,0,p);},
  clang:()=>{noise(1,1.3,'bandpass',600,280);tone(240,.9,.5,'triangle');},
  rattle:()=>{for(let i=0;i<4;i++)setTimeout(()=>noise(.07,.9,'highpass',2000),i*70);},
  unlock:()=>{noise(.08,.9,'highpass',3500);setTimeout(()=>noise(.1,1,'highpass',2500),140);},
  tick:()=>noise(.05,.55,'highpass',3500),
  creak:()=>noise(1.1,1,'bandpass',520,190),
  static_:()=>noise(.9,.9,'bandpass',2600,1500),
  knock:(p)=>{for(let i=0;i<3;i++)setTimeout(()=>{noise(.25,2.2,'lowpass',320,null,p);tone(95,.22,1.4,'sine',50,0,p);},i*520);},
  buzz:()=>{tone(130,.5,.8,'sawtooth');tone(137,.5,.8,'sawtooth');},
  bell:()=>{[196,293,421,587].forEach((f,i)=>tone(f,4,.8/(i+1),'sine'));noise(.2,1,'highpass',3000);},
  pick:()=>{tone(880,.12,.5,'triangle');tone(1320,.18,.4,'triangle',null,.07);},
  breath:()=>{noise(.55,.12,'bandpass',600,380);noise(.4,.08,'bandpass',420,520,null);},
  gaspBreath:()=>{noise(.3,1,'bandpass',1100,500);tone(320,.25,.7,'sawtooth',150);}
};
function thump(){tone(58,.22,1.5,'sine',40);tone(58,.2,1.1,'sine',40,.16);}
let boxBus=null;
const BOX=[659,0,880,831,0,659,698,0,587,659,0,0,523,0,659,880,0,988,932,0,831,880,0,0,698,0,587,554,0,659,440,0,0,415,0,0];
function tine(f,t,g){[[1,1,2.2],[3.01,.22,.7],[5.43,.07,.18]].forEach(([m,a,d])=>{const o=AC.createOscillator(),n=AC.createGain();o.frequency.value=f*m;
  n.gain.setValueAtTime(0,t);n.gain.linearRampToValueAtTime(g*a,t+.004);n.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(n);n.connect(boxBus);o.start(t);o.stop(t+d+.05);});}
function startMusicBox(){
  if(!AC||mbTimer)return;
  if(!boxBus){boxBus=AC.createGain();boxBus.connect(master);const dl=AC.createDelay(1),fb=AC.createGain(),lp=AC.createBiquadFilter();dl.delayTime.value=.31;fb.gain.value=.45;lp.type='lowpass';lp.frequency.value=2600;
    boxBus.connect(dl);dl.connect(lp);lp.connect(fb);fb.connect(dl);lp.connect(master);}
  boxBus.gain.cancelScheduledValues(AC.currentTime);boxBus.gain.setValueAtTime(1,AC.currentTime);
  let i=0,next=AC.currentTime+.05;
  mbTimer=setInterval(()=>{
    if(next<AC.currentTime)next=AC.currentTime+.05;
    while(next<AC.currentTime+.6){
      const k=i%BOX.length,wind=k/BOX.length;            // 0 → 1: spring kehabisan tenaga
      const f=BOX[k]*(1-wind*wind*.05)*(1+rnd(-.004,.004));
      if(BOX[k])tine(f,next,.55);
      if(k%6===0)tine(f?f/4:110,next,.25);
      if(k===BOX.length-1)for(let c=0;c<6;c++)tine(2400+c*40,next+.7+c*.09,.08); // bunyi diputar semula
      next+=.27+wind*wind*.3+(k===BOX.length-1?1.4:0);i++;
    }
  },150);
}
function stopMusicBox(){if(mbTimer){clearInterval(mbTimer);mbTimer=null;}if(boxBus&&AC){boxBus.gain.setTargetAtTime(0,AC.currentTime,.08);}}
function loopNoise(freq,type,gainVal,q){
  const len=AC.sampleRate*4,buf=AC.createBuffer(1,len,AC.sampleRate),d=buf.getChannelData(0);
  for(let i=0;i<len;i++)d[i]=Math.random()*2-1;
  const s=AC.createBufferSource();s.buffer=buf;s.loop=true;
  const f=AC.createBiquadFilter();f.type=type;f.frequency.value=freq;if(q)f.Q.value=q;
  const g=AC.createGain();g.gain.value=gainVal;s.connect(f);f.connect(g);g.connect(master);s.start();return g;
}
function initAudio(){
  if(AC)return;
  AC=new(window.AudioContext||window.webkitAudioContext)();
  comp=AC.createDynamicsCompressor();comp.threshold.value=-12;comp.knee.value=18;comp.ratio.value=10;comp.attack.value=.002;comp.release.value=.2;comp.connect(AC.destination);
  master=AC.createGain();master.gain.value=vol*2.6;master.connect(comp);
  mus.bus=AC.createGain();mus.bus.gain.value=.9;mus.bus.connect(master);
  const dl=AC.createDelay(1.5);dl.delayTime.value=.42;const fb=AC.createGain();fb.gain.value=.4;
  const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1500;
  mus.bus.connect(dl);dl.connect(lp);lp.connect(fb);fb.connect(dl);lp.connect(master);
  const o=AC.createOscillator(),og=AC.createGain();o.type='sine';o.frequency.value=46;og.gain.value=.05;o.connect(og);og.connect(master);o.start();droneGain=og;
  // dron dissonan (dua nada hampir sama → kesan "beating" tak selesa), nadanya hanyut perlahan
  // tanpa corak tetap supaya telinga tak boleh agak biasa dengannya
  const d1=AC.createOscillator(),d2=AC.createOscillator(),dg=AC.createGain(),df=AC.createBiquadFilter();
  d1.type='sawtooth';d2.type='sawtooth';d1.frequency.value=63;d2.frequency.value=65.3;
  df.type='lowpass';df.frequency.value=320;dg.gain.value=.028;
  d1.connect(df);d2.connect(df);df.connect(dg);dg.connect(master);d1.start();d2.start();dissDroneGain=dg;
  function driftDrone(){if(!AC)return;const t=AC.currentTime;
    d1.frequency.linearRampToValueAtTime(rnd(48,80),t+rnd(6,14));d2.frequency.linearRampToValueAtTime(rnd(48,80)+rnd(1.2,3.4),t+rnd(6,14));
    dg.gain.linearRampToValueAtTime(rnd(.012,.05),t+rnd(3,8));
    setTimeout(driftDrone,rnd(6000,14000));}
  driftDrone();
  windGain=loopNoise(500,'lowpass',.12);
  const fo=AC.createOscillator(),ff=AC.createBiquadFilter();fo.type='sawtooth';fo.frequency.value=90;ff.type='lowpass';ff.frequency.value=220;
  fanGain=AC.createGain();fanGain.gain.value=0;fo.connect(ff);ff.connect(fanGain);fanGain.connect(master);fo.start();
  statGain=loopNoise(2400,'bandpass',0,1.2);
  holdGain=loopNoise(850,'bandpass',0,2.4); // bunyi tegang semasa tahan nafas
  mus.next=AC.currentTime+.2;setInterval(tickMusic,300);
  $('tapHint').style.display='none';
}
function piano(f,t,dur,g){
  const o1=AC.createOscillator(),o2=AC.createOscillator(),gn=AC.createGain(),lp2=AC.createBiquadFilter();
  o1.type='triangle';o2.type='sine';o1.frequency.value=f;o2.frequency.value=f*2;lp2.type='lowpass';lp2.frequency.value=1800;
  gn.gain.setValueAtTime(0,t);gn.gain.linearRampToValueAtTime(g,t+.012);gn.gain.exponentialRampToValueAtTime(.0001,t+dur);
  o1.connect(lp2);o2.connect(lp2);lp2.connect(gn);gn.connect(mus.bus);o1.start(t);o2.start(t);o1.stop(t+dur+.1);o2.stop(t+dur+.1);
}
function tickMusic(){
  if(!AC||!mus.on||AC.state!=='running')return;
  if(mus.next<AC.currentTime)mus.next=AC.currentTime+.1;
  while(mus.next<AC.currentTime+1){const c=CH[Math.floor(mus.step/8)%4],i=mus.step%8,t=mus.next;
    if(i===0)piano(c[0]/2,t,5,.3);if(i%2===0||Math.random()<.3)piano(c[[1,2,3,2,1,3,2,3][i]],t+.02,3.2,.13);mus.next+=.8;mus.step++;}
}
function setMusic(on){mus.on=false;if(mus.bus)mus.bus.gain.setTargetAtTime(0,AC.currentTime,.05);}

