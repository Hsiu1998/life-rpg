import{store as v}from"../core/store.js";import{yearsWithData as F,heatmap as k,weekStreaks as x,logStreak as M,insights as R,wrapped as L}from"../core/review.js";import{MOOD_LABELS as j}from"./daily.js";import{esc as E,num as m,twd as u}from"../ui/format.js";const h={records:{label:"紀錄",max:3,tip:e=>`記錄了 ${e} 項`},workout:{label:"運動",max:2,tip:e=>e?`運動 ${e} 次`:"休息"},mood:{label:"心情",max:5,tip:e=>e?`心情：${j[e-1]}`:"沒有記錄"}};let n="records",i=new Date().getFullYear(),g,b;function B(e){const s=()=>W(e,v.get());s(),g=v.subscribe(s);const a=r=>{const l=r.target.closest("[data-metric],[data-year]");l&&(l.dataset.metric&&(n=l.dataset.metric),l.dataset.year&&(i=Number(l.dataset.year)),s())};e.addEventListener("click",a),b=()=>e.removeEventListener("click",a)}function C(){g?.(),b?.()}function W(e,s){const a=F(s);a.includes(i)||(i=a[0]);const r=k(s,i,n),l={...h[n],...n==="records"&&s.settings.tracking?.sleep?{max:4}:{}},d=x(s),f=M(s),p=R(s),$=L(s,i),y=r[0].dow;e.innerHTML=`
    <header class="w-head">
      <div class="w-head-title"><h1>回顧</h1><p>看見這一年累積了什麼</p></div>
      ${a.length>1?`<div class="seg is-small">${a.map(t=>`<button class="seg-item${t===i?" is-on":""}" data-year="${t}">${t}</button>`).join("")}</div>`:""}
    </header>
    <div class="w-body">
      <dl class="w-stats r-streaks">
        <div><dt>重訓達標</dt><dd>${d.current} 週</dd><small>連續每週 ${d.target} 次・今年最長 ${d.longest} 週</small></div>
        <div><dt>連續記錄</dt><dd>${f} 天</dd><small>今年共 ${$.days} 天有記錄</small></div>
      </dl>

      <section class="card">
        <header class="card-head"><h2>${i} 打卡熱力圖</h2>
          <div class="seg is-small">${Object.entries(h).map(([t,o])=>`<button class="seg-item${t===n?" is-on":""}" data-metric="${t}">${o.label}</button>`).join("")}</div>
        </header>
        <div class="heat-wrap"><div class="heat heat-${n}" role="img" aria-label="${i} 年每日${l.label}熱力圖">
          ${'<i class="is-pad"></i>'.repeat(y)}
          ${r.map(t=>`<i title="${t.date}・${t.v==null?"":l.tip(t.v)}" style="--l:${t.v==null?-1:Math.min(1,t.v/l.max).toFixed(2)}"${t.v==null?' class="is-future"':""}></i>`).join("")}
        </div></div>
        <p class="heat-legend"><span>少</span>${[0,.25,.5,.75,1].map(t=>`<i style="--l:${t}" class="heat-${n}"></i>`).join("")}<span>多</span></p>
      </section>

      <section class="card">
        <header class="card-head"><h2>生活關聯</h2><span class="card-note">依你的心情紀錄</span></header>
        ${p.length?p.map(t=>{const o=t.av-t.bv;return`<div class="r-ins">
            <p class="r-ins-title">${t.title}</p>
            <div class="r-ins-bars">
              <p><span>${t.a}</span><i style="width:${t.av/5*100}%"></i><b>${t.av.toFixed(1)}</b></p>
              <p><span>${t.b}</span><i style="width:${t.bv/5*100}%" class="is-b"></i><b>${t.bv.toFixed(1)}</b></p>
            </div>
            <p class="w-hint">${Math.abs(o)<.2?"目前看不出明顯差別。":`${t.a}平均心情${o>0?"高":"低"} ${Math.abs(o).toFixed(1)} 分`}（${t.n} 天資料，只是相關性，不代表因果）</p>
          </div>`}).join(""):'<p class="w-hint">每天在首頁點一下今天的心情，累積兩週左右，就能看到睡眠、運動和心情之間的關係。</p>'}
      </section>

      ${A($)}
    </div>`;const c=e.querySelector(".heat-wrap");c&&i===new Date().getFullYear()&&(c.scrollLeft=c.scrollWidth)}function A(e){const s=[{v:`${e.gym}`,u:"次",l:"重訓"},{v:`${e.badminton}`,u:"次",l:"羽球"},{v:m(e.sets),u:"組",l:"總組數"},{v:e.tons.toFixed(1),u:"噸",l:"總訓練量"},e.prs?{v:`${e.prs}`,u:"個",l:"動作破紀錄"}:null,e.weight?{v:`${e.weight.from.toFixed(1)} → ${e.weight.to.toFixed(1)}`,u:"kg",l:"體重"}:null,e.sleepAvg?{v:e.sleepAvg.toFixed(1),u:"小時",l:`平均睡眠・${Math.round(e.sleepGoalRate*100)}% 達標`}:null,e.learning?{v:e.learning.toFixed(1),u:"小時",l:"學習"}:null,e.invested?{v:u(e.invested),u:"",l:"投入投資"}:null,e.netWorth?{v:`${e.netWorth.to>=e.netWorth.from?"+":"−"}${u(Math.abs(e.netWorth.to-e.netWorth.from))}`,u:"",l:"淨資產變化"}:null,{v:m(e.exp),u:"EXP",l:`Lv ${e.levelFrom} → Lv ${e.levelTo}`},e.moodAvg?{v:e.moodAvg.toFixed(1),u:"/ 5",l:"平均心情"}:null].filter(Boolean);return`<section class="wrapped">
    <p class="wrapped-kicker">${e.complete?"年度回顧":"年度回顧・截至今天"}</p>
    <h2 class="wrapped-year">${e.year}</h2>
    ${e.topRegion?`<p class="wrapped-line">練最多的是<b>${e.topRegion.name}</b>（${Math.round(e.topRegion.sets)} 組）${e.topExercise?`，最常做<b>${E(e.topExercise.name)}</b>`:""}${e.lowRegion&&e.lowRegion!==e.topRegion?`；最少的是${e.lowRegion.name}`:""}。</p>`:""}
    <div class="wrapped-grid">${s.map(a=>`<div><b>${a.v}<small>${a.u}</small></b><span>${a.l}</span></div>`).join("")}</div>
  </section>`}export{C as destroy,B as render};
