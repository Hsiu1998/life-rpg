import{openSheet as y,closeSheet as p}from"./overlay.js";import{esc as r}from"../format.js";function q({title:m,fields:u,values:$={},onSubmit:b,onDelete:c,submitLabel:f="儲存"}){const v=u.map(e=>{const n=$[e.name]??e.default??"",t=`f_${e.name}`,a=e.required?"required":"";let l;if(e.type==="select")l=`<select id="${t}" name="${e.name}" ${a}>${e.options.map(o=>`<option value="${r(o.value)}" ${String(o.value)===String(n)?"selected":""}>${r(o.label)}</option>`).join("")}</select>`;else{const o=e.type==="number";l=`<input id="${t}" name="${e.name}" type="${o?"text":e.type??"text"}" ${o?'inputmode="decimal"':""} value="${r(n)}" ${a} autocomplete="off">`}return`<label class="field" for="${t}"><span class="field-label">${r(e.label)}</span>
      <span class="field-box">${l}${e.suffix?`<em>${r(e.suffix)}</em>`:""}</span>
      ${e.hint?`<small class="field-hint">${r(e.hint)}</small>`:""}</label>`}).join("");y(`<form class="form" novalidate>
      <h2>${r(m)}</h2>
      <div class="form-fields">${v}</div>
      <p class="form-error" role="alert" hidden></p>
      <div class="form-actions">
        ${c?'<button type="button" class="btn btn-danger" data-del>刪除</button>':""}
        <button type="submit" class="btn btn-gold">${r(f)}</button>
      </div>
    </form>`,m);const s=document.querySelector(".sheet .form"),d=s.querySelector(".form-error");s.addEventListener("submit",e=>{e.preventDefault();const n={};for(const t of u){const a=s.elements[t.name].value.trim();if(t.required&&a==="")return i(`請填寫「${t.label}」`);if(t.type==="number"){if(a===""){n[t.name]=0;continue}const l=Number(a.replace(/,/g,""));if(!Number.isFinite(l))return i(`「${t.label}」需要是數字`);if(t.min!=null&&l<t.min)return i(`「${t.label}」不可小於 ${t.min}`);n[t.name]=l}else n[t.name]=a}b(n),p()}),s.querySelector("[data-del]")?.addEventListener("click",e=>{const n=e.currentTarget;if(!n.dataset.armed){n.dataset.armed="1",n.textContent="再按一次確認刪除";return}c(),p()});function i(e){d.textContent=e,d.hidden=!1}}export{q as openForm};
/*                                                                                                 */
