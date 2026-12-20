const D=window.DATA,$=i=>document.getElementById(i),B=document.body,RM=matchMedia("(prefers-reduced-motion:reduce)").matches;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
$("nm").textContent=D.name;$("h1").textContent=D.name;$("role").textContent=D.role;$("tag").textContent=D.tagline;$("av").src=D.avatar;document.title=D.name+" · Portfolio";
$("lk").innerHTML=D.links.map(l=>`<a href="${esc(l.url)}">${esc(l.label)}</a>`).join("")+`<span class="m">${esc(D.handle)}</span>`;
$("ab").innerHTML=`<p class="m">${esc(D.about.affiliation)}</p><p>${esc(D.about.bio)}</p><div class="two"><div><p class="m" style="color:var(--ac)">Now building</p><p>${esc(D.about.now)}</p></div><div><p class="m" style="color:var(--ac)">Now learning</p><ul>${D.about.learning.map(l=>`<li>${esc(l)}</li>`).join("")}</ul></div></div><p class="m" style="color:var(--ac);margin-top:18px">Education</p><p>${esc(D.about.education.degree)}, ${esc(D.about.education.school)}<br><span class="m">${esc(D.about.education.years)} · ${esc(D.about.education.score)}</span></p>`+D.about.interests.map(i=>`<span class="tag m">${esc(i)}</span>`).join("");
$("pj").innerHTML=D.projects.map(p=>{const t=p.url?"a":"div",h=p.url?` href="${esc(p.url)}"`:"";return `<${t} class="card"${h}><h3 style="margin:0 0 8px">${esc(p.name)}</h3><p>${esc(p.desc)}</p>${p.points?`<ul style="padding-left:18px;font-size:.92rem">${p.points.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}${p.stack.map(s=>`<span class="tag m">${esc(s)}</span>`).join("")}${p.url?"":`<p class="m" style="color:var(--ac);margin:6px 0 0">Private / in-house</p>`}</${t}>`}).join("");
$("lg").innerHTML=D.logs.map(l=>`<details class="card"><summary><span class="m">${esc(l.id)}</span> &nbsp;${esc(l.title)} <span class="m">[${esc(l.status)}]</span></summary><p>${esc(l.body)}</p>${l.link?`<a href="${esc(l.link)}">Open</a>`:""}</details>`).join("");
$("stt").innerHTML=[[D.projects.length,"projects"],[D.skills.length,"skills"],[D.logs.length,"mission logs"],[D.status,"status"]].map(([n,l])=>`<span><b>${esc(n)}</b>${l}</span>`).join("");
$("ct").textContent="Happy to talk about web projects, volunteering and education programmes, and collaborations. The fastest way to reach me is email.";
$("cc").innerHTML=`<a href="mailto:${D.links[1].url.slice(7)}">Email me</a><a href="#" id="cp">Copy email</a><a href="${esc(D.links[0].url)}">GitHub</a><a href="${esc(D.links[2].url)}">LinkedIn</a>`;
$("cp").onclick=e=>{e.preventDefault();const m=D.links[1].url.slice(7);(navigator.clipboard?navigator.clipboard.writeText(m):Promise.reject()).then(()=>toast("Email copied: "+m),()=>toast(m))};
function toast(t){const x=$("toast");x.textContent=t;x.classList.add("on");setTimeout(()=>x.classList.remove("on"),2200)}
$("ft").textContent=`© ${new Date().getFullYear()} ${D.name} // ${D.handle}`;
// experience carousel
let ei=0;const ex=D.experience;function showEx(){const e=ex[ei];$("ex").innerHTML=`<p class="m">${esc(e.dates)}</p><h3 style="margin:.2em 0">${esc(e.org)}</h3><p>${esc(e.role)}</p><ul>${e.points.map(p=>`<li>${esc(p)}</li>`).join("")}</ul><div class="car"><button id="pv" aria-label="Previous">←</button><span class="m">${ei+1} of ${ex.length}</span><button id="nx" aria-label="Next">→</button></div>`;
$("pv").onclick=()=>{ei=(ei-1+ex.length)%ex.length;showEx()};$("nx").onclick=()=>{ei=(ei+1)%ex.length;showEx()}}showEx();
// skills: filter tabs + draggable orbital cluster
const cats=["All",...new Set(D.skills.map(s=>s.category))];let cat="All",base=0,vel=RM?0:.004,drag=null;
$("tb").innerHTML=cats.map(c=>`<button aria-pressed="${c==="All"}">${esc(c)}</button>`).join(" ");
const nodes=D.skills.map(s=>{const b=document.createElement("button");b.textContent=s.name;b.className="m";$("orbit").append(b);return{s,b}});
$("tb").onclick=e=>{if(e.target.tagName!=="BUTTON")return;cat=e.target.textContent;[...$("tb").children].forEach(b=>b.setAttribute("aria-pressed",b===e.target))};
const O=$("orbit");O.onpointerdown=e=>{drag=e.clientX;O.setPointerCapture(e.pointerId)};O.onpointerup=()=>drag=null;
O.onpointermove=e=>{if(drag!==null){vel=(e.clientX-drag)*.0006;base+=(e.clientX-drag)*.01;drag=e.clientX}};
function layout(){const v=nodes.filter(n=>cat==="All"||n.s.category===cat),w=O.clientWidth,h=O.clientHeight;
nodes.forEach(n=>{if(!v.includes(n)){n.b.style.opacity=0;n.b.style.pointerEvents="none"}});
v.forEach((n,i)=>{const a=base+i*6.2832/v.length,r=[.2,.33,.46][i%3]*w;n.b.style.opacity=1;n.b.style.pointerEvents="auto";n.b.style.left=w/2+r*Math.cos(a)+"px";n.b.style.top=h/2+r*.55*Math.sin(a)+"px"})}
// ---- illustrated scene engine (smoothed) ----
const SV=$("scene");SV.innerHTML=window.buildScene();
const e_=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)},q=s=>[...SV.querySelectorAll(s)];
const gDay=SV.querySelector("#day"),gSp=SV.querySelector("#space"),limb=SV.querySelector("#limb"),sat=SV.querySelector("#sat"),fl=q("#day [data-f]"),sl=q("#space [data-s]");
let P=0,S=0,Cc=0,mx=0,my=0,Mx=0,My=0,theme=null,hud="";
function onScroll(){const m=document.documentElement.scrollHeight-innerHeight;P=Math.min(1,scrollY/Math.max(1,m));$("bar").style.width=P*100+"%";if(RM)step(0)}
addEventListener("scroll",onScroll,{passive:true});addEventListener("pointermove",e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
$("tg").onclick=()=>{theme=B.dataset.tone==="dark"?"light":"dark";if(RM)step(0)};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)document.querySelectorAll("nav a").forEach(a=>a.toggleAttribute("aria-current",a.getAttribute("href")==="#"+e.target.id))}),{rootMargin:"-45% 0px -50% 0px"});
document.querySelectorAll("main section[id]").forEach(s=>io.observe(s));
document.addEventListener("keydown",e=>{if(e.target.closest("#orbit"))return;const k=e.key==="ArrowRight"?"nx":e.key==="ArrowLeft"?"pv":null;if(k&&$(k))$(k).click()});
function step(t){const k=RM?1:.08;S+=(P-S)*k;const tg=theme?(theme==="dark"?1:0):P;Cc+=(tg-Cc)*k;Mx+=(mx-Mx)*k*.75;My+=(my-My)*k*.75;
gDay.style.opacity=1-e_(.04,.7,Cc);gSp.style.opacity=e_(.22,.85,Cc);B.style.setProperty("--p",Cc.toFixed(3));B.dataset.tone=Cc>.5?"dark":"light";
fl.forEach(g=>{const f=+g.dataset.f;g.setAttribute("transform",`translate(${(Mx*f*-46).toFixed(1)} ${(S*900*f).toFixed(1)})`)});
sl.forEach(g=>{const s=+g.dataset.s;g.setAttribute("transform",`translate(${(Mx*s*-60).toFixed(1)} ${(-S*s*260-My*s*40).toFixed(1)})`)});
limb.setAttribute("transform",`translate(0 ${(620*(1-e_(.35,.95,S))).toFixed(1)})`);
const a=t/6500,s2=Math.sin(a);sat.setAttribute("transform",`translate(${(800+660*Math.cos(a)).toFixed(1)} ${(520+150*s2).toFixed(1)}) scale(${(1+.35*s2).toFixed(2)})`);
const km=Math.round(S*400),al=km?km+" km":"3,776 m",hd=`ALT ${al}<br>LAT 35.3606°N LON 138.7274°E<br>SCROLL ${Math.round(P*100)}% · ${Cc>.5?"ORBIT":"SUMMIT"}`;
if(hd!==hud){hud=hd;$("hud").innerHTML=hd;$("alt").textContent=`ALTITUDE: ${al} // ORBIT: ACTIVE`}}
function loop(t){step(t);if(drag===null){base+=vel;vel+=((RM?0:.004)-vel)*.02}layout();requestAnimationFrame(loop)}
onScroll();if(RM){step(0);layout()}else requestAnimationFrame(loop);
