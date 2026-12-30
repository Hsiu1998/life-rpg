import{store as $}from"../../core/store.js";import{skillsView as P}from"../../core/selectors.js";import{RANGES as m,inRange as W,muscleSets as D,regionSets as T,weakMuscles as K,personalRecords as N,sessionSets as x,sessionVolume as S,exerciseMap as U,sessions as V}from"../../core/training.js";import{MUSCLES as X,EXERCISES as A}from"../../data/exercises.js";import{WORKOUT_TYPES as G,workoutLabel as H}from"../../core/daily.js";import{startOfWeek as Y,toKey as g}from"../../core/dates.js";import{icon as p}from"../../ui/icons.js";import{esc as h,num as b,kg as _}from"../../ui/format.js";import{renderEditor as q,startEdit as E}from"./editor.js";import{openLog as j}from"../daily.js";let i="month",v,u;function os(e,{sub:t}){if(t==="log"){u=q(e);return}const o=()=>z(e,$.get());o(),v=$.subscribe(o);const r=n=>{const l=n.target.closest("[data-range],[data-edit],[data-act],[data-sport]");l&&(l.dataset.range?(i=l.dataset.range,o()):l.dataset.edit?E(l.dataset.edit):l.dataset.act==="new"?E(null):l.dataset.act==="sport"?j("workout",null,l.dataset.type):l.dataset.sport&&j("workout",$.get().workouts.find(d=>d.id===l.dataset.sport)))};e.addEventListener("click",r),u=()=>e.removeEventListener("click",r)}function rs(){v?.(),v=null,u?.(),u=null}function z(e,t){const o=P(t).find(s=>s.id==="strength"),r=U(t),n=W(t,i),l=t.workouts.filter(s=>s.date>=g(m[i].from(new Date))),d=D(t,n),M=T(d),L=Math.max(1,...Object.values(d)),w=K(t),R=N(t).slice(0,8),k=t.settings.goals,F=g(Y(new Date)),O=t.workouts.filter(s=>s.date>=F),y=s=>O.filter(a=>a.type===s).length,C=g(new Date),c=V(t).find(s=>s.date===C),I=[...t.workouts].sort((s,a)=>a.date.localeCompare(s.date)||String(a.id).localeCompare(String(s.id))).slice(0,10);e.innerHTML=`
    <header class="w-head">
      <div class="w-head-title"><h1>訓練<span style="color:var(--c-strength)">Strength</span></h1><p>Lv ${o.lv.level}・技能 EXP ${b(o.exp)}</p></div>
      <span class="skill-icon is-lg" style="--c: var(--c-strength)">${p("strength",24)}</span>
    </header>
    <div class="w-body">
      <section class="card t-start" style="--c: var(--c-strength)">
        <div>
          <h2>${c?"今天已經練過了":"今天要練什麼？"}</h2>
          <p>本週重訓 <b>${y("gym")}</b> / ${k.gymPerWeek} 次・羽球 <b>${y("badminton")}</b> / ${k.badmintonPerWeek} 次</p>
        </div>
      </section>
      <div class="t-kinds">
        <button class="t-kind is-main" ${c?`data-edit="${c.id}"`:'data-act="new"'}>${p("strength",22)}<b>重訓</b><small>${c?"繼續今天的訓練":"動作與組數"}</small></button>
        <button class="t-kind" data-act="sport" data-type="badminton">${p("exploration",22)}<b>羽球</b><small>記錄時間</small></button>
        <button class="t-kind" data-act="sport" data-type="other">${p("growth",22)}<b>其他運動</b><small>自己填名稱</small></button>
      </div>

      <div class="seg is-small" role="tablist" aria-label="期間">
        ${Object.entries(m).map(([s,a])=>`<button role="tab" class="seg-item${s===i?" is-on":""}" aria-selected="${s===i}" data-range="${s}">${a.label}</button>`).join("")}
      </div>

      <dl class="w-stats t-stats">
        <div><dt>重訓</dt><dd>${n.length} 次</dd></div>
        <div><dt>總組數</dt><dd>${b(n.reduce((s,a)=>s+x(a),0))}</dd></div>
        <div><dt>訓練量</dt><dd>${(n.reduce((s,a)=>s+S(a,r),0)/1e3).toFixed(1)} 噸</dd></div>
        <div><dt>其他運動</dt><dd>${l.filter(s=>s.type!=="gym").length} 次</dd></div>
      </dl>

      <section class="card" style="--c: var(--c-strength)">
        <header class="card-head"><h2>肌群分布</h2><span class="card-note">${m[i].label}・組數（次要肌群算半組）</span></header>
        ${n.length?`<div class="mmap">${M.map(s=>`
          <div class="mmap-region">
            <p class="mmap-title"><b>${s.name}</b><span>${f(s.sets)} 組</span></p>
            <ul>${s.muscles.map(a=>`<li style="--a:${(d[a]/L).toFixed(3)}">
              <span>${X[a]}</span><b>${f(d[a])}</b></li>`).join("")}</ul>
          </div>`).join("")}</div>`:`<p class="w-hint">${m[i].label}還沒有重訓紀錄。記錄動作後，這裡會顯示每個部位練了幾組。</p>`}
      </section>

      ${w.length?`<section class="card" style="--c: var(--c-vitality)">
        <header class="card-head"><h2>需要加強</h2><span class="card-note">依今年組數與近 14 天</span></header>
        <ul class="rows">${w.map(s=>`<li class="row is-static">
          <span class="row-main">${s.name}<small>${s.idle?"近 14 天沒有練到":`今年 ${f(s.sets)} 組，約為平均部位的 ${Math.round(s.ratio*100)}%`}・可以試試 ${B(s.muscle)}</small></span>
        </li>`).join("")}</ul>
      </section>`:""}

      <section class="card" style="--c: var(--c-strength)">
        <header class="card-head"><h2>個人紀錄</h2><span class="card-note">推估 1RM = 重量 ×（1 + 次數 ÷ 30）</span></header>
        <ul class="rows">${R.map(s=>`<li class="row is-static">
          <span class="row-main">${h(s.name)}<small>${s.date}</small></span>
          <span class="row-val">${_(s.w)} kg × ${s.r}<small>推估 1RM ${s.e1rm.toFixed(1)} kg</small></span>
        </li>`).join("")||'<li class="rows-empty">記錄重量與次數後，會自動找出每個動作的最佳紀錄。</li>'}</ul>
      </section>

      <section class="card">
        <header class="card-head"><h2>最近的訓練</h2><span class="card-note">點選可修改</span></header>
        <ul class="rows">${I.map(s=>s.type==="gym"?`<li><button class="row" data-edit="${s.id}">
          <span class="row-main">${s.date}・重訓<small>${h((s.exercises??[]).map(a=>r.get(a.exId)?.name??a.exId).join("、")||"未記錄動作")}</small></span>
          <span class="row-val">${x(s)} 組<small>${(S(s,r)/1e3).toFixed(1)} 噸</small></span>
        </button></li>`:`<li><button class="row" data-sport="${s.id}">
          <span class="row-main">${s.date}・${h(H(s))}<small>${s.minutes||0} 分鐘</small></span>
          <span class="row-val"><small>點選修改</small></span>
        </button></li>`).join("")||'<li class="rows-empty">還沒有訓練紀錄</li>'}</ul>
      </section>
    </div>`}const f=e=>Number.isInteger(e)?b(e):e.toFixed(1);function B(e){return A.filter(t=>t.primary.includes(e)).slice(0,2).map(t=>t.name).join("、")||"相關動作"}export{G as WORKOUT_TYPES,rs as destroy,os as render};
