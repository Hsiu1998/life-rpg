import{store as p}from"../core/store.js";import{characterView as w,skillsView as $,recentAchievements as E,nextMilestone as S,milestoneProgress as P}from"../core/selectors.js";import{dailyCard as q,onLogTap as D,openRecent as M}from"./daily.js";import{saveMood as X}from"../core/actions/daily.js";import{todayKey as A}from"../core/dates.js";import{createDemoState as C}from"../data/demo.js";import{icon as n}from"../ui/icons.js";import{crest as F}from"../ui/components/crest.js";import{radar as T}from"../ui/components/radar.js";import{openSheet as b,closeSheet as V,expBurst as j,levelUp as K,countUp as h}from"../ui/components/overlay.js";import{esc as t,greeting as U,longDate as B,num as i,pct as f,relativeDay as G,unitValue as H}from"../ui/format.js";import{pageForSkill as c}from"../ui/shell.js";let y,o=null,r;function oe(e){r=e,e.addEventListener("click",g),k(p.get(),{type:"enter"}),y=p.subscribe(k)}function de(){y?.(),r?.removeEventListener("click",g)}function k(e,a){const s=w(e),l=$(e),d=o&&a.type!=="reset"?o:{level:s.level,progress:a.type==="enter"?0:s.progress,inLevel:a.type==="enter"?0:s.inLevel,total:s.total},v=o&&s.level>o.level;r.innerHTML=`
    ${I(e)}
    <div class="home-grid">
      ${N(s,d)}
      ${R(l)}
      ${q(e)}
      <div class="home-pair">
        ${W(S(e))}
        ${z(E(e,1)[0])}
      </div>
    </div>`;const u=r.querySelector(".expbar-fill"),x=v?0:d.level===s.level?d.progress:0;if(u.style.setProperty("--p",x),requestAnimationFrame(()=>requestAnimationFrame(()=>u.style.setProperty("--p",s.progress))),h(r.querySelector('[data-count="inLevel"]'),v?0:d.inLevel,s.inLevel),h(r.querySelector('[data-count="total"]'),d.total??s.total,s.total),a.type==="daily:save"&&a.exp>0){const m=r.querySelector(`.daily-row[data-kind="${a.kind}"] .daily-exp`);m&&j(m,a.exp,m.closest(".daily-row").dataset.skill)}v&&K(s.level,s.title),o={level:s.level,progress:s.progress,inLevel:s.inLevel,total:s.total}}function I(e){return`<header class="topbar">
    <div>
      <p class="topbar-greet">${U()}，${t(e.settings.profile.name)}</p>
      <p class="topbar-date">${B()}</p>
    </div>
    <div class="topbar-actions">
      ${e.isDemo?'<button class="pill" data-action="demo">示範資料</button>':""}
      <a class="icon-btn" href="#settings" aria-label="設定">${n("settings",20)}</a>
    </div>
  </header>`}function N(e,a){const s=e.weekDelta,l=s===null?"":`<small class="${s>=0?"up":"down"}">${s>=0?"▲":"▼"} ${f(Math.abs(s))} 比上週同期</small>`;return`<section class="hero" aria-label="角色">
    <div class="hero-main">
      ${F({level:e.level,progress:e.progress,initial:"Lv"})}
      <div class="hero-body">
        <p class="hero-title">${t(e.title)}</p>
        <h1 class="hero-name">${t(e.name)}</h1>
        <div class="expbar" role="progressbar" aria-label="升級進度" aria-valuemin="0" aria-valuemax="${e.need}" aria-valuenow="${e.inLevel}">
          <span class="expbar-fill"></span>
        </div>
        <p class="hero-exp"><span><b data-count="inLevel">${i(a.inLevel)}</b> / ${i(e.need)} EXP</span><span>再 ${i(e.remaining)} 升級</span></p>
      </div>
    </div>
    <dl class="hero-stats">
      <div><dt>本週獲得</dt><dd>+${i(e.thisWeek)}${l}</dd></div>
      <div><dt>本月獲得</dt><dd>+${i(e.thisMonth)}</dd></div>
      <div><dt>累積 EXP</dt><dd data-count="total">${i(a.total)}</dd></div>
    </dl>
  </section>`}function R(e){const a=e.map(s=>`<li><button class="skill-row" data-action="skill" data-skill="${s.id}" style="--c: var(--c-${s.id})">
      <span class="skill-icon">${n(s.id,18)}</span>
      <span class="skill-name">${s.name}<small>Lv ${s.lv.level}</small></span>
      <span class="meter" aria-hidden="true"><i style="width:${s.ability.score}%"></i></span>
      <span class="skill-score">${s.ability.score}${c(s.id)?n("chevron",14,"skill-go"):""}</span>
    </button></li>`).join("");return`<section class="card abilities" aria-labelledby="ab-h">
    <header class="card-head"><h2 id="ab-h">能力值</h2><span class="card-note">依你設定的目標計算</span></header>
    <div class="abilities-body">
      <div class="radar-wrap">${T(e.map(s=>({id:s.id,name:s.name,score:s.ability.score})))}</div>
      <ul class="skill-list">${a}</ul>
    </div>
  </section>`}function W(e){if(!e)return"";const a=P(e);return`<section class="card mini" style="--c: var(--c-${e.skill})" aria-labelledby="ms-h">
    <p class="mini-kicker">${n("flag",16)}<span id="ms-h">下一個里程碑</span></p>
    <p class="mini-title">${t(e.title)}</p>
    <p class="mini-desc">${t(e.desc)}</p>
    <span class="meter"><i style="width:${a*100}%"></i></span>
    <p class="mini-foot"><span>${H(e.current,e.unit)}</span><span>${f(a)}</span></p>
  </section>`}function z(e){return e?`<section class="card mini" style="--c: var(--c-${e.skill})" aria-labelledby="ac-h">
    <p class="mini-kicker">${n("codex",16)}<span id="ac-h">最近解鎖</span></p>
    <div class="badge" aria-hidden="true">${n(e.skill,22)}</div>
    <p class="mini-title">${t(e.name)}</p>
    <p class="mini-desc">${t(e.desc)}</p>
    <p class="mini-foot"><span>${G(e.unlockedAt)}解鎖</span></p>
  </section>`:""}function g(e){const a=e.target.closest("[data-action]");if(!a)return;const{action:s}=a.dataset;s==="log"?D(a.dataset.kind):s==="mood"?X({date:A(),mood:Number(a.dataset.v)}):s==="recent"?M():s==="skill"?c(a.dataset.skill)?location.hash=c(a.dataset.skill):L(a.dataset.skill):s==="demo"&&O()}J();function J(){document.addEventListener("keydown",e=>{(e.key==="Enter"||e.key===" ")&&e.target.matches?.(".radar-label")&&(e.preventDefault(),c(e.target.dataset.skill)?location.hash=c(e.target.dataset.skill):L(e.target.dataset.skill))})}function L(e){const a=$(p.get()).find(l=>l.id===e),s=a.ability.parts.map(l=>`<li><div class="part-head"><span>${t(l.label)}</span><span>${t(l.value)}</span></div>
      <span class="meter"><i style="width:${Math.min(100,Math.max(0,l.ratio*100))}%"></i></span></li>`).join("");b(`<div class="skill-sheet" style="--c: var(--c-${a.id})">
      <div class="skill-sheet-head">
        <span class="skill-icon is-lg">${n(a.id,26)}</span>
        <div><h2>${a.name}<span>${a.en}</span></h2><p>Lv ${a.lv.level}・技能 EXP ${i(a.exp)}</p></div>
      </div>
      <div class="expbar is-skill"><span class="expbar-fill" style="--p:${a.lv.progress}"></span></div>
      <p class="sheet-sub">再 ${i(a.lv.remaining)} EXP 升到 Lv ${a.lv.level+1}</p>
      <div class="ability-block">
        <div class="ability-score"><b>${a.ability.score}</b><span>能力值</span></div>
        <ul class="part-list">${s}</ul>
      </div>
      <p class="sheet-note">EXP 代表累積的努力，永久保留；能力值代表目前離目標多近，會隨狀態變化。</p>
    </div>`,`${a.name}技能`)}function O(){b(`<div class="demo-sheet">
      <h2>目前使用示範資料</h2>
      <p>這些數字是為了展示介面而產生的，只存在這個瀏覽器中。請不要在原型中輸入真實的資產或健康資料，正式版會改用你自己的 Google Sheets 儲存。</p>
      <button class="btn btn-gold" data-reset>重置示範資料</button>
    </div>`,"示範資料說明"),document.querySelector("[data-reset]").addEventListener("click",()=>{o=null,p.reset(C),V()})}export{de as destroy,oe as render};
