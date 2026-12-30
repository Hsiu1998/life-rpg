import{lineTokenIfReturning as a,startLineLogin as o,loginWithLine as s}from"../core/session.js";import{store as c}from"../core/store.js";import{crest as d}from"../ui/components/crest.js";import{openSheet as f}from"../ui/components/overlay.js";const h="liferpg.pending",l='<button class="btn btn-line" data-line><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3C6.5 3 2 6.6 2 11c0 3.9 3.6 7.2 8.4 7.9.3.1.8.2.9.5.1.3.1.7 0 1l-.1.9c0 .3-.2 1 .9.5s5.9-3.5 8-6C21.4 14.3 22 12.7 22 11c0-4.4-4.5-8-10-8Z"/></svg>使用 LINE 登入</button>';function b(e,n){e.dataset.page="home",e.innerHTML=`<div class="onboard">
    ${d({level:1,progress:0,initial:"Lv",size:132})}
    <h1>LIFE RPG</h1>
    <p>用你的 LINE 帳號登入。只有你本人的帳號能讀取這份紀錄。</p>
    ${l}
    <p class="form-error" role="alert" hidden></p>
    <small>每天有在用就會保持登入。</small>
  </div>`,p(e.querySelector(".onboard"),n)}function v(){f(`<div class="relogin">
    <h2>請重新登入</h2>
    <p class="w-hint">登入已失效。剛才的修改會先保留，登入後自動存檔。</p>
    ${l}
    <p class="form-error" role="alert" hidden></p>
  </div>`,"重新登入");const e=document.querySelector(".sheet .relogin");e.querySelector("[data-line]").addEventListener("click",()=>{try{sessionStorage.setItem(h,JSON.stringify(c.get()))}catch{}o().catch(n=>r(e,n.message))})}function p(e,n){const t=e.querySelector("[data-line]");t.addEventListener("click",()=>{t.disabled=!0,o().catch(i=>{t.disabled=!1,r(e,i.message)})}),t.disabled=!0,a().then(async i=>{i&&(await s(i),window.liff?.logout?.(),history.replaceState(null,"",location.pathname),n())}).catch(i=>{window.liff?.logout?.(),r(e,i.message)}).finally(()=>{t.disabled=!1})}function r(e,n){const t=e.querySelector(".form-error");t.textContent=n,t.hidden=!1}export{h as PENDING_KEY,v as openRelogin,b as renderLogin};
/*                                                                                                                                                                                                                                                                                                                   */
