import{store as $}from"../../core/store.js";import{skillsView as W}from"../../core/selectors.js";import{RANGES as m,inRange as D,muscleSets as T,regionSets as K,weakMuscles as N,personalRecords as U,sessionSets as k,sessionVolume as x,exerciseMap as V,sessions as X}from"../../core/training.js";import{MUSCLES as A,EXERCISES as G}from"../../data/exercises.js";import{WORKOUT_TYPES as S}from"../../core/daily.js";import{startOfWeek as H,toKey as g}from"../../core/dates.js";import{icon as p}from"../../ui/icons.js";import{esc as E,num as h,kg as Y}from"../../ui/format.js";import{renderEditor as _,startEdit as j}from"./editor.js";import{openLog as M}from"../daily.js";let i="month",b,u;function is(e,{sub:t}){if(t==="log"){u=_(e);return}const o=()=>q(e,$.get());o(),b=$.subscribe(o);const r=n=>{const l=n.target.closest("[data-range],[data-edit],[data-act],[data-sport]");l&&(l.dataset.range?(i=l.dataset.range,o()):l.dataset.edit?j(l.dataset.edit):l.dataset.act==="new"?j(null):l.dataset.act==="sport"?M("workout",null,l.dataset.type):l.dataset.sport&&M("workout",$.get().workouts.find(d=>d.id===l.dataset.sport)))};e.addEventListener("click",r),u=()=>e.removeEventListener("click",r)}function os(){b?.(),b=null,u?.(),u=null}function q(e,t){const o=W(t).find(s=>s.id==="strength"),r=V(t),n=D(t,i),l=t.workouts.filter(s=>s.date>=g(m[i].from(new Date))),d=T(t,n),R=K(d),F=Math.max(1,...Object.values(d)),f=N(t),L=U(t).slice(0,8),w=t.settings.goals,O=g(H(new Date)),C=t.workouts.filter(s=>s.date>=O),y=s=>C.filter(a=>a.type===s).length,I=g(new Date),c=X(t).find(s=>s.date===I),P=[...t.workouts].sort((s,a)=>a.date.localeCompare(s.date)||String(a.id).localeCompare(String(s.id))).slice(0,10);e.innerHTML=`
    <header class="w-head">
      <div class="w-head-title"><h1>訓練<span style="color:var(--c-strength)">Strength</span></h1><p>Lv ${o.lv.level}・技能 EXP ${h(o.exp)}</p></div>
      <span class="skill-icon is-lg" style="--c: var(--c-strength)">${p("strength",24)}</span>
    </header>
    <div class="w-body">
      <section class="card t-start" style="--c: var(--c-strength)">
        <div>
          <h2>${c?"今天已經練過了":"今天要練什麼？"}</h2>
          <p>本週重訓 <b>${y("gym")}</b> / ${w.gymPerWeek} 次・羽球 <b>${y("badminton")}</b> / ${w.badmintonPerWeek} 次</p>
        </div>
      </section>
      <div class="t-kinds">
        <button class="t-kind is-main" ${c?`data-edit="${c.id}"`:'data-act="new"'}>${p("strength",22)}<b>重訓</b><small>${c?"繼續今天的訓練":"動作與組數"}</small></button>
        <button class="t-kind" data-act="sport" data-type="badminton">${p("exploration",22)}<b>羽球</b><small>記錄時間</small></button>
        <button class="t-kind" data-act="sport" data-type="other">${p("growth",22)}<b>其他運動</b><small>跑步、游泳等</small></button>
      </div>

      <div class="seg is-small" role="tablist" aria-label="期間">
        ${Object.entries(m).map(([s,a])=>`<button role="tab" class="seg-item${s===i?" is-on":""}" aria-selected="${s===i}" data-range="${s}">${a.label}</button>`).join("")}
      </div>

      <dl class="w-stats t-stats">
        <div><dt>重訓</dt><dd>${n.length} 次</dd></div>
        <div><dt>總組數</dt><dd>${h(n.reduce((s,a)=>s+k(a),0))}</dd></div>
        <div><dt>訓練量</dt><dd>${(n.reduce((s,a)=>s+x(a,r),0)/1e3).toFixed(1)} 噸</dd></div>
        <div><dt>其他運動</dt><dd>${l.filter(s=>s.type!=="gym").length} 次</dd></div>
      </dl>

      <section class="card" style="--c: var(--c-strength)">
        <header class="card-head"><h2>肌群分布</h2><span class="card-note">${m[i].label}・組數（次要肌群算半組）</span></header>
        ${n.length?`<div class="mmap">${R.map(s=>`
          <div class="mmap-region">
            <p class="mmap-title"><b>${s.name}</b><span>${v(s.sets)} 組</span></p>
            <ul>${s.muscles.map(a=>`<li style="--a:${(d[a]/F).toFixed(3)}">
              <span>${A[a]}</span><b>${v(d[a])}</b></li>`).join("")}</ul>
          </div>`).join("")}</div>`:`<p class="w-hint">${m[i].label}還沒有重訓紀錄。記錄動作後，這裡會顯示每個部位練了幾組。</p>`}
      </section>

      ${f.length?`<section class="card" style="--c: var(--c-vitality)">
        <header class="card-head"><h2>需要加強</h2><span class="card-note">依今年組數與近 14 天</span></header>
        <ul class="rows">${f.map(s=>`<li class="row is-static">
          <span class="row-main">${s.name}<small>${s.idle?"近 14 天沒有練到":`今年 ${v(s.sets)} 組，約為平均部位的 ${Math.round(s.ratio*100)}%`}・可以試試 ${z(s.muscle)}</small></span>
        </li>`).join("")}</ul>
      </section>`:""}

      <section class="card" style="--c: var(--c-strength)">
        <header class="card-head"><h2>個人紀錄</h2><span class="card-note">推估 1RM = 重量 ×（1 + 次數 ÷ 30）</span></header>
        <ul class="rows">${L.map(s=>`<li class="row is-static">
          <span class="row-main">${E(s.name)}<small>${s.date}</small></span>
          <span class="row-val">${Y(s.w)} kg × ${s.r}<small>推估 1RM ${s.e1rm.toFixed(1)} kg</small></span>
        </li>`).join("")||'<li class="rows-empty">記錄重量與次數後，會自動找出每個動作的最佳紀錄。</li>'}</ul>
      </section>

      <section class="card">
        <header class="card-head"><h2>最近的訓練</h2><span class="card-note">點選可修改</span></header>
        <ul class="rows">${P.map(s=>s.type==="gym"?`<li><button class="row" data-edit="${s.id}">
          <span class="row-main">${s.date}・重訓<small>${E((s.exercises??[]).map(a=>r.get(a.exId)?.name??a.exId).join("、")||"未記錄動作")}</small></span>
          <span class="row-val">${k(s)} 組<small>${(x(s,r)/1e3).toFixed(1)} 噸</small></span>
        </button></li>`:`<li><button class="row" data-sport="${s.id}">
          <span class="row-main">${s.date}・${S[s.type]}<small>${s.minutes||0} 分鐘</small></span>
          <span class="row-val"><small>點選修改</small></span>
        </button></li>`).join("")||'<li class="rows-empty">還沒有訓練紀錄</li>'}</ul>
      </section>
    </div>`}const v=e=>Number.isInteger(e)?h(e):e.toFixed(1);function z(e){return G.filter(t=>t.primary.includes(e)).slice(0,2).map(t=>t.name).join("、")||"相關動作"}export{S as WORKOUT_TYPES,os as destroy,is as render};
