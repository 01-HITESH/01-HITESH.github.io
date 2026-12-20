// Procedural illustrated scene: Earth (Mount Fuji) -> Space. Pure function, returns SVG markup.
var window=typeof window!=="undefined"?window:globalThis;
(function(){
const W=1600,H=900,f=n=>Math.round(n);
function R(s){return()=>(s=s*16807%2147483647)/2147483647}
function ridge(r,base,amp,step,fill){const p=[];for(let x=-40;x<=W+40;x+=step)p.push([x,base+(r()-.5)*amp*2+Math.sin(x/230+base)*amp*.7]);
 let d=`M-40 ${H+40}L${p[0][0]} ${f(p[0][1])}`;for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i];d+=`Q${a[0]} ${f(a[1])} ${f((a[0]+b[0])/2)} ${f((a[1]+b[1])/2)}`}return `<path d="${d}L${W+40} ${H+40}Z" fill="${fill}"/>`}
function pine(x,y,h){const w=h*.34;return `M${x} ${f(y-h)}L${f(x+w*.55)} ${f(y-h*.62)}L${f(x+w*.3)} ${f(y-h*.62)}L${f(x+w*.8)} ${f(y-h*.3)}L${f(x+w*.45)} ${f(y-h*.3)}L${f(x+w)} ${y}L${f(x-w)} ${y}L${f(x-w*.45)} ${f(y-h*.3)}L${f(x-w*.8)} ${f(y-h*.3)}L${f(x-w*.3)} ${f(y-h*.62)}L${f(x-w*.55)} ${f(y-h*.62)}Z`}
function trees(r,x0,x1,y,hmin,hmax,fill,n){let d="";for(let i=0;i<n;i++)d+=pine(f(x0+r()*(x1-x0)),f(y+r()*14),f(hmin+r()*(hmax-hmin)));return `<path d="${d}" fill="${fill}"/>`}
function cloud(x,y,s,dur,del){return `<g class="cl" style="animation-duration:${dur}s;animation-delay:-${del}s"><g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="14" rx="96" ry="9" fill="#C5D3E3" opacity=".45"/><g fill="#fff" opacity=".9"><ellipse cx="0" cy="2" rx="92" ry="20"/><ellipse cx="-42" cy="-12" rx="40" ry="22"/><ellipse cx="12" cy="-22" rx="48" ry="28"/><ellipse cx="62" cy="-6" rx="36" ry="17"/></g></g></g>`}
function star4(x,y,r,c){return `<path d="M${x} ${y-r}Q${x} ${y} ${x+r} ${y}Q${x} ${y} ${x} ${y+r}Q${x} ${y} ${x-r} ${y}Q${x} ${y} ${x} ${y-r}Z" fill="${c}"/>`}
window.buildScene=function(){
const r=R(7),M="M240 705C470 650 690 340 752 258Q800 236 848 258C910 340 1130 650 1360 705Z";
// ---- snow with ravine tongues, contours, ravines (clipped to Fuji)
let snow="M540 140H1060V360";for(let x=1060,i=0;x>=540;x-=26,i++)snow+=`L${x} ${f(352+r()*34+(i%3==0?58:0)+Math.abs(x-800)*.05)}`;snow+="Z";
let cont="",rav="";for(let y=372;y<=700;y+=30)cont+=`<path d="M200 ${y}Q800 ${y-46-(y-372)*.07} 1400 ${y}"/>`;
for(let i=0;i<9;i++){const x=640+i*40;rav+=`<path d="M${800+(x-800)*.12} 262Q${800+(x-800)*.6} 460 ${800+(x-800)*1.5+(r()-.5)*40} 720"/>`}
// ---- day layers
let day=`<rect width="${W}" height="${H}" fill="url(#sk)"/>
<g data-f=".1"><circle cx="1210" cy="300" r="170" fill="url(#sg)"/><circle cx="1210" cy="300" r="46" fill="#F6B84E"/></g>
<g data-f=".2">${cloud(260,170,1.1,160,20)}${cloud(720,110,.8,200,90)}${cloud(1330,190,1.3,180,40)}${cloud(980,300,.7,220,150)}${cloud(120,330,.6,240,60)}${cloud(1500,80,.7,210,120)}</g>
<g data-f=".35">${ridge(r,560,34,70,"#BDCBE0")}${ridge(r,612,30,60,"#9EB2CC")}</g>
<g data-f=".55"><path id="fj" d="${M}" fill="url(#mt)"/><g clip-path="url(#fc)"><path d="${snow}" fill="#F8FAFC"/><path d="${snow}" fill="url(#sn)"/><path d="M700 230H1400V720H700Z" fill="url(#shd)"/><g fill="none" stroke="#F8FAFC" stroke-opacity=".28" stroke-width="1.2">${cont}</g><g fill="none" stroke="#1E293B" stroke-opacity=".14" stroke-width="1.4">${rav}</g></g><path d="M752 258Q800 236 848 258Q800 268 752 258Z" fill="#475569" opacity=".7"/></g>
<g data-f=".6"><rect y="620" width="${W}" height="130" fill="url(#ms)"/></g>
<g data-f=".78">${ridge(r,700,26,64,"#6F8794")}${trees(r,0,W,712,34,66,"#4C6672",70)}${ridge(r,730,18,56,"#56707D")}</g>
<g data-f=".9"><rect y="730" width="${W}" height="${H-730}" fill="url(#lk2)"/><g clip-path="url(#lk)"><use href="#fj" transform="translate(0 1450) scale(1 -1)" opacity=".2"/></g>
<g stroke="#fff" stroke-opacity=".28" stroke-width="1.3" stroke-linecap="round">${Array.from({length:22},(_,i)=>{const y=748+i*7,x=300+r()*900,w=40+r()*140;return `<path d="M${f(x)} ${y}h${f(w)}"/>`}).join("")}</g>
<g transform="translate(1060 800)" fill="#B5523B"><rect x="-44" y="-72" width="9" height="76"/><rect x="35" y="-72" width="9" height="76"/><path d="M-62 -76Q0 -92 62 -76L56 -64Q0 -78 -56 -64Z"/><rect x="-46" y="-56" width="92" height="7"/><ellipse cx="0" cy="8" rx="70" ry="5" fill="#fff" opacity=".2"/></g></g>
<g data-f="1.1"><path d="M-40 ${H+20}V690Q190 628 400 740Q500 790 580 ${H+20}Z" fill="#33485A"/>${trees(r,-30,520,745,90,170,"#1F2E3C",16)}
<path d="M${W+40} ${H+20}V700Q1420 650 1260 760Q1180 810 1130 ${H+20}Z" fill="#33485A"/>${trees(r,1160,W+30,765,90,160,"#1F2E3C",14)}</g>
<g>${Array.from({length:16},(_,i)=>`<ellipse class="pt" cx="${f(r()*W)}" cy="-20" rx="4" ry="2.4" fill="#F7CAD3" style="animation-duration:${14+f(r()*12)}s;animation-delay:-${f(r()*20)}s"/>`).join("")}
${Array.from({length:5},(_,i)=>`<path class="bd" d="M0 0Q6-7 12 0Q18-7 24 0" fill="none" stroke="#334155" stroke-width="1.7" stroke-linecap="round" style="--x:${-60-i*28}px;--y:${180+i*18}px;animation-duration:${48+i*5}s;animation-delay:-${i*7}s"/>`).join("")}</g>`;
// ---- space layers
const stars=(n,rad,col)=>Array.from({length:n},()=>`<circle class="tw" cx="${f(r()*W)}" cy="${f(r()*H)}" r="${(rad*(.5+r())).toFixed(1)}" fill="${col}" opacity="${(.4+r()*.6).toFixed(1)}" style="animation-delay:-${f(r()*6)}s"/>`).join("");
let city="";for(let i=0;i<110;i++){const x=300+r()*1000,y=752+r()*148;if(Math.hypot(x-800,y-1480)<735)city+=`<circle cx="${f(x)}" cy="${f(y)}" r="${(.8+r()*1.3).toFixed(1)}" fill="#FCD34D" opacity="${(.5+r()*.5).toFixed(1)}"/>`}
const cn=(pts)=>`<polyline points="${pts.map(p=>p.join(",")).join(" ")}" fill="none" stroke="#A5B4FC" stroke-opacity=".35"/>${pts.map(p=>star4(p[0],p[1],7,"#fff")).join("")}`;
const space=`<rect width="${W}" height="${H}" fill="url(#sp)"/>
<ellipse cx="420" cy="300" rx="520" ry="260" fill="url(#n1)"/><ellipse cx="1250" cy="520" rx="480" ry="240" fill="url(#n2)"/><ellipse cx="860" cy="120" rx="600" ry="160" fill="url(#n3)"/>
<g data-s=".05">${stars(120,.9,"#CBD5E1")}</g><g data-s=".12">${stars(60,1.3,"#fff")}</g><g data-s=".22">${stars(26,1.9,"#E0F2FE")}</g>
<g data-s=".15">${cn([[180,140],[260,190],[340,150],[420,230],[360,300]])}${cn([[1180,110],[1260,170],[1340,130],[1420,200]])}</g>
<g data-s=".18"><circle cx="1290" cy="250" r="52" fill="url(#pl)"/><path d="M1290 250m-96 0a96 22 0 0 1 192 0" fill="none" stroke="#C7D2FE" stroke-opacity=".5" stroke-width="5" transform="rotate(-18 1290 250)"/><circle cx="1290" cy="250" r="52" fill="url(#pl)"/><path d="M1290 250m-96 0a96 22 0 0 0 192 0" fill="none" stroke="#E0E7FF" stroke-opacity=".8" stroke-width="5" transform="rotate(-18 1290 250)"/></g>
<g data-s=".1"><path d="M600 640a34 34 0 1 0 34 34a27 27 0 1 1-34-34z" fill="#E8ECFF"/></g>
<g transform="rotate(-12 800 520)" fill="none" stroke="#F1F5F9" stroke-opacity=".2"><ellipse cx="800" cy="520" rx="660" ry="150"/><ellipse cx="800" cy="520" rx="470" ry="104" stroke-dasharray="3 7"/><g id="sat" stroke="none"><rect x="-8" y="-6" width="16" height="12" rx="2" fill="#D9A441"/><rect x="-34" y="-3" width="24" height="6" fill="#2F6FB5"/><rect x="10" y="-3" width="24" height="6" fill="#2F6FB5"/><path d="M-28 -3v6M-22 -3v6M-16 -3v6M16 -3v6M22 -3v6M28 -3v6" stroke="#93C5FD" stroke-width=".8"/><path d="M0 -6V-14" stroke="#CBD5E1"/><circle cx="0" cy="-15" r="2" fill="#F87171" class="bl"/><path d="M-6 6a6 6 0 0 0 12 0Z" fill="#E2E8F0"/></g></g>
<g id="limb"><circle cx="800" cy="1480" r="772" fill="#7CC4FF" opacity=".2"/><circle cx="800" cy="1480" r="760" fill="url(#eg)"/><g fill="none" stroke="#fff" stroke-opacity=".2" stroke-width="7" stroke-linecap="round"><path d="M360 880Q560 830 760 850"/><path d="M900 820Q1100 790 1250 850"/><path d="M520 800Q640 780 720 790"/></g>${city}<circle cx="800" cy="1480" r="760" fill="none" stroke="#BFE3FF" stroke-opacity=".7" stroke-width="3"/></g>
<line class="sh" x1="0" y1="0" x2="-160" y2="80" stroke="#fff" stroke-width="2" stroke-linecap="round" style="animation-delay:1s"/><line class="sh" x1="0" y1="0" x2="-130" y2="65" stroke="#BAE6FD" stroke-width="1.6" stroke-linecap="round" style="animation-delay:7s;animation-duration:11s"/>`;
const defs=`<defs>
<linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8DB8E3"/><stop offset=".55" stop-color="#CFE3F4"/><stop offset=".86" stop-color="#FCE8C8"/></linearGradient>
<linearGradient id="sp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#04060E"/><stop offset=".6" stop-color="#0B1230"/><stop offset="1" stop-color="#1E1B4B"/></linearGradient>
<linearGradient id="mt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8296B4"/><stop offset=".5" stop-color="#586B88"/><stop offset="1" stop-color="#3C4A63"/></linearGradient>
<linearGradient id="shd" x1="0" y1="0" x2="1" y2="0"><stop offset=".15" stop-color="#0F172A" stop-opacity="0"/><stop offset="1" stop-color="#0F172A" stop-opacity=".32"/></linearGradient>
<linearGradient id="sn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#94A3B8" stop-opacity=".45"/></linearGradient>
<linearGradient id="ms" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".6" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<linearGradient id="lk2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FB4D8"/><stop offset="1" stop-color="#45709F"/></linearGradient>
<radialGradient id="sg"><stop offset="0" stop-color="#FDE9B8" stop-opacity=".9"/><stop offset="1" stop-color="#FDE9B8" stop-opacity="0"/></radialGradient>
<radialGradient id="pl" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#D8CCFF"/><stop offset=".55" stop-color="#6D5BD0"/><stop offset="1" stop-color="#241A63"/></radialGradient>
<radialGradient id="eg" cx=".5" cy=".12" r=".9"><stop offset="0" stop-color="#3B82C4"/><stop offset=".5" stop-color="#14467F"/><stop offset="1" stop-color="#071A36"/></radialGradient>
<radialGradient id="n1"><stop offset="0" stop-color="#6366F1" stop-opacity=".3"/><stop offset="1" stop-color="#6366F1" stop-opacity="0"/></radialGradient>
<radialGradient id="n2"><stop offset="0" stop-color="#A78BFA" stop-opacity=".25"/><stop offset="1" stop-color="#A78BFA" stop-opacity="0"/></radialGradient>
<radialGradient id="n3"><stop offset="0" stop-color="#22D3EE" stop-opacity=".16"/><stop offset="1" stop-color="#22D3EE" stop-opacity="0"/></radialGradient>
<clipPath id="fc"><path d="${M}"/></clipPath><clipPath id="lk"><rect y="705" width="${W}" height="200"/></clipPath></defs>`;
return defs+`<g id="space" style="opacity:0">${space}</g><g id="day">${day}</g>`};
if(typeof module!=="undefined")module.exports=window.buildScene;
})();
