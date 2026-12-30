import{icon as p}from"../icons.js";let a,d;function f(n,e=""){l(!0),d=document.activeElement,a=document.createElement("div"),a.className="sheet-layer",a.innerHTML=`<div class="sheet-scrim" data-close></div>
    <section class="sheet" role="dialog" aria-modal="true" aria-label="${e}">
      <div class="sheet-grip" aria-hidden="true"></div>
      <button class="icon-btn sheet-close" data-close aria-label="關閉">${p("close",20)}</button>
      ${n}
    </section>`,a.addEventListener("click",t=>{t.target.closest("[data-close]")&&l()}),a.addEventListener("keydown",t=>{t.key==="Escape"&&l()}),document.body.append(a),requestAnimationFrame(()=>{a.classList.add("is-open"),a.querySelector(".sheet-close").focus()})}function l(n=!1){if(!a)return;const e=a;if(a=null,n){e.remove();return}e.classList.remove("is-open"),e.addEventListener("transitionend",()=>e.remove(),{once:!0}),setTimeout(()=>e.remove(),400),d?.focus?.()}function h(n,e,t){const o=n.getBoundingClientRect(),s=document.createElement("div");s.className="exp-burst",s.style.cssText=`left:${o.left+o.width/2}px;top:${o.top}px;--c:var(--c-${t})`,s.textContent=`+${e} EXP`,document.body.append(s),s.addEventListener("animationend",()=>s.remove(),{once:!0})}function x(n,e){const t=document.createElement("div");t.className="levelup",t.setAttribute("role","status"),t.innerHTML=`<div class="levelup-card">
    <div class="levelup-rays" aria-hidden="true"></div>
    <p class="levelup-kicker">等級提升</p>
    <p class="levelup-num"><span>Lv</span>${n}</p>
    <p class="levelup-title">${e}</p>
  </div>`;const o=()=>{t.classList.add("is-out"),setTimeout(()=>t.remove(),300)};t.addEventListener("click",o),document.body.append(t),setTimeout(o,2600)}function b(n,e){const t=[...n],o=()=>{const s=t.shift();if(!s)return;const c=document.createElement("div");c.className="levelup is-achievement",c.setAttribute("role","status"),c.innerHTML=`<div class="levelup-card">
      <div class="levelup-rays" aria-hidden="true"></div>
      <div class="unlock-badge" style="--c: var(--c-${s.skill??"wealth"})">${e}</div>
      <p class="levelup-kicker">成就解鎖</p>
      <p class="unlock-name">${s.name}</p>
      <p class="levelup-title">${s.desc}${s.exp?`・+${s.exp} EXP`:""}</p>
    </div>`;const i=()=>{c.isConnected&&(c.classList.add("is-out"),setTimeout(()=>{c.remove(),o()},300))};c.addEventListener("click",i),document.body.append(c),setTimeout(i,2800)};o()}function E(n){document.querySelector(".toast")?.remove();const e=document.createElement("div");e.className="toast",e.setAttribute("role","status"),e.textContent=n,document.body.append(e),setTimeout(()=>{e.classList.add("is-out"),setTimeout(()=>e.remove(),300)},2e3)}function L(n,e,t,o=700){const s=new Intl.NumberFormat("zh-TW");if(e===t||matchMedia("(prefers-reduced-motion: reduce)").matches){n.textContent=s.format(t);return}const c=performance.now(),i=u=>{const r=Math.min(1,(u-c)/o),m=1-Math.pow(1-r,3);n.textContent=s.format(Math.round(e+(t-e)*m)),r<1&&requestAnimationFrame(i)};requestAnimationFrame(i)}export{b as achievementUnlock,l as closeSheet,L as countUp,h as expBurst,x as levelUp,f as openSheet,E as toast};
