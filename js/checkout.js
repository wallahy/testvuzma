document.querySelectorAll("[data-link]").forEach(a=>{const u=LINKS[a.dataset.link];if(u&&u!=="#")a.href=u;});

/* product picked on the store page -> ?i=Product Name */
const ITEM_THUMB={"Rob Run Internal":"assets/products/robrun.jpg","Bloodstrike External":"assets/products/bloodstrike.jpg","HWID Spoofer":"assets/products/spoofer.jpg"};
const qs=new URLSearchParams(location.search);
const item=qs.get("i")||"Vyron Client";
const plan=qs.get("plan")||"";
const unitName=item+(item.includes("|")?"":" | "+(plan||"Lifetime"));
document.getElementById("coItemName").textContent=unitName;
const th=ITEM_THUMB[item];if(th)document.getElementById("koThumb").src=th;

/* crypto wallets – [key, name, ticker, glyph|img, tag] */
const CW=[["btc","Bitcoin","BTC","assets/coins/btc.png"],["ltc","Litecoin","LTC","assets/coins/ltc.png","Track Me!"],["usdt","USDT","TRC-20","₮"],["eth","Ethereum","ERC-20","assets/coins/eth.png"],["trx","Tron","TRX","T"],["sol","Solana","SOL","assets/coins/sol.png"]];
const CWLT=(typeof CRYPTO!=="undefined")?CRYPTO:{};
const CEXP={btc:"https://blockchair.com/bitcoin/address/",ltc:"https://blockchair.com/litecoin/address/",usdt:"https://tronscan.org/#/address/",eth:"https://etherscan.io/address/",trx:"https://tronscan.org/#/address/",sol:"https://solscan.io/account/"};
const wRows=CW.filter(c=>CWLT[c[0]]);
const coinStack=wRows.map(c=>c[3].includes("/")?`<img class="coinic coinimg mini" src="${c[3]}" alt="">`:`<span class="coinic mini">${c[3]}</span>`).join("");

/* price + coupons + buyer protection */
const BASE=parseFloat(qs.get("p"))||((typeof PRICE!=="undefined")?PRICE:7.99);
const CPS=(typeof COUPONS!=="undefined")?COUPONS:{};
const BPP_RATE=0.137;
let qty=Math.min(9,Math.max(1,parseInt(qs.get("q"))||1)),applied=0,bppOn=true;
const sub=()=>+(BASE*qty).toFixed(2);
const bpp=()=>bppOn?+(sub()*BPP_RATE).toFixed(2):0;
const amt=()=>+(sub()*(1-applied)+bpp()).toFixed(2);
const fmt=v=>"$"+v.toFixed(2);

/* payment method cards – icons like the reference checkout */
const PPV=(typeof PAY!=="undefined"&&PAY.paypal)||"";
const BRAND_ICONS='<span class="br2"><i class="bv">VISA</i><i class="bm"><i></i><i></i></i><i class="ba">AMEX</i><i class="bd">DISC<b></b></i><i class="bj"><b class="b"></b><b class="r"></b><b class="g"></b></i></span>';
const COIN_ICONS='<span class="cn2"><img src="assets/coins/btc.png" alt="BTC"><img src="assets/coins/eth.png" alt="ETH"><img src="assets/coins/ltc.png" alt="LTC"><span class="cn2g usdt">₮</span><img src="assets/coins/sol.png" alt="SOL"><span class="cn2g doge">Ð</span><span class="cn2g bnb">B</span><span class="cn2m">+7</span></span>';
const IC_CARD='<span class="kic big blue"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="M2.5 9.5h19M6 14.5h5"/></svg></span>';
const IC_PP='<span class="kic big"><img class="payimg" src="assets/paypal.png" alt="PayPal"></span>';
const IC_CR='<span class="kic big orange"><svg viewBox="0 0 24 24"><path fill="#fff" d="M23.638 14.904c-1.602 6.43-8.113 10.34-14.542 8.736C2.67 22.05-1.244 15.525.362 9.105 1.962 2.67 8.475-1.243 14.9.358c6.43 1.605 10.342 8.115 8.738 14.548v-.002zm-6.35-4.613c.24-1.59-.974-2.45-2.64-3.03l.54-2.153-1.315-.33-.525 2.107c-.345-.087-.705-.167-1.064-.25l.526-2.127-1.32-.33-.54 2.165c-.285-.067-.565-.132-.84-.2l-1.815-.45-.35 1.407s.975.225.955.236c.535.136.63.486.615.766l-1.477 5.92c-.075.166-.24.406-.614.314.015.02-.96-.24-.96-.24l-.66 1.51 1.71.426.93.242-.54 2.19 1.32.327.54-2.17c.36.1.705.19 1.05.273l-.51 2.154 1.32.33.545-2.19c2.24.427 3.93.257 4.64-1.774.57-1.637-.03-2.58-1.217-3.196.854-.193 1.5-.76 1.68-1.93h.01zm-3.01 4.22c-.404 1.64-3.157.75-4.05.53l.72-2.9c.896.23 3.757.67 3.33 2.37zm.41-4.24c-.37 1.49-2.662.735-3.405.55l.654-2.64c.744.18 3.137.524 2.75 2.084v.006z"/></svg></span>';
const IC_CA='<span class="kic big green"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M15.5 9.2c-.7-.8-1.9-1.3-3.3-1.3-2.1 0-3.7 1.4-3.7 4.1s1.6 4.1 3.7 4.1c1.4 0 2.6-.5 3.3-1.3"/></svg></span>';
const METS=[["card","Credit/debit card",IC_CARD,BRAND_ICONS]];
METS.push(PPV.includes("@")?["ppe","PayPal",IC_PP,""]:["pp","PayPal",IC_PP,""]);
if(wRows.length)METS.push(["cr","Cryptocurrency",IC_CR,COIN_ICONS]);
if(PAY&&PAY.cashapp)METS.push(["cashapp","Cash App",IC_CA,""]);
document.getElementById("coMets").innerHTML=METS.map((m,i)=>`<label class="kmet"><input type="radio" name="comet" value="${m[0]}"${i?"":" checked"}><span class="kmi">${m[2]}<span class="kmt"><b>${m[1]}</b>${m[3]}</span></span><span class="kdot"></span></label>`).join("");
/* sellix embed binds product buttons on load – keep a hidden one it can latch */
if(typeof SELLIX!=="undefined"&&SELLIX)document.body.insertAdjacentHTML("beforeend",`<button type="button" id="sxbtn" data-sellix-product="${SELLIX}" hidden></button>`);

const cryptoBlock=()=>wRows.length?`<button class="paybtn crybtn" type="button"><span class="coinstack">${coinStack}</span><span><b>Crypto methods</b><small>${wRows.map(c=>c[2]).join(" · ")} — straight to our wallet</small></span><svg class="arr" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg></button><div class="crylist open">${wRows.map(c=>`<button class="cryrow" type="button" data-c="${c[0]}" data-n="${c[1]}">${c[3].includes("/")?`<img class="coinic coinimg" src="${c[3]}" alt="">`:`<span class="coinic">${c[3]}</span>`}<span class="crynm"><b>${c[1]}${c[4]?` <span class="tracktag">${c[4]}</span>`:""}</b><small>${c[2]}</small></span><code>${CWLT[c[0]].slice(0,10)}…${CWLT[c[0]].slice(-5)}</code></button>`).join("")}<p class="cryalert"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2 1 21h22L12 2zm0 4.4L19.8 19H4.2L12 6.4zM11 10h2v5h-2v-5zm0 6.2h2v2h-2v-2z"/></svg><span>If you don't have ltc join our <a href="${LINKS.discord}" target="_blank" rel="noopener">discord</a> for way more methods</span></p></div><div class="crybox" id="crybox"></div>`:"";

/* totals */
const coMail=document.getElementById("coMail");
const upd=()=>{
 document.getElementById("kQ").textContent=qty;
 document.getElementById("kQN").textContent=qty;
 const s=document.getElementById("koItSub");if(s)s.innerHTML="$"+BASE.toFixed(2)+' × <span id="kQN">'+qty+"</span> · "+(plan?plan+" access":"lifetime access");
 document.getElementById("kSub").textContent=fmt(sub());
 document.getElementById("kBppV").textContent=bppOn?"+"+fmt(bpp()):"–";
 document.getElementById("koTotal").textContent=amt().toFixed(2);
 document.getElementById("coTT").textContent=fmt(amt());
 document.getElementById("kPayAmt").textContent=fmt(amt());
 if(applied)document.getElementById("coDiscV").textContent="-"+fmt(+(sub()*applied).toFixed(2));
};
document.getElementById("kQm").onclick=()=>{if(qty>1){qty--;upd()}};
document.getElementById("kQp").onclick=()=>{if(qty<9){qty++;upd()}};
document.getElementById("kTrash").onclick=()=>{qty=1;upd()};
document.getElementById("kBpp").onchange=e=>{bppOn=e.target.checked;upd()};
document.getElementById("coHave").onclick=()=>{document.getElementById("coDc").classList.toggle("open");document.getElementById("coCode").focus()};
document.getElementById("coApply").onclick=()=>{
 const c=document.getElementById("coCode").value.trim().toLowerCase(),msg=document.getElementById("coMsg");
 if(!c)return;
 if(CPS[c]){
  applied=CPS[c];
  document.getElementById("coDisc").classList.add("on");
  document.getElementById("coCodeN").textContent=c.toUpperCase();
  upd();
  msg.hidden=false;msg.className="codemsg ok";msg.textContent=`Code applied – ${CPS[c]*100}% off.`;
 }else{msg.hidden=false;msg.className="codemsg";msg.textContent="That code isn't valid.";}
};

/* pay button */
const paylist=document.getElementById("paylist");
document.getElementById("coGo").onclick=()=>{
 if(!/\S+@\S+\.\S+/.test(coMail.value)){coMail.classList.add("err");coMail.focus();return}
 coMail.classList.remove("err");
 const m=(document.querySelector('input[name="comet"]:checked')||{}).value||"";
 const box=h=>{paylist.innerHTML=h;paylist.classList.add("show")};
 if(m==="ppe")box(`<div class="ppbox"><small>send ${fmt(amt())} to this PayPal email:</small><div class="pprow"><code>${PPV}</code><button type="button" class="crycopy" data-c="${PPV}">copy email</button><a class="crytrack" href="https://www.paypal.com/myaccount/transfer/send" target="_blank" rel="noopener">open PayPal ↗</a></div></div><p class="crynote">when you pay, send a screenshot showing you sent the money to the <b>payment-proof</b> channel on our <a href="${LINKS.discord}" target="_blank" rel="noopener">Discord</a> to get your roles.</p>`);
 else if(m==="cr")box(cryptoBlock());
 else if(m==="card"){
  if(typeof SELLIX!=="undefined"&&SELLIX){const b=document.getElementById("sxbtn");if(b)b.click()}
  else if(PAY&&PAY.card){open(PAY.card,"_blank");showThanks()}
  else box(`<div class="ppbox"><small>card checkout isn't live yet — use PayPal or crypto, or ask us on <a href="${LINKS.discord}" target="_blank" rel="noopener">Discord</a> for more methods.</small></div>`);
 }
 else if(m==="pp"){open(PPV||LINKS.discord,"_blank");showThanks()}
 else if(PAY&&PAY[m]){open(PAY[m],"_blank");showThanks()}
};

/* crypto interactions */
paylist.addEventListener("click",e=>{
 if(e.target.closest("a.paybtn"))showThanks();
 if(e.target.closest(".ppsent")){showThanks();return}
 const tb=e.target.closest(".crybtn,.ppbtn");
 if(tb){tb.nextElementSibling.classList.toggle("open");return;}
 const rw=e.target.closest(".cryrow");
 if(rw){
  const a=CWLT[rw.dataset.c],n=rw.dataset.n;
  const ex=CEXP[rw.dataset.c]||"";
  document.getElementById("crybox").innerHTML=`<div class="cryin"><img alt="${n} address QR" src="https://api.qrserver.com/v1/create-qr-code/?size=132x132&margin=8&data=${encodeURIComponent(a)}"><div class="crya"><small>send ${fmt(amt())} worth of ${n} to:</small><code>${a}</code><div class="cryacts"><button type="button" class="crycopy" data-c="${a}">copy address</button>${ex?`<a class="crytrack" href="${ex}${a}" target="_blank" rel="noopener">Track Me! ↗</a>`:""}</div></div></div><p class="crynote">when you pay, send a screenshot showing you sent the money to the <b>payment-proof</b> channel on our <a href="${LINKS.discord}" target="_blank" rel="noopener">Discord</a> to get your roles.</p>`;
  return;
 }
 const sn=e.target.closest(".crysent");
 if(sn){watchPay(sn.dataset.c,sn.dataset.a);return;}
 const cp=e.target.closest(".crycopy");
 if(cp){navigator.clipboard&&navigator.clipboard.writeText(cp.dataset.c);cp.textContent="copied!";setTimeout(()=>cp.textContent=cp.dataset.c.includes("@")?"copy email":"copy address",1400);}
});

/* ---- payment watcher — polls public explorers ---- */
let watchTimer=null;
async function incoming(coin,addr){
 try{
  if(coin==="btc"){
   const j=await (await fetch(`https://blockchain.info/rawaddr/${addr}?limit=6`)).json();
   return (j.txs||[]).filter(t=>(t.out||[]).some(o=>o.addr===addr&&o.value>0)).map(t=>({id:t.hash,ts:(t.time||0)*1000}));
  }
  if(coin==="ltc"||coin==="eth"){
   const j=await (await fetch(`https://api.blockcypher.com/v1/${coin}/main/addrs/${addr}?limit=8`)).json();
   return (j.txrefs||[]).filter(r=>r.tx_output_n>=0&&r.value>0).map(r=>({id:r.tx_hash,ts:Date.parse(r.confirmed)||0}));
  }
  if(coin==="sol"){
   const r=await fetch("https://api.mainnet-beta.solana.com",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({jsonrpc:"2.0",id:1,method:"getSignaturesForAddress",params:[addr,{limit:6}]})});
   const j=await r.json();
   return (j.result||[]).map(s=>({id:s.signature,ts:(s.blockTime||0)*1000}));
  }
  if(coin==="trx"||coin==="usdt"){
   const j=await (await fetch(`https://apilist.tronscan.org/api/transaction?sort=-timestamp&count=true&limit=6&address=${addr}`)).json();
   return (j.data||[]).map(t=>({id:t.hash||t.txID,ts:t.timestamp}));
  }
 }catch(e){}
 return null;
}
function watchPay(coin,addr){
 clearInterval(watchTimer);
 const box=document.getElementById("crybox");
 const seen=new Set(),t0=Date.now();
 let first=true,ticks=0;
 const paid=id=>{clearInterval(watchTimer);location.hash=`paid/${coin}/${id}`};
 const tick=async()=>{
  const list=await incoming(coin,addr);
  if(list){
   if(first){
    list.forEach(t=>seen.add(t.id));
    const recent=list.find(t=>t.ts>t0-45*60*1000);
    if(recent){paid(recent.id);return;}
   }else{
    const hit=list.find(t=>!seen.has(t.id));
    if(hit){paid(hit.id);return;}
   }
  }
  first=false;
  if(++ticks===12){
   const w=document.getElementById("crywait");
   if(w&&!document.getElementById("cryslow"))
    w.insertAdjacentHTML("beforeend",`<p class="cryslow" id="cryslow">taking a while? if it already sent — <a href="#paid/${coin}/manual">continue to your customer page →</a></p>`);
  }
  if(ticks>90)clearInterval(watchTimer);
 };
 if(box)box.innerHTML=`<div class="crywait" id="crywait"><span class="cryspin"></span><div><b>Watching for your payment…</b><small>the moment it lands on-chain you'll be taken to your customer page — keep this window open</small></div></div>`;
 watchTimer=setInterval(tick,20000);
 tick();
}

/* ---- customer page — #paid/<coin>/<tx> ---- */
function renderPaid(){
 const old=document.getElementById("paidpage");if(old)old.remove();
 if(!location.hash.startsWith("#paid")){document.body.style.overflow="";return;}
 const [,coin,tx]=location.hash.split("/");
 const nm=((CW.find(c=>c[0]===coin)||[])[1])||"crypto";
 const ex=(CEXP[coin]||"")+(tx&&tx!=="manual"?tx:"");
 const got=tx&&tx!=="manual";
 const d=document.createElement("div");
 d.id="paidpage";
 d.innerHTML=`<div class="paidcard"><button class="paidx" type="button" aria-label="back">×</button>
  <div class="paidcheck"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 12.5 9.5 18 20 6.5"/></svg></div>
  <h2>${got?"Payment received!":"Almost there"}</h2>
  <p>${got?`we picked up your ${nm} transaction on-chain.`:`we couldn't confirm a tx yet – if you sent it, it'll show up shortly.`}</p>
  ${tx?`<div class="paidtx"><small>transaction</small><code>${tx}</code><div><button type="button" class="crycopy paidcp" data-c="${tx}">copy txid</button>${got?`<a class="crytrack" href="${ex}" target="_blank" rel="noopener">view on explorer ↗</a>`:""}</div></div>`:""}
  <div class="paidnext"><small>last step</small><p>open a Discord ticket${tx?" and paste your txid":""} — we verify it and hand over your download right away.</p></div>
  <div class="paidbtns"><a class="paybtn paiddisc" href="${LINKS.discord}" target="_blank" rel="noopener"><span class="ic"><img class="discic" src="assets/discord.png" alt="Discord"></span><span><b>Open Discord ticket</b><small>we're online and reply fast</small></span></a>
  <a class="paidback" href="#">back to checkout</a></div></div>`;
 document.body.appendChild(d);
 document.body.style.overflow="hidden";
 d.querySelector(".paidx").onclick=()=>{location.hash="";};
 d.querySelector(".paidback").onclick=e=>{e.preventDefault();location.hash="";};
 const cpb=d.querySelector(".paidcp");
 if(cpb)cpb.onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(cpb.dataset.c);cpb.textContent="copied!";setTimeout(()=>cpb.textContent="copy txid",1400);};
}
addEventListener("hashchange",renderPaid);renderPaid();

/* thanks-for-buying popup */
const tm=document.getElementById("thanks");
const thanksClose=()=>{tm.classList.remove("on");tm.setAttribute("aria-hidden","true")};
const showThanks=()=>{tm.classList.add("on");tm.setAttribute("aria-hidden","false")};
document.getElementById("thanksx").onclick=thanksClose;
tm.addEventListener("click",e=>{if(e.target===tm)thanksClose()});
addEventListener("keydown",e=>{if(e.key==="Escape")thanksClose()});

upd();
