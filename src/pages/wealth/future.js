import{project as j,annualAmount as I}from"../../core/projection.js";import{wealthSummary as F,sortedSnapshots as O,monthKey as L}from"../../core/finance.js";import{mountLineChart as C}from"../../ui/charts/line.js";import{num as k,twd as m}from"../../ui/format.js";import{axis as g}from"./history.js";const E=[35,40,45,50],u=[{key:"high",name:"樂觀",color:"var(--gold-hi)"},{key:"mid",name:"中性",color:"var(--gold)"},{key:"low",name:"保守",color:"var(--text-2)"}],T=["var(--text-2)","var(--gold)","var(--c-strength)"];let e=null;function V(t){const i=F(t),r=new Date().getFullYear()-t.settings.profile.birthYear,o=t.settings.goals.annualInvestTarget;return{start:i.investValue,principal:i.investCost,freq:"monthly",amount:Math.round(o/12),rates:{low:3,mid:6,high:8},years:Math.max(5,50-r),inflation:2,real:!1,compare:[o-1e5,o,o+1e5].map(d=>Math.max(0,d))}}function Y(t,i){x?.(),e??(e=V(i));const r=new Date().getFullYear()-i.settings.profile.birthYear;t.innerHTML=`
    <div class="fm">
      <section class="card fm-controls" aria-labelledby="fm-c">
        <header class="card-head"><h2 id="fm-c">模擬參數</h2><button class="btn-text is-muted" data-act="reset">還原預設</button></header>
        <div class="fm-grid">
          ${q("start","目前投資資產",e.start/1e4,"萬","預設為目前股票與 ETF 市值")}
          <div class="field"><span class="field-label">投入方式</span>
            <div class="seg is-small" role="radiogroup">
              ${["monthly","yearly"].map(l=>`<button type="button" role="radio" aria-checked="${e.freq===l}" class="seg-item${e.freq===l?" is-on":""}" data-freq="${l}">${l==="monthly"?"每月":"每年"}</button>`).join("")}
            </div></div>
          ${q("amount",e.freq==="monthly"?"每月投入":"每年投入",e.amount,"元")}
          <div class="field"><span class="field-label">假設年化報酬率</span>
            <div class="fm-rates">${u.slice().reverse().map(l=>`<label><small>${l.name}</small><span class="field-box"><input name="rate-${l.key}" inputmode="decimal" value="${e.rates[l.key]}"><em>%</em></span></label>`).join("")}</div></div>
          <label class="field"><span class="field-label">投資年數 <b data-out="years">${e.years} 年</b><small data-out="endage">到 ${r+e.years} 歲</small></span>
            <input type="range" name="years" min="1" max="40" value="${e.years}" class="range"></label>
          ${q("inflation","通膨率",e.inflation,"%")}
          <label class="check"><input type="checkbox" name="real" ${e.real?"checked":""}><span>以今日購買力顯示（扣除通膨）</span></label>
        </div>
      </section>

      <div class="fm-out">
        <section class="fm-hero" aria-live="polite"></section>
        <section class="card">
          <header class="card-head"><h2>投資資產模擬</h2><span class="card-note">實線為實際，虛線為模擬</span></header>
          <div class="chart" id="fm-chart"></div>
          <ul class="chart-legend">
            <li><i style="--c:var(--c-career)"></i>實際投資市值</li>
            ${u.map(l=>`<li><i class="is-dashed" style="--c:${l.color}"></i>${l.name}</li>`).join("")}
            <li><i class="is-area" style="--c:var(--text-3)"></i>投入本金</li>
          </ul>
        </section>
        <section class="card"><header class="card-head"><h2>各年齡的模擬資產</h2><span class="card-note" data-out="unit"></span></header>
          <div class="table-wrap"><table class="fm-table"></table></div></section>
        <section class="card">
          <header class="card-head"><h2>多投入一點的差異</h2><span class="card-note">中性報酬率・每年投入</span></header>
          <div class="fm-cmp-inputs">${e.compare.map((l,s)=>`<label><span class="field-box"><input name="cmp-${s}" inputmode="decimal" value="${l/1e4}"><em>萬/年</em></span></label>`).join("")}</div>
          <div class="chart" id="fm-cmp"></div>
          <ul class="fm-cmp-list"></ul>
        </section>
        <p class="fm-disclaimer">報酬率為假設情境，不代表未來實際報酬，也不是任何保證。計算採每月複利（月報酬 =（1 + 年報酬）^(1/12) − 1），每月投入於月底、每年投入於年底計入。</p>
      </div>
    </div>`;const o=C(t.querySelector("#fm-chart"),{labels:[],series:[],yFormat:g,height:260}),d=C(t.querySelector("#fm-cmp"),{labels:[],series:[],yFormat:g,height:200});function $(){const l={start:e.start,principal:e.principal,contribution:e.amount,frequency:e.freq,years:e.years,inflation:e.inflation/100,real:e.real},s=Object.fromEntries(u.map(a=>[a.key,j({...l,rate:e.rates[a.key]/100})])),f=R(i),c=f.length,D=[...f.map(a=>`${r-(c-a.i)}歲`),...s.mid.map(a=>`${r+a.year}歲`)],M=a=>[...Array(c).fill(null),...a];o.update({labels:D,yFormat:(a,n)=>n?m(a):g(a),height:260,todayIndex:c,markers:E.map(a=>({index:c+a-r})),series:[{name:"投入本金",color:"var(--text-3)",style:"area",values:M(s.mid.map(a=>a.principal))},...u.map(a=>({name:a.name,color:a.color,style:"dashed",values:M(s[a.key].map(n=>n.value))})),{name:"實際投資市值",color:"var(--c-career)",values:[...f.map(a=>a.value),F(i).investValue,...Array(e.years).fill(null)]}]});const S=a=>s[a].at(-1),y=S("mid"),H=y.value?Math.max(0,y.gain)/y.value:0;t.querySelector(".fm-hero").innerHTML=`
      <p class="fm-hero-label">${r+e.years} 歲時（${e.years} 年後）・中性情境${e.real?"・今日購買力":""}</p>
      <p class="fm-hero-value">${m(y.value)}</p>
      <div class="fm-split" style="--g:${H}"><i></i><b></b></div>
      <dl class="fm-split-legend"><div><dt><i class="is-p"></i>投入本金</dt><dd>${m(y.principal)}</dd></div><div><dt><i class="is-g"></i>模擬收益</dt><dd>${m(y.gain)}</dd></div></dl>
      <dl class="fm-scen">${u.map(a=>`<div><dt style="color:${a.color}">${a.name} ${e.rates[a.key]}%</dt><dd>${m(S(a.key).value)}</dd></div>`).join("")}</dl>`;const A=[...new Set([...E.filter(a=>a>r&&a-r<=e.years),r+e.years])];t.querySelector('[data-out="unit"]').textContent=e.real?"今日購買力":"名目金額",t.querySelector(".fm-table").innerHTML=`<thead><tr><th>年齡</th><th>投入本金</th>${u.slice().reverse().map(a=>`<th>${a.name}</th>`).join("")}</tr></thead>
      <tbody>${A.map(a=>{const n=a-r;return`<tr><td>${a} 歲</td><td>${m(s.mid[n].principal)}</td>${u.slice().reverse().map(p=>`<td>${m(s[p.key][n].value)}</td>`).join("")}</tr>`}).join("")}</tbody>`;const b=e.compare.map(a=>j({...l,contribution:a,frequency:"yearly",rate:e.rates.mid/100}));d.update({labels:b[0].map(a=>`${r+a.year}歲`),yFormat:(a,n)=>n?m(a):g(a),height:200,series:e.compare.map((a,n)=>({name:`每年 ${k(a/1e4)} 萬`,color:T[n],values:b[n].map(p=>p.value)}))});const w=b[0].at(-1);t.querySelector(".fm-cmp-list").innerHTML=e.compare.map((a,n)=>{const p=b[n].at(-1),N=n?`<small>比每年 ${k(e.compare[0]/1e4)} 萬多 <b>${m(p.value-w.value)}</b>，其中本金多 ${m(p.principal-w.principal)}</small>`:"<small>比較基準</small>";return`<li><i style="background:${T[n]}"></i><span>每年 ${k(a/1e4)} 萬<em>${e.years} 年後 ${m(p.value)}</em>${N}</span></li>`}).join(""),t.querySelector('[data-out="years"]').textContent=`${e.years} 年`,t.querySelector('[data-out="endage"]').textContent=`到 ${r+e.years} 歲`}const v=l=>{const{name:s,value:f}=l.target,c=Number(String(f).replace(/,/g,""));if(s==="real")e.real=l.target.checked;else{if(!Number.isFinite(c)||f==="")return;s==="start"?(e.principal=e.principal*(c*1e4)/(e.start||1),e.start=c*1e4):s==="amount"?e.amount=Math.max(0,c):s.startsWith("rate-")?e.rates[s.slice(5)]=Math.max(-20,Math.min(30,c)):s==="years"?e.years=Math.max(1,Math.min(40,Math.round(c))):s==="inflation"?e.inflation=Math.max(0,Math.min(20,c)):s.startsWith("cmp-")&&(e.compare[Number(s.slice(4))]=Math.max(0,c*1e4))}$()},h=l=>{const s=l.target.closest("[data-freq]");s&&s.dataset.freq!==e.freq&&(e.amount=s.dataset.freq==="yearly"?I(e.amount,"monthly"):Math.round(e.amount/12),e.freq=s.dataset.freq,Y(t,i)),l.target.closest('[data-act="reset"]')&&(e=null,Y(t,i))};return t.addEventListener("input",v),t.addEventListener("click",h),$(),x=()=>{t.removeEventListener("input",v),t.removeEventListener("click",h),o.destroy(),d.destroy(),x=null},()=>x?.()}let x;function R(t){const i=O(t),r=new Date,o=[];for(let d=2;d>=1;d--){const $=L(new Date(r.getFullYear()-d,r.getMonth(),1)),v=i.find(h=>h.month===$)??i.find(h=>h.month===L(new Date(r.getFullYear()-d,r.getMonth()-1,1)));v&&o.push({i:o.length,value:v.investValue})}return o}function q(t,i,r,o,d){return`<label class="field"><span class="field-label">${i}</span>
    <span class="field-box"><input name="${t}" inputmode="decimal" value="${r}"><em>${o}</em></span>
    ${d?`<small class="field-hint">${d}</small>`:""}</label>`}export{Y as render};
