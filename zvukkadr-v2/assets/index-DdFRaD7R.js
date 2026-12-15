var zn=Object.defineProperty;var Hn=(a,e,t)=>e in a?zn(a,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[e]=t;var Be=(a,e,t)=>Hn(a,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))s(n);new MutationObserver(n=>{for(const r of n)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function t(n){const r={};return n.integrity&&(r.integrity=n.integrity),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?r.credentials="include":n.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(n){if(n.ep)return;n.ep=!0;const r=t(n);fetch(n.href,r)}})();const Wn=90,ts=".ui-press, .ui-switch, .ui-dim, .ui-link";function Gn(a,e,t){return a<e?e:a>t?t:a}function Kn(a){return!!a.disabled||a.getAttribute("aria-disabled")==="true"}function Xn(a){if(a.classList.contains("ui-press--surface"))return"0.985";const e=a.getBoundingClientRect();return Gn(1-8/Math.max(e.width+e.height,1),.9,.985).toFixed(4)}function Ws(a,e,t){if(Kn(a))return;const s=a.getBoundingClientRect();a.style.setProperty("--ui-press-scale",Xn(a)),e!==void 0&&t!==void 0&&s.width>0&&s.height>0?(a.style.setProperty("--ui-px",`${((e-s.left)/s.width*100).toFixed(1)}%`),a.style.setProperty("--ui-py",`${((t-s.top)/s.height*100).toFixed(1)}%`)):(a.style.setProperty("--ui-px","50%"),a.style.setProperty("--ui-py","50%")),a._uiPressAt=performance.now(),a._uiPressTimer!==void 0&&window.clearTimeout(a._uiPressTimer),a.setAttribute("data-pressed","")}function as(a){if(!a||!a.hasAttribute("data-pressed"))return;const e=performance.now()-(a._uiPressAt??0),t=Math.max(0,Wn-e);a._uiPressTimer!==void 0&&window.clearTimeout(a._uiPressTimer),a._uiPressTimer=window.setTimeout(()=>{a.removeAttribute("data-pressed"),a.style.removeProperty("--ui-px"),a.style.removeProperty("--ui-py")},t)}function Gs(a=document){a.querySelectorAll("button, .btn, .btn-pill, .btn-arrow-disc, .stitch-mode-pill, .stitch-faq-trigger, .operator-help-link").forEach(e=>{e.classList.add("ui-press","ui-focus"),(e.classList.contains("btn-gold")||e.classList.contains("btn-pill")||e.classList.contains("btn-arrow-disc")||e.classList.contains("play-btn")||e.classList.contains("balance-topup-btn")||e.classList.contains("operator-help-link"))&&(e.classList.contains("btn-pill-outline")||e.classList.add("ui-press--on-dark"))}),a.querySelectorAll('.stitch-island-card, .track-item, [role="slider"]:not(input)').forEach(e=>{e.classList.add("ui-press","ui-press--surface","ui-focus")}),a.querySelectorAll('a[href^="mailto:"], .cookie-text a, .empty-state a').forEach(e=>{e.classList.add("ui-link","ui-focus")}),a.querySelectorAll(".nav-link, .brand, .footer-links a, .stitch-faq-legal-links a, .user-name-link").forEach(e=>{e.classList.add("ui-dim","ui-focus")}),a.querySelectorAll('input:not([type="checkbox"]):not([type="radio"]):not([type="range"]), textarea, select').forEach(e=>{e.classList.add("ui-field")})}function Yn(a=document){let e=null;const t=u=>{var q;const f=u;if(f.pointerType==="mouse"&&f.button!==0)return;const y=f.target,g=(q=y==null?void 0:y.closest)==null?void 0:q.call(y,ts);!g||!a.contains(g)||(e=g,Ws(g,f.clientX,f.clientY))},s=()=>{as(e),e=null},n=u=>{var q;const f=u;if(f.repeat)return;const y=f.target,g=(q=y==null?void 0:y.closest)==null?void 0:q.call(y,ts);g&&(f.key===" "||f.key==="Enter")&&(f.type==="keydown"?Ws(g):as(g))},r=u=>{var g;const f=u.target,y=(g=f==null?void 0:f.closest)==null?void 0:g.call(f,ts);y&&as(y)};a.addEventListener("pointerdown",t,{passive:!0}),window.addEventListener("pointerup",s,{passive:!0}),window.addEventListener("pointercancel",s,{passive:!0}),a.addEventListener("keydown",n),a.addEventListener("keyup",n),a.addEventListener("focusout",r);let o=!1;const d=document.getElementById("app")??document.body,m=new MutationObserver(()=>{o||(o=!0,requestAnimationFrame(()=>{o=!1,Gs(d)}))});return m.observe(d,{childList:!0,subtree:!0}),Gs(document),()=>{m.disconnect(),a.removeEventListener("pointerdown",t),window.removeEventListener("pointerup",s),window.removeEventListener("pointercancel",s),a.removeEventListener("keydown",n),a.removeEventListener("keyup",n),a.removeEventListener("focusout",r)}}const Jn=[".stitch-calc-section",".stitch-operator-strip",".stitch-faq-item",".stitch-balance-island",".stitch-admin-preview-island"].join(", ");function Qn(a){var n;if(typeof window>"u")return()=>{};const e=Array.from(a.querySelectorAll(Jn));if(e.length===0)return()=>{};if(((n=window.matchMedia)==null?void 0:n.call(window,"(prefers-reduced-motion: reduce)").matches)||typeof IntersectionObserver>"u")return e.forEach(r=>r.classList.add("is-visible")),()=>{};e.forEach(r=>{const o=r.getBoundingClientRect();r.classList.add("zk-reveal"),o.top<window.innerHeight*.96&&r.classList.add("is-visible")});const s=new IntersectionObserver(r=>{for(const o of r)o.isIntersecting&&(o.target.classList.add("is-visible"),s.unobserve(o.target))},{threshold:.08,rootMargin:"0px 0px -24px 0px"});return e.forEach(r=>{r.classList.contains("is-visible")||s.observe(r)}),()=>s.disconnect()}function er(a){a&&(a.classList.remove("is-spinning"),a.offsetWidth,a.classList.add("is-spinning"))}const yn="zvukkadr_theme",aa="zvukkadr:theme-change";function xn(a){return a==="light"?"light":"dark"}function yt(){if(typeof document>"u")return"dark";const a=document.documentElement.dataset.theme;if(a==="dark"||a==="light")return a;try{return xn(localStorage.getItem(yn))}catch{return"dark"}}function tr(a){const e=xn(a);typeof document<"u"&&(document.documentElement.dataset.theme=e,document.documentElement.style.colorScheme=e);try{localStorage.setItem(yn,e)}catch{}typeof window<"u"&&window.dispatchEvent(new CustomEvent(aa,{detail:e}))}function ar(){const a=yt()==="dark"?"light":"dark";return tr(a),a}function sr(){const a=yt();return typeof document<"u"&&(document.documentElement.dataset.theme=a,document.documentElement.style.colorScheme=a),a}const Ks="zk_cookie_accepted";function nr(a){let e=!1;try{e=localStorage.getItem(Ks)==="1"}catch{e=!1}if(e){a.innerHTML="";return}a.innerHTML=`
    <div id="cookieBanner" class="cookie-banner" role="region" aria-label="Уведомление об использовании cookie">
      <div class="cookie-text">
        Мы используем технические cookie-файлы для работы авторизации и сохранения настроек студии.
        Подробнее в <a href="/legal/cookies" data-link>Политике cookie</a>.
      </div>
      <button id="acceptCookieBtn" type="button" class="btn btn-gold">Принять</button>
    </div>
  `;const t=a.querySelector("#acceptCookieBtn"),s=a.querySelector("#cookieBanner");t==null||t.addEventListener("click",()=>{try{localStorage.setItem(Ks,"1")}catch{}s==null||s.classList.add("is-hidden")})}class _e extends Error{constructor(t,s,n="API_ERROR",r=null){super(s);Be(this,"status");Be(this,"code");Be(this,"insufficientBalance");this.name="ApiError",this.status=t,this.code=n,this.insufficientBalance=r}}async function me(a,e){const t=new Headers(e==null?void 0:e.headers);(e==null?void 0:e.body)!==void 0&&!t.has("Content-Type")&&t.set("Content-Type","application/json");const s=await fetch(a,{...e,headers:t,credentials:"include"}),n=await s.text();let r=null;if(n)try{r=JSON.parse(n)}catch{r=null}if(!s.ok){const o=r&&typeof r=="object"?r:{},d=typeof o.error=="string"?o.error:"API_ERROR";if(s.status===402&&d==="INSUFFICIENT_BALANCE"){const u={error:"INSUFFICIENT_BALANCE",message:typeof o.message=="string"?o.message:"Недостаточно средств на балансе",requiredKopeks:typeof o.requiredKopeks=="number"?o.requiredKopeks:0,balanceKopeks:typeof o.balanceKopeks=="number"?o.balanceKopeks:0,paymentUrl:typeof o.paymentUrl=="string"?o.paymentUrl:""};throw new _e(s.status,u.message,d,u)}let m=typeof o.message=="string"?o.message:`Ошибка сервера (${s.status})`;if(Array.isArray(o.issues)&&o.issues.length>0){const u=o.issues[0];u&&typeof u.message=="string"&&(m=u.message)}throw new _e(s.status,m,d)}return r}const pe={getPublicConfig(){return me("/api/public/config")},getPublicFaq(){return me("/api/public/faq")},register(a){return me("/api/auth/register",{method:"POST",body:JSON.stringify(a)})},login(a){return me("/api/auth/login",{method:"POST",body:JSON.stringify(a)})},logout(){return me("/api/auth/logout",{method:"POST"})},getMe(){return me("/api/auth/me")},changePassword(a){return me("/api/auth/change-password",{method:"POST",body:JSON.stringify(a)})},getOrders(){return me("/api/orders")},getOrderById(a){return me(`/api/orders/${encodeURIComponent(a)}`)},createOrder(a){return me("/api/orders",{method:"POST",body:JSON.stringify(a)})},getWalletTransactions(){return me("/api/wallet/transactions")},getAdminOverview(){return me("/api/admin/overview")},updateAdminSettings(a){return me("/api/admin/settings",{method:"PUT",body:JSON.stringify(a)})},updateAdminCalculator(a){return me("/api/admin/calculator",{method:"PUT",body:JSON.stringify(a)})},getAdminUsers(a=""){const e=new URLSearchParams({search:a});return me(`/api/admin/users?${e.toString()}`)},adjustUserBalance(a,e){return me(`/api/admin/users/${encodeURIComponent(a)}/balance`,{method:"POST",body:JSON.stringify(e)})},getAdminOrders(){return me("/api/admin/orders")},updateAdminOrder(a,e){return me(`/api/admin/orders/${encodeURIComponent(a)}`,{method:"PATCH",body:JSON.stringify(e)})},retryAdminOrder(a){return me(`/api/admin/orders/${encodeURIComponent(a)}/retry`,{method:"POST"})},getAdminFaq(){return me("/api/admin/faq")},createAdminFaq(a){return me("/api/admin/faq",{method:"POST",body:JSON.stringify(a)})},updateAdminFaq(a,e){return me(`/api/admin/faq/${encodeURIComponent(a)}`,{method:"PUT",body:JSON.stringify(e)})},deleteAdminFaq(a){return me(`/api/admin/faq/${encodeURIComponent(a)}`,{method:"DELETE"})},getAdminAudit(){return me("/api/admin/audit")}},rr={brandName:"ХитОК!",operatorTelegramUrl:"https://t.me/avironn",operatorMaxUrl:"https://max.ru/u/f9LHodD0cOKCd5MUdF3pBLEXHaqIu0XyOGCHhPDQyq4bwr4HECx_B5M_Uec",paymentUrl:"https://t.me/avironn",paymentHint:"Перейдите по ссылке оплаты или напишите оператору в Telegram / MAX, указав email вашего аккаунта для зачисления баланса.",contactEmail:"527175@mail.ru",legalEntity:"ИП Филиппов Валерий Алексеевич (ИНН 434545299107)",legalDetails:["Полное наименование: Индивидуальный предприниматель Филиппов Валерий Алексеевич","ИНН: 434545299107","Юридический адрес: 610048, г. Киров, ул. Воровского, д. 169, кв. 92","Расчётный счёт: 40802 810 2 0013 0010380","Банк: АО КБ «ХЛЫНОВ»","БИК: 043304711","Корр. счёт банка: 30101810100000000711","Юридический адрес банка: 610002, г. Киров, ул. Успенская, д. 40","Контактный email: 527175@mail.ru"].join(`
`),generationMode:"manual",calculator:{pricingMode:"per_word",wordPrice:1,minWords:5,minOrderRub:50,maxOrderRub:0,coefPoem:10,coefSong:25,coefClip:60,updatedAt:0}},os=new Set,U={publicConfig:rr,user:null,authReady:!1,currentPath:window.location.pathname||"/",studioSearchQuery:""};function ir(a){return os.add(a),()=>{os.delete(a)}}function Pa(){for(const a of os)a(U)}function Ta(a){U.user=a,U.authReady=!0,Pa()}function Xs(a){U.publicConfig=a,Pa()}async function or(){try{const a=await pe.getPublicConfig();U.publicConfig=a,Pa()}catch{}}async function Ys(){try{const a=await pe.getMe();U.user=a.user}catch{U.user=null}finally{U.authReady=!0,Pa()}}function p(a){return a.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Te(a){if(!a)return null;const e=a.trim();if(!e)return null;try{const t=new URL(e);return t.protocol==="https:"||t.protocol==="http:"?t.toString():null}catch{return null}}function wn(a){if(!a)return null;const e=a.trim();return e?/^\/api\/media\/[A-Za-z0-9_-]+(?:\?download=1)?$/.test(e)?e:Te(e):null}function ze(a){const e=Math.max(0,Math.floor(a)),t=Math.floor(e/60),s=e%60;return`${String(t).padStart(2,"0")}:${String(s).padStart(2,"0")}`}function lr(a){const e=Math.max(0,a),t=Math.floor(e/60),s=Math.floor(e%60),n=Math.floor(e%1*24);return`${String(t).padStart(2,"0")}:${String(s).padStart(2,"0")}:${String(n).padStart(2,"0")}`}function ea(a){const e=a<1e12?a*1e3:a,t=new Date(e);return Number.isNaN(t.getTime())?"—":t.toLocaleString("ru-RU",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"})}let ka=null;function N(a){const e=document.getElementById("toast");e&&(e.textContent=a,e.classList.add("is-visible"),ka!==null&&clearTimeout(ka),ka=setTimeout(()=>{e.classList.remove("is-visible"),ka=null},3200))}function cr(a){const{publicConfig:e}=U,t=e.brandName.trim(),s=e.legalEntity.trim(),n=p(t),r=p(s),o=s.length>0&&s.toLowerCase()!==t.toLowerCase(),d=p(e.contactEmail),m=Te(e.operatorTelegramUrl),u=Te(e.operatorMaxUrl);a.innerHTML=`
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
          ${m?`<a href="${p(m)}" target="_blank" rel="noopener noreferrer">Telegram оператора</a>`:""}
          ${u?`<a href="${p(u)}" target="_blank" rel="noopener noreferrer">MAX оператора</a>`:""}
        </nav>
      </div>
    </footer>
  `}const dr={poem:"Стих",song:"Песня",clip:"Видеоклип"};function Sa(a){return dr[a]}function ur(a,e){switch(a){case"poem":return e.coefPoem;case"song":return e.coefSong;case"clip":return e.coefClip}}function pr(a){const e=a.trim();if(!e)return 0;const t=e.match(/[\p{L}\p{N}]+(?:[-'][\p{L}\p{N}]+)*/gu);return t?t.length:0}function gs(a,e,t){const s=t.pricingMode??"per_word",n=pr(a),r=n===0?0:Math.max(t.minWords,n),o=ur(e,t),d=t.wordPrice;if(s==="fixed"){let C=Math.max(t.minOrderRub,Math.round(o*100)/100);t.maxOrderRub>0&&(C=Math.min(t.maxOrderRub,C));const Y=Math.round(C*100);return{pricingMode:s,rawWords:n,effectiveWords:r,coef:o,wordPrice:d,totalRub:C,totalKopeks:Y,formulaText:`Фикс: ${we(C)}`}}if(r===0)return{pricingMode:s,rawWords:0,effectiveWords:0,coef:o,wordPrice:d,totalRub:0,totalKopeks:0,formulaText:`0 × ${o} = 0 ₽`};const m=r*d*o,u=Math.round(m*100)/100;let f=Math.max(t.minOrderRub,u);t.maxOrderRub>0&&(f=Math.min(t.maxOrderRub,f));const y=Math.round(f*100),q=`${d===1?`${r}`:`${r} × ${d}`} × ${o} = ${we(f)}`;return{pricingMode:s,rawWords:n,effectiveWords:r,coef:o,wordPrice:d,totalRub:f,totalKopeks:y,formulaText:q}}function we(a){const e=Math.abs(a-Math.round(a))>.001;return a.toLocaleString("ru-RU",{minimumFractionDigits:e?2:0,maximumFractionDigits:2})+" ₽"}function mr(a,e){const{publicConfig:t,user:s,currentPath:n,studioSearchQuery:r}=U,o=p(t.brandName),d=n==="/studio",m=(s==null?void 0:s.role)==="admin",u=(I,B,Z="")=>`<a href="${I}" data-link class="nav-link ${Z} ${n===I?"is-active":""}">${B}</a>`,f=s?we(s.balanceRub):"0 ₽";a.innerHTML=`
    <header class="topbar">
      <div class="topbar-left">
        <a class="brand" href="/" data-link aria-label="${o}">
          <svg class="brand-wave-mark" width="20" height="16" viewBox="0 0 20 16" fill="none" aria-hidden="true">
            <rect x="1" y="5" width="3" height="6" rx="1.5" fill="var(--accent-amber, #f59e0b)" />
            <rect x="6" y="1" width="3" height="14" rx="1.5" fill="var(--accent-coral, #fb7185)" />
            <rect x="11" y="3" width="3" height="10" rx="1.5" fill="var(--accent-teal, #2dd4bf)" />
            <rect x="16" y="6" width="3" height="4" rx="1.5" fill="var(--accent-amber, #f59e0b)" />
          </svg>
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

      ${d?`
        <div class="topbar-search">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input id="trackSearchInput" type="search" value="${p(r)}" placeholder="Поиск треков, жанров, текста..." autocomplete="off" aria-label="Поиск по библиотеке треков" />
        </div>
      `:""}

      <div class="topbar-right">
        <button id="themeToggleBtn" type="button" class="theme-toggle-btn" aria-label="Переключить тему" aria-pressed="${yt()==="dark"}" title="Сменить тему">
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
          <strong id="headerBalanceAmount">${p(f)}</strong>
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
      <div class="mobile-drawer-balance">
        <span>Баланс: <strong>${p(f)}</strong></span>
        <button id="mobileTopupBtn" type="button" class="balance-topup-btn">+ Пополнить</button>
      </div>
      ${u("/","Главная")}
      ${u("/studio","Студия")}
      ${u("/account","Личный кабинет")}
      ${u("/faq","FAQ")}
      ${m?u("/admin","Админ-панель","nav-link-admin"):""}
    </div>
  `;const y=a.querySelector("#headerTopupBtn");y==null||y.addEventListener("click",()=>{if(!U.user){e.onOpenAuth("login");return}e.onOpenTopup()});const g=a.querySelector("#headerLoginBtn");g==null||g.addEventListener("click",()=>e.onOpenAuth("login"));const q=a.querySelector("#headerLoginArrowBtn");q==null||q.addEventListener("click",()=>e.onOpenAuth("login"));const C=a.querySelector("#headerLogoutBtn");C==null||C.addEventListener("click",async()=>{try{await pe.logout(),Ta(null),N("Вы вышли из аккаунта"),(U.currentPath==="/account"||U.currentPath==="/admin")&&e.onNavigate("/")}catch{N("Не удалось выйти из аккаунта")}});const Y=a.querySelector("#trackSearchInput");Y&&e.onSearchInput&&Y.addEventListener("input",()=>{var I;(I=e.onSearchInput)==null||I.call(e,Y.value)});const j=a.querySelector("#mobileMenuBtn"),re=a.querySelector("#mobileDrawer");j==null||j.addEventListener("click",()=>{const I=(re==null?void 0:re.classList.toggle("is-open"))??!1;j.setAttribute("aria-expanded",String(I))});const E=a.querySelector("#mobileTopupBtn");E==null||E.addEventListener("click",()=>{if(re==null||re.classList.remove("is-open"),j==null||j.setAttribute("aria-expanded","false"),!U.user){e.onOpenAuth("login");return}e.onOpenTopup()});const P=a.querySelector("#themeToggleBtn");P==null||P.addEventListener("click",()=>{const I=ar();P.setAttribute("aria-pressed",String(I==="dark")),er(P)})}function fr(a,e={}){var g,q;const{publicConfig:t,user:s}=U,n=e.paymentUrl||t.paymentUrl,r=Te(n),o=Te(t.operatorTelegramUrl),d=Te(t.operatorMaxUrl),m=e.balanceKopeks!==void 0?e.balanceKopeks/100:(s==null?void 0:s.balanceRub)??0,u=e.requiredKopeks!==void 0?e.requiredKopeks/100:null;a.innerHTML=`
    <div id="topupModalBackdrop" class="modal-backdrop is-open" role="dialog" aria-modal="true" aria-labelledby="topupModalTitle">
      <div class="modal-dialog modal-dialog-sm">
        <div class="modal-head">
          <div>
            <h2 id="topupModalTitle">Пополнение баланса</h2>
            <p>Текущий баланс: <strong>${p(we(m))}</strong></p>
          </div>
          <button id="closeTopupModalBtn" type="button" class="modal-close" aria-label="Закрыть окно">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        ${u!==null?`<div class="form-error">Для этого заказа требуется ${p(we(u))}. Пополните баланс, чтобы продолжить.</div>`:""}

        <div class="card" style="padding: 14px; gap: 10px; background: var(--bg-elevated);">
          <div style="font-size: 13px; color: var(--text-secondary); line-height: 1.5;">
            ${p(t.paymentHint)}
          </div>
        </div>

        <div class="form-stack">
          ${r?`<a href="${p(r)}" target="_blank" rel="noopener noreferrer" class="btn-generate" style="text-decoration: none;">Перейти к оплате</a>`:""}
          ${o?`<a href="${p(o)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost" style="text-decoration: none; height: 40px;">Написать оператору в Telegram</a>`:""}
          ${d?`<a href="${p(d)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost" style="text-decoration: none; height: 40px;">Написать оператору в MAX</a>`:""}
        </div>
      </div>
    </div>
  `;const f=()=>{a.innerHTML="",document.removeEventListener("keydown",y)},y=C=>{C.key==="Escape"&&f()};document.addEventListener("keydown",y),(g=a.querySelector("#closeTopupModalBtn"))==null||g.addEventListener("click",f),(q=a.querySelector("#topupModalBackdrop"))==null||q.addEventListener("click",C=>{C.target===C.currentTarget&&f()})}var ne;(function(a){a.assertEqual=n=>{};function e(n){}a.assertIs=e;function t(n){throw new Error}a.assertNever=t,a.arrayToEnum=n=>{const r={};for(const o of n)r[o]=o;return r},a.getValidEnumValues=n=>{const r=a.objectKeys(n).filter(d=>typeof n[n[d]]!="number"),o={};for(const d of r)o[d]=n[d];return a.objectValues(o)},a.objectValues=n=>a.objectKeys(n).map(function(r){return n[r]}),a.objectKeys=typeof Object.keys=="function"?n=>Object.keys(n):n=>{const r=[];for(const o in n)Object.prototype.hasOwnProperty.call(n,o)&&r.push(o);return r},a.find=(n,r)=>{for(const o of n)if(r(o))return o},a.isInteger=typeof Number.isInteger=="function"?n=>Number.isInteger(n):n=>typeof n=="number"&&Number.isFinite(n)&&Math.floor(n)===n;function s(n,r=" | "){return n.map(o=>typeof o=="string"?`'${o}'`:o).join(r)}a.joinValues=s,a.jsonStringifyReplacer=(n,r)=>typeof r=="bigint"?r.toString():r})(ne||(ne={}));var Js;(function(a){a.mergeShapes=(e,t)=>({...e,...t})})(Js||(Js={}));const $=ne.arrayToEnum(["string","nan","number","integer","float","boolean","date","bigint","symbol","function","undefined","null","array","object","unknown","promise","void","never","map","set"]),rt=a=>{switch(typeof a){case"undefined":return $.undefined;case"string":return $.string;case"number":return Number.isNaN(a)?$.nan:$.number;case"boolean":return $.boolean;case"function":return $.function;case"bigint":return $.bigint;case"symbol":return $.symbol;case"object":return Array.isArray(a)?$.array:a===null?$.null:a.then&&typeof a.then=="function"&&a.catch&&typeof a.catch=="function"?$.promise:typeof Map<"u"&&a instanceof Map?$.map:typeof Set<"u"&&a instanceof Set?$.set:typeof Date<"u"&&a instanceof Date?$.date:$.object;default:return $.unknown}},x=ne.arrayToEnum(["invalid_type","invalid_literal","custom","invalid_union","invalid_union_discriminator","invalid_enum_value","unrecognized_keys","invalid_arguments","invalid_return_type","invalid_date","invalid_string","too_small","too_big","invalid_intersection_types","not_multiple_of","not_finite"]);class Je extends Error{get errors(){return this.issues}constructor(e){super(),this.issues=[],this.addIssue=s=>{this.issues=[...this.issues,s]},this.addIssues=(s=[])=>{this.issues=[...this.issues,...s]};const t=new.target.prototype;Object.setPrototypeOf?Object.setPrototypeOf(this,t):this.__proto__=t,this.name="ZodError",this.issues=e}format(e){const t=e||function(r){return r.message},s={_errors:[]},n=r=>{for(const o of r.issues)if(o.code==="invalid_union")o.unionErrors.map(n);else if(o.code==="invalid_return_type")n(o.returnTypeError);else if(o.code==="invalid_arguments")n(o.argumentsError);else if(o.path.length===0)s._errors.push(t(o));else{let d=s,m=0;for(;m<o.path.length;){const u=o.path[m];m===o.path.length-1?(d[u]=d[u]||{_errors:[]},d[u]._errors.push(t(o))):d[u]=d[u]||{_errors:[]},d=d[u],m++}}};return n(this),s}static assert(e){if(!(e instanceof Je))throw new Error(`Not a ZodError: ${e}`)}toString(){return this.message}get message(){return JSON.stringify(this.issues,ne.jsonStringifyReplacer,2)}get isEmpty(){return this.issues.length===0}flatten(e=t=>t.message){const t={},s=[];for(const n of this.issues)if(n.path.length>0){const r=n.path[0];t[r]=t[r]||[],t[r].push(e(n))}else s.push(e(n));return{formErrors:s,fieldErrors:t}}get formErrors(){return this.flatten()}}Je.create=a=>new Je(a);const ls=(a,e)=>{let t;switch(a.code){case x.invalid_type:a.received===$.undefined?t="Required":t=`Expected ${a.expected}, received ${a.received}`;break;case x.invalid_literal:t=`Invalid literal value, expected ${JSON.stringify(a.expected,ne.jsonStringifyReplacer)}`;break;case x.unrecognized_keys:t=`Unrecognized key(s) in object: ${ne.joinValues(a.keys,", ")}`;break;case x.invalid_union:t="Invalid input";break;case x.invalid_union_discriminator:t=`Invalid discriminator value. Expected ${ne.joinValues(a.options)}`;break;case x.invalid_enum_value:t=`Invalid enum value. Expected ${ne.joinValues(a.options)}, received '${a.received}'`;break;case x.invalid_arguments:t="Invalid function arguments";break;case x.invalid_return_type:t="Invalid function return type";break;case x.invalid_date:t="Invalid date";break;case x.invalid_string:typeof a.validation=="object"?"includes"in a.validation?(t=`Invalid input: must include "${a.validation.includes}"`,typeof a.validation.position=="number"&&(t=`${t} at one or more positions greater than or equal to ${a.validation.position}`)):"startsWith"in a.validation?t=`Invalid input: must start with "${a.validation.startsWith}"`:"endsWith"in a.validation?t=`Invalid input: must end with "${a.validation.endsWith}"`:ne.assertNever(a.validation):a.validation!=="regex"?t=`Invalid ${a.validation}`:t="Invalid";break;case x.too_small:a.type==="array"?t=`Array must contain ${a.exact?"exactly":a.inclusive?"at least":"more than"} ${a.minimum} element(s)`:a.type==="string"?t=`String must contain ${a.exact?"exactly":a.inclusive?"at least":"over"} ${a.minimum} character(s)`:a.type==="number"?t=`Number must be ${a.exact?"exactly equal to ":a.inclusive?"greater than or equal to ":"greater than "}${a.minimum}`:a.type==="bigint"?t=`Number must be ${a.exact?"exactly equal to ":a.inclusive?"greater than or equal to ":"greater than "}${a.minimum}`:a.type==="date"?t=`Date must be ${a.exact?"exactly equal to ":a.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(a.minimum))}`:t="Invalid input";break;case x.too_big:a.type==="array"?t=`Array must contain ${a.exact?"exactly":a.inclusive?"at most":"less than"} ${a.maximum} element(s)`:a.type==="string"?t=`String must contain ${a.exact?"exactly":a.inclusive?"at most":"under"} ${a.maximum} character(s)`:a.type==="number"?t=`Number must be ${a.exact?"exactly":a.inclusive?"less than or equal to":"less than"} ${a.maximum}`:a.type==="bigint"?t=`BigInt must be ${a.exact?"exactly":a.inclusive?"less than or equal to":"less than"} ${a.maximum}`:a.type==="date"?t=`Date must be ${a.exact?"exactly":a.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(a.maximum))}`:t="Invalid input";break;case x.custom:t="Invalid input";break;case x.invalid_intersection_types:t="Intersection results could not be merged";break;case x.not_multiple_of:t=`Number must be a multiple of ${a.multipleOf}`;break;case x.not_finite:t="Number must be finite";break;default:t=e.defaultError,ne.assertNever(a)}return{message:t}};let hr=ls;function vr(){return hr}const gr=a=>{const{data:e,path:t,errorMaps:s,issueData:n}=a,r=[...t,...n.path||[]],o={...n,path:r};if(n.message!==void 0)return{...n,path:r,message:n.message};let d="";const m=s.filter(u=>!!u).slice().reverse();for(const u of m)d=u(o,{data:e,defaultError:d}).message;return{...n,path:r,message:d}};function k(a,e){const t=vr(),s=gr({issueData:e,data:a.data,path:a.path,errorMaps:[a.common.contextualErrorMap,a.schemaErrorMap,t,t===ls?void 0:ls].filter(n=>!!n)});a.common.issues.push(s)}class Le{constructor(){this.value="valid"}dirty(){this.value==="valid"&&(this.value="dirty")}abort(){this.value!=="aborted"&&(this.value="aborted")}static mergeArray(e,t){const s=[];for(const n of t){if(n.status==="aborted")return D;n.status==="dirty"&&e.dirty(),s.push(n.value)}return{status:e.value,value:s}}static async mergeObjectAsync(e,t){const s=[];for(const n of t){const r=await n.key,o=await n.value;s.push({key:r,value:o})}return Le.mergeObjectSync(e,s)}static mergeObjectSync(e,t){const s={};for(const n of t){const{key:r,value:o}=n;if(r.status==="aborted"||o.status==="aborted")return D;r.status==="dirty"&&e.dirty(),o.status==="dirty"&&e.dirty(),r.value!=="__proto__"&&(typeof o.value<"u"||n.alwaysSet)&&(s[r.value]=o.value)}return{status:e.value,value:s}}}const D=Object.freeze({status:"aborted"}),Qt=a=>({status:"dirty",value:a}),qe=a=>({status:"valid",value:a}),Qs=a=>a.status==="aborted",en=a=>a.status==="dirty",Nt=a=>a.status==="valid",$a=a=>typeof Promise<"u"&&a instanceof Promise;var M;(function(a){a.errToObj=e=>typeof e=="string"?{message:e}:e||{},a.toString=e=>typeof e=="string"?e:e==null?void 0:e.message})(M||(M={}));class ct{constructor(e,t,s,n){this._cachedPath=[],this.parent=e,this.data=t,this._path=s,this._key=n}get path(){return this._cachedPath.length||(Array.isArray(this._key)?this._cachedPath.push(...this._path,...this._key):this._cachedPath.push(...this._path,this._key)),this._cachedPath}}const tn=(a,e)=>{if(Nt(e))return{success:!0,data:e.value};if(!a.common.issues.length)throw new Error("Validation failed but no issues detected.");return{success:!1,get error(){if(this._error)return this._error;const t=new Je(a.common.issues);return this._error=t,this._error}}};function W(a){if(!a)return{};const{errorMap:e,invalid_type_error:t,required_error:s,description:n}=a;if(e&&(t||s))throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);return e?{errorMap:e,description:n}:{errorMap:(o,d)=>{const{message:m}=a;return o.code==="invalid_enum_value"?{message:m??d.defaultError}:typeof d.data>"u"?{message:m??s??d.defaultError}:o.code!=="invalid_type"?{message:d.defaultError}:{message:m??t??d.defaultError}},description:n}}class se{get description(){return this._def.description}_getType(e){return rt(e.data)}_getOrReturnCtx(e,t){return t||{common:e.parent.common,data:e.data,parsedType:rt(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}_processInputParams(e){return{status:new Le,ctx:{common:e.parent.common,data:e.data,parsedType:rt(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}}_parseSync(e){const t=this._parse(e);if($a(t))throw new Error("Synchronous parse encountered promise.");return t}_parseAsync(e){const t=this._parse(e);return Promise.resolve(t)}parse(e,t){const s=this.safeParse(e,t);if(s.success)return s.data;throw s.error}safeParse(e,t){const s={common:{issues:[],async:(t==null?void 0:t.async)??!1,contextualErrorMap:t==null?void 0:t.errorMap},path:(t==null?void 0:t.path)||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:rt(e)},n=this._parseSync({data:e,path:s.path,parent:s});return tn(s,n)}"~validate"(e){var s,n;const t={common:{issues:[],async:!!this["~standard"].async},path:[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:rt(e)};if(!this["~standard"].async)try{const r=this._parseSync({data:e,path:[],parent:t});return Nt(r)?{value:r.value}:{issues:t.common.issues}}catch(r){(n=(s=r==null?void 0:r.message)==null?void 0:s.toLowerCase())!=null&&n.includes("encountered")&&(this["~standard"].async=!0),t.common={issues:[],async:!0}}return this._parseAsync({data:e,path:[],parent:t}).then(r=>Nt(r)?{value:r.value}:{issues:t.common.issues})}async parseAsync(e,t){const s=await this.safeParseAsync(e,t);if(s.success)return s.data;throw s.error}async safeParseAsync(e,t){const s={common:{issues:[],contextualErrorMap:t==null?void 0:t.errorMap,async:!0},path:(t==null?void 0:t.path)||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:rt(e)},n=this._parse({data:e,path:s.path,parent:s}),r=await($a(n)?n:Promise.resolve(n));return tn(s,r)}refine(e,t){const s=n=>typeof t=="string"||typeof t>"u"?{message:t}:typeof t=="function"?t(n):t;return this._refinement((n,r)=>{const o=e(n),d=()=>r.addIssue({code:x.custom,...s(n)});return typeof Promise<"u"&&o instanceof Promise?o.then(m=>m?!0:(d(),!1)):o?!0:(d(),!1)})}refinement(e,t){return this._refinement((s,n)=>e(s)?!0:(n.addIssue(typeof t=="function"?t(s,n):t),!1))}_refinement(e){return new jt({schema:this,typeName:V.ZodEffects,effect:{type:"refinement",refinement:e}})}superRefine(e){return this._refinement(e)}constructor(e){this.spa=this.safeParseAsync,this._def=e,this.parse=this.parse.bind(this),this.safeParse=this.safeParse.bind(this),this.parseAsync=this.parseAsync.bind(this),this.safeParseAsync=this.safeParseAsync.bind(this),this.spa=this.spa.bind(this),this.refine=this.refine.bind(this),this.refinement=this.refinement.bind(this),this.superRefine=this.superRefine.bind(this),this.optional=this.optional.bind(this),this.nullable=this.nullable.bind(this),this.nullish=this.nullish.bind(this),this.array=this.array.bind(this),this.promise=this.promise.bind(this),this.or=this.or.bind(this),this.and=this.and.bind(this),this.transform=this.transform.bind(this),this.brand=this.brand.bind(this),this.default=this.default.bind(this),this.catch=this.catch.bind(this),this.describe=this.describe.bind(this),this.pipe=this.pipe.bind(this),this.readonly=this.readonly.bind(this),this.isNullable=this.isNullable.bind(this),this.isOptional=this.isOptional.bind(this),this["~standard"]={version:1,vendor:"zod",validate:t=>this["~validate"](t)}}optional(){return ot.create(this,this._def)}nullable(){return Dt.create(this,this._def)}nullish(){return this.nullable().optional()}array(){return Ge.create(this)}promise(){return Aa.create(this,this._def)}or(e){return Ma.create([this,e],this._def)}and(e){return Ea.create(this,e,this._def)}transform(e){return new jt({...W(this._def),schema:this,typeName:V.ZodEffects,effect:{type:"transform",transform:e}})}default(e){const t=typeof e=="function"?e:()=>e;return new ps({...W(this._def),innerType:this,defaultValue:t,typeName:V.ZodDefault})}brand(){return new Ur({typeName:V.ZodBranded,type:this,...W(this._def)})}catch(e){const t=typeof e=="function"?e:()=>e;return new ms({...W(this._def),innerType:this,catchValue:t,typeName:V.ZodCatch})}describe(e){const t=this.constructor;return new t({...this._def,description:e})}pipe(e){return bs.create(this,e)}readonly(){return fs.create(this)}isOptional(){return this.safeParse(void 0).success}isNullable(){return this.safeParse(null).success}}const br=/^c[^\s-]{8,}$/i,yr=/^[0-9a-z]+$/,xr=/^[0-9A-HJKMNP-TV-Z]{26}$/i,wr=/^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,kr=/^[a-z0-9_-]{21}$/i,_r=/^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/,Tr=/^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,Sr=/^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i,$r="^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";let ss;const Cr=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,Mr=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/,Er=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/,Ar=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,Lr=/^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,Pr=/^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/,kn="((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",Rr=new RegExp(`^${kn}$`);function _n(a){let e="[0-5]\\d";a.precision?e=`${e}\\.\\d{${a.precision}}`:a.precision==null&&(e=`${e}(\\.\\d+)?`);const t=a.precision?"+":"?";return`([01]\\d|2[0-3]):[0-5]\\d(:${e})${t}`}function Or(a){return new RegExp(`^${_n(a)}$`)}function Br(a){let e=`${kn}T${_n(a)}`;const t=[];return t.push(a.local?"Z?":"Z"),a.offset&&t.push("([+-]\\d{2}:?\\d{2})"),e=`${e}(${t.join("|")})`,new RegExp(`^${e}$`)}function qr(a,e){return!!((e==="v4"||!e)&&Cr.test(a)||(e==="v6"||!e)&&Er.test(a))}function Ir(a,e){if(!_r.test(a))return!1;try{const[t]=a.split(".");if(!t)return!1;const s=t.replace(/-/g,"+").replace(/_/g,"/").padEnd(t.length+(4-t.length%4)%4,"="),n=JSON.parse(atob(s));return!(typeof n!="object"||n===null||"typ"in n&&(n==null?void 0:n.typ)!=="JWT"||!n.alg||e&&n.alg!==e)}catch{return!1}}function Nr(a,e){return!!((e==="v4"||!e)&&Mr.test(a)||(e==="v6"||!e)&&Ar.test(a))}class it extends se{_parse(e){if(this._def.coerce&&(e.data=String(e.data)),this._getType(e)!==$.string){const r=this._getOrReturnCtx(e);return k(r,{code:x.invalid_type,expected:$.string,received:r.parsedType}),D}const s=new Le;let n;for(const r of this._def.checks)if(r.kind==="min")e.data.length<r.value&&(n=this._getOrReturnCtx(e,n),k(n,{code:x.too_small,minimum:r.value,type:"string",inclusive:!0,exact:!1,message:r.message}),s.dirty());else if(r.kind==="max")e.data.length>r.value&&(n=this._getOrReturnCtx(e,n),k(n,{code:x.too_big,maximum:r.value,type:"string",inclusive:!0,exact:!1,message:r.message}),s.dirty());else if(r.kind==="length"){const o=e.data.length>r.value,d=e.data.length<r.value;(o||d)&&(n=this._getOrReturnCtx(e,n),o?k(n,{code:x.too_big,maximum:r.value,type:"string",inclusive:!0,exact:!0,message:r.message}):d&&k(n,{code:x.too_small,minimum:r.value,type:"string",inclusive:!0,exact:!0,message:r.message}),s.dirty())}else if(r.kind==="email")Sr.test(e.data)||(n=this._getOrReturnCtx(e,n),k(n,{validation:"email",code:x.invalid_string,message:r.message}),s.dirty());else if(r.kind==="emoji")ss||(ss=new RegExp($r,"u")),ss.test(e.data)||(n=this._getOrReturnCtx(e,n),k(n,{validation:"emoji",code:x.invalid_string,message:r.message}),s.dirty());else if(r.kind==="uuid")wr.test(e.data)||(n=this._getOrReturnCtx(e,n),k(n,{validation:"uuid",code:x.invalid_string,message:r.message}),s.dirty());else if(r.kind==="nanoid")kr.test(e.data)||(n=this._getOrReturnCtx(e,n),k(n,{validation:"nanoid",code:x.invalid_string,message:r.message}),s.dirty());else if(r.kind==="cuid")br.test(e.data)||(n=this._getOrReturnCtx(e,n),k(n,{validation:"cuid",code:x.invalid_string,message:r.message}),s.dirty());else if(r.kind==="cuid2")yr.test(e.data)||(n=this._getOrReturnCtx(e,n),k(n,{validation:"cuid2",code:x.invalid_string,message:r.message}),s.dirty());else if(r.kind==="ulid")xr.test(e.data)||(n=this._getOrReturnCtx(e,n),k(n,{validation:"ulid",code:x.invalid_string,message:r.message}),s.dirty());else if(r.kind==="url")try{new URL(e.data)}catch{n=this._getOrReturnCtx(e,n),k(n,{validation:"url",code:x.invalid_string,message:r.message}),s.dirty()}else r.kind==="regex"?(r.regex.lastIndex=0,r.regex.test(e.data)||(n=this._getOrReturnCtx(e,n),k(n,{validation:"regex",code:x.invalid_string,message:r.message}),s.dirty())):r.kind==="trim"?e.data=e.data.trim():r.kind==="includes"?e.data.includes(r.value,r.position)||(n=this._getOrReturnCtx(e,n),k(n,{code:x.invalid_string,validation:{includes:r.value,position:r.position},message:r.message}),s.dirty()):r.kind==="toLowerCase"?e.data=e.data.toLowerCase():r.kind==="toUpperCase"?e.data=e.data.toUpperCase():r.kind==="startsWith"?e.data.startsWith(r.value)||(n=this._getOrReturnCtx(e,n),k(n,{code:x.invalid_string,validation:{startsWith:r.value},message:r.message}),s.dirty()):r.kind==="endsWith"?e.data.endsWith(r.value)||(n=this._getOrReturnCtx(e,n),k(n,{code:x.invalid_string,validation:{endsWith:r.value},message:r.message}),s.dirty()):r.kind==="datetime"?Br(r).test(e.data)||(n=this._getOrReturnCtx(e,n),k(n,{code:x.invalid_string,validation:"datetime",message:r.message}),s.dirty()):r.kind==="date"?Rr.test(e.data)||(n=this._getOrReturnCtx(e,n),k(n,{code:x.invalid_string,validation:"date",message:r.message}),s.dirty()):r.kind==="time"?Or(r).test(e.data)||(n=this._getOrReturnCtx(e,n),k(n,{code:x.invalid_string,validation:"time",message:r.message}),s.dirty()):r.kind==="duration"?Tr.test(e.data)||(n=this._getOrReturnCtx(e,n),k(n,{validation:"duration",code:x.invalid_string,message:r.message}),s.dirty()):r.kind==="ip"?qr(e.data,r.version)||(n=this._getOrReturnCtx(e,n),k(n,{validation:"ip",code:x.invalid_string,message:r.message}),s.dirty()):r.kind==="jwt"?Ir(e.data,r.alg)||(n=this._getOrReturnCtx(e,n),k(n,{validation:"jwt",code:x.invalid_string,message:r.message}),s.dirty()):r.kind==="cidr"?Nr(e.data,r.version)||(n=this._getOrReturnCtx(e,n),k(n,{validation:"cidr",code:x.invalid_string,message:r.message}),s.dirty()):r.kind==="base64"?Lr.test(e.data)||(n=this._getOrReturnCtx(e,n),k(n,{validation:"base64",code:x.invalid_string,message:r.message}),s.dirty()):r.kind==="base64url"?Pr.test(e.data)||(n=this._getOrReturnCtx(e,n),k(n,{validation:"base64url",code:x.invalid_string,message:r.message}),s.dirty()):ne.assertNever(r);return{status:s.value,value:e.data}}_regex(e,t,s){return this.refinement(n=>e.test(n),{validation:t,code:x.invalid_string,...M.errToObj(s)})}_addCheck(e){return new it({...this._def,checks:[...this._def.checks,e]})}email(e){return this._addCheck({kind:"email",...M.errToObj(e)})}url(e){return this._addCheck({kind:"url",...M.errToObj(e)})}emoji(e){return this._addCheck({kind:"emoji",...M.errToObj(e)})}uuid(e){return this._addCheck({kind:"uuid",...M.errToObj(e)})}nanoid(e){return this._addCheck({kind:"nanoid",...M.errToObj(e)})}cuid(e){return this._addCheck({kind:"cuid",...M.errToObj(e)})}cuid2(e){return this._addCheck({kind:"cuid2",...M.errToObj(e)})}ulid(e){return this._addCheck({kind:"ulid",...M.errToObj(e)})}base64(e){return this._addCheck({kind:"base64",...M.errToObj(e)})}base64url(e){return this._addCheck({kind:"base64url",...M.errToObj(e)})}jwt(e){return this._addCheck({kind:"jwt",...M.errToObj(e)})}ip(e){return this._addCheck({kind:"ip",...M.errToObj(e)})}cidr(e){return this._addCheck({kind:"cidr",...M.errToObj(e)})}datetime(e){return typeof e=="string"?this._addCheck({kind:"datetime",precision:null,offset:!1,local:!1,message:e}):this._addCheck({kind:"datetime",precision:typeof(e==null?void 0:e.precision)>"u"?null:e==null?void 0:e.precision,offset:(e==null?void 0:e.offset)??!1,local:(e==null?void 0:e.local)??!1,...M.errToObj(e==null?void 0:e.message)})}date(e){return this._addCheck({kind:"date",message:e})}time(e){return typeof e=="string"?this._addCheck({kind:"time",precision:null,message:e}):this._addCheck({kind:"time",precision:typeof(e==null?void 0:e.precision)>"u"?null:e==null?void 0:e.precision,...M.errToObj(e==null?void 0:e.message)})}duration(e){return this._addCheck({kind:"duration",...M.errToObj(e)})}regex(e,t){return this._addCheck({kind:"regex",regex:e,...M.errToObj(t)})}includes(e,t){return this._addCheck({kind:"includes",value:e,position:t==null?void 0:t.position,...M.errToObj(t==null?void 0:t.message)})}startsWith(e,t){return this._addCheck({kind:"startsWith",value:e,...M.errToObj(t)})}endsWith(e,t){return this._addCheck({kind:"endsWith",value:e,...M.errToObj(t)})}min(e,t){return this._addCheck({kind:"min",value:e,...M.errToObj(t)})}max(e,t){return this._addCheck({kind:"max",value:e,...M.errToObj(t)})}length(e,t){return this._addCheck({kind:"length",value:e,...M.errToObj(t)})}nonempty(e){return this.min(1,M.errToObj(e))}trim(){return new it({...this._def,checks:[...this._def.checks,{kind:"trim"}]})}toLowerCase(){return new it({...this._def,checks:[...this._def.checks,{kind:"toLowerCase"}]})}toUpperCase(){return new it({...this._def,checks:[...this._def.checks,{kind:"toUpperCase"}]})}get isDatetime(){return!!this._def.checks.find(e=>e.kind==="datetime")}get isDate(){return!!this._def.checks.find(e=>e.kind==="date")}get isTime(){return!!this._def.checks.find(e=>e.kind==="time")}get isDuration(){return!!this._def.checks.find(e=>e.kind==="duration")}get isEmail(){return!!this._def.checks.find(e=>e.kind==="email")}get isURL(){return!!this._def.checks.find(e=>e.kind==="url")}get isEmoji(){return!!this._def.checks.find(e=>e.kind==="emoji")}get isUUID(){return!!this._def.checks.find(e=>e.kind==="uuid")}get isNANOID(){return!!this._def.checks.find(e=>e.kind==="nanoid")}get isCUID(){return!!this._def.checks.find(e=>e.kind==="cuid")}get isCUID2(){return!!this._def.checks.find(e=>e.kind==="cuid2")}get isULID(){return!!this._def.checks.find(e=>e.kind==="ulid")}get isIP(){return!!this._def.checks.find(e=>e.kind==="ip")}get isCIDR(){return!!this._def.checks.find(e=>e.kind==="cidr")}get isBase64(){return!!this._def.checks.find(e=>e.kind==="base64")}get isBase64url(){return!!this._def.checks.find(e=>e.kind==="base64url")}get minLength(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxLength(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}}it.create=a=>new it({checks:[],typeName:V.ZodString,coerce:(a==null?void 0:a.coerce)??!1,...W(a)});function Fr(a,e){const t=(a.toString().split(".")[1]||"").length,s=(e.toString().split(".")[1]||"").length,n=t>s?t:s,r=Number.parseInt(a.toFixed(n).replace(".","")),o=Number.parseInt(e.toFixed(n).replace(".",""));return r%o/10**n}class Ft extends se{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte,this.step=this.multipleOf}_parse(e){if(this._def.coerce&&(e.data=Number(e.data)),this._getType(e)!==$.number){const r=this._getOrReturnCtx(e);return k(r,{code:x.invalid_type,expected:$.number,received:r.parsedType}),D}let s;const n=new Le;for(const r of this._def.checks)r.kind==="int"?ne.isInteger(e.data)||(s=this._getOrReturnCtx(e,s),k(s,{code:x.invalid_type,expected:"integer",received:"float",message:r.message}),n.dirty()):r.kind==="min"?(r.inclusive?e.data<r.value:e.data<=r.value)&&(s=this._getOrReturnCtx(e,s),k(s,{code:x.too_small,minimum:r.value,type:"number",inclusive:r.inclusive,exact:!1,message:r.message}),n.dirty()):r.kind==="max"?(r.inclusive?e.data>r.value:e.data>=r.value)&&(s=this._getOrReturnCtx(e,s),k(s,{code:x.too_big,maximum:r.value,type:"number",inclusive:r.inclusive,exact:!1,message:r.message}),n.dirty()):r.kind==="multipleOf"?Fr(e.data,r.value)!==0&&(s=this._getOrReturnCtx(e,s),k(s,{code:x.not_multiple_of,multipleOf:r.value,message:r.message}),n.dirty()):r.kind==="finite"?Number.isFinite(e.data)||(s=this._getOrReturnCtx(e,s),k(s,{code:x.not_finite,message:r.message}),n.dirty()):ne.assertNever(r);return{status:n.value,value:e.data}}gte(e,t){return this.setLimit("min",e,!0,M.toString(t))}gt(e,t){return this.setLimit("min",e,!1,M.toString(t))}lte(e,t){return this.setLimit("max",e,!0,M.toString(t))}lt(e,t){return this.setLimit("max",e,!1,M.toString(t))}setLimit(e,t,s,n){return new Ft({...this._def,checks:[...this._def.checks,{kind:e,value:t,inclusive:s,message:M.toString(n)}]})}_addCheck(e){return new Ft({...this._def,checks:[...this._def.checks,e]})}int(e){return this._addCheck({kind:"int",message:M.toString(e)})}positive(e){return this._addCheck({kind:"min",value:0,inclusive:!1,message:M.toString(e)})}negative(e){return this._addCheck({kind:"max",value:0,inclusive:!1,message:M.toString(e)})}nonpositive(e){return this._addCheck({kind:"max",value:0,inclusive:!0,message:M.toString(e)})}nonnegative(e){return this._addCheck({kind:"min",value:0,inclusive:!0,message:M.toString(e)})}multipleOf(e,t){return this._addCheck({kind:"multipleOf",value:e,message:M.toString(t)})}finite(e){return this._addCheck({kind:"finite",message:M.toString(e)})}safe(e){return this._addCheck({kind:"min",inclusive:!0,value:Number.MIN_SAFE_INTEGER,message:M.toString(e)})._addCheck({kind:"max",inclusive:!0,value:Number.MAX_SAFE_INTEGER,message:M.toString(e)})}get minValue(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxValue(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}get isInt(){return!!this._def.checks.find(e=>e.kind==="int"||e.kind==="multipleOf"&&ne.isInteger(e.value))}get isFinite(){let e=null,t=null;for(const s of this._def.checks){if(s.kind==="finite"||s.kind==="int"||s.kind==="multipleOf")return!0;s.kind==="min"?(t===null||s.value>t)&&(t=s.value):s.kind==="max"&&(e===null||s.value<e)&&(e=s.value)}return Number.isFinite(t)&&Number.isFinite(e)}}Ft.create=a=>new Ft({checks:[],typeName:V.ZodNumber,coerce:(a==null?void 0:a.coerce)||!1,...W(a)});class sa extends se{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte}_parse(e){if(this._def.coerce)try{e.data=BigInt(e.data)}catch{return this._getInvalidInput(e)}if(this._getType(e)!==$.bigint)return this._getInvalidInput(e);let s;const n=new Le;for(const r of this._def.checks)r.kind==="min"?(r.inclusive?e.data<r.value:e.data<=r.value)&&(s=this._getOrReturnCtx(e,s),k(s,{code:x.too_small,type:"bigint",minimum:r.value,inclusive:r.inclusive,message:r.message}),n.dirty()):r.kind==="max"?(r.inclusive?e.data>r.value:e.data>=r.value)&&(s=this._getOrReturnCtx(e,s),k(s,{code:x.too_big,type:"bigint",maximum:r.value,inclusive:r.inclusive,message:r.message}),n.dirty()):r.kind==="multipleOf"?e.data%r.value!==BigInt(0)&&(s=this._getOrReturnCtx(e,s),k(s,{code:x.not_multiple_of,multipleOf:r.value,message:r.message}),n.dirty()):ne.assertNever(r);return{status:n.value,value:e.data}}_getInvalidInput(e){const t=this._getOrReturnCtx(e);return k(t,{code:x.invalid_type,expected:$.bigint,received:t.parsedType}),D}gte(e,t){return this.setLimit("min",e,!0,M.toString(t))}gt(e,t){return this.setLimit("min",e,!1,M.toString(t))}lte(e,t){return this.setLimit("max",e,!0,M.toString(t))}lt(e,t){return this.setLimit("max",e,!1,M.toString(t))}setLimit(e,t,s,n){return new sa({...this._def,checks:[...this._def.checks,{kind:e,value:t,inclusive:s,message:M.toString(n)}]})}_addCheck(e){return new sa({...this._def,checks:[...this._def.checks,e]})}positive(e){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!1,message:M.toString(e)})}negative(e){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!1,message:M.toString(e)})}nonpositive(e){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!0,message:M.toString(e)})}nonnegative(e){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!0,message:M.toString(e)})}multipleOf(e,t){return this._addCheck({kind:"multipleOf",value:e,message:M.toString(t)})}get minValue(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxValue(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}}sa.create=a=>new sa({checks:[],typeName:V.ZodBigInt,coerce:(a==null?void 0:a.coerce)??!1,...W(a)});class cs extends se{_parse(e){if(this._def.coerce&&(e.data=!!e.data),this._getType(e)!==$.boolean){const s=this._getOrReturnCtx(e);return k(s,{code:x.invalid_type,expected:$.boolean,received:s.parsedType}),D}return qe(e.data)}}cs.create=a=>new cs({typeName:V.ZodBoolean,coerce:(a==null?void 0:a.coerce)||!1,...W(a)});class Ca extends se{_parse(e){if(this._def.coerce&&(e.data=new Date(e.data)),this._getType(e)!==$.date){const r=this._getOrReturnCtx(e);return k(r,{code:x.invalid_type,expected:$.date,received:r.parsedType}),D}if(Number.isNaN(e.data.getTime())){const r=this._getOrReturnCtx(e);return k(r,{code:x.invalid_date}),D}const s=new Le;let n;for(const r of this._def.checks)r.kind==="min"?e.data.getTime()<r.value&&(n=this._getOrReturnCtx(e,n),k(n,{code:x.too_small,message:r.message,inclusive:!0,exact:!1,minimum:r.value,type:"date"}),s.dirty()):r.kind==="max"?e.data.getTime()>r.value&&(n=this._getOrReturnCtx(e,n),k(n,{code:x.too_big,message:r.message,inclusive:!0,exact:!1,maximum:r.value,type:"date"}),s.dirty()):ne.assertNever(r);return{status:s.value,value:new Date(e.data.getTime())}}_addCheck(e){return new Ca({...this._def,checks:[...this._def.checks,e]})}min(e,t){return this._addCheck({kind:"min",value:e.getTime(),message:M.toString(t)})}max(e,t){return this._addCheck({kind:"max",value:e.getTime(),message:M.toString(t)})}get minDate(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e!=null?new Date(e):null}get maxDate(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e!=null?new Date(e):null}}Ca.create=a=>new Ca({checks:[],coerce:(a==null?void 0:a.coerce)||!1,typeName:V.ZodDate,...W(a)});class an extends se{_parse(e){if(this._getType(e)!==$.symbol){const s=this._getOrReturnCtx(e);return k(s,{code:x.invalid_type,expected:$.symbol,received:s.parsedType}),D}return qe(e.data)}}an.create=a=>new an({typeName:V.ZodSymbol,...W(a)});class sn extends se{_parse(e){if(this._getType(e)!==$.undefined){const s=this._getOrReturnCtx(e);return k(s,{code:x.invalid_type,expected:$.undefined,received:s.parsedType}),D}return qe(e.data)}}sn.create=a=>new sn({typeName:V.ZodUndefined,...W(a)});class nn extends se{_parse(e){if(this._getType(e)!==$.null){const s=this._getOrReturnCtx(e);return k(s,{code:x.invalid_type,expected:$.null,received:s.parsedType}),D}return qe(e.data)}}nn.create=a=>new nn({typeName:V.ZodNull,...W(a)});class rn extends se{constructor(){super(...arguments),this._any=!0}_parse(e){return qe(e.data)}}rn.create=a=>new rn({typeName:V.ZodAny,...W(a)});class on extends se{constructor(){super(...arguments),this._unknown=!0}_parse(e){return qe(e.data)}}on.create=a=>new on({typeName:V.ZodUnknown,...W(a)});class dt extends se{_parse(e){const t=this._getOrReturnCtx(e);return k(t,{code:x.invalid_type,expected:$.never,received:t.parsedType}),D}}dt.create=a=>new dt({typeName:V.ZodNever,...W(a)});class ln extends se{_parse(e){if(this._getType(e)!==$.undefined){const s=this._getOrReturnCtx(e);return k(s,{code:x.invalid_type,expected:$.void,received:s.parsedType}),D}return qe(e.data)}}ln.create=a=>new ln({typeName:V.ZodVoid,...W(a)});class Ge extends se{_parse(e){const{ctx:t,status:s}=this._processInputParams(e),n=this._def;if(t.parsedType!==$.array)return k(t,{code:x.invalid_type,expected:$.array,received:t.parsedType}),D;if(n.exactLength!==null){const o=t.data.length>n.exactLength.value,d=t.data.length<n.exactLength.value;(o||d)&&(k(t,{code:o?x.too_big:x.too_small,minimum:d?n.exactLength.value:void 0,maximum:o?n.exactLength.value:void 0,type:"array",inclusive:!0,exact:!0,message:n.exactLength.message}),s.dirty())}if(n.minLength!==null&&t.data.length<n.minLength.value&&(k(t,{code:x.too_small,minimum:n.minLength.value,type:"array",inclusive:!0,exact:!1,message:n.minLength.message}),s.dirty()),n.maxLength!==null&&t.data.length>n.maxLength.value&&(k(t,{code:x.too_big,maximum:n.maxLength.value,type:"array",inclusive:!0,exact:!1,message:n.maxLength.message}),s.dirty()),t.common.async)return Promise.all([...t.data].map((o,d)=>n.type._parseAsync(new ct(t,o,t.path,d)))).then(o=>Le.mergeArray(s,o));const r=[...t.data].map((o,d)=>n.type._parseSync(new ct(t,o,t.path,d)));return Le.mergeArray(s,r)}get element(){return this._def.type}min(e,t){return new Ge({...this._def,minLength:{value:e,message:M.toString(t)}})}max(e,t){return new Ge({...this._def,maxLength:{value:e,message:M.toString(t)}})}length(e,t){return new Ge({...this._def,exactLength:{value:e,message:M.toString(t)}})}nonempty(e){return this.min(1,e)}}Ge.create=(a,e)=>new Ge({type:a,minLength:null,maxLength:null,exactLength:null,typeName:V.ZodArray,...W(e)});function It(a){if(a instanceof ge){const e={};for(const t in a.shape){const s=a.shape[t];e[t]=ot.create(It(s))}return new ge({...a._def,shape:()=>e})}else return a instanceof Ge?new Ge({...a._def,type:It(a.element)}):a instanceof ot?ot.create(It(a.unwrap())):a instanceof Dt?Dt.create(It(a.unwrap())):a instanceof xt?xt.create(a.items.map(e=>It(e))):a}class ge extends se{constructor(){super(...arguments),this._cached=null,this.nonstrict=this.passthrough,this.augment=this.extend}_getCached(){if(this._cached!==null)return this._cached;const e=this._def.shape(),t=ne.objectKeys(e);return this._cached={shape:e,keys:t},this._cached}_parse(e){if(this._getType(e)!==$.object){const u=this._getOrReturnCtx(e);return k(u,{code:x.invalid_type,expected:$.object,received:u.parsedType}),D}const{status:s,ctx:n}=this._processInputParams(e),{shape:r,keys:o}=this._getCached(),d=[];if(!(this._def.catchall instanceof dt&&this._def.unknownKeys==="strip"))for(const u in n.data)o.includes(u)||d.push(u);const m=[];for(const u of o){const f=r[u],y=n.data[u];m.push({key:{status:"valid",value:u},value:f._parse(new ct(n,y,n.path,u)),alwaysSet:u in n.data})}if(this._def.catchall instanceof dt){const u=this._def.unknownKeys;if(u==="passthrough")for(const f of d)m.push({key:{status:"valid",value:f},value:{status:"valid",value:n.data[f]}});else if(u==="strict")d.length>0&&(k(n,{code:x.unrecognized_keys,keys:d}),s.dirty());else if(u!=="strip")throw new Error("Internal ZodObject error: invalid unknownKeys value.")}else{const u=this._def.catchall;for(const f of d){const y=n.data[f];m.push({key:{status:"valid",value:f},value:u._parse(new ct(n,y,n.path,f)),alwaysSet:f in n.data})}}return n.common.async?Promise.resolve().then(async()=>{const u=[];for(const f of m){const y=await f.key,g=await f.value;u.push({key:y,value:g,alwaysSet:f.alwaysSet})}return u}).then(u=>Le.mergeObjectSync(s,u)):Le.mergeObjectSync(s,m)}get shape(){return this._def.shape()}strict(e){return M.errToObj,new ge({...this._def,unknownKeys:"strict",...e!==void 0?{errorMap:(t,s)=>{var r,o;const n=((o=(r=this._def).errorMap)==null?void 0:o.call(r,t,s).message)??s.defaultError;return t.code==="unrecognized_keys"?{message:M.errToObj(e).message??n}:{message:n}}}:{}})}strip(){return new ge({...this._def,unknownKeys:"strip"})}passthrough(){return new ge({...this._def,unknownKeys:"passthrough"})}extend(e){return new ge({...this._def,shape:()=>({...this._def.shape(),...e})})}merge(e){return new ge({unknownKeys:e._def.unknownKeys,catchall:e._def.catchall,shape:()=>({...this._def.shape(),...e._def.shape()}),typeName:V.ZodObject})}setKey(e,t){return this.augment({[e]:t})}catchall(e){return new ge({...this._def,catchall:e})}pick(e){const t={};for(const s of ne.objectKeys(e))e[s]&&this.shape[s]&&(t[s]=this.shape[s]);return new ge({...this._def,shape:()=>t})}omit(e){const t={};for(const s of ne.objectKeys(this.shape))e[s]||(t[s]=this.shape[s]);return new ge({...this._def,shape:()=>t})}deepPartial(){return It(this)}partial(e){const t={};for(const s of ne.objectKeys(this.shape)){const n=this.shape[s];e&&!e[s]?t[s]=n:t[s]=n.optional()}return new ge({...this._def,shape:()=>t})}required(e){const t={};for(const s of ne.objectKeys(this.shape))if(e&&!e[s])t[s]=this.shape[s];else{let r=this.shape[s];for(;r instanceof ot;)r=r._def.innerType;t[s]=r}return new ge({...this._def,shape:()=>t})}keyof(){return Tn(ne.objectKeys(this.shape))}}ge.create=(a,e)=>new ge({shape:()=>a,unknownKeys:"strip",catchall:dt.create(),typeName:V.ZodObject,...W(e)});ge.strictCreate=(a,e)=>new ge({shape:()=>a,unknownKeys:"strict",catchall:dt.create(),typeName:V.ZodObject,...W(e)});ge.lazycreate=(a,e)=>new ge({shape:a,unknownKeys:"strip",catchall:dt.create(),typeName:V.ZodObject,...W(e)});class Ma extends se{_parse(e){const{ctx:t}=this._processInputParams(e),s=this._def.options;function n(r){for(const d of r)if(d.result.status==="valid")return d.result;for(const d of r)if(d.result.status==="dirty")return t.common.issues.push(...d.ctx.common.issues),d.result;const o=r.map(d=>new Je(d.ctx.common.issues));return k(t,{code:x.invalid_union,unionErrors:o}),D}if(t.common.async)return Promise.all(s.map(async r=>{const o={...t,common:{...t.common,issues:[]},parent:null};return{result:await r._parseAsync({data:t.data,path:t.path,parent:o}),ctx:o}})).then(n);{let r;const o=[];for(const m of s){const u={...t,common:{...t.common,issues:[]},parent:null},f=m._parseSync({data:t.data,path:t.path,parent:u});if(f.status==="valid")return f;f.status==="dirty"&&!r&&(r={result:f,ctx:u}),u.common.issues.length&&o.push(u.common.issues)}if(r)return t.common.issues.push(...r.ctx.common.issues),r.result;const d=o.map(m=>new Je(m));return k(t,{code:x.invalid_union,unionErrors:d}),D}}get options(){return this._def.options}}Ma.create=(a,e)=>new Ma({options:a,typeName:V.ZodUnion,...W(e)});function ds(a,e){const t=rt(a),s=rt(e);if(a===e)return{valid:!0,data:a};if(t===$.object&&s===$.object){const n=ne.objectKeys(e),r=ne.objectKeys(a).filter(d=>n.indexOf(d)!==-1),o={...a,...e};for(const d of r){const m=ds(a[d],e[d]);if(!m.valid)return{valid:!1};o[d]=m.data}return{valid:!0,data:o}}else if(t===$.array&&s===$.array){if(a.length!==e.length)return{valid:!1};const n=[];for(let r=0;r<a.length;r++){const o=a[r],d=e[r],m=ds(o,d);if(!m.valid)return{valid:!1};n.push(m.data)}return{valid:!0,data:n}}else return t===$.date&&s===$.date&&+a==+e?{valid:!0,data:a}:{valid:!1}}class Ea extends se{_parse(e){const{status:t,ctx:s}=this._processInputParams(e),n=(r,o)=>{if(Qs(r)||Qs(o))return D;const d=ds(r.value,o.value);return d.valid?((en(r)||en(o))&&t.dirty(),{status:t.value,value:d.data}):(k(s,{code:x.invalid_intersection_types}),D)};return s.common.async?Promise.all([this._def.left._parseAsync({data:s.data,path:s.path,parent:s}),this._def.right._parseAsync({data:s.data,path:s.path,parent:s})]).then(([r,o])=>n(r,o)):n(this._def.left._parseSync({data:s.data,path:s.path,parent:s}),this._def.right._parseSync({data:s.data,path:s.path,parent:s}))}}Ea.create=(a,e,t)=>new Ea({left:a,right:e,typeName:V.ZodIntersection,...W(t)});class xt extends se{_parse(e){const{status:t,ctx:s}=this._processInputParams(e);if(s.parsedType!==$.array)return k(s,{code:x.invalid_type,expected:$.array,received:s.parsedType}),D;if(s.data.length<this._def.items.length)return k(s,{code:x.too_small,minimum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),D;!this._def.rest&&s.data.length>this._def.items.length&&(k(s,{code:x.too_big,maximum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),t.dirty());const r=[...s.data].map((o,d)=>{const m=this._def.items[d]||this._def.rest;return m?m._parse(new ct(s,o,s.path,d)):null}).filter(o=>!!o);return s.common.async?Promise.all(r).then(o=>Le.mergeArray(t,o)):Le.mergeArray(t,r)}get items(){return this._def.items}rest(e){return new xt({...this._def,rest:e})}}xt.create=(a,e)=>{if(!Array.isArray(a))throw new Error("You must pass an array of schemas to z.tuple([ ... ])");return new xt({items:a,typeName:V.ZodTuple,rest:null,...W(e)})};class cn extends se{get keySchema(){return this._def.keyType}get valueSchema(){return this._def.valueType}_parse(e){const{status:t,ctx:s}=this._processInputParams(e);if(s.parsedType!==$.map)return k(s,{code:x.invalid_type,expected:$.map,received:s.parsedType}),D;const n=this._def.keyType,r=this._def.valueType,o=[...s.data.entries()].map(([d,m],u)=>({key:n._parse(new ct(s,d,s.path,[u,"key"])),value:r._parse(new ct(s,m,s.path,[u,"value"]))}));if(s.common.async){const d=new Map;return Promise.resolve().then(async()=>{for(const m of o){const u=await m.key,f=await m.value;if(u.status==="aborted"||f.status==="aborted")return D;(u.status==="dirty"||f.status==="dirty")&&t.dirty(),d.set(u.value,f.value)}return{status:t.value,value:d}})}else{const d=new Map;for(const m of o){const u=m.key,f=m.value;if(u.status==="aborted"||f.status==="aborted")return D;(u.status==="dirty"||f.status==="dirty")&&t.dirty(),d.set(u.value,f.value)}return{status:t.value,value:d}}}}cn.create=(a,e,t)=>new cn({valueType:e,keyType:a,typeName:V.ZodMap,...W(t)});class na extends se{_parse(e){const{status:t,ctx:s}=this._processInputParams(e);if(s.parsedType!==$.set)return k(s,{code:x.invalid_type,expected:$.set,received:s.parsedType}),D;const n=this._def;n.minSize!==null&&s.data.size<n.minSize.value&&(k(s,{code:x.too_small,minimum:n.minSize.value,type:"set",inclusive:!0,exact:!1,message:n.minSize.message}),t.dirty()),n.maxSize!==null&&s.data.size>n.maxSize.value&&(k(s,{code:x.too_big,maximum:n.maxSize.value,type:"set",inclusive:!0,exact:!1,message:n.maxSize.message}),t.dirty());const r=this._def.valueType;function o(m){const u=new Set;for(const f of m){if(f.status==="aborted")return D;f.status==="dirty"&&t.dirty(),u.add(f.value)}return{status:t.value,value:u}}const d=[...s.data.values()].map((m,u)=>r._parse(new ct(s,m,s.path,u)));return s.common.async?Promise.all(d).then(m=>o(m)):o(d)}min(e,t){return new na({...this._def,minSize:{value:e,message:M.toString(t)}})}max(e,t){return new na({...this._def,maxSize:{value:e,message:M.toString(t)}})}size(e,t){return this.min(e,t).max(e,t)}nonempty(e){return this.min(1,e)}}na.create=(a,e)=>new na({valueType:a,minSize:null,maxSize:null,typeName:V.ZodSet,...W(e)});class dn extends se{get schema(){return this._def.getter()}_parse(e){const{ctx:t}=this._processInputParams(e);return this._def.getter()._parse({data:t.data,path:t.path,parent:t})}}dn.create=(a,e)=>new dn({getter:a,typeName:V.ZodLazy,...W(e)});class us extends se{_parse(e){if(e.data!==this._def.value){const t=this._getOrReturnCtx(e);return k(t,{received:t.data,code:x.invalid_literal,expected:this._def.value}),D}return{status:"valid",value:e.data}}get value(){return this._def.value}}us.create=(a,e)=>new us({value:a,typeName:V.ZodLiteral,...W(e)});function Tn(a,e){return new Ut({values:a,typeName:V.ZodEnum,...W(e)})}class Ut extends se{_parse(e){if(typeof e.data!="string"){const t=this._getOrReturnCtx(e),s=this._def.values;return k(t,{expected:ne.joinValues(s),received:t.parsedType,code:x.invalid_type}),D}if(this._cache||(this._cache=new Set(this._def.values)),!this._cache.has(e.data)){const t=this._getOrReturnCtx(e),s=this._def.values;return k(t,{received:t.data,code:x.invalid_enum_value,options:s}),D}return qe(e.data)}get options(){return this._def.values}get enum(){const e={};for(const t of this._def.values)e[t]=t;return e}get Values(){const e={};for(const t of this._def.values)e[t]=t;return e}get Enum(){const e={};for(const t of this._def.values)e[t]=t;return e}extract(e,t=this._def){return Ut.create(e,{...this._def,...t})}exclude(e,t=this._def){return Ut.create(this.options.filter(s=>!e.includes(s)),{...this._def,...t})}}Ut.create=Tn;class un extends se{_parse(e){const t=ne.getValidEnumValues(this._def.values),s=this._getOrReturnCtx(e);if(s.parsedType!==$.string&&s.parsedType!==$.number){const n=ne.objectValues(t);return k(s,{expected:ne.joinValues(n),received:s.parsedType,code:x.invalid_type}),D}if(this._cache||(this._cache=new Set(ne.getValidEnumValues(this._def.values))),!this._cache.has(e.data)){const n=ne.objectValues(t);return k(s,{received:s.data,code:x.invalid_enum_value,options:n}),D}return qe(e.data)}get enum(){return this._def.values}}un.create=(a,e)=>new un({values:a,typeName:V.ZodNativeEnum,...W(e)});class Aa extends se{unwrap(){return this._def.type}_parse(e){const{ctx:t}=this._processInputParams(e);if(t.parsedType!==$.promise&&t.common.async===!1)return k(t,{code:x.invalid_type,expected:$.promise,received:t.parsedType}),D;const s=t.parsedType===$.promise?t.data:Promise.resolve(t.data);return qe(s.then(n=>this._def.type.parseAsync(n,{path:t.path,errorMap:t.common.contextualErrorMap})))}}Aa.create=(a,e)=>new Aa({type:a,typeName:V.ZodPromise,...W(e)});class jt extends se{innerType(){return this._def.schema}sourceType(){return this._def.schema._def.typeName===V.ZodEffects?this._def.schema.sourceType():this._def.schema}_parse(e){const{status:t,ctx:s}=this._processInputParams(e),n=this._def.effect||null,r={addIssue:o=>{k(s,o),o.fatal?t.abort():t.dirty()},get path(){return s.path}};if(r.addIssue=r.addIssue.bind(r),n.type==="preprocess"){const o=n.transform(s.data,r);if(s.common.async)return Promise.resolve(o).then(async d=>{if(t.value==="aborted")return D;const m=await this._def.schema._parseAsync({data:d,path:s.path,parent:s});return m.status==="aborted"?D:m.status==="dirty"||t.value==="dirty"?Qt(m.value):m});{if(t.value==="aborted")return D;const d=this._def.schema._parseSync({data:o,path:s.path,parent:s});return d.status==="aborted"?D:d.status==="dirty"||t.value==="dirty"?Qt(d.value):d}}if(n.type==="refinement"){const o=d=>{const m=n.refinement(d,r);if(s.common.async)return Promise.resolve(m);if(m instanceof Promise)throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");return d};if(s.common.async===!1){const d=this._def.schema._parseSync({data:s.data,path:s.path,parent:s});return d.status==="aborted"?D:(d.status==="dirty"&&t.dirty(),o(d.value),{status:t.value,value:d.value})}else return this._def.schema._parseAsync({data:s.data,path:s.path,parent:s}).then(d=>d.status==="aborted"?D:(d.status==="dirty"&&t.dirty(),o(d.value).then(()=>({status:t.value,value:d.value}))))}if(n.type==="transform")if(s.common.async===!1){const o=this._def.schema._parseSync({data:s.data,path:s.path,parent:s});if(!Nt(o))return D;const d=n.transform(o.value,r);if(d instanceof Promise)throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");return{status:t.value,value:d}}else return this._def.schema._parseAsync({data:s.data,path:s.path,parent:s}).then(o=>Nt(o)?Promise.resolve(n.transform(o.value,r)).then(d=>({status:t.value,value:d})):D);ne.assertNever(n)}}jt.create=(a,e,t)=>new jt({schema:a,typeName:V.ZodEffects,effect:e,...W(t)});jt.createWithPreprocess=(a,e,t)=>new jt({schema:e,effect:{type:"preprocess",transform:a},typeName:V.ZodEffects,...W(t)});class ot extends se{_parse(e){return this._getType(e)===$.undefined?qe(void 0):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}}ot.create=(a,e)=>new ot({innerType:a,typeName:V.ZodOptional,...W(e)});class Dt extends se{_parse(e){return this._getType(e)===$.null?qe(null):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}}Dt.create=(a,e)=>new Dt({innerType:a,typeName:V.ZodNullable,...W(e)});class ps extends se{_parse(e){const{ctx:t}=this._processInputParams(e);let s=t.data;return t.parsedType===$.undefined&&(s=this._def.defaultValue()),this._def.innerType._parse({data:s,path:t.path,parent:t})}removeDefault(){return this._def.innerType}}ps.create=(a,e)=>new ps({innerType:a,typeName:V.ZodDefault,defaultValue:typeof e.default=="function"?e.default:()=>e.default,...W(e)});class ms extends se{_parse(e){const{ctx:t}=this._processInputParams(e),s={...t,common:{...t.common,issues:[]}},n=this._def.innerType._parse({data:s.data,path:s.path,parent:{...s}});return $a(n)?n.then(r=>({status:"valid",value:r.status==="valid"?r.value:this._def.catchValue({get error(){return new Je(s.common.issues)},input:s.data})})):{status:"valid",value:n.status==="valid"?n.value:this._def.catchValue({get error(){return new Je(s.common.issues)},input:s.data})}}removeCatch(){return this._def.innerType}}ms.create=(a,e)=>new ms({innerType:a,typeName:V.ZodCatch,catchValue:typeof e.catch=="function"?e.catch:()=>e.catch,...W(e)});class pn extends se{_parse(e){if(this._getType(e)!==$.nan){const s=this._getOrReturnCtx(e);return k(s,{code:x.invalid_type,expected:$.nan,received:s.parsedType}),D}return{status:"valid",value:e.data}}}pn.create=a=>new pn({typeName:V.ZodNaN,...W(a)});class Ur extends se{_parse(e){const{ctx:t}=this._processInputParams(e),s=t.data;return this._def.type._parse({data:s,path:t.path,parent:t})}unwrap(){return this._def.type}}class bs extends se{_parse(e){const{status:t,ctx:s}=this._processInputParams(e);if(s.common.async)return(async()=>{const r=await this._def.in._parseAsync({data:s.data,path:s.path,parent:s});return r.status==="aborted"?D:r.status==="dirty"?(t.dirty(),Qt(r.value)):this._def.out._parseAsync({data:r.value,path:s.path,parent:s})})();{const n=this._def.in._parseSync({data:s.data,path:s.path,parent:s});return n.status==="aborted"?D:n.status==="dirty"?(t.dirty(),{status:"dirty",value:n.value}):this._def.out._parseSync({data:n.value,path:s.path,parent:s})}}static create(e,t){return new bs({in:e,out:t,typeName:V.ZodPipeline})}}class fs extends se{_parse(e){const t=this._def.innerType._parse(e),s=n=>(Nt(n)&&(n.value=Object.freeze(n.value)),n);return $a(t)?t.then(n=>s(n)):s(t)}unwrap(){return this._def.innerType}}fs.create=(a,e)=>new fs({innerType:a,typeName:V.ZodReadonly,...W(e)});var V;(function(a){a.ZodString="ZodString",a.ZodNumber="ZodNumber",a.ZodNaN="ZodNaN",a.ZodBigInt="ZodBigInt",a.ZodBoolean="ZodBoolean",a.ZodDate="ZodDate",a.ZodSymbol="ZodSymbol",a.ZodUndefined="ZodUndefined",a.ZodNull="ZodNull",a.ZodAny="ZodAny",a.ZodUnknown="ZodUnknown",a.ZodNever="ZodNever",a.ZodVoid="ZodVoid",a.ZodArray="ZodArray",a.ZodObject="ZodObject",a.ZodUnion="ZodUnion",a.ZodDiscriminatedUnion="ZodDiscriminatedUnion",a.ZodIntersection="ZodIntersection",a.ZodTuple="ZodTuple",a.ZodRecord="ZodRecord",a.ZodMap="ZodMap",a.ZodSet="ZodSet",a.ZodFunction="ZodFunction",a.ZodLazy="ZodLazy",a.ZodLiteral="ZodLiteral",a.ZodEnum="ZodEnum",a.ZodEffects="ZodEffects",a.ZodNativeEnum="ZodNativeEnum",a.ZodOptional="ZodOptional",a.ZodNullable="ZodNullable",a.ZodDefault="ZodDefault",a.ZodCatch="ZodCatch",a.ZodPromise="ZodPromise",a.ZodBranded="ZodBranded",a.ZodPipeline="ZodPipeline",a.ZodReadonly="ZodReadonly"})(V||(V={}));const S=it.create,ee=Ft.create,Ra=cs.create;dt.create;Ge.create;const xe=ge.create;Ma.create;Ea.create;xt.create;const jr=us.create,ut=Ut.create;Aa.create;ot.create;Dt.create;const ys=ut(["poem","song","clip"]),Sn=ut(["manual","stub","ai_live"]),Dr=ut(["text","audio","video"]);xe({mode:ys,provider:S(),configured:Ra(),label:S()});const $n=ut(["pending","processing","ready","failed"]),Vr=ut(["topup","charge","refund","admin_adjust"]),Zr=ut(["user","admin"]);xe({id:S(),email:S().email(),displayName:S(),role:Zr,balanceKopeks:ee().int().nonnegative(),balanceRub:ee(),acceptedLegalAt:ee().int(),createdAt:ee().int()});const Cn=ut(["per_word","fixed"]),zr=xe({pricingMode:Cn.default("per_word"),wordPrice:ee().min(0).max(1e4),minWords:ee().int().min(0).max(1e4),minOrderRub:ee().min(0).max(1e5),maxOrderRub:ee().min(0).max(1e6).default(0),coefPoem:ee().min(0).max(1e5),coefSong:ee().min(0).max(1e5),coefClip:ee().min(0).max(1e5),updatedAt:ee().int()});xe({brandName:S(),operatorTelegramUrl:S(),operatorMaxUrl:S().default("https://max.ru"),paymentUrl:S(),paymentHint:S(),contactEmail:S(),legalEntity:S(),legalDetails:S().default(""),generationMode:Sn.default("stub"),calculator:zr});xe({id:S(),question:S(),answer:S(),sortOrder:ee().int(),isPublished:Ra()});const Mn=xe({genre:S().trim().min(1).max(60).optional(),mood:S().trim().min(1).max(60).optional(),voice:S().trim().min(1).max(60).optional(),format:ut(["16:9","9:16"]).optional()});xe({id:S(),userId:S(),userEmail:S().optional(),mode:ys,title:S(),prompt:S(),wordCount:ee().int().nonnegative(),appliedCoef:ee().nonnegative(),costKopeks:ee().int().nonnegative(),costRub:ee().nonnegative(),params:Mn,status:$n,resultText:S().nullable(),resultUrl:S().nullable(),providerName:S().nullable().default(null),externalJobId:S().nullable().default(null),errorMessage:S().nullable().default(null),mediaType:Dr.nullable().default(null),mediaMime:S().nullable().default(null),progressPct:ee().int().min(0).max(100).default(0),createdAt:ee().int(),updatedAt:ee().int()});xe({id:S(),userId:S(),orderId:S().nullable(),type:Vr,amountKopeks:ee().int(),amountRub:ee(),balanceAfterKopeks:ee().int(),balanceAfterRub:ee(),comment:S(),createdBy:S(),createdAt:ee().int()});xe({id:S(),adminId:S(),adminEmail:S().optional(),action:S(),targetId:S().nullable(),payloadJson:S(),createdAt:ee().int()});const Hr=xe({email:S().trim().email("Введите корректный email").max(160),password:S().min(6,"Пароль должен быть не короче 6 символов").max(128),displayName:S().trim().min(2,"Имя должно быть не короче 2 символов").max(80),acceptLegal:jr(!0,{errorMap:()=>({message:"Необходимо принять Пользовательское соглашение и Политику конфиденциальности"})})}),Wr=xe({email:S().trim().email("Введите корректный email").max(160),password:S().min(1,"Введите пароль").max(128)});xe({currentPassword:S().min(1,"Введите текущий пароль").max(128),newPassword:S().min(8,"Новый пароль должен быть не короче 8 символов").max(128)});const Gr=xe({mode:ys,title:S().trim().min(1).max(120).optional(),prompt:S().trim().min(2,"Введите текст или описание идеи").max(4e3),params:Mn.default({})}),Kr=xe({brandName:S().trim().min(1).max(80),paymentUrl:S().trim().min(1).max(500),paymentHint:S().trim().min(1).max(500),operatorTelegramUrl:S().trim().min(1).max(300),operatorMaxUrl:S().trim().max(300).optional(),contactEmail:S().trim().email().max(160),legalEntity:S().trim().min(2).max(200),legalDetails:S().trim().max(2e3).optional(),generationMode:Sn.optional()}),Xr=xe({pricingMode:Cn.default("per_word"),wordPrice:ee().min(0).max(1e4),minWords:ee().int().min(0).max(1e4),minOrderRub:ee().min(0).max(1e5),maxOrderRub:ee().min(0).max(1e6).default(0),coefPoem:ee().min(0).max(1e5),coefSong:ee().min(0).max(1e5),coefClip:ee().min(0).max(1e5)}),Yr=xe({amountRub:ee().refine(a=>a!==0&&Math.abs(a)<=1e6,{message:"Сумма должна быть не равна 0 и в пределах ±1 000 000 ₽"}),comment:S().trim().min(2,"Укажите комментарий").max(300)}),Jr=xe({status:$n,resultText:S().trim().max(1e4).nullable().optional(),resultUrl:S().trim().max(500).nullable().optional(),refundOnFail:Ra().optional().default(!1)}),Qr=xe({question:S().trim().min(3).max(300),answer:S().trim().min(3).max(4e3),sortOrder:ee().int().min(0).max(1e4).default(10),isPublished:Ra().default(!0)}),Oa={bpm:118,key:"Am",cover:"/kwork-demos/zvukkadr-v2/img/cover1.jpg",accent:"#F5C518",scale:[220,246.94,261.63,293.66,329.63,349.23,392],bass:[110,87.31,98,82.41],pattern:"pop"},xs={Поп:Oa,Рэп:{bpm:94,key:"Cm",cover:"/kwork-demos/zvukkadr-v2/img/cover2.jpg",accent:"#9D7BFF",scale:[261.63,293.66,311.13,349.23,392,415.3,466.16],bass:[65.41,65.41,77.78,58.27],pattern:"rap"},Рок:{bpm:132,key:"Em",cover:"/kwork-demos/zvukkadr-v2/img/cover3.jpg",accent:"#29C7D9",scale:[329.63,369.99,392,440,493.88,523.25,587.33],bass:[82.41,98,110,73.42],pattern:"rock"},Шансон:{bpm:96,key:"Dm",cover:"/kwork-demos/zvukkadr-v2/img/cover1.jpg",accent:"#F59E0B",scale:[293.66,329.63,349.23,392,440,466.16,523.25],bass:[73.42,87.31,98,110],pattern:"chanson"},Синтвейв:{bpm:108,key:"Fm",cover:"/kwork-demos/zvukkadr-v2/img/cover2.jpg",accent:"#C084FC",scale:[349.23,392,415.3,466.16,523.25,554.37,622.25],bass:[87.31,69.3,77.78,65.41],pattern:"synthwave"}};function En(a,e){const t=[];let s=a*9301+49297;for(let n=0;n<e;n++){s=(s*9301+49297)%233280;const r=s/233280,o=n/e,d=o<.1?.35+o*4:o<.28?.58+Math.sin(o*24)*.14:o<.54?.85+Math.sin(o*36)*.12:o<.68?.52+Math.cos(o*20)*.12:o<.9?.92+Math.sin(o*40)*.08:Math.max(.22,(1-o)*7.5),m=Math.min(1,Math.max(.14,d*(.52+r*.56)));t.push(Number(m.toFixed(3)))}return t}class ei{constructor(e){Be(this,"ctx",null);Be(this,"masterGain",null);Be(this,"analyser",null);Be(this,"freqData",null);Be(this,"stepTimer",null);Be(this,"noiseBuffer",null);Be(this,"cb");Be(this,"stepIndex",0);this.cb=e}init(){if(this.ctx)return;const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.analyser=this.ctx.createAnalyser(),this.analyser.fftSize=128,this.analyser.smoothingTimeConstant=.78,this.freqData=new Uint8Array(new ArrayBuffer(this.analyser.frequencyBinCount));const t=this.ctx.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=4,this.masterGain.connect(t),t.connect(this.analyser),this.analyser.connect(this.ctx.destination);const s=Math.floor(this.ctx.sampleRate*.25);this.noiseBuffer=this.ctx.createBuffer(1,s,this.ctx.sampleRate);const n=this.noiseBuffer.getChannelData(0);for(let r=0;r<s;r++)n[r]=Math.random()*2-1;this.applyVolume()}applyVolume(){if(!this.masterGain||!this.ctx)return;const e=this.cb.isMuted()||!this.cb.isAudioLaneEnabled()?0:this.cb.getVolume()*.42;this.masterGain.gain.setTargetAtTime(e,this.ctx.currentTime,.03)}start(e){if(this.init(),!this.ctx)return;this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.stop(),this.applyVolume();const t=60/e.bpm/4*1e3;this.syncTime(this.cb.getCurrentTime(),e.bpm),this.triggerStep(e),this.stepTimer=setInterval(()=>{if(this.cb.isPlaying()){if(this.cb.getTrimRange){const s=this.cb.getTrimRange(),n=this.cb.getCurrentTime();if(n<s.start-.05||n>s.end+.05)return}this.triggerStep(this.cb.getActiveTrack())}},t)}syncTime(e,t){this.stepIndex=Math.max(0,Math.floor(e*(t/60)*4))%64}stop(){this.stepTimer!==null&&(clearInterval(this.stepTimer),this.stepTimer=null)}destroy(){this.stop(),this.ctx&&(this.ctx.close().catch(()=>{}),this.ctx=null,this.masterGain=null,this.analyser=null,this.freqData=null)}triggerStep(e){if(!this.ctx||!this.masterGain)return;const t=xs[e.genre]??Oa,s=this.ctx.currentTime,n=this.stepIndex%16,r=Math.floor(this.stepIndex/16)%4,o=60/e.bpm/4,d=t.pattern,m=d==="pop"?[0,4,8,12]:d==="rap"?[0,7,10]:d==="rock"?[0,3,6,8,11]:d==="chanson"?[0,8]:[0,4,8,12],u=d==="rap"?[8]:[4,12],f=d==="rap"?[0,2,4,6,8,9,10,12,14,15]:d==="chanson"?[2,6,10,14]:[0,2,4,6,8,10,12,14];m.includes(n)&&this.playKick(s,d==="rap"?135:155,d==="rap"?.34:.22),u.includes(n)&&this.playSnare(s,d==="rock"?.22:.14),f.includes(n)&&this.playHat(s,n%4===2?.08:.045);const y=t.bass[r%t.bass.length]??110;if((d==="synthwave"&&n%2===0||d==="rock"&&n%2===0||d==="pop"&&[0,3,6,8,11,14].includes(n)||d==="rap"&&[0,7,10].includes(n)||d==="chanson"&&[0,6,8,14].includes(n))&&this.playBass(s,y,o*(d==="rap"?3.2:1.7),d),n===0||d==="chanson"&&(n===4||n===12)){const q=r%4,C=t.scale[q%t.scale.length]??220,Y=t.scale[(q+2)%t.scale.length]??261.63,j=t.scale[(q+4)%t.scale.length]??329.63;this.playChord(s,[C,Y,j],o*(d==="chanson"?3.5:14),d)}if([0,2,4,7,8,10,12,14].includes(n)){const q=(e.seed+r*3+n)%t.scale.length;let C=t.scale[q]??220;e.voice==="Женский"?C*=1.5:e.voice==="Мужской"?C*=.75:e.voice==="Дуэт"&&(C*=n%4===0?1.5:1),(e.seed+n+r)%5!==0&&this.playLead(s,C,o*1.9,e.voice)}this.stepIndex=(this.stepIndex+1)%64}playKick(e,t,s){if(!this.ctx||!this.masterGain)return;const n=this.ctx.createOscillator(),r=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(t,e),n.frequency.exponentialRampToValueAtTime(38,e+s),r.gain.setValueAtTime(.62,e),r.gain.exponentialRampToValueAtTime(.001,e+s),n.connect(r),r.connect(this.masterGain),n.start(e),n.stop(e+s+.02)}playSnare(e,t){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.value=1850;const r=this.ctx.createGain();r.gain.setValueAtTime(.24,e),r.gain.exponentialRampToValueAtTime(.001,e+t),s.connect(n),n.connect(r),r.connect(this.masterGain),s.start(e),s.stop(e+t+.02)}playHat(e,t){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="highpass",n.frequency.value=6800;const r=this.ctx.createGain();r.gain.setValueAtTime(.11,e),r.gain.exponentialRampToValueAtTime(.001,e+t),s.connect(n),n.connect(r),r.connect(this.masterGain),s.start(e),s.stop(e+t+.01)}playBass(e,t,s,n){if(!this.ctx||!this.masterGain)return;const r=this.ctx.createOscillator(),o=this.ctx.createBiquadFilter(),d=this.ctx.createGain();r.type=n==="synthwave"||n==="rock"?"sawtooth":"triangle",r.frequency.setValueAtTime(t,e),o.type="lowpass",o.frequency.setValueAtTime(n==="rap"?260:540,e),d.gain.setValueAtTime(.32,e),d.gain.exponentialRampToValueAtTime(.001,e+s),r.connect(o),o.connect(d),d.connect(this.masterGain),r.start(e),r.stop(e+s+.02)}playChord(e,t,s,n){if(!(!this.ctx||!this.masterGain))for(const r of t){const o=this.ctx.createOscillator(),d=this.ctx.createBiquadFilter(),m=this.ctx.createGain();o.type=n==="rock"?"sawtooth":"triangle",o.frequency.setValueAtTime(r,e),d.type="lowpass",d.frequency.value=n==="synthwave"?1400:1050,m.gain.setValueAtTime(.001,e),m.gain.linearRampToValueAtTime(.075,e+.05),m.gain.exponentialRampToValueAtTime(.001,e+s),o.connect(d),d.connect(m),m.connect(this.masterGain),o.start(e),o.stop(e+s+.04)}}playLead(e,t,s,n){if(!this.ctx||!this.masterGain)return;const r=this.ctx.createOscillator(),o=this.ctx.createBiquadFilter(),d=this.ctx.createGain();r.type=n==="Мужской"?"triangle":"sine",r.frequency.setValueAtTime(t,e),o.type="bandpass",o.frequency.value=n==="Женский"?1600:950,o.Q.value=1.2,d.gain.setValueAtTime(.001,e),d.gain.linearRampToValueAtTime(.14,e+.03),d.gain.exponentialRampToValueAtTime(.001,e+s),r.connect(o),o.connect(d),d.connect(this.masterGain),r.start(e),r.stop(e+s+.03)}getEnergy(){if(!this.analyser||!this.freqData||!this.cb.isPlaying())return 0;this.analyser.getByteFrequencyData(this.freqData);let e=0;for(let t=0;t<24;t++)e+=this.freqData[t]??0;return e/6120}getSpectrum(){return!this.analyser||!this.freqData||!this.cb.isPlaying()?null:(this.analyser.getByteFrequencyData(this.freqData),this.freqData)}}function ti(a,e,t,s){const n=gs(e,t,s),r=Sa(t),o=n.rawWords>0&&n.rawWords<s.minWords?` (мин. ${s.minWords})`:"",d=n.pricingMode==="fixed"?`
      <div class="calc-metrics">
        <div class="calc-metric">
          <span class="calc-metric-label">Режим расчёта</span>
          <span class="calc-metric-val">Фикс. цена</span>
        </div>
        <div class="calc-metric">
          <span class="calc-metric-label">Тариф режима</span>
          <span class="calc-metric-val">${p(we(n.coef))}</span>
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
        <span class="calc-title">Калькулятор · ${p(r)}</span>
        <span class="calc-formula-badge">${p(n.formulaText)}</span>
      </div>

      ${d}

      <div class="calc-total-row">
        <span>Примерная стоимость:</span>
        <strong class="calc-total-val">${p(we(n.totalRub))}</strong>
      </div>
    </div>
  `}function We(a,e,t){return a<e?e:a>t?t:a}function mn(a){const e=1-We(a,0,1);return 1-e*e*e}function fn(a,e,t){const s=We(t,0,1);return[Math.round(a[0]+(e[0]-a[0])*s),Math.round(a[1]+(e[1]-a[1])*s),Math.round(a[2]+(e[2]-a[2])*s)]}function ai(a){const e=document.createElement("canvas");e.className="studio-empty-wave-canvas",e.setAttribute("aria-hidden","true"),a.prepend(e);const t=e.getContext("2d");if(!t)return()=>e.remove();let s=1,n=1,r=1,o=yt()==="dark",d=!1,m=!0,u=0;const f=typeof window<"u"&&typeof window.matchMedia=="function"?window.matchMedia("(prefers-reduced-motion: reduce)"):null;let y=(f==null?void 0:f.matches)??!1;const g=performance.now();let q=g,C=0,Y=.5,j=.5,re=.5,E=.5,P=0,I=0,B=.5,Z=99;const v=()=>{const G=a.getBoundingClientRect();s=Math.max(1,Math.round(G.width)),n=Math.max(1,Math.round(G.height)),r=Math.min(window.devicePixelRatio||1,2),e.width=Math.max(1,Math.round(s*r)),e.height=Math.max(1,Math.round(n*r))},R=G=>{const b=Math.min(.05,Math.max(0,(G-q)/1e3));if(q=G,y)I=0,Z=99;else{C+=b*1.45;const K=1-Math.exp(-b*11);re+=(Y-re)*K,E+=(j-E)*K,I+=(P-I)*(1-Math.exp(-b*7)),Z+=b}const Ae=y?1:We((G-g)/1200,0,1),Ie=mn(Ae);t.setTransform(r,0,0,r,0,0),t.clearRect(0,0,s,n),t.save(),t.globalAlpha=Ie;const Pe=t.createRadialGradient(s*.24,n*.56,0,s*.24,n*.56,Math.max(s,n)*.55);Pe.addColorStop(0,o?"rgba(245, 158, 11, 0.16)":"rgba(245, 158, 11, 0.14)"),Pe.addColorStop(1,"rgba(245, 158, 11, 0)"),t.fillStyle=Pe,t.fillRect(0,0,s,n);const Ue=t.createRadialGradient(s*.76,n*.44,0,s*.76,n*.44,Math.max(s,n)*.55);if(Ue.addColorStop(0,o?"rgba(45, 212, 191, 0.15)":"rgba(13, 148, 136, 0.12)"),Ue.addColorStop(1,"rgba(45, 212, 191, 0)"),t.fillStyle=Ue,t.fillRect(0,0,s,n),I>.01){const K=re*s,de=E*n,Re=t.createRadialGradient(K,de,0,K,de,Math.max(s,n)*.34);Re.addColorStop(0,o?`rgba(251, 113, 133, ${(.18*I).toFixed(3)})`:`rgba(245, 158, 11, ${(.15*I).toFixed(3)})`),Re.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=Re,t.fillRect(0,0,s,n)}const he=44;t.strokeStyle=o?"rgba(148, 163, 184, 0.06)":"rgba(15, 23, 42, 0.05)",t.lineWidth=1,t.beginPath();for(let K=s%he*.5;K<s;K+=he)t.moveTo(K,0),t.lineTo(K,n);for(let K=n%he*.5;K<n;K+=he)t.moveTo(0,K),t.lineTo(s,K);t.stroke();const Ke=We(Math.floor(s/11),40,96),Qe=s/Ke,je=Math.max(2,Math.min(4.2,Qe*.42)),Xe=n*.5,et=Math.min(n*.34,150),pt=o?[245,158,11]:[217,119,6],Q=o?[251,113,133]:[244,63,94],oe=o?[45,212,191]:[13,148,136];t.strokeStyle=o?"rgba(148, 163, 184, 0.14)":"rgba(15, 23, 42, 0.1)",t.beginPath(),t.moveTo(0,Xe),t.lineTo(s,Xe),t.stroke();for(let K=0;K<Ke;K++){const de=(K+.5)/Ke,Re=Math.abs(de-.5)*2,wt=y?1:mn(We((Ae-Re*.55)/.45,0,1));if(wt<=.005)continue;const ia=Math.sin(de*15+C*1.15),Vt=Math.cos(de*27-C*.85)*.55,oa=Math.sin(de*43+C*1.9)*.28,la=.36+.64*Math.pow(Math.sin(de*Math.PI),.75);let mt=(.18+Math.abs(ia+Vt+oa)*.38)*la,kt=0;if(I>.01){const le=de-re,Oe=1-We(Math.abs(E-.5)*1.2,0,.65);kt=Math.exp(-(le*le)/.0085)*I*Oe,mt+=kt*.78}let _t=0;if(Z<1.3){const le=Z*.85,Oe=Math.abs(Math.abs(de-B)-le);Oe<.12&&(_t=Math.cos(Oe/.12*Math.PI*.5)*Math.max(0,1-Z/1.3),mt+=_t*.55)}const Tt=Math.max(2,Math.min(et,mt*et)*wt),St=de<.5?fn(pt,Q,de*2):fn(Q,oe,(de-.5)*2),$t=We((o?.24:.22)+kt*.42+_t*.35+(1-Re)*.08,.1,.85);t.fillStyle=`rgba(${St[0]}, ${St[1]}, ${St[2]}, ${$t.toFixed(3)})`;const zt=de*s-je*.5,Ht=Xe-Tt,De=je*.5;t.beginPath(),typeof t.roundRect=="function"?t.roundRect(zt,Ht,je,Tt*2,De):t.rect(zt,Ht,je,Tt*2),t.fill()}t.restore()},z=G=>{d||(m&&document.visibilityState==="visible"&&R(G),y||(u=requestAnimationFrame(z)))},A=G=>{const b=a.getBoundingClientRect();b.width<=0||b.height<=0||(Y=We((G.clientX-b.left)/b.width,0,1),j=We((G.clientY-b.top)/b.height,0,1),P=1)},w=()=>{P=0},T=G=>{const b=a.getBoundingClientRect();b.width<=0||(B=We((G.clientX-b.left)/b.width,0,1),Z=0)},J=()=>{o=yt()==="dark",y&&R(performance.now())},O=()=>{y=(f==null?void 0:f.matches)??!1,cancelAnimationFrame(u),y?R(performance.now()):(q=performance.now(),u=requestAnimationFrame(z))},L=()=>{document.visibilityState==="visible"&&!y&&(q=performance.now())},F=new ResizeObserver(()=>{v(),y&&R(performance.now())});F.observe(a);const ie=new IntersectionObserver(G=>{m=G.some(b=>b.isIntersecting)});return ie.observe(a),a.addEventListener("pointermove",A,{passive:!0}),a.addEventListener("pointerleave",w,{passive:!0}),a.addEventListener("pointerdown",T,{passive:!0}),window.addEventListener(aa,J),document.addEventListener("visibilitychange",L),f==null||f.addEventListener("change",O),v(),y?R(performance.now()):u=requestAnimationFrame(z),()=>{d=!0,cancelAnimationFrame(u),F.disconnect(),ie.disconnect(),a.removeEventListener("pointermove",A),a.removeEventListener("pointerleave",w),a.removeEventListener("pointerdown",T),window.removeEventListener(aa,J),document.removeEventListener("visibilitychange",L),f==null||f.removeEventListener("change",O),e.remove()}}const An="zvukkadr_timeline_edits_v1";function ns(){try{const a=localStorage.getItem(An);if(!a)return{};const e=JSON.parse(a);return!e||typeof e!="object"?{}:e}catch{return{}}}function hn(a){try{localStorage.setItem(An,JSON.stringify(a))}catch{}}const Jt={id:"empty",title:"Новый проект",genre:"Поп",mood:"Драйв",voice:"Женский",bpm:120,key:"Am",duration:120,cover:"/kwork-demos/zvukkadr-v2/img/cover1.jpg",hasVideo:!1,format:"16:9",fav:!1,seed:1,scenes:[{label:"Сцена 1",weight:100}],lyrics:[],waveform:En(1,108)},si=[],ni={birthday:{prompt:"Тёплый и энергичный хит-поздравление на день рождения подруги Анны: искренние пожелания, звонкий припев для танцев, праздничный видеоряд с золотым конфетти и огнями.",genre:"Поп",mood:"Праздник",voice:"Женский",format:"16:9"},cyber:{prompt:"Ночная поездка по проспекту в стиле ретро-синтвейв 80-х: пульсирующий аналоговый бас, дуэтный вокал с эхом, неоновые отражения дождя на лобовом стекле.",genre:"Синтвейв",mood:"Ночной",voice:"Дуэт",format:"16:9"}},La={Поп:`Зажигаем огни на закате дня,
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
Где мечты и мелодии вечными стали.`};function rs(a,e){var q;const t=a.params.genre??"Поп",s=a.params.mood??"Драйв",n=a.params.voice??"Женский",r=a.params.format??"16:9",o=xs[t]??Oa,m=(((q=a.resultText)==null?void 0:q.trim())||a.prompt.trim()).split(/\n+/).map(C=>C.trim()).filter(C=>C.length>0),u=m.length>0?m.slice(0,8):[(La[t]??La.Поп??"").split(`
`)[0]??a.title],f=140+e*11%34,y=Math.max(8,Math.floor(f/Math.max(1,u.length))),g=100+e*17;return{id:`order-${a.id}`,title:a.title||"Новый проект",genre:t,mood:s,voice:n,bpm:o.bpm,key:o.key,duration:f,cover:o.cover,hasVideo:a.mode==="clip",format:r,fav:!0,seed:g,scenes:[{label:`Интро · ${s}`,weight:22},{label:`Куплет · ${t}`,weight:28},{label:`Припев · ${r}`,weight:32},{label:"Финал · Мастер",weight:18}],lyrics:u.map((C,Y)=>({time:Y*y,text:C})),waveform:En(g,108)}}function ri(a,e){var Ds,Vs;const t=new Map,s=i=>i.map(l=>({...l})),n=i=>i.map(l=>({...l})),r=i=>{t.has(i.id)||t.set(i.id,{scenes:s(i.scenes),lyrics:n(i.lyrics)});const l=ns()[i.id];if(l&&(Array.isArray(l.scenes)&&l.scenes.length>0&&(i.scenes=l.scenes.filter(c=>c&&typeof c.label=="string"&&typeof c.weight=="number").map(c=>({label:c.label,weight:Math.max(1,c.weight)}))),Array.isArray(l.lyrics)&&l.lyrics.length>0&&(i.lyrics=l.lyrics.filter(c=>c&&typeof c.text=="string"&&typeof c.time=="number").map(c=>({time:Math.max(0,c.time),text:c.text}))),typeof l.trimStart=="number"&&typeof l.trimEnd=="number")){const c=Math.max(0,Math.min(i.duration-2,l.trimStart)),h=Math.max(c+2,Math.min(i.duration,l.trimEnd));i.trimStart=c,i.trimEnd=h}},o=si.map(i=>{const l={...i,scenes:s(i.scenes),lyrics:n(i.lyrics)};return r(l),l});let d=((Ds=o[0])==null?void 0:Ds.id)??"",m="all",u="",f="cover",y=!1,g=0,q=!0,C=.78,Y=!1,j=!0,re=!0,E=!0,P=!1,I=null,B=!1,Z=!1,v=null,R=0,z="song";const A={genre:"Поп",mood:"Драйв",voice:"Женский",format:"16:9"},w=()=>o.find(i=>i.id===d)??o[0]??Jt,T=i=>{const l=Math.max(0,Math.min(i.duration-2,i.trimStart??0)),c=Math.max(l+2,Math.min(i.duration,i.trimEnd??i.duration));return{start:l,end:c}},J=i=>{const l=i.scenes.reduce((h,_)=>h+Math.max(1,_.weight),0)||1;let c=0;return i.scenes.map((h,_)=>{const H=Math.max(1,h.weight),X=H/l,ce=c,te=_===i.scenes.length-1?i.duration:c+X*i.duration;return c=te,{start:ce,end:te,weight:H}})},O=()=>{const i=w(),l=T(i),c=ns();c[i.id]={scenes:s(i.scenes),lyrics:n(i.lyrics),trimStart:l.start,trimEnd:l.end},hn(c)},L=()=>{if(o.length===0)return{prev:Jt,next:Jt};const i=Math.max(0,o.findIndex(_=>_.id===d)),l=o.length,c=o[(i-1+l)%l]??o[0]??Jt,h=o[(i+1)%l]??o[0]??Jt;return{prev:c,next:h}},F=new ei({getActiveTrack:w,isPlaying:()=>y,getCurrentTime:()=>g,getVolume:()=>C,isMuted:()=>Y,isAudioLaneEnabled:()=>re,getTrimRange:()=>T(w())}),ie=Te(U.publicConfig.operatorTelegramUrl),G=Te(U.publicConfig.operatorMaxUrl);a.innerHTML=`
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
          <span>Движок: <strong>${p(U.publicConfig.brandName)}</strong></span>
          <span>48 кГц / WAV</span>
        </div>
      </aside>

      <!-- ZONE 2: CENTER STAGE + WAVEFORM + TIMELINE -->
      <section id="studioCenterPanel" class="panel center-panel ${o.length===0?"is-empty":""}" aria-label="Сцена и монтажная лента">
        <div id="studioEmptyStage" class="studio-empty-stage">
          <div class="studio-empty-badge">СТУДИЯ ${p(U.publicConfig.brandName)}</div>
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
            ${ie?`<a id="studioOperatorLink" href="${p(ie)}" target="_blank" rel="noopener noreferrer" class="operator-help-link">Telegram</a>`:""}
            ${G?`<a id="studioOperatorMaxLink" href="${p(G)}" target="_blank" rel="noopener noreferrer" class="operator-help-link operator-help-link-secondary">MAX</a>`:""}
            ${!ie&&!G?'<span class="operator-help-link">Оператор</span>':""}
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
  `;const b=i=>a.querySelector(i),Ae=b("#workspace"),Ie=b("#studioCenterPanel"),Pe=b("#studioEmptyStage"),Ue=Pe?ai(Pe):null,he=b("#trackList"),Ke=b("#trackCountBadge"),Qe=b("#activeTrackTitle"),je=b("#metaGenre"),Xe=b("#metaBpm"),et=b("#metaKey"),pt=b("#metaVoice"),Q=b("#viewCover"),oe=b("#viewVideo"),K=b("#viewLyrics"),de=b("#heroDisc"),Re=b("#heroCoverImg"),wt=b("#heroPlayOverlay"),ia=b("#heroPlayIcon"),Vt=b("#prevCoverBtn"),oa=b("#prevCoverImg"),la=b("#prevCoverLabel"),mt=b("#nextCoverBtn"),kt=b("#nextCoverImg"),_t=b("#nextCoverLabel"),Tt=b("#captionCurrent"),St=b("#captionNext"),Zt=b("#haloCanvas"),$t=b("#videoStageCanvas"),zt=b("#videoSceneBadge"),Ht=b("#videoTimecodeBadge"),De=b("#lyricsStageBox"),le=b("#waveformWrap"),Oe=b("#waveformCanvas"),ft=b("#waveTooltip"),_s=b("#timeCurrent"),Ts=b("#timeDuration"),Ba=b("#playPauseBtn"),Ss=b("#playPauseIcon"),qa=b("#prevTrackBtn"),Ia=b("#nextTrackBtn"),Na=b("#seekBackBtn"),Fa=b("#seekFwdBtn"),ca=b("#loopBtn"),ht=b("#muteBtn"),da=b("#volumeSlider"),$s=b("#timelineTicks"),Se=b("#timelineGrid"),Ua=b("#timelineTrimZone"),Cs=b("#timelinePlayhead"),ja=b("#tlSplitBtn"),Da=b("#tlTrimInBtn"),Va=b("#tlTrimOutBtn"),Wt=b("#tlMoveLeftBtn"),Gt=b("#tlMoveRightBtn"),Kt=b("#tlDeleteClipBtn"),Za=b("#tlResetBtn"),Ms=b("#tlTrimBadge"),Ct=b("#timelineClipEditor"),za=b("#tlClipEditorLabel"),tt=b("#tlClipEditInput"),Ha=b("#tlClipApplyBtn"),Wa=b("#tlClipCloseBtn"),Ve=b("#videoLane"),Mt=b("#audioLane"),Et=b("#lyricsLane"),ua=b("#toggleVideoLane"),pa=b("#toggleAudioLane"),ma=b("#toggleLyricsLane"),be=b("#promptInput"),Ga=b("#autoLyricsBtn"),vt=b("#generateBtn"),At=b("#genProgress"),fa=b("#genStageLabel"),ha=b("#genPercent"),Lt=b("#genBarFill"),gt=b("#studioActiveOrderCard"),Es=b("#calculatorBoxMount"),As=new Map,Ka=i=>{const l=As.get(i);if(l)return l;const c=new Image;return c.src=i,As.set(i,c),c};["/kwork-demos/zvukkadr-v2/img/cover1.jpg","/kwork-demos/zvukkadr-v2/img/cover2.jpg","/kwork-demos/zvukkadr-v2/img/cover3.jpg"].forEach(Ka);const Pt=()=>{Es&&ti(Es,(be==null?void 0:be.value)??"",z,U.publicConfig.calculator)},Bn=()=>{const i=u.trim().toLowerCase();return o.filter(l=>m==="video"&&!l.hasVideo||m==="fav"&&!l.fav?!1:i?`${l.title} ${l.genre} ${l.mood} ${l.voice} ${l.lyrics.map(h=>h.text).join(" ")}`.toLowerCase().includes(i):!0)},qn=()=>{Ie==null||Ie.classList.toggle("is-empty",o.length===0)},Ye=()=>{var l;if(qn(),!he||!Ke)return;const i=Bn();if(Ke.textContent=String(i.length),o.length===0){U.user?he.innerHTML='<div class="library-empty">У вас пока нет созданных проектов. Опишите идею справа и нажмите «Создать».</div>':(he.innerHTML=`
          <div class="library-empty">
            <p style="margin: 0 0 12px;">Войдите в аккаунт, чтобы видеть ваши заказы и создавать проекты.</p>
            <button id="libLoginBtn" type="button" class="btn btn-gold">Войти</button>
          </div>
        `,(l=he.querySelector("#libLoginBtn"))==null||l.addEventListener("click",()=>{e.onOpenAuth("login")}));return}if(i.length===0){he.innerHTML='<div class="library-empty">По выбранному фильтру треки не найдены</div>';return}he.innerHTML=i.map(c=>{const h=c.id===d,_=h&&y?'<span class="eq-bars" aria-hidden="true"><span></span><span></span><span></span></span>':'<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="7 5 19 12 7 19 7 5" /></svg>';return`
          <div class="track-item ${h?"is-active":""}" data-track-id="${p(c.id)}" role="listitem" tabindex="0">
            <div class="track-thumb-wrap">
              <img class="track-thumb" src="${p(c.cover)}" alt="${p(c.title)}" />
              <span class="track-play-overlay">${_}</span>
            </div>
            <div class="track-info">
              <span class="track-name">${p(c.title)}</span>
              <span class="track-sub">${p(c.genre)} · ${c.bpm} BPM${c.hasVideo?" · Клип":""}</span>
            </div>
            <div class="track-right">
              <span class="track-dur">${ze(c.duration)}</span>
              <button type="button" class="fav-btn ${c.fav?"is-fav":""}" data-fav-id="${p(c.id)}" aria-label="Добавить в избранное" title="Избранное">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="${c.fav?"currentColor":"none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </button>
            </div>
          </div>
        `}).join("")},Xa=(i,l)=>{let c=0;for(let h=0;h<i.lyrics.length;h++){const _=i.lyrics[h];_&&l>=_.time&&(c=h)}return c},va=()=>{if(!De)return;const i=w(),l=Xa(i,g);De.innerHTML=i.lyrics.map((c,h)=>`
          <button type="button" class="lyric-row ${h===l?"is-active":""}" data-lyric-time="${c.time}">
            <span class="lyric-time">${ze(c.time)}</span>
            <span class="lyric-text">${p(c.text)}</span>
          </button>
        `).join("")},In=()=>{if(!Ct||!za||!tt)return;const i=w();if(!v){Ct.hidden=!0;return}if(v.lane==="video"){const l=i.scenes[v.index];if(!l){v=null,Ct.hidden=!0;return}Ct.hidden=!1,za.textContent=`Сцена #${v.index+1}`,tt.value=l.label}else{const l=i.lyrics[v.index];if(!l){v=null,Ct.hidden=!0;return}Ct.hidden=!1,za.textContent=`Титр #${v.index+1}`,tt.value=l.text}},Ze=()=>{const i=w(),l=T(i);if(Ms&&(Ms.textContent=`${ze(l.start)} — ${ze(l.end)}`),$s){const c=[0,.25,.5,.75,1];$s.innerHTML=c.map(h=>`<span>${ze(i.duration*h)}</span>`).join("")}if(Ve&&(Ve.innerHTML=i.scenes.map((c,h)=>`
            <div class="tl-clip tl-clip-video ${(v==null?void 0:v.lane)==="video"&&v.index===h?"is-selected":""}" data-lane="video" data-clip-index="${h}" style="flex: ${c.weight} 1 0;">
              <img src="${p(i.cover)}" alt="" />
              <span>${p(c.label)}</span>
            </div>
          `).join(""),Ve.classList.toggle("is-dimmed",!j)),Mt){const c=[{label:`Вокальная дорожка (${i.voice})`,weight:46},{label:`Аранжировка и бас · ${i.bpm} BPM`,weight:34},{label:"Мастеринг -14 LUFS",weight:20}];Mt.innerHTML=c.map(h=>`
            <div class="tl-clip tl-clip-audio" style="flex: ${h.weight} 1 0;">
              <span>${p(h.label)}</span>
            </div>
          `).join(""),Mt.classList.toggle("is-dimmed",!re)}if(Et){const c=i.lyrics.slice(0,6);Et.innerHTML=c.map((h,_)=>`
            <div class="tl-clip tl-clip-lyrics ${(v==null?void 0:v.lane)==="lyrics"&&v.index===_?"is-selected":""}" data-lane="lyrics" data-clip-index="${_}" style="flex: 1 1 0;">
              <span>${p(h.text)}</span>
            </div>
          `).join(""),Et.classList.toggle("is-dimmed",!E)}if(Wt&&Gt){const c=(v==null?void 0:v.lane)==="video";Wt.disabled=!c||((v==null?void 0:v.index)??0)<=0,Gt.disabled=!c||((v==null?void 0:v.index)??0)>=i.scenes.length-1}if(Kt){const c=(v==null?void 0:v.lane)==="video"?i.scenes.length>1:(v==null?void 0:v.lane)==="lyrics"?i.lyrics.length>1:!1;Kt.disabled=!c}In()},Ya=()=>{const i='<polygon points="7 5 19 12 7 19 7 5" />',l='<rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" />';Ss&&(Ss.innerHTML=y?l:i),ia&&(ia.innerHTML=y?l:i),de==null||de.classList.toggle("is-playing",y)},Me=()=>{const i=w(),l=i.duration>0?Math.min(1,Math.max(0,g/i.duration)):0;_s&&(_s.textContent=ze(g)),le==null||le.setAttribute("aria-valuenow",String(Math.round(l*100)));const c=Xa(i,g),h=i.lyrics[c],_=i.lyrics[c+1];if(Tt&&(Tt.textContent=E?h?h.text:i.title:"Титры скрыты на дорожке ТИТРЫ"),St&&(St.textContent=E&&_?_.text:`${i.genre} · ${i.bpm} BPM · ${i.voice}`),De==null||De.querySelectorAll(".lyric-row").forEach((te,ye)=>{te.classList.toggle("is-active",ye===c)}),Ve&&Se&&Cs){const te=Ve.getBoundingClientRect(),ye=Se.getBoundingClientRect();if(te.width>0&&ye.width>0){const ve=te.left-ye.left,ke=ve+l*te.width;if(Cs.style.left=`${ke}px`,Ua){const $e=T(i),Ce=i.duration>0?$e.start/i.duration:0,ue=i.duration>0?$e.end/i.duration:1,fe=ve+Ce*te.width,ae=Math.max(8,(ue-Ce)*te.width);Ua.style.left=`${fe}px`,Ua.style.width=`${ae}px`}}}let X=J(i).findIndex(te=>g>=te.start&&g<=te.end);X<0&&(X=Math.min(Math.max(0,i.scenes.length-1),Math.floor(l*i.scenes.length)));const ce=i.scenes[X];zt&&(zt.textContent=`СЦЕНА 0${X+1} · ${ce?ce.label.toUpperCase():"КЛИП"}`),Ht&&(Ht.textContent=`${lr(g)} · 24 FPS`)},Rt=()=>{if(!Oe)return;const i=Oe.getContext("2d");if(!i)return;const l=window.devicePixelRatio||1,c=Oe.width/l,h=Oe.height/l;if(c<=0||h<=0)return;i.save(),i.scale(l,l),i.clearRect(0,0,c,h);const _=w(),H=_.waveform,X=H.length,ce=_.duration>0?g/_.duration:0,te=F.getEnergy(),ye=10,ve=c-ye*2,ke=ve/X,$e=Math.max(2,ke*.62),Ce=h*.5,ue=h*.42;i.fillStyle="rgba(255, 255, 255, 0.05)",i.fillRect(ye,Ce-.5,ve,1);for(let ae=0;ae<X;ae++){const Ee=ae/X,Fe=ye+ae*ke,st=y&&Math.abs(Ee-ce)<.045?1+te*.35:1,qt=H[ae]??.3,Zs=Math.min(ue,qt*ue*st),Vn=Ee<=ce,Zn=I!==null&&Ee<=I;Vn?i.fillStyle="#F5C518":Zn?i.fillStyle="rgba(245, 197, 24, 0.42)":i.fillStyle="#323747";const zs=Ce-Zs,Hs=Math.max(3,Zs*2);i.beginPath(),typeof i.roundRect=="function"?i.roundRect(Fe,zs,$e,Hs,2):i.rect(Fe,zs,$e,Hs),i.fill()}const fe=ye+ce*ve;i.fillStyle="#FFF7D6",i.fillRect(fe-1,4,2,h-8),i.beginPath(),i.arc(fe,Ce,5,0,Math.PI*2),i.fillStyle="#F5C518",i.fill(),i.lineWidth=2,i.strokeStyle="#0D0E12",i.stroke(),i.restore()},Xt=()=>{if(!le||!Oe)return;const i=le.getBoundingClientRect();if(i.width<=0||i.height<=0)return;const l=window.devicePixelRatio||1;Oe.width=Math.round(i.width*l),Oe.height=Math.round(i.height*l),Rt()},Nn=i=>{if(!Zt)return;const l=Zt.getContext("2d");if(!l)return;const c=Zt.width,h=Zt.height,_=c/2,H=h/2;l.clearRect(0,0,c,h);const X=48,ce=104,te=F.getSpectrum(),ye=i*.002;for(let ve=0;ve<X;ve++){const ke=ve/X*Math.PI*2-Math.PI/2;let $e=.08+Math.sin(ye+ve*.45)*.04;te&&y&&($e=.1+(te[ve%32]??0)/255*.78);const Ce=6+$e*20,ue=_+Math.cos(ke)*ce,fe=H+Math.sin(ke)*ce,ae=_+Math.cos(ke)*(ce+Ce),Ee=H+Math.sin(ke)*(ce+Ce);l.strokeStyle=y?`rgba(245, 197, 24, ${.28+$e*.68})`:"rgba(245, 197, 24, 0.18)",l.lineWidth=2.4,l.lineCap="round",l.beginPath(),l.moveTo(ue,fe),l.lineTo(ae,Ee),l.stroke()}},Ls=i=>{var Ce;if(!$t)return;const l=$t.getContext("2d");if(!l)return;const c=$t.width,h=$t.height,_=w(),H=Ka(_.cover),X=F.getEnergy(),ce=F.getSpectrum(),te=i*.001;if(l.clearRect(0,0,c,h),l.fillStyle="#08090C",l.fillRect(0,0,c,h),H.complete&&H.naturalWidth>0){const ue=j?1.08+Math.sin(te*.45)*.05+X*.06:1.02,fe=j?Math.cos(te*.35)*24:0,ae=j?Math.sin(te*.28)*16:0,Ee=H.naturalWidth/H.naturalHeight,Fe=c/h;let st=c*ue,qt=h*ue;Ee>Fe?st=qt*Ee:qt=st/Ee,l.save(),l.drawImage(H,(c-st)/2+fe,(h-qt)/2+ae,st,qt),l.restore()}const ye=l.createRadialGradient(c*.5,h*.45,c*.15,c*.5,h*.5,c*.68);if(ye.addColorStop(0,"rgba(13, 14, 18, 0.14)"),ye.addColorStop(1,"rgba(13, 14, 18, 0.82)"),l.fillStyle=ye,l.fillRect(0,0,c,h),j){const ue=xs[_.genre]??Oa,fe=l.createRadialGradient(c*(.3+Math.sin(te*.6)*.22),h*.35,10,c*.5,h*.5,c*.52);fe.addColorStop(0,`rgba(245, 197, 24, ${.14+X*.32})`),fe.addColorStop(1,"rgba(245, 197, 24, 0)"),l.fillStyle=fe,l.fillRect(0,0,c,h);for(let ae=0;ae<16;ae++){const Ee=(ae*89+te*(16+ae%5*6))%(c+40)-20,Fe=h-(ae*53+te*(22+ae%4*8))%(h+40),st=2+ae%4*1.4+X*3;l.beginPath(),l.arc(Ee,Fe,st,0,Math.PI*2),l.fillStyle=ae%3===0?ue.accent:"rgba(245, 197, 24, 0.42)",l.globalAlpha=.28+ae%3*.12,l.fill()}l.globalAlpha=1}const ve=42,$e=(c-80)/ve;for(let ue=0;ue<ve;ue++){let fe=.14+Math.abs(Math.sin(te*2.5+ue*.35))*.12;ce&&y&&(fe=.12+(ce[ue%32]??0)/255*.85);const ae=6+fe*44;l.fillStyle="rgba(245, 197, 24, 0.72)",l.fillRect(40+ue*$e,h-22-ae,Math.max(4,$e*.58),ae)}if(E){const ue=Xa(_,g),fe=((Ce=_.lyrics[ue])==null?void 0:Ce.text)??_.title;l.save(),l.font='700 28px "Space Grotesk", "Inter", sans-serif',l.textAlign="center",l.textBaseline="middle";const ae=Math.min(c-80,l.measureText(fe).width+44),Ee=(c-ae)/2,Fe=h-134;l.fillStyle="rgba(13, 14, 18, 0.76)",l.beginPath(),typeof l.roundRect=="function"?l.roundRect(Ee,Fe,ae,54,12):l.rect(Ee,Fe,ae,54),l.fill(),l.strokeStyle="rgba(245, 197, 24, 0.45)",l.lineWidth=1.5,l.stroke(),l.fillStyle="#F4F5F7",l.fillText(fe,c/2,Fe+28,c-110),l.restore()}},ga=()=>{const i=w(),{prev:l,next:c}=L();Qe&&(Qe.textContent=i.title),je&&(je.textContent=i.genre),Xe&&(Xe.textContent=`${i.bpm} BPM`),et&&(et.textContent=i.key),pt&&(pt.textContent=i.voice),Ts&&(Ts.textContent=ze(i.duration)),Re&&(Re.src=i.cover,Re.alt=`Обложка трека ${i.title}`),oa&&(oa.src=l.cover),la&&(la.textContent=l.title),kt&&(kt.src=c.cover),_t&&(_t.textContent=c.title),Ka(i.cover),va(),Ze(),Me(),Rt()},Ps=()=>{y=!1,F.stop(),Ya(),Ye()},Ja=()=>{if(o.length===0)return;const i=w(),l=T(i);(g<l.start||g>=l.end-.15)&&(g=l.start),y=!0,F.start(i),Ya(),Ye()},ba=()=>{o.length!==0&&(y?Ps():Ja())},bt=(i,l)=>{if(!o.some(h=>h.id===i))return;d=i,v=null;const c=w();g=T(c).start,ga(),Ye(),(l||y)&&Ja()},Ne=i=>{const l=w();g=Math.min(l.duration,Math.max(0,i)),y&&(F.stepIndex=Math.floor(g*(l.bpm/60)*4)%32),Me(),Rt()},ya=i=>{f=i,a.querySelectorAll("[data-stage-mode]").forEach(l=>{const c=l.dataset.stageMode===i;l.classList.toggle("is-active",c),l.setAttribute("aria-selected",String(c))}),Q==null||Q.classList.toggle("is-visible",i==="cover"),oe==null||oe.classList.toggle("is-visible",i==="video"),K==null||K.classList.toggle("is-visible",i==="lyrics"),i==="video"&&Ls(performance.now())},xa=i=>{Ae==null||Ae.setAttribute("data-mobile-tab",i),a.querySelectorAll("[data-mobile-switch]").forEach(l=>{l.classList.toggle("is-active",l.dataset.mobileSwitch===i)}),i==="stage"&&requestAnimationFrame(()=>{Xt(),Me()})},at=(i,l)=>{i==="format"?A.format=l==="9:16"?"9:16":"16:9":A[i]=l;const c={genre:"#genreChips [data-genre]",mood:"#moodChips [data-mood]",voice:"#voiceToggle [data-voice]",format:"#videoFormatToggle [data-format]"},h={genre:"genre",mood:"mood",voice:"voice",format:"format"};a.querySelectorAll(c[i]).forEach(_=>{_.classList.toggle("is-selected",_.dataset[h[i]]===l)})},Fn=i=>{z=i,a.querySelectorAll("[data-gen-mode]").forEach(l=>{const c=l.dataset.genMode===i;l.classList.toggle("is-selected",c),l.setAttribute("aria-selected",String(c))}),Pt()};let Ot=null,wa=null,Yt=!1;const Bt=()=>{Ot!==null&&(clearTimeout(Ot),Ot=null)},Qa=i=>{var ke,$e,Ce;if(!gt||Yt)return;const l=i;gt.hidden=!1;const c=wn(l.resultUrl),h=typeof l.progressPct=="number"?Math.max(0,Math.min(100,Math.round(l.progressPct))):0,_=l.providerName==="manual";if(l.status==="pending"||l.status==="processing"){const ue=l.status==="pending"?"В очереди":`Генерация ${h}%`,fe=l.status==="pending"?12:Math.max(8,h);gt.innerHTML=`
        <div class="studio-order-head">
          <strong class="studio-order-title">${p(l.title)}</strong>
          <span class="status-badge status-${p(l.status)}">${p(ue)}</span>
        </div>
        <div class="gen-bar-track">
          <div class="gen-bar-fill" style="width: ${fe}%;"></div>
        </div>
        ${_?`<p class="studio-order-note">Заказ передан оператору. Готовый результат появится здесь и в Личном кабинете.</p>
               <div class="studio-order-actions">
                 <a href="/account" data-link class="btn btn-subtle studio-order-btn">Открыть в Личном кабинете</a>
               </div>`:""}
      `;return}if(l.status==="failed"){const ue=((ke=l.errorMessage)==null?void 0:ke.trim())||"Не удалось выполнить генерацию";gt.innerHTML=`
        <div class="studio-order-head">
          <strong class="studio-order-title">${p(l.title)}</strong>
          <span class="status-badge status-failed">Ошибка</span>
        </div>
        <div class="studio-order-error">${p(ue)}</div>
        <p class="studio-order-note">Средства автоматически возвращены на баланс</p>
      `;return}const H=!!(c&&(l.mediaType==="audio"||/\.(mp3|wav)$/i.test(c)||l.mode==="song"&&l.mediaType!=="video")),X=!!(c&&!H&&(l.mediaType==="video"||/\.mp4$/i.test(c)||l.mode==="clip")),ce=c?c.startsWith("/api/media/")&&!c.includes("?download=1")?`${c}?download=1`:c:null,te=H&&c&&ce?`
          <audio controls preload="metadata" src="${p(c)}" class="studio-order-media"></audio>
          <div class="studio-order-actions">
            <a href="${p(ce)}" download class="btn btn-subtle studio-order-btn">Скачать</a>
          </div>
        `:X&&c&&ce?`
            <video controls playsinline preload="metadata" src="${p(c)}" class="studio-order-media"></video>
            <div class="studio-order-actions">
              <a href="${p(ce)}" download class="btn btn-subtle studio-order-btn">Скачать</a>
            </div>
          `:"",ye=l.resultText?`
        <div class="studio-order-text-preview">${p(l.resultText)}</div>
        <div class="studio-order-actions">
          <button type="button" class="btn btn-subtle studio-order-btn" data-studio-copy-order>Скопировать текст</button>
          <button type="button" class="btn btn-subtle studio-order-btn" data-studio-download-txt>Скачать .txt</button>
        </div>
      `:"";gt.innerHTML=`
      <div class="studio-order-head">
        <strong class="studio-order-title">${p(l.title)}</strong>
        <span class="status-badge status-ready">Готово</span>
      </div>
      ${te}
      ${ye}
    `;const ve=l.resultText??"";ve&&(($e=gt.querySelector("[data-studio-copy-order]"))==null||$e.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(ve),N("Текст скопирован")}catch{N("Не удалось скопировать текст")}}),(Ce=gt.querySelector("[data-studio-download-txt]"))==null||Ce.addEventListener("click",()=>{const ue=new Blob([ve],{type:"text/plain;charset=utf-8"}),fe=URL.createObjectURL(ue),ae=document.createElement("a");ae.href=fe,ae.download=`${(l.title||"zvukkadr").replace(/[\\/:*?"<>|]+/g,"_")}.txt`,document.body.appendChild(ae),ae.click(),ae.remove(),URL.revokeObjectURL(fe)}))},Un=i=>{if(i.status!=="ready")return;const l=`order-${i.id}`,c=o.findIndex(_=>_.id===l),h=rs(i,c>=0?c+1:o.length+1);r(h),c>=0?o[c]=h:o.unshift(h),d=h.id,Ye(),ga(),Xt()},Rs=i=>{Bt(),wa=i;const l=async()=>{if(!(Yt||wa!==i))try{const{order:c}=await pe.getOrderById(i);if(Yt||wa!==i)return;Qa(c);const h=c;if(c.status==="ready"){Bt(),Un(c),N(`Заказ «${c.title}» готов!`);return}if(c.status==="failed"){Bt(),Ys();return}h.providerName!=="manual"&&(Ot=setTimeout(()=>{l()},3e3))}catch(c){if(Yt||wa!==i)return;if(c instanceof _e&&(c.status===401||c.status===404)){Bt();return}Ot=setTimeout(()=>{l()},3e3)}};Ot=setTimeout(()=>{l()},3e3)},jn=async()=>{var c;if(P)return;if(!U.user){e.onOpenAuth("login");return}const i=(be==null?void 0:be.value.trim())??"",l=Gr.safeParse({mode:z,prompt:i,params:{genre:A.genre,mood:A.mood,voice:A.voice,format:A.format}});if(!l.success){N(((c=l.error.issues[0])==null?void 0:c.message)??"Введите текст или описание идеи"),be==null||be.focus();return}P=!0,Bt(),vt&&(vt.disabled=!0),At==null||At.classList.add("is-active"),fa&&(fa.textContent="Отправка заказа в студию..."),ha&&(ha.textContent="40%"),Lt&&(Lt.style.width="40%");try{const h=await pe.createOrder(l.data);if(fa&&(fa.textContent="Готово! Добавляем в студию..."),ha&&(ha.textContent="100%"),Lt&&(Lt.style.width="100%"),Ta(h.user),h.order.status==="ready"){const H=rs(h.order,o.length+1);r(H),o.unshift(H),m="all",a.querySelectorAll("[data-lib-filter]").forEach(X=>{const ce=X.dataset.libFilter==="all";X.classList.toggle("is-active",ce),X.setAttribute("aria-selected",String(ce))}),bt(H.id,!1),h.order.mode==="poem"?ya("lyrics"):h.order.mode==="clip"?ya("video"):ya("cover"),xa("stage")}Qa(h.order);const _=h.order;(h.order.status==="pending"||h.order.status==="processing")&&_.providerName!=="manual"?Rs(h.order.id):h.order.status==="failed"&&Ys(),N(h.order.status==="ready"?`Заказ «${h.order.title}» готов!`:`Заказ «${h.order.title}» передан в работу`)}catch(h){h instanceof _e?h.status===401?e.onOpenAuth("login"):h.status===402&&h.insufficientBalance?e.onOpenTopup(h.insufficientBalance):N(h.message):N("Не удалось создать заказ. Попробуйте снова.")}finally{P=!1,vt&&(vt.disabled=!1),At==null||At.classList.remove("is-active"),Lt&&(Lt.style.width="0%")}};U.user&&pe.getOrders().then(i=>{var h;const l=i.orders.filter(_=>_.status==="ready");if(l.length>0){const _=new Set(o.map(X=>X.id)),H=l.map((X,ce)=>{const te=rs(X,ce+10);return r(te),te}).filter(X=>!_.has(X.id));H.length>0&&(o.unshift(...H),(!d||!o.some(X=>X.id===d))&&(d=((h=o[0])==null?void 0:h.id)??""),ga(),Ye(),Xt())}const c=i.orders.find(_=>_.status==="pending"||_.status==="processing");c&&(Qa(c),c.providerName!=="manual"&&Rs(c.id))}).catch(()=>{}),he==null||he.addEventListener("click",i=>{const l=i.target,c=l.closest("[data-fav-id]");if(c){i.stopPropagation();const _=c.dataset.favId,H=o.find(X=>X.id===_);H&&(H.fav=!H.fav,Ye(),N(H.fav?`«${H.title}» добавлен в избранное`:`«${H.title}» убран из избранного`));return}const h=l.closest("[data-track-id]");if(h&&h.dataset.trackId){const _=h.dataset.trackId;_===d?ba():bt(_,!0),xa("stage")}}),he==null||he.addEventListener("keydown",i=>{if(i.key==="Enter"||i.key===" "){const c=i.target.closest("[data-track-id]");c&&c.dataset.trackId&&(i.preventDefault(),bt(c.dataset.trackId,!0))}}),a.querySelectorAll("[data-lib-filter]").forEach(i=>{i.addEventListener("click",()=>{const l=i.dataset.libFilter;(l==="all"||l==="video"||l==="fav")&&(m=l),a.querySelectorAll("[data-lib-filter]").forEach(c=>{const h=c===i;c.classList.toggle("is-active",h),c.setAttribute("aria-selected",String(h))}),Ye()})}),a.querySelectorAll("[data-stage-mode]").forEach(i=>{i.addEventListener("click",()=>{const l=i.dataset.stageMode;(l==="cover"||l==="video"||l==="lyrics")&&ya(l)})}),Vt==null||Vt.addEventListener("click",()=>{const{prev:i}=L();bt(i.id,y)}),mt==null||mt.addEventListener("click",()=>{const{next:i}=L();bt(i.id,y)}),wt==null||wt.addEventListener("click",ba),De==null||De.addEventListener("click",i=>{const c=i.target.closest("[data-lyric-time]");c&&(Ne(Number(c.dataset.lyricTime)),y||Ja())}),Ba==null||Ba.addEventListener("click",ba),qa==null||qa.addEventListener("click",()=>{const{prev:i}=L();bt(i.id,y)}),Ia==null||Ia.addEventListener("click",()=>{const{next:i}=L();bt(i.id,y)}),Na==null||Na.addEventListener("click",()=>Ne(g-10)),Fa==null||Fa.addEventListener("click",()=>Ne(g+10)),ca==null||ca.addEventListener("click",()=>{q=!q,ca.classList.toggle("is-active",q),N(q?"Повтор трека включён":"Повтор трека выключен")}),ht==null||ht.addEventListener("click",()=>{Y=!Y,ht.classList.toggle("is-active",Y),F.applyVolume()}),da==null||da.addEventListener("input",()=>{C=Number(da.value)/100,C>0&&Y&&(Y=!1,ht==null||ht.classList.remove("is-active")),F.applyVolume()});const Os=i=>{if(!le)return 0;const l=le.getBoundingClientRect();return l.width<=0?0:Math.min(1,Math.max(0,(i-l.left)/l.width))};le==null||le.addEventListener("pointerdown",i=>{B=!0,le.setPointerCapture(i.pointerId);const l=Os(i.clientX);Ne(l*w().duration)}),le==null||le.addEventListener("pointermove",i=>{const l=Os(i.clientX);I=l;const c=le.getBoundingClientRect(),h=Math.min(c.width-28,Math.max(28,l*c.width));ft&&(ft.style.left=`${h}px`,ft.textContent=ze(l*w().duration),ft.classList.add("is-visible")),B?Ne(l*w().duration):Rt()}),le==null||le.addEventListener("pointerup",()=>{B=!1}),le==null||le.addEventListener("pointerleave",()=>{B=!1,I=null,ft==null||ft.classList.remove("is-visible"),Rt()}),le==null||le.addEventListener("keydown",i=>{i.key==="ArrowLeft"?(i.preventDefault(),Ne(g-5)):i.key==="ArrowRight"?(i.preventDefault(),Ne(g+5)):i.key===" "&&(i.preventDefault(),ba())});const Bs=i=>{if(!Ve)return 0;const l=Ve.getBoundingClientRect();return l.width<=0?0:Math.min(1,Math.max(0,(i-l.left)/l.width))};let qs=0,es=!1;Se==null||Se.addEventListener("pointerdown",i=>{const l=i.target;if(l.closest(".lane-toggle")||l.closest(".lane-meta"))return;Z=!0,qs=i.clientX,es=!1,Se.setPointerCapture(i.pointerId);const c=Bs(i.clientX);Ne(c*w().duration)}),Se==null||Se.addEventListener("pointermove",i=>{if(!Z)return;Math.abs(i.clientX-qs)>3&&(es=!0);const l=Bs(i.clientX);Ne(l*w().duration)});const Dn=i=>{if(Z&&(Z=!1,!es)){const c=i.target.closest(".tl-clip[data-lane][data-clip-index]");if(c){const h=c.dataset.lane,_=Number(c.dataset.clipIndex);(h==="video"||h==="lyrics")&&Number.isInteger(_)&&_>=0&&(v={lane:h,index:_},Ze(),Me())}}};Se==null||Se.addEventListener("pointerup",Dn),Se==null||Se.addEventListener("pointercancel",()=>{Z=!1}),ja==null||ja.addEventListener("click",()=>{const i=w(),l=J(i);let c=(v==null?void 0:v.lane)==="video"?v.index:l.findIndex(ke=>g>=ke.start&&g<=ke.end);(c<0||c>=i.scenes.length)&&(c=0);const h=i.scenes[c],_=l[c];if(!h||!_)return;const H=Math.max(1,_.end-_.start);let X=.5;g>_.start+1&&g<_.end-1&&(X=Math.min(.85,Math.max(.15,(g-_.start)/H)));const ce=Math.max(2,h.weight),te=Math.max(1,Math.round(ce*X)),ye=Math.max(1,ce-te),ve=h.label.replace(/\s*\(\d+\)$/,"");i.scenes.splice(c,1,{label:`${ve} (1)`,weight:te},{label:`${ve} (2)`,weight:ye}),v={lane:"video",index:c+1},O(),Ze(),Me(),N("Сцена разрезана на два фрагмента")}),Da==null||Da.addEventListener("click",()=>{const i=w(),l=T(i),c=Math.max(0,Math.min(l.end-2,Math.round(g*10)/10));i.trimStart=c,i.trimEnd=l.end,g<c&&Ne(c),O(),Ze(),Me(),N(`Начало диапазона (In): ${ze(c)}`)}),Va==null||Va.addEventListener("click",()=>{const i=w(),l=T(i),c=Math.min(i.duration,Math.max(l.start+2,Math.round(g*10)/10));i.trimStart=l.start,i.trimEnd=c,g>c&&Ne(c),O(),Ze(),Me(),N(`Конец диапазона (Out): ${ze(c)}`)});const Is=i=>{if(!v||v.lane!=="video")return;const l=w(),c=v.index,h=c+i;if(h<0||h>=l.scenes.length)return;const _=l.scenes[c],H=l.scenes[h];!_||!H||(l.scenes[c]=H,l.scenes[h]=_,v={lane:"video",index:h},O(),Ze(),Me())};Wt==null||Wt.addEventListener("click",()=>Is(-1)),Gt==null||Gt.addEventListener("click",()=>Is(1)),Kt==null||Kt.addEventListener("click",()=>{if(!v)return;const i=w();if(v.lane==="video"){if(i.scenes.length<=1){N("Нельзя удалить последнюю сцену");return}i.scenes.splice(v.index,1)}else{if(i.lyrics.length<=1){N("Нельзя удалить последний титр");return}i.lyrics.splice(v.index,1),va()}v=null,O(),Ze(),Me(),N("Сегмент удалён")}),Za==null||Za.addEventListener("click",()=>{const i=w(),l=t.get(i.id);l&&(i.scenes=s(l.scenes),i.lyrics=n(l.lyrics)),i.trimStart=0,i.trimEnd=i.duration,v=null;const c=ns();delete c[i.id],hn(c),va(),Ze(),Me(),N("Монтаж трека сброшен к исходному")});const Ns=()=>{if(!v||!tt)return;const i=tt.value.trim();if(!i){N("Введите текст");return}const l=w();if(v.lane==="video"){const c=l.scenes[v.index];c&&(c.label=i)}else{const c=l.lyrics[v.index];c&&(c.text=i),va()}O(),Ze(),Me(),N("Изменения применены")};Ha==null||Ha.addEventListener("click",Ns),tt==null||tt.addEventListener("keydown",i=>{i.key==="Enter"&&(i.preventDefault(),Ns())}),Wa==null||Wa.addEventListener("click",()=>{v=null,Ze()}),ua==null||ua.addEventListener("click",()=>{j=!j,ua.classList.toggle("is-muted",!j),Ve==null||Ve.classList.toggle("is-dimmed",!j),N(j?"Визуальные эффекты клипа включены":"Визуальные эффекты клипа скрыты")}),pa==null||pa.addEventListener("click",()=>{re=!re,pa.classList.toggle("is-muted",!re),Mt==null||Mt.classList.toggle("is-dimmed",!re),F.applyVolume(),N(re?"Аудиодорожка включена":"Аудиодорожка отключена (Mute)")}),ma==null||ma.addEventListener("click",()=>{E=!E,ma.classList.toggle("is-muted",!E),Et==null||Et.classList.toggle("is-dimmed",!E),Me(),N(E?"Субтитры на клипе включены":"Субтитры на клипе скрыты")}),a.querySelectorAll("[data-gen-mode]").forEach(i=>{i.addEventListener("click",()=>{const l=i.dataset.genMode;(l==="poem"||l==="song"||l==="clip")&&Fn(l)})}),a.querySelectorAll("[data-preset]").forEach(i=>{i.addEventListener("click",()=>{const l=i.dataset.preset,c=l?ni[l]:void 0;c&&(be&&(be.value=c.prompt),at("genre",c.genre),at("mood",c.mood),at("voice",c.voice),at("format",c.format),Pt(),N(`Шаблон «${c.genre} · ${c.voice}» загружен в редактор`))})}),Ga==null||Ga.addEventListener("click",()=>{be&&(be.value=La[A.genre]??La.Поп??"",Pt(),N(`Сгенерирован черновик текста в жанре «${A.genre}»`))}),be==null||be.addEventListener("input",()=>{Pt()}),a.querySelectorAll("#genreChips [data-genre]").forEach(i=>{i.addEventListener("click",()=>{i.dataset.genre&&at("genre",i.dataset.genre)})}),a.querySelectorAll("#moodChips [data-mood]").forEach(i=>{i.addEventListener("click",()=>{i.dataset.mood&&at("mood",i.dataset.mood)})}),a.querySelectorAll("#voiceToggle [data-voice]").forEach(i=>{i.addEventListener("click",()=>{i.dataset.voice&&at("voice",i.dataset.voice)})}),a.querySelectorAll("#videoFormatToggle [data-format]").forEach(i=>{i.addEventListener("click",()=>{i.dataset.format&&at("format",i.dataset.format)})}),(Vs=b("#emptyFocusPromptBtn"))==null||Vs.addEventListener("click",()=>{xa("create"),be==null||be.focus()}),vt==null||vt.addEventListener("click",()=>{jn()}),a.querySelectorAll("[data-mobile-switch]").forEach(i=>{i.addEventListener("click",()=>{i.dataset.mobileSwitch&&xa(i.dataset.mobileSwitch)})});const Fs=()=>{Xt(),Me()};window.addEventListener("resize",Fs);let Us=performance.now();const js=i=>{const l=Math.min(.1,(i-Us)/1e3);if(Us=i,y){const c=w(),h=T(c);g+=l,g>=h.end&&(q?(g=h.start,F.syncTime(g,c.bpm)):(g=h.end,Ps())),Me(),Rt()}o.length>0&&(f==="cover"?Nn(i):f==="video"&&Ls(i)),R=requestAnimationFrame(js)};return Ye(),ga(),Ya(),Pt(),Xt(),R=requestAnimationFrame(js),{setSearchQuery:i=>{u=i,Ye()},refreshConfig:()=>{Pt();const i=b("#studioOperatorLink"),l=Te(U.publicConfig.operatorTelegramUrl);i&&l&&(i.href=l);const c=b("#studioOperatorMaxLink"),h=Te(U.publicConfig.operatorMaxUrl);c&&h&&(c.href=h)},destroy:()=>{Yt=!0,Bt(),Ue==null||Ue(),cancelAnimationFrame(R),window.removeEventListener("resize",Fs),F.destroy()}}}const ii={pending:"В очереди",processing:"В работе",ready:"Готово",failed:"Ошибка"},oi={topup:"Пополнение",charge:"Списание",refund:"Возврат",admin_adjust:"Корректировка"};function li(a,e){let t="orders",s=[],n=[],r=!0,o="",d=null,m=!1,u=null;const f=()=>{u!==null&&(clearTimeout(u),u=null)},y=()=>s.some(E=>{const P=E;return(E.status==="pending"||E.status==="processing")&&P.providerName!=="manual"}),g=()=>{f(),!(m||!U.user||!y())&&(u=setTimeout(()=>{q()},4e3))},q=async()=>{if(!(m||!U.user))try{const E=await pe.getOrders();if(m)return;s=E.orders,C()}catch{}finally{g()}},C=()=>{var v,R,z,A;if(m)return;const{user:E,authReady:P}=U;if(!P){a.innerHTML='<main class="page-main"><div class="card"><div class="empty-state">Загрузка профиля...</div></div></main>';return}if(!E){a.innerHTML=`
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
      `,(v=a.querySelector("#accLoginBtn"))==null||v.addEventListener("click",()=>e.onOpenAuth("login")),(R=a.querySelector("#accRegBtn"))==null||R.addEventListener("click",()=>e.onOpenAuth("register"));return}a.innerHTML=`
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
            <div class="stitch-profile-name">${p(E.displayName)}</div>
            <div class="stitch-profile-email">${p(E.email)}</div>
            <div class="stitch-profile-meta">
              <span>РЕГИСТРАЦИЯ: ${p(ea(E.createdAt))}</span>
              <span class="stitch-status-active"><i aria-hidden="true"></i> АКТИВЕН</span>
            </div>
          </section>

          <section class="stitch-balance-island" aria-label="Баланс">
            <div class="stitch-balance-head">
              <span>ТЕКУЩИЙ БАЛАНС</span>
              <span>RUB</span>
            </div>
            <div class="stitch-balance-value">${p(we(E.balanceRub))}</div>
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
          ${r?'<div class="empty-state">Загрузка данных...</div>':t==="orders"?Y():j()}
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
    `;const I=a.querySelector("#accountPasswordForm"),B=a.querySelector("#accPasswordStatus"),Z=a.querySelector("#accPasswordSubmitBtn");I==null||I.addEventListener("submit",async w=>{if(w.preventDefault(),!B)return;B.style.display="none",B.style.color="",B.textContent="";const T=new FormData(I),J=String(T.get("currentPassword")??""),O=String(T.get("newPassword")??""),L=String(T.get("confirmPassword")??"");if(O.length<8){B.textContent="Новый пароль должен содержать минимум 8 символов",B.style.display="block";return}if(O!==L){B.textContent="Новый пароль и подтверждение не совпадают",B.style.display="block";return}Z&&(Z.disabled=!0);try{await pe.changePassword({currentPassword:J,newPassword:O}),I.reset(),B.textContent="Пароль успешно обновлён",B.style.color="var(--success)",B.style.display="block",N("Пароль обновлён")}catch(F){B.textContent=F instanceof _e?F.message:"Не удалось обновить пароль",B.style.display="block"}finally{Z&&(Z.disabled=!1)}}),(z=a.querySelector("#accTopupBtn"))==null||z.addEventListener("click",()=>e.onOpenTopup()),(A=a.querySelector("#accTopupArrowBtn"))==null||A.addEventListener("click",()=>e.onOpenTopup()),a.querySelectorAll("[data-acc-tab]").forEach(w=>{w.addEventListener("click",()=>{const T=w.dataset.accTab;(T==="orders"||T==="transactions")&&(t=T,C())})}),a.querySelectorAll("[data-toggle-order]").forEach(w=>{w.addEventListener("click",()=>{const T=w.dataset.toggleOrder??null;d=d===T?null:T,C()})})},Y=()=>s.length===0?'<div class="empty-state">У вас пока нет заказов. Перейдите в <a href="/studio" data-link style="color: var(--gold);">Студию</a>, чтобы создать первый проект.</div>':`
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
            ${s.map(E=>{const P=E,I=d===P.id,B=wn(P.resultUrl),Z=P.status==="failed"&&!!P.errorMessage,v=!!(P.resultText||B||Z),R=P.status==="processing"&&typeof P.progressPct=="number"&&P.progressPct>0?` · ${Math.round(P.progressPct)}%`:"",z=!!(B&&(P.mediaType==="audio"||/\.(mp3|wav)$/i.test(B))),A=!!(B&&!z&&(P.mediaType==="video"||/\.mp4$/i.test(B))),w=B?B.startsWith("/api/media/")&&!B.includes("?download=1")?`${B}?download=1`:B:null;return`
                  <tr>
                    <td style="white-space: nowrap; color: var(--text-secondary);">${p(ea(P.createdAt))}</td>
                    <td><span class="studio-tag is-accent">${p(Sa(P.mode))}</span></td>
                    <td>
                      <div style="font-weight: 600;">${p(P.title)}</div>
                      <div style="font-size: 12px; color: var(--text-muted); margin-top: 2px;">${p(P.prompt.slice(0,120))}${P.prompt.length>120?"…":""}</div>
                    </td>
                    <td style="font-family: var(--font-mono); white-space: nowrap;">${p(we(P.costRub))}</td>
                    <td><span class="status-badge status-${p(P.status)}">${p(ii[P.status])}${p(R)}</span></td>
                    <td>
                      ${v?`<button type="button" class="btn btn-subtle" data-toggle-order="${p(P.id)}">${I?"Скрыть":"Открыть"}</button>`:'<span style="color: var(--text-muted); font-size: 12px;">Ожидается</span>'}
                    </td>
                  </tr>
                  ${I&&v?`
                    <tr>
                      <td colspan="6" style="background: var(--bg-elevated);">
                        ${Z&&P.errorMessage?`<div class="form-error" style="margin-bottom: 10px;">${p(P.errorMessage)}</div>`:""}
                        ${z&&B?`<audio controls preload="metadata" src="${p(B)}" style="width: 100%; margin-bottom: 10px;"></audio>`:""}
                        ${A&&B?`<video controls playsinline preload="metadata" src="${p(B)}" style="width: 100%; max-height: 360px; border-radius: 12px; margin-bottom: 10px; background: #000;"></video>`:""}
                        ${P.resultText?`<pre style="margin: 0 0 10px; white-space: pre-wrap; font-family: inherit; font-size: 13px; color: var(--text-primary);">${p(P.resultText)}</pre>`:""}
                        ${w?`<a href="${p(w)}" target="_blank" rel="noopener noreferrer" class="btn btn-gold" style="text-decoration: none;">Скачать файл</a>`:""}
                      </td>
                    </tr>
                  `:""}
                `}).join("")}
          </tbody>
        </table>
      </div>
    `,j=()=>n.length===0?'<div class="empty-state">Операций по балансу пока нет.</div>':`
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
            ${n.map(E=>{const P=E.amountKopeks>0?"+":"",I=E.amountKopeks>=0?"var(--success)":"#FCA5A5";return`
                  <tr>
                    <td style="white-space: nowrap; color: var(--text-secondary);">${p(ea(E.createdAt))}</td>
                    <td>${p(oi[E.type])}</td>
                    <td style="font-family: var(--font-mono); color: ${I}; white-space: nowrap;">${P}${p(we(E.amountRub))}</td>
                    <td style="font-family: var(--font-mono); white-space: nowrap;">${p(we(E.balanceAfterRub))}</td>
                    <td style="color: var(--text-secondary);">${p(E.comment)}</td>
                  </tr>
                `}).join("")}
          </tbody>
        </table>
      </div>
    `;return(async()=>{if(!U.user){r=!1,C();return}r=!0,o="",C();try{const[E,P]=await Promise.all([pe.getOrders(),pe.getWalletTransactions()]);if(m)return;s=E.orders,n=P.transactions}catch(E){if(m)return;o=E instanceof _e?E.message:"Не удалось загрузить данные кабинета"}finally{m||(r=!1,C(),g())}})(),()=>{m=!0,f()}}const ci=[{value:"pending",label:"В очереди"},{value:"processing",label:"В работе"},{value:"ready",label:"Готово"},{value:"failed",label:"Ошибка"}];function di(a,e){let t="settings",s=!1,n={usersCount:0,ordersCount:0,totalBalanceKopeks:0},r=[],o=[],d="",m=null,u=[],f=null,y=[],g=null,q="Напиши яркую песню про ночной город и огни проспекта",C="song";const Y=()=>{var v;a.innerHTML=`
      <main class="page-main">
        <div class="card" style="max-width: 520px; margin: 24px auto; text-align: center;">
          <h1 class="page-title" style="font-size: 22px;">Доступ запрещён</h1>
          <p class="page-subtitle">Эта страница доступна только администраторам сервиса.</p>
          <div>
            <button id="adminBackHomeBtn" type="button" class="btn btn-gold">На главную</button>
          </div>
        </div>
      </main>
    `,(v=a.querySelector("#adminBackHomeBtn"))==null||v.addEventListener("click",()=>{e("/")})},j=()=>{if(s)return;if(!U.authReady){a.innerHTML='<main class="page-main"><div class="card"><div class="empty-state">Проверка прав доступа...</div></div></main>';return}if(!U.user||U.user.role!=="admin"){Y();return}a.innerHTML=`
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
            <strong>${p(we(n.totalBalanceKopeks/100))}</strong>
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
    `,a.querySelectorAll("[data-admin-tab]").forEach(R=>{R.addEventListener("click",()=>{const z=R.dataset.adminTab;z&&(t=z,Z())})});const v=a.querySelector("#adminTabContent");v&&(t==="settings"?re(v):t==="calculator"?E(v):t==="users"?P(v):t==="orders"?I(v):B(v))},re=v=>{var w;const R=U.publicConfig,z=R.generationMode==="ai_live"?"ai_live":"manual",A={poem:"Стих",song:"Песня",clip:"Видеоклип"};v.innerHTML=`
      <h2 class="card-title">Настройки сайта</h2>
      <form id="adminSettingsForm" class="form-stack">
        <div class="grid-2">
          <div class="form-field">
            <label class="form-label" for="setBrandName">Название бренда (brandName)</label>
            <input id="setBrandName" name="brandName" class="form-input" value="${p(R.brandName)}" required />
          </div>
          <div class="form-field">
            <label class="form-label" for="setLegalEntity">Юр. лицо / владелец (legalEntity)</label>
            <input id="setLegalEntity" name="legalEntity" class="form-input" value="${p(R.legalEntity)}" required />
          </div>
        </div>
        <div class="grid-2">
          <div class="form-field">
            <label class="form-label" for="setContactEmail">Контактный Email</label>
            <input id="setContactEmail" name="contactEmail" type="email" class="form-input" value="${p(R.contactEmail)}" required />
          </div>
          <div class="form-field">
            <label class="form-label" for="setOperatorUrl">Telegram оператора (URL)</label>
            <input id="setOperatorUrl" name="operatorTelegramUrl" class="form-input" value="${p(R.operatorTelegramUrl)}" required />
          </div>
        </div>
        <div class="form-field">
          <label class="form-label" for="setOperatorMaxUrl">MAX оператора (URL, пусто — скрыть)</label>
          <input id="setOperatorMaxUrl" name="operatorMaxUrl" class="form-input" value="${p(R.operatorMaxUrl??"")}" placeholder="https://max.ru/..." />
        </div>
        <div class="grid-2">
          <div class="form-field">
            <label class="form-label" for="setPaymentUrl">Ссылка на оплату (paymentUrl)</label>
            <input id="setPaymentUrl" name="paymentUrl" class="form-input" value="${p(R.paymentUrl)}" required />
          </div>
          <div class="form-field">
            <label class="form-label" for="setGenerationMode">Режим генерации заказов</label>
            <select id="setGenerationMode" name="generationMode" class="form-select">
              <option value="manual" ${z==="manual"?"selected":""}>Ручная обработка оператором (manual)</option>
              <option value="ai_live" ${z==="ai_live"?"selected":""}>Автогенерация через ИИ-API (.env)</option>
            </select>
          </div>
        </div>
        <div class="form-field">
          <label class="form-label" for="setPaymentHint">Подсказка по оплате (paymentHint)</label>
          <textarea id="setPaymentHint" name="paymentHint" class="form-textarea" required>${p(R.paymentHint)}</textarea>
        </div>
        <div class="form-field">
          <label class="form-label" for="setLegalDetails">Полные реквизиты ИП / организации (для юр. страниц)</label>
          <textarea id="setLegalDetails" name="legalDetails" class="form-textarea" rows="6">${p(R.legalDetails??"")}</textarea>
        </div>
        ${r.length>0?`
          <div class="form-field">
            <span class="form-label">Статус ИИ-провайдеров (.env)</span>
            <div class="provider-status-grid">
              ${r.map(T=>`
                <div class="provider-pill ${T.configured?"is-ok":"is-off"}">
                  <div class="provider-pill-meta">
                    <strong>${p(A[T.mode])}</strong>
                    <span>${p(T.label||T.provider)}</span>
                  </div>
                  <span class="provider-pill-badge">${T.configured?"Настроен":"Не задан в .env"}</span>
                </div>
              `).join("")}
            </div>
          </div>
        `:""}
        <div>
          <button type="submit" class="btn btn-gold">Сохранить настройки</button>
        </div>
      </form>
    `,(w=v.querySelector("#adminSettingsForm"))==null||w.addEventListener("submit",async T=>{var ie;T.preventDefault();const J=new FormData(T.currentTarget),L=String(J.get("generationMode")??"manual")==="ai_live"?"ai_live":"manual",F=Kr.safeParse({brandName:String(J.get("brandName")??""),legalEntity:String(J.get("legalEntity")??""),contactEmail:String(J.get("contactEmail")??""),operatorTelegramUrl:String(J.get("operatorTelegramUrl")??""),operatorMaxUrl:String(J.get("operatorMaxUrl")??""),paymentUrl:String(J.get("paymentUrl")??""),paymentHint:String(J.get("paymentHint")??""),legalDetails:String(J.get("legalDetails")??"")});if(!F.success){N(((ie=F.error.issues[0])==null?void 0:ie.message)??"Проверьте поля");return}try{const G=await pe.updateAdminSettings({...F.data,generationMode:L});Xs(G.config),N("Настройки сайта сохранены")}catch(G){N(G instanceof _e?G.message:"Ошибка сохранения")}})},E=v=>{const R=U.publicConfig.calculator,z=R.pricingMode??"per_word";v.innerHTML=`
      <h2 class="card-title">Настройки калькулятора</h2>
      <div class="grid-2">
        <form id="adminCalcForm" class="form-stack">
          <div class="form-field">
            <label class="form-label" for="calcPricingMode">Режим расчёта</label>
            <select id="calcPricingMode" name="pricingMode" class="form-select">
              <option value="per_word" ${z==="per_word"?"selected":""}>По словам (X × Кг)</option>
              <option value="fixed" ${z==="fixed"?"selected":""}>Фиксированная цена</option>
            </select>
          </div>
          <div class="grid-2">
            <div class="form-field">
              <label class="form-label" for="calcWordPrice">Цена слова (wordPrice)</label>
              <input id="calcWordPrice" name="wordPrice" type="number" step="0.01" min="0" class="form-input" value="${R.wordPrice}" required />
            </div>
            <div class="form-field">
              <label class="form-label" for="calcMinWords">Мин. слов (minWords)</label>
              <input id="calcMinWords" name="minWords" type="number" step="1" min="0" class="form-input" value="${R.minWords}" required />
            </div>
          </div>
          <div class="grid-2">
            <div class="form-field">
              <label class="form-label" for="calcMinOrderRub">Минимальная сумма заказа, ₽</label>
              <input id="calcMinOrderRub" name="minOrderRub" type="number" step="1" min="0" class="form-input" value="${R.minOrderRub}" required />
            </div>
            <div class="form-field">
              <label class="form-label" for="calcMaxOrderRub">Макс. стоимость заказа, ₽ (0 = без лимита)</label>
              <input id="calcMaxOrderRub" name="maxOrderRub" type="number" step="1" min="0" class="form-input" value="${R.maxOrderRub??0}" required />
            </div>
          </div>
          <div class="grid-3">
            <div class="form-field">
              <label class="form-label" for="calcPoem">Кг / Фикс · Стих</label>
              <input id="calcPoem" name="coefPoem" type="number" step="0.1" min="0" class="form-input" value="${R.coefPoem}" required />
            </div>
            <div class="form-field">
              <label class="form-label" for="calcSong">Кг / Фикс · Песня</label>
              <input id="calcSong" name="coefSong" type="number" step="0.1" min="0" class="form-input" value="${R.coefSong}" required />
            </div>
            <div class="form-field">
              <label class="form-label" for="calcClip">Кг / Фикс · Клип</label>
              <input id="calcClip" name="coefClip" type="number" step="0.1" min="0" class="form-input" value="${R.coefClip}" required />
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
              <option value="poem" ${C==="poem"?"selected":""}>Стих</option>
              <option value="song" ${C==="song"?"selected":""}>Песня</option>
              <option value="clip" ${C==="clip"?"selected":""}>Видеоклип</option>
            </select>
          </div>
          <div class="form-field">
            <label class="form-label" for="calcPreviewPrompt">Тестовый промпт</label>
            <textarea id="calcPreviewPrompt" class="form-textarea">${p(q)}</textarea>
          </div>
          <div id="adminCalcPreviewOutput" class="calc-box stitch-admin-calc-out"></div>
        </div>
      </div>
    `;const A=v.querySelector("#adminCalcForm"),w=v.querySelector("#calcPreviewMode"),T=v.querySelector("#calcPreviewPrompt"),J=v.querySelector("#adminCalcPreviewOutput"),O=()=>{if(!A||!J)return;const L=new FormData(A),ie={pricingMode:String(L.get("pricingMode")??"per_word")==="fixed"?"fixed":"per_word",wordPrice:Number(L.get("wordPrice")??0)||0,minWords:Math.max(0,Math.floor(Number(L.get("minWords")??0)||0)),minOrderRub:Number(L.get("minOrderRub")??0)||0,maxOrderRub:Math.max(0,Number(L.get("maxOrderRub")??0)||0),coefPoem:Number(L.get("coefPoem")??0)||0,coefSong:Number(L.get("coefSong")??0)||0,coefClip:Number(L.get("coefClip")??0)||0,updatedAt:R.updatedAt};C=(w==null?void 0:w.value)||"song",q=(T==null?void 0:T.value)??"";const G=gs(q,C,ie);J.innerHTML=`
        <div class="calc-head">
          <span class="calc-title">${p(Sa(C))}</span>
          <span class="calc-formula-badge">${p(G.formulaText)}</span>
        </div>
        <div class="calc-total-row">
          <span>Итого (${G.effectiveWords} сл.):</span>
          <strong class="calc-total-val">${p(we(G.totalRub))}</strong>
        </div>
      `};A==null||A.addEventListener("input",O),A==null||A.addEventListener("change",O),w==null||w.addEventListener("change",O),T==null||T.addEventListener("input",O),O(),A==null||A.addEventListener("submit",async L=>{var G;L.preventDefault();const F=new FormData(A),ie=Xr.safeParse({pricingMode:String(F.get("pricingMode")??"per_word"),wordPrice:Number(F.get("wordPrice")),minWords:Number(F.get("minWords")),minOrderRub:Number(F.get("minOrderRub")),maxOrderRub:Number(F.get("maxOrderRub")??0),coefPoem:Number(F.get("coefPoem")),coefSong:Number(F.get("coefSong")),coefClip:Number(F.get("coefClip"))});if(!ie.success){N(((G=ie.error.issues[0])==null?void 0:G.message)??"Проверьте числа");return}try{await pe.updateAdminCalculator(ie.data),await or(),N("Настройки калькулятора обновлены")}catch(b){N(b instanceof _e?b.message:"Ошибка сохранения")}})},P=v=>{var R,z,A;v.innerHTML=`
      <div style="display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap;">
        <h2 class="card-title">Пользователи и балансы</h2>
        <form id="adminUserSearchForm" style="display: flex; gap: 8px;">
          <input id="adminUserSearchInput" class="form-input" style="width: 240px;" placeholder="Поиск по email или имени..." value="${p(d)}" />
          <button type="submit" class="btn btn-ghost" style="height: 38px;">Найти</button>
        </form>
      </div>

      ${m?`
        <form id="adminBalanceForm" class="card" style="background: var(--bg-elevated); padding: 14px;">
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px;">
            <strong>Корректировка баланса: ${p(m.displayName)} (${p(m.email)})</strong>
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
            ${o.length===0?'<tr><td colspan="6" class="empty-state">Пользователи не найдены</td></tr>':o.map(w=>`
                  <tr>
                    <td><strong>${p(w.displayName)}</strong></td>
                    <td>${p(w.email)}</td>
                    <td><span class="studio-tag ${w.role==="admin"?"is-accent":""}">${p(w.role)}</span></td>
                    <td style="font-family: var(--font-mono); color: var(--gold);">${p(we(w.balanceRub))}</td>
                    <td style="color: var(--text-secondary); white-space: nowrap;">${p(ea(w.createdAt))}</td>
                    <td>
                      <button type="button" class="btn btn-subtle" data-pick-user="${p(w.id)}">Изменить баланс</button>
                    </td>
                  </tr>
                `).join("")}
          </tbody>
        </table>
      </div>
    `,(R=v.querySelector("#adminUserSearchForm"))==null||R.addEventListener("submit",async w=>{w.preventDefault();const T=v.querySelector("#adminUserSearchInput");d=(T==null?void 0:T.value.trim())??"",await Z()}),v.querySelectorAll("[data-pick-user]").forEach(w=>{w.addEventListener("click",()=>{const T=w.dataset.pickUser;m=o.find(J=>J.id===T)??null,j()})}),(z=v.querySelector("#cancelBalanceAdjustBtn"))==null||z.addEventListener("click",()=>{m=null,j()}),(A=v.querySelector("#adminBalanceForm"))==null||A.addEventListener("submit",async w=>{var O;if(w.preventDefault(),!m)return;const T=new FormData(w.currentTarget),J=Yr.safeParse({amountRub:Number(T.get("amountRub")),comment:String(T.get("comment")??"")});if(!J.success){N(((O=J.error.issues[0])==null?void 0:O.message)??"Проверьте сумму и комментарий");return}try{await pe.adjustUserBalance(m.id,J.data),m=null,N("Баланс пользователя обновлён"),await Z()}catch(L){N(L instanceof _e?L.message:"Ошибка корректировки")}})},I=v=>{var T,J;v.innerHTML=`
      <h2 class="card-title">Заказы пользователей (${u.length})</h2>

      ${f?`
        <form id="adminOrderEditForm" class="card" style="background: var(--bg-elevated); padding: 14px;">
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px;">
            <strong>Редактирование заказа: ${p(f.title)}</strong>
            <button id="cancelOrderEditBtn" type="button" class="btn btn-subtle">Отмена</button>
          </div>
          <div class="form-field">
            <label class="form-label" for="ordStatus">Статус</label>
            <select id="ordStatus" name="status" class="form-select">
              ${ci.map(O=>`<option value="${O.value}" ${(f==null?void 0:f.status)===O.value?"selected":""}>${O.label}</option>`).join("")}
            </select>
          </div>
          <label id="ordRefundOnFailWrap" class="form-checkbox-row">
            <input id="ordRefundOnFail" name="refundOnFail" type="checkbox" />
            <span>Вернуть средства пользователю на баланс при статусе «Ошибка»</span>
          </label>
          <div class="form-field">
            <label class="form-label" for="ordResultText">Текст результата (resultText)</label>
            <textarea id="ordResultText" name="resultText" class="form-textarea">${p(f.resultText??"")}</textarea>
          </div>
          <div class="form-field">
            <label class="form-label" for="ordResultUrl">Ссылка на файл (resultUrl)</label>
            <input id="ordResultUrl" name="resultUrl" class="form-input" value="${p(f.resultUrl??"")}" placeholder="https://..." />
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
            ${u.length===0?'<tr><td colspan="7" class="empty-state">Заказов пока нет</td></tr>':u.map(O=>{const L=O,F=L.status==="failed"&&L.errorMessage?`<div style="font-size: 11.5px; color: var(--accent-red); margin-top: 4px;">${p(L.errorMessage.slice(0,120))}${L.errorMessage.length>120?"…":""}</div>`:"";return`
                  <tr>
                    <td style="white-space: nowrap; color: var(--text-secondary);">${p(ea(L.createdAt))}</td>
                    <td>${p(L.userEmail??L.userId)}</td>
                    <td><span class="studio-tag is-accent">${p(Sa(L.mode))}</span></td>
                    <td style="max-width: 280px;">
                      <div style="font-weight: 600;">${p(L.title)}</div>
                      <div style="font-size: 12px; color: var(--text-muted);">${p(L.prompt.slice(0,100))}${L.prompt.length>100?"…":""}</div>
                      ${F}
                    </td>
                    <td style="font-family: var(--font-mono); white-space: nowrap;">${p(we(L.costRub))}</td>
                    <td><span class="status-badge status-${p(L.status)}">${p(L.status)}</span></td>
                    <td style="white-space: nowrap;">
                      <div style="display: flex; gap: 6px; align-items: center;">
                        <button type="button" class="btn btn-subtle" data-edit-order="${p(L.id)}">Изменить</button>
                        ${L.status==="failed"?`<button type="button" class="btn btn-subtle" data-retry-order="${p(L.id)}">Повторить</button>`:""}
                      </div>
                    </td>
                  </tr>
                `}).join("")}
          </tbody>
        </table>
      </div>
    `,v.querySelectorAll("[data-edit-order]").forEach(O=>{O.addEventListener("click",()=>{const L=O.dataset.editOrder;f=u.find(F=>F.id===L)??null,j()})}),v.querySelectorAll("[data-retry-order]").forEach(O=>{O.addEventListener("click",async()=>{const L=O.dataset.retryOrder;if(L){O.disabled=!0;try{await pe.retryAdminOrder(L),N("Заказ поставлен на повторную генерацию"),await Z()}catch(F){O.disabled=!1,N(F instanceof _e?F.message:"Не удалось повторить заказ")}}})}),(T=v.querySelector("#cancelOrderEditBtn"))==null||T.addEventListener("click",()=>{f=null,j()});const R=v.querySelector("#ordStatus"),z=v.querySelector("#ordRefundOnFail"),A=v.querySelector("#ordRefundOnFailWrap"),w=()=>{if(!f||!R||!z)return;const O=R.value==="failed"&&f.status!=="failed"&&f.costKopeks>0;z.disabled=!O,O||(z.checked=!1),A&&(A.style.opacity=O?"1":"0.55")};R==null||R.addEventListener("change",w),w(),(J=v.querySelector("#adminOrderEditForm"))==null||J.addEventListener("submit",async O=>{var Ie;if(O.preventDefault(),!f)return;const L=O.currentTarget,F=new FormData(L),ie=String(F.get("resultText")??"").trim(),G=String(F.get("resultUrl")??"").trim(),b=!!(z&&!z.disabled&&z.checked),Ae=Jr.safeParse({status:String(F.get("status")??"pending"),resultText:ie||null,resultUrl:G||null});if(!Ae.success){N(((Ie=Ae.error.issues[0])==null?void 0:Ie.message)??"Проверьте поля заказа");return}try{await pe.updateAdminOrder(f.id,{...Ae.data,refundOnFail:b}),f=null,N("Заказ обновлён"),await Z()}catch(Pe){N(Pe instanceof _e?Pe.message:"Ошибка обновления заказа")}})},B=v=>{var R,z;v.innerHTML=`
      <h2 class="card-title">Управление FAQ</h2>
      <form id="adminFaqForm" class="card" style="background: var(--bg-elevated); padding: 14px;">
        <div style="display: flex; align-items: center; justify-content: space-between;">
          <strong>${g?"Редактировать вопрос":"Добавить новый вопрос"}</strong>
          ${g?'<button id="cancelFaqEditBtn" type="button" class="btn btn-subtle">Отмена</button>':""}
        </div>
        <div class="form-field">
          <label class="form-label" for="faqQuestion">Вопрос</label>
          <input id="faqQuestion" name="question" class="form-input" value="${p((g==null?void 0:g.question)??"")}" required />
        </div>
        <div class="form-field">
          <label class="form-label" for="faqAnswer">Ответ</label>
          <textarea id="faqAnswer" name="answer" class="form-textarea" required>${p((g==null?void 0:g.answer)??"")}</textarea>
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
            ${y.length===0?'<tr><td colspan="4" class="empty-state">Вопросов пока нет</td></tr>':y.map(A=>`
                  <tr>
                    <td style="font-family: var(--font-mono);">${A.sortOrder}</td>
                    <td>
                      <strong>${p(A.question)}</strong>
                      <div style="font-size: 12px; color: var(--text-muted); margin-top: 2px;">${p(A.answer.slice(0,110))}${A.answer.length>110?"…":""}</div>
                    </td>
                    <td>${A.isPublished?"Опубликован":"Скрыт"}</td>
                    <td style="white-space: nowrap;">
                      <button type="button" class="btn btn-subtle" data-edit-faq="${p(A.id)}">Изм.</button>
                      <button type="button" class="btn btn-subtle" style="color: #FCA5A5;" data-del-faq="${p(A.id)}">Удалить</button>
                    </td>
                  </tr>
                `).join("")}
          </tbody>
        </table>
      </div>
    `,(R=v.querySelector("#cancelFaqEditBtn"))==null||R.addEventListener("click",()=>{g=null,j()}),v.querySelectorAll("[data-edit-faq]").forEach(A=>{A.addEventListener("click",()=>{const w=A.dataset.editFaq;g=y.find(T=>T.id===w)??null,j()})}),v.querySelectorAll("[data-del-faq]").forEach(A=>{A.addEventListener("click",async()=>{const w=A.dataset.delFaq;if(w)try{await pe.deleteAdminFaq(w),N("Вопрос удалён"),await Z()}catch(T){N(T instanceof _e?T.message:"Ошибка удаления")}})}),(z=v.querySelector("#adminFaqForm"))==null||z.addEventListener("submit",async A=>{var L,F;A.preventDefault();const w=A.currentTarget,T=new FormData(w),J=((L=w.querySelector("#faqPublished"))==null?void 0:L.checked)===!0,O=Qr.safeParse({question:String(T.get("question")??""),answer:String(T.get("answer")??""),sortOrder:Number(T.get("sortOrder")??10),isPublished:J});if(!O.success){N(((F=O.error.issues[0])==null?void 0:F.message)??"Проверьте поля FAQ");return}try{g?(await pe.updateAdminFaq(g.id,O.data),N("Вопрос обновлён")):(await pe.createAdminFaq(O.data),N("Вопрос добавлен")),g=null,await Z()}catch(ie){N(ie instanceof _e?ie.message:"Ошибка сохранения FAQ")}})},Z=async()=>{if(s||!U.user||U.user.role!=="admin"){j();return}try{const v=await pe.getAdminOverview();if(s)return;if(n=v.stats,r=v.providers??[],Xs(v.config),t==="users"){const R=await pe.getAdminUsers(d);s||(o=R.users)}else if(t==="orders"){const R=await pe.getAdminOrders();s||(u=R.orders)}else if(t==="faq"){const R=await pe.getAdminFaq();s||(y=R.items)}}catch(v){s||N(v instanceof _e?v.message:"Ошибка загрузки админ-данных")}j()};return Z(),()=>{s=!0}}function ui(a,e={}){let t=e.initialTab??"login",s="",n=!1;const r=()=>{a.innerHTML="",document.removeEventListener("keydown",o)},o=m=>{m.key==="Escape"&&r()};document.addEventListener("keydown",o);const d=()=>{var u,f;a.innerHTML=`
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
    `,(u=a.querySelector("#closeAuthModalBtn"))==null||u.addEventListener("click",r),(f=a.querySelector("#authModalBackdrop"))==null||f.addEventListener("click",y=>{y.target===y.currentTarget&&r()}),a.querySelectorAll("[data-auth-tab]").forEach(y=>{y.addEventListener("click",()=>{const g=y.dataset.authTab;(g==="login"||g==="register")&&(t=g,s="",d())})}),a.querySelectorAll("a[data-link]").forEach(y=>{y.addEventListener("click",()=>{r()})});const m=a.querySelector("#authForm");m==null||m.addEventListener("submit",async y=>{var Y,j,re,E,P;if(y.preventDefault(),n)return;s="";const g=new FormData(m),q=String(g.get("email")??"").trim(),C=String(g.get("password")??"");if(t==="login"){const I=Wr.safeParse({email:q,password:C});if(!I.success){s=((Y=I.error.issues[0])==null?void 0:Y.message)??"Проверьте поля формы",d();return}n=!0,d();try{const B=await pe.login(I.data);Ta(B.user),N(`Добро пожаловать, ${B.user.displayName}!`),r(),(j=e.onSuccess)==null||j.call(e)}catch(B){n=!1,s=B instanceof _e?B.message:"Ошибка авторизации",d()}}else{const I=String(g.get("displayName")??"").trim(),B=((re=m.querySelector("#authAcceptLegal"))==null?void 0:re.checked)===!0,Z=Hr.safeParse({email:q,password:C,displayName:I,acceptLegal:B});if(!Z.success){s=((E=Z.error.issues[0])==null?void 0:E.message)??"Проверьте поля формы",d();return}n=!0,d();try{const v=await pe.register(Z.data);Ta(v.user),N(`Аккаунт создан! Добро пожаловать, ${v.user.displayName}`),r(),(P=e.onSuccess)==null||P.call(e)}catch(v){n=!1,s=v instanceof _e?v.message:"Ошибка регистрации",d()}}})};d()}const pi=[{id:"f1",question:"Как рассчитывается стоимость генерации?",answer:"Стоимость считается по формуле X × Кг = Y, где X — количество слов в вашем промпте (с учётом минимального порога), а Кг — коэффициент выбранного формата: стих, песня или видеоклип.",sortOrder:1,isPublished:!0},{id:"f2",question:"Как пополнить баланс на платформе?",answer:"Нажмите «+ Пополнить» в шапке или в личном кабинете, перейдите по защищённой ссылке оплаты и после подтверждения баланс обновится.",sortOrder:2,isPublished:!0},{id:"f3",question:"Чем отличаются режимы «Стих», «Песня» и «Видеоклип»?",answer:"«Стих» создаёт текст с ритмом и рифмой, «Песня» — готовый аудиомикс с вокалом и аранжировкой, а «Видеоклип» добавляет видеоряд и синхронизированные титры.",sortOrder:3,isPublished:!0},{id:"f4",question:"Сколько времени занимает обработка заказа?",answer:"Обычно генерация занимает от 30 секунд до нескольких минут. Готовый материал сразу появляется в Личном кабинете и в библиотеке Студии.",sortOrder:4,isPublished:!0},{id:"f5",question:"Можно ли скорректировать результат или уточнить параметры?",answer:"Да, в Студии доступна монтажная лента для подрезки и редактирования клипа, а также кнопка вызова оператора в Telegram.",sortOrder:5,isPublished:!0},{id:"f6",question:"Где хранятся мои заказы и история списаний?",answer:"Все созданные проекты и операции по балансу сохраняются в вашем Личном кабинете во вкладках «История заказов» и «Пополнения и списания».",sortOrder:6,isPublished:!0}];function mi(a){let e=[],t=!0,s=null,n=!1;const r=()=>{if(n)return;const{publicConfig:d}=U,m=Te(d.operatorTelegramUrl),u=Te(d.operatorMaxUrl);a.innerHTML=`
      <main class="stitch-faq-main">
        <h1 class="stitch-faq-h1">Частые<br/>вопросы</h1>

        

        <div class="stitch-faq-grid">
          <div class="stitch-faq-col-left">
            ${t?'<div class="empty-state">Загрузка вопросов...</div>':e.length===0?'<div class="empty-state">Список вопросов пока пуст.</div>':`
                <div class="stitch-faq-list">
                  ${e.map((f,y)=>{const g=s===f.id,q=String(y+1).padStart(2,"0");return`
                        <article class="stitch-faq-item ${g?"is-open":""}">
                          <button type="button" class="stitch-faq-trigger" data-faq-id="${p(f.id)}" aria-expanded="${String(g)}">
                            <span class="stitch-faq-num">${q}</span>
                            <span class="stitch-faq-q">${p(f.question)}</span>
                            <span class="stitch-faq-sign" aria-hidden="true">${g?"−":"+"}</span>
                          </button>
                          <div class="stitch-faq-answer">${p(f.answer)}</div>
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
                    <a href="${p(m)}" target="_blank" rel="noopener noreferrer" class="btn-pill stitch-faq-op-btn">Написать в Telegram</a>
                    <a href="${p(m)}" target="_blank" rel="noopener noreferrer" class="btn-arrow-disc stitch-faq-op-arrow" aria-label="Написать в Telegram">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
                      </svg>
                    </a>
                  `:""}
                ${u?`<a href="${p(u)}" target="_blank" rel="noopener noreferrer" class="btn-pill stitch-faq-op-btn">Написать в MAX</a>`:""}
                ${!m&&!u?'<a href="/studio" data-link class="btn-pill stitch-faq-op-btn">Открыть студию</a>':""}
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
    `,a.querySelectorAll("[data-faq-id]").forEach(f=>{f.addEventListener("click",()=>{const y=f.dataset.faqId??null;s=s===y?null:y,r()})})};return(async()=>{var d,m;try{const u=await pe.getPublicFaq();if(n)return;e=u.items,s=((d=e[0])==null?void 0:d.id)??null}catch{if(n)return;e=pi,s=((m=e[0])==null?void 0:m.id)??null}finally{n||(t=!1,r())}})(),()=>{n=!0}}const fi=`
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`,hi=`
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
`;function vn(a,e,t){const s=a.createShader(e);return s?(a.shaderSource(s,t),a.compileShader(s),a.getShaderParameter(s,a.COMPILE_STATUS)?s:(a.deleteShader(s),null)):null}function vi(a){var pt;if(typeof window>"u"||typeof document>"u")return()=>{};a.querySelectorAll(".stitch-hero-aura-canvas, .stitch-hero-aura-fallback").forEach(Q=>Q.remove());const e=document.createElement("canvas");e.className="stitch-hero-aura-canvas",e.setAttribute("aria-hidden","true"),a.insertBefore(e,a.firstChild);const t=e.getContext("webgl",{alpha:!0,antialias:!0,premultipliedAlpha:!0,powerPreference:"high-performance"});if(!t){e.remove();const Q=document.createElement("div");return Q.className="stitch-hero-aura-fallback",Q.setAttribute("aria-hidden","true"),a.insertBefore(Q,a.firstChild),()=>Q.remove()}const s=vn(t,t.VERTEX_SHADER,fi),n=vn(t,t.FRAGMENT_SHADER,hi);if(!s||!n)return e.remove(),()=>{};const r=t.createProgram();if(!r)return e.remove(),()=>{};if(t.attachShader(r,s),t.attachShader(r,n),t.linkProgram(r),!t.getProgramParameter(r,t.LINK_STATUS))return e.remove(),()=>{};const o=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,o),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),t.STATIC_DRAW);const d=t.getAttribLocation(r,"aPos");t.enableVertexAttribArray(d),t.vertexAttribPointer(d,2,t.FLOAT,!1,0,0);const m=t.getUniformLocation(r,"uTime"),u=t.getUniformLocation(r,"uIntro"),f=t.getUniformLocation(r,"uDarkMix"),y=t.getUniformLocation(r,"uResolution"),g=t.getUniformLocation(r,"uPointer"),q=t.getUniformLocation(r,"uPointerActive"),C=t.getUniformLocation(r,"uPulsePos"),Y=t.getUniformLocation(r,"uPulse");let j=yt()==="dark"?1:0,re=j,E=.5,P=.5,I=.5,B=.5,Z=0,v=0,R=.5,z=.5,A=0,w=!0,T=!document.hidden,J=!1,O=0,L=performance.now();const F=L,ie=((pt=window.matchMedia)==null?void 0:pt.call(window,"(prefers-reduced-motion: reduce)").matches)??!1,G=()=>{const Q=e.getBoundingClientRect(),oe=Math.min(window.devicePixelRatio||1,2),K=Math.max(2,Math.floor(Q.width*oe)),de=Math.max(2,Math.floor(Q.height*oe));(e.width!==K||e.height!==de)&&(e.width=K,e.height=de)},b=(Q,oe)=>{const K=e.getBoundingClientRect();if(K.width<=0||K.height<=0)return null;const de=(Q-K.left)/K.width,Re=1-(oe-K.top)/K.height;return[Math.max(0,Math.min(1,de)),Math.max(0,Math.min(1,Re))]},Ae=Q=>{if(ie)return;const oe=b(Q.clientX,Q.clientY);oe&&(E=oe[0],P=oe[1],Z=1)},Ie=()=>{Z=0,E=.5,P=.5},Pe=Q=>{if(ie)return;const oe=b(Q.clientX,Q.clientY);oe&&(R=oe[0],z=oe[1],A=1,E=oe[0],P=oe[1],Z=1)},Ue=()=>{j=yt()==="dark"?1:0,ie&&he(performance.now())},he=Q=>{const oe=Math.min((Q-L)*.001,.05);L=Q;const K=(Q-F)*.001;re+=(j-re)*Math.min(1,oe*8),I+=(E-I)*Math.min(1,oe*7),B+=(P-B)*Math.min(1,oe*7),v+=(Z-v)*Math.min(1,oe*4),A=Math.max(0,A-oe*1.15);const de=ie?1:Math.min(K/1.15,1);t.viewport(0,0,e.width,e.height),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.useProgram(r),t.uniform1f(m,ie?.8:K),t.uniform1f(u,de),t.uniform1f(f,re),t.uniform2f(y,e.width,e.height),t.uniform2f(g,I,B),t.uniform1f(q,v),t.uniform2f(C,R,z),t.uniform1f(Y,A),t.drawArrays(t.TRIANGLES,0,6)},Ke=Q=>{if(J||!w||!T||ie){O=0;return}he(Q),O=requestAnimationFrame(Ke)},Qe=()=>{J||O||!w||!T||ie||(L=performance.now(),O=requestAnimationFrame(Ke))},je=()=>{T=!document.hidden,T&&Qe()},Xe=new ResizeObserver(()=>{G(),ie&&he(performance.now())});Xe.observe(e);const et=new IntersectionObserver(Q=>{var oe;w=!!((oe=Q[0])!=null&&oe.isIntersecting),w&&Qe()},{threshold:.01});return et.observe(a),window.addEventListener("pointermove",Ae,{passive:!0}),window.addEventListener("pointerdown",Pe,{passive:!0}),document.addEventListener("pointerleave",Ie,{passive:!0}),document.addEventListener("visibilitychange",je),window.addEventListener(aa,Ue),G(),he(performance.now()),Qe(),()=>{var Q;J=!0,O&&cancelAnimationFrame(O),Xe.disconnect(),et.disconnect(),window.removeEventListener("pointermove",Ae),window.removeEventListener("pointerdown",Pe),document.removeEventListener("pointerleave",Ie),document.removeEventListener("visibilitychange",je),window.removeEventListener(aa,Ue),e.remove();try{t.deleteBuffer(o),t.deleteProgram(r),t.deleteShader(s),t.deleteShader(n),(Q=t.getExtension("WEBGL_lose_context"))==null||Q.loseContext()}catch{}}}function gi(a){let e=!1,t="song",s="Бодрый синти-поп трек про ночной мегаполис",n=null;const r=()=>{const m=a.querySelector("#landingCalcMount");if(!m)return;const u=U.publicConfig.calculator,f=gs(s,t,u);m.innerHTML=`<span class="stitch-calc-formula">${p(f.formulaText)}</span>`},o=()=>{const m=a.querySelector("#landingTariffsMount");if(!m)return;const u=U.publicConfig.calculator,f=u.pricingMode==="fixed",y=g=>f?we(g):`от ${we(Math.max(u.minOrderRub,u.minWords*u.wordPrice*g))}`;m.innerHTML=`
      <a href="/studio" data-link class="stitch-island-card is-sand" aria-label="01 Стих">
        <div class="stitch-island-stage">
          <div class="stitch-lyric-paper">
            <div class="stitch-lyric-tag">01 / ЛИРИКА</div>
            <p>В городе белых ночей<br/>звук обретает форму,<br/>каждый аккорд точней,<br/>каждый кадр — как норма.</p>
          </div>
        </div>
        <div class="stitch-island-foot">
          <span>01 СТИХ</span>
          <span>${p(y(u.coefPoem))}</span>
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
          <span>${p(y(u.coefSong))}</span>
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
          <span>${p(y(u.coefClip))}</span>
        </div>
      </a>
    `};return(()=>{if(e)return;const{publicConfig:m}=U,u=Te(m.operatorTelegramUrl),f=Te(m.operatorMaxUrl),y=p(m.brandName);a.innerHTML=`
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
          <div class="stitch-mono-label">${y} · 2026</div>
          <div class="stitch-operator-row">
            <h3 class="stitch-operator-title">Нужна помощь с промтом?</h3>
            <div class="stitch-operator-actions">
              ${u?`<a href="${p(u)}" target="_blank" rel="noopener noreferrer" class="btn-pill btn-pill-outline">Позвать оператора в Telegram</a>`:""}
              ${f?`<a href="${p(f)}" target="_blank" rel="noopener noreferrer" class="btn-pill btn-pill-outline">Написать в MAX</a>`:""}
              ${!u&&!f?'<a href="/faq" data-link class="btn-pill btn-pill-outline">Перейти в FAQ</a>':""}
            </div>
          </div>
        </section>
      </main>
    `,o(),r(),a.querySelectorAll("[data-landing-mode]").forEach(C=>{C.addEventListener("click",()=>{const Y=C.dataset.landingMode;Y&&(t=Y,a.querySelectorAll("[data-landing-mode]").forEach(j=>{j.classList.toggle("is-selected",j.dataset.landingMode===Y)}),r())})});const g=a.querySelector("#landingCalcPrompt");g==null||g.addEventListener("input",()=>{s=g.value,r()});const q=a.querySelector(".stitch-hero");q&&(n==null||n(),n=vi(q))})(),{refreshConfig:()=>{o(),r()},destroy:()=>{e=!0,n==null||n(),n=null}}}function is(a,e){const{publicConfig:t}=U,s=t.brandName.trim(),n=t.legalEntity.trim(),r=p(s),o=p(n),m=n.length>0&&n.toLowerCase()!==s.toLowerCase()?`${r} · ${o}`:r,u=p(t.contactEmail),f=Te(t.operatorTelegramUrl),y=Te(t.operatorMaxUrl),g=f?`<a href="${p(f)}" target="_blank" rel="noopener noreferrer">${p(f)}</a>`:"Telegram оператора",q=y?`<a href="${p(y)}" target="_blank" rel="noopener noreferrer">MAX оператора</a>`:"",C=q?`${g} или ${q}`:g,Y=(t.legalDetails??"").trim(),j=Y?`
      <h2>Реквизиты Исполнителя</h2>
      <div class="legal-requisites-box">
        ${Y.split(/\r?\n/).map(I=>I.trim()).filter(Boolean).map(I=>`<div>${p(I)}</div>`).join("")}
      </div>
    `:"",re={terms:"Пользовательское соглашение",privacy:"Политика конфиденциальности",cookies:"Политика использования файлов cookie"},E=(I,B)=>`<a href="/legal/${I}" data-link class="page-tab-btn ${I===e?"is-active":""}" style="display: inline-flex; align-items: center; text-decoration: none;">${B}</a>`,P=e==="terms"?`
        <h2>1. Общие положения</h2>
        <p>Настоящее Пользовательское соглашение регулирует порядок использования онлайн-сервиса <strong>${r}</strong> (далее — «Сервис»), предоставляемого <strong>${o}</strong>.</p>
        <p>Регистрируясь в Сервисе или оформляя заказ на генерацию стихов, песен или видеоклипов, пользователь подтверждает принятие условий настоящего Соглашения в полном объёме.</p>

        <h2>2. Предмет соглашения и порядок расчёта стоимости</h2>
        <p>Сервис предоставляет пользователю доступ к инструментам создания текстовых, музыкальных и видеоматериалов по описанию (промпту).</p>
        <p>Ориентировочная стоимость заказа рассчитывается в студии автоматически до подтверждения: по формуле <strong>X × Кг = Y</strong> (где X — количество слов в промпте с учётом минимального порога, а Кг — коэффициент режима «Стих», «Песня», «Видеоклип») либо по фиксированному тарифу режима, указанному в интерфейсе. Окончательная сумма списания фиксируется сервером в момент создания заказа.</p>

        <h2>3. Порядок оплаты и возврата денежных средств</h2>
        <p>Оплата заказов осуществляется с внутреннего баланса пользователя в российских рублях. При недостаточном балансе пользователь может пополнить его через платёжную форму или обратившись к оператору (${g}).</p>
        <p>Возврат неиспользованного остатка денежных средств на балансе, а также возврат по ошибочным или дублирующим списаниям осуществляется по обращению пользователя в службу поддержки на адрес <a href="mailto:${u}">${u}</a> или через ${g} с указанием email аккаунта, даты и суммы операции. Средства по неисполненным заказам (при техническом сбое со статусом «Ошибка») возвращаются на внутренний баланс или по исходным платёжным реквизитам в течение 3–10 рабочих дней.</p>

        <h2>4. Интеллектуальная собственность и ответственность</h2>
        <p>Пользователь обязуется не использовать Сервис для создания материалов, нарушающих законодательство РФ и права третьих лиц. Администрация Сервиса оставляет за собой право приостановить обслуживание при нарушении условий Соглашения.</p>

        <h2>5. Контакты</h2>
        <p>По всем вопросам работы Сервиса вы можете обратиться по адресу <a href="mailto:${u}">${u}</a> или через ${C}.</p>
        ${j}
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
        <p>Пользователь вправе запросить уточнение или удаление своих персональных данных, направив обращение на <a href="mailto:${u}">${u}</a> или оператору (${C}).</p>
        ${j}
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
        <p>Вопросы по политике cookie можно направлять на <a href="mailto:${u}">${u}</a>.</p>
      `;a.innerHTML=`
    <main class="page-main">
      <div class="page-header">
        <div>
          <h1 class="page-title">${p(re[e])}</h1>
          <p class="page-subtitle">${m}</p>
        </div>
        <a href="/studio" data-link class="btn btn-ghost">Вернуться в студию</a>
      </div>

      <nav class="legal-nav" aria-label="Юридические документы">
        ${E("terms","Пользовательское соглашение")}
        ${E("privacy","Политика конфиденциальности")}
        ${E("cookies","Политика cookie")}
      </nav>

      <article class="card legal-article">
        ${P}
      </article>
    </main>
  `}sr();Yn(document);const Ln=document.getElementById("app");if(!Ln)throw new Error("Root #app element not found");Ln.innerHTML=`
  <div class="studio-shell">
    <div id="headerMount"></div>
    <div id="viewMount" style="display: flex; flex-direction: column; flex: 1; min-height: 0;"></div>
    <div id="footerMount"></div>
  </div>
  <div id="cookieMount"></div>
  <div id="modalMount"></div>
  <div id="toast" class="toast" role="status" aria-live="polite"></div>
`;const bi=document.getElementById("headerMount"),He=document.getElementById("viewMount"),yi=document.getElementById("footerMount"),xi=document.getElementById("cookieMount"),Pn=document.getElementById("modalMount");let nt=null,_a=null,lt=null,ta=null,gn,bn=!1;const Rn=a=>{var t;const e=((t=a.split("?")[0])==null?void 0:t.split("#")[0])||"/";return e.length>1&&e.endsWith("/")?e.slice(0,-1):e},hs=(a="login")=>{ui(Pn,{initialTab:a})},vs=(a={})=>{fr(Pn,a)},On=()=>{mr(bi,{onOpenAuth:hs,onOpenTopup:()=>vs(),onNavigate:ks,onSearchInput:a=>{U.studioSearchQuery=a,lt==null||lt.setSearchQuery(a)}}),cr(yi)},ra=a=>{switch(_a&&(_a(),_a=null),nt&&(nt(),nt=null),lt=null,ta=null,U.currentPath=a,On(),a){case"/":{const e=gi(He);ta=e,nt=e.destroy;break}case"/studio":{const e=ri(He,{onOpenAuth:hs,onOpenTopup:t=>vs(t?{requiredKopeks:t.requiredKopeks,balanceKopeks:t.balanceKopeks,paymentUrl:t.paymentUrl}:{})});U.studioSearchQuery&&e.setSearchQuery(U.studioSearchQuery),lt=e,nt=e.destroy;break}case"/account":{nt=li(He,{onOpenAuth:hs,onOpenTopup:()=>vs()});break}case"/faq":{nt=mi(He);break}case"/admin":{nt=di(He,ks);break}case"/legal/terms":{is(He,"terms");break}case"/legal/privacy":{is(He,"privacy");break}case"/legal/cookies":{is(He,"cookies");break}default:{He.innerHTML=`
        <main class="page-main">
          <div class="card" style="max-width: 520px; margin: 24px auto; text-align: center;">
            <h1 class="page-title" style="font-size: 24px;">Страница не найдена</h1>
            <p class="page-subtitle">Запрошенный адрес не существует.</p>
            <div>
              <a href="/studio" data-link class="btn btn-gold" style="text-decoration: none;">Перейти в студию</a>
            </div>
          </div>
        </main>
      `;break}}_a=Qn(He)},ws=()=>{{const a=window.location.hash.replace(/^#/,"");return Rn(a||"/")}};function ks(a){const e=Rn(a);if(e===U.currentPath){window.scrollTo({top:0,behavior:"smooth"});return}window.location.hash=`#${e}`,ra(e),window.scrollTo({top:0})}document.addEventListener("click",a=>{const e=a.target,t=e==null?void 0:e.closest("a[data-link]");if(!t||a.metaKey||a.ctrlKey||a.shiftKey||a.altKey||t.target==="_blank")return;const s=t.getAttribute("href");!s||!s.startsWith("/")||(a.preventDefault(),ks(s))});window.addEventListener("popstate",()=>{ra(ws())});window.addEventListener("hashchange",()=>{const a=ws();a!==U.currentPath&&ra(a)});ir(a=>{var s;On(),lt==null||lt.refreshConfig(),ta==null||ta.refreshConfig();const e=((s=a.user)==null?void 0:s.id)??null;(e!==gn||a.authReady!==bn)&&(gn=e,bn=a.authReady,(a.currentPath==="/account"||a.currentPath==="/admin")&&ra(a.currentPath))});nr(xi);ra(ws());U.authReady=!0;
