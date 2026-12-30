import{store as o}from"../core/store.js";import{saveProfileGoals as f,saveTracking as $}from"../core/actions/daily.js";import{getSession as k,logout as w}from"../core/session.js";import{createDemoState as y}from"../data/demo.js";import{openForm as v}from"../ui/components/form.js";import{icon as x}from"../ui/icons.js";import{esc as u,num as P}from"../ui/format.js";import{toggleTheme as S}from"../ui/shell.js";let g,h;function b(a){const s=()=>{const e=o.get(),t=e.settings.profile,n=e.settings.goals,l=o.adapter(),r=l?.kind==="cloud",m=r?k():null,d=document.documentElement.dataset.theme==="dark";a.innerHTML=`
      <header class="w-head">
        <a class="icon-btn" href="#home" aria-label="回到首頁">${x("chevron",20,"is-back")}</a>
        <div class="w-head-title"><h1>設定</h1><p>${e.startedAt?`${e.startedAt} 開始冒險`:"示範模式"}</p></div>
      </header>
      <div class="w-body">
        <section class="card">
          <header class="card-head"><h2>個人資料與目標</h2><button class="btn-text" data-act="edit">編輯</button></header>
          <dl class="kv">
            ${i("名稱",u(t.name))}
            ${i("出生年",t.birthYear)}
            ${i("身高",`${t.heightCm} cm`)}
            ${i("體重",`${n.weightStart} → ${n.weightTarget} kg`)}
            ${i("每週運動",`重訓 ${n.gymPerWeek} 次・羽球 ${n.badmintonPerWeek} 次`)}
            ${e.settings.tracking?.sleep?i("睡眠目標",`${n.sleepHours} 小時`):""}
            ${i("每月學習",`${n.learningHoursPerMonth} 小時`)}
          </dl>
          <a class="btn-text" href="#wealth-tree" style="margin-top:8px">財富目標在「財富 › 技能樹 › 調整目標」</a>
        </section>

        <section class="card">
          <header class="card-head"><h2>每日紀錄項目</h2></header>
          <div class="kv"><div><dt>記錄睡眠</dt><dd>
            <div class="seg is-small" role="radiogroup" aria-label="記錄睡眠">
              <button class="seg-item${e.settings.tracking?.sleep?" is-on":""}" data-sleep="on">開</button>
              <button class="seg-item${e.settings.tracking?.sleep?"":" is-on"}" data-sleep="off">關</button>
            </div></dd></div></div>
          <p class="w-hint">關掉後首頁不會出現睡眠，健康能力值改用心情計算，LINE 晚間提醒也不會提醒睡眠。</p>
        </section>

        <section class="card">
          <header class="card-head"><h2>外觀</h2></header>
          <div class="seg is-small" role="radiogroup" aria-label="顏色模式">
            <button class="seg-item${d?" is-on":""}" role="radio" aria-checked="${d}" data-theme="dark">深色</button>
            <button class="seg-item${d?"":" is-on"}" role="radio" aria-checked="${!d}" data-theme="light">淺色</button>
          </div>
        </section>

        <section class="card">
          <header class="card-head"><h2>資料</h2><span class="card-note" data-sync>${r?p(l.status):""}</span></header>
          <p class="w-hint" style="margin:0 0 12px">${r?`資料存在你的 Google 試算表，只有你的 Google 帳號能讀取。每次修改會自動儲存。${m?`目前登入：${u(m.name)}（${new Date(m.exp).toLocaleDateString("zh-TW")} 前有效）`:""}`:"目前是示範模式，資料只存在這個瀏覽器。請不要輸入真實的資產或健康資料。"}</p>
          <div class="settings-actions">
            ${r?'<button class="btn btn-ghost" data-act="backup">在雲端硬碟建立備份副本</button>':'<button class="btn btn-ghost" data-act="export">下載 JSON 備份</button>'}
            ${e.isDemo?'<button class="btn btn-ghost" data-act="reset">重新產生示範資料</button>':""}
            ${r?'<button class="btn btn-ghost" data-act="logout">登出這台裝置</button>':""}
          </div>
          <p class="w-hint" data-out="backup"></p>
        </section>

        <p class="w-hint">紀錄 ${P(e.xpLogs.length)} 筆 EXP・體重 ${e.bodyMetrics.length} 筆・運動 ${e.workouts.length} 筆・睡眠 ${e.sleep.length} 筆・學習 ${e.learning.length} 筆</p>
      </div>`},c=async e=>{const t=e.target.closest("[data-act],[data-theme],[data-sleep]");if(!t)return;if(t.dataset.sleep){$({sleep:t.dataset.sleep==="on"});return}if(t.dataset.theme){t.dataset.theme!==document.documentElement.dataset.theme&&S(),s();return}const n=t.dataset.act;if(n==="edit"&&L(),n==="reset"&&await o.reset(y),n==="export"&&T(),n==="logout"&&(await o.adapter().flush?.(),await w().catch(()=>{}),location.hash="",location.reload()),n==="backup"){const l=a.querySelector('[data-out="backup"]');t.disabled=!0,l.textContent="建立中…";try{const r=await o.adapter().backup();l.innerHTML=`已建立「${u(r.name)}」，可以在你的 Google 雲端硬碟找到。`}catch(r){l.textContent=`備份失敗：${r?.message??r}。請稍後再試。`}t.disabled=!1}};h=e=>{const t=a.querySelector("[data-sync]");t&&(t.textContent=p(e.detail))},window.addEventListener("liferpg:sync",h),a.addEventListener("click",c),g=o.subscribe(s),s(),b.cleanup=()=>a.removeEventListener("click",c)}function j(){g?.(),window.removeEventListener("liferpg:sync",h),b.cleanup?.()}const i=(a,s)=>`<div><dt>${a}</dt><dd>${s}</dd></div>`,p=a=>({saving:"儲存中…",saved:"已儲存",error:"儲存失敗，稍後自動重試",auth:"需要重新登入"})[a]??"";function L(){const a=o.get(),s=a.settings.profile,c=a.settings.goals;v({title:"個人資料與目標",values:{...s,...c},fields:[{name:"name",label:"角色名稱",required:!0},{name:"birthYear",label:"出生年（西元）",type:"number",required:!0,min:1900},{name:"heightCm",label:"身高",type:"number",suffix:"cm",min:0},{name:"weightStart",label:"起始體重",type:"number",suffix:"kg",required:!0,min:20,hint:"計算增重進度的起點"},{name:"weightTarget",label:"目標體重",type:"number",suffix:"kg",required:!0,min:20},{name:"gymPerWeek",label:"每週重訓",type:"number",suffix:"次",min:0},{name:"badmintonPerWeek",label:"每週羽球",type:"number",suffix:"次",min:0},{name:"sleepHours",label:"睡眠目標",type:"number",suffix:"小時",min:0},{name:"learningHoursPerMonth",label:"每月學習",type:"number",suffix:"小時",min:0}],onSubmit:e=>f({profile:{name:e.name,birthYear:e.birthYear,heightCm:e.heightCm},goals:{weightStart:e.weightStart,weightTarget:e.weightTarget,gymPerWeek:e.gymPerWeek,badmintonPerWeek:e.badmintonPerWeek,sleepHours:e.sleepHours,learningHoursPerMonth:e.learningHoursPerMonth}})})}function T(){const a=new Blob([JSON.stringify(o.get(),null,2)],{type:"application/json"}),s=document.createElement("a");s.href=URL.createObjectURL(a),s.download=`life-rpg-${new Date().toISOString().slice(0,10)}.json`,s.click(),setTimeout(()=>URL.revokeObjectURL(s.href),1e3)}export{j as destroy,b as render};
