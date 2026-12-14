var Tn=Object.defineProperty;var Sn=(a,e,t)=>e in a?Tn(a,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[e]=t;var $e=(a,e,t)=>Sn(a,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))s(n);new MutationObserver(n=>{for(const i of n)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function t(n){const i={};return n.integrity&&(i.integrity=n.integrity),n.referrerPolicy&&(i.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?i.credentials="include":n.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(n){if(n.ep)return;n.ep=!0;const i=t(n);fetch(n.href,i)}})();const En=90,Pa=".ui-press, .ui-switch, .ui-dim, .ui-link";function Cn(a,e,t){return a<e?e:a>t?t:a}function $n(a){return!!a.disabled||a.getAttribute("aria-disabled")==="true"}function An(a){if(a.classList.contains("ui-press--surface"))return"0.985";const e=a.getBoundingClientRect();return Cn(1-8/Math.max(e.width+e.height,1),.9,.985).toFixed(4)}function Ms(a,e,t){if($n(a))return;const s=a.getBoundingClientRect();a.style.setProperty("--ui-press-scale",An(a)),e!==void 0&&t!==void 0&&s.width>0&&s.height>0?(a.style.setProperty("--ui-px",`${((e-s.left)/s.width*100).toFixed(1)}%`),a.style.setProperty("--ui-py",`${((t-s.top)/s.height*100).toFixed(1)}%`)):(a.style.setProperty("--ui-px","50%"),a.style.setProperty("--ui-py","50%")),a._uiPressAt=performance.now(),a._uiPressTimer!==void 0&&window.clearTimeout(a._uiPressTimer),a.setAttribute("data-pressed","")}function Oa(a){if(!a||!a.hasAttribute("data-pressed"))return;const e=performance.now()-(a._uiPressAt??0),t=Math.max(0,En-e);a._uiPressTimer!==void 0&&window.clearTimeout(a._uiPressTimer),a._uiPressTimer=window.setTimeout(()=>{a.removeAttribute("data-pressed"),a.style.removeProperty("--ui-px"),a.style.removeProperty("--ui-py")},t)}function Rs(a=document){a.querySelectorAll("button, .btn, .btn-pill, .btn-arrow-disc, .stitch-mode-pill, .stitch-faq-trigger, .operator-help-link").forEach(e=>{e.classList.add("ui-press","ui-focus"),(e.classList.contains("btn-gold")||e.classList.contains("btn-pill")||e.classList.contains("btn-arrow-disc")||e.classList.contains("play-btn")||e.classList.contains("balance-topup-btn")||e.classList.contains("operator-help-link"))&&(e.classList.contains("btn-pill-outline")||e.classList.add("ui-press--on-dark"))}),a.querySelectorAll('.stitch-island-card, .track-item, [role="slider"]:not(input)').forEach(e=>{e.classList.add("ui-press","ui-press--surface","ui-focus")}),a.querySelectorAll('a[href^="mailto:"], .cookie-text a, .empty-state a').forEach(e=>{e.classList.add("ui-link","ui-focus")}),a.querySelectorAll(".nav-link, .brand, .footer-links a, .stitch-faq-legal-links a, .user-name-link").forEach(e=>{e.classList.add("ui-dim","ui-focus")}),a.querySelectorAll('input:not([type="checkbox"]):not([type="radio"]):not([type="range"]), textarea, select').forEach(e=>{e.classList.add("ui-field")})}function Ln(a=document){let e=null;const t=u=>{var x;const g=u;if(g.pointerType==="mouse"&&g.button!==0)return;const f=g.target,y=(x=f==null?void 0:f.closest)==null?void 0:x.call(f,Pa);!y||!a.contains(y)||(e=y,Ms(y,g.clientX,g.clientY))},s=()=>{Oa(e),e=null},n=u=>{var x;const g=u;if(g.repeat)return;const f=g.target,y=(x=f==null?void 0:f.closest)==null?void 0:x.call(f,Pa);y&&(g.key===" "||g.key==="Enter")&&(g.type==="keydown"?Ms(y):Oa(y))},i=u=>{var y;const g=u.target,f=(y=g==null?void 0:g.closest)==null?void 0:y.call(g,Pa);f&&Oa(f)};a.addEventListener("pointerdown",t,{passive:!0}),window.addEventListener("pointerup",s,{passive:!0}),window.addEventListener("pointercancel",s,{passive:!0}),a.addEventListener("keydown",n),a.addEventListener("keyup",n),a.addEventListener("focusout",i);let o=!1;const c=document.getElementById("app")??document.body,m=new MutationObserver(()=>{o||(o=!0,requestAnimationFrame(()=>{o=!1,Rs(c)}))});return m.observe(c,{childList:!0,subtree:!0}),Rs(document),()=>{m.disconnect(),a.removeEventListener("pointerdown",t),window.removeEventListener("pointerup",s),window.removeEventListener("pointercancel",s),a.removeEventListener("keydown",n),a.removeEventListener("keyup",n),a.removeEventListener("focusout",i)}}const Mn=[".stitch-calc-section",".stitch-operator-strip",".stitch-faq-item",".stitch-balance-island",".stitch-admin-preview-island"].join(", ");function Rn(a){var n;if(typeof window>"u")return()=>{};const e=Array.from(a.querySelectorAll(Mn));if(e.length===0)return()=>{};if(((n=window.matchMedia)==null?void 0:n.call(window,"(prefers-reduced-motion: reduce)").matches)||typeof IntersectionObserver>"u")return e.forEach(i=>i.classList.add("is-visible")),()=>{};e.forEach(i=>{const o=i.getBoundingClientRect();i.classList.add("zk-reveal"),o.top<window.innerHeight*.96&&i.classList.add("is-visible")});const s=new IntersectionObserver(i=>{for(const o of i)o.isIntersecting&&(o.target.classList.add("is-visible"),s.unobserve(o.target))},{threshold:.08,rootMargin:"0px 0px -24px 0px"});return e.forEach(i=>{i.classList.contains("is-visible")||s.observe(i)}),()=>s.disconnect()}function Pn(a){a&&(a.classList.remove("is-spinning"),a.offsetWidth,a.classList.add("is-spinning"))}const en="zvukkadr_theme",Na="zvukkadr:theme-change";function tn(a){return a==="dark"?"dark":"light"}function Bt(){if(typeof document>"u")return"light";const a=document.documentElement.dataset.theme;if(a==="dark"||a==="light")return a;try{return tn(localStorage.getItem(en))}catch{return"light"}}function On(a){const e=tn(a);typeof document<"u"&&(document.documentElement.dataset.theme=e,document.documentElement.style.colorScheme=e);try{localStorage.setItem(en,e)}catch{}typeof window<"u"&&window.dispatchEvent(new CustomEvent(Na,{detail:e}))}function In(){const a=Bt()==="dark"?"light":"dark";return On(a),a}function qn(){const a=Bt();return typeof document<"u"&&(document.documentElement.dataset.theme=a,document.documentElement.style.colorScheme=a),a}const Ps="zk_cookie_accepted";function Bn(a){let e=!1;try{e=localStorage.getItem(Ps)==="1"}catch{e=!1}if(e){a.innerHTML="";return}a.innerHTML=`
    <div id="cookieBanner" class="cookie-banner" role="region" aria-label="Уведомление об использовании cookie">
      <div class="cookie-text">
        Мы используем технические cookie-файлы для работы авторизации и сохранения настроек студии.
        Подробнее в <a href="/legal/cookies" data-link>Политике cookie</a>.
      </div>
      <button id="acceptCookieBtn" type="button" class="btn btn-gold">Принять</button>
    </div>
  `;const t=a.querySelector("#acceptCookieBtn"),s=a.querySelector("#cookieBanner");t==null||t.addEventListener("click",()=>{try{localStorage.setItem(Ps,"1")}catch{}s==null||s.classList.add("is-hidden")})}class _e extends Error{constructor(t,s,n="API_ERROR",i=null){super(s);$e(this,"status");$e(this,"code");$e(this,"insufficientBalance");this.name="ApiError",this.status=t,this.code=n,this.insufficientBalance=i}}async function re(a,e){const t=new Headers(e==null?void 0:e.headers);(e==null?void 0:e.body)!==void 0&&!t.has("Content-Type")&&t.set("Content-Type","application/json");const s=await fetch(a,{...e,headers:t,credentials:"include"}),n=await s.text();let i=null;if(n)try{i=JSON.parse(n)}catch{i=null}if(!s.ok){const o=i&&typeof i=="object"?i:{},c=typeof o.error=="string"?o.error:"API_ERROR";if(s.status===402&&c==="INSUFFICIENT_BALANCE"){const u={error:"INSUFFICIENT_BALANCE",message:typeof o.message=="string"?o.message:"Недостаточно средств на балансе",requiredKopeks:typeof o.requiredKopeks=="number"?o.requiredKopeks:0,balanceKopeks:typeof o.balanceKopeks=="number"?o.balanceKopeks:0,paymentUrl:typeof o.paymentUrl=="string"?o.paymentUrl:""};throw new _e(s.status,u.message,c,u)}let m=typeof o.message=="string"?o.message:`Ошибка сервера (${s.status})`;if(Array.isArray(o.issues)&&o.issues.length>0){const u=o.issues[0];u&&typeof u.message=="string"&&(m=u.message)}throw new _e(s.status,m,c)}return i}const oe={getPublicConfig(){return re("/api/public/config")},getPublicFaq(){return re("/api/public/faq")},register(a){return re("/api/auth/register",{method:"POST",body:JSON.stringify(a)})},login(a){return re("/api/auth/login",{method:"POST",body:JSON.stringify(a)})},logout(){return re("/api/auth/logout",{method:"POST"})},getMe(){return re("/api/auth/me")},getOrders(){return re("/api/orders")},createOrder(a){return re("/api/orders",{method:"POST",body:JSON.stringify(a)})},getWalletTransactions(){return re("/api/wallet/transactions")},getAdminOverview(){return re("/api/admin/overview")},updateAdminSettings(a){return re("/api/admin/settings",{method:"PUT",body:JSON.stringify(a)})},updateAdminCalculator(a){return re("/api/admin/calculator",{method:"PUT",body:JSON.stringify(a)})},getAdminUsers(a=""){const e=new URLSearchParams({search:a});return re(`/api/admin/users?${e.toString()}`)},adjustUserBalance(a,e){return re(`/api/admin/users/${encodeURIComponent(a)}/balance`,{method:"POST",body:JSON.stringify(e)})},getAdminOrders(){return re("/api/admin/orders")},updateAdminOrder(a,e){return re(`/api/admin/orders/${encodeURIComponent(a)}`,{method:"PATCH",body:JSON.stringify(e)})},getAdminFaq(){return re("/api/admin/faq")},createAdminFaq(a){return re("/api/admin/faq",{method:"POST",body:JSON.stringify(a)})},updateAdminFaq(a,e){return re(`/api/admin/faq/${encodeURIComponent(a)}`,{method:"PUT",body:JSON.stringify(e)})},deleteAdminFaq(a){return re(`/api/admin/faq/${encodeURIComponent(a)}`,{method:"DELETE"})},getAdminAudit(){return re("/api/admin/audit")}},Nn={brandName:"ЗВУККАДР",operatorTelegramUrl:"https://t.me/zvukkadr_operator",paymentUrl:"https://t.me/zvukkadr_operator",paymentHint:"Для пополнения баланса перейдите по ссылке оплаты или напишите оператору.",contactEmail:"support@zvukkadr.ru",legalEntity:"ЗВУККАДР",calculator:{pricingMode:"per_word",wordPrice:1,minWords:5,minOrderRub:50,maxOrderRub:0,coefPoem:10,coefSong:25,coefClip:60,updatedAt:0}},ja=new Set,B={publicConfig:Nn,user:null,authReady:!1,currentPath:window.location.pathname||"/",studioSearchQuery:""};function jn(a){return ja.add(a),()=>{ja.delete(a)}}function Ka(){for(const a of ja)a(B)}function aa(a){B.user=a,B.authReady=!0,Ka()}function Os(a){B.publicConfig=a,Ka()}async function Fn(){try{const a=await oe.getPublicConfig();B.publicConfig=a,Ka()}catch{}}function p(a){return a.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ne(a){if(!a)return null;const e=a.trim();if(!e)return null;try{const t=new URL(e);return t.protocol==="https:"||t.protocol==="http:"?t.toString():null}catch{return null}}function Ie(a){const e=Math.max(0,Math.floor(a)),t=Math.floor(e/60),s=e%60;return`${String(t).padStart(2,"0")}:${String(s).padStart(2,"0")}`}function Un(a){const e=Math.max(0,a),t=Math.floor(e/60),s=Math.floor(e%60),n=Math.floor(e%1*24);return`${String(t).padStart(2,"0")}:${String(s).padStart(2,"0")}:${String(n).padStart(2,"0")}`}function It(a){const e=a<1e12?a*1e3:a,t=new Date(e);return Number.isNaN(t.getTime())?"—":t.toLocaleString("ru-RU",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"})}let ea=null;function I(a){const e=document.getElementById("toast");e&&(e.textContent=a,e.classList.add("is-visible"),ea!==null&&clearTimeout(ea),ea=setTimeout(()=>{e.classList.remove("is-visible"),ea=null},3200))}function Dn(a){const{publicConfig:e}=B,t=e.brandName.trim(),s=e.legalEntity.trim(),n=p(t),i=p(s),o=s.length>0&&s.toLowerCase()!==t.toLowerCase(),c=p(e.contactEmail),m=Ne(e.operatorTelegramUrl);a.innerHTML=`
    <footer class="site-footer">
      <div class="site-footer-inner">
        <div>
          <strong>${n}</strong>${o?` · ${i}`:""}
          ${c?` · <a href="mailto:${c}" style="color: var(--text-secondary); text-decoration: none;">${c}</a>`:""}
        </div>

        <nav class="footer-links" aria-label="Ссылки подвала">
          <a href="/faq" data-link>FAQ</a>
          <a href="/legal/terms" data-link>Пользовательское соглашение</a>
          <a href="/legal/privacy" data-link>Политика конфиденциальности</a>
          <a href="/legal/cookies" data-link>Политика cookie</a>
          ${m?`<a href="${p(m)}" target="_blank" rel="noopener noreferrer">Telegram оператора</a>`:""}
        </nav>
      </div>
    </footer>
  `}const Vn={poem:"Стих",song:"Песня",clip:"Видеоклип"};function sa(a){return Vn[a]}function Zn(a,e){switch(a){case"poem":return e.coefPoem;case"song":return e.coefSong;case"clip":return e.coefClip}}function zn(a){const e=a.trim();if(!e)return 0;const t=e.match(/[\p{L}\p{N}]+(?:[-'][\p{L}\p{N}]+)*/gu);return t?t.length:0}function Xa(a,e,t){const s=t.pricingMode??"per_word",n=zn(a),i=n===0?0:Math.max(t.minWords,n),o=Zn(e,t),c=t.wordPrice;if(s==="fixed"){let M=Math.max(t.minOrderRub,Math.round(o*100)/100);t.maxOrderRub>0&&(M=Math.min(t.maxOrderRub,M));const R=Math.round(M*100);return{pricingMode:s,rawWords:n,effectiveWords:i,coef:o,wordPrice:c,totalRub:M,totalKopeks:R,formulaText:`Фикс: ${he(M)}`}}if(i===0)return{pricingMode:s,rawWords:0,effectiveWords:0,coef:o,wordPrice:c,totalRub:0,totalKopeks:0,formulaText:`0 × ${o} = 0 ₽`};const m=i*c*o,u=Math.round(m*100)/100;let g=Math.max(t.minOrderRub,u);t.maxOrderRub>0&&(g=Math.min(t.maxOrderRub,g));const f=Math.round(g*100),x=`${c===1?`${i}`:`${i} × ${c}`} × ${o} = ${he(g)}`;return{pricingMode:s,rawWords:n,effectiveWords:i,coef:o,wordPrice:c,totalRub:g,totalKopeks:f,formulaText:x}}function he(a){const e=Math.abs(a-Math.round(a))>.001;return a.toLocaleString("ru-RU",{minimumFractionDigits:e?2:0,maximumFractionDigits:2})+" ₽"}function Hn(a,e){const{publicConfig:t,user:s,currentPath:n,studioSearchQuery:i}=B,o=p(t.brandName),c=n==="/studio",m=(s==null?void 0:s.role)==="admin",u=(H,ee,Q="")=>`<a href="${H}" data-link class="nav-link ${Q} ${n===H?"is-active":""}">${ee}</a>`,g=s?he(s.balanceRub):"0 ₽";a.innerHTML=`
    <header class="topbar">
      <div class="topbar-left">
        <a class="brand" href="/" data-link aria-label="${o}">
          <span class="brand-name">${o}</span>
        </a>

        <nav class="topbar-nav" aria-label="Основная навигация">
          ${u("/","главная")}
          ${u("/studio","студия")}
          ${u("/account","кабинет")}
          ${u("/faq","faq")}
          ${m?u("/admin","админ","nav-link-admin"):""}
        </nav>
      </div>

      ${c?`
        <div class="topbar-search">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input id="trackSearchInput" type="search" value="${p(i)}" placeholder="Поиск треков, жанров, текста..." autocomplete="off" aria-label="Поиск по библиотеке треков" />
        </div>
      `:""}

      <div class="topbar-right">
        <button id="themeToggleBtn" type="button" class="theme-toggle-btn" aria-label="Переключить тему" aria-pressed="${Bt()==="dark"}" title="Сменить тему">
          <svg class="icon-moon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
          </svg>
          <svg class="icon-sun" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" />
          </svg>
        </button>

        <div class="balance-pill" title="Текущий баланс">
          <span class="balance-label">Баланс:</span>
          <strong id="headerBalanceAmount">${p(g)}</strong>
          <button id="headerTopupBtn" type="button" class="balance-topup-btn">+ Пополнить</button>
        </div>

        ${s?`
          <div class="user-chip">
            <a href="/account" data-link class="user-name-link" title="${p(s.email)}">
              <span class="user-name-text">${p(s.displayName)}</span>
            </a>
            <button id="headerLogoutBtn" type="button" class="btn btn-subtle">Выйти</button>
          </div>
        `:`
          <div class="cta-cluster">
            <button id="headerLoginBtn" type="button" class="btn btn-gold">Войти</button>
            <button id="headerLoginArrowBtn" type="button" class="btn-arrow-disc btn-arrow-sm" aria-label="Войти">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M7 17L17 7" /><path d="M7 7h10v10" />
              </svg>
            </button>
          </div>
        `}

        <button id="mobileMenuBtn" type="button" class="mobile-menu-btn" aria-label="Открыть меню" aria-expanded="false">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
      </div>
    </header>

    <div id="mobileDrawer" class="mobile-drawer" aria-label="Мобильное меню">
      ${s?`
        <div class="mobile-drawer-user">
          <strong class="mobile-drawer-user-name">${p(s.displayName)}</strong>
          <span class="mobile-drawer-user-email">${p(s.email)}</span>
        </div>
      `:""}
      ${u("/","Главная")}
      ${u("/studio","Студия")}
      ${u("/account","Личный кабинет")}
      ${u("/faq","FAQ")}
      ${m?u("/admin","Админ-панель","nav-link-admin"):""}
    </div>
  `;const f=a.querySelector("#headerTopupBtn");f==null||f.addEventListener("click",()=>{if(!B.user){e.onOpenAuth("login");return}e.onOpenTopup()});const y=a.querySelector("#headerLoginBtn");y==null||y.addEventListener("click",()=>e.onOpenAuth("login"));const x=a.querySelector("#headerLoginArrowBtn");x==null||x.addEventListener("click",()=>e.onOpenAuth("login"));const M=a.querySelector("#headerLogoutBtn");M==null||M.addEventListener("click",async()=>{try{await oe.logout(),aa(null),I("Вы вышли из аккаунта"),(B.currentPath==="/account"||B.currentPath==="/admin")&&e.onNavigate("/")}catch{I("Не удалось выйти из аккаунта")}});const R=a.querySelector("#trackSearchInput");R&&e.onSearchInput&&R.addEventListener("input",()=>{var H;(H=e.onSearchInput)==null||H.call(e,R.value)});const j=a.querySelector("#mobileMenuBtn"),ae=a.querySelector("#mobileDrawer");j==null||j.addEventListener("click",()=>{const H=(ae==null?void 0:ae.classList.toggle("is-open"))??!1;j.setAttribute("aria-expanded",String(H))});const K=a.querySelector("#themeToggleBtn");K==null||K.addEventListener("click",()=>{const H=In();K.setAttribute("aria-pressed",String(H==="dark")),Pn(K)})}function Wn(a,e={}){var f,y;const{publicConfig:t,user:s}=B,n=e.paymentUrl||t.paymentUrl,i=Ne(n),o=Ne(t.operatorTelegramUrl),c=e.balanceKopeks!==void 0?e.balanceKopeks/100:(s==null?void 0:s.balanceRub)??0,m=e.requiredKopeks!==void 0?e.requiredKopeks/100:null;a.innerHTML=`
    <div id="topupModalBackdrop" class="modal-backdrop is-open" role="dialog" aria-modal="true" aria-labelledby="topupModalTitle">
      <div class="modal-dialog modal-dialog-sm">
        <div class="modal-head">
          <div>
            <h2 id="topupModalTitle">Пополнение баланса</h2>
            <p>Текущий баланс: <strong>${p(he(c))}</strong></p>
          </div>
          <button id="closeTopupModalBtn" type="button" class="modal-close" aria-label="Закрыть окно">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        ${m!==null?`<div class="form-error">Для этого заказа требуется ${p(he(m))}. Пополните баланс, чтобы продолжить.</div>`:""}

        <div class="card" style="padding: 14px; gap: 10px; background: var(--bg-elevated);">
          <div style="font-size: 13px; color: var(--text-secondary); line-height: 1.5;">
            ${p(t.paymentHint)}
          </div>
        </div>

        <div class="form-stack">
          ${i?`<a href="${p(i)}" target="_blank" rel="noopener noreferrer" class="btn-generate" style="text-decoration: none;">Перейти к оплате</a>`:""}
          ${o?`<a href="${p(o)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost" style="text-decoration: none; height: 40px;">Написать оператору в Telegram</a>`:""}
        </div>
      </div>
    </div>
  `;const u=()=>{a.innerHTML="",document.removeEventListener("keydown",g)},g=x=>{x.key==="Escape"&&u()};document.addEventListener("keydown",g),(f=a.querySelector("#closeTopupModalBtn"))==null||f.addEventListener("click",u),(y=a.querySelector("#topupModalBackdrop"))==null||y.addEventListener("click",x=>{x.target===x.currentTarget&&u()})}var Z;(function(a){a.assertEqual=n=>{};function e(n){}a.assertIs=e;function t(n){throw new Error}a.assertNever=t,a.arrayToEnum=n=>{const i={};for(const o of n)i[o]=o;return i},a.getValidEnumValues=n=>{const i=a.objectKeys(n).filter(c=>typeof n[n[c]]!="number"),o={};for(const c of i)o[c]=n[c];return a.objectValues(o)},a.objectValues=n=>a.objectKeys(n).map(function(i){return n[i]}),a.objectKeys=typeof Object.keys=="function"?n=>Object.keys(n):n=>{const i=[];for(const o in n)Object.prototype.hasOwnProperty.call(n,o)&&i.push(o);return i},a.find=(n,i)=>{for(const o of n)if(i(o))return o},a.isInteger=typeof Number.isInteger=="function"?n=>Number.isInteger(n):n=>typeof n=="number"&&Number.isFinite(n)&&Math.floor(n)===n;function s(n,i=" | "){return n.map(o=>typeof o=="string"?`'${o}'`:o).join(i)}a.joinValues=s,a.jsonStringifyReplacer=(n,i)=>typeof i=="bigint"?i.toString():i})(Z||(Z={}));var Is;(function(a){a.mergeShapes=(e,t)=>({...e,...t})})(Is||(Is={}));const S=Z.arrayToEnum(["string","nan","number","integer","float","boolean","date","bigint","symbol","function","undefined","null","array","object","unknown","promise","void","never","map","set"]),He=a=>{switch(typeof a){case"undefined":return S.undefined;case"string":return S.string;case"number":return Number.isNaN(a)?S.nan:S.number;case"boolean":return S.boolean;case"function":return S.function;case"bigint":return S.bigint;case"symbol":return S.symbol;case"object":return Array.isArray(a)?S.array:a===null?S.null:a.then&&typeof a.then=="function"&&a.catch&&typeof a.catch=="function"?S.promise:typeof Map<"u"&&a instanceof Map?S.map:typeof Set<"u"&&a instanceof Set?S.set:typeof Date<"u"&&a instanceof Date?S.date:S.object;default:return S.unknown}},b=Z.arrayToEnum(["invalid_type","invalid_literal","custom","invalid_union","invalid_union_discriminator","invalid_enum_value","unrecognized_keys","invalid_arguments","invalid_return_type","invalid_date","invalid_string","too_small","too_big","invalid_intersection_types","not_multiple_of","not_finite"]);class je extends Error{get errors(){return this.issues}constructor(e){super(),this.issues=[],this.addIssue=s=>{this.issues=[...this.issues,s]},this.addIssues=(s=[])=>{this.issues=[...this.issues,...s]};const t=new.target.prototype;Object.setPrototypeOf?Object.setPrototypeOf(this,t):this.__proto__=t,this.name="ZodError",this.issues=e}format(e){const t=e||function(i){return i.message},s={_errors:[]},n=i=>{for(const o of i.issues)if(o.code==="invalid_union")o.unionErrors.map(n);else if(o.code==="invalid_return_type")n(o.returnTypeError);else if(o.code==="invalid_arguments")n(o.argumentsError);else if(o.path.length===0)s._errors.push(t(o));else{let c=s,m=0;for(;m<o.path.length;){const u=o.path[m];m===o.path.length-1?(c[u]=c[u]||{_errors:[]},c[u]._errors.push(t(o))):c[u]=c[u]||{_errors:[]},c=c[u],m++}}};return n(this),s}static assert(e){if(!(e instanceof je))throw new Error(`Not a ZodError: ${e}`)}toString(){return this.message}get message(){return JSON.stringify(this.issues,Z.jsonStringifyReplacer,2)}get isEmpty(){return this.issues.length===0}flatten(e=t=>t.message){const t={},s=[];for(const n of this.issues)if(n.path.length>0){const i=n.path[0];t[i]=t[i]||[],t[i].push(e(n))}else s.push(e(n));return{formErrors:s,fieldErrors:t}}get formErrors(){return this.flatten()}}je.create=a=>new je(a);const Fa=(a,e)=>{let t;switch(a.code){case b.invalid_type:a.received===S.undefined?t="Required":t=`Expected ${a.expected}, received ${a.received}`;break;case b.invalid_literal:t=`Invalid literal value, expected ${JSON.stringify(a.expected,Z.jsonStringifyReplacer)}`;break;case b.unrecognized_keys:t=`Unrecognized key(s) in object: ${Z.joinValues(a.keys,", ")}`;break;case b.invalid_union:t="Invalid input";break;case b.invalid_union_discriminator:t=`Invalid discriminator value. Expected ${Z.joinValues(a.options)}`;break;case b.invalid_enum_value:t=`Invalid enum value. Expected ${Z.joinValues(a.options)}, received '${a.received}'`;break;case b.invalid_arguments:t="Invalid function arguments";break;case b.invalid_return_type:t="Invalid function return type";break;case b.invalid_date:t="Invalid date";break;case b.invalid_string:typeof a.validation=="object"?"includes"in a.validation?(t=`Invalid input: must include "${a.validation.includes}"`,typeof a.validation.position=="number"&&(t=`${t} at one or more positions greater than or equal to ${a.validation.position}`)):"startsWith"in a.validation?t=`Invalid input: must start with "${a.validation.startsWith}"`:"endsWith"in a.validation?t=`Invalid input: must end with "${a.validation.endsWith}"`:Z.assertNever(a.validation):a.validation!=="regex"?t=`Invalid ${a.validation}`:t="Invalid";break;case b.too_small:a.type==="array"?t=`Array must contain ${a.exact?"exactly":a.inclusive?"at least":"more than"} ${a.minimum} element(s)`:a.type==="string"?t=`String must contain ${a.exact?"exactly":a.inclusive?"at least":"over"} ${a.minimum} character(s)`:a.type==="number"?t=`Number must be ${a.exact?"exactly equal to ":a.inclusive?"greater than or equal to ":"greater than "}${a.minimum}`:a.type==="bigint"?t=`Number must be ${a.exact?"exactly equal to ":a.inclusive?"greater than or equal to ":"greater than "}${a.minimum}`:a.type==="date"?t=`Date must be ${a.exact?"exactly equal to ":a.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(a.minimum))}`:t="Invalid input";break;case b.too_big:a.type==="array"?t=`Array must contain ${a.exact?"exactly":a.inclusive?"at most":"less than"} ${a.maximum} element(s)`:a.type==="string"?t=`String must contain ${a.exact?"exactly":a.inclusive?"at most":"under"} ${a.maximum} character(s)`:a.type==="number"?t=`Number must be ${a.exact?"exactly":a.inclusive?"less than or equal to":"less than"} ${a.maximum}`:a.type==="bigint"?t=`BigInt must be ${a.exact?"exactly":a.inclusive?"less than or equal to":"less than"} ${a.maximum}`:a.type==="date"?t=`Date must be ${a.exact?"exactly":a.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(a.maximum))}`:t="Invalid input";break;case b.custom:t="Invalid input";break;case b.invalid_intersection_types:t="Intersection results could not be merged";break;case b.not_multiple_of:t=`Number must be a multiple of ${a.multipleOf}`;break;case b.not_finite:t="Number must be finite";break;default:t=e.defaultError,Z.assertNever(a)}return{message:t}};let Gn=Fa;function Kn(){return Gn}const Xn=a=>{const{data:e,path:t,errorMaps:s,issueData:n}=a,i=[...t,...n.path||[]],o={...n,path:i};if(n.message!==void 0)return{...n,path:i,message:n.message};let c="";const m=s.filter(u=>!!u).slice().reverse();for(const u of m)c=u(o,{data:e,defaultError:c}).message;return{...n,path:i,message:c}};function w(a,e){const t=Kn(),s=Xn({issueData:e,data:a.data,path:a.path,errorMaps:[a.common.contextualErrorMap,a.schemaErrorMap,t,t===Fa?void 0:Fa].filter(n=>!!n)});a.common.issues.push(s)}class Te{constructor(){this.value="valid"}dirty(){this.value==="valid"&&(this.value="dirty")}abort(){this.value!=="aborted"&&(this.value="aborted")}static mergeArray(e,t){const s=[];for(const n of t){if(n.status==="aborted")return P;n.status==="dirty"&&e.dirty(),s.push(n.value)}return{status:e.value,value:s}}static async mergeObjectAsync(e,t){const s=[];for(const n of t){const i=await n.key,o=await n.value;s.push({key:i,value:o})}return Te.mergeObjectSync(e,s)}static mergeObjectSync(e,t){const s={};for(const n of t){const{key:i,value:o}=n;if(i.status==="aborted"||o.status==="aborted")return P;i.status==="dirty"&&e.dirty(),o.status==="dirty"&&e.dirty(),i.value!=="__proto__"&&(typeof o.value<"u"||n.alwaysSet)&&(s[i.value]=o.value)}return{status:e.value,value:s}}}const P=Object.freeze({status:"aborted"}),Ot=a=>({status:"dirty",value:a}),Ae=a=>({status:"valid",value:a}),qs=a=>a.status==="aborted",Bs=a=>a.status==="dirty",kt=a=>a.status==="valid",na=a=>typeof Promise<"u"&&a instanceof Promise;var E;(function(a){a.errToObj=e=>typeof e=="string"?{message:e}:e||{},a.toString=e=>typeof e=="string"?e:e==null?void 0:e.message})(E||(E={}));class Xe{constructor(e,t,s,n){this._cachedPath=[],this.parent=e,this.data=t,this._path=s,this._key=n}get path(){return this._cachedPath.length||(Array.isArray(this._key)?this._cachedPath.push(...this._path,...this._key):this._cachedPath.push(...this._path,this._key)),this._cachedPath}}const Ns=(a,e)=>{if(kt(e))return{success:!0,data:e.value};if(!a.common.issues.length)throw new Error("Validation failed but no issues detected.");return{success:!1,get error(){if(this._error)return this._error;const t=new je(a.common.issues);return this._error=t,this._error}}};function q(a){if(!a)return{};const{errorMap:e,invalid_type_error:t,required_error:s,description:n}=a;if(e&&(t||s))throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);return e?{errorMap:e,description:n}:{errorMap:(o,c)=>{const{message:m}=a;return o.code==="invalid_enum_value"?{message:m??c.defaultError}:typeof c.data>"u"?{message:m??s??c.defaultError}:o.code!=="invalid_type"?{message:c.defaultError}:{message:m??t??c.defaultError}},description:n}}class D{get description(){return this._def.description}_getType(e){return He(e.data)}_getOrReturnCtx(e,t){return t||{common:e.parent.common,data:e.data,parsedType:He(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}_processInputParams(e){return{status:new Te,ctx:{common:e.parent.common,data:e.data,parsedType:He(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}}_parseSync(e){const t=this._parse(e);if(na(t))throw new Error("Synchronous parse encountered promise.");return t}_parseAsync(e){const t=this._parse(e);return Promise.resolve(t)}parse(e,t){const s=this.safeParse(e,t);if(s.success)return s.data;throw s.error}safeParse(e,t){const s={common:{issues:[],async:(t==null?void 0:t.async)??!1,contextualErrorMap:t==null?void 0:t.errorMap},path:(t==null?void 0:t.path)||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:He(e)},n=this._parseSync({data:e,path:s.path,parent:s});return Ns(s,n)}"~validate"(e){var s,n;const t={common:{issues:[],async:!!this["~standard"].async},path:[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:He(e)};if(!this["~standard"].async)try{const i=this._parseSync({data:e,path:[],parent:t});return kt(i)?{value:i.value}:{issues:t.common.issues}}catch(i){(n=(s=i==null?void 0:i.message)==null?void 0:s.toLowerCase())!=null&&n.includes("encountered")&&(this["~standard"].async=!0),t.common={issues:[],async:!0}}return this._parseAsync({data:e,path:[],parent:t}).then(i=>kt(i)?{value:i.value}:{issues:t.common.issues})}async parseAsync(e,t){const s=await this.safeParseAsync(e,t);if(s.success)return s.data;throw s.error}async safeParseAsync(e,t){const s={common:{issues:[],contextualErrorMap:t==null?void 0:t.errorMap,async:!0},path:(t==null?void 0:t.path)||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:He(e)},n=this._parse({data:e,path:s.path,parent:s}),i=await(na(n)?n:Promise.resolve(n));return Ns(s,i)}refine(e,t){const s=n=>typeof t=="string"||typeof t>"u"?{message:t}:typeof t=="function"?t(n):t;return this._refinement((n,i)=>{const o=e(n),c=()=>i.addIssue({code:b.custom,...s(n)});return typeof Promise<"u"&&o instanceof Promise?o.then(m=>m?!0:(c(),!1)):o?!0:(c(),!1)})}refinement(e,t){return this._refinement((s,n)=>e(s)?!0:(n.addIssue(typeof t=="function"?t(s,n):t),!1))}_refinement(e){return new Tt({schema:this,typeName:O.ZodEffects,effect:{type:"refinement",refinement:e}})}superRefine(e){return this._refinement(e)}constructor(e){this.spa=this.safeParseAsync,this._def=e,this.parse=this.parse.bind(this),this.safeParse=this.safeParse.bind(this),this.parseAsync=this.parseAsync.bind(this),this.safeParseAsync=this.safeParseAsync.bind(this),this.spa=this.spa.bind(this),this.refine=this.refine.bind(this),this.refinement=this.refinement.bind(this),this.superRefine=this.superRefine.bind(this),this.optional=this.optional.bind(this),this.nullable=this.nullable.bind(this),this.nullish=this.nullish.bind(this),this.array=this.array.bind(this),this.promise=this.promise.bind(this),this.or=this.or.bind(this),this.and=this.and.bind(this),this.transform=this.transform.bind(this),this.brand=this.brand.bind(this),this.default=this.default.bind(this),this.catch=this.catch.bind(this),this.describe=this.describe.bind(this),this.pipe=this.pipe.bind(this),this.readonly=this.readonly.bind(this),this.isNullable=this.isNullable.bind(this),this.isOptional=this.isOptional.bind(this),this["~standard"]={version:1,vendor:"zod",validate:t=>this["~validate"](t)}}optional(){return Ge.create(this,this._def)}nullable(){return St.create(this,this._def)}nullish(){return this.nullable().optional()}array(){return Be.create(this)}promise(){return la.create(this,this._def)}or(e){return ra.create([this,e],this._def)}and(e){return oa.create(this,e,this._def)}transform(e){return new Tt({...q(this._def),schema:this,typeName:O.ZodEffects,effect:{type:"transform",transform:e}})}default(e){const t=typeof e=="function"?e:()=>e;return new Za({...q(this._def),innerType:this,defaultValue:t,typeName:O.ZodDefault})}brand(){return new yi({typeName:O.ZodBranded,type:this,...q(this._def)})}catch(e){const t=typeof e=="function"?e:()=>e;return new za({...q(this._def),innerType:this,catchValue:t,typeName:O.ZodCatch})}describe(e){const t=this.constructor;return new t({...this._def,description:e})}pipe(e){return Ya.create(this,e)}readonly(){return Ha.create(this)}isOptional(){return this.safeParse(void 0).success}isNullable(){return this.safeParse(null).success}}const Yn=/^c[^\s-]{8,}$/i,Qn=/^[0-9a-z]+$/,Jn=/^[0-9A-HJKMNP-TV-Z]{26}$/i,ei=/^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,ti=/^[a-z0-9_-]{21}$/i,ai=/^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/,si=/^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,ni=/^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i,ii="^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";let Ia;const ri=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,oi=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/,li=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/,ci=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,di=/^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,ui=/^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/,an="((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",mi=new RegExp(`^${an}$`);function sn(a){let e="[0-5]\\d";a.precision?e=`${e}\\.\\d{${a.precision}}`:a.precision==null&&(e=`${e}(\\.\\d+)?`);const t=a.precision?"+":"?";return`([01]\\d|2[0-3]):[0-5]\\d(:${e})${t}`}function pi(a){return new RegExp(`^${sn(a)}$`)}function fi(a){let e=`${an}T${sn(a)}`;const t=[];return t.push(a.local?"Z?":"Z"),a.offset&&t.push("([+-]\\d{2}:?\\d{2})"),e=`${e}(${t.join("|")})`,new RegExp(`^${e}$`)}function hi(a,e){return!!((e==="v4"||!e)&&ri.test(a)||(e==="v6"||!e)&&li.test(a))}function vi(a,e){if(!ai.test(a))return!1;try{const[t]=a.split(".");if(!t)return!1;const s=t.replace(/-/g,"+").replace(/_/g,"/").padEnd(t.length+(4-t.length%4)%4,"="),n=JSON.parse(atob(s));return!(typeof n!="object"||n===null||"typ"in n&&(n==null?void 0:n.typ)!=="JWT"||!n.alg||e&&n.alg!==e)}catch{return!1}}function gi(a,e){return!!((e==="v4"||!e)&&oi.test(a)||(e==="v6"||!e)&&ci.test(a))}class We extends D{_parse(e){if(this._def.coerce&&(e.data=String(e.data)),this._getType(e)!==S.string){const i=this._getOrReturnCtx(e);return w(i,{code:b.invalid_type,expected:S.string,received:i.parsedType}),P}const s=new Te;let n;for(const i of this._def.checks)if(i.kind==="min")e.data.length<i.value&&(n=this._getOrReturnCtx(e,n),w(n,{code:b.too_small,minimum:i.value,type:"string",inclusive:!0,exact:!1,message:i.message}),s.dirty());else if(i.kind==="max")e.data.length>i.value&&(n=this._getOrReturnCtx(e,n),w(n,{code:b.too_big,maximum:i.value,type:"string",inclusive:!0,exact:!1,message:i.message}),s.dirty());else if(i.kind==="length"){const o=e.data.length>i.value,c=e.data.length<i.value;(o||c)&&(n=this._getOrReturnCtx(e,n),o?w(n,{code:b.too_big,maximum:i.value,type:"string",inclusive:!0,exact:!0,message:i.message}):c&&w(n,{code:b.too_small,minimum:i.value,type:"string",inclusive:!0,exact:!0,message:i.message}),s.dirty())}else if(i.kind==="email")ni.test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"email",code:b.invalid_string,message:i.message}),s.dirty());else if(i.kind==="emoji")Ia||(Ia=new RegExp(ii,"u")),Ia.test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"emoji",code:b.invalid_string,message:i.message}),s.dirty());else if(i.kind==="uuid")ei.test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"uuid",code:b.invalid_string,message:i.message}),s.dirty());else if(i.kind==="nanoid")ti.test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"nanoid",code:b.invalid_string,message:i.message}),s.dirty());else if(i.kind==="cuid")Yn.test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"cuid",code:b.invalid_string,message:i.message}),s.dirty());else if(i.kind==="cuid2")Qn.test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"cuid2",code:b.invalid_string,message:i.message}),s.dirty());else if(i.kind==="ulid")Jn.test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"ulid",code:b.invalid_string,message:i.message}),s.dirty());else if(i.kind==="url")try{new URL(e.data)}catch{n=this._getOrReturnCtx(e,n),w(n,{validation:"url",code:b.invalid_string,message:i.message}),s.dirty()}else i.kind==="regex"?(i.regex.lastIndex=0,i.regex.test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"regex",code:b.invalid_string,message:i.message}),s.dirty())):i.kind==="trim"?e.data=e.data.trim():i.kind==="includes"?e.data.includes(i.value,i.position)||(n=this._getOrReturnCtx(e,n),w(n,{code:b.invalid_string,validation:{includes:i.value,position:i.position},message:i.message}),s.dirty()):i.kind==="toLowerCase"?e.data=e.data.toLowerCase():i.kind==="toUpperCase"?e.data=e.data.toUpperCase():i.kind==="startsWith"?e.data.startsWith(i.value)||(n=this._getOrReturnCtx(e,n),w(n,{code:b.invalid_string,validation:{startsWith:i.value},message:i.message}),s.dirty()):i.kind==="endsWith"?e.data.endsWith(i.value)||(n=this._getOrReturnCtx(e,n),w(n,{code:b.invalid_string,validation:{endsWith:i.value},message:i.message}),s.dirty()):i.kind==="datetime"?fi(i).test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{code:b.invalid_string,validation:"datetime",message:i.message}),s.dirty()):i.kind==="date"?mi.test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{code:b.invalid_string,validation:"date",message:i.message}),s.dirty()):i.kind==="time"?pi(i).test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{code:b.invalid_string,validation:"time",message:i.message}),s.dirty()):i.kind==="duration"?si.test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"duration",code:b.invalid_string,message:i.message}),s.dirty()):i.kind==="ip"?hi(e.data,i.version)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"ip",code:b.invalid_string,message:i.message}),s.dirty()):i.kind==="jwt"?vi(e.data,i.alg)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"jwt",code:b.invalid_string,message:i.message}),s.dirty()):i.kind==="cidr"?gi(e.data,i.version)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"cidr",code:b.invalid_string,message:i.message}),s.dirty()):i.kind==="base64"?di.test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"base64",code:b.invalid_string,message:i.message}),s.dirty()):i.kind==="base64url"?ui.test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"base64url",code:b.invalid_string,message:i.message}),s.dirty()):Z.assertNever(i);return{status:s.value,value:e.data}}_regex(e,t,s){return this.refinement(n=>e.test(n),{validation:t,code:b.invalid_string,...E.errToObj(s)})}_addCheck(e){return new We({...this._def,checks:[...this._def.checks,e]})}email(e){return this._addCheck({kind:"email",...E.errToObj(e)})}url(e){return this._addCheck({kind:"url",...E.errToObj(e)})}emoji(e){return this._addCheck({kind:"emoji",...E.errToObj(e)})}uuid(e){return this._addCheck({kind:"uuid",...E.errToObj(e)})}nanoid(e){return this._addCheck({kind:"nanoid",...E.errToObj(e)})}cuid(e){return this._addCheck({kind:"cuid",...E.errToObj(e)})}cuid2(e){return this._addCheck({kind:"cuid2",...E.errToObj(e)})}ulid(e){return this._addCheck({kind:"ulid",...E.errToObj(e)})}base64(e){return this._addCheck({kind:"base64",...E.errToObj(e)})}base64url(e){return this._addCheck({kind:"base64url",...E.errToObj(e)})}jwt(e){return this._addCheck({kind:"jwt",...E.errToObj(e)})}ip(e){return this._addCheck({kind:"ip",...E.errToObj(e)})}cidr(e){return this._addCheck({kind:"cidr",...E.errToObj(e)})}datetime(e){return typeof e=="string"?this._addCheck({kind:"datetime",precision:null,offset:!1,local:!1,message:e}):this._addCheck({kind:"datetime",precision:typeof(e==null?void 0:e.precision)>"u"?null:e==null?void 0:e.precision,offset:(e==null?void 0:e.offset)??!1,local:(e==null?void 0:e.local)??!1,...E.errToObj(e==null?void 0:e.message)})}date(e){return this._addCheck({kind:"date",message:e})}time(e){return typeof e=="string"?this._addCheck({kind:"time",precision:null,message:e}):this._addCheck({kind:"time",precision:typeof(e==null?void 0:e.precision)>"u"?null:e==null?void 0:e.precision,...E.errToObj(e==null?void 0:e.message)})}duration(e){return this._addCheck({kind:"duration",...E.errToObj(e)})}regex(e,t){return this._addCheck({kind:"regex",regex:e,...E.errToObj(t)})}includes(e,t){return this._addCheck({kind:"includes",value:e,position:t==null?void 0:t.position,...E.errToObj(t==null?void 0:t.message)})}startsWith(e,t){return this._addCheck({kind:"startsWith",value:e,...E.errToObj(t)})}endsWith(e,t){return this._addCheck({kind:"endsWith",value:e,...E.errToObj(t)})}min(e,t){return this._addCheck({kind:"min",value:e,...E.errToObj(t)})}max(e,t){return this._addCheck({kind:"max",value:e,...E.errToObj(t)})}length(e,t){return this._addCheck({kind:"length",value:e,...E.errToObj(t)})}nonempty(e){return this.min(1,E.errToObj(e))}trim(){return new We({...this._def,checks:[...this._def.checks,{kind:"trim"}]})}toLowerCase(){return new We({...this._def,checks:[...this._def.checks,{kind:"toLowerCase"}]})}toUpperCase(){return new We({...this._def,checks:[...this._def.checks,{kind:"toUpperCase"}]})}get isDatetime(){return!!this._def.checks.find(e=>e.kind==="datetime")}get isDate(){return!!this._def.checks.find(e=>e.kind==="date")}get isTime(){return!!this._def.checks.find(e=>e.kind==="time")}get isDuration(){return!!this._def.checks.find(e=>e.kind==="duration")}get isEmail(){return!!this._def.checks.find(e=>e.kind==="email")}get isURL(){return!!this._def.checks.find(e=>e.kind==="url")}get isEmoji(){return!!this._def.checks.find(e=>e.kind==="emoji")}get isUUID(){return!!this._def.checks.find(e=>e.kind==="uuid")}get isNANOID(){return!!this._def.checks.find(e=>e.kind==="nanoid")}get isCUID(){return!!this._def.checks.find(e=>e.kind==="cuid")}get isCUID2(){return!!this._def.checks.find(e=>e.kind==="cuid2")}get isULID(){return!!this._def.checks.find(e=>e.kind==="ulid")}get isIP(){return!!this._def.checks.find(e=>e.kind==="ip")}get isCIDR(){return!!this._def.checks.find(e=>e.kind==="cidr")}get isBase64(){return!!this._def.checks.find(e=>e.kind==="base64")}get isBase64url(){return!!this._def.checks.find(e=>e.kind==="base64url")}get minLength(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxLength(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}}We.create=a=>new We({checks:[],typeName:O.ZodString,coerce:(a==null?void 0:a.coerce)??!1,...q(a)});function bi(a,e){const t=(a.toString().split(".")[1]||"").length,s=(e.toString().split(".")[1]||"").length,n=t>s?t:s,i=Number.parseInt(a.toFixed(n).replace(".","")),o=Number.parseInt(e.toFixed(n).replace(".",""));return i%o/10**n}class wt extends D{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte,this.step=this.multipleOf}_parse(e){if(this._def.coerce&&(e.data=Number(e.data)),this._getType(e)!==S.number){const i=this._getOrReturnCtx(e);return w(i,{code:b.invalid_type,expected:S.number,received:i.parsedType}),P}let s;const n=new Te;for(const i of this._def.checks)i.kind==="int"?Z.isInteger(e.data)||(s=this._getOrReturnCtx(e,s),w(s,{code:b.invalid_type,expected:"integer",received:"float",message:i.message}),n.dirty()):i.kind==="min"?(i.inclusive?e.data<i.value:e.data<=i.value)&&(s=this._getOrReturnCtx(e,s),w(s,{code:b.too_small,minimum:i.value,type:"number",inclusive:i.inclusive,exact:!1,message:i.message}),n.dirty()):i.kind==="max"?(i.inclusive?e.data>i.value:e.data>=i.value)&&(s=this._getOrReturnCtx(e,s),w(s,{code:b.too_big,maximum:i.value,type:"number",inclusive:i.inclusive,exact:!1,message:i.message}),n.dirty()):i.kind==="multipleOf"?bi(e.data,i.value)!==0&&(s=this._getOrReturnCtx(e,s),w(s,{code:b.not_multiple_of,multipleOf:i.value,message:i.message}),n.dirty()):i.kind==="finite"?Number.isFinite(e.data)||(s=this._getOrReturnCtx(e,s),w(s,{code:b.not_finite,message:i.message}),n.dirty()):Z.assertNever(i);return{status:n.value,value:e.data}}gte(e,t){return this.setLimit("min",e,!0,E.toString(t))}gt(e,t){return this.setLimit("min",e,!1,E.toString(t))}lte(e,t){return this.setLimit("max",e,!0,E.toString(t))}lt(e,t){return this.setLimit("max",e,!1,E.toString(t))}setLimit(e,t,s,n){return new wt({...this._def,checks:[...this._def.checks,{kind:e,value:t,inclusive:s,message:E.toString(n)}]})}_addCheck(e){return new wt({...this._def,checks:[...this._def.checks,e]})}int(e){return this._addCheck({kind:"int",message:E.toString(e)})}positive(e){return this._addCheck({kind:"min",value:0,inclusive:!1,message:E.toString(e)})}negative(e){return this._addCheck({kind:"max",value:0,inclusive:!1,message:E.toString(e)})}nonpositive(e){return this._addCheck({kind:"max",value:0,inclusive:!0,message:E.toString(e)})}nonnegative(e){return this._addCheck({kind:"min",value:0,inclusive:!0,message:E.toString(e)})}multipleOf(e,t){return this._addCheck({kind:"multipleOf",value:e,message:E.toString(t)})}finite(e){return this._addCheck({kind:"finite",message:E.toString(e)})}safe(e){return this._addCheck({kind:"min",inclusive:!0,value:Number.MIN_SAFE_INTEGER,message:E.toString(e)})._addCheck({kind:"max",inclusive:!0,value:Number.MAX_SAFE_INTEGER,message:E.toString(e)})}get minValue(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxValue(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}get isInt(){return!!this._def.checks.find(e=>e.kind==="int"||e.kind==="multipleOf"&&Z.isInteger(e.value))}get isFinite(){let e=null,t=null;for(const s of this._def.checks){if(s.kind==="finite"||s.kind==="int"||s.kind==="multipleOf")return!0;s.kind==="min"?(t===null||s.value>t)&&(t=s.value):s.kind==="max"&&(e===null||s.value<e)&&(e=s.value)}return Number.isFinite(t)&&Number.isFinite(e)}}wt.create=a=>new wt({checks:[],typeName:O.ZodNumber,coerce:(a==null?void 0:a.coerce)||!1,...q(a)});class Nt extends D{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte}_parse(e){if(this._def.coerce)try{e.data=BigInt(e.data)}catch{return this._getInvalidInput(e)}if(this._getType(e)!==S.bigint)return this._getInvalidInput(e);let s;const n=new Te;for(const i of this._def.checks)i.kind==="min"?(i.inclusive?e.data<i.value:e.data<=i.value)&&(s=this._getOrReturnCtx(e,s),w(s,{code:b.too_small,type:"bigint",minimum:i.value,inclusive:i.inclusive,message:i.message}),n.dirty()):i.kind==="max"?(i.inclusive?e.data>i.value:e.data>=i.value)&&(s=this._getOrReturnCtx(e,s),w(s,{code:b.too_big,type:"bigint",maximum:i.value,inclusive:i.inclusive,message:i.message}),n.dirty()):i.kind==="multipleOf"?e.data%i.value!==BigInt(0)&&(s=this._getOrReturnCtx(e,s),w(s,{code:b.not_multiple_of,multipleOf:i.value,message:i.message}),n.dirty()):Z.assertNever(i);return{status:n.value,value:e.data}}_getInvalidInput(e){const t=this._getOrReturnCtx(e);return w(t,{code:b.invalid_type,expected:S.bigint,received:t.parsedType}),P}gte(e,t){return this.setLimit("min",e,!0,E.toString(t))}gt(e,t){return this.setLimit("min",e,!1,E.toString(t))}lte(e,t){return this.setLimit("max",e,!0,E.toString(t))}lt(e,t){return this.setLimit("max",e,!1,E.toString(t))}setLimit(e,t,s,n){return new Nt({...this._def,checks:[...this._def.checks,{kind:e,value:t,inclusive:s,message:E.toString(n)}]})}_addCheck(e){return new Nt({...this._def,checks:[...this._def.checks,e]})}positive(e){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!1,message:E.toString(e)})}negative(e){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!1,message:E.toString(e)})}nonpositive(e){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!0,message:E.toString(e)})}nonnegative(e){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!0,message:E.toString(e)})}multipleOf(e,t){return this._addCheck({kind:"multipleOf",value:e,message:E.toString(t)})}get minValue(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxValue(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}}Nt.create=a=>new Nt({checks:[],typeName:O.ZodBigInt,coerce:(a==null?void 0:a.coerce)??!1,...q(a)});class Ua extends D{_parse(e){if(this._def.coerce&&(e.data=!!e.data),this._getType(e)!==S.boolean){const s=this._getOrReturnCtx(e);return w(s,{code:b.invalid_type,expected:S.boolean,received:s.parsedType}),P}return Ae(e.data)}}Ua.create=a=>new Ua({typeName:O.ZodBoolean,coerce:(a==null?void 0:a.coerce)||!1,...q(a)});class ia extends D{_parse(e){if(this._def.coerce&&(e.data=new Date(e.data)),this._getType(e)!==S.date){const i=this._getOrReturnCtx(e);return w(i,{code:b.invalid_type,expected:S.date,received:i.parsedType}),P}if(Number.isNaN(e.data.getTime())){const i=this._getOrReturnCtx(e);return w(i,{code:b.invalid_date}),P}const s=new Te;let n;for(const i of this._def.checks)i.kind==="min"?e.data.getTime()<i.value&&(n=this._getOrReturnCtx(e,n),w(n,{code:b.too_small,message:i.message,inclusive:!0,exact:!1,minimum:i.value,type:"date"}),s.dirty()):i.kind==="max"?e.data.getTime()>i.value&&(n=this._getOrReturnCtx(e,n),w(n,{code:b.too_big,message:i.message,inclusive:!0,exact:!1,maximum:i.value,type:"date"}),s.dirty()):Z.assertNever(i);return{status:s.value,value:new Date(e.data.getTime())}}_addCheck(e){return new ia({...this._def,checks:[...this._def.checks,e]})}min(e,t){return this._addCheck({kind:"min",value:e.getTime(),message:E.toString(t)})}max(e,t){return this._addCheck({kind:"max",value:e.getTime(),message:E.toString(t)})}get minDate(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e!=null?new Date(e):null}get maxDate(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e!=null?new Date(e):null}}ia.create=a=>new ia({checks:[],coerce:(a==null?void 0:a.coerce)||!1,typeName:O.ZodDate,...q(a)});class js extends D{_parse(e){if(this._getType(e)!==S.symbol){const s=this._getOrReturnCtx(e);return w(s,{code:b.invalid_type,expected:S.symbol,received:s.parsedType}),P}return Ae(e.data)}}js.create=a=>new js({typeName:O.ZodSymbol,...q(a)});class Fs extends D{_parse(e){if(this._getType(e)!==S.undefined){const s=this._getOrReturnCtx(e);return w(s,{code:b.invalid_type,expected:S.undefined,received:s.parsedType}),P}return Ae(e.data)}}Fs.create=a=>new Fs({typeName:O.ZodUndefined,...q(a)});class Us extends D{_parse(e){if(this._getType(e)!==S.null){const s=this._getOrReturnCtx(e);return w(s,{code:b.invalid_type,expected:S.null,received:s.parsedType}),P}return Ae(e.data)}}Us.create=a=>new Us({typeName:O.ZodNull,...q(a)});class Ds extends D{constructor(){super(...arguments),this._any=!0}_parse(e){return Ae(e.data)}}Ds.create=a=>new Ds({typeName:O.ZodAny,...q(a)});class Vs extends D{constructor(){super(...arguments),this._unknown=!0}_parse(e){return Ae(e.data)}}Vs.create=a=>new Vs({typeName:O.ZodUnknown,...q(a)});class Ye extends D{_parse(e){const t=this._getOrReturnCtx(e);return w(t,{code:b.invalid_type,expected:S.never,received:t.parsedType}),P}}Ye.create=a=>new Ye({typeName:O.ZodNever,...q(a)});class Zs extends D{_parse(e){if(this._getType(e)!==S.undefined){const s=this._getOrReturnCtx(e);return w(s,{code:b.invalid_type,expected:S.void,received:s.parsedType}),P}return Ae(e.data)}}Zs.create=a=>new Zs({typeName:O.ZodVoid,...q(a)});class Be extends D{_parse(e){const{ctx:t,status:s}=this._processInputParams(e),n=this._def;if(t.parsedType!==S.array)return w(t,{code:b.invalid_type,expected:S.array,received:t.parsedType}),P;if(n.exactLength!==null){const o=t.data.length>n.exactLength.value,c=t.data.length<n.exactLength.value;(o||c)&&(w(t,{code:o?b.too_big:b.too_small,minimum:c?n.exactLength.value:void 0,maximum:o?n.exactLength.value:void 0,type:"array",inclusive:!0,exact:!0,message:n.exactLength.message}),s.dirty())}if(n.minLength!==null&&t.data.length<n.minLength.value&&(w(t,{code:b.too_small,minimum:n.minLength.value,type:"array",inclusive:!0,exact:!1,message:n.minLength.message}),s.dirty()),n.maxLength!==null&&t.data.length>n.maxLength.value&&(w(t,{code:b.too_big,maximum:n.maxLength.value,type:"array",inclusive:!0,exact:!1,message:n.maxLength.message}),s.dirty()),t.common.async)return Promise.all([...t.data].map((o,c)=>n.type._parseAsync(new Xe(t,o,t.path,c)))).then(o=>Te.mergeArray(s,o));const i=[...t.data].map((o,c)=>n.type._parseSync(new Xe(t,o,t.path,c)));return Te.mergeArray(s,i)}get element(){return this._def.type}min(e,t){return new Be({...this._def,minLength:{value:e,message:E.toString(t)}})}max(e,t){return new Be({...this._def,maxLength:{value:e,message:E.toString(t)}})}length(e,t){return new Be({...this._def,exactLength:{value:e,message:E.toString(t)}})}nonempty(e){return this.min(1,e)}}Be.create=(a,e)=>new Be({type:a,minLength:null,maxLength:null,exactLength:null,typeName:O.ZodArray,...q(e)});function xt(a){if(a instanceof le){const e={};for(const t in a.shape){const s=a.shape[t];e[t]=Ge.create(xt(s))}return new le({...a._def,shape:()=>e})}else return a instanceof Be?new Be({...a._def,type:xt(a.element)}):a instanceof Ge?Ge.create(xt(a.unwrap())):a instanceof St?St.create(xt(a.unwrap())):a instanceof it?it.create(a.items.map(e=>xt(e))):a}class le extends D{constructor(){super(...arguments),this._cached=null,this.nonstrict=this.passthrough,this.augment=this.extend}_getCached(){if(this._cached!==null)return this._cached;const e=this._def.shape(),t=Z.objectKeys(e);return this._cached={shape:e,keys:t},this._cached}_parse(e){if(this._getType(e)!==S.object){const u=this._getOrReturnCtx(e);return w(u,{code:b.invalid_type,expected:S.object,received:u.parsedType}),P}const{status:s,ctx:n}=this._processInputParams(e),{shape:i,keys:o}=this._getCached(),c=[];if(!(this._def.catchall instanceof Ye&&this._def.unknownKeys==="strip"))for(const u in n.data)o.includes(u)||c.push(u);const m=[];for(const u of o){const g=i[u],f=n.data[u];m.push({key:{status:"valid",value:u},value:g._parse(new Xe(n,f,n.path,u)),alwaysSet:u in n.data})}if(this._def.catchall instanceof Ye){const u=this._def.unknownKeys;if(u==="passthrough")for(const g of c)m.push({key:{status:"valid",value:g},value:{status:"valid",value:n.data[g]}});else if(u==="strict")c.length>0&&(w(n,{code:b.unrecognized_keys,keys:c}),s.dirty());else if(u!=="strip")throw new Error("Internal ZodObject error: invalid unknownKeys value.")}else{const u=this._def.catchall;for(const g of c){const f=n.data[g];m.push({key:{status:"valid",value:g},value:u._parse(new Xe(n,f,n.path,g)),alwaysSet:g in n.data})}}return n.common.async?Promise.resolve().then(async()=>{const u=[];for(const g of m){const f=await g.key,y=await g.value;u.push({key:f,value:y,alwaysSet:g.alwaysSet})}return u}).then(u=>Te.mergeObjectSync(s,u)):Te.mergeObjectSync(s,m)}get shape(){return this._def.shape()}strict(e){return E.errToObj,new le({...this._def,unknownKeys:"strict",...e!==void 0?{errorMap:(t,s)=>{var i,o;const n=((o=(i=this._def).errorMap)==null?void 0:o.call(i,t,s).message)??s.defaultError;return t.code==="unrecognized_keys"?{message:E.errToObj(e).message??n}:{message:n}}}:{}})}strip(){return new le({...this._def,unknownKeys:"strip"})}passthrough(){return new le({...this._def,unknownKeys:"passthrough"})}extend(e){return new le({...this._def,shape:()=>({...this._def.shape(),...e})})}merge(e){return new le({unknownKeys:e._def.unknownKeys,catchall:e._def.catchall,shape:()=>({...this._def.shape(),...e._def.shape()}),typeName:O.ZodObject})}setKey(e,t){return this.augment({[e]:t})}catchall(e){return new le({...this._def,catchall:e})}pick(e){const t={};for(const s of Z.objectKeys(e))e[s]&&this.shape[s]&&(t[s]=this.shape[s]);return new le({...this._def,shape:()=>t})}omit(e){const t={};for(const s of Z.objectKeys(this.shape))e[s]||(t[s]=this.shape[s]);return new le({...this._def,shape:()=>t})}deepPartial(){return xt(this)}partial(e){const t={};for(const s of Z.objectKeys(this.shape)){const n=this.shape[s];e&&!e[s]?t[s]=n:t[s]=n.optional()}return new le({...this._def,shape:()=>t})}required(e){const t={};for(const s of Z.objectKeys(this.shape))if(e&&!e[s])t[s]=this.shape[s];else{let i=this.shape[s];for(;i instanceof Ge;)i=i._def.innerType;t[s]=i}return new le({...this._def,shape:()=>t})}keyof(){return nn(Z.objectKeys(this.shape))}}le.create=(a,e)=>new le({shape:()=>a,unknownKeys:"strip",catchall:Ye.create(),typeName:O.ZodObject,...q(e)});le.strictCreate=(a,e)=>new le({shape:()=>a,unknownKeys:"strict",catchall:Ye.create(),typeName:O.ZodObject,...q(e)});le.lazycreate=(a,e)=>new le({shape:a,unknownKeys:"strip",catchall:Ye.create(),typeName:O.ZodObject,...q(e)});class ra extends D{_parse(e){const{ctx:t}=this._processInputParams(e),s=this._def.options;function n(i){for(const c of i)if(c.result.status==="valid")return c.result;for(const c of i)if(c.result.status==="dirty")return t.common.issues.push(...c.ctx.common.issues),c.result;const o=i.map(c=>new je(c.ctx.common.issues));return w(t,{code:b.invalid_union,unionErrors:o}),P}if(t.common.async)return Promise.all(s.map(async i=>{const o={...t,common:{...t.common,issues:[]},parent:null};return{result:await i._parseAsync({data:t.data,path:t.path,parent:o}),ctx:o}})).then(n);{let i;const o=[];for(const m of s){const u={...t,common:{...t.common,issues:[]},parent:null},g=m._parseSync({data:t.data,path:t.path,parent:u});if(g.status==="valid")return g;g.status==="dirty"&&!i&&(i={result:g,ctx:u}),u.common.issues.length&&o.push(u.common.issues)}if(i)return t.common.issues.push(...i.ctx.common.issues),i.result;const c=o.map(m=>new je(m));return w(t,{code:b.invalid_union,unionErrors:c}),P}}get options(){return this._def.options}}ra.create=(a,e)=>new ra({options:a,typeName:O.ZodUnion,...q(e)});function Da(a,e){const t=He(a),s=He(e);if(a===e)return{valid:!0,data:a};if(t===S.object&&s===S.object){const n=Z.objectKeys(e),i=Z.objectKeys(a).filter(c=>n.indexOf(c)!==-1),o={...a,...e};for(const c of i){const m=Da(a[c],e[c]);if(!m.valid)return{valid:!1};o[c]=m.data}return{valid:!0,data:o}}else if(t===S.array&&s===S.array){if(a.length!==e.length)return{valid:!1};const n=[];for(let i=0;i<a.length;i++){const o=a[i],c=e[i],m=Da(o,c);if(!m.valid)return{valid:!1};n.push(m.data)}return{valid:!0,data:n}}else return t===S.date&&s===S.date&&+a==+e?{valid:!0,data:a}:{valid:!1}}class oa extends D{_parse(e){const{status:t,ctx:s}=this._processInputParams(e),n=(i,o)=>{if(qs(i)||qs(o))return P;const c=Da(i.value,o.value);return c.valid?((Bs(i)||Bs(o))&&t.dirty(),{status:t.value,value:c.data}):(w(s,{code:b.invalid_intersection_types}),P)};return s.common.async?Promise.all([this._def.left._parseAsync({data:s.data,path:s.path,parent:s}),this._def.right._parseAsync({data:s.data,path:s.path,parent:s})]).then(([i,o])=>n(i,o)):n(this._def.left._parseSync({data:s.data,path:s.path,parent:s}),this._def.right._parseSync({data:s.data,path:s.path,parent:s}))}}oa.create=(a,e,t)=>new oa({left:a,right:e,typeName:O.ZodIntersection,...q(t)});class it extends D{_parse(e){const{status:t,ctx:s}=this._processInputParams(e);if(s.parsedType!==S.array)return w(s,{code:b.invalid_type,expected:S.array,received:s.parsedType}),P;if(s.data.length<this._def.items.length)return w(s,{code:b.too_small,minimum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),P;!this._def.rest&&s.data.length>this._def.items.length&&(w(s,{code:b.too_big,maximum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),t.dirty());const i=[...s.data].map((o,c)=>{const m=this._def.items[c]||this._def.rest;return m?m._parse(new Xe(s,o,s.path,c)):null}).filter(o=>!!o);return s.common.async?Promise.all(i).then(o=>Te.mergeArray(t,o)):Te.mergeArray(t,i)}get items(){return this._def.items}rest(e){return new it({...this._def,rest:e})}}it.create=(a,e)=>{if(!Array.isArray(a))throw new Error("You must pass an array of schemas to z.tuple([ ... ])");return new it({items:a,typeName:O.ZodTuple,rest:null,...q(e)})};class zs extends D{get keySchema(){return this._def.keyType}get valueSchema(){return this._def.valueType}_parse(e){const{status:t,ctx:s}=this._processInputParams(e);if(s.parsedType!==S.map)return w(s,{code:b.invalid_type,expected:S.map,received:s.parsedType}),P;const n=this._def.keyType,i=this._def.valueType,o=[...s.data.entries()].map(([c,m],u)=>({key:n._parse(new Xe(s,c,s.path,[u,"key"])),value:i._parse(new Xe(s,m,s.path,[u,"value"]))}));if(s.common.async){const c=new Map;return Promise.resolve().then(async()=>{for(const m of o){const u=await m.key,g=await m.value;if(u.status==="aborted"||g.status==="aborted")return P;(u.status==="dirty"||g.status==="dirty")&&t.dirty(),c.set(u.value,g.value)}return{status:t.value,value:c}})}else{const c=new Map;for(const m of o){const u=m.key,g=m.value;if(u.status==="aborted"||g.status==="aborted")return P;(u.status==="dirty"||g.status==="dirty")&&t.dirty(),c.set(u.value,g.value)}return{status:t.value,value:c}}}}zs.create=(a,e,t)=>new zs({valueType:e,keyType:a,typeName:O.ZodMap,...q(t)});class jt extends D{_parse(e){const{status:t,ctx:s}=this._processInputParams(e);if(s.parsedType!==S.set)return w(s,{code:b.invalid_type,expected:S.set,received:s.parsedType}),P;const n=this._def;n.minSize!==null&&s.data.size<n.minSize.value&&(w(s,{code:b.too_small,minimum:n.minSize.value,type:"set",inclusive:!0,exact:!1,message:n.minSize.message}),t.dirty()),n.maxSize!==null&&s.data.size>n.maxSize.value&&(w(s,{code:b.too_big,maximum:n.maxSize.value,type:"set",inclusive:!0,exact:!1,message:n.maxSize.message}),t.dirty());const i=this._def.valueType;function o(m){const u=new Set;for(const g of m){if(g.status==="aborted")return P;g.status==="dirty"&&t.dirty(),u.add(g.value)}return{status:t.value,value:u}}const c=[...s.data.values()].map((m,u)=>i._parse(new Xe(s,m,s.path,u)));return s.common.async?Promise.all(c).then(m=>o(m)):o(c)}min(e,t){return new jt({...this._def,minSize:{value:e,message:E.toString(t)}})}max(e,t){return new jt({...this._def,maxSize:{value:e,message:E.toString(t)}})}size(e,t){return this.min(e,t).max(e,t)}nonempty(e){return this.min(1,e)}}jt.create=(a,e)=>new jt({valueType:a,minSize:null,maxSize:null,typeName:O.ZodSet,...q(e)});class Hs extends D{get schema(){return this._def.getter()}_parse(e){const{ctx:t}=this._processInputParams(e);return this._def.getter()._parse({data:t.data,path:t.path,parent:t})}}Hs.create=(a,e)=>new Hs({getter:a,typeName:O.ZodLazy,...q(e)});class Va extends D{_parse(e){if(e.data!==this._def.value){const t=this._getOrReturnCtx(e);return w(t,{received:t.data,code:b.invalid_literal,expected:this._def.value}),P}return{status:"valid",value:e.data}}get value(){return this._def.value}}Va.create=(a,e)=>new Va({value:a,typeName:O.ZodLiteral,...q(e)});function nn(a,e){return new _t({values:a,typeName:O.ZodEnum,...q(e)})}class _t extends D{_parse(e){if(typeof e.data!="string"){const t=this._getOrReturnCtx(e),s=this._def.values;return w(t,{expected:Z.joinValues(s),received:t.parsedType,code:b.invalid_type}),P}if(this._cache||(this._cache=new Set(this._def.values)),!this._cache.has(e.data)){const t=this._getOrReturnCtx(e),s=this._def.values;return w(t,{received:t.data,code:b.invalid_enum_value,options:s}),P}return Ae(e.data)}get options(){return this._def.values}get enum(){const e={};for(const t of this._def.values)e[t]=t;return e}get Values(){const e={};for(const t of this._def.values)e[t]=t;return e}get Enum(){const e={};for(const t of this._def.values)e[t]=t;return e}extract(e,t=this._def){return _t.create(e,{...this._def,...t})}exclude(e,t=this._def){return _t.create(this.options.filter(s=>!e.includes(s)),{...this._def,...t})}}_t.create=nn;class Ws extends D{_parse(e){const t=Z.getValidEnumValues(this._def.values),s=this._getOrReturnCtx(e);if(s.parsedType!==S.string&&s.parsedType!==S.number){const n=Z.objectValues(t);return w(s,{expected:Z.joinValues(n),received:s.parsedType,code:b.invalid_type}),P}if(this._cache||(this._cache=new Set(Z.getValidEnumValues(this._def.values))),!this._cache.has(e.data)){const n=Z.objectValues(t);return w(s,{received:s.data,code:b.invalid_enum_value,options:n}),P}return Ae(e.data)}get enum(){return this._def.values}}Ws.create=(a,e)=>new Ws({values:a,typeName:O.ZodNativeEnum,...q(e)});class la extends D{unwrap(){return this._def.type}_parse(e){const{ctx:t}=this._processInputParams(e);if(t.parsedType!==S.promise&&t.common.async===!1)return w(t,{code:b.invalid_type,expected:S.promise,received:t.parsedType}),P;const s=t.parsedType===S.promise?t.data:Promise.resolve(t.data);return Ae(s.then(n=>this._def.type.parseAsync(n,{path:t.path,errorMap:t.common.contextualErrorMap})))}}la.create=(a,e)=>new la({type:a,typeName:O.ZodPromise,...q(e)});class Tt extends D{innerType(){return this._def.schema}sourceType(){return this._def.schema._def.typeName===O.ZodEffects?this._def.schema.sourceType():this._def.schema}_parse(e){const{status:t,ctx:s}=this._processInputParams(e),n=this._def.effect||null,i={addIssue:o=>{w(s,o),o.fatal?t.abort():t.dirty()},get path(){return s.path}};if(i.addIssue=i.addIssue.bind(i),n.type==="preprocess"){const o=n.transform(s.data,i);if(s.common.async)return Promise.resolve(o).then(async c=>{if(t.value==="aborted")return P;const m=await this._def.schema._parseAsync({data:c,path:s.path,parent:s});return m.status==="aborted"?P:m.status==="dirty"||t.value==="dirty"?Ot(m.value):m});{if(t.value==="aborted")return P;const c=this._def.schema._parseSync({data:o,path:s.path,parent:s});return c.status==="aborted"?P:c.status==="dirty"||t.value==="dirty"?Ot(c.value):c}}if(n.type==="refinement"){const o=c=>{const m=n.refinement(c,i);if(s.common.async)return Promise.resolve(m);if(m instanceof Promise)throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");return c};if(s.common.async===!1){const c=this._def.schema._parseSync({data:s.data,path:s.path,parent:s});return c.status==="aborted"?P:(c.status==="dirty"&&t.dirty(),o(c.value),{status:t.value,value:c.value})}else return this._def.schema._parseAsync({data:s.data,path:s.path,parent:s}).then(c=>c.status==="aborted"?P:(c.status==="dirty"&&t.dirty(),o(c.value).then(()=>({status:t.value,value:c.value}))))}if(n.type==="transform")if(s.common.async===!1){const o=this._def.schema._parseSync({data:s.data,path:s.path,parent:s});if(!kt(o))return P;const c=n.transform(o.value,i);if(c instanceof Promise)throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");return{status:t.value,value:c}}else return this._def.schema._parseAsync({data:s.data,path:s.path,parent:s}).then(o=>kt(o)?Promise.resolve(n.transform(o.value,i)).then(c=>({status:t.value,value:c})):P);Z.assertNever(n)}}Tt.create=(a,e,t)=>new Tt({schema:a,typeName:O.ZodEffects,effect:e,...q(t)});Tt.createWithPreprocess=(a,e,t)=>new Tt({schema:e,effect:{type:"preprocess",transform:a},typeName:O.ZodEffects,...q(t)});class Ge extends D{_parse(e){return this._getType(e)===S.undefined?Ae(void 0):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}}Ge.create=(a,e)=>new Ge({innerType:a,typeName:O.ZodOptional,...q(e)});class St extends D{_parse(e){return this._getType(e)===S.null?Ae(null):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}}St.create=(a,e)=>new St({innerType:a,typeName:O.ZodNullable,...q(e)});class Za extends D{_parse(e){const{ctx:t}=this._processInputParams(e);let s=t.data;return t.parsedType===S.undefined&&(s=this._def.defaultValue()),this._def.innerType._parse({data:s,path:t.path,parent:t})}removeDefault(){return this._def.innerType}}Za.create=(a,e)=>new Za({innerType:a,typeName:O.ZodDefault,defaultValue:typeof e.default=="function"?e.default:()=>e.default,...q(e)});class za extends D{_parse(e){const{ctx:t}=this._processInputParams(e),s={...t,common:{...t.common,issues:[]}},n=this._def.innerType._parse({data:s.data,path:s.path,parent:{...s}});return na(n)?n.then(i=>({status:"valid",value:i.status==="valid"?i.value:this._def.catchValue({get error(){return new je(s.common.issues)},input:s.data})})):{status:"valid",value:n.status==="valid"?n.value:this._def.catchValue({get error(){return new je(s.common.issues)},input:s.data})}}removeCatch(){return this._def.innerType}}za.create=(a,e)=>new za({innerType:a,typeName:O.ZodCatch,catchValue:typeof e.catch=="function"?e.catch:()=>e.catch,...q(e)});class Gs extends D{_parse(e){if(this._getType(e)!==S.nan){const s=this._getOrReturnCtx(e);return w(s,{code:b.invalid_type,expected:S.nan,received:s.parsedType}),P}return{status:"valid",value:e.data}}}Gs.create=a=>new Gs({typeName:O.ZodNaN,...q(a)});class yi extends D{_parse(e){const{ctx:t}=this._processInputParams(e),s=t.data;return this._def.type._parse({data:s,path:t.path,parent:t})}unwrap(){return this._def.type}}class Ya extends D{_parse(e){const{status:t,ctx:s}=this._processInputParams(e);if(s.common.async)return(async()=>{const i=await this._def.in._parseAsync({data:s.data,path:s.path,parent:s});return i.status==="aborted"?P:i.status==="dirty"?(t.dirty(),Ot(i.value)):this._def.out._parseAsync({data:i.value,path:s.path,parent:s})})();{const n=this._def.in._parseSync({data:s.data,path:s.path,parent:s});return n.status==="aborted"?P:n.status==="dirty"?(t.dirty(),{status:"dirty",value:n.value}):this._def.out._parseSync({data:n.value,path:s.path,parent:s})}}static create(e,t){return new Ya({in:e,out:t,typeName:O.ZodPipeline})}}class Ha extends D{_parse(e){const t=this._def.innerType._parse(e),s=n=>(kt(n)&&(n.value=Object.freeze(n.value)),n);return na(t)?t.then(n=>s(n)):s(t)}unwrap(){return this._def.innerType}}Ha.create=(a,e)=>new Ha({innerType:a,typeName:O.ZodReadonly,...q(e)});var O;(function(a){a.ZodString="ZodString",a.ZodNumber="ZodNumber",a.ZodNaN="ZodNaN",a.ZodBigInt="ZodBigInt",a.ZodBoolean="ZodBoolean",a.ZodDate="ZodDate",a.ZodSymbol="ZodSymbol",a.ZodUndefined="ZodUndefined",a.ZodNull="ZodNull",a.ZodAny="ZodAny",a.ZodUnknown="ZodUnknown",a.ZodNever="ZodNever",a.ZodVoid="ZodVoid",a.ZodArray="ZodArray",a.ZodObject="ZodObject",a.ZodUnion="ZodUnion",a.ZodDiscriminatedUnion="ZodDiscriminatedUnion",a.ZodIntersection="ZodIntersection",a.ZodTuple="ZodTuple",a.ZodRecord="ZodRecord",a.ZodMap="ZodMap",a.ZodSet="ZodSet",a.ZodFunction="ZodFunction",a.ZodLazy="ZodLazy",a.ZodLiteral="ZodLiteral",a.ZodEnum="ZodEnum",a.ZodEffects="ZodEffects",a.ZodNativeEnum="ZodNativeEnum",a.ZodOptional="ZodOptional",a.ZodNullable="ZodNullable",a.ZodDefault="ZodDefault",a.ZodCatch="ZodCatch",a.ZodPromise="ZodPromise",a.ZodBranded="ZodBranded",a.ZodPipeline="ZodPipeline",a.ZodReadonly="ZodReadonly"})(O||(O={}));const L=We.create,F=wt.create,rn=Ua.create;Ye.create;Be.create;const ge=le.create;ra.create;oa.create;it.create;const xi=Va.create,Et=_t.create;la.create;Ge.create;St.create;const on=Et(["poem","song","clip"]),ln=Et(["pending","processing","ready","failed"]),ki=Et(["topup","charge","refund","admin_adjust"]),wi=Et(["user","admin"]);ge({id:L(),email:L().email(),displayName:L(),role:wi,balanceKopeks:F().int().nonnegative(),balanceRub:F(),acceptedLegalAt:F().int(),createdAt:F().int()});const cn=Et(["per_word","fixed"]),_i=ge({pricingMode:cn.default("per_word"),wordPrice:F().min(0).max(1e4),minWords:F().int().min(0).max(1e4),minOrderRub:F().min(0).max(1e5),maxOrderRub:F().min(0).max(1e6).default(0),coefPoem:F().min(0).max(1e5),coefSong:F().min(0).max(1e5),coefClip:F().min(0).max(1e5),updatedAt:F().int()});ge({brandName:L(),operatorTelegramUrl:L(),paymentUrl:L(),paymentHint:L(),contactEmail:L(),legalEntity:L(),calculator:_i});ge({id:L(),question:L(),answer:L(),sortOrder:F().int(),isPublished:rn()});const dn=ge({genre:L().trim().min(1).max(60).optional(),mood:L().trim().min(1).max(60).optional(),voice:L().trim().min(1).max(60).optional(),format:Et(["16:9","9:16"]).optional()});ge({id:L(),userId:L(),userEmail:L().optional(),mode:on,title:L(),prompt:L(),wordCount:F().int().nonnegative(),appliedCoef:F().nonnegative(),costKopeks:F().int().nonnegative(),costRub:F().nonnegative(),params:dn,status:ln,resultText:L().nullable(),resultUrl:L().nullable(),createdAt:F().int(),updatedAt:F().int()});ge({id:L(),userId:L(),orderId:L().nullable(),type:ki,amountKopeks:F().int(),amountRub:F(),balanceAfterKopeks:F().int(),balanceAfterRub:F(),comment:L(),createdBy:L(),createdAt:F().int()});ge({id:L(),adminId:L(),adminEmail:L().optional(),action:L(),targetId:L().nullable(),payloadJson:L(),createdAt:F().int()});const Ti=ge({email:L().trim().email("Введите корректный email").max(160),password:L().min(6,"Пароль должен быть не короче 6 символов").max(128),displayName:L().trim().min(2,"Имя должно быть не короче 2 символов").max(80),acceptLegal:xi(!0,{errorMap:()=>({message:"Необходимо принять Пользовательское соглашение и Политику конфиденциальности"})})}),Si=ge({email:L().trim().email("Введите корректный email").max(160),password:L().min(1,"Введите пароль").max(128)}),Ei=ge({mode:on,title:L().trim().min(1).max(120).optional(),prompt:L().trim().min(2,"Введите текст или описание идеи").max(4e3),params:dn.default({})}),Ci=ge({brandName:L().trim().min(1).max(80),paymentUrl:L().trim().min(1).max(500),paymentHint:L().trim().min(1).max(500),operatorTelegramUrl:L().trim().min(1).max(300),contactEmail:L().trim().email().max(160),legalEntity:L().trim().min(2).max(200)}),$i=ge({pricingMode:cn.default("per_word"),wordPrice:F().min(0).max(1e4),minWords:F().int().min(0).max(1e4),minOrderRub:F().min(0).max(1e5),maxOrderRub:F().min(0).max(1e6).default(0),coefPoem:F().min(0).max(1e5),coefSong:F().min(0).max(1e5),coefClip:F().min(0).max(1e5)}),Ai=ge({amountRub:F().refine(a=>a!==0&&Math.abs(a)<=1e6,{message:"Сумма должна быть не равна 0 и в пределах ±1 000 000 ₽"}),comment:L().trim().min(2,"Укажите комментарий").max(300)}),Li=ge({status:ln,resultText:L().trim().max(1e4).nullable().optional(),resultUrl:L().trim().max(500).nullable().optional()}),Mi=ge({question:L().trim().min(3).max(300),answer:L().trim().min(3).max(4e3),sortOrder:F().int().min(0).max(1e4).default(10),isPublished:rn().default(!0)}),da={bpm:118,key:"Am",cover:"/kwork-demos/zvukkadr-v2/img/cover1.jpg",accent:"#F5C518",scale:[220,246.94,261.63,293.66,329.63,349.23,392],bass:[110,87.31,98,82.41],pattern:"pop"},Qa={Поп:da,Рэп:{bpm:94,key:"Cm",cover:"/kwork-demos/zvukkadr-v2/img/cover2.jpg",accent:"#9D7BFF",scale:[261.63,293.66,311.13,349.23,392,415.3,466.16],bass:[65.41,65.41,77.78,58.27],pattern:"rap"},Рок:{bpm:132,key:"Em",cover:"/kwork-demos/zvukkadr-v2/img/cover3.jpg",accent:"#29C7D9",scale:[329.63,369.99,392,440,493.88,523.25,587.33],bass:[82.41,98,110,73.42],pattern:"rock"},Шансон:{bpm:96,key:"Dm",cover:"/kwork-demos/zvukkadr-v2/img/cover1.jpg",accent:"#F59E0B",scale:[293.66,329.63,349.23,392,440,466.16,523.25],bass:[73.42,87.31,98,110],pattern:"chanson"},Синтвейв:{bpm:108,key:"Fm",cover:"/kwork-demos/zvukkadr-v2/img/cover2.jpg",accent:"#C084FC",scale:[349.23,392,415.3,466.16,523.25,554.37,622.25],bass:[87.31,69.3,77.78,65.41],pattern:"synthwave"}};function nt(a,e){const t=[];let s=a*9301+49297;for(let n=0;n<e;n++){s=(s*9301+49297)%233280;const i=s/233280,o=n/e,c=o<.1?.35+o*4:o<.28?.58+Math.sin(o*24)*.14:o<.54?.85+Math.sin(o*36)*.12:o<.68?.52+Math.cos(o*20)*.12:o<.9?.92+Math.sin(o*40)*.08:Math.max(.22,(1-o)*7.5),m=Math.min(1,Math.max(.14,c*(.52+i*.56)));t.push(Number(m.toFixed(3)))}return t}class Ri{constructor(e){$e(this,"ctx",null);$e(this,"masterGain",null);$e(this,"analyser",null);$e(this,"freqData",null);$e(this,"stepTimer",null);$e(this,"noiseBuffer",null);$e(this,"cb");$e(this,"stepIndex",0);this.cb=e}init(){if(this.ctx)return;const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.analyser=this.ctx.createAnalyser(),this.analyser.fftSize=128,this.analyser.smoothingTimeConstant=.78,this.freqData=new Uint8Array(new ArrayBuffer(this.analyser.frequencyBinCount));const t=this.ctx.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=4,this.masterGain.connect(t),t.connect(this.analyser),this.analyser.connect(this.ctx.destination);const s=Math.floor(this.ctx.sampleRate*.25);this.noiseBuffer=this.ctx.createBuffer(1,s,this.ctx.sampleRate);const n=this.noiseBuffer.getChannelData(0);for(let i=0;i<s;i++)n[i]=Math.random()*2-1;this.applyVolume()}applyVolume(){if(!this.masterGain||!this.ctx)return;const e=this.cb.isMuted()||!this.cb.isAudioLaneEnabled()?0:this.cb.getVolume()*.42;this.masterGain.gain.setTargetAtTime(e,this.ctx.currentTime,.03)}start(e){if(this.init(),!this.ctx)return;this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.stop(),this.applyVolume();const t=60/e.bpm/4*1e3;this.syncTime(this.cb.getCurrentTime(),e.bpm),this.triggerStep(e),this.stepTimer=setInterval(()=>{if(this.cb.isPlaying()){if(this.cb.getTrimRange){const s=this.cb.getTrimRange(),n=this.cb.getCurrentTime();if(n<s.start-.05||n>s.end+.05)return}this.triggerStep(this.cb.getActiveTrack())}},t)}syncTime(e,t){this.stepIndex=Math.max(0,Math.floor(e*(t/60)*4))%64}stop(){this.stepTimer!==null&&(clearInterval(this.stepTimer),this.stepTimer=null)}destroy(){this.stop(),this.ctx&&(this.ctx.close().catch(()=>{}),this.ctx=null,this.masterGain=null,this.analyser=null,this.freqData=null)}triggerStep(e){if(!this.ctx||!this.masterGain)return;const t=Qa[e.genre]??da,s=this.ctx.currentTime,n=this.stepIndex%16,i=Math.floor(this.stepIndex/16)%4,o=60/e.bpm/4,c=t.pattern,m=c==="pop"?[0,4,8,12]:c==="rap"?[0,7,10]:c==="rock"?[0,3,6,8,11]:c==="chanson"?[0,8]:[0,4,8,12],u=c==="rap"?[8]:[4,12],g=c==="rap"?[0,2,4,6,8,9,10,12,14,15]:c==="chanson"?[2,6,10,14]:[0,2,4,6,8,10,12,14];m.includes(n)&&this.playKick(s,c==="rap"?135:155,c==="rap"?.34:.22),u.includes(n)&&this.playSnare(s,c==="rock"?.22:.14),g.includes(n)&&this.playHat(s,n%4===2?.08:.045);const f=t.bass[i%t.bass.length]??110;if((c==="synthwave"&&n%2===0||c==="rock"&&n%2===0||c==="pop"&&[0,3,6,8,11,14].includes(n)||c==="rap"&&[0,7,10].includes(n)||c==="chanson"&&[0,6,8,14].includes(n))&&this.playBass(s,f,o*(c==="rap"?3.2:1.7),c),n===0||c==="chanson"&&(n===4||n===12)){const x=i%4,M=t.scale[x%t.scale.length]??220,R=t.scale[(x+2)%t.scale.length]??261.63,j=t.scale[(x+4)%t.scale.length]??329.63;this.playChord(s,[M,R,j],o*(c==="chanson"?3.5:14),c)}if([0,2,4,7,8,10,12,14].includes(n)){const x=(e.seed+i*3+n)%t.scale.length;let M=t.scale[x]??220;e.voice==="Женский"?M*=1.5:e.voice==="Мужской"?M*=.75:e.voice==="Дуэт"&&(M*=n%4===0?1.5:1),(e.seed+n+i)%5!==0&&this.playLead(s,M,o*1.9,e.voice)}this.stepIndex=(this.stepIndex+1)%64}playKick(e,t,s){if(!this.ctx||!this.masterGain)return;const n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(t,e),n.frequency.exponentialRampToValueAtTime(38,e+s),i.gain.setValueAtTime(.62,e),i.gain.exponentialRampToValueAtTime(.001,e+s),n.connect(i),i.connect(this.masterGain),n.start(e),n.stop(e+s+.02)}playSnare(e,t){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.value=1850;const i=this.ctx.createGain();i.gain.setValueAtTime(.24,e),i.gain.exponentialRampToValueAtTime(.001,e+t),s.connect(n),n.connect(i),i.connect(this.masterGain),s.start(e),s.stop(e+t+.02)}playHat(e,t){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="highpass",n.frequency.value=6800;const i=this.ctx.createGain();i.gain.setValueAtTime(.11,e),i.gain.exponentialRampToValueAtTime(.001,e+t),s.connect(n),n.connect(i),i.connect(this.masterGain),s.start(e),s.stop(e+t+.01)}playBass(e,t,s,n){if(!this.ctx||!this.masterGain)return;const i=this.ctx.createOscillator(),o=this.ctx.createBiquadFilter(),c=this.ctx.createGain();i.type=n==="synthwave"||n==="rock"?"sawtooth":"triangle",i.frequency.setValueAtTime(t,e),o.type="lowpass",o.frequency.setValueAtTime(n==="rap"?260:540,e),c.gain.setValueAtTime(.32,e),c.gain.exponentialRampToValueAtTime(.001,e+s),i.connect(o),o.connect(c),c.connect(this.masterGain),i.start(e),i.stop(e+s+.02)}playChord(e,t,s,n){if(!(!this.ctx||!this.masterGain))for(const i of t){const o=this.ctx.createOscillator(),c=this.ctx.createBiquadFilter(),m=this.ctx.createGain();o.type=n==="rock"?"sawtooth":"triangle",o.frequency.setValueAtTime(i,e),c.type="lowpass",c.frequency.value=n==="synthwave"?1400:1050,m.gain.setValueAtTime(.001,e),m.gain.linearRampToValueAtTime(.075,e+.05),m.gain.exponentialRampToValueAtTime(.001,e+s),o.connect(c),c.connect(m),m.connect(this.masterGain),o.start(e),o.stop(e+s+.04)}}playLead(e,t,s,n){if(!this.ctx||!this.masterGain)return;const i=this.ctx.createOscillator(),o=this.ctx.createBiquadFilter(),c=this.ctx.createGain();i.type=n==="Мужской"?"triangle":"sine",i.frequency.setValueAtTime(t,e),o.type="bandpass",o.frequency.value=n==="Женский"?1600:950,o.Q.value=1.2,c.gain.setValueAtTime(.001,e),c.gain.linearRampToValueAtTime(.14,e+.03),c.gain.exponentialRampToValueAtTime(.001,e+s),i.connect(o),o.connect(c),c.connect(this.masterGain),i.start(e),i.stop(e+s+.03)}getEnergy(){if(!this.analyser||!this.freqData||!this.cb.isPlaying())return 0;this.analyser.getByteFrequencyData(this.freqData);let e=0;for(let t=0;t<24;t++)e+=this.freqData[t]??0;return e/6120}getSpectrum(){return!this.analyser||!this.freqData||!this.cb.isPlaying()?null:(this.analyser.getByteFrequencyData(this.freqData),this.freqData)}}function Pi(a,e,t,s){const n=Xa(e,t,s),i=sa(t),o=n.rawWords>0&&n.rawWords<s.minWords?` (мин. ${s.minWords})`:"",c=n.pricingMode==="fixed"?`
      <div class="calc-metrics">
        <div class="calc-metric">
          <span class="calc-metric-label">Режим расчёта</span>
          <span class="calc-metric-val">Фикс. цена</span>
        </div>
        <div class="calc-metric">
          <span class="calc-metric-label">Тариф режима</span>
          <span class="calc-metric-val">${p(he(n.coef))}</span>
        </div>
      </div>
    `:`
      <div class="calc-metrics">
        <div class="calc-metric">
          <span class="calc-metric-label">Слов (X)</span>
          <span class="calc-metric-val">${n.effectiveWords}${p(o)}</span>
        </div>
        <div class="calc-metric">
          <span class="calc-metric-label">Коэффициент (Кг)</span>
          <span class="calc-metric-val">× ${n.coef}</span>
        </div>
      </div>
    `;a.innerHTML=`
    <div class="calc-box" aria-live="polite">
      <div class="calc-head">
        <span class="calc-title">Калькулятор · ${p(i)}</span>
        <span class="calc-formula-badge">${p(n.formulaText)}</span>
      </div>

      ${c}

      <div class="calc-total-row">
        <span>Примерная стоимость:</span>
        <strong class="calc-total-val">${p(he(n.totalRub))}</strong>
      </div>
    </div>
  `}const un="zvukkadr_timeline_edits_v1";function qa(){try{const a=localStorage.getItem(un);if(!a)return{};const e=JSON.parse(a);return!e||typeof e!="object"?{}:e}catch{return{}}}function Ks(a){try{localStorage.setItem(un,JSON.stringify(a))}catch{}}const Oi=[{id:"trk-1",title:"Огни на Садовом",genre:"Поп",mood:"Ночной",voice:"Женский",bpm:118,key:"Am",duration:148,cover:"/kwork-demos/zvukkadr-v2/img/cover1.jpg",hasVideo:!0,format:"16:9",fav:!0,seed:11,scenes:[{label:"Интро · Вокал в студии",weight:22},{label:"Куплет · Ночной проспект",weight:28},{label:"Припев · Огни кольца",weight:32},{label:"Финал · Крупный план",weight:18}],lyrics:[{time:0,text:"Огни на Садовом горят до утра"},{time:18,text:"И ритм мегаполиса шепчет нам да"},{time:36,text:"В наушниках пульс, отраженье витрин"},{time:56,text:"Мы крутим пластинку, и город един"},{time:76,text:"Лети выше крыш, лови этот свет"},{time:98,text:"На каждой волне оставляем свой след"},{time:120,text:"Огни на Садовом не гаснут для нас"}],waveform:nt(11,108)},{id:"trk-2",title:"Неоновый пульс",genre:"Синтвейв",mood:"Ночной",voice:"Дуэт",bpm:108,key:"Fm",duration:164,cover:"/kwork-demos/zvukkadr-v2/img/cover2.jpg",hasVideo:!0,format:"16:9",fav:!0,seed:27,scenes:[{label:"Интро · Аналоговый пульт",weight:20},{label:"Куплет · Лазерный тоннель",weight:30},{label:"Дроп · Неон и кассеты",weight:32},{label:"Аутро · Закат 1986",weight:18}],lyrics:[{time:0,text:"Холодный неон на ладонях дрожит"},{time:22,text:"Сквозь дымку винила синтезатор звучит"},{time:46,text:"Мы мчим по прямой в горизонт из огней"},{time:72,text:"И время застыло в кассете теней"},{time:98,text:"Включай этот пульс на предельную мощь"},{time:126,text:"Неоновый город встречает всю ночь"}],waveform:nt(27,108)},{id:"trk-3",title:"Стадион огней",genre:"Рок",mood:"Драйв",voice:"Мужской",bpm:132,key:"Em",duration:176,cover:"/kwork-demos/zvukkadr-v2/img/cover3.jpg",hasVideo:!0,format:"16:9",fav:!1,seed:43,scenes:[{label:"Выход на сцену · Прожекторы",weight:20},{label:"Рифф · Тысячи голосов",weight:28},{label:"Припев · Конфетти и свет",weight:34},{label:"Бис · Финальный аккорд",weight:18}],lyrics:[{time:0,text:"Взлетают прожекторы прямо в зенит"},{time:24,text:"И тысячи рук держат бешеный бит"},{time:52,text:"Гитара ревёт, поднимая волну"},{time:80,text:"Мы эту вершину сегодня возьмём"},{time:112,text:"Стадион огней поёт в унисон"},{time:144,text:"И гремит наш припев как живой горизонт"}],waveform:nt(43,108)},{id:"trk-4",title:"Ночной бит 808",genre:"Рэп",mood:"Драйв",voice:"Мужской",bpm:94,key:"Cm",duration:138,cover:"/kwork-demos/zvukkadr-v2/img/cover2.jpg",hasVideo:!0,format:"9:16",fav:!1,seed:59,scenes:[{label:"Интро · Сэмплер и бас",weight:24},{label:"Куплет 1 · Ночной квартал",weight:30},{label:"Хук · Красный неон",weight:28},{label:"Аутро · Затихание",weight:18}],lyrics:[{time:0,text:"Студия дышит, на пульте горят фейдера"},{time:20,text:"Восемьсот восьмой качает квартал до утра"},{time:44,text:"Каждое слово точнее, чем выстрел в бит"},{time:68,text:"Свой маршрут на карте, свой уверенный ритм"},{time:94,text:"Без лишних пауз — выкручивай звук на ноль"},{time:116,text:"Ночной мегаполис помнит наш пароль"}],waveform:nt(59,108)},{id:"trk-5",title:"Дорога до рассвета",genre:"Шансон",mood:"Лирика",voice:"Мужской",bpm:96,key:"Dm",duration:154,cover:"/kwork-demos/zvukkadr-v2/img/cover1.jpg",hasVideo:!1,format:"16:9",fav:!1,seed:73,scenes:[{label:"Интро · Тёплый микрофон",weight:25},{label:"Куплет · Трасса и фары",weight:32},{label:"Припев · Первые лучи",weight:27},{label:"Кода · Акустика",weight:16}],lyrics:[{time:0,text:"Километры ложатся под свет дальних фар"},{time:24,text:"Над рекою стелится утренний пар"},{time:52,text:"Пусть гитара споёт про друзей и пути"},{time:80,text:"Где бы ни был, тепло помогает идти"},{time:108,text:"До рассвета осталось всего полчаса"},{time:132,text:"И встречают родные на кухне глаза"}],waveform:nt(73,108)},{id:"trk-6",title:"Высота мечты",genre:"Поп",mood:"Праздник",voice:"Женский",bpm:124,key:"Gm",duration:140,cover:"/kwork-demos/zvukkadr-v2/img/cover3.jpg",hasVideo:!0,format:"9:16",fav:!0,seed:89,scenes:[{label:"Открытие · Вспышки света",weight:22},{label:"Куплет · Танцпол",weight:28},{label:"Припев · Конфетти",weight:32},{label:"Финал · Салют",weight:18}],lyrics:[{time:0,text:"Сегодня вечер зажигает миллион огней"},{time:22,text:"Поднимем руки выше, станет музыка сильней"},{time:46,text:"Сбывается всё то, о чём мечтали мы вчера"},{time:72,text:"И до рассвета продолжается наша игра"},{time:98,text:"На высоте мечты, где слышен смех друзей"},{time:120,text:"Лови мгновенье — этот праздник для тебя"}],waveform:nt(89,108)}],Ii={birthday:{prompt:"Тёплый и энергичный хит-поздравление на день рождения подруги Анны: искренние пожелания, звонкий припев для танцев, праздничный видеоряд с золотым конфетти и огнями.",genre:"Поп",mood:"Праздник",voice:"Женский",format:"16:9"},cyber:{prompt:"Ночная поездка по проспекту в стиле ретро-синтвейв 80-х: пульсирующий аналоговый бас, дуэтный вокал с эхом, неоновые отражения дождя на лобовом стекле.",genre:"Синтвейв",mood:"Ночной",voice:"Дуэт",format:"16:9"}},ca={Поп:`Зажигаем огни на закате дня,
Этот ритм и свобода зовут тебя.
Пусть звучит наш припев над ночной рекой,
Мы танцуем до утра под золотой звездой.`,Рэп:`Прямой эфир, студийный свет, на бите уверенный шаг,
Каждая строчка в цель, никаких сомнений и преград.
Бас пробивает квартал, микрофон в руках горит,
Город знает наш звук — этот новый трек летит.`,Рок:`Ветер бьёт в лицо, и гитары рвут тишину,
Мы включаем свет, прогоняя ночную мглу.
Тысячи огней поднимаются ввысь сейчас,
Этот мощный аккорд навсегда объединит нас.`,Шансон:`Тихо падает свет на вечерний причал,
Я сегодня дорогу домой отыскал.
За столом соберутся родные друзья,
И душевная песня согреет тебя.`,Синтвейв:`Неоновый горизонт растворяется в синей мгле,
Аналоговый пульс отзывается в тишине.
Мы летим сквозь огни цифровых магистралей,
Где мечты и мелодии вечными стали.`};function Xs(a,e){var x;const t=a.params.genre??"Поп",s=a.params.mood??"Драйв",n=a.params.voice??"Женский",i=a.params.format??"16:9",o=Qa[t]??da,m=(((x=a.resultText)==null?void 0:x.trim())||a.prompt.trim()).split(/\n+/).map(M=>M.trim()).filter(M=>M.length>0),u=m.length>0?m.slice(0,8):[(ca[t]??ca.Поп??"").split(`
`)[0]??a.title],g=140+e*11%34,f=Math.max(8,Math.floor(g/Math.max(1,u.length))),y=100+e*17;return{id:`order-${a.id}`,title:a.title||"Новый проект",genre:t,mood:s,voice:n,bpm:o.bpm,key:o.key,duration:g,cover:o.cover,hasVideo:a.mode==="clip",format:i,fav:!0,seed:y,scenes:[{label:`Интро · ${s}`,weight:22},{label:`Куплет · ${t}`,weight:28},{label:`Припев · ${i}`,weight:32},{label:"Финал · Мастер",weight:18}],lyrics:u.map((M,R)=>({time:R*f,text:M})),waveform:nt(y,108)}}function qi(a,e){var Cs;const t=new Map,s=r=>r.map(l=>({...l})),n=r=>r.map(l=>({...l})),i=r=>{t.has(r.id)||t.set(r.id,{scenes:s(r.scenes),lyrics:n(r.lyrics)});const l=qa()[r.id];if(l&&(Array.isArray(l.scenes)&&l.scenes.length>0&&(r.scenes=l.scenes.filter(d=>d&&typeof d.label=="string"&&typeof d.weight=="number").map(d=>({label:d.label,weight:Math.max(1,d.weight)}))),Array.isArray(l.lyrics)&&l.lyrics.length>0&&(r.lyrics=l.lyrics.filter(d=>d&&typeof d.text=="string"&&typeof d.time=="number").map(d=>({time:Math.max(0,d.time),text:d.text}))),typeof l.trimStart=="number"&&typeof l.trimEnd=="number")){const d=Math.max(0,Math.min(r.duration-2,l.trimStart)),h=Math.max(d+2,Math.min(r.duration,l.trimEnd));r.trimStart=d,r.trimEnd=h}},o=Oi.map(r=>{const l={...r,scenes:s(r.scenes),lyrics:n(r.lyrics)};return i(l),l});let c=((Cs=o[0])==null?void 0:Cs.id)??"trk-1",m="all",u="",g="cover",f=!1,y=24,x=!0,M=.78,R=!1,j=!0,ae=!0,K=!0,H=!1,ee=null,Q=!1,C=!1,v=null,se=0,_="song";const $={genre:"Поп",mood:"Драйв",voice:"Женский",format:"16:9"},T=()=>o.find(r=>r.id===c)??o[0],z=r=>{const l=Math.max(0,Math.min(r.duration-2,r.trimStart??0)),d=Math.max(l+2,Math.min(r.duration,r.trimEnd??r.duration));return{start:l,end:d}},W=r=>{const l=r.scenes.reduce((h,A)=>h+Math.max(1,A.weight),0)||1;let d=0;return r.scenes.map((h,A)=>{const N=Math.max(1,h.weight),te=N/l,ce=d,G=A===r.scenes.length-1?r.duration:d+te*r.duration;return d=G,{start:ce,end:G,weight:N}})},U=()=>{const r=T(),l=z(r),d=qa();d[r.id]={scenes:s(r.scenes),lyrics:n(r.lyrics),trimStart:l.start,trimEnd:l.end},Ks(d)},J=()=>{const r=Math.max(0,o.findIndex(A=>A.id===c)),l=o.length,d=o[(r-1+l)%l]??o[0],h=o[(r+1)%l]??o[0];return{prev:d,next:h}},ie=new Ri({getActiveTrack:T,isPlaying:()=>f,getCurrentTime:()=>y,getVolume:()=>M,isMuted:()=>R,isAudioLaneEnabled:()=>ae,getTrimRange:()=>z(T())}),ue=Ne(B.publicConfig.operatorTelegramUrl);a.innerHTML=`
    <nav class="mobile-nav" aria-label="Разделы студии">
      <button type="button" class="mobile-nav-btn is-active" data-mobile-switch="stage">Сцена и плеер</button>
      <button type="button" class="mobile-nav-btn" data-mobile-switch="create">ИИ-генератор</button>
      <button type="button" class="mobile-nav-btn" data-mobile-switch="library">Треки</button>
    </nav>

    <main id="workspace" class="workspace" data-mobile-tab="stage">
      <!-- ZONE 1: LEFT TRACK LIBRARY -->
      <aside class="panel library-panel" aria-label="Библиотека треков">
        <div class="panel-head">
          <h2 class="panel-title">Библиотека треков</h2>
          <span id="trackCountBadge" class="panel-count">6</span>
        </div>

        <div class="library-tabs" role="tablist" aria-label="Фильтр треков">
          <button type="button" class="lib-tab is-active" data-lib-filter="all" role="tab" aria-selected="true">Все</button>
          <button type="button" class="lib-tab" data-lib-filter="video" role="tab" aria-selected="false">С клипом</button>
          <button type="button" class="lib-tab" data-lib-filter="fav" role="tab" aria-selected="false">Избранное</button>
        </div>

        <div id="trackList" class="track-list" role="list"></div>

        <div class="library-foot">
          <span>Движок: <strong>ЗвукКадр Студия</strong></span>
          <span>48 кГц / WAV</span>
        </div>
      </aside>

      <!-- ZONE 2: CENTER STAGE + WAVEFORM + TIMELINE -->
      <section class="panel center-panel" aria-label="Сцена и монтажная лента">
        <div class="stage-toolbar">
          <div class="stage-track-meta">
            <h1 id="activeTrackTitle" class="stage-title">Огни на Садовом</h1>
            <div class="meta-tags">
              <span id="metaGenre" class="studio-tag is-accent">Поп</span>
              <span id="metaBpm" class="studio-tag">118 BPM</span>
              <span id="metaKey" class="studio-tag">Am</span>
              <span id="metaVoice" class="studio-tag">Женский</span>
            </div>
          </div>

          <div class="stage-modes" role="tablist" aria-label="Режим сцены">
            <button type="button" class="mode-btn is-active" data-stage-mode="cover" role="tab" aria-selected="true">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <circle cx="12" cy="12" r="2.5" />
              </svg>
              <span>Обложка</span>
            </button>
            <button type="button" class="mode-btn" data-stage-mode="video" role="tab" aria-selected="false">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <polygon points="10 9 15 12 10 15 10 9" />
              </svg>
              <span>Клип 16:9</span>
            </button>
            <button type="button" class="mode-btn" data-stage-mode="lyrics" role="tab" aria-selected="false">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="16" y2="12" />
                <line x1="4" y1="17" x2="18" y2="17" />
              </svg>
              <span>Текст</span>
            </button>
          </div>
        </div>

        <!-- VISUAL STAGE -->
        <div class="stage-canvas-zone">
          <div id="viewCover" class="stage-view is-visible">
            <div class="cover-carousel">
              <button id="prevCoverBtn" type="button" class="side-disc" title="Предыдущий трек">
                <img id="prevCoverImg" src="/kwork-demos/zvukkadr-v2/img/cover3.jpg" alt="Предыдущая обложка" />
                <span id="prevCoverLabel" class="side-disc-label">Стадион огней</span>
              </button>

              <div class="hero-disc-wrap">
                <canvas id="haloCanvas" width="262" height="262" aria-hidden="true"></canvas>
                <div id="heroDisc" class="hero-disc">
                  <img id="heroCoverImg" src="/kwork-demos/zvukkadr-v2/img/cover1.jpg" alt="Обложка активного трека" />
                  <button id="heroPlayOverlay" type="button" class="hero-disc-center-btn" aria-label="Воспроизвести или поставить на паузу">
                    <svg id="heroPlayIcon" width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <polygon points="7 5 19 12 7 19 7 5" />
                    </svg>
                  </button>
                </div>
              </div>

              <button id="nextCoverBtn" type="button" class="side-disc" title="Следующий трек">
                <img id="nextCoverImg" src="/kwork-demos/zvukkadr-v2/img/cover2.jpg" alt="Следующая обложка" />
                <span id="nextCoverLabel" class="side-disc-label">Неоновый пульс</span>
              </button>
            </div>

            <div class="stage-caption-bar" aria-live="polite">
              <div id="captionCurrent" class="stage-caption-line">Огни на Садовом горят до утра</div>
              <div id="captionNext" class="stage-caption-next">И ритм мегаполиса шепчет нам да</div>
            </div>
          </div>

          <div id="viewVideo" class="stage-view">
            <div class="video-stage-frame">
              <canvas id="videoStageCanvas" width="960" height="540"></canvas>
              <div class="video-hud-top">
                <span id="videoSceneBadge" class="video-hud-chip">СЦЕНА 01 · ИНТРО</span>
                <span id="videoTimecodeBadge" class="video-hud-chip">00:00:00 · 24 FPS</span>
              </div>
            </div>
          </div>

          <div id="viewLyrics" class="stage-view">
            <div id="lyricsStageBox" class="lyrics-stage-box"></div>
          </div>
        </div>

        <!-- WAVEFORM SCRUBBER + TRANSPORT -->
        <div class="transport-section">
          <div id="waveformWrap" class="waveform-wrap" role="slider" aria-label="Перемотка по аудиоволне" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" tabindex="0">
            <canvas id="waveformCanvas"></canvas>
            <div id="waveTooltip" class="wave-tooltip">00:00</div>
          </div>

          <div class="transport-bar">
            <div class="time-readout">
              <strong id="timeCurrent">00:00</strong>
              <span>/</span>
              <span id="timeDuration">02:28</span>
            </div>

            <div class="transport-controls">
              <button id="prevTrackBtn" type="button" class="icon-btn" title="Предыдущий трек" aria-label="Предыдущий трек">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <rect x="4" y="5" width="2.5" height="14" rx="1" />
                  <polygon points="19 5 8 12 19 19 19 5" />
                </svg>
              </button>

              <button id="seekBackBtn" type="button" class="icon-btn" title="Назад на 10 сек" aria-label="Назад на 10 секунд">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                  <path d="M3 3v5h5" />
                </svg>
              </button>

              <button id="playPauseBtn" type="button" class="play-btn" title="Воспроизвести / Пауза" aria-label="Воспроизвести или поставить на паузу">
                <svg id="playPauseIcon" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <polygon points="7 5 19 12 7 19 7 5" />
                </svg>
              </button>

              <button id="seekFwdBtn" type="button" class="icon-btn" title="Вперёд на 10 сек" aria-label="Вперёд на 10 секунд">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M21 12a9 9 0 1 1-3-6.7L21 8" />
                  <path d="M21 3v5h-5" />
                </svg>
              </button>

              <button id="nextTrackBtn" type="button" class="icon-btn" title="Следующий трек" aria-label="Следующий трек">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <polygon points="5 5 16 12 5 19 5 5" />
                  <rect x="17.5" y="5" width="2.5" height="14" rx="1" />
                </svg>
              </button>
            </div>

            <div class="transport-right">
              <button id="loopBtn" type="button" class="icon-btn is-active" title="Повтор трека" aria-label="Повтор трека">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="17 1 21 5 17 9" />
                  <path d="M3 11V9a4 4 0 0 1 4-4h14" />
                  <polyline points="7 23 3 19 7 15" />
                  <path d="M21 13v2a4 4 0 0 1-4 4H3" />
                </svg>
              </button>

              <div class="volume-control">
                <button id="muteBtn" type="button" class="icon-btn" title="Звук" aria-label="Отключить или включить звук">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                    <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                    <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                  </svg>
                </button>
                <input id="volumeSlider" class="volume-slider" type="range" min="0" max="100" value="78" aria-label="Громкость" />
              </div>
            </div>
          </div>
        </div>

        <!-- MULTI-TRACK TIMELINE LANES -->
        <div class="timeline-section" aria-label="Многодорожечный таймлайн">
          <div class="timeline-head">
            <div class="timeline-label">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
                <circle cx="8" cy="6" r="2" fill="currentColor" />
                <circle cx="16" cy="12" r="2" fill="currentColor" />
                <circle cx="11" cy="18" r="2" fill="currentColor" />
              </svg>
              <span>Монтажная лента клипа</span>
            </div>

            <div class="timeline-tools" role="toolbar" aria-label="Инструменты монтажа">
              <button id="tlSplitBtn" type="button" class="tl-tool-btn" title="Разрезать сцену по плейхеду">Разрезать</button>
              <button id="tlTrimInBtn" type="button" class="tl-tool-btn" title="Установить начало рабочего диапазона по плейхеду">Начало In</button>
              <button id="tlTrimOutBtn" type="button" class="tl-tool-btn" title="Установить конец рабочего диапазона по плейхеду">Конец Out</button>
              <button id="tlMoveLeftBtn" type="button" class="tl-tool-btn" title="Сдвинуть выбранную сцену влево" aria-label="Сдвинуть влево">←</button>
              <button id="tlMoveRightBtn" type="button" class="tl-tool-btn" title="Сдвинуть выбранную сцену вправо" aria-label="Сдвинуть вправо">→</button>
              <button id="tlDeleteClipBtn" type="button" class="tl-tool-btn is-danger" title="Удалить выбранный сегмент">Удалить</button>
              <button id="tlResetBtn" type="button" class="tl-tool-btn" title="Сбросить монтаж трека">Сбросить</button>
              <span id="tlTrimBadge" class="tl-trim-badge" title="Активный диапазон воспроизведения">00:00 — 02:28</span>
            </div>

            <div id="timelineTicks" class="timeline-ticks"></div>
          </div>

          <div id="timelineGrid" class="timeline-grid">
            <div id="timelineTrimZone" class="timeline-trim-zone" aria-hidden="true"></div>
            <div id="timelinePlayhead" class="timeline-playhead" aria-hidden="true"></div>

            <div class="timeline-row">
              <div class="lane-meta">
                <span class="lane-name is-video">ВИДЕО</span>
                <button id="toggleVideoLane" type="button" class="lane-toggle" title="Включить/скрыть эффекты клипа" aria-label="Переключить видеодорожку">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7Z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </button>
              </div>
              <div id="videoLane" class="lane-track"></div>
            </div>

            <div class="timeline-row">
              <div class="lane-meta">
                <span class="lane-name is-audio">АУДИО</span>
                <button id="toggleAudioLane" type="button" class="lane-toggle" title="Отключить/включить аудиодорожку" aria-label="Переключить аудиодорожку">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                    <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                  </svg>
                </button>
              </div>
              <div id="audioLane" class="lane-track"></div>
            </div>

            <div class="timeline-row">
              <div class="lane-meta">
                <span class="lane-name is-lyrics">ТИТРЫ</span>
                <button id="toggleLyricsLane" type="button" class="lane-toggle" title="Показать/скрыть субтитры на клипе" aria-label="Переключить дорожку титров">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <line x1="7" y1="13" x2="13" y2="13" />
                    <line x1="7" y1="16" x2="17" y2="16" />
                  </svg>
                </button>
              </div>
              <div id="lyricsLane" class="lane-track"></div>
            </div>
          </div>

          <div id="timelineClipEditor" class="timeline-clip-editor" hidden>
            <span id="tlClipEditorLabel" class="tl-editor-label">Сцена</span>
            <input id="tlClipEditInput" type="text" class="tl-editor-input" maxlength="120" placeholder="Название сцены или текст титра..." />
            <button id="tlClipApplyBtn" type="button" class="tl-tool-btn is-gold">Применить</button>
            <button id="tlClipCloseBtn" type="button" class="tl-tool-btn" aria-label="Закрыть редактор">✕</button>
          </div>
        </div>
      </section>

      <!-- ZONE 3: RIGHT AI PROMPT STUDIO -->
      <aside class="panel prompt-panel" aria-label="ИИ-генератор">
        <div class="assistant-head">
          <h2 class="assistant-title">Создайте стих, песню или клип</h2>
          <p class="assistant-sub">Выберите режим, опишите идею — стоимость рассчитается сразу по числу слов.</p>
        </div>

        <div class="field-group">
          <span class="field-label">Режим генерации</span>
          <div id="genModeToggle" class="mode-switcher-3" role="tablist" aria-label="Режим генерации">
            <button type="button" class="mode-tab-btn" data-gen-mode="poem" role="tab" aria-selected="false">Стих</button>
            <button type="button" class="mode-tab-btn is-selected" data-gen-mode="song" role="tab" aria-selected="true">Песня</button>
            <button type="button" class="mode-tab-btn" data-gen-mode="clip" role="tab" aria-selected="false">Видеоклип</button>
          </div>
        </div>

        <div class="preset-cards">
          <button type="button" class="preset-card is-gold" data-preset="birthday">
            <span class="preset-card-title">Хит-поздравление на юбилей</span>
            <span class="preset-tag">Поп · Женский</span>
          </button>
          <button type="button" class="preset-card is-dark" data-preset="cyber">
            <span class="preset-card-title">Ночной проспект · синтвейв 80-х</span>
            <span class="preset-tag">Синтвейв · Дуэт</span>
          </button>
        </div>

        <div class="field-group">
          <div class="field-label-row">
            <label class="field-label" for="promptInput">Текст или описание идеи (промпт)</label>
            <button id="autoLyricsBtn" type="button" class="field-action">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 3l1.9 5.8H20l-4.9 3.6 1.9 5.8L12 14.6 7 18.2l1.9-5.8L4 8.8h6.1z" />
              </svg>
              <span>Черновик текста</span>
            </button>
          </div>
          <textarea id="promptInput" class="prompt-textarea" placeholder="Например: Трек о ночной Москве, неоновые витрины, драйвовый припев про свободу и огни дорог..."></textarea>
        </div>

        <!-- OPERATOR HELP BLOCK -->
        <div class="operator-help-box">
          <span class="operator-help-text">Не знаете, как составить промт? Позовите оператора, и он вам поможет</span>
          ${ue?`<a id="studioOperatorLink" href="${p(ue)}" target="_blank" rel="noopener noreferrer" class="operator-help-link">Telegram</a>`:'<span class="operator-help-link">Оператор</span>'}
        </div>

        <div class="field-group">
          <span class="field-label">Жанр</span>
          <div id="genreChips" class="chip-grid" role="group" aria-label="Выбор жанра">
            <button type="button" class="chip is-selected" data-genre="Поп">Поп</button>
            <button type="button" class="chip" data-genre="Рэп">Рэп</button>
            <button type="button" class="chip" data-genre="Рок">Рок</button>
            <button type="button" class="chip" data-genre="Шансон">Шансон</button>
            <button type="button" class="chip" data-genre="Синтвейв">Синтвейв</button>
          </div>
        </div>

        <div class="field-group">
          <span class="field-label">Настроение</span>
          <div id="moodChips" class="chip-grid" role="group" aria-label="Выбор настроения">
            <button type="button" class="chip is-selected" data-mood="Драйв">Драйв</button>
            <button type="button" class="chip" data-mood="Ночной">Ночной</button>
            <button type="button" class="chip" data-mood="Лирика">Лирика</button>
            <button type="button" class="chip" data-mood="Праздник">Праздник</button>
          </div>
        </div>

        <div class="field-group">
          <span class="field-label">Вокал</span>
          <div id="voiceToggle" class="segmented" role="group" aria-label="Выбор голоса">
            <button type="button" class="seg-btn is-selected" data-voice="Женский">Женский</button>
            <button type="button" class="seg-btn" data-voice="Мужской">Мужской</button>
            <button type="button" class="seg-btn" data-voice="Дуэт">Дуэт</button>
          </div>
        </div>

        <div class="field-group">
          <span class="field-label">Формат</span>
          <div id="videoFormatToggle" class="segmented is-two" role="group" aria-label="Формат видео">
            <button type="button" class="seg-btn is-selected" data-format="16:9">Клип 16:9</button>
            <button type="button" class="seg-btn" data-format="9:16">Reels 9:16</button>
          </div>
        </div>

        <!-- LIVE CALCULATOR X * Кг = Y + CTA -->
        <div class="prompt-sticky-footer">
          <div id="calculatorBoxMount"></div>

          <div class="generate-cta-wrap">
            <div id="genProgress" class="gen-progress" aria-live="polite">
              <div class="gen-progress-top">
                <span id="genStageLabel">Отправка заказа...</span>
                <span id="genPercent">0%</span>
              </div>
              <div class="gen-bar-track">
                <div id="genBarFill" class="gen-bar-fill"></div>
              </div>
            </div>

            <button id="generateBtn" type="button" class="btn-generate">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
              </svg>
              <span>Создать</span>
            </button>
          </div>
        </div>
      </aside>
    </main>
  `;const k=r=>a.querySelector(r),rt=k("#workspace"),Se=k("#trackList"),Ct=k("#trackCountBadge"),$t=k("#activeTrackTitle"),At=k("#metaGenre"),Qe=k("#metaBpm"),Lt=k("#metaKey"),ot=k("#metaVoice"),lt=k("#viewCover"),ct=k("#viewVideo"),dt=k("#viewLyrics"),ut=k("#heroDisc"),V=k("#heroCoverImg"),Y=k("#heroPlayOverlay"),be=k("#heroPlayIcon"),Re=k("#prevCoverBtn"),Ut=k("#prevCoverImg"),ts=k("#prevCoverLabel"),ua=k("#nextCoverBtn"),as=k("#nextCoverImg"),ss=k("#nextCoverLabel"),ns=k("#captionCurrent"),is=k("#captionNext"),Dt=k("#haloCanvas"),Vt=k("#videoStageCanvas"),rs=k("#videoSceneBadge"),os=k("#videoTimecodeBadge"),Fe=k("#lyricsStageBox"),ne=k("#waveformWrap"),Je=k("#waveformCanvas"),et=k("#waveTooltip"),ls=k("#timeCurrent"),cs=k("#timeDuration"),ma=k("#playPauseBtn"),ds=k("#playPauseIcon"),pa=k("#prevTrackBtn"),fa=k("#nextTrackBtn"),ha=k("#seekBackBtn"),va=k("#seekFwdBtn"),Zt=k("#loopBtn"),tt=k("#muteBtn"),zt=k("#volumeSlider"),us=k("#timelineTicks"),ye=k("#timelineGrid"),ga=k("#timelineTrimZone"),ms=k("#timelinePlayhead"),ba=k("#tlSplitBtn"),ya=k("#tlTrimInBtn"),xa=k("#tlTrimOutBtn"),Mt=k("#tlMoveLeftBtn"),Rt=k("#tlMoveRightBtn"),Pt=k("#tlDeleteClipBtn"),ka=k("#tlResetBtn"),ps=k("#tlTrimBadge"),mt=k("#timelineClipEditor"),wa=k("#tlClipEditorLabel"),Ue=k("#tlClipEditInput"),_a=k("#tlClipApplyBtn"),Ta=k("#tlClipCloseBtn"),Pe=k("#videoLane"),pt=k("#audioLane"),ft=k("#lyricsLane"),Ht=k("#toggleVideoLane"),Wt=k("#toggleAudioLane"),Gt=k("#toggleLyricsLane"),ve=k("#promptInput"),Sa=k("#autoLyricsBtn"),at=k("#generateBtn"),ht=k("#genProgress"),Kt=k("#genStageLabel"),Xt=k("#genPercent"),vt=k("#genBarFill"),fs=k("#calculatorBoxMount"),hs=new Map,Ea=r=>{const l=hs.get(r);if(l)return l;const d=new Image;return d.src=r,hs.set(r,d),d};["/kwork-demos/zvukkadr-v2/img/cover1.jpg","/kwork-demos/zvukkadr-v2/img/cover2.jpg","/kwork-demos/zvukkadr-v2/img/cover3.jpg"].forEach(Ea);const gt=()=>{fs&&Pi(fs,(ve==null?void 0:ve.value)??"",_,B.publicConfig.calculator)},vn=()=>{const r=u.trim().toLowerCase();return o.filter(l=>m==="video"&&!l.hasVideo||m==="fav"&&!l.fav?!1:r?`${l.title} ${l.genre} ${l.mood} ${l.voice} ${l.lyrics.map(h=>h.text).join(" ")}`.toLowerCase().includes(r):!0)},De=()=>{if(!Se||!Ct)return;const r=vn();if(Ct.textContent=String(r.length),r.length===0){Se.innerHTML='<div class="library-empty">По выбранному фильтру треки не найдены</div>';return}Se.innerHTML=r.map(l=>{const d=l.id===c,h=d&&f?'<span class="eq-bars" aria-hidden="true"><span></span><span></span><span></span></span>':'<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="7 5 19 12 7 19 7 5" /></svg>';return`
          <div class="track-item ${d?"is-active":""}" data-track-id="${p(l.id)}" role="listitem" tabindex="0">
            <div class="track-thumb-wrap">
              <img class="track-thumb" src="${p(l.cover)}" alt="${p(l.title)}" />
              <span class="track-play-overlay">${h}</span>
            </div>
            <div class="track-info">
              <span class="track-name">${p(l.title)}</span>
              <span class="track-sub">${p(l.genre)} · ${l.bpm} BPM${l.hasVideo?" · Клип":""}</span>
            </div>
            <div class="track-right">
              <span class="track-dur">${Ie(l.duration)}</span>
              <button type="button" class="fav-btn ${l.fav?"is-fav":""}" data-fav-id="${p(l.id)}" aria-label="Добавить в избранное" title="Избранное">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="${l.fav?"currentColor":"none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </button>
            </div>
          </div>
        `}).join("")},Ca=(r,l)=>{let d=0;for(let h=0;h<r.lyrics.length;h++){const A=r.lyrics[h];A&&l>=A.time&&(d=h)}return d},Yt=()=>{if(!Fe)return;const r=T(),l=Ca(r,y);Fe.innerHTML=r.lyrics.map((d,h)=>`
          <button type="button" class="lyric-row ${h===l?"is-active":""}" data-lyric-time="${d.time}">
            <span class="lyric-time">${Ie(d.time)}</span>
            <span class="lyric-text">${p(d.text)}</span>
          </button>
        `).join("")},gn=()=>{if(!mt||!wa||!Ue)return;const r=T();if(!v){mt.hidden=!0;return}if(v.lane==="video"){const l=r.scenes[v.index];if(!l){v=null,mt.hidden=!0;return}mt.hidden=!1,wa.textContent=`Сцена #${v.index+1}`,Ue.value=l.label}else{const l=r.lyrics[v.index];if(!l){v=null,mt.hidden=!0;return}mt.hidden=!1,wa.textContent=`Титр #${v.index+1}`,Ue.value=l.text}},Oe=()=>{const r=T(),l=z(r);if(ps&&(ps.textContent=`${Ie(l.start)} — ${Ie(l.end)}`),us){const d=[0,.25,.5,.75,1];us.innerHTML=d.map(h=>`<span>${Ie(r.duration*h)}</span>`).join("")}if(Pe&&(Pe.innerHTML=r.scenes.map((d,h)=>`
            <div class="tl-clip tl-clip-video ${(v==null?void 0:v.lane)==="video"&&v.index===h?"is-selected":""}" data-lane="video" data-clip-index="${h}" style="flex: ${d.weight} 1 0;">
              <img src="${p(r.cover)}" alt="" />
              <span>${p(d.label)}</span>
            </div>
          `).join(""),Pe.classList.toggle("is-dimmed",!j)),pt){const d=[{label:`Вокальная дорожка (${r.voice})`,weight:46},{label:`Аранжировка и бас · ${r.bpm} BPM`,weight:34},{label:"Мастеринг -14 LUFS",weight:20}];pt.innerHTML=d.map(h=>`
            <div class="tl-clip tl-clip-audio" style="flex: ${h.weight} 1 0;">
              <span>${p(h.label)}</span>
            </div>
          `).join(""),pt.classList.toggle("is-dimmed",!ae)}if(ft){const d=r.lyrics.slice(0,6);ft.innerHTML=d.map((h,A)=>`
            <div class="tl-clip tl-clip-lyrics ${(v==null?void 0:v.lane)==="lyrics"&&v.index===A?"is-selected":""}" data-lane="lyrics" data-clip-index="${A}" style="flex: 1 1 0;">
              <span>${p(h.text)}</span>
            </div>
          `).join(""),ft.classList.toggle("is-dimmed",!K)}if(Mt&&Rt){const d=(v==null?void 0:v.lane)==="video";Mt.disabled=!d||((v==null?void 0:v.index)??0)<=0,Rt.disabled=!d||((v==null?void 0:v.index)??0)>=r.scenes.length-1}if(Pt){const d=(v==null?void 0:v.lane)==="video"?r.scenes.length>1:(v==null?void 0:v.lane)==="lyrics"?r.lyrics.length>1:!1;Pt.disabled=!d}gn()},$a=()=>{const r='<polygon points="7 5 19 12 7 19 7 5" />',l='<rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" />';ds&&(ds.innerHTML=f?l:r),be&&(be.innerHTML=f?l:r),ut==null||ut.classList.toggle("is-playing",f)},xe=()=>{const r=T(),l=r.duration>0?Math.min(1,Math.max(0,y/r.duration)):0;ls&&(ls.textContent=Ie(y)),ne==null||ne.setAttribute("aria-valuenow",String(Math.round(l*100)));const d=Ca(r,y),h=r.lyrics[d],A=r.lyrics[d+1];if(ns&&(ns.textContent=K?h?h.text:r.title:"Титры скрыты на дорожке ТИТРЫ"),is&&(is.textContent=K&&A?A.text:`${r.genre} · ${r.bpm} BPM · ${r.voice}`),Fe==null||Fe.querySelectorAll(".lyric-row").forEach((G,fe)=>{G.classList.toggle("is-active",fe===d)}),Pe&&ye&&ms){const G=Pe.getBoundingClientRect(),fe=ye.getBoundingClientRect();if(G.width>0&&fe.width>0){const me=G.left-fe.left,we=me+l*G.width;if(ms.style.left=`${we}px`,ga){const Ee=z(r),Ce=r.duration>0?Ee.start/r.duration:0,de=r.duration>0?Ee.end/r.duration:1,pe=me+Ce*G.width,X=Math.max(8,(de-Ce)*G.width);ga.style.left=`${pe}px`,ga.style.width=`${X}px`}}}let te=W(r).findIndex(G=>y>=G.start&&y<=G.end);te<0&&(te=Math.min(Math.max(0,r.scenes.length-1),Math.floor(l*r.scenes.length)));const ce=r.scenes[te];rs&&(rs.textContent=`СЦЕНА 0${te+1} · ${ce?ce.label.toUpperCase():"КЛИП"}`),os&&(os.textContent=`${Un(y)} · 24 FPS`)},bt=()=>{if(!Je)return;const r=Je.getContext("2d");if(!r)return;const l=window.devicePixelRatio||1,d=Je.width/l,h=Je.height/l;if(d<=0||h<=0)return;r.save(),r.scale(l,l),r.clearRect(0,0,d,h);const A=T(),N=A.waveform,te=N.length,ce=A.duration>0?y/A.duration:0,G=ie.getEnergy(),fe=10,me=d-fe*2,we=me/te,Ee=Math.max(2,we*.62),Ce=h*.5,de=h*.42;r.fillStyle="rgba(255, 255, 255, 0.05)",r.fillRect(fe,Ce-.5,me,1);for(let X=0;X<te;X++){const ke=X/te,Me=fe+X*we,Ze=f&&Math.abs(ke-ce)<.045?1+G*.35:1,yt=N[X]??.3,$s=Math.min(de,yt*de*Ze),wn=ke<=ce,_n=ee!==null&&ke<=ee;wn?r.fillStyle="#F5C518":_n?r.fillStyle="rgba(245, 197, 24, 0.42)":r.fillStyle="#323747";const As=Ce-$s,Ls=Math.max(3,$s*2);r.beginPath(),typeof r.roundRect=="function"?r.roundRect(Me,As,Ee,Ls,2):r.rect(Me,As,Ee,Ls),r.fill()}const pe=fe+ce*me;r.fillStyle="#FFF7D6",r.fillRect(pe-1,4,2,h-8),r.beginPath(),r.arc(pe,Ce,5,0,Math.PI*2),r.fillStyle="#F5C518",r.fill(),r.lineWidth=2,r.strokeStyle="#0D0E12",r.stroke(),r.restore()},Aa=()=>{if(!ne||!Je)return;const r=ne.getBoundingClientRect();if(r.width<=0||r.height<=0)return;const l=window.devicePixelRatio||1;Je.width=Math.round(r.width*l),Je.height=Math.round(r.height*l),bt()},bn=r=>{if(!Dt)return;const l=Dt.getContext("2d");if(!l)return;const d=Dt.width,h=Dt.height,A=d/2,N=h/2;l.clearRect(0,0,d,h);const te=48,ce=104,G=ie.getSpectrum(),fe=r*.002;for(let me=0;me<te;me++){const we=me/te*Math.PI*2-Math.PI/2;let Ee=.08+Math.sin(fe+me*.45)*.04;G&&f&&(Ee=.1+(G[me%32]??0)/255*.78);const Ce=6+Ee*20,de=A+Math.cos(we)*ce,pe=N+Math.sin(we)*ce,X=A+Math.cos(we)*(ce+Ce),ke=N+Math.sin(we)*(ce+Ce);l.strokeStyle=f?`rgba(245, 197, 24, ${.28+Ee*.68})`:"rgba(245, 197, 24, 0.18)",l.lineWidth=2.4,l.lineCap="round",l.beginPath(),l.moveTo(de,pe),l.lineTo(X,ke),l.stroke()}},vs=r=>{var Ce;if(!Vt)return;const l=Vt.getContext("2d");if(!l)return;const d=Vt.width,h=Vt.height,A=T(),N=Ea(A.cover),te=ie.getEnergy(),ce=ie.getSpectrum(),G=r*.001;if(l.clearRect(0,0,d,h),l.fillStyle="#08090C",l.fillRect(0,0,d,h),N.complete&&N.naturalWidth>0){const de=j?1.08+Math.sin(G*.45)*.05+te*.06:1.02,pe=j?Math.cos(G*.35)*24:0,X=j?Math.sin(G*.28)*16:0,ke=N.naturalWidth/N.naturalHeight,Me=d/h;let Ze=d*de,yt=h*de;ke>Me?Ze=yt*ke:yt=Ze/ke,l.save(),l.drawImage(N,(d-Ze)/2+pe,(h-yt)/2+X,Ze,yt),l.restore()}const fe=l.createRadialGradient(d*.5,h*.45,d*.15,d*.5,h*.5,d*.68);if(fe.addColorStop(0,"rgba(13, 14, 18, 0.14)"),fe.addColorStop(1,"rgba(13, 14, 18, 0.82)"),l.fillStyle=fe,l.fillRect(0,0,d,h),j){const de=Qa[A.genre]??da,pe=l.createRadialGradient(d*(.3+Math.sin(G*.6)*.22),h*.35,10,d*.5,h*.5,d*.52);pe.addColorStop(0,`rgba(245, 197, 24, ${.14+te*.32})`),pe.addColorStop(1,"rgba(245, 197, 24, 0)"),l.fillStyle=pe,l.fillRect(0,0,d,h);for(let X=0;X<16;X++){const ke=(X*89+G*(16+X%5*6))%(d+40)-20,Me=h-(X*53+G*(22+X%4*8))%(h+40),Ze=2+X%4*1.4+te*3;l.beginPath(),l.arc(ke,Me,Ze,0,Math.PI*2),l.fillStyle=X%3===0?de.accent:"rgba(245, 197, 24, 0.42)",l.globalAlpha=.28+X%3*.12,l.fill()}l.globalAlpha=1}const me=42,Ee=(d-80)/me;for(let de=0;de<me;de++){let pe=.14+Math.abs(Math.sin(G*2.5+de*.35))*.12;ce&&f&&(pe=.12+(ce[de%32]??0)/255*.85);const X=6+pe*44;l.fillStyle="rgba(245, 197, 24, 0.72)",l.fillRect(40+de*Ee,h-22-X,Math.max(4,Ee*.58),X)}if(K){const de=Ca(A,y),pe=((Ce=A.lyrics[de])==null?void 0:Ce.text)??A.title;l.save(),l.font='700 28px "Space Grotesk", "Inter", sans-serif',l.textAlign="center",l.textBaseline="middle";const X=Math.min(d-80,l.measureText(pe).width+44),ke=(d-X)/2,Me=h-134;l.fillStyle="rgba(13, 14, 18, 0.76)",l.beginPath(),typeof l.roundRect=="function"?l.roundRect(ke,Me,X,54,12):l.rect(ke,Me,X,54),l.fill(),l.strokeStyle="rgba(245, 197, 24, 0.45)",l.lineWidth=1.5,l.stroke(),l.fillStyle="#F4F5F7",l.fillText(pe,d/2,Me+28,d-110),l.restore()}},gs=()=>{const r=T(),{prev:l,next:d}=J();$t&&($t.textContent=r.title),At&&(At.textContent=r.genre),Qe&&(Qe.textContent=`${r.bpm} BPM`),Lt&&(Lt.textContent=r.key),ot&&(ot.textContent=r.voice),cs&&(cs.textContent=Ie(r.duration)),V&&(V.src=r.cover,V.alt=`Обложка трека ${r.title}`),Ut&&(Ut.src=l.cover),ts&&(ts.textContent=l.title),as&&(as.src=d.cover),ss&&(ss.textContent=d.title),Ea(r.cover),Yt(),Oe(),xe(),bt()},bs=()=>{f=!1,ie.stop(),$a(),De()},La=()=>{const r=T(),l=z(r);(y<l.start||y>=l.end-.15)&&(y=l.start),f=!0,ie.start(r),$a(),De()},Qt=()=>{f?bs():La()},st=(r,l)=>{if(!o.some(h=>h.id===r))return;c=r,v=null;const d=T();y=z(d).start,gs(),De(),(l||f)&&La()},Le=r=>{const l=T();y=Math.min(l.duration,Math.max(0,r)),f&&(ie.stepIndex=Math.floor(y*(l.bpm/60)*4)%32),xe(),bt()},Jt=r=>{g=r,a.querySelectorAll("[data-stage-mode]").forEach(l=>{const d=l.dataset.stageMode===r;l.classList.toggle("is-active",d),l.setAttribute("aria-selected",String(d))}),lt==null||lt.classList.toggle("is-visible",r==="cover"),ct==null||ct.classList.toggle("is-visible",r==="video"),dt==null||dt.classList.toggle("is-visible",r==="lyrics"),r==="video"&&vs(performance.now())},Ma=r=>{rt==null||rt.setAttribute("data-mobile-tab",r),a.querySelectorAll("[data-mobile-switch]").forEach(l=>{l.classList.toggle("is-active",l.dataset.mobileSwitch===r)}),r==="stage"&&requestAnimationFrame(()=>{Aa(),xe()})},Ve=(r,l)=>{r==="format"?$.format=l==="9:16"?"9:16":"16:9":$[r]=l;const d={genre:"#genreChips [data-genre]",mood:"#moodChips [data-mood]",voice:"#voiceToggle [data-voice]",format:"#videoFormatToggle [data-format]"},h={genre:"genre",mood:"mood",voice:"voice",format:"format"};a.querySelectorAll(d[r]).forEach(A=>{A.classList.toggle("is-selected",A.dataset[h[r]]===l)})},yn=r=>{_=r,a.querySelectorAll("[data-gen-mode]").forEach(l=>{const d=l.dataset.genMode===r;l.classList.toggle("is-selected",d),l.setAttribute("aria-selected",String(d))}),gt()},xn=async()=>{var d;if(H)return;if(!B.user){e.onOpenAuth("login");return}const r=(ve==null?void 0:ve.value.trim())??"",l=Ei.safeParse({mode:_,prompt:r,params:{genre:$.genre,mood:$.mood,voice:$.voice,format:$.format}});if(!l.success){I(((d=l.error.issues[0])==null?void 0:d.message)??"Введите текст или описание идеи"),ve==null||ve.focus();return}H=!0,at&&(at.disabled=!0),ht==null||ht.classList.add("is-active"),Kt&&(Kt.textContent="Отправка заказа в студию..."),Xt&&(Xt.textContent="40%"),vt&&(vt.style.width="40%");try{const h=await oe.createOrder(l.data);Kt&&(Kt.textContent="Готово! Добавляем в студию..."),Xt&&(Xt.textContent="100%"),vt&&(vt.style.width="100%"),aa(h.user);const A=Xs(h.order,o.length+1);i(A),o.unshift(A),m="all",a.querySelectorAll("[data-lib-filter]").forEach(N=>{const te=N.dataset.libFilter==="all";N.classList.toggle("is-active",te),N.setAttribute("aria-selected",String(te))}),st(A.id,h.order.mode!=="poem"),h.order.mode==="poem"?Jt("lyrics"):h.order.mode==="clip"?Jt("video"):Jt("cover"),Ma("stage"),I(`Заказ «${A.title}» создан!`)}catch(h){h instanceof _e?h.status===401?e.onOpenAuth("login"):h.status===402&&h.insufficientBalance?e.onOpenTopup(h.insufficientBalance):I(h.message):I("Не удалось создать заказ. Попробуйте снова.")}finally{H=!1,at&&(at.disabled=!1),ht==null||ht.classList.remove("is-active"),vt&&(vt.style.width="0%")}};B.user&&oe.getOrders().then(r=>{if(r.orders.length>0){const l=new Set(o.map(h=>h.id)),d=r.orders.map((h,A)=>{const N=Xs(h,A+10);return i(N),N}).filter(h=>!l.has(h.id));d.length>0&&(o.unshift(...d),De())}}).catch(()=>{}),Se==null||Se.addEventListener("click",r=>{const l=r.target,d=l.closest("[data-fav-id]");if(d){r.stopPropagation();const A=d.dataset.favId,N=o.find(te=>te.id===A);N&&(N.fav=!N.fav,De(),I(N.fav?`«${N.title}» добавлен в избранное`:`«${N.title}» убран из избранного`));return}const h=l.closest("[data-track-id]");if(h&&h.dataset.trackId){const A=h.dataset.trackId;A===c?Qt():st(A,!0),Ma("stage")}}),Se==null||Se.addEventListener("keydown",r=>{if(r.key==="Enter"||r.key===" "){const d=r.target.closest("[data-track-id]");d&&d.dataset.trackId&&(r.preventDefault(),st(d.dataset.trackId,!0))}}),a.querySelectorAll("[data-lib-filter]").forEach(r=>{r.addEventListener("click",()=>{const l=r.dataset.libFilter;(l==="all"||l==="video"||l==="fav")&&(m=l),a.querySelectorAll("[data-lib-filter]").forEach(d=>{const h=d===r;d.classList.toggle("is-active",h),d.setAttribute("aria-selected",String(h))}),De()})}),a.querySelectorAll("[data-stage-mode]").forEach(r=>{r.addEventListener("click",()=>{const l=r.dataset.stageMode;(l==="cover"||l==="video"||l==="lyrics")&&Jt(l)})}),Re==null||Re.addEventListener("click",()=>{const{prev:r}=J();st(r.id,f)}),ua==null||ua.addEventListener("click",()=>{const{next:r}=J();st(r.id,f)}),Y==null||Y.addEventListener("click",Qt),Fe==null||Fe.addEventListener("click",r=>{const d=r.target.closest("[data-lyric-time]");d&&(Le(Number(d.dataset.lyricTime)),f||La())}),ma==null||ma.addEventListener("click",Qt),pa==null||pa.addEventListener("click",()=>{const{prev:r}=J();st(r.id,f)}),fa==null||fa.addEventListener("click",()=>{const{next:r}=J();st(r.id,f)}),ha==null||ha.addEventListener("click",()=>Le(y-10)),va==null||va.addEventListener("click",()=>Le(y+10)),Zt==null||Zt.addEventListener("click",()=>{x=!x,Zt.classList.toggle("is-active",x),I(x?"Повтор трека включён":"Повтор трека выключен")}),tt==null||tt.addEventListener("click",()=>{R=!R,tt.classList.toggle("is-active",R),ie.applyVolume()}),zt==null||zt.addEventListener("input",()=>{M=Number(zt.value)/100,M>0&&R&&(R=!1,tt==null||tt.classList.remove("is-active")),ie.applyVolume()});const ys=r=>{if(!ne)return 0;const l=ne.getBoundingClientRect();return l.width<=0?0:Math.min(1,Math.max(0,(r-l.left)/l.width))};ne==null||ne.addEventListener("pointerdown",r=>{Q=!0,ne.setPointerCapture(r.pointerId);const l=ys(r.clientX);Le(l*T().duration)}),ne==null||ne.addEventListener("pointermove",r=>{const l=ys(r.clientX);ee=l;const d=ne.getBoundingClientRect(),h=Math.min(d.width-28,Math.max(28,l*d.width));et&&(et.style.left=`${h}px`,et.textContent=Ie(l*T().duration),et.classList.add("is-visible")),Q?Le(l*T().duration):bt()}),ne==null||ne.addEventListener("pointerup",()=>{Q=!1}),ne==null||ne.addEventListener("pointerleave",()=>{Q=!1,ee=null,et==null||et.classList.remove("is-visible"),bt()}),ne==null||ne.addEventListener("keydown",r=>{r.key==="ArrowLeft"?(r.preventDefault(),Le(y-5)):r.key==="ArrowRight"?(r.preventDefault(),Le(y+5)):r.key===" "&&(r.preventDefault(),Qt())});const xs=r=>{if(!Pe)return 0;const l=Pe.getBoundingClientRect();return l.width<=0?0:Math.min(1,Math.max(0,(r-l.left)/l.width))};let ks=0,Ra=!1;ye==null||ye.addEventListener("pointerdown",r=>{const l=r.target;if(l.closest(".lane-toggle")||l.closest(".lane-meta"))return;C=!0,ks=r.clientX,Ra=!1,ye.setPointerCapture(r.pointerId);const d=xs(r.clientX);Le(d*T().duration)}),ye==null||ye.addEventListener("pointermove",r=>{if(!C)return;Math.abs(r.clientX-ks)>3&&(Ra=!0);const l=xs(r.clientX);Le(l*T().duration)});const kn=r=>{if(C&&(C=!1,!Ra)){const d=r.target.closest(".tl-clip[data-lane][data-clip-index]");if(d){const h=d.dataset.lane,A=Number(d.dataset.clipIndex);(h==="video"||h==="lyrics")&&Number.isInteger(A)&&A>=0&&(v={lane:h,index:A},Oe(),xe())}}};ye==null||ye.addEventListener("pointerup",kn),ye==null||ye.addEventListener("pointercancel",()=>{C=!1}),ba==null||ba.addEventListener("click",()=>{const r=T(),l=W(r);let d=(v==null?void 0:v.lane)==="video"?v.index:l.findIndex(we=>y>=we.start&&y<=we.end);(d<0||d>=r.scenes.length)&&(d=0);const h=r.scenes[d],A=l[d];if(!h||!A)return;const N=Math.max(1,A.end-A.start);let te=.5;y>A.start+1&&y<A.end-1&&(te=Math.min(.85,Math.max(.15,(y-A.start)/N)));const ce=Math.max(2,h.weight),G=Math.max(1,Math.round(ce*te)),fe=Math.max(1,ce-G),me=h.label.replace(/\s*\(\d+\)$/,"");r.scenes.splice(d,1,{label:`${me} (1)`,weight:G},{label:`${me} (2)`,weight:fe}),v={lane:"video",index:d+1},U(),Oe(),xe(),I("Сцена разрезана на два фрагмента")}),ya==null||ya.addEventListener("click",()=>{const r=T(),l=z(r),d=Math.max(0,Math.min(l.end-2,Math.round(y*10)/10));r.trimStart=d,r.trimEnd=l.end,y<d&&Le(d),U(),Oe(),xe(),I(`Начало диапазона (In): ${Ie(d)}`)}),xa==null||xa.addEventListener("click",()=>{const r=T(),l=z(r),d=Math.min(r.duration,Math.max(l.start+2,Math.round(y*10)/10));r.trimStart=l.start,r.trimEnd=d,y>d&&Le(d),U(),Oe(),xe(),I(`Конец диапазона (Out): ${Ie(d)}`)});const ws=r=>{if(!v||v.lane!=="video")return;const l=T(),d=v.index,h=d+r;if(h<0||h>=l.scenes.length)return;const A=l.scenes[d],N=l.scenes[h];!A||!N||(l.scenes[d]=N,l.scenes[h]=A,v={lane:"video",index:h},U(),Oe(),xe())};Mt==null||Mt.addEventListener("click",()=>ws(-1)),Rt==null||Rt.addEventListener("click",()=>ws(1)),Pt==null||Pt.addEventListener("click",()=>{if(!v)return;const r=T();if(v.lane==="video"){if(r.scenes.length<=1){I("Нельзя удалить последнюю сцену");return}r.scenes.splice(v.index,1)}else{if(r.lyrics.length<=1){I("Нельзя удалить последний титр");return}r.lyrics.splice(v.index,1),Yt()}v=null,U(),Oe(),xe(),I("Сегмент удалён")}),ka==null||ka.addEventListener("click",()=>{const r=T(),l=t.get(r.id);l&&(r.scenes=s(l.scenes),r.lyrics=n(l.lyrics)),r.trimStart=0,r.trimEnd=r.duration,v=null;const d=qa();delete d[r.id],Ks(d),Yt(),Oe(),xe(),I("Монтаж трека сброшен к исходному")});const _s=()=>{if(!v||!Ue)return;const r=Ue.value.trim();if(!r){I("Введите текст");return}const l=T();if(v.lane==="video"){const d=l.scenes[v.index];d&&(d.label=r)}else{const d=l.lyrics[v.index];d&&(d.text=r),Yt()}U(),Oe(),xe(),I("Изменения применены")};_a==null||_a.addEventListener("click",_s),Ue==null||Ue.addEventListener("keydown",r=>{r.key==="Enter"&&(r.preventDefault(),_s())}),Ta==null||Ta.addEventListener("click",()=>{v=null,Oe()}),Ht==null||Ht.addEventListener("click",()=>{j=!j,Ht.classList.toggle("is-muted",!j),Pe==null||Pe.classList.toggle("is-dimmed",!j),I(j?"Визуальные эффекты клипа включены":"Визуальные эффекты клипа скрыты")}),Wt==null||Wt.addEventListener("click",()=>{ae=!ae,Wt.classList.toggle("is-muted",!ae),pt==null||pt.classList.toggle("is-dimmed",!ae),ie.applyVolume(),I(ae?"Аудиодорожка включена":"Аудиодорожка отключена (Mute)")}),Gt==null||Gt.addEventListener("click",()=>{K=!K,Gt.classList.toggle("is-muted",!K),ft==null||ft.classList.toggle("is-dimmed",!K),xe(),I(K?"Субтитры на клипе включены":"Субтитры на клипе скрыты")}),a.querySelectorAll("[data-gen-mode]").forEach(r=>{r.addEventListener("click",()=>{const l=r.dataset.genMode;(l==="poem"||l==="song"||l==="clip")&&yn(l)})}),a.querySelectorAll("[data-preset]").forEach(r=>{r.addEventListener("click",()=>{const l=r.dataset.preset,d=l?Ii[l]:void 0;d&&(ve&&(ve.value=d.prompt),Ve("genre",d.genre),Ve("mood",d.mood),Ve("voice",d.voice),Ve("format",d.format),gt(),I(`Шаблон «${d.genre} · ${d.voice}» загружен в редактор`))})}),Sa==null||Sa.addEventListener("click",()=>{ve&&(ve.value=ca[$.genre]??ca.Поп??"",gt(),I(`Сгенерирован черновик текста в жанре «${$.genre}»`))}),ve==null||ve.addEventListener("input",()=>{gt()}),a.querySelectorAll("#genreChips [data-genre]").forEach(r=>{r.addEventListener("click",()=>{r.dataset.genre&&Ve("genre",r.dataset.genre)})}),a.querySelectorAll("#moodChips [data-mood]").forEach(r=>{r.addEventListener("click",()=>{r.dataset.mood&&Ve("mood",r.dataset.mood)})}),a.querySelectorAll("#voiceToggle [data-voice]").forEach(r=>{r.addEventListener("click",()=>{r.dataset.voice&&Ve("voice",r.dataset.voice)})}),a.querySelectorAll("#videoFormatToggle [data-format]").forEach(r=>{r.addEventListener("click",()=>{r.dataset.format&&Ve("format",r.dataset.format)})}),at==null||at.addEventListener("click",()=>{xn()}),a.querySelectorAll("[data-mobile-switch]").forEach(r=>{r.addEventListener("click",()=>{r.dataset.mobileSwitch&&Ma(r.dataset.mobileSwitch)})});const Ts=()=>{Aa(),xe()};window.addEventListener("resize",Ts);let Ss=performance.now();const Es=r=>{const l=Math.min(.1,(r-Ss)/1e3);if(Ss=r,f){const d=T(),h=z(d);y+=l,y>=h.end&&(x?(y=h.start,ie.syncTime(y,d.bpm)):(y=h.end,bs())),xe(),bt()}g==="cover"?bn(r):g==="video"&&vs(r),se=requestAnimationFrame(Es)};return De(),gs(),$a(),gt(),Aa(),se=requestAnimationFrame(Es),{setSearchQuery:r=>{u=r,De()},refreshConfig:()=>{gt();const r=k("#studioOperatorLink"),l=Ne(B.publicConfig.operatorTelegramUrl);r&&l&&(r.href=l)},destroy:()=>{cancelAnimationFrame(se),window.removeEventListener("resize",Ts),ie.destroy()}}}const Bi={pending:"В очереди",processing:"В работе",ready:"Готово",failed:"Ошибка"},Ni={topup:"Пополнение",charge:"Списание",refund:"Возврат",admin_adjust:"Корректировка"};function ji(a,e){let t="orders",s=[],n=[],i=!0,o="",c=null,m=!1;const u=()=>{var R,j,ae,K;if(m)return;const{user:x,authReady:M}=B;if(!M){a.innerHTML='<main class="page-main"><div class="card"><div class="empty-state">Загрузка профиля...</div></div></main>';return}if(!x){a.innerHTML=`
        <main class="page-main">
          <div class="card" style="max-width: 520px; margin: 24px auto; text-align: center;">
            <h1 class="page-title" style="font-size: 22px;">Личный кабинет</h1>
            <p class="page-subtitle">Войдите или зарегистрируйтесь, чтобы видеть баланс, историю заказов и транзакций.</p>
            <div style="display: flex; gap: 10px; justify-content: center; flex-wrap: wrap;">
              <button id="accLoginBtn" type="button" class="btn btn-gold">Войти</button>
              <button id="accRegBtn" type="button" class="btn btn-ghost">Регистрация</button>
            </div>
          </div>
        </main>
      `,(R=a.querySelector("#accLoginBtn"))==null||R.addEventListener("click",()=>e.onOpenAuth("login")),(j=a.querySelector("#accRegBtn"))==null||j.addEventListener("click",()=>e.onOpenAuth("register"));return}a.innerHTML=`
      <main class="page-main">
        <div class="page-header">
          <div>
            <h1 class="page-title">Личный кабинет</h1>
            <p class="page-subtitle">Профиль, баланс, история заказов и финансовых операций</p>
          </div>
          <a href="/" data-link class="btn btn-ghost">Вернуться в студию</a>
        </div>

        <div class="stitch-account-top">
          <section class="stitch-profile-block" aria-label="Профиль">
            <div class="stitch-mono-label">ПРОФИЛЬ</div>
            <div class="stitch-profile-name">${p(x.displayName)}</div>
            <div class="stitch-profile-email">${p(x.email)}</div>
            <div class="stitch-profile-meta">
              <span>РЕГИСТРАЦИЯ: ${p(It(x.createdAt))}</span>
              <span class="stitch-status-active"><i aria-hidden="true"></i> АКТИВЕН</span>
            </div>
          </section>

          <section class="stitch-balance-island" aria-label="Баланс">
            <div class="stitch-balance-head">
              <span>ТЕКУЩИЙ БАЛАНС</span>
              <span>RUB</span>
            </div>
            <div class="stitch-balance-value">${p(he(x.balanceRub))}</div>
            <div class="stitch-balance-note">Списание по формуле X × Кг</div>
            <div class="cta-cluster">
              <button id="accTopupBtn" type="button" class="btn-pill stitch-balance-btn">Пополнить баланс</button>
              <button id="accTopupArrowBtn" type="button" class="btn-arrow-disc stitch-balance-arrow" aria-label="Пополнить баланс">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
                </svg>
              </button>
            </div>
          </section>
        </div>

        <div class="page-tabs" role="tablist">
          <button type="button" class="page-tab-btn ${t==="orders"?"is-active":""}" data-acc-tab="orders">
            История заказов (${s.length})
          </button>
          <button type="button" class="page-tab-btn ${t==="transactions"?"is-active":""}" data-acc-tab="transactions">
            Пополнения и списания (${n.length})
          </button>
        </div>

        ${o?`<div class="form-error">${p(o)}</div>`:""}

        <section class="card">
          ${i?'<div class="empty-state">Загрузка данных...</div>':t==="orders"?g():f()}
        </section>
      </main>
    `,(ae=a.querySelector("#accTopupBtn"))==null||ae.addEventListener("click",()=>e.onOpenTopup()),(K=a.querySelector("#accTopupArrowBtn"))==null||K.addEventListener("click",()=>e.onOpenTopup()),a.querySelectorAll("[data-acc-tab]").forEach(H=>{H.addEventListener("click",()=>{const ee=H.dataset.accTab;(ee==="orders"||ee==="transactions")&&(t=ee,u())})}),a.querySelectorAll("[data-toggle-order]").forEach(H=>{H.addEventListener("click",()=>{const ee=H.dataset.toggleOrder??null;c=c===ee?null:ee,u()})})},g=()=>s.length===0?'<div class="empty-state">У вас пока нет заказов. Перейдите в <a href="/" data-link style="color: var(--gold);">Студию</a>, чтобы создать первый проект.</div>':`
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Дата</th>
              <th>Режим</th>
              <th>Название / Промпт</th>
              <th>Стоимость</th>
              <th>Статус</th>
              <th>Результат</th>
            </tr>
          </thead>
          <tbody>
            ${s.map(x=>{const M=c===x.id,R=Ne(x.resultUrl),j=!!(x.resultText||R);return`
                  <tr>
                    <td style="white-space: nowrap; color: var(--text-secondary);">${p(It(x.createdAt))}</td>
                    <td><span class="studio-tag is-accent">${p(sa(x.mode))}</span></td>
                    <td>
                      <div style="font-weight: 600;">${p(x.title)}</div>
                      <div style="font-size: 12px; color: var(--text-muted); margin-top: 2px;">${p(x.prompt.slice(0,120))}${x.prompt.length>120?"…":""}</div>
                    </td>
                    <td style="font-family: var(--font-mono); white-space: nowrap;">${p(he(x.costRub))}</td>
                    <td><span class="status-badge status-${p(x.status)}">${p(Bi[x.status])}</span></td>
                    <td>
                      ${j?`<button type="button" class="btn btn-subtle" data-toggle-order="${p(x.id)}">${M?"Скрыть":"Открыть"}</button>`:'<span style="color: var(--text-muted); font-size: 12px;">Ожидается</span>'}
                    </td>
                  </tr>
                  ${M&&j?`
                    <tr>
                      <td colspan="6" style="background: var(--bg-elevated);">
                        ${x.resultText?`<pre style="margin: 0 0 10px; white-space: pre-wrap; font-family: inherit; font-size: 13px; color: var(--text-primary);">${p(x.resultText)}</pre>`:""}
                        ${R?`<a href="${p(R)}" target="_blank" rel="noopener noreferrer" class="btn btn-gold" style="text-decoration: none;">Открыть готовый файл</a>`:""}
                      </td>
                    </tr>
                  `:""}
                `}).join("")}
          </tbody>
        </table>
      </div>
    `,f=()=>n.length===0?'<div class="empty-state">Операций по балансу пока нет.</div>':`
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Дата</th>
              <th>Тип</th>
              <th>Сумма</th>
              <th>Баланс после</th>
              <th>Комментарий</th>
            </tr>
          </thead>
          <tbody>
            ${n.map(x=>{const M=x.amountKopeks>0?"+":"",R=x.amountKopeks>=0?"var(--success)":"#FCA5A5";return`
                  <tr>
                    <td style="white-space: nowrap; color: var(--text-secondary);">${p(It(x.createdAt))}</td>
                    <td>${p(Ni[x.type])}</td>
                    <td style="font-family: var(--font-mono); color: ${R}; white-space: nowrap;">${M}${p(he(x.amountRub))}</td>
                    <td style="font-family: var(--font-mono); white-space: nowrap;">${p(he(x.balanceAfterRub))}</td>
                    <td style="color: var(--text-secondary);">${p(x.comment)}</td>
                  </tr>
                `}).join("")}
          </tbody>
        </table>
      </div>
    `;return(async()=>{if(!B.user){i=!1,u();return}i=!0,o="",u();try{const[x,M]=await Promise.all([oe.getOrders(),oe.getWalletTransactions()]);if(m)return;s=x.orders,n=M.transactions}catch(x){if(m)return;o=x instanceof _e?x.message:"Не удалось загрузить данные кабинета"}finally{m||(i=!1,u())}})(),()=>{m=!0}}const Fi=[{value:"pending",label:"В очереди"},{value:"processing",label:"В работе"},{value:"ready",label:"Готово"},{value:"failed",label:"Ошибка"}];function Ui(a,e){let t="settings",s=!1,n={usersCount:0,ordersCount:0,totalBalanceKopeks:0},i=[],o="",c=null,m=[],u=null,g=[],f=null,y="Напиши яркую песню про ночной город и огни проспекта",x="song";const M=()=>{var C;a.innerHTML=`
      <main class="page-main">
        <div class="card" style="max-width: 520px; margin: 24px auto; text-align: center;">
          <h1 class="page-title" style="font-size: 22px;">Доступ запрещён</h1>
          <p class="page-subtitle">Эта страница доступна только администраторам сервиса.</p>
          <div>
            <button id="adminBackHomeBtn" type="button" class="btn btn-gold">На главную</button>
          </div>
        </div>
      </main>
    `,(C=a.querySelector("#adminBackHomeBtn"))==null||C.addEventListener("click",()=>{e("/")})},R=()=>{if(s)return;if(!B.authReady){a.innerHTML='<main class="page-main"><div class="card"><div class="empty-state">Проверка прав доступа...</div></div></main>';return}if(!B.user||B.user.role!=="admin"){M();return}a.innerHTML=`
      <main class="page-main">
        <div class="page-header">
          <div>
            <h1 class="page-title">Админ-панель</h1>
            <p class="page-subtitle">Управление сайтом, тарифами калькулятора, пользователями, заказами и FAQ</p>
          </div>
          <a href="/studio" data-link class="btn btn-ghost">Вернуться в студию</a>
        </div>

        <div class="stitch-admin-kpi-strip">
          <div class="stitch-kpi-cell">
            <strong>${n.usersCount}</strong>
            <span>ПОЛЬЗОВАТЕЛЯ</span>
          </div>
          <div class="stitch-kpi-cell">
            <strong>${n.ordersCount}</strong>
            <span>ЗАКАЗА</span>
          </div>
          <div class="stitch-kpi-cell">
            <strong>${p(he(n.totalBalanceKopeks/100))}</strong>
            <span>НА БАЛАНСАХ</span>
          </div>
        </div>

        <div class="page-tabs" role="tablist">
          <button type="button" class="page-tab-btn ${t==="settings"?"is-active":""}" data-admin-tab="settings">Настройки сайта</button>
          <button type="button" class="page-tab-btn ${t==="calculator"?"is-active":""}" data-admin-tab="calculator">Калькулятор</button>
          <button type="button" class="page-tab-btn ${t==="users"?"is-active":""}" data-admin-tab="users">Пользователи и балансы</button>
          <button type="button" class="page-tab-btn ${t==="orders"?"is-active":""}" data-admin-tab="orders">Заказы</button>
          <button type="button" class="page-tab-btn ${t==="faq"?"is-active":""}" data-admin-tab="faq">FAQ</button>
        </div>

        <section id="adminTabContent" class="card"></section>
      </main>
    `,a.querySelectorAll("[data-admin-tab]").forEach(v=>{v.addEventListener("click",()=>{const se=v.dataset.adminTab;se&&(t=se,Q())})});const C=a.querySelector("#adminTabContent");C&&(t==="settings"?j(C):t==="calculator"?ae(C):t==="users"?K(C):t==="orders"?H(C):ee(C))},j=C=>{var se;const v=B.publicConfig;C.innerHTML=`
      <h2 class="card-title">Настройки сайта</h2>
      <form id="adminSettingsForm" class="form-stack">
        <div class="grid-2">
          <div class="form-field">
            <label class="form-label" for="setBrandName">Название бренда (brandName)</label>
            <input id="setBrandName" name="brandName" class="form-input" value="${p(v.brandName)}" required />
          </div>
          <div class="form-field">
            <label class="form-label" for="setLegalEntity">Юр. лицо / владелец (legalEntity)</label>
            <input id="setLegalEntity" name="legalEntity" class="form-input" value="${p(v.legalEntity)}" required />
          </div>
        </div>
        <div class="grid-2">
          <div class="form-field">
            <label class="form-label" for="setContactEmail">Контактный Email</label>
            <input id="setContactEmail" name="contactEmail" type="email" class="form-input" value="${p(v.contactEmail)}" required />
          </div>
          <div class="form-field">
            <label class="form-label" for="setOperatorUrl">Telegram оператора (URL)</label>
            <input id="setOperatorUrl" name="operatorTelegramUrl" class="form-input" value="${p(v.operatorTelegramUrl)}" required />
          </div>
        </div>
        <div class="form-field">
          <label class="form-label" for="setPaymentUrl">Ссылка на оплату (paymentUrl)</label>
          <input id="setPaymentUrl" name="paymentUrl" class="form-input" value="${p(v.paymentUrl)}" required />
        </div>
        <div class="form-field">
          <label class="form-label" for="setPaymentHint">Подсказка по оплате (paymentHint)</label>
          <textarea id="setPaymentHint" name="paymentHint" class="form-textarea" required>${p(v.paymentHint)}</textarea>
        </div>
        <div>
          <button type="submit" class="btn btn-gold">Сохранить настройки</button>
        </div>
      </form>
    `,(se=C.querySelector("#adminSettingsForm"))==null||se.addEventListener("submit",async _=>{var z;_.preventDefault();const $=new FormData(_.currentTarget),T=Ci.safeParse({brandName:String($.get("brandName")??""),legalEntity:String($.get("legalEntity")??""),contactEmail:String($.get("contactEmail")??""),operatorTelegramUrl:String($.get("operatorTelegramUrl")??""),paymentUrl:String($.get("paymentUrl")??""),paymentHint:String($.get("paymentHint")??"")});if(!T.success){I(((z=T.error.issues[0])==null?void 0:z.message)??"Проверьте поля");return}try{const W=await oe.updateAdminSettings(T.data);Os(W.config),I("Настройки сайта сохранены")}catch(W){I(W instanceof _e?W.message:"Ошибка сохранения")}})},ae=C=>{const v=B.publicConfig.calculator,se=v.pricingMode??"per_word";C.innerHTML=`
      <h2 class="card-title">Настройки калькулятора</h2>
      <div class="grid-2">
        <form id="adminCalcForm" class="form-stack">
          <div class="form-field">
            <label class="form-label" for="calcPricingMode">Режим расчёта</label>
            <select id="calcPricingMode" name="pricingMode" class="form-select">
              <option value="per_word" ${se==="per_word"?"selected":""}>По словам (X × Кг)</option>
              <option value="fixed" ${se==="fixed"?"selected":""}>Фиксированная цена</option>
            </select>
          </div>
          <div class="grid-2">
            <div class="form-field">
              <label class="form-label" for="calcWordPrice">Цена слова (wordPrice)</label>
              <input id="calcWordPrice" name="wordPrice" type="number" step="0.01" min="0" class="form-input" value="${v.wordPrice}" required />
            </div>
            <div class="form-field">
              <label class="form-label" for="calcMinWords">Мин. слов (minWords)</label>
              <input id="calcMinWords" name="minWords" type="number" step="1" min="0" class="form-input" value="${v.minWords}" required />
            </div>
          </div>
          <div class="grid-2">
            <div class="form-field">
              <label class="form-label" for="calcMinOrderRub">Минимальная сумма заказа, ₽</label>
              <input id="calcMinOrderRub" name="minOrderRub" type="number" step="1" min="0" class="form-input" value="${v.minOrderRub}" required />
            </div>
            <div class="form-field">
              <label class="form-label" for="calcMaxOrderRub">Макс. стоимость заказа, ₽ (0 = без лимита)</label>
              <input id="calcMaxOrderRub" name="maxOrderRub" type="number" step="1" min="0" class="form-input" value="${v.maxOrderRub??0}" required />
            </div>
          </div>
          <div class="grid-3">
            <div class="form-field">
              <label class="form-label" for="calcPoem">Кг / Фикс · Стих</label>
              <input id="calcPoem" name="coefPoem" type="number" step="0.1" min="0" class="form-input" value="${v.coefPoem}" required />
            </div>
            <div class="form-field">
              <label class="form-label" for="calcSong">Кг / Фикс · Песня</label>
              <input id="calcSong" name="coefSong" type="number" step="0.1" min="0" class="form-input" value="${v.coefSong}" required />
            </div>
            <div class="form-field">
              <label class="form-label" for="calcClip">Кг / Фикс · Клип</label>
              <input id="calcClip" name="coefClip" type="number" step="0.1" min="0" class="form-input" value="${v.coefClip}" required />
            </div>
          </div>
          <div>
            <button type="submit" class="btn btn-gold">Сохранить коэффициенты</button>
          </div>
        </form>

        <div class="card stitch-admin-preview-island">
          <div class="stitch-admin-preview-head">
            <span class="stitch-mono-label">ПРЕВЬЮ РАСЧЁТА</span>
            <span class="stitch-status-active"><i aria-hidden="true"></i> LIVE</span>
          </div>
          <div class="form-field">
            <label class="form-label" for="calcPreviewMode">Режим</label>
            <select id="calcPreviewMode" class="form-select">
              <option value="poem" ${x==="poem"?"selected":""}>Стих</option>
              <option value="song" ${x==="song"?"selected":""}>Песня</option>
              <option value="clip" ${x==="clip"?"selected":""}>Видеоклип</option>
            </select>
          </div>
          <div class="form-field">
            <label class="form-label" for="calcPreviewPrompt">Тестовый промпт</label>
            <textarea id="calcPreviewPrompt" class="form-textarea">${p(y)}</textarea>
          </div>
          <div id="adminCalcPreviewOutput" class="calc-box stitch-admin-calc-out"></div>
        </div>
      </div>
    `;const _=C.querySelector("#adminCalcForm"),$=C.querySelector("#calcPreviewMode"),T=C.querySelector("#calcPreviewPrompt"),z=C.querySelector("#adminCalcPreviewOutput"),W=()=>{if(!_||!z)return;const U=new FormData(_),ie={pricingMode:String(U.get("pricingMode")??"per_word")==="fixed"?"fixed":"per_word",wordPrice:Number(U.get("wordPrice")??0)||0,minWords:Math.max(0,Math.floor(Number(U.get("minWords")??0)||0)),minOrderRub:Number(U.get("minOrderRub")??0)||0,maxOrderRub:Math.max(0,Number(U.get("maxOrderRub")??0)||0),coefPoem:Number(U.get("coefPoem")??0)||0,coefSong:Number(U.get("coefSong")??0)||0,coefClip:Number(U.get("coefClip")??0)||0,updatedAt:v.updatedAt};x=($==null?void 0:$.value)||"song",y=(T==null?void 0:T.value)??"";const ue=Xa(y,x,ie);z.innerHTML=`
        <div class="calc-head">
          <span class="calc-title">${p(sa(x))}</span>
          <span class="calc-formula-badge">${p(ue.formulaText)}</span>
        </div>
        <div class="calc-total-row">
          <span>Итого (${ue.effectiveWords} сл.):</span>
          <strong class="calc-total-val">${p(he(ue.totalRub))}</strong>
        </div>
      `};_==null||_.addEventListener("input",W),_==null||_.addEventListener("change",W),$==null||$.addEventListener("change",W),T==null||T.addEventListener("input",W),W(),_==null||_.addEventListener("submit",async U=>{var ue;U.preventDefault();const J=new FormData(_),ie=$i.safeParse({pricingMode:String(J.get("pricingMode")??"per_word"),wordPrice:Number(J.get("wordPrice")),minWords:Number(J.get("minWords")),minOrderRub:Number(J.get("minOrderRub")),maxOrderRub:Number(J.get("maxOrderRub")??0),coefPoem:Number(J.get("coefPoem")),coefSong:Number(J.get("coefSong")),coefClip:Number(J.get("coefClip"))});if(!ie.success){I(((ue=ie.error.issues[0])==null?void 0:ue.message)??"Проверьте числа");return}try{await oe.updateAdminCalculator(ie.data),await Fn(),I("Настройки калькулятора обновлены")}catch(k){I(k instanceof _e?k.message:"Ошибка сохранения")}})},K=C=>{var v,se,_;C.innerHTML=`
      <div style="display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap;">
        <h2 class="card-title">Пользователи и балансы</h2>
        <form id="adminUserSearchForm" style="display: flex; gap: 8px;">
          <input id="adminUserSearchInput" class="form-input" style="width: 240px;" placeholder="Поиск по email или имени..." value="${p(o)}" />
          <button type="submit" class="btn btn-ghost" style="height: 38px;">Найти</button>
        </form>
      </div>

      ${c?`
        <form id="adminBalanceForm" class="card" style="background: var(--bg-elevated); padding: 14px;">
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px;">
            <strong>Корректировка баланса: ${p(c.displayName)} (${p(c.email)})</strong>
            <button id="cancelBalanceAdjustBtn" type="button" class="btn btn-subtle">Отмена</button>
          </div>
          <div class="grid-2">
            <div class="form-field">
              <label class="form-label" for="adjAmountRub">Сумма, ₽ (отрицательная — списание)</label>
              <input id="adjAmountRub" name="amountRub" type="number" step="0.01" class="form-input" placeholder="Например, 500 или -100" required />
            </div>
            <div class="form-field">
              <label class="form-label" for="adjComment">Комментарий</label>
              <input id="adjComment" name="comment" class="form-input" placeholder="Пополнение через оператора" required />
            </div>
          </div>
          <div>
            <button type="submit" class="btn btn-gold">Применить</button>
          </div>
        </form>
      `:""}

      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Имя</th>
              <th>Email</th>
              <th>Роль</th>
              <th>Баланс</th>
              <th>Регистрация</th>
              <th>Действие</th>
            </tr>
          </thead>
          <tbody>
            ${i.length===0?'<tr><td colspan="6" class="empty-state">Пользователи не найдены</td></tr>':i.map($=>`
                  <tr>
                    <td><strong>${p($.displayName)}</strong></td>
                    <td>${p($.email)}</td>
                    <td><span class="studio-tag ${$.role==="admin"?"is-accent":""}">${p($.role)}</span></td>
                    <td style="font-family: var(--font-mono); color: var(--gold);">${p(he($.balanceRub))}</td>
                    <td style="color: var(--text-secondary); white-space: nowrap;">${p(It($.createdAt))}</td>
                    <td>
                      <button type="button" class="btn btn-subtle" data-pick-user="${p($.id)}">Изменить баланс</button>
                    </td>
                  </tr>
                `).join("")}
          </tbody>
        </table>
      </div>
    `,(v=C.querySelector("#adminUserSearchForm"))==null||v.addEventListener("submit",async $=>{$.preventDefault();const T=C.querySelector("#adminUserSearchInput");o=(T==null?void 0:T.value.trim())??"",await Q()}),C.querySelectorAll("[data-pick-user]").forEach($=>{$.addEventListener("click",()=>{const T=$.dataset.pickUser;c=i.find(z=>z.id===T)??null,R()})}),(se=C.querySelector("#cancelBalanceAdjustBtn"))==null||se.addEventListener("click",()=>{c=null,R()}),(_=C.querySelector("#adminBalanceForm"))==null||_.addEventListener("submit",async $=>{var W;if($.preventDefault(),!c)return;const T=new FormData($.currentTarget),z=Ai.safeParse({amountRub:Number(T.get("amountRub")),comment:String(T.get("comment")??"")});if(!z.success){I(((W=z.error.issues[0])==null?void 0:W.message)??"Проверьте сумму и комментарий");return}try{await oe.adjustUserBalance(c.id,z.data),c=null,I("Баланс пользователя обновлён"),await Q()}catch(U){I(U instanceof _e?U.message:"Ошибка корректировки")}})},H=C=>{var v,se;C.innerHTML=`
      <h2 class="card-title">Заказы пользователей (${m.length})</h2>

      ${u?`
        <form id="adminOrderEditForm" class="card" style="background: var(--bg-elevated); padding: 14px;">
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px;">
            <strong>Редактирование заказа: ${p(u.title)}</strong>
            <button id="cancelOrderEditBtn" type="button" class="btn btn-subtle">Отмена</button>
          </div>
          <div class="form-field">
            <label class="form-label" for="ordStatus">Статус</label>
            <select id="ordStatus" name="status" class="form-select">
              ${Fi.map(_=>`<option value="${_.value}" ${(u==null?void 0:u.status)===_.value?"selected":""}>${_.label}</option>`).join("")}
            </select>
          </div>
          <div class="form-field">
            <label class="form-label" for="ordResultText">Текст результата (resultText)</label>
            <textarea id="ordResultText" name="resultText" class="form-textarea">${p(u.resultText??"")}</textarea>
          </div>
          <div class="form-field">
            <label class="form-label" for="ordResultUrl">Ссылка на файл (resultUrl)</label>
            <input id="ordResultUrl" name="resultUrl" class="form-input" value="${p(u.resultUrl??"")}" placeholder="https://..." />
          </div>
          <div>
            <button type="submit" class="btn btn-gold">Сохранить заказ</button>
          </div>
        </form>
      `:""}

      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Дата</th>
              <th>Пользователь</th>
              <th>Режим</th>
              <th>Промпт</th>
              <th>Сумма</th>
              <th>Статус</th>
              <th>Действие</th>
            </tr>
          </thead>
          <tbody>
            ${m.length===0?'<tr><td colspan="7" class="empty-state">Заказов пока нет</td></tr>':m.map(_=>`
                  <tr>
                    <td style="white-space: nowrap; color: var(--text-secondary);">${p(It(_.createdAt))}</td>
                    <td>${p(_.userEmail??_.userId)}</td>
                    <td><span class="studio-tag is-accent">${p(sa(_.mode))}</span></td>
                    <td style="max-width: 280px;">
                      <div style="font-weight: 600;">${p(_.title)}</div>
                      <div style="font-size: 12px; color: var(--text-muted);">${p(_.prompt.slice(0,100))}${_.prompt.length>100?"…":""}</div>
                    </td>
                    <td style="font-family: var(--font-mono); white-space: nowrap;">${p(he(_.costRub))}</td>
                    <td><span class="status-badge status-${p(_.status)}">${p(_.status)}</span></td>
                    <td>
                      <button type="button" class="btn btn-subtle" data-edit-order="${p(_.id)}">Изменить</button>
                    </td>
                  </tr>
                `).join("")}
          </tbody>
        </table>
      </div>
    `,C.querySelectorAll("[data-edit-order]").forEach(_=>{_.addEventListener("click",()=>{const $=_.dataset.editOrder;u=m.find(T=>T.id===$)??null,R()})}),(v=C.querySelector("#cancelOrderEditBtn"))==null||v.addEventListener("click",()=>{u=null,R()}),(se=C.querySelector("#adminOrderEditForm"))==null||se.addEventListener("submit",async _=>{var U;if(_.preventDefault(),!u)return;const $=new FormData(_.currentTarget),T=String($.get("resultText")??"").trim(),z=String($.get("resultUrl")??"").trim(),W=Li.safeParse({status:String($.get("status")??"pending"),resultText:T||null,resultUrl:z||null});if(!W.success){I(((U=W.error.issues[0])==null?void 0:U.message)??"Проверьте поля заказа");return}try{await oe.updateAdminOrder(u.id,W.data),u=null,I("Заказ обновлён"),await Q()}catch(J){I(J instanceof _e?J.message:"Ошибка обновления заказа")}})},ee=C=>{var v,se;C.innerHTML=`
      <h2 class="card-title">Управление FAQ</h2>
      <form id="adminFaqForm" class="card" style="background: var(--bg-elevated); padding: 14px;">
        <div style="display: flex; align-items: center; justify-content: space-between;">
          <strong>${f?"Редактировать вопрос":"Добавить новый вопрос"}</strong>
          ${f?'<button id="cancelFaqEditBtn" type="button" class="btn btn-subtle">Отмена</button>':""}
        </div>
        <div class="form-field">
          <label class="form-label" for="faqQuestion">Вопрос</label>
          <input id="faqQuestion" name="question" class="form-input" value="${p((f==null?void 0:f.question)??"")}" required />
        </div>
        <div class="form-field">
          <label class="form-label" for="faqAnswer">Ответ</label>
          <textarea id="faqAnswer" name="answer" class="form-textarea" required>${p((f==null?void 0:f.answer)??"")}</textarea>
        </div>
        <div class="grid-2">
          <div class="form-field">
            <label class="form-label" for="faqSortOrder">Порядок сортировки</label>
            <input id="faqSortOrder" name="sortOrder" type="number" class="form-input" value="${(f==null?void 0:f.sortOrder)??10}" required />
          </div>
          <label class="form-checkbox-row" style="align-self: end; padding-bottom: 8px;">
            <input id="faqPublished" name="isPublished" type="checkbox" ${f?f.isPublished?"checked":"":"checked"} />
            <span>Опубликовано</span>
          </label>
        </div>
        <div>
          <button type="submit" class="btn btn-gold">${f?"Сохранить вопрос":"Добавить вопрос"}</button>
        </div>
      </form>

      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Порядок</th>
              <th>Вопрос</th>
              <th>Статус</th>
              <th>Действия</th>
            </tr>
          </thead>
          <tbody>
            ${g.length===0?'<tr><td colspan="4" class="empty-state">Вопросов пока нет</td></tr>':g.map(_=>`
                  <tr>
                    <td style="font-family: var(--font-mono);">${_.sortOrder}</td>
                    <td>
                      <strong>${p(_.question)}</strong>
                      <div style="font-size: 12px; color: var(--text-muted); margin-top: 2px;">${p(_.answer.slice(0,110))}${_.answer.length>110?"…":""}</div>
                    </td>
                    <td>${_.isPublished?"Опубликован":"Скрыт"}</td>
                    <td style="white-space: nowrap;">
                      <button type="button" class="btn btn-subtle" data-edit-faq="${p(_.id)}">Изм.</button>
                      <button type="button" class="btn btn-subtle" style="color: #FCA5A5;" data-del-faq="${p(_.id)}">Удалить</button>
                    </td>
                  </tr>
                `).join("")}
          </tbody>
        </table>
      </div>
    `,(v=C.querySelector("#cancelFaqEditBtn"))==null||v.addEventListener("click",()=>{f=null,R()}),C.querySelectorAll("[data-edit-faq]").forEach(_=>{_.addEventListener("click",()=>{const $=_.dataset.editFaq;f=g.find(T=>T.id===$)??null,R()})}),C.querySelectorAll("[data-del-faq]").forEach(_=>{_.addEventListener("click",async()=>{const $=_.dataset.delFaq;if($)try{await oe.deleteAdminFaq($),I("Вопрос удалён"),await Q()}catch(T){I(T instanceof _e?T.message:"Ошибка удаления")}})}),(se=C.querySelector("#adminFaqForm"))==null||se.addEventListener("submit",async _=>{var U,J;_.preventDefault();const $=_.currentTarget,T=new FormData($),z=((U=$.querySelector("#faqPublished"))==null?void 0:U.checked)===!0,W=Mi.safeParse({question:String(T.get("question")??""),answer:String(T.get("answer")??""),sortOrder:Number(T.get("sortOrder")??10),isPublished:z});if(!W.success){I(((J=W.error.issues[0])==null?void 0:J.message)??"Проверьте поля FAQ");return}try{f?(await oe.updateAdminFaq(f.id,W.data),I("Вопрос обновлён")):(await oe.createAdminFaq(W.data),I("Вопрос добавлен")),f=null,await Q()}catch(ie){I(ie instanceof _e?ie.message:"Ошибка сохранения FAQ")}})},Q=async()=>{if(s||!B.user||B.user.role!=="admin"){R();return}try{const C=await oe.getAdminOverview();if(s)return;if(n=C.stats,Os(C.config),t==="users"){const v=await oe.getAdminUsers(o);s||(i=v.users)}else if(t==="orders"){const v=await oe.getAdminOrders();s||(m=v.orders)}else if(t==="faq"){const v=await oe.getAdminFaq();s||(g=v.items)}}catch(C){s||I(C instanceof _e?C.message:"Ошибка загрузки админ-данных")}R()};return Q(),()=>{s=!0}}function Di(a,e={}){let t=e.initialTab??"login",s="",n=!1;const i=()=>{a.innerHTML="",document.removeEventListener("keydown",o)},o=m=>{m.key==="Escape"&&i()};document.addEventListener("keydown",o);const c=()=>{var u,g;a.innerHTML=`
      <div id="authModalBackdrop" class="modal-backdrop is-open" role="dialog" aria-modal="true" aria-labelledby="authModalTitle">
        <div class="modal-dialog modal-dialog-sm">
          <div class="modal-head">
            <div>
              <h2 id="authModalTitle">${t==="login"?"Вход в студию":"Регистрация"}</h2>
              <p>${t==="login"?"Войдите, чтобы создавать стихи, песни и клипы":"Создайте аккаунт для доступа к студии и балансу"}</p>
            </div>
            <button id="closeAuthModalBtn" type="button" class="modal-close" aria-label="Закрыть окно">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          <div class="auth-tabs" role="tablist">
            <button type="button" class="auth-tab-btn ${t==="login"?"is-active":""}" data-auth-tab="login">Вход</button>
            <button type="button" class="auth-tab-btn ${t==="register"?"is-active":""}" data-auth-tab="register">Регистрация</button>
          </div>

          ${s?`<div class="form-error" role="alert">${p(s)}</div>`:""}

          <form id="authForm" class="form-stack" novalidate>
            ${t==="register"?`
              <div class="form-field">
                <label class="form-label" for="authDisplayName">Имя</label>
                <input id="authDisplayName" name="displayName" type="text" class="form-input" placeholder="Например, Алексей" required autocomplete="name" />
              </div>
            `:""}

            <div class="form-field">
              <label class="form-label" for="authEmail">Email</label>
              <input id="authEmail" name="email" type="email" class="form-input" placeholder="you@example.com" required autocomplete="email" />
            </div>

            <div class="form-field">
              <label class="form-label" for="authPassword">Пароль</label>
              <input id="authPassword" name="password" type="password" class="form-input" placeholder="Минимум 6 символов" required autocomplete="${t==="login"?"current-password":"new-password"}" />
            </div>

            ${t==="register"?`
              <label class="form-checkbox-row">
                <input id="authAcceptLegal" name="acceptLegal" type="checkbox" />
                <span>
                  Принимаю <a href="/legal/terms" data-link>Пользовательское соглашение</a> и
                  <a href="/legal/privacy" data-link>Политику конфиденциальности</a>
                </span>
              </label>
            `:""}

            <button type="submit" class="btn-generate" ${n?"disabled":""}>
              ${n?"Подождите...":t==="login"?"Войти":"Создать аккаунт"}
            </button>
          </form>
        </div>
      </div>
    `,(u=a.querySelector("#closeAuthModalBtn"))==null||u.addEventListener("click",i),(g=a.querySelector("#authModalBackdrop"))==null||g.addEventListener("click",f=>{f.target===f.currentTarget&&i()}),a.querySelectorAll("[data-auth-tab]").forEach(f=>{f.addEventListener("click",()=>{const y=f.dataset.authTab;(y==="login"||y==="register")&&(t=y,s="",c())})}),a.querySelectorAll("a[data-link]").forEach(f=>{f.addEventListener("click",()=>{i()})});const m=a.querySelector("#authForm");m==null||m.addEventListener("submit",async f=>{var R,j,ae,K,H;if(f.preventDefault(),n)return;s="";const y=new FormData(m),x=String(y.get("email")??"").trim(),M=String(y.get("password")??"");if(t==="login"){const ee=Si.safeParse({email:x,password:M});if(!ee.success){s=((R=ee.error.issues[0])==null?void 0:R.message)??"Проверьте поля формы",c();return}n=!0,c();try{const Q=await oe.login(ee.data);aa(Q.user),I(`Добро пожаловать, ${Q.user.displayName}!`),i(),(j=e.onSuccess)==null||j.call(e)}catch(Q){n=!1,s=Q instanceof _e?Q.message:"Ошибка авторизации",c()}}else{const ee=String(y.get("displayName")??"").trim(),Q=((ae=m.querySelector("#authAcceptLegal"))==null?void 0:ae.checked)===!0,C=Ti.safeParse({email:x,password:M,displayName:ee,acceptLegal:Q});if(!C.success){s=((K=C.error.issues[0])==null?void 0:K.message)??"Проверьте поля формы",c();return}n=!0,c();try{const v=await oe.register(C.data);aa(v.user),I(`Аккаунт создан! Добро пожаловать, ${v.user.displayName}`),i(),(H=e.onSuccess)==null||H.call(e)}catch(v){n=!1,s=v instanceof _e?v.message:"Ошибка регистрации",c()}}})};c()}const Vi=[{id:"f1",question:"Как рассчитывается стоимость генерации?",answer:"Стоимость считается по формуле X × Кг = Y, где X — количество слов в вашем промпте (с учётом минимального порога), а Кг — коэффициент выбранного формата: стих, песня или видеоклип.",sortOrder:1,isPublished:!0},{id:"f2",question:"Как пополнить баланс на платформе?",answer:"Нажмите «+ Пополнить» в шапке или в личном кабинете, перейдите по защищённой ссылке оплаты и после подтверждения баланс обновится.",sortOrder:2,isPublished:!0},{id:"f3",question:"Чем отличаются режимы «Стих», «Песня» и «Видеоклип»?",answer:"«Стих» создаёт текст с ритмом и рифмой, «Песня» — готовый аудиомикс с вокалом и аранжировкой, а «Видеоклип» добавляет видеоряд и синхронизированные титры.",sortOrder:3,isPublished:!0},{id:"f4",question:"Сколько времени занимает обработка заказа?",answer:"Обычно генерация занимает от 30 секунд до нескольких минут. Готовый материал сразу появляется в Личном кабинете и в библиотеке Студии.",sortOrder:4,isPublished:!0},{id:"f5",question:"Можно ли скорректировать результат или уточнить параметры?",answer:"Да, в Студии доступна монтажная лента для подрезки и редактирования клипа, а также кнопка вызова оператора в Telegram.",sortOrder:5,isPublished:!0},{id:"f6",question:"Где хранятся мои заказы и история списаний?",answer:"Все созданные проекты и операции по балансу сохраняются в вашем Личном кабинете во вкладках «История заказов» и «Пополнения и списания».",sortOrder:6,isPublished:!0}];function Zi(a){let e=[],t=!0,s=null,n=!1;const i=()=>{if(n)return;const{publicConfig:c}=B,m=Ne(c.operatorTelegramUrl);a.innerHTML=`
      <main class="stitch-faq-main">
        <h1 class="stitch-faq-h1">Частые<br/>вопросы</h1>

        

        <div class="stitch-faq-grid">
          <div class="stitch-faq-col-left">
            ${t?'<div class="empty-state">Загрузка вопросов...</div>':e.length===0?'<div class="empty-state">Список вопросов пока пуст.</div>':`
                <div class="stitch-faq-list">
                  ${e.map((u,g)=>{const f=s===u.id,y=String(g+1).padStart(2,"0");return`
                        <article class="stitch-faq-item ${f?"is-open":""}">
                          <button type="button" class="stitch-faq-trigger" data-faq-id="${p(u.id)}" aria-expanded="${String(f)}">
                            <span class="stitch-faq-num">${y}</span>
                            <span class="stitch-faq-q">${p(u.question)}</span>
                            <span class="stitch-faq-sign" aria-hidden="true">${f?"−":"+"}</span>
                          </button>
                          <div class="stitch-faq-answer">${p(u.answer)}</div>
                        </article>
                      `}).join("")}
                </div>
              `}
          </div>

          <aside class="stitch-faq-col-right">
            <div class="stitch-faq-operator-island">
              <p>Не знаете, как составить промт? Позовите оператора, и он вам поможет</p>
              <div class="cta-cluster">
                ${m?`
                    <a href="${p(m)}" target="_blank" rel="noopener noreferrer" class="btn-pill stitch-faq-op-btn">Написать в Telegram</a>
                    <a href="${p(m)}" target="_blank" rel="noopener noreferrer" class="btn-arrow-disc stitch-faq-op-arrow" aria-label="Написать в Telegram">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
                      </svg>
                    </a>
                  `:'<a href="/studio" data-link class="btn-pill stitch-faq-op-btn">Открыть студию</a>'}
              </div>
            </div>

            <nav class="stitch-faq-legal-links" aria-label="Правовые документы">
              <a href="/legal/terms" data-link><span>Пользовательское соглашение</span><span>↗</span></a>
              <a href="/legal/privacy" data-link><span>Политика конфиденциальности</span><span>↗</span></a>
              <a href="/legal/cookies" data-link><span>Политика cookie</span><span>↗</span></a>
            </nav>
          </aside>
        </div>
      </main>
    `,a.querySelectorAll("[data-faq-id]").forEach(u=>{u.addEventListener("click",()=>{const g=u.dataset.faqId??null;s=s===g?null:g,i()})})};return(async()=>{var c,m;try{const u=await oe.getPublicFaq();if(n)return;e=u.items,s=((c=e[0])==null?void 0:c.id)??null}catch{if(n)return;e=Vi,s=((m=e[0])==null?void 0:m.id)??null}finally{n||(t=!1,i())}})(),()=>{n=!0}}const zi=`
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`,Hi=`
precision highp float;

varying vec2 vUv;
uniform float uTime;
uniform float uIntro;
uniform float uDarkMix;
uniform vec2 uResolution;
uniform vec2 uPointer;
uniform float uPointerActive;
uniform vec2 uPulsePos;
uniform float uPulse;

float hash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

float noise21(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 3; i++) {
    v += a * noise21(p);
    p = rot * p * 2.04 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return v;
}

// Sharp cusped star-like harmonic membrane radius
float membraneRadius(
  float angle,
  float time,
  float seed,
  vec2 pNorm,
  vec2 ptrNorm,
  float ptrAct,
  vec2 pulseNorm,
  float pulseAmt
) {
  // Pointed cusped peaks (sharper tips than plain sine waves)
  float p6 = pow(0.5 + 0.5 * cos(angle * 6.0 + time * 0.62 + seed), 2.4) * 0.095;
  float p8 = pow(0.5 + 0.5 * cos(angle * 8.0 - time * 0.48 + seed * 1.4), 2.8) * 0.068;
  float ridge5 = (1.0 - abs(sin(angle * 5.0 + time * 0.82 + seed * 2.1))) * 0.042;
  float ridge11 = (1.0 - abs(cos(angle * 11.0 - time * 0.36 + seed * 3.1))) * 0.020;

  // Fine organic plasma turbulence
  float turb = (fbm(vec2(cos(angle) * 2.4 + time * 0.22, sin(angle) * 2.4 - time * 0.18 + seed)) - 0.5) * 0.065;

  // Pointer pull toward cursor
  float ptrAngle = atan(ptrNorm.y, ptrNorm.x);
  float dAng = max(0.0, cos(angle - ptrAngle));
  float ptrPull = ptrAct * pow(dAng, 2.0) * 0.085 * clamp(length(ptrNorm) * 1.3, 0.15, 1.0);

  // Click/tap shockwave ripple
  float dClick = length(pNorm - pulseNorm);
  float wave = sin(dClick * 26.0 - (1.0 - pulseAmt) * 15.0) * exp(-dClick * 3.0) * pulseAmt * 0.055;

  return p6 + p8 + ridge5 + ridge11 + turb + ptrPull + wave - 0.055;
}

void main() {
  vec2 uv = vUv;
  float aspect = uResolution.x / max(uResolution.y, 1.0);

  vec2 p = uv - 0.5;
  p.x *= min(aspect, 1.65);

  vec2 ptr = uPointer - 0.5;
  ptr.x *= min(aspect, 1.65);

  vec2 clickP = uPulsePos - 0.5;
  clickP.x *= min(aspect, 1.65);

  p -= ptr * (0.042 * uPointerActive);

  float introEase = 1.0 - pow(1.0 - clamp(uIntro, 0.0, 1.0), 3.0);
  float scale = mix(0.26, 1.0, introEase);
  p /= max(scale, 0.01);

  float r = length(p);
  float angle = atan(p.y, p.x);

  // Internal plasma flow for color richness
  float plasma = fbm(p * 3.6 + vec2(uTime * 0.18, -uTime * 0.14));

  // 5 overlapping sharp harmonic membranes
  float r1 = 0.21 + membraneRadius(angle, uTime, 0.2, p, ptr, uPointerActive, clickP, uPulse);
  float r2 = 0.27 + membraneRadius(angle, uTime * 0.92, 1.5, p, ptr, uPointerActive, clickP, uPulse);
  float r3 = 0.33 + membraneRadius(angle, uTime * 0.84, 2.9, p, ptr, uPointerActive, clickP, uPulse);
  float r4 = 0.39 + membraneRadius(angle, uTime * 0.76, 4.3, p, ptr, uPointerActive, clickP, uPulse);
  float r5 = 0.45 + membraneRadius(angle, uTime * 0.68, 5.8, p, ptr, uPointerActive, clickP, uPulse);

  float fill1 = 1.0 - smoothstep(r1 - 0.08, r1 + 0.03, r);
  float fill2 = 1.0 - smoothstep(r2 - 0.09, r2 + 0.04, r);
  float fill3 = 1.0 - smoothstep(r3 - 0.10, r3 + 0.05, r);
  float fill4 = 1.0 - smoothstep(r4 - 0.11, r4 + 0.07, r);
  float fill5 = 1.0 - smoothstep(r5 - 0.12, r5 + 0.09, r);

  // Dual-stage filament contours (sharp white-pink core + soft caustic glow)
  float sharpRim =
    exp(-abs(r - r1) * 76.0) * 0.55 +
    exp(-abs(r - r2) * 72.0) * 0.75 +
    exp(-abs(r - r3) * 68.0) * 0.85 +
    exp(-abs(r - r4) * 64.0) * 0.92 +
    exp(-abs(r - r5) * 58.0) * 0.80;

  float softCaustic =
    exp(-abs(r - r2) * 20.0) * 0.35 +
    exp(-abs(r - r3) * 18.0) * 0.45 +
    exp(-abs(r - r4) * 16.0) * 0.52 +
    exp(-abs(r - r5) * 14.0) * 0.45;

  float ptrDist = length(p - ptr);
  float ptrGlow = uPointerActive * exp(-ptrDist * 4.5) * 0.30;

  float clickDist = length(p - clickP);
  float clickRing = exp(-pow((clickDist - (1.0 - uPulse) * 0.58) * 18.0, 2.0)) * uPulse * 0.55;

  // Light Mode Palette (100% luminous, ZERO black/grey outer tint)
  vec3 lCore  = vec3(1.0, 0.92, 0.10);
  vec3 lTang  = vec3(1.0, 0.56, 0.14);
  vec3 lCoral = vec3(1.0, 0.34, 0.32);
  vec3 lPink  = vec3(1.0, 0.28, 0.72);
  vec3 lRim   = vec3(1.0, 0.84, 0.94);

  // Dark Mode Palette (deep amber core for crisp white text contrast -> crimson-coral -> electric rose)
  vec3 dCore  = vec3(0.56, 0.24, 0.04);
  vec3 dTang  = vec3(0.76, 0.22, 0.10);
  vec3 dCoral = vec3(0.84, 0.16, 0.28);
  vec3 dPink  = vec3(0.86, 0.18, 0.70);
  vec3 dRim   = vec3(1.0, 0.68, 0.92);

  vec3 coreCol  = mix(lCore, dCore, uDarkMix);
  vec3 tangCol  = mix(lTang, dTang, uDarkMix);
  vec3 coralCol = mix(lCoral, dCoral, uDarkMix);
  vec3 pinkCol  = mix(lPink, dPink, uDarkMix);
  vec3 rimCol   = mix(lRim, dRim, uDarkMix);

  // Keep color field pure & luminous everywhere (never multiply by fill -> 0)
  vec3 col = pinkCol;
  col = mix(col, coralCol, clamp(fill4 * 0.85 + plasma * 0.22 * fill5, 0.0, 1.0));
  col = mix(col, tangCol, clamp(fill3 * 0.82 + plasma * 0.18 * fill3, 0.0, 1.0));
  col = mix(col, coreCol, clamp(fill1 * 0.92 + fill2 * 0.22, 0.0, 1.0));

  // Add dual-stage luminous filaments + pointer/click energy
  col += pinkCol * softCaustic * 0.36;
  col += rimCol * (sharpRim * 0.34 + clickRing) * (0.85 + ptrGlow);
  col += mix(vec3(1.0, 0.95, 0.60), vec3(1.0, 0.62, 0.44), uDarkMix) * ptrGlow * fill5;
  col = clamp(col, 0.0, 1.0);

  // Pure alpha falloff (fades cleanly into white/black canvas with zero dark shadow)
  float alpha = clamp(fill5 * 0.74 + fill4 * 0.22 + sharpRim * 0.24 + softCaustic * 0.18 + clickRing * 0.45, 0.0, 0.94);
  alpha *= introEase;
  float edgeX = smoothstep(0.0, 0.10, uv.x) * smoothstep(1.0, 0.90, uv.x);
  float edgeY = smoothstep(0.0, 0.12, uv.y) * smoothstep(1.0, 0.88, uv.y);
  alpha *= edgeX * edgeY;

  gl_FragColor = vec4(col * alpha, alpha);
}
`;function Ys(a,e,t){const s=a.createShader(e);return s?(a.shaderSource(s,t),a.compileShader(s),a.getShaderParameter(s,a.COMPILE_STATUS)?s:(a.deleteShader(s),null)):null}function Wi(a){var ut;if(typeof window>"u"||typeof document>"u")return()=>{};a.querySelectorAll(".stitch-hero-aura-canvas, .stitch-hero-aura-fallback").forEach(V=>V.remove());const e=document.createElement("canvas");e.className="stitch-hero-aura-canvas",e.setAttribute("aria-hidden","true"),a.insertBefore(e,a.firstChild);const t=e.getContext("webgl",{alpha:!0,antialias:!0,premultipliedAlpha:!0,powerPreference:"high-performance"});if(!t){e.remove();const V=document.createElement("div");return V.className="stitch-hero-aura-fallback",V.setAttribute("aria-hidden","true"),a.insertBefore(V,a.firstChild),()=>V.remove()}const s=Ys(t,t.VERTEX_SHADER,zi),n=Ys(t,t.FRAGMENT_SHADER,Hi);if(!s||!n)return e.remove(),()=>{};const i=t.createProgram();if(!i)return e.remove(),()=>{};if(t.attachShader(i,s),t.attachShader(i,n),t.linkProgram(i),!t.getProgramParameter(i,t.LINK_STATUS))return e.remove(),()=>{};const o=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,o),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),t.STATIC_DRAW);const c=t.getAttribLocation(i,"aPos");t.enableVertexAttribArray(c),t.vertexAttribPointer(c,2,t.FLOAT,!1,0,0);const m=t.getUniformLocation(i,"uTime"),u=t.getUniformLocation(i,"uIntro"),g=t.getUniformLocation(i,"uDarkMix"),f=t.getUniformLocation(i,"uResolution"),y=t.getUniformLocation(i,"uPointer"),x=t.getUniformLocation(i,"uPointerActive"),M=t.getUniformLocation(i,"uPulsePos"),R=t.getUniformLocation(i,"uPulse");let j=Bt()==="dark"?1:0,ae=j,K=.5,H=.5,ee=.5,Q=.5,C=0,v=0,se=.5,_=.5,$=0,T=!0,z=!document.hidden,W=!1,U=0,J=performance.now();const ie=J,ue=((ut=window.matchMedia)==null?void 0:ut.call(window,"(prefers-reduced-motion: reduce)").matches)??!1,k=()=>{const V=e.getBoundingClientRect(),Y=Math.min(window.devicePixelRatio||1,2),be=Math.max(2,Math.floor(V.width*Y)),Re=Math.max(2,Math.floor(V.height*Y));(e.width!==be||e.height!==Re)&&(e.width=be,e.height=Re)},rt=(V,Y)=>{const be=e.getBoundingClientRect();if(be.width<=0||be.height<=0)return null;const Re=(V-be.left)/be.width,Ut=1-(Y-be.top)/be.height;return[Math.max(0,Math.min(1,Re)),Math.max(0,Math.min(1,Ut))]},Se=V=>{if(ue)return;const Y=rt(V.clientX,V.clientY);Y&&(K=Y[0],H=Y[1],C=1)},Ct=()=>{C=0,K=.5,H=.5},$t=V=>{if(ue)return;const Y=rt(V.clientX,V.clientY);Y&&(se=Y[0],_=Y[1],$=1,K=Y[0],H=Y[1],C=1)},At=()=>{j=Bt()==="dark"?1:0,ue&&Qe(performance.now())},Qe=V=>{const Y=Math.min((V-J)*.001,.05);J=V;const be=(V-ie)*.001;ae+=(j-ae)*Math.min(1,Y*8),ee+=(K-ee)*Math.min(1,Y*7),Q+=(H-Q)*Math.min(1,Y*7),v+=(C-v)*Math.min(1,Y*4),$=Math.max(0,$-Y*1.15);const Re=ue?1:Math.min(be/1.15,1);t.viewport(0,0,e.width,e.height),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.useProgram(i),t.uniform1f(m,ue?.8:be),t.uniform1f(u,Re),t.uniform1f(g,ae),t.uniform2f(f,e.width,e.height),t.uniform2f(y,ee,Q),t.uniform1f(x,v),t.uniform2f(M,se,_),t.uniform1f(R,$),t.drawArrays(t.TRIANGLES,0,6)},Lt=V=>{if(W||!T||!z||ue){U=0;return}Qe(V),U=requestAnimationFrame(Lt)},ot=()=>{W||U||!T||!z||ue||(J=performance.now(),U=requestAnimationFrame(Lt))},lt=()=>{z=!document.hidden,z&&ot()},ct=new ResizeObserver(()=>{k(),ue&&Qe(performance.now())});ct.observe(e);const dt=new IntersectionObserver(V=>{var Y;T=!!((Y=V[0])!=null&&Y.isIntersecting),T&&ot()},{threshold:.01});return dt.observe(a),window.addEventListener("pointermove",Se,{passive:!0}),window.addEventListener("pointerdown",$t,{passive:!0}),document.addEventListener("pointerleave",Ct,{passive:!0}),document.addEventListener("visibilitychange",lt),window.addEventListener(Na,At),k(),Qe(performance.now()),ot(),()=>{var V;W=!0,U&&cancelAnimationFrame(U),ct.disconnect(),dt.disconnect(),window.removeEventListener("pointermove",Se),window.removeEventListener("pointerdown",$t),document.removeEventListener("pointerleave",Ct),document.removeEventListener("visibilitychange",lt),window.removeEventListener(Na,At),e.remove();try{t.deleteBuffer(o),t.deleteProgram(i),t.deleteShader(s),t.deleteShader(n),(V=t.getExtension("WEBGL_lose_context"))==null||V.loseContext()}catch{}}}function Gi(a){let e=!1,t="song",s="Бодрый синти-поп трек про ночной мегаполис",n=null;const i=()=>{const m=a.querySelector("#landingCalcMount");if(!m)return;const u=B.publicConfig.calculator,g=Xa(s,t,u);m.innerHTML=`<span class="stitch-calc-formula">${p(g.formulaText)}</span>`},o=()=>{const m=a.querySelector("#landingTariffsMount");if(!m)return;const u=B.publicConfig.calculator,g=u.pricingMode==="fixed",f=y=>g?he(y):`от ${he(Math.max(u.minOrderRub,u.minWords*u.wordPrice*y))}`;m.innerHTML=`
      <a href="/studio" data-link class="stitch-island-card is-sand" aria-label="01 Стих">
        <div class="stitch-island-stage">
          <div class="stitch-lyric-paper">
            <div class="stitch-lyric-tag">01 / ЛИРИКА</div>
            <p>В городе белых ночей<br/>звук обретает форму,<br/>каждый аккорд точней,<br/>каждый кадр — как норма.</p>
          </div>
        </div>
        <div class="stitch-island-foot">
          <span>01 СТИХ</span>
          <span>${p(f(u.coefPoem))}</span>
        </div>
      </a>

      <a href="/studio" data-link class="stitch-island-card is-mint" aria-label="02 Песня">
        <div class="stitch-island-stage">
          <div class="stitch-bg-word" aria-hidden="true">ПЕСНЯ</div>
          <div class="stitch-song-tile">
            <img src="/kwork-demos/zvukkadr-v2/img/cover1.jpg" alt="" />
            <span class="stitch-song-play" aria-hidden="true">▶</span>
          </div>
        </div>
        <div class="stitch-island-foot">
          <span>02 ПЕСНЯ</span>
          <span>${p(f(u.coefSong))}</span>
        </div>
      </a>

      <a href="/studio" data-link class="stitch-island-card is-lime" aria-label="03 Видеоклип">
        <div class="stitch-island-stage">
          <div class="stitch-clip-frame">
            <img src="/kwork-demos/zvukkadr-v2/img/cover2.jpg" alt="" />
          </div>
        </div>
        <div class="stitch-island-foot">
          <span>03 ВИДЕОКЛИП</span>
          <span>${p(f(u.coefClip))}</span>
        </div>
      </a>
    `};return(()=>{if(e)return;const{publicConfig:m}=B,u=Ne(m.operatorTelegramUrl),g=p(m.brandName);a.innerHTML=`
      <main class="stitch-landing-main">
        <!-- HERO -->
        <section class="stitch-hero">
          <h1 class="stitch-hero-h1">СТИХИ,<br/>ПЕСНИ<br/>И КЛИПЫ</h1>
          <p class="stitch-hero-sub">
            Нейросетевая студия звука и видео с понятной ценой до старта.
          </p>
          <div class="cta-cluster">
            <a href="/studio" data-link class="btn-pill">Открыть студию</a>
            <a href="/studio" data-link class="btn-arrow-disc" aria-label="Открыть студию">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M7 17L17 7" /><path d="M7 7h10v10" />
              </svg>
            </a>
          </div>
        </section>

        <!-- TICKER STRIP -->
        <div class="stitch-ticker" aria-label="Параметры студии">
          <span class="stitch-ticker-dot" aria-hidden="true"></span>
          <span>LIVE · 48 КГЦ · ФОРМУЛА X × КГ · СТИХ / ПЕСНЯ / ВИДЕОКЛИП</span>
        </div>

        <!-- 3 CONCENTRATED COLOR ISLANDS -->
        <section class="stitch-islands-section">
          <div id="landingTariffsMount" class="stitch-islands-grid"></div>
        </section>

        <!-- ЦЕНА СРАЗУ CALCULATOR -->
        <section class="stitch-calc-section" id="pricing">
          <div class="stitch-calc-left">
            <h2 class="stitch-calc-display">ЦЕНА<br/>СРАЗУ</h2>
          </div>

          <div class="stitch-calc-right">
            <label class="stitch-mono-label" for="landingCalcPrompt">ОПИШИТЕ ЗАДАЧУ</label>
            <input id="landingCalcPrompt" type="text" class="stitch-calc-input" value="${p(s)}" placeholder="Опишите сюжет, настроение или повод..." />

            <div class="stitch-calc-modes" role="tablist" aria-label="Режим расчёта">
              <button type="button" class="stitch-mode-pill ${t==="poem"?"is-selected":""}" data-landing-mode="poem">Стих</button>
              <button type="button" class="stitch-mode-pill ${t==="song"?"is-selected":""}" data-landing-mode="song">Песня</button>
              <button type="button" class="stitch-mode-pill ${t==="clip"?"is-selected":""}" data-landing-mode="clip">Клип</button>
            </div>

            <div class="stitch-calc-bottom">
              <div id="landingCalcMount"></div>
              <a href="/studio" data-link class="btn-pill">В студию</a>
            </div>
          </div>
        </section>

        <!-- OPERATOR HELP STRIP -->
        <section class="stitch-operator-strip">
          <div class="stitch-mono-label">${g} · 2026</div>
          <div class="stitch-operator-row">
            <h3 class="stitch-operator-title">Нужна помощь с промтом?</h3>
            ${u?`<a href="${p(u)}" target="_blank" rel="noopener noreferrer" class="btn-pill btn-pill-outline">Позвать оператора в Telegram</a>`:'<a href="/faq" data-link class="btn-pill btn-pill-outline">Перейти в FAQ</a>'}
          </div>
        </section>
      </main>
    `,o(),i(),a.querySelectorAll("[data-landing-mode]").forEach(x=>{x.addEventListener("click",()=>{const M=x.dataset.landingMode;M&&(t=M,a.querySelectorAll("[data-landing-mode]").forEach(R=>{R.classList.toggle("is-selected",R.dataset.landingMode===M)}),i())})});const f=a.querySelector("#landingCalcPrompt");f==null||f.addEventListener("input",()=>{s=f.value,i()});const y=a.querySelector(".stitch-hero");y&&(n==null||n(),n=Wi(y))})(),{refreshConfig:()=>{o(),i()},destroy:()=>{e=!0,n==null||n(),n=null}}}function Ba(a,e){const{publicConfig:t}=B,s=t.brandName.trim(),n=t.legalEntity.trim(),i=p(s),o=p(n),m=n.length>0&&n.toLowerCase()!==s.toLowerCase()?`${i} · ${o}`:i,u=p(t.contactEmail),g=Ne(t.operatorTelegramUrl),f=g?`<a href="${p(g)}" target="_blank" rel="noopener noreferrer">${p(g)}</a>`:"Telegram оператора",y={terms:"Пользовательское соглашение",privacy:"Политика конфиденциальности",cookies:"Политика использования файлов cookie"},x=(R,j)=>`<a href="/legal/${R}" data-link class="page-tab-btn ${R===e?"is-active":""}" style="display: inline-flex; align-items: center; text-decoration: none;">${j}</a>`,M=e==="terms"?`
        <h2>1. Общие положения</h2>
        <p>Настоящее Пользовательское соглашение регулирует порядок использования онлайн-сервиса <strong>${i}</strong> (далее — «Сервис»), предоставляемого <strong>${o}</strong>.</p>
        <p>Регистрируясь в Сервисе или оформляя заказ на генерацию стихов, песен или видеоклипов, пользователь подтверждает принятие условий настоящего Соглашения в полном объёме.</p>

        <h2>2. Предмет соглашения и порядок расчёта стоимости</h2>
        <p>Сервис предоставляет пользователю доступ к инструментам создания текстовых, музыкальных и видеоматериалов по описанию (промпту).</p>
        <p>Ориентировочная стоимость заказа рассчитывается в студии автоматически до подтверждения: по формуле <strong>X × Кг = Y</strong> (где X — количество слов в промпте с учётом минимального порога, а Кг — коэффициент режима «Стих», «Песня», «Видеоклип») либо по фиксированному тарифу режима, указанному в интерфейсе. Окончательная сумма списания фиксируется сервером в момент создания заказа.</p>

        <h2>3. Порядок оплаты и возврата денежных средств</h2>
        <p>Оплата заказов осуществляется с внутреннего баланса пользователя в российских рублях. При недостаточном балансе пользователь может пополнить его через платёжную форму или обратившись к оператору (${f}).</p>
        <p>Возврат неиспользованного остатка денежных средств на балансе, а также возврат по ошибочным или дублирующим списаниям осуществляется по обращению пользователя в службу поддержки на адрес <a href="mailto:${u}">${u}</a> или через ${f} с указанием email аккаунта, даты и суммы операции. Средства по неисполненным заказам (при техническом сбое со статусом «Ошибка») возвращаются на внутренний баланс или по исходным платёжным реквизитам в течение 3–10 рабочих дней.</p>

        <h2>4. Интеллектуальная собственность и ответственность</h2>
        <p>Пользователь обязуется не использовать Сервис для создания материалов, нарушающих законодательство РФ и права третьих лиц. Администрация Сервиса оставляет за собой право приостановить обслуживание при нарушении условий Соглашения.</p>

        <h2>5. Контакты</h2>
        <p>По всем вопросам работы Сервиса вы можете обратиться по адресу <a href="mailto:${u}">${u}</a> или через ${f}.</p>
      `:e==="privacy"?`
        <h2>1. Какие данные мы собираем</h2>
        <p>Сервис <strong>${i}</strong> (${o}) обрабатывает минимально необходимый объём персональных данных: адрес электронной почты, отображаемое имя, хеш пароля, историю заказов и операций по балансу.</p>

        <h2>2. Цели обработки персональных данных</h2>
        <ul>
          <li>Регистрация и аутентификация пользователя в Сервисе;</li>
          <li>Учёт баланса, оформление и выполнение заказов на генерацию;</li>
          <li>Обратная связь и техническая поддержка пользователей;</li>
          <li>Выполнение требований применимого законодательства.</li>
        </ul>

        <h2>3. Хранение и защита данных</h2>
        <p>Пароли хранятся исключительно в виде криптографического хеша. Сессии защищены HTTP-only cookie-файлами. Мы не передаём персональные данные третьим лицам, за исключением случаев, предусмотренных законом.</p>

        <h2>4. Права пользователя</h2>
        <p>Пользователь вправе запросить уточнение или удаление своих персональных данных, направив обращение на <a href="mailto:${u}">${u}</a> или оператору (${f}).</p>
      `:`
        <h2>1. Что такое файлы cookie</h2>
        <p>Cookie — это небольшие текстовые файлы, сохраняемые браузером при посещении сайта <strong>${i}</strong>.</p>

        <h2>2. Какие cookie мы используем</h2>
        <ul>
          <li><strong>Технические (обязательные) cookie</strong> — необходимы для поддержания авторизованной сессии (<code>zk_session</code>) и корректной работы личного кабинета и студии.</li>
          <li><strong>Локальное хранилище браузера (localStorage)</strong> — используется для запоминания факта принятия уведомления о cookie.</li>
        </ul>

        <h2>3. Управление cookie</h2>
        <p>Вы можете отключить или удалить cookie в настройках вашего браузера. При отключении технических cookie авторизация и оформление заказов в Сервисе будут недоступны.</p>

        <h2>4. Обратная связь</h2>
        <p>Вопросы по политике cookie можно направлять на <a href="mailto:${u}">${u}</a>.</p>
      `;a.innerHTML=`
    <main class="page-main">
      <div class="page-header">
        <div>
          <h1 class="page-title">${p(y[e])}</h1>
          <p class="page-subtitle">${m}</p>
        </div>
        <a href="/studio" data-link class="btn btn-ghost">Вернуться в студию</a>
      </div>

      <nav class="legal-nav" aria-label="Юридические документы">
        ${x("terms","Пользовательское соглашение")}
        ${x("privacy","Политика конфиденциальности")}
        ${x("cookies","Политика cookie")}
      </nav>

      <article class="card legal-article">
        ${M}
      </article>
    </main>
  `}qn();Ln(document);const mn=document.getElementById("app");if(!mn)throw new Error("Root #app element not found");mn.innerHTML=`
  <div class="studio-shell">
    <div id="headerMount"></div>
    <div id="viewMount" style="display: flex; flex-direction: column; flex: 1; min-height: 0;"></div>
    <div id="footerMount"></div>
  </div>
  <div id="cookieMount"></div>
  <div id="modalMount"></div>
  <div id="toast" class="toast" role="status" aria-live="polite"></div>
`;const Ki=document.getElementById("headerMount"),qe=document.getElementById("viewMount"),Xi=document.getElementById("footerMount"),Yi=document.getElementById("cookieMount"),pn=document.getElementById("modalMount");let ze=null,ta=null,Ke=null,qt=null,Qs,Js=!1;const fn=a=>{var t;const e=((t=a.split("?")[0])==null?void 0:t.split("#")[0])||"/";return e.length>1&&e.endsWith("/")?e.slice(0,-1):e},Wa=(a="login")=>{Di(pn,{initialTab:a})},Ga=(a={})=>{Wn(pn,a)},hn=()=>{Hn(Ki,{onOpenAuth:Wa,onOpenTopup:()=>Ga(),onNavigate:es,onSearchInput:a=>{B.studioSearchQuery=a,Ke==null||Ke.setSearchQuery(a)}}),Dn(Xi)},Ft=a=>{switch(ta&&(ta(),ta=null),ze&&(ze(),ze=null),Ke=null,qt=null,B.currentPath=a,hn(),a){case"/":{const e=Gi(qe);qt=e,ze=e.destroy;break}case"/studio":{const e=qi(qe,{onOpenAuth:Wa,onOpenTopup:t=>Ga(t?{requiredKopeks:t.requiredKopeks,balanceKopeks:t.balanceKopeks,paymentUrl:t.paymentUrl}:{})});B.studioSearchQuery&&e.setSearchQuery(B.studioSearchQuery),Ke=e,ze=e.destroy;break}case"/account":{ze=ji(qe,{onOpenAuth:Wa,onOpenTopup:()=>Ga()});break}case"/faq":{ze=Zi(qe);break}case"/admin":{ze=Ui(qe,es);break}case"/legal/terms":{Ba(qe,"terms");break}case"/legal/privacy":{Ba(qe,"privacy");break}case"/legal/cookies":{Ba(qe,"cookies");break}default:{qe.innerHTML=`
        <main class="page-main">
          <div class="card" style="max-width: 520px; margin: 24px auto; text-align: center;">
            <h1 class="page-title" style="font-size: 24px;">Страница не найдена</h1>
            <p class="page-subtitle">Запрошенный адрес не существует.</p>
            <div>
              <a href="/studio" data-link class="btn btn-gold" style="text-decoration: none;">Перейти в студию</a>
            </div>
          </div>
        </main>
      `;break}}ta=Rn(qe)},Ja=()=>{{const a=window.location.hash.replace(/^#/,"");return fn(a||"/")}};function es(a){const e=fn(a);if(e===B.currentPath){window.scrollTo({top:0,behavior:"smooth"});return}window.location.hash=`#${e}`,Ft(e),window.scrollTo({top:0})}document.addEventListener("click",a=>{const e=a.target,t=e==null?void 0:e.closest("a[data-link]");if(!t||a.metaKey||a.ctrlKey||a.shiftKey||a.altKey||t.target==="_blank")return;const s=t.getAttribute("href");!s||!s.startsWith("/")||(a.preventDefault(),es(s))});window.addEventListener("popstate",()=>{Ft(Ja())});window.addEventListener("hashchange",()=>{const a=Ja();a!==B.currentPath&&Ft(a)});jn(a=>{var s;hn(),Ke==null||Ke.refreshConfig(),qt==null||qt.refreshConfig();const e=((s=a.user)==null?void 0:s.id)??null;(e!==Qs||a.authReady!==Js)&&(Qs=e,Js=a.authReady,(a.currentPath==="/account"||a.currentPath==="/admin")&&Ft(a.currentPath))});Bn(Yi);Ft(Ja());B.authReady=!0;
