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

const oval=(x,y,rx,ry,f,r=0)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" transform="rotate(${r} ${x} ${y})"/>`;
const shade='<defs><radialGradient id="lit" cx=".4" cy=".25" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient></defs>';
const solid=(x,y,rx,ry,f,r)=>oval(x,y,rx,ry,f,r)+oval(x,y,rx,ry,'url(#lit)',r);
const leg=(x,f,cls)=>`<g class="leg ${cls}"><path d="M${x} 92q5 22-1 40" stroke="${f}" stroke-width="17" fill="none" stroke-linecap="round"/>${oval(x+4,135,12,6,f)}</g>`;
const eye=(x,y)=>`<circle cx="${x}" cy="${y}" r="3.6" fill="#111"/><circle cx="${x+1}" cy="${y-1}" r="1.1" fill="#fff"/>`;
function beast(fur,far,muzzle,o={}){
  const limb=o.limb||fur;
  return shade+leg(62,o.limb||far,'b')+leg(130,o.limb||far,'a')
  +(o.tail||solid(34,76,10,8,fur))
  +solid(90,83,60,34,fur)+solid(56,84,30,31,fur)
  +leg(46,limb,'a')+leg(114,limb,'b')
  +(o.mane?solid(147,62,38,42,o.mane):'')
  +solid(135,35,10,11,o.ear||fur)+solid(166,35,10,11,o.ear||fur)
  +solid(152,60,27,26,fur)+(o.patch?oval(160,55,9,11,'#222',-20):'')
  +solid(174,70,17,12,muzzle)+oval(188,66,6,4.5,'#1a1210')+'<path d="M187 71q-4 8-14 6" fill="none" stroke="#3a241a" stroke-width="2"/>'
  +eye(160,54);
}
const ANIMALS={
 lion:['🦁','Lion',beast('#d99a45','#a96f2a','#f3d6a2',{mane:'#8a4b17',tail:'<path d="M36 74Q6 66 14 108" fill="none" stroke="#c4852f" stroke-width="7" stroke-linecap="round"/>'+oval(14,113,8,12,'#6e3a10')})],
 bear:['🐻','Bear',beast('#7a4a26','#54321a','#c29a6c')],
 polar:['🐻‍❄️','Polar bear',beast('#f4f6f8','#c9d5e0','#e9eef3')],
 panda:['🐼','Panda',beast('#f7f7f4','#222','#eee',{limb:'#222',ear:'#222',patch:true})],
 penguin:['🐧','Penguin',shade+'<g class="leg a">'+oval(88,137,16,6,'#f59b23')+'</g><g class="leg b">'+oval(116,137,16,6,'#f59b23')+'</g>'+solid(100,82,36,56,'#1c2438')+solid(110,92,24,42,'#f6f4ee')+solid(68,88,9,32,'#141b2c',22)+oval(114,48,13,11,'#f6f4ee')+eye(116,47)+'<path d="M128 50L154 57L128 64Z" fill="#f59b23"/>'+oval(108,66,15,6,'#f7c948')],
 owl:['🦉','Owl',shade+'<g class="leg a">'+oval(88,136,10,6,'#d9902b')+'</g><g class="leg b">'+oval(114,136,10,6,'#d9902b')+'</g><path d="M70 52L68 20L90 40H112L134 20L132 52Z" fill="#7a4a24"/>'+solid(100,84,42,52,'#8b5a2e')+solid(104,100,27,32,'#e8cfa0')+solid(66,92,13,34,'#5f3a1c',18)+'<circle cx="88" cy="62" r="17" fill="#f6e7c8"/><circle cx="120" cy="62" r="17" fill="#f6e7c8"/><circle cx="89" cy="62" r="9" fill="#e79a1e"/><circle cx="119" cy="62" r="9" fill="#e79a1e"/>'+eye(89,62)+eye(119,62)+'<path d="M97 72H111L104 88Z" fill="#d9902b"/>']
};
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

const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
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
function wander(){
  const w=roam.offsetWidth,x=Math.random()*Math.max(0,innerWidth-w),y=Math.random()*Math.max(0,innerHeight-w*.75);
  $('pet').style.transform=x<px?'scaleX(-1)':'none';
  roam.classList.add('walking');
  const walk=roam.animate([{transform:`translate(${px}px,${py}px)`},{transform:`translate(${x}px,${y}px)`}],{duration:Math.max(1200,Math.hypot(x-px,y-py)*12),fill:'forwards'});
  px=x;py=y;
  walk.onfinish=()=>{roam.style.transform=`translate(${x}px,${y}px)`;walk.cancel();roam.classList.remove('walking');setTimeout(wander,600+Math.random()*2000);};
}
if(!calm)setTimeout(wander,2000);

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
