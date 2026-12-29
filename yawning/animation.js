// S2: Why is yawning contagious? Edit SCENES to change timing or text.
(()=>{
const W=1080,H=1920,TAU=Math.PI*2;
const SCENES=[ // [start, background top, bottom, Hinglish, English]
[0,'#3d348b','#7678ed','Namaste Dosto! Yeh jamhai dekh kar aapko bhi aayi?','Namaste, friends! Did this yawn make you yawn too?'],
[6,'#006d77','#43aa8b','Ek ne li, phir doosre ne, phir teesre ne. Ise "contagious yawning" kehte hain.','One yawns, then another, then another. This is called contagious yawning.'],
[13,'#9d4edd','#ff7aa2','Sirf dekhna hi nahi, jamhai sunna ya uske baare mein padhna bhi kaafi ho sakta hai.','Not just seeing: hearing or even reading about a yawn can be enough.'],
[20,'#14213d','#3a5a98','Ek 2017 study mein, jinka motor cortex zyada excitable tha, unhe zyada jamhai aayi.','In a 2017 study, people with a more excitable motor cortex caught more yawns.'],
[28,'#9b2226','#ee6c4d','Aur maze ki baat: rokne ki koshish karne par ichchha aur badh gayi!','The fun part: trying to resist made the urge even stronger!'],
[36,'#1d3557','#2a9d8f','Ek theory: "mirror neurons" humein copy karwate hain. Yeh abhi saabit nahi hua hai.','One theory: "mirror neurons" make us copy. This is not yet proven.'],
[43,'#6a4c93','#f4a261','Kuch log ise empathy se jodte hain, lekin research ke nateeje mile-jule hain.','Some link it to empathy, but the research results are mixed.'],
[50,'#0077b6','#90e0ef','Bachchon mein yeh aam taur par 4 se 5 saal ki umar ke aas-paas dikhne lagta hai.','In children it usually starts showing around 4 to 5 years of age.'],
[55,'#3d348b','#f35b04','Aapne kitni baar jamhai li, Ji? Comment karein aur follow zaroor karein!','How many times did you yawn? Please comment and follow us!']];
const DUR=61;
const clamp=v=>Math.max(0,Math.min(1,v)),pop=v=>{v=clamp(v)-1;return 1+2.7*v*v*v+1.7*v*v};
const yawnAt=(t,s)=>t<s||t>s+3?0:Math.sin((t-s)/3*Math.PI);

function ball(x,px,py,r,c1,c2){const g=x.createRadialGradient(px-r*.35,py-r*.4,r*.1,px,py,r);g.addColorStop(0,c1);g.addColorStop(1,c2);x.fillStyle=g;x.beginPath();x.arc(px,py,r,0,TAU);x.fill()}
function blob(x,px,py,r,t,col){x.fillStyle=col;x.beginPath();for(let i=0;i<=60;i++){const a=i/60*TAU,k=r*(1+.08*Math.sin(3*a+t)+.05*Math.sin(5*a-t*1.4));x.lineTo(px+Math.cos(a)*k,py+Math.sin(a)*k)}x.fill()}
function line(x,pts,w,col){x.strokeStyle=col;x.lineWidth=w;x.lineCap='round';x.lineJoin='round';x.beginPath();pts.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.stroke()}
function text(x,s,px,py,size,col='#fff',max=920){x.font=`800 ${size}px system-ui,sans-serif`;x.fillStyle=col;x.textAlign='center';x.textBaseline='middle';
 const rows=[''];for(const w of s.split(' ')){const n=(rows.at(-1)+' '+w).trim();if(x.measureText(n).width>max&&rows.at(-1))rows.push(w);else rows[rows.length-1]=n}
 rows.forEach((r,i)=>x.fillText(r,px,py+i*size*1.25))}

// Original cartoon character. y = mouth opening 0..1
function face(x,px,py,s,y,skin,t,shirt){x.save();x.translate(px,py+Math.sin(t*2+px)*6);x.scale(s,s*(1+y*.08));
 x.fillStyle='rgba(0,0,0,.2)';x.beginPath();x.ellipse(0,330,230,35,0,0,TAU);x.fill();
 x.fillStyle=shirt;x.beginPath();x.roundRect(-170,170,340,160,[130,130,30,30]);x.fill();
 ball(x,-205,10,48,skin[0],skin[1]);ball(x,205,10,48,skin[0],skin[1]);ball(x,0,0,215,skin[0],skin[1]);
 x.fillStyle='#2b2140';x.beginPath();x.ellipse(0,-150,190,100,0,Math.PI,TAU);x.fill();
 for(const d of[-1,1]){if(y>.35)line(x,[[d*105,-55],[d*65,-35],[d*105,-18]],14,'#2b2140');else{ball(x,d*80,-35,34,'#fff','#e4e4f0');ball(x,d*80,-30,18,'#4a3f6b','#171027')}
  line(x,[[d*45,-95-y*20],[d*115,-105]],14,'#2b2140')}
 x.fillStyle='#5a1630';x.beginPath();x.ellipse(0,85+y*15,45+y*20,9+y*85,0,0,TAU);x.fill();
 if(y>.3){x.fillStyle='#ff6b81';x.beginPath();x.ellipse(0,85+y*75,40,y*22,0,0,TAU);x.fill()}
 x.restore()}

function brain(x,px,py,t,glow){[[-150,20,150],[0,-70,180],[160,0,155],[-50,90,145],[100,90,130]].forEach(b=>ball(x,px+b[0],py+b[1],b[2],'#ffc2d4','#e05780'));
 for(let i=0;i<5;i++){const a=i*1.3;x.strokeStyle='#b03a63';x.lineWidth=12;x.beginPath();x.arc(px-180+i*90,py+Math.sin(a)*70,60,a,a+2.4);x.stroke()}
 if(glow){x.globalAlpha=.55+.4*Math.sin(t*6);x.save();x.translate(px+20,py-120);x.rotate(.35);x.fillStyle='#ffd60a';x.beginPath();x.roundRect(-35,-105,70,220,35);x.fill();x.restore();x.globalAlpha=1;text(x,'Motor cortex',px,py-330,60,'#ffd60a')}}

const SK=[['#ffd7a8','#e59a6f'],['#d9a074','#a8643f'],['#f6c28b','#cc7f55']];
function visual(x,i,t,l){const hi=l==='hi';
 if(i===0){face(x,540,760,1.5,yawnAt(t,.8),SK[0],t,'#ffd166')}
 if(i===1){[[270,560],[780,780],[330,1080]].forEach((p,k)=>face(x,p[0],p[1],.75*pop(t*2-k*.3),yawnAt(t,.3+k*1.7),SK[k],t,['#ffd166','#ef476f','#118ab2'][k]));
  x.setLineDash([2,34]);line(x,[[460,560],[700,620]],16,'#fff');line(x,[[640,940],[510,1010]],16,'#fff');x.setLineDash([])}
 if(i===2){face(x,540,900,1.1,yawnAt(t,2.5),SK[1],t,'#06d6a0');
  for(let k=0;k<3;k++){x.strokeStyle='#fff';x.lineWidth=14;x.globalAlpha=1-((t+k/3)%1);x.beginPath();x.arc(180,520,60+((t+k/3)%1)*130,-.8,.8);x.stroke()}x.globalAlpha=1;
  x.fillStyle='#fff';x.beginPath();x.roundRect(580,380,360,220,40);x.fill();text(x,hi?'jamhaaaai':'yaaaawn',760,490,62,'#5a189a')}
 if(i===3){brain(x,540,830,t,true);for(let k=0;k<12;k++){const u=(t*.6+k/12)%1;ball(x,110+u*430,1180-u*420+Math.sin(u*9+k)*30,13,'#fff','#ffd60a')}}
 if(i===4){face(x,540,800,1.25,yawnAt(t,4.2),SK[2],t,'#ffd166');const v=clamp(t/6);
  x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.roundRect(140,1270,800,70,35);x.fill();x.fillStyle='#ffd60a';x.beginPath();x.roundRect(140,1270,70+730*v,70,35);x.fill();text(x,hi?'Jamhai ki ichchha':'Urge to yawn',540,1220,54)}
 if(i===5){const n=[[200,620],[450,800],[300,1070],[720,640],[860,900],[640,1080]];[[0,1],[1,2],[1,3],[3,4],[4,5],[1,5]].forEach(([a,b],k)=>{line(x,[n[a],n[b]],12,'#a8dadc');const u=(t*.8+k*.2)%1;ball(x,n[a][0]+(n[b][0]-n[a][0])*u,n[a][1]+(n[b][1]-n[a][1])*u,20,'#fff','#ffd60a')});
  n.forEach((p,k)=>ball(x,...p,62*pop(t*2-k*.2),'#ff99ac','#c9184a'));text(x,'?',540,450,230,'#ffd60a')}
 if(i===6){face(x,290,900,.85,yawnAt(t,.5),SK[0],t,'#ef476f');face(x,790,900,.85,yawnAt(t,2.8),SK[1],t,'#118ab2');
  const s=1+.12*Math.sin(t*5);x.save();x.translate(540,520);x.scale(s,s);x.fillStyle='#ef233c';x.beginPath();x.moveTo(0,110);x.bezierCurveTo(-220,-30,-100,-180,0,-60);x.bezierCurveTo(100,-180,220,-30,0,110);x.fill();text(x,'?',0,-10,100);x.restore()}
 if(i===7){face(x,540,900,.9*pop(t*1.5),yawnAt(t,1.5),SK[0],t,'#f15bb5');ball(x,540,460,150,'#fff','#caf0f8');text(x,'4–5',540,465,120,'#023e8a')}
 if(i===8){face(x,540,780,1.2,yawnAt(t,.5),SK[2],t,'#ffd166');text(x,'The Science Logic',540,1300,82,'#ffd60a')}}

function draw(x,t,l){let i=SCENES.findLastIndex(s=>t>=s[0]);const S=SCENES[i],u=t-S[0];
 const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,S[1]);g.addColorStop(1,S[2]);x.fillStyle=g;x.fillRect(0,0,W,H);
 for(let k=-1;k<20;k++){line(x,[[0,k*110+t*18%110],[W,k*110+t*18%110]],2,'rgba(255,255,255,.08)');line(x,[[k*110,0],[k*110,H]],2,'rgba(255,255,255,.08)')}
 blob(x,540,830,470,t,'rgba(255,255,255,.12)');blob(x,120,250,130,t+2,'rgba(255,255,255,.1)');blob(x,960,1650,220,t+4,'rgba(0,0,0,.12)');
 text(x,l==='hi'?'Jamhai "failti" kyun hai?':'Why is yawning contagious?',540,170,64);
 x.save();const z=.85+.15*pop(u*2.5);x.translate(540,850);x.scale(z,z);x.translate(-540,-850);visual(x,i,u,l);x.restore();
 x.fillStyle='rgba(15,10,40,.78)';x.beginPath();x.roundRect(60,1400,960,330,44);x.fill();
 text(x,S[l==='hi'?3:4],540,1480,54,'#fff',870);
 x.fillStyle='#ffd60a';x.fillRect(0,0,W*t/DUR,14)}

// All sound is synthesised here, so there are no external audio files.
function audio(ac,dest,t0){
 const master=ac.createDynamicsCompressor();master.connect(dest);
 function note(at,f,len,vol,type='sine',f2,to=master){const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t0+at);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t0+at+len);
  g.gain.setValueAtTime(0,t0+at);g.gain.linearRampToValueAtTime(vol,t0+at+Math.min(.03,len/4));g.gain.exponentialRampToValueAtTime(.001,t0+at+len);o.connect(g).connect(to);o.start(t0+at);o.stop(t0+at+len)}
 const chords=[[261.6,329.6,392],[220,261.6,329.6],[174.6,220,261.6],[196,246.9,293.7]],beat=.5;
 for(let b=0;b*beat<DUR-1;b++){const c=chords[Math.floor(b/8)%4],at=b*beat;
  note(at,c[[0,1,2,1][b%4]]*2,.4,.07,'triangle');
  if(b%4===0){note(at,c[0]/2,1.6,.12);c.forEach(f=>note(at,f,1.9,.025))}
  if(b%2)note(at,7000,.04,.012,'square')}
 function yawn(at,p=1){const o=ac.createOscillator(),f=ac.createBiquadFilter(),g=ac.createGain(),a=t0+at;o.type='sawtooth';f.type='bandpass';f.Q.value=4;
  o.frequency.setValueAtTime(170*p,a);o.frequency.linearRampToValueAtTime(300*p,a+.8);o.frequency.exponentialRampToValueAtTime(110*p,a+2.2);
  f.frequency.setValueAtTime(400,a);f.frequency.linearRampToValueAtTime(1100,a+1);f.frequency.linearRampToValueAtTime(350,a+2.2);
  g.gain.setValueAtTime(0,a);g.gain.linearRampToValueAtTime(.35,a+.7);g.gain.linearRampToValueAtTime(0,a+2.3);o.connect(f).connect(g).connect(master);o.start(a);o.stop(a+2.4)}
 [[.9],[6.4],[8.1,1.3],[9.8,.85],[15.6],[32.3],[43.6],[45.9,1.3],[51.6,1.7],[55.6]].forEach(a=>yawn(...a));
 SCENES.slice(1).forEach(s=>{note(s[0]-.15,200,.3,.15,'sine',1200);note(s[0]+.1,880,.15,.12)});
 for(let k=0;k<10;k++)note(20.5+k*.6,1400+k*60,.09,.06,'square')}

window.ANIM={title:'S2: Why is yawning contagious?',duration:DUR,draw,audio};
})();
