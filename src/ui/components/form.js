import{openSheet as y,closeSheet as p}from"./overlay.js";import{esc as l}from"../format.js";function S({title:m,fields:u,values:b={},onSubmit:f,onDelete:c,submitLabel:v="儲存"}){const h=u.map(e=>{const n=b[e.name]??e.default??"",t=`f_${e.name}`,a=e.required?"required":"";let o;if(e.type==="select")o=`<select id="${t}" name="${e.name}" ${a}>${e.options.map(s=>`<option value="${l(s.value)}" ${String(s.value)===String(n)?"selected":""}>${l(s.label)}</option>`).join("")}</select>`;else{const s=e.type==="number",$=e.suggestions?.length?`list="${t}_list"`:"";o=`<input id="${t}" name="${e.name}" type="${s?"text":e.type??"text"}" ${s?'inputmode="decimal"':""} value="${l(n)}" ${a} ${$} placeholder="${l(e.placeholder??"")}" autocomplete="off">`+($?`<datalist id="${t}_list">${e.suggestions.map(g=>`<option value="${l(g)}">`).join("")}</datalist>`:"")}return`<label class="field" for="${t}"><span class="field-label">${l(e.label)}</span>
      <span class="field-box">${o}${e.suffix?`<em>${l(e.suffix)}</em>`:""}</span>
      ${e.hint?`<small class="field-hint">${l(e.hint)}</small>`:""}</label>`}).join("");y(`<form class="form" novalidate>
      <h2>${l(m)}</h2>
      <div class="form-fields">${h}</div>
      <p class="form-error" role="alert" hidden></p>
      <div class="form-actions">
        ${c?'<button type="button" class="btn btn-danger" data-del>刪除</button>':""}
        <button type="submit" class="btn btn-gold">${l(v)}</button>
      </div>
    </form>`,m);const r=document.querySelector(".sheet .form"),d=r.querySelector(".form-error");r.addEventListener("submit",e=>{e.preventDefault();const n={};for(const t of u){const a=r.elements[t.name].value.trim();if(t.required&&a==="")return i(`請填寫「${t.label}」`);if(t.type==="number"){if(a===""){n[t.name]=0;continue}const o=Number(a.replace(/,/g,""));if(!Number.isFinite(o))return i(`「${t.label}」需要是數字`);if(t.min!=null&&o<t.min)return i(`「${t.label}」不可小於 ${t.min}`);n[t.name]=o}else n[t.name]=a}f(n),p()}),r.querySelector("[data-del]")?.addEventListener("click",e=>{const n=e.currentTarget;if(!n.dataset.armed){n.dataset.armed="1",n.textContent="再按一次確認刪除";return}c(),p()});function i(e){d.textContent=e,d.hidden=!1}}export{S as openForm};
