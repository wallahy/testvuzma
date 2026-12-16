/* product page – plan picker + purchase -> checkout */
document.querySelectorAll("[data-link]").forEach(a=>{const u=LINKS[a.dataset.link];if(u&&u!=="#")a.href=u;});
document.getElementById("yr").textContent=new Date().getFullYear();
const bg=document.getElementById("bg-btn"),menu=document.getElementById("menu");
if(bg)bg.addEventListener("click",()=>{const o=menu.classList.toggle("open");bg.setAttribute("aria-expanded",o)});
const hd=document.getElementById("hd");let lastY=0;
addEventListener("scroll",()=>{const y=scrollY;
  hd.classList.toggle("s",y>10);
  hd.classList.toggle("hide",y>80&&y>lastY);
  lastY=y},{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("on");io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".rv:not(.on)").forEach(el=>io.observe(el));

const prod=new URLSearchParams(location.search).get("prod")||"Vyron Client";
document.getElementById("pdTitle").textContent=prod.toUpperCase();
document.title=prod+" – Vyron Client";
const PD_ART={"Rob Run Internal":{bg:"assets/products/robrun-product.png"},
 "Bloodstrike External":{bg:"assets/products/bloodstrike-bg.jpg"},
 "HWID Spoofer":{bg:"assets/products/spoofer.jpg"}};
const pa=PD_ART[prod],artEl=document.getElementById("pdArt");
if(pa){artEl.style.background=`url("${pa.bg}") center/cover`;
 if(pa.ch)artEl.innerHTML=`<img class="pdchar" src="${pa.ch}" alt="">`;}

const PL=(typeof PLANS!=="undefined")?PLANS:[{id:"life",n:"Lifetime",sub:"One payment, every future update",p:7.99}];
let sel=0,qty=1;
const plansEl=document.getElementById("pdPlans");
plansEl.innerHTML=PL.map((p,i)=>`<label class="pplan${i===0?" on":""}"><input type="radio" name="pplan" value="${i}"${i?"":" checked"}><span class="pradio"></span><span class="pinfo"><b>${p.n}</b><small>${p.sub}</small></span><span class="pprice2">$${p.p.toFixed(2)}</span>${p.tag?`<span class="ptag2">${p.tag}</span>`:""}</label>`).join("");
plansEl.addEventListener("change",e=>{const i=+e.target.value;sel=i;
  plansEl.querySelectorAll(".pplan").forEach((el,j)=>el.classList.toggle("on",j===i));});

const qEl=document.getElementById("pdQ");
document.getElementById("pdQm").onclick=()=>{if(qty>1){qty--;qEl.textContent=qty}};
document.getElementById("pdQp").onclick=()=>{if(qty<9){qty++;qEl.textContent=qty}};

document.getElementById("pdBuy").onclick=()=>{
  const p=PL[sel];
  location.href="checkout.html?i="+encodeURIComponent(prod)+"&plan="+encodeURIComponent(p.n)+"&p="+p.p+"&q="+qty;
};
document.getElementById("pdCart").onclick=e=>{
  const b=e.currentTarget;b.classList.add("done");
  const old=b.innerHTML;b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 12.5 9.5 18 20 6.5"/></svg>Added';
  setTimeout(()=>{b.innerHTML=old;b.classList.remove("done")},1600);
};

/* screenshot carousel – build one tile per shot for this product */
const PD_SHOTS={"Rob Run Internal":["assets/shots/robrun-1.jpg","assets/shots/robrun-2.png","assets/shots/robrun-3.png","assets/shots/robrun-4.png","assets/shots/robrun-5.png","assets/shots/robrun-6.png","assets/shots/robrun-7.png","assets/shots/robrun-8.png"],
 "Bloodstrike External":["assets/shots/bloodstrike-1.png","assets/shots/bloodstrike-2.png","assets/shots/bloodstrike-3.png","assets/shots/bloodstrike-4.jpg","assets/shots/bloodstrike-5.png"],"HWID Spoofer":["assets/shots/spoofer-1.png","assets/shots/spoofer-2.png","assets/shots/spoofer-3.png"]};
const shots=document.getElementById("pdShots");
const shList=PD_SHOTS[prod]||[];
if(shList.length)shots.innerHTML=shList.map(s=>`<div class="pdshot" style="background:url('${s}') center/cover"></div>`).join("");

/* lightbox preview */
const lbx=document.createElement("div");lbx.className="lbx";
lbx.innerHTML='<button class="lbxb lbxp" aria-label="Previous"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M15 5l-7 7 7 7"/></svg></button><img class="lbximg" alt="Screenshot preview"><button class="lbxb lbxn" aria-label="Next"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M9 5l7 7-7 7"/></svg></button>';
document.body.appendChild(lbx);
const lbxImg=lbx.querySelector(".lbximg");let cur=0;
function openLbx(i){cur=i;lbxImg.src=shList[cur];lbx.classList.add("on");document.body.style.overflow="hidden"}
function closeLbx(){lbx.classList.remove("on");document.body.style.overflow=""}
shots.addEventListener("click",e=>{const t=e.target.closest(".pdshot");if(!t||!shList.length)return;openLbx([...shots.children].indexOf(t))});
lbx.addEventListener("click",e=>{if(e.target===lbx)closeLbx()});
lbx.querySelector(".lbxp").onclick=e=>{e.stopPropagation();openLbx((cur-1+shList.length)%shList.length)};
lbx.querySelector(".lbxn").onclick=e=>{e.stopPropagation();openLbx((cur+1)%shList.length)};
addEventListener("keydown",e=>{if(!lbx.classList.contains("on"))return;
 if(e.key==="Escape")closeLbx();
 if(e.key==="ArrowLeft")lbx.querySelector(".lbxp").click();
 if(e.key==="ArrowRight")lbx.querySelector(".lbxn").click()});
document.getElementById("pdPrev").onclick=()=>shots.scrollBy({left:-260,behavior:"smooth"});
document.getElementById("pdNext").onclick=()=>shots.scrollBy({left:260,behavior:"smooth"});
