import{sortedSnapshots as M,snapshotsInRange as x,growthStats as L,RANGES as S,monthKey as j}from"../../core/finance.js";import{createSnapshot as E}from"../../core/actions/wealth.js";import{mountLineChart as f}from"../../ui/charts/line.js";import{num as F,pct as R,twd as r}from"../../ui/format.js";import{snapshotForm as C}from"./forms.js";let u="1y",v;function k(a,e){v?.();const n=M(e),t=x(n,u),o=L(n),p=j(new Date),i=n.some(s=>s.month===p),$=e.xpLogs.some(s=>s.ref===`review:${p}`),d=t.map(s=>g(s.month)),c=t[0],h=t.at(-1);a.innerHTML=`
    <section class="card w-snapcta" style="--c: var(--c-wealth)">
      <div>
        <h2>${i?"本月快照已建立":"建立本月快照"}</h2>
        <p>${i?"資產有變動時可以重新建立，會覆蓋本月快照。":"用目前的資產與負債記錄本月狀態，完成每月財務檢視。"}</p>
      </div>
      <button class="btn btn-gold" data-act="snap">${i?"重新建立":"建立快照"}${$?"":`<small>+${e.settings.expRules.monthlyFinanceReview} EXP</small>`}</button>
    </section>

    <div class="seg is-small" role="tablist" aria-label="期間">
      ${Object.entries(S).map(([s,l])=>`<button role="tab" class="seg-item${s===u?" is-on":""}" aria-selected="${s===u}" data-range="${s}">${l.label}</button>`).join("")}
    </div>

    ${o?`<dl class="w-stats">
      ${w("期間變化",c&&h&&c!==h?h.netWorth-c.netWorth:null,c&&c!==h?(h.netWorth-c.netWorth)/c.netWorth:null)}
      ${w("月增",o.mom?.abs,o.mom?.pct)}
      ${w("年增",o.yoy?.abs,o.yoy?.pct)}
      <div class="is-ath"><dt>歷史最高淨資產</dt><dd>${r(o.ath.netWorth)}</dd><small>${o.ath.month}</small></div>
    </dl>`:""}

    <section class="card">
      <header class="card-head"><h2>淨資產成長</h2><span class="card-note">每月快照・實際紀錄</span></header>
      <div class="chart" id="ch-net"></div>
      <ul class="chart-legend">
        <li><i class="is-area" style="--c:var(--gold)"></i>淨資產</li>
        <li><i style="--c:var(--c-career)"></i>投資市值</li>
        <li><i class="is-dashed" style="--c:var(--text-2)"></i>投資本金</li>
      </ul>
    </section>

    <section class="card" style="--c: var(--c-vitality)">
      <header class="card-head"><h2>負債下降</h2><span class="card-note">${c&&h?`期間減少 ${r(c.totalLiabilities-h.totalLiabilities)}`:""}</span></header>
      <div class="chart" id="ch-debt"></div>
    </section>

    <section class="card">
      <header class="card-head"><h2>月度變化</h2><span class="card-note">淨資產較前月</span></header>
      ${q(t)}
    </section>

    <section class="card">
      <header class="card-head"><h2>年度比較</h2><span class="card-note">各年最後一筆快照</span></header>
      ${z(n)}
    </section>

    <section class="card">
      <header class="card-head"><h2>每月快照</h2><span class="card-note">${n.length} 筆・點選可編輯</span></header>
      <ul class="rows">${[...n].reverse().map(s=>`<li><button class="row" data-act="edit" data-id="${s.id}">
        <span class="row-main">${s.month}<small>資產 ${r(s.totalAssets)}・負債 ${r(s.totalLiabilities)}</small></span>
        <span class="row-val">${r(s.netWorth)}${s.month===o?.ath.month?'<small class="is-gold">歷史最高</small>':""}</span>
      </button></li>`).join("")||'<li class="rows-empty">還沒有快照，先建立本月快照</li>'}</ul>
    </section>`;const b=[];if(t.length){const s=(l,m)=>m?`${r(l)}`:A(l);b.push(f(a.querySelector("#ch-net"),{labels:d,yFormat:s,height:230,zero:!1,series:[{name:"淨資產",color:"var(--gold)",style:"area",values:t.map(l=>l.netWorth)},{name:"投資市值",color:"var(--c-career)",values:t.map(l=>l.investValue)},{name:"投資本金",color:"var(--text-2)",style:"dashed",values:t.map(l=>l.investCost)}]})),b.push(f(a.querySelector("#ch-debt"),{labels:d,yFormat:s,height:170,zero:!1,series:[{name:"總負債",color:"var(--c-vitality)",style:"area",values:t.map(l=>l.totalLiabilities)}]}))}const y=s=>{const l=s.target.closest("[data-range]");if(l){u=l.dataset.range,k(a,e);return}const m=s.target.closest("[data-act]");m&&(m.dataset.act==="snap"&&E(),m.dataset.act==="edit"&&C(n.find(W=>W.id===m.dataset.id)))};return a.addEventListener("click",y),v=()=>{a.removeEventListener("click",y),b.forEach(s=>s.destroy()),v=null},()=>v?.()}function w(a,e,n){return e==null?`<div><dt>${a}</dt><dd>—</dd></div>`:`<div><dt>${a}</dt><dd class="${e>=0?"up":"down"}">${e>=0?"+":"−"}${r(Math.abs(e))}</dd><small>${n!=null?`${n>=0?"+":"−"}${R(Math.abs(n))}`:""}</small></div>`}function q(a){const e=a.slice(1).map((t,o)=>({month:t.month,d:t.netWorth-a[o].netWorth}));if(!e.length)return'<p class="w-hint">至少需要兩筆快照</p>';const n=Math.max(...e.map(t=>Math.abs(t.d)),1);return`<ul class="bars">${e.reverse().map(t=>`<li>
    <span>${g(t.month)}</span>
    <span class="bar ${t.d>=0?"is-up":"is-down"}"><i style="width:${Math.abs(t.d)/n*50}%"></i></span>
    <b class="${t.d>=0?"up":"down"}">${t.d>=0?"+":"−"}${r(Math.abs(t.d))}</b>
  </li>`).join("")}</ul>`}function z(a){const e={};a.forEach(t=>{e[t.month.slice(0,4)]=t});const n=Object.keys(e).sort();return n.length?`<ul class="rows">${n.reverse().map((t,o,p)=>{const i=e[t],$=e[p[o+1]],d=$?i.netWorth-$.netWorth:null;return`<li class="row is-static"><span class="row-main">${t}<small>截至 ${i.month}</small></span>
      <span class="row-val">${r(i.netWorth)}${d!=null?`<small class="${d>=0?"up":"down"}">${d>=0?"+":"−"}${r(Math.abs(d))}</small>`:""}</span></li>`}).join("")}</ul>`:'<p class="w-hint">尚無資料</p>'}const g=a=>`${a.slice(2,4)}/${a.slice(5)}`,A=a=>Math.abs(a)>=1e8?`${(a/1e8).toFixed(1)}億`:`${F(a/1e4)}萬`;export{A as axis,k as render};
