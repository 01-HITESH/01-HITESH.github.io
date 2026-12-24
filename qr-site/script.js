const $=id=>document.getElementById(id), cv=$('qr'), ctx=cv.getContext('2d');
let color='#0b3d22', shape='square', qr=null, raf=0;

function draw(animate){
  cancelAnimationFrame(raf);
  const n=qr.getModuleCount(), s=1024/(n+8), cells=[];
  ctx.fillStyle='#fff';ctx.fillRect(0,0,1024,1024);ctx.fillStyle=color;
  for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(qr.isDark(r,c))cells.push([r,c]);
  if(animate)cells.sort((a,b)=>Math.hypot(a[0]-n/2,a[1]-n/2)-Math.hypot(b[0]-n/2,b[1]-n/2));
  const step=animate&&!matchMedia('(prefers-reduced-motion:reduce)').matches?Math.ceil(cells.length/45):cells.length;
  let i=0;
  (function frame(){
    for(const [r,c] of cells.slice(i,i+=step)){
      const x=(c+4)*s,y=(r+4)*s;
      const finder=(r<7&&(c<7||c>=n-7))||(r>=n-7&&c<7);
      if(shape==='dot'&&!finder){ctx.beginPath();ctx.arc(x+s/2,y+s/2,s*.47,0,7);ctx.fill();}
      else ctx.fillRect(x,y,s+.6,s+.6);
    }
    if(i<cells.length)raf=requestAnimationFrame(frame);
  })();
}

let quiet=false,last='',timer=0;
function fail(text){
  if(quiet)return;
  $('msg').textContent=text;
  const el=$('url');el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake');
}

function make(auto){
  clearTimeout(timer);quiet=auto===true;
  let v=$('url').value.trim();
  if(!v)return fail('Paste a link first.');
  if(/^javascript:/i.test(v))return fail('Script links aren’t supported.');
  const hasScheme=/^[a-z][a-z0-9+.-]*:(?!\d)/i.test(v);
  if(!hasScheme){
    if(/\s/.test(v)||!/[.:\/]/.test(v))return fail('That doesn’t look like a link. Try example.com.');
    v='https://'+v;
  }
  if(!window.qrcode)return fail('The QR library didn’t load. Check your connection and reload.');
  qrcode.stringToBytes=qrcode.stringToBytesFuncs['UTF-8'];
  let made=null;
  for(const level of ['M','L']){
    try{const q=qrcode(0,level);q.addData(v,'Byte');q.make();made=q;break;}catch(e){}
  }
  if(!made)return fail('This link is too long for one QR code. Use a link shortener.');
  if(quiet&&v===last)return;
  last=v;qr=made;
  $('result').hidden=false;
  $('msg').textContent='Done! Scan it with your phone camera.';
  $('link').textContent=v;
  const st=$('stage');st.classList.remove('scan');st.classList.remove('flip');void st.offsetWidth;st.classList.add('scan','flip');
  draw(true);
  if(!quiet)burst($('go'));
  if(downloads)$('save').hidden=false;
}

$('go').onclick=()=>make();
$('url').oninput=e=>{
  clearTimeout(timer);
  if(!$('url').value.trim()){$('result').hidden=true;$('msg').textContent='';last='';return;}
  timer=setTimeout(()=>make(true),e.inputType==='insertFromPaste'?0:600);
};
$('url').onkeydown=e=>{if(e.key==='Enter')make()};

function pick(box,btn){[...box.children].forEach(b=>b.setAttribute('aria-pressed',b===btn));if(qr)draw(true)}
[['Forest','#0b3d22'],['Black','#000000'],['Bark','#5a3210'],['Lagoon','#0a4f66'],['Berry','#8c1140']].forEach(([name,hex],i)=>{
  const b=document.createElement('button');
  b.className='sw';b.style.background=hex;b.title=name;b.setAttribute('aria-label',name);b.setAttribute('aria-pressed',i===0);
  b.onclick=()=>{color=hex;pick($('colors'),b)};
  $('colors').append(b);
});
[...$('shapes').children].forEach(b=>b.onclick=()=>{shape=b.dataset.s;pick($('shapes'),b)});


// Placeholder pattern before the first link
ctx.fillStyle='#fff';ctx.fillRect(0,0,1024,1024);ctx.fillStyle='#cfe3cf';
for(const [x,y] of [[120,120],[664,120],[120,664]]){ctx.fillRect(x,y,240,240);ctx.clearRect(x+40,y+40,160,160);ctx.fillRect(x+80,y+80,80,80)}

for(let i=0;i<55;i++){
  const f=document.createElementNS('http://www.w3.org/2000/svg','circle');
  f.setAttribute('class','flake');f.setAttribute('cx',(i*149)%800);f.setAttribute('cy',-20);f.setAttribute('r',2+i%3);
  f.style.animationDuration=7+i%7+'s';f.style.animationDelay=-(i*1.7%14)+'s';
  $('flakes').append(f);
}
function setScene(name){
  document.body.dataset.scene=name;
  $('theme').textContent=name==='snow'?'🌴 Switch to jungle':'❄️ Switch to snow';
  try{localStorage.setItem('scene',name)}catch(e){}
}
let saved='snow';try{saved=localStorage.getItem('scene')||'snow'}catch(e){}
setScene(saved);
$('theme').onclick=()=>setScene(document.body.dataset.scene==='snow'?'jungle':'snow');

const NS='http://www.w3.org/2000/svg';
let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
function tuft(x,y,rx,ry,col,n=130){
  let l='',d='';
  for(let i=0;i<n;i++){
    const a=rnd()*6.283,r=Math.sqrt(rnd())*.98,px=x+Math.cos(a)*rx*r,py=y+Math.sin(a)*ry*r;
    const p=`M${px.toFixed(1)} ${py.toFixed(1)}q${(Math.cos(a)*3).toFixed(1)} ${(Math.sin(a)*3).toFixed(1)} ${(Math.cos(a)*7*r).toFixed(1)} ${(Math.sin(a)*7*r+2).toFixed(1)}`;
    i%2?l+=p:d+=p;
  }
  return `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${col}"/><path d="${d}" stroke="${col}" stroke-width="1.8" fill="none"/><path d="${d}" stroke="#000" opacity=".22" fill="none"/><path d="${l}" stroke="#fff" opacity=".3" fill="none"/>`;
}
const eye=x=>`<ellipse cx="${x}" cy="55" rx="6" ry="6.5" fill="#2a1608"/><g class="pupil"><circle cx="${x}" cy="55" r="3.6" fill="#000"/><circle cx="${x+1.8}" cy="53" r="1.6" fill="#fff"/></g><path class="lid" d="M${x-7} 55q7 -9 14 0q-7 9-14 0" />`;
function animal(o){
  const E=(x,y,rx,ry,f,x2='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${x2}/>`;
  const soft=(x,y,rx,ry,c)=>E(x,y,rx,ry,c,'stroke="#3a2010" stroke-opacity=".3" stroke-width="1.2"')+E(x,y,rx,ry,'url(#lit)');
  const eye=x=>E(x,56,9.5,10.5,'#1d0f08')+`<g class="pupil">${E(x,58,7,7,'url(#iris)')}<circle cx="${x}" cy="57" r="4.2" fill="#0b0503"/><circle cx="${x+3}" cy="52.5" r="2.8" fill="#fff"/><circle cx="${x-3}" cy="60" r="1.2" fill="#fff"/></g>`+E(x,56,9.5,10.5,o.patch||o.face||o.fur,'class="lid"');
  const limb=o.limb||o.fur;
  const paw=x=>o.beak?E(x,139,17,8,'#f7a128')+E(x,137,11,3,'#ffc766'):soft(x,136,16,11,limb,14)+E(x,140,7,4.5,'#b9786f')+[-7,0,7].map(i=>E(x+i,133,2.6,2.2,'#b9786f')).join('');
  return `<defs><radialGradient id="lit" cx=".38" cy=".28" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#2a1205" stop-opacity=".42"/></radialGradient><radialGradient id="iris"><stop offset=".3" stop-color="#3a1c0a"/><stop offset="1" stop-color="#b8732c"/></radialGradient></defs>`
  +E(100,146,50,6,'#000','opacity=".25"')+soft(100,108,36,33,o.fur,90)+soft(100,115,23,23,o.belly||o.muzzle,30)
  +`<g class="leg a">${paw(72)}</g><g class="leg b">${paw(128)}</g><g class="arm a">${soft(68,108,11,22,limb)}</g><g class="arm b">${soft(132,108,11,22,limb)}</g><g class="head">`
  +(o.mane?soft(100,56,56,52,o.mane,200):'')
  +(o.ears||[66,134].map(x=>soft(x,24,15,15,o.ear||o.fur,12)+E(x,26,8,8,'#d99a8c')).join(''))
  +soft(100,56,45,39,o.face||o.fur,110)+(o.patch?soft(81,57,15,17,o.patch,10)+soft(119,57,15,17,o.patch,10):'')
  +eye(81)+eye(119)+E(68,74,8,5,'#ff7a8a','opacity=".35"')+E(132,74,8,5,'#ff7a8a','opacity=".35"')
  +(o.beak?'<path d="M89 68Q100 62 111 68Q106 80 100 86Q94 80 89 68Z" fill="#f7a128"/><path d="M92 71q8 4 16 0" stroke="#a85f0c" fill="none"/>'
    :soft(100,79,20,14,o.muzzle,14)+'<path d="M92 72q8-5 16 0q-3 8-8 8t-8-8Z" fill="#2a1512"/>'+E(97,72,3,1.6,'#fff','opacity=".6"')+'<path d="M100 80v5m-8 1q4 6 8-1q4 7 8 1" fill="none" stroke="#4a2418" stroke-width="1.8" stroke-linecap="round"/>')
  +'</g>';
}
const ANIMALS={
  lion:['🦁','Lion',{fur:'#d3953f',mane:'#8a4a18',muzzle:'#f1d9ac',food:'🍖'}],
  bear:['🐻','Bear',{fur:'#6f431f',muzzle:'#c49a6c',food:'🍯'}],
  polar:['🐻‍❄️','Polar bear',{fur:'#e8eef3',muzzle:'#f8f6f0',food:'🐟'}],
  panda:['🐼','Panda',{fur:'#efeee8',limb:'#26231f',ear:'#26231f',patch:'#2b2722',muzzle:'#f6f4ee',food:'🎋'}],
  penguin:['🐧','Penguin',{fur:'#222b40',belly:'#f4f1e8',face:'#222b40',patch:'#f4f1e8',ears:' ',beak:true,food:'🐟'}],
  owl:['🦉','Owl',{fur:'#80522a',belly:'#e3c99c',face:'#a5743f',patch:'#f1e0bd',beak:true,food:'🐛',ears:'<path d="M66 45L62 10L92 32ZM134 45L138 10L108 32Z" fill="#6c421f"/>'}]
};
for(const k in ANIMALS){const [i,n,o]=ANIMALS[k];ANIMALS[k]=[i,n,animal(o)+`<text class="food" x="100" y="140">${o.food}</text><g class="bowl"><path d="M74 128h52q-4 18-26 18t-26-18" fill="#b5523b"/><ellipse cx="100" cy="128" rx="26" ry="5" fill="#7fd0f5"/></g><text class="ball" x="168" y="140">⚽</text>`];}
function setAnimal(k){
  if(!ANIMALS[k])k='penguin';
  $('pet').innerHTML=ANIMALS[k][2];$('pet').setAttribute('aria-label',ANIMALS[k][1]);
  $('animals').value=k;
  try{localStorage.setItem('animal',k)}catch(x){}
}
for(const [k,[icon,name]] of Object.entries(ANIMALS))$('animals').add(new Option(icon+' '+name,k));
$('animals').onchange=e=>setAnimal(e.target.value);
let pet='penguin';try{pet=localStorage.getItem('animal')||pet}catch(x){}
setAnimal(pet);

let calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
try{const m=localStorage.getItem('motion');if(m)calm=m==='off'}catch(e){}
function motion(){document.body.classList.toggle('calm',calm);$('motion').textContent=calm?'▶ Motion off':'✨ Motion on'}
$('motion').onclick=()=>{calm=!calm;try{localStorage.setItem('motion',calm?'off':'on')}catch(e){}motion();if(!calm&&!document.body.classList.contains('has3d'))wander()};
motion();
function burst(from){
  if(calm)return;
  const r=from.getBoundingClientRect(),icons=document.body.dataset.scene==='snow'?['❄️','✨','⛄']:['🍃','✨','🌿'];
  for(let i=0;i<36;i++){
    const b=document.createElement('span');b.className='bit';b.textContent=icons[i%3];
    b.style.left=r.left+r.width/2+'px';b.style.top=r.top+'px';document.body.append(b);
    const a=i/36*6.28,d=90+Math.random()*190;
    b.animate([{transform:'none',opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d+90}px) rotate(${d*2}deg)`,opacity:0}],{duration:900+Math.random()*700,easing:'cubic-bezier(.2,.7,.4,1)'}).onfinish=()=>b.remove();
  }
}
if(!calm&&matchMedia('(hover:hover)').matches){
  addEventListener('pointermove',e=>{
    document.querySelector('.scene').style.translate=`${(.5-e.clientX/innerWidth)*24}px ${(.5-e.clientY/innerHeight)*14}px`;
  });
  document.querySelectorAll('.card').forEach(c=>{
    c.onpointermove=e=>{const r=c.getBoundingClientRect();c.style.transform=`perspective(900px) rotateY(${((e.clientX-r.left)/r.width-.5)*5}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*5}deg)`};
    c.onpointerleave=()=>c.style.transform='';
  });
}

function setTime(t){
  document.body.dataset.time=t;
  $('time').textContent=t==='day'?'🌙 Night':'☀️ Day';
  try{localStorage.setItem('time',t)}catch(e){}
}
let time=matchMedia('(prefers-color-scheme:dark)').matches?'night':'day';
try{time=localStorage.getItem('time')||time}catch(e){}
setTime(time);
$('time').onclick=()=>setTime(document.body.dataset.time==='day'?'night':'day');

const roam=$('roam');let px=20,py=innerHeight-150;
roam.style.transform=`translate(${px}px,${py}px)`;
let busy=0,walk;
function spot(){
  const w=roam.offsetWidth,wide=innerWidth>900,left=wide?innerWidth*.54:0;
  return [left+Math.random()*Math.max(0,innerWidth-left-w),innerHeight-w*.8-(wide?70:110)-Math.random()*50];
}
function place(x,y){px=x;py=y;roam.style.transform=`translate(${x}px,${y}px)`}
function wander(){
  clearTimeout(busy);
  if(calm)return;
  const [x,y]=spot();roam.classList.add('walking');
  walk=roam.animate([{transform:`translate(${px}px,${py}px)`},{transform:`translate(${x}px,${y}px)`}],{duration:Math.max(1200,Math.hypot(x-px,y-py)*9),easing:'ease-in-out'});
  place(x,y);
  walk.onfinish=()=>{roam.classList.remove('walking');activity(wander)};
}
place(...spot());addEventListener('resize',()=>place(...spot()));
if(!calm)busy=setTimeout(wander,2500);

let audio=null,soundOn=false,raining=false,bed,bedGain,bedFilter,noiseBuf;
function noise(t,dur,freq,vol,type='bandpass'){
  const s=audio.createBufferSource(),f=audio.createBiquadFilter(),g=audio.createGain(),at=audio.currentTime+t;
  s.buffer=noiseBuf;s.loop=true;f.type=type;f.frequency.value=freq;
  g.gain.setValueAtTime(.001,at);g.gain.linearRampToValueAtTime(vol,at+dur*.15);g.gain.exponentialRampToValueAtTime(.001,at+dur);
  s.connect(f).connect(g).connect(audio.destination);s.start(at,Math.random());s.stop(at+dur);
}
function tone(f,to,t,dur,type='sine',vol=.1){
  const o=audio.createOscillator(),g=audio.createGain(),at=audio.currentTime+t;
  o.type=type;o.frequency.setValueAtTime(f,at);o.frequency.exponentialRampToValueAtTime(to,at+dur);
  g.gain.setValueAtTime(.001,at);g.gain.linearRampToValueAtTime(vol,at+dur*.2);g.gain.exponentialRampToValueAtTime(.001,at+dur);
  o.connect(g).connect(audio.destination);o.start(at);o.stop(at+dur);
}
function voice(k){
  if(k==='lion'){tone(170,65,0,1.3,'sawtooth',.14);noise(0,1.3,300,.35,'lowpass')}
  else if(k==='bear'||k==='polar'){tone(120,80,0,.6,'sawtooth',.1);noise(.1,.6,450,.2,'lowpass')}
  else if(k==='owl'){tone(390,350,0,.35);tone(360,310,.5,.6)}
  else if(k==='penguin'){for(let i=0;i<3;i++)tone(520,380,i*.22,.18,'sawtooth',.06)}
  else for(let i=0;i<2;i++)tone(700,520,i*.35,.28,'triangle');
}
function play(act){
  if(!soundOn)return;
  if(act==='trick'||act==='play')voice($('animals').value);
  for(let i=0;i<7;i++){
    if(act==='eat')noise(i*.33+Math.random()*.08,.12,1500+Math.random()*1500,.25);
    if(act==='drink')tone(320+Math.random()*120,900,i*.3,.09);
  }
}
function ambience(){
  if(!audio)return;
  const snow=document.body.dataset.scene==='snow',rain=raining&&!snow;
  bedFilter.type=snow?'bandpass':'lowpass';bedFilter.frequency.value=snow?420:rain?3200:600;
  bedGain.gain.setTargetAtTime(soundOn?(rain?.16:snow?.1:.03):0,audio.currentTime,.4);
}
function startAudio(){
  audio=new AudioContext();
  noiseBuf=audio.createBuffer(1,audio.sampleRate*3,audio.sampleRate);
  const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  bed=audio.createBufferSource();bed.buffer=noiseBuf;bed.loop=true;bedFilter=audio.createBiquadFilter();bedGain=audio.createGain();bedGain.gain.value=0;
  bed.connect(bedFilter).connect(bedGain).connect(audio.destination);bed.start();
  setInterval(()=>{
    if(!soundOn)return;
    const snow=document.body.dataset.scene==='snow',night=document.body.dataset.time==='night';
    if(snow){if(Math.random()<.3)noise(0,3,300+Math.random()*400,.08)}
    else if(raining){for(let i=0;i<8;i++)tone(1200+Math.random()*1800,600,Math.random(),.04,'sine',.025)}
    else if(night){for(let i=0;i<6;i++)tone(4200,4100,i*.07,.04,'sine',.03)}
    else if(Math.random()<.6){const f=1800+Math.random()*1500;for(let i=0;i<3;i++)tone(f,f*1.4,i*.13,.09,'sine',.04)}
  },1100);
}
$('sound').onclick=()=>{
  soundOn=!soundOn;if(!audio)startAudio();audio.resume();ambience();
  $('sound').textContent=soundOn?'🔊 Sound on':'🔈 Sound off';
};
$('rain').onclick=()=>{
  raining=!raining;$('rain').setAttribute('aria-pressed',raining);
  if(raining&&document.body.dataset.scene==='snow')$('theme').click();
  if(raining&&!soundOn)$('sound').click();else ambience();
};
new MutationObserver(ambience).observe(document.body,{attributes:true,attributeFilter:['data-scene','data-time']});
document.querySelectorAll('#acts [data-a]').forEach(b=>b.onclick=()=>window.command?.(b.dataset.a));
document.addEventListener('pointerdown',e=>{
  const b=e.target.closest('button');if(!b||calm)return;
  b.animate([{transform:'scale(1)'},{transform:'scale(.82,1.12)'},{transform:'scale(1.12,.9)'},{transform:'scale(1)'}],450);
});

function activity(done,act){
  act=act||['eat','drink','play','trick'][Math.random()*4|0];
  clearTimeout(busy);roam.classList.remove('eat','drink','play','trick');
  roam.dataset.k=$('animals').value;void roam.offsetWidth;roam.classList.add(act);play(act);
  busy=setTimeout(()=>{roam.classList.remove(act);done()},3600);
}
addEventListener('pointermove',e=>{
  const r=roam.getBoundingClientRect(),a=Math.atan2(e.clientY-r.top-r.height*.35,e.clientX-r.left-r.width/2);
  roam.querySelectorAll('.pupil').forEach(p=>p.style.transform=`translate(${Math.cos(a)*2.2}px,${Math.sin(a)*2.2}px)`);
});
const scene=document.querySelector('.scene');
function add(parent,tag,attrs){const n=document.createElementNS(NS,tag);for(const a in attrs)n.setAttribute(a,attrs[a]);parent.append(n);return n}
const forest=add(scene,'g',{class:'jungle'});
['🐘','🦌','🐒'].forEach((t,i)=>add(forest,'text',{class:'far',y:500+i*14,'font-size':52-i*8,style:`animation-duration:${38+i*13}s;animation-delay:-${i*17}s`}).textContent=t);
let trees='';
for(const x of [15,95,175,625,715,790]){
  trees+=`<path d="M${x-9} 600Q${x+4} 480 ${x-3} 380h9Q${x+1} 490 ${x+12} 600Z" fill="#4a2f1d"/>`;
  for(let i=0;i<5;i++)trees+=tuft(x+rnd()*90-45,350+rnd()*80,42,26,['#1f6b34','#2d8a43','#17532a'][i%3],90);
}
for(let x=0;x<=800;x+=65)trees+=tuft(x,590+rnd()*14,46,30,x%130?'#1c5c2c':'#2f7d36',110);
for(let x=40;x<800;x+=130)for(let a=-3;a<=3;a++)trees+=`<path d="M${x} 600q${a*8} -60 ${a*24} -${58-Math.abs(a)*9}" stroke="#48a14a" stroke-width="5" fill="none" stroke-linecap="round"/>`;
add(forest,'g',{}).innerHTML=trees;
for(let i=0;i<5;i++){
  const b=add(scene,'g',{class:'bird',style:`animation-duration:${14+i*4}s;animation-delay:-${i*5}s`});
  add(b,'path',{class:'wing',d:`M0 ${110+i*38}q9-10 18 0q9-10 18 0`});
}
if(window.THREE){try{
const T=THREE,cv3=document.createElement('canvas');cv3.id='land';document.body.prepend(cv3);
const gl=new T.WebGLRenderer({canvas:cv3,alpha:true,antialias:true});gl.setPixelRatio(Math.min(devicePixelRatio,2));
const world=new T.Scene(),cam=new T.PerspectiveCamera(45,1,1,400);world.fog=new T.Fog(0,45,140);
const sun=new T.DirectionalLight(),amb=new T.AmbientLight();sun.position.set(-14,26,18);world.add(sun,amb);
gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap;
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.radius=4;
Object.assign(sun.shadow.camera,{left:-30,right:30,top:30,bottom:-30,far:100});
const M=c=>new T.MeshStandardMaterial({color:c,roughness:.65});
const ball=new T.SphereGeometry(1,48,32);
const part=(g,m,x,y,z,sx,sy=sx,sz=sx,geo=ball)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);g.add(o);return o};
const rockM=new T.MeshStandardMaterial({vertexColors:true,roughness:1}),groundM=M(0),leafM=M(0),leaf2=M(0),trunkM=M('#5b3a22');
const geo=new T.PlaneGeometry(220,60,160,60);geo.rotateX(-Math.PI/2);
const pos=geo.attributes.position,hs=[];
for(let i=0;i<pos.count;i++){
  const x=pos.getX(i),z=pos.getZ(i);let h=0,a=12,f=.06;
  for(let o=0;o<5;o++){h+=a*(1-Math.abs(Math.sin(x*f+Math.cos(z*f*1.4)*2+o)));a*=.46;f*=2.1}
  h*=Math.max(0,1-Math.abs(z)/30);pos.setY(i,h);hs.push(h);
}
geo.computeVertexNormals();geo.setAttribute('color',new T.BufferAttribute(new Float32Array(pos.count*3),3));
part(world,rockM,0,-1,-55,1,1,1,geo);
part(world,groundM,0,-.5,0,200,.5,70,new T.BoxGeometry(1,1,1)).receiveShadow=true;
const cone=new T.ConeGeometry(1,1,10),cyl=new T.CylinderGeometry(.7,1,1,8),leafy=[],piney=[],trees=[];
for(let i=0;i<70;i++){
  const side=i%2?1:-1,back=i>36,x=back?(Math.random()-.5)*110:side*(11+Math.random()*24),z=back?-12-Math.random()*16:-10+Math.random()*16,s=.8+Math.random()*.8;
  const t=new T.Group(),a=new T.Group(),b=new T.Group();t.position.set(x,0,z);t.scale.setScalar(s);
  trees.push({x,z,s});part(t,trunkM,0,1.8,0,.32,3.6,.32,cyl);part(t,trunkM,-.6,3,.2,.12,1.8,.12,cyl).rotation.z=.8;part(t,trunkM,.6,3.1,-.1,.12,1.8,.12,cyl).rotation.z=-.8;
    [[2.8,2],[4,1.6],[5.1,1.1]].forEach(p=>part(b,leafM,0,p[0],0,p[1],2,p[1],cone));
  t.add(a,b);world.add(t);leafy.push(a);piney.push(b);
}
const dummy=new T.Object3D(),spots=[];
function scatter(count,g,color,place){
  const m=new T.InstancedMesh(g,new T.MeshStandardMaterial({color:'#fff',side:T.DoubleSide,roughness:.8}),count),c=new T.Color();
  for(let i=0;i<count;i++){
    dummy.rotation.set(0,0,0);dummy.scale.set(1,1,1);place(dummy,i);dummy.updateMatrix();m.setMatrixAt(i,dummy.matrix);
    m.setColorAt(i,c.set(color).offsetHSL((Math.random()-.5)*.06,0,(Math.random()-.5)*.18));
  }
  world.add(m);spots.push(m);return m;
}
const R=()=>Math.random()-.5,ls=new T.Shape().moveTo(-1.2,0).quadraticCurveTo(0,1.3,1.2,0).quadraticCurveTo(0,-1.3,-1.2,0),leaf=new T.ShapeGeometry(ls,10);
const blobs=[[0,4.2,0,1.9],[-1.2,3.4,.3,1.3],[1.3,3.5,-.2,1.4],[.2,5.3,.1,1.2]];
function leafAt(d,x,y,z,r,s){
  const u=Math.random()*6.28,v=Math.acos(R()*2),k=r*(.65+Math.random()*.45);
  d.position.set(x+Math.sin(v)*Math.cos(u)*k*s,y+Math.cos(v)*k*.75*s,z+Math.sin(v)*Math.sin(u)*k*s);
  d.rotation.set(R()*2.5,R()*6,R()*2.5);d.scale.set(.42*s,.2*s,1);
}
scatter(70*260,leaf,'#2c8a3c',(d,i)=>{const t=trees[i%70],b=blobs[(i/70|0)%4];leafAt(d,t.x+b[0]*t.s,b[1]*t.s,t.z+b[2]*t.s,b[3],t.s)});
const bushes=[...Array(46)].map((_,i)=>({x:(i%2?1:-1)*(10+Math.random()*18),z:-14+Math.random()*27,s:.7+Math.random()*.7}));
scatter(46*90,leaf,'#3f9e3a',(d,i)=>{const b=bushes[i%46];leafAt(d,b.x,.6*b.s,b.z,1.2,b.s)});
scatter(5000,new T.ConeGeometry(.045,.6,5),'#4f9a35',(d,i)=>{d.position.set(R()*60,.25,R()*44);d.rotation.set(R()*.7,0,R()*.7);d.scale.y=.5+Math.random()});
scatter(40*16,leaf,'#2f9e55',(d,i)=>{const b=bushes[i%40],a=(i/40|0)*.39;d.position.set(b.x*.92+Math.cos(a)*.8,.7,b.z+2+Math.sin(a)*.8);d.rotation.set(-1.2,-a+1.57,a*.1,'YXZ');d.rotation.y=-a;d.scale.set(1.1,.22,1)});
const vines=scatter(500,leaf,'#3c8f43',(d,i)=>{const v=i%25,y=i/25|0,side=v%2?1:-1;d.position.set(side*(15+v*.45)+Math.sin(y)*.2,17-y*(.25+v%5*.06),-6+v%7);d.rotation.set(R(),R(),R()*3);d.scale.set(.3,.18,1)});
const drops=new T.BufferGeometry(),dp=[];for(let i=0;i<900;i++){const x=R()*60,y=Math.random()*25,z=R()*36;dp.push(x,y,z,x-.08,y+.8,z)}
drops.setAttribute('position',new T.Float32BufferAttribute(dp,3));
const rainfall=new T.LineSegments(drops,new T.LineBasicMaterial({color:'#cfe6ff',transparent:true,opacity:.6}));world.add(rainfall);
function creature(k){
  const o={lion:['#d99a45','#f4dcae'],bear:['#7a4a26','#c9a074'],polar:['#eef3f7','#fbfaf5'],panda:['#f4f3ee','#fff','#24211e'],penguin:['#222c44','#f6f3ea'],owl:['#86562d','#ecd3a4']}[k]||['#222c44','#fff'];
  const fur=M(o[0]),light=M(o[1]),limb=M(o[2]||o[0]),black=M('#140d0a'),white=M('#fff'),orange=M('#f59b23');
  const g=new T.Group(),head=new T.Group(),legs=[],arms=[],bird=k==='penguin'||k==='owl';
  const pear=new T.LatheGeometry(new T.SplineCurve([[0,.45],[.7,.55],[1.02,1.15],[.9,1.9],[.62,2.55],[.3,2.95],[0,3]].map(v=>new T.Vector2(...v))).getPoints(40),56);
  part(g,fur,0,0,0,1,1,.88,pear);part(g,light,0,1.4,.35,.68,.85,.6);
  for(const s of [-1,1]){
    const l=new T.Group();l.position.set(s*.45,.8,0);part(l,bird?orange:limb,0,-.55,.2,.34,.24,.48);if(!bird)part(l,limb,0,-.2,0,.33,.5,.33);g.add(l);legs.push(l);
    const r=new T.Group();r.position.set(s*.85,2,0);part(r,limb,s*.08,-.55,.1,.24,.72,.28);r.rotation.z=s*.25;g.add(r);arms.push(r);
  }
  head.position.set(0,2.95,.1);
  if(k==='lion')part(head,M('#8a4a18'),0,0,-.3,1.18,1.15,.6);
  part(head,fur,0,0,0,.85,.78,.76);
  for(const s of [-1,1]){
    if(k==='owl')part(head,fur,s*.55,.75,0,.22,.6,.2,cone);
    else if(k!=='penguin'){part(head,limb,s*.62,.62,0,.26);part(head,light,s*.62,.62,.18,.13)}
    if(k==='panda')part(head,limb,s*.3,.08,.62,.22,.28,.14);
    if(bird)part(head,light,s*.29,.08,.6,.29,.3,.18);
    part(head,black,s*.29,.1,.74,.12,.14,.08);part(head,white,s*.26,.15,.82,.035);
  }
  if(bird)part(head,orange,0,-.18,.88,.18,.45,.16,cone).rotation.x=Math.PI/2+.25;
  else{part(head,light,0,-.24,.62,.4,.3,.3);part(head,black,0,-.14,.92,.14,.1,.08)}
  g.add(head);
  const food=part(g,M({lion:'#b5482f',bear:'#f0b429',panda:'#4f9d3a',owl:'#7cb342'}[k]||'#7fa8c9'),0,1.7,1.25,.35,.22,.22);
  const bowl=part(g,M('#b5523b'),0,.25,1.5,.65,.28,.65),toy=part(g,M('#e8434f'),1.7,.45,.8,.45);
  if(k==='polar'||k==='penguin')part(food,food.material,1.15,0,0,.55,.8,.3,cone).rotation.z=Math.PI/2;
  food.visible=bowl.visible=toy.visible=false;
  g.traverse(o=>o.castShadow=true);const body=new T.Group();body.position.y=1.8;[...g.children].forEach(c=>{c.position.y-=1.8;body.add(c)});g.add(body);
  if(k==='panda'){food.scale.set(.14,.8,.14);food.rotation.z=1}
  g.userData={head,legs,arms,food,bowl,toy,body};return g;
}
const pals=[];
const addPal=(k,x,z,s,main)=>{const g=creature(k);g.position.set(x,0,z);g.scale.setScalar(s);world.add(g);pals.push({g,s,main,k,to:null,act:'',until:2});return pals[pals.length-1]};
let kind=$('animals').value;const hero=addPal(kind,6,12,1.15,true);
addPal('bear',-14,-4,.8);addPal('panda',13,-6,.8);
const birdM=new T.MeshBasicMaterial({color:'#1d2430',side:T.DoubleSide}),wg=new T.BufferGeometry();
wg.setAttribute('position',new T.Float32BufferAttribute([0,0,.3,1.4,0,-.2,0,0,-.3],3));
const flock=[...Array(9)].map((_,i)=>{const b=new T.Group(),l=new T.Mesh(wg,birdM),r=new T.Mesh(wg,birdM);r.scale.x=-1;b.add(l,r);b.position.set(i*7-30,13+i%3*1.6,-14-i%4*3);b.scale.setScalar(.7);world.add(b);return{b,l,r,i}});
const pg=new T.BufferGeometry(),pa=[];for(let i=0;i<500;i++)pa.push((Math.random()-.5)*60,Math.random()*25,(Math.random()-.5)*30);
pg.setAttribute('position',new T.Float32BufferAttribute(pa,3));const pm=new T.PointsMaterial({size:.22,transparent:true});world.add(new T.Points(pg,pm));
function theme(){
  const snow=document.body.dataset.scene==='snow',night=document.body.dataset.time==='night',c=new T.Color(),col=geo.attributes.color;
  hs.forEach((h,i)=>{c.set(h>(snow?8:15)?'#f6f9ff':h>7?(snow?'#6c819d':'#6a6350'):(snow?'#d3e0f0':'#2f7040'));col.setXYZ(i,c.r,c.g,c.b)});col.needsUpdate=true;
  groundM.color.set(snow?'#e9f1fb':'#3f7f3a');leafM.color.set(snow?'#2f5d62':'#1f7a3a');leaf2.color.set(snow?'#dfeaf6':'#48a84a');
  leafy.forEach(g=>g.visible=!snow);piney.forEach(g=>g.visible=snow);
  sun.color.set(night?'#93abff':'#fff2d6');sun.intensity=night?.7:.8;amb.color.set(night?'#3d4874':'#717c90');
  world.fog.color.set(night?'#0c1a30':'#c6deee');pm.color.set(snow?'#fff':'#fff27a');pm.opacity=snow||night?1:0;
}
new MutationObserver(theme).observe(document.body,{attributes:true,attributeFilter:['data-scene','data-time']});theme();
let mx=0,my=0,prev=0,fly=0;
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
window.command=a=>{walk?.cancel();roam.classList.remove('walking');activity(wander,a)};
const size=()=>{gl.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()};addEventListener('resize',size);size();
gl.setAnimationLoop(ms=>{
  const t=ms/1000,dt=Math.min(.05,t-prev);prev=t;
  fly=Math.max(0,Math.min(1,(t-2.4)/2.8));
  const e=calm?1:1-Math.pow(1-fly,3);
  cam.position.set((calm?0:mx*3)+(1-e)*22,8+(1-e)*20-(calm?0:my),30+(1-e)*30);cam.lookAt(0,4,0);
  if(!calm){
    if($('animals').value!==kind){kind=$('animals').value;const p=hero.g.position.clone(),n=creature(kind);n.position.copy(p);world.remove(hero.g);world.add(n);hero.g=n;hero.to=null;hero.act='';hero.until=t+1}
    for(const p of pals){
      const g=p.g,u=g.userData,reach=Math.min(11,7*cam.aspect);let moving=false;
      if(p.to){
        const d=p.to.clone().sub(g.position),len=d.length();
        if(len<.2){p.to=null;p.act=['eat','drink','play','trick'][Math.random()*4|0];p.until=t+3.5;if(p.main)play(p.act)}
        else{moving=true;p.v=(p.v||0)+(Math.min(3.2,len*1.8+.4)-(p.v||0))*Math.min(1,dt*3);g.position.addScaledVector(d,Math.min(1,dt*p.v/len));const turn=Math.atan2(d.x,d.z)-g.rotation.y;g.rotation.y+=Math.atan2(Math.sin(turn),Math.cos(turn))*Math.min(1,dt*6)}
      }else{
        g.rotation.y+=((p.main?mx*.6:0)-g.rotation.y)*.08;
        if(t>p.until){p.act='';p.to=p.main?new T.Vector3(cam.aspect>1.1?(3.5+Math.random()*6.5)*cam.aspect/1.78:(Math.random()*2-1)*3,0,10+Math.random()*4):new T.Vector3(g.position.x>0?9+Math.random()*9:-9-Math.random()*9,0,-8+Math.random()*7)}
      }
      p.w=(p.w||0)+((moving?1:0)-(p.w||0))*Math.min(1,dt*6);const ease=Math.min(1,dt*9);
      u.legs.forEach((l,i)=>l.rotation.x=Math.sin(t*9+i*Math.PI)*.65*p.w);
      u.arms.forEach((a,i)=>a.rotation.x+=((moving?Math.sin(t*9+(1-i)*Math.PI)*.5:p.act==='eat'?-1.3:p.act==='play'&&i?-2+Math.sin(t*10)*.5:0)-a.rotation.x)*ease);
      u.head.rotation.x+=((p.act==='drink'?.55+Math.sin(t*4)*.15:p.act==='eat'?.2+Math.sin(t*11)*.1:my*.4)-u.head.rotation.x)*ease;
      u.head.rotation.z=Math.sin(t*1.3+p.s*5)*.07;
      u.head.rotation.y+=((p.act||moving?0:mx*.6)-u.head.rotation.y)*ease;
      const b=u.body,k=p.main?kind:p.k,q=t*1.6%1;
      b.rotation.set(0,0,0);b.position.set(0,1.8,0);
      if(p.act==='trick'){
        if(k==='penguin'){b.rotation.x=1.4;b.position.set(Math.sin(t*2)*2,.9,0);b.rotation.y=Math.cos(t*2)>0?1.57:-1.57;b.rotation.order='YXZ'}
        else if(k==='owl'){b.position.y=1.8+2.5+Math.sin(t*3);u.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*(1.3+Math.sin(t*14)*.8))}
        else if(k==='lion'){b.position.y=1.8+Math.sin(q*Math.PI)*1.6;b.rotation.x=(q-.5)*.8;u.head.rotation.x=-.5}
        else if(k==='polar'){b.rotation.z=t*3;b.position.y=1.4}
        else if(k==='panda'){b.rotation.x=t*4;b.position.y=1.5}
        else{b.rotation.y=t*3;u.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*2.4)}
      }
      if(p.act!=='trick')u.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*.25);
      u.food.visible=p.act==='eat';u.bowl.visible=p.act==='drink';u.toy.visible=p.act==='play';u.toy.position.y=.45+Math.abs(Math.sin(t*5))*2;
      g.position.y=moving?Math.abs(Math.sin(t*9))*.15:Math.sin(t*2)*.03;
    }
    flock.forEach(f=>{f.b.position.x=((t*4+f.i*7)%80)-40;const w=Math.sin(t*9+f.i)*.7;f.l.rotation.z=w;f.r.rotation.z=-w});
    const a=pg.attributes.position,snow=document.body.dataset.scene==='snow';
    for(let i=0;i<a.count;i++){let y=a.getY(i)-(snow?dt*2.5:Math.sin(t+i)*dt*.4);a.setY(i,y<0?25:y);if(snow)a.setX(i,a.getX(i)+Math.sin(t+i)*dt*.4)}
    a.needsUpdate=true;
  }
  const jungle=document.body.dataset.scene!=='snow';
  spots.forEach(m=>m.visible=jungle);rainfall.visible=jungle&&raining;
  if(rainfall.visible&&!calm)rainfall.position.y=-(t*22%8);
  pals.forEach(p=>p.g.visible=false);
  gl.render(world,cam);
});
document.body.classList.add('has3d');
}catch(e){console.error(e);$('land')?.remove()}}
const steps=['Growing the jungle…','Sculpting the mountains…','Waking the animals…','Ready!'];let pct=0;
const load=setInterval(()=>{
  pct=Math.min(100,pct+4);$('bar').style.width=pct+'%';
  $('step').textContent=steps[Math.min(3,Math.floor(pct/30))]+' '+pct+'%';
  if(pct===100){clearInterval(load);$('loader').classList.add('done')}
},90);

document.querySelectorAll('.fab').forEach(f=>f.onclick=()=>f.parentElement.classList.toggle('open'));
document.addEventListener('pointerdown',e=>document.querySelectorAll('.pop.open').forEach(m=>{if(!m.contains(e.target))m.classList.remove('open')}));

let downloads=null;
(async()=>{
  downloads=window.claude?await claude.use('downloads'):{save:async({filename,data})=>{
    const a=document.createElement('a');a.href=URL.createObjectURL(data);a.download=filename;a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),1000);}};
  if(qr&&downloads)$('save').hidden=false;
})();
$('save').onclick=()=>cv.toBlob(async blob=>{
  try{await downloads.save({filename:'qr-code.png',data:blob});$('msg').textContent='Saved your PNG.';}
  catch(e){$('msg').textContent='The PNG wasn’t saved. Press Download PNG to try again.';}
});
