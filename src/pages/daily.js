import{store as p}from"../core/store.js";import{dayLog as b,weightAvg7 as j,recentDays as q,WORKOUT_TYPES as m,tracksSleep as L}from"../core/daily.js";import*as d from"../core/actions/daily.js";import{todayKey as $}from"../core/dates.js";import{openForm as g}from"../ui/components/form.js";import{openSheet as k,closeSheet as w}from"../ui/components/overlay.js";import{icon as y}from"../ui/icons.js";import{esc as f,relativeDay as D}from"../ui/format.js";const c={weight:{name:"體重",icon:"strength",skill:"strength"},workout:{name:"運動",icon:"growth",skill:"strength"},sleep:{name:"睡眠",icon:"moon",skill:"vitality"},learning:{name:"學習",icon:"intelligence",skill:"intelligence"}};function B(l){const a=$(),e=b(l,a),t=l.settings.expRules,s=l.settings.goals,r=j(l,a),o=(n,v)=>n.reduce((x,S)=>x+(Number(v(S))||0),0),i=[{kind:"weight",done:!!e.weight,value:e.weight?`${e.weight.weightKg.toFixed(1)} kg`:"",sub:r?`7 日平均 ${r.toFixed(1)} kg`:"每天早上量一次",exp:t.weighIn},{kind:"workout",done:e.workouts.length>0,value:e.workouts.map(n=>n.type==="gym"&&n.exercises?.length?`重訓 ${n.exercises.length} 個動作`:`${m[n.type]} ${n.minutes||""}${n.minutes?" 分":""}`).join("、"),sub:e.workouts.length?"可以再新增一筆":"休息日不記也沒關係",exp:e.workouts[0]?.type==="badminton"?t.badminton:t.gym},{kind:"sleep",done:!!e.sleep,value:e.sleep?`${e.sleep.hours} 小時`:"",sub:e.sleep?e.sleep.hours>=s.sleepHours?"達到睡眠目標":`目標 ${s.sleepHours} 小時`:`昨晚睡多久？目標 ${s.sleepHours} 小時`,exp:t.sleepGoal,miss:e.sleep&&e.sleep.hours<s.sleepHours},{kind:"learning",done:e.learning.length>0,value:e.learning.length?`${o(e.learning,n=>n.hours)} 小時`:"",sub:e.learning.length?f(e.learning.map(n=>n.topic).filter(Boolean).join("、")||"已記錄"):"AI 工具、閱讀、新技能",exp:t.learnSession}].filter(n=>n.kind!=="sleep"||L(l)),h=i.filter(n=>n.done).length;return`<section class="card daily" aria-labelledby="dl-h">
    <header class="card-head"><h2 id="dl-h">今日紀錄</h2>
      <button class="btn-text is-muted" data-action="recent">最近紀錄</button></header>
    <ul class="daily-list">${i.map(n=>`<li>
      <button class="daily-row${n.done?" is-done":""}${n.miss?" is-miss":""}" data-action="log" data-kind="${n.kind}" data-skill="${c[n.kind].skill}" style="--c: var(--c-${c[n.kind].skill})">
        <span class="skill-icon">${y(c[n.kind].icon,18)}</span>
        <span class="daily-text"><b>${c[n.kind].name}</b>${n.value?`<em>${f(n.value)}</em>`:""}<small>${n.sub}</small></span>
        <span class="daily-exp">${n.done?n.miss?"已記錄":y("check",16):`+${n.exp}`}</span>
      </button></li>`).join("")}</ul>
    ${K(l,a)}
    <p class="daily-foot">${h} / ${i.length} 已記錄・點一下就能輸入或修改</p>
  </section>`}const E=["很差","不好","普通","不錯","很好"];function K(l,a){const e=(l.moods??[]).find(t=>t.date===a)?.mood;return`<div class="mood" role="group" aria-label="今天的心情">
    <span class="mood-label">今天的心情</span>
    <div class="mood-opts">${E.map((t,s)=>`<button class="mood-btn${e===s+1?" is-on":""}" data-action="mood" data-v="${s+1}" aria-pressed="${e===s+1}" style="--m:${s}">${t}</button>`).join("")}</div>
  </div>`}function u(l,a,e){const t=p.get(),s=$(),r=b(t,s);if(l==="weight"){const o=a??r.weight;g({title:o?"修改體重":"記錄體重",values:{date:s,...o},fields:[{name:"date",label:"日期",type:"date",required:!0},{name:"weightKg",label:"體重",type:"number",suffix:"kg",required:!0,min:20}],onSubmit:i=>d.saveWeight({...o??{},...i}),onDelete:o?()=>d.deleteWeight(o.id):null})}else if(l==="sleep"){const o=a??r.sleep;g({title:o?"修改睡眠":"記錄睡眠",values:{date:s,...o},fields:[{name:"date",label:"起床日期",type:"date",required:!0,hint:"記在起床的那一天"},{name:"hours",label:"睡眠時數",type:"number",suffix:"小時",required:!0,min:0}],onSubmit:i=>d.saveSleep({...o??{},...i}),onDelete:o?()=>d.deleteSleep(o.id):null})}else if(l==="workout"){const o=a;g({title:o?"修改運動":"記錄運動",values:{date:s,type:e??"badminton",minutes:e==="other"?30:90,...o},fields:[{name:"date",label:"日期",type:"date",required:!0},{name:"type",label:"類型",type:"select",options:Object.entries(m).filter(([i])=>i!=="gym").map(([i,h])=>({value:i,label:h}))},{name:"minutes",label:"時間",type:"number",suffix:"分鐘",min:0}],onSubmit:i=>d.saveWorkout({...o??{},...i}),onDelete:o?()=>d.deleteWorkout(o.id):null})}else if(l==="learning"){const o=a;g({title:o?"修改學習":"記錄學習",values:{date:s,hours:.5,...o},fields:[{name:"date",label:"日期",type:"date",required:!0},{name:"hours",label:"時數",type:"number",suffix:"小時",required:!0,min:0},{name:"topic",label:"內容",hint:"例如：Claude、閱讀、Excel 自動化"}],onSubmit:i=>d.saveLearning({...o??{},...i}),onDelete:o?()=>d.deleteLearning(o.id):null})}}function M(l){const a=b(p.get(),$());if(l==="workout")return W(a.workouts);const e=l==="learning"?a.learning:null;if(!e?.length)return u(l);k(`<div class="pick">
    <h2>今天的${c[l].name}</h2>
    <ul class="rows">${e.map(t=>`<li><button class="row" data-pick="${t.id}">
      <span class="row-main">${f(t.topic||"學習")}<small>點選修改或刪除</small></span>
      <span class="row-val">${t.hours} 小時</span></button></li>`).join("")}</ul>
    <button class="btn btn-gold pick-add" data-pick="new">新增一筆</button>
  </div>`,`今天的${c[l].name}`),document.querySelector(".sheet .pick").addEventListener("click",t=>{const s=t.target.closest("[data-pick]");s&&u(l,e.find(r=>r.id===s.dataset.pick))})}function W(l){k(`<div class="pick">
    <h2>記錄運動</h2>
    ${l.length?`<ul class="rows">${l.map(a=>`<li><button class="row" data-w="${a.id}">
      <span class="row-main">${m[a.type]}<small>點選修改</small></span>
      <span class="row-val">${a.type==="gym"&&a.exercises?.length?`${a.exercises.length} 個動作`:`${a.minutes||0} 分`}</span></button></li>`).join("")}</ul>`:""}
    <div class="pick-grid">
      <button class="btn btn-gold" data-new="gym">${y("strength",18)}重訓（動作與組數）</button>
      <button class="btn btn-ghost" data-new="badminton">羽球</button>
      <button class="btn btn-ghost" data-new="other">其他運動</button>
    </div>
  </div>`,"記錄運動"),document.querySelector(".sheet .pick").addEventListener("click",async a=>{const e=a.target.closest("[data-w],[data-new]");if(!e)return;const{startEdit:t}=await import("./training/editor.js");if(e.dataset.new==="gym"){w(),t(null);return}if(e.dataset.new){u("workout",null,e.dataset.new);return}const s=l.find(r=>r.id===e.dataset.w);s.type==="gym"?(w(),t(s.id)):u("workout",s)})}function N(){const l=q(p.get(),14),a=(e,t,s)=>`<button class="chip" data-kind="${e}" data-id="${t.id}" style="--c: var(--c-${c[e].skill})">${s}</button>`;k(`<div class="recent">
    <h2>最近 14 天</h2>
    ${l.length?`<ul class="recent-list">${l.map(e=>`<li>
      <p class="recent-date">${e.date}<span>${D(e.date)}</span></p>
      <div class="chips">
        ${e.weight?a("weight",e.weight,`${e.weight.weightKg.toFixed(1)} kg`):""}
        ${e.workouts.map(t=>a("workout",t,`${m[t.type]} ${t.minutes||0} 分`)).join("")}
        ${e.sleep?a("sleep",e.sleep,`睡 ${e.sleep.hours} 小時`):""}
        ${e.learning.map(t=>a("learning",t,`學習 ${t.hours} 小時`)).join("")}
      </div></li>`).join("")}</ul>`:'<p class="w-hint">還沒有紀錄，從首頁的今日紀錄開始。</p>'}
    <p class="w-hint">點選任一筆可以修改或刪除。忘記記錄時，在表單裡改日期就能補登。</p>
  </div>`,"最近紀錄"),document.querySelector(".sheet .recent").addEventListener("click",e=>{const t=e.target.closest("[data-kind]");if(!t)return;const s=p.get(),r={weight:s.bodyMetrics,workout:s.workouts,sleep:s.sleep,learning:s.learning}[t.dataset.kind];u(t.dataset.kind,r.find(o=>o.id===t.dataset.id))})}export{E as MOOD_LABELS,w as closeSheet,B as dailyCard,M as onLogTap,u as openLog,N as openRecent};
