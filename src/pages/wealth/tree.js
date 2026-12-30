import{wealthNodes as f}from"../../core/wealthGoals.js";import{openSheet as b}from"../../ui/components/overlay.js";import{icon as n}from"../../ui/icons.js";import{esc as l,num as x,pct as r,twd as p}from"../../ui/format.js";import{goalsForm as k}from"./forms.js";const $="50,3 93,27 93,73 50,97 7,73 7,27";function X(e,s){const{netWorth:o,discipline:a}=f(s),i=s.settings.expRules,g=o.findIndex(t=>!t.met);e.innerHTML=`
    <section class="card tree-intro">
      <div>
        <h2>經驗值只獎勵你能控制的事</h2>
        <p>每月財務檢視 +${i.monthlyFinanceReview}、當月投入達標 +${i.monthlySavingGoal}、年度投入達標 +${i.annualInvestGoal}、信貸還清 +${i.debtFree}、ETF 目標 +${i.etfGoal}。淨資產會受市場影響，只頒發徽章，不加減 EXP。</p>
      </div>
      <button class="btn btn-ghost" data-act="goals">調整目標</button>
    </section>

    <section class="tree" aria-label="淨資產主線">
      <h2 class="tree-title">淨資產主線</h2>
      <ol class="tree-spine">
        ${o.map((t,d)=>m(t,d===g?"is-current":t.unlockedAt||t.met?"is-done":"is-locked")).join("")}
      </ol>
    </section>

    <section class="tree" aria-label="財務紀律">
      <h2 class="tree-title">財務紀律</h2>
      <ul class="tree-branch">
        ${a.map(t=>m(t,t.unlockedAt||t.met?"is-done":"is-current",!0)).join("")}
      </ul>
    </section>`;const v=[...o,...a],c=t=>{if(t.target.closest('[data-act="goals"]'))return k(s);const d=t.target.closest("[data-node]");d&&w(v.find(h=>h.id===d.dataset.node))};return e.addEventListener("click",c),()=>e.removeEventListener("click",c)}function m(e,s,o=!1){const a=s==="is-done";return`<li class="tnode ${s}${o?" is-compact":""}">
    <button class="tnode-btn" data-node="${l(e.id)}" aria-label="${l(e.name)}，${a?"已解鎖":`進度 ${r(e.progress)}`}">
      <span class="tbadge">
        <svg viewBox="0 0 100 100" aria-hidden="true"><polygon points="${$}"/></svg>
        <span class="tbadge-icon">${a?n("wealth",22):s==="is-locked"?n("lock",18):n("flag",20)}</span>
      </span>
      <span class="tnode-text">
        <span class="tnode-name">${l(e.name)}${e.exp?`<em>+${e.exp} EXP</em>`:""}</span>
        <small>${l(e.desc)}</small>
        ${a?`<small class="is-gold">${e.unlockedAt?`${e.unlockedAt} 解鎖`:"已達成"}</small>`:`<span class="meter"><i style="width:${e.progress*100}%"></i></span><small>${u(e)}・${r(e.progress)}</small>`}
      </span>
    </button>
  </li>`}function u(e){return e.unit==="shares"?`${+e.current.toFixed(1)} / ${x(e.target)} 張`:e.detail?e.detail:`${p(e.current)} / ${p(e.target)}`}function w(e){const s=!!(e.unlockedAt||e.met);b(`<div class="tdetail ${s?"is-done":""}">
    <span class="tbadge is-lg"><svg viewBox="0 0 100 100" aria-hidden="true"><polygon points="${$}"/></svg><span class="tbadge-icon">${n(s?"wealth":"flag",30)}</span></span>
    <h2>${l(e.name)}</h2>
    <p>${l(e.desc)}</p>
    <div class="expbar is-skill" style="--c: var(--c-wealth)"><span class="expbar-fill" style="--p:${e.progress}"></span></div>
    <p class="sheet-sub">${u(e)}・${r(e.progress)}</p>
    <dl class="tdetail-meta">
      <div><dt>獎勵</dt><dd>${e.exp?`+${e.exp} EXP 與徽章`:"徽章（不給 EXP）"}</dd></div>
      <div><dt>狀態</dt><dd>${e.unlockedAt?`${e.unlockedAt} 解鎖`:s?"已達成":"尚未解鎖"}</dd></div>
      ${e.repeat?"<div><dt>週期</dt><dd>每年重新挑戰</dd></div>":""}
    </dl>
  </div>`,e.name)}export{X as render};
