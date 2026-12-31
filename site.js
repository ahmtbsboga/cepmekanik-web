(()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],L=JSON.parse($("#lambalar").textContent),V=JSON.parse($("#motor-veri").textContent),h=document.documentElement,az=matchMedia("(prefers-reduced-motion:reduce)").matches,genis=matchMedia("(min-width:901px) and (min-height:560px)");h.classList.add("js");
const li=(t,n)=>{const e=document.createElement("li");e.append(...t);e.style.setProperty("--n",n);return e},sin=(x,a,b)=>Math.min(b,Math.max(a,x));

// Başlıklar sözcük sözcük yükselir
$$("main h2").forEach(b=>{const s=b.textContent.trim().split(/\s+/);b.setAttribute("aria-label",s.join(" "));b.replaceChildren(...s.flatMap((k,n)=>{const d=document.createElement("span"),i=document.createElement("i");d.className="sz";d.setAttribute("aria-hidden","true");i.textContent=k;i.style.setProperty("--n",n);d.append(i);return n?[" ",d]:[d]}))});
const go=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add("gor");go.unobserve(x.target)}}),{threshold:.35});$$("main h2,.parla").forEach(x=>go.observe(x));

// Uyarı lambaları
const A={no:["0deg","var(--critical)"],caution:["-66deg","var(--warning)"],yes:["-150deg","var(--success)"]};
function lamba(i){const l=L[i],a=A[l.s];h.style.setProperty("--r",a[0]);h.style.setProperty("--v",a[1]);h.style.setProperty("--m",`url(${l.g})`);const s=$(".sym");s.style.animation="none";s.offsetWidth;s.style.animation="";
$("#karar").textContent=l.k;$("#ad").textContent=l.n;$("#anlam").textContent=l.a;$("#yap").replaceChildren(...l.y.map((t,n)=>li([t],n)));$$(".lamps button").forEach((b,j)=>b.setAttribute("aria-pressed",j===i))}
$$(".lamps button").forEach((b,i)=>b.addEventListener("click",()=>lamba(i)));
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){h.style.setProperty("--r","-248deg");setTimeout(()=>lamba(0),420);o.disconnect()}},{threshold:.5}).observe($(".dial"));

// Tema: yeni garaj dokunulan yerden açılır
const T=$$(".tl button"),isaret=()=>T.forEach(b=>b.setAttribute("aria-pressed",b.dataset.t===h.dataset.t));isaret();
T.forEach(b=>b.addEventListener("click",()=>{if(b.dataset.t===h.dataset.t)return;const sec=()=>{temaSec(b.dataset.t,1);isaret()};
if(document.startViewTransition&&!az){const k=b.getBoundingClientRect(),x=k.left+k.width/2,y=k.top+k.height/2,R=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));const r=new Image;r.src=`img/garaj/${b.dataset.t}.webp`;r.decode().catch(()=>{}).then(()=>document.startViewTransition(sec).ready.then(()=>h.animate({clipPath:[`circle(0 at ${x}px ${y}px)`,`circle(${R}px at ${x}px ${y}px)`]},{duration:850,easing:"cubic-bezier(.5,0,.2,1)",pseudoElement:"::view-transition-new(root)"})).catch(()=>{}))}
else{const d=$(".gar .duvar"),k=$(".gar .eski");k.style.background=getComputedStyle(d).background;k.style.transition="none";k.style.opacity=1;k.offsetWidth;k.style.transition="opacity .7s";sec();k.style.opacity=0}
b.scrollIntoView({block:"nearest",inline:"center"})}));

// Belirti seçimi
const S=$$(".bl button");function belirti(i){S.forEach((b,j)=>b.setAttribute("aria-pressed",j===i));$(".sup").replaceChildren(...V.b[i].p.map((p,n)=>{const b=document.createElement("b");b.textContent=V.p[p][0];return li([b,": "+V.p[p][1]],n)}));document.dispatchEvent(new CustomEvent("belirti",{detail:i}))}
S.forEach((b,i)=>b.addEventListener("click",()=>belirti(i)));belirti(0);

// Ses örnekleri
const s=new Audio,DL=$(".dalga"),D=$$(".dalga i");let ac=null;const dur=()=>{if(ac){ac.setAttribute("aria-pressed","false");ac=null}DL.classList.remove("cal");D.forEach(i=>i.className="")};s.addEventListener("ended",dur);s.addEventListener("timeupdate",()=>{if(ac)D.forEach((i,n)=>i.className=n/D.length<=s.currentTime/s.duration?"d":"")});
$$(".pl button").forEach(b=>b.addEventListener("click",()=>{const ayni=ac===b;s.pause();dur();if(ayni)return;s.src=b.dataset.ses;ac=b;b.setAttribute("aria-pressed","true");DL.classList.add("cal");s.play().catch(dur)}));

// Özellik grupları (sekme)
const O=$$(".ozs button"),G=$$(".grup");function grup(i,o){O.forEach((b,j)=>{b.setAttribute("aria-selected",j===i);b.tabIndex=j===i?0:-1});G.forEach((g,j)=>g.hidden=j!==i);if(o)O[i].focus()}
O.forEach((b,i)=>{b.addEventListener("click",()=>{grup(i);b.scrollIntoView({block:"nearest",inline:"center",behavior:az?"auto":"smooth"})});b.addEventListener("keydown",e=>{const y={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(y){e.preventDefault();grup((i+y+O.length)%O.length,1)}})});grup(0);
document.addEventListener("pointermove",e=>{const k=e.target.closest?.(".isikli");if(!k)return;const r=k.getBoundingClientRect();k.style.setProperty("--mx",(e.clientX-r.left)/r.width*100+"%");k.style.setProperty("--my",(e.clientY-r.top)/r.height*100+"%")},{passive:true});
const I=$(".ind");if(matchMedia("(hover:hover)").matches)I.addEventListener("pointermove",e=>{const r=I.getBoundingClientRect();I.classList.add("el");I.style.setProperty("--mx",(e.clientX-r.left)/r.width*100+"%");I.style.setProperty("--my",(e.clientY-r.top)/r.height*100+"%")},{passive:true});I.addEventListener("pointerleave",()=>{I.classList.remove("el");I.style.removeProperty("--mx");I.style.removeProperty("--my")});

// Kaydırmaya bağlı her şey tek karede hesaplanır
const st=$(".stage"),Y=$(".yatay"),yp=$(".yap"),ray=$(".ray"),K=$$(".kare"),N=$$(".nok i"),bas=$("header"),vit=$(".vit"),vb=$(".vit b"),vs=$(".vit span"),B=$$("[data-v]");let yol=0,son=scrollY,geri=0,bek=false,vites="";
function olc(){const p=genis.matches&&!az;Y.classList.toggle("pin",p);if(!p){ray.style.transform="";Y.style.height="";ray.style.paddingInline=""}else{const y=Math.max(0,(innerWidth-K[0].offsetWidth)/2);ray.style.paddingInline=y+"px";yol=ray.scrollWidth-innerWidth;Y.style.height=yol*1.15+innerHeight+"px"}ciz()}
function ciz(){bek=false;const y=scrollY,H=innerHeight;st.style.setProperty("--k",az?+(y>H/2):sin(y/(H*.85),0,1).toFixed(4));
if(Math.abs(y-son)>6){const asagi=y>son;bas.classList.toggle("sakli",asagi&&y>H*.6&&!$(".mn").open);geri=asagi?0:geri+son-y;son=y}
if(Y.classList.contains("pin")){const r=Y.getBoundingClientRect();if(r.top<H&&r.bottom>0){const t=sin(-r.top/(r.height-H),0,1);ray.style.transform=`translate3d(${-t*yol}px,0,0)`;for(const k of K){const q=k.getBoundingClientRect();k.style.setProperty("--p",sin((q.left+q.width/2-innerWidth/2)/innerWidth,-1,1).toFixed(3))}}}
let v=B[0];for(const b of B)if(b.getBoundingClientRect().top<H*.5)v=b;const no=geri>240?"R":String(B.indexOf(v)+1);vit.classList.toggle("gor",y>H*.7);vit.style.setProperty("--s",sin(y/(h.scrollHeight-H),0,1).toFixed(4));vs.textContent=no==="R"?"Geri":v.dataset.v;if(no!==vites){vites=no;vb.textContent=no;vb.classList.remove("at");vb.offsetWidth;vb.classList.add("at")}}
const iste=()=>{if(!bek){bek=true;requestAnimationFrame(ciz)}};addEventListener("scroll",iste,{passive:true});addEventListener("scrollend",()=>{geri=0;iste()});addEventListener("resize",olc);genis.addEventListener("change",olc);
yp.addEventListener("scroll",()=>{const i=Math.round(yp.scrollLeft/innerWidth);N.forEach((n,j)=>n.className=j===i?"d":"")},{passive:true});N[0].className="d";
$$(".mn a").forEach(a=>a.addEventListener("click",()=>{$(".mn").open=false}));
olc();document.fonts?.ready.then(olc)})();
