const D=window.DATA,$=i=>document.getElementById(i),RM=matchMedia("(prefers-reduced-motion:reduce)").matches;
const E=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const IC={HTML5:"html5",CSS3:"css",JavaScript:"javascript",TypeScript:"typescript",Python:"python",React:"react","Next.js":"nextdotjs","Tailwind CSS":"tailwindcss","Node.js":"nodedotjs",Express:"express",FastAPI:"fastapi",Django:"django",PostgreSQL:"postgresql",Prisma:"prisma",MongoDB:"mongodb",LangGraph:"langgraph",LangChain:"langchain",Figma:"figma",Docker:"docker","Git/GitHub":"github",Postman:"postman"};
const COL=["#22d3ee","#a78bfa","#fcd34d","#f0abfc","#34d399","#818cf8"];
const lum=h=>(.2126*parseInt(h.slice(0,2),16)+.7152*parseInt(h.slice(2,4),16)+.0722*parseInt(h.slice(4,6),16))/255;
const ico=n=>{const i=window.ICONS[IC[n]];return i?`<svg viewBox="0 0 24 24" width="16" height="16"><path d="${i.path}" fill="${lum(i.hex)<.3?"#e6edf3":"#"+i.hex}"/></svg>`:'<i class="dt"></i>'};
const chip=(n,i=1)=>`<span class="chip">${i?ico(n):""}${E(n)}</span>`;
// text
document.title=D.name+" · Portfolio";$("nm").textContent=D.name;$("h1").textContent=D.name;$("tag").textContent=D.tagline;$("av").src=D.avatar;
const [r1,r2]=D.role.split(" · ");$("r1").textContent=r1;$("r2").textContent=r2||"";$("pl").textContent=D.pill||"";$("pl").parentNode.style.display=D.pill?"":"none";
$("tg").textContent=D.about.interests.slice(0,4).join("  ·  ");
const A=D.about,ed=A.education;
$("ab").innerHTML=`<p class="lab" style="margin-top:0">${E(A.affiliation)}</p><p style="margin:0 0 6px">${E(A.bio)}</p><div class="two"><div><p class="lab" style="margin:8px 0">Now building</p><p style="margin:0">${E(A.now)}</p></div><div><p class="lab" style="margin:8px 0">Now learning</p>${A.learning.map(x=>chip(x,0)).join("")}</div></div><p class="lab">Education</p><p style="margin:0">${E(ed.degree)}, ${E(ed.school)}<br><span style="color:var(--dim)">${E(ed.years)} · ${E(ed.score)}</span></p><p class="lab">Interests</p>${A.interests.map(x=>chip(x,0)).join("")}`;
const gl=["M4 18 18 4M6 6l12 12","M12 3 3 8l9 5 9-5zM3 13l9 5 9-5","M12 4 4 19h16zM12 4v0"];
$("pi").innerHTML=D.pillars.map((p,i)=>`<div class="card"><div class="ps"><i style="background:${p.color}22"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${p.color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${gl[i%3]}"/></svg></i><h3>${E(p.title)}</h3></div><p style="margin:14px 0 0;font-size:.95rem">${E(p.text)}</p></div>`).join("");
$("pj").innerHTML=D.projects.map(p=>{const t=p.url?"a":"div",h=p.url?` href="${E(p.url)}"`:"";return `<${t} class="card"${h}><h3 style="margin:0 0 8px;font-size:1.4rem">${E(p.name)}</h3><p style="margin:0 0 10px">${E(p.desc)}</p>${p.points?`<ul style="padding-left:18px;font-size:.9rem;color:var(--dim)">${p.points.map(x=>`<li>${E(x)}</li>`).join("")}</ul>`:""}${p.stack.map(s=>`<span class="tag">${E(s)}</span>`).join("")}${p.url?"":'<p style="margin:8px 0 0;color:var(--cy);font-size:.85rem">Private / in-house</p>'}</${t}>`}).join("");
// stack: filter tabs + category cards
const cats=[...new Set(D.skills.map(s=>s.category))];
$("sg").innerHTML=cats.map((c,i)=>`<div class="card sk" data-c="${E(c)}"><h3 style="display:flex;align-items:center;gap:10px;margin:0 0 14px;font-size:1.1rem"><i style="width:4px;height:18px;border-radius:2px;background:${COL[i%6]}"></i>${E(c)}</h3>${D.skills.filter(s=>s.category===c).map(s=>chip(s.name)).join("")}</div>`).join("");
$("tb").innerHTML=["All",...cats].map((c,i)=>`<button aria-pressed="${!i}">${E(c)}</button>`).join("");
$("tb").onclick=e=>{if(e.target.tagName!=="BUTTON")return;const c=e.target.textContent;[...$("tb").children].forEach(b=>b.setAttribute("aria-pressed",b===e.target));document.querySelectorAll(".sk").forEach(s=>s.classList.toggle("off",c!=="All"&&s.dataset.c!==c))};
// mission path
const path="M90 165C170 165 220 85 300 85C380 85 440 155 520 155C600 155 660 75 740 75",wp=[[90,165,"Current mission",D.mission.current,1],[300,85,"Learning",A.learning[0],-1],[520,155,"Learning",A.learning[1],1],[740,75,"Learning",A.learning[2],-1]].filter(w=>w[3]);
$("ms").innerHTML=`<svg viewBox="0 0 900 250"><path d="${path}" fill="none" stroke="#8b9cff" stroke-opacity=".6" stroke-width="1.6" class="fl"/>`+wp.map((w,i)=>{const c=i?"#22d3ee":"#fcd34d",ty=w[1]+(w[4]>0?40:-48);return `<circle cx="${w[0]}" cy="${w[1]}" r="18" fill="${c}" opacity=".16"/><circle cx="${w[0]}" cy="${w[1]}" r="7" fill="${c}"/><circle cx="${w[0]}" cy="${w[1]}" r="12" fill="none" stroke="${c}" stroke-opacity=".5"/><text x="${w[0]}" y="${ty}" text-anchor="middle" font-size="12" letter-spacing="1.2" fill="#7f89b8" font-family="Fredoka,sans-serif">${w[2].toUpperCase()}</text><text x="${w[0]}" y="${ty+22}" text-anchor="middle" font-size="16" fill="#f4f6ff" font-family="Fredoka,sans-serif" font-weight="600">${E(w[3])}</text>`}).join("")+`<path d="M-8-6L10 0-8 6-4 0Z" fill="#fff"><animateMotion dur="16s" repeatCount="indefinite" rotate="auto" path="${path}"/></path></svg>`;
$("lg").innerHTML=D.logs.map(l=>`<details class="card"><summary><span class="fd" style="color:var(--cy)">${E(l.id)}</span> &nbsp;${E(l.title)} <em>[${E(l.status)}]</em></summary><p>${E(l.body)}</p>${l.link?`<a href="${E(l.link)}">Open</a>`:""}</details>`).join("");
// experience carousel
let ei=0;const ex=D.experience;function showEx(){const e=ex[ei];$("ex").innerHTML=`<p class="fd" style="color:var(--cy);margin:0">${E(e.dates)}</p><h3 style="font-size:1.6rem;margin:.2em 0">${E(e.org)}</h3><p style="margin-top:0;color:var(--dim)">${E(e.role)}</p><ul style="padding-left:20px">${e.points.map(p=>`<li style="margin:6px 0">${E(p)}</li>`).join("")}</ul><div class="car"><button id="pv" aria-label="Previous">←</button><span class="fd">${ei+1} of ${ex.length}</span><button id="nx" aria-label="Next">→</button></div>`;$("pv").onclick=()=>{ei=(ei-1+ex.length)%ex.length;showEx()};$("nx").onclick=()=>{ei=(ei+1)%ex.length;showEx()}}showEx();
document.addEventListener("keydown",e=>{const k=e.key==="ArrowRight"?"nx":e.key==="ArrowLeft"?"pv":null;if(k&&$(k))$(k).click()});
// contact
const mail=D.links[1].url.slice(7);$("ct").textContent="Happy to talk about web projects, volunteering and education programmes, and collaborations.";
$("cc").innerHTML=`<a class="btn p" href="mailto:${E(mail)}">Email me</a><a class="btn" href="#" id="cp">Copy email</a><a class="btn" href="${E(D.links[0].url)}">GitHub</a><a class="btn" href="${E(D.links[2].url)}">LinkedIn</a>`;
const toast=t=>{$("toast").textContent=t;$("toast").classList.add("on");setTimeout(()=>$("toast").classList.remove("on"),2200)};
$("cp").onclick=e=>{e.preventDefault();(navigator.clipboard?navigator.clipboard.writeText(mail):Promise.reject()).then(()=>toast("Email copied: "+mail),()=>toast(mail))};
$("ft").textContent=`© ${new Date().getFullYear()} ${D.name} // ${D.handle}`;
// scene, scroll, nav highlight, reveal
const SC=window.makeScene($("scene"));let P=0,S=0,mx=0,my=0,Mx=0,My=0;
function onScroll(){const m=document.documentElement.scrollHeight-innerHeight;P=Math.min(1,scrollY/Math.max(1,m));$("bar").style.width=P*100+"%";if(RM)SC.draw(P,0,0,0)}
addEventListener("scroll",onScroll,{passive:true});addEventListener("resize",()=>RM&&SC.draw(P,0,0,0));addEventListener("pointermove",e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)document.querySelectorAll("nav a").forEach(a=>a.toggleAttribute("aria-current",a.getAttribute("href")==="#"+e.target.id))}),{rootMargin:"-45% 0px -50% 0px"});
const rv=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");rv.unobserve(e.target)}}),{threshold:.08});
document.querySelectorAll("main section[id]").forEach(s=>io.observe(s));document.querySelectorAll(".rv").forEach(s=>rv.observe(s));
function loop(t){S+=(P-S)*.07;Mx+=(mx-Mx)*.05;My+=(my-My)*.05;SC.draw(S,Mx,My,t);requestAnimationFrame(loop)}
onScroll();RM?SC.draw(0,0,0,0):requestAnimationFrame(loop);
