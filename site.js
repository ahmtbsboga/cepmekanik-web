(()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],L=JSON.parse($("#lambalar").textContent),V=JSON.parse($("#motor-veri").textContent),h=document.documentElement;
const A={no:["0deg","var(--critical)"],caution:["-66deg","var(--warning)"],yes:["-150deg","var(--success)"]};
const li=t=>{const e=document.createElement("li");e.append(...t);return e};
function lamba(i){const l=L[i],a=A[l.s];h.style.setProperty("--r",a[0]);h.style.setProperty("--v",a[1]);h.style.setProperty("--m",`url(${l.g})`);
$("#karar").textContent=l.k;$("#ad").textContent=l.n;$("#anlam").textContent=l.a;$("#yap").replaceChildren(...l.y.map(t=>li([t])));$$(".lamps button").forEach((b,j)=>b.setAttribute("aria-pressed",j===i))}
$$(".lamps button").forEach((b,i)=>b.addEventListener("click",()=>lamba(i)));
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){h.style.setProperty("--r","-248deg");setTimeout(()=>lamba(0),300);o.disconnect()}},{threshold:.5}).observe($(".dial"));
const T=$$(".tl button"),isaret=()=>T.forEach(b=>b.setAttribute("aria-pressed",b.dataset.t===h.dataset.t));isaret();
T.forEach(b=>b.addEventListener("click",()=>{const d=$(".gar .duvar"),k=$(".gar .eski");k.style.background=getComputedStyle(d).background;k.style.transition="none";k.style.opacity=1;k.offsetWidth;k.style.transition="opacity .7s";temaSec(b.dataset.t,1);k.style.opacity=0;isaret();b.scrollIntoView({block:"nearest",inline:"center"})}));
const S=$$(".bl button");function belirti(i){S.forEach((b,j)=>b.setAttribute("aria-pressed",j===i));$(".sup").replaceChildren(...V.b[i].p.map(p=>{const b=document.createElement("b");b.textContent=V.p[p][0];return li([b,": "+V.p[p][1]])}));document.dispatchEvent(new CustomEvent("belirti",{detail:i}))}
S.forEach((b,i)=>b.addEventListener("click",()=>belirti(i)));belirti(0);
const s=new Audio,D=$$(".dalga i");let ac=null;const dur=()=>{if(ac){ac.setAttribute("aria-pressed","false");ac=null}D.forEach(i=>i.className="")};s.addEventListener("ended",dur);s.addEventListener("timeupdate",()=>{if(ac)D.forEach((i,n)=>i.className=n/D.length<=s.currentTime/s.duration?"d":"")});
$$(".pl button").forEach(b=>b.addEventListener("click",()=>{const ayni=ac===b;s.pause();dur();if(ayni)return;s.src=b.dataset.ses;ac=b;b.setAttribute("aria-pressed","true");s.play().catch(dur)}))})();