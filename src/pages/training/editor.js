import{store as b,uid as q}from"../../core/store.js";import{saveWorkout as j,deleteWorkout as L}from"../../core/actions/daily.js";import{saveCustomExercise as N}from"../../core/actions/daily.js";import{exerciseMap as h,lastSets as g,newPRs as C,frequentExercises as I,sessionSets as M,sessionVolume as T}from"../../core/training.js";import{MUSCLES as f,REGIONS as v,EQUIPMENT as x}from"../../data/exercises.js";import{todayKey as y}from"../../core/dates.js";import{openSheet as F,closeSheet as O,achievementUnlock as R,toast as w}from"../../ui/components/overlay.js";import{openForm as U}from"../../ui/components/form.js";import{icon as $}from"../../ui/icons.js";import{esc as k,num as H,kg as S}from"../../ui/format.js";let e=null;function ee(i){const s=i?b.get().workouts.find(n=>n.id===i):null;e=s?structuredClone({id:s.id,date:s.date,minutes:s.minutes??60,exercises:s.exercises??[]}):{date:y(),minutes:60,exercises:[]},location.hash="training-log"}function te(i){e??(e={date:y(),minutes:60,exercises:[]});const s=()=>{const l=b.get(),a=h(l);i.innerHTML=`
      <header class="w-head">
        <a class="icon-btn" href="#training" aria-label="返回訓練">${$("chevron",20,"is-back")}</a>
        <div class="w-head-title"><h1>${e.id?"修改重訓":"記錄重訓"}</h1><p data-total></p></div>
      </header>
      <div class="w-body t-editor">
        <div class="t-meta">
          <label class="field"><span class="field-label">日期</span><span class="field-box"><input type="date" name="date" value="${e.date}"></span></label>
          <label class="field"><span class="field-label">時間</span><span class="field-box"><input name="minutes" inputmode="numeric" value="${e.minutes??""}"><em>分鐘</em></span></label>
        </div>
        ${e.exercises.map((c,r)=>P(l,a,c,r)).join("")||'<p class="w-hint t-empty">先新增今天做的第一個動作。會自動帶入你上次這個動作的重量和次數。</p>'}
        <button class="btn btn-ghost t-add" data-act="pick">${$("strength",18)}新增動作</button>
        ${e.id?'<button class="btn-text is-muted t-del" data-act="delete">刪除這次訓練</button>':""}
      </div>
      <div class="t-savebar"><button class="btn btn-gold" data-act="save">完成訓練</button></div>`,E(i)},n=l=>{const a=l.target;if(a.name==="date")e.date=a.value;else if(a.name==="minutes")e.minutes=Number(a.value)||0;else if(a.dataset.set){const[c,r,u]=a.dataset.set.split("-").map((d,p)=>p<2?Number(d):d);e.exercises[c].sets[r][u]=a.value===""?"":Number(a.value),E(i)}},t=l=>{const a=l.target.closest("[data-act]");if(!a)return;const c=Number(a.dataset.i);switch(a.dataset.act){case"pick":return D(r=>{W(r),s()});case"add-set":{const r=e.exercises[c].sets;return r.push({...r.at(-1)??{w:"",r:""}}),s()}case"del-set":return e.exercises[c].sets.splice(Number(a.dataset.k),1),s();case"del-ex":return e.exercises.splice(c,1),s();case"up":return c>0&&([e.exercises[c-1],e.exercises[c]]=[e.exercises[c],e.exercises[c-1]]),s();case"save":return A();case"delete":if(!a.dataset.armed){a.dataset.armed="1",a.textContent="再按一次確認刪除";return}L(e.id),e=null,location.hash="training";return;default:}};return s(),i.addEventListener("input",n),i.addEventListener("click",t),()=>{i.removeEventListener("input",n),i.removeEventListener("click",t)}}function P(i,s,n,t){const l=s.get(n.exId)??{name:n.exId,primary:[],secondary:[],unit:"reps"},a=g(i,n.exId,e.date,e.id),c=l.unit==="sec"?"秒":"次";return`<section class="card t-ex" style="--c: var(--c-strength)">
    <header class="t-ex-head">
      <div><h2>${k(l.name)}</h2>
        <p class="t-muscles">${l.primary.map(r=>`<span class="is-main">${f[r]}</span>`).join("")}${l.secondary.map(r=>`<span>${f[r]}</span>`).join("")}</p></div>
      <div class="t-ex-actions">
        ${t>0?`<button class="icon-btn" data-act="up" data-i="${t}" aria-label="往上移">${$("chevron",16,"is-up")}</button>`:""}
        <button class="icon-btn" data-act="del-ex" data-i="${t}" aria-label="移除這個動作">${$("close",16)}</button>
      </div>
    </header>
    ${l.perSide?`<p class="t-last">${l.equipment==="dumbbell"?"填一個啞鈴的重量":"填一側的配重"}，訓練量會自動 ×2</p>`:""}
    ${a?`<p class="t-last">上次（${a.date.slice(5).replace("-","/")}）：${a.sets.map(r=>`${r.w?`${S(r.w)}kg×`:""}${r.r}`).join("、")}</p>`:""}
    <div class="t-sets">
      <div class="t-set is-head"><span>組</span><span>${l.perSide?"每邊 kg":"重量 kg"}</span><span>${c}</span><span></span></div>
      ${n.sets.map((r,u)=>`<div class="t-set">
        <span class="t-n">${u+1}</span>
        <input data-set="${t}-${u}-w" inputmode="decimal" value="${r.w??""}" placeholder="0" aria-label="第 ${u+1} 組重量">
        <input data-set="${t}-${u}-r" inputmode="numeric" value="${r.r??""}" placeholder="0" aria-label="第 ${u+1} 組${c}數">
        <button class="icon-btn t-x" data-act="del-set" data-i="${t}" data-k="${u}" aria-label="刪除第 ${u+1} 組">${$("close",14)}</button>
      </div>`).join("")}
    </div>
    <button class="btn-text" data-act="add-set" data-i="${t}">＋ 新增一組</button>
  </section>`}function W(i){const s=g(b.get(),i,e.date,e.id);e.exercises.push({exId:i,sets:s?s.sets:[{w:"",r:""},{w:"",r:""},{w:"",r:""}]})}function E(i){const s=i.querySelector("[data-total]");s&&(s.textContent=`${e.exercises.length} 個動作・${M(e)} 組・${H(T(e,h(b.get())))} kg`)}function A(){const i=e.exercises.map(t=>({exId:t.exId,sets:t.sets.filter(l=>Number(l.r)>0).map(l=>({w:Number(l.w)||0,r:Number(l.r)}))})).filter(t=>t.sets.length);if(!i.length){w("至少要有一組填了次數");return}const s={id:e.id??q("wo"),date:e.date,type:"gym",minutes:e.minutes||0,exercises:i},n=C(b.get(),s);j(s),e=null,location.hash="training",n.length?R(n.map(t=>({name:"新紀錄！",desc:`${t.name} ${S(t.w)} kg × ${t.r}（推估 1RM ${t.e1rm.toFixed(1)} kg）`,skill:"strength"})),$("strength",34)):w("已儲存這次訓練")}function D(i){const s=b.get(),n=h(s),t=I(s).filter(d=>n.has(d));let l="all",a="";F(`<div class="picker">
    <h2>新增動作</h2>
    <span class="field-box"><input type="search" placeholder="搜尋動作，例如：臥推" data-q autocomplete="off"></span>
    <div class="chips picker-regions">
      <button class="chip is-on" data-region="all">全部</button>
      ${v.map(d=>`<button class="chip" data-region="${d.id}">${d.name}</button>`).join("")}
    </div>
    <ul class="rows picker-list"></ul>
    <button class="btn-text" data-custom>找不到？新增自訂動作</button>
  </div>`,"新增動作");const c=document.querySelector(".sheet .picker"),r=c.querySelector(".picker-list"),u=()=>{const d=v.find(o=>o.id===l);let p=[...n.values()].filter(o=>(!d||o.primary.some(m=>d.muscles.includes(m)))&&(!a||o.name.includes(a)));l==="all"&&!a&&(p=[...t.map(o=>n.get(o)),...p.filter(o=>!t.includes(o.id))]),r.innerHTML=p.map(o=>`<li><button class="row" data-ex="${o.id}">
      <span class="row-main">${k(o.name)}<small>${o.primary.map(m=>f[m]).join("、")}${o.secondary.length?`・輔助 ${o.secondary.map(m=>f[m]).join("、")}`:""}</small></span>
      <span class="row-val"><small>${t.includes(o.id)&&l==="all"&&!a?"常用":x[o.equipment]??""}</small></span>
    </button></li>`).join("")||'<li class="rows-empty">沒有符合的動作</li>'};u(),c.querySelector("[data-q]").addEventListener("input",d=>{a=d.target.value.trim(),u()}),c.addEventListener("click",d=>{const p=d.target.closest("[data-region]");if(p){l=p.dataset.region,c.querySelectorAll("[data-region]").forEach(m=>m.classList.toggle("is-on",m===p)),u();return}const o=d.target.closest("[data-ex]");if(o){O(),i(o.dataset.ex);return}d.target.closest("[data-custom]")&&G(i)})}function G(i){const s=Object.entries(f).map(([n,t])=>({value:n,label:t}));U({title:"新增自訂動作",fields:[{name:"name",label:"動作名稱",required:!0},{name:"primary",label:"主要肌群",type:"select",options:s},{name:"secondary",label:"次要肌群（可不選）",type:"select",options:[{value:"",label:"無"},...s]},{name:"equipment",label:"器材",type:"select",options:Object.entries(x).map(([n,t])=>({value:n,label:t}))},{name:"perSide",label:"重量怎麼填",type:"select",options:[{value:"no",label:"總重量"},{value:"yes",label:"每邊重量（單手、單腳）"}]}],onSubmit:n=>{const t=`custom_${Date.now().toString(36)}`;N({id:t,name:n.name,primary:[n.primary],secondary:n.secondary?[n.secondary]:[],equipment:n.equipment,unit:"reps",perSide:n.perSide==="yes"}),setTimeout(()=>i(t),0)}})}export{te as renderEditor,ee as startEdit};
