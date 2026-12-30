import{store as g}from"../core/store.js";import{dayLog as b,weightAvg7 as q,recentDays as L,WORKOUT_TYPES as j,tracksSleep as D,workoutLabel as $,otherSportNames as E}from"../core/daily.js";import*as d from"../core/actions/daily.js";import{todayKey as k}from"../core/dates.js";import{openForm as h}from"../ui/components/form.js";import{openSheet as w,closeSheet as f}from"../ui/components/overlay.js";import{icon as y}from"../ui/icons.js";import{esc as p,relativeDay as K}from"../ui/format.js";const u={weight:{name:"體重",icon:"strength",skill:"strength"},workout:{name:"運動",icon:"growth",skill:"strength"},sleep:{name:"睡眠",icon:"moon",skill:"vitality"},learning:{name:"學習",icon:"intelligence",skill:"intelligence"}};function B(l){const a=k(),e=b(l,a),t=l.settings.expRules,s=l.settings.goals,r=q(l,a),o=(n,v)=>n.reduce((x,S)=>x+(Number(v(S))||0),0),i=[{kind:"weight",done:!!e.weight,value:e.weight?`${e.weight.weightKg.toFixed(1)} kg`:"",sub:r?`7 日平均 ${r.toFixed(1)} kg`:"每天早上量一次",exp:t.weighIn},{kind:"workout",done:e.workouts.length>0,value:e.workouts.map(n=>n.type==="gym"&&n.exercises?.length?`重訓 ${n.exercises.length} 個動作`:`${$(n)} ${n.minutes||""}${n.minutes?" 分":""}`).join("、"),sub:e.workouts.length?"可以再新增一筆":"休息日不記也沒關係",exp:e.workouts[0]?.type==="badminton"?t.badminton:t.gym},{kind:"sleep",done:!!e.sleep,value:e.sleep?`${e.sleep.hours} 小時`:"",sub:e.sleep?e.sleep.hours>=s.sleepHours?"達到睡眠目標":`目標 ${s.sleepHours} 小時`:`昨晚睡多久？目標 ${s.sleepHours} 小時`,exp:t.sleepGoal,miss:e.sleep&&e.sleep.hours<s.sleepHours},{kind:"learning",done:e.learning.length>0,value:e.learning.length?`${o(e.learning,n=>n.hours)} 小時`:"",sub:e.learning.length?p(e.learning.map(n=>n.topic).filter(Boolean).join("、")||"已記錄"):"AI 工具、閱讀、新技能",exp:t.learnSession}].filter(n=>n.kind!=="sleep"||D(l)),c=i.filter(n=>n.done).length;return`<section class="card daily" aria-labelledby="dl-h">
    <header class="card-head"><h2 id="dl-h">今日紀錄</h2>
      <button class="btn-text is-muted" data-action="recent">最近紀錄</button></header>
    <ul class="daily-list">${i.map(n=>`<li>
      <button class="daily-row${n.done?" is-done":""}${n.miss?" is-miss":""}" data-action="log" data-kind="${n.kind}" data-skill="${u[n.kind].skill}" style="--c: var(--c-${u[n.kind].skill})">
        <span class="skill-icon">${y(u[n.kind].icon,18)}</span>
        <span class="daily-text"><b>${u[n.kind].name}</b>${n.value?`<em>${p(n.value)}</em>`:""}<small>${n.sub}</small></span>
        <span class="daily-exp">${n.done?n.miss?"已記錄":y("check",16):`+${n.exp}`}</span>
      </button></li>`).join("")}</ul>
    ${R(l,a)}
    <p class="daily-foot">${c} / ${i.length} 已記錄・點一下就能輸入或修改</p>
  </section>`}const W=["很差","不好","普通","不錯","很好"];function R(l,a){const e=(l.moods??[]).find(t=>t.date===a)?.mood;return`<div class="mood" role="group" aria-label="今天的心情">
    <span class="mood-label">今天的心情</span>
    <div class="mood-opts">${W.map((t,s)=>`<button class="mood-btn${e===s+1?" is-on":""}" data-action="mood" data-v="${s+1}" aria-pressed="${e===s+1}" style="--m:${s}">${t}</button>`).join("")}</div>
  </div>`}function m(l,a,e){const t=g.get(),s=k(),r=b(t,s);if(l==="weight"){const o=a??r.weight;h({title:o?"修改體重":"記錄體重",values:{date:s,...o},fields:[{name:"date",label:"日期",type:"date",required:!0},{name:"weightKg",label:"體重",type:"number",suffix:"kg",required:!0,min:20}],onSubmit:i=>d.saveWeight({...o??{},...i}),onDelete:o?()=>d.deleteWeight(o.id):null})}else if(l==="sleep"){const o=a??r.sleep;h({title:o?"修改睡眠":"記錄睡眠",values:{date:s,...o},fields:[{name:"date",label:"起床日期",type:"date",required:!0,hint:"記在起床的那一天"},{name:"hours",label:"睡眠時數",type:"number",suffix:"小時",required:!0,min:0}],onSubmit:i=>d.saveSleep({...o??{},...i}),onDelete:o?()=>d.deleteSleep(o.id):null})}else if(l==="workout"){const o=a,i=o?.type??e??"badminton",c=i==="other";h({title:`${o?"修改":"記錄"}${c?"運動":j[i]}`,values:{date:s,minutes:c?30:90,...o},fields:[...c?[{name:"name",label:"運動名稱",required:!0,placeholder:"例如：跑步、游泳、登山",suggestions:E(t)}]:[],{name:"date",label:"日期",type:"date",required:!0},{name:"minutes",label:"時間",type:"number",suffix:"分鐘",min:0}],onSubmit:n=>d.saveWorkout({...o??{},...n,type:i}),onDelete:o?()=>d.deleteWorkout(o.id):null})}else if(l==="learning"){const o=a;h({title:o?"修改學習":"記錄學習",values:{date:s,hours:.5,...o},fields:[{name:"date",label:"日期",type:"date",required:!0},{name:"hours",label:"時數",type:"number",suffix:"小時",required:!0,min:0},{name:"topic",label:"內容",hint:"例如：Claude、閱讀、Excel 自動化"}],onSubmit:i=>d.saveLearning({...o??{},...i}),onDelete:o?()=>d.deleteLearning(o.id):null})}}function M(l){const a=b(g.get(),k());if(l==="workout")return F(a.workouts);const e=l==="learning"?a.learning:null;if(!e?.length)return m(l);w(`<div class="pick">
    <h2>今天的${u[l].name}</h2>
    <ul class="rows">${e.map(t=>`<li><button class="row" data-pick="${t.id}">
      <span class="row-main">${p(t.topic||"學習")}<small>點選修改或刪除</small></span>
      <span class="row-val">${t.hours} 小時</span></button></li>`).join("")}</ul>
    <button class="btn btn-gold pick-add" data-pick="new">新增一筆</button>
  </div>`,`今天的${u[l].name}`),document.querySelector(".sheet .pick").addEventListener("click",t=>{const s=t.target.closest("[data-pick]");s&&m(l,e.find(r=>r.id===s.dataset.pick))})}function F(l){w(`<div class="pick">
    <h2>記錄運動</h2>
    ${l.length?`<ul class="rows">${l.map(a=>`<li><button class="row" data-w="${a.id}">
      <span class="row-main">${p($(a))}<small>點選修改</small></span>
      <span class="row-val">${a.type==="gym"&&a.exercises?.length?`${a.exercises.length} 個動作`:`${a.minutes||0} 分`}</span></button></li>`).join("")}</ul>`:""}
    <div class="pick-grid">
      <button class="btn btn-gold" data-new="gym">${y("strength",18)}重訓（動作與組數）</button>
      <button class="btn btn-ghost" data-new="badminton">羽球</button>
      <button class="btn btn-ghost" data-new="other">其他運動</button>
    </div>
  </div>`,"記錄運動"),document.querySelector(".sheet .pick").addEventListener("click",async a=>{const e=a.target.closest("[data-w],[data-new]");if(!e)return;const{startEdit:t}=await import("./training/editor.js");if(e.dataset.new==="gym"){f(),t(null);return}if(e.dataset.new){m("workout",null,e.dataset.new);return}const s=l.find(r=>r.id===e.dataset.w);s.type==="gym"?(f(),t(s.id)):m("workout",s)})}function _(){const l=L(g.get(),14),a=(e,t,s)=>`<button class="chip" data-kind="${e}" data-id="${t.id}" style="--c: var(--c-${u[e].skill})">${s}</button>`;w(`<div class="recent">
    <h2>最近 14 天</h2>
    ${l.length?`<ul class="recent-list">${l.map(e=>`<li>
      <p class="recent-date">${e.date}<span>${K(e.date)}</span></p>
      <div class="chips">
        ${e.weight?a("weight",e.weight,`${e.weight.weightKg.toFixed(1)} kg`):""}
        ${e.workouts.map(t=>a("workout",t,`${p($(t))} ${t.minutes||0} 分`)).join("")}
        ${e.sleep?a("sleep",e.sleep,`睡 ${e.sleep.hours} 小時`):""}
        ${e.learning.map(t=>a("learning",t,`學習 ${t.hours} 小時`)).join("")}
      </div></li>`).join("")}</ul>`:'<p class="w-hint">還沒有紀錄，從首頁的今日紀錄開始。</p>'}
    <p class="w-hint">點選任一筆可以修改或刪除。忘記記錄時，在表單裡改日期就能補登。</p>
  </div>`,"最近紀錄"),document.querySelector(".sheet .recent").addEventListener("click",e=>{const t=e.target.closest("[data-kind]");if(!t)return;const s=g.get(),r={weight:s.bodyMetrics,workout:s.workouts,sleep:s.sleep,learning:s.learning}[t.dataset.kind];m(t.dataset.kind,r.find(o=>o.id===t.dataset.id))})}export{W as MOOD_LABELS,f as closeSheet,B as dailyCard,M as onLogTap,m as openLog,_ as openRecent};
