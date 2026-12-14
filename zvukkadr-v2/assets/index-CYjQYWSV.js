var Tn=Object.defineProperty;var Sn=(a,e,t)=>e in a?Tn(a,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[e]=t;var $e=(a,e,t)=>Sn(a,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))s(n);new MutationObserver(n=>{for(const i of n)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function t(n){const i={};return n.integrity&&(i.integrity=n.integrity),n.referrerPolicy&&(i.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?i.credentials="include":n.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(n){if(n.ep)return;n.ep=!0;const i=t(n);fetch(n.href,i)}})();const Cn=90,Ra=".ui-press, .ui-switch, .ui-dim, .ui-link";function En(a,e,t){return a<e?e:a>t?t:a}function $n(a){return!!a.disabled||a.getAttribute("aria-disabled")==="true"}function Ln(a){if(a.classList.contains("ui-press--surface"))return"0.985";const e=a.getBoundingClientRect();return En(1-8/Math.max(e.width+e.height,1),.9,.985).toFixed(4)}function Ps(a,e,t){if($n(a))return;const s=a.getBoundingClientRect();a.style.setProperty("--ui-press-scale",Ln(a)),e!==void 0&&t!==void 0&&s.width>0&&s.height>0?(a.style.setProperty("--ui-px",`${((e-s.left)/s.width*100).toFixed(1)}%`),a.style.setProperty("--ui-py",`${((t-s.top)/s.height*100).toFixed(1)}%`)):(a.style.setProperty("--ui-px","50%"),a.style.setProperty("--ui-py","50%")),a._uiPressAt=performance.now(),a._uiPressTimer!==void 0&&window.clearTimeout(a._uiPressTimer),a.setAttribute("data-pressed","")}function Oa(a){if(!a||!a.hasAttribute("data-pressed"))return;const e=performance.now()-(a._uiPressAt??0),t=Math.max(0,Cn-e);a._uiPressTimer!==void 0&&window.clearTimeout(a._uiPressTimer),a._uiPressTimer=window.setTimeout(()=>{a.removeAttribute("data-pressed"),a.style.removeProperty("--ui-px"),a.style.removeProperty("--ui-py")},t)}function Rs(a=document){a.querySelectorAll("button, .btn, .btn-pill, .btn-arrow-disc, .stitch-mode-pill, .stitch-faq-trigger, .operator-help-link").forEach(e=>{e.classList.add("ui-press","ui-focus"),(e.classList.contains("btn-gold")||e.classList.contains("btn-pill")||e.classList.contains("btn-arrow-disc")||e.classList.contains("play-btn")||e.classList.contains("balance-topup-btn")||e.classList.contains("operator-help-link"))&&(e.classList.contains("btn-pill-outline")||e.classList.add("ui-press--on-dark"))}),a.querySelectorAll('.stitch-island-card, .track-item, [role="slider"]:not(input)').forEach(e=>{e.classList.add("ui-press","ui-press--surface","ui-focus")}),a.querySelectorAll('a[href^="mailto:"], .cookie-text a, .empty-state a').forEach(e=>{e.classList.add("ui-link","ui-focus")}),a.querySelectorAll(".nav-link, .brand, .footer-links a, .stitch-faq-legal-links a, .user-name-link").forEach(e=>{e.classList.add("ui-dim","ui-focus")}),a.querySelectorAll('input:not([type="checkbox"]):not([type="radio"]):not([type="range"]), textarea, select').forEach(e=>{e.classList.add("ui-field")})}function An(a=document){let e=null;const t=u=>{var x;const g=u;if(g.pointerType==="mouse"&&g.button!==0)return;const h=g.target,y=(x=h==null?void 0:h.closest)==null?void 0:x.call(h,Ra);!y||!a.contains(y)||(e=y,Ps(y,g.clientX,g.clientY))},s=()=>{Oa(e),e=null},n=u=>{var x;const g=u;if(g.repeat)return;const h=g.target,y=(x=h==null?void 0:h.closest)==null?void 0:x.call(h,Ra);y&&(g.key===" "||g.key==="Enter")&&(g.type==="keydown"?Ps(y):Oa(y))},i=u=>{var y;const g=u.target,h=(y=g==null?void 0:g.closest)==null?void 0:y.call(g,Ra);h&&Oa(h)};a.addEventListener("pointerdown",t,{passive:!0}),window.addEventListener("pointerup",s,{passive:!0}),window.addEventListener("pointercancel",s,{passive:!0}),a.addEventListener("keydown",n),a.addEventListener("keyup",n),a.addEventListener("focusout",i);let o=!1;const c=document.getElementById("app")??document.body,m=new MutationObserver(()=>{o||(o=!0,requestAnimationFrame(()=>{o=!1,Rs(c)}))});return m.observe(c,{childList:!0,subtree:!0}),Rs(document),()=>{m.disconnect(),a.removeEventListener("pointerdown",t),window.removeEventListener("pointerup",s),window.removeEventListener("pointercancel",s),a.removeEventListener("keydown",n),a.removeEventListener("keyup",n),a.removeEventListener("focusout",i)}}const Mn=[".stitch-calc-section",".stitch-operator-strip",".stitch-faq-item",".stitch-balance-island",".stitch-admin-preview-island"].join(", ");function Pn(a){var n;if(typeof window>"u")return()=>{};const e=Array.from(a.querySelectorAll(Mn));if(e.length===0)return()=>{};if(((n=window.matchMedia)==null?void 0:n.call(window,"(prefers-reduced-motion: reduce)").matches)||typeof IntersectionObserver>"u")return e.forEach(i=>i.classList.add("is-visible")),()=>{};e.forEach(i=>{const o=i.getBoundingClientRect();i.classList.add("zk-reveal"),o.top<window.innerHeight*.96&&i.classList.add("is-visible")});const s=new IntersectionObserver(i=>{for(const o of i)o.isIntersecting&&(o.target.classList.add("is-visible"),s.unobserve(o.target))},{threshold:.08,rootMargin:"0px 0px -24px 0px"});return e.forEach(i=>{i.classList.contains("is-visible")||s.observe(i)}),()=>s.disconnect()}function Rn(a){a&&(a.classList.remove("is-spinning"),a.offsetWidth,a.classList.add("is-spinning"))}const tn="zvukkadr_theme",Na="zvukkadr:theme-change";function an(a){return a==="dark"?"dark":"light"}function Bt(){if(typeof document>"u")return"light";const a=document.documentElement.dataset.theme;if(a==="dark"||a==="light")return a;try{return an(localStorage.getItem(tn))}catch{return"light"}}function On(a){const e=an(a);typeof document<"u"&&(document.documentElement.dataset.theme=e,document.documentElement.style.colorScheme=e);try{localStorage.setItem(tn,e)}catch{}typeof window<"u"&&window.dispatchEvent(new CustomEvent(Na,{detail:e}))}function qn(){const a=Bt()==="dark"?"light":"dark";return On(a),a}function In(){const a=Bt();return typeof document<"u"&&(document.documentElement.dataset.theme=a,document.documentElement.style.colorScheme=a),a}const Os="zk_cookie_accepted";function Bn(a){let e=!1;try{e=localStorage.getItem(Os)==="1"}catch{e=!1}if(e){a.innerHTML="";return}a.innerHTML=`
    <div id="cookieBanner" class="cookie-banner" role="region" aria-label="Уведомление об использовании cookie">
      <div class="cookie-text">
        Мы используем технические cookie-файлы для работы авторизации и сохранения настроек студии.
        Подробнее в <a href="/legal/cookies" data-link>Политике cookie</a>.
      </div>
      <button id="acceptCookieBtn" type="button" class="btn btn-gold">Принять</button>
    </div>
  `;const t=a.querySelector("#acceptCookieBtn"),s=a.querySelector("#cookieBanner");t==null||t.addEventListener("click",()=>{try{localStorage.setItem(Os,"1")}catch{}s==null||s.classList.add("is-hidden")})}class _e extends Error{constructor(t,s,n="API_ERROR",i=null){super(s);$e(this,"status");$e(this,"code");$e(this,"insufficientBalance");this.name="ApiError",this.status=t,this.code=n,this.insufficientBalance=i}}async function re(a,e){const t=new Headers(e==null?void 0:e.headers);(e==null?void 0:e.body)!==void 0&&!t.has("Content-Type")&&t.set("Content-Type","application/json");const s=await fetch(a,{...e,headers:t,credentials:"include"}),n=await s.text();let i=null;if(n)try{i=JSON.parse(n)}catch{i=null}if(!s.ok){const o=i&&typeof i=="object"?i:{},c=typeof o.error=="string"?o.error:"API_ERROR";if(s.status===402&&c==="INSUFFICIENT_BALANCE"){const u={error:"INSUFFICIENT_BALANCE",message:typeof o.message=="string"?o.message:"Недостаточно средств на балансе",requiredKopeks:typeof o.requiredKopeks=="number"?o.requiredKopeks:0,balanceKopeks:typeof o.balanceKopeks=="number"?o.balanceKopeks:0,paymentUrl:typeof o.paymentUrl=="string"?o.paymentUrl:""};throw new _e(s.status,u.message,c,u)}let m=typeof o.message=="string"?o.message:`Ошибка сервера (${s.status})`;if(Array.isArray(o.issues)&&o.issues.length>0){const u=o.issues[0];u&&typeof u.message=="string"&&(m=u.message)}throw new _e(s.status,m,c)}return i}const oe={getPublicConfig(){return re("/api/public/config")},getPublicFaq(){return re("/api/public/faq")},register(a){return re("/api/auth/register",{method:"POST",body:JSON.stringify(a)})},login(a){return re("/api/auth/login",{method:"POST",body:JSON.stringify(a)})},logout(){return re("/api/auth/logout",{method:"POST"})},getMe(){return re("/api/auth/me")},changePassword(a){return re("/api/auth/change-password",{method:"POST",body:JSON.stringify(a)})},getOrders(){return re("/api/orders")},createOrder(a){return re("/api/orders",{method:"POST",body:JSON.stringify(a)})},getWalletTransactions(){return re("/api/wallet/transactions")},getAdminOverview(){return re("/api/admin/overview")},updateAdminSettings(a){return re("/api/admin/settings",{method:"PUT",body:JSON.stringify(a)})},updateAdminCalculator(a){return re("/api/admin/calculator",{method:"PUT",body:JSON.stringify(a)})},getAdminUsers(a=""){const e=new URLSearchParams({search:a});return re(`/api/admin/users?${e.toString()}`)},adjustUserBalance(a,e){return re(`/api/admin/users/${encodeURIComponent(a)}/balance`,{method:"POST",body:JSON.stringify(e)})},getAdminOrders(){return re("/api/admin/orders")},updateAdminOrder(a,e){return re(`/api/admin/orders/${encodeURIComponent(a)}`,{method:"PATCH",body:JSON.stringify(e)})},getAdminFaq(){return re("/api/admin/faq")},createAdminFaq(a){return re("/api/admin/faq",{method:"POST",body:JSON.stringify(a)})},updateAdminFaq(a,e){return re(`/api/admin/faq/${encodeURIComponent(a)}`,{method:"PUT",body:JSON.stringify(e)})},deleteAdminFaq(a){return re(`/api/admin/faq/${encodeURIComponent(a)}`,{method:"DELETE"})},getAdminAudit(){return re("/api/admin/audit")}},Nn={brandName:"ЗВУККАДР",operatorTelegramUrl:"https://t.me/avironn",paymentUrl:"https://t.me/avironn",paymentHint:"Для пополнения баланса перейдите по ссылке оплаты или напишите оператору.",contactEmail:"support@zvukkadr.ru",legalEntity:"ЗВУККАДР",calculator:{pricingMode:"per_word",wordPrice:1,minWords:5,minOrderRub:50,maxOrderRub:0,coefPoem:10,coefSong:25,coefClip:60,updatedAt:0}},ja=new Set,N={publicConfig:Nn,user:null,authReady:!1,currentPath:window.location.pathname||"/",studioSearchQuery:""};function jn(a){return ja.add(a),()=>{ja.delete(a)}}function Ka(){for(const a of ja)a(N)}function aa(a){N.user=a,N.authReady=!0,Ka()}function qs(a){N.publicConfig=a,Ka()}async function Fn(){try{const a=await oe.getPublicConfig();N.publicConfig=a,Ka()}catch{}}function f(a){return a.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function je(a){if(!a)return null;const e=a.trim();if(!e)return null;try{const t=new URL(e);return t.protocol==="https:"||t.protocol==="http:"?t.toString():null}catch{return null}}function Ie(a){const e=Math.max(0,Math.floor(a)),t=Math.floor(e/60),s=e%60;return`${String(t).padStart(2,"0")}:${String(s).padStart(2,"0")}`}function Un(a){const e=Math.max(0,a),t=Math.floor(e/60),s=Math.floor(e%60),n=Math.floor(e%1*24);return`${String(t).padStart(2,"0")}:${String(s).padStart(2,"0")}:${String(n).padStart(2,"0")}`}function qt(a){const e=a<1e12?a*1e3:a,t=new Date(e);return Number.isNaN(t.getTime())?"—":t.toLocaleString("ru-RU",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"})}let ea=null;function q(a){const e=document.getElementById("toast");e&&(e.textContent=a,e.classList.add("is-visible"),ea!==null&&clearTimeout(ea),ea=setTimeout(()=>{e.classList.remove("is-visible"),ea=null},3200))}function Dn(a){const{publicConfig:e}=N,t=e.brandName.trim(),s=e.legalEntity.trim(),n=f(t),i=f(s),o=s.length>0&&s.toLowerCase()!==t.toLowerCase(),c=f(e.contactEmail),m=je(e.operatorTelegramUrl);a.innerHTML=`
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
          ${m?`<a href="${f(m)}" target="_blank" rel="noopener noreferrer">Telegram оператора</a>`:""}
        </nav>
      </div>
    </footer>
  `}const Vn={poem:"Стих",song:"Песня",clip:"Видеоклип"};function sa(a){return Vn[a]}function Zn(a,e){switch(a){case"poem":return e.coefPoem;case"song":return e.coefSong;case"clip":return e.coefClip}}function zn(a){const e=a.trim();if(!e)return 0;const t=e.match(/[\p{L}\p{N}]+(?:[-'][\p{L}\p{N}]+)*/gu);return t?t.length:0}function Xa(a,e,t){const s=t.pricingMode??"per_word",n=zn(a),i=n===0?0:Math.max(t.minWords,n),o=Zn(e,t),c=t.wordPrice;if(s==="fixed"){let P=Math.max(t.minOrderRub,Math.round(o*100)/100);t.maxOrderRub>0&&(P=Math.min(t.maxOrderRub,P));const R=Math.round(P*100);return{pricingMode:s,rawWords:n,effectiveWords:i,coef:o,wordPrice:c,totalRub:P,totalKopeks:R,formulaText:`Фикс: ${he(P)}`}}if(i===0)return{pricingMode:s,rawWords:0,effectiveWords:0,coef:o,wordPrice:c,totalRub:0,totalKopeks:0,formulaText:`0 × ${o} = 0 ₽`};const m=i*c*o,u=Math.round(m*100)/100;let g=Math.max(t.minOrderRub,u);t.maxOrderRub>0&&(g=Math.min(t.maxOrderRub,g));const h=Math.round(g*100),x=`${c===1?`${i}`:`${i} × ${c}`} × ${o} = ${he(g)}`;return{pricingMode:s,rawWords:n,effectiveWords:i,coef:o,wordPrice:c,totalRub:g,totalKopeks:h,formulaText:x}}function he(a){const e=Math.abs(a-Math.round(a))>.001;return a.toLocaleString("ru-RU",{minimumFractionDigits:e?2:0,maximumFractionDigits:2})+" ₽"}function Hn(a,e){const{publicConfig:t,user:s,currentPath:n,studioSearchQuery:i}=N,o=f(t.brandName),c=n==="/studio",m=(s==null?void 0:s.role)==="admin",u=(K,X,w="")=>`<a href="${K}" data-link class="nav-link ${w} ${n===K?"is-active":""}">${X}</a>`,g=s?he(s.balanceRub):"0 ₽";a.innerHTML=`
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
          <input id="trackSearchInput" type="search" value="${f(i)}" placeholder="Поиск треков, жанров, текста..." autocomplete="off" aria-label="Поиск по библиотеке треков" />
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
          <strong id="headerBalanceAmount">${f(g)}</strong>
          <button id="headerTopupBtn" type="button" class="balance-topup-btn">+ Пополнить</button>
        </div>

        ${s?`
          <div class="user-chip">
            <a href="/account" data-link class="user-name-link" title="${f(s.email)}">
              <span class="user-name-text">${f(s.displayName)}</span>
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
          <strong class="mobile-drawer-user-name">${f(s.displayName)}</strong>
          <span class="mobile-drawer-user-email">${f(s.email)}</span>
        </div>
      `:""}
      <div class="mobile-drawer-balance">
        <span>Баланс: <strong>${f(g)}</strong></span>
        <button id="mobileTopupBtn" type="button" class="balance-topup-btn">+ Пополнить</button>
      </div>
      ${u("/","Главная")}
      ${u("/studio","Студия")}
      ${u("/account","Личный кабинет")}
      ${u("/faq","FAQ")}
      ${m?u("/admin","Админ-панель","nav-link-admin"):""}
    </div>
  `;const h=a.querySelector("#headerTopupBtn");h==null||h.addEventListener("click",()=>{if(!N.user){e.onOpenAuth("login");return}e.onOpenTopup()});const y=a.querySelector("#headerLoginBtn");y==null||y.addEventListener("click",()=>e.onOpenAuth("login"));const x=a.querySelector("#headerLoginArrowBtn");x==null||x.addEventListener("click",()=>e.onOpenAuth("login"));const P=a.querySelector("#headerLogoutBtn");P==null||P.addEventListener("click",async()=>{try{await oe.logout(),aa(null),q("Вы вышли из аккаунта"),(N.currentPath==="/account"||N.currentPath==="/admin")&&e.onNavigate("/")}catch{q("Не удалось выйти из аккаунта")}});const R=a.querySelector("#trackSearchInput");R&&e.onSearchInput&&R.addEventListener("input",()=>{var K;(K=e.onSearchInput)==null||K.call(e,R.value)});const O=a.querySelector("#mobileMenuBtn"),G=a.querySelector("#mobileDrawer");O==null||O.addEventListener("click",()=>{const K=(G==null?void 0:G.classList.toggle("is-open"))??!1;O.setAttribute("aria-expanded",String(K))});const te=a.querySelector("#mobileTopupBtn");te==null||te.addEventListener("click",()=>{if(G==null||G.classList.remove("is-open"),O==null||O.setAttribute("aria-expanded","false"),!N.user){e.onOpenAuth("login");return}e.onOpenTopup()});const ie=a.querySelector("#themeToggleBtn");ie==null||ie.addEventListener("click",()=>{const K=qn();ie.setAttribute("aria-pressed",String(K==="dark")),Rn(ie)})}function Wn(a,e={}){var h,y;const{publicConfig:t,user:s}=N,n=e.paymentUrl||t.paymentUrl,i=je(n),o=je(t.operatorTelegramUrl),c=e.balanceKopeks!==void 0?e.balanceKopeks/100:(s==null?void 0:s.balanceRub)??0,m=e.requiredKopeks!==void 0?e.requiredKopeks/100:null;a.innerHTML=`
    <div id="topupModalBackdrop" class="modal-backdrop is-open" role="dialog" aria-modal="true" aria-labelledby="topupModalTitle">
      <div class="modal-dialog modal-dialog-sm">
        <div class="modal-head">
          <div>
            <h2 id="topupModalTitle">Пополнение баланса</h2>
            <p>Текущий баланс: <strong>${f(he(c))}</strong></p>
          </div>
          <button id="closeTopupModalBtn" type="button" class="modal-close" aria-label="Закрыть окно">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        ${m!==null?`<div class="form-error">Для этого заказа требуется ${f(he(m))}. Пополните баланс, чтобы продолжить.</div>`:""}

        <div class="card" style="padding: 14px; gap: 10px; background: var(--bg-elevated);">
          <div style="font-size: 13px; color: var(--text-secondary); line-height: 1.5;">
            ${f(t.paymentHint)}
          </div>
        </div>

        <div class="form-stack">
          ${i?`<a href="${f(i)}" target="_blank" rel="noopener noreferrer" class="btn-generate" style="text-decoration: none;">Перейти к оплате</a>`:""}
          ${o?`<a href="${f(o)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost" style="text-decoration: none; height: 40px;">Написать оператору в Telegram</a>`:""}
        </div>
      </div>
    </div>
  `;const u=()=>{a.innerHTML="",document.removeEventListener("keydown",g)},g=x=>{x.key==="Escape"&&u()};document.addEventListener("keydown",g),(h=a.querySelector("#closeTopupModalBtn"))==null||h.addEventListener("click",u),(y=a.querySelector("#topupModalBackdrop"))==null||y.addEventListener("click",x=>{x.target===x.currentTarget&&u()})}var z;(function(a){a.assertEqual=n=>{};function e(n){}a.assertIs=e;function t(n){throw new Error}a.assertNever=t,a.arrayToEnum=n=>{const i={};for(const o of n)i[o]=o;return i},a.getValidEnumValues=n=>{const i=a.objectKeys(n).filter(c=>typeof n[n[c]]!="number"),o={};for(const c of i)o[c]=n[c];return a.objectValues(o)},a.objectValues=n=>a.objectKeys(n).map(function(i){return n[i]}),a.objectKeys=typeof Object.keys=="function"?n=>Object.keys(n):n=>{const i=[];for(const o in n)Object.prototype.hasOwnProperty.call(n,o)&&i.push(o);return i},a.find=(n,i)=>{for(const o of n)if(i(o))return o},a.isInteger=typeof Number.isInteger=="function"?n=>Number.isInteger(n):n=>typeof n=="number"&&Number.isFinite(n)&&Math.floor(n)===n;function s(n,i=" | "){return n.map(o=>typeof o=="string"?`'${o}'`:o).join(i)}a.joinValues=s,a.jsonStringifyReplacer=(n,i)=>typeof i=="bigint"?i.toString():i})(z||(z={}));var Is;(function(a){a.mergeShapes=(e,t)=>({...e,...t})})(Is||(Is={}));const S=z.arrayToEnum(["string","nan","number","integer","float","boolean","date","bigint","symbol","function","undefined","null","array","object","unknown","promise","void","never","map","set"]),Ge=a=>{switch(typeof a){case"undefined":return S.undefined;case"string":return S.string;case"number":return Number.isNaN(a)?S.nan:S.number;case"boolean":return S.boolean;case"function":return S.function;case"bigint":return S.bigint;case"symbol":return S.symbol;case"object":return Array.isArray(a)?S.array:a===null?S.null:a.then&&typeof a.then=="function"&&a.catch&&typeof a.catch=="function"?S.promise:typeof Map<"u"&&a instanceof Map?S.map:typeof Set<"u"&&a instanceof Set?S.set:typeof Date<"u"&&a instanceof Date?S.date:S.object;default:return S.unknown}},b=z.arrayToEnum(["invalid_type","invalid_literal","custom","invalid_union","invalid_union_discriminator","invalid_enum_value","unrecognized_keys","invalid_arguments","invalid_return_type","invalid_date","invalid_string","too_small","too_big","invalid_intersection_types","not_multiple_of","not_finite"]);class Fe extends Error{get errors(){return this.issues}constructor(e){super(),this.issues=[],this.addIssue=s=>{this.issues=[...this.issues,s]},this.addIssues=(s=[])=>{this.issues=[...this.issues,...s]};const t=new.target.prototype;Object.setPrototypeOf?Object.setPrototypeOf(this,t):this.__proto__=t,this.name="ZodError",this.issues=e}format(e){const t=e||function(i){return i.message},s={_errors:[]},n=i=>{for(const o of i.issues)if(o.code==="invalid_union")o.unionErrors.map(n);else if(o.code==="invalid_return_type")n(o.returnTypeError);else if(o.code==="invalid_arguments")n(o.argumentsError);else if(o.path.length===0)s._errors.push(t(o));else{let c=s,m=0;for(;m<o.path.length;){const u=o.path[m];m===o.path.length-1?(c[u]=c[u]||{_errors:[]},c[u]._errors.push(t(o))):c[u]=c[u]||{_errors:[]},c=c[u],m++}}};return n(this),s}static assert(e){if(!(e instanceof Fe))throw new Error(`Not a ZodError: ${e}`)}toString(){return this.message}get message(){return JSON.stringify(this.issues,z.jsonStringifyReplacer,2)}get isEmpty(){return this.issues.length===0}flatten(e=t=>t.message){const t={},s=[];for(const n of this.issues)if(n.path.length>0){const i=n.path[0];t[i]=t[i]||[],t[i].push(e(n))}else s.push(e(n));return{formErrors:s,fieldErrors:t}}get formErrors(){return this.flatten()}}Fe.create=a=>new Fe(a);const Fa=(a,e)=>{let t;switch(a.code){case b.invalid_type:a.received===S.undefined?t="Required":t=`Expected ${a.expected}, received ${a.received}`;break;case b.invalid_literal:t=`Invalid literal value, expected ${JSON.stringify(a.expected,z.jsonStringifyReplacer)}`;break;case b.unrecognized_keys:t=`Unrecognized key(s) in object: ${z.joinValues(a.keys,", ")}`;break;case b.invalid_union:t="Invalid input";break;case b.invalid_union_discriminator:t=`Invalid discriminator value. Expected ${z.joinValues(a.options)}`;break;case b.invalid_enum_value:t=`Invalid enum value. Expected ${z.joinValues(a.options)}, received '${a.received}'`;break;case b.invalid_arguments:t="Invalid function arguments";break;case b.invalid_return_type:t="Invalid function return type";break;case b.invalid_date:t="Invalid date";break;case b.invalid_string:typeof a.validation=="object"?"includes"in a.validation?(t=`Invalid input: must include "${a.validation.includes}"`,typeof a.validation.position=="number"&&(t=`${t} at one or more positions greater than or equal to ${a.validation.position}`)):"startsWith"in a.validation?t=`Invalid input: must start with "${a.validation.startsWith}"`:"endsWith"in a.validation?t=`Invalid input: must end with "${a.validation.endsWith}"`:z.assertNever(a.validation):a.validation!=="regex"?t=`Invalid ${a.validation}`:t="Invalid";break;case b.too_small:a.type==="array"?t=`Array must contain ${a.exact?"exactly":a.inclusive?"at least":"more than"} ${a.minimum} element(s)`:a.type==="string"?t=`String must contain ${a.exact?"exactly":a.inclusive?"at least":"over"} ${a.minimum} character(s)`:a.type==="number"?t=`Number must be ${a.exact?"exactly equal to ":a.inclusive?"greater than or equal to ":"greater than "}${a.minimum}`:a.type==="bigint"?t=`Number must be ${a.exact?"exactly equal to ":a.inclusive?"greater than or equal to ":"greater than "}${a.minimum}`:a.type==="date"?t=`Date must be ${a.exact?"exactly equal to ":a.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(a.minimum))}`:t="Invalid input";break;case b.too_big:a.type==="array"?t=`Array must contain ${a.exact?"exactly":a.inclusive?"at most":"less than"} ${a.maximum} element(s)`:a.type==="string"?t=`String must contain ${a.exact?"exactly":a.inclusive?"at most":"under"} ${a.maximum} character(s)`:a.type==="number"?t=`Number must be ${a.exact?"exactly":a.inclusive?"less than or equal to":"less than"} ${a.maximum}`:a.type==="bigint"?t=`BigInt must be ${a.exact?"exactly":a.inclusive?"less than or equal to":"less than"} ${a.maximum}`:a.type==="date"?t=`Date must be ${a.exact?"exactly":a.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(a.maximum))}`:t="Invalid input";break;case b.custom:t="Invalid input";break;case b.invalid_intersection_types:t="Intersection results could not be merged";break;case b.not_multiple_of:t=`Number must be a multiple of ${a.multipleOf}`;break;case b.not_finite:t="Number must be finite";break;default:t=e.defaultError,z.assertNever(a)}return{message:t}};let Gn=Fa;function Kn(){return Gn}const Xn=a=>{const{data:e,path:t,errorMaps:s,issueData:n}=a,i=[...t,...n.path||[]],o={...n,path:i};if(n.message!==void 0)return{...n,path:i,message:n.message};let c="";const m=s.filter(u=>!!u).slice().reverse();for(const u of m)c=u(o,{data:e,defaultError:c}).message;return{...n,path:i,message:c}};function _(a,e){const t=Kn(),s=Xn({issueData:e,data:a.data,path:a.path,errorMaps:[a.common.contextualErrorMap,a.schemaErrorMap,t,t===Fa?void 0:Fa].filter(n=>!!n)});a.common.issues.push(s)}class Se{constructor(){this.value="valid"}dirty(){this.value==="valid"&&(this.value="dirty")}abort(){this.value!=="aborted"&&(this.value="aborted")}static mergeArray(e,t){const s=[];for(const n of t){if(n.status==="aborted")return I;n.status==="dirty"&&e.dirty(),s.push(n.value)}return{status:e.value,value:s}}static async mergeObjectAsync(e,t){const s=[];for(const n of t){const i=await n.key,o=await n.value;s.push({key:i,value:o})}return Se.mergeObjectSync(e,s)}static mergeObjectSync(e,t){const s={};for(const n of t){const{key:i,value:o}=n;if(i.status==="aborted"||o.status==="aborted")return I;i.status==="dirty"&&e.dirty(),o.status==="dirty"&&e.dirty(),i.value!=="__proto__"&&(typeof o.value<"u"||n.alwaysSet)&&(s[i.value]=o.value)}return{status:e.value,value:s}}}const I=Object.freeze({status:"aborted"}),Ot=a=>({status:"dirty",value:a}),Le=a=>({status:"valid",value:a}),Bs=a=>a.status==="aborted",Ns=a=>a.status==="dirty",wt=a=>a.status==="valid",na=a=>typeof Promise<"u"&&a instanceof Promise;var C;(function(a){a.errToObj=e=>typeof e=="string"?{message:e}:e||{},a.toString=e=>typeof e=="string"?e:e==null?void 0:e.message})(C||(C={}));class Qe{constructor(e,t,s,n){this._cachedPath=[],this.parent=e,this.data=t,this._path=s,this._key=n}get path(){return this._cachedPath.length||(Array.isArray(this._key)?this._cachedPath.push(...this._path,...this._key):this._cachedPath.push(...this._path,this._key)),this._cachedPath}}const js=(a,e)=>{if(wt(e))return{success:!0,data:e.value};if(!a.common.issues.length)throw new Error("Validation failed but no issues detected.");return{success:!1,get error(){if(this._error)return this._error;const t=new Fe(a.common.issues);return this._error=t,this._error}}};function j(a){if(!a)return{};const{errorMap:e,invalid_type_error:t,required_error:s,description:n}=a;if(e&&(t||s))throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);return e?{errorMap:e,description:n}:{errorMap:(o,c)=>{const{message:m}=a;return o.code==="invalid_enum_value"?{message:m??c.defaultError}:typeof c.data>"u"?{message:m??s??c.defaultError}:o.code!=="invalid_type"?{message:c.defaultError}:{message:m??t??c.defaultError}},description:n}}class V{get description(){return this._def.description}_getType(e){return Ge(e.data)}_getOrReturnCtx(e,t){return t||{common:e.parent.common,data:e.data,parsedType:Ge(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}_processInputParams(e){return{status:new Se,ctx:{common:e.parent.common,data:e.data,parsedType:Ge(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}}_parseSync(e){const t=this._parse(e);if(na(t))throw new Error("Synchronous parse encountered promise.");return t}_parseAsync(e){const t=this._parse(e);return Promise.resolve(t)}parse(e,t){const s=this.safeParse(e,t);if(s.success)return s.data;throw s.error}safeParse(e,t){const s={common:{issues:[],async:(t==null?void 0:t.async)??!1,contextualErrorMap:t==null?void 0:t.errorMap},path:(t==null?void 0:t.path)||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:Ge(e)},n=this._parseSync({data:e,path:s.path,parent:s});return js(s,n)}"~validate"(e){var s,n;const t={common:{issues:[],async:!!this["~standard"].async},path:[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:Ge(e)};if(!this["~standard"].async)try{const i=this._parseSync({data:e,path:[],parent:t});return wt(i)?{value:i.value}:{issues:t.common.issues}}catch(i){(n=(s=i==null?void 0:i.message)==null?void 0:s.toLowerCase())!=null&&n.includes("encountered")&&(this["~standard"].async=!0),t.common={issues:[],async:!0}}return this._parseAsync({data:e,path:[],parent:t}).then(i=>wt(i)?{value:i.value}:{issues:t.common.issues})}async parseAsync(e,t){const s=await this.safeParseAsync(e,t);if(s.success)return s.data;throw s.error}async safeParseAsync(e,t){const s={common:{issues:[],contextualErrorMap:t==null?void 0:t.errorMap,async:!0},path:(t==null?void 0:t.path)||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:Ge(e)},n=this._parse({data:e,path:s.path,parent:s}),i=await(na(n)?n:Promise.resolve(n));return js(s,i)}refine(e,t){const s=n=>typeof t=="string"||typeof t>"u"?{message:t}:typeof t=="function"?t(n):t;return this._refinement((n,i)=>{const o=e(n),c=()=>i.addIssue({code:b.custom,...s(n)});return typeof Promise<"u"&&o instanceof Promise?o.then(m=>m?!0:(c(),!1)):o?!0:(c(),!1)})}refinement(e,t){return this._refinement((s,n)=>e(s)?!0:(n.addIssue(typeof t=="function"?t(s,n):t),!1))}_refinement(e){return new St({schema:this,typeName:B.ZodEffects,effect:{type:"refinement",refinement:e}})}superRefine(e){return this._refinement(e)}constructor(e){this.spa=this.safeParseAsync,this._def=e,this.parse=this.parse.bind(this),this.safeParse=this.safeParse.bind(this),this.parseAsync=this.parseAsync.bind(this),this.safeParseAsync=this.safeParseAsync.bind(this),this.spa=this.spa.bind(this),this.refine=this.refine.bind(this),this.refinement=this.refinement.bind(this),this.superRefine=this.superRefine.bind(this),this.optional=this.optional.bind(this),this.nullable=this.nullable.bind(this),this.nullish=this.nullish.bind(this),this.array=this.array.bind(this),this.promise=this.promise.bind(this),this.or=this.or.bind(this),this.and=this.and.bind(this),this.transform=this.transform.bind(this),this.brand=this.brand.bind(this),this.default=this.default.bind(this),this.catch=this.catch.bind(this),this.describe=this.describe.bind(this),this.pipe=this.pipe.bind(this),this.readonly=this.readonly.bind(this),this.isNullable=this.isNullable.bind(this),this.isOptional=this.isOptional.bind(this),this["~standard"]={version:1,vendor:"zod",validate:t=>this["~validate"](t)}}optional(){return Xe.create(this,this._def)}nullable(){return Ct.create(this,this._def)}nullish(){return this.nullable().optional()}array(){return Ne.create(this)}promise(){return la.create(this,this._def)}or(e){return ra.create([this,e],this._def)}and(e){return oa.create(this,e,this._def)}transform(e){return new St({...j(this._def),schema:this,typeName:B.ZodEffects,effect:{type:"transform",transform:e}})}default(e){const t=typeof e=="function"?e:()=>e;return new Za({...j(this._def),innerType:this,defaultValue:t,typeName:B.ZodDefault})}brand(){return new yi({typeName:B.ZodBranded,type:this,...j(this._def)})}catch(e){const t=typeof e=="function"?e:()=>e;return new za({...j(this._def),innerType:this,catchValue:t,typeName:B.ZodCatch})}describe(e){const t=this.constructor;return new t({...this._def,description:e})}pipe(e){return Ya.create(this,e)}readonly(){return Ha.create(this)}isOptional(){return this.safeParse(void 0).success}isNullable(){return this.safeParse(null).success}}const Yn=/^c[^\s-]{8,}$/i,Qn=/^[0-9a-z]+$/,Jn=/^[0-9A-HJKMNP-TV-Z]{26}$/i,ei=/^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,ti=/^[a-z0-9_-]{21}$/i,ai=/^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/,si=/^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,ni=/^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i,ii="^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";let qa;const ri=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,oi=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/,li=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/,ci=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,di=/^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,ui=/^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/,sn="((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",mi=new RegExp(`^${sn}$`);function nn(a){let e="[0-5]\\d";a.precision?e=`${e}\\.\\d{${a.precision}}`:a.precision==null&&(e=`${e}(\\.\\d+)?`);const t=a.precision?"+":"?";return`([01]\\d|2[0-3]):[0-5]\\d(:${e})${t}`}function pi(a){return new RegExp(`^${nn(a)}$`)}function fi(a){let e=`${sn}T${nn(a)}`;const t=[];return t.push(a.local?"Z?":"Z"),a.offset&&t.push("([+-]\\d{2}:?\\d{2})"),e=`${e}(${t.join("|")})`,new RegExp(`^${e}$`)}function hi(a,e){return!!((e==="v4"||!e)&&ri.test(a)||(e==="v6"||!e)&&li.test(a))}function vi(a,e){if(!ai.test(a))return!1;try{const[t]=a.split(".");if(!t)return!1;const s=t.replace(/-/g,"+").replace(/_/g,"/").padEnd(t.length+(4-t.length%4)%4,"="),n=JSON.parse(atob(s));return!(typeof n!="object"||n===null||"typ"in n&&(n==null?void 0:n.typ)!=="JWT"||!n.alg||e&&n.alg!==e)}catch{return!1}}function gi(a,e){return!!((e==="v4"||!e)&&oi.test(a)||(e==="v6"||!e)&&ci.test(a))}class Ke extends V{_parse(e){if(this._def.coerce&&(e.data=String(e.data)),this._getType(e)!==S.string){const i=this._getOrReturnCtx(e);return _(i,{code:b.invalid_type,expected:S.string,received:i.parsedType}),I}const s=new Se;let n;for(const i of this._def.checks)if(i.kind==="min")e.data.length<i.value&&(n=this._getOrReturnCtx(e,n),_(n,{code:b.too_small,minimum:i.value,type:"string",inclusive:!0,exact:!1,message:i.message}),s.dirty());else if(i.kind==="max")e.data.length>i.value&&(n=this._getOrReturnCtx(e,n),_(n,{code:b.too_big,maximum:i.value,type:"string",inclusive:!0,exact:!1,message:i.message}),s.dirty());else if(i.kind==="length"){const o=e.data.length>i.value,c=e.data.length<i.value;(o||c)&&(n=this._getOrReturnCtx(e,n),o?_(n,{code:b.too_big,maximum:i.value,type:"string",inclusive:!0,exact:!0,message:i.message}):c&&_(n,{code:b.too_small,minimum:i.value,type:"string",inclusive:!0,exact:!0,message:i.message}),s.dirty())}else if(i.kind==="email")ni.test(e.data)||(n=this._getOrReturnCtx(e,n),_(n,{validation:"email",code:b.invalid_string,message:i.message}),s.dirty());else if(i.kind==="emoji")qa||(qa=new RegExp(ii,"u")),qa.test(e.data)||(n=this._getOrReturnCtx(e,n),_(n,{validation:"emoji",code:b.invalid_string,message:i.message}),s.dirty());else if(i.kind==="uuid")ei.test(e.data)||(n=this._getOrReturnCtx(e,n),_(n,{validation:"uuid",code:b.invalid_string,message:i.message}),s.dirty());else if(i.kind==="nanoid")ti.test(e.data)||(n=this._getOrReturnCtx(e,n),_(n,{validation:"nanoid",code:b.invalid_string,message:i.message}),s.dirty());else if(i.kind==="cuid")Yn.test(e.data)||(n=this._getOrReturnCtx(e,n),_(n,{validation:"cuid",code:b.invalid_string,message:i.message}),s.dirty());else if(i.kind==="cuid2")Qn.test(e.data)||(n=this._getOrReturnCtx(e,n),_(n,{validation:"cuid2",code:b.invalid_string,message:i.message}),s.dirty());else if(i.kind==="ulid")Jn.test(e.data)||(n=this._getOrReturnCtx(e,n),_(n,{validation:"ulid",code:b.invalid_string,message:i.message}),s.dirty());else if(i.kind==="url")try{new URL(e.data)}catch{n=this._getOrReturnCtx(e,n),_(n,{validation:"url",code:b.invalid_string,message:i.message}),s.dirty()}else i.kind==="regex"?(i.regex.lastIndex=0,i.regex.test(e.data)||(n=this._getOrReturnCtx(e,n),_(n,{validation:"regex",code:b.invalid_string,message:i.message}),s.dirty())):i.kind==="trim"?e.data=e.data.trim():i.kind==="includes"?e.data.includes(i.value,i.position)||(n=this._getOrReturnCtx(e,n),_(n,{code:b.invalid_string,validation:{includes:i.value,position:i.position},message:i.message}),s.dirty()):i.kind==="toLowerCase"?e.data=e.data.toLowerCase():i.kind==="toUpperCase"?e.data=e.data.toUpperCase():i.kind==="startsWith"?e.data.startsWith(i.value)||(n=this._getOrReturnCtx(e,n),_(n,{code:b.invalid_string,validation:{startsWith:i.value},message:i.message}),s.dirty()):i.kind==="endsWith"?e.data.endsWith(i.value)||(n=this._getOrReturnCtx(e,n),_(n,{code:b.invalid_string,validation:{endsWith:i.value},message:i.message}),s.dirty()):i.kind==="datetime"?fi(i).test(e.data)||(n=this._getOrReturnCtx(e,n),_(n,{code:b.invalid_string,validation:"datetime",message:i.message}),s.dirty()):i.kind==="date"?mi.test(e.data)||(n=this._getOrReturnCtx(e,n),_(n,{code:b.invalid_string,validation:"date",message:i.message}),s.dirty()):i.kind==="time"?pi(i).test(e.data)||(n=this._getOrReturnCtx(e,n),_(n,{code:b.invalid_string,validation:"time",message:i.message}),s.dirty()):i.kind==="duration"?si.test(e.data)||(n=this._getOrReturnCtx(e,n),_(n,{validation:"duration",code:b.invalid_string,message:i.message}),s.dirty()):i.kind==="ip"?hi(e.data,i.version)||(n=this._getOrReturnCtx(e,n),_(n,{validation:"ip",code:b.invalid_string,message:i.message}),s.dirty()):i.kind==="jwt"?vi(e.data,i.alg)||(n=this._getOrReturnCtx(e,n),_(n,{validation:"jwt",code:b.invalid_string,message:i.message}),s.dirty()):i.kind==="cidr"?gi(e.data,i.version)||(n=this._getOrReturnCtx(e,n),_(n,{validation:"cidr",code:b.invalid_string,message:i.message}),s.dirty()):i.kind==="base64"?di.test(e.data)||(n=this._getOrReturnCtx(e,n),_(n,{validation:"base64",code:b.invalid_string,message:i.message}),s.dirty()):i.kind==="base64url"?ui.test(e.data)||(n=this._getOrReturnCtx(e,n),_(n,{validation:"base64url",code:b.invalid_string,message:i.message}),s.dirty()):z.assertNever(i);return{status:s.value,value:e.data}}_regex(e,t,s){return this.refinement(n=>e.test(n),{validation:t,code:b.invalid_string,...C.errToObj(s)})}_addCheck(e){return new Ke({...this._def,checks:[...this._def.checks,e]})}email(e){return this._addCheck({kind:"email",...C.errToObj(e)})}url(e){return this._addCheck({kind:"url",...C.errToObj(e)})}emoji(e){return this._addCheck({kind:"emoji",...C.errToObj(e)})}uuid(e){return this._addCheck({kind:"uuid",...C.errToObj(e)})}nanoid(e){return this._addCheck({kind:"nanoid",...C.errToObj(e)})}cuid(e){return this._addCheck({kind:"cuid",...C.errToObj(e)})}cuid2(e){return this._addCheck({kind:"cuid2",...C.errToObj(e)})}ulid(e){return this._addCheck({kind:"ulid",...C.errToObj(e)})}base64(e){return this._addCheck({kind:"base64",...C.errToObj(e)})}base64url(e){return this._addCheck({kind:"base64url",...C.errToObj(e)})}jwt(e){return this._addCheck({kind:"jwt",...C.errToObj(e)})}ip(e){return this._addCheck({kind:"ip",...C.errToObj(e)})}cidr(e){return this._addCheck({kind:"cidr",...C.errToObj(e)})}datetime(e){return typeof e=="string"?this._addCheck({kind:"datetime",precision:null,offset:!1,local:!1,message:e}):this._addCheck({kind:"datetime",precision:typeof(e==null?void 0:e.precision)>"u"?null:e==null?void 0:e.precision,offset:(e==null?void 0:e.offset)??!1,local:(e==null?void 0:e.local)??!1,...C.errToObj(e==null?void 0:e.message)})}date(e){return this._addCheck({kind:"date",message:e})}time(e){return typeof e=="string"?this._addCheck({kind:"time",precision:null,message:e}):this._addCheck({kind:"time",precision:typeof(e==null?void 0:e.precision)>"u"?null:e==null?void 0:e.precision,...C.errToObj(e==null?void 0:e.message)})}duration(e){return this._addCheck({kind:"duration",...C.errToObj(e)})}regex(e,t){return this._addCheck({kind:"regex",regex:e,...C.errToObj(t)})}includes(e,t){return this._addCheck({kind:"includes",value:e,position:t==null?void 0:t.position,...C.errToObj(t==null?void 0:t.message)})}startsWith(e,t){return this._addCheck({kind:"startsWith",value:e,...C.errToObj(t)})}endsWith(e,t){return this._addCheck({kind:"endsWith",value:e,...C.errToObj(t)})}min(e,t){return this._addCheck({kind:"min",value:e,...C.errToObj(t)})}max(e,t){return this._addCheck({kind:"max",value:e,...C.errToObj(t)})}length(e,t){return this._addCheck({kind:"length",value:e,...C.errToObj(t)})}nonempty(e){return this.min(1,C.errToObj(e))}trim(){return new Ke({...this._def,checks:[...this._def.checks,{kind:"trim"}]})}toLowerCase(){return new Ke({...this._def,checks:[...this._def.checks,{kind:"toLowerCase"}]})}toUpperCase(){return new Ke({...this._def,checks:[...this._def.checks,{kind:"toUpperCase"}]})}get isDatetime(){return!!this._def.checks.find(e=>e.kind==="datetime")}get isDate(){return!!this._def.checks.find(e=>e.kind==="date")}get isTime(){return!!this._def.checks.find(e=>e.kind==="time")}get isDuration(){return!!this._def.checks.find(e=>e.kind==="duration")}get isEmail(){return!!this._def.checks.find(e=>e.kind==="email")}get isURL(){return!!this._def.checks.find(e=>e.kind==="url")}get isEmoji(){return!!this._def.checks.find(e=>e.kind==="emoji")}get isUUID(){return!!this._def.checks.find(e=>e.kind==="uuid")}get isNANOID(){return!!this._def.checks.find(e=>e.kind==="nanoid")}get isCUID(){return!!this._def.checks.find(e=>e.kind==="cuid")}get isCUID2(){return!!this._def.checks.find(e=>e.kind==="cuid2")}get isULID(){return!!this._def.checks.find(e=>e.kind==="ulid")}get isIP(){return!!this._def.checks.find(e=>e.kind==="ip")}get isCIDR(){return!!this._def.checks.find(e=>e.kind==="cidr")}get isBase64(){return!!this._def.checks.find(e=>e.kind==="base64")}get isBase64url(){return!!this._def.checks.find(e=>e.kind==="base64url")}get minLength(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxLength(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}}Ke.create=a=>new Ke({checks:[],typeName:B.ZodString,coerce:(a==null?void 0:a.coerce)??!1,...j(a)});function bi(a,e){const t=(a.toString().split(".")[1]||"").length,s=(e.toString().split(".")[1]||"").length,n=t>s?t:s,i=Number.parseInt(a.toFixed(n).replace(".","")),o=Number.parseInt(e.toFixed(n).replace(".",""));return i%o/10**n}class _t extends V{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte,this.step=this.multipleOf}_parse(e){if(this._def.coerce&&(e.data=Number(e.data)),this._getType(e)!==S.number){const i=this._getOrReturnCtx(e);return _(i,{code:b.invalid_type,expected:S.number,received:i.parsedType}),I}let s;const n=new Se;for(const i of this._def.checks)i.kind==="int"?z.isInteger(e.data)||(s=this._getOrReturnCtx(e,s),_(s,{code:b.invalid_type,expected:"integer",received:"float",message:i.message}),n.dirty()):i.kind==="min"?(i.inclusive?e.data<i.value:e.data<=i.value)&&(s=this._getOrReturnCtx(e,s),_(s,{code:b.too_small,minimum:i.value,type:"number",inclusive:i.inclusive,exact:!1,message:i.message}),n.dirty()):i.kind==="max"?(i.inclusive?e.data>i.value:e.data>=i.value)&&(s=this._getOrReturnCtx(e,s),_(s,{code:b.too_big,maximum:i.value,type:"number",inclusive:i.inclusive,exact:!1,message:i.message}),n.dirty()):i.kind==="multipleOf"?bi(e.data,i.value)!==0&&(s=this._getOrReturnCtx(e,s),_(s,{code:b.not_multiple_of,multipleOf:i.value,message:i.message}),n.dirty()):i.kind==="finite"?Number.isFinite(e.data)||(s=this._getOrReturnCtx(e,s),_(s,{code:b.not_finite,message:i.message}),n.dirty()):z.assertNever(i);return{status:n.value,value:e.data}}gte(e,t){return this.setLimit("min",e,!0,C.toString(t))}gt(e,t){return this.setLimit("min",e,!1,C.toString(t))}lte(e,t){return this.setLimit("max",e,!0,C.toString(t))}lt(e,t){return this.setLimit("max",e,!1,C.toString(t))}setLimit(e,t,s,n){return new _t({...this._def,checks:[...this._def.checks,{kind:e,value:t,inclusive:s,message:C.toString(n)}]})}_addCheck(e){return new _t({...this._def,checks:[...this._def.checks,e]})}int(e){return this._addCheck({kind:"int",message:C.toString(e)})}positive(e){return this._addCheck({kind:"min",value:0,inclusive:!1,message:C.toString(e)})}negative(e){return this._addCheck({kind:"max",value:0,inclusive:!1,message:C.toString(e)})}nonpositive(e){return this._addCheck({kind:"max",value:0,inclusive:!0,message:C.toString(e)})}nonnegative(e){return this._addCheck({kind:"min",value:0,inclusive:!0,message:C.toString(e)})}multipleOf(e,t){return this._addCheck({kind:"multipleOf",value:e,message:C.toString(t)})}finite(e){return this._addCheck({kind:"finite",message:C.toString(e)})}safe(e){return this._addCheck({kind:"min",inclusive:!0,value:Number.MIN_SAFE_INTEGER,message:C.toString(e)})._addCheck({kind:"max",inclusive:!0,value:Number.MAX_SAFE_INTEGER,message:C.toString(e)})}get minValue(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxValue(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}get isInt(){return!!this._def.checks.find(e=>e.kind==="int"||e.kind==="multipleOf"&&z.isInteger(e.value))}get isFinite(){let e=null,t=null;for(const s of this._def.checks){if(s.kind==="finite"||s.kind==="int"||s.kind==="multipleOf")return!0;s.kind==="min"?(t===null||s.value>t)&&(t=s.value):s.kind==="max"&&(e===null||s.value<e)&&(e=s.value)}return Number.isFinite(t)&&Number.isFinite(e)}}_t.create=a=>new _t({checks:[],typeName:B.ZodNumber,coerce:(a==null?void 0:a.coerce)||!1,...j(a)});class Nt extends V{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte}_parse(e){if(this._def.coerce)try{e.data=BigInt(e.data)}catch{return this._getInvalidInput(e)}if(this._getType(e)!==S.bigint)return this._getInvalidInput(e);let s;const n=new Se;for(const i of this._def.checks)i.kind==="min"?(i.inclusive?e.data<i.value:e.data<=i.value)&&(s=this._getOrReturnCtx(e,s),_(s,{code:b.too_small,type:"bigint",minimum:i.value,inclusive:i.inclusive,message:i.message}),n.dirty()):i.kind==="max"?(i.inclusive?e.data>i.value:e.data>=i.value)&&(s=this._getOrReturnCtx(e,s),_(s,{code:b.too_big,type:"bigint",maximum:i.value,inclusive:i.inclusive,message:i.message}),n.dirty()):i.kind==="multipleOf"?e.data%i.value!==BigInt(0)&&(s=this._getOrReturnCtx(e,s),_(s,{code:b.not_multiple_of,multipleOf:i.value,message:i.message}),n.dirty()):z.assertNever(i);return{status:n.value,value:e.data}}_getInvalidInput(e){const t=this._getOrReturnCtx(e);return _(t,{code:b.invalid_type,expected:S.bigint,received:t.parsedType}),I}gte(e,t){return this.setLimit("min",e,!0,C.toString(t))}gt(e,t){return this.setLimit("min",e,!1,C.toString(t))}lte(e,t){return this.setLimit("max",e,!0,C.toString(t))}lt(e,t){return this.setLimit("max",e,!1,C.toString(t))}setLimit(e,t,s,n){return new Nt({...this._def,checks:[...this._def.checks,{kind:e,value:t,inclusive:s,message:C.toString(n)}]})}_addCheck(e){return new Nt({...this._def,checks:[...this._def.checks,e]})}positive(e){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!1,message:C.toString(e)})}negative(e){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!1,message:C.toString(e)})}nonpositive(e){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!0,message:C.toString(e)})}nonnegative(e){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!0,message:C.toString(e)})}multipleOf(e,t){return this._addCheck({kind:"multipleOf",value:e,message:C.toString(t)})}get minValue(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxValue(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}}Nt.create=a=>new Nt({checks:[],typeName:B.ZodBigInt,coerce:(a==null?void 0:a.coerce)??!1,...j(a)});class Ua extends V{_parse(e){if(this._def.coerce&&(e.data=!!e.data),this._getType(e)!==S.boolean){const s=this._getOrReturnCtx(e);return _(s,{code:b.invalid_type,expected:S.boolean,received:s.parsedType}),I}return Le(e.data)}}Ua.create=a=>new Ua({typeName:B.ZodBoolean,coerce:(a==null?void 0:a.coerce)||!1,...j(a)});class ia extends V{_parse(e){if(this._def.coerce&&(e.data=new Date(e.data)),this._getType(e)!==S.date){const i=this._getOrReturnCtx(e);return _(i,{code:b.invalid_type,expected:S.date,received:i.parsedType}),I}if(Number.isNaN(e.data.getTime())){const i=this._getOrReturnCtx(e);return _(i,{code:b.invalid_date}),I}const s=new Se;let n;for(const i of this._def.checks)i.kind==="min"?e.data.getTime()<i.value&&(n=this._getOrReturnCtx(e,n),_(n,{code:b.too_small,message:i.message,inclusive:!0,exact:!1,minimum:i.value,type:"date"}),s.dirty()):i.kind==="max"?e.data.getTime()>i.value&&(n=this._getOrReturnCtx(e,n),_(n,{code:b.too_big,message:i.message,inclusive:!0,exact:!1,maximum:i.value,type:"date"}),s.dirty()):z.assertNever(i);return{status:s.value,value:new Date(e.data.getTime())}}_addCheck(e){return new ia({...this._def,checks:[...this._def.checks,e]})}min(e,t){return this._addCheck({kind:"min",value:e.getTime(),message:C.toString(t)})}max(e,t){return this._addCheck({kind:"max",value:e.getTime(),message:C.toString(t)})}get minDate(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e!=null?new Date(e):null}get maxDate(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e!=null?new Date(e):null}}ia.create=a=>new ia({checks:[],coerce:(a==null?void 0:a.coerce)||!1,typeName:B.ZodDate,...j(a)});class Fs extends V{_parse(e){if(this._getType(e)!==S.symbol){const s=this._getOrReturnCtx(e);return _(s,{code:b.invalid_type,expected:S.symbol,received:s.parsedType}),I}return Le(e.data)}}Fs.create=a=>new Fs({typeName:B.ZodSymbol,...j(a)});class Us extends V{_parse(e){if(this._getType(e)!==S.undefined){const s=this._getOrReturnCtx(e);return _(s,{code:b.invalid_type,expected:S.undefined,received:s.parsedType}),I}return Le(e.data)}}Us.create=a=>new Us({typeName:B.ZodUndefined,...j(a)});class Ds extends V{_parse(e){if(this._getType(e)!==S.null){const s=this._getOrReturnCtx(e);return _(s,{code:b.invalid_type,expected:S.null,received:s.parsedType}),I}return Le(e.data)}}Ds.create=a=>new Ds({typeName:B.ZodNull,...j(a)});class Vs extends V{constructor(){super(...arguments),this._any=!0}_parse(e){return Le(e.data)}}Vs.create=a=>new Vs({typeName:B.ZodAny,...j(a)});class Zs extends V{constructor(){super(...arguments),this._unknown=!0}_parse(e){return Le(e.data)}}Zs.create=a=>new Zs({typeName:B.ZodUnknown,...j(a)});class Je extends V{_parse(e){const t=this._getOrReturnCtx(e);return _(t,{code:b.invalid_type,expected:S.never,received:t.parsedType}),I}}Je.create=a=>new Je({typeName:B.ZodNever,...j(a)});class zs extends V{_parse(e){if(this._getType(e)!==S.undefined){const s=this._getOrReturnCtx(e);return _(s,{code:b.invalid_type,expected:S.void,received:s.parsedType}),I}return Le(e.data)}}zs.create=a=>new zs({typeName:B.ZodVoid,...j(a)});class Ne extends V{_parse(e){const{ctx:t,status:s}=this._processInputParams(e),n=this._def;if(t.parsedType!==S.array)return _(t,{code:b.invalid_type,expected:S.array,received:t.parsedType}),I;if(n.exactLength!==null){const o=t.data.length>n.exactLength.value,c=t.data.length<n.exactLength.value;(o||c)&&(_(t,{code:o?b.too_big:b.too_small,minimum:c?n.exactLength.value:void 0,maximum:o?n.exactLength.value:void 0,type:"array",inclusive:!0,exact:!0,message:n.exactLength.message}),s.dirty())}if(n.minLength!==null&&t.data.length<n.minLength.value&&(_(t,{code:b.too_small,minimum:n.minLength.value,type:"array",inclusive:!0,exact:!1,message:n.minLength.message}),s.dirty()),n.maxLength!==null&&t.data.length>n.maxLength.value&&(_(t,{code:b.too_big,maximum:n.maxLength.value,type:"array",inclusive:!0,exact:!1,message:n.maxLength.message}),s.dirty()),t.common.async)return Promise.all([...t.data].map((o,c)=>n.type._parseAsync(new Qe(t,o,t.path,c)))).then(o=>Se.mergeArray(s,o));const i=[...t.data].map((o,c)=>n.type._parseSync(new Qe(t,o,t.path,c)));return Se.mergeArray(s,i)}get element(){return this._def.type}min(e,t){return new Ne({...this._def,minLength:{value:e,message:C.toString(t)}})}max(e,t){return new Ne({...this._def,maxLength:{value:e,message:C.toString(t)}})}length(e,t){return new Ne({...this._def,exactLength:{value:e,message:C.toString(t)}})}nonempty(e){return this.min(1,e)}}Ne.create=(a,e)=>new Ne({type:a,minLength:null,maxLength:null,exactLength:null,typeName:B.ZodArray,...j(e)});function kt(a){if(a instanceof ce){const e={};for(const t in a.shape){const s=a.shape[t];e[t]=Xe.create(kt(s))}return new ce({...a._def,shape:()=>e})}else return a instanceof Ne?new Ne({...a._def,type:kt(a.element)}):a instanceof Xe?Xe.create(kt(a.unwrap())):a instanceof Ct?Ct.create(kt(a.unwrap())):a instanceof ot?ot.create(a.items.map(e=>kt(e))):a}class ce extends V{constructor(){super(...arguments),this._cached=null,this.nonstrict=this.passthrough,this.augment=this.extend}_getCached(){if(this._cached!==null)return this._cached;const e=this._def.shape(),t=z.objectKeys(e);return this._cached={shape:e,keys:t},this._cached}_parse(e){if(this._getType(e)!==S.object){const u=this._getOrReturnCtx(e);return _(u,{code:b.invalid_type,expected:S.object,received:u.parsedType}),I}const{status:s,ctx:n}=this._processInputParams(e),{shape:i,keys:o}=this._getCached(),c=[];if(!(this._def.catchall instanceof Je&&this._def.unknownKeys==="strip"))for(const u in n.data)o.includes(u)||c.push(u);const m=[];for(const u of o){const g=i[u],h=n.data[u];m.push({key:{status:"valid",value:u},value:g._parse(new Qe(n,h,n.path,u)),alwaysSet:u in n.data})}if(this._def.catchall instanceof Je){const u=this._def.unknownKeys;if(u==="passthrough")for(const g of c)m.push({key:{status:"valid",value:g},value:{status:"valid",value:n.data[g]}});else if(u==="strict")c.length>0&&(_(n,{code:b.unrecognized_keys,keys:c}),s.dirty());else if(u!=="strip")throw new Error("Internal ZodObject error: invalid unknownKeys value.")}else{const u=this._def.catchall;for(const g of c){const h=n.data[g];m.push({key:{status:"valid",value:g},value:u._parse(new Qe(n,h,n.path,g)),alwaysSet:g in n.data})}}return n.common.async?Promise.resolve().then(async()=>{const u=[];for(const g of m){const h=await g.key,y=await g.value;u.push({key:h,value:y,alwaysSet:g.alwaysSet})}return u}).then(u=>Se.mergeObjectSync(s,u)):Se.mergeObjectSync(s,m)}get shape(){return this._def.shape()}strict(e){return C.errToObj,new ce({...this._def,unknownKeys:"strict",...e!==void 0?{errorMap:(t,s)=>{var i,o;const n=((o=(i=this._def).errorMap)==null?void 0:o.call(i,t,s).message)??s.defaultError;return t.code==="unrecognized_keys"?{message:C.errToObj(e).message??n}:{message:n}}}:{}})}strip(){return new ce({...this._def,unknownKeys:"strip"})}passthrough(){return new ce({...this._def,unknownKeys:"passthrough"})}extend(e){return new ce({...this._def,shape:()=>({...this._def.shape(),...e})})}merge(e){return new ce({unknownKeys:e._def.unknownKeys,catchall:e._def.catchall,shape:()=>({...this._def.shape(),...e._def.shape()}),typeName:B.ZodObject})}setKey(e,t){return this.augment({[e]:t})}catchall(e){return new ce({...this._def,catchall:e})}pick(e){const t={};for(const s of z.objectKeys(e))e[s]&&this.shape[s]&&(t[s]=this.shape[s]);return new ce({...this._def,shape:()=>t})}omit(e){const t={};for(const s of z.objectKeys(this.shape))e[s]||(t[s]=this.shape[s]);return new ce({...this._def,shape:()=>t})}deepPartial(){return kt(this)}partial(e){const t={};for(const s of z.objectKeys(this.shape)){const n=this.shape[s];e&&!e[s]?t[s]=n:t[s]=n.optional()}return new ce({...this._def,shape:()=>t})}required(e){const t={};for(const s of z.objectKeys(this.shape))if(e&&!e[s])t[s]=this.shape[s];else{let i=this.shape[s];for(;i instanceof Xe;)i=i._def.innerType;t[s]=i}return new ce({...this._def,shape:()=>t})}keyof(){return rn(z.objectKeys(this.shape))}}ce.create=(a,e)=>new ce({shape:()=>a,unknownKeys:"strip",catchall:Je.create(),typeName:B.ZodObject,...j(e)});ce.strictCreate=(a,e)=>new ce({shape:()=>a,unknownKeys:"strict",catchall:Je.create(),typeName:B.ZodObject,...j(e)});ce.lazycreate=(a,e)=>new ce({shape:a,unknownKeys:"strip",catchall:Je.create(),typeName:B.ZodObject,...j(e)});class ra extends V{_parse(e){const{ctx:t}=this._processInputParams(e),s=this._def.options;function n(i){for(const c of i)if(c.result.status==="valid")return c.result;for(const c of i)if(c.result.status==="dirty")return t.common.issues.push(...c.ctx.common.issues),c.result;const o=i.map(c=>new Fe(c.ctx.common.issues));return _(t,{code:b.invalid_union,unionErrors:o}),I}if(t.common.async)return Promise.all(s.map(async i=>{const o={...t,common:{...t.common,issues:[]},parent:null};return{result:await i._parseAsync({data:t.data,path:t.path,parent:o}),ctx:o}})).then(n);{let i;const o=[];for(const m of s){const u={...t,common:{...t.common,issues:[]},parent:null},g=m._parseSync({data:t.data,path:t.path,parent:u});if(g.status==="valid")return g;g.status==="dirty"&&!i&&(i={result:g,ctx:u}),u.common.issues.length&&o.push(u.common.issues)}if(i)return t.common.issues.push(...i.ctx.common.issues),i.result;const c=o.map(m=>new Fe(m));return _(t,{code:b.invalid_union,unionErrors:c}),I}}get options(){return this._def.options}}ra.create=(a,e)=>new ra({options:a,typeName:B.ZodUnion,...j(e)});function Da(a,e){const t=Ge(a),s=Ge(e);if(a===e)return{valid:!0,data:a};if(t===S.object&&s===S.object){const n=z.objectKeys(e),i=z.objectKeys(a).filter(c=>n.indexOf(c)!==-1),o={...a,...e};for(const c of i){const m=Da(a[c],e[c]);if(!m.valid)return{valid:!1};o[c]=m.data}return{valid:!0,data:o}}else if(t===S.array&&s===S.array){if(a.length!==e.length)return{valid:!1};const n=[];for(let i=0;i<a.length;i++){const o=a[i],c=e[i],m=Da(o,c);if(!m.valid)return{valid:!1};n.push(m.data)}return{valid:!0,data:n}}else return t===S.date&&s===S.date&&+a==+e?{valid:!0,data:a}:{valid:!1}}class oa extends V{_parse(e){const{status:t,ctx:s}=this._processInputParams(e),n=(i,o)=>{if(Bs(i)||Bs(o))return I;const c=Da(i.value,o.value);return c.valid?((Ns(i)||Ns(o))&&t.dirty(),{status:t.value,value:c.data}):(_(s,{code:b.invalid_intersection_types}),I)};return s.common.async?Promise.all([this._def.left._parseAsync({data:s.data,path:s.path,parent:s}),this._def.right._parseAsync({data:s.data,path:s.path,parent:s})]).then(([i,o])=>n(i,o)):n(this._def.left._parseSync({data:s.data,path:s.path,parent:s}),this._def.right._parseSync({data:s.data,path:s.path,parent:s}))}}oa.create=(a,e,t)=>new oa({left:a,right:e,typeName:B.ZodIntersection,...j(t)});class ot extends V{_parse(e){const{status:t,ctx:s}=this._processInputParams(e);if(s.parsedType!==S.array)return _(s,{code:b.invalid_type,expected:S.array,received:s.parsedType}),I;if(s.data.length<this._def.items.length)return _(s,{code:b.too_small,minimum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),I;!this._def.rest&&s.data.length>this._def.items.length&&(_(s,{code:b.too_big,maximum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),t.dirty());const i=[...s.data].map((o,c)=>{const m=this._def.items[c]||this._def.rest;return m?m._parse(new Qe(s,o,s.path,c)):null}).filter(o=>!!o);return s.common.async?Promise.all(i).then(o=>Se.mergeArray(t,o)):Se.mergeArray(t,i)}get items(){return this._def.items}rest(e){return new ot({...this._def,rest:e})}}ot.create=(a,e)=>{if(!Array.isArray(a))throw new Error("You must pass an array of schemas to z.tuple([ ... ])");return new ot({items:a,typeName:B.ZodTuple,rest:null,...j(e)})};class Hs extends V{get keySchema(){return this._def.keyType}get valueSchema(){return this._def.valueType}_parse(e){const{status:t,ctx:s}=this._processInputParams(e);if(s.parsedType!==S.map)return _(s,{code:b.invalid_type,expected:S.map,received:s.parsedType}),I;const n=this._def.keyType,i=this._def.valueType,o=[...s.data.entries()].map(([c,m],u)=>({key:n._parse(new Qe(s,c,s.path,[u,"key"])),value:i._parse(new Qe(s,m,s.path,[u,"value"]))}));if(s.common.async){const c=new Map;return Promise.resolve().then(async()=>{for(const m of o){const u=await m.key,g=await m.value;if(u.status==="aborted"||g.status==="aborted")return I;(u.status==="dirty"||g.status==="dirty")&&t.dirty(),c.set(u.value,g.value)}return{status:t.value,value:c}})}else{const c=new Map;for(const m of o){const u=m.key,g=m.value;if(u.status==="aborted"||g.status==="aborted")return I;(u.status==="dirty"||g.status==="dirty")&&t.dirty(),c.set(u.value,g.value)}return{status:t.value,value:c}}}}Hs.create=(a,e,t)=>new Hs({valueType:e,keyType:a,typeName:B.ZodMap,...j(t)});class jt extends V{_parse(e){const{status:t,ctx:s}=this._processInputParams(e);if(s.parsedType!==S.set)return _(s,{code:b.invalid_type,expected:S.set,received:s.parsedType}),I;const n=this._def;n.minSize!==null&&s.data.size<n.minSize.value&&(_(s,{code:b.too_small,minimum:n.minSize.value,type:"set",inclusive:!0,exact:!1,message:n.minSize.message}),t.dirty()),n.maxSize!==null&&s.data.size>n.maxSize.value&&(_(s,{code:b.too_big,maximum:n.maxSize.value,type:"set",inclusive:!0,exact:!1,message:n.maxSize.message}),t.dirty());const i=this._def.valueType;function o(m){const u=new Set;for(const g of m){if(g.status==="aborted")return I;g.status==="dirty"&&t.dirty(),u.add(g.value)}return{status:t.value,value:u}}const c=[...s.data.values()].map((m,u)=>i._parse(new Qe(s,m,s.path,u)));return s.common.async?Promise.all(c).then(m=>o(m)):o(c)}min(e,t){return new jt({...this._def,minSize:{value:e,message:C.toString(t)}})}max(e,t){return new jt({...this._def,maxSize:{value:e,message:C.toString(t)}})}size(e,t){return this.min(e,t).max(e,t)}nonempty(e){return this.min(1,e)}}jt.create=(a,e)=>new jt({valueType:a,minSize:null,maxSize:null,typeName:B.ZodSet,...j(e)});class Ws extends V{get schema(){return this._def.getter()}_parse(e){const{ctx:t}=this._processInputParams(e);return this._def.getter()._parse({data:t.data,path:t.path,parent:t})}}Ws.create=(a,e)=>new Ws({getter:a,typeName:B.ZodLazy,...j(e)});class Va extends V{_parse(e){if(e.data!==this._def.value){const t=this._getOrReturnCtx(e);return _(t,{received:t.data,code:b.invalid_literal,expected:this._def.value}),I}return{status:"valid",value:e.data}}get value(){return this._def.value}}Va.create=(a,e)=>new Va({value:a,typeName:B.ZodLiteral,...j(e)});function rn(a,e){return new Tt({values:a,typeName:B.ZodEnum,...j(e)})}class Tt extends V{_parse(e){if(typeof e.data!="string"){const t=this._getOrReturnCtx(e),s=this._def.values;return _(t,{expected:z.joinValues(s),received:t.parsedType,code:b.invalid_type}),I}if(this._cache||(this._cache=new Set(this._def.values)),!this._cache.has(e.data)){const t=this._getOrReturnCtx(e),s=this._def.values;return _(t,{received:t.data,code:b.invalid_enum_value,options:s}),I}return Le(e.data)}get options(){return this._def.values}get enum(){const e={};for(const t of this._def.values)e[t]=t;return e}get Values(){const e={};for(const t of this._def.values)e[t]=t;return e}get Enum(){const e={};for(const t of this._def.values)e[t]=t;return e}extract(e,t=this._def){return Tt.create(e,{...this._def,...t})}exclude(e,t=this._def){return Tt.create(this.options.filter(s=>!e.includes(s)),{...this._def,...t})}}Tt.create=rn;class Gs extends V{_parse(e){const t=z.getValidEnumValues(this._def.values),s=this._getOrReturnCtx(e);if(s.parsedType!==S.string&&s.parsedType!==S.number){const n=z.objectValues(t);return _(s,{expected:z.joinValues(n),received:s.parsedType,code:b.invalid_type}),I}if(this._cache||(this._cache=new Set(z.getValidEnumValues(this._def.values))),!this._cache.has(e.data)){const n=z.objectValues(t);return _(s,{received:s.data,code:b.invalid_enum_value,options:n}),I}return Le(e.data)}get enum(){return this._def.values}}Gs.create=(a,e)=>new Gs({values:a,typeName:B.ZodNativeEnum,...j(e)});class la extends V{unwrap(){return this._def.type}_parse(e){const{ctx:t}=this._processInputParams(e);if(t.parsedType!==S.promise&&t.common.async===!1)return _(t,{code:b.invalid_type,expected:S.promise,received:t.parsedType}),I;const s=t.parsedType===S.promise?t.data:Promise.resolve(t.data);return Le(s.then(n=>this._def.type.parseAsync(n,{path:t.path,errorMap:t.common.contextualErrorMap})))}}la.create=(a,e)=>new la({type:a,typeName:B.ZodPromise,...j(e)});class St extends V{innerType(){return this._def.schema}sourceType(){return this._def.schema._def.typeName===B.ZodEffects?this._def.schema.sourceType():this._def.schema}_parse(e){const{status:t,ctx:s}=this._processInputParams(e),n=this._def.effect||null,i={addIssue:o=>{_(s,o),o.fatal?t.abort():t.dirty()},get path(){return s.path}};if(i.addIssue=i.addIssue.bind(i),n.type==="preprocess"){const o=n.transform(s.data,i);if(s.common.async)return Promise.resolve(o).then(async c=>{if(t.value==="aborted")return I;const m=await this._def.schema._parseAsync({data:c,path:s.path,parent:s});return m.status==="aborted"?I:m.status==="dirty"||t.value==="dirty"?Ot(m.value):m});{if(t.value==="aborted")return I;const c=this._def.schema._parseSync({data:o,path:s.path,parent:s});return c.status==="aborted"?I:c.status==="dirty"||t.value==="dirty"?Ot(c.value):c}}if(n.type==="refinement"){const o=c=>{const m=n.refinement(c,i);if(s.common.async)return Promise.resolve(m);if(m instanceof Promise)throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");return c};if(s.common.async===!1){const c=this._def.schema._parseSync({data:s.data,path:s.path,parent:s});return c.status==="aborted"?I:(c.status==="dirty"&&t.dirty(),o(c.value),{status:t.value,value:c.value})}else return this._def.schema._parseAsync({data:s.data,path:s.path,parent:s}).then(c=>c.status==="aborted"?I:(c.status==="dirty"&&t.dirty(),o(c.value).then(()=>({status:t.value,value:c.value}))))}if(n.type==="transform")if(s.common.async===!1){const o=this._def.schema._parseSync({data:s.data,path:s.path,parent:s});if(!wt(o))return I;const c=n.transform(o.value,i);if(c instanceof Promise)throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");return{status:t.value,value:c}}else return this._def.schema._parseAsync({data:s.data,path:s.path,parent:s}).then(o=>wt(o)?Promise.resolve(n.transform(o.value,i)).then(c=>({status:t.value,value:c})):I);z.assertNever(n)}}St.create=(a,e,t)=>new St({schema:a,typeName:B.ZodEffects,effect:e,...j(t)});St.createWithPreprocess=(a,e,t)=>new St({schema:e,effect:{type:"preprocess",transform:a},typeName:B.ZodEffects,...j(t)});class Xe extends V{_parse(e){return this._getType(e)===S.undefined?Le(void 0):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}}Xe.create=(a,e)=>new Xe({innerType:a,typeName:B.ZodOptional,...j(e)});class Ct extends V{_parse(e){return this._getType(e)===S.null?Le(null):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}}Ct.create=(a,e)=>new Ct({innerType:a,typeName:B.ZodNullable,...j(e)});class Za extends V{_parse(e){const{ctx:t}=this._processInputParams(e);let s=t.data;return t.parsedType===S.undefined&&(s=this._def.defaultValue()),this._def.innerType._parse({data:s,path:t.path,parent:t})}removeDefault(){return this._def.innerType}}Za.create=(a,e)=>new Za({innerType:a,typeName:B.ZodDefault,defaultValue:typeof e.default=="function"?e.default:()=>e.default,...j(e)});class za extends V{_parse(e){const{ctx:t}=this._processInputParams(e),s={...t,common:{...t.common,issues:[]}},n=this._def.innerType._parse({data:s.data,path:s.path,parent:{...s}});return na(n)?n.then(i=>({status:"valid",value:i.status==="valid"?i.value:this._def.catchValue({get error(){return new Fe(s.common.issues)},input:s.data})})):{status:"valid",value:n.status==="valid"?n.value:this._def.catchValue({get error(){return new Fe(s.common.issues)},input:s.data})}}removeCatch(){return this._def.innerType}}za.create=(a,e)=>new za({innerType:a,typeName:B.ZodCatch,catchValue:typeof e.catch=="function"?e.catch:()=>e.catch,...j(e)});class Ks extends V{_parse(e){if(this._getType(e)!==S.nan){const s=this._getOrReturnCtx(e);return _(s,{code:b.invalid_type,expected:S.nan,received:s.parsedType}),I}return{status:"valid",value:e.data}}}Ks.create=a=>new Ks({typeName:B.ZodNaN,...j(a)});class yi extends V{_parse(e){const{ctx:t}=this._processInputParams(e),s=t.data;return this._def.type._parse({data:s,path:t.path,parent:t})}unwrap(){return this._def.type}}class Ya extends V{_parse(e){const{status:t,ctx:s}=this._processInputParams(e);if(s.common.async)return(async()=>{const i=await this._def.in._parseAsync({data:s.data,path:s.path,parent:s});return i.status==="aborted"?I:i.status==="dirty"?(t.dirty(),Ot(i.value)):this._def.out._parseAsync({data:i.value,path:s.path,parent:s})})();{const n=this._def.in._parseSync({data:s.data,path:s.path,parent:s});return n.status==="aborted"?I:n.status==="dirty"?(t.dirty(),{status:"dirty",value:n.value}):this._def.out._parseSync({data:n.value,path:s.path,parent:s})}}static create(e,t){return new Ya({in:e,out:t,typeName:B.ZodPipeline})}}class Ha extends V{_parse(e){const t=this._def.innerType._parse(e),s=n=>(wt(n)&&(n.value=Object.freeze(n.value)),n);return na(t)?t.then(n=>s(n)):s(t)}unwrap(){return this._def.innerType}}Ha.create=(a,e)=>new Ha({innerType:a,typeName:B.ZodReadonly,...j(e)});var B;(function(a){a.ZodString="ZodString",a.ZodNumber="ZodNumber",a.ZodNaN="ZodNaN",a.ZodBigInt="ZodBigInt",a.ZodBoolean="ZodBoolean",a.ZodDate="ZodDate",a.ZodSymbol="ZodSymbol",a.ZodUndefined="ZodUndefined",a.ZodNull="ZodNull",a.ZodAny="ZodAny",a.ZodUnknown="ZodUnknown",a.ZodNever="ZodNever",a.ZodVoid="ZodVoid",a.ZodArray="ZodArray",a.ZodObject="ZodObject",a.ZodUnion="ZodUnion",a.ZodDiscriminatedUnion="ZodDiscriminatedUnion",a.ZodIntersection="ZodIntersection",a.ZodTuple="ZodTuple",a.ZodRecord="ZodRecord",a.ZodMap="ZodMap",a.ZodSet="ZodSet",a.ZodFunction="ZodFunction",a.ZodLazy="ZodLazy",a.ZodLiteral="ZodLiteral",a.ZodEnum="ZodEnum",a.ZodEffects="ZodEffects",a.ZodNativeEnum="ZodNativeEnum",a.ZodOptional="ZodOptional",a.ZodNullable="ZodNullable",a.ZodDefault="ZodDefault",a.ZodCatch="ZodCatch",a.ZodPromise="ZodPromise",a.ZodBranded="ZodBranded",a.ZodPipeline="ZodPipeline",a.ZodReadonly="ZodReadonly"})(B||(B={}));const L=Ke.create,D=_t.create,Qa=Ua.create;Je.create;Ne.create;const ve=ce.create;ra.create;oa.create;ot.create;const xi=Va.create,Et=Tt.create;la.create;Xe.create;Ct.create;const on=Et(["poem","song","clip"]),ln=Et(["pending","processing","ready","failed"]),ki=Et(["topup","charge","refund","admin_adjust"]),wi=Et(["user","admin"]);ve({id:L(),email:L().email(),displayName:L(),role:wi,balanceKopeks:D().int().nonnegative(),balanceRub:D(),acceptedLegalAt:D().int(),createdAt:D().int()});const cn=Et(["per_word","fixed"]),_i=ve({pricingMode:cn.default("per_word"),wordPrice:D().min(0).max(1e4),minWords:D().int().min(0).max(1e4),minOrderRub:D().min(0).max(1e5),maxOrderRub:D().min(0).max(1e6).default(0),coefPoem:D().min(0).max(1e5),coefSong:D().min(0).max(1e5),coefClip:D().min(0).max(1e5),updatedAt:D().int()});ve({brandName:L(),operatorTelegramUrl:L(),paymentUrl:L(),paymentHint:L(),contactEmail:L(),legalEntity:L(),calculator:_i});ve({id:L(),question:L(),answer:L(),sortOrder:D().int(),isPublished:Qa()});const dn=ve({genre:L().trim().min(1).max(60).optional(),mood:L().trim().min(1).max(60).optional(),voice:L().trim().min(1).max(60).optional(),format:Et(["16:9","9:16"]).optional()});ve({id:L(),userId:L(),userEmail:L().optional(),mode:on,title:L(),prompt:L(),wordCount:D().int().nonnegative(),appliedCoef:D().nonnegative(),costKopeks:D().int().nonnegative(),costRub:D().nonnegative(),params:dn,status:ln,resultText:L().nullable(),resultUrl:L().nullable(),createdAt:D().int(),updatedAt:D().int()});ve({id:L(),userId:L(),orderId:L().nullable(),type:ki,amountKopeks:D().int(),amountRub:D(),balanceAfterKopeks:D().int(),balanceAfterRub:D(),comment:L(),createdBy:L(),createdAt:D().int()});ve({id:L(),adminId:L(),adminEmail:L().optional(),action:L(),targetId:L().nullable(),payloadJson:L(),createdAt:D().int()});const Ti=ve({email:L().trim().email("Введите корректный email").max(160),password:L().min(6,"Пароль должен быть не короче 6 символов").max(128),displayName:L().trim().min(2,"Имя должно быть не короче 2 символов").max(80),acceptLegal:xi(!0,{errorMap:()=>({message:"Необходимо принять Пользовательское соглашение и Политику конфиденциальности"})})}),Si=ve({email:L().trim().email("Введите корректный email").max(160),password:L().min(1,"Введите пароль").max(128)});ve({currentPassword:L().min(1,"Введите текущий пароль").max(128),newPassword:L().min(8,"Новый пароль должен быть не короче 8 символов").max(128)});const Ci=ve({mode:on,title:L().trim().min(1).max(120).optional(),prompt:L().trim().min(2,"Введите текст или описание идеи").max(4e3),params:dn.default({})}),Ei=ve({brandName:L().trim().min(1).max(80),paymentUrl:L().trim().min(1).max(500),paymentHint:L().trim().min(1).max(500),operatorTelegramUrl:L().trim().min(1).max(300),contactEmail:L().trim().email().max(160),legalEntity:L().trim().min(2).max(200)}),$i=ve({pricingMode:cn.default("per_word"),wordPrice:D().min(0).max(1e4),minWords:D().int().min(0).max(1e4),minOrderRub:D().min(0).max(1e5),maxOrderRub:D().min(0).max(1e6).default(0),coefPoem:D().min(0).max(1e5),coefSong:D().min(0).max(1e5),coefClip:D().min(0).max(1e5)}),Li=ve({amountRub:D().refine(a=>a!==0&&Math.abs(a)<=1e6,{message:"Сумма должна быть не равна 0 и в пределах ±1 000 000 ₽"}),comment:L().trim().min(2,"Укажите комментарий").max(300)}),Ai=ve({status:ln,resultText:L().trim().max(1e4).nullable().optional(),resultUrl:L().trim().max(500).nullable().optional(),refundOnFail:Qa().optional().default(!1)}),Mi=ve({question:L().trim().min(3).max(300),answer:L().trim().min(3).max(4e3),sortOrder:D().int().min(0).max(1e4).default(10),isPublished:Qa().default(!0)}),da={bpm:118,key:"Am",cover:"/kwork-demos/zvukkadr-v2/img/cover1.jpg",accent:"#F5C518",scale:[220,246.94,261.63,293.66,329.63,349.23,392],bass:[110,87.31,98,82.41],pattern:"pop"},Ja={Поп:da,Рэп:{bpm:94,key:"Cm",cover:"/kwork-demos/zvukkadr-v2/img/cover2.jpg",accent:"#9D7BFF",scale:[261.63,293.66,311.13,349.23,392,415.3,466.16],bass:[65.41,65.41,77.78,58.27],pattern:"rap"},Рок:{bpm:132,key:"Em",cover:"/kwork-demos/zvukkadr-v2/img/cover3.jpg",accent:"#29C7D9",scale:[329.63,369.99,392,440,493.88,523.25,587.33],bass:[82.41,98,110,73.42],pattern:"rock"},Шансон:{bpm:96,key:"Dm",cover:"/kwork-demos/zvukkadr-v2/img/cover1.jpg",accent:"#F59E0B",scale:[293.66,329.63,349.23,392,440,466.16,523.25],bass:[73.42,87.31,98,110],pattern:"chanson"},Синтвейв:{bpm:108,key:"Fm",cover:"/kwork-demos/zvukkadr-v2/img/cover2.jpg",accent:"#C084FC",scale:[349.23,392,415.3,466.16,523.25,554.37,622.25],bass:[87.31,69.3,77.78,65.41],pattern:"synthwave"}};function rt(a,e){const t=[];let s=a*9301+49297;for(let n=0;n<e;n++){s=(s*9301+49297)%233280;const i=s/233280,o=n/e,c=o<.1?.35+o*4:o<.28?.58+Math.sin(o*24)*.14:o<.54?.85+Math.sin(o*36)*.12:o<.68?.52+Math.cos(o*20)*.12:o<.9?.92+Math.sin(o*40)*.08:Math.max(.22,(1-o)*7.5),m=Math.min(1,Math.max(.14,c*(.52+i*.56)));t.push(Number(m.toFixed(3)))}return t}class Pi{constructor(e){$e(this,"ctx",null);$e(this,"masterGain",null);$e(this,"analyser",null);$e(this,"freqData",null);$e(this,"stepTimer",null);$e(this,"noiseBuffer",null);$e(this,"cb");$e(this,"stepIndex",0);this.cb=e}init(){if(this.ctx)return;const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.analyser=this.ctx.createAnalyser(),this.analyser.fftSize=128,this.analyser.smoothingTimeConstant=.78,this.freqData=new Uint8Array(new ArrayBuffer(this.analyser.frequencyBinCount));const t=this.ctx.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=4,this.masterGain.connect(t),t.connect(this.analyser),this.analyser.connect(this.ctx.destination);const s=Math.floor(this.ctx.sampleRate*.25);this.noiseBuffer=this.ctx.createBuffer(1,s,this.ctx.sampleRate);const n=this.noiseBuffer.getChannelData(0);for(let i=0;i<s;i++)n[i]=Math.random()*2-1;this.applyVolume()}applyVolume(){if(!this.masterGain||!this.ctx)return;const e=this.cb.isMuted()||!this.cb.isAudioLaneEnabled()?0:this.cb.getVolume()*.42;this.masterGain.gain.setTargetAtTime(e,this.ctx.currentTime,.03)}start(e){if(this.init(),!this.ctx)return;this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.stop(),this.applyVolume();const t=60/e.bpm/4*1e3;this.syncTime(this.cb.getCurrentTime(),e.bpm),this.triggerStep(e),this.stepTimer=setInterval(()=>{if(this.cb.isPlaying()){if(this.cb.getTrimRange){const s=this.cb.getTrimRange(),n=this.cb.getCurrentTime();if(n<s.start-.05||n>s.end+.05)return}this.triggerStep(this.cb.getActiveTrack())}},t)}syncTime(e,t){this.stepIndex=Math.max(0,Math.floor(e*(t/60)*4))%64}stop(){this.stepTimer!==null&&(clearInterval(this.stepTimer),this.stepTimer=null)}destroy(){this.stop(),this.ctx&&(this.ctx.close().catch(()=>{}),this.ctx=null,this.masterGain=null,this.analyser=null,this.freqData=null)}triggerStep(e){if(!this.ctx||!this.masterGain)return;const t=Ja[e.genre]??da,s=this.ctx.currentTime,n=this.stepIndex%16,i=Math.floor(this.stepIndex/16)%4,o=60/e.bpm/4,c=t.pattern,m=c==="pop"?[0,4,8,12]:c==="rap"?[0,7,10]:c==="rock"?[0,3,6,8,11]:c==="chanson"?[0,8]:[0,4,8,12],u=c==="rap"?[8]:[4,12],g=c==="rap"?[0,2,4,6,8,9,10,12,14,15]:c==="chanson"?[2,6,10,14]:[0,2,4,6,8,10,12,14];m.includes(n)&&this.playKick(s,c==="rap"?135:155,c==="rap"?.34:.22),u.includes(n)&&this.playSnare(s,c==="rock"?.22:.14),g.includes(n)&&this.playHat(s,n%4===2?.08:.045);const h=t.bass[i%t.bass.length]??110;if((c==="synthwave"&&n%2===0||c==="rock"&&n%2===0||c==="pop"&&[0,3,6,8,11,14].includes(n)||c==="rap"&&[0,7,10].includes(n)||c==="chanson"&&[0,6,8,14].includes(n))&&this.playBass(s,h,o*(c==="rap"?3.2:1.7),c),n===0||c==="chanson"&&(n===4||n===12)){const x=i%4,P=t.scale[x%t.scale.length]??220,R=t.scale[(x+2)%t.scale.length]??261.63,O=t.scale[(x+4)%t.scale.length]??329.63;this.playChord(s,[P,R,O],o*(c==="chanson"?3.5:14),c)}if([0,2,4,7,8,10,12,14].includes(n)){const x=(e.seed+i*3+n)%t.scale.length;let P=t.scale[x]??220;e.voice==="Женский"?P*=1.5:e.voice==="Мужской"?P*=.75:e.voice==="Дуэт"&&(P*=n%4===0?1.5:1),(e.seed+n+i)%5!==0&&this.playLead(s,P,o*1.9,e.voice)}this.stepIndex=(this.stepIndex+1)%64}playKick(e,t,s){if(!this.ctx||!this.masterGain)return;const n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(t,e),n.frequency.exponentialRampToValueAtTime(38,e+s),i.gain.setValueAtTime(.62,e),i.gain.exponentialRampToValueAtTime(.001,e+s),n.connect(i),i.connect(this.masterGain),n.start(e),n.stop(e+s+.02)}playSnare(e,t){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.value=1850;const i=this.ctx.createGain();i.gain.setValueAtTime(.24,e),i.gain.exponentialRampToValueAtTime(.001,e+t),s.connect(n),n.connect(i),i.connect(this.masterGain),s.start(e),s.stop(e+t+.02)}playHat(e,t){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="highpass",n.frequency.value=6800;const i=this.ctx.createGain();i.gain.setValueAtTime(.11,e),i.gain.exponentialRampToValueAtTime(.001,e+t),s.connect(n),n.connect(i),i.connect(this.masterGain),s.start(e),s.stop(e+t+.01)}playBass(e,t,s,n){if(!this.ctx||!this.masterGain)return;const i=this.ctx.createOscillator(),o=this.ctx.createBiquadFilter(),c=this.ctx.createGain();i.type=n==="synthwave"||n==="rock"?"sawtooth":"triangle",i.frequency.setValueAtTime(t,e),o.type="lowpass",o.frequency.setValueAtTime(n==="rap"?260:540,e),c.gain.setValueAtTime(.32,e),c.gain.exponentialRampToValueAtTime(.001,e+s),i.connect(o),o.connect(c),c.connect(this.masterGain),i.start(e),i.stop(e+s+.02)}playChord(e,t,s,n){if(!(!this.ctx||!this.masterGain))for(const i of t){const o=this.ctx.createOscillator(),c=this.ctx.createBiquadFilter(),m=this.ctx.createGain();o.type=n==="rock"?"sawtooth":"triangle",o.frequency.setValueAtTime(i,e),c.type="lowpass",c.frequency.value=n==="synthwave"?1400:1050,m.gain.setValueAtTime(.001,e),m.gain.linearRampToValueAtTime(.075,e+.05),m.gain.exponentialRampToValueAtTime(.001,e+s),o.connect(c),c.connect(m),m.connect(this.masterGain),o.start(e),o.stop(e+s+.04)}}playLead(e,t,s,n){if(!this.ctx||!this.masterGain)return;const i=this.ctx.createOscillator(),o=this.ctx.createBiquadFilter(),c=this.ctx.createGain();i.type=n==="Мужской"?"triangle":"sine",i.frequency.setValueAtTime(t,e),o.type="bandpass",o.frequency.value=n==="Женский"?1600:950,o.Q.value=1.2,c.gain.setValueAtTime(.001,e),c.gain.linearRampToValueAtTime(.14,e+.03),c.gain.exponentialRampToValueAtTime(.001,e+s),i.connect(o),o.connect(c),c.connect(this.masterGain),i.start(e),i.stop(e+s+.03)}getEnergy(){if(!this.analyser||!this.freqData||!this.cb.isPlaying())return 0;this.analyser.getByteFrequencyData(this.freqData);let e=0;for(let t=0;t<24;t++)e+=this.freqData[t]??0;return e/6120}getSpectrum(){return!this.analyser||!this.freqData||!this.cb.isPlaying()?null:(this.analyser.getByteFrequencyData(this.freqData),this.freqData)}}function Ri(a,e,t,s){const n=Xa(e,t,s),i=sa(t),o=n.rawWords>0&&n.rawWords<s.minWords?` (мин. ${s.minWords})`:"",c=n.pricingMode==="fixed"?`
      <div class="calc-metrics">
        <div class="calc-metric">
          <span class="calc-metric-label">Режим расчёта</span>
          <span class="calc-metric-val">Фикс. цена</span>
        </div>
        <div class="calc-metric">
          <span class="calc-metric-label">Тариф режима</span>
          <span class="calc-metric-val">${f(he(n.coef))}</span>
        </div>
      </div>
    `:`
      <div class="calc-metrics">
        <div class="calc-metric">
          <span class="calc-metric-label">Слов (X)</span>
          <span class="calc-metric-val">${n.effectiveWords}${f(o)}</span>
        </div>
        <div class="calc-metric">
          <span class="calc-metric-label">Коэффициент (Кг)</span>
          <span class="calc-metric-val">× ${n.coef}</span>
        </div>
      </div>
    `;a.innerHTML=`
    <div class="calc-box" aria-live="polite">
      <div class="calc-head">
        <span class="calc-title">Калькулятор · ${f(i)}</span>
        <span class="calc-formula-badge">${f(n.formulaText)}</span>
      </div>

      ${c}

      <div class="calc-total-row">
        <span>Примерная стоимость:</span>
        <strong class="calc-total-val">${f(he(n.totalRub))}</strong>
      </div>
    </div>
  `}const un="zvukkadr_timeline_edits_v1";function Ia(){try{const a=localStorage.getItem(un);if(!a)return{};const e=JSON.parse(a);return!e||typeof e!="object"?{}:e}catch{return{}}}function Xs(a){try{localStorage.setItem(un,JSON.stringify(a))}catch{}}const Oi=[{id:"trk-1",title:"Огни на Садовом",genre:"Поп",mood:"Ночной",voice:"Женский",bpm:118,key:"Am",duration:148,cover:"/kwork-demos/zvukkadr-v2/img/cover1.jpg",hasVideo:!0,format:"16:9",fav:!0,seed:11,scenes:[{label:"Интро · Вокал в студии",weight:22},{label:"Куплет · Ночной проспект",weight:28},{label:"Припев · Огни кольца",weight:32},{label:"Финал · Крупный план",weight:18}],lyrics:[{time:0,text:"Огни на Садовом горят до утра"},{time:18,text:"И ритм мегаполиса шепчет нам да"},{time:36,text:"В наушниках пульс, отраженье витрин"},{time:56,text:"Мы крутим пластинку, и город един"},{time:76,text:"Лети выше крыш, лови этот свет"},{time:98,text:"На каждой волне оставляем свой след"},{time:120,text:"Огни на Садовом не гаснут для нас"}],waveform:rt(11,108)},{id:"trk-2",title:"Неоновый пульс",genre:"Синтвейв",mood:"Ночной",voice:"Дуэт",bpm:108,key:"Fm",duration:164,cover:"/kwork-demos/zvukkadr-v2/img/cover2.jpg",hasVideo:!0,format:"16:9",fav:!0,seed:27,scenes:[{label:"Интро · Аналоговый пульт",weight:20},{label:"Куплет · Лазерный тоннель",weight:30},{label:"Дроп · Неон и кассеты",weight:32},{label:"Аутро · Закат 1986",weight:18}],lyrics:[{time:0,text:"Холодный неон на ладонях дрожит"},{time:22,text:"Сквозь дымку винила синтезатор звучит"},{time:46,text:"Мы мчим по прямой в горизонт из огней"},{time:72,text:"И время застыло в кассете теней"},{time:98,text:"Включай этот пульс на предельную мощь"},{time:126,text:"Неоновый город встречает всю ночь"}],waveform:rt(27,108)},{id:"trk-3",title:"Стадион огней",genre:"Рок",mood:"Драйв",voice:"Мужской",bpm:132,key:"Em",duration:176,cover:"/kwork-demos/zvukkadr-v2/img/cover3.jpg",hasVideo:!0,format:"16:9",fav:!1,seed:43,scenes:[{label:"Выход на сцену · Прожекторы",weight:20},{label:"Рифф · Тысячи голосов",weight:28},{label:"Припев · Конфетти и свет",weight:34},{label:"Бис · Финальный аккорд",weight:18}],lyrics:[{time:0,text:"Взлетают прожекторы прямо в зенит"},{time:24,text:"И тысячи рук держат бешеный бит"},{time:52,text:"Гитара ревёт, поднимая волну"},{time:80,text:"Мы эту вершину сегодня возьмём"},{time:112,text:"Стадион огней поёт в унисон"},{time:144,text:"И гремит наш припев как живой горизонт"}],waveform:rt(43,108)},{id:"trk-4",title:"Ночной бит 808",genre:"Рэп",mood:"Драйв",voice:"Мужской",bpm:94,key:"Cm",duration:138,cover:"/kwork-demos/zvukkadr-v2/img/cover2.jpg",hasVideo:!0,format:"9:16",fav:!1,seed:59,scenes:[{label:"Интро · Сэмплер и бас",weight:24},{label:"Куплет 1 · Ночной квартал",weight:30},{label:"Хук · Красный неон",weight:28},{label:"Аутро · Затихание",weight:18}],lyrics:[{time:0,text:"Студия дышит, на пульте горят фейдера"},{time:20,text:"Восемьсот восьмой качает квартал до утра"},{time:44,text:"Каждое слово точнее, чем выстрел в бит"},{time:68,text:"Свой маршрут на карте, свой уверенный ритм"},{time:94,text:"Без лишних пауз — выкручивай звук на ноль"},{time:116,text:"Ночной мегаполис помнит наш пароль"}],waveform:rt(59,108)},{id:"trk-5",title:"Дорога до рассвета",genre:"Шансон",mood:"Лирика",voice:"Мужской",bpm:96,key:"Dm",duration:154,cover:"/kwork-demos/zvukkadr-v2/img/cover1.jpg",hasVideo:!1,format:"16:9",fav:!1,seed:73,scenes:[{label:"Интро · Тёплый микрофон",weight:25},{label:"Куплет · Трасса и фары",weight:32},{label:"Припев · Первые лучи",weight:27},{label:"Кода · Акустика",weight:16}],lyrics:[{time:0,text:"Километры ложатся под свет дальних фар"},{time:24,text:"Над рекою стелится утренний пар"},{time:52,text:"Пусть гитара споёт про друзей и пути"},{time:80,text:"Где бы ни был, тепло помогает идти"},{time:108,text:"До рассвета осталось всего полчаса"},{time:132,text:"И встречают родные на кухне глаза"}],waveform:rt(73,108)},{id:"trk-6",title:"Высота мечты",genre:"Поп",mood:"Праздник",voice:"Женский",bpm:124,key:"Gm",duration:140,cover:"/kwork-demos/zvukkadr-v2/img/cover3.jpg",hasVideo:!0,format:"9:16",fav:!0,seed:89,scenes:[{label:"Открытие · Вспышки света",weight:22},{label:"Куплет · Танцпол",weight:28},{label:"Припев · Конфетти",weight:32},{label:"Финал · Салют",weight:18}],lyrics:[{time:0,text:"Сегодня вечер зажигает миллион огней"},{time:22,text:"Поднимем руки выше, станет музыка сильней"},{time:46,text:"Сбывается всё то, о чём мечтали мы вчера"},{time:72,text:"И до рассвета продолжается наша игра"},{time:98,text:"На высоте мечты, где слышен смех друзей"},{time:120,text:"Лови мгновенье — этот праздник для тебя"}],waveform:rt(89,108)}],qi={birthday:{prompt:"Тёплый и энергичный хит-поздравление на день рождения подруги Анны: искренние пожелания, звонкий припев для танцев, праздничный видеоряд с золотым конфетти и огнями.",genre:"Поп",mood:"Праздник",voice:"Женский",format:"16:9"},cyber:{prompt:"Ночная поездка по проспекту в стиле ретро-синтвейв 80-х: пульсирующий аналоговый бас, дуэтный вокал с эхом, неоновые отражения дождя на лобовом стекле.",genre:"Синтвейв",mood:"Ночной",voice:"Дуэт",format:"16:9"}},ca={Поп:`Зажигаем огни на закате дня,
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
Где мечты и мелодии вечными стали.`};function Ys(a,e){var x;const t=a.params.genre??"Поп",s=a.params.mood??"Драйв",n=a.params.voice??"Женский",i=a.params.format??"16:9",o=Ja[t]??da,m=(((x=a.resultText)==null?void 0:x.trim())||a.prompt.trim()).split(/\n+/).map(P=>P.trim()).filter(P=>P.length>0),u=m.length>0?m.slice(0,8):[(ca[t]??ca.Поп??"").split(`
`)[0]??a.title],g=140+e*11%34,h=Math.max(8,Math.floor(g/Math.max(1,u.length))),y=100+e*17;return{id:`order-${a.id}`,title:a.title||"Новый проект",genre:t,mood:s,voice:n,bpm:o.bpm,key:o.key,duration:g,cover:o.cover,hasVideo:a.mode==="clip",format:i,fav:!0,seed:y,scenes:[{label:`Интро · ${s}`,weight:22},{label:`Куплет · ${t}`,weight:28},{label:`Припев · ${i}`,weight:32},{label:"Финал · Мастер",weight:18}],lyrics:u.map((P,R)=>({time:R*h,text:P})),waveform:rt(y,108)}}function Ii(a,e){var $s;const t=new Map,s=r=>r.map(l=>({...l})),n=r=>r.map(l=>({...l})),i=r=>{t.has(r.id)||t.set(r.id,{scenes:s(r.scenes),lyrics:n(r.lyrics)});const l=Ia()[r.id];if(l&&(Array.isArray(l.scenes)&&l.scenes.length>0&&(r.scenes=l.scenes.filter(d=>d&&typeof d.label=="string"&&typeof d.weight=="number").map(d=>({label:d.label,weight:Math.max(1,d.weight)}))),Array.isArray(l.lyrics)&&l.lyrics.length>0&&(r.lyrics=l.lyrics.filter(d=>d&&typeof d.text=="string"&&typeof d.time=="number").map(d=>({time:Math.max(0,d.time),text:d.text}))),typeof l.trimStart=="number"&&typeof l.trimEnd=="number")){const d=Math.max(0,Math.min(r.duration-2,l.trimStart)),v=Math.max(d+2,Math.min(r.duration,l.trimEnd));r.trimStart=d,r.trimEnd=v}},o=Oi.map(r=>{const l={...r,scenes:s(r.scenes),lyrics:n(r.lyrics)};return i(l),l});let c=(($s=o[0])==null?void 0:$s.id)??"trk-1",m="all",u="",g="cover",h=!1,y=24,x=!0,P=.78,R=!1,O=!0,G=!0,te=!0,ie=!1,K=null,X=!1,w=!1,p=null,W=0,M="song";const $={genre:"Поп",mood:"Драйв",voice:"Женский",format:"16:9"},T=()=>o.find(r=>r.id===c)??o[0],H=r=>{const l=Math.max(0,Math.min(r.duration-2,r.trimStart??0)),d=Math.max(l+2,Math.min(r.duration,r.trimEnd??r.duration));return{start:l,end:d}},A=r=>{const l=r.scenes.reduce((v,E)=>v+Math.max(1,E.weight),0)||1;let d=0;return r.scenes.map((v,E)=>{const F=Math.max(1,v.weight),se=F/l,de=d,Q=E===r.scenes.length-1?r.duration:d+se*r.duration;return d=Q,{start:de,end:Q,weight:F}})},U=()=>{const r=T(),l=H(r),d=Ia();d[r.id]={scenes:s(r.scenes),lyrics:n(r.lyrics),trimStart:l.start,trimEnd:l.end},Xs(d)},Y=()=>{const r=Math.max(0,o.findIndex(E=>E.id===c)),l=o.length,d=o[(r-1+l)%l]??o[0],v=o[(r+1)%l]??o[0];return{prev:d,next:v}},ae=new Pi({getActiveTrack:T,isPlaying:()=>h,getCurrentTime:()=>y,getVolume:()=>P,isMuted:()=>R,isAudioLaneEnabled:()=>G,getTrimRange:()=>H(T())}),le=je(N.publicConfig.operatorTelegramUrl);a.innerHTML=`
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
          ${le?`<a id="studioOperatorLink" href="${f(le)}" target="_blank" rel="noopener noreferrer" class="operator-help-link">Telegram</a>`:'<span class="operator-help-link">Оператор</span>'}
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
  `;const k=r=>a.querySelector(r),Pe=k("#workspace"),be=k("#trackList"),Ue=k("#trackCountBadge"),$t=k("#activeTrackTitle"),Lt=k("#metaGenre"),et=k("#metaBpm"),At=k("#metaKey"),lt=k("#metaVoice"),ct=k("#viewCover"),dt=k("#viewVideo"),ut=k("#viewLyrics"),mt=k("#heroDisc"),Z=k("#heroCoverImg"),ee=k("#heroPlayOverlay"),ye=k("#heroPlayIcon"),Re=k("#prevCoverBtn"),Ut=k("#prevCoverImg"),as=k("#prevCoverLabel"),ua=k("#nextCoverBtn"),ss=k("#nextCoverImg"),ns=k("#nextCoverLabel"),is=k("#captionCurrent"),rs=k("#captionNext"),Dt=k("#haloCanvas"),Vt=k("#videoStageCanvas"),os=k("#videoSceneBadge"),ls=k("#videoTimecodeBadge"),De=k("#lyricsStageBox"),ne=k("#waveformWrap"),tt=k("#waveformCanvas"),at=k("#waveTooltip"),cs=k("#timeCurrent"),ds=k("#timeDuration"),ma=k("#playPauseBtn"),us=k("#playPauseIcon"),pa=k("#prevTrackBtn"),fa=k("#nextTrackBtn"),ha=k("#seekBackBtn"),va=k("#seekFwdBtn"),Zt=k("#loopBtn"),st=k("#muteBtn"),zt=k("#volumeSlider"),ms=k("#timelineTicks"),xe=k("#timelineGrid"),ga=k("#timelineTrimZone"),ps=k("#timelinePlayhead"),ba=k("#tlSplitBtn"),ya=k("#tlTrimInBtn"),xa=k("#tlTrimOutBtn"),Mt=k("#tlMoveLeftBtn"),Pt=k("#tlMoveRightBtn"),Rt=k("#tlDeleteClipBtn"),ka=k("#tlResetBtn"),fs=k("#tlTrimBadge"),pt=k("#timelineClipEditor"),wa=k("#tlClipEditorLabel"),Ve=k("#tlClipEditInput"),_a=k("#tlClipApplyBtn"),Ta=k("#tlClipCloseBtn"),Oe=k("#videoLane"),ft=k("#audioLane"),ht=k("#lyricsLane"),Ht=k("#toggleVideoLane"),Wt=k("#toggleAudioLane"),Gt=k("#toggleLyricsLane"),ge=k("#promptInput"),Sa=k("#autoLyricsBtn"),nt=k("#generateBtn"),vt=k("#genProgress"),Kt=k("#genStageLabel"),Xt=k("#genPercent"),gt=k("#genBarFill"),hs=k("#calculatorBoxMount"),vs=new Map,Ca=r=>{const l=vs.get(r);if(l)return l;const d=new Image;return d.src=r,vs.set(r,d),d};["/kwork-demos/zvukkadr-v2/img/cover1.jpg","/kwork-demos/zvukkadr-v2/img/cover2.jpg","/kwork-demos/zvukkadr-v2/img/cover3.jpg"].forEach(Ca);const bt=()=>{hs&&Ri(hs,(ge==null?void 0:ge.value)??"",M,N.publicConfig.calculator)},vn=()=>{const r=u.trim().toLowerCase();return o.filter(l=>m==="video"&&!l.hasVideo||m==="fav"&&!l.fav?!1:r?`${l.title} ${l.genre} ${l.mood} ${l.voice} ${l.lyrics.map(v=>v.text).join(" ")}`.toLowerCase().includes(r):!0)},Ze=()=>{if(!be||!Ue)return;const r=vn();if(Ue.textContent=String(r.length),r.length===0){be.innerHTML='<div class="library-empty">По выбранному фильтру треки не найдены</div>';return}be.innerHTML=r.map(l=>{const d=l.id===c,v=d&&h?'<span class="eq-bars" aria-hidden="true"><span></span><span></span><span></span></span>':'<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="7 5 19 12 7 19 7 5" /></svg>';return`
          <div class="track-item ${d?"is-active":""}" data-track-id="${f(l.id)}" role="listitem" tabindex="0">
            <div class="track-thumb-wrap">
              <img class="track-thumb" src="${f(l.cover)}" alt="${f(l.title)}" />
              <span class="track-play-overlay">${v}</span>
            </div>
            <div class="track-info">
              <span class="track-name">${f(l.title)}</span>
              <span class="track-sub">${f(l.genre)} · ${l.bpm} BPM${l.hasVideo?" · Клип":""}</span>
            </div>
            <div class="track-right">
              <span class="track-dur">${Ie(l.duration)}</span>
              <button type="button" class="fav-btn ${l.fav?"is-fav":""}" data-fav-id="${f(l.id)}" aria-label="Добавить в избранное" title="Избранное">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="${l.fav?"currentColor":"none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </button>
            </div>
          </div>
        `}).join("")},Ea=(r,l)=>{let d=0;for(let v=0;v<r.lyrics.length;v++){const E=r.lyrics[v];E&&l>=E.time&&(d=v)}return d},Yt=()=>{if(!De)return;const r=T(),l=Ea(r,y);De.innerHTML=r.lyrics.map((d,v)=>`
          <button type="button" class="lyric-row ${v===l?"is-active":""}" data-lyric-time="${d.time}">
            <span class="lyric-time">${Ie(d.time)}</span>
            <span class="lyric-text">${f(d.text)}</span>
          </button>
        `).join("")},gn=()=>{if(!pt||!wa||!Ve)return;const r=T();if(!p){pt.hidden=!0;return}if(p.lane==="video"){const l=r.scenes[p.index];if(!l){p=null,pt.hidden=!0;return}pt.hidden=!1,wa.textContent=`Сцена #${p.index+1}`,Ve.value=l.label}else{const l=r.lyrics[p.index];if(!l){p=null,pt.hidden=!0;return}pt.hidden=!1,wa.textContent=`Титр #${p.index+1}`,Ve.value=l.text}},qe=()=>{const r=T(),l=H(r);if(fs&&(fs.textContent=`${Ie(l.start)} — ${Ie(l.end)}`),ms){const d=[0,.25,.5,.75,1];ms.innerHTML=d.map(v=>`<span>${Ie(r.duration*v)}</span>`).join("")}if(Oe&&(Oe.innerHTML=r.scenes.map((d,v)=>`
            <div class="tl-clip tl-clip-video ${(p==null?void 0:p.lane)==="video"&&p.index===v?"is-selected":""}" data-lane="video" data-clip-index="${v}" style="flex: ${d.weight} 1 0;">
              <img src="${f(r.cover)}" alt="" />
              <span>${f(d.label)}</span>
            </div>
          `).join(""),Oe.classList.toggle("is-dimmed",!O)),ft){const d=[{label:`Вокальная дорожка (${r.voice})`,weight:46},{label:`Аранжировка и бас · ${r.bpm} BPM`,weight:34},{label:"Мастеринг -14 LUFS",weight:20}];ft.innerHTML=d.map(v=>`
            <div class="tl-clip tl-clip-audio" style="flex: ${v.weight} 1 0;">
              <span>${f(v.label)}</span>
            </div>
          `).join(""),ft.classList.toggle("is-dimmed",!G)}if(ht){const d=r.lyrics.slice(0,6);ht.innerHTML=d.map((v,E)=>`
            <div class="tl-clip tl-clip-lyrics ${(p==null?void 0:p.lane)==="lyrics"&&p.index===E?"is-selected":""}" data-lane="lyrics" data-clip-index="${E}" style="flex: 1 1 0;">
              <span>${f(v.text)}</span>
            </div>
          `).join(""),ht.classList.toggle("is-dimmed",!te)}if(Mt&&Pt){const d=(p==null?void 0:p.lane)==="video";Mt.disabled=!d||((p==null?void 0:p.index)??0)<=0,Pt.disabled=!d||((p==null?void 0:p.index)??0)>=r.scenes.length-1}if(Rt){const d=(p==null?void 0:p.lane)==="video"?r.scenes.length>1:(p==null?void 0:p.lane)==="lyrics"?r.lyrics.length>1:!1;Rt.disabled=!d}gn()},$a=()=>{const r='<polygon points="7 5 19 12 7 19 7 5" />',l='<rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" />';us&&(us.innerHTML=h?l:r),ye&&(ye.innerHTML=h?l:r),mt==null||mt.classList.toggle("is-playing",h)},ke=()=>{const r=T(),l=r.duration>0?Math.min(1,Math.max(0,y/r.duration)):0;cs&&(cs.textContent=Ie(y)),ne==null||ne.setAttribute("aria-valuenow",String(Math.round(l*100)));const d=Ea(r,y),v=r.lyrics[d],E=r.lyrics[d+1];if(is&&(is.textContent=te?v?v.text:r.title:"Титры скрыты на дорожке ТИТРЫ"),rs&&(rs.textContent=te&&E?E.text:`${r.genre} · ${r.bpm} BPM · ${r.voice}`),De==null||De.querySelectorAll(".lyric-row").forEach((Q,fe)=>{Q.classList.toggle("is-active",fe===d)}),Oe&&xe&&ps){const Q=Oe.getBoundingClientRect(),fe=xe.getBoundingClientRect();if(Q.width>0&&fe.width>0){const me=Q.left-fe.left,Te=me+l*Q.width;if(ps.style.left=`${Te}px`,ga){const Ce=H(r),Ee=r.duration>0?Ce.start/r.duration:0,ue=r.duration>0?Ce.end/r.duration:1,pe=me+Ee*Q.width,J=Math.max(8,(ue-Ee)*Q.width);ga.style.left=`${pe}px`,ga.style.width=`${J}px`}}}let se=A(r).findIndex(Q=>y>=Q.start&&y<=Q.end);se<0&&(se=Math.min(Math.max(0,r.scenes.length-1),Math.floor(l*r.scenes.length)));const de=r.scenes[se];os&&(os.textContent=`СЦЕНА 0${se+1} · ${de?de.label.toUpperCase():"КЛИП"}`),ls&&(ls.textContent=`${Un(y)} · 24 FPS`)},yt=()=>{if(!tt)return;const r=tt.getContext("2d");if(!r)return;const l=window.devicePixelRatio||1,d=tt.width/l,v=tt.height/l;if(d<=0||v<=0)return;r.save(),r.scale(l,l),r.clearRect(0,0,d,v);const E=T(),F=E.waveform,se=F.length,de=E.duration>0?y/E.duration:0,Q=ae.getEnergy(),fe=10,me=d-fe*2,Te=me/se,Ce=Math.max(2,Te*.62),Ee=v*.5,ue=v*.42;r.fillStyle="rgba(255, 255, 255, 0.05)",r.fillRect(fe,Ee-.5,me,1);for(let J=0;J<se;J++){const we=J/se,Me=fe+J*Te,He=h&&Math.abs(we-de)<.045?1+Q*.35:1,xt=F[J]??.3,Ls=Math.min(ue,xt*ue*He),wn=we<=de,_n=K!==null&&we<=K;wn?r.fillStyle="#F5C518":_n?r.fillStyle="rgba(245, 197, 24, 0.42)":r.fillStyle="#323747";const As=Ee-Ls,Ms=Math.max(3,Ls*2);r.beginPath(),typeof r.roundRect=="function"?r.roundRect(Me,As,Ce,Ms,2):r.rect(Me,As,Ce,Ms),r.fill()}const pe=fe+de*me;r.fillStyle="#FFF7D6",r.fillRect(pe-1,4,2,v-8),r.beginPath(),r.arc(pe,Ee,5,0,Math.PI*2),r.fillStyle="#F5C518",r.fill(),r.lineWidth=2,r.strokeStyle="#0D0E12",r.stroke(),r.restore()},La=()=>{if(!ne||!tt)return;const r=ne.getBoundingClientRect();if(r.width<=0||r.height<=0)return;const l=window.devicePixelRatio||1;tt.width=Math.round(r.width*l),tt.height=Math.round(r.height*l),yt()},bn=r=>{if(!Dt)return;const l=Dt.getContext("2d");if(!l)return;const d=Dt.width,v=Dt.height,E=d/2,F=v/2;l.clearRect(0,0,d,v);const se=48,de=104,Q=ae.getSpectrum(),fe=r*.002;for(let me=0;me<se;me++){const Te=me/se*Math.PI*2-Math.PI/2;let Ce=.08+Math.sin(fe+me*.45)*.04;Q&&h&&(Ce=.1+(Q[me%32]??0)/255*.78);const Ee=6+Ce*20,ue=E+Math.cos(Te)*de,pe=F+Math.sin(Te)*de,J=E+Math.cos(Te)*(de+Ee),we=F+Math.sin(Te)*(de+Ee);l.strokeStyle=h?`rgba(245, 197, 24, ${.28+Ce*.68})`:"rgba(245, 197, 24, 0.18)",l.lineWidth=2.4,l.lineCap="round",l.beginPath(),l.moveTo(ue,pe),l.lineTo(J,we),l.stroke()}},gs=r=>{var Ee;if(!Vt)return;const l=Vt.getContext("2d");if(!l)return;const d=Vt.width,v=Vt.height,E=T(),F=Ca(E.cover),se=ae.getEnergy(),de=ae.getSpectrum(),Q=r*.001;if(l.clearRect(0,0,d,v),l.fillStyle="#08090C",l.fillRect(0,0,d,v),F.complete&&F.naturalWidth>0){const ue=O?1.08+Math.sin(Q*.45)*.05+se*.06:1.02,pe=O?Math.cos(Q*.35)*24:0,J=O?Math.sin(Q*.28)*16:0,we=F.naturalWidth/F.naturalHeight,Me=d/v;let He=d*ue,xt=v*ue;we>Me?He=xt*we:xt=He/we,l.save(),l.drawImage(F,(d-He)/2+pe,(v-xt)/2+J,He,xt),l.restore()}const fe=l.createRadialGradient(d*.5,v*.45,d*.15,d*.5,v*.5,d*.68);if(fe.addColorStop(0,"rgba(13, 14, 18, 0.14)"),fe.addColorStop(1,"rgba(13, 14, 18, 0.82)"),l.fillStyle=fe,l.fillRect(0,0,d,v),O){const ue=Ja[E.genre]??da,pe=l.createRadialGradient(d*(.3+Math.sin(Q*.6)*.22),v*.35,10,d*.5,v*.5,d*.52);pe.addColorStop(0,`rgba(245, 197, 24, ${.14+se*.32})`),pe.addColorStop(1,"rgba(245, 197, 24, 0)"),l.fillStyle=pe,l.fillRect(0,0,d,v);for(let J=0;J<16;J++){const we=(J*89+Q*(16+J%5*6))%(d+40)-20,Me=v-(J*53+Q*(22+J%4*8))%(v+40),He=2+J%4*1.4+se*3;l.beginPath(),l.arc(we,Me,He,0,Math.PI*2),l.fillStyle=J%3===0?ue.accent:"rgba(245, 197, 24, 0.42)",l.globalAlpha=.28+J%3*.12,l.fill()}l.globalAlpha=1}const me=42,Ce=(d-80)/me;for(let ue=0;ue<me;ue++){let pe=.14+Math.abs(Math.sin(Q*2.5+ue*.35))*.12;de&&h&&(pe=.12+(de[ue%32]??0)/255*.85);const J=6+pe*44;l.fillStyle="rgba(245, 197, 24, 0.72)",l.fillRect(40+ue*Ce,v-22-J,Math.max(4,Ce*.58),J)}if(te){const ue=Ea(E,y),pe=((Ee=E.lyrics[ue])==null?void 0:Ee.text)??E.title;l.save(),l.font='700 28px "Space Grotesk", "Inter", sans-serif',l.textAlign="center",l.textBaseline="middle";const J=Math.min(d-80,l.measureText(pe).width+44),we=(d-J)/2,Me=v-134;l.fillStyle="rgba(13, 14, 18, 0.76)",l.beginPath(),typeof l.roundRect=="function"?l.roundRect(we,Me,J,54,12):l.rect(we,Me,J,54),l.fill(),l.strokeStyle="rgba(245, 197, 24, 0.45)",l.lineWidth=1.5,l.stroke(),l.fillStyle="#F4F5F7",l.fillText(pe,d/2,Me+28,d-110),l.restore()}},bs=()=>{const r=T(),{prev:l,next:d}=Y();$t&&($t.textContent=r.title),Lt&&(Lt.textContent=r.genre),et&&(et.textContent=`${r.bpm} BPM`),At&&(At.textContent=r.key),lt&&(lt.textContent=r.voice),ds&&(ds.textContent=Ie(r.duration)),Z&&(Z.src=r.cover,Z.alt=`Обложка трека ${r.title}`),Ut&&(Ut.src=l.cover),as&&(as.textContent=l.title),ss&&(ss.src=d.cover),ns&&(ns.textContent=d.title),Ca(r.cover),Yt(),qe(),ke(),yt()},ys=()=>{h=!1,ae.stop(),$a(),Ze()},Aa=()=>{const r=T(),l=H(r);(y<l.start||y>=l.end-.15)&&(y=l.start),h=!0,ae.start(r),$a(),Ze()},Qt=()=>{h?ys():Aa()},it=(r,l)=>{if(!o.some(v=>v.id===r))return;c=r,p=null;const d=T();y=H(d).start,bs(),Ze(),(l||h)&&Aa()},Ae=r=>{const l=T();y=Math.min(l.duration,Math.max(0,r)),h&&(ae.stepIndex=Math.floor(y*(l.bpm/60)*4)%32),ke(),yt()},Jt=r=>{g=r,a.querySelectorAll("[data-stage-mode]").forEach(l=>{const d=l.dataset.stageMode===r;l.classList.toggle("is-active",d),l.setAttribute("aria-selected",String(d))}),ct==null||ct.classList.toggle("is-visible",r==="cover"),dt==null||dt.classList.toggle("is-visible",r==="video"),ut==null||ut.classList.toggle("is-visible",r==="lyrics"),r==="video"&&gs(performance.now())},Ma=r=>{Pe==null||Pe.setAttribute("data-mobile-tab",r),a.querySelectorAll("[data-mobile-switch]").forEach(l=>{l.classList.toggle("is-active",l.dataset.mobileSwitch===r)}),r==="stage"&&requestAnimationFrame(()=>{La(),ke()})},ze=(r,l)=>{r==="format"?$.format=l==="9:16"?"9:16":"16:9":$[r]=l;const d={genre:"#genreChips [data-genre]",mood:"#moodChips [data-mood]",voice:"#voiceToggle [data-voice]",format:"#videoFormatToggle [data-format]"},v={genre:"genre",mood:"mood",voice:"voice",format:"format"};a.querySelectorAll(d[r]).forEach(E=>{E.classList.toggle("is-selected",E.dataset[v[r]]===l)})},yn=r=>{M=r,a.querySelectorAll("[data-gen-mode]").forEach(l=>{const d=l.dataset.genMode===r;l.classList.toggle("is-selected",d),l.setAttribute("aria-selected",String(d))}),bt()},xn=async()=>{var d;if(ie)return;if(!N.user){e.onOpenAuth("login");return}const r=(ge==null?void 0:ge.value.trim())??"",l=Ci.safeParse({mode:M,prompt:r,params:{genre:$.genre,mood:$.mood,voice:$.voice,format:$.format}});if(!l.success){q(((d=l.error.issues[0])==null?void 0:d.message)??"Введите текст или описание идеи"),ge==null||ge.focus();return}ie=!0,nt&&(nt.disabled=!0),vt==null||vt.classList.add("is-active"),Kt&&(Kt.textContent="Отправка заказа в студию..."),Xt&&(Xt.textContent="40%"),gt&&(gt.style.width="40%");try{const v=await oe.createOrder(l.data);Kt&&(Kt.textContent="Готово! Добавляем в студию..."),Xt&&(Xt.textContent="100%"),gt&&(gt.style.width="100%"),aa(v.user);const E=Ys(v.order,o.length+1);i(E),o.unshift(E),m="all",a.querySelectorAll("[data-lib-filter]").forEach(F=>{const se=F.dataset.libFilter==="all";F.classList.toggle("is-active",se),F.setAttribute("aria-selected",String(se))}),it(E.id,v.order.mode!=="poem"),v.order.mode==="poem"?Jt("lyrics"):v.order.mode==="clip"?Jt("video"):Jt("cover"),Ma("stage"),q(`Заказ «${E.title}» создан!`)}catch(v){v instanceof _e?v.status===401?e.onOpenAuth("login"):v.status===402&&v.insufficientBalance?e.onOpenTopup(v.insufficientBalance):q(v.message):q("Не удалось создать заказ. Попробуйте снова.")}finally{ie=!1,nt&&(nt.disabled=!1),vt==null||vt.classList.remove("is-active"),gt&&(gt.style.width="0%")}};N.user&&oe.getOrders().then(r=>{if(r.orders.length>0){const l=new Set(o.map(v=>v.id)),d=r.orders.map((v,E)=>{const F=Ys(v,E+10);return i(F),F}).filter(v=>!l.has(v.id));d.length>0&&(o.unshift(...d),Ze())}}).catch(()=>{}),be==null||be.addEventListener("click",r=>{const l=r.target,d=l.closest("[data-fav-id]");if(d){r.stopPropagation();const E=d.dataset.favId,F=o.find(se=>se.id===E);F&&(F.fav=!F.fav,Ze(),q(F.fav?`«${F.title}» добавлен в избранное`:`«${F.title}» убран из избранного`));return}const v=l.closest("[data-track-id]");if(v&&v.dataset.trackId){const E=v.dataset.trackId;E===c?Qt():it(E,!0),Ma("stage")}}),be==null||be.addEventListener("keydown",r=>{if(r.key==="Enter"||r.key===" "){const d=r.target.closest("[data-track-id]");d&&d.dataset.trackId&&(r.preventDefault(),it(d.dataset.trackId,!0))}}),a.querySelectorAll("[data-lib-filter]").forEach(r=>{r.addEventListener("click",()=>{const l=r.dataset.libFilter;(l==="all"||l==="video"||l==="fav")&&(m=l),a.querySelectorAll("[data-lib-filter]").forEach(d=>{const v=d===r;d.classList.toggle("is-active",v),d.setAttribute("aria-selected",String(v))}),Ze()})}),a.querySelectorAll("[data-stage-mode]").forEach(r=>{r.addEventListener("click",()=>{const l=r.dataset.stageMode;(l==="cover"||l==="video"||l==="lyrics")&&Jt(l)})}),Re==null||Re.addEventListener("click",()=>{const{prev:r}=Y();it(r.id,h)}),ua==null||ua.addEventListener("click",()=>{const{next:r}=Y();it(r.id,h)}),ee==null||ee.addEventListener("click",Qt),De==null||De.addEventListener("click",r=>{const d=r.target.closest("[data-lyric-time]");d&&(Ae(Number(d.dataset.lyricTime)),h||Aa())}),ma==null||ma.addEventListener("click",Qt),pa==null||pa.addEventListener("click",()=>{const{prev:r}=Y();it(r.id,h)}),fa==null||fa.addEventListener("click",()=>{const{next:r}=Y();it(r.id,h)}),ha==null||ha.addEventListener("click",()=>Ae(y-10)),va==null||va.addEventListener("click",()=>Ae(y+10)),Zt==null||Zt.addEventListener("click",()=>{x=!x,Zt.classList.toggle("is-active",x),q(x?"Повтор трека включён":"Повтор трека выключен")}),st==null||st.addEventListener("click",()=>{R=!R,st.classList.toggle("is-active",R),ae.applyVolume()}),zt==null||zt.addEventListener("input",()=>{P=Number(zt.value)/100,P>0&&R&&(R=!1,st==null||st.classList.remove("is-active")),ae.applyVolume()});const xs=r=>{if(!ne)return 0;const l=ne.getBoundingClientRect();return l.width<=0?0:Math.min(1,Math.max(0,(r-l.left)/l.width))};ne==null||ne.addEventListener("pointerdown",r=>{X=!0,ne.setPointerCapture(r.pointerId);const l=xs(r.clientX);Ae(l*T().duration)}),ne==null||ne.addEventListener("pointermove",r=>{const l=xs(r.clientX);K=l;const d=ne.getBoundingClientRect(),v=Math.min(d.width-28,Math.max(28,l*d.width));at&&(at.style.left=`${v}px`,at.textContent=Ie(l*T().duration),at.classList.add("is-visible")),X?Ae(l*T().duration):yt()}),ne==null||ne.addEventListener("pointerup",()=>{X=!1}),ne==null||ne.addEventListener("pointerleave",()=>{X=!1,K=null,at==null||at.classList.remove("is-visible"),yt()}),ne==null||ne.addEventListener("keydown",r=>{r.key==="ArrowLeft"?(r.preventDefault(),Ae(y-5)):r.key==="ArrowRight"?(r.preventDefault(),Ae(y+5)):r.key===" "&&(r.preventDefault(),Qt())});const ks=r=>{if(!Oe)return 0;const l=Oe.getBoundingClientRect();return l.width<=0?0:Math.min(1,Math.max(0,(r-l.left)/l.width))};let ws=0,Pa=!1;xe==null||xe.addEventListener("pointerdown",r=>{const l=r.target;if(l.closest(".lane-toggle")||l.closest(".lane-meta"))return;w=!0,ws=r.clientX,Pa=!1,xe.setPointerCapture(r.pointerId);const d=ks(r.clientX);Ae(d*T().duration)}),xe==null||xe.addEventListener("pointermove",r=>{if(!w)return;Math.abs(r.clientX-ws)>3&&(Pa=!0);const l=ks(r.clientX);Ae(l*T().duration)});const kn=r=>{if(w&&(w=!1,!Pa)){const d=r.target.closest(".tl-clip[data-lane][data-clip-index]");if(d){const v=d.dataset.lane,E=Number(d.dataset.clipIndex);(v==="video"||v==="lyrics")&&Number.isInteger(E)&&E>=0&&(p={lane:v,index:E},qe(),ke())}}};xe==null||xe.addEventListener("pointerup",kn),xe==null||xe.addEventListener("pointercancel",()=>{w=!1}),ba==null||ba.addEventListener("click",()=>{const r=T(),l=A(r);let d=(p==null?void 0:p.lane)==="video"?p.index:l.findIndex(Te=>y>=Te.start&&y<=Te.end);(d<0||d>=r.scenes.length)&&(d=0);const v=r.scenes[d],E=l[d];if(!v||!E)return;const F=Math.max(1,E.end-E.start);let se=.5;y>E.start+1&&y<E.end-1&&(se=Math.min(.85,Math.max(.15,(y-E.start)/F)));const de=Math.max(2,v.weight),Q=Math.max(1,Math.round(de*se)),fe=Math.max(1,de-Q),me=v.label.replace(/\s*\(\d+\)$/,"");r.scenes.splice(d,1,{label:`${me} (1)`,weight:Q},{label:`${me} (2)`,weight:fe}),p={lane:"video",index:d+1},U(),qe(),ke(),q("Сцена разрезана на два фрагмента")}),ya==null||ya.addEventListener("click",()=>{const r=T(),l=H(r),d=Math.max(0,Math.min(l.end-2,Math.round(y*10)/10));r.trimStart=d,r.trimEnd=l.end,y<d&&Ae(d),U(),qe(),ke(),q(`Начало диапазона (In): ${Ie(d)}`)}),xa==null||xa.addEventListener("click",()=>{const r=T(),l=H(r),d=Math.min(r.duration,Math.max(l.start+2,Math.round(y*10)/10));r.trimStart=l.start,r.trimEnd=d,y>d&&Ae(d),U(),qe(),ke(),q(`Конец диапазона (Out): ${Ie(d)}`)});const _s=r=>{if(!p||p.lane!=="video")return;const l=T(),d=p.index,v=d+r;if(v<0||v>=l.scenes.length)return;const E=l.scenes[d],F=l.scenes[v];!E||!F||(l.scenes[d]=F,l.scenes[v]=E,p={lane:"video",index:v},U(),qe(),ke())};Mt==null||Mt.addEventListener("click",()=>_s(-1)),Pt==null||Pt.addEventListener("click",()=>_s(1)),Rt==null||Rt.addEventListener("click",()=>{if(!p)return;const r=T();if(p.lane==="video"){if(r.scenes.length<=1){q("Нельзя удалить последнюю сцену");return}r.scenes.splice(p.index,1)}else{if(r.lyrics.length<=1){q("Нельзя удалить последний титр");return}r.lyrics.splice(p.index,1),Yt()}p=null,U(),qe(),ke(),q("Сегмент удалён")}),ka==null||ka.addEventListener("click",()=>{const r=T(),l=t.get(r.id);l&&(r.scenes=s(l.scenes),r.lyrics=n(l.lyrics)),r.trimStart=0,r.trimEnd=r.duration,p=null;const d=Ia();delete d[r.id],Xs(d),Yt(),qe(),ke(),q("Монтаж трека сброшен к исходному")});const Ts=()=>{if(!p||!Ve)return;const r=Ve.value.trim();if(!r){q("Введите текст");return}const l=T();if(p.lane==="video"){const d=l.scenes[p.index];d&&(d.label=r)}else{const d=l.lyrics[p.index];d&&(d.text=r),Yt()}U(),qe(),ke(),q("Изменения применены")};_a==null||_a.addEventListener("click",Ts),Ve==null||Ve.addEventListener("keydown",r=>{r.key==="Enter"&&(r.preventDefault(),Ts())}),Ta==null||Ta.addEventListener("click",()=>{p=null,qe()}),Ht==null||Ht.addEventListener("click",()=>{O=!O,Ht.classList.toggle("is-muted",!O),Oe==null||Oe.classList.toggle("is-dimmed",!O),q(O?"Визуальные эффекты клипа включены":"Визуальные эффекты клипа скрыты")}),Wt==null||Wt.addEventListener("click",()=>{G=!G,Wt.classList.toggle("is-muted",!G),ft==null||ft.classList.toggle("is-dimmed",!G),ae.applyVolume(),q(G?"Аудиодорожка включена":"Аудиодорожка отключена (Mute)")}),Gt==null||Gt.addEventListener("click",()=>{te=!te,Gt.classList.toggle("is-muted",!te),ht==null||ht.classList.toggle("is-dimmed",!te),ke(),q(te?"Субтитры на клипе включены":"Субтитры на клипе скрыты")}),a.querySelectorAll("[data-gen-mode]").forEach(r=>{r.addEventListener("click",()=>{const l=r.dataset.genMode;(l==="poem"||l==="song"||l==="clip")&&yn(l)})}),a.querySelectorAll("[data-preset]").forEach(r=>{r.addEventListener("click",()=>{const l=r.dataset.preset,d=l?qi[l]:void 0;d&&(ge&&(ge.value=d.prompt),ze("genre",d.genre),ze("mood",d.mood),ze("voice",d.voice),ze("format",d.format),bt(),q(`Шаблон «${d.genre} · ${d.voice}» загружен в редактор`))})}),Sa==null||Sa.addEventListener("click",()=>{ge&&(ge.value=ca[$.genre]??ca.Поп??"",bt(),q(`Сгенерирован черновик текста в жанре «${$.genre}»`))}),ge==null||ge.addEventListener("input",()=>{bt()}),a.querySelectorAll("#genreChips [data-genre]").forEach(r=>{r.addEventListener("click",()=>{r.dataset.genre&&ze("genre",r.dataset.genre)})}),a.querySelectorAll("#moodChips [data-mood]").forEach(r=>{r.addEventListener("click",()=>{r.dataset.mood&&ze("mood",r.dataset.mood)})}),a.querySelectorAll("#voiceToggle [data-voice]").forEach(r=>{r.addEventListener("click",()=>{r.dataset.voice&&ze("voice",r.dataset.voice)})}),a.querySelectorAll("#videoFormatToggle [data-format]").forEach(r=>{r.addEventListener("click",()=>{r.dataset.format&&ze("format",r.dataset.format)})}),nt==null||nt.addEventListener("click",()=>{xn()}),a.querySelectorAll("[data-mobile-switch]").forEach(r=>{r.addEventListener("click",()=>{r.dataset.mobileSwitch&&Ma(r.dataset.mobileSwitch)})});const Ss=()=>{La(),ke()};window.addEventListener("resize",Ss);let Cs=performance.now();const Es=r=>{const l=Math.min(.1,(r-Cs)/1e3);if(Cs=r,h){const d=T(),v=H(d);y+=l,y>=v.end&&(x?(y=v.start,ae.syncTime(y,d.bpm)):(y=v.end,ys())),ke(),yt()}g==="cover"?bn(r):g==="video"&&gs(r),W=requestAnimationFrame(Es)};return Ze(),bs(),$a(),bt(),La(),W=requestAnimationFrame(Es),{setSearchQuery:r=>{u=r,Ze()},refreshConfig:()=>{bt();const r=k("#studioOperatorLink"),l=je(N.publicConfig.operatorTelegramUrl);r&&l&&(r.href=l)},destroy:()=>{cancelAnimationFrame(W),window.removeEventListener("resize",Ss),ae.destroy()}}}const Bi={pending:"В очереди",processing:"В работе",ready:"Готово",failed:"Ошибка"},Ni={topup:"Пополнение",charge:"Списание",refund:"Возврат",admin_adjust:"Корректировка"};function ji(a,e){let t="orders",s=[],n=[],i=!0,o="",c=null,m=!1;const u=()=>{var te,ie,K,X;if(m)return;const{user:x,authReady:P}=N;if(!P){a.innerHTML='<main class="page-main"><div class="card"><div class="empty-state">Загрузка профиля...</div></div></main>';return}if(!x){a.innerHTML=`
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
      `,(te=a.querySelector("#accLoginBtn"))==null||te.addEventListener("click",()=>e.onOpenAuth("login")),(ie=a.querySelector("#accRegBtn"))==null||ie.addEventListener("click",()=>e.onOpenAuth("register"));return}a.innerHTML=`
      <main class="page-main">
        <div class="page-header">
          <div>
            <h1 class="page-title">Личный кабинет</h1>
            <p class="page-subtitle">Профиль, баланс, история заказов и финансовых операций</p>
          </div>
          <a href="/studio" data-link class="btn btn-ghost">Вернуться в студию</a>
        </div>

        <div class="stitch-account-top">
          <section class="stitch-profile-block" aria-label="Профиль">
            <div class="stitch-mono-label">ПРОФИЛЬ</div>
            <div class="stitch-profile-name">${f(x.displayName)}</div>
            <div class="stitch-profile-email">${f(x.email)}</div>
            <div class="stitch-profile-meta">
              <span>РЕГИСТРАЦИЯ: ${f(qt(x.createdAt))}</span>
              <span class="stitch-status-active"><i aria-hidden="true"></i> АКТИВЕН</span>
            </div>
          </section>

          <section class="stitch-balance-island" aria-label="Баланс">
            <div class="stitch-balance-head">
              <span>ТЕКУЩИЙ БАЛАНС</span>
              <span>RUB</span>
            </div>
            <div class="stitch-balance-value">${f(he(x.balanceRub))}</div>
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

        ${o?`<div class="form-error">${f(o)}</div>`:""}

        <section class="card">
          ${i?'<div class="empty-state">Загрузка данных...</div>':t==="orders"?g():h()}
        </section>

        <section class="card" style="margin-top: 20px;">
          <h2 class="card-title">Безопасность</h2>
          <form id="accountPasswordForm" class="form-stack" style="max-width: 440px;">
            <div class="form-field">
              <label class="form-label" for="accCurrentPassword">Текущий пароль</label>
              <input id="accCurrentPassword" name="currentPassword" type="password" class="form-input" autocomplete="current-password" required />
            </div>
            <div class="form-field">
              <label class="form-label" for="accNewPassword">Новый пароль (минимум 8 символов)</label>
              <input id="accNewPassword" name="newPassword" type="password" minlength="8" class="form-input" autocomplete="new-password" required />
            </div>
            <div class="form-field">
              <label class="form-label" for="accConfirmPassword">Подтвердите новый пароль</label>
              <input id="accConfirmPassword" name="confirmPassword" type="password" minlength="8" class="form-input" autocomplete="new-password" required />
            </div>
            <div id="accPasswordStatus" class="form-error" style="display: none;" role="alert"></div>
            <div>
              <button id="accPasswordSubmitBtn" type="submit" class="btn btn-gold">Обновить пароль</button>
            </div>
          </form>
        </section>
      </main>
    `;const R=a.querySelector("#accountPasswordForm"),O=a.querySelector("#accPasswordStatus"),G=a.querySelector("#accPasswordSubmitBtn");R==null||R.addEventListener("submit",async w=>{if(w.preventDefault(),!O)return;O.style.display="none",O.style.color="",O.textContent="";const p=new FormData(R),W=String(p.get("currentPassword")??""),M=String(p.get("newPassword")??""),$=String(p.get("confirmPassword")??"");if(M.length<8){O.textContent="Новый пароль должен содержать минимум 8 символов",O.style.display="block";return}if(M!==$){O.textContent="Новый пароль и подтверждение не совпадают",O.style.display="block";return}G&&(G.disabled=!0);try{await oe.changePassword({currentPassword:W,newPassword:M}),R.reset(),O.textContent="Пароль успешно обновлён",O.style.color="var(--success)",O.style.display="block",q("Пароль обновлён")}catch(T){O.textContent=T instanceof _e?T.message:"Не удалось обновить пароль",O.style.display="block"}finally{G&&(G.disabled=!1)}}),(K=a.querySelector("#accTopupBtn"))==null||K.addEventListener("click",()=>e.onOpenTopup()),(X=a.querySelector("#accTopupArrowBtn"))==null||X.addEventListener("click",()=>e.onOpenTopup()),a.querySelectorAll("[data-acc-tab]").forEach(w=>{w.addEventListener("click",()=>{const p=w.dataset.accTab;(p==="orders"||p==="transactions")&&(t=p,u())})}),a.querySelectorAll("[data-toggle-order]").forEach(w=>{w.addEventListener("click",()=>{const p=w.dataset.toggleOrder??null;c=c===p?null:p,u()})})},g=()=>s.length===0?'<div class="empty-state">У вас пока нет заказов. Перейдите в <a href="/studio" data-link style="color: var(--gold);">Студию</a>, чтобы создать первый проект.</div>':`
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
            ${s.map(x=>{const P=c===x.id,R=je(x.resultUrl),O=!!(x.resultText||R);return`
                  <tr>
                    <td style="white-space: nowrap; color: var(--text-secondary);">${f(qt(x.createdAt))}</td>
                    <td><span class="studio-tag is-accent">${f(sa(x.mode))}</span></td>
                    <td>
                      <div style="font-weight: 600;">${f(x.title)}</div>
                      <div style="font-size: 12px; color: var(--text-muted); margin-top: 2px;">${f(x.prompt.slice(0,120))}${x.prompt.length>120?"…":""}</div>
                    </td>
                    <td style="font-family: var(--font-mono); white-space: nowrap;">${f(he(x.costRub))}</td>
                    <td><span class="status-badge status-${f(x.status)}">${f(Bi[x.status])}</span></td>
                    <td>
                      ${O?`<button type="button" class="btn btn-subtle" data-toggle-order="${f(x.id)}">${P?"Скрыть":"Открыть"}</button>`:'<span style="color: var(--text-muted); font-size: 12px;">Ожидается</span>'}
                    </td>
                  </tr>
                  ${P&&O?`
                    <tr>
                      <td colspan="6" style="background: var(--bg-elevated);">
                        ${x.resultText?`<pre style="margin: 0 0 10px; white-space: pre-wrap; font-family: inherit; font-size: 13px; color: var(--text-primary);">${f(x.resultText)}</pre>`:""}
                        ${R?`<a href="${f(R)}" target="_blank" rel="noopener noreferrer" class="btn btn-gold" style="text-decoration: none;">Открыть готовый файл</a>`:""}
                      </td>
                    </tr>
                  `:""}
                `}).join("")}
          </tbody>
        </table>
      </div>
    `,h=()=>n.length===0?'<div class="empty-state">Операций по балансу пока нет.</div>':`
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
            ${n.map(x=>{const P=x.amountKopeks>0?"+":"",R=x.amountKopeks>=0?"var(--success)":"#FCA5A5";return`
                  <tr>
                    <td style="white-space: nowrap; color: var(--text-secondary);">${f(qt(x.createdAt))}</td>
                    <td>${f(Ni[x.type])}</td>
                    <td style="font-family: var(--font-mono); color: ${R}; white-space: nowrap;">${P}${f(he(x.amountRub))}</td>
                    <td style="font-family: var(--font-mono); white-space: nowrap;">${f(he(x.balanceAfterRub))}</td>
                    <td style="color: var(--text-secondary);">${f(x.comment)}</td>
                  </tr>
                `}).join("")}
          </tbody>
        </table>
      </div>
    `;return(async()=>{if(!N.user){i=!1,u();return}i=!0,o="",u();try{const[x,P]=await Promise.all([oe.getOrders(),oe.getWalletTransactions()]);if(m)return;s=x.orders,n=P.transactions}catch(x){if(m)return;o=x instanceof _e?x.message:"Не удалось загрузить данные кабинета"}finally{m||(i=!1,u())}})(),()=>{m=!0}}const Fi=[{value:"pending",label:"В очереди"},{value:"processing",label:"В работе"},{value:"ready",label:"Готово"},{value:"failed",label:"Ошибка"}];function Ui(a,e){let t="settings",s=!1,n={usersCount:0,ordersCount:0,totalBalanceKopeks:0},i=[],o="",c=null,m=[],u=null,g=[],h=null,y="Напиши яркую песню про ночной город и огни проспекта",x="song";const P=()=>{var w;a.innerHTML=`
      <main class="page-main">
        <div class="card" style="max-width: 520px; margin: 24px auto; text-align: center;">
          <h1 class="page-title" style="font-size: 22px;">Доступ запрещён</h1>
          <p class="page-subtitle">Эта страница доступна только администраторам сервиса.</p>
          <div>
            <button id="adminBackHomeBtn" type="button" class="btn btn-gold">На главную</button>
          </div>
        </div>
      </main>
    `,(w=a.querySelector("#adminBackHomeBtn"))==null||w.addEventListener("click",()=>{e("/")})},R=()=>{if(s)return;if(!N.authReady){a.innerHTML='<main class="page-main"><div class="card"><div class="empty-state">Проверка прав доступа...</div></div></main>';return}if(!N.user||N.user.role!=="admin"){P();return}a.innerHTML=`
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
            <strong>${f(he(n.totalBalanceKopeks/100))}</strong>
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
    `,a.querySelectorAll("[data-admin-tab]").forEach(p=>{p.addEventListener("click",()=>{const W=p.dataset.adminTab;W&&(t=W,X())})});const w=a.querySelector("#adminTabContent");w&&(t==="settings"?O(w):t==="calculator"?G(w):t==="users"?te(w):t==="orders"?ie(w):K(w))},O=w=>{var W;const p=N.publicConfig;w.innerHTML=`
      <h2 class="card-title">Настройки сайта</h2>
      <form id="adminSettingsForm" class="form-stack">
        <div class="grid-2">
          <div class="form-field">
            <label class="form-label" for="setBrandName">Название бренда (brandName)</label>
            <input id="setBrandName" name="brandName" class="form-input" value="${f(p.brandName)}" required />
          </div>
          <div class="form-field">
            <label class="form-label" for="setLegalEntity">Юр. лицо / владелец (legalEntity)</label>
            <input id="setLegalEntity" name="legalEntity" class="form-input" value="${f(p.legalEntity)}" required />
          </div>
        </div>
        <div class="grid-2">
          <div class="form-field">
            <label class="form-label" for="setContactEmail">Контактный Email</label>
            <input id="setContactEmail" name="contactEmail" type="email" class="form-input" value="${f(p.contactEmail)}" required />
          </div>
          <div class="form-field">
            <label class="form-label" for="setOperatorUrl">Telegram оператора (URL)</label>
            <input id="setOperatorUrl" name="operatorTelegramUrl" class="form-input" value="${f(p.operatorTelegramUrl)}" required />
          </div>
        </div>
        <div class="form-field">
          <label class="form-label" for="setPaymentUrl">Ссылка на оплату (paymentUrl)</label>
          <input id="setPaymentUrl" name="paymentUrl" class="form-input" value="${f(p.paymentUrl)}" required />
        </div>
        <div class="form-field">
          <label class="form-label" for="setPaymentHint">Подсказка по оплате (paymentHint)</label>
          <textarea id="setPaymentHint" name="paymentHint" class="form-textarea" required>${f(p.paymentHint)}</textarea>
        </div>
        <div>
          <button type="submit" class="btn btn-gold">Сохранить настройки</button>
        </div>
      </form>
    `,(W=w.querySelector("#adminSettingsForm"))==null||W.addEventListener("submit",async M=>{var H;M.preventDefault();const $=new FormData(M.currentTarget),T=Ei.safeParse({brandName:String($.get("brandName")??""),legalEntity:String($.get("legalEntity")??""),contactEmail:String($.get("contactEmail")??""),operatorTelegramUrl:String($.get("operatorTelegramUrl")??""),paymentUrl:String($.get("paymentUrl")??""),paymentHint:String($.get("paymentHint")??"")});if(!T.success){q(((H=T.error.issues[0])==null?void 0:H.message)??"Проверьте поля");return}try{const A=await oe.updateAdminSettings(T.data);qs(A.config),q("Настройки сайта сохранены")}catch(A){q(A instanceof _e?A.message:"Ошибка сохранения")}})},G=w=>{const p=N.publicConfig.calculator,W=p.pricingMode??"per_word";w.innerHTML=`
      <h2 class="card-title">Настройки калькулятора</h2>
      <div class="grid-2">
        <form id="adminCalcForm" class="form-stack">
          <div class="form-field">
            <label class="form-label" for="calcPricingMode">Режим расчёта</label>
            <select id="calcPricingMode" name="pricingMode" class="form-select">
              <option value="per_word" ${W==="per_word"?"selected":""}>По словам (X × Кг)</option>
              <option value="fixed" ${W==="fixed"?"selected":""}>Фиксированная цена</option>
            </select>
          </div>
          <div class="grid-2">
            <div class="form-field">
              <label class="form-label" for="calcWordPrice">Цена слова (wordPrice)</label>
              <input id="calcWordPrice" name="wordPrice" type="number" step="0.01" min="0" class="form-input" value="${p.wordPrice}" required />
            </div>
            <div class="form-field">
              <label class="form-label" for="calcMinWords">Мин. слов (minWords)</label>
              <input id="calcMinWords" name="minWords" type="number" step="1" min="0" class="form-input" value="${p.minWords}" required />
            </div>
          </div>
          <div class="grid-2">
            <div class="form-field">
              <label class="form-label" for="calcMinOrderRub">Минимальная сумма заказа, ₽</label>
              <input id="calcMinOrderRub" name="minOrderRub" type="number" step="1" min="0" class="form-input" value="${p.minOrderRub}" required />
            </div>
            <div class="form-field">
              <label class="form-label" for="calcMaxOrderRub">Макс. стоимость заказа, ₽ (0 = без лимита)</label>
              <input id="calcMaxOrderRub" name="maxOrderRub" type="number" step="1" min="0" class="form-input" value="${p.maxOrderRub??0}" required />
            </div>
          </div>
          <div class="grid-3">
            <div class="form-field">
              <label class="form-label" for="calcPoem">Кг / Фикс · Стих</label>
              <input id="calcPoem" name="coefPoem" type="number" step="0.1" min="0" class="form-input" value="${p.coefPoem}" required />
            </div>
            <div class="form-field">
              <label class="form-label" for="calcSong">Кг / Фикс · Песня</label>
              <input id="calcSong" name="coefSong" type="number" step="0.1" min="0" class="form-input" value="${p.coefSong}" required />
            </div>
            <div class="form-field">
              <label class="form-label" for="calcClip">Кг / Фикс · Клип</label>
              <input id="calcClip" name="coefClip" type="number" step="0.1" min="0" class="form-input" value="${p.coefClip}" required />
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
            <textarea id="calcPreviewPrompt" class="form-textarea">${f(y)}</textarea>
          </div>
          <div id="adminCalcPreviewOutput" class="calc-box stitch-admin-calc-out"></div>
        </div>
      </div>
    `;const M=w.querySelector("#adminCalcForm"),$=w.querySelector("#calcPreviewMode"),T=w.querySelector("#calcPreviewPrompt"),H=w.querySelector("#adminCalcPreviewOutput"),A=()=>{if(!M||!H)return;const U=new FormData(M),ae={pricingMode:String(U.get("pricingMode")??"per_word")==="fixed"?"fixed":"per_word",wordPrice:Number(U.get("wordPrice")??0)||0,minWords:Math.max(0,Math.floor(Number(U.get("minWords")??0)||0)),minOrderRub:Number(U.get("minOrderRub")??0)||0,maxOrderRub:Math.max(0,Number(U.get("maxOrderRub")??0)||0),coefPoem:Number(U.get("coefPoem")??0)||0,coefSong:Number(U.get("coefSong")??0)||0,coefClip:Number(U.get("coefClip")??0)||0,updatedAt:p.updatedAt};x=($==null?void 0:$.value)||"song",y=(T==null?void 0:T.value)??"";const le=Xa(y,x,ae);H.innerHTML=`
        <div class="calc-head">
          <span class="calc-title">${f(sa(x))}</span>
          <span class="calc-formula-badge">${f(le.formulaText)}</span>
        </div>
        <div class="calc-total-row">
          <span>Итого (${le.effectiveWords} сл.):</span>
          <strong class="calc-total-val">${f(he(le.totalRub))}</strong>
        </div>
      `};M==null||M.addEventListener("input",A),M==null||M.addEventListener("change",A),$==null||$.addEventListener("change",A),T==null||T.addEventListener("input",A),A(),M==null||M.addEventListener("submit",async U=>{var le;U.preventDefault();const Y=new FormData(M),ae=$i.safeParse({pricingMode:String(Y.get("pricingMode")??"per_word"),wordPrice:Number(Y.get("wordPrice")),minWords:Number(Y.get("minWords")),minOrderRub:Number(Y.get("minOrderRub")),maxOrderRub:Number(Y.get("maxOrderRub")??0),coefPoem:Number(Y.get("coefPoem")),coefSong:Number(Y.get("coefSong")),coefClip:Number(Y.get("coefClip"))});if(!ae.success){q(((le=ae.error.issues[0])==null?void 0:le.message)??"Проверьте числа");return}try{await oe.updateAdminCalculator(ae.data),await Fn(),q("Настройки калькулятора обновлены")}catch(k){q(k instanceof _e?k.message:"Ошибка сохранения")}})},te=w=>{var p,W,M;w.innerHTML=`
      <div style="display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap;">
        <h2 class="card-title">Пользователи и балансы</h2>
        <form id="adminUserSearchForm" style="display: flex; gap: 8px;">
          <input id="adminUserSearchInput" class="form-input" style="width: 240px;" placeholder="Поиск по email или имени..." value="${f(o)}" />
          <button type="submit" class="btn btn-ghost" style="height: 38px;">Найти</button>
        </form>
      </div>

      ${c?`
        <form id="adminBalanceForm" class="card" style="background: var(--bg-elevated); padding: 14px;">
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px;">
            <strong>Корректировка баланса: ${f(c.displayName)} (${f(c.email)})</strong>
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
                    <td><strong>${f($.displayName)}</strong></td>
                    <td>${f($.email)}</td>
                    <td><span class="studio-tag ${$.role==="admin"?"is-accent":""}">${f($.role)}</span></td>
                    <td style="font-family: var(--font-mono); color: var(--gold);">${f(he($.balanceRub))}</td>
                    <td style="color: var(--text-secondary); white-space: nowrap;">${f(qt($.createdAt))}</td>
                    <td>
                      <button type="button" class="btn btn-subtle" data-pick-user="${f($.id)}">Изменить баланс</button>
                    </td>
                  </tr>
                `).join("")}
          </tbody>
        </table>
      </div>
    `,(p=w.querySelector("#adminUserSearchForm"))==null||p.addEventListener("submit",async $=>{$.preventDefault();const T=w.querySelector("#adminUserSearchInput");o=(T==null?void 0:T.value.trim())??"",await X()}),w.querySelectorAll("[data-pick-user]").forEach($=>{$.addEventListener("click",()=>{const T=$.dataset.pickUser;c=i.find(H=>H.id===T)??null,R()})}),(W=w.querySelector("#cancelBalanceAdjustBtn"))==null||W.addEventListener("click",()=>{c=null,R()}),(M=w.querySelector("#adminBalanceForm"))==null||M.addEventListener("submit",async $=>{var A;if($.preventDefault(),!c)return;const T=new FormData($.currentTarget),H=Li.safeParse({amountRub:Number(T.get("amountRub")),comment:String(T.get("comment")??"")});if(!H.success){q(((A=H.error.issues[0])==null?void 0:A.message)??"Проверьте сумму и комментарий");return}try{await oe.adjustUserBalance(c.id,H.data),c=null,q("Баланс пользователя обновлён"),await X()}catch(U){q(U instanceof _e?U.message:"Ошибка корректировки")}})},ie=w=>{var T,H;w.innerHTML=`
      <h2 class="card-title">Заказы пользователей (${m.length})</h2>

      ${u?`
        <form id="adminOrderEditForm" class="card" style="background: var(--bg-elevated); padding: 14px;">
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px;">
            <strong>Редактирование заказа: ${f(u.title)}</strong>
            <button id="cancelOrderEditBtn" type="button" class="btn btn-subtle">Отмена</button>
          </div>
          <div class="form-field">
            <label class="form-label" for="ordStatus">Статус</label>
            <select id="ordStatus" name="status" class="form-select">
              ${Fi.map(A=>`<option value="${A.value}" ${(u==null?void 0:u.status)===A.value?"selected":""}>${A.label}</option>`).join("")}
            </select>
          </div>
          <label id="ordRefundOnFailWrap" class="form-checkbox-row">
            <input id="ordRefundOnFail" name="refundOnFail" type="checkbox" />
            <span>Вернуть средства пользователю на баланс при статусе «Ошибка»</span>
          </label>
          <div class="form-field">
            <label class="form-label" for="ordResultText">Текст результата (resultText)</label>
            <textarea id="ordResultText" name="resultText" class="form-textarea">${f(u.resultText??"")}</textarea>
          </div>
          <div class="form-field">
            <label class="form-label" for="ordResultUrl">Ссылка на файл (resultUrl)</label>
            <input id="ordResultUrl" name="resultUrl" class="form-input" value="${f(u.resultUrl??"")}" placeholder="https://..." />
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
            ${m.length===0?'<tr><td colspan="7" class="empty-state">Заказов пока нет</td></tr>':m.map(A=>`
                  <tr>
                    <td style="white-space: nowrap; color: var(--text-secondary);">${f(qt(A.createdAt))}</td>
                    <td>${f(A.userEmail??A.userId)}</td>
                    <td><span class="studio-tag is-accent">${f(sa(A.mode))}</span></td>
                    <td style="max-width: 280px;">
                      <div style="font-weight: 600;">${f(A.title)}</div>
                      <div style="font-size: 12px; color: var(--text-muted);">${f(A.prompt.slice(0,100))}${A.prompt.length>100?"…":""}</div>
                    </td>
                    <td style="font-family: var(--font-mono); white-space: nowrap;">${f(he(A.costRub))}</td>
                    <td><span class="status-badge status-${f(A.status)}">${f(A.status)}</span></td>
                    <td>
                      <button type="button" class="btn btn-subtle" data-edit-order="${f(A.id)}">Изменить</button>
                    </td>
                  </tr>
                `).join("")}
          </tbody>
        </table>
      </div>
    `,w.querySelectorAll("[data-edit-order]").forEach(A=>{A.addEventListener("click",()=>{const U=A.dataset.editOrder;u=m.find(Y=>Y.id===U)??null,R()})}),(T=w.querySelector("#cancelOrderEditBtn"))==null||T.addEventListener("click",()=>{u=null,R()});const p=w.querySelector("#ordStatus"),W=w.querySelector("#ordRefundOnFail"),M=w.querySelector("#ordRefundOnFailWrap"),$=()=>{if(!u||!p||!W)return;const A=p.value==="failed"&&u.status!=="failed"&&u.costKopeks>0;W.disabled=!A,A||(W.checked=!1),M&&(M.style.opacity=A?"1":"0.55")};p==null||p.addEventListener("change",$),$(),(H=w.querySelector("#adminOrderEditForm"))==null||H.addEventListener("submit",async A=>{var be;if(A.preventDefault(),!u)return;const U=A.currentTarget,Y=new FormData(U),ae=String(Y.get("resultText")??"").trim(),le=String(Y.get("resultUrl")??"").trim(),k=!!(W&&!W.disabled&&W.checked),Pe=Ai.safeParse({status:String(Y.get("status")??"pending"),resultText:ae||null,resultUrl:le||null});if(!Pe.success){q(((be=Pe.error.issues[0])==null?void 0:be.message)??"Проверьте поля заказа");return}try{await oe.updateAdminOrder(u.id,{...Pe.data,refundOnFail:k}),u=null,q("Заказ обновлён"),await X()}catch(Ue){q(Ue instanceof _e?Ue.message:"Ошибка обновления заказа")}})},K=w=>{var p,W;w.innerHTML=`
      <h2 class="card-title">Управление FAQ</h2>
      <form id="adminFaqForm" class="card" style="background: var(--bg-elevated); padding: 14px;">
        <div style="display: flex; align-items: center; justify-content: space-between;">
          <strong>${h?"Редактировать вопрос":"Добавить новый вопрос"}</strong>
          ${h?'<button id="cancelFaqEditBtn" type="button" class="btn btn-subtle">Отмена</button>':""}
        </div>
        <div class="form-field">
          <label class="form-label" for="faqQuestion">Вопрос</label>
          <input id="faqQuestion" name="question" class="form-input" value="${f((h==null?void 0:h.question)??"")}" required />
        </div>
        <div class="form-field">
          <label class="form-label" for="faqAnswer">Ответ</label>
          <textarea id="faqAnswer" name="answer" class="form-textarea" required>${f((h==null?void 0:h.answer)??"")}</textarea>
        </div>
        <div class="grid-2">
          <div class="form-field">
            <label class="form-label" for="faqSortOrder">Порядок сортировки</label>
            <input id="faqSortOrder" name="sortOrder" type="number" class="form-input" value="${(h==null?void 0:h.sortOrder)??10}" required />
          </div>
          <label class="form-checkbox-row" style="align-self: end; padding-bottom: 8px;">
            <input id="faqPublished" name="isPublished" type="checkbox" ${h?h.isPublished?"checked":"":"checked"} />
            <span>Опубликовано</span>
          </label>
        </div>
        <div>
          <button type="submit" class="btn btn-gold">${h?"Сохранить вопрос":"Добавить вопрос"}</button>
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
            ${g.length===0?'<tr><td colspan="4" class="empty-state">Вопросов пока нет</td></tr>':g.map(M=>`
                  <tr>
                    <td style="font-family: var(--font-mono);">${M.sortOrder}</td>
                    <td>
                      <strong>${f(M.question)}</strong>
                      <div style="font-size: 12px; color: var(--text-muted); margin-top: 2px;">${f(M.answer.slice(0,110))}${M.answer.length>110?"…":""}</div>
                    </td>
                    <td>${M.isPublished?"Опубликован":"Скрыт"}</td>
                    <td style="white-space: nowrap;">
                      <button type="button" class="btn btn-subtle" data-edit-faq="${f(M.id)}">Изм.</button>
                      <button type="button" class="btn btn-subtle" style="color: #FCA5A5;" data-del-faq="${f(M.id)}">Удалить</button>
                    </td>
                  </tr>
                `).join("")}
          </tbody>
        </table>
      </div>
    `,(p=w.querySelector("#cancelFaqEditBtn"))==null||p.addEventListener("click",()=>{h=null,R()}),w.querySelectorAll("[data-edit-faq]").forEach(M=>{M.addEventListener("click",()=>{const $=M.dataset.editFaq;h=g.find(T=>T.id===$)??null,R()})}),w.querySelectorAll("[data-del-faq]").forEach(M=>{M.addEventListener("click",async()=>{const $=M.dataset.delFaq;if($)try{await oe.deleteAdminFaq($),q("Вопрос удалён"),await X()}catch(T){q(T instanceof _e?T.message:"Ошибка удаления")}})}),(W=w.querySelector("#adminFaqForm"))==null||W.addEventListener("submit",async M=>{var U,Y;M.preventDefault();const $=M.currentTarget,T=new FormData($),H=((U=$.querySelector("#faqPublished"))==null?void 0:U.checked)===!0,A=Mi.safeParse({question:String(T.get("question")??""),answer:String(T.get("answer")??""),sortOrder:Number(T.get("sortOrder")??10),isPublished:H});if(!A.success){q(((Y=A.error.issues[0])==null?void 0:Y.message)??"Проверьте поля FAQ");return}try{h?(await oe.updateAdminFaq(h.id,A.data),q("Вопрос обновлён")):(await oe.createAdminFaq(A.data),q("Вопрос добавлен")),h=null,await X()}catch(ae){q(ae instanceof _e?ae.message:"Ошибка сохранения FAQ")}})},X=async()=>{if(s||!N.user||N.user.role!=="admin"){R();return}try{const w=await oe.getAdminOverview();if(s)return;if(n=w.stats,qs(w.config),t==="users"){const p=await oe.getAdminUsers(o);s||(i=p.users)}else if(t==="orders"){const p=await oe.getAdminOrders();s||(m=p.orders)}else if(t==="faq"){const p=await oe.getAdminFaq();s||(g=p.items)}}catch(w){s||q(w instanceof _e?w.message:"Ошибка загрузки админ-данных")}R()};return X(),()=>{s=!0}}function Di(a,e={}){let t=e.initialTab??"login",s="",n=!1;const i=()=>{a.innerHTML="",document.removeEventListener("keydown",o)},o=m=>{m.key==="Escape"&&i()};document.addEventListener("keydown",o);const c=()=>{var u,g;a.innerHTML=`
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

          ${s?`<div class="form-error" role="alert">${f(s)}</div>`:""}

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
    `,(u=a.querySelector("#closeAuthModalBtn"))==null||u.addEventListener("click",i),(g=a.querySelector("#authModalBackdrop"))==null||g.addEventListener("click",h=>{h.target===h.currentTarget&&i()}),a.querySelectorAll("[data-auth-tab]").forEach(h=>{h.addEventListener("click",()=>{const y=h.dataset.authTab;(y==="login"||y==="register")&&(t=y,s="",c())})}),a.querySelectorAll("a[data-link]").forEach(h=>{h.addEventListener("click",()=>{i()})});const m=a.querySelector("#authForm");m==null||m.addEventListener("submit",async h=>{var R,O,G,te,ie;if(h.preventDefault(),n)return;s="";const y=new FormData(m),x=String(y.get("email")??"").trim(),P=String(y.get("password")??"");if(t==="login"){const K=Si.safeParse({email:x,password:P});if(!K.success){s=((R=K.error.issues[0])==null?void 0:R.message)??"Проверьте поля формы",c();return}n=!0,c();try{const X=await oe.login(K.data);aa(X.user),q(`Добро пожаловать, ${X.user.displayName}!`),i(),(O=e.onSuccess)==null||O.call(e)}catch(X){n=!1,s=X instanceof _e?X.message:"Ошибка авторизации",c()}}else{const K=String(y.get("displayName")??"").trim(),X=((G=m.querySelector("#authAcceptLegal"))==null?void 0:G.checked)===!0,w=Ti.safeParse({email:x,password:P,displayName:K,acceptLegal:X});if(!w.success){s=((te=w.error.issues[0])==null?void 0:te.message)??"Проверьте поля формы",c();return}n=!0,c();try{const p=await oe.register(w.data);aa(p.user),q(`Аккаунт создан! Добро пожаловать, ${p.user.displayName}`),i(),(ie=e.onSuccess)==null||ie.call(e)}catch(p){n=!1,s=p instanceof _e?p.message:"Ошибка регистрации",c()}}})};c()}const Vi=[{id:"f1",question:"Как рассчитывается стоимость генерации?",answer:"Стоимость считается по формуле X × Кг = Y, где X — количество слов в вашем промпте (с учётом минимального порога), а Кг — коэффициент выбранного формата: стих, песня или видеоклип.",sortOrder:1,isPublished:!0},{id:"f2",question:"Как пополнить баланс на платформе?",answer:"Нажмите «+ Пополнить» в шапке или в личном кабинете, перейдите по защищённой ссылке оплаты и после подтверждения баланс обновится.",sortOrder:2,isPublished:!0},{id:"f3",question:"Чем отличаются режимы «Стих», «Песня» и «Видеоклип»?",answer:"«Стих» создаёт текст с ритмом и рифмой, «Песня» — готовый аудиомикс с вокалом и аранжировкой, а «Видеоклип» добавляет видеоряд и синхронизированные титры.",sortOrder:3,isPublished:!0},{id:"f4",question:"Сколько времени занимает обработка заказа?",answer:"Обычно генерация занимает от 30 секунд до нескольких минут. Готовый материал сразу появляется в Личном кабинете и в библиотеке Студии.",sortOrder:4,isPublished:!0},{id:"f5",question:"Можно ли скорректировать результат или уточнить параметры?",answer:"Да, в Студии доступна монтажная лента для подрезки и редактирования клипа, а также кнопка вызова оператора в Telegram.",sortOrder:5,isPublished:!0},{id:"f6",question:"Где хранятся мои заказы и история списаний?",answer:"Все созданные проекты и операции по балансу сохраняются в вашем Личном кабинете во вкладках «История заказов» и «Пополнения и списания».",sortOrder:6,isPublished:!0}];function Zi(a){let e=[],t=!0,s=null,n=!1;const i=()=>{if(n)return;const{publicConfig:c}=N,m=je(c.operatorTelegramUrl);a.innerHTML=`
      <main class="stitch-faq-main">
        <h1 class="stitch-faq-h1">Частые<br/>вопросы</h1>

        

        <div class="stitch-faq-grid">
          <div class="stitch-faq-col-left">
            ${t?'<div class="empty-state">Загрузка вопросов...</div>':e.length===0?'<div class="empty-state">Список вопросов пока пуст.</div>':`
                <div class="stitch-faq-list">
                  ${e.map((u,g)=>{const h=s===u.id,y=String(g+1).padStart(2,"0");return`
                        <article class="stitch-faq-item ${h?"is-open":""}">
                          <button type="button" class="stitch-faq-trigger" data-faq-id="${f(u.id)}" aria-expanded="${String(h)}">
                            <span class="stitch-faq-num">${y}</span>
                            <span class="stitch-faq-q">${f(u.question)}</span>
                            <span class="stitch-faq-sign" aria-hidden="true">${h?"−":"+"}</span>
                          </button>
                          <div class="stitch-faq-answer">${f(u.answer)}</div>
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
                    <a href="${f(m)}" target="_blank" rel="noopener noreferrer" class="btn-pill stitch-faq-op-btn">Написать в Telegram</a>
                    <a href="${f(m)}" target="_blank" rel="noopener noreferrer" class="btn-arrow-disc stitch-faq-op-arrow" aria-label="Написать в Telegram">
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
`;function Qs(a,e,t){const s=a.createShader(e);return s?(a.shaderSource(s,t),a.compileShader(s),a.getShaderParameter(s,a.COMPILE_STATUS)?s:(a.deleteShader(s),null)):null}function Wi(a){var mt;if(typeof window>"u"||typeof document>"u")return()=>{};a.querySelectorAll(".stitch-hero-aura-canvas, .stitch-hero-aura-fallback").forEach(Z=>Z.remove());const e=document.createElement("canvas");e.className="stitch-hero-aura-canvas",e.setAttribute("aria-hidden","true"),a.insertBefore(e,a.firstChild);const t=e.getContext("webgl",{alpha:!0,antialias:!0,premultipliedAlpha:!0,powerPreference:"high-performance"});if(!t){e.remove();const Z=document.createElement("div");return Z.className="stitch-hero-aura-fallback",Z.setAttribute("aria-hidden","true"),a.insertBefore(Z,a.firstChild),()=>Z.remove()}const s=Qs(t,t.VERTEX_SHADER,zi),n=Qs(t,t.FRAGMENT_SHADER,Hi);if(!s||!n)return e.remove(),()=>{};const i=t.createProgram();if(!i)return e.remove(),()=>{};if(t.attachShader(i,s),t.attachShader(i,n),t.linkProgram(i),!t.getProgramParameter(i,t.LINK_STATUS))return e.remove(),()=>{};const o=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,o),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),t.STATIC_DRAW);const c=t.getAttribLocation(i,"aPos");t.enableVertexAttribArray(c),t.vertexAttribPointer(c,2,t.FLOAT,!1,0,0);const m=t.getUniformLocation(i,"uTime"),u=t.getUniformLocation(i,"uIntro"),g=t.getUniformLocation(i,"uDarkMix"),h=t.getUniformLocation(i,"uResolution"),y=t.getUniformLocation(i,"uPointer"),x=t.getUniformLocation(i,"uPointerActive"),P=t.getUniformLocation(i,"uPulsePos"),R=t.getUniformLocation(i,"uPulse");let O=Bt()==="dark"?1:0,G=O,te=.5,ie=.5,K=.5,X=.5,w=0,p=0,W=.5,M=.5,$=0,T=!0,H=!document.hidden,A=!1,U=0,Y=performance.now();const ae=Y,le=((mt=window.matchMedia)==null?void 0:mt.call(window,"(prefers-reduced-motion: reduce)").matches)??!1,k=()=>{const Z=e.getBoundingClientRect(),ee=Math.min(window.devicePixelRatio||1,2),ye=Math.max(2,Math.floor(Z.width*ee)),Re=Math.max(2,Math.floor(Z.height*ee));(e.width!==ye||e.height!==Re)&&(e.width=ye,e.height=Re)},Pe=(Z,ee)=>{const ye=e.getBoundingClientRect();if(ye.width<=0||ye.height<=0)return null;const Re=(Z-ye.left)/ye.width,Ut=1-(ee-ye.top)/ye.height;return[Math.max(0,Math.min(1,Re)),Math.max(0,Math.min(1,Ut))]},be=Z=>{if(le)return;const ee=Pe(Z.clientX,Z.clientY);ee&&(te=ee[0],ie=ee[1],w=1)},Ue=()=>{w=0,te=.5,ie=.5},$t=Z=>{if(le)return;const ee=Pe(Z.clientX,Z.clientY);ee&&(W=ee[0],M=ee[1],$=1,te=ee[0],ie=ee[1],w=1)},Lt=()=>{O=Bt()==="dark"?1:0,le&&et(performance.now())},et=Z=>{const ee=Math.min((Z-Y)*.001,.05);Y=Z;const ye=(Z-ae)*.001;G+=(O-G)*Math.min(1,ee*8),K+=(te-K)*Math.min(1,ee*7),X+=(ie-X)*Math.min(1,ee*7),p+=(w-p)*Math.min(1,ee*4),$=Math.max(0,$-ee*1.15);const Re=le?1:Math.min(ye/1.15,1);t.viewport(0,0,e.width,e.height),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.useProgram(i),t.uniform1f(m,le?.8:ye),t.uniform1f(u,Re),t.uniform1f(g,G),t.uniform2f(h,e.width,e.height),t.uniform2f(y,K,X),t.uniform1f(x,p),t.uniform2f(P,W,M),t.uniform1f(R,$),t.drawArrays(t.TRIANGLES,0,6)},At=Z=>{if(A||!T||!H||le){U=0;return}et(Z),U=requestAnimationFrame(At)},lt=()=>{A||U||!T||!H||le||(Y=performance.now(),U=requestAnimationFrame(At))},ct=()=>{H=!document.hidden,H&&lt()},dt=new ResizeObserver(()=>{k(),le&&et(performance.now())});dt.observe(e);const ut=new IntersectionObserver(Z=>{var ee;T=!!((ee=Z[0])!=null&&ee.isIntersecting),T&&lt()},{threshold:.01});return ut.observe(a),window.addEventListener("pointermove",be,{passive:!0}),window.addEventListener("pointerdown",$t,{passive:!0}),document.addEventListener("pointerleave",Ue,{passive:!0}),document.addEventListener("visibilitychange",ct),window.addEventListener(Na,Lt),k(),et(performance.now()),lt(),()=>{var Z;A=!0,U&&cancelAnimationFrame(U),dt.disconnect(),ut.disconnect(),window.removeEventListener("pointermove",be),window.removeEventListener("pointerdown",$t),document.removeEventListener("pointerleave",Ue),document.removeEventListener("visibilitychange",ct),window.removeEventListener(Na,Lt),e.remove();try{t.deleteBuffer(o),t.deleteProgram(i),t.deleteShader(s),t.deleteShader(n),(Z=t.getExtension("WEBGL_lose_context"))==null||Z.loseContext()}catch{}}}function Gi(a){let e=!1,t="song",s="Бодрый синти-поп трек про ночной мегаполис",n=null;const i=()=>{const m=a.querySelector("#landingCalcMount");if(!m)return;const u=N.publicConfig.calculator,g=Xa(s,t,u);m.innerHTML=`<span class="stitch-calc-formula">${f(g.formulaText)}</span>`},o=()=>{const m=a.querySelector("#landingTariffsMount");if(!m)return;const u=N.publicConfig.calculator,g=u.pricingMode==="fixed",h=y=>g?he(y):`от ${he(Math.max(u.minOrderRub,u.minWords*u.wordPrice*y))}`;m.innerHTML=`
      <a href="/studio" data-link class="stitch-island-card is-sand" aria-label="01 Стих">
        <div class="stitch-island-stage">
          <div class="stitch-lyric-paper">
            <div class="stitch-lyric-tag">01 / ЛИРИКА</div>
            <p>В городе белых ночей<br/>звук обретает форму,<br/>каждый аккорд точней,<br/>каждый кадр — как норма.</p>
          </div>
        </div>
        <div class="stitch-island-foot">
          <span>01 СТИХ</span>
          <span>${f(h(u.coefPoem))}</span>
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
          <span>${f(h(u.coefSong))}</span>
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
          <span>${f(h(u.coefClip))}</span>
        </div>
      </a>
    `};return(()=>{if(e)return;const{publicConfig:m}=N,u=je(m.operatorTelegramUrl),g=f(m.brandName);a.innerHTML=`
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
            <input id="landingCalcPrompt" type="text" class="stitch-calc-input" value="${f(s)}" placeholder="Опишите сюжет, настроение или повод..." />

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
            ${u?`<a href="${f(u)}" target="_blank" rel="noopener noreferrer" class="btn-pill btn-pill-outline">Позвать оператора в Telegram</a>`:'<a href="/faq" data-link class="btn-pill btn-pill-outline">Перейти в FAQ</a>'}
          </div>
        </section>
      </main>
    `,o(),i(),a.querySelectorAll("[data-landing-mode]").forEach(x=>{x.addEventListener("click",()=>{const P=x.dataset.landingMode;P&&(t=P,a.querySelectorAll("[data-landing-mode]").forEach(R=>{R.classList.toggle("is-selected",R.dataset.landingMode===P)}),i())})});const h=a.querySelector("#landingCalcPrompt");h==null||h.addEventListener("input",()=>{s=h.value,i()});const y=a.querySelector(".stitch-hero");y&&(n==null||n(),n=Wi(y))})(),{refreshConfig:()=>{o(),i()},destroy:()=>{e=!0,n==null||n(),n=null}}}function Ba(a,e){const{publicConfig:t}=N,s=t.brandName.trim(),n=t.legalEntity.trim(),i=f(s),o=f(n),m=n.length>0&&n.toLowerCase()!==s.toLowerCase()?`${i} · ${o}`:i,u=f(t.contactEmail),g=je(t.operatorTelegramUrl),h=g?`<a href="${f(g)}" target="_blank" rel="noopener noreferrer">${f(g)}</a>`:"Telegram оператора",y={terms:"Пользовательское соглашение",privacy:"Политика конфиденциальности",cookies:"Политика использования файлов cookie"},x=(R,O)=>`<a href="/legal/${R}" data-link class="page-tab-btn ${R===e?"is-active":""}" style="display: inline-flex; align-items: center; text-decoration: none;">${O}</a>`,P=e==="terms"?`
        <h2>1. Общие положения</h2>
        <p>Настоящее Пользовательское соглашение регулирует порядок использования онлайн-сервиса <strong>${i}</strong> (далее — «Сервис»), предоставляемого <strong>${o}</strong>.</p>
        <p>Регистрируясь в Сервисе или оформляя заказ на генерацию стихов, песен или видеоклипов, пользователь подтверждает принятие условий настоящего Соглашения в полном объёме.</p>

        <h2>2. Предмет соглашения и порядок расчёта стоимости</h2>
        <p>Сервис предоставляет пользователю доступ к инструментам создания текстовых, музыкальных и видеоматериалов по описанию (промпту).</p>
        <p>Ориентировочная стоимость заказа рассчитывается в студии автоматически до подтверждения: по формуле <strong>X × Кг = Y</strong> (где X — количество слов в промпте с учётом минимального порога, а Кг — коэффициент режима «Стих», «Песня», «Видеоклип») либо по фиксированному тарифу режима, указанному в интерфейсе. Окончательная сумма списания фиксируется сервером в момент создания заказа.</p>

        <h2>3. Порядок оплаты и возврата денежных средств</h2>
        <p>Оплата заказов осуществляется с внутреннего баланса пользователя в российских рублях. При недостаточном балансе пользователь может пополнить его через платёжную форму или обратившись к оператору (${h}).</p>
        <p>Возврат неиспользованного остатка денежных средств на балансе, а также возврат по ошибочным или дублирующим списаниям осуществляется по обращению пользователя в службу поддержки на адрес <a href="mailto:${u}">${u}</a> или через ${h} с указанием email аккаунта, даты и суммы операции. Средства по неисполненным заказам (при техническом сбое со статусом «Ошибка») возвращаются на внутренний баланс или по исходным платёжным реквизитам в течение 3–10 рабочих дней.</p>

        <h2>4. Интеллектуальная собственность и ответственность</h2>
        <p>Пользователь обязуется не использовать Сервис для создания материалов, нарушающих законодательство РФ и права третьих лиц. Администрация Сервиса оставляет за собой право приостановить обслуживание при нарушении условий Соглашения.</p>

        <h2>5. Контакты</h2>
        <p>По всем вопросам работы Сервиса вы можете обратиться по адресу <a href="mailto:${u}">${u}</a> или через ${h}.</p>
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
        <p>Пользователь вправе запросить уточнение или удаление своих персональных данных, направив обращение на <a href="mailto:${u}">${u}</a> или оператору (${h}).</p>
      `:`
        <h2>1. Что такое файлы cookie</h2>
        <p>Cookie — это небольшие текстовые файлы, сохраняемые браузером при посещении сайта <strong>${i}</strong>.</p>

        <h2>2. Какие cookie мы используем</h2>
        <ul>
          <li><strong>Технические (обязательные) cookie</strong> — необходимы для поддержания авторизованной сессии (<code>zk_session</code>) и корректной работы личного кабинета и студии.</li>
          <li><strong>Локальное хранилище браузера (localStorage)</strong> — используется для запоминания факта принятия уведомления о cookie и выбранной темы интерфейса (<code>zvukkadr_theme</code>).</li>
        </ul>

        <h2>3. Управление cookie</h2>
        <p>Вы можете отключить или удалить cookie в настройках вашего браузера. При отключении технических cookie авторизация и оформление заказов в Сервисе будут недоступны.</p>

        <h2>4. Обратная связь</h2>
        <p>Вопросы по политике cookie можно направлять на <a href="mailto:${u}">${u}</a>.</p>
      `;a.innerHTML=`
    <main class="page-main">
      <div class="page-header">
        <div>
          <h1 class="page-title">${f(y[e])}</h1>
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
        ${P}
      </article>
    </main>
  `}In();An(document);const mn=document.getElementById("app");if(!mn)throw new Error("Root #app element not found");mn.innerHTML=`
  <div class="studio-shell">
    <div id="headerMount"></div>
    <div id="viewMount" style="display: flex; flex-direction: column; flex: 1; min-height: 0;"></div>
    <div id="footerMount"></div>
  </div>
  <div id="cookieMount"></div>
  <div id="modalMount"></div>
  <div id="toast" class="toast" role="status" aria-live="polite"></div>
`;const Ki=document.getElementById("headerMount"),Be=document.getElementById("viewMount"),Xi=document.getElementById("footerMount"),Yi=document.getElementById("cookieMount"),pn=document.getElementById("modalMount");let We=null,ta=null,Ye=null,It=null,Js,en=!1;const fn=a=>{var t;const e=((t=a.split("?")[0])==null?void 0:t.split("#")[0])||"/";return e.length>1&&e.endsWith("/")?e.slice(0,-1):e},Wa=(a="login")=>{Di(pn,{initialTab:a})},Ga=(a={})=>{Wn(pn,a)},hn=()=>{Hn(Ki,{onOpenAuth:Wa,onOpenTopup:()=>Ga(),onNavigate:ts,onSearchInput:a=>{N.studioSearchQuery=a,Ye==null||Ye.setSearchQuery(a)}}),Dn(Xi)},Ft=a=>{switch(ta&&(ta(),ta=null),We&&(We(),We=null),Ye=null,It=null,N.currentPath=a,hn(),a){case"/":{const e=Gi(Be);It=e,We=e.destroy;break}case"/studio":{const e=Ii(Be,{onOpenAuth:Wa,onOpenTopup:t=>Ga(t?{requiredKopeks:t.requiredKopeks,balanceKopeks:t.balanceKopeks,paymentUrl:t.paymentUrl}:{})});N.studioSearchQuery&&e.setSearchQuery(N.studioSearchQuery),Ye=e,We=e.destroy;break}case"/account":{We=ji(Be,{onOpenAuth:Wa,onOpenTopup:()=>Ga()});break}case"/faq":{We=Zi(Be);break}case"/admin":{We=Ui(Be,ts);break}case"/legal/terms":{Ba(Be,"terms");break}case"/legal/privacy":{Ba(Be,"privacy");break}case"/legal/cookies":{Ba(Be,"cookies");break}default:{Be.innerHTML=`
        <main class="page-main">
          <div class="card" style="max-width: 520px; margin: 24px auto; text-align: center;">
            <h1 class="page-title" style="font-size: 24px;">Страница не найдена</h1>
            <p class="page-subtitle">Запрошенный адрес не существует.</p>
            <div>
              <a href="/studio" data-link class="btn btn-gold" style="text-decoration: none;">Перейти в студию</a>
            </div>
          </div>
        </main>
      `;break}}ta=Pn(Be)},es=()=>{{const a=window.location.hash.replace(/^#/,"");return fn(a||"/")}};function ts(a){const e=fn(a);if(e===N.currentPath){window.scrollTo({top:0,behavior:"smooth"});return}window.location.hash=`#${e}`,Ft(e),window.scrollTo({top:0})}document.addEventListener("click",a=>{const e=a.target,t=e==null?void 0:e.closest("a[data-link]");if(!t||a.metaKey||a.ctrlKey||a.shiftKey||a.altKey||t.target==="_blank")return;const s=t.getAttribute("href");!s||!s.startsWith("/")||(a.preventDefault(),ts(s))});window.addEventListener("popstate",()=>{Ft(es())});window.addEventListener("hashchange",()=>{const a=es();a!==N.currentPath&&Ft(a)});jn(a=>{var s;hn(),Ye==null||Ye.refreshConfig(),It==null||It.refreshConfig();const e=((s=a.user)==null?void 0:s.id)??null;(e!==Js||a.authReady!==en)&&(Js=e,en=a.authReady,(a.currentPath==="/account"||a.currentPath==="/admin")&&Ft(a.currentPath))});Bn(Yi);Ft(es());N.authReady=!0;
