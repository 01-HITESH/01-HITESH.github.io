const D = window.DATA, $ = i => document.getElementById(i), RM = document.documentElement.classList.contains("rm");
const E = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const IC = { HTML5: "html5", CSS3: "css", JavaScript: "javascript", TypeScript: "typescript", Python: "python", React: "react", "Next.js": "nextdotjs", "Tailwind CSS": "tailwindcss", "Node.js": "nodedotjs", Express: "express", FastAPI: "fastapi", Django: "django", PostgreSQL: "postgresql", Prisma: "prisma", MongoDB: "mongodb", LangGraph: "langgraph", LangChain: "langchain", Figma: "figma", Docker: "docker", "Git/GitHub": "github", Postman: "postman" };
const COL = ["#22d3ee", "#a78bfa", "#fcd34d", "#f0abfc", "#34d399", "#818cf8"];
const lum = h => (.2126 * parseInt(h.slice(0, 2), 16) + .7152 * parseInt(h.slice(2, 4), 16) + .0722 * parseInt(h.slice(4, 6), 16)) / 255;
const ico = n => { const i = window.ICONS[IC[n]]; return i ? `<svg viewBox="0 0 24 24" width="16" height="16"><path d="${i.path}" fill="${lum(i.hex) < .3 ? "#e6edf3" : "#" + i.hex}"/></svg>` : '<i class="dt"></i>' };
const chip = (n, i = 1) => `<span class="chip">${i ? ico(n) : ""}${E(n)}</span>`;
// text
document.title = D.name + " · Portfolio"; $("nm").textContent = D.name; $("h1").setAttribute("aria-label", D.name); $("h1").innerHTML = [...D.name].map((c, i) => `<span class="ch" aria-hidden="true" style="--i:${i}">${c === " " ? "&nbsp;" : E(c)}</span>`).join(""); $("tag").textContent = D.tagline; $("av").src = D.avatar;
const [r1, r2] = D.role.split(" · "); $("r1").textContent = r1; $("r2").textContent = r2 || ""; $("pl").textContent = D.pill || ""; $("pl").parentNode.style.display = D.pill ? "" : "none";
$("tg").textContent = D.about.interests.slice(0, 4).join("  ·  ");
const A = D.about, ed = A.education;
$("ab").innerHTML = `<p class="lab" style="margin-top:0">${E(A.affiliation)}</p><p style="margin:0 0 6px">${E(A.bio)}</p><div class="two"><div><p class="lab" style="margin:8px 0">Now building</p><p style="margin:0">${E(A.now)}</p></div><div><p class="lab" style="margin:8px 0">Now learning</p>${A.learning.map(x => chip(x, 0)).join("")}</div></div><p class="lab">Education</p><p style="margin:0">${E(ed.degree)}, ${E(ed.school)}<br><span style="color:var(--dim)">${E(ed.years)} · ${E(ed.score)}</span></p><p class="lab">Interests</p>${A.interests.map(x => chip(x, 0)).join("")}<div class="pk">${ART.range({ w: 900, h: 210, seed: 7, moon: 1, aurora: 1, tent: 1 })}</div>`;
$("avw").insertAdjacentHTML("beforeend", ART.ring);
const gl = ["M4 18 18 4M6 6l12 12", "M12 3 3 8l9 5 9-5zM3 13l9 5 9-5", "M12 4 4 19h16zM12 4v0"];
$("pi").innerHTML = D.pillars.map((p, i) => `<div class="fc s" tabindex="0" role="button" aria-label="${E(p.title)}, press to flip"><div class="in"><div class="f"><div class="ps"><i style="background:${p.color}22"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${p.color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${gl[i % 3]}"/></svg></i><h3>${E(p.title)}</h3></div><span class="hint">Flip ↻</span></div><div class="b"><p style="margin:0;font-size:.95rem">${E(p.text)}</p></div></div></div>`).join("");
$("pj").innerHTML = D.projects.map((p, pi) => `<div class="fc" tabindex="0" role="button" aria-label="${E(p.name)} project, press to flip"><div class="in"><div class="f">${p.cover ? `<div class="pa sh"><img src="${E(p.cover)}" alt="${E(p.name)} home screen" loading="lazy" decoding="async"><button class="btn gb" data-g="${pi}" type="button">View ${p.shots.length} screens →</button></div>` : `<div class="pa">${ART[p.art] || ""}</div>`}<h3 style="margin:0 0 10px;font-size:1.4rem">${E(p.name)}</h3><div>${p.stack.map(s => `<span class="tag">${E(s)}</span>`).join("")}</div><span class="hint">Flip ↻</span></div><div class="b"><h3 style="margin:0 0 8px;font-size:1.3rem">${E(p.name)}</h3><p style="margin:0 0 8px;font-size:.95rem">${E(p.desc)}</p>${p.points ? `<ul style="padding-left:18px;margin:0 0 8px;font-size:.88rem;color:var(--mu)">${p.points.map(x => `<li>${E(x)}</li>`).join("")}</ul>` : ""}${p.shots ? `<button class="btn" data-g="${pi}" type="button" style="margin:4px 8px 0 0;padding:7px 18px">Screenshots</button>` : ""}${p.live ? `<a class="btn p" href="${E(p.live)}" target="_blank" rel="noopener" style="display:inline-block;margin:4px 8px 0 0;padding:7px 18px">Open live app ↗</a>` : ""}${p.url ? `<a class="btn${p.live ? "" : " p"}" href="${E(p.url)}" style="display:inline-block;padding:7px 18px">View on GitHub →</a>` : '<p style="margin:6px 0 0;color:var(--cy)">Private / in-house</p>'}</div></div></div>`).join("");
// stack: filter tabs + category cards
const cats = [...new Set(D.skills.map(s => s.category))];
$("sg").innerHTML = cats.map((c, i) => `<div class="card sk" data-c="${E(c)}"><h3 style="display:flex;align-items:center;gap:10px;margin:0 0 14px;font-size:1.1rem"><i style="width:4px;height:18px;border-radius:2px;background:${COL[i % 6]}"></i>${E(c)}</h3>${D.skills.filter(s => s.category === c).map(s => chip(s.name)).join("")}</div>`).join("");
$("tb").innerHTML = ["All", ...cats].map((c, i) => `<button aria-pressed="${!i}">${E(c)}</button>`).join("");
$("tb").onclick = e => { if (e.target.tagName !== "BUTTON") return; const c = e.target.textContent;[...$("tb").children].forEach(b => b.setAttribute("aria-pressed", b === e.target)); document.querySelectorAll(".sk").forEach(s => { const off = c !== "All" && s.dataset.c !== c; s.classList.toggle("off", off); s.classList.remove("pop"); if (!off) { void s.offsetWidth; s.classList.add("pop") } }) };
// mission path
const path = "M90 165C170 165 220 85 300 85C380 85 440 155 520 155C600 155 660 75 740 75", wp = [[90, 165, "Current mission", D.mission.current, 1], [300, 85, "Learning", A.learning[0], -1], [520, 155, "Learning", A.learning[1], 1], [740, 75, "Learning", A.learning[2], -1]].filter(w => w[3]);
$("ms").innerHTML = `<svg viewBox="0 0 900 250"><path d="${path}" fill="none" stroke="#8b9cff" stroke-opacity=".6" stroke-width="1.6" class="fl"/>` + wp.map((w, i) => { const c = i ? "#22d3ee" : "#fcd34d", ty = w[1] + (w[4] > 0 ? 40 : -48); return `<circle cx="${w[0]}" cy="${w[1]}" r="18" fill="${c}" opacity=".16"/><circle cx="${w[0]}" cy="${w[1]}" r="7" fill="${c}"/><circle cx="${w[0]}" cy="${w[1]}" r="12" fill="none" stroke="${c}" stroke-opacity=".5"/><text x="${w[0]}" y="${ty}" text-anchor="middle" font-size="12" letter-spacing="1.2" fill="#7f89b8" font-family="Fredoka,sans-serif">${w[2].toUpperCase()}</text><text x="${w[0]}" y="${ty + 22}" text-anchor="middle" font-size="16" fill="#f4f6ff" font-family="Fredoka,sans-serif" font-weight="600">${E(w[3])}</text>` }).join("") + `<path d="M-8-6L10 0-8 6-4 0Z" fill="#fff"><animateMotion dur="16s" repeatCount="indefinite" rotate="auto" path="${path}"/></path></svg>`;
$("lg").innerHTML = D.logs.map(l => `<details class="card"><summary><span class="fd" style="color:var(--cy)">${E(l.id)}</span> &nbsp;${E(l.title)} <em>[${E(l.status)}]</em></summary><p>${E(l.body)}</p>${l.link ? `<a href="${E(l.link)}">Open</a>` : ""}</details>`).join("");
// experience carousel
let ei = 0; const ex = D.experience; function showEx() { const e = ex[ei]; $("ex").innerHTML = `<div class="exg"><div><p class="fd" style="color:var(--cy);margin:0">${E(e.dates)}</p><h3 style="font-size:1.6rem;margin:.2em 0">${E(e.org)}</h3><p style="margin-top:0;color:var(--dim)">${E(e.role)}</p><ul style="padding-left:20px">${e.points.map(p => `<li style="margin:6px 0">${E(p)}</li>`).join("")}</ul><div class="car"><button id="pv" aria-label="Previous">←</button><span class="fd">${ei + 1} of ${ex.length}</span><button id="nx" aria-label="Next">→</button></div></div><div class="exa">${ART[e.art] || ""}</div></div>`; $("pv").onclick = () => go(-1); $("nx").onclick = () => go(1) }
function go(d) { const c = $("ex"); c.classList.remove("fi"); c.classList.add("fo"); setTimeout(() => { ei = (ei + d + ex.length) % ex.length; showEx(); c.classList.remove("fo"); void c.offsetWidth; c.classList.add("fi") }, RM ? 0 : 280) } showEx();
document.addEventListener("keydown", e => { if (document.body.classList.contains("lbo")) return; const k = e.key === "ArrowRight" ? "nx" : e.key === "ArrowLeft" ? "pv" : null; if (k && $(k)) $(k).click() });
// resume
const RS = D.resume; $("hr").href = RS.pdf;
$("rs").innerHTML = `<div class="card rc"><button class="rthumb" type="button" data-rv aria-label="View resume full screen">${ART.resume}<span>Click to view</span></button><p class="rnote">${E(RS.note)}</p><button class="btn p" type="button" data-rv>View resume</button><div class="rdl"><a class="btn" href="${E(RS.pdf)}" download>↓ PDF</a><a class="btn" href="${E(RS.docx)}" download>↓ Word</a></div></div>
<div class="card"><p class="lab" style="margin-top:0">At a glance</p><ul><li><b style="color:var(--fg)">Education:</b> ${E(ed.degree)}, ${E(ed.years)} · ${E(ed.score)}</li><li><b style="color:var(--fg)">Experience:</b> ${ex.map(e => E(e.role.split(" · ")[0]) + " at " + E(e.org)).join("; ")}</li><li><b style="color:var(--fg)">Projects:</b> ${D.projects.slice(0, 3).map(p => E(p.name)).join(", ")}</li></ul><p class="lab">Core skills</p>${D.skills.slice(0, 9).map(s => chip(s.name)).join("")}</div>`;
// full-screen resume viewer. Close with the buttons, Esc, a click outside the page, or the browser's Back button.
const RV = $("rv"), RVS = $("rvs"), PJS = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/";
let pdfDoc = null, pdfJob = null, zoom = 1, drawNo = 0, rvLast = null;
$("rvd").href = RS.pdf; $("rvw").href = RS.docx; $("rvo").href = RS.pdf;
function loadPdf() {
    return pdfJob || (pdfJob = new Promise((ok, no) => {
        const s = document.createElement("script"), t = setTimeout(no, 8000);
        s.src = PJS + "pdf.min.js"; s.onload = () => { clearTimeout(t); ok() }; s.onerror = no; document.head.append(s);
    }).then(() => { pdfjsLib.GlobalWorkerOptions.workerSrc = PJS + "pdf.worker.min.js"; return pdfjsLib.getDocument({ url: RS.pdf, isEvalSupported: false }).promise })
        .then(d => pdfDoc = d));
}
async function drawResume() {
    const no = ++drawNo, base = Math.min(820, RVS.clientWidth - 32), dpr = Math.min(devicePixelRatio || 1, 2), pages = [];
    for (let n = 1; n <= pdfDoc.numPages; n++) {
        const pg = await pdfDoc.getPage(n), w = base * zoom, vp = pg.getViewport({ scale: w / pg.getViewport({ scale: 1 }).width * dpr }), cv = document.createElement("canvas");
        cv.width = vp.width; cv.height = vp.height; cv.style.width = w + "px"; cv.setAttribute("aria-label", "Resume page " + n);
        await pg.render({ canvasContext: cv.getContext("2d"), viewport: vp }).promise;
        if (no !== drawNo) return; pages.push(cv);
    }
    RVS.replaceChildren(...pages);
}
function setZoom(z) {
    if (!pdfDoc) return;
    zoom = Math.min(2.5, Math.max(.5, z)); $("rvz").textContent = Math.round(zoom * 100) + "%"; drawResume();
}
function rvOpen() {
    rvLast = document.activeElement; RV.hidden = false; document.body.classList.add("lbo"); history.pushState({ rv: 1 }, ""); $("rvx").focus();
    if (pdfDoc) return setZoom(1);
    RVS.innerHTML = '<p class="rvm">Loading resume…</p>';
    loadPdf().then(() => { $("rvzb").hidden = false; setZoom(1) }, () => {
        pdfJob = null; $("rvzb").hidden = true; RVS.innerHTML = `<iframe title="Resume" src="${E(RS.pdf)}#view=FitH"></iframe>`;
    });
}
function rvHide() { if (RV.hidden) return; RV.hidden = true; document.body.classList.remove("lbo"); if (rvLast && rvLast.focus) rvLast.focus({ preventScroll: true }) }
function rvClose() { const pushed = history.state && history.state.rv; rvHide(); if (pushed) history.back() }
addEventListener("popstate", rvHide);
document.addEventListener("click", e => { if (e.target.closest("[data-rv]")) rvOpen() });
$("rvx").onclick = $("rvx2").onclick = rvClose;
$("rvm").onclick = () => setZoom(zoom - .25); $("rvp").onclick = () => setZoom(zoom + .25); $("rvz").onclick = () => setZoom(1);
RVS.addEventListener("click", e => { if (e.target === RVS) rvClose() });
RVS.addEventListener("dblclick", e => { if (e.target.tagName === "CANVAS") setZoom(zoom > 1 ? 1 : 1.75) });
document.addEventListener("keydown", e => {
    if (RV.hidden) return;
    if (e.key === "Escape") rvClose();
    else if (e.key === "+" || e.key === "=") setZoom(zoom + .25);
    else if (e.key === "-") setZoom(zoom - .25);
    else if (e.key === "Tab") {
        const f = [...RV.querySelectorAll("a,button")].filter(x => x.offsetParent), i = f.indexOf(document.activeElement);
        e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
});
// flip cards: tap/click or Enter/Space
document.addEventListener("click", e => { const c = e.target.closest(".fc"); if (c && !e.target.closest("a,button")) c.classList.toggle("flip") });
document.addEventListener("keydown", e => { const c = e.target.closest && e.target.closest(".fc"); if (c && e.target === c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); c.classList.toggle("flip") } });
// contact
const mail = D.links[1].url.slice(7); $("ct").textContent = "Happy to talk about web projects, volunteering and education programmes, and collaborations.";
const li = D.links[2].url.replace(/^https?:\/\/(www\.)?linkedin\.com\//, "").replace(/\/$/, "");
$("cr").innerHTML = [["@", "Email", mail, "mailto:" + E(mail), ""], ["in", "LinkedIn", li, E(D.links[2].url), ""], ["GH", "GitHub", D.handle, E(D.links[0].url), ""], ["CV", "Resume", "PDF · Word", E(RS.pdf), " download"]].map(r => `<a class="row" href="${r[3]}"${r[4]}><i>${r[0]}</i><div><b>${r[1]}</b><span>${E(r[2])}</span></div><em>→</em></a>`).join("");
const toast = t => { $("toast").textContent = t; $("toast").classList.add("on"); setTimeout(() => $("toast").classList.remove("on"), 2400) };
$("cp").onclick = e => { e.preventDefault(); (navigator.clipboard ? navigator.clipboard.writeText(mail) : Promise.reject()).then(() => toast("Email copied: " + mail), () => toast(mail)) };
$("fm").onsubmit = e => { e.preventDefault(); const f = e.target.elements, n = f.n.value.trim(); location.href = `mailto:${mail}?subject=${encodeURIComponent("Hello from your portfolio, " + n)}&body=${encodeURIComponent(f.m.value.trim() + "\n\n— " + n + " (" + f.e.value.trim() + ")")}`; toast("Opening your email app…") };
$("ft").textContent = `© ${new Date().getFullYear()} ${D.name} // ${D.handle}`; $("hzs").innerHTML = ART.range({ w: 1200, h: 400, seed: 21, fuji: 1, moon: 1, aurora: 1, tent: 1 });
const pages = [...document.querySelectorAll("main section[id]")], NM = ["Home", "About", "Projects", "Stack", "Mission log", "Experience", "Resume", "Contact"];
pages.forEach((s, i) => { if (i) s.insertAdjacentHTML("afterbegin", `<span class="pn" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>`) });
$("pager").innerHTML = pages.map((s, i) => `<a href="#${s.id}" aria-label="${NM[i]}"><span>${NM[i]}</span></a>`).join("");
function setPage(id) { const i = pages.findIndex(s => s.id === id); if (i < 0) return; document.querySelectorAll("#pager a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + id)); $("pc").textContent = `${String(i + 1).padStart(2, "0")} / ${String(pages.length).padStart(2, "0")} · ${NM[i]}` } setPage("top");
// scene, scroll, nav highlight, reveal
const SC = window.makeScene($("scene")); let P = 0, S = 0, mx = 0, my = 0, Mx = 0, My = 0;
function onScroll() { const m = document.documentElement.scrollHeight - innerHeight; P = Math.min(1, scrollY / Math.max(1, m)); $("bar").style.width = P * 100 + "%"; if (RM) SC.draw(P, 0, 0, 0) }
addEventListener("scroll", onScroll, { passive: true }); addEventListener("resize", () => RM && SC.draw(P, 0, 0, 0)); addEventListener("pointermove", e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; px = e.clientX; py = e.clientY; if (fine) { cg.style.opacity = 1; const b = e.target.closest && e.target.closest(".btn"); if (b) { const r = b.getBoundingClientRect(); b.style.transform = `translate(${((e.clientX - r.left - r.width / 2) * .22).toFixed(1)}px,${((e.clientY - r.top - r.height / 2) * .3).toFixed(1)}px)` } } });
document.addEventListener("pointerout", e => { const b = e.target.closest && e.target.closest(".btn"); if (b) b.style.transform = "" });
addEventListener("pointerdown", e => { if (RM) return; for (let i = 0; i < 10; i++) { const s = document.createElement("i"); s.className = "bs"; s.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;--a:${i * 36}deg`; document.body.append(s); setTimeout(() => s.remove(), 800) } });
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { document.querySelectorAll("nav a").forEach(a => a.toggleAttribute("aria-current", a.getAttribute("href") === "#" + e.target.id)); setPage(e.target.id) } }), { rootMargin: "-45% 0px -50% 0px" });
const rv = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); rv.unobserve(e.target) } }), { threshold: .08 });
document.querySelectorAll("main section[id]").forEach(s => io.observe(s)); document.querySelectorAll(".rv").forEach(s => rv.observe(s));
const lys = [...document.querySelectorAll(".rng .ly")], cg = document.createElement("div"); cg.id = "cg"; document.body.append(cg); let px = innerWidth / 2, py = innerHeight / 2, Cx = px, Cy = py; const fine = matchMedia("(hover:hover)").matches && !RM;
function loop(t) { S += (P - S) * .07; if (fine) { Cx += (px - Cx) * .14; Cy += (py - Cy) * .14; cg.style.transform = `translate(${Cx.toFixed(1)}px,${Cy.toFixed(1)}px)` } lys.forEach(g => g.style.transform = `translateX(${(-Mx * g.dataset.d * 36).toFixed(1)}px)`); Mx += (mx - Mx) * .05; My += (my - My) * .05; SC.draw(S, Mx, My, t); $("hv").style.transform = `perspective(900px) rotateY(${(Mx * 12).toFixed(2)}deg) rotateX(${(-My * 9).toFixed(2)}deg)`; requestAnimationFrame(loop) }
onScroll(); RM ? SC.draw(0, 0, 0, 0) : requestAnimationFrame(loop);

// ---- launch sequence (intro)
const LD = $("ld"), seen = (() => { try { return sessionStorage.getItem("seen") } catch (e) { return null } })(), MIN = RM ? 150 : (seen ? 1000 : 2800), BD = document.body, MS = ["Calibrating telescope…", "Mapping constellations…", "Charting the route…", "Ready for launch"];
let done = false, loaded = false; const t0 = performance.now();
Promise.all([document.fonts ? document.fonts.ready : 0, new Promise(r => document.readyState === "complete" ? r() : addEventListener("load", r))]).then(() => loaded = true);
setTimeout(() => loaded = true, 5000); // never let one slow file hold the loading screen
if (seen) LD.classList.add("fast");
function launch() {
    if (done) return; done = true; try { sessionStorage.setItem("seen", "1") } catch (e) { } LD.classList.add("go"); BD.classList.remove("ld"); BD.classList.add("ready");
    if (!RM) { SC.warp(1); const t1 = performance.now(); (function f() { const q = Math.min(1, (performance.now() - t1) / 3000); SC.warp(Math.pow(1 - q, 2.4)); if (q < 1) requestAnimationFrame(f) })() } setTimeout(() => LD.remove(), 1600)
}
function tick() { if (done) return; const p = Math.min(1, (performance.now() - t0) / MIN); $("ldb").style.width = p * 100 + "%"; $("lds").textContent = MS[Math.min(3, Math.floor(p * 3.99))]; if (p >= 1 && loaded) launch(); else requestAnimationFrame(tick) }
addEventListener("keydown", () => { if (loaded) launch() }); LD.addEventListener("click", () => { if (loaded) launch() }); BD.classList.add("ld"); if (!RM) SC.warp(1); tick();

// motion switch: shown only when the device asks for reduced motion
if (matchMedia("(prefers-reduced-motion:reduce)").matches) { const b = document.createElement("button"); b.id = "mt"; b.className = "btn"; b.type = "button"; b.textContent = RM ? "Turn on animations" : "Reduce motion"; b.onclick = () => { try { localStorage.setItem("motion", RM ? "on" : "off") } catch (e) { } location.reload() }; document.querySelector("nav").append(b) }

// ---- screenshot gallery (lightbox)
const LB = $("lb"); let gs = [], gi = 0, lastF = null, tx = null;
function lbShow(i, dir) {
    gi = (i + gs.length) % gs.length; const s = gs[gi], im = $("lbi"); im.src = s.src; im.alt = s.title; im.style.setProperty("--dir", dir || 1); im.classList.remove("sw"); void im.offsetWidth; im.classList.add("sw");
    $("lbt2").textContent = s.title; $("lbt3").textContent = s.title; $("lbc").textContent = s.text; $("lbn").textContent = `${gi + 1} / ${gs.length}`;[...$("lbth").children].forEach((t, k) => { t.classList.toggle("on", k === gi); if (k === gi) t.scrollIntoView({ block: "nearest", inline: "center" }) })
}
function lbOpen(pi, i) {
    const p = D.projects[pi]; if (!p || !p.shots) return; gs = p.shots; lastF = document.activeElement; $("lbn1").textContent = p.name;
    $("lbth").innerHTML = gs.map((s, k) => `<button class="th" type="button" aria-label="${E(s.title)}"><img src="${E(s.thumb || s.src)}" alt="" loading="lazy"></button>`).join(""); LB.hidden = false; document.body.classList.add("lbo"); lbShow(i || 0, 1); $("lbx").focus()
}
function lbClose() { LB.hidden = true; document.body.classList.remove("lbo"); if (lastF && lastF.focus) lastF.focus() }
document.addEventListener("click", e => { const g = e.target.closest("[data-g]"); if (g) lbOpen(+g.dataset.g) });
$("lbx").onclick = lbClose; $("lbp").onclick = () => lbShow(gi - 1, -1); $("lbnx").onclick = () => lbShow(gi + 1, 1);
$("lbth").onclick = e => { const t = e.target.closest(".th"); if (t) { const k = [...$("lbth").children].indexOf(t); lbShow(k, k > gi ? 1 : -1) } };
LB.addEventListener("click", e => { if (e.target === LB) lbClose() });
document.addEventListener("keydown", e => { if (LB.hidden) return; if (e.key === "Escape") lbClose(); else if (e.key === "ArrowRight") lbShow(gi + 1, 1); else if (e.key === "ArrowLeft") lbShow(gi - 1, -1) });
LB.addEventListener("touchstart", e => { tx = e.touches[0].clientX }, { passive: true }); LB.addEventListener("touchend", e => { if (tx === null) return; const dx = e.changedTouches[0].clientX - tx; tx = null; if (Math.abs(dx) > 50) lbShow(gi + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1) });
