/* เพลงป๊อปแต่งขึ้นใหม่สำหรับเว็บนี้ และทำนองที่หมดลิขสิทธิ์แล้ว เรียบเรียงใหม่ทั้งหมด เล่นด้วยเสียงสังเคราะห์
   ทำนอง: โน้ต MIDI:จำนวนจังหวะ  ห้องละสี่จังหวะ คั่นด้วย |  เครื่องหมาย - คือหยุด */
const POP=(()=>{
const CH={C:[48,60,64,67],G:[43,59,62,67],Am:[45,57,60,64],Em:[40,59,64,67],F:[41,57,60,65],Dm:[50,57,62,65],Fj:[41,57,60,64],Em7:[40,55,59,62],Am7:[45,55,60,64],Dm7:[50,57,60,65],G7:[43,53,59,62],Cj:[48,55,59,64]};
const SONGS={
 5:{name:'หัวใจตึกตัก',bpm:120,lead:'pluck',kit:2,ch:'F G Em Am F G C C F G Em Am Dm G C C',
  mel:'69:.5 72:.5 72:.5 74:.5 72:1 69:1|71:.5 74:.5 74:.5 76:.5 74:1 71:1|71:.5 67:.5 71:.5 74:.5 76:1.5 74:.5|72:2 -:.5 69:.5 71:.5 72:.5|72:.75 72:.75 69:.5 72:1 77:1|76:.75 74:.75 71:.5 74:2|72:.5 76:.5 79:.5 76:.5 74:.5 72:.5 74:1|72:2 -:1 67:.5 72:.5|81:.75 79:.75 77:.5 76:.5 77:.5 72:1|79:.75 77:.75 76:.5 74:.5 76:.5 71:1|76:.5 76:.5 79:.5 76:.5 74:.75 71:1.25|72:.5 74:.5 76:1 -:.5 72:.5 76:.5 79:.5|81:.75 81:.75 79:.5 77:1 74:1|79:.75 79:.75 77:.5 74:1 71:1|72:.5 74:.5 76:.5 79:1 76:.5 74:.5 72:.5|72:1.5 -:.5 79:.5 -:.5 84:1'},
 6:{name:'ซิตี้ป๊อปคืนปีใหม่',bpm:106,lead:'bell',kit:2,ch:'Fj Em7 Am7 Am7 Fj Em7 Dm7 G Fj G Em7 Am7 Fj G Am7 Am7',
  mel:'-:.5 76:.5 76:.5 74:.5 72:1 69:1|71:.5 72:.5 71:.5 67:.5 67:2|-:.5 69:.5 72:.5 74:.5 76:1 79:1|76:1.5 74:.5 72:2|-:.5 81:.5 79:.5 76:.5 76:1 72:1|74:.5 76:.5 74:.5 71:.5 67:2|69:.5 72:.5 74:.5 77:.5 76:1 74:1|74:.5 71:.5 74:1 79:2|81:1 79:.5 76:1.5 72:1|79:1 76:.5 74:1.5 71:1|76:1 74:.5 71:1.5 67:1|69:.5 72:.5 76:1 72:2|81:1 79:.5 76:1.5 84:1|83:1 79:.5 74:1.5 76:1|76:.5 74:.5 72:1 69:2|-:4'},
 7:{name:'โลไฟนมอุ่น',bpm:78,lead:'kal',kit:1,sw:.12,ch:'Dm7 G7 Cj Am7 Dm7 G7 Cj Cj',
  mel:'77:1 76:.5 74:.5 72:1 69:1|71:1.5 74:.5 67:2|76:1 74:.5 72:.5 71:1 67:1|72:1.5 71:.5 69:2|69:.5 72:.5 74:1 77:1 81:1|79:1 77:.5 74:.5 71:2|72:.5 74:.5 76:1 79:2|76:4'},
 8:{name:'เกม 8 บิต',bpm:148,lead:'chip',kit:2,ch:'C Am F G C Am F G F G Em Am Dm G C C',
  mel:'72:.5 76:.5 79:.5 76:.5 84:1 79:1|81:.5 79:.5 76:.5 79:.5 76:2|77:.5 81:.5 84:.5 81:.5 79:.5 77:.5 72:1|74:.5 79:.5 83:.5 79:.5 74:2|72:.5 76:.5 79:.5 76:.5 84:1 86:1|88:.5 86:.5 84:.5 81:.5 76:2|77:.5 79:.5 81:1 84:1 81:1|79:.5 77:.5 74:.5 71:.5 79:2|81:1 81:.5 84:.5 81:1 77:1|79:1 79:.5 83:.5 79:1 74:1|76:.5 79:.5 83:1 79:1 76:1|84:.5 83:.5 81:.5 79:.5 76:2|77:.5 76:.5 74:.5 77:.5 81:1 77:1|79:.5 77:.5 74:.5 79:.5 83:2|84:.5 79:.5 76:.5 79:.5 84:2|72:1 76:1 84:2'},
 9:{name:'Jingle Bells',bpm:132,lead:'bell',kit:3,ch:'C C C C F C Dm G C C C C F C G C',
  mel:'76:1 76:1 76:2|76:1 76:1 76:2|76:1 79:1 72:1.5 74:.5|76:4|77:1 77:1 77:1.5 77:.5|77:1 76:1 76:1 76:.5 76:.5|76:1 74:1 74:1 76:1|74:2 79:2|76:1 76:1 76:2|76:1 76:1 76:2|76:1 79:1 72:1.5 74:.5|76:4|77:1 77:1 77:1.5 77:.5|77:1 76:1 76:1 76:.5 76:.5|79:1 79:1 77:1 74:1|72:4'},
 11:{name:'The Entertainer',bpm:84,lead:'piano',kit:0,cb:2,ch:'C C C F C C G G C C C F C G C C C C C F C C G G F C Dm G C G C C',
  mel:'76:.25 84:.5 76:.25 84:.5 76:.25 84:1.25 84:.25 86:.25 87:.25 88:.25|84:.25 86:.25 88:.5 83:.25 86:.5 84:1 -:.25 74:.25 75:.25 76:.25 -:.25|76:.25 84:.5 76:.25 84:.5 76:.25 84:1.25 -:.25 81:.25 79:.25 78:.25|81:.25 84:.25 88:.5 86:.25 84:.25 81:.25 86:1.25 74:.25 75:.25 76:.25 -:.25|76:.25 84:.5 76:.25 84:.5 76:.25 84:1.25 84:.25 86:.25 87:.25 88:.25|84:.25 86:.25 88:.5 83:.25 86:.5 84:1.75 84:.25 86:.25|88:.25 84:.25 86:.25 88:.5 84:.25 86:.25 84:.25 88:.25 84:.25 86:.25 88:.5 84:.25 86:.25 84:.25|88:.25 84:.25 86:.25 88:.5 83:.25 86:.5 84:2'},
 10:{name:'Canon ฉบับป๊อป',bpm:92,lead:'pluck',kit:1,cb:2,once:1,ch:'C G Am Em F C F G C G Am Em F C F G C G Am Em F C F G C G Am Em F C F G C C',
  mel:'76:2 74:2|72:2 71:2|69:2 67:2|69:2 71:2|72:2 71:2|69:2 67:2|65:2 64:2|65:2 62:2|72:1 76:1 79:1 77:1|76:1 72:1 76:1 74:1|72:1 69:1 72:1 67:1|65:1 69:1 67:1 65:1|79:.5 76:.25 77:.25 79:.5 76:.25 77:.25 79:.25 67:.25 69:.25 71:.25 72:.25 74:.25 76:.25 77:.25|76:.5 72:.25 74:.25 76:.5 64:.25 65:.25 67:.25 69:.25 67:.25 65:.25 67:.25 64:.25 65:.25 67:.25|65:.5 69:.25 67:.25 65:.5 64:.25 62:.25 64:.25 62:.25 60:.25 62:.25 64:.25 65:.25 67:.25 69:.25|65:.5 69:.25 67:.25 69:.5 71:.25 72:.25 67:.25 69:.25 71:.25 72:.25 74:.25 76:.25 77:.25 79:.25|76:4'}};
const hz=m=>440*2**((m-69)/12);
function play(ac,g,t0,n){const s=SONGS[n],q=60/s.bpm,chip=s.lead==='chip';let end=t0;
  const mix=ac.createDynamicsCompressor();mix.threshold.value=-14;mix.ratio.value=4;const lvl=ac.createGain();lvl.gain.value=2.4;mix.connect(lvl).connect(g);
  const echo=ac.createDelay(1),fb=ac.createGain(),wet=ac.createGain();echo.delayTime.value=q*.75;fb.gain.value=.28;wet.gain.value=.22;echo.connect(fb).connect(echo);echo.connect(wet).connect(mix);
  const nb=ac.createBuffer(1,ac.sampleRate*.3,ac.sampleRate),nd=nb.getChannelData(0);for(let i=0,r=7;i<nd.length;i++){r=r*16807%2147483647;nd[i]=r/1073741823.5-1}
  const osc=(type,f,t,d,v,to,a=.006,det=0)=>{const o=ac.createOscillator(),e=ac.createGain();o.type=type;o.frequency.value=f;o.detune.value=det;e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(v,t+a);e.gain.exponentialRampToValueAtTime(.0008,t+Math.max(a+.03,d));o.connect(e).connect(to);o.start(t);o.stop(t+d+.05);return o};
  const noise=(t,d,v,type,f)=>{const b=ac.createBufferSource(),e=ac.createGain(),l=ac.createBiquadFilter();b.buffer=nb;l.type=type;l.frequency.value=f;e.gain.setValueAtTime(v,t);e.gain.exponentialRampToValueAtTime(.0008,t+d);b.connect(l).connect(e).connect(mix);b.start(t);b.stop(t+d+.02)};
  const lead=(m,t,d)=>{const f=hz(m),v=.3;for(const to of[mix,echo]){const w=to===mix?1:.6;
    if(s.lead==='pluck'){osc('triangle',f,t,Math.min(1.1,d+.35),v*w,to);osc('sine',f*2,t,.25,v*.35*w,to);osc('triangle',f,t,Math.min(.9,d+.2),v*.35*w,to,.006,9)}
    else if(s.lead==='bell'){osc('sine',f,t,d+.7,v*w,to);osc('sine',f*3.01,t,.35,v*.22*w,to);osc('triangle',f*2,t,.5,v*.18*w,to)}
    else if(s.lead==='piano'){osc('triangle',f,t,d+.35,v*w,to,.003);osc('triangle',f,t,d+.3,v*.6*w,to,.003,14);osc('sine',f*2.01,t,.4,v*.4*w,to,.002);osc('sine',f*4.03,t,.12,v*.2*w,to,.001)}
    else if(s.lead==='kal'){osc('sine',f,t,1.3,v*1.15*w,to,.004);osc('sine',f*5.4,t,.07,v*.3*w,to,.002);osc('triangle',f,t,.4,v*.25*w,to)}
    else{const o=osc('square',f,t,d*.95,v*.34*w,to,.003)}}};
  const kick=t=>{const o=osc('sine',130,t,.26,.62,mix,.003);o.frequency.exponentialRampToValueAtTime(46,t+.11)};
  const clap=t=>{for(const x of[0,.012,.026])noise(t+x,.1,.17,'bandpass',1700)},hat=(t,v)=>noise(t,.045,v,'highpass',7500),bell=t=>{for(const f of[5200,6400,7900])osc('sine',f,t,.09,.028,mix,.002)};
  const ch=s.ch.split(' '),cb=s.cb||4;
  for(let r=0;r<(s.once?1:2);r++){let b=0;
    for(const bar of s.mel.split('|'))for(const v of bar.split(' ')){const[m,l]=v.split(':'),d=+l,off=s.sw&&b%1===.5?s.sw:0;if(m!=='-'){lead(+m,t0+(b+off)*q,d*q);if(r&&!chip&&d>=1)osc('sine',hz(+m+12),t0+(b+off)*q,.5,.05,mix)}b+=d}
    ch.forEach((c,i)=>{const[bass,...h]=CH[c],t=t0+i*cb*q;
      for(const[k,l,o]of !s.kit?[[0,.5,0],[1,.5,7]]:cb===2?[[0,1.4,0],[1.5,.4,12]]:s.kit===1?[[0,1.8,0],[2.5,1.2,0]]:[[0,.7,0],[1.5,.4,12],[2,.7,0],[3.5,.4,12]]){osc(chip?'square':'triangle',hz(bass+o-(bass>47?12:0)),t+k*q,l*q+.12,chip?.13:.34,mix)}
      const hits=!s.kit?[.5,1.5]:s.kit===1?(cb===2?[0,1]:[0,1.5,3]):s.kit===3?[1,3]:[.5,1.5,2.5,3.5];for(const k of hits)h.forEach((m,j)=>{osc(chip?'square':'triangle',hz(m),t+k*q+(s.kit===1?j*.018:0),s.kit===1?q*1.5:.24,chip?.035:.085,mix);if(!chip)osc('sine',hz(m+12),t+k*q,.2,.022,mix)});
      if(chip)for(let k=0;k<8;k++)osc('square',hz(h[k%3]+12),t+k*q/2,.09,.03,mix)});
    for(let k=0;k<b;k++){const t=t0+k*q,B=k%4;if(!s.kit||r===0&&k<4&&s.kit!==3)continue;
      if(s.kit===1){if(B===0||B===2)kick(t);if(B%2)clap(t);hat(t,.05);hat(t+(.5+(s.sw||0))*q,.035)}
      else if(s.kit===3){bell(t);bell(t+q/2);if(B%2===0)kick(t);else clap(t)}
      else{kick(t);if(B%2)clap(t);hat(t+q/2,.09);if(r)hat(t+q/4,.03)}}
    t0+=b*q;end=t0}
  return end+.8}
return{SONGS,CH,play}})();
