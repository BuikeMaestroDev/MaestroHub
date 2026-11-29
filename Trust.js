(()=>{
const css=document.createElement("style");
css.textContent=`.ft{background:#FFE08A!important;color:#4A3500!important}.vs{display:inline-block;border-radius:99px;padding:2px 10px;font-size:.74rem;font-weight:700;background:var(--chip);color:var(--mi)}.vs.verified{background:#22C58B;color:#06180F}.vs.pending{background:#F4B400;color:#2A2000}.vs.rejected{background:#E5484D;color:#fff}`;
document.head.append(css);
document.body.insertAdjacentHTML("beforeend",`<dialog id="vfd"><div class="dg"><button class="x" data-close aria-label="Close">✕</button><h3>Get verified</h3><p class="sub" id="vfs"></p><form id="vff"><label class="lbl" for="vfi">Photo of a government ID</label><input class="fld" id="vfi" type="file" accept="image/*" required><small class="sub">NIN slip, driver's licence, voter's card or international passport. The name and photo must be clear.</small><textarea class="fld" id="vfn" rows="2" maxlength="500" placeholder="Anything we should know? (optional)"></textarea><p class="sub">Only MaestroHub admins can see your document. It is stored privately and never shown to customers.</p><button class="btn" style="width:100%;margin-top:10px" id="vfb">Submit for review</button><div class="msg" id="vfm" role="status"></div></form></div></dialog>`);

let vs=null,fe=new Set();
const TXT={unverified:"Not verified yet",pending:"Under review",verified:"Verified ✓",rejected:"Not approved. You can apply again."};

function card(){
 const me=$("#me");if(!me||!vs||$("#vfc")||!$("#avl"))return;
 const h=me.querySelector(".mh");if(!h)return;
 h.insertAdjacentHTML("beforebegin",`<button class="g anb" id="vfc" data-vf="1"><span aria-hidden="true">🛡️</span><div><b>Get verified</b><small><span class="vs ${vs}">${TXT[vs]||vs}</span></small></div><span aria-hidden="true">›</span></button>`);
}
async function loadV(){
 if(!user){vs=null;return}
 const{data}=await SB.from("provider_profiles").select("verification_status").eq("user_id",user.id).maybeSingle();
 vs=data?data.verification_status:null;$("#vfc")?.remove();card();
}
function openV(){
 say($("#vfm"),"");$("#vff").reset();
 $("#vfs").textContent=vs==="verified"?"You are verified. Customers see your ✓ Verified badge.":vs==="pending"?"Your application is being reviewed. Your status will update here.":"Verified providers get a ✓ badge and more trust from customers. Upload a clear photo of your ID.";
 $("#vff").hidden=vs==="verified"||vs==="pending";
 openD($("#vfd"));
}
$("#vff").addEventListener("submit",async e=>{
 e.preventDefault();const m=$("#vfm"),f=$("#vfi").files[0];
 if(!f)return say(m,"Choose a photo of your ID.","err");
 say(m,"Uploading…");$("#vfb").disabled=true;
 try{
  const blob=await shrink(f,1600),path=`${user.id}/${Date.now()}-id.jpg`;
  let r=await SB.storage.from("verification").upload(path,blob,{contentType:"image/jpeg"});if(r.error)throw r.error;
  r=await SB.from("verification_applications").insert({provider_id:user.id,id_document_url:path,notes:$("#vfn").value.trim()||null});
  if(r.error)throw new Error(r.error.code==="23505"?"You already have an application under review.":r.error.message);
  $("#vfd").close();toast("Submitted. We will review it soon.");vs="pending";$("#vfc")?.remove();card();
 }catch(err){say(m,err.message||"Could not submit.","err")}
 $("#vfb").disabled=false;
});

async function loadF(){
 const{data}=await SB.from("provider_profiles").select("user_id").gt("featured_until",new Date().toISOString());
 fe=new Set((data||[]).map(x=>x.user_id));decor();
}
function decor(){
 document.querySelectorAll("#list [data-p]").forEach(c=>{
  const on=fe.has(c.dataset.p),top=c.closest("#list > *");
  if(top)top.style.order=on?-1:0;
  const nm=c.querySelector(".nm");
  if(nm&&on&&!nm.querySelector(".ft"))nm.insertAdjacentHTML("beforeend",`<span class="vb ft">⭐ Featured</span>`);
 });
}
new MutationObserver(decor).observe($("#list"),{childList:true});
if($("#me"))new MutationObserver(card).observe($("#me"),{childList:true});
document.addEventListener("click",e=>{if(e.target.closest("[data-vf]"))openV()});
const boot=()=>{loadV();loadF()};
SB.auth.onAuthStateChange(()=>setTimeout(boot,0));
SB.auth.getSession().then(()=>setTimeout(boot,100));
setInterval(()=>{if(user&&!document.hidden)loadV()},60000);
})();
