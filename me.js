(()=>{
const D=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
let prof=null,pv=null,bks=[],unread={},tot=0,curB=null;
const css=document.createElement("style");
css.textContent=`#me,#mnav{--m1:#E9EDFF;--m2:#F8F5FF;--gl:rgba(255,255,255,.78);--mi:#17163A;--mm:#6A6990;--p1:#5B5BF0;--p2:#8E7CF8}
@media(prefers-color-scheme:dark){#me,#mnav{--m1:#12132B;--m2:#1B1740;--gl:rgba(40,40,84,.62);--mi:#ECEBFF;--mm:#A9A8CF}}
#me{position:fixed;inset:0;z-index:8;overflow-y:auto;color:var(--mi);background:linear-gradient(160deg,var(--m1),var(--m2));padding:calc(env(safe-area-inset-top,0px) + 14px) 16px calc(120px + env(safe-area-inset-bottom,0px))}
#me>*{max-width:560px;margin-left:auto;margin-right:auto}
.g{background:var(--gl);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.55);border-radius:22px;box-shadow:0 8px 24px rgba(91,91,240,.12)}
.mt{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:16px}
.mg,.mt p,.ms small,.av2 small,.bm small,.emp{color:var(--mm)}
.mg{font-size:.9rem}.mt h2{font-size:1.9rem;font-weight:800;letter-spacing:-.02em;line-height:1.1}.mt p{margin:6px 0 0;font-size:.9rem}
.mav{position:relative;background:none;border:0;padding:0;flex:none}
.mi{width:88px;height:88px;border-radius:50%;object-fit:cover;display:grid;place-items:center;background:linear-gradient(135deg,var(--p1),var(--p2));color:#fff;font:800 2rem 'Bricolage Grotesque',sans-serif;border:4px solid rgba(255,255,255,.85);box-shadow:0 8px 24px rgba(91,91,240,.3)}
.mi.big{width:96px;height:96px}
.mav span{position:absolute;right:-2px;bottom:-2px;background:var(--p1);border-radius:50%;width:28px;height:28px;display:grid;place-items:center;font-size:.8rem}
.ms{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.ms .g{padding:14px}.ms b{display:block;font-size:1.7rem}
.hero{position:relative;margin-top:14px;padding:18px;border-radius:24px;color:#fff;background:linear-gradient(135deg,var(--p1),var(--p2));box-shadow:0 14px 30px rgba(91,91,240,.35)}
.hl{opacity:.85;font-size:.85rem}.hero h3{font-size:1.5rem;margin:4px 0}.hero p{margin:0 0 14px;opacity:.92;font-size:.9rem;padding-right:56px}
.go{position:absolute;right:16px;top:24px;width:44px;height:44px;border-radius:50%;border:0;background:#fff;color:var(--p1);font-size:1.6rem}
.pr{height:8px;background:rgba(255,255,255,.3);border-radius:9px;overflow:hidden}.pr i{display:block;height:100%;background:#fff;border-radius:9px}
.hero small{opacity:.9;display:block;margin-top:6px}
.av2{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:14px;margin-top:12px}.av2 small{display:block}
.sw{position:relative;width:52px;height:30px;flex:none}.sw input{opacity:0;position:absolute;inset:0;width:100%;height:100%;margin:0;z-index:1}
.sw span{position:absolute;inset:0;border-radius:99px;background:#B9B8D8;transition:.2s}
.sw span:before{content:"";position:absolute;width:24px;height:24px;left:3px;top:3px;border-radius:50%;background:#fff;transition:.2s}
.sw input:checked+span{background:var(--p1)}.sw input:checked+span:before{transform:translateX(22px)}.sw input:focus-visible+span{outline:3px solid #F4B400}
.mh{display:flex;justify-content:space-between;align-items:center;margin:20px auto 8px}.mh h3{font-size:1.15rem}.lk{background:none;border:0;color:var(--p1);font-weight:700}
.bi{display:flex;align-items:center;gap:12px;padding:12px;margin-top:8px;cursor:pointer}
.dt{width:14px;height:14px;border-radius:50%;background:#B9B8D8;flex:none}.dt.st-requested{background:#F4B400}.dt.st-accepted,.dt.st-completed{background:#22C58B}.dt.st-rejected,.dt.st-cancelled{background:#E5484D}
.bm{flex:1;min-width:0}.bm b{display:block}
.cb2{position:relative;background:rgba(91,91,240,.12);border:0;border-radius:14px;width:44px;height:44px;font-size:1.2rem}
.bd{position:absolute;top:-6px;right:-6px;min-width:20px;height:20px;padding:0 5px;border-radius:99px;background:#E5484D;color:#fff;font:700 .72rem/20px 'DM Sans',sans-serif;font-style:normal;text-align:center;box-shadow:0 0 0 2px #fff}
.emp{padding:18px;text-align:center}
#bl [data-chat]{position:relative}
#mnav{position:fixed;left:12px;right:12px;bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:9;display:none;justify-content:space-around;align-items:center;padding:8px 6px;border-radius:26px;background:var(--gl);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.55);box-shadow:0 10px 30px rgba(60,60,160,.22);max-width:560px;margin:0 auto}
body.in #mnav{display:flex}
#mnav button{position:relative;background:none;border:0;display:flex;flex-direction:column;align-items:center;gap:2px;font-size:.68rem;color:var(--mm);padding:4px 6px;min-width:54px}
#mnav em{font-style:normal;font-size:1.3rem}#mnav button[aria-current=true]{color:var(--p1);font-weight:700}
#mnav .ctr{width:56px;height:56px;min-width:0;margin-top:-28px;border-radius:50%;background:linear-gradient(135deg,var(--p1),var(--p2));color:#fff;padding:0;justify-content:center;box-shadow:0 8px 20px rgba(91,91,240,.45)}
#mnav .bd{top:0;right:6px}
body.in{padding-bottom:calc(110px + env(safe-area-inset-bottom,0px))}body.in #auth{display:none}body.in .toast{bottom:104px}
#hav{display:none;width:40px;height:40px;border-radius:50%;border:2px solid var(--green);overflow:hidden;padding:0;place-items:center;background:var(--green);color:var(--onGreen);font-weight:800}
body.in #hav{display:grid}#hav img{width:100%;height:100%;object-fit:cover}
.pa{display:flex;align-items:center;gap:14px;margin:12px 0}.cam{background:var(--chip);border-radius:12px;padding:10px 14px;font-weight:700;cursor:pointer}
#fd h4{margin:16px 0 4px}.hr{display:grid;grid-template-columns:70px 1fr auto 1fr;gap:6px;align-items:center;margin-top:6px}
.hr label{display:flex;gap:6px;align-items:center;font-weight:600}.hr input[type=time]{padding:8px;border-radius:10px;border:1px solid var(--line);background:var(--bg);min-width:0}
.hrs{margin-top:12px;padding:10px;border-radius:14px;background:var(--chip)}.wk{display:grid;grid-template-columns:auto 1fr auto 1fr;gap:2px 10px;margin-top:6px;font-size:.84rem}`;
document.head.append(css);
document.body.insertAdjacentHTML("beforeend",`<div id="me" hidden></div><nav id="mnav" aria-label="Main"><button data-n="home" aria-current="true"><em>🏠</em>Explore</button><button data-n="bk"><em>📋</em>Bookings<i class="bd" id="bb" hidden></i></button><button class="ctr" data-n="find" aria-label="Find a pro"><em>🔎</em></button><button data-n="me"><em>✨</em>My space</button><button data-n="pf"><em>👤</em>Profile</button></nav><dialog id="fd"><div class="dg" id="fc"></div></dialog>`);
$("header .wrap").insertAdjacentHTML("beforeend",`<button id="hav" data-n="me" aria-label="My space"></button>`);

const ini=n=>((n||"?").trim()[0]||"?").toUpperCase();
const photo=()=>pv?.photo_url||prof?.avatar_url||"";
const name=()=>prof?.full_name||pv?.business_name||(user?.email||"").split("@")[0];
const ava=(c,n,u)=>u?`<img class="${c}" src="${esc(u)}" alt="">`:`<div class="${c}">${esc(ini(n))}</div>`;
const hrs=h=>{if(!h)return"Hours not set";const t=h[new Date().getDay()];return t?`Open today ${t[0]}–${t[1]}`:"Closed today"};
const hello=()=>{const h=new Date().getHours();return h<12?"Good morning":h<17?"Good afternoon":"Good evening"};
const pct=()=>{const c=pv?[photo(),prof?.phone,pv.bio,pv.working_hours,pv.provider_services?.length]:[photo(),prof?.full_name,prof?.phone];return Math.round(c.filter(Boolean).length/c.length*100)};
const mark2=k=>document.querySelectorAll("#mnav [data-n]").forEach(b=>b.setAttribute("aria-current",b.dataset.n===k));
const hideMe=()=>{$("#me").hidden=true;document.body.style.overflow="";mark2("home")};
const showMe=()=>{$("#me").hidden=false;document.body.style.overflow="hidden";mark2("me");dash();load()};

async function load(){
 if(!user)return;
 const[a,b,c,d]=await Promise.all([
  SB.from("profiles").select("full_name,phone,avatar_url").eq("id",user.id).maybeSingle(),
  SB.from("provider_profiles").select("business_name,photo_url,available,bio,working_hours,provider_services(category_id)").eq("user_id",user.id).maybeSingle(),
  SB.rpc("my_bookings"),
  SB.from("messages").select("booking_id").eq("receiver_id",user.id).is("read_at",null)]);
 prof=a.data;pv=b.data;bks=c.data||[];unread={};
 (d.data||[]).forEach(m=>unread[m.booking_id]=(unread[m.booking_id]||0)+1);
 tot=(d.data||[]).length;paint();
}
function paint(){
 $("#hav").innerHTML=photo()?`<img src="${esc(photo())}" alt="">`:esc(ini(name()));
 const n=tot+(pv?bks.filter(b=>b.my_role==="provider"&&b.status==="requested").length:0);
 const bb=$("#bb");bb.textContent=n>9?"9+":n;bb.hidden=!n;
 if(!$("#me").hidden)dash();
}
function dash(){
 const nx=bks.filter(b=>b.status==="accepted"&&b.scheduled_for&&new Date(b.scheduled_for)>Date.now()-36e5).sort((a,b)=>new Date(a.scheduled_for)-new Date(b.scheduled_for))[0];
 const c=s=>bks.filter(b=>b.status===s&&(s!=="requested"||!pv||b.my_role==="provider")).length,p=pct();
 $("#me").innerHTML=`<div class="mt"><div><div class="mg">${hello()}</div><h2>Hello, ${esc((name().split(" ")[0])||"there")} 👋</h2><p>${pv?"Keep your profile fresh to win more jobs.":"Find a trusted pro in a few taps."}</p></div><button class="mav" data-n="pf" aria-label="Edit profile">${ava("mi",name(),photo())}<span>📷</span></button></div>
<div class="ms"><div class="g"><b>${c("requested")}</b><small>${pv?"New requests":"Waiting"}</small></div><div class="g"><b>${c("accepted")}</b><small>Accepted</small></div><div class="g"><b>${c("completed")}</b><small>Completed</small></div></div>
<div class="hero"><div class="hl">${pv?"Next job":"Next booking"}</div><h3>${nx?esc(nx.other_name||"Customer"):"Nothing scheduled"}</h3><p>${nx?esc(new Date(nx.scheduled_for).toLocaleString("en-NG",{dateStyle:"medium",timeStyle:"short"}))+(nx.address?" · "+esc(nx.address):""):(pv?"Accepted jobs with a date appear here.":"Request a service to get started.")}</p><button class="go" data-n="${nx?"bk":"find"}" aria-label="Open">›</button><div class="pr"><i style="width:${p}%"></i></div><small>Profile ${p}% complete</small></div>
${pv?`<div class="g av2"><div><b>Available for new requests</b><small>${esc(hrs(pv.working_hours))}</small></div><label class="sw"><input type="checkbox" id="avl" ${pv.available?"checked":""} aria-label="Available for new requests"><span></span></label></div>`:""}
<div class="mh"><h3>My bookings</h3><button class="lk" data-n="bk">See all ›</button></div>
${bks.length?bks.slice(0,4).map(b=>`<div class="g bi" data-n="bk"><div class="dt st-${b.status}"></div><div class="bm"><b>${esc(b.other_name||"Customer")}</b><small>${esc(b.category_name||"Service")} · ${LBL[b.status]||b.status}</small></div>${["requested","accepted","completed"].includes(b.status)?`<button class="cb2" data-dchat="${b.id}" aria-label="Open chat">💬${unread[b.id]?`<i class="bd">${unread[b.id]}</i>`:""}</button>`:""}</div>`).join(""):`<div class="g emp">No bookings yet.</div>`}`;
}
function openF(){
 const h=pv?.working_hours||{};
 $("#fc").innerHTML=`<button class="x" data-close aria-label="Close">✕</button><h3>Profile</h3>
<div class="pa">${ava("mi big",name(),photo())}<label class="cam">Change photo<input id="fph" type="file" accept="image/*" hidden></label></div>
<label class="lbl" for="fnm">Full name</label><input class="fld" id="fnm" maxlength="80" value="${esc(prof?.full_name||"")}">
<label class="lbl" for="fpt">Phone</label><input class="fld" id="fpt" type="tel" value="${esc(prof?.phone||"")}">
${pv?`<h4>Available hours</h4>${D.map((d,i)=>{const v=h[i];return `<div class="hr"><label><input type="checkbox" data-d="${i}" ${v?"checked":""}> ${d.slice(0,3)}</label><input type="time" id="o${i}" value="${v?v[0]:"08:00"}" aria-label="${d} opens"><span>to</span><input type="time" id="c${i}" value="${v?v[1]:"18:00"}" aria-label="${d} closes"></div>`}).join("")}<button type="button" class="btn alt" style="width:100%;margin-top:12px" id="fbp">Edit business profile</button>`:""}
<button class="btn" style="width:100%;margin-top:14px" id="fsv">Save</button><button class="btn alt" style="width:100%;margin-top:8px" id="fout">Log out</button><div class="msg" id="fm" role="status"></div>`;
 openD($("#fd"));
}
async function save(){
 const m=$("#fm"),ph=$("#fpt").value.trim();
 if(ph&&!PH.test(ph))return say(m,"Enter a valid phone number.","err");
 say(m,"Saving…");
 try{
  let url=null;const f=$("#fph").files[0];if(f)url=await upload(f,"avatar");
  const u={full_name:$("#fnm").value.trim(),phone:ph||null};if(url)u.avatar_url=url;
  let r=await SB.from("profiles").update(u).eq("id",user.id);if(r.error)throw r.error;
  if(pv){
   const w={};
   for(let i=0;i<7;i++)if($(`[data-d="${i}"]`).checked){const o=$("#o"+i).value,c=$("#c"+i).value;if(!o||!c||c<=o)throw new Error(D[i]+": closing time must be after opening time.");w[i]=[o,c]}
   const pu={working_hours:Object.keys(w).length?w:null};if(url)pu.photo_url=url;
   r=await SB.from("provider_profiles").update(pu).eq("user_id",user.id);if(r.error)throw r.error;
  }
  $("#fd").close();toast("Saved");await load();loadProvs();
 }catch(e){say(m,e.message||"Could not save.","err")}
}
async function mark(id){
 if(!user||!id)return;
 await SB.from("messages").update({read_at:new Date().toISOString()}).eq("booking_id",id).eq("receiver_id",user.id).is("read_at",null);load();
}
const act={home(){hideMe();scrollTo({top:0,behavior:"smooth"})},find(){hideMe();scrollTo({top:0});$("#q").focus()},me:showMe,bk(){load();openBookings()},pf:openF};

document.addEventListener("click",async e=>{
 const ch=e.target.closest("[data-chat]");if(ch){curB=ch.dataset.chat;setTimeout(()=>mark(curB),700)}
 const pr=e.target.closest("[data-p]");
 if(pr){
  const{data}=await SB.from("provider_profiles").select("working_hours").eq("user_id",pr.dataset.p).maybeSingle();
  const g=$("#gal");if(!g)return;$("#vc .hrs")?.remove();const h=data?.working_hours;
  g.insertAdjacentHTML("beforebegin",`<div class="hrs"><b>${esc(hrs(h))}</b>${h?`<div class="wk">${D.map((d,i)=>`<span>${d.slice(0,3)}</span><span>${h[i]?h[i][0]+"–"+h[i][1]:"Closed"}</span>`).join("")}</div>`:""}</div>`);
  return;
 }
 const t=e.target.closest("[data-dchat],[data-n],#fsv,#fout,#fbp");if(!t)return;
 if(t.dataset.dchat){const id=t.dataset.dchat;await openBookings();setTimeout(()=>$(`#bl [data-chat="${id}"]`)?.click(),60)}
 else if(t.id==="fsv")save();
 else if(t.id==="fout"){$("#fd").close();hideMe();await SB.auth.signOut();toast("Logged out")}
 else if(t.id==="fbp"){$("#fd").close();openProfile()}
 else act[t.dataset.n]?.();
});
document.addEventListener("change",async e=>{
 if(e.target.id==="fph")toast("Photo selected. Tap Save.");
 if(e.target.id==="avl"){const r=await SB.from("provider_profiles").update({available:e.target.checked}).eq("user_id",user.id);if(r.error){toast(r.error.message);e.target.checked=!e.target.checked}else{pv.available=e.target.checked;toast(e.target.checked?"You're open for requests":"Requests paused");loadProvs()}}
});
document.addEventListener("close",e=>{if(e.target.id==="cd"&&curB)mark(curB)},true);
new MutationObserver(()=>document.querySelectorAll("#bl [data-chat]").forEach(b=>{const n=unread[b.dataset.chat];if(n&&!b.querySelector(".bd"))b.insertAdjacentHTML("beforeend",`<i class="bd">${n}</i>`)})).observe($("#bl"),{childList:true,subtree:true});

function sync(){document.body.classList.toggle("in",!!user);if(user)load();else{hideMe();prof=pv=null;bks=[];unread={};tot=0}}
SB.auth.onAuthStateChange(()=>setTimeout(sync,0));
SB.auth.getSession().then(()=>setTimeout(sync,60));
setInterval(()=>{if(user&&!document.hidden){if($("#cd")?.open&&curB)mark(curB);else load()}},20000);
})();
