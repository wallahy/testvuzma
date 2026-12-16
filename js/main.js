document.querySelectorAll("[data-link]").forEach(a=>{const u=LINKS[a.dataset.link];if(u&&u!=="#")a.href=u;});

/* product cards -> dedicated checkout page */
document.querySelectorAll("[data-prod]").forEach(a=>a.addEventListener("click",e=>{e.preventDefault();location.href="product.html?prod="+encodeURIComponent(a.dataset.prod)}));

/* discord login (OAuth2 implicit) */
const DCBTN=document.getElementById("dcbtn"),DCCLIENT="1572232361125355601";
let dcUser=null;
const dAv=u=>u.avatar?`https://cdn.discordapp.com/avatars/${u.id}/${u.avatar}.png?size=64`:`https://cdn.discordapp.com/embed/avatars/${Number((BigInt(u.id)>>22n)%6n)}.png`;
const dcSet=u=>{
 dcUser=u;
 let chip=document.getElementById("dchip");
 if(!u){if(chip)chip.remove();const m=document.getElementById("dmenu");if(m)m.remove();DCBTN.hidden=false;return}
 DCBTN.hidden=true;
 if(!chip){
  chip=document.createElement("div");chip.id="dchip";chip.className="dchip";chip.title="Account";chip.setAttribute("aria-expanded","false");
  chip.innerHTML='<img alt=""><span></span><svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>';
  DCBTN.parentElement.insertBefore(chip,DCBTN);
  chip.addEventListener("click",e=>{e.stopPropagation();toggleMenu()});
 }
 chip.querySelector("img").src=dAv(u);
 chip.querySelector("span").textContent=u.global_name||u.username;
};

/* site settings – persisted */
const SW=[["","Vyron Purple","#7c5ce9"],["blue","Ocean","#4f8df5"],["pink","Sakura","#e95cb3"],["green","Emerald","#3fd98a"],["orange","Ember","#f59a4f"]];
let SET;try{SET=JSON.parse(localStorage.getItem("vyset")||"{}")}catch(e){SET={}}
const markSw=()=>document.querySelectorAll(".sw").forEach(b=>b.classList.toggle("on",(b.dataset.t||"")===(SET.theme||"")));
const applySet=()=>{
 document.documentElement.dataset.theme=SET.theme||"";
 const gf=document.getElementById("gfhost")||document.getElementById("bg");
 if(gf)gf.style.display=SET.bg===0?"none":"";
 document.documentElement.classList.toggle("rm",!!SET.rm);
 if(window.GF)GF.pause(SET.bg===0||!!SET.rm);
 const tb=document.getElementById("tgBg"),tm2=document.getElementById("tgMo");
 if(tb)tb.classList.toggle("on",SET.bg!==0);if(tm2)tm2.classList.toggle("on",!!SET.rm);
 markSw();
};
const saveSet=()=>{localStorage.setItem("vyset",JSON.stringify(SET));applySet()};

/* account dropdown */
const toggleMenu=()=>{
 const u=dcUser;if(!u)return;
 let m=document.getElementById("dmenu");
 if(!m){
  m=document.createElement("div");m.id="dmenu";m.className="dmenu";
  m.innerHTML=`<div class="dmh"><img alt=""><div><b></b><small></small></div></div>
  <a class="dmi" id="dmProf" href="#" target="_blank" rel="noopener">View Discord profile ↗</a>
  <button class="dmi" id="dmSet" type="button">Settings</button>
  <div class="dml">Theme</div><div class="dmsw" id="dmSw"></div>
  <button class="dmi out" id="dmOut" type="button">Log out</button>`;
  document.querySelector(".nav-r").appendChild(m);
  m.querySelector("#dmSw").innerHTML=SW.map(t=>`<button class="sw" type="button" data-t="${t[0]}" title="${t[1]}" style="--c:${t[2]}"></button>`).join("");
  m.querySelector("#dmSw").addEventListener("click",e=>{const b=e.target.closest(".sw");if(b){SET.theme=b.dataset.t;saveSet()}});
  m.querySelector("#dmSet").onclick=()=>{closeMenu();openSet()};
  m.querySelector("#dmOut").onclick=()=>{localStorage.removeItem("dc_tok");dcSet(null)};
 }
 m.querySelector(".dmh img").src=dAv(u);
 m.querySelector(".dmh b").textContent=u.global_name||u.username;
 m.querySelector(".dmh small").textContent="@"+u.username;
 m.querySelector("#dmProf").href=`https://discord.com/users/${u.id}`;
 const on=!m.classList.contains("on");
 m.classList.toggle("on",on);
 const ch=document.getElementById("dchip");if(ch)ch.setAttribute("aria-expanded",on);
};
const closeMenu=()=>{const m=document.getElementById("dmenu");if(m)m.classList.remove("on");const ch=document.getElementById("dchip");if(ch)ch.setAttribute("aria-expanded","false")};
document.addEventListener("click",e=>{if(!e.target.closest("#dmenu")&&!e.target.closest("#dchip"))closeMenu()});

/* settings modal */
const setm=document.getElementById("setm");
const closeSet=()=>{setm.classList.remove("on");setm.setAttribute("aria-hidden","true")};
const openSet=()=>{
 const u=dcUser,su=document.getElementById("setUser");
 su.innerHTML=u?`<img src="${dAv(u)}" alt=""><div><b>${u.global_name||u.username}</b><small>@${u.username} · logged in with Discord</small></div>`:`<div><b>Not logged in</b><small>use "Login with Discord" in the navbar</small></div>`;
 setm.classList.add("on");setm.setAttribute("aria-hidden","false");
};
document.getElementById("setx").onclick=closeSet;
setm.addEventListener("click",e=>{if(e.target===setm)closeSet()});
document.getElementById("setSw").innerHTML=SW.map(t=>`<button class="sw" type="button" data-t="${t[0]}" title="${t[1]}" style="--c:${t[2]}"></button>`).join("");
document.getElementById("setSw").addEventListener("click",e=>{const b=e.target.closest(".sw");if(b){SET.theme=b.dataset.t;saveSet()}});
document.getElementById("tgBg").onclick=()=>{SET.bg=SET.bg===0?1:0;saveSet()};
document.getElementById("tgMo").onclick=()=>{SET.rm=!SET.rm;saveSet()};
document.getElementById("setOut").onclick=()=>{localStorage.removeItem("dc_tok");dcSet(null);closeSet()};
addEventListener("keydown",e=>{if(e.key==="Escape"){closeSet();closeMenu()}});
applySet();

const dcLoad=async t=>{try{const r=await fetch("https://discord.com/api/users/@me",{headers:{Authorization:`Bearer ${t}`}});if(!r.ok)throw 0;dcSet(await r.json())}catch(e){localStorage.removeItem("dc_tok");dcSet(null)}};
const hp=new URLSearchParams(location.hash.slice(1));
if(hp.get("access_token")){localStorage.setItem("dc_tok",hp.get("access_token"));history.replaceState(null,"",location.pathname+location.search)}
const dct=localStorage.getItem("dc_tok");
if(dct)dcLoad(dct);
DCBTN.onclick=e=>{e.preventDefault();location.href=`https://discord.com/oauth2/authorize?client_id=${DCCLIENT}&response_type=token&redirect_uri=${encodeURIComponent(location.href.split("#")[0])}&scope=identify`};
document.getElementById("yr").textContent=new Date().getFullYear();

const W=[["Instant delivery","Your key and download land the moment your payment confirms – no waiting on a human."],["Undetected builds","Every product is maintained and pushed as soon as a new detection wave or game patch lands."],["One library","Everything you buy – keys, downloads and guides – lives in one account in one place."],["Made by players","Built by a community that plays the same games you do."],["Updates on Discord","New games and new builds are announced as soon as they are ready."],["Help when you need it","Ask questions, share feedback and get support from the community and team."]];
document.getElementById("cards").innerHTML=W.map((f,i)=>`<div class="card rv" style="--i:${i%3}"><h3>${f[0]}</h3><p style="margin:0">${f[1]}</p></div>`).join("");

/* FAQ */
const Q=[["What is Vyron Client?","Vyron is a large community server that makes clients for free and paid Steam games. Everything is available in one place, with updates posted on Discord."],
["Which games are supported?","Rob Run Internal and Bloodstrike External are live now, plus our HWID Spoofer. New games are added regularly – join the Discord to see what is coming next."],
["How do I buy a product?","Hit Buy now on any product card. Pick your payment method, send the payment, then post your screenshot in the payment-proof channel on Discord to get your roles and download."],
["How do I get a paid client?","Press Buy now on a product card. Complete checkout, then claim your roles on Discord – support will hand over your download right away."],
["Where do I get help and updates?","Join the Discord. Support, announcements and new releases are posted there first."],
["What are the system requirements?","A Windows PC that can run the game you want to use, installed through Steam."]];
const fq=document.getElementById("faqs");
fq.innerHTML=Q.map((q,i)=>`<div class="q rv" style="--i:${i}"><button aria-expanded="false" aria-controls="a${i}">${q[0]}<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></button><div class="a" id="a${i}"><div><p>${q[1]}</p></div></div>`).join("");
fq.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const q=b.parentElement,o=q.classList.contains("open");fq.querySelectorAll(".q.open").forEach(x=>{x.classList.remove("open");x.firstChild.setAttribute("aria-expanded","false")});if(!o){q.classList.add("open");b.setAttribute("aria-expanded","true")}});

/* reviews carousel + orbit */
const ring=document.getElementById("ring"),track=document.getElementById("track");
ring.innerHTML=ORBIT.map((n,i)=>`<img class="dot" alt="" src="${pfp(n)}" style="--a:${i*360/ORBIT.length+20}deg;--k:${i}">`).join("");
track.innerHTML=REVIEWS.map((r,i)=>`<div class="rc" data-i="${i}"><div class="rh"><img class="av" alt="" width="34" height="34" src="${pfp(r.p)}"><div><b>@${r.u}</b><small>Vyron member</small></div></div><p>${r.t}</p></div>`).join("");
const rcs=[...track.children],N=rcs.length;let cur=0,timer;
function place(){const half=Math.floor(N/2);rcs.forEach((c,i)=>{const o=((i-cur+N+half)%N)-half,abs=Math.abs(o);c.style.setProperty("--o",o);c.style.setProperty("--s",o===0?1:.93);c.style.setProperty("--op",o===0?1:abs===1?.38:0);c.style.pointerEvents=abs>1?"none":"auto";c.classList.toggle("act",o===0)})}
function auto(){clearInterval(timer);if(!matchMedia("(prefers-reduced-motion:reduce)").matches)timer=setInterval(()=>{cur=(cur+1)%N;place()},4500)}
track.addEventListener("click",e=>{const c=e.target.closest(".rc");if(c){cur=+c.dataset.i;place();auto()}});
track.addEventListener("pointerenter",()=>clearInterval(timer));track.addEventListener("pointerleave",auto);
place();auto();

/* window tilt */
const win=document.getElementById("win"),stage=document.getElementById("stage");
stage.addEventListener("pointermove",e=>{const b=stage.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;win.style.setProperty("--ry",(x*10).toFixed(2)+"deg");win.style.setProperty("--rx",(-y*8).toFixed(2)+"deg")});
stage.addEventListener("pointerleave",()=>{win.style.setProperty("--rx","0deg");win.style.setProperty("--ry","0deg")});

/* card spotlight */
document.addEventListener("pointermove",e=>{const c=e.target.closest&&e.target.closest(".card");if(c){const b=c.getBoundingClientRect();c.style.setProperty("--mx",e.clientX-b.left+"px");c.style.setProperty("--my",e.clientY-b.top+"px")}});

/* client on/off compare slider */
const cmp=document.getElementById("cmp");
if(cmp){const r=cmp.querySelector(".cmp-range"),set=()=>cmp.style.setProperty("--pos",r.value+"%");r.addEventListener("input",set);set()}

/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("on");io.unobserve(e.target)}}),{threshold:.12,rootMargin:"0px 0px -6% 0px"});
document.querySelectorAll(".rv").forEach(el=>io.observe(el));

/* header, progress, mobile menu */
const hd=document.getElementById("hd"),pg=document.getElementById("prog");
function sc(){const y=scrollY;hd.classList.toggle("s",y>20);const m=document.documentElement.scrollHeight-innerHeight;pg.style.transform=`scaleX(${m>0?y/m:0})`}
addEventListener("scroll",sc,{passive:true});sc();
const mn=document.getElementById("menu"),bb=document.getElementById("bg-btn");
bb.onclick=()=>{const o=mn.classList.toggle("open");bb.setAttribute("aria-expanded",o)};
mn.addEventListener("click",e=>{if(e.target.tagName==="A"){mn.classList.remove("open");bb.setAttribute("aria-expanded","false")}});
