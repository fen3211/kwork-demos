var Fn=Object.defineProperty;var jn=(a,e,t)=>e in a?Fn(a,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[e]=t;var Ae=(a,e,t)=>jn(a,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))s(n);new MutationObserver(n=>{for(const r of n)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function t(n){const r={};return n.integrity&&(r.integrity=n.integrity),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?r.credentials="include":n.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(n){if(n.ep)return;n.ep=!0;const r=t(n);fetch(n.href,r)}})();const Dn=90,Va=".ui-press, .ui-switch, .ui-dim, .ui-link";function Vn(a,e,t){return a<e?e:a>t?t:a}function Zn(a){return!!a.disabled||a.getAttribute("aria-disabled")==="true"}function zn(a){if(a.classList.contains("ui-press--surface"))return"0.985";const e=a.getBoundingClientRect();return Vn(1-8/Math.max(e.width+e.height,1),.9,.985).toFixed(4)}function Zs(a,e,t){if(Zn(a))return;const s=a.getBoundingClientRect();a.style.setProperty("--ui-press-scale",zn(a)),e!==void 0&&t!==void 0&&s.width>0&&s.height>0?(a.style.setProperty("--ui-px",`${((e-s.left)/s.width*100).toFixed(1)}%`),a.style.setProperty("--ui-py",`${((t-s.top)/s.height*100).toFixed(1)}%`)):(a.style.setProperty("--ui-px","50%"),a.style.setProperty("--ui-py","50%")),a._uiPressAt=performance.now(),a._uiPressTimer!==void 0&&window.clearTimeout(a._uiPressTimer),a.setAttribute("data-pressed","")}function Za(a){if(!a||!a.hasAttribute("data-pressed"))return;const e=performance.now()-(a._uiPressAt??0),t=Math.max(0,Dn-e);a._uiPressTimer!==void 0&&window.clearTimeout(a._uiPressTimer),a._uiPressTimer=window.setTimeout(()=>{a.removeAttribute("data-pressed"),a.style.removeProperty("--ui-px"),a.style.removeProperty("--ui-py")},t)}function zs(a=document){a.querySelectorAll("button, .btn, .btn-pill, .btn-arrow-disc, .stitch-mode-pill, .stitch-faq-trigger, .operator-help-link").forEach(e=>{e.classList.add("ui-press","ui-focus"),(e.classList.contains("btn-gold")||e.classList.contains("btn-pill")||e.classList.contains("btn-arrow-disc")||e.classList.contains("play-btn")||e.classList.contains("balance-topup-btn")||e.classList.contains("operator-help-link"))&&(e.classList.contains("btn-pill-outline")||e.classList.add("ui-press--on-dark"))}),a.querySelectorAll('.stitch-island-card, .track-item, [role="slider"]:not(input)').forEach(e=>{e.classList.add("ui-press","ui-press--surface","ui-focus")}),a.querySelectorAll('a[href^="mailto:"], .cookie-text a, .empty-state a').forEach(e=>{e.classList.add("ui-link","ui-focus")}),a.querySelectorAll(".nav-link, .brand, .footer-links a, .stitch-faq-legal-links a, .user-name-link").forEach(e=>{e.classList.add("ui-dim","ui-focus")}),a.querySelectorAll('input:not([type="checkbox"]):not([type="radio"]):not([type="range"]), textarea, select').forEach(e=>{e.classList.add("ui-field")})}function Hn(a=document){let e=null;const t=p=>{var N;const v=p;if(v.pointerType==="mouse"&&v.button!==0)return;const y=v.target,g=(N=y==null?void 0:y.closest)==null?void 0:N.call(y,Va);!g||!a.contains(g)||(e=g,Zs(g,v.clientX,v.clientY))},s=()=>{Za(e),e=null},n=p=>{var N;const v=p;if(v.repeat)return;const y=v.target,g=(N=y==null?void 0:y.closest)==null?void 0:N.call(y,Va);g&&(v.key===" "||v.key==="Enter")&&(v.type==="keydown"?Zs(g):Za(g))},r=p=>{var g;const v=p.target,y=(g=v==null?void 0:v.closest)==null?void 0:g.call(v,Va);y&&Za(y)};a.addEventListener("pointerdown",t,{passive:!0}),window.addEventListener("pointerup",s,{passive:!0}),window.addEventListener("pointercancel",s,{passive:!0}),a.addEventListener("keydown",n),a.addEventListener("keyup",n),a.addEventListener("focusout",r);let o=!1;const d=document.getElementById("app")??document.body,m=new MutationObserver(()=>{o||(o=!0,requestAnimationFrame(()=>{o=!1,zs(d)}))});return m.observe(d,{childList:!0,subtree:!0}),zs(document),()=>{m.disconnect(),a.removeEventListener("pointerdown",t),window.removeEventListener("pointerup",s),window.removeEventListener("pointercancel",s),a.removeEventListener("keydown",n),a.removeEventListener("keyup",n),a.removeEventListener("focusout",r)}}const Wn=[".stitch-calc-section",".stitch-operator-strip",".stitch-faq-item",".stitch-balance-island",".stitch-admin-preview-island"].join(", ");function Gn(a){var n;if(typeof window>"u")return()=>{};const e=Array.from(a.querySelectorAll(Wn));if(e.length===0)return()=>{};if(((n=window.matchMedia)==null?void 0:n.call(window,"(prefers-reduced-motion: reduce)").matches)||typeof IntersectionObserver>"u")return e.forEach(r=>r.classList.add("is-visible")),()=>{};e.forEach(r=>{const o=r.getBoundingClientRect();r.classList.add("zk-reveal"),o.top<window.innerHeight*.96&&r.classList.add("is-visible")});const s=new IntersectionObserver(r=>{for(const o of r)o.isIntersecting&&(o.target.classList.add("is-visible"),s.unobserve(o.target))},{threshold:.08,rootMargin:"0px 0px -24px 0px"});return e.forEach(r=>{r.classList.contains("is-visible")||s.observe(r)}),()=>s.disconnect()}function Kn(a){a&&(a.classList.remove("is-spinning"),a.offsetWidth,a.classList.add("is-spinning"))}const fn="zvukkadr_theme",Ka="zvukkadr:theme-change";function hn(a){return a==="dark"?"dark":"light"}function Dt(){if(typeof document>"u")return"light";const a=document.documentElement.dataset.theme;if(a==="dark"||a==="light")return a;try{return hn(localStorage.getItem(fn))}catch{return"light"}}function Xn(a){const e=hn(a);typeof document<"u"&&(document.documentElement.dataset.theme=e,document.documentElement.style.colorScheme=e);try{localStorage.setItem(fn,e)}catch{}typeof window<"u"&&window.dispatchEvent(new CustomEvent(Ka,{detail:e}))}function Yn(){const a=Dt()==="dark"?"light":"dark";return Xn(a),a}function Qn(){const a=Dt();return typeof document<"u"&&(document.documentElement.dataset.theme=a,document.documentElement.style.colorScheme=a),a}const Hs="zk_cookie_accepted";function Jn(a){let e=!1;try{e=localStorage.getItem(Hs)==="1"}catch{e=!1}if(e){a.innerHTML="";return}a.innerHTML=`
    <div id="cookieBanner" class="cookie-banner" role="region" aria-label="Уведомление об использовании cookie">
      <div class="cookie-text">
        Мы используем технические cookie-файлы для работы авторизации и сохранения настроек студии.
        Подробнее в <a href="/legal/cookies" data-link>Политике cookie</a>.
      </div>
      <button id="acceptCookieBtn" type="button" class="btn btn-gold">Принять</button>
    </div>
  `;const t=a.querySelector("#acceptCookieBtn"),s=a.querySelector("#cookieBanner");t==null||t.addEventListener("click",()=>{try{localStorage.setItem(Hs,"1")}catch{}s==null||s.classList.add("is-hidden")})}class we extends Error{constructor(t,s,n="API_ERROR",r=null){super(s);Ae(this,"status");Ae(this,"code");Ae(this,"insufficientBalance");this.name="ApiError",this.status=t,this.code=n,this.insufficientBalance=r}}async function de(a,e){const t=new Headers(e==null?void 0:e.headers);(e==null?void 0:e.body)!==void 0&&!t.has("Content-Type")&&t.set("Content-Type","application/json");const s=await fetch(a,{...e,headers:t,credentials:"include"}),n=await s.text();let r=null;if(n)try{r=JSON.parse(n)}catch{r=null}if(!s.ok){const o=r&&typeof r=="object"?r:{},d=typeof o.error=="string"?o.error:"API_ERROR";if(s.status===402&&d==="INSUFFICIENT_BALANCE"){const p={error:"INSUFFICIENT_BALANCE",message:typeof o.message=="string"?o.message:"Недостаточно средств на балансе",requiredKopeks:typeof o.requiredKopeks=="number"?o.requiredKopeks:0,balanceKopeks:typeof o.balanceKopeks=="number"?o.balanceKopeks:0,paymentUrl:typeof o.paymentUrl=="string"?o.paymentUrl:""};throw new we(s.status,p.message,d,p)}let m=typeof o.message=="string"?o.message:`Ошибка сервера (${s.status})`;if(Array.isArray(o.issues)&&o.issues.length>0){const p=o.issues[0];p&&typeof p.message=="string"&&(m=p.message)}throw new we(s.status,m,d)}return r}const le={getPublicConfig(){return de("/api/public/config")},getPublicFaq(){return de("/api/public/faq")},register(a){return de("/api/auth/register",{method:"POST",body:JSON.stringify(a)})},login(a){return de("/api/auth/login",{method:"POST",body:JSON.stringify(a)})},logout(){return de("/api/auth/logout",{method:"POST"})},getMe(){return de("/api/auth/me")},changePassword(a){return de("/api/auth/change-password",{method:"POST",body:JSON.stringify(a)})},getOrders(){return de("/api/orders")},getOrderById(a){return de(`/api/orders/${encodeURIComponent(a)}`)},createOrder(a){return de("/api/orders",{method:"POST",body:JSON.stringify(a)})},getWalletTransactions(){return de("/api/wallet/transactions")},getAdminOverview(){return de("/api/admin/overview")},updateAdminSettings(a){return de("/api/admin/settings",{method:"PUT",body:JSON.stringify(a)})},updateAdminCalculator(a){return de("/api/admin/calculator",{method:"PUT",body:JSON.stringify(a)})},getAdminUsers(a=""){const e=new URLSearchParams({search:a});return de(`/api/admin/users?${e.toString()}`)},adjustUserBalance(a,e){return de(`/api/admin/users/${encodeURIComponent(a)}/balance`,{method:"POST",body:JSON.stringify(e)})},getAdminOrders(){return de("/api/admin/orders")},updateAdminOrder(a,e){return de(`/api/admin/orders/${encodeURIComponent(a)}`,{method:"PATCH",body:JSON.stringify(e)})},retryAdminOrder(a){return de(`/api/admin/orders/${encodeURIComponent(a)}/retry`,{method:"POST"})},getAdminFaq(){return de("/api/admin/faq")},createAdminFaq(a){return de("/api/admin/faq",{method:"POST",body:JSON.stringify(a)})},updateAdminFaq(a,e){return de(`/api/admin/faq/${encodeURIComponent(a)}`,{method:"PUT",body:JSON.stringify(e)})},deleteAdminFaq(a){return de(`/api/admin/faq/${encodeURIComponent(a)}`,{method:"DELETE"})},getAdminAudit(){return de("/api/admin/audit")}},er={brandName:"ХитОК!",operatorTelegramUrl:"https://t.me/avironn",operatorMaxUrl:"https://max.ru/u/f9LHodD0cOKCd5MUdF3pBLEXHaqIu0XyOGCHhPDQyq4bwr4HECx_B5M_Uec",paymentUrl:"https://t.me/avironn",paymentHint:"Перейдите по ссылке оплаты или напишите оператору в Telegram / MAX, указав email вашего аккаунта для зачисления баланса.",contactEmail:"527175@mail.ru",legalEntity:"ИП Филиппов Валерий Алексеевич (ИНН 434545299107)",legalDetails:["Полное наименование: Индивидуальный предприниматель Филиппов Валерий Алексеевич","ИНН: 434545299107","Юридический адрес: 610048, г. Киров, ул. Воровского, д. 169, кв. 92","Расчётный счёт: 40802 810 2 0013 0010380","Банк: АО КБ «ХЛЫНОВ»","БИК: 043304711","Корр. счёт банка: 30101810100000000711","Юридический адрес банка: 610002, г. Киров, ул. Успенская, д. 40","Контактный email: 527175@mail.ru"].join(`
`),generationMode:"manual",calculator:{pricingMode:"per_word",wordPrice:1,minWords:5,minOrderRub:50,maxOrderRub:0,coefPoem:10,coefSong:25,coefClip:60,updatedAt:0}},Xa=new Set,I={publicConfig:er,user:null,authReady:!1,currentPath:window.location.pathname||"/",studioSearchQuery:""};function tr(a){return Xa.add(a),()=>{Xa.delete(a)}}function ba(){for(const a of Xa)a(I)}function da(a){I.user=a,I.authReady=!0,ba()}function Ws(a){I.publicConfig=a,ba()}async function ar(){try{const a=await le.getPublicConfig();I.publicConfig=a,ba()}catch{}}async function Gs(){try{const a=await le.getMe();I.user=a.user}catch{I.user=null}finally{I.authReady=!0,ba()}}function u(a){return a.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function _e(a){if(!a)return null;const e=a.trim();if(!e)return null;try{const t=new URL(e);return t.protocol==="https:"||t.protocol==="http:"?t.toString():null}catch{return null}}function vn(a){if(!a)return null;const e=a.trim();return e?/^\/api\/media\/[A-Za-z0-9_-]+(?:\?download=1)?$/.test(e)?e:_e(e):null}function Ie(a){const e=Math.max(0,Math.floor(a)),t=Math.floor(e/60),s=e%60;return`${String(t).padStart(2,"0")}:${String(s).padStart(2,"0")}`}function sr(a){const e=Math.max(0,a),t=Math.floor(e/60),s=Math.floor(e%60),n=Math.floor(e%1*24);return`${String(t).padStart(2,"0")}:${String(s).padStart(2,"0")}:${String(n).padStart(2,"0")}`}function Ft(a){const e=a<1e12?a*1e3:a,t=new Date(e);return Number.isNaN(t.getTime())?"—":t.toLocaleString("ru-RU",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"})}let la=null;function q(a){const e=document.getElementById("toast");e&&(e.textContent=a,e.classList.add("is-visible"),la!==null&&clearTimeout(la),la=setTimeout(()=>{e.classList.remove("is-visible"),la=null},3200))}function nr(a){const{publicConfig:e}=I,t=e.brandName.trim(),s=e.legalEntity.trim(),n=u(t),r=u(s),o=s.length>0&&s.toLowerCase()!==t.toLowerCase(),d=u(e.contactEmail),m=_e(e.operatorTelegramUrl),p=_e(e.operatorMaxUrl);a.innerHTML=`
    <footer class="site-footer">
      <div class="site-footer-inner">
        <div>
          <strong>${n}</strong>${o?` · ${r}`:""}
          ${d?` · <a href="mailto:${d}" style="color: var(--text-secondary); text-decoration: none;">${d}</a>`:""}
        </div>

        <nav class="footer-links" aria-label="Ссылки подвала">
          <a href="/faq" data-link>FAQ</a>
          <a href="/legal/terms" data-link>Пользовательское соглашение</a>
          <a href="/legal/privacy" data-link>Политика конфиденциальности</a>
          <a href="/legal/cookies" data-link>Политика cookie</a>
          ${m?`<a href="${u(m)}" target="_blank" rel="noopener noreferrer">Telegram оператора</a>`:""}
          ${p?`<a href="${u(p)}" target="_blank" rel="noopener noreferrer">MAX оператора</a>`:""}
        </nav>
      </div>
    </footer>
  `}const rr={poem:"Стих",song:"Песня",clip:"Видеоклип"};function ua(a){return rr[a]}function ir(a,e){switch(a){case"poem":return e.coefPoem;case"song":return e.coefSong;case"clip":return e.coefClip}}function or(a){const e=a.trim();if(!e)return 0;const t=e.match(/[\p{L}\p{N}]+(?:[-'][\p{L}\p{N}]+)*/gu);return t?t.length:0}function is(a,e,t){const s=t.pricingMode??"per_word",n=or(a),r=n===0?0:Math.max(t.minWords,n),o=ir(e,t),d=t.wordPrice;if(s==="fixed"){let E=Math.max(t.minOrderRub,Math.round(o*100)/100);t.maxOrderRub>0&&(E=Math.min(t.maxOrderRub,E));const J=Math.round(E*100);return{pricingMode:s,rawWords:n,effectiveWords:r,coef:o,wordPrice:d,totalRub:E,totalKopeks:J,formulaText:`Фикс: ${ye(E)}`}}if(r===0)return{pricingMode:s,rawWords:0,effectiveWords:0,coef:o,wordPrice:d,totalRub:0,totalKopeks:0,formulaText:`0 × ${o} = 0 ₽`};const m=r*d*o,p=Math.round(m*100)/100;let v=Math.max(t.minOrderRub,p);t.maxOrderRub>0&&(v=Math.min(t.maxOrderRub,v));const y=Math.round(v*100),N=`${d===1?`${r}`:`${r} × ${d}`} × ${o} = ${ye(v)}`;return{pricingMode:s,rawWords:n,effectiveWords:r,coef:o,wordPrice:d,totalRub:v,totalKopeks:y,formulaText:N}}function ye(a){const e=Math.abs(a-Math.round(a))>.001;return a.toLocaleString("ru-RU",{minimumFractionDigits:e?2:0,maximumFractionDigits:2})+" ₽"}function lr(a,e){const{publicConfig:t,user:s,currentPath:n,studioSearchQuery:r}=I,o=u(t.brandName),d=n==="/studio",m=(s==null?void 0:s.role)==="admin",p=(j,B,G="")=>`<a href="${j}" data-link class="nav-link ${G} ${n===j?"is-active":""}">${B}</a>`,v=s?ye(s.balanceRub):"0 ₽";a.innerHTML=`
    <header class="topbar">
      <div class="topbar-left">
        <a class="brand" href="/" data-link aria-label="${o}">
          <span class="brand-name">${o}</span>
        </a>

        <nav class="topbar-nav" aria-label="Основная навигация">
          ${p("/","главная")}
          ${p("/studio","студия")}
          ${p("/account","кабинет")}
          ${p("/faq","faq")}
          ${m?p("/admin","админ","nav-link-admin"):""}
        </nav>
      </div>

      ${d?`
        <div class="topbar-search">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input id="trackSearchInput" type="search" value="${u(r)}" placeholder="Поиск треков, жанров, текста..." autocomplete="off" aria-label="Поиск по библиотеке треков" />
        </div>
      `:""}

      <div class="topbar-right">
        <button id="themeToggleBtn" type="button" class="theme-toggle-btn" aria-label="Переключить тему" aria-pressed="${Dt()==="dark"}" title="Сменить тему">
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
          <strong id="headerBalanceAmount">${u(v)}</strong>
          <button id="headerTopupBtn" type="button" class="balance-topup-btn">+ Пополнить</button>
        </div>

        ${s?`
          <div class="user-chip">
            <a href="/account" data-link class="user-name-link" title="${u(s.email)}">
              <span class="user-name-text">${u(s.displayName)}</span>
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
          <strong class="mobile-drawer-user-name">${u(s.displayName)}</strong>
          <span class="mobile-drawer-user-email">${u(s.email)}</span>
        </div>
      `:""}
      <div class="mobile-drawer-balance">
        <span>Баланс: <strong>${u(v)}</strong></span>
        <button id="mobileTopupBtn" type="button" class="balance-topup-btn">+ Пополнить</button>
      </div>
      ${p("/","Главная")}
      ${p("/studio","Студия")}
      ${p("/account","Личный кабинет")}
      ${p("/faq","FAQ")}
      ${m?p("/admin","Админ-панель","nav-link-admin"):""}
    </div>
  `;const y=a.querySelector("#headerTopupBtn");y==null||y.addEventListener("click",()=>{if(!I.user){e.onOpenAuth("login");return}e.onOpenTopup()});const g=a.querySelector("#headerLoginBtn");g==null||g.addEventListener("click",()=>e.onOpenAuth("login"));const N=a.querySelector("#headerLoginArrowBtn");N==null||N.addEventListener("click",()=>e.onOpenAuth("login"));const E=a.querySelector("#headerLogoutBtn");E==null||E.addEventListener("click",async()=>{try{await le.logout(),da(null),q("Вы вышли из аккаунта"),(I.currentPath==="/account"||I.currentPath==="/admin")&&e.onNavigate("/")}catch{q("Не удалось выйти из аккаунта")}});const J=a.querySelector("#trackSearchInput");J&&e.onSearchInput&&J.addEventListener("input",()=>{var j;(j=e.onSearchInput)==null||j.call(e,J.value)});const F=a.querySelector("#mobileMenuBtn"),re=a.querySelector("#mobileDrawer");F==null||F.addEventListener("click",()=>{const j=(re==null?void 0:re.classList.toggle("is-open"))??!1;F.setAttribute("aria-expanded",String(j))});const M=a.querySelector("#mobileTopupBtn");M==null||M.addEventListener("click",()=>{if(re==null||re.classList.remove("is-open"),F==null||F.setAttribute("aria-expanded","false"),!I.user){e.onOpenAuth("login");return}e.onOpenTopup()});const P=a.querySelector("#themeToggleBtn");P==null||P.addEventListener("click",()=>{const j=Yn();P.setAttribute("aria-pressed",String(j==="dark")),Kn(P)})}function cr(a,e={}){var g,N;const{publicConfig:t,user:s}=I,n=e.paymentUrl||t.paymentUrl,r=_e(n),o=_e(t.operatorTelegramUrl),d=_e(t.operatorMaxUrl),m=e.balanceKopeks!==void 0?e.balanceKopeks/100:(s==null?void 0:s.balanceRub)??0,p=e.requiredKopeks!==void 0?e.requiredKopeks/100:null;a.innerHTML=`
    <div id="topupModalBackdrop" class="modal-backdrop is-open" role="dialog" aria-modal="true" aria-labelledby="topupModalTitle">
      <div class="modal-dialog modal-dialog-sm">
        <div class="modal-head">
          <div>
            <h2 id="topupModalTitle">Пополнение баланса</h2>
            <p>Текущий баланс: <strong>${u(ye(m))}</strong></p>
          </div>
          <button id="closeTopupModalBtn" type="button" class="modal-close" aria-label="Закрыть окно">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        ${p!==null?`<div class="form-error">Для этого заказа требуется ${u(ye(p))}. Пополните баланс, чтобы продолжить.</div>`:""}

        <div class="card" style="padding: 14px; gap: 10px; background: var(--bg-elevated);">
          <div style="font-size: 13px; color: var(--text-secondary); line-height: 1.5;">
            ${u(t.paymentHint)}
          </div>
        </div>

        <div class="form-stack">
          ${r?`<a href="${u(r)}" target="_blank" rel="noopener noreferrer" class="btn-generate" style="text-decoration: none;">Перейти к оплате</a>`:""}
          ${o?`<a href="${u(o)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost" style="text-decoration: none; height: 40px;">Написать оператору в Telegram</a>`:""}
          ${d?`<a href="${u(d)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost" style="text-decoration: none; height: 40px;">Написать оператору в MAX</a>`:""}
        </div>
      </div>
    </div>
  `;const v=()=>{a.innerHTML="",document.removeEventListener("keydown",y)},y=E=>{E.key==="Escape"&&v()};document.addEventListener("keydown",y),(g=a.querySelector("#closeTopupModalBtn"))==null||g.addEventListener("click",v),(N=a.querySelector("#topupModalBackdrop"))==null||N.addEventListener("click",E=>{E.target===E.currentTarget&&v()})}var ae;(function(a){a.assertEqual=n=>{};function e(n){}a.assertIs=e;function t(n){throw new Error}a.assertNever=t,a.arrayToEnum=n=>{const r={};for(const o of n)r[o]=o;return r},a.getValidEnumValues=n=>{const r=a.objectKeys(n).filter(d=>typeof n[n[d]]!="number"),o={};for(const d of r)o[d]=n[d];return a.objectValues(o)},a.objectValues=n=>a.objectKeys(n).map(function(r){return n[r]}),a.objectKeys=typeof Object.keys=="function"?n=>Object.keys(n):n=>{const r=[];for(const o in n)Object.prototype.hasOwnProperty.call(n,o)&&r.push(o);return r},a.find=(n,r)=>{for(const o of n)if(r(o))return o},a.isInteger=typeof Number.isInteger=="function"?n=>Number.isInteger(n):n=>typeof n=="number"&&Number.isFinite(n)&&Math.floor(n)===n;function s(n,r=" | "){return n.map(o=>typeof o=="string"?`'${o}'`:o).join(r)}a.joinValues=s,a.jsonStringifyReplacer=(n,r)=>typeof r=="bigint"?r.toString():r})(ae||(ae={}));var Ks;(function(a){a.mergeShapes=(e,t)=>({...e,...t})})(Ks||(Ks={}));const $=ae.arrayToEnum(["string","nan","number","integer","float","boolean","date","bigint","symbol","function","undefined","null","array","object","unknown","promise","void","never","map","set"]),Ke=a=>{switch(typeof a){case"undefined":return $.undefined;case"string":return $.string;case"number":return Number.isNaN(a)?$.nan:$.number;case"boolean":return $.boolean;case"function":return $.function;case"bigint":return $.bigint;case"symbol":return $.symbol;case"object":return Array.isArray(a)?$.array:a===null?$.null:a.then&&typeof a.then=="function"&&a.catch&&typeof a.catch=="function"?$.promise:typeof Map<"u"&&a instanceof Map?$.map:typeof Set<"u"&&a instanceof Set?$.set:typeof Date<"u"&&a instanceof Date?$.date:$.object;default:return $.unknown}},b=ae.arrayToEnum(["invalid_type","invalid_literal","custom","invalid_union","invalid_union_discriminator","invalid_enum_value","unrecognized_keys","invalid_arguments","invalid_return_type","invalid_date","invalid_string","too_small","too_big","invalid_intersection_types","not_multiple_of","not_finite"]);class Ve extends Error{get errors(){return this.issues}constructor(e){super(),this.issues=[],this.addIssue=s=>{this.issues=[...this.issues,s]},this.addIssues=(s=[])=>{this.issues=[...this.issues,...s]};const t=new.target.prototype;Object.setPrototypeOf?Object.setPrototypeOf(this,t):this.__proto__=t,this.name="ZodError",this.issues=e}format(e){const t=e||function(r){return r.message},s={_errors:[]},n=r=>{for(const o of r.issues)if(o.code==="invalid_union")o.unionErrors.map(n);else if(o.code==="invalid_return_type")n(o.returnTypeError);else if(o.code==="invalid_arguments")n(o.argumentsError);else if(o.path.length===0)s._errors.push(t(o));else{let d=s,m=0;for(;m<o.path.length;){const p=o.path[m];m===o.path.length-1?(d[p]=d[p]||{_errors:[]},d[p]._errors.push(t(o))):d[p]=d[p]||{_errors:[]},d=d[p],m++}}};return n(this),s}static assert(e){if(!(e instanceof Ve))throw new Error(`Not a ZodError: ${e}`)}toString(){return this.message}get message(){return JSON.stringify(this.issues,ae.jsonStringifyReplacer,2)}get isEmpty(){return this.issues.length===0}flatten(e=t=>t.message){const t={},s=[];for(const n of this.issues)if(n.path.length>0){const r=n.path[0];t[r]=t[r]||[],t[r].push(e(n))}else s.push(e(n));return{formErrors:s,fieldErrors:t}}get formErrors(){return this.flatten()}}Ve.create=a=>new Ve(a);const Ya=(a,e)=>{let t;switch(a.code){case b.invalid_type:a.received===$.undefined?t="Required":t=`Expected ${a.expected}, received ${a.received}`;break;case b.invalid_literal:t=`Invalid literal value, expected ${JSON.stringify(a.expected,ae.jsonStringifyReplacer)}`;break;case b.unrecognized_keys:t=`Unrecognized key(s) in object: ${ae.joinValues(a.keys,", ")}`;break;case b.invalid_union:t="Invalid input";break;case b.invalid_union_discriminator:t=`Invalid discriminator value. Expected ${ae.joinValues(a.options)}`;break;case b.invalid_enum_value:t=`Invalid enum value. Expected ${ae.joinValues(a.options)}, received '${a.received}'`;break;case b.invalid_arguments:t="Invalid function arguments";break;case b.invalid_return_type:t="Invalid function return type";break;case b.invalid_date:t="Invalid date";break;case b.invalid_string:typeof a.validation=="object"?"includes"in a.validation?(t=`Invalid input: must include "${a.validation.includes}"`,typeof a.validation.position=="number"&&(t=`${t} at one or more positions greater than or equal to ${a.validation.position}`)):"startsWith"in a.validation?t=`Invalid input: must start with "${a.validation.startsWith}"`:"endsWith"in a.validation?t=`Invalid input: must end with "${a.validation.endsWith}"`:ae.assertNever(a.validation):a.validation!=="regex"?t=`Invalid ${a.validation}`:t="Invalid";break;case b.too_small:a.type==="array"?t=`Array must contain ${a.exact?"exactly":a.inclusive?"at least":"more than"} ${a.minimum} element(s)`:a.type==="string"?t=`String must contain ${a.exact?"exactly":a.inclusive?"at least":"over"} ${a.minimum} character(s)`:a.type==="number"?t=`Number must be ${a.exact?"exactly equal to ":a.inclusive?"greater than or equal to ":"greater than "}${a.minimum}`:a.type==="bigint"?t=`Number must be ${a.exact?"exactly equal to ":a.inclusive?"greater than or equal to ":"greater than "}${a.minimum}`:a.type==="date"?t=`Date must be ${a.exact?"exactly equal to ":a.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(a.minimum))}`:t="Invalid input";break;case b.too_big:a.type==="array"?t=`Array must contain ${a.exact?"exactly":a.inclusive?"at most":"less than"} ${a.maximum} element(s)`:a.type==="string"?t=`String must contain ${a.exact?"exactly":a.inclusive?"at most":"under"} ${a.maximum} character(s)`:a.type==="number"?t=`Number must be ${a.exact?"exactly":a.inclusive?"less than or equal to":"less than"} ${a.maximum}`:a.type==="bigint"?t=`BigInt must be ${a.exact?"exactly":a.inclusive?"less than or equal to":"less than"} ${a.maximum}`:a.type==="date"?t=`Date must be ${a.exact?"exactly":a.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(a.maximum))}`:t="Invalid input";break;case b.custom:t="Invalid input";break;case b.invalid_intersection_types:t="Intersection results could not be merged";break;case b.not_multiple_of:t=`Number must be a multiple of ${a.multipleOf}`;break;case b.not_finite:t="Number must be finite";break;default:t=e.defaultError,ae.assertNever(a)}return{message:t}};let dr=Ya;function ur(){return dr}const pr=a=>{const{data:e,path:t,errorMaps:s,issueData:n}=a,r=[...t,...n.path||[]],o={...n,path:r};if(n.message!==void 0)return{...n,path:r,message:n.message};let d="";const m=s.filter(p=>!!p).slice().reverse();for(const p of m)d=p(o,{data:e,defaultError:d}).message;return{...n,path:r,message:d}};function w(a,e){const t=ur(),s=pr({issueData:e,data:a.data,path:a.path,errorMaps:[a.common.contextualErrorMap,a.schemaErrorMap,t,t===Ya?void 0:Ya].filter(n=>!!n)});a.common.issues.push(s)}class Le{constructor(){this.value="valid"}dirty(){this.value==="valid"&&(this.value="dirty")}abort(){this.value!=="aborted"&&(this.value="aborted")}static mergeArray(e,t){const s=[];for(const n of t){if(n.status==="aborted")return D;n.status==="dirty"&&e.dirty(),s.push(n.value)}return{status:e.value,value:s}}static async mergeObjectAsync(e,t){const s=[];for(const n of t){const r=await n.key,o=await n.value;s.push({key:r,value:o})}return Le.mergeObjectSync(e,s)}static mergeObjectSync(e,t){const s={};for(const n of t){const{key:r,value:o}=n;if(r.status==="aborted"||o.status==="aborted")return D;r.status==="dirty"&&e.dirty(),o.status==="dirty"&&e.dirty(),r.value!=="__proto__"&&(typeof o.value<"u"||n.alwaysSet)&&(s[r.value]=o.value)}return{status:e.value,value:s}}}const D=Object.freeze({status:"aborted"}),Ut=a=>({status:"dirty",value:a}),Me=a=>({status:"valid",value:a}),Xs=a=>a.status==="aborted",Ys=a=>a.status==="dirty",Tt=a=>a.status==="valid",pa=a=>typeof Promise<"u"&&a instanceof Promise;var C;(function(a){a.errToObj=e=>typeof e=="string"?{message:e}:e||{},a.toString=e=>typeof e=="string"?e:e==null?void 0:e.message})(C||(C={}));class Je{constructor(e,t,s,n){this._cachedPath=[],this.parent=e,this.data=t,this._path=s,this._key=n}get path(){return this._cachedPath.length||(Array.isArray(this._key)?this._cachedPath.push(...this._path,...this._key):this._cachedPath.push(...this._path,this._key)),this._cachedPath}}const Qs=(a,e)=>{if(Tt(e))return{success:!0,data:e.value};if(!a.common.issues.length)throw new Error("Validation failed but no issues detected.");return{success:!1,get error(){if(this._error)return this._error;const t=new Ve(a.common.issues);return this._error=t,this._error}}};function z(a){if(!a)return{};const{errorMap:e,invalid_type_error:t,required_error:s,description:n}=a;if(e&&(t||s))throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);return e?{errorMap:e,description:n}:{errorMap:(o,d)=>{const{message:m}=a;return o.code==="invalid_enum_value"?{message:m??d.defaultError}:typeof d.data>"u"?{message:m??s??d.defaultError}:o.code!=="invalid_type"?{message:d.defaultError}:{message:m??t??d.defaultError}},description:n}}class Q{get description(){return this._def.description}_getType(e){return Ke(e.data)}_getOrReturnCtx(e,t){return t||{common:e.parent.common,data:e.data,parsedType:Ke(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}_processInputParams(e){return{status:new Le,ctx:{common:e.parent.common,data:e.data,parsedType:Ke(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}}_parseSync(e){const t=this._parse(e);if(pa(t))throw new Error("Synchronous parse encountered promise.");return t}_parseAsync(e){const t=this._parse(e);return Promise.resolve(t)}parse(e,t){const s=this.safeParse(e,t);if(s.success)return s.data;throw s.error}safeParse(e,t){const s={common:{issues:[],async:(t==null?void 0:t.async)??!1,contextualErrorMap:t==null?void 0:t.errorMap},path:(t==null?void 0:t.path)||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:Ke(e)},n=this._parseSync({data:e,path:s.path,parent:s});return Qs(s,n)}"~validate"(e){var s,n;const t={common:{issues:[],async:!!this["~standard"].async},path:[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:Ke(e)};if(!this["~standard"].async)try{const r=this._parseSync({data:e,path:[],parent:t});return Tt(r)?{value:r.value}:{issues:t.common.issues}}catch(r){(n=(s=r==null?void 0:r.message)==null?void 0:s.toLowerCase())!=null&&n.includes("encountered")&&(this["~standard"].async=!0),t.common={issues:[],async:!0}}return this._parseAsync({data:e,path:[],parent:t}).then(r=>Tt(r)?{value:r.value}:{issues:t.common.issues})}async parseAsync(e,t){const s=await this.safeParseAsync(e,t);if(s.success)return s.data;throw s.error}async safeParseAsync(e,t){const s={common:{issues:[],contextualErrorMap:t==null?void 0:t.errorMap,async:!0},path:(t==null?void 0:t.path)||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:Ke(e)},n=this._parse({data:e,path:s.path,parent:s}),r=await(pa(n)?n:Promise.resolve(n));return Qs(s,r)}refine(e,t){const s=n=>typeof t=="string"||typeof t>"u"?{message:t}:typeof t=="function"?t(n):t;return this._refinement((n,r)=>{const o=e(n),d=()=>r.addIssue({code:b.custom,...s(n)});return typeof Promise<"u"&&o instanceof Promise?o.then(m=>m?!0:(d(),!1)):o?!0:(d(),!1)})}refinement(e,t){return this._refinement((s,n)=>e(s)?!0:(n.addIssue(typeof t=="function"?t(s,n):t),!1))}_refinement(e){return new Ct({schema:this,typeName:V.ZodEffects,effect:{type:"refinement",refinement:e}})}superRefine(e){return this._refinement(e)}constructor(e){this.spa=this.safeParseAsync,this._def=e,this.parse=this.parse.bind(this),this.safeParse=this.safeParse.bind(this),this.parseAsync=this.parseAsync.bind(this),this.safeParseAsync=this.safeParseAsync.bind(this),this.spa=this.spa.bind(this),this.refine=this.refine.bind(this),this.refinement=this.refinement.bind(this),this.superRefine=this.superRefine.bind(this),this.optional=this.optional.bind(this),this.nullable=this.nullable.bind(this),this.nullish=this.nullish.bind(this),this.array=this.array.bind(this),this.promise=this.promise.bind(this),this.or=this.or.bind(this),this.and=this.and.bind(this),this.transform=this.transform.bind(this),this.brand=this.brand.bind(this),this.default=this.default.bind(this),this.catch=this.catch.bind(this),this.describe=this.describe.bind(this),this.pipe=this.pipe.bind(this),this.readonly=this.readonly.bind(this),this.isNullable=this.isNullable.bind(this),this.isOptional=this.isOptional.bind(this),this["~standard"]={version:1,vendor:"zod",validate:t=>this["~validate"](t)}}optional(){return Ye.create(this,this._def)}nullable(){return Et.create(this,this._def)}nullish(){return this.nullable().optional()}array(){return Fe.create(this)}promise(){return va.create(this,this._def)}or(e){return fa.create([this,e],this._def)}and(e){return ha.create(this,e,this._def)}transform(e){return new Ct({...z(this._def),schema:this,typeName:V.ZodEffects,effect:{type:"transform",transform:e}})}default(e){const t=typeof e=="function"?e:()=>e;return new ts({...z(this._def),innerType:this,defaultValue:t,typeName:V.ZodDefault})}brand(){return new Br({typeName:V.ZodBranded,type:this,...z(this._def)})}catch(e){const t=typeof e=="function"?e:()=>e;return new as({...z(this._def),innerType:this,catchValue:t,typeName:V.ZodCatch})}describe(e){const t=this.constructor;return new t({...this._def,description:e})}pipe(e){return os.create(this,e)}readonly(){return ss.create(this)}isOptional(){return this.safeParse(void 0).success}isNullable(){return this.safeParse(null).success}}const mr=/^c[^\s-]{8,}$/i,fr=/^[0-9a-z]+$/,hr=/^[0-9A-HJKMNP-TV-Z]{26}$/i,vr=/^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,gr=/^[a-z0-9_-]{21}$/i,br=/^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/,yr=/^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,xr=/^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i,kr="^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";let za;const wr=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,_r=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/,Tr=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/,Sr=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,$r=/^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,Cr=/^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/,gn="((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",Er=new RegExp(`^${gn}$`);function bn(a){let e="[0-5]\\d";a.precision?e=`${e}\\.\\d{${a.precision}}`:a.precision==null&&(e=`${e}(\\.\\d+)?`);const t=a.precision?"+":"?";return`([01]\\d|2[0-3]):[0-5]\\d(:${e})${t}`}function Lr(a){return new RegExp(`^${bn(a)}$`)}function Ar(a){let e=`${gn}T${bn(a)}`;const t=[];return t.push(a.local?"Z?":"Z"),a.offset&&t.push("([+-]\\d{2}:?\\d{2})"),e=`${e}(${t.join("|")})`,new RegExp(`^${e}$`)}function Mr(a,e){return!!((e==="v4"||!e)&&wr.test(a)||(e==="v6"||!e)&&Tr.test(a))}function Pr(a,e){if(!br.test(a))return!1;try{const[t]=a.split(".");if(!t)return!1;const s=t.replace(/-/g,"+").replace(/_/g,"/").padEnd(t.length+(4-t.length%4)%4,"="),n=JSON.parse(atob(s));return!(typeof n!="object"||n===null||"typ"in n&&(n==null?void 0:n.typ)!=="JWT"||!n.alg||e&&n.alg!==e)}catch{return!1}}function Rr(a,e){return!!((e==="v4"||!e)&&_r.test(a)||(e==="v6"||!e)&&Sr.test(a))}class Xe extends Q{_parse(e){if(this._def.coerce&&(e.data=String(e.data)),this._getType(e)!==$.string){const r=this._getOrReturnCtx(e);return w(r,{code:b.invalid_type,expected:$.string,received:r.parsedType}),D}const s=new Le;let n;for(const r of this._def.checks)if(r.kind==="min")e.data.length<r.value&&(n=this._getOrReturnCtx(e,n),w(n,{code:b.too_small,minimum:r.value,type:"string",inclusive:!0,exact:!1,message:r.message}),s.dirty());else if(r.kind==="max")e.data.length>r.value&&(n=this._getOrReturnCtx(e,n),w(n,{code:b.too_big,maximum:r.value,type:"string",inclusive:!0,exact:!1,message:r.message}),s.dirty());else if(r.kind==="length"){const o=e.data.length>r.value,d=e.data.length<r.value;(o||d)&&(n=this._getOrReturnCtx(e,n),o?w(n,{code:b.too_big,maximum:r.value,type:"string",inclusive:!0,exact:!0,message:r.message}):d&&w(n,{code:b.too_small,minimum:r.value,type:"string",inclusive:!0,exact:!0,message:r.message}),s.dirty())}else if(r.kind==="email")xr.test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"email",code:b.invalid_string,message:r.message}),s.dirty());else if(r.kind==="emoji")za||(za=new RegExp(kr,"u")),za.test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"emoji",code:b.invalid_string,message:r.message}),s.dirty());else if(r.kind==="uuid")vr.test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"uuid",code:b.invalid_string,message:r.message}),s.dirty());else if(r.kind==="nanoid")gr.test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"nanoid",code:b.invalid_string,message:r.message}),s.dirty());else if(r.kind==="cuid")mr.test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"cuid",code:b.invalid_string,message:r.message}),s.dirty());else if(r.kind==="cuid2")fr.test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"cuid2",code:b.invalid_string,message:r.message}),s.dirty());else if(r.kind==="ulid")hr.test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"ulid",code:b.invalid_string,message:r.message}),s.dirty());else if(r.kind==="url")try{new URL(e.data)}catch{n=this._getOrReturnCtx(e,n),w(n,{validation:"url",code:b.invalid_string,message:r.message}),s.dirty()}else r.kind==="regex"?(r.regex.lastIndex=0,r.regex.test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"regex",code:b.invalid_string,message:r.message}),s.dirty())):r.kind==="trim"?e.data=e.data.trim():r.kind==="includes"?e.data.includes(r.value,r.position)||(n=this._getOrReturnCtx(e,n),w(n,{code:b.invalid_string,validation:{includes:r.value,position:r.position},message:r.message}),s.dirty()):r.kind==="toLowerCase"?e.data=e.data.toLowerCase():r.kind==="toUpperCase"?e.data=e.data.toUpperCase():r.kind==="startsWith"?e.data.startsWith(r.value)||(n=this._getOrReturnCtx(e,n),w(n,{code:b.invalid_string,validation:{startsWith:r.value},message:r.message}),s.dirty()):r.kind==="endsWith"?e.data.endsWith(r.value)||(n=this._getOrReturnCtx(e,n),w(n,{code:b.invalid_string,validation:{endsWith:r.value},message:r.message}),s.dirty()):r.kind==="datetime"?Ar(r).test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{code:b.invalid_string,validation:"datetime",message:r.message}),s.dirty()):r.kind==="date"?Er.test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{code:b.invalid_string,validation:"date",message:r.message}),s.dirty()):r.kind==="time"?Lr(r).test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{code:b.invalid_string,validation:"time",message:r.message}),s.dirty()):r.kind==="duration"?yr.test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"duration",code:b.invalid_string,message:r.message}),s.dirty()):r.kind==="ip"?Mr(e.data,r.version)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"ip",code:b.invalid_string,message:r.message}),s.dirty()):r.kind==="jwt"?Pr(e.data,r.alg)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"jwt",code:b.invalid_string,message:r.message}),s.dirty()):r.kind==="cidr"?Rr(e.data,r.version)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"cidr",code:b.invalid_string,message:r.message}),s.dirty()):r.kind==="base64"?$r.test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"base64",code:b.invalid_string,message:r.message}),s.dirty()):r.kind==="base64url"?Cr.test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"base64url",code:b.invalid_string,message:r.message}),s.dirty()):ae.assertNever(r);return{status:s.value,value:e.data}}_regex(e,t,s){return this.refinement(n=>e.test(n),{validation:t,code:b.invalid_string,...C.errToObj(s)})}_addCheck(e){return new Xe({...this._def,checks:[...this._def.checks,e]})}email(e){return this._addCheck({kind:"email",...C.errToObj(e)})}url(e){return this._addCheck({kind:"url",...C.errToObj(e)})}emoji(e){return this._addCheck({kind:"emoji",...C.errToObj(e)})}uuid(e){return this._addCheck({kind:"uuid",...C.errToObj(e)})}nanoid(e){return this._addCheck({kind:"nanoid",...C.errToObj(e)})}cuid(e){return this._addCheck({kind:"cuid",...C.errToObj(e)})}cuid2(e){return this._addCheck({kind:"cuid2",...C.errToObj(e)})}ulid(e){return this._addCheck({kind:"ulid",...C.errToObj(e)})}base64(e){return this._addCheck({kind:"base64",...C.errToObj(e)})}base64url(e){return this._addCheck({kind:"base64url",...C.errToObj(e)})}jwt(e){return this._addCheck({kind:"jwt",...C.errToObj(e)})}ip(e){return this._addCheck({kind:"ip",...C.errToObj(e)})}cidr(e){return this._addCheck({kind:"cidr",...C.errToObj(e)})}datetime(e){return typeof e=="string"?this._addCheck({kind:"datetime",precision:null,offset:!1,local:!1,message:e}):this._addCheck({kind:"datetime",precision:typeof(e==null?void 0:e.precision)>"u"?null:e==null?void 0:e.precision,offset:(e==null?void 0:e.offset)??!1,local:(e==null?void 0:e.local)??!1,...C.errToObj(e==null?void 0:e.message)})}date(e){return this._addCheck({kind:"date",message:e})}time(e){return typeof e=="string"?this._addCheck({kind:"time",precision:null,message:e}):this._addCheck({kind:"time",precision:typeof(e==null?void 0:e.precision)>"u"?null:e==null?void 0:e.precision,...C.errToObj(e==null?void 0:e.message)})}duration(e){return this._addCheck({kind:"duration",...C.errToObj(e)})}regex(e,t){return this._addCheck({kind:"regex",regex:e,...C.errToObj(t)})}includes(e,t){return this._addCheck({kind:"includes",value:e,position:t==null?void 0:t.position,...C.errToObj(t==null?void 0:t.message)})}startsWith(e,t){return this._addCheck({kind:"startsWith",value:e,...C.errToObj(t)})}endsWith(e,t){return this._addCheck({kind:"endsWith",value:e,...C.errToObj(t)})}min(e,t){return this._addCheck({kind:"min",value:e,...C.errToObj(t)})}max(e,t){return this._addCheck({kind:"max",value:e,...C.errToObj(t)})}length(e,t){return this._addCheck({kind:"length",value:e,...C.errToObj(t)})}nonempty(e){return this.min(1,C.errToObj(e))}trim(){return new Xe({...this._def,checks:[...this._def.checks,{kind:"trim"}]})}toLowerCase(){return new Xe({...this._def,checks:[...this._def.checks,{kind:"toLowerCase"}]})}toUpperCase(){return new Xe({...this._def,checks:[...this._def.checks,{kind:"toUpperCase"}]})}get isDatetime(){return!!this._def.checks.find(e=>e.kind==="datetime")}get isDate(){return!!this._def.checks.find(e=>e.kind==="date")}get isTime(){return!!this._def.checks.find(e=>e.kind==="time")}get isDuration(){return!!this._def.checks.find(e=>e.kind==="duration")}get isEmail(){return!!this._def.checks.find(e=>e.kind==="email")}get isURL(){return!!this._def.checks.find(e=>e.kind==="url")}get isEmoji(){return!!this._def.checks.find(e=>e.kind==="emoji")}get isUUID(){return!!this._def.checks.find(e=>e.kind==="uuid")}get isNANOID(){return!!this._def.checks.find(e=>e.kind==="nanoid")}get isCUID(){return!!this._def.checks.find(e=>e.kind==="cuid")}get isCUID2(){return!!this._def.checks.find(e=>e.kind==="cuid2")}get isULID(){return!!this._def.checks.find(e=>e.kind==="ulid")}get isIP(){return!!this._def.checks.find(e=>e.kind==="ip")}get isCIDR(){return!!this._def.checks.find(e=>e.kind==="cidr")}get isBase64(){return!!this._def.checks.find(e=>e.kind==="base64")}get isBase64url(){return!!this._def.checks.find(e=>e.kind==="base64url")}get minLength(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxLength(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}}Xe.create=a=>new Xe({checks:[],typeName:V.ZodString,coerce:(a==null?void 0:a.coerce)??!1,...z(a)});function Or(a,e){const t=(a.toString().split(".")[1]||"").length,s=(e.toString().split(".")[1]||"").length,n=t>s?t:s,r=Number.parseInt(a.toFixed(n).replace(".","")),o=Number.parseInt(e.toFixed(n).replace(".",""));return r%o/10**n}class St extends Q{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte,this.step=this.multipleOf}_parse(e){if(this._def.coerce&&(e.data=Number(e.data)),this._getType(e)!==$.number){const r=this._getOrReturnCtx(e);return w(r,{code:b.invalid_type,expected:$.number,received:r.parsedType}),D}let s;const n=new Le;for(const r of this._def.checks)r.kind==="int"?ae.isInteger(e.data)||(s=this._getOrReturnCtx(e,s),w(s,{code:b.invalid_type,expected:"integer",received:"float",message:r.message}),n.dirty()):r.kind==="min"?(r.inclusive?e.data<r.value:e.data<=r.value)&&(s=this._getOrReturnCtx(e,s),w(s,{code:b.too_small,minimum:r.value,type:"number",inclusive:r.inclusive,exact:!1,message:r.message}),n.dirty()):r.kind==="max"?(r.inclusive?e.data>r.value:e.data>=r.value)&&(s=this._getOrReturnCtx(e,s),w(s,{code:b.too_big,maximum:r.value,type:"number",inclusive:r.inclusive,exact:!1,message:r.message}),n.dirty()):r.kind==="multipleOf"?Or(e.data,r.value)!==0&&(s=this._getOrReturnCtx(e,s),w(s,{code:b.not_multiple_of,multipleOf:r.value,message:r.message}),n.dirty()):r.kind==="finite"?Number.isFinite(e.data)||(s=this._getOrReturnCtx(e,s),w(s,{code:b.not_finite,message:r.message}),n.dirty()):ae.assertNever(r);return{status:n.value,value:e.data}}gte(e,t){return this.setLimit("min",e,!0,C.toString(t))}gt(e,t){return this.setLimit("min",e,!1,C.toString(t))}lte(e,t){return this.setLimit("max",e,!0,C.toString(t))}lt(e,t){return this.setLimit("max",e,!1,C.toString(t))}setLimit(e,t,s,n){return new St({...this._def,checks:[...this._def.checks,{kind:e,value:t,inclusive:s,message:C.toString(n)}]})}_addCheck(e){return new St({...this._def,checks:[...this._def.checks,e]})}int(e){return this._addCheck({kind:"int",message:C.toString(e)})}positive(e){return this._addCheck({kind:"min",value:0,inclusive:!1,message:C.toString(e)})}negative(e){return this._addCheck({kind:"max",value:0,inclusive:!1,message:C.toString(e)})}nonpositive(e){return this._addCheck({kind:"max",value:0,inclusive:!0,message:C.toString(e)})}nonnegative(e){return this._addCheck({kind:"min",value:0,inclusive:!0,message:C.toString(e)})}multipleOf(e,t){return this._addCheck({kind:"multipleOf",value:e,message:C.toString(t)})}finite(e){return this._addCheck({kind:"finite",message:C.toString(e)})}safe(e){return this._addCheck({kind:"min",inclusive:!0,value:Number.MIN_SAFE_INTEGER,message:C.toString(e)})._addCheck({kind:"max",inclusive:!0,value:Number.MAX_SAFE_INTEGER,message:C.toString(e)})}get minValue(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxValue(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}get isInt(){return!!this._def.checks.find(e=>e.kind==="int"||e.kind==="multipleOf"&&ae.isInteger(e.value))}get isFinite(){let e=null,t=null;for(const s of this._def.checks){if(s.kind==="finite"||s.kind==="int"||s.kind==="multipleOf")return!0;s.kind==="min"?(t===null||s.value>t)&&(t=s.value):s.kind==="max"&&(e===null||s.value<e)&&(e=s.value)}return Number.isFinite(t)&&Number.isFinite(e)}}St.create=a=>new St({checks:[],typeName:V.ZodNumber,coerce:(a==null?void 0:a.coerce)||!1,...z(a)});class Vt extends Q{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte}_parse(e){if(this._def.coerce)try{e.data=BigInt(e.data)}catch{return this._getInvalidInput(e)}if(this._getType(e)!==$.bigint)return this._getInvalidInput(e);let s;const n=new Le;for(const r of this._def.checks)r.kind==="min"?(r.inclusive?e.data<r.value:e.data<=r.value)&&(s=this._getOrReturnCtx(e,s),w(s,{code:b.too_small,type:"bigint",minimum:r.value,inclusive:r.inclusive,message:r.message}),n.dirty()):r.kind==="max"?(r.inclusive?e.data>r.value:e.data>=r.value)&&(s=this._getOrReturnCtx(e,s),w(s,{code:b.too_big,type:"bigint",maximum:r.value,inclusive:r.inclusive,message:r.message}),n.dirty()):r.kind==="multipleOf"?e.data%r.value!==BigInt(0)&&(s=this._getOrReturnCtx(e,s),w(s,{code:b.not_multiple_of,multipleOf:r.value,message:r.message}),n.dirty()):ae.assertNever(r);return{status:n.value,value:e.data}}_getInvalidInput(e){const t=this._getOrReturnCtx(e);return w(t,{code:b.invalid_type,expected:$.bigint,received:t.parsedType}),D}gte(e,t){return this.setLimit("min",e,!0,C.toString(t))}gt(e,t){return this.setLimit("min",e,!1,C.toString(t))}lte(e,t){return this.setLimit("max",e,!0,C.toString(t))}lt(e,t){return this.setLimit("max",e,!1,C.toString(t))}setLimit(e,t,s,n){return new Vt({...this._def,checks:[...this._def.checks,{kind:e,value:t,inclusive:s,message:C.toString(n)}]})}_addCheck(e){return new Vt({...this._def,checks:[...this._def.checks,e]})}positive(e){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!1,message:C.toString(e)})}negative(e){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!1,message:C.toString(e)})}nonpositive(e){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!0,message:C.toString(e)})}nonnegative(e){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!0,message:C.toString(e)})}multipleOf(e,t){return this._addCheck({kind:"multipleOf",value:e,message:C.toString(t)})}get minValue(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxValue(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}}Vt.create=a=>new Vt({checks:[],typeName:V.ZodBigInt,coerce:(a==null?void 0:a.coerce)??!1,...z(a)});class Qa extends Q{_parse(e){if(this._def.coerce&&(e.data=!!e.data),this._getType(e)!==$.boolean){const s=this._getOrReturnCtx(e);return w(s,{code:b.invalid_type,expected:$.boolean,received:s.parsedType}),D}return Me(e.data)}}Qa.create=a=>new Qa({typeName:V.ZodBoolean,coerce:(a==null?void 0:a.coerce)||!1,...z(a)});class ma extends Q{_parse(e){if(this._def.coerce&&(e.data=new Date(e.data)),this._getType(e)!==$.date){const r=this._getOrReturnCtx(e);return w(r,{code:b.invalid_type,expected:$.date,received:r.parsedType}),D}if(Number.isNaN(e.data.getTime())){const r=this._getOrReturnCtx(e);return w(r,{code:b.invalid_date}),D}const s=new Le;let n;for(const r of this._def.checks)r.kind==="min"?e.data.getTime()<r.value&&(n=this._getOrReturnCtx(e,n),w(n,{code:b.too_small,message:r.message,inclusive:!0,exact:!1,minimum:r.value,type:"date"}),s.dirty()):r.kind==="max"?e.data.getTime()>r.value&&(n=this._getOrReturnCtx(e,n),w(n,{code:b.too_big,message:r.message,inclusive:!0,exact:!1,maximum:r.value,type:"date"}),s.dirty()):ae.assertNever(r);return{status:s.value,value:new Date(e.data.getTime())}}_addCheck(e){return new ma({...this._def,checks:[...this._def.checks,e]})}min(e,t){return this._addCheck({kind:"min",value:e.getTime(),message:C.toString(t)})}max(e,t){return this._addCheck({kind:"max",value:e.getTime(),message:C.toString(t)})}get minDate(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e!=null?new Date(e):null}get maxDate(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e!=null?new Date(e):null}}ma.create=a=>new ma({checks:[],coerce:(a==null?void 0:a.coerce)||!1,typeName:V.ZodDate,...z(a)});class Js extends Q{_parse(e){if(this._getType(e)!==$.symbol){const s=this._getOrReturnCtx(e);return w(s,{code:b.invalid_type,expected:$.symbol,received:s.parsedType}),D}return Me(e.data)}}Js.create=a=>new Js({typeName:V.ZodSymbol,...z(a)});class en extends Q{_parse(e){if(this._getType(e)!==$.undefined){const s=this._getOrReturnCtx(e);return w(s,{code:b.invalid_type,expected:$.undefined,received:s.parsedType}),D}return Me(e.data)}}en.create=a=>new en({typeName:V.ZodUndefined,...z(a)});class tn extends Q{_parse(e){if(this._getType(e)!==$.null){const s=this._getOrReturnCtx(e);return w(s,{code:b.invalid_type,expected:$.null,received:s.parsedType}),D}return Me(e.data)}}tn.create=a=>new tn({typeName:V.ZodNull,...z(a)});class an extends Q{constructor(){super(...arguments),this._any=!0}_parse(e){return Me(e.data)}}an.create=a=>new an({typeName:V.ZodAny,...z(a)});class sn extends Q{constructor(){super(...arguments),this._unknown=!0}_parse(e){return Me(e.data)}}sn.create=a=>new sn({typeName:V.ZodUnknown,...z(a)});class et extends Q{_parse(e){const t=this._getOrReturnCtx(e);return w(t,{code:b.invalid_type,expected:$.never,received:t.parsedType}),D}}et.create=a=>new et({typeName:V.ZodNever,...z(a)});class nn extends Q{_parse(e){if(this._getType(e)!==$.undefined){const s=this._getOrReturnCtx(e);return w(s,{code:b.invalid_type,expected:$.void,received:s.parsedType}),D}return Me(e.data)}}nn.create=a=>new nn({typeName:V.ZodVoid,...z(a)});class Fe extends Q{_parse(e){const{ctx:t,status:s}=this._processInputParams(e),n=this._def;if(t.parsedType!==$.array)return w(t,{code:b.invalid_type,expected:$.array,received:t.parsedType}),D;if(n.exactLength!==null){const o=t.data.length>n.exactLength.value,d=t.data.length<n.exactLength.value;(o||d)&&(w(t,{code:o?b.too_big:b.too_small,minimum:d?n.exactLength.value:void 0,maximum:o?n.exactLength.value:void 0,type:"array",inclusive:!0,exact:!0,message:n.exactLength.message}),s.dirty())}if(n.minLength!==null&&t.data.length<n.minLength.value&&(w(t,{code:b.too_small,minimum:n.minLength.value,type:"array",inclusive:!0,exact:!1,message:n.minLength.message}),s.dirty()),n.maxLength!==null&&t.data.length>n.maxLength.value&&(w(t,{code:b.too_big,maximum:n.maxLength.value,type:"array",inclusive:!0,exact:!1,message:n.maxLength.message}),s.dirty()),t.common.async)return Promise.all([...t.data].map((o,d)=>n.type._parseAsync(new Je(t,o,t.path,d)))).then(o=>Le.mergeArray(s,o));const r=[...t.data].map((o,d)=>n.type._parseSync(new Je(t,o,t.path,d)));return Le.mergeArray(s,r)}get element(){return this._def.type}min(e,t){return new Fe({...this._def,minLength:{value:e,message:C.toString(t)}})}max(e,t){return new Fe({...this._def,maxLength:{value:e,message:C.toString(t)}})}length(e,t){return new Fe({...this._def,exactLength:{value:e,message:C.toString(t)}})}nonempty(e){return this.min(1,e)}}Fe.create=(a,e)=>new Fe({type:a,minLength:null,maxLength:null,exactLength:null,typeName:V.ZodArray,...z(e)});function _t(a){if(a instanceof fe){const e={};for(const t in a.shape){const s=a.shape[t];e[t]=Ye.create(_t(s))}return new fe({...a._def,shape:()=>e})}else return a instanceof Fe?new Fe({...a._def,type:_t(a.element)}):a instanceof Ye?Ye.create(_t(a.unwrap())):a instanceof Et?Et.create(_t(a.unwrap())):a instanceof ct?ct.create(a.items.map(e=>_t(e))):a}class fe extends Q{constructor(){super(...arguments),this._cached=null,this.nonstrict=this.passthrough,this.augment=this.extend}_getCached(){if(this._cached!==null)return this._cached;const e=this._def.shape(),t=ae.objectKeys(e);return this._cached={shape:e,keys:t},this._cached}_parse(e){if(this._getType(e)!==$.object){const p=this._getOrReturnCtx(e);return w(p,{code:b.invalid_type,expected:$.object,received:p.parsedType}),D}const{status:s,ctx:n}=this._processInputParams(e),{shape:r,keys:o}=this._getCached(),d=[];if(!(this._def.catchall instanceof et&&this._def.unknownKeys==="strip"))for(const p in n.data)o.includes(p)||d.push(p);const m=[];for(const p of o){const v=r[p],y=n.data[p];m.push({key:{status:"valid",value:p},value:v._parse(new Je(n,y,n.path,p)),alwaysSet:p in n.data})}if(this._def.catchall instanceof et){const p=this._def.unknownKeys;if(p==="passthrough")for(const v of d)m.push({key:{status:"valid",value:v},value:{status:"valid",value:n.data[v]}});else if(p==="strict")d.length>0&&(w(n,{code:b.unrecognized_keys,keys:d}),s.dirty());else if(p!=="strip")throw new Error("Internal ZodObject error: invalid unknownKeys value.")}else{const p=this._def.catchall;for(const v of d){const y=n.data[v];m.push({key:{status:"valid",value:v},value:p._parse(new Je(n,y,n.path,v)),alwaysSet:v in n.data})}}return n.common.async?Promise.resolve().then(async()=>{const p=[];for(const v of m){const y=await v.key,g=await v.value;p.push({key:y,value:g,alwaysSet:v.alwaysSet})}return p}).then(p=>Le.mergeObjectSync(s,p)):Le.mergeObjectSync(s,m)}get shape(){return this._def.shape()}strict(e){return C.errToObj,new fe({...this._def,unknownKeys:"strict",...e!==void 0?{errorMap:(t,s)=>{var r,o;const n=((o=(r=this._def).errorMap)==null?void 0:o.call(r,t,s).message)??s.defaultError;return t.code==="unrecognized_keys"?{message:C.errToObj(e).message??n}:{message:n}}}:{}})}strip(){return new fe({...this._def,unknownKeys:"strip"})}passthrough(){return new fe({...this._def,unknownKeys:"passthrough"})}extend(e){return new fe({...this._def,shape:()=>({...this._def.shape(),...e})})}merge(e){return new fe({unknownKeys:e._def.unknownKeys,catchall:e._def.catchall,shape:()=>({...this._def.shape(),...e._def.shape()}),typeName:V.ZodObject})}setKey(e,t){return this.augment({[e]:t})}catchall(e){return new fe({...this._def,catchall:e})}pick(e){const t={};for(const s of ae.objectKeys(e))e[s]&&this.shape[s]&&(t[s]=this.shape[s]);return new fe({...this._def,shape:()=>t})}omit(e){const t={};for(const s of ae.objectKeys(this.shape))e[s]||(t[s]=this.shape[s]);return new fe({...this._def,shape:()=>t})}deepPartial(){return _t(this)}partial(e){const t={};for(const s of ae.objectKeys(this.shape)){const n=this.shape[s];e&&!e[s]?t[s]=n:t[s]=n.optional()}return new fe({...this._def,shape:()=>t})}required(e){const t={};for(const s of ae.objectKeys(this.shape))if(e&&!e[s])t[s]=this.shape[s];else{let r=this.shape[s];for(;r instanceof Ye;)r=r._def.innerType;t[s]=r}return new fe({...this._def,shape:()=>t})}keyof(){return yn(ae.objectKeys(this.shape))}}fe.create=(a,e)=>new fe({shape:()=>a,unknownKeys:"strip",catchall:et.create(),typeName:V.ZodObject,...z(e)});fe.strictCreate=(a,e)=>new fe({shape:()=>a,unknownKeys:"strict",catchall:et.create(),typeName:V.ZodObject,...z(e)});fe.lazycreate=(a,e)=>new fe({shape:a,unknownKeys:"strip",catchall:et.create(),typeName:V.ZodObject,...z(e)});class fa extends Q{_parse(e){const{ctx:t}=this._processInputParams(e),s=this._def.options;function n(r){for(const d of r)if(d.result.status==="valid")return d.result;for(const d of r)if(d.result.status==="dirty")return t.common.issues.push(...d.ctx.common.issues),d.result;const o=r.map(d=>new Ve(d.ctx.common.issues));return w(t,{code:b.invalid_union,unionErrors:o}),D}if(t.common.async)return Promise.all(s.map(async r=>{const o={...t,common:{...t.common,issues:[]},parent:null};return{result:await r._parseAsync({data:t.data,path:t.path,parent:o}),ctx:o}})).then(n);{let r;const o=[];for(const m of s){const p={...t,common:{...t.common,issues:[]},parent:null},v=m._parseSync({data:t.data,path:t.path,parent:p});if(v.status==="valid")return v;v.status==="dirty"&&!r&&(r={result:v,ctx:p}),p.common.issues.length&&o.push(p.common.issues)}if(r)return t.common.issues.push(...r.ctx.common.issues),r.result;const d=o.map(m=>new Ve(m));return w(t,{code:b.invalid_union,unionErrors:d}),D}}get options(){return this._def.options}}fa.create=(a,e)=>new fa({options:a,typeName:V.ZodUnion,...z(e)});function Ja(a,e){const t=Ke(a),s=Ke(e);if(a===e)return{valid:!0,data:a};if(t===$.object&&s===$.object){const n=ae.objectKeys(e),r=ae.objectKeys(a).filter(d=>n.indexOf(d)!==-1),o={...a,...e};for(const d of r){const m=Ja(a[d],e[d]);if(!m.valid)return{valid:!1};o[d]=m.data}return{valid:!0,data:o}}else if(t===$.array&&s===$.array){if(a.length!==e.length)return{valid:!1};const n=[];for(let r=0;r<a.length;r++){const o=a[r],d=e[r],m=Ja(o,d);if(!m.valid)return{valid:!1};n.push(m.data)}return{valid:!0,data:n}}else return t===$.date&&s===$.date&&+a==+e?{valid:!0,data:a}:{valid:!1}}class ha extends Q{_parse(e){const{status:t,ctx:s}=this._processInputParams(e),n=(r,o)=>{if(Xs(r)||Xs(o))return D;const d=Ja(r.value,o.value);return d.valid?((Ys(r)||Ys(o))&&t.dirty(),{status:t.value,value:d.data}):(w(s,{code:b.invalid_intersection_types}),D)};return s.common.async?Promise.all([this._def.left._parseAsync({data:s.data,path:s.path,parent:s}),this._def.right._parseAsync({data:s.data,path:s.path,parent:s})]).then(([r,o])=>n(r,o)):n(this._def.left._parseSync({data:s.data,path:s.path,parent:s}),this._def.right._parseSync({data:s.data,path:s.path,parent:s}))}}ha.create=(a,e,t)=>new ha({left:a,right:e,typeName:V.ZodIntersection,...z(t)});class ct extends Q{_parse(e){const{status:t,ctx:s}=this._processInputParams(e);if(s.parsedType!==$.array)return w(s,{code:b.invalid_type,expected:$.array,received:s.parsedType}),D;if(s.data.length<this._def.items.length)return w(s,{code:b.too_small,minimum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),D;!this._def.rest&&s.data.length>this._def.items.length&&(w(s,{code:b.too_big,maximum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),t.dirty());const r=[...s.data].map((o,d)=>{const m=this._def.items[d]||this._def.rest;return m?m._parse(new Je(s,o,s.path,d)):null}).filter(o=>!!o);return s.common.async?Promise.all(r).then(o=>Le.mergeArray(t,o)):Le.mergeArray(t,r)}get items(){return this._def.items}rest(e){return new ct({...this._def,rest:e})}}ct.create=(a,e)=>{if(!Array.isArray(a))throw new Error("You must pass an array of schemas to z.tuple([ ... ])");return new ct({items:a,typeName:V.ZodTuple,rest:null,...z(e)})};class rn extends Q{get keySchema(){return this._def.keyType}get valueSchema(){return this._def.valueType}_parse(e){const{status:t,ctx:s}=this._processInputParams(e);if(s.parsedType!==$.map)return w(s,{code:b.invalid_type,expected:$.map,received:s.parsedType}),D;const n=this._def.keyType,r=this._def.valueType,o=[...s.data.entries()].map(([d,m],p)=>({key:n._parse(new Je(s,d,s.path,[p,"key"])),value:r._parse(new Je(s,m,s.path,[p,"value"]))}));if(s.common.async){const d=new Map;return Promise.resolve().then(async()=>{for(const m of o){const p=await m.key,v=await m.value;if(p.status==="aborted"||v.status==="aborted")return D;(p.status==="dirty"||v.status==="dirty")&&t.dirty(),d.set(p.value,v.value)}return{status:t.value,value:d}})}else{const d=new Map;for(const m of o){const p=m.key,v=m.value;if(p.status==="aborted"||v.status==="aborted")return D;(p.status==="dirty"||v.status==="dirty")&&t.dirty(),d.set(p.value,v.value)}return{status:t.value,value:d}}}}rn.create=(a,e,t)=>new rn({valueType:e,keyType:a,typeName:V.ZodMap,...z(t)});class Zt extends Q{_parse(e){const{status:t,ctx:s}=this._processInputParams(e);if(s.parsedType!==$.set)return w(s,{code:b.invalid_type,expected:$.set,received:s.parsedType}),D;const n=this._def;n.minSize!==null&&s.data.size<n.minSize.value&&(w(s,{code:b.too_small,minimum:n.minSize.value,type:"set",inclusive:!0,exact:!1,message:n.minSize.message}),t.dirty()),n.maxSize!==null&&s.data.size>n.maxSize.value&&(w(s,{code:b.too_big,maximum:n.maxSize.value,type:"set",inclusive:!0,exact:!1,message:n.maxSize.message}),t.dirty());const r=this._def.valueType;function o(m){const p=new Set;for(const v of m){if(v.status==="aborted")return D;v.status==="dirty"&&t.dirty(),p.add(v.value)}return{status:t.value,value:p}}const d=[...s.data.values()].map((m,p)=>r._parse(new Je(s,m,s.path,p)));return s.common.async?Promise.all(d).then(m=>o(m)):o(d)}min(e,t){return new Zt({...this._def,minSize:{value:e,message:C.toString(t)}})}max(e,t){return new Zt({...this._def,maxSize:{value:e,message:C.toString(t)}})}size(e,t){return this.min(e,t).max(e,t)}nonempty(e){return this.min(1,e)}}Zt.create=(a,e)=>new Zt({valueType:a,minSize:null,maxSize:null,typeName:V.ZodSet,...z(e)});class on extends Q{get schema(){return this._def.getter()}_parse(e){const{ctx:t}=this._processInputParams(e);return this._def.getter()._parse({data:t.data,path:t.path,parent:t})}}on.create=(a,e)=>new on({getter:a,typeName:V.ZodLazy,...z(e)});class es extends Q{_parse(e){if(e.data!==this._def.value){const t=this._getOrReturnCtx(e);return w(t,{received:t.data,code:b.invalid_literal,expected:this._def.value}),D}return{status:"valid",value:e.data}}get value(){return this._def.value}}es.create=(a,e)=>new es({value:a,typeName:V.ZodLiteral,...z(e)});function yn(a,e){return new $t({values:a,typeName:V.ZodEnum,...z(e)})}class $t extends Q{_parse(e){if(typeof e.data!="string"){const t=this._getOrReturnCtx(e),s=this._def.values;return w(t,{expected:ae.joinValues(s),received:t.parsedType,code:b.invalid_type}),D}if(this._cache||(this._cache=new Set(this._def.values)),!this._cache.has(e.data)){const t=this._getOrReturnCtx(e),s=this._def.values;return w(t,{received:t.data,code:b.invalid_enum_value,options:s}),D}return Me(e.data)}get options(){return this._def.values}get enum(){const e={};for(const t of this._def.values)e[t]=t;return e}get Values(){const e={};for(const t of this._def.values)e[t]=t;return e}get Enum(){const e={};for(const t of this._def.values)e[t]=t;return e}extract(e,t=this._def){return $t.create(e,{...this._def,...t})}exclude(e,t=this._def){return $t.create(this.options.filter(s=>!e.includes(s)),{...this._def,...t})}}$t.create=yn;class ln extends Q{_parse(e){const t=ae.getValidEnumValues(this._def.values),s=this._getOrReturnCtx(e);if(s.parsedType!==$.string&&s.parsedType!==$.number){const n=ae.objectValues(t);return w(s,{expected:ae.joinValues(n),received:s.parsedType,code:b.invalid_type}),D}if(this._cache||(this._cache=new Set(ae.getValidEnumValues(this._def.values))),!this._cache.has(e.data)){const n=ae.objectValues(t);return w(s,{received:s.data,code:b.invalid_enum_value,options:n}),D}return Me(e.data)}get enum(){return this._def.values}}ln.create=(a,e)=>new ln({values:a,typeName:V.ZodNativeEnum,...z(e)});class va extends Q{unwrap(){return this._def.type}_parse(e){const{ctx:t}=this._processInputParams(e);if(t.parsedType!==$.promise&&t.common.async===!1)return w(t,{code:b.invalid_type,expected:$.promise,received:t.parsedType}),D;const s=t.parsedType===$.promise?t.data:Promise.resolve(t.data);return Me(s.then(n=>this._def.type.parseAsync(n,{path:t.path,errorMap:t.common.contextualErrorMap})))}}va.create=(a,e)=>new va({type:a,typeName:V.ZodPromise,...z(e)});class Ct extends Q{innerType(){return this._def.schema}sourceType(){return this._def.schema._def.typeName===V.ZodEffects?this._def.schema.sourceType():this._def.schema}_parse(e){const{status:t,ctx:s}=this._processInputParams(e),n=this._def.effect||null,r={addIssue:o=>{w(s,o),o.fatal?t.abort():t.dirty()},get path(){return s.path}};if(r.addIssue=r.addIssue.bind(r),n.type==="preprocess"){const o=n.transform(s.data,r);if(s.common.async)return Promise.resolve(o).then(async d=>{if(t.value==="aborted")return D;const m=await this._def.schema._parseAsync({data:d,path:s.path,parent:s});return m.status==="aborted"?D:m.status==="dirty"||t.value==="dirty"?Ut(m.value):m});{if(t.value==="aborted")return D;const d=this._def.schema._parseSync({data:o,path:s.path,parent:s});return d.status==="aborted"?D:d.status==="dirty"||t.value==="dirty"?Ut(d.value):d}}if(n.type==="refinement"){const o=d=>{const m=n.refinement(d,r);if(s.common.async)return Promise.resolve(m);if(m instanceof Promise)throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");return d};if(s.common.async===!1){const d=this._def.schema._parseSync({data:s.data,path:s.path,parent:s});return d.status==="aborted"?D:(d.status==="dirty"&&t.dirty(),o(d.value),{status:t.value,value:d.value})}else return this._def.schema._parseAsync({data:s.data,path:s.path,parent:s}).then(d=>d.status==="aborted"?D:(d.status==="dirty"&&t.dirty(),o(d.value).then(()=>({status:t.value,value:d.value}))))}if(n.type==="transform")if(s.common.async===!1){const o=this._def.schema._parseSync({data:s.data,path:s.path,parent:s});if(!Tt(o))return D;const d=n.transform(o.value,r);if(d instanceof Promise)throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");return{status:t.value,value:d}}else return this._def.schema._parseAsync({data:s.data,path:s.path,parent:s}).then(o=>Tt(o)?Promise.resolve(n.transform(o.value,r)).then(d=>({status:t.value,value:d})):D);ae.assertNever(n)}}Ct.create=(a,e,t)=>new Ct({schema:a,typeName:V.ZodEffects,effect:e,...z(t)});Ct.createWithPreprocess=(a,e,t)=>new Ct({schema:e,effect:{type:"preprocess",transform:a},typeName:V.ZodEffects,...z(t)});class Ye extends Q{_parse(e){return this._getType(e)===$.undefined?Me(void 0):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}}Ye.create=(a,e)=>new Ye({innerType:a,typeName:V.ZodOptional,...z(e)});class Et extends Q{_parse(e){return this._getType(e)===$.null?Me(null):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}}Et.create=(a,e)=>new Et({innerType:a,typeName:V.ZodNullable,...z(e)});class ts extends Q{_parse(e){const{ctx:t}=this._processInputParams(e);let s=t.data;return t.parsedType===$.undefined&&(s=this._def.defaultValue()),this._def.innerType._parse({data:s,path:t.path,parent:t})}removeDefault(){return this._def.innerType}}ts.create=(a,e)=>new ts({innerType:a,typeName:V.ZodDefault,defaultValue:typeof e.default=="function"?e.default:()=>e.default,...z(e)});class as extends Q{_parse(e){const{ctx:t}=this._processInputParams(e),s={...t,common:{...t.common,issues:[]}},n=this._def.innerType._parse({data:s.data,path:s.path,parent:{...s}});return pa(n)?n.then(r=>({status:"valid",value:r.status==="valid"?r.value:this._def.catchValue({get error(){return new Ve(s.common.issues)},input:s.data})})):{status:"valid",value:n.status==="valid"?n.value:this._def.catchValue({get error(){return new Ve(s.common.issues)},input:s.data})}}removeCatch(){return this._def.innerType}}as.create=(a,e)=>new as({innerType:a,typeName:V.ZodCatch,catchValue:typeof e.catch=="function"?e.catch:()=>e.catch,...z(e)});class cn extends Q{_parse(e){if(this._getType(e)!==$.nan){const s=this._getOrReturnCtx(e);return w(s,{code:b.invalid_type,expected:$.nan,received:s.parsedType}),D}return{status:"valid",value:e.data}}}cn.create=a=>new cn({typeName:V.ZodNaN,...z(a)});class Br extends Q{_parse(e){const{ctx:t}=this._processInputParams(e),s=t.data;return this._def.type._parse({data:s,path:t.path,parent:t})}unwrap(){return this._def.type}}class os extends Q{_parse(e){const{status:t,ctx:s}=this._processInputParams(e);if(s.common.async)return(async()=>{const r=await this._def.in._parseAsync({data:s.data,path:s.path,parent:s});return r.status==="aborted"?D:r.status==="dirty"?(t.dirty(),Ut(r.value)):this._def.out._parseAsync({data:r.value,path:s.path,parent:s})})();{const n=this._def.in._parseSync({data:s.data,path:s.path,parent:s});return n.status==="aborted"?D:n.status==="dirty"?(t.dirty(),{status:"dirty",value:n.value}):this._def.out._parseSync({data:n.value,path:s.path,parent:s})}}static create(e,t){return new os({in:e,out:t,typeName:V.ZodPipeline})}}class ss extends Q{_parse(e){const t=this._def.innerType._parse(e),s=n=>(Tt(n)&&(n.value=Object.freeze(n.value)),n);return pa(t)?t.then(n=>s(n)):s(t)}unwrap(){return this._def.innerType}}ss.create=(a,e)=>new ss({innerType:a,typeName:V.ZodReadonly,...z(e)});var V;(function(a){a.ZodString="ZodString",a.ZodNumber="ZodNumber",a.ZodNaN="ZodNaN",a.ZodBigInt="ZodBigInt",a.ZodBoolean="ZodBoolean",a.ZodDate="ZodDate",a.ZodSymbol="ZodSymbol",a.ZodUndefined="ZodUndefined",a.ZodNull="ZodNull",a.ZodAny="ZodAny",a.ZodUnknown="ZodUnknown",a.ZodNever="ZodNever",a.ZodVoid="ZodVoid",a.ZodArray="ZodArray",a.ZodObject="ZodObject",a.ZodUnion="ZodUnion",a.ZodDiscriminatedUnion="ZodDiscriminatedUnion",a.ZodIntersection="ZodIntersection",a.ZodTuple="ZodTuple",a.ZodRecord="ZodRecord",a.ZodMap="ZodMap",a.ZodSet="ZodSet",a.ZodFunction="ZodFunction",a.ZodLazy="ZodLazy",a.ZodLiteral="ZodLiteral",a.ZodEnum="ZodEnum",a.ZodEffects="ZodEffects",a.ZodNativeEnum="ZodNativeEnum",a.ZodOptional="ZodOptional",a.ZodNullable="ZodNullable",a.ZodDefault="ZodDefault",a.ZodCatch="ZodCatch",a.ZodPromise="ZodPromise",a.ZodBranded="ZodBranded",a.ZodPipeline="ZodPipeline",a.ZodReadonly="ZodReadonly"})(V||(V={}));const T=Xe.create,W=St.create,ya=Qa.create;et.create;Fe.create;const be=fe.create;fa.create;ha.create;ct.create;const qr=es.create,tt=$t.create;va.create;Ye.create;Et.create;const ls=tt(["poem","song","clip"]),xn=tt(["manual","stub","ai_live"]),Nr=tt(["text","audio","video"]);be({mode:ls,provider:T(),configured:ya(),label:T()});const kn=tt(["pending","processing","ready","failed"]),Ir=tt(["topup","charge","refund","admin_adjust"]),Ur=tt(["user","admin"]);be({id:T(),email:T().email(),displayName:T(),role:Ur,balanceKopeks:W().int().nonnegative(),balanceRub:W(),acceptedLegalAt:W().int(),createdAt:W().int()});const wn=tt(["per_word","fixed"]),Fr=be({pricingMode:wn.default("per_word"),wordPrice:W().min(0).max(1e4),minWords:W().int().min(0).max(1e4),minOrderRub:W().min(0).max(1e5),maxOrderRub:W().min(0).max(1e6).default(0),coefPoem:W().min(0).max(1e5),coefSong:W().min(0).max(1e5),coefClip:W().min(0).max(1e5),updatedAt:W().int()});be({brandName:T(),operatorTelegramUrl:T(),operatorMaxUrl:T().default("https://max.ru"),paymentUrl:T(),paymentHint:T(),contactEmail:T(),legalEntity:T(),legalDetails:T().default(""),generationMode:xn.default("stub"),calculator:Fr});be({id:T(),question:T(),answer:T(),sortOrder:W().int(),isPublished:ya()});const _n=be({genre:T().trim().min(1).max(60).optional(),mood:T().trim().min(1).max(60).optional(),voice:T().trim().min(1).max(60).optional(),format:tt(["16:9","9:16"]).optional()});be({id:T(),userId:T(),userEmail:T().optional(),mode:ls,title:T(),prompt:T(),wordCount:W().int().nonnegative(),appliedCoef:W().nonnegative(),costKopeks:W().int().nonnegative(),costRub:W().nonnegative(),params:_n,status:kn,resultText:T().nullable(),resultUrl:T().nullable(),providerName:T().nullable().default(null),externalJobId:T().nullable().default(null),errorMessage:T().nullable().default(null),mediaType:Nr.nullable().default(null),mediaMime:T().nullable().default(null),progressPct:W().int().min(0).max(100).default(0),createdAt:W().int(),updatedAt:W().int()});be({id:T(),userId:T(),orderId:T().nullable(),type:Ir,amountKopeks:W().int(),amountRub:W(),balanceAfterKopeks:W().int(),balanceAfterRub:W(),comment:T(),createdBy:T(),createdAt:W().int()});be({id:T(),adminId:T(),adminEmail:T().optional(),action:T(),targetId:T().nullable(),payloadJson:T(),createdAt:W().int()});const jr=be({email:T().trim().email("Введите корректный email").max(160),password:T().min(6,"Пароль должен быть не короче 6 символов").max(128),displayName:T().trim().min(2,"Имя должно быть не короче 2 символов").max(80),acceptLegal:qr(!0,{errorMap:()=>({message:"Необходимо принять Пользовательское соглашение и Политику конфиденциальности"})})}),Dr=be({email:T().trim().email("Введите корректный email").max(160),password:T().min(1,"Введите пароль").max(128)});be({currentPassword:T().min(1,"Введите текущий пароль").max(128),newPassword:T().min(8,"Новый пароль должен быть не короче 8 символов").max(128)});const Vr=be({mode:ls,title:T().trim().min(1).max(120).optional(),prompt:T().trim().min(2,"Введите текст или описание идеи").max(4e3),params:_n.default({})}),Zr=be({brandName:T().trim().min(1).max(80),paymentUrl:T().trim().min(1).max(500),paymentHint:T().trim().min(1).max(500),operatorTelegramUrl:T().trim().min(1).max(300),operatorMaxUrl:T().trim().max(300).optional(),contactEmail:T().trim().email().max(160),legalEntity:T().trim().min(2).max(200),legalDetails:T().trim().max(2e3).optional(),generationMode:xn.optional()}),zr=be({pricingMode:wn.default("per_word"),wordPrice:W().min(0).max(1e4),minWords:W().int().min(0).max(1e4),minOrderRub:W().min(0).max(1e5),maxOrderRub:W().min(0).max(1e6).default(0),coefPoem:W().min(0).max(1e5),coefSong:W().min(0).max(1e5),coefClip:W().min(0).max(1e5)}),Hr=be({amountRub:W().refine(a=>a!==0&&Math.abs(a)<=1e6,{message:"Сумма должна быть не равна 0 и в пределах ±1 000 000 ₽"}),comment:T().trim().min(2,"Укажите комментарий").max(300)}),Wr=be({status:kn,resultText:T().trim().max(1e4).nullable().optional(),resultUrl:T().trim().max(500).nullable().optional(),refundOnFail:ya().optional().default(!1)}),Gr=be({question:T().trim().min(3).max(300),answer:T().trim().min(3).max(4e3),sortOrder:W().int().min(0).max(1e4).default(10),isPublished:ya().default(!0)}),xa={bpm:118,key:"Am",cover:"/kwork-demos/zvukkadr-v2/img/cover1.jpg",accent:"#F5C518",scale:[220,246.94,261.63,293.66,329.63,349.23,392],bass:[110,87.31,98,82.41],pattern:"pop"},cs={Поп:xa,Рэп:{bpm:94,key:"Cm",cover:"/kwork-demos/zvukkadr-v2/img/cover2.jpg",accent:"#9D7BFF",scale:[261.63,293.66,311.13,349.23,392,415.3,466.16],bass:[65.41,65.41,77.78,58.27],pattern:"rap"},Рок:{bpm:132,key:"Em",cover:"/kwork-demos/zvukkadr-v2/img/cover3.jpg",accent:"#29C7D9",scale:[329.63,369.99,392,440,493.88,523.25,587.33],bass:[82.41,98,110,73.42],pattern:"rock"},Шансон:{bpm:96,key:"Dm",cover:"/kwork-demos/zvukkadr-v2/img/cover1.jpg",accent:"#F59E0B",scale:[293.66,329.63,349.23,392,440,466.16,523.25],bass:[73.42,87.31,98,110],pattern:"chanson"},Синтвейв:{bpm:108,key:"Fm",cover:"/kwork-demos/zvukkadr-v2/img/cover2.jpg",accent:"#C084FC",scale:[349.23,392,415.3,466.16,523.25,554.37,622.25],bass:[87.31,69.3,77.78,65.41],pattern:"synthwave"}};function Tn(a,e){const t=[];let s=a*9301+49297;for(let n=0;n<e;n++){s=(s*9301+49297)%233280;const r=s/233280,o=n/e,d=o<.1?.35+o*4:o<.28?.58+Math.sin(o*24)*.14:o<.54?.85+Math.sin(o*36)*.12:o<.68?.52+Math.cos(o*20)*.12:o<.9?.92+Math.sin(o*40)*.08:Math.max(.22,(1-o)*7.5),m=Math.min(1,Math.max(.14,d*(.52+r*.56)));t.push(Number(m.toFixed(3)))}return t}class Kr{constructor(e){Ae(this,"ctx",null);Ae(this,"masterGain",null);Ae(this,"analyser",null);Ae(this,"freqData",null);Ae(this,"stepTimer",null);Ae(this,"noiseBuffer",null);Ae(this,"cb");Ae(this,"stepIndex",0);this.cb=e}init(){if(this.ctx)return;const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.analyser=this.ctx.createAnalyser(),this.analyser.fftSize=128,this.analyser.smoothingTimeConstant=.78,this.freqData=new Uint8Array(new ArrayBuffer(this.analyser.frequencyBinCount));const t=this.ctx.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=4,this.masterGain.connect(t),t.connect(this.analyser),this.analyser.connect(this.ctx.destination);const s=Math.floor(this.ctx.sampleRate*.25);this.noiseBuffer=this.ctx.createBuffer(1,s,this.ctx.sampleRate);const n=this.noiseBuffer.getChannelData(0);for(let r=0;r<s;r++)n[r]=Math.random()*2-1;this.applyVolume()}applyVolume(){if(!this.masterGain||!this.ctx)return;const e=this.cb.isMuted()||!this.cb.isAudioLaneEnabled()?0:this.cb.getVolume()*.42;this.masterGain.gain.setTargetAtTime(e,this.ctx.currentTime,.03)}start(e){if(this.init(),!this.ctx)return;this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.stop(),this.applyVolume();const t=60/e.bpm/4*1e3;this.syncTime(this.cb.getCurrentTime(),e.bpm),this.triggerStep(e),this.stepTimer=setInterval(()=>{if(this.cb.isPlaying()){if(this.cb.getTrimRange){const s=this.cb.getTrimRange(),n=this.cb.getCurrentTime();if(n<s.start-.05||n>s.end+.05)return}this.triggerStep(this.cb.getActiveTrack())}},t)}syncTime(e,t){this.stepIndex=Math.max(0,Math.floor(e*(t/60)*4))%64}stop(){this.stepTimer!==null&&(clearInterval(this.stepTimer),this.stepTimer=null)}destroy(){this.stop(),this.ctx&&(this.ctx.close().catch(()=>{}),this.ctx=null,this.masterGain=null,this.analyser=null,this.freqData=null)}triggerStep(e){if(!this.ctx||!this.masterGain)return;const t=cs[e.genre]??xa,s=this.ctx.currentTime,n=this.stepIndex%16,r=Math.floor(this.stepIndex/16)%4,o=60/e.bpm/4,d=t.pattern,m=d==="pop"?[0,4,8,12]:d==="rap"?[0,7,10]:d==="rock"?[0,3,6,8,11]:d==="chanson"?[0,8]:[0,4,8,12],p=d==="rap"?[8]:[4,12],v=d==="rap"?[0,2,4,6,8,9,10,12,14,15]:d==="chanson"?[2,6,10,14]:[0,2,4,6,8,10,12,14];m.includes(n)&&this.playKick(s,d==="rap"?135:155,d==="rap"?.34:.22),p.includes(n)&&this.playSnare(s,d==="rock"?.22:.14),v.includes(n)&&this.playHat(s,n%4===2?.08:.045);const y=t.bass[r%t.bass.length]??110;if((d==="synthwave"&&n%2===0||d==="rock"&&n%2===0||d==="pop"&&[0,3,6,8,11,14].includes(n)||d==="rap"&&[0,7,10].includes(n)||d==="chanson"&&[0,6,8,14].includes(n))&&this.playBass(s,y,o*(d==="rap"?3.2:1.7),d),n===0||d==="chanson"&&(n===4||n===12)){const N=r%4,E=t.scale[N%t.scale.length]??220,J=t.scale[(N+2)%t.scale.length]??261.63,F=t.scale[(N+4)%t.scale.length]??329.63;this.playChord(s,[E,J,F],o*(d==="chanson"?3.5:14),d)}if([0,2,4,7,8,10,12,14].includes(n)){const N=(e.seed+r*3+n)%t.scale.length;let E=t.scale[N]??220;e.voice==="Женский"?E*=1.5:e.voice==="Мужской"?E*=.75:e.voice==="Дуэт"&&(E*=n%4===0?1.5:1),(e.seed+n+r)%5!==0&&this.playLead(s,E,o*1.9,e.voice)}this.stepIndex=(this.stepIndex+1)%64}playKick(e,t,s){if(!this.ctx||!this.masterGain)return;const n=this.ctx.createOscillator(),r=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(t,e),n.frequency.exponentialRampToValueAtTime(38,e+s),r.gain.setValueAtTime(.62,e),r.gain.exponentialRampToValueAtTime(.001,e+s),n.connect(r),r.connect(this.masterGain),n.start(e),n.stop(e+s+.02)}playSnare(e,t){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.value=1850;const r=this.ctx.createGain();r.gain.setValueAtTime(.24,e),r.gain.exponentialRampToValueAtTime(.001,e+t),s.connect(n),n.connect(r),r.connect(this.masterGain),s.start(e),s.stop(e+t+.02)}playHat(e,t){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="highpass",n.frequency.value=6800;const r=this.ctx.createGain();r.gain.setValueAtTime(.11,e),r.gain.exponentialRampToValueAtTime(.001,e+t),s.connect(n),n.connect(r),r.connect(this.masterGain),s.start(e),s.stop(e+t+.01)}playBass(e,t,s,n){if(!this.ctx||!this.masterGain)return;const r=this.ctx.createOscillator(),o=this.ctx.createBiquadFilter(),d=this.ctx.createGain();r.type=n==="synthwave"||n==="rock"?"sawtooth":"triangle",r.frequency.setValueAtTime(t,e),o.type="lowpass",o.frequency.setValueAtTime(n==="rap"?260:540,e),d.gain.setValueAtTime(.32,e),d.gain.exponentialRampToValueAtTime(.001,e+s),r.connect(o),o.connect(d),d.connect(this.masterGain),r.start(e),r.stop(e+s+.02)}playChord(e,t,s,n){if(!(!this.ctx||!this.masterGain))for(const r of t){const o=this.ctx.createOscillator(),d=this.ctx.createBiquadFilter(),m=this.ctx.createGain();o.type=n==="rock"?"sawtooth":"triangle",o.frequency.setValueAtTime(r,e),d.type="lowpass",d.frequency.value=n==="synthwave"?1400:1050,m.gain.setValueAtTime(.001,e),m.gain.linearRampToValueAtTime(.075,e+.05),m.gain.exponentialRampToValueAtTime(.001,e+s),o.connect(d),d.connect(m),m.connect(this.masterGain),o.start(e),o.stop(e+s+.04)}}playLead(e,t,s,n){if(!this.ctx||!this.masterGain)return;const r=this.ctx.createOscillator(),o=this.ctx.createBiquadFilter(),d=this.ctx.createGain();r.type=n==="Мужской"?"triangle":"sine",r.frequency.setValueAtTime(t,e),o.type="bandpass",o.frequency.value=n==="Женский"?1600:950,o.Q.value=1.2,d.gain.setValueAtTime(.001,e),d.gain.linearRampToValueAtTime(.14,e+.03),d.gain.exponentialRampToValueAtTime(.001,e+s),r.connect(o),o.connect(d),d.connect(this.masterGain),r.start(e),r.stop(e+s+.03)}getEnergy(){if(!this.analyser||!this.freqData||!this.cb.isPlaying())return 0;this.analyser.getByteFrequencyData(this.freqData);let e=0;for(let t=0;t<24;t++)e+=this.freqData[t]??0;return e/6120}getSpectrum(){return!this.analyser||!this.freqData||!this.cb.isPlaying()?null:(this.analyser.getByteFrequencyData(this.freqData),this.freqData)}}function Xr(a,e,t,s){const n=is(e,t,s),r=ua(t),o=n.rawWords>0&&n.rawWords<s.minWords?` (мин. ${s.minWords})`:"",d=n.pricingMode==="fixed"?`
      <div class="calc-metrics">
        <div class="calc-metric">
          <span class="calc-metric-label">Режим расчёта</span>
          <span class="calc-metric-val">Фикс. цена</span>
        </div>
        <div class="calc-metric">
          <span class="calc-metric-label">Тариф режима</span>
          <span class="calc-metric-val">${u(ye(n.coef))}</span>
        </div>
      </div>
    `:`
      <div class="calc-metrics">
        <div class="calc-metric">
          <span class="calc-metric-label">Слов (X)</span>
          <span class="calc-metric-val">${n.effectiveWords}${u(o)}</span>
        </div>
        <div class="calc-metric">
          <span class="calc-metric-label">Коэффициент (Кг)</span>
          <span class="calc-metric-val">× ${n.coef}</span>
        </div>
      </div>
    `;a.innerHTML=`
    <div class="calc-box" aria-live="polite">
      <div class="calc-head">
        <span class="calc-title">Калькулятор · ${u(r)}</span>
        <span class="calc-formula-badge">${u(n.formulaText)}</span>
      </div>

      ${d}

      <div class="calc-total-row">
        <span>Примерная стоимость:</span>
        <strong class="calc-total-val">${u(ye(n.totalRub))}</strong>
      </div>
    </div>
  `}const Sn="zvukkadr_timeline_edits_v1";function Ha(){try{const a=localStorage.getItem(Sn);if(!a)return{};const e=JSON.parse(a);return!e||typeof e!="object"?{}:e}catch{return{}}}function dn(a){try{localStorage.setItem(Sn,JSON.stringify(a))}catch{}}const It={id:"empty",title:"Новый проект",genre:"Поп",mood:"Драйв",voice:"Женский",bpm:120,key:"Am",duration:120,cover:"/kwork-demos/zvukkadr-v2/img/cover1.jpg",hasVideo:!1,format:"16:9",fav:!1,seed:1,scenes:[{label:"Сцена 1",weight:100}],lyrics:[],waveform:Tn(1,108)},Yr=[],Qr={birthday:{prompt:"Тёплый и энергичный хит-поздравление на день рождения подруги Анны: искренние пожелания, звонкий припев для танцев, праздничный видеоряд с золотым конфетти и огнями.",genre:"Поп",mood:"Праздник",voice:"Женский",format:"16:9"},cyber:{prompt:"Ночная поездка по проспекту в стиле ретро-синтвейв 80-х: пульсирующий аналоговый бас, дуэтный вокал с эхом, неоновые отражения дождя на лобовом стекле.",genre:"Синтвейв",mood:"Ночной",voice:"Дуэт",format:"16:9"}},ga={Поп:`Зажигаем огни на закате дня,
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
Где мечты и мелодии вечными стали.`};function Wa(a,e){var N;const t=a.params.genre??"Поп",s=a.params.mood??"Драйв",n=a.params.voice??"Женский",r=a.params.format??"16:9",o=cs[t]??xa,m=(((N=a.resultText)==null?void 0:N.trim())||a.prompt.trim()).split(/\n+/).map(E=>E.trim()).filter(E=>E.length>0),p=m.length>0?m.slice(0,8):[(ga[t]??ga.Поп??"").split(`
`)[0]??a.title],v=140+e*11%34,y=Math.max(8,Math.floor(v/Math.max(1,p.length))),g=100+e*17;return{id:`order-${a.id}`,title:a.title||"Новый проект",genre:t,mood:s,voice:n,bpm:o.bpm,key:o.key,duration:v,cover:o.cover,hasVideo:a.mode==="clip",format:r,fav:!0,seed:g,scenes:[{label:`Интро · ${s}`,weight:22},{label:`Куплет · ${t}`,weight:28},{label:`Припев · ${r}`,weight:32},{label:"Финал · Мастер",weight:18}],lyrics:p.map((E,J)=>({time:J*y,text:E})),waveform:Tn(g,108)}}function Jr(a,e){var Us,Fs;const t=new Map,s=i=>i.map(l=>({...l})),n=i=>i.map(l=>({...l})),r=i=>{t.has(i.id)||t.set(i.id,{scenes:s(i.scenes),lyrics:n(i.lyrics)});const l=Ha()[i.id];if(l&&(Array.isArray(l.scenes)&&l.scenes.length>0&&(i.scenes=l.scenes.filter(c=>c&&typeof c.label=="string"&&typeof c.weight=="number").map(c=>({label:c.label,weight:Math.max(1,c.weight)}))),Array.isArray(l.lyrics)&&l.lyrics.length>0&&(i.lyrics=l.lyrics.filter(c=>c&&typeof c.text=="string"&&typeof c.time=="number").map(c=>({time:Math.max(0,c.time),text:c.text}))),typeof l.trimStart=="number"&&typeof l.trimEnd=="number")){const c=Math.max(0,Math.min(i.duration-2,l.trimStart)),f=Math.max(c+2,Math.min(i.duration,l.trimEnd));i.trimStart=c,i.trimEnd=f}},o=Yr.map(i=>{const l={...i,scenes:s(i.scenes),lyrics:n(i.lyrics)};return r(l),l});let d=((Us=o[0])==null?void 0:Us.id)??"",m="all",p="",v="cover",y=!1,g=0,N=!0,E=.78,J=!1,F=!0,re=!0,M=!0,P=!1,j=null,B=!1,G=!1,h=null,O=0,K="song";const L={genre:"Поп",mood:"Драйв",voice:"Женский",format:"16:9"},k=()=>o.find(i=>i.id===d)??o[0]??It,S=i=>{const l=Math.max(0,Math.min(i.duration-2,i.trimStart??0)),c=Math.max(l+2,Math.min(i.duration,i.trimEnd??i.duration));return{start:l,end:c}},ee=i=>{const l=i.scenes.reduce((f,_)=>f+Math.max(1,_.weight),0)||1;let c=0;return i.scenes.map((f,_)=>{const Z=Math.max(1,f.weight),H=Z/l,se=c,X=_===i.scenes.length-1?i.duration:c+H*i.duration;return c=X,{start:se,end:X,weight:Z}})},R=()=>{const i=k(),l=S(i),c=Ha();c[i.id]={scenes:s(i.scenes),lyrics:n(i.lyrics),trimStart:l.start,trimEnd:l.end},dn(c)},A=()=>{if(o.length===0)return{prev:It,next:It};const i=Math.max(0,o.findIndex(_=>_.id===d)),l=o.length,c=o[(i-1+l)%l]??o[0]??It,f=o[(i+1)%l]??o[0]??It;return{prev:c,next:f}},U=new Kr({getActiveTrack:k,isPlaying:()=>y,getCurrentTime:()=>g,getVolume:()=>E,isMuted:()=>J,isAudioLaneEnabled:()=>re,getTrimRange:()=>S(k())}),ie=_e(I.publicConfig.operatorTelegramUrl),me=_e(I.publicConfig.operatorMaxUrl);a.innerHTML=`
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
          <span>Движок: <strong>${u(I.publicConfig.brandName)}</strong></span>
          <span>48 кГц / WAV</span>
        </div>
      </aside>

      <!-- ZONE 2: CENTER STAGE + WAVEFORM + TIMELINE -->
      <section id="studioCenterPanel" class="panel center-panel ${o.length===0?"is-empty":""}" aria-label="Сцена и монтажная лента">
        <div id="studioEmptyStage" class="studio-empty-stage">
          <div class="studio-empty-badge">СТУДИЯ ${u(I.publicConfig.brandName)}</div>
          <h1 class="studio-empty-title">Создайте первый проект</h1>
          <p class="studio-empty-desc">
            Выберите режим справа — стих, песня или видеоклип — опишите идею, и стоимость рассчитается сразу до старта. Готовые заказы появятся здесь и в Личном кабинете.
          </p>
          <button id="emptyFocusPromptBtn" type="button" class="btn btn-gold">Описать идею</button>
        </div>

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
          <div class="operator-help-actions">
            ${ie?`<a id="studioOperatorLink" href="${u(ie)}" target="_blank" rel="noopener noreferrer" class="operator-help-link">Telegram</a>`:""}
            ${me?`<a id="studioOperatorMaxLink" href="${u(me)}" target="_blank" rel="noopener noreferrer" class="operator-help-link operator-help-link-secondary">MAX</a>`:""}
            ${!ie&&!me?'<span class="operator-help-link">Оператор</span>':""}
          </div>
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

            <div id="studioActiveOrderCard" class="studio-active-order-card" hidden aria-live="polite"></div>
          </div>
        </div>
      </aside>
    </main>
  `;const x=i=>a.querySelector(i),Oe=x("#workspace"),je=x("#studioCenterPanel"),ge=x("#trackList"),Lt=x("#trackCountBadge"),at=x("#activeTrackTitle"),At=x("#metaGenre"),dt=x("#metaBpm"),Mt=x("#metaKey"),Pt=x("#metaVoice"),ut=x("#viewCover"),pt=x("#viewVideo"),te=x("#viewLyrics"),ne=x("#heroDisc"),xe=x("#heroCoverImg"),Be=x("#heroPlayOverlay"),Ht=x("#heroPlayIcon"),ka=x("#prevCoverBtn"),ps=x("#prevCoverImg"),ms=x("#prevCoverLabel"),wa=x("#nextCoverBtn"),fs=x("#nextCoverImg"),hs=x("#nextCoverLabel"),vs=x("#captionCurrent"),gs=x("#captionNext"),Wt=x("#haloCanvas"),Gt=x("#videoStageCanvas"),bs=x("#videoSceneBadge"),ys=x("#videoTimecodeBadge"),Ze=x("#lyricsStageBox"),ce=x("#waveformWrap"),st=x("#waveformCanvas"),nt=x("#waveTooltip"),xs=x("#timeCurrent"),ks=x("#timeDuration"),_a=x("#playPauseBtn"),ws=x("#playPauseIcon"),Ta=x("#prevTrackBtn"),Sa=x("#nextTrackBtn"),$a=x("#seekBackBtn"),Ca=x("#seekFwdBtn"),Kt=x("#loopBtn"),rt=x("#muteBtn"),Xt=x("#volumeSlider"),_s=x("#timelineTicks"),Te=x("#timelineGrid"),Ea=x("#timelineTrimZone"),Ts=x("#timelinePlayhead"),La=x("#tlSplitBtn"),Aa=x("#tlTrimInBtn"),Ma=x("#tlTrimOutBtn"),Rt=x("#tlMoveLeftBtn"),Ot=x("#tlMoveRightBtn"),Bt=x("#tlDeleteClipBtn"),Pa=x("#tlResetBtn"),Ss=x("#tlTrimBadge"),mt=x("#timelineClipEditor"),Ra=x("#tlClipEditorLabel"),ze=x("#tlClipEditInput"),Oa=x("#tlClipApplyBtn"),Ba=x("#tlClipCloseBtn"),qe=x("#videoLane"),ft=x("#audioLane"),ht=x("#lyricsLane"),Yt=x("#toggleVideoLane"),Qt=x("#toggleAudioLane"),Jt=x("#toggleLyricsLane"),he=x("#promptInput"),qa=x("#autoLyricsBtn"),it=x("#generateBtn"),vt=x("#genProgress"),ea=x("#genStageLabel"),ta=x("#genPercent"),gt=x("#genBarFill"),ot=x("#studioActiveOrderCard"),$s=x("#calculatorBoxMount"),Cs=new Map,Na=i=>{const l=Cs.get(i);if(l)return l;const c=new Image;return c.src=i,Cs.set(i,c),c};["/kwork-demos/zvukkadr-v2/img/cover1.jpg","/kwork-demos/zvukkadr-v2/img/cover2.jpg","/kwork-demos/zvukkadr-v2/img/cover3.jpg"].forEach(Na);const bt=()=>{$s&&Xr($s,(he==null?void 0:he.value)??"",K,I.publicConfig.calculator)},An=()=>{const i=p.trim().toLowerCase();return o.filter(l=>m==="video"&&!l.hasVideo||m==="fav"&&!l.fav?!1:i?`${l.title} ${l.genre} ${l.mood} ${l.voice} ${l.lyrics.map(f=>f.text).join(" ")}`.toLowerCase().includes(i):!0)},Mn=()=>{je==null||je.classList.toggle("is-empty",o.length===0)},De=()=>{var l;if(Mn(),!ge||!Lt)return;const i=An();if(Lt.textContent=String(i.length),o.length===0){I.user?ge.innerHTML='<div class="library-empty">У вас пока нет созданных проектов. Опишите идею справа и нажмите «Создать».</div>':(ge.innerHTML=`
          <div class="library-empty">
            <p style="margin: 0 0 12px;">Войдите в аккаунт, чтобы видеть ваши заказы и создавать проекты.</p>
            <button id="libLoginBtn" type="button" class="btn btn-gold">Войти</button>
          </div>
        `,(l=ge.querySelector("#libLoginBtn"))==null||l.addEventListener("click",()=>{e.onOpenAuth("login")}));return}if(i.length===0){ge.innerHTML='<div class="library-empty">По выбранному фильтру треки не найдены</div>';return}ge.innerHTML=i.map(c=>{const f=c.id===d,_=f&&y?'<span class="eq-bars" aria-hidden="true"><span></span><span></span><span></span></span>':'<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="7 5 19 12 7 19 7 5" /></svg>';return`
          <div class="track-item ${f?"is-active":""}" data-track-id="${u(c.id)}" role="listitem" tabindex="0">
            <div class="track-thumb-wrap">
              <img class="track-thumb" src="${u(c.cover)}" alt="${u(c.title)}" />
              <span class="track-play-overlay">${_}</span>
            </div>
            <div class="track-info">
              <span class="track-name">${u(c.title)}</span>
              <span class="track-sub">${u(c.genre)} · ${c.bpm} BPM${c.hasVideo?" · Клип":""}</span>
            </div>
            <div class="track-right">
              <span class="track-dur">${Ie(c.duration)}</span>
              <button type="button" class="fav-btn ${c.fav?"is-fav":""}" data-fav-id="${u(c.id)}" aria-label="Добавить в избранное" title="Избранное">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="${c.fav?"currentColor":"none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </button>
            </div>
          </div>
        `}).join("")},Ia=(i,l)=>{let c=0;for(let f=0;f<i.lyrics.length;f++){const _=i.lyrics[f];_&&l>=_.time&&(c=f)}return c},aa=()=>{if(!Ze)return;const i=k(),l=Ia(i,g);Ze.innerHTML=i.lyrics.map((c,f)=>`
          <button type="button" class="lyric-row ${f===l?"is-active":""}" data-lyric-time="${c.time}">
            <span class="lyric-time">${Ie(c.time)}</span>
            <span class="lyric-text">${u(c.text)}</span>
          </button>
        `).join("")},Pn=()=>{if(!mt||!Ra||!ze)return;const i=k();if(!h){mt.hidden=!0;return}if(h.lane==="video"){const l=i.scenes[h.index];if(!l){h=null,mt.hidden=!0;return}mt.hidden=!1,Ra.textContent=`Сцена #${h.index+1}`,ze.value=l.label}else{const l=i.lyrics[h.index];if(!l){h=null,mt.hidden=!0;return}mt.hidden=!1,Ra.textContent=`Титр #${h.index+1}`,ze.value=l.text}},Ne=()=>{const i=k(),l=S(i);if(Ss&&(Ss.textContent=`${Ie(l.start)} — ${Ie(l.end)}`),_s){const c=[0,.25,.5,.75,1];_s.innerHTML=c.map(f=>`<span>${Ie(i.duration*f)}</span>`).join("")}if(qe&&(qe.innerHTML=i.scenes.map((c,f)=>`
            <div class="tl-clip tl-clip-video ${(h==null?void 0:h.lane)==="video"&&h.index===f?"is-selected":""}" data-lane="video" data-clip-index="${f}" style="flex: ${c.weight} 1 0;">
              <img src="${u(i.cover)}" alt="" />
              <span>${u(c.label)}</span>
            </div>
          `).join(""),qe.classList.toggle("is-dimmed",!F)),ft){const c=[{label:`Вокальная дорожка (${i.voice})`,weight:46},{label:`Аранжировка и бас · ${i.bpm} BPM`,weight:34},{label:"Мастеринг -14 LUFS",weight:20}];ft.innerHTML=c.map(f=>`
            <div class="tl-clip tl-clip-audio" style="flex: ${f.weight} 1 0;">
              <span>${u(f.label)}</span>
            </div>
          `).join(""),ft.classList.toggle("is-dimmed",!re)}if(ht){const c=i.lyrics.slice(0,6);ht.innerHTML=c.map((f,_)=>`
            <div class="tl-clip tl-clip-lyrics ${(h==null?void 0:h.lane)==="lyrics"&&h.index===_?"is-selected":""}" data-lane="lyrics" data-clip-index="${_}" style="flex: 1 1 0;">
              <span>${u(f.text)}</span>
            </div>
          `).join(""),ht.classList.toggle("is-dimmed",!M)}if(Rt&&Ot){const c=(h==null?void 0:h.lane)==="video";Rt.disabled=!c||((h==null?void 0:h.index)??0)<=0,Ot.disabled=!c||((h==null?void 0:h.index)??0)>=i.scenes.length-1}if(Bt){const c=(h==null?void 0:h.lane)==="video"?i.scenes.length>1:(h==null?void 0:h.lane)==="lyrics"?i.lyrics.length>1:!1;Bt.disabled=!c}Pn()},Ua=()=>{const i='<polygon points="7 5 19 12 7 19 7 5" />',l='<rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" />';ws&&(ws.innerHTML=y?l:i),Ht&&(Ht.innerHTML=y?l:i),ne==null||ne.classList.toggle("is-playing",y)},Ce=()=>{const i=k(),l=i.duration>0?Math.min(1,Math.max(0,g/i.duration)):0;xs&&(xs.textContent=Ie(g)),ce==null||ce.setAttribute("aria-valuenow",String(Math.round(l*100)));const c=Ia(i,g),f=i.lyrics[c],_=i.lyrics[c+1];if(vs&&(vs.textContent=M?f?f.text:i.title:"Титры скрыты на дорожке ТИТРЫ"),gs&&(gs.textContent=M&&_?_.text:`${i.genre} · ${i.bpm} BPM · ${i.voice}`),Ze==null||Ze.querySelectorAll(".lyric-row").forEach((X,ve)=>{X.classList.toggle("is-active",ve===c)}),qe&&Te&&Ts){const X=qe.getBoundingClientRect(),ve=Te.getBoundingClientRect();if(X.width>0&&ve.width>0){const pe=X.left-ve.left,ke=pe+l*X.width;if(Ts.style.left=`${ke}px`,Ea){const Se=S(i),$e=i.duration>0?Se.start/i.duration:0,oe=i.duration>0?Se.end/i.duration:1,ue=pe+$e*X.width,Y=Math.max(8,(oe-$e)*X.width);Ea.style.left=`${ue}px`,Ea.style.width=`${Y}px`}}}let H=ee(i).findIndex(X=>g>=X.start&&g<=X.end);H<0&&(H=Math.min(Math.max(0,i.scenes.length-1),Math.floor(l*i.scenes.length)));const se=i.scenes[H];bs&&(bs.textContent=`СЦЕНА 0${H+1} · ${se?se.label.toUpperCase():"КЛИП"}`),ys&&(ys.textContent=`${sr(g)} · 24 FPS`)},yt=()=>{if(!st)return;const i=st.getContext("2d");if(!i)return;const l=window.devicePixelRatio||1,c=st.width/l,f=st.height/l;if(c<=0||f<=0)return;i.save(),i.scale(l,l),i.clearRect(0,0,c,f);const _=k(),Z=_.waveform,H=Z.length,se=_.duration>0?g/_.duration:0,X=U.getEnergy(),ve=10,pe=c-ve*2,ke=pe/H,Se=Math.max(2,ke*.62),$e=f*.5,oe=f*.42;i.fillStyle="rgba(255, 255, 255, 0.05)",i.fillRect(ve,$e-.5,pe,1);for(let Y=0;Y<H;Y++){const Ee=Y/H,Re=ve+Y*ke,We=y&&Math.abs(Ee-se)<.045?1+X*.35:1,wt=Z[Y]??.3,js=Math.min(oe,wt*oe*We),In=Ee<=se,Un=j!==null&&Ee<=j;In?i.fillStyle="#F5C518":Un?i.fillStyle="rgba(245, 197, 24, 0.42)":i.fillStyle="#323747";const Ds=$e-js,Vs=Math.max(3,js*2);i.beginPath(),typeof i.roundRect=="function"?i.roundRect(Re,Ds,Se,Vs,2):i.rect(Re,Ds,Se,Vs),i.fill()}const ue=ve+se*pe;i.fillStyle="#FFF7D6",i.fillRect(ue-1,4,2,f-8),i.beginPath(),i.arc(ue,$e,5,0,Math.PI*2),i.fillStyle="#F5C518",i.fill(),i.lineWidth=2,i.strokeStyle="#0D0E12",i.stroke(),i.restore()},qt=()=>{if(!ce||!st)return;const i=ce.getBoundingClientRect();if(i.width<=0||i.height<=0)return;const l=window.devicePixelRatio||1;st.width=Math.round(i.width*l),st.height=Math.round(i.height*l),yt()},Rn=i=>{if(!Wt)return;const l=Wt.getContext("2d");if(!l)return;const c=Wt.width,f=Wt.height,_=c/2,Z=f/2;l.clearRect(0,0,c,f);const H=48,se=104,X=U.getSpectrum(),ve=i*.002;for(let pe=0;pe<H;pe++){const ke=pe/H*Math.PI*2-Math.PI/2;let Se=.08+Math.sin(ve+pe*.45)*.04;X&&y&&(Se=.1+(X[pe%32]??0)/255*.78);const $e=6+Se*20,oe=_+Math.cos(ke)*se,ue=Z+Math.sin(ke)*se,Y=_+Math.cos(ke)*(se+$e),Ee=Z+Math.sin(ke)*(se+$e);l.strokeStyle=y?`rgba(245, 197, 24, ${.28+Se*.68})`:"rgba(245, 197, 24, 0.18)",l.lineWidth=2.4,l.lineCap="round",l.beginPath(),l.moveTo(oe,ue),l.lineTo(Y,Ee),l.stroke()}},Es=i=>{var $e;if(!Gt)return;const l=Gt.getContext("2d");if(!l)return;const c=Gt.width,f=Gt.height,_=k(),Z=Na(_.cover),H=U.getEnergy(),se=U.getSpectrum(),X=i*.001;if(l.clearRect(0,0,c,f),l.fillStyle="#08090C",l.fillRect(0,0,c,f),Z.complete&&Z.naturalWidth>0){const oe=F?1.08+Math.sin(X*.45)*.05+H*.06:1.02,ue=F?Math.cos(X*.35)*24:0,Y=F?Math.sin(X*.28)*16:0,Ee=Z.naturalWidth/Z.naturalHeight,Re=c/f;let We=c*oe,wt=f*oe;Ee>Re?We=wt*Ee:wt=We/Ee,l.save(),l.drawImage(Z,(c-We)/2+ue,(f-wt)/2+Y,We,wt),l.restore()}const ve=l.createRadialGradient(c*.5,f*.45,c*.15,c*.5,f*.5,c*.68);if(ve.addColorStop(0,"rgba(13, 14, 18, 0.14)"),ve.addColorStop(1,"rgba(13, 14, 18, 0.82)"),l.fillStyle=ve,l.fillRect(0,0,c,f),F){const oe=cs[_.genre]??xa,ue=l.createRadialGradient(c*(.3+Math.sin(X*.6)*.22),f*.35,10,c*.5,f*.5,c*.52);ue.addColorStop(0,`rgba(245, 197, 24, ${.14+H*.32})`),ue.addColorStop(1,"rgba(245, 197, 24, 0)"),l.fillStyle=ue,l.fillRect(0,0,c,f);for(let Y=0;Y<16;Y++){const Ee=(Y*89+X*(16+Y%5*6))%(c+40)-20,Re=f-(Y*53+X*(22+Y%4*8))%(f+40),We=2+Y%4*1.4+H*3;l.beginPath(),l.arc(Ee,Re,We,0,Math.PI*2),l.fillStyle=Y%3===0?oe.accent:"rgba(245, 197, 24, 0.42)",l.globalAlpha=.28+Y%3*.12,l.fill()}l.globalAlpha=1}const pe=42,Se=(c-80)/pe;for(let oe=0;oe<pe;oe++){let ue=.14+Math.abs(Math.sin(X*2.5+oe*.35))*.12;se&&y&&(ue=.12+(se[oe%32]??0)/255*.85);const Y=6+ue*44;l.fillStyle="rgba(245, 197, 24, 0.72)",l.fillRect(40+oe*Se,f-22-Y,Math.max(4,Se*.58),Y)}if(M){const oe=Ia(_,g),ue=(($e=_.lyrics[oe])==null?void 0:$e.text)??_.title;l.save(),l.font='700 28px "Space Grotesk", "Inter", sans-serif',l.textAlign="center",l.textBaseline="middle";const Y=Math.min(c-80,l.measureText(ue).width+44),Ee=(c-Y)/2,Re=f-134;l.fillStyle="rgba(13, 14, 18, 0.76)",l.beginPath(),typeof l.roundRect=="function"?l.roundRect(Ee,Re,Y,54,12):l.rect(Ee,Re,Y,54),l.fill(),l.strokeStyle="rgba(245, 197, 24, 0.45)",l.lineWidth=1.5,l.stroke(),l.fillStyle="#F4F5F7",l.fillText(ue,c/2,Re+28,c-110),l.restore()}},sa=()=>{const i=k(),{prev:l,next:c}=A();at&&(at.textContent=i.title),At&&(At.textContent=i.genre),dt&&(dt.textContent=`${i.bpm} BPM`),Mt&&(Mt.textContent=i.key),Pt&&(Pt.textContent=i.voice),ks&&(ks.textContent=Ie(i.duration)),xe&&(xe.src=i.cover,xe.alt=`Обложка трека ${i.title}`),ps&&(ps.src=l.cover),ms&&(ms.textContent=l.title),fs&&(fs.src=c.cover),hs&&(hs.textContent=c.title),Na(i.cover),aa(),Ne(),Ce(),yt()},Ls=()=>{y=!1,U.stop(),Ua(),De()},Fa=()=>{if(o.length===0)return;const i=k(),l=S(i);(g<l.start||g>=l.end-.15)&&(g=l.start),y=!0,U.start(i),Ua(),De()},na=()=>{o.length!==0&&(y?Ls():Fa())},lt=(i,l)=>{if(!o.some(f=>f.id===i))return;d=i,h=null;const c=k();g=S(c).start,sa(),De(),(l||y)&&Fa()},Pe=i=>{const l=k();g=Math.min(l.duration,Math.max(0,i)),y&&(U.stepIndex=Math.floor(g*(l.bpm/60)*4)%32),Ce(),yt()},ra=i=>{v=i,a.querySelectorAll("[data-stage-mode]").forEach(l=>{const c=l.dataset.stageMode===i;l.classList.toggle("is-active",c),l.setAttribute("aria-selected",String(c))}),ut==null||ut.classList.toggle("is-visible",i==="cover"),pt==null||pt.classList.toggle("is-visible",i==="video"),te==null||te.classList.toggle("is-visible",i==="lyrics"),i==="video"&&Es(performance.now())},ia=i=>{Oe==null||Oe.setAttribute("data-mobile-tab",i),a.querySelectorAll("[data-mobile-switch]").forEach(l=>{l.classList.toggle("is-active",l.dataset.mobileSwitch===i)}),i==="stage"&&requestAnimationFrame(()=>{qt(),Ce()})},He=(i,l)=>{i==="format"?L.format=l==="9:16"?"9:16":"16:9":L[i]=l;const c={genre:"#genreChips [data-genre]",mood:"#moodChips [data-mood]",voice:"#voiceToggle [data-voice]",format:"#videoFormatToggle [data-format]"},f={genre:"genre",mood:"mood",voice:"voice",format:"format"};a.querySelectorAll(c[i]).forEach(_=>{_.classList.toggle("is-selected",_.dataset[f[i]]===l)})},On=i=>{K=i,a.querySelectorAll("[data-gen-mode]").forEach(l=>{const c=l.dataset.genMode===i;l.classList.toggle("is-selected",c),l.setAttribute("aria-selected",String(c))}),bt()};let xt=null,oa=null,Nt=!1;const kt=()=>{xt!==null&&(clearTimeout(xt),xt=null)},ja=i=>{var ke,Se,$e;if(!ot||Nt)return;const l=i;ot.hidden=!1;const c=vn(l.resultUrl),f=typeof l.progressPct=="number"?Math.max(0,Math.min(100,Math.round(l.progressPct))):0,_=l.providerName==="manual";if(l.status==="pending"||l.status==="processing"){const oe=l.status==="pending"?"В очереди":`Генерация ${f}%`,ue=l.status==="pending"?12:Math.max(8,f);ot.innerHTML=`
        <div class="studio-order-head">
          <strong class="studio-order-title">${u(l.title)}</strong>
          <span class="status-badge status-${u(l.status)}">${u(oe)}</span>
        </div>
        <div class="gen-bar-track">
          <div class="gen-bar-fill" style="width: ${ue}%;"></div>
        </div>
        ${_?`<p class="studio-order-note">Заказ передан оператору. Готовый результат появится здесь и в Личном кабинете.</p>
               <div class="studio-order-actions">
                 <a href="/account" data-link class="btn btn-subtle studio-order-btn">Открыть в Личном кабинете</a>
               </div>`:""}
      `;return}if(l.status==="failed"){const oe=((ke=l.errorMessage)==null?void 0:ke.trim())||"Не удалось выполнить генерацию";ot.innerHTML=`
        <div class="studio-order-head">
          <strong class="studio-order-title">${u(l.title)}</strong>
          <span class="status-badge status-failed">Ошибка</span>
        </div>
        <div class="studio-order-error">${u(oe)}</div>
        <p class="studio-order-note">Средства автоматически возвращены на баланс</p>
      `;return}const Z=!!(c&&(l.mediaType==="audio"||/\.(mp3|wav)$/i.test(c)||l.mode==="song"&&l.mediaType!=="video")),H=!!(c&&!Z&&(l.mediaType==="video"||/\.mp4$/i.test(c)||l.mode==="clip")),se=c?c.startsWith("/api/media/")&&!c.includes("?download=1")?`${c}?download=1`:c:null,X=Z&&c&&se?`
          <audio controls preload="metadata" src="${u(c)}" class="studio-order-media"></audio>
          <div class="studio-order-actions">
            <a href="${u(se)}" download class="btn btn-subtle studio-order-btn">Скачать</a>
          </div>
        `:H&&c&&se?`
            <video controls playsinline preload="metadata" src="${u(c)}" class="studio-order-media"></video>
            <div class="studio-order-actions">
              <a href="${u(se)}" download class="btn btn-subtle studio-order-btn">Скачать</a>
            </div>
          `:"",ve=l.resultText?`
        <div class="studio-order-text-preview">${u(l.resultText)}</div>
        <div class="studio-order-actions">
          <button type="button" class="btn btn-subtle studio-order-btn" data-studio-copy-order>Скопировать текст</button>
          <button type="button" class="btn btn-subtle studio-order-btn" data-studio-download-txt>Скачать .txt</button>
        </div>
      `:"";ot.innerHTML=`
      <div class="studio-order-head">
        <strong class="studio-order-title">${u(l.title)}</strong>
        <span class="status-badge status-ready">Готово</span>
      </div>
      ${X}
      ${ve}
    `;const pe=l.resultText??"";pe&&((Se=ot.querySelector("[data-studio-copy-order]"))==null||Se.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(pe),q("Текст скопирован")}catch{q("Не удалось скопировать текст")}}),($e=ot.querySelector("[data-studio-download-txt]"))==null||$e.addEventListener("click",()=>{const oe=new Blob([pe],{type:"text/plain;charset=utf-8"}),ue=URL.createObjectURL(oe),Y=document.createElement("a");Y.href=ue,Y.download=`${(l.title||"zvukkadr").replace(/[\\/:*?"<>|]+/g,"_")}.txt`,document.body.appendChild(Y),Y.click(),Y.remove(),URL.revokeObjectURL(ue)}))},Bn=i=>{if(i.status!=="ready")return;const l=`order-${i.id}`,c=o.findIndex(_=>_.id===l),f=Wa(i,c>=0?c+1:o.length+1);r(f),c>=0?o[c]=f:o.unshift(f),d=f.id,De(),sa(),qt()},As=i=>{kt(),oa=i;const l=async()=>{if(!(Nt||oa!==i))try{const{order:c}=await le.getOrderById(i);if(Nt||oa!==i)return;ja(c);const f=c;if(c.status==="ready"){kt(),Bn(c),q(`Заказ «${c.title}» готов!`);return}if(c.status==="failed"){kt(),Gs();return}f.providerName!=="manual"&&(xt=setTimeout(()=>{l()},3e3))}catch(c){if(Nt||oa!==i)return;if(c instanceof we&&(c.status===401||c.status===404)){kt();return}xt=setTimeout(()=>{l()},3e3)}};xt=setTimeout(()=>{l()},3e3)},qn=async()=>{var c;if(P)return;if(!I.user){e.onOpenAuth("login");return}const i=(he==null?void 0:he.value.trim())??"",l=Vr.safeParse({mode:K,prompt:i,params:{genre:L.genre,mood:L.mood,voice:L.voice,format:L.format}});if(!l.success){q(((c=l.error.issues[0])==null?void 0:c.message)??"Введите текст или описание идеи"),he==null||he.focus();return}P=!0,kt(),it&&(it.disabled=!0),vt==null||vt.classList.add("is-active"),ea&&(ea.textContent="Отправка заказа в студию..."),ta&&(ta.textContent="40%"),gt&&(gt.style.width="40%");try{const f=await le.createOrder(l.data);if(ea&&(ea.textContent="Готово! Добавляем в студию..."),ta&&(ta.textContent="100%"),gt&&(gt.style.width="100%"),da(f.user),f.order.status==="ready"){const Z=Wa(f.order,o.length+1);r(Z),o.unshift(Z),m="all",a.querySelectorAll("[data-lib-filter]").forEach(H=>{const se=H.dataset.libFilter==="all";H.classList.toggle("is-active",se),H.setAttribute("aria-selected",String(se))}),lt(Z.id,!1),f.order.mode==="poem"?ra("lyrics"):f.order.mode==="clip"?ra("video"):ra("cover"),ia("stage")}ja(f.order);const _=f.order;(f.order.status==="pending"||f.order.status==="processing")&&_.providerName!=="manual"?As(f.order.id):f.order.status==="failed"&&Gs(),q(f.order.status==="ready"?`Заказ «${f.order.title}» готов!`:`Заказ «${f.order.title}» передан в работу`)}catch(f){f instanceof we?f.status===401?e.onOpenAuth("login"):f.status===402&&f.insufficientBalance?e.onOpenTopup(f.insufficientBalance):q(f.message):q("Не удалось создать заказ. Попробуйте снова.")}finally{P=!1,it&&(it.disabled=!1),vt==null||vt.classList.remove("is-active"),gt&&(gt.style.width="0%")}};I.user&&le.getOrders().then(i=>{var f;const l=i.orders.filter(_=>_.status==="ready");if(l.length>0){const _=new Set(o.map(H=>H.id)),Z=l.map((H,se)=>{const X=Wa(H,se+10);return r(X),X}).filter(H=>!_.has(H.id));Z.length>0&&(o.unshift(...Z),(!d||!o.some(H=>H.id===d))&&(d=((f=o[0])==null?void 0:f.id)??""),sa(),De(),qt())}const c=i.orders.find(_=>_.status==="pending"||_.status==="processing");c&&(ja(c),c.providerName!=="manual"&&As(c.id))}).catch(()=>{}),ge==null||ge.addEventListener("click",i=>{const l=i.target,c=l.closest("[data-fav-id]");if(c){i.stopPropagation();const _=c.dataset.favId,Z=o.find(H=>H.id===_);Z&&(Z.fav=!Z.fav,De(),q(Z.fav?`«${Z.title}» добавлен в избранное`:`«${Z.title}» убран из избранного`));return}const f=l.closest("[data-track-id]");if(f&&f.dataset.trackId){const _=f.dataset.trackId;_===d?na():lt(_,!0),ia("stage")}}),ge==null||ge.addEventListener("keydown",i=>{if(i.key==="Enter"||i.key===" "){const c=i.target.closest("[data-track-id]");c&&c.dataset.trackId&&(i.preventDefault(),lt(c.dataset.trackId,!0))}}),a.querySelectorAll("[data-lib-filter]").forEach(i=>{i.addEventListener("click",()=>{const l=i.dataset.libFilter;(l==="all"||l==="video"||l==="fav")&&(m=l),a.querySelectorAll("[data-lib-filter]").forEach(c=>{const f=c===i;c.classList.toggle("is-active",f),c.setAttribute("aria-selected",String(f))}),De()})}),a.querySelectorAll("[data-stage-mode]").forEach(i=>{i.addEventListener("click",()=>{const l=i.dataset.stageMode;(l==="cover"||l==="video"||l==="lyrics")&&ra(l)})}),ka==null||ka.addEventListener("click",()=>{const{prev:i}=A();lt(i.id,y)}),wa==null||wa.addEventListener("click",()=>{const{next:i}=A();lt(i.id,y)}),Be==null||Be.addEventListener("click",na),Ze==null||Ze.addEventListener("click",i=>{const c=i.target.closest("[data-lyric-time]");c&&(Pe(Number(c.dataset.lyricTime)),y||Fa())}),_a==null||_a.addEventListener("click",na),Ta==null||Ta.addEventListener("click",()=>{const{prev:i}=A();lt(i.id,y)}),Sa==null||Sa.addEventListener("click",()=>{const{next:i}=A();lt(i.id,y)}),$a==null||$a.addEventListener("click",()=>Pe(g-10)),Ca==null||Ca.addEventListener("click",()=>Pe(g+10)),Kt==null||Kt.addEventListener("click",()=>{N=!N,Kt.classList.toggle("is-active",N),q(N?"Повтор трека включён":"Повтор трека выключен")}),rt==null||rt.addEventListener("click",()=>{J=!J,rt.classList.toggle("is-active",J),U.applyVolume()}),Xt==null||Xt.addEventListener("input",()=>{E=Number(Xt.value)/100,E>0&&J&&(J=!1,rt==null||rt.classList.remove("is-active")),U.applyVolume()});const Ms=i=>{if(!ce)return 0;const l=ce.getBoundingClientRect();return l.width<=0?0:Math.min(1,Math.max(0,(i-l.left)/l.width))};ce==null||ce.addEventListener("pointerdown",i=>{B=!0,ce.setPointerCapture(i.pointerId);const l=Ms(i.clientX);Pe(l*k().duration)}),ce==null||ce.addEventListener("pointermove",i=>{const l=Ms(i.clientX);j=l;const c=ce.getBoundingClientRect(),f=Math.min(c.width-28,Math.max(28,l*c.width));nt&&(nt.style.left=`${f}px`,nt.textContent=Ie(l*k().duration),nt.classList.add("is-visible")),B?Pe(l*k().duration):yt()}),ce==null||ce.addEventListener("pointerup",()=>{B=!1}),ce==null||ce.addEventListener("pointerleave",()=>{B=!1,j=null,nt==null||nt.classList.remove("is-visible"),yt()}),ce==null||ce.addEventListener("keydown",i=>{i.key==="ArrowLeft"?(i.preventDefault(),Pe(g-5)):i.key==="ArrowRight"?(i.preventDefault(),Pe(g+5)):i.key===" "&&(i.preventDefault(),na())});const Ps=i=>{if(!qe)return 0;const l=qe.getBoundingClientRect();return l.width<=0?0:Math.min(1,Math.max(0,(i-l.left)/l.width))};let Rs=0,Da=!1;Te==null||Te.addEventListener("pointerdown",i=>{const l=i.target;if(l.closest(".lane-toggle")||l.closest(".lane-meta"))return;G=!0,Rs=i.clientX,Da=!1,Te.setPointerCapture(i.pointerId);const c=Ps(i.clientX);Pe(c*k().duration)}),Te==null||Te.addEventListener("pointermove",i=>{if(!G)return;Math.abs(i.clientX-Rs)>3&&(Da=!0);const l=Ps(i.clientX);Pe(l*k().duration)});const Nn=i=>{if(G&&(G=!1,!Da)){const c=i.target.closest(".tl-clip[data-lane][data-clip-index]");if(c){const f=c.dataset.lane,_=Number(c.dataset.clipIndex);(f==="video"||f==="lyrics")&&Number.isInteger(_)&&_>=0&&(h={lane:f,index:_},Ne(),Ce())}}};Te==null||Te.addEventListener("pointerup",Nn),Te==null||Te.addEventListener("pointercancel",()=>{G=!1}),La==null||La.addEventListener("click",()=>{const i=k(),l=ee(i);let c=(h==null?void 0:h.lane)==="video"?h.index:l.findIndex(ke=>g>=ke.start&&g<=ke.end);(c<0||c>=i.scenes.length)&&(c=0);const f=i.scenes[c],_=l[c];if(!f||!_)return;const Z=Math.max(1,_.end-_.start);let H=.5;g>_.start+1&&g<_.end-1&&(H=Math.min(.85,Math.max(.15,(g-_.start)/Z)));const se=Math.max(2,f.weight),X=Math.max(1,Math.round(se*H)),ve=Math.max(1,se-X),pe=f.label.replace(/\s*\(\d+\)$/,"");i.scenes.splice(c,1,{label:`${pe} (1)`,weight:X},{label:`${pe} (2)`,weight:ve}),h={lane:"video",index:c+1},R(),Ne(),Ce(),q("Сцена разрезана на два фрагмента")}),Aa==null||Aa.addEventListener("click",()=>{const i=k(),l=S(i),c=Math.max(0,Math.min(l.end-2,Math.round(g*10)/10));i.trimStart=c,i.trimEnd=l.end,g<c&&Pe(c),R(),Ne(),Ce(),q(`Начало диапазона (In): ${Ie(c)}`)}),Ma==null||Ma.addEventListener("click",()=>{const i=k(),l=S(i),c=Math.min(i.duration,Math.max(l.start+2,Math.round(g*10)/10));i.trimStart=l.start,i.trimEnd=c,g>c&&Pe(c),R(),Ne(),Ce(),q(`Конец диапазона (Out): ${Ie(c)}`)});const Os=i=>{if(!h||h.lane!=="video")return;const l=k(),c=h.index,f=c+i;if(f<0||f>=l.scenes.length)return;const _=l.scenes[c],Z=l.scenes[f];!_||!Z||(l.scenes[c]=Z,l.scenes[f]=_,h={lane:"video",index:f},R(),Ne(),Ce())};Rt==null||Rt.addEventListener("click",()=>Os(-1)),Ot==null||Ot.addEventListener("click",()=>Os(1)),Bt==null||Bt.addEventListener("click",()=>{if(!h)return;const i=k();if(h.lane==="video"){if(i.scenes.length<=1){q("Нельзя удалить последнюю сцену");return}i.scenes.splice(h.index,1)}else{if(i.lyrics.length<=1){q("Нельзя удалить последний титр");return}i.lyrics.splice(h.index,1),aa()}h=null,R(),Ne(),Ce(),q("Сегмент удалён")}),Pa==null||Pa.addEventListener("click",()=>{const i=k(),l=t.get(i.id);l&&(i.scenes=s(l.scenes),i.lyrics=n(l.lyrics)),i.trimStart=0,i.trimEnd=i.duration,h=null;const c=Ha();delete c[i.id],dn(c),aa(),Ne(),Ce(),q("Монтаж трека сброшен к исходному")});const Bs=()=>{if(!h||!ze)return;const i=ze.value.trim();if(!i){q("Введите текст");return}const l=k();if(h.lane==="video"){const c=l.scenes[h.index];c&&(c.label=i)}else{const c=l.lyrics[h.index];c&&(c.text=i),aa()}R(),Ne(),Ce(),q("Изменения применены")};Oa==null||Oa.addEventListener("click",Bs),ze==null||ze.addEventListener("keydown",i=>{i.key==="Enter"&&(i.preventDefault(),Bs())}),Ba==null||Ba.addEventListener("click",()=>{h=null,Ne()}),Yt==null||Yt.addEventListener("click",()=>{F=!F,Yt.classList.toggle("is-muted",!F),qe==null||qe.classList.toggle("is-dimmed",!F),q(F?"Визуальные эффекты клипа включены":"Визуальные эффекты клипа скрыты")}),Qt==null||Qt.addEventListener("click",()=>{re=!re,Qt.classList.toggle("is-muted",!re),ft==null||ft.classList.toggle("is-dimmed",!re),U.applyVolume(),q(re?"Аудиодорожка включена":"Аудиодорожка отключена (Mute)")}),Jt==null||Jt.addEventListener("click",()=>{M=!M,Jt.classList.toggle("is-muted",!M),ht==null||ht.classList.toggle("is-dimmed",!M),Ce(),q(M?"Субтитры на клипе включены":"Субтитры на клипе скрыты")}),a.querySelectorAll("[data-gen-mode]").forEach(i=>{i.addEventListener("click",()=>{const l=i.dataset.genMode;(l==="poem"||l==="song"||l==="clip")&&On(l)})}),a.querySelectorAll("[data-preset]").forEach(i=>{i.addEventListener("click",()=>{const l=i.dataset.preset,c=l?Qr[l]:void 0;c&&(he&&(he.value=c.prompt),He("genre",c.genre),He("mood",c.mood),He("voice",c.voice),He("format",c.format),bt(),q(`Шаблон «${c.genre} · ${c.voice}» загружен в редактор`))})}),qa==null||qa.addEventListener("click",()=>{he&&(he.value=ga[L.genre]??ga.Поп??"",bt(),q(`Сгенерирован черновик текста в жанре «${L.genre}»`))}),he==null||he.addEventListener("input",()=>{bt()}),a.querySelectorAll("#genreChips [data-genre]").forEach(i=>{i.addEventListener("click",()=>{i.dataset.genre&&He("genre",i.dataset.genre)})}),a.querySelectorAll("#moodChips [data-mood]").forEach(i=>{i.addEventListener("click",()=>{i.dataset.mood&&He("mood",i.dataset.mood)})}),a.querySelectorAll("#voiceToggle [data-voice]").forEach(i=>{i.addEventListener("click",()=>{i.dataset.voice&&He("voice",i.dataset.voice)})}),a.querySelectorAll("#videoFormatToggle [data-format]").forEach(i=>{i.addEventListener("click",()=>{i.dataset.format&&He("format",i.dataset.format)})}),(Fs=x("#emptyFocusPromptBtn"))==null||Fs.addEventListener("click",()=>{ia("create"),he==null||he.focus()}),it==null||it.addEventListener("click",()=>{qn()}),a.querySelectorAll("[data-mobile-switch]").forEach(i=>{i.addEventListener("click",()=>{i.dataset.mobileSwitch&&ia(i.dataset.mobileSwitch)})});const qs=()=>{qt(),Ce()};window.addEventListener("resize",qs);let Ns=performance.now();const Is=i=>{const l=Math.min(.1,(i-Ns)/1e3);if(Ns=i,y){const c=k(),f=S(c);g+=l,g>=f.end&&(N?(g=f.start,U.syncTime(g,c.bpm)):(g=f.end,Ls())),Ce(),yt()}o.length>0&&(v==="cover"?Rn(i):v==="video"&&Es(i)),O=requestAnimationFrame(Is)};return De(),sa(),Ua(),bt(),qt(),O=requestAnimationFrame(Is),{setSearchQuery:i=>{p=i,De()},refreshConfig:()=>{bt();const i=x("#studioOperatorLink"),l=_e(I.publicConfig.operatorTelegramUrl);i&&l&&(i.href=l);const c=x("#studioOperatorMaxLink"),f=_e(I.publicConfig.operatorMaxUrl);c&&f&&(c.href=f)},destroy:()=>{Nt=!0,kt(),cancelAnimationFrame(O),window.removeEventListener("resize",qs),U.destroy()}}}const ei={pending:"В очереди",processing:"В работе",ready:"Готово",failed:"Ошибка"},ti={topup:"Пополнение",charge:"Списание",refund:"Возврат",admin_adjust:"Корректировка"};function ai(a,e){let t="orders",s=[],n=[],r=!0,o="",d=null,m=!1,p=null;const v=()=>{p!==null&&(clearTimeout(p),p=null)},y=()=>s.some(M=>{const P=M;return(M.status==="pending"||M.status==="processing")&&P.providerName!=="manual"}),g=()=>{v(),!(m||!I.user||!y())&&(p=setTimeout(()=>{N()},4e3))},N=async()=>{if(!(m||!I.user))try{const M=await le.getOrders();if(m)return;s=M.orders,E()}catch{}finally{g()}},E=()=>{var h,O,K,L;if(m)return;const{user:M,authReady:P}=I;if(!P){a.innerHTML='<main class="page-main"><div class="card"><div class="empty-state">Загрузка профиля...</div></div></main>';return}if(!M){a.innerHTML=`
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
      `,(h=a.querySelector("#accLoginBtn"))==null||h.addEventListener("click",()=>e.onOpenAuth("login")),(O=a.querySelector("#accRegBtn"))==null||O.addEventListener("click",()=>e.onOpenAuth("register"));return}a.innerHTML=`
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
            <div class="stitch-profile-name">${u(M.displayName)}</div>
            <div class="stitch-profile-email">${u(M.email)}</div>
            <div class="stitch-profile-meta">
              <span>РЕГИСТРАЦИЯ: ${u(Ft(M.createdAt))}</span>
              <span class="stitch-status-active"><i aria-hidden="true"></i> АКТИВЕН</span>
            </div>
          </section>

          <section class="stitch-balance-island" aria-label="Баланс">
            <div class="stitch-balance-head">
              <span>ТЕКУЩИЙ БАЛАНС</span>
              <span>RUB</span>
            </div>
            <div class="stitch-balance-value">${u(ye(M.balanceRub))}</div>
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

        ${o?`<div class="form-error">${u(o)}</div>`:""}

        <section class="card">
          ${r?'<div class="empty-state">Загрузка данных...</div>':t==="orders"?J():F()}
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
    `;const j=a.querySelector("#accountPasswordForm"),B=a.querySelector("#accPasswordStatus"),G=a.querySelector("#accPasswordSubmitBtn");j==null||j.addEventListener("submit",async k=>{if(k.preventDefault(),!B)return;B.style.display="none",B.style.color="",B.textContent="";const S=new FormData(j),ee=String(S.get("currentPassword")??""),R=String(S.get("newPassword")??""),A=String(S.get("confirmPassword")??"");if(R.length<8){B.textContent="Новый пароль должен содержать минимум 8 символов",B.style.display="block";return}if(R!==A){B.textContent="Новый пароль и подтверждение не совпадают",B.style.display="block";return}G&&(G.disabled=!0);try{await le.changePassword({currentPassword:ee,newPassword:R}),j.reset(),B.textContent="Пароль успешно обновлён",B.style.color="var(--success)",B.style.display="block",q("Пароль обновлён")}catch(U){B.textContent=U instanceof we?U.message:"Не удалось обновить пароль",B.style.display="block"}finally{G&&(G.disabled=!1)}}),(K=a.querySelector("#accTopupBtn"))==null||K.addEventListener("click",()=>e.onOpenTopup()),(L=a.querySelector("#accTopupArrowBtn"))==null||L.addEventListener("click",()=>e.onOpenTopup()),a.querySelectorAll("[data-acc-tab]").forEach(k=>{k.addEventListener("click",()=>{const S=k.dataset.accTab;(S==="orders"||S==="transactions")&&(t=S,E())})}),a.querySelectorAll("[data-toggle-order]").forEach(k=>{k.addEventListener("click",()=>{const S=k.dataset.toggleOrder??null;d=d===S?null:S,E()})})},J=()=>s.length===0?'<div class="empty-state">У вас пока нет заказов. Перейдите в <a href="/studio" data-link style="color: var(--gold);">Студию</a>, чтобы создать первый проект.</div>':`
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
            ${s.map(M=>{const P=M,j=d===P.id,B=vn(P.resultUrl),G=P.status==="failed"&&!!P.errorMessage,h=!!(P.resultText||B||G),O=P.status==="processing"&&typeof P.progressPct=="number"&&P.progressPct>0?` · ${Math.round(P.progressPct)}%`:"",K=!!(B&&(P.mediaType==="audio"||/\.(mp3|wav)$/i.test(B))),L=!!(B&&!K&&(P.mediaType==="video"||/\.mp4$/i.test(B))),k=B?B.startsWith("/api/media/")&&!B.includes("?download=1")?`${B}?download=1`:B:null;return`
                  <tr>
                    <td style="white-space: nowrap; color: var(--text-secondary);">${u(Ft(P.createdAt))}</td>
                    <td><span class="studio-tag is-accent">${u(ua(P.mode))}</span></td>
                    <td>
                      <div style="font-weight: 600;">${u(P.title)}</div>
                      <div style="font-size: 12px; color: var(--text-muted); margin-top: 2px;">${u(P.prompt.slice(0,120))}${P.prompt.length>120?"…":""}</div>
                    </td>
                    <td style="font-family: var(--font-mono); white-space: nowrap;">${u(ye(P.costRub))}</td>
                    <td><span class="status-badge status-${u(P.status)}">${u(ei[P.status])}${u(O)}</span></td>
                    <td>
                      ${h?`<button type="button" class="btn btn-subtle" data-toggle-order="${u(P.id)}">${j?"Скрыть":"Открыть"}</button>`:'<span style="color: var(--text-muted); font-size: 12px;">Ожидается</span>'}
                    </td>
                  </tr>
                  ${j&&h?`
                    <tr>
                      <td colspan="6" style="background: var(--bg-elevated);">
                        ${G&&P.errorMessage?`<div class="form-error" style="margin-bottom: 10px;">${u(P.errorMessage)}</div>`:""}
                        ${K&&B?`<audio controls preload="metadata" src="${u(B)}" style="width: 100%; margin-bottom: 10px;"></audio>`:""}
                        ${L&&B?`<video controls playsinline preload="metadata" src="${u(B)}" style="width: 100%; max-height: 360px; border-radius: 12px; margin-bottom: 10px; background: #000;"></video>`:""}
                        ${P.resultText?`<pre style="margin: 0 0 10px; white-space: pre-wrap; font-family: inherit; font-size: 13px; color: var(--text-primary);">${u(P.resultText)}</pre>`:""}
                        ${k?`<a href="${u(k)}" target="_blank" rel="noopener noreferrer" class="btn btn-gold" style="text-decoration: none;">Скачать файл</a>`:""}
                      </td>
                    </tr>
                  `:""}
                `}).join("")}
          </tbody>
        </table>
      </div>
    `,F=()=>n.length===0?'<div class="empty-state">Операций по балансу пока нет.</div>':`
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
            ${n.map(M=>{const P=M.amountKopeks>0?"+":"",j=M.amountKopeks>=0?"var(--success)":"#FCA5A5";return`
                  <tr>
                    <td style="white-space: nowrap; color: var(--text-secondary);">${u(Ft(M.createdAt))}</td>
                    <td>${u(ti[M.type])}</td>
                    <td style="font-family: var(--font-mono); color: ${j}; white-space: nowrap;">${P}${u(ye(M.amountRub))}</td>
                    <td style="font-family: var(--font-mono); white-space: nowrap;">${u(ye(M.balanceAfterRub))}</td>
                    <td style="color: var(--text-secondary);">${u(M.comment)}</td>
                  </tr>
                `}).join("")}
          </tbody>
        </table>
      </div>
    `;return(async()=>{if(!I.user){r=!1,E();return}r=!0,o="",E();try{const[M,P]=await Promise.all([le.getOrders(),le.getWalletTransactions()]);if(m)return;s=M.orders,n=P.transactions}catch(M){if(m)return;o=M instanceof we?M.message:"Не удалось загрузить данные кабинета"}finally{m||(r=!1,E(),g())}})(),()=>{m=!0,v()}}const si=[{value:"pending",label:"В очереди"},{value:"processing",label:"В работе"},{value:"ready",label:"Готово"},{value:"failed",label:"Ошибка"}];function ni(a,e){let t="settings",s=!1,n={usersCount:0,ordersCount:0,totalBalanceKopeks:0},r=[],o=[],d="",m=null,p=[],v=null,y=[],g=null,N="Напиши яркую песню про ночной город и огни проспекта",E="song";const J=()=>{var h;a.innerHTML=`
      <main class="page-main">
        <div class="card" style="max-width: 520px; margin: 24px auto; text-align: center;">
          <h1 class="page-title" style="font-size: 22px;">Доступ запрещён</h1>
          <p class="page-subtitle">Эта страница доступна только администраторам сервиса.</p>
          <div>
            <button id="adminBackHomeBtn" type="button" class="btn btn-gold">На главную</button>
          </div>
        </div>
      </main>
    `,(h=a.querySelector("#adminBackHomeBtn"))==null||h.addEventListener("click",()=>{e("/")})},F=()=>{if(s)return;if(!I.authReady){a.innerHTML='<main class="page-main"><div class="card"><div class="empty-state">Проверка прав доступа...</div></div></main>';return}if(!I.user||I.user.role!=="admin"){J();return}a.innerHTML=`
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
            <strong>${u(ye(n.totalBalanceKopeks/100))}</strong>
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
    `,a.querySelectorAll("[data-admin-tab]").forEach(O=>{O.addEventListener("click",()=>{const K=O.dataset.adminTab;K&&(t=K,G())})});const h=a.querySelector("#adminTabContent");h&&(t==="settings"?re(h):t==="calculator"?M(h):t==="users"?P(h):t==="orders"?j(h):B(h))},re=h=>{var k;const O=I.publicConfig,K=O.generationMode==="ai_live"?"ai_live":"manual",L={poem:"Стих",song:"Песня",clip:"Видеоклип"};h.innerHTML=`
      <h2 class="card-title">Настройки сайта</h2>
      <form id="adminSettingsForm" class="form-stack">
        <div class="grid-2">
          <div class="form-field">
            <label class="form-label" for="setBrandName">Название бренда (brandName)</label>
            <input id="setBrandName" name="brandName" class="form-input" value="${u(O.brandName)}" required />
          </div>
          <div class="form-field">
            <label class="form-label" for="setLegalEntity">Юр. лицо / владелец (legalEntity)</label>
            <input id="setLegalEntity" name="legalEntity" class="form-input" value="${u(O.legalEntity)}" required />
          </div>
        </div>
        <div class="grid-2">
          <div class="form-field">
            <label class="form-label" for="setContactEmail">Контактный Email</label>
            <input id="setContactEmail" name="contactEmail" type="email" class="form-input" value="${u(O.contactEmail)}" required />
          </div>
          <div class="form-field">
            <label class="form-label" for="setOperatorUrl">Telegram оператора (URL)</label>
            <input id="setOperatorUrl" name="operatorTelegramUrl" class="form-input" value="${u(O.operatorTelegramUrl)}" required />
          </div>
        </div>
        <div class="form-field">
          <label class="form-label" for="setOperatorMaxUrl">MAX оператора (URL, пусто — скрыть)</label>
          <input id="setOperatorMaxUrl" name="operatorMaxUrl" class="form-input" value="${u(O.operatorMaxUrl??"")}" placeholder="https://max.ru/..." />
        </div>
        <div class="grid-2">
          <div class="form-field">
            <label class="form-label" for="setPaymentUrl">Ссылка на оплату (paymentUrl)</label>
            <input id="setPaymentUrl" name="paymentUrl" class="form-input" value="${u(O.paymentUrl)}" required />
          </div>
          <div class="form-field">
            <label class="form-label" for="setGenerationMode">Режим генерации заказов</label>
            <select id="setGenerationMode" name="generationMode" class="form-select">
              <option value="manual" ${K==="manual"?"selected":""}>Ручная обработка оператором (manual)</option>
              <option value="ai_live" ${K==="ai_live"?"selected":""}>Автогенерация через ИИ-API (.env)</option>
            </select>
          </div>
        </div>
        <div class="form-field">
          <label class="form-label" for="setPaymentHint">Подсказка по оплате (paymentHint)</label>
          <textarea id="setPaymentHint" name="paymentHint" class="form-textarea" required>${u(O.paymentHint)}</textarea>
        </div>
        <div class="form-field">
          <label class="form-label" for="setLegalDetails">Полные реквизиты ИП / организации (для юр. страниц)</label>
          <textarea id="setLegalDetails" name="legalDetails" class="form-textarea" rows="6">${u(O.legalDetails??"")}</textarea>
        </div>
        ${r.length>0?`
          <div class="form-field">
            <span class="form-label">Статус ИИ-провайдеров (.env)</span>
            <div class="provider-status-grid">
              ${r.map(S=>`
                <div class="provider-pill ${S.configured?"is-ok":"is-off"}">
                  <div class="provider-pill-meta">
                    <strong>${u(L[S.mode])}</strong>
                    <span>${u(S.label||S.provider)}</span>
                  </div>
                  <span class="provider-pill-badge">${S.configured?"Настроен":"Не задан в .env"}</span>
                </div>
              `).join("")}
            </div>
          </div>
        `:""}
        <div>
          <button type="submit" class="btn btn-gold">Сохранить настройки</button>
        </div>
      </form>
    `,(k=h.querySelector("#adminSettingsForm"))==null||k.addEventListener("submit",async S=>{var ie;S.preventDefault();const ee=new FormData(S.currentTarget),A=String(ee.get("generationMode")??"manual")==="ai_live"?"ai_live":"manual",U=Zr.safeParse({brandName:String(ee.get("brandName")??""),legalEntity:String(ee.get("legalEntity")??""),contactEmail:String(ee.get("contactEmail")??""),operatorTelegramUrl:String(ee.get("operatorTelegramUrl")??""),operatorMaxUrl:String(ee.get("operatorMaxUrl")??""),paymentUrl:String(ee.get("paymentUrl")??""),paymentHint:String(ee.get("paymentHint")??""),legalDetails:String(ee.get("legalDetails")??"")});if(!U.success){q(((ie=U.error.issues[0])==null?void 0:ie.message)??"Проверьте поля");return}try{const me=await le.updateAdminSettings({...U.data,generationMode:A});Ws(me.config),q("Настройки сайта сохранены")}catch(me){q(me instanceof we?me.message:"Ошибка сохранения")}})},M=h=>{const O=I.publicConfig.calculator,K=O.pricingMode??"per_word";h.innerHTML=`
      <h2 class="card-title">Настройки калькулятора</h2>
      <div class="grid-2">
        <form id="adminCalcForm" class="form-stack">
          <div class="form-field">
            <label class="form-label" for="calcPricingMode">Режим расчёта</label>
            <select id="calcPricingMode" name="pricingMode" class="form-select">
              <option value="per_word" ${K==="per_word"?"selected":""}>По словам (X × Кг)</option>
              <option value="fixed" ${K==="fixed"?"selected":""}>Фиксированная цена</option>
            </select>
          </div>
          <div class="grid-2">
            <div class="form-field">
              <label class="form-label" for="calcWordPrice">Цена слова (wordPrice)</label>
              <input id="calcWordPrice" name="wordPrice" type="number" step="0.01" min="0" class="form-input" value="${O.wordPrice}" required />
            </div>
            <div class="form-field">
              <label class="form-label" for="calcMinWords">Мин. слов (minWords)</label>
              <input id="calcMinWords" name="minWords" type="number" step="1" min="0" class="form-input" value="${O.minWords}" required />
            </div>
          </div>
          <div class="grid-2">
            <div class="form-field">
              <label class="form-label" for="calcMinOrderRub">Минимальная сумма заказа, ₽</label>
              <input id="calcMinOrderRub" name="minOrderRub" type="number" step="1" min="0" class="form-input" value="${O.minOrderRub}" required />
            </div>
            <div class="form-field">
              <label class="form-label" for="calcMaxOrderRub">Макс. стоимость заказа, ₽ (0 = без лимита)</label>
              <input id="calcMaxOrderRub" name="maxOrderRub" type="number" step="1" min="0" class="form-input" value="${O.maxOrderRub??0}" required />
            </div>
          </div>
          <div class="grid-3">
            <div class="form-field">
              <label class="form-label" for="calcPoem">Кг / Фикс · Стих</label>
              <input id="calcPoem" name="coefPoem" type="number" step="0.1" min="0" class="form-input" value="${O.coefPoem}" required />
            </div>
            <div class="form-field">
              <label class="form-label" for="calcSong">Кг / Фикс · Песня</label>
              <input id="calcSong" name="coefSong" type="number" step="0.1" min="0" class="form-input" value="${O.coefSong}" required />
            </div>
            <div class="form-field">
              <label class="form-label" for="calcClip">Кг / Фикс · Клип</label>
              <input id="calcClip" name="coefClip" type="number" step="0.1" min="0" class="form-input" value="${O.coefClip}" required />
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
              <option value="poem" ${E==="poem"?"selected":""}>Стих</option>
              <option value="song" ${E==="song"?"selected":""}>Песня</option>
              <option value="clip" ${E==="clip"?"selected":""}>Видеоклип</option>
            </select>
          </div>
          <div class="form-field">
            <label class="form-label" for="calcPreviewPrompt">Тестовый промпт</label>
            <textarea id="calcPreviewPrompt" class="form-textarea">${u(N)}</textarea>
          </div>
          <div id="adminCalcPreviewOutput" class="calc-box stitch-admin-calc-out"></div>
        </div>
      </div>
    `;const L=h.querySelector("#adminCalcForm"),k=h.querySelector("#calcPreviewMode"),S=h.querySelector("#calcPreviewPrompt"),ee=h.querySelector("#adminCalcPreviewOutput"),R=()=>{if(!L||!ee)return;const A=new FormData(L),ie={pricingMode:String(A.get("pricingMode")??"per_word")==="fixed"?"fixed":"per_word",wordPrice:Number(A.get("wordPrice")??0)||0,minWords:Math.max(0,Math.floor(Number(A.get("minWords")??0)||0)),minOrderRub:Number(A.get("minOrderRub")??0)||0,maxOrderRub:Math.max(0,Number(A.get("maxOrderRub")??0)||0),coefPoem:Number(A.get("coefPoem")??0)||0,coefSong:Number(A.get("coefSong")??0)||0,coefClip:Number(A.get("coefClip")??0)||0,updatedAt:O.updatedAt};E=(k==null?void 0:k.value)||"song",N=(S==null?void 0:S.value)??"";const me=is(N,E,ie);ee.innerHTML=`
        <div class="calc-head">
          <span class="calc-title">${u(ua(E))}</span>
          <span class="calc-formula-badge">${u(me.formulaText)}</span>
        </div>
        <div class="calc-total-row">
          <span>Итого (${me.effectiveWords} сл.):</span>
          <strong class="calc-total-val">${u(ye(me.totalRub))}</strong>
        </div>
      `};L==null||L.addEventListener("input",R),L==null||L.addEventListener("change",R),k==null||k.addEventListener("change",R),S==null||S.addEventListener("input",R),R(),L==null||L.addEventListener("submit",async A=>{var me;A.preventDefault();const U=new FormData(L),ie=zr.safeParse({pricingMode:String(U.get("pricingMode")??"per_word"),wordPrice:Number(U.get("wordPrice")),minWords:Number(U.get("minWords")),minOrderRub:Number(U.get("minOrderRub")),maxOrderRub:Number(U.get("maxOrderRub")??0),coefPoem:Number(U.get("coefPoem")),coefSong:Number(U.get("coefSong")),coefClip:Number(U.get("coefClip"))});if(!ie.success){q(((me=ie.error.issues[0])==null?void 0:me.message)??"Проверьте числа");return}try{await le.updateAdminCalculator(ie.data),await ar(),q("Настройки калькулятора обновлены")}catch(x){q(x instanceof we?x.message:"Ошибка сохранения")}})},P=h=>{var O,K,L;h.innerHTML=`
      <div style="display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap;">
        <h2 class="card-title">Пользователи и балансы</h2>
        <form id="adminUserSearchForm" style="display: flex; gap: 8px;">
          <input id="adminUserSearchInput" class="form-input" style="width: 240px;" placeholder="Поиск по email или имени..." value="${u(d)}" />
          <button type="submit" class="btn btn-ghost" style="height: 38px;">Найти</button>
        </form>
      </div>

      ${m?`
        <form id="adminBalanceForm" class="card" style="background: var(--bg-elevated); padding: 14px;">
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px;">
            <strong>Корректировка баланса: ${u(m.displayName)} (${u(m.email)})</strong>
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
            ${o.length===0?'<tr><td colspan="6" class="empty-state">Пользователи не найдены</td></tr>':o.map(k=>`
                  <tr>
                    <td><strong>${u(k.displayName)}</strong></td>
                    <td>${u(k.email)}</td>
                    <td><span class="studio-tag ${k.role==="admin"?"is-accent":""}">${u(k.role)}</span></td>
                    <td style="font-family: var(--font-mono); color: var(--gold);">${u(ye(k.balanceRub))}</td>
                    <td style="color: var(--text-secondary); white-space: nowrap;">${u(Ft(k.createdAt))}</td>
                    <td>
                      <button type="button" class="btn btn-subtle" data-pick-user="${u(k.id)}">Изменить баланс</button>
                    </td>
                  </tr>
                `).join("")}
          </tbody>
        </table>
      </div>
    `,(O=h.querySelector("#adminUserSearchForm"))==null||O.addEventListener("submit",async k=>{k.preventDefault();const S=h.querySelector("#adminUserSearchInput");d=(S==null?void 0:S.value.trim())??"",await G()}),h.querySelectorAll("[data-pick-user]").forEach(k=>{k.addEventListener("click",()=>{const S=k.dataset.pickUser;m=o.find(ee=>ee.id===S)??null,F()})}),(K=h.querySelector("#cancelBalanceAdjustBtn"))==null||K.addEventListener("click",()=>{m=null,F()}),(L=h.querySelector("#adminBalanceForm"))==null||L.addEventListener("submit",async k=>{var R;if(k.preventDefault(),!m)return;const S=new FormData(k.currentTarget),ee=Hr.safeParse({amountRub:Number(S.get("amountRub")),comment:String(S.get("comment")??"")});if(!ee.success){q(((R=ee.error.issues[0])==null?void 0:R.message)??"Проверьте сумму и комментарий");return}try{await le.adjustUserBalance(m.id,ee.data),m=null,q("Баланс пользователя обновлён"),await G()}catch(A){q(A instanceof we?A.message:"Ошибка корректировки")}})},j=h=>{var S,ee;h.innerHTML=`
      <h2 class="card-title">Заказы пользователей (${p.length})</h2>

      ${v?`
        <form id="adminOrderEditForm" class="card" style="background: var(--bg-elevated); padding: 14px;">
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px;">
            <strong>Редактирование заказа: ${u(v.title)}</strong>
            <button id="cancelOrderEditBtn" type="button" class="btn btn-subtle">Отмена</button>
          </div>
          <div class="form-field">
            <label class="form-label" for="ordStatus">Статус</label>
            <select id="ordStatus" name="status" class="form-select">
              ${si.map(R=>`<option value="${R.value}" ${(v==null?void 0:v.status)===R.value?"selected":""}>${R.label}</option>`).join("")}
            </select>
          </div>
          <label id="ordRefundOnFailWrap" class="form-checkbox-row">
            <input id="ordRefundOnFail" name="refundOnFail" type="checkbox" />
            <span>Вернуть средства пользователю на баланс при статусе «Ошибка»</span>
          </label>
          <div class="form-field">
            <label class="form-label" for="ordResultText">Текст результата (resultText)</label>
            <textarea id="ordResultText" name="resultText" class="form-textarea">${u(v.resultText??"")}</textarea>
          </div>
          <div class="form-field">
            <label class="form-label" for="ordResultUrl">Ссылка на файл (resultUrl)</label>
            <input id="ordResultUrl" name="resultUrl" class="form-input" value="${u(v.resultUrl??"")}" placeholder="https://..." />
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
            ${p.length===0?'<tr><td colspan="7" class="empty-state">Заказов пока нет</td></tr>':p.map(R=>{const A=R,U=A.status==="failed"&&A.errorMessage?`<div style="font-size: 11.5px; color: var(--accent-red); margin-top: 4px;">${u(A.errorMessage.slice(0,120))}${A.errorMessage.length>120?"…":""}</div>`:"";return`
                  <tr>
                    <td style="white-space: nowrap; color: var(--text-secondary);">${u(Ft(A.createdAt))}</td>
                    <td>${u(A.userEmail??A.userId)}</td>
                    <td><span class="studio-tag is-accent">${u(ua(A.mode))}</span></td>
                    <td style="max-width: 280px;">
                      <div style="font-weight: 600;">${u(A.title)}</div>
                      <div style="font-size: 12px; color: var(--text-muted);">${u(A.prompt.slice(0,100))}${A.prompt.length>100?"…":""}</div>
                      ${U}
                    </td>
                    <td style="font-family: var(--font-mono); white-space: nowrap;">${u(ye(A.costRub))}</td>
                    <td><span class="status-badge status-${u(A.status)}">${u(A.status)}</span></td>
                    <td style="white-space: nowrap;">
                      <div style="display: flex; gap: 6px; align-items: center;">
                        <button type="button" class="btn btn-subtle" data-edit-order="${u(A.id)}">Изменить</button>
                        ${A.status==="failed"?`<button type="button" class="btn btn-subtle" data-retry-order="${u(A.id)}">Повторить</button>`:""}
                      </div>
                    </td>
                  </tr>
                `}).join("")}
          </tbody>
        </table>
      </div>
    `,h.querySelectorAll("[data-edit-order]").forEach(R=>{R.addEventListener("click",()=>{const A=R.dataset.editOrder;v=p.find(U=>U.id===A)??null,F()})}),h.querySelectorAll("[data-retry-order]").forEach(R=>{R.addEventListener("click",async()=>{const A=R.dataset.retryOrder;if(A){R.disabled=!0;try{await le.retryAdminOrder(A),q("Заказ поставлен на повторную генерацию"),await G()}catch(U){R.disabled=!1,q(U instanceof we?U.message:"Не удалось повторить заказ")}}})}),(S=h.querySelector("#cancelOrderEditBtn"))==null||S.addEventListener("click",()=>{v=null,F()});const O=h.querySelector("#ordStatus"),K=h.querySelector("#ordRefundOnFail"),L=h.querySelector("#ordRefundOnFailWrap"),k=()=>{if(!v||!O||!K)return;const R=O.value==="failed"&&v.status!=="failed"&&v.costKopeks>0;K.disabled=!R,R||(K.checked=!1),L&&(L.style.opacity=R?"1":"0.55")};O==null||O.addEventListener("change",k),k(),(ee=h.querySelector("#adminOrderEditForm"))==null||ee.addEventListener("submit",async R=>{var je;if(R.preventDefault(),!v)return;const A=R.currentTarget,U=new FormData(A),ie=String(U.get("resultText")??"").trim(),me=String(U.get("resultUrl")??"").trim(),x=!!(K&&!K.disabled&&K.checked),Oe=Wr.safeParse({status:String(U.get("status")??"pending"),resultText:ie||null,resultUrl:me||null});if(!Oe.success){q(((je=Oe.error.issues[0])==null?void 0:je.message)??"Проверьте поля заказа");return}try{await le.updateAdminOrder(v.id,{...Oe.data,refundOnFail:x}),v=null,q("Заказ обновлён"),await G()}catch(ge){q(ge instanceof we?ge.message:"Ошибка обновления заказа")}})},B=h=>{var O,K;h.innerHTML=`
      <h2 class="card-title">Управление FAQ</h2>
      <form id="adminFaqForm" class="card" style="background: var(--bg-elevated); padding: 14px;">
        <div style="display: flex; align-items: center; justify-content: space-between;">
          <strong>${g?"Редактировать вопрос":"Добавить новый вопрос"}</strong>
          ${g?'<button id="cancelFaqEditBtn" type="button" class="btn btn-subtle">Отмена</button>':""}
        </div>
        <div class="form-field">
          <label class="form-label" for="faqQuestion">Вопрос</label>
          <input id="faqQuestion" name="question" class="form-input" value="${u((g==null?void 0:g.question)??"")}" required />
        </div>
        <div class="form-field">
          <label class="form-label" for="faqAnswer">Ответ</label>
          <textarea id="faqAnswer" name="answer" class="form-textarea" required>${u((g==null?void 0:g.answer)??"")}</textarea>
        </div>
        <div class="grid-2">
          <div class="form-field">
            <label class="form-label" for="faqSortOrder">Порядок сортировки</label>
            <input id="faqSortOrder" name="sortOrder" type="number" class="form-input" value="${(g==null?void 0:g.sortOrder)??10}" required />
          </div>
          <label class="form-checkbox-row" style="align-self: end; padding-bottom: 8px;">
            <input id="faqPublished" name="isPublished" type="checkbox" ${g?g.isPublished?"checked":"":"checked"} />
            <span>Опубликовано</span>
          </label>
        </div>
        <div>
          <button type="submit" class="btn btn-gold">${g?"Сохранить вопрос":"Добавить вопрос"}</button>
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
            ${y.length===0?'<tr><td colspan="4" class="empty-state">Вопросов пока нет</td></tr>':y.map(L=>`
                  <tr>
                    <td style="font-family: var(--font-mono);">${L.sortOrder}</td>
                    <td>
                      <strong>${u(L.question)}</strong>
                      <div style="font-size: 12px; color: var(--text-muted); margin-top: 2px;">${u(L.answer.slice(0,110))}${L.answer.length>110?"…":""}</div>
                    </td>
                    <td>${L.isPublished?"Опубликован":"Скрыт"}</td>
                    <td style="white-space: nowrap;">
                      <button type="button" class="btn btn-subtle" data-edit-faq="${u(L.id)}">Изм.</button>
                      <button type="button" class="btn btn-subtle" style="color: #FCA5A5;" data-del-faq="${u(L.id)}">Удалить</button>
                    </td>
                  </tr>
                `).join("")}
          </tbody>
        </table>
      </div>
    `,(O=h.querySelector("#cancelFaqEditBtn"))==null||O.addEventListener("click",()=>{g=null,F()}),h.querySelectorAll("[data-edit-faq]").forEach(L=>{L.addEventListener("click",()=>{const k=L.dataset.editFaq;g=y.find(S=>S.id===k)??null,F()})}),h.querySelectorAll("[data-del-faq]").forEach(L=>{L.addEventListener("click",async()=>{const k=L.dataset.delFaq;if(k)try{await le.deleteAdminFaq(k),q("Вопрос удалён"),await G()}catch(S){q(S instanceof we?S.message:"Ошибка удаления")}})}),(K=h.querySelector("#adminFaqForm"))==null||K.addEventListener("submit",async L=>{var A,U;L.preventDefault();const k=L.currentTarget,S=new FormData(k),ee=((A=k.querySelector("#faqPublished"))==null?void 0:A.checked)===!0,R=Gr.safeParse({question:String(S.get("question")??""),answer:String(S.get("answer")??""),sortOrder:Number(S.get("sortOrder")??10),isPublished:ee});if(!R.success){q(((U=R.error.issues[0])==null?void 0:U.message)??"Проверьте поля FAQ");return}try{g?(await le.updateAdminFaq(g.id,R.data),q("Вопрос обновлён")):(await le.createAdminFaq(R.data),q("Вопрос добавлен")),g=null,await G()}catch(ie){q(ie instanceof we?ie.message:"Ошибка сохранения FAQ")}})},G=async()=>{if(s||!I.user||I.user.role!=="admin"){F();return}try{const h=await le.getAdminOverview();if(s)return;if(n=h.stats,r=h.providers??[],Ws(h.config),t==="users"){const O=await le.getAdminUsers(d);s||(o=O.users)}else if(t==="orders"){const O=await le.getAdminOrders();s||(p=O.orders)}else if(t==="faq"){const O=await le.getAdminFaq();s||(y=O.items)}}catch(h){s||q(h instanceof we?h.message:"Ошибка загрузки админ-данных")}F()};return G(),()=>{s=!0}}function ri(a,e={}){let t=e.initialTab??"login",s="",n=!1;const r=()=>{a.innerHTML="",document.removeEventListener("keydown",o)},o=m=>{m.key==="Escape"&&r()};document.addEventListener("keydown",o);const d=()=>{var p,v;a.innerHTML=`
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

          ${s?`<div class="form-error" role="alert">${u(s)}</div>`:""}

          <form id="authForm" class="form-stack" novalidate>
            ${t==="register"?`
              <div class="form-field">
                <label class="form-label" for="authDisplayName">Имя</label>
                <input id="authDisplayName" name="displayName" type="text" class="form-input" placeholder="Например, Алексей" required autocomplete="name" />
              </div>
            `:""}

            <div class="form-field">
              <label class="form-label" for="authEmail">Email</label>
              <input id="authEmail" name="email" type="email" class="form-input" placeholder="name@mail.ru" required autocomplete="email" />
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
    `,(p=a.querySelector("#closeAuthModalBtn"))==null||p.addEventListener("click",r),(v=a.querySelector("#authModalBackdrop"))==null||v.addEventListener("click",y=>{y.target===y.currentTarget&&r()}),a.querySelectorAll("[data-auth-tab]").forEach(y=>{y.addEventListener("click",()=>{const g=y.dataset.authTab;(g==="login"||g==="register")&&(t=g,s="",d())})}),a.querySelectorAll("a[data-link]").forEach(y=>{y.addEventListener("click",()=>{r()})});const m=a.querySelector("#authForm");m==null||m.addEventListener("submit",async y=>{var J,F,re,M,P;if(y.preventDefault(),n)return;s="";const g=new FormData(m),N=String(g.get("email")??"").trim(),E=String(g.get("password")??"");if(t==="login"){const j=Dr.safeParse({email:N,password:E});if(!j.success){s=((J=j.error.issues[0])==null?void 0:J.message)??"Проверьте поля формы",d();return}n=!0,d();try{const B=await le.login(j.data);da(B.user),q(`Добро пожаловать, ${B.user.displayName}!`),r(),(F=e.onSuccess)==null||F.call(e)}catch(B){n=!1,s=B instanceof we?B.message:"Ошибка авторизации",d()}}else{const j=String(g.get("displayName")??"").trim(),B=((re=m.querySelector("#authAcceptLegal"))==null?void 0:re.checked)===!0,G=jr.safeParse({email:N,password:E,displayName:j,acceptLegal:B});if(!G.success){s=((M=G.error.issues[0])==null?void 0:M.message)??"Проверьте поля формы",d();return}n=!0,d();try{const h=await le.register(G.data);da(h.user),q(`Аккаунт создан! Добро пожаловать, ${h.user.displayName}`),r(),(P=e.onSuccess)==null||P.call(e)}catch(h){n=!1,s=h instanceof we?h.message:"Ошибка регистрации",d()}}})};d()}const ii=[{id:"f1",question:"Как рассчитывается стоимость генерации?",answer:"Стоимость считается по формуле X × Кг = Y, где X — количество слов в вашем промпте (с учётом минимального порога), а Кг — коэффициент выбранного формата: стих, песня или видеоклип.",sortOrder:1,isPublished:!0},{id:"f2",question:"Как пополнить баланс на платформе?",answer:"Нажмите «+ Пополнить» в шапке или в личном кабинете, перейдите по защищённой ссылке оплаты и после подтверждения баланс обновится.",sortOrder:2,isPublished:!0},{id:"f3",question:"Чем отличаются режимы «Стих», «Песня» и «Видеоклип»?",answer:"«Стих» создаёт текст с ритмом и рифмой, «Песня» — готовый аудиомикс с вокалом и аранжировкой, а «Видеоклип» добавляет видеоряд и синхронизированные титры.",sortOrder:3,isPublished:!0},{id:"f4",question:"Сколько времени занимает обработка заказа?",answer:"Обычно генерация занимает от 30 секунд до нескольких минут. Готовый материал сразу появляется в Личном кабинете и в библиотеке Студии.",sortOrder:4,isPublished:!0},{id:"f5",question:"Можно ли скорректировать результат или уточнить параметры?",answer:"Да, в Студии доступна монтажная лента для подрезки и редактирования клипа, а также кнопка вызова оператора в Telegram.",sortOrder:5,isPublished:!0},{id:"f6",question:"Где хранятся мои заказы и история списаний?",answer:"Все созданные проекты и операции по балансу сохраняются в вашем Личном кабинете во вкладках «История заказов» и «Пополнения и списания».",sortOrder:6,isPublished:!0}];function oi(a){let e=[],t=!0,s=null,n=!1;const r=()=>{if(n)return;const{publicConfig:d}=I,m=_e(d.operatorTelegramUrl),p=_e(d.operatorMaxUrl);a.innerHTML=`
      <main class="stitch-faq-main">
        <h1 class="stitch-faq-h1">Частые<br/>вопросы</h1>

        

        <div class="stitch-faq-grid">
          <div class="stitch-faq-col-left">
            ${t?'<div class="empty-state">Загрузка вопросов...</div>':e.length===0?'<div class="empty-state">Список вопросов пока пуст.</div>':`
                <div class="stitch-faq-list">
                  ${e.map((v,y)=>{const g=s===v.id,N=String(y+1).padStart(2,"0");return`
                        <article class="stitch-faq-item ${g?"is-open":""}">
                          <button type="button" class="stitch-faq-trigger" data-faq-id="${u(v.id)}" aria-expanded="${String(g)}">
                            <span class="stitch-faq-num">${N}</span>
                            <span class="stitch-faq-q">${u(v.question)}</span>
                            <span class="stitch-faq-sign" aria-hidden="true">${g?"−":"+"}</span>
                          </button>
                          <div class="stitch-faq-answer">${u(v.answer)}</div>
                        </article>
                      `}).join("")}
                </div>
              `}
          </div>

          <aside class="stitch-faq-col-right">
            <div class="stitch-faq-operator-island">
              <p>Не знаете, как составить промт? Позовите оператора, и он вам поможет</p>
              <div class="cta-cluster" style="flex-wrap: wrap;">
                ${m?`
                    <a href="${u(m)}" target="_blank" rel="noopener noreferrer" class="btn-pill stitch-faq-op-btn">Написать в Telegram</a>
                    <a href="${u(m)}" target="_blank" rel="noopener noreferrer" class="btn-arrow-disc stitch-faq-op-arrow" aria-label="Написать в Telegram">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
                      </svg>
                    </a>
                  `:""}
                ${p?`<a href="${u(p)}" target="_blank" rel="noopener noreferrer" class="btn-pill stitch-faq-op-btn">Написать в MAX</a>`:""}
                ${!m&&!p?'<a href="/studio" data-link class="btn-pill stitch-faq-op-btn">Открыть студию</a>':""}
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
    `,a.querySelectorAll("[data-faq-id]").forEach(v=>{v.addEventListener("click",()=>{const y=v.dataset.faqId??null;s=s===y?null:y,r()})})};return(async()=>{var d,m;try{const p=await le.getPublicFaq();if(n)return;e=p.items,s=((d=e[0])==null?void 0:d.id)??null}catch{if(n)return;e=ii,s=((m=e[0])==null?void 0:m.id)??null}finally{n||(t=!1,r())}})(),()=>{n=!0}}const li=`
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`,ci=`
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
`;function un(a,e,t){const s=a.createShader(e);return s?(a.shaderSource(s,t),a.compileShader(s),a.getShaderParameter(s,a.COMPILE_STATUS)?s:(a.deleteShader(s),null)):null}function di(a){var pt;if(typeof window>"u"||typeof document>"u")return()=>{};a.querySelectorAll(".stitch-hero-aura-canvas, .stitch-hero-aura-fallback").forEach(te=>te.remove());const e=document.createElement("canvas");e.className="stitch-hero-aura-canvas",e.setAttribute("aria-hidden","true"),a.insertBefore(e,a.firstChild);const t=e.getContext("webgl",{alpha:!0,antialias:!0,premultipliedAlpha:!0,powerPreference:"high-performance"});if(!t){e.remove();const te=document.createElement("div");return te.className="stitch-hero-aura-fallback",te.setAttribute("aria-hidden","true"),a.insertBefore(te,a.firstChild),()=>te.remove()}const s=un(t,t.VERTEX_SHADER,li),n=un(t,t.FRAGMENT_SHADER,ci);if(!s||!n)return e.remove(),()=>{};const r=t.createProgram();if(!r)return e.remove(),()=>{};if(t.attachShader(r,s),t.attachShader(r,n),t.linkProgram(r),!t.getProgramParameter(r,t.LINK_STATUS))return e.remove(),()=>{};const o=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,o),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),t.STATIC_DRAW);const d=t.getAttribLocation(r,"aPos");t.enableVertexAttribArray(d),t.vertexAttribPointer(d,2,t.FLOAT,!1,0,0);const m=t.getUniformLocation(r,"uTime"),p=t.getUniformLocation(r,"uIntro"),v=t.getUniformLocation(r,"uDarkMix"),y=t.getUniformLocation(r,"uResolution"),g=t.getUniformLocation(r,"uPointer"),N=t.getUniformLocation(r,"uPointerActive"),E=t.getUniformLocation(r,"uPulsePos"),J=t.getUniformLocation(r,"uPulse");let F=Dt()==="dark"?1:0,re=F,M=.5,P=.5,j=.5,B=.5,G=0,h=0,O=.5,K=.5,L=0,k=!0,S=!document.hidden,ee=!1,R=0,A=performance.now();const U=A,ie=((pt=window.matchMedia)==null?void 0:pt.call(window,"(prefers-reduced-motion: reduce)").matches)??!1,me=()=>{const te=e.getBoundingClientRect(),ne=Math.min(window.devicePixelRatio||1,2),xe=Math.max(2,Math.floor(te.width*ne)),Be=Math.max(2,Math.floor(te.height*ne));(e.width!==xe||e.height!==Be)&&(e.width=xe,e.height=Be)},x=(te,ne)=>{const xe=e.getBoundingClientRect();if(xe.width<=0||xe.height<=0)return null;const Be=(te-xe.left)/xe.width,Ht=1-(ne-xe.top)/xe.height;return[Math.max(0,Math.min(1,Be)),Math.max(0,Math.min(1,Ht))]},Oe=te=>{if(ie)return;const ne=x(te.clientX,te.clientY);ne&&(M=ne[0],P=ne[1],G=1)},je=()=>{G=0,M=.5,P=.5},ge=te=>{if(ie)return;const ne=x(te.clientX,te.clientY);ne&&(O=ne[0],K=ne[1],L=1,M=ne[0],P=ne[1],G=1)},Lt=()=>{F=Dt()==="dark"?1:0,ie&&at(performance.now())},at=te=>{const ne=Math.min((te-A)*.001,.05);A=te;const xe=(te-U)*.001;re+=(F-re)*Math.min(1,ne*8),j+=(M-j)*Math.min(1,ne*7),B+=(P-B)*Math.min(1,ne*7),h+=(G-h)*Math.min(1,ne*4),L=Math.max(0,L-ne*1.15);const Be=ie?1:Math.min(xe/1.15,1);t.viewport(0,0,e.width,e.height),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.useProgram(r),t.uniform1f(m,ie?.8:xe),t.uniform1f(p,Be),t.uniform1f(v,re),t.uniform2f(y,e.width,e.height),t.uniform2f(g,j,B),t.uniform1f(N,h),t.uniform2f(E,O,K),t.uniform1f(J,L),t.drawArrays(t.TRIANGLES,0,6)},At=te=>{if(ee||!k||!S||ie){R=0;return}at(te),R=requestAnimationFrame(At)},dt=()=>{ee||R||!k||!S||ie||(A=performance.now(),R=requestAnimationFrame(At))},Mt=()=>{S=!document.hidden,S&&dt()},Pt=new ResizeObserver(()=>{me(),ie&&at(performance.now())});Pt.observe(e);const ut=new IntersectionObserver(te=>{var ne;k=!!((ne=te[0])!=null&&ne.isIntersecting),k&&dt()},{threshold:.01});return ut.observe(a),window.addEventListener("pointermove",Oe,{passive:!0}),window.addEventListener("pointerdown",ge,{passive:!0}),document.addEventListener("pointerleave",je,{passive:!0}),document.addEventListener("visibilitychange",Mt),window.addEventListener(Ka,Lt),me(),at(performance.now()),dt(),()=>{var te;ee=!0,R&&cancelAnimationFrame(R),Pt.disconnect(),ut.disconnect(),window.removeEventListener("pointermove",Oe),window.removeEventListener("pointerdown",ge),document.removeEventListener("pointerleave",je),document.removeEventListener("visibilitychange",Mt),window.removeEventListener(Ka,Lt),e.remove();try{t.deleteBuffer(o),t.deleteProgram(r),t.deleteShader(s),t.deleteShader(n),(te=t.getExtension("WEBGL_lose_context"))==null||te.loseContext()}catch{}}}function ui(a){let e=!1,t="song",s="Бодрый синти-поп трек про ночной мегаполис",n=null;const r=()=>{const m=a.querySelector("#landingCalcMount");if(!m)return;const p=I.publicConfig.calculator,v=is(s,t,p);m.innerHTML=`<span class="stitch-calc-formula">${u(v.formulaText)}</span>`},o=()=>{const m=a.querySelector("#landingTariffsMount");if(!m)return;const p=I.publicConfig.calculator,v=p.pricingMode==="fixed",y=g=>v?ye(g):`от ${ye(Math.max(p.minOrderRub,p.minWords*p.wordPrice*g))}`;m.innerHTML=`
      <a href="/studio" data-link class="stitch-island-card is-sand" aria-label="01 Стих">
        <div class="stitch-island-stage">
          <div class="stitch-lyric-paper">
            <div class="stitch-lyric-tag">01 / ЛИРИКА</div>
            <p>В городе белых ночей<br/>звук обретает форму,<br/>каждый аккорд точней,<br/>каждый кадр — как норма.</p>
          </div>
        </div>
        <div class="stitch-island-foot">
          <span>01 СТИХ</span>
          <span>${u(y(p.coefPoem))}</span>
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
          <span>${u(y(p.coefSong))}</span>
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
          <span>${u(y(p.coefClip))}</span>
        </div>
      </a>
    `};return(()=>{if(e)return;const{publicConfig:m}=I,p=_e(m.operatorTelegramUrl),v=_e(m.operatorMaxUrl),y=u(m.brandName);a.innerHTML=`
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
            <input id="landingCalcPrompt" type="text" class="stitch-calc-input" value="${u(s)}" placeholder="Опишите сюжет, настроение или повод..." />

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
          <div class="stitch-mono-label">${y} · 2026</div>
          <div class="stitch-operator-row">
            <h3 class="stitch-operator-title">Нужна помощь с промтом?</h3>
            <div class="stitch-operator-actions">
              ${p?`<a href="${u(p)}" target="_blank" rel="noopener noreferrer" class="btn-pill btn-pill-outline">Позвать оператора в Telegram</a>`:""}
              ${v?`<a href="${u(v)}" target="_blank" rel="noopener noreferrer" class="btn-pill btn-pill-outline">Написать в MAX</a>`:""}
              ${!p&&!v?'<a href="/faq" data-link class="btn-pill btn-pill-outline">Перейти в FAQ</a>':""}
            </div>
          </div>
        </section>
      </main>
    `,o(),r(),a.querySelectorAll("[data-landing-mode]").forEach(E=>{E.addEventListener("click",()=>{const J=E.dataset.landingMode;J&&(t=J,a.querySelectorAll("[data-landing-mode]").forEach(F=>{F.classList.toggle("is-selected",F.dataset.landingMode===J)}),r())})});const g=a.querySelector("#landingCalcPrompt");g==null||g.addEventListener("input",()=>{s=g.value,r()});const N=a.querySelector(".stitch-hero");N&&(n==null||n(),n=di(N))})(),{refreshConfig:()=>{o(),r()},destroy:()=>{e=!0,n==null||n(),n=null}}}function Ga(a,e){const{publicConfig:t}=I,s=t.brandName.trim(),n=t.legalEntity.trim(),r=u(s),o=u(n),m=n.length>0&&n.toLowerCase()!==s.toLowerCase()?`${r} · ${o}`:r,p=u(t.contactEmail),v=_e(t.operatorTelegramUrl),y=_e(t.operatorMaxUrl),g=v?`<a href="${u(v)}" target="_blank" rel="noopener noreferrer">${u(v)}</a>`:"Telegram оператора",N=y?`<a href="${u(y)}" target="_blank" rel="noopener noreferrer">MAX оператора</a>`:"",E=N?`${g} или ${N}`:g,J=(t.legalDetails??"").trim(),F=J?`
      <h2>Реквизиты Исполнителя</h2>
      <div class="legal-requisites-box">
        ${J.split(/\r?\n/).map(j=>j.trim()).filter(Boolean).map(j=>`<div>${u(j)}</div>`).join("")}
      </div>
    `:"",re={terms:"Пользовательское соглашение",privacy:"Политика конфиденциальности",cookies:"Политика использования файлов cookie"},M=(j,B)=>`<a href="/legal/${j}" data-link class="page-tab-btn ${j===e?"is-active":""}" style="display: inline-flex; align-items: center; text-decoration: none;">${B}</a>`,P=e==="terms"?`
        <h2>1. Общие положения</h2>
        <p>Настоящее Пользовательское соглашение регулирует порядок использования онлайн-сервиса <strong>${r}</strong> (далее — «Сервис»), предоставляемого <strong>${o}</strong>.</p>
        <p>Регистрируясь в Сервисе или оформляя заказ на генерацию стихов, песен или видеоклипов, пользователь подтверждает принятие условий настоящего Соглашения в полном объёме.</p>

        <h2>2. Предмет соглашения и порядок расчёта стоимости</h2>
        <p>Сервис предоставляет пользователю доступ к инструментам создания текстовых, музыкальных и видеоматериалов по описанию (промпту).</p>
        <p>Ориентировочная стоимость заказа рассчитывается в студии автоматически до подтверждения: по формуле <strong>X × Кг = Y</strong> (где X — количество слов в промпте с учётом минимального порога, а Кг — коэффициент режима «Стих», «Песня», «Видеоклип») либо по фиксированному тарифу режима, указанному в интерфейсе. Окончательная сумма списания фиксируется сервером в момент создания заказа.</p>

        <h2>3. Порядок оплаты и возврата денежных средств</h2>
        <p>Оплата заказов осуществляется с внутреннего баланса пользователя в российских рублях. При недостаточном балансе пользователь может пополнить его через платёжную форму или обратившись к оператору (${g}).</p>
        <p>Возврат неиспользованного остатка денежных средств на балансе, а также возврат по ошибочным или дублирующим списаниям осуществляется по обращению пользователя в службу поддержки на адрес <a href="mailto:${p}">${p}</a> или через ${g} с указанием email аккаунта, даты и суммы операции. Средства по неисполненным заказам (при техническом сбое со статусом «Ошибка») возвращаются на внутренний баланс или по исходным платёжным реквизитам в течение 3–10 рабочих дней.</p>

        <h2>4. Интеллектуальная собственность и ответственность</h2>
        <p>Пользователь обязуется не использовать Сервис для создания материалов, нарушающих законодательство РФ и права третьих лиц. Администрация Сервиса оставляет за собой право приостановить обслуживание при нарушении условий Соглашения.</p>

        <h2>5. Контакты</h2>
        <p>По всем вопросам работы Сервиса вы можете обратиться по адресу <a href="mailto:${p}">${p}</a> или через ${E}.</p>
        ${F}
      `:e==="privacy"?`
        <h2>1. Какие данные мы собираем</h2>
        <p>Сервис <strong>${r}</strong> (${o}) обрабатывает минимально необходимый объём персональных данных: адрес электронной почты, отображаемое имя, хеш пароля, историю заказов и операций по балансу.</p>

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
        <p>Пользователь вправе запросить уточнение или удаление своих персональных данных, направив обращение на <a href="mailto:${p}">${p}</a> или оператору (${E}).</p>
        ${F}
      `:`
        <h2>1. Что такое файлы cookie</h2>
        <p>Cookie — это небольшие текстовые файлы, сохраняемые браузером при посещении сайта <strong>${r}</strong>.</p>

        <h2>2. Какие cookie мы используем</h2>
        <ul>
          <li><strong>Технические (обязательные) cookie</strong> — необходимы для поддержания авторизованной сессии (<code>zk_session</code>) и корректной работы личного кабинета и студии.</li>
          <li><strong>Локальное хранилище браузера (localStorage)</strong> — используется для запоминания факта принятия уведомления о cookie и выбранной темы интерфейса (<code>zvukkadr_theme</code>).</li>
        </ul>

        <h2>3. Управление cookie</h2>
        <p>Вы можете отключить или удалить cookie в настройках вашего браузера. При отключении технических cookie авторизация и оформление заказов в Сервисе будут недоступны.</p>

        <h2>4. Обратная связь</h2>
        <p>Вопросы по политике cookie можно направлять на <a href="mailto:${p}">${p}</a>.</p>
      `;a.innerHTML=`
    <main class="page-main">
      <div class="page-header">
        <div>
          <h1 class="page-title">${u(re[e])}</h1>
          <p class="page-subtitle">${m}</p>
        </div>
        <a href="/studio" data-link class="btn btn-ghost">Вернуться в студию</a>
      </div>

      <nav class="legal-nav" aria-label="Юридические документы">
        ${M("terms","Пользовательское соглашение")}
        ${M("privacy","Политика конфиденциальности")}
        ${M("cookies","Политика cookie")}
      </nav>

      <article class="card legal-article">
        ${P}
      </article>
    </main>
  `}Qn();Hn(document);const $n=document.getElementById("app");if(!$n)throw new Error("Root #app element not found");$n.innerHTML=`
  <div class="studio-shell">
    <div id="headerMount"></div>
    <div id="viewMount" style="display: flex; flex-direction: column; flex: 1; min-height: 0;"></div>
    <div id="footerMount"></div>
  </div>
  <div id="cookieMount"></div>
  <div id="modalMount"></div>
  <div id="toast" class="toast" role="status" aria-live="polite"></div>
`;const pi=document.getElementById("headerMount"),Ue=document.getElementById("viewMount"),mi=document.getElementById("footerMount"),fi=document.getElementById("cookieMount"),Cn=document.getElementById("modalMount");let Ge=null,ca=null,Qe=null,jt=null,pn,mn=!1;const En=a=>{var t;const e=((t=a.split("?")[0])==null?void 0:t.split("#")[0])||"/";return e.length>1&&e.endsWith("/")?e.slice(0,-1):e},ns=(a="login")=>{ri(Cn,{initialTab:a})},rs=(a={})=>{cr(Cn,a)},Ln=()=>{lr(pi,{onOpenAuth:ns,onOpenTopup:()=>rs(),onNavigate:us,onSearchInput:a=>{I.studioSearchQuery=a,Qe==null||Qe.setSearchQuery(a)}}),nr(mi)},zt=a=>{switch(ca&&(ca(),ca=null),Ge&&(Ge(),Ge=null),Qe=null,jt=null,I.currentPath=a,Ln(),a){case"/":{const e=ui(Ue);jt=e,Ge=e.destroy;break}case"/studio":{const e=Jr(Ue,{onOpenAuth:ns,onOpenTopup:t=>rs(t?{requiredKopeks:t.requiredKopeks,balanceKopeks:t.balanceKopeks,paymentUrl:t.paymentUrl}:{})});I.studioSearchQuery&&e.setSearchQuery(I.studioSearchQuery),Qe=e,Ge=e.destroy;break}case"/account":{Ge=ai(Ue,{onOpenAuth:ns,onOpenTopup:()=>rs()});break}case"/faq":{Ge=oi(Ue);break}case"/admin":{Ge=ni(Ue,us);break}case"/legal/terms":{Ga(Ue,"terms");break}case"/legal/privacy":{Ga(Ue,"privacy");break}case"/legal/cookies":{Ga(Ue,"cookies");break}default:{Ue.innerHTML=`
        <main class="page-main">
          <div class="card" style="max-width: 520px; margin: 24px auto; text-align: center;">
            <h1 class="page-title" style="font-size: 24px;">Страница не найдена</h1>
            <p class="page-subtitle">Запрошенный адрес не существует.</p>
            <div>
              <a href="/studio" data-link class="btn btn-gold" style="text-decoration: none;">Перейти в студию</a>
            </div>
          </div>
        </main>
      `;break}}ca=Gn(Ue)},ds=()=>{{const a=window.location.hash.replace(/^#/,"");return En(a||"/")}};function us(a){const e=En(a);if(e===I.currentPath){window.scrollTo({top:0,behavior:"smooth"});return}window.location.hash=`#${e}`,zt(e),window.scrollTo({top:0})}document.addEventListener("click",a=>{const e=a.target,t=e==null?void 0:e.closest("a[data-link]");if(!t||a.metaKey||a.ctrlKey||a.shiftKey||a.altKey||t.target==="_blank")return;const s=t.getAttribute("href");!s||!s.startsWith("/")||(a.preventDefault(),us(s))});window.addEventListener("popstate",()=>{zt(ds())});window.addEventListener("hashchange",()=>{const a=ds();a!==I.currentPath&&zt(a)});tr(a=>{var s;Ln(),Qe==null||Qe.refreshConfig(),jt==null||jt.refreshConfig();const e=((s=a.user)==null?void 0:s.id)??null;(e!==pn||a.authReady!==mn)&&(pn=e,mn=a.authReady,(a.currentPath==="/account"||a.currentPath==="/admin")&&zt(a.currentPath))});Jn(fi);zt(ds());I.authReady=!0;
