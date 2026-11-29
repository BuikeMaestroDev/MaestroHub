(()=>{
const css=document.createElement("style");
css.textContent=`#adm{--m1:#E9EDFF;--m2:#F8F5FF;--gl:rgba(255,255,255,.78);--mi:#17163A;--mm:#6A6990;--p1:#5B5BF0;--p2:#8E7CF8;position:fixed;inset:0;z-index:13;overflow-y:auto;color:var(--mi);background:linear-gradient(160deg,var(--m1),var(--m2));padding:calc(env(safe-area-inset-top,0px) + 12px) 16px calc(40px + env(safe-area-inset-bottom,0px))}
@media(prefers-color-scheme:dark){#adm{--m1:#12132B;--m2:#1B1740;--gl:rgba(40,40,84,.62);--mi:#ECEBFF;--mm:#A9A8CF}}
#adm>*{max-width:600px;margin-left:auto;margin-right:auto}
.tbs{display:flex;gap:6px;overflow-x:auto;padding-bottom:10px;margin-bottom:4px}.tbs button{white-space:nowrap;border:0;border-radius:99px;padding:8px 14px;font-weight:700;background:var(--gl);color:var(--mi)}.tbs button[aria-pressed=true]{background:linear-gradient(135deg,var(--p1),var(--p2));color:#fff}
#adm .sub{color:var(--mm)}`;
document.head.append(css);
document.body.insertAdjacentHTML("beforeend",`<div id="adm" hidden></div>`);

const fd=d=>new Date(d).toLocaleDateString("en-NG",{day:"numeric",month:"short",year:"numeric"});
const $b=()=>document.getElementById("admb");
let isA=false,tab="stats",ctl={};
const rpc=async(n,a)=>{const r=await SB.rpc(n,a);if(r.error){$b().innerHTML=`<div class="g ac">${esc(r.error.message)}</div>`;throw r.error}return r.data};
const act=async(n,a,ok)=>{const r=await SB.rpc(n,a);if(r.error)return toast(r.error.message);toast(ok||"Done");show(tab)};
const opt=(arr,cur)=>arr.map(x=>`<option ${x===cur?"selected":""}>${x}</option>`).join("");
const badge=(c,t)=>`<span class="st st-${c}">${esc(t)}</span>`;
const none=t=>`<div class="g ac">${t}</div>`;

const V={
 async stats(){
  const s=await rpc("admin_stats"),c=(n,l)=>`<div class="g"><b>${n}</b><small>${l}</small></div>`;
  $b().innerHTML=`<div class="ah"><small>Total job value (reported by providers)</small><b>${naira(s.gmv)}</b><small>This month ${naira(s.gmv_month)} · Platform revenue ${naira(0)} until payments launch</small></div><div class="ms2">${c(s.customers,"Customer accounts")}${c(s.providers,"Providers")}${c(s.verified,"Verified")}${c(s.pending_verif,"Awaiting verification")}${c(s.open_reports,"Open reports")}${c(s.suspended,"Suspended")}${c(s.new_users_7d,"New this week")}${c(s.bookings,"Bookings")}${c(s.requested,"Waiting")}${c(s.accepted,"Accepted")}${c(s.completed,"Completed")}${c(s.featured,"Featured now")}</div>`;
 },
 async verify(){
  const st=ctl.vs||"pending",a=await rpc("admin_applications",{st});
  $b().innerHTML=`<select class="fld" id="vsel" aria-label="Status">${opt(["pending","approved","rejected"],st)}</select>`+(a.length?a.map(x=>`<div class="g ac"><b>${esc(x.business_name)}</b> ${badge(x.status==="approved"?"completed":x.status==="rejected"?"rejected":"requested",x.status)}<div class="sub">${esc(x.full_name||"")} · ${esc(x.email)} · ${esc(x.phone||"no phone")}<br>${esc(x.city||"")} · ${fd(x.created_at)}</div>${x.notes?`<p>${esc(x.notes)}</p>`:""}${x.admin_note?`<p class="sub">Note: ${esc(x.admin_note)}</p>`:""}<div id="im${x.id}"></div><div class="acts"><button class="btn sm alt" data-vid="${esc(x.doc)}" data-for="${x.id}">🪪 View ID</button>${x.status==="pending"?`<button class="btn sm" data-ap="${x.id}">✓ Approve</button><button class="btn sm red" data-rj="${x.id}">Reject</button>`:""}</div></div>`).join(""):none("No applications here."));
 },
 async reports(){
  const st=ctl.rs||"open",r=await rpc("admin_reports",{st});
  $b().innerHTML=`<select class="fld" id="rsel" aria-label="Status">${opt(["open","resolved","dismissed"],st)}</select>`+(r.length?r.map(x=>`<div class="g ac"><b>${esc(x.business_name)}</b> ${badge(x.status==="resolved"?"completed":x.status==="dismissed"?"cancelled":"requested",x.status)}${x.suspended?badge("rejected","Suspended"):""}<div class="sub">Reported by ${esc(x.reporter)} · ${fd(x.created_at)}${x.others?` · ${x.others} other report${x.others>1?"s":""}`:""}</div><p>${esc(x.reason)}</p><div class="acts">${x.status==="open"?`<button class="btn sm alt" data-rp="reviewing" data-id="${x.id}">Mark reviewing</button>`:""}${x.status==="open"||x.status==="reviewing"?`<button class="btn sm" data-rp="resolved" data-id="${x.id}">Resolve</button><button class="btn sm alt" data-rp="dismissed" data-id="${x.id}">Dismiss</button>`:""}<button class="btn sm ${x.suspended?"":"red"}" data-susp="${x.provider_id}" data-flag="${x.suspended?0:1}">${x.suspended?"Restore provider":"Suspend provider"}</button></div></div>`).join(""):none("No reports here."));
 },
 async users(){
  const q=ctl.q||"",f=ctl.f||"all",u=await rpc("admin_users",{q,f});
  $b().innerHTML=`<div class="g ac"><input class="fld" id="uq" value="${esc(q)}" placeholder="Search name, email, phone"><select class="fld" id="uf" aria-label="Filter">${opt(["all","providers","customers","suspended"],f)}</select><button class="btn" style="width:100%;margin-top:8px" data-usearch="1">Search</button></div>`+(u.length?u.map(x=>`<div class="g ac"><b>${esc(x.business_name||x.full_name||"No name")}</b> ${x.is_suspended?badge("rejected","Suspended"):""}${x.verification_status==="verified"?badge("completed","Verified"):x.verification_status==="pending"?badge("requested","Pending"):""}${x.featured?badge("requested","⭐ Featured"):""}<div class="sub">${esc(x.email)} · ${esc(x.phone||"no phone")}<br>${esc(x.role)}${x.city?" · "+esc(x.city):""} · joined ${fd(x.created_at)}</div>${x.role==="admin"?"":`<div class="acts"><button class="btn sm ${x.is_suspended?"":"red"}" data-susp="${x.id}" data-flag="${x.is_suspended?0:1}">${x.is_suspended?"Restore":"Suspend"}</button>${x.business_name?`<button class="btn sm alt" data-feat="${x.id}">⭐ Feature</button>`:""}</div>`}</div>`).join(""):none("No users found."));
 },
 async reviews(){
  const r=await rpc("admin_reviews");
  $b().innerHTML=r.length?r.map(x=>`<div class="g ac"><b>${esc(x.provider)}</b> <span class="star">${"★".repeat(x.rating)}${"☆".repeat(5-x.rating)}</span>${x.is_hidden?" "+badge("rejected","Hidden"):""}<div class="sub">by ${esc(x.reviewer)} · ${fd(x.created_at)}</div>${x.comment?`<p>${esc(x.comment)}</p>`:""}<div class="acts"><button class="btn sm ${x.is_hidden?"":"red"}" data-hr="${x.id}" data-h="${x.is_hidden?0:1}">${x.is_hidden?"Show again":"Hide review"}</button></div></div>`).join(""):none("No reviews yet.");
 },
 async bookings(){
  const st=ctl.bs||"all",b=await rpc("admin_bookings",{st});
  $b().innerHTML=`<select class="fld" id="bsel" aria-label="Status">${opt(["all","requested","accepted","completed","rejected","cancelled"],st)}</select>`+(b.length?b.map(x=>`<div class="g ac"><b>${esc(x.customer)} → ${esc(x.provider)}</b> ${badge(x.status,LBL[x.status]||x.status)}<div class="sub">${esc(x.category||"Service")} · ${fd(x.created_at)}${x.agreed_price!=null?" · "+naira(x.agreed_price):""}</div>${x.status==="requested"||x.status==="accepted"?`<div class="acts"><button class="btn sm red" data-cb="${x.id}">Cancel booking</button></div>`:""}</div>`).join(""):none("No bookings here."));
 }
};
async function show(t){
 tab=t;const el=document.getElementById("adm");el.hidden=false;
 el.innerHTML=`<div class="ahd"><button class="abk" data-aclose2 aria-label="Back">‹</button><h2>Admin</h2></div><div class="tbs">${[["stats","Overview"],["verify","Verify"],["reports","Reports"],["users","Users"],["reviews","Reviews"],["bookings","Bookings"]].map(([k,l])=>`<button data-at="${k}" aria-pressed="${k===t}">${l}</button>`).join("")}</div><div id="admb"><div class="g ac">Loading…</div></div>`;
 try{await V[t]()}catch(e){}
}

document.addEventListener("click",async e=>{
 const t=e.target.closest("button");if(!t)return;const d=t.dataset;
 if(d.adm)show("stats");
 else if(t.hasAttribute("data-aclose2"))document.getElementById("adm").hidden=true;
 else if(d.at)show(d.at);
 else if(d.vid){const r=await SB.storage.from("verification").createSignedUrl(d.vid,120);if(r.error)return toast(r.error.message);document.getElementById("im"+d.for).innerHTML=`<img src="${esc(r.data.signedUrl)}" alt="ID document" style="max-width:100%;border-radius:12px;margin:8px 0">`}
 else if(d.ap)act("admin_review_application",{aid:d.ap,approve:true,note:null},"Provider verified ✓");
 else if(d.rj){const n=prompt("Reason for rejecting (saved to your records):","ID photo unclear");if(n===null)return;act("admin_review_application",{aid:d.rj,approve:false,note:n},"Application rejected")}
 else if(d.rp)act("admin_set_report",{rid:d.id,st:d.rp},"Report updated");
 else if(d.susp){const flag=d.flag==="1";if(!confirm(flag?"Suspend this account? They will be hidden and cannot book, message or review.":"Restore this account?"))return;act("admin_set_suspended",{uid:d.susp,flag},flag?"Suspended":"Restored")}
 else if(d.feat){const n=prompt("Feature for how many days? (1 to 365, or 0 to remove)","30");if(n===null)return;const days=Math.round(+n);if(!(days>=0&&days<=365))return toast("Enter 0 to 365.");act("admin_set_featured",{uid:d.feat,days},days?"Featured":"Removed from featured")}
 else if(d.hr)act("admin_hide_review",{rid:d.hr,hide:d.h==="1"},d.h==="1"?"Review hidden":"Review visible");
 else if(d.cb){if(!confirm("Cancel this booking?"))return;act("admin_cancel_booking",{bid:d.cb},"Booking cancelled")}
 else if(d.usearch){ctl.q=document.getElementById("uq").value.trim();ctl.f=document.getElementById("uf").value;show("users")}
});
document.addEventListener("change",e=>{
 const m={vsel:["vs","verify"],rsel:["rs","reports"],bsel:["bs","bookings"]}[e.target.id];
 if(m){ctl[m[0]]=e.target.value;show(m[1])}
});

function card(){
 const me=$("#me");if(!me||!isA||$("#admc"))return;
 const h=me.querySelector(".mh");if(!h)return;
 h.insertAdjacentHTML("beforebegin",`<button class="g anb" id="admc" data-adm="1"><span aria-hidden="true">🛡️</span><div><b>Admin dashboard</b><small>Verify, moderate and monitor</small></div><span aria-hidden="true">›</span></button>`);
}
async function chk(){
 isA=false;
 if(user){const{data}=await SB.from("profiles").select("role").eq("id",user.id).maybeSingle();isA=data?.role==="admin"}
 card();
}
if($("#me"))new MutationObserver(card).observe($("#me"),{childList:true});
SB.auth.onAuthStateChange(()=>setTimeout(chk,0));
SB.auth.getSession().then(()=>setTimeout(chk,120));
})();
