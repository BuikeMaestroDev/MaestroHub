(()=>{
const S='fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
const P={
search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
bulb:'<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/>',
broom:'<path d="M20 4 12 12"/><path d="M12 12 9 9c-4 1-6 5-6 10 5 0 9-2 10-6z"/>',
palette:'<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2 0-1.5-1-1.5-1-3s1-2 2.5-2H18a3 3 0 0 0 3-3c0-5-4-8-9-8z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10.5" cy="7" r="1"/><circle cx="15.5" cy="7.5" r="1"/>',
ruler:'<path d="M3 17 17 3l4 4L7 21z"/><path d="m7 13 2 2M10 10l2 2M13 7l2 2"/>',
snow:'<path d="M12 2v20M4.9 7l14.2 10M4.9 17 19.1 7"/><path d="m9 4 3 2 3-2M9 20l3-2 3 2"/>',
gen:'<rect x="3" y="6" width="18" height="12" rx="2"/><path d="m13 9-3 3h4l-3 3"/>',
key:'<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M16 7l3 3M14 9l2 2"/>',
scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12"/>',
lip:'<rect x="8" y="14" width="8" height="8" rx="1"/><path d="M9 14v-3h6v3M10 11V3l4 3v5"/>',
shirt:'<path d="M8 3 3 6l2 4 3-1v12h8V9l3 1 2-4-5-3c-.5 1.5-2 2-4 2s-3.5-.5-4-2z"/>',
wash:'<rect x="4" y="2" width="16" height="20" rx="2"/><circle cx="12" cy="14" r="5"/><path d="M8 6h.01M11 6h.01"/>',
chef:'<path d="M6 14a4 4 0 0 1 1-7.9A5 5 0 0 1 17 6a4 4 0 0 1 1 8v6H6z"/><path d="M6 17h12"/>',
camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
car:'<path d="M3 16v-4l2-5h14l2 5v4z"/><path d="M3 12h18"/><circle cx="7.5" cy="16" r="1.5"/><circle cx="16.5" cy="16" r="1.5"/>',
plug:'<path d="M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0z"/><path d="M12 18v4"/>',
bubbles:'<circle cx="9" cy="14" r="5"/><circle cx="17" cy="7" r="3"/><circle cx="18" cy="17" r="2"/>',
tyre:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3v6M12 15v6M3 12h6M15 12h6"/>',
truck:'<path d="M2 6h11v10H2zM13 9h4l4 4v3h-8z"/><circle cx="6.5" cy="17.5" r="2"/><circle cx="17.5" cy="17.5" r="2"/>',
phone:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
book:'<path d="M4 4h6a3 3 0 0 1 2 1 3 3 0 0 1 2-1h6v15h-6a3 3 0 0 0-2 1 3 3 0 0 0-2-1H4z"/><path d="M12 5v15"/>',
party:'<path d="m4 20 4-12 8 8z"/><path d="M14 4v2M19 9h2M17 4l1 1M20 14l-1-1"/>',
box:'<path d="M3 7 12 3l9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',
bug:'<path d="M9 8a3 3 0 0 1 6 0v8a3 3 0 0 1-6 0z"/><path d="M9 11H4M15 11h5M9 15l-4 2M15 15l4 2M9 8 6 5M15 8l3-3"/>',
sofa:'<path d="M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3"/><path d="M3 12a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3z"/><path d="M5 19v2M19 19v2"/>',
home:'<path d="M3 11 12 3l9 8"/><path d="M5 10v10h5v-6h4v6h5V10"/>',
clip:'<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4h6v3H9zM9 12h6M9 16h4"/>',
spark:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
chat:'<path d="M4 5h16v11H9l-5 4z"/>',
call:'<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
wa:'<path d="M3 21l1.7-5A9 9 0 1 1 8 19.3z"/><path d="M9 9c0 3 3 6 6 6l1-2-2-1-1 1c-1-.4-2-1.4-2.4-2.4l1-1-1-2z"/>',
alarm:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M5 3 2 6M19 3l3 3"/>',
star:'<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.2 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
heartf:'<path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6-8 11-8 11z"/>',
heart:'<path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6-8 11-8 11z"/>',
flag:'<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>',
shield:'<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
chart:'<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',
coin:'<circle cx="12" cy="12" r="9"/><path d="M9 9.5c.5-1 1.5-1.5 3-1.5 2 0 3 1 3 2s-1 1.8-3 2-3 1-3 2.3 1 2 3 2c1.5 0 2.5-.5 3-1.5M12 6v2M12 16v2"/>',
idc:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M6 16c.5-2 5.5-2 6 0M14 10h4M14 14h3"/>',
pin:'<path d="M12 21s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
thumb:'<path d="M7 11v9H4v-9zM7 11l4-8c2 0 3 1 3 3l-1 4h6a2 2 0 0 1 2 2l-1.5 6a2 2 0 0 1-2 1.5H7"/>',
check:'<path d="m5 12 5 5 9-10"/>',
trophy:'<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3M12 14v4M8 21h8"/>',
bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
repeat:'<path d="M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3"/>',
down:'<path d="M12 4v12M7 11l5 5 5-5M5 20h14"/>',
alert:'<path d="M12 3 2 20h20z"/><path d="M12 10v5M12 18h.01"/>'
};
const F={star:1,heartf:1};
const E={"🔎":["search"],"🔧":["wrench",210],"💡":["bulb",42],"🧹":["broom",160],"🎨":["palette",330],"🪚":["ruler",25],"❄️":["snow",195],"⚙️":["gen",235],"🔑":["key",38],"💈":["scissors",290],"💇":["scissors",318],"💄":["lip",345],"🧵":["shirt",270],"🧺":["wash",200],"\u{1F468}\u200D\u{1F373}":["chef",14],"📷":["camera",250],"🚗":["car",2],"🔌":["plug",48],"🫧":["bubbles",184],"🛞":["tyre",18],"🚚":["truck",28],"📱":["phone",214],"📚":["book",148],"🎉":["party",338],"📦":["box",34],"🐜":["bug",128],"🛋️":["sofa",294],"🏠":["home"],"📋":["clip"],"✨":["spark"],"👤":["user"],"💬":["chat"],"📞":["call"],"⏰":["alarm"],"⭐":["star"],"❤️":["heartf"],"🤍":["heart"],"⚑":["flag"],"🛡️":["shield"],"📊":["chart"],"💰":["coin"],"🪪":["idc"],"📍":["pin"],"🗓":["cal"],"👍":["thumb"],"✔":["check"],"🏆":["trophy"],"⚡":["bolt"],"🔁":["repeat"],"🛠":["wrench"],"⬇":["down"],"⚠":["alert"],"🟢":["dotg"],"⚪":["dotn"]};
Object.keys(E).forEach(k=>{const n=k.replace(/\uFE0F/g,"");if(n!==k){E[n]=E[k];delete E[k]}});
const HAIR="\u{1F487}";E[HAIR]=E["💇"];
const singles=Object.keys(E).filter(k=>k!==HAIR&&k!=="💇"&&!k.includes("\u200D"));
const RE=new RegExp("\\u{1F468}\\u200D\\u{1F373}|\\u{1F487}(?:\\u200D[\\u2640\\u2642]\\uFE0F?)?|\\u{1F487}\\uFE0F?|(?:"+singles.join("|")+")\\uFE0F?","gu");
const RT=new RegExp(RE.source,"u");
const kOf=m=>{m=m.replace(/\uFE0F/g,"");return m.startsWith(HAIR)?HAIR:m};
const x=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const svg=n=>'<svg class="i i-'+n+'" viewBox="0 0 24 24" '+(F[n]?'fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"':S)+' aria-hidden="true">'+P[n]+'</svg>';
const icon=(k,el)=>{
 if(k==="🟢")return el.closest('a[href*="wa.me"]')?svg("wa"):'<span class="dot g"></span>';
 if(k==="⚪")return '<span class="dot n"></span>';
 return svg(E[k][0])};
function html(t,el){let o="",l=0,m;RE.lastIndex=0;while((m=RE.exec(t))){o+=x(t.slice(l,m.index))+icon(kOf(m[0]),el);l=m.index+m[0].length}return o+x(t.slice(l))}
const SKIP=/^(SCRIPT|STYLE|TEXTAREA|OPTION|NOSCRIPT|TITLE|INPUT)$/;
function scan(){
 const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),L=[];let n;
 while((n=w.nextNode())){const p=n.parentElement;if(!p||SKIP.test(p.tagName)||p.closest("svg"))continue;if(RT.test(n.nodeValue))L.push(n)}
 L.forEach(n=>{
  const p=n.parentElement;if(!p)return;
  if(p.matches(".cat > span")){RE.lastIndex=0;const m=RE.exec(n.nodeValue);if(m){const k=kOf(m[0]),h=E[k][1]||220;p.className="ti";p.style.background="linear-gradient(145deg,hsl("+h+",82%,62%),hsl("+(h+28)+",80%,46%))";p.innerHTML=svg(E[k][0]);return}}
  const t=document.createElement("template");t.innerHTML=html(n.nodeValue,p);n.replaceWith(t.content)});
}

const css=document.createElement("style");
css.textContent=`.i{width:1.15em;height:1.15em;vertical-align:-.2em;margin-inline-end:.35em;flex:none}
.hb .i,.cb2 .i,.mav .i,#mnav em .i,.ti .i,.cw .i,.anb>span .i{margin:0}
.i-heartf{color:#E5484D}.i-wa{color:#25D366}
.dot{display:inline-block;width:.6em;height:.6em;border-radius:50%;margin-inline-end:.4em;vertical-align:.05em}
.dot.g{background:#22C58B;box-shadow:0 0 0 3px rgba(34,197,139,.25)}.dot.n{background:#B9B8D8}
.cat span.ti{width:46px;height:46px;border-radius:15px;display:grid;place-items:center;color:#fff;font-size:1rem;box-shadow:0 6px 14px rgba(0,0,0,.14),inset 0 1px 0 rgba(255,255,255,.35)}
.ti .i{width:26px;height:26px}
.mav span .i{width:15px;height:15px;color:#fff}
.anb>span:first-child{display:grid;place-items:center;width:44px;height:44px;border-radius:14px;background:rgba(91,91,240,.14);color:var(--p1,#5B5BF0)}
.anb>span:first-child .i{width:24px;height:24px}
#mnav{transition:transform .35s cubic-bezier(.2,.8,.2,1),opacity .3s}#mnav.away{transform:translateY(150%);opacity:0}
#mnav button em{display:grid;place-items:center;width:46px;height:30px;border-radius:99px;transition:transform .3s cubic-bezier(.34,1.56,.64,1),background .25s}
#mnav button em .i{width:23px;height:23px}
#mnav button[aria-current=true] em{background:rgba(91,91,240,.18);transform:translateY(-3px)}
#mnav .ctr em{background:none!important;transform:none!important;width:auto;height:auto}#mnav .ctr em .i{width:26px;height:26px}
header{transition:box-shadow .25s}body.scrolled header{box-shadow:0 6px 20px rgba(16,35,28,.12)}
button,a.btn{-webkit-tap-highlight-color:transparent;transition:transform .16s cubic-bezier(.34,1.56,.64,1),box-shadow .2s,background-color .2s}
button:active:not(:disabled),a.btn:active{transform:scale(.94)}
.pop{animation:mhpop .42s cubic-bezier(.34,1.56,.64,1)}
@keyframes mhpop{0%{transform:scale(.88)}55%{transform:scale(1.07)}100%{transform:scale(1)}}
.pop .i{animation:mhwig .5s}
@keyframes mhwig{0%,100%{transform:rotate(0)}25%{transform:rotate(-14deg) scale(1.18)}60%{transform:rotate(10deg) scale(1.1)}}
.cat.pop .ti{animation:mhbnc .5s}
@keyframes mhbnc{0%{transform:none}40%{transform:translateY(-9px) scale(1.12)}70%{transform:translateY(0) scale(.96)}100%{transform:none}}
.hb.pop{animation:mhhrt .5s}.hb.pop .i{animation:none}
@keyframes mhhrt{0%{transform:scale(1)}30%{transform:scale(1.4)}60%{transform:scale(.9)}100%{transform:scale(1)}}
.rpl{position:fixed;width:56px;height:56px;margin:-28px 0 0 -28px;border-radius:50%;border:2px solid rgba(91,91,240,.55);pointer-events:none;z-index:50;animation:mhrpl .55s ease-out forwards}
@keyframes mhrpl{from{transform:scale(.2);opacity:.9}to{transform:scale(1.8);opacity:0}}
.scr{opacity:0;transform:translateY(18px) scale(.98);transition:opacity .5s ease,transform .5s cubic-bezier(.2,.8,.2,1)}
.scr.scr-in{opacity:1;transform:none}
dialog[open]{animation:mhdg .32s cubic-bezier(.2,.9,.3,1.15)}dialog[open]::backdrop{animation:mhbd .3s}
@keyframes mhdg{from{opacity:0;transform:translateY(30px) scale(.96)}}@keyframes mhbd{from{opacity:0}}
#me:not([hidden]),#an:not([hidden]),#adm:not([hidden]){animation:mhin .35s cubic-bezier(.2,.8,.2,1)}
@keyframes mhin{from{opacity:0;transform:translateY(16px)}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}.scr{opacity:1!important;transform:none!important}}`;
document.head.append(css);

const SEL=".cat,.list>*,.bk,.bi,.ac,.anb,.hero,.ms>.g,.ms2>.g,.av2,.sv,.row";
const t0=performance.now();let idx=0;
const io="IntersectionObserver" in window?new IntersectionObserver(es=>es.forEach(e=>{
 if(!e.isIntersecting)return;const el=e.target;io.unobserve(el);el.classList.add("scr-in");
 setTimeout(()=>{el.classList.remove("scr","scr-in");el.style.transitionDelay=""},750)}),{threshold:.08}):null;
function reveal(){
 if(!io)return;idx=0;
 document.querySelectorAll(SEL).forEach(el=>{
  if(el.dataset.scr)return;el.dataset.scr="1";
  const r=el.getBoundingClientRect(),vis=r.bottom>0&&r.top<innerHeight*.9&&r.height>0;
  if(vis&&performance.now()-t0>1600)return;
  el.style.transitionDelay=Math.min(idx++,8)*45+"ms";el.classList.add("scr");io.observe(el)});
}
let q=0;
new MutationObserver(()=>{if(q)return;q=1;requestAnimationFrame(()=>{q=0;scan();reveal()})}).observe(document.body,{childList:true,subtree:true});
scan();reveal();

let ly=0;
document.addEventListener("scroll",e=>{
 const el=e.target===document?document.scrollingElement:(e.target.id==="me"?e.target:null);if(!el)return;
 const y=el.scrollTop,nv=document.getElementById("mnav");
 document.body.classList.toggle("scrolled",y>8);
 if(nv){if(y>ly+6&&y>120)nv.classList.add("away");else if(y<ly-6)nv.classList.remove("away")}
 ly=y},true);

const CL="button,a.btn,.bi,[data-n]";
document.addEventListener("click",e=>{
 const t=e.target.closest(CL);if(!t)return;
 t.classList.remove("pop");void t.offsetWidth;t.classList.add("pop");setTimeout(()=>t.classList.remove("pop"),520)},true);
document.addEventListener("pointerdown",e=>{
 const t=e.target.closest(CL);if(!t||t.disabled||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
 const d=[...document.querySelectorAll("dialog[open]")].pop(),r=document.createElement("i");
 r.className="rpl";r.style.left=e.clientX+"px";r.style.top=e.clientY+"px";(d||document.body).append(r);
 setTimeout(()=>r.remove(),600)},true);
})();
