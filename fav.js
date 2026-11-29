(()=>{
const css=document.createElement("style");
css.textContent=`.cw{position:relative}.cw .card,.cw .sv{padding-right:56px}
.hb{position:absolute;top:8px;right:8px;width:38px;height:38px;border-radius:50%;border:0;background:var(--chip);font-size:1.15rem;line-height:1;z-index:1}
.hb[aria-pressed=true]{background:#FFE3E6}
.pa2{display:flex;gap:8px;margin-top:14px}.pa2 .btn{flex:1}
.sv{display:flex;align-items:center;gap:12px;width:100%;padding:12px;text-align:left;color:var(--ink);background:var(--surface);border:1px solid var(--line);border-radius:18px}`;
document.head.append(css);
document.body.insertAdjacentHTML("beforeend",`<dialog id="svd"><div class="dg"><button class="x" data-close aria-label="Close">✕</button><h3>Saved providers</h3><p class="sub">Tap one to see their profile.</p><div id="svc" style="display:grid;gap:10px;margin-top:12px"></div></div></dialog>
<dialog id="rpd"><div class="dg"><button class="x" data-close aria-label="Close">✕</button><h3>Report this profile</h3><p class="sub">Tell us what is wrong. We review every report. If someone is in danger, contact the police first.</p>
<form id="rpf"><select class="fld" id="rpc" aria-label="Reason"><option>Fake or misleading profile</option><option>Scam or asked for money upfront</option><option>Rude, abusive or unsafe</option><option>Not who they say they are</option><option>Other</option></select>
<textarea class="fld" id="rpt" rows="3" maxlength="500" placeholder="What happened? (optional)"></textarea>
<button class="btn" style="width:100%;margin-top:12px">Send report</button><div class="msg" id="rpm" role="status"></div></form></div></dialog>`);

const COLS="user_id,business_name,bio,photo_url,city,neighbourhood,price_from,price_negotiable,available,verification_status,rating_avg,rating_count,years_experience,provider_services(category_id)";
let favs=new Set(),curPid=null,repPid=null;
const needIn=()=>{setMode("in");openD($("#ad"))};

function paintH(){
 document.querySelectorAll(".hb[data-fav]").forEach(b=>{const on=favs.has(b.dataset.fav);b.setAttribute("aria-pressed",on);b.textContent=on?"❤️":"🤍";b.setAttribute("aria-label",on?"Remove from saved":"Save provider")});
 const s=$("#svb small");if(s)s.textContent=favs.size?favs.size+" saved":"Providers you save appear here";
}
function hearts(){
 document.querySelectorAll("#list > button.card[data-p]").forEach(c=>{
  const w=document.createElement("div");w.className="cw";c.replaceWith(w);w.append(c);
  w.insertAdjacentHTML("beforeend",`<button class="hb" data-fav="${esc(c.dataset.p)}" aria-pressed="false" aria-label="Save provider">🤍</button>`);
 });
 paintH();
}
new MutationObserver(hearts).observe($("#list"),{childList:true});hearts();

function sheetBtn(){
 const rq=$("#vc #req");if(!rq||!curPid||!$("#vd").open)return;
 $("#vc .pa2")?.remove();
 rq.insertAdjacentHTML("beforebegin",`<div class="pa2"><button class="btn alt" data-favb="${esc(curPid)}">${favs.has(curPid)?"❤️ Saved":"🤍 Save"}</button><button class="btn alt" data-rep="${esc(curPid)}">⚑ Report</button></div>`);
}
async function loadFavs(){
 if(!user){favs=new Set();paintH();sheetBtn();return}
 const{data}=await SB.from("favourites").select("provider_id").eq("customer_id",user.id);
 favs=new Set((data||[]).map(x=>x.provider_id));paintH();sheetBtn();
}
async function toggle(pid){
 if(!user)return needIn();
 if(pid===user.id)return toast("This is your own profile.");
 const was=favs.has(pid);
 const r=was?await SB.from("favourites").delete().eq("customer_id",user.id).eq("provider_id",pid):await SB.from("favourites").insert({customer_id:user.id,provider_id:pid});
 if(r.error)return toast(r.error.message);
 was?favs.delete(pid):favs.add(pid);
 paintH();sheetBtn();toast(was?"Removed from saved":"Saved ❤️");
 if($("#svd").open)openSaved();
}
async function openSaved(){
 if(!user)return needIn();
 if(!$("#svd").open){$("#svc").innerHTML=`<div class="empty">Loading…</div>`;openD($("#svd"))}
 const{data,error}=await SB.from("favourites").select("provider_id,provider_profiles(user_id,business_name,photo_url,city,neighbourhood,rating_avg,rating_count,verification_status)").eq("customer_id",user.id);
 if(error){$("#svc").innerHTML=`<div class="empty">${esc(error.message)}</div>`;return}
 const rows=(data||[]).filter(x=>x.provider_profiles);
 $("#svc").innerHTML=rows.length?rows.map(x=>{const p=x.provider_profiles;return `<div class="cw"><button class="sv" data-open="${esc(p.user_id)}">${avatar(p)}<div style="flex:1;min-width:0"><div class="nm">${esc(p.business_name)}${p.verification_status==="verified"?'<span class="vb">✓ Verified</span>':""}</div><div class="sub">${esc(p.neighbourhood||p.city)} · ${p.rating_count?"★ "+p.rating_avg:"New"}</div></div></button><button class="hb" data-fav="${esc(p.user_id)}" aria-pressed="true" aria-label="Remove from saved">❤️</button></div>`}).join(""):`<div class="empty">Nothing saved yet. Tap the heart on a provider to save them.</div>`;
}
async function openProv(id){
 let added=false;
 if(!provs.some(p=>p.user_id===id)){
  const{data}=await SB.from("provider_profiles").select(COLS).eq("user_id",id).maybeSingle();
  if(!data)return toast("This provider is no longer available.");
  provs.push(data);added=true;
 }
 $("#svd").close();
 const b=document.createElement("button");b.dataset.p=id;b.hidden=true;document.body.append(b);b.click();b.remove();
 if(added){const i=provs.findIndex(p=>p.user_id===id);if(i>-1)provs.splice(i,1)}
}
function openRep(pid){
 if(!user)return needIn();
 if(pid===user.id)return toast("This is your own profile.");
 repPid=pid;$("#rpf").reset();say($("#rpm"),"");$("#vd").close();openD($("#rpd"));
}
$("#rpf").addEventListener("submit",async e=>{e.preventDefault();
 const m=$("#rpm"),c=$("#rpc").value,d=$("#rpt").value.trim();
 if(c==="Other"&&d.length<5)return say(m,"Please describe the problem.","err");
 say(m,"Sending…");
 const r=await SB.from("reports").insert({reporter_id:user.id,provider_id:repPid,reason:(c+(d?": "+d:"")).slice(0,700)});
 if(r.error)return say(m,r.error.code==="23505"?"You already reported this profile. Our team will review it.":r.error.message,"err");
 $("#rpd").close();toast("Report sent. Thank you for keeping MaestroHub safe.");
});

document.addEventListener("click",e=>{
 const c=e.target.closest("[data-p]");
 if(c){curPid=c.dataset.p;sheetBtn();return}
 const t=e.target.closest("button");if(!t)return;
 if(t.dataset.fav)toggle(t.dataset.fav);
 else if(t.dataset.favb)toggle(t.dataset.favb);
 else if(t.dataset.rep)openRep(t.dataset.rep);
 else if(t.dataset.saved)openSaved();
 else if(t.dataset.open)openProv(t.dataset.open);
});

const me=$("#me");
if(me)new MutationObserver(()=>{
 if($("#svb"))return;const h=me.querySelector(".mh");
 if(h)h.insertAdjacentHTML("beforebegin",`<button class="g anb" id="svb" data-saved="1"><span aria-hidden="true">❤️</span><div><b>Saved providers</b><small>${favs.size?favs.size+" saved":"Providers you save appear here"}</small></div><span aria-hidden="true">›</span></button>`);
}).observe(me,{childList:true});

SB.auth.onAuthStateChange(()=>setTimeout(loadFavs,0));
SB.auth.getSession().then(()=>setTimeout(loadFavs,80));
})();
