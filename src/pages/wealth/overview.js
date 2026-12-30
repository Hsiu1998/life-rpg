import{wealthSummary as k,allocation as F,annualInvestProgress as j,sortedSnapshots as T,liveLiabilities as E,ASSET_TYPES as h,LIABILITY_TYPES as P}from"../../core/finance.js";import{store as S}from"../../core/store.js";import{wealthReminders as A}from"../../core/wealthReminders.js";import{snoozeReminder as C}from"../../core/actions/wealth.js";import{donut as I}from"../../ui/charts/donut.js";import{esc as u,num as o,pct as p,twd as d}from"../../ui/format.js";import{icon as N}from"../../ui/icons.js";import{assetForm as y,liabilityForm as g,cashflowForm as x,investmentForm as M,ruleForm as L}from"./forms.js";const b={etf:"var(--c-wealth)",stock:"var(--c-career)",cash:"var(--c-intelligence)",realestate:"var(--c-exploration)",other:"var(--text-3)"};function Q(s,t){const e=k(t),l=F(e),i=j(t),$=T(t).at(-1),m=$?e.netWorth-$.netWorth:null,w=A(t);s.innerHTML=`
    ${w.length?`<section class="w-reminders" aria-label="財務提醒">${w.map(Y).join("")}</section>`:""}

    <section class="w-net">
      <p class="w-net-label">淨資產</p>
      <p class="w-net-value">${D(e.netWorth)}</p>
      ${m!=null?`<p class="w-net-delta ${m>=0?"up":"down"}">${m>=0?"▲":"▼"} ${d(Math.abs(m))}<span>比 ${$.month} 快照</span></p>`:""}
      <dl class="w-net-split">
        <div><dt>總資產</dt><dd>${d(e.totalAssets)}</dd></div>
        <div><dt>總負債</dt><dd>${d(e.totalLiabilities)}</dd></div>
        <div><dt>可支應還款</dt><dd>${Number.isFinite(e.reserveMonths)?`${e.reserveMonths.toFixed(1)} 個月`:"無負債"}</dd></div>
      </dl>
    </section>

    <section class="card w-alloc" aria-labelledby="al-h">
      <header class="card-head"><h2 id="al-h">資產配置</h2><span class="card-note">依目前市值</span></header>
      <div class="w-alloc-body">
        ${I(l.map(a=>({ratio:a.ratio,color:b[a.type],label:`${a.name} ${p(a.ratio)}`})),{center:d(e.totalAssets),sub:"總資產"})}
        <ul class="legend">${l.map(a=>`<li><i style="background:${b[a.type]}"></i><span>${a.name}</span><b>${p(a.ratio)}</b><small>${d(a.value)}</small></li>`).join("")}</ul>
      </div>
    </section>

    <section class="card" style="--c: var(--c-wealth)" aria-labelledby="ai-h">
      <header class="card-head"><h2 id="ai-h">${new Date().getFullYear()} 年度投入</h2>
        <button class="btn-text" data-act="add-inv">${N("quest",16)}新增投入</button></header>
      <div class="w-annual">
        <p><b>${d(i.invested)}</b> / ${d(i.target)}</p>
        <span class="w-annual-pct">${p(i.ratio)}</span>
      </div>
      <div class="w-progress" style="--p:${Math.min(1,i.ratio)};--e:${Math.min(1,i.expected/i.target)}">
        <i></i><b title="依時間應達進度"></b>
      </div>
      <p class="w-hint">標記線是依今天日期應達的進度（${d(i.expected)}）</p>
      <div class="w-rules">
        <p class="w-rules-title">定期定額<button class="btn-text" data-act="add-rule">＋ 新增</button></p>
        ${t.assets.some(a=>a.symbol)?"":'<p class="w-hint">先按右上角「新增投入」或這裡的「新增」，輸入股票／ETF 代號（例如 0050）。系統會建立持股，每天下午自動抓收盤價算市值。</p>'}
        ${(t.investRules??[]).map(a=>{const n=t.assets.find(c=>c.id===a.assetId);return`<button class="w-rule${a.active===!1?" is-off":""}" data-act="edit-rule" data-id="${a.id}">
            <span>${u(n?.name??"已刪除的標的")}<small>每月 ${a.day} 號・${a.active===!1?"已暫停":`自 ${a.startMonth} 起自動入帳`}</small></span><b>${o(a.amount)}</b></button>`}).join("")||'<p class="w-hint">設定後每個月自動新增投入紀錄，不用手動輸入。</p>'}
      </div>
      <ul class="rows">${[...t.investments].sort((a,n)=>n.date.localeCompare(a.date)).slice(0,5).map(a=>`
        <li><button class="row" data-act="edit-inv" data-id="${a.id}">
          <span class="row-main">${u(a.symbol||"其他")}<small>${a.date}${a.auto?"・定期定額":""}</small></span>
          <span class="row-val">${o(a.amount)}<small>${a.shares?`${o(Math.round(a.shares*1e3))} 股`:""}</small></span>
        </button></li>`).join("")||v("還沒有投入紀錄")}</ul>
    </section>

    <section class="card" aria-labelledby="as-h">
      <header class="card-head"><h2 id="as-h">資產</h2><button class="btn-text" data-act="add-asset">＋ 新增</button></header>
      ${z(t)}
      ${Object.keys(h).map(a=>R(t.assets.filter(n=>n.type===a),h[a].name,a)).join("")||`<ul class="rows">${v("點右上角「新增」，先加入股票、ETF、存款或房地產")}</ul>`}
    </section>

    <section class="card" style="--c: var(--c-vitality)" aria-labelledby="lb-h">
      <header class="card-head"><h2 id="lb-h">負債</h2><button class="btn-text" data-act="add-liab">＋ 新增</button></header>
      <ul class="rows">${E(t).map(a=>{const n=a.original?1-a.balance/a.original:null,c=a.amort?.auto&&Number.isFinite(a.amort.monthsLeft)?`・約 ${Math.floor(a.amort.monthsLeft/12)} 年 ${a.amort.monthsLeft%12} 個月還清`:"";return`<li><button class="row" data-act="edit-liab" data-id="${a.id}">
          <span class="row-main">${u(a.name)}<small>${P[a.type]}・${a.rate??0}%・月付 ${o(a.monthlyPayment)}${a.amort?.auto?`・自動攤還${c}`:""}</small>
            ${n!=null?`<span class="meter"><i style="width:${Math.max(0,n*100)}%"></i></span>`:""}</span>
          <span class="row-val">${d(a.balance)}<small>${n!=null?`已還 ${p(n)}`:""}</small></span>
        </button></li>`}).join("")||v("目前沒有負債")}</ul>
    </section>

    <section class="card" aria-labelledby="cf-h">
      <header class="card-head"><h2 id="cf-h">每月現金流</h2><button class="btn-text" data-act="add-cf">＋ 新增</button></header>
      <dl class="w-flow">
        <div><dt>收入</dt><dd class="up">+${o(e.income)}</dd></div>
        <div><dt>固定支出</dt><dd>−${o(e.expenses)}</dd></div>
        <div><dt>每月還款</dt><dd>−${o(e.monthlyDebt)}</dd></div>
        <div class="is-total"><dt>可支配現金</dt><dd class="${e.disposable>=0?"":"down"}">${e.disposable>=0?"":"−"}${o(Math.abs(e.disposable))}</dd></div>
      </dl>
      <ul class="rows">${t.cashflow.map(a=>`<li><button class="row" data-act="edit-cf" data-id="${a.id}">
        <span class="row-main">${u(a.name)}<small>${a.kind==="income"?"收入":"固定支出"}</small></span>
        <span class="row-val ${a.kind==="income"?"up":""}">${a.kind==="income"?"+":"−"}${o(a.amount)}</span>
      </button></li>`).join("")}</ul>
      <p class="w-hint">每月還款由負債清單自動帶入，不需重複輸入。</p>
    </section>`;const f=a=>{const n=a.target.closest("[data-act]");if(!n)return;const c=n.dataset.id;switch(n.dataset.act){case"add-asset":return y(null,n.dataset.type);case"edit-asset":return y(t.assets.find(r=>r.id===c));case"add-liab":return g(null);case"edit-liab":return g(t.liabilities.find(r=>r.id===c));case"add-rule":return L(t,null);case"edit-rule":return L(t,(t.investRules??[]).find(r=>r.id===c));case"prices":return W(n);case"add-cf":return x(null);case"edit-cf":return x(t.cashflow.find(r=>r.id===c));case"add-inv":return M(t,null);case"edit-inv":return M(t,t.investments.find(r=>r.id===c));case"snooze":return C(c);case"go":location.hash=n.dataset.go;return;default:}};return s.addEventListener("click",f),()=>s.removeEventListener("click",f)}function R(s,t,e){return s.length?`<div class="row-group"><p class="row-group-title"><i style="background:${b[e]}"></i>${t}</p><ul class="rows">${s.map(l=>{const i=h[l.type].invest&&l.cost?l.value-l.cost:null;return`<li><button class="row" data-act="edit-asset" data-id="${l.id}">
      <span class="row-main">${u(l.name)}<small>${[l.symbol,l.shares?`${o(Math.round(l.shares*1e3))} 股`:"",l.price?`收盤 ${l.price}`:"",i!=null?`本金 ${d(l.cost)}`:""].filter(Boolean).join("・")}</small></span>
      <span class="row-val">${d(l.value)}${i!=null?`<small class="${i>=0?"up":"down"}">${i>=0?"+":"−"}${d(Math.abs(i))}</small>`:""}</span>
    </button></li>`}).join("")}</ul></div>`:""}function Y(s){const t=s.action?.go?`data-act="go" data-go="${s.action.go}"`:s.action?.do==="add-investment"?'data-act="add-inv"':"";return`<article class="w-rem is-${s.tone}">
    <div><p class="w-rem-title">${u(s.title)}</p><p class="w-rem-body">${u(s.body)}</p></div>
    <div class="w-rem-actions">
      ${s.action?`<button class="btn-text" ${t}>${u(s.action.label)}</button>`:""}
      <button class="btn-text is-muted" data-act="snooze" data-id="${u(s.id)}">7 天後再提醒</button>
    </div>
  </article>`}function z(s){return S.adapter()?.kind!=="cloud"?"":`<p class="w-hint w-price">股價每天下午自動更新（證交所、櫃買中心收盤價），上次：${s.pricesAt?new Date(s.pricesAt).toLocaleString("zh-TW",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"}):"尚未取得"}<button class="btn-text" data-act="prices">立即更新</button></p>`}async function W(s){s.disabled=!0,s.textContent="更新中…";try{const{refreshPricesNow:t}=await import("../../core/actions/wealth.js"),e=await t();s.textContent=e?`已更新 ${e} 檔`:"沒有可更新的代號"}catch(t){s.textContent=`失敗：${t.message}`}}const D=s=>`<small>NT$</small>${o(s)}`,v=s=>`<li class="rows-empty">${s}</li>`;export{Q as render};
