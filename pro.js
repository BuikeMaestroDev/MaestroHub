(()=>{
const css=document.createElement("style");
css.textContent=`#an{--m1:#E9EDFF;--m2:#F8F5FF;--gl:rgba(255,255,255,.78);--mi:#17163A;--mm:#6A6990;--p1:#5B5BF0;--p2:#8E7CF8;position:fixed;inset:0;z-index:12;overflow-y:auto;color:var(--mi);background:linear-gradient(160deg,var(--m1),var(--m2));padding:calc(env(safe-area-inset-top,0px) + 12px) 16px calc(40px + env(safe-area-inset-bottom,0px))}
@media(prefers-color-scheme:dark){#an{--m1:#12132B;--m2:#1B1740;--gl:rgba(40,40,84,.62);--mi:#ECEBFF;--mm:#A9A8CF}}
#an>*{max-width:560px;margin-left:auto;margin-right:auto}
.ahd{display:flex;align-items:center;gap:10px;margin-bottom:14px}.ahd h2{font-size:1.5rem;font-weight:800;margin:0}
.abk{width:42px;height:42px;border-radius:50%;border:0;background:var(--gl);color:var(--mi);font-size:1.5rem;line-height:1}
.ah{padding:18px;border-radius:24px;color:#fff;background:linear-gradient(135deg,var(--p1),var(--p2));box-shadow:0 14px 30px rgba(91,91,240,.35)}
.ah b{display:block;font-size:2rem;margin:2px 0}.ah small{opacity:.92}
.ac{padding:14px;margin-top:12px}.ac h3{font-size:1.05rem;margin:0 0 8px}
.warn{background:#FFF4D6;color:#5A4300;border-color:#F4B400}
.ms2{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}.ms2 .g{padding:14px}.ms2 b{display:block;font-size:1.5rem}.ms2 small{color:var(--mm)}
.tb{width:100%;border-collapse:collapse;font-size:.88rem}.tb th{text-align:left;color:var(--mm);font-weight:600;padding:6px 4px}.tb td{padding:8px 4px;border-top:1px solid rgba(120,120,180,.2)}.tb .n{text-align:right}
.bar2{height:8px;border-radius:9px;background:rgba(120,120,180,.2);overflow:hidden;margin:4px 0 10px}.bar2 i{display:block;height:100%;background:linear-gradient(90deg,var(--p1),var(--p2))}
.anb{display:flex;align-items:center;gap:12px;width:100%;padding:14px;margin-top:12px;text-align:left;color:var(--mi)}.anb div{flex:1}.anb b{display:block}.anb small{color:var(--mm)}
.pst{margin-top:14px}.pst h4{margin:14px 0 4px;font-size:1rem}
.pg{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.pg div{background:var(--chip);border-radius:14px;padding:10px 4px;text-align:center}.pg b{display:block;font-size:1.05rem}.pg small{color:var(--muted);font-size:.7rem}
.chp{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0}.chp span{background:var(--chip);border-radius:99px;padding:4px 10px;font-size:.78rem;font-weight:700}
.sr{display:grid;grid-template-columns:34px 1fr 26px;gap:8px;align-items:center;font-size:.8rem;margin:3px 0}.sb{height:8px;background:var(--chip);border-radius:9px;overflow:hidden}.sb i{display:block;height:100%;background:var(--gold)}
.rv{border-top:1px solid var(--line);padding:10px 0}.rv p{margin:4px 0}.rv small{color:var(--muted)}.star{color:#C98F00}
.stars{display:flex;gap:6px;margin:14px 0}.stars button{flex:1;font-size:1.8rem;border:1px solid var(--line);background:var(--bg);color:#B9B8D8;border-radius:12px;padding:6px}.stars button.on{color:#F4B400;border-color:#F4B400}`;
document.head.append(css);
document.body.insertAdjacentHTML("beforeend",`<div id="an" hidden></div>
<dialog id="amd"><div class="dg"><button class="x" data-close aria-label="Close">✕</button><h3 id="amt">Job amount</h3><p class="sub">How much did you earn from this job? It is only for your own records.</p><form id="amf"><input class="fld" id="ami" type="number" inputmode="numeric" min="0" max="100000000" step="1" placeholder="Amount in ₦" aria-label="Amount in naira"><button class="btn" style="width:100%;margin-top:12px">Save</button><button type="button" class="btn alt" style="width:100%;margin-top:8px" id="amk">Skip for now</button><div class="msg" id="amm" role="status"></div></form></div></dialog>
<dialog id="rvd"><div class="dg"><button class="x" data-close aria-label="Close">✕</button><h3 id="rvt">Review</h3><p class="sub">Your honest review helps other customers choose.</p><form id="rvf"><div class="stars" id="rvs" role="radiogroup" aria-label="Rating">${[1,2,3,4,5].map(n=>`<button type="button" role="radio" aria-checked="false" aria-label="${n} star${n>1?"s":""}" data-star="${n}">★</button>`).join("")}</div><label class="lbl" style="display:flex;gap:8px;align-items:center"><input type="checkbox" id="rvr" checked> I would recommend this provider</label><textarea class="fld" id="rvc" rows="3" maxlength="600" placeholder="What was it like? (optional)"></textarea><button class="btn" style="width:100%;margin-top:12px">Submit review</button><div class="msg" id="rvm" role="status"></div></form></div></dialog>`);

const cmp=n=>{n=+n||0;return n>=1e6?(n/1e6).toFixed(1).replace(/\.0$/,"")+"M":n>=1e3?Math.round(n/1e3)+"k":String(n)};
const fd=d=>new Date(d).toLocaleDateString("en-NG",{day:"numeric",month:"short",year:"numeric"});
let amt=null,rv=null,star=0,last={};

/* ---------- amounts ---------- */
async function askAmt(o){
 amt=o;$("#amt").textContent=o.complete?"Complete this job":"Job amount";$("#ami").value="";say($("#amm"),"");$("#amk").hidden=!o.complete;
 if(!o.complete){const{data}=await SB.from("bookings").select("agreed_price").eq("id",o.id).maybeSingle();if(data&&data.agreed_price!=null)$("#ami").value=data.agreed_price}
 openD($("#amd"));
}
async function doAmt(skip){
 const m=$("#amm");let v=null;
 if(!skip){const raw=$("#ami").value.trim();
  if(raw===""&&!amt.complete)return say(m,"Enter an amount.","err");
  if(raw!==""){v=Math.round(+raw);if(!Number.isFinite(v)||v<0||v>1e8)return say(m,"Enter an amount between 0 and 100,000,000.","err")}}
 say(m,"Saving…");
 const u=amt.complete?{status:"completed",agreed_price:v}:{agreed_price:v};
 const r=await SB.from("bookings").update(u).eq("id",amt.id);
 if(r.error)return say(m,r.error.message,"err");
 $("#amd").close();toast(amt.complete?"Job marked completed":"Amount saved");
 if($("#bd").open)openBookings();if(!$("#an").hidden)openAn(true);
}
$("#amf").addEventListener("submit",e=>{e.preventDefault();doAmt(false)});
document.addEventListener("click",e=>{
 const t=e.target.closest('[data-bk][data-to="completed"]');if(!t)return;
 e.stopPropagation();e.preventDefault();askAmt({id:t.dataset.bk,complete:true});
},true);

/* ---------- reviews ---------- */
$("#rvf").addEventListener("submit",async e=>{e.preventDefault();const m=$("#rvm");
 if(!star)return say(m,"Tap a star to rate.","err");
 say(m,"Sending…");
 const r=await SB.from("reviews").insert({booking_id:rv.bid,customer_id:user.id,provider_id:rv.pid,rating:star,comment:$("#rvc").value.trim()||null,recommend:$("#rvr").checked});
 if(r.error)return say(m,r.error.code==="23505"?"You already reviewed this job.":r.error.message,"err");
 $("#rvd").close();toast("Thanks for your review!");if($("#bd").open)openBookings();loadProvs();
});

/* ---------- bookings list extras ---------- */
async function decorate(){
 if(!user)return;
 const cards=[...document.querySelectorAll("#bl .bk")];if(!cards.length)return;
 const[b,r]=await Promise.all([SB.rpc("my_bookings"),SB.from("reviews").select("booking_id").eq("customer_id",user.id)]);
 const map=new Map((b.data||[]).map(x=>[x.id,x])),done=new Set((r.data||[]).map(x=>x.booking_id));
 let pr=new Map();
 if([...map.values()].some(x=>x.my_role==="provider"&&x.status==="completed")){
  const q=await SB.from("bookings").select("id,agreed_price").eq("provider_id",user.id).eq("status","completed");
  pr=new Map((q.data||[]).map(x=>[x.id,x.agreed_price]));
 }
 cards.forEach(card=>{
  const id=card.querySelector("[data-chat]")?.dataset.chat,bk=map.get(id);
  if(!bk||bk.status!=="completed")return;
  const acts=card.querySelector(".acts");if(!acts||acts.dataset.pro)return;acts.dataset.pro="1";
  if(bk.my_role==="customer")acts.insertAdjacentHTML("afterbegin",done.has(id)?`<span class="st st-completed">Reviewed ✓</span>`:`<button class="btn sm" data-rv="${id}" data-pid="${esc(bk.other_id)}" data-pn="${esc(bk.other_name||"")}">⭐ Leave a review</button>`);
  else{const p=pr.get(id);acts.insertAdjacentHTML("afterbegin",`<button class="btn sm alt" data-amt="${id}">💰 ${p==null?"Record amount":naira(p)}</button>`)}
 });
}
const prevOB=window.openBookings;
window.openBookings=async function(){await prevOB();try{await decorate()}catch(e){}};

/* ---------- provider profile for customers ---------- */
document.addEventListener("click",async e=>{
 const c=e.target.closest("[data-p]");if(!c)return;
 const pid=c.dataset.p,p=(typeof provs!=="undefined"?provs:[]).find(x=>x.user_id===pid),meta=$("#vc .meta");
 if(!p||!meta)return;
 $("#vc .pst")?.remove();
 meta.insertAdjacentHTML("afterend",`<div class="pst" data-pid="${esc(pid)}"><div class="sub">Loading reviews and stats…</div></div>`);
 const[s,r]=await Promise.all([SB.rpc("provider_stats",{pid}),SB.rpc("provider_reviews",{pid})]);
 const box=$(`#vc .pst[data-pid="${CSS.escape(pid)}"]`);if(!box)return;
 const st=s.data||{},rs=r.data||[],n=st.reviews||0,avg=st.avg;
 const tile=(a,b)=>`<div><b>${a}</b><small>${b}</small></div>`,ch=[];
 if(p.verification_status==="verified")ch.push("✓ Verified");
 if(n>=3&&avg>=4.5)ch.push("🏆 Top rated");
 if(n>=3&&st.recommend_pct>=90)ch.push("👍 Highly recommended");
 if(st.requests>=3&&st.responded_pct>=90)ch.push("⚡ Responds fast");
 if(st.repeat_customers>0)ch.push("🔁 Repeat customers");
 if(st.completed>=5)ch.push(`✔ ${st.completed} jobs completed`);
 if(p.years_experience>=5)ch.push(`🛠 ${p.years_experience}+ yrs experience`);
 const dist=n?[5,4,3,2,1].map(k=>{const q=(st.stars&&st.stars[k])||0;return `<div class="sr"><span>${k}★</span><div class="sb"><i style="width:${Math.round(q/n*100)}%"></i></div><span>${q}</span></div>`}).join(""):"";
 const since=st.member_since?new Date(st.member_since).toLocaleDateString("en-NG",{month:"short",year:"numeric"}):"";
 box.innerHTML=`<div class="pg">${tile(n?"★ "+avg:"New",n?n+" review"+(n>1?"s":""):"no reviews")}${tile(st.completed||0,"jobs done")}${tile(st.recommend_pct!=null?st.recommend_pct+"%":"–","recommend")}${tile(st.responded_pct!=null?st.responded_pct+"%":"–","reply rate")}</div>
${ch.length?`<div class="chp">${ch.map(x=>`<span>${esc(x)}</span>`).join("")}</div>`:""}
<div class="sub">${since?"Member since "+esc(since):""}${st.repeat_customers?" · "+st.repeat_customers+" repeat customer"+(st.repeat_customers>1?"s":""):""}</div>
${dist?`<h4>Ratings</h4>${dist}`:""}
<h4>What customers say</h4>${rs.length?rs.slice(0,5).map(x=>`<div class="rv"><div class="nm">${esc(x.reviewer)} <span class="star">${"★".repeat(x.rating)}${"☆".repeat(5-x.rating)}</span></div>${x.recommend?"<small>👍 Recommends</small>":""}${x.comment?`<p>${esc(x.comment)}</p>`:""}<small>${fd(x.created_at)}</small></div>`).join(""):`<div class="sub">No reviews yet. Customers can review after a completed job.</div>`}`;
});

/* ---------- provider analytics ---------- */
const HD=`<div class="ahd"><button class="abk" data-aclose aria-label="Back">‹</button><h2>Earnings &amp; analytics</h2></div>`;
async function openAn(keep){
 const el=$("#an");el.hidden=false;
 if(!keep)el.innerHTML=HD+`<div class="g ac">Loading…</div>`;
 const{data:d,error}=await SB.rpc("my_analytics");
 if(error){el.innerHTML=HD+`<div class="g ac">${esc(error.message)}</div>`;return}
 last=d;
 const ser=d.series||[],cats=d.cats||[],rec=d.recent||[],rt=d.rating||{};
 const dl=d.prev_earned>0?Math.round((d.month_earned-d.prev_earned)/d.prev_earned*100):null;
 const acc=d.accepted+d.completed,ar=acc+d.declined?Math.round(acc/(acc+d.declined)*100):0,cr=acc?Math.round(d.completed/acc*100):0;
 const avg=d.priced?Math.round(d.earned/d.priced):0,mx=Math.max(1,...ser.map(x=>+x.earned)),BW=34,W=320,H=120,gp=(W-6*BW)/7;
 const bars=ser.map((x,i)=>{const h=Math.max(2,Math.round(x.earned/mx*H*.8)),X=Math.round(gp+i*(BW+gp)),Y=H-h;
  return `<rect x="${X}" y="${Y}" width="${BW}" height="${h}" rx="8" fill="url(#abg)"/><text x="${X+BW/2}" y="${Y-5}" text-anchor="middle" font-size="10" fill="currentColor">${x.earned>0?cmp(x.earned):""}</text><text x="${X+BW/2}" y="${H+16}" text-anchor="middle" font-size="11" fill="currentColor" opacity=".75">${esc(x.m)}</text><text x="${X+BW/2}" y="${H+30}" text-anchor="middle" font-size="9" fill="currentColor" opacity=".6">${x.jobs} job${x.jobs==1?"":"s"}</text>`}).join("");
 el.innerHTML=HD+`
<div class="ah"><small>Total earned</small><b>${naira(d.earned)}</b><small>This month ${naira(d.month_earned)}${dl===null?"":` · ${dl>=0?"▲":"▼"} ${Math.abs(dl)}% vs last month`}</small></div>
${d.unpriced?`<div class="g ac warn">⚠ ${d.unpriced} completed job${d.unpriced>1?"s have":" has"} no amount. Add ${d.unpriced>1?"them":"it"} in the records below so your totals are right.</div>`:""}
<div class="ms2"><div class="g"><b>${d.completed}</b><small>Jobs completed</small></div><div class="g"><b>${naira(avg)}</b><small>Average job value</small></div><div class="g"><b>${d.pending}</b><small>Pending requests</small></div><div class="g"><b>${rt.count?"★ "+rt.avg:"New"}</b><small>${rt.count?rt.count+" review"+(rt.count>1?"s":""):"No reviews yet"}</small></div></div>
<div class="g ac"><h3>Earnings, last 6 months</h3><svg viewBox="0 0 ${W} ${H+36}" role="img" aria-label="Bar chart of earnings per month for the last six months" style="width:100%;height:auto"><defs><linearGradient id="abg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8E7CF8"/><stop offset="1" stop-color="#5B5BF0"/></linearGradient></defs>${bars}</svg>
<table class="tb"><thead><tr><th>Month</th><th class="n">Jobs</th><th class="n">Earned</th></tr></thead><tbody>${ser.map(x=>`<tr><td>${esc(x.m)} ${esc(x.y)}</td><td class="n">${x.jobs}</td><td class="n">${naira(x.earned)}</td></tr>`).join("")}</tbody></table></div>
<div class="g ac"><h3>Requests</h3><small>Acceptance rate · ${ar}%</small><div class="bar2"><i style="width:${ar}%"></i></div><small>Completion rate · ${cr}%</small><div class="bar2"><i style="width:${cr}%"></i></div>
<table class="tb"><tbody><tr><td>Total requests</td><td class="n">${d.requests}</td></tr><tr><td>Pending</td><td class="n">${d.pending}</td></tr><tr><td>Accepted</td><td class="n">${d.accepted}</td></tr><tr><td>Completed</td><td class="n">${d.completed}</td></tr><tr><td>Declined</td><td class="n">${d.declined}</td></tr><tr><td>Cancelled</td><td class="n">${d.cancelled}</td></tr></tbody></table></div>
<div class="g ac"><h3>By service</h3>${cats.length?`<table class="tb"><thead><tr><th>Service</th><th class="n">Jobs</th><th class="n">Earned</th></tr></thead><tbody>${cats.map(x=>`<tr><td>${esc(x.name)}</td><td class="n">${x.jobs}</td><td class="n">${naira(x.earned)}</td></tr>`).join("")}</tbody></table>`:`<div class="sub">No completed jobs yet.</div>`}</div>
<div class="g ac"><h3>Job records</h3>${rec.length?`<table class="tb"><thead><tr><th>Date</th><th>Customer</th><th class="n">Amount</th></tr></thead><tbody>${rec.map(r=>`<tr><td>${fd(r.when)}</td><td>${esc(r.customer||"Customer")}${r.category?`<br><small>${esc(r.category)}</small>`:""}</td><td class="n">${r.amount==null?`<button class="lk" data-amt="${r.id}">Add amount</button>`:`${naira(r.amount)} <button class="lk" data-amt="${r.id}" aria-label="Edit amount">✎</button>`}</td></tr>`).join("")}</tbody></table><button class="btn alt" style="width:100%;margin-top:10px" data-exp="1">⬇ Export CSV</button>`:`<div class="sub">Completed jobs will be listed here.</div>`}
<p class="sub">Amounts are entered by you when you complete a job. MaestroHub does not process payments yet.</p></div>`;
}
function csv(rows){
 const q=v=>{let s=String(v==null?"":v);if(/^[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"'};
 const L=[["Date","Customer","Service","Amount (NGN)"].map(q).join(",")].concat(rows.map(r=>[new Date(r.when).toISOString().slice(0,10),r.customer||"Customer",r.category||"",r.amount==null?"":r.amount].map(q).join(",")));
 const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["\ufeff"+L.join("\r\n")],{type:"text/csv"}));a.download="maestrohub-records.csv";document.body.append(a);a.click();a.remove();
}

document.addEventListener("click",e=>{
 const t=e.target.closest("button");if(!t)return;
 if(t.dataset.an)openAn();
 else if(t.hasAttribute("data-aclose"))$("#an").hidden=true;
 else if(t.dataset.amt)askAmt({id:t.dataset.amt,complete:false});
 else if(t.dataset.exp)csv(last.recent||[]);
 else if(t.id==="amk")doAmt(true);
 else if(t.dataset.rv){rv={bid:t.dataset.rv,pid:t.dataset.pid};star=0;
  document.querySelectorAll("#rvs button").forEach(b=>{b.classList.remove("on");b.setAttribute("aria-checked","false")});
  $("#rvc").value="";$("#rvr").checked=true;say($("#rvm"),"");$("#rvt").textContent="Review "+(t.dataset.pn||"this provider");openD($("#rvd"))}
 else if(t.dataset.star){star=+t.dataset.star;
  document.querySelectorAll("#rvs button").forEach(b=>{b.classList.toggle("on",+b.dataset.star<=star);b.setAttribute("aria-checked",String(+b.dataset.star===star))})}
});

/* analytics button inside My space (providers only) */
const me=$("#me");
if(me)new MutationObserver(()=>{
 if($("#avl")&&!$("#anb")){const h=me.querySelector(".mh");
  if(h)h.insertAdjacentHTML("beforebegin",`<button class="g anb" id="anb" data-an="1"><span aria-hidden="true">📊</span><div><b>Earnings &amp; analytics</b><small>Income, jobs, ratings and records</small></div><span aria-hidden="true">›</span></button>`)}
}).observe(me,{childList:true});
})();
