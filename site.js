(()=>{const $=s=>document.querySelector(s),L=JSON.parse($("#lambalar").textContent),h=document.documentElement;
const A={no:["0deg","var(--red)"],caution:["-66deg","var(--amber)"],yes:["-150deg","var(--green)"]};
function sec(i){const l=L[i],a=A[l.s];h.style.setProperty("--r",a[0]);h.style.setProperty("--v",a[1]);h.style.setProperty("--m",`url(${l.g})`);
$("#karar").textContent=l.k;$("#ad").textContent=l.n;$("#anlam").textContent=l.a;$("#yap").replaceChildren(...l.y.map(t=>{const e=document.createElement("li");e.textContent=t;return e}));
document.querySelectorAll(".lamps button").forEach((b,j)=>b.setAttribute("aria-pressed",j===i))}
document.querySelectorAll(".lamps button").forEach((b,i)=>b.addEventListener("click",()=>sec(i)));
h.style.setProperty("--r","-248deg");requestAnimationFrame(()=>setTimeout(()=>sec(0),250));
const im=$("#motor"),sl=$("#aci"),N=+sl.max,F=[];let hz=0;const yol=i=>`motor/${String(i).padStart(2,"0")}.webp`;
const yukle=()=>{if(hz)return;hz=1;for(let i=0;i<=N;i++){F[i]=new Image;F[i].src=yol(i)}};
const goster=i=>{i=Math.max(0,Math.min(N,Math.round(i)));sl.value=i;im.src=yol(i)};
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){yukle();o.disconnect()}},{rootMargin:"500px"}).observe(im);
sl.addEventListener("input",()=>goster(+sl.value));let x0=null,v0=0;
im.addEventListener("pointerdown",e=>{x0=e.clientX;v0=+sl.value;im.setPointerCapture(e.pointerId)});
im.addEventListener("pointermove",e=>{if(x0!==null)goster(v0+(e.clientX-x0)/im.clientWidth*N)});
for(const t of["pointerup","pointercancel"])im.addEventListener(t,()=>x0=null);im.addEventListener("dragstart",e=>e.preventDefault());
const s=new Audio;let ac=null;const dur=()=>{if(ac){ac.setAttribute("aria-pressed","false");ac=null}};s.addEventListener("ended",dur);
document.querySelectorAll(".pl button").forEach(b=>b.addEventListener("click",()=>{const ayni=ac===b;s.pause();dur();if(ayni)return;s.src=b.dataset.ses;ac=b;b.setAttribute("aria-pressed","true");s.play().catch(dur)}))})();