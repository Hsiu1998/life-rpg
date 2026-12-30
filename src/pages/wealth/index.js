import{store as l}from"../../core/store.js";import{skillsView as h}from"../../core/selectors.js";import{icon as u}from"../../ui/icons.js";import{num as m}from"../../ui/format.js";import{achievementUnlock as y}from"../../ui/components/overlay.js";const r=[{id:"overview",label:"總覽",load:()=>import("./overview.js")},{id:"history",label:"歷史",load:()=>import("./history.js")},{id:"future",label:"Future Me",load:()=>import("./future.js")},{id:"tree",label:"技能樹",load:()=>import("./tree.js")}];let v,t,o=!1;async function q(a,{sub:w}){o=!0;const i=r.find(e=>e.id===w)??r[0],s=h(l.get()).find(e=>e.id==="wealth");a.innerHTML=`
    <header class="w-head">
      <div class="w-head-title">
        <h1>財富<span>Wealth</span></h1>
        <p>Lv ${s.lv.level}・技能 EXP ${m(s.exp)}</p>
      </div>
      <span class="skill-icon is-lg" style="--c: var(--c-wealth)">${u("wealth",24)}</span>
    </header>
    <nav class="seg w-tabs" aria-label="財富分頁">
      ${r.map(e=>`<a href="#wealth${e.id==="overview"?"":`-${e.id}`}" class="seg-item${e.id===i.id?" is-on":""}" ${e.id===i.id?'aria-current="page"':""}>${e.label}</a>`).join("")}
    </nav>
    <div class="w-body"></div>`;const f=a.querySelector(".w-body"),b=await i.load();if(!o)return;const n=()=>{t?.(),t=b.render(f,l.get())};n(),v=l.subscribe((e,d)=>{if(!d.type.startsWith("wealth:"))return;n();const c=h(l.get()).find($=>$.id==="wealth");a.querySelector(".w-head-title p").textContent=`Lv ${c.lv.level}・技能 EXP ${m(c.exp)}`;const p=d.unlocked??[];p.length&&y(p,u("wealth",34))})}function E(){o=!1,v?.(),t?.(),t=null}export{E as destroy,q as render};
/*                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           */
