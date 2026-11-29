(()=>{
const css=document.createElement("style");
css.textContent=`.cb{display:flex;flex-direction:column;gap:6px;max-height:50vh;overflow-y:auto;margin:12px 0;padding:4px}.mb{max-width:80%;padding:8px 12px;border-radius:14px;background:var(--chip);align-self:flex-start;word-break:break-word}.mb.me{background:var(--green);color:var(--onGreen);align-self:flex-end}.mb small{display:block;opacity:.7;font-size:.7rem;margin-top:2px}.cf{display:flex;gap:8px;align-items:flex-end}.cf input{flex:1;min-width:0}`;
document.head.append(css);
document.body.insertAdjacentHTML("beforeend",`<dialog id="cd"><div class="dg"><button class="x" data-close aria-label="Close">✕</button><h3 id="ct">Chat</h3><p class="sub">Keep chats polite. Never send money before the job is agreed.</p><div class="cb" id="cb" aria-live="polite"></div><form class="cf" id="cf"><input class="fld" id="ci" maxlength="1000" placeholder="Type a message" autocomplete="off" required><button class="btn">Send</button></form></div></dialog>`);

let chat=null,timer=null,bks=[];
const wa=p=>{let d=String(p).replace(/\D/g,"");if(d.startsWith("0"))d="234"+d.slice(1);return d};

const ics=b=>{
 const f=d=>new Date(d).toISOString().replace(/[-:]|\.\d{3}/g,"");
 const t=x=>String(x||"").replace(/[\\;,]/g,m=>"\\"+m).replace(/\n/g,"\\n");
 const s=new Date(b.scheduled_for),e=new Date(s.getTime()+36e5);
 const L=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//MaestroHub//EN","BEGIN:VEVENT","UID:"+b.id+"@maestrohub","DTSTAMP:"+f(Date.now()),"DTSTART:"+f(s),"DTEND:"+f(e),
  "SUMMARY:"+t("MaestroHub job: "+(b.other_name||"Customer")),"LOCATION:"+t(b.address),
  "DESCRIPTION:"+t((b.details||"")+(b.other_phone?" Phone: "+b.other_phone:"")),
  "BEGIN:VALARM","ACTION:DISPLAY","DESCRIPTION:MaestroHub job in 30 minutes","TRIGGER:-PT30M","END:VALARM",
  "BEGIN:VALARM","ACTION:DISPLAY","DESCRIPTION:MaestroHub job time","TRIGGER:PT0M","END:VALARM",
  "END:VEVENT","END:VCALENDAR"];
 const a=document.createElement("a");
 a.href=URL.createObjectURL(new Blob([L.join("\r\n")],{type:"text/calendar"}));
 a.download="maestrohub-job.ics";document.body.append(a);a.click();a.remove();
};

window.openBookings=async function(){
 $("#bl").innerHTML=`<div class="empty">Loading…</div>`;openD($("#bd"));
 const{data,error}=await SB.rpc("my_bookings");
 if(error){$("#bl").innerHTML=`<div class="empty">${esc(error.message)}</div>`;return}
 bks=data;
 $("#bl").innerHTML=data.length?data.map(b=>{
  const cust=b.my_role==="customer",acts=[];
  if(!cust&&b.status==="requested")acts.push(`<button class="btn sm" data-bk="${b.id}" data-to="accepted">Accept</button>`,`<button class="btn sm red" data-bk="${b.id}" data-to="rejected">Decline</button>`);
  if(!cust&&b.status==="accepted")acts.push(`<button class="btn sm" data-bk="${b.id}" data-to="completed">Mark completed</button>`);
  if(cust&&(b.status==="requested"||b.status==="accepted"))acts.push(`<button class="btn sm red" data-bk="${b.id}" data-to="cancelled" data-ask="1">Cancel request</button>`);
  if(["requested","accepted","completed"].includes(b.status)&&b.other_id)acts.push(`<button class="btn sm alt" data-chat="${b.id}">💬 Chat</button>`);
  if(b.other_phone&&PH.test(b.other_phone)){
   const num=esc(b.other_phone.replace(/[^0-9+]/g,""));
   acts.push(`<a class="btn sm alt" href="tel:${num}">📞 Call</a>`,`<a class="btn sm alt" target="_blank" rel="noopener" href="https://wa.me/${wa(b.other_phone)}?text=${encodeURIComponent("Hello, this is about our MaestroHub booking.")}">🟢 WhatsApp</a>`);
  }
  if(b.scheduled_for&&b.status==="accepted")acts.push(`<button class="btn sm alt" data-ics="${b.id}">⏰ Set reminder</button>`);
  return `<div class="bk"><div class="nm">${esc(b.other_name||"Customer")} <span class="st st-${b.status}">${LBL[b.status]||b.status}</span></div><div class="sub">${cust?"You requested":"Request received"}${b.category_name?" · "+esc(b.category_name):""}</div><p>${esc(b.details||"")}</p>${b.address?`<div class="sub">📍 ${esc(b.address)}</div>`:""}${b.scheduled_for?`<div class="sub">🗓 ${esc(new Date(b.scheduled_for).toLocaleString("en-NG",{dateStyle:"medium",timeStyle:"short"}))}</div>`:""}<div class="acts">${acts.join("")}</div></div>`}).join(""):`<div class="empty">No bookings yet.</div>`;
};

async function load(scroll){
 if(!chat)return;
 const{data}=await SB.from("messages").select("id,sender_id,body,created_at").eq("booking_id",chat.id).order("created_at").limit(200);
 if(!data||!chat)return;
 const box=$("#cb"),atEnd=scroll||box.scrollTop+box.clientHeight>=box.scrollHeight-40;
 box.innerHTML=data.length?data.map(m=>`<div class="mb ${m.sender_id===user.id?"me":""}">${esc(m.body)}<small>${new Date(m.created_at).toLocaleTimeString("en-NG",{hour:"2-digit",minute:"2-digit"})}</small></div>`).join(""):`<div class="sub">No messages yet. Say hello.</div>`;
 if(atEnd)box.scrollTop=box.scrollHeight;
}
async function openChat(b){
 chat={id:b.id,other:b.other_id};
 $("#ct").textContent="Chat with "+(b.other_name||"Customer");$("#cb").innerHTML="";
 $("#cd").showModal();await load(true);
 clearInterval(timer);timer=setInterval(()=>load(false),4000);
}
$("#cd").addEventListener("close",()=>{clearInterval(timer);chat=null});
$("#cf").addEventListener("submit",async e=>{
 e.preventDefault();const v=$("#ci").value.trim();if(!v||!chat)return;
 $("#ci").value="";
 const r=await SB.from("messages").insert({sender_id:user.id,receiver_id:chat.other,booking_id:chat.id,body:v});
 if(r.error){toast(r.error.message);$("#ci").value=v;return}
 load(true);
});
document.addEventListener("click",e=>{
 const t=e.target.closest("button");if(!t)return;
 if(t.dataset.chat){const b=bks.find(x=>x.id===t.dataset.chat);if(b)openChat(b)}
 else if(t.dataset.ics){const b=bks.find(x=>x.id===t.dataset.ics);if(b){ics(b);toast("Reminder file ready. Open it to add it to your Calendar.")}}
});
})();
