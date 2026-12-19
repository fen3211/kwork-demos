var Jn=Object.defineProperty;var Qn=(t,e,a)=>e in t?Jn(t,e,{enumerable:!0,configurable:!0,writable:!0,value:a}):t[e]=a;var ze=(t,e,a)=>Qn(t,typeof e!="symbol"?e+"":e,a);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))s(n);new MutationObserver(n=>{for(const r of n)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function a(n){const r={};return n.integrity&&(r.integrity=n.integrity),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?r.credentials="include":n.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(n){if(n.ep)return;n.ep=!0;const r=a(n);fetch(n.href,r)}})();const er=90,cs=".ui-press, .ui-switch, .ui-dim, .ui-link";function tr(t,e,a){return t<e?e:t>a?a:t}function ar(t){return!!t.disabled||t.getAttribute("aria-disabled")==="true"}function sr(t){if(t.classList.contains("ui-press--surface"))return"0.985";const e=t.getBoundingClientRect();return tr(1-8/Math.max(e.width+e.height,1),.9,.985).toFixed(4)}function Qs(t,e,a){if(ar(t))return;const s=t.getBoundingClientRect();t.style.setProperty("--ui-press-scale",sr(t)),e!==void 0&&a!==void 0&&s.width>0&&s.height>0?(t.style.setProperty("--ui-px",`${((e-s.left)/s.width*100).toFixed(1)}%`),t.style.setProperty("--ui-py",`${((a-s.top)/s.height*100).toFixed(1)}%`)):(t.style.setProperty("--ui-px","50%"),t.style.setProperty("--ui-py","50%")),t._uiPressAt=performance.now(),t._uiPressTimer!==void 0&&window.clearTimeout(t._uiPressTimer),t.setAttribute("data-pressed","")}function ds(t){if(!t||!t.hasAttribute("data-pressed"))return;const e=performance.now()-(t._uiPressAt??0),a=Math.max(0,er-e);t._uiPressTimer!==void 0&&window.clearTimeout(t._uiPressTimer),t._uiPressTimer=window.setTimeout(()=>{t.removeAttribute("data-pressed"),t.style.removeProperty("--ui-px"),t.style.removeProperty("--ui-py")},a)}function en(t=document){t.querySelectorAll("button, .btn, .btn-pill, .btn-arrow-disc, .stitch-mode-pill, .stitch-faq-trigger, .operator-help-link").forEach(e=>{e.classList.add("ui-press","ui-focus"),(e.classList.contains("btn-gold")||e.classList.contains("btn-pill")||e.classList.contains("btn-arrow-disc")||e.classList.contains("play-btn")||e.classList.contains("balance-topup-btn")||e.classList.contains("operator-help-link"))&&(e.classList.contains("btn-pill-outline")||e.classList.add("ui-press--on-dark"))}),t.querySelectorAll('.stitch-island-card, .track-item, [role="slider"]:not(input)').forEach(e=>{e.classList.add("ui-press","ui-press--surface","ui-focus")}),t.querySelectorAll('a[href^="mailto:"], .cookie-text a, .empty-state a').forEach(e=>{e.classList.add("ui-link","ui-focus")}),t.querySelectorAll(".nav-link, .brand, .footer-links a, .stitch-faq-legal-links a, .user-name-link").forEach(e=>{e.classList.add("ui-dim","ui-focus")}),t.querySelectorAll('input:not([type="checkbox"]):not([type="radio"]):not([type="range"]), textarea, select').forEach(e=>{e.classList.add("ui-field")})}function nr(t=document){let e=null;const a=f=>{var _;const m=f;if(m.pointerType==="mouse"&&m.button!==0)return;const y=m.target,b=(_=y==null?void 0:y.closest)==null?void 0:_.call(y,cs);!b||!t.contains(b)||(e=b,Qs(b,m.clientX,m.clientY))},s=()=>{ds(e),e=null},n=f=>{var _;const m=f;if(m.repeat)return;const y=m.target,b=(_=y==null?void 0:y.closest)==null?void 0:_.call(y,cs);b&&(m.key===" "||m.key==="Enter")&&(m.type==="keydown"?Qs(b):ds(b))},r=f=>{var b;const m=f.target,y=(b=m==null?void 0:m.closest)==null?void 0:b.call(m,cs);y&&ds(y)};t.addEventListener("pointerdown",a,{passive:!0}),window.addEventListener("pointerup",s,{passive:!0}),window.addEventListener("pointercancel",s,{passive:!0}),t.addEventListener("keydown",n),t.addEventListener("keyup",n),t.addEventListener("focusout",r);let o=!1;const d=document.getElementById("app")??document.body,p=new MutationObserver(()=>{o||(o=!0,requestAnimationFrame(()=>{o=!1,en(d)}))});return p.observe(d,{childList:!0,subtree:!0}),en(document),()=>{p.disconnect(),t.removeEventListener("pointerdown",a),window.removeEventListener("pointerup",s),window.removeEventListener("pointercancel",s),t.removeEventListener("keydown",n),t.removeEventListener("keyup",n),t.removeEventListener("focusout",r)}}const rr=[".stitch-calc-section",".stitch-operator-strip",".stitch-faq-item",".stitch-balance-island",".stitch-admin-preview-island"].join(", ");function ir(t){var n;if(typeof window>"u")return()=>{};const e=Array.from(t.querySelectorAll(rr));if(e.length===0)return()=>{};if(((n=window.matchMedia)==null?void 0:n.call(window,"(prefers-reduced-motion: reduce)").matches)||typeof IntersectionObserver>"u")return e.forEach(r=>r.classList.add("is-visible")),()=>{};e.forEach(r=>{const o=r.getBoundingClientRect();r.classList.add("zk-reveal"),o.top<window.innerHeight*.96&&r.classList.add("is-visible")});const s=new IntersectionObserver(r=>{for(const o of r)o.isIntersecting&&(o.target.classList.add("is-visible"),s.unobserve(o.target))},{threshold:.08,rootMargin:"0px 0px -24px 0px"});return e.forEach(r=>{r.classList.contains("is-visible")||s.observe(r)}),()=>s.disconnect()}function or(t){t&&(t.classList.remove("is-spinning"),t.offsetWidth,t.classList.add("is-spinning"))}const Tn="zvukkadr_theme",va="zvukkadr:theme-change";function $n(t){return t==="light"?"light":"dark"}function Tt(){if(typeof document>"u")return"dark";const t=document.documentElement.dataset.theme;if(t==="dark"||t==="light")return t;try{return $n(localStorage.getItem(Tn))}catch{return"dark"}}function lr(t){const e=$n(t);typeof document<"u"&&(document.documentElement.dataset.theme=e,document.documentElement.style.colorScheme=e);try{localStorage.setItem(Tn,e)}catch{}typeof window<"u"&&window.dispatchEvent(new CustomEvent(va,{detail:e}))}function cr(){const t=Tt()==="dark"?"light":"dark";return lr(t),t}function dr(){const t=Tt();return typeof document<"u"&&(document.documentElement.dataset.theme=t,document.documentElement.style.colorScheme=t),t}const tn="zk_cookie_accepted";function ur(t){let e=!1;try{e=localStorage.getItem(tn)==="1"}catch{e=!1}if(e){t.innerHTML="";return}t.innerHTML=`
    <div id="cookieBanner" class="cookie-banner" role="region" aria-label="Уведомление об использовании cookie">
      <div class="cookie-text">
        Мы используем технические cookie-файлы для работы авторизации и сохранения настроек студии.
        Подробнее в <a href="/legal/cookies" data-link>Политике cookie</a>.
      </div>
      <button id="acceptCookieBtn" type="button" class="btn btn-gold">Принять</button>
    </div>
  `;const a=t.querySelector("#acceptCookieBtn"),s=t.querySelector("#cookieBanner");a==null||a.addEventListener("click",()=>{try{localStorage.setItem(tn,"1")}catch{}s==null||s.classList.add("is-hidden")})}class Oe extends Error{constructor(a,s,n="API_ERROR",r=null){super(s);ze(this,"status");ze(this,"code");ze(this,"insufficientBalance");this.name="ApiError",this.status=a,this.code=n,this.insufficientBalance=r}}async function fe(t,e){const a=new Headers(e==null?void 0:e.headers);(e==null?void 0:e.body)!==void 0&&!a.has("Content-Type")&&a.set("Content-Type","application/json");const s=await fetch(t,{...e,headers:a,credentials:"include"}),n=await s.text();let r=null;if(n)try{r=JSON.parse(n)}catch{r=null}if(!s.ok){const o=r&&typeof r=="object"?r:{},d=typeof o.error=="string"?o.error:"API_ERROR";if(s.status===402&&d==="INSUFFICIENT_BALANCE"){const f={error:"INSUFFICIENT_BALANCE",message:typeof o.message=="string"?o.message:"Недостаточно средств на балансе",requiredKopeks:typeof o.requiredKopeks=="number"?o.requiredKopeks:0,balanceKopeks:typeof o.balanceKopeks=="number"?o.balanceKopeks:0,paymentUrl:typeof o.paymentUrl=="string"?o.paymentUrl:""};throw new Oe(s.status,f.message,d,f)}let p=typeof o.message=="string"?o.message:`Ошибка сервера (${s.status})`;if(Array.isArray(o.issues)&&o.issues.length>0){const f=o.issues[0];f&&typeof f.message=="string"&&(p=f.message)}throw new Oe(s.status,p,d)}return r}const pe={getPublicConfig(){return fe("/api/public/config")},getPublicFaq(){return fe("/api/public/faq")},register(t){return fe("/api/auth/register",{method:"POST",body:JSON.stringify(t)})},login(t){return fe("/api/auth/login",{method:"POST",body:JSON.stringify(t)})},logout(){return fe("/api/auth/logout",{method:"POST"})},getMe(){return fe("/api/auth/me")},changePassword(t){return fe("/api/auth/change-password",{method:"POST",body:JSON.stringify(t)})},getOrders(){return fe("/api/orders")},getOrderById(t){return fe(`/api/orders/${encodeURIComponent(t)}`)},createOrder(t){return fe("/api/orders",{method:"POST",body:JSON.stringify(t)})},getWalletTransactions(){return fe("/api/wallet/transactions")},getAdminOverview(){return fe("/api/admin/overview")},updateAdminSettings(t){return fe("/api/admin/settings",{method:"PUT",body:JSON.stringify(t)})},updateAdminCalculator(t){return fe("/api/admin/calculator",{method:"PUT",body:JSON.stringify(t)})},getAdminUsers(t=""){const e=new URLSearchParams({search:t});return fe(`/api/admin/users?${e.toString()}`)},adjustUserBalance(t,e){return fe(`/api/admin/users/${encodeURIComponent(t)}/balance`,{method:"POST",body:JSON.stringify(e)})},getAdminOrders(){return fe("/api/admin/orders")},updateAdminOrder(t,e){return fe(`/api/admin/orders/${encodeURIComponent(t)}`,{method:"PATCH",body:JSON.stringify(e)})},retryAdminOrder(t){return fe(`/api/admin/orders/${encodeURIComponent(t)}/retry`,{method:"POST"})},getAdminFaq(){return fe("/api/admin/faq")},createAdminFaq(t){return fe("/api/admin/faq",{method:"POST",body:JSON.stringify(t)})},updateAdminFaq(t,e){return fe(`/api/admin/faq/${encodeURIComponent(t)}`,{method:"PUT",body:JSON.stringify(e)})},deleteAdminFaq(t){return fe(`/api/admin/faq/${encodeURIComponent(t)}`,{method:"DELETE"})},getAdminAudit(){return fe("/api/admin/audit")}},pr={brandName:"ХитОК!",operatorTelegramUrl:"https://t.me/avironn",operatorMaxUrl:"https://max.ru/u/f9LHodD0cOKCd5MUdF3pBLEXHaqIu0XyOGCHhPDQyq4bwr4HECx_B5M_Uec",paymentUrl:"https://t.me/avironn",paymentHint:"Перейдите по ссылке оплаты или напишите оператору в Telegram / MAX, указав email вашего аккаунта для зачисления баланса.",contactEmail:"527175@mail.ru",legalEntity:"ИП Филиппов Валерий Алексеевич (ИНН 434545299107)",legalDetails:["Полное наименование: Индивидуальный предприниматель Филиппов Валерий Алексеевич","ИНН: 434545299107","Юридический адрес: 610048, г. Киров, ул. Воровского, д. 169, кв. 92","Расчётный счёт: 40802 810 2 0013 0010380","Банк: АО КБ «ХЛЫНОВ»","БИК: 043304711","Корр. счёт банка: 30101810100000000711","Юридический адрес банка: 610002, г. Киров, ул. Успенская, д. 40","Контактный email: 527175@mail.ru"].join(`
`),generationMode:"manual",calculator:{pricingMode:"per_word",wordPrice:1,minWords:5,minOrderRub:50,maxOrderRub:0,coefPoem:10,coefSong:25,coefClip:60,updatedAt:0}},hs=new Set,I={publicConfig:pr,user:null,authReady:!1,currentPath:window.location.pathname||"/",studioSearchQuery:""};function mr(t){return hs.add(t),()=>{hs.delete(t)}}function Za(){for(const t of hs)t(I)}function Xt(t){I.user=t,I.authReady=!0,Za()}function an(t){I.publicConfig=t,Za()}async function fr(){try{const t=await pe.getPublicConfig();I.publicConfig=t,Za()}catch{}}async function sn(){try{const t=await pe.getMe();I.user=t.user}catch{I.user=null}finally{I.authReady=!0,Za()}}function u(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Pe(t){if(!t)return null;const e=t.trim();if(!e)return null;try{const a=new URL(e);return a.protocol==="https:"||a.protocol==="http:"?a.toString():null}catch{return null}}function Mn(t){if(!t)return null;const e=t.trim();return e?/^\/api\/media\/[A-Za-z0-9_-]+(?:\?download=1)?$/.test(e)?e:Pe(e):null}const hr=/^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+$/;function Ln(t){if(!t)return null;const e=t.trim();return!e||e.length>160||/[?&#\s]/.test(e)?null:hr.test(e)?e:null}function st(t){const e=Math.max(0,Math.floor(t)),a=Math.floor(e/60),s=e%60;return`${String(a).padStart(2,"0")}:${String(s).padStart(2,"0")}`}function gr(t){const e=Math.max(0,t),a=Math.floor(e/60),s=Math.floor(e%60),n=Math.floor(e%1*24);return`${String(a).padStart(2,"0")}:${String(s).padStart(2,"0")}:${String(n).padStart(2,"0")}`}function ha(t){const e=t<1e12?t*1e3:t,a=new Date(e);return Number.isNaN(a.getTime())?"—":a.toLocaleString("ru-RU",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"})}let Pa=null;function F(t){const e=document.getElementById("toast");e&&(e.textContent=t,e.classList.add("is-visible"),Pa!==null&&clearTimeout(Pa),Pa=setTimeout(()=>{e.classList.remove("is-visible"),Pa=null},3200))}function vr(t){const{publicConfig:e}=I,a=e.brandName.trim(),s=e.legalEntity.trim(),n=u(a),r=u(s),o=s.length>0&&s.toLowerCase()!==a.toLowerCase(),d=Ln(e.contactEmail),p=d?u(d):"",f=Pe(e.operatorTelegramUrl),m=Pe(e.operatorMaxUrl);t.innerHTML=`
    <footer class="site-footer">
      <div class="site-footer-inner">
        <div>
          <strong>${n}</strong>${o?` · ${r}`:""}
          ${p?` · <a href="mailto:${p}" style="color: var(--text-secondary); text-decoration: none;">${p}</a>`:""}
        </div>

        <nav class="footer-links" aria-label="Ссылки подвала">
          <a href="/faq" data-link>FAQ</a>
          <a href="/legal/terms" data-link>Пользовательское соглашение</a>
          <a href="/legal/privacy" data-link>Политика конфиденциальности</a>
          <a href="/legal/cookies" data-link>Политика cookie</a>
          ${f?`<a href="${u(f)}" target="_blank" rel="noopener noreferrer">Telegram оператора</a>`:""}
          ${m?`<a href="${u(m)}" target="_blank" rel="noopener noreferrer">MAX оператора</a>`:""}
        </nav>
      </div>
    </footer>
  `}const br={poem:"Стих",song:"Песня",clip:"Видеоклип"};function Ba(t){return br[t]}function yr(t,e){switch(t){case"poem":return e.coefPoem;case"song":return e.coefSong;case"clip":return e.coefClip}}function xr(t){const e=t.trim();if(!e)return 0;const a=e.match(/[\p{L}\p{N}]+(?:[-'][\p{L}\p{N}]+)*/gu);if(!a)return 0;let s=0;for(const n of a)s+=n.length>24?Math.ceil(n.length/20):1;return s}function $s(t,e,a){const s=a.pricingMode??"per_word",n=xr(t),r=n===0?0:Math.max(a.minWords,n),o=yr(e,a),d=a.wordPrice;if(s==="fixed"){let $=Math.max(a.minOrderRub,Math.round(o*100)/100);a.maxOrderRub>0&&($=Math.min(a.maxOrderRub,$));const z=Math.round($*100);return{pricingMode:s,rawWords:n,effectiveWords:r,coef:o,wordPrice:d,totalRub:$,totalKopeks:z,formulaText:`Фикс: ${Ae($)}`}}if(r===0)return{pricingMode:s,rawWords:0,effectiveWords:0,coef:o,wordPrice:d,totalRub:0,totalKopeks:0,formulaText:`0 × ${o} = 0 ₽`};const p=r*d*o,f=Math.round(p*100)/100;let m=Math.max(a.minOrderRub,f);a.maxOrderRub>0&&(m=Math.min(a.maxOrderRub,m));const y=Math.round(m*100),_=`${d===1?`${r}`:`${r} × ${d}`} × ${o} = ${Ae(m)}`;return{pricingMode:s,rawWords:n,effectiveWords:r,coef:o,wordPrice:d,totalRub:m,totalKopeks:y,formulaText:_}}function Ae(t){const e=Math.abs(t-Math.round(t))>.001;return t.toLocaleString("ru-RU",{minimumFractionDigits:e?2:0,maximumFractionDigits:2})+" ₽"}let pa=null;function wr(t,e){pa&&(document.removeEventListener("keydown",pa),pa=null);const a=t.querySelector("#trackSearchInput"),s=a!==null&&document.activeElement===a,n=s?a.selectionStart:null,r=s?a.selectionEnd:null,{publicConfig:o,user:d,currentPath:p,studioSearchQuery:f}=I,m=u(o.brandName),y=p==="/studio",b=(d==null?void 0:d.role)==="admin",_=(k,H,C="")=>`<a href="${k}" data-link class="nav-link ${C} ${p===k?"is-active":""}">${H}</a>`,$=d?Ae(d.balanceRub):"0 ₽";t.innerHTML=`
    <header class="topbar">
      <div class="topbar-left">
        <a class="brand" href="/" data-link aria-label="${m}">
          <svg class="brand-wave-mark" width="28" height="28" viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <!-- Внешний острый контур буквы X (#FFE600 Volt Yellow + тёмный кант для светлой темы) -->
            <path class="brand-mark-x" d="M10 10L28 10L34 22L54 6L41 30L56 32L42 40L52 54L34 54L26 42L10 58L21 36L6 34L20 26L10 10Z" fill="#0B0D12" stroke="#FFE600" stroke-width="3.2" stroke-linejoin="miter" />
            <!-- Диагональная электрическая молния (#FF3300 Inferno Red) -->
            <path class="brand-mark-bolt" d="M47 9L24 31L33 31L16 55L40 33L31 33L47 9Z" fill="#FF3300" />
            <!-- Встроенный восклицательный знак (!) -->
            <g class="brand-mark-bang">
              <path d="M33.5 20.5L39.5 20.5L36.5 34.5L31.5 34.5L33.5 20.5Z" fill="#0B0D12" stroke="#FFE600" stroke-width="1.8" stroke-linejoin="miter" />
              <rect x="30.6" y="37.5" width="5.2" height="5.2" transform="skewX(-8)" fill="#0B0D12" stroke="#FFE600" stroke-width="1.8" />
            </g>
          </svg>
          <span class="brand-name">${m}</span>
        </a>

        <nav class="topbar-nav" aria-label="Основная навигация">
          ${_("/","главная")}
          ${_("/studio","студия")}
          ${_("/account","кабинет")}
          ${_("/faq","faq")}
          ${b?_("/admin","админ","nav-link-admin"):""}
        </nav>
      </div>

      ${y?`
        <div class="topbar-search">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input id="trackSearchInput" type="search" value="${u(f)}" placeholder="Поиск треков..." autocomplete="off" aria-label="Поиск по библиотеке треков" />
        </div>
      `:""}

      <div class="topbar-right">
        <button id="themeToggleBtn" type="button" class="theme-toggle-btn" aria-label="Переключить тему" aria-pressed="${Tt()==="dark"}" title="Сменить тему">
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
          <strong id="headerBalanceAmount">${u($)}</strong>
          <button id="headerTopupBtn" type="button" class="balance-topup-btn">+ Пополнить</button>
        </div>

        ${d?`
          <div class="user-chip">
            <a href="/account" data-link class="user-name-link" title="${u(d.email)}">
              <span class="user-name-text">${u(d.displayName)}</span>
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
      ${d?`
        <div class="mobile-drawer-user">
          <strong class="mobile-drawer-user-name">${u(d.displayName)}</strong>
          <span class="mobile-drawer-user-email">${u(d.email)}</span>
        </div>
      `:""}
      <div class="mobile-drawer-balance">
        <span>Баланс: <strong>${u($)}</strong></span>
        <button id="mobileTopupBtn" type="button" class="balance-topup-btn">+ Пополнить</button>
      </div>
      ${_("/","Главная")}
      ${_("/studio","Студия")}
      ${_("/account","Личный кабинет")}
      ${_("/faq","FAQ")}
      ${b?_("/admin","Админ-панель","nav-link-admin"):""}
    </div>
  `;const z=t.querySelector("#headerTopupBtn");z==null||z.addEventListener("click",()=>{if(!I.user){e.onOpenAuth("login");return}e.onOpenTopup()});const D=t.querySelector("#headerLoginBtn");D==null||D.addEventListener("click",()=>e.onOpenAuth("login"));const ne=t.querySelector("#headerLoginArrowBtn");ne==null||ne.addEventListener("click",()=>e.onOpenAuth("login"));const M=t.querySelector("#headerLogoutBtn");M==null||M.addEventListener("click",async()=>{try{await pe.logout();try{localStorage.removeItem("zvukkadr_timeline_edits_v1")}catch{}I.studioSearchQuery="",Xt(null),F("Вы вышли из аккаунта"),(I.currentPath==="/account"||I.currentPath==="/admin")&&e.onNavigate("/")}catch{F("Не удалось выйти из аккаунта")}});const L=t.querySelector("#trackSearchInput");if(L&&s&&(L.focus({preventScroll:!0}),n!==null&&r!==null))try{L.setSelectionRange(n,r)}catch{}L&&e.onSearchInput&&L.addEventListener("input",()=>{var k;(k=e.onSearchInput)==null||k.call(e,L.value)});const j=t.querySelector("#mobileMenuBtn"),E=t.querySelector("#mobileDrawer");j==null||j.addEventListener("click",()=>{const k=(E==null?void 0:E.classList.toggle("is-open"))??!1;j.setAttribute("aria-expanded",String(k))}),pa=k=>{k.key==="Escape"&&(E!=null&&E.classList.contains("is-open"))&&(E.classList.remove("is-open"),j==null||j.setAttribute("aria-expanded","false"))},document.addEventListener("keydown",pa);const N=t.querySelector("#mobileTopupBtn");N==null||N.addEventListener("click",()=>{if(E==null||E.classList.remove("is-open"),j==null||j.setAttribute("aria-expanded","false"),!I.user){e.onOpenAuth("login");return}e.onOpenTopup()});const g=t.querySelector("#themeToggleBtn");g==null||g.addEventListener("click",()=>{const k=cr();g.setAttribute("aria-pressed",String(k==="dark")),or(g)})}function kr(t,e={}){var b,_;const{publicConfig:a,user:s}=I,n=e.paymentUrl||a.paymentUrl,r=Pe(n),o=Pe(a.operatorTelegramUrl),d=Pe(a.operatorMaxUrl),p=e.balanceKopeks!==void 0?e.balanceKopeks/100:(s==null?void 0:s.balanceRub)??0,f=e.requiredKopeks!==void 0?e.requiredKopeks/100:null;t.innerHTML=`
    <div id="topupModalBackdrop" class="modal-backdrop is-open" role="dialog" aria-modal="true" aria-labelledby="topupModalTitle">
      <div class="modal-dialog modal-dialog-sm">
        <div class="modal-head">
          <div>
            <h2 id="topupModalTitle">Пополнение баланса</h2>
            <p>Текущий баланс: <strong>${u(Ae(p))}</strong></p>
          </div>
          <button id="closeTopupModalBtn" type="button" class="modal-close" aria-label="Закрыть окно">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        ${f!==null?`<div class="form-error">Для этого заказа требуется ${u(Ae(f))}. Пополните баланс, чтобы продолжить.</div>`:""}

        <div class="card" style="padding: 14px; gap: 10px; background: var(--bg-elevated);">
          <div style="font-size: 13px; color: var(--text-secondary); line-height: 1.5;">
            ${u(a.paymentHint)}
          </div>
        </div>

        <div class="form-stack">
          ${r?`<a href="${u(r)}" target="_blank" rel="noopener noreferrer" class="btn-generate" style="text-decoration: none;">Перейти к оплате</a>`:""}
          ${o?`<a href="${u(o)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost" style="text-decoration: none; height: 40px;">Написать оператору в Telegram</a>`:""}
          ${d?`<a href="${u(d)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost" style="text-decoration: none; height: 40px;">Написать оператору в MAX</a>`:""}
        </div>
      </div>
    </div>
  `;const m=()=>{t.innerHTML="",document.removeEventListener("keydown",y)},y=$=>{$.key==="Escape"&&m()};return document.addEventListener("keydown",y),(b=t.querySelector("#closeTopupModalBtn"))==null||b.addEventListener("click",m),(_=t.querySelector("#topupModalBackdrop"))==null||_.addEventListener("click",$=>{$.target===$.currentTarget&&m()}),m}var se;(function(t){t.assertEqual=n=>{};function e(n){}t.assertIs=e;function a(n){throw new Error}t.assertNever=a,t.arrayToEnum=n=>{const r={};for(const o of n)r[o]=o;return r},t.getValidEnumValues=n=>{const r=t.objectKeys(n).filter(d=>typeof n[n[d]]!="number"),o={};for(const d of r)o[d]=n[d];return t.objectValues(o)},t.objectValues=n=>t.objectKeys(n).map(function(r){return n[r]}),t.objectKeys=typeof Object.keys=="function"?n=>Object.keys(n):n=>{const r=[];for(const o in n)Object.prototype.hasOwnProperty.call(n,o)&&r.push(o);return r},t.find=(n,r)=>{for(const o of n)if(r(o))return o},t.isInteger=typeof Number.isInteger=="function"?n=>Number.isInteger(n):n=>typeof n=="number"&&Number.isFinite(n)&&Math.floor(n)===n;function s(n,r=" | "){return n.map(o=>typeof o=="string"?`'${o}'`:o).join(r)}t.joinValues=s,t.jsonStringifyReplacer=(n,r)=>typeof r=="bigint"?r.toString():r})(se||(se={}));var nn;(function(t){t.mergeShapes=(e,a)=>({...e,...a})})(nn||(nn={}));const O=se.arrayToEnum(["string","nan","number","integer","float","boolean","date","bigint","symbol","function","undefined","null","array","object","unknown","promise","void","never","map","set"]),wt=t=>{switch(typeof t){case"undefined":return O.undefined;case"string":return O.string;case"number":return Number.isNaN(t)?O.nan:O.number;case"boolean":return O.boolean;case"function":return O.function;case"bigint":return O.bigint;case"symbol":return O.symbol;case"object":return Array.isArray(t)?O.array:t===null?O.null:t.then&&typeof t.then=="function"&&t.catch&&typeof t.catch=="function"?O.promise:typeof Map<"u"&&t instanceof Map?O.map:typeof Set<"u"&&t instanceof Set?O.set:typeof Date<"u"&&t instanceof Date?O.date:O.object;default:return O.unknown}},w=se.arrayToEnum(["invalid_type","invalid_literal","custom","invalid_union","invalid_union_discriminator","invalid_enum_value","unrecognized_keys","invalid_arguments","invalid_return_type","invalid_date","invalid_string","too_small","too_big","invalid_intersection_types","not_multiple_of","not_finite"]);class pt extends Error{get errors(){return this.issues}constructor(e){super(),this.issues=[],this.addIssue=s=>{this.issues=[...this.issues,s]},this.addIssues=(s=[])=>{this.issues=[...this.issues,...s]};const a=new.target.prototype;Object.setPrototypeOf?Object.setPrototypeOf(this,a):this.__proto__=a,this.name="ZodError",this.issues=e}format(e){const a=e||function(r){return r.message},s={_errors:[]},n=r=>{for(const o of r.issues)if(o.code==="invalid_union")o.unionErrors.map(n);else if(o.code==="invalid_return_type")n(o.returnTypeError);else if(o.code==="invalid_arguments")n(o.argumentsError);else if(o.path.length===0)s._errors.push(a(o));else{let d=s,p=0;for(;p<o.path.length;){const f=o.path[p];p===o.path.length-1?(d[f]=d[f]||{_errors:[]},d[f]._errors.push(a(o))):d[f]=d[f]||{_errors:[]},d=d[f],p++}}};return n(this),s}static assert(e){if(!(e instanceof pt))throw new Error(`Not a ZodError: ${e}`)}toString(){return this.message}get message(){return JSON.stringify(this.issues,se.jsonStringifyReplacer,2)}get isEmpty(){return this.issues.length===0}flatten(e=a=>a.message){const a={},s=[];for(const n of this.issues)if(n.path.length>0){const r=n.path[0];a[r]=a[r]||[],a[r].push(e(n))}else s.push(e(n));return{formErrors:s,fieldErrors:a}}get formErrors(){return this.flatten()}}pt.create=t=>new pt(t);const gs=(t,e)=>{let a;switch(t.code){case w.invalid_type:t.received===O.undefined?a="Required":a=`Expected ${t.expected}, received ${t.received}`;break;case w.invalid_literal:a=`Invalid literal value, expected ${JSON.stringify(t.expected,se.jsonStringifyReplacer)}`;break;case w.unrecognized_keys:a=`Unrecognized key(s) in object: ${se.joinValues(t.keys,", ")}`;break;case w.invalid_union:a="Invalid input";break;case w.invalid_union_discriminator:a=`Invalid discriminator value. Expected ${se.joinValues(t.options)}`;break;case w.invalid_enum_value:a=`Invalid enum value. Expected ${se.joinValues(t.options)}, received '${t.received}'`;break;case w.invalid_arguments:a="Invalid function arguments";break;case w.invalid_return_type:a="Invalid function return type";break;case w.invalid_date:a="Invalid date";break;case w.invalid_string:typeof t.validation=="object"?"includes"in t.validation?(a=`Invalid input: must include "${t.validation.includes}"`,typeof t.validation.position=="number"&&(a=`${a} at one or more positions greater than or equal to ${t.validation.position}`)):"startsWith"in t.validation?a=`Invalid input: must start with "${t.validation.startsWith}"`:"endsWith"in t.validation?a=`Invalid input: must end with "${t.validation.endsWith}"`:se.assertNever(t.validation):t.validation!=="regex"?a=`Invalid ${t.validation}`:a="Invalid";break;case w.too_small:t.type==="array"?a=`Array must contain ${t.exact?"exactly":t.inclusive?"at least":"more than"} ${t.minimum} element(s)`:t.type==="string"?a=`String must contain ${t.exact?"exactly":t.inclusive?"at least":"over"} ${t.minimum} character(s)`:t.type==="number"?a=`Number must be ${t.exact?"exactly equal to ":t.inclusive?"greater than or equal to ":"greater than "}${t.minimum}`:t.type==="bigint"?a=`Number must be ${t.exact?"exactly equal to ":t.inclusive?"greater than or equal to ":"greater than "}${t.minimum}`:t.type==="date"?a=`Date must be ${t.exact?"exactly equal to ":t.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(t.minimum))}`:a="Invalid input";break;case w.too_big:t.type==="array"?a=`Array must contain ${t.exact?"exactly":t.inclusive?"at most":"less than"} ${t.maximum} element(s)`:t.type==="string"?a=`String must contain ${t.exact?"exactly":t.inclusive?"at most":"under"} ${t.maximum} character(s)`:t.type==="number"?a=`Number must be ${t.exact?"exactly":t.inclusive?"less than or equal to":"less than"} ${t.maximum}`:t.type==="bigint"?a=`BigInt must be ${t.exact?"exactly":t.inclusive?"less than or equal to":"less than"} ${t.maximum}`:t.type==="date"?a=`Date must be ${t.exact?"exactly":t.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(t.maximum))}`:a="Invalid input";break;case w.custom:a="Invalid input";break;case w.invalid_intersection_types:a="Intersection results could not be merged";break;case w.not_multiple_of:a=`Number must be a multiple of ${t.multipleOf}`;break;case w.not_finite:a="Number must be finite";break;default:a=e.defaultError,se.assertNever(t)}return{message:a}};let _r=gs;function Sr(){return _r}const Tr=t=>{const{data:e,path:a,errorMaps:s,issueData:n}=t,r=[...a,...n.path||[]],o={...n,path:r};if(n.message!==void 0)return{...n,path:r,message:n.message};let d="";const p=s.filter(f=>!!f).slice().reverse();for(const f of p)d=f(o,{data:e,defaultError:d}).message;return{...n,path:r,message:d}};function T(t,e){const a=Sr(),s=Tr({issueData:e,data:t.data,path:t.path,errorMaps:[t.common.contextualErrorMap,t.schemaErrorMap,a,a===gs?void 0:gs].filter(n=>!!n)});t.common.issues.push(s)}class De{constructor(){this.value="valid"}dirty(){this.value==="valid"&&(this.value="dirty")}abort(){this.value!=="aborted"&&(this.value="aborted")}static mergeArray(e,a){const s=[];for(const n of a){if(n.status==="aborted")return Z;n.status==="dirty"&&e.dirty(),s.push(n.value)}return{status:e.value,value:s}}static async mergeObjectAsync(e,a){const s=[];for(const n of a){const r=await n.key,o=await n.value;s.push({key:r,value:o})}return De.mergeObjectSync(e,s)}static mergeObjectSync(e,a){const s={};for(const n of a){const{key:r,value:o}=n;if(r.status==="aborted"||o.status==="aborted")return Z;r.status==="dirty"&&e.dirty(),o.status==="dirty"&&e.dirty(),r.value!=="__proto__"&&(typeof o.value<"u"||n.alwaysSet)&&(s[r.value]=o.value)}return{status:e.value,value:s}}}const Z=Object.freeze({status:"aborted"}),fa=t=>({status:"dirty",value:t}),He=t=>({status:"valid",value:t}),rn=t=>t.status==="aborted",on=t=>t.status==="dirty",Yt=t=>t.status==="valid",Ia=t=>typeof Promise<"u"&&t instanceof Promise;var P;(function(t){t.errToObj=e=>typeof e=="string"?{message:e}:e||{},t.toString=e=>typeof e=="string"?e:e==null?void 0:e.message})(P||(P={}));class $t{constructor(e,a,s,n){this._cachedPath=[],this.parent=e,this.data=a,this._path=s,this._key=n}get path(){return this._cachedPath.length||(Array.isArray(this._key)?this._cachedPath.push(...this._path,...this._key):this._cachedPath.push(...this._path,this._key)),this._cachedPath}}const ln=(t,e)=>{if(Yt(e))return{success:!0,data:e.value};if(!t.common.issues.length)throw new Error("Validation failed but no issues detected.");return{success:!1,get error(){if(this._error)return this._error;const a=new pt(t.common.issues);return this._error=a,this._error}}};function K(t){if(!t)return{};const{errorMap:e,invalid_type_error:a,required_error:s,description:n}=t;if(e&&(a||s))throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);return e?{errorMap:e,description:n}:{errorMap:(o,d)=>{const{message:p}=t;return o.code==="invalid_enum_value"?{message:p??d.defaultError}:typeof d.data>"u"?{message:p??s??d.defaultError}:o.code!=="invalid_type"?{message:d.defaultError}:{message:p??a??d.defaultError}},description:n}}class ae{get description(){return this._def.description}_getType(e){return wt(e.data)}_getOrReturnCtx(e,a){return a||{common:e.parent.common,data:e.data,parsedType:wt(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}_processInputParams(e){return{status:new De,ctx:{common:e.parent.common,data:e.data,parsedType:wt(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}}_parseSync(e){const a=this._parse(e);if(Ia(a))throw new Error("Synchronous parse encountered promise.");return a}_parseAsync(e){const a=this._parse(e);return Promise.resolve(a)}parse(e,a){const s=this.safeParse(e,a);if(s.success)return s.data;throw s.error}safeParse(e,a){const s={common:{issues:[],async:(a==null?void 0:a.async)??!1,contextualErrorMap:a==null?void 0:a.errorMap},path:(a==null?void 0:a.path)||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:wt(e)},n=this._parseSync({data:e,path:s.path,parent:s});return ln(s,n)}"~validate"(e){var s,n;const a={common:{issues:[],async:!!this["~standard"].async},path:[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:wt(e)};if(!this["~standard"].async)try{const r=this._parseSync({data:e,path:[],parent:a});return Yt(r)?{value:r.value}:{issues:a.common.issues}}catch(r){(n=(s=r==null?void 0:r.message)==null?void 0:s.toLowerCase())!=null&&n.includes("encountered")&&(this["~standard"].async=!0),a.common={issues:[],async:!0}}return this._parseAsync({data:e,path:[],parent:a}).then(r=>Yt(r)?{value:r.value}:{issues:a.common.issues})}async parseAsync(e,a){const s=await this.safeParseAsync(e,a);if(s.success)return s.data;throw s.error}async safeParseAsync(e,a){const s={common:{issues:[],contextualErrorMap:a==null?void 0:a.errorMap,async:!0},path:(a==null?void 0:a.path)||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:wt(e)},n=this._parse({data:e,path:s.path,parent:s}),r=await(Ia(n)?n:Promise.resolve(n));return ln(s,r)}refine(e,a){const s=n=>typeof a=="string"||typeof a>"u"?{message:a}:typeof a=="function"?a(n):a;return this._refinement((n,r)=>{const o=e(n),d=()=>r.addIssue({code:w.custom,...s(n)});return typeof Promise<"u"&&o instanceof Promise?o.then(p=>p?!0:(d(),!1)):o?!0:(d(),!1)})}refinement(e,a){return this._refinement((s,n)=>e(s)?!0:(n.addIssue(typeof a=="function"?a(s,n):a),!1))}_refinement(e){return new ea({schema:this,typeName:V.ZodEffects,effect:{type:"refinement",refinement:e}})}superRefine(e){return this._refinement(e)}constructor(e){this.spa=this.safeParseAsync,this._def=e,this.parse=this.parse.bind(this),this.safeParse=this.safeParse.bind(this),this.parseAsync=this.parseAsync.bind(this),this.safeParseAsync=this.safeParseAsync.bind(this),this.spa=this.spa.bind(this),this.refine=this.refine.bind(this),this.refinement=this.refinement.bind(this),this.superRefine=this.superRefine.bind(this),this.optional=this.optional.bind(this),this.nullable=this.nullable.bind(this),this.nullish=this.nullish.bind(this),this.array=this.array.bind(this),this.promise=this.promise.bind(this),this.or=this.or.bind(this),this.and=this.and.bind(this),this.transform=this.transform.bind(this),this.brand=this.brand.bind(this),this.default=this.default.bind(this),this.catch=this.catch.bind(this),this.describe=this.describe.bind(this),this.pipe=this.pipe.bind(this),this.readonly=this.readonly.bind(this),this.isNullable=this.isNullable.bind(this),this.isOptional=this.isOptional.bind(this),this["~standard"]={version:1,vendor:"zod",validate:a=>this["~validate"](a)}}optional(){return St.create(this,this._def)}nullable(){return ta.create(this,this._def)}nullish(){return this.nullable().optional()}array(){return it.create(this)}promise(){return Ua.create(this,this._def)}or(e){return Fa.create([this,e],this._def)}and(e){return ja.create(this,e,this._def)}transform(e){return new ea({...K(this._def),schema:this,typeName:V.ZodEffects,effect:{type:"transform",transform:e}})}default(e){const a=typeof e=="function"?e:()=>e;return new xs({...K(this._def),innerType:this,defaultValue:a,typeName:V.ZodDefault})}brand(){return new Gr({typeName:V.ZodBranded,type:this,...K(this._def)})}catch(e){const a=typeof e=="function"?e:()=>e;return new ws({...K(this._def),innerType:this,catchValue:a,typeName:V.ZodCatch})}describe(e){const a=this.constructor;return new a({...this._def,description:e})}pipe(e){return Ms.create(this,e)}readonly(){return ks.create(this)}isOptional(){return this.safeParse(void 0).success}isNullable(){return this.safeParse(null).success}}const $r=/^c[^\s-]{8,}$/i,Mr=/^[0-9a-z]+$/,Lr=/^[0-9A-HJKMNP-TV-Z]{26}$/i,Er=/^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,Cr=/^[a-z0-9_-]{21}$/i,Ar=/^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/,Rr=/^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,Or=/^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i,Pr="^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";let us;const qr=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,Br=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/,Ir=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/,Nr=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,Fr=/^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,jr=/^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/,En="((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",Ur=new RegExp(`^${En}$`);function Cn(t){let e="[0-5]\\d";t.precision?e=`${e}\\.\\d{${t.precision}}`:t.precision==null&&(e=`${e}(\\.\\d+)?`);const a=t.precision?"+":"?";return`([01]\\d|2[0-3]):[0-5]\\d(:${e})${a}`}function Dr(t){return new RegExp(`^${Cn(t)}$`)}function Zr(t){let e=`${En}T${Cn(t)}`;const a=[];return a.push(t.local?"Z?":"Z"),t.offset&&a.push("([+-]\\d{2}:?\\d{2})"),e=`${e}(${a.join("|")})`,new RegExp(`^${e}$`)}function Vr(t,e){return!!((e==="v4"||!e)&&qr.test(t)||(e==="v6"||!e)&&Ir.test(t))}function zr(t,e){if(!Ar.test(t))return!1;try{const[a]=t.split(".");if(!a)return!1;const s=a.replace(/-/g,"+").replace(/_/g,"/").padEnd(a.length+(4-a.length%4)%4,"="),n=JSON.parse(atob(s));return!(typeof n!="object"||n===null||"typ"in n&&(n==null?void 0:n.typ)!=="JWT"||!n.alg||e&&n.alg!==e)}catch{return!1}}function Hr(t,e){return!!((e==="v4"||!e)&&Br.test(t)||(e==="v6"||!e)&&Nr.test(t))}class kt extends ae{_parse(e){if(this._def.coerce&&(e.data=String(e.data)),this._getType(e)!==O.string){const r=this._getOrReturnCtx(e);return T(r,{code:w.invalid_type,expected:O.string,received:r.parsedType}),Z}const s=new De;let n;for(const r of this._def.checks)if(r.kind==="min")e.data.length<r.value&&(n=this._getOrReturnCtx(e,n),T(n,{code:w.too_small,minimum:r.value,type:"string",inclusive:!0,exact:!1,message:r.message}),s.dirty());else if(r.kind==="max")e.data.length>r.value&&(n=this._getOrReturnCtx(e,n),T(n,{code:w.too_big,maximum:r.value,type:"string",inclusive:!0,exact:!1,message:r.message}),s.dirty());else if(r.kind==="length"){const o=e.data.length>r.value,d=e.data.length<r.value;(o||d)&&(n=this._getOrReturnCtx(e,n),o?T(n,{code:w.too_big,maximum:r.value,type:"string",inclusive:!0,exact:!0,message:r.message}):d&&T(n,{code:w.too_small,minimum:r.value,type:"string",inclusive:!0,exact:!0,message:r.message}),s.dirty())}else if(r.kind==="email")Or.test(e.data)||(n=this._getOrReturnCtx(e,n),T(n,{validation:"email",code:w.invalid_string,message:r.message}),s.dirty());else if(r.kind==="emoji")us||(us=new RegExp(Pr,"u")),us.test(e.data)||(n=this._getOrReturnCtx(e,n),T(n,{validation:"emoji",code:w.invalid_string,message:r.message}),s.dirty());else if(r.kind==="uuid")Er.test(e.data)||(n=this._getOrReturnCtx(e,n),T(n,{validation:"uuid",code:w.invalid_string,message:r.message}),s.dirty());else if(r.kind==="nanoid")Cr.test(e.data)||(n=this._getOrReturnCtx(e,n),T(n,{validation:"nanoid",code:w.invalid_string,message:r.message}),s.dirty());else if(r.kind==="cuid")$r.test(e.data)||(n=this._getOrReturnCtx(e,n),T(n,{validation:"cuid",code:w.invalid_string,message:r.message}),s.dirty());else if(r.kind==="cuid2")Mr.test(e.data)||(n=this._getOrReturnCtx(e,n),T(n,{validation:"cuid2",code:w.invalid_string,message:r.message}),s.dirty());else if(r.kind==="ulid")Lr.test(e.data)||(n=this._getOrReturnCtx(e,n),T(n,{validation:"ulid",code:w.invalid_string,message:r.message}),s.dirty());else if(r.kind==="url")try{new URL(e.data)}catch{n=this._getOrReturnCtx(e,n),T(n,{validation:"url",code:w.invalid_string,message:r.message}),s.dirty()}else r.kind==="regex"?(r.regex.lastIndex=0,r.regex.test(e.data)||(n=this._getOrReturnCtx(e,n),T(n,{validation:"regex",code:w.invalid_string,message:r.message}),s.dirty())):r.kind==="trim"?e.data=e.data.trim():r.kind==="includes"?e.data.includes(r.value,r.position)||(n=this._getOrReturnCtx(e,n),T(n,{code:w.invalid_string,validation:{includes:r.value,position:r.position},message:r.message}),s.dirty()):r.kind==="toLowerCase"?e.data=e.data.toLowerCase():r.kind==="toUpperCase"?e.data=e.data.toUpperCase():r.kind==="startsWith"?e.data.startsWith(r.value)||(n=this._getOrReturnCtx(e,n),T(n,{code:w.invalid_string,validation:{startsWith:r.value},message:r.message}),s.dirty()):r.kind==="endsWith"?e.data.endsWith(r.value)||(n=this._getOrReturnCtx(e,n),T(n,{code:w.invalid_string,validation:{endsWith:r.value},message:r.message}),s.dirty()):r.kind==="datetime"?Zr(r).test(e.data)||(n=this._getOrReturnCtx(e,n),T(n,{code:w.invalid_string,validation:"datetime",message:r.message}),s.dirty()):r.kind==="date"?Ur.test(e.data)||(n=this._getOrReturnCtx(e,n),T(n,{code:w.invalid_string,validation:"date",message:r.message}),s.dirty()):r.kind==="time"?Dr(r).test(e.data)||(n=this._getOrReturnCtx(e,n),T(n,{code:w.invalid_string,validation:"time",message:r.message}),s.dirty()):r.kind==="duration"?Rr.test(e.data)||(n=this._getOrReturnCtx(e,n),T(n,{validation:"duration",code:w.invalid_string,message:r.message}),s.dirty()):r.kind==="ip"?Vr(e.data,r.version)||(n=this._getOrReturnCtx(e,n),T(n,{validation:"ip",code:w.invalid_string,message:r.message}),s.dirty()):r.kind==="jwt"?zr(e.data,r.alg)||(n=this._getOrReturnCtx(e,n),T(n,{validation:"jwt",code:w.invalid_string,message:r.message}),s.dirty()):r.kind==="cidr"?Hr(e.data,r.version)||(n=this._getOrReturnCtx(e,n),T(n,{validation:"cidr",code:w.invalid_string,message:r.message}),s.dirty()):r.kind==="base64"?Fr.test(e.data)||(n=this._getOrReturnCtx(e,n),T(n,{validation:"base64",code:w.invalid_string,message:r.message}),s.dirty()):r.kind==="base64url"?jr.test(e.data)||(n=this._getOrReturnCtx(e,n),T(n,{validation:"base64url",code:w.invalid_string,message:r.message}),s.dirty()):se.assertNever(r);return{status:s.value,value:e.data}}_regex(e,a,s){return this.refinement(n=>e.test(n),{validation:a,code:w.invalid_string,...P.errToObj(s)})}_addCheck(e){return new kt({...this._def,checks:[...this._def.checks,e]})}email(e){return this._addCheck({kind:"email",...P.errToObj(e)})}url(e){return this._addCheck({kind:"url",...P.errToObj(e)})}emoji(e){return this._addCheck({kind:"emoji",...P.errToObj(e)})}uuid(e){return this._addCheck({kind:"uuid",...P.errToObj(e)})}nanoid(e){return this._addCheck({kind:"nanoid",...P.errToObj(e)})}cuid(e){return this._addCheck({kind:"cuid",...P.errToObj(e)})}cuid2(e){return this._addCheck({kind:"cuid2",...P.errToObj(e)})}ulid(e){return this._addCheck({kind:"ulid",...P.errToObj(e)})}base64(e){return this._addCheck({kind:"base64",...P.errToObj(e)})}base64url(e){return this._addCheck({kind:"base64url",...P.errToObj(e)})}jwt(e){return this._addCheck({kind:"jwt",...P.errToObj(e)})}ip(e){return this._addCheck({kind:"ip",...P.errToObj(e)})}cidr(e){return this._addCheck({kind:"cidr",...P.errToObj(e)})}datetime(e){return typeof e=="string"?this._addCheck({kind:"datetime",precision:null,offset:!1,local:!1,message:e}):this._addCheck({kind:"datetime",precision:typeof(e==null?void 0:e.precision)>"u"?null:e==null?void 0:e.precision,offset:(e==null?void 0:e.offset)??!1,local:(e==null?void 0:e.local)??!1,...P.errToObj(e==null?void 0:e.message)})}date(e){return this._addCheck({kind:"date",message:e})}time(e){return typeof e=="string"?this._addCheck({kind:"time",precision:null,message:e}):this._addCheck({kind:"time",precision:typeof(e==null?void 0:e.precision)>"u"?null:e==null?void 0:e.precision,...P.errToObj(e==null?void 0:e.message)})}duration(e){return this._addCheck({kind:"duration",...P.errToObj(e)})}regex(e,a){return this._addCheck({kind:"regex",regex:e,...P.errToObj(a)})}includes(e,a){return this._addCheck({kind:"includes",value:e,position:a==null?void 0:a.position,...P.errToObj(a==null?void 0:a.message)})}startsWith(e,a){return this._addCheck({kind:"startsWith",value:e,...P.errToObj(a)})}endsWith(e,a){return this._addCheck({kind:"endsWith",value:e,...P.errToObj(a)})}min(e,a){return this._addCheck({kind:"min",value:e,...P.errToObj(a)})}max(e,a){return this._addCheck({kind:"max",value:e,...P.errToObj(a)})}length(e,a){return this._addCheck({kind:"length",value:e,...P.errToObj(a)})}nonempty(e){return this.min(1,P.errToObj(e))}trim(){return new kt({...this._def,checks:[...this._def.checks,{kind:"trim"}]})}toLowerCase(){return new kt({...this._def,checks:[...this._def.checks,{kind:"toLowerCase"}]})}toUpperCase(){return new kt({...this._def,checks:[...this._def.checks,{kind:"toUpperCase"}]})}get isDatetime(){return!!this._def.checks.find(e=>e.kind==="datetime")}get isDate(){return!!this._def.checks.find(e=>e.kind==="date")}get isTime(){return!!this._def.checks.find(e=>e.kind==="time")}get isDuration(){return!!this._def.checks.find(e=>e.kind==="duration")}get isEmail(){return!!this._def.checks.find(e=>e.kind==="email")}get isURL(){return!!this._def.checks.find(e=>e.kind==="url")}get isEmoji(){return!!this._def.checks.find(e=>e.kind==="emoji")}get isUUID(){return!!this._def.checks.find(e=>e.kind==="uuid")}get isNANOID(){return!!this._def.checks.find(e=>e.kind==="nanoid")}get isCUID(){return!!this._def.checks.find(e=>e.kind==="cuid")}get isCUID2(){return!!this._def.checks.find(e=>e.kind==="cuid2")}get isULID(){return!!this._def.checks.find(e=>e.kind==="ulid")}get isIP(){return!!this._def.checks.find(e=>e.kind==="ip")}get isCIDR(){return!!this._def.checks.find(e=>e.kind==="cidr")}get isBase64(){return!!this._def.checks.find(e=>e.kind==="base64")}get isBase64url(){return!!this._def.checks.find(e=>e.kind==="base64url")}get minLength(){let e=null;for(const a of this._def.checks)a.kind==="min"&&(e===null||a.value>e)&&(e=a.value);return e}get maxLength(){let e=null;for(const a of this._def.checks)a.kind==="max"&&(e===null||a.value<e)&&(e=a.value);return e}}kt.create=t=>new kt({checks:[],typeName:V.ZodString,coerce:(t==null?void 0:t.coerce)??!1,...K(t)});function Wr(t,e){const a=(t.toString().split(".")[1]||"").length,s=(e.toString().split(".")[1]||"").length,n=a>s?a:s,r=Number.parseInt(t.toFixed(n).replace(".","")),o=Number.parseInt(e.toFixed(n).replace(".",""));return r%o/10**n}class Jt extends ae{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte,this.step=this.multipleOf}_parse(e){if(this._def.coerce&&(e.data=Number(e.data)),this._getType(e)!==O.number){const r=this._getOrReturnCtx(e);return T(r,{code:w.invalid_type,expected:O.number,received:r.parsedType}),Z}let s;const n=new De;for(const r of this._def.checks)r.kind==="int"?se.isInteger(e.data)||(s=this._getOrReturnCtx(e,s),T(s,{code:w.invalid_type,expected:"integer",received:"float",message:r.message}),n.dirty()):r.kind==="min"?(r.inclusive?e.data<r.value:e.data<=r.value)&&(s=this._getOrReturnCtx(e,s),T(s,{code:w.too_small,minimum:r.value,type:"number",inclusive:r.inclusive,exact:!1,message:r.message}),n.dirty()):r.kind==="max"?(r.inclusive?e.data>r.value:e.data>=r.value)&&(s=this._getOrReturnCtx(e,s),T(s,{code:w.too_big,maximum:r.value,type:"number",inclusive:r.inclusive,exact:!1,message:r.message}),n.dirty()):r.kind==="multipleOf"?Wr(e.data,r.value)!==0&&(s=this._getOrReturnCtx(e,s),T(s,{code:w.not_multiple_of,multipleOf:r.value,message:r.message}),n.dirty()):r.kind==="finite"?Number.isFinite(e.data)||(s=this._getOrReturnCtx(e,s),T(s,{code:w.not_finite,message:r.message}),n.dirty()):se.assertNever(r);return{status:n.value,value:e.data}}gte(e,a){return this.setLimit("min",e,!0,P.toString(a))}gt(e,a){return this.setLimit("min",e,!1,P.toString(a))}lte(e,a){return this.setLimit("max",e,!0,P.toString(a))}lt(e,a){return this.setLimit("max",e,!1,P.toString(a))}setLimit(e,a,s,n){return new Jt({...this._def,checks:[...this._def.checks,{kind:e,value:a,inclusive:s,message:P.toString(n)}]})}_addCheck(e){return new Jt({...this._def,checks:[...this._def.checks,e]})}int(e){return this._addCheck({kind:"int",message:P.toString(e)})}positive(e){return this._addCheck({kind:"min",value:0,inclusive:!1,message:P.toString(e)})}negative(e){return this._addCheck({kind:"max",value:0,inclusive:!1,message:P.toString(e)})}nonpositive(e){return this._addCheck({kind:"max",value:0,inclusive:!0,message:P.toString(e)})}nonnegative(e){return this._addCheck({kind:"min",value:0,inclusive:!0,message:P.toString(e)})}multipleOf(e,a){return this._addCheck({kind:"multipleOf",value:e,message:P.toString(a)})}finite(e){return this._addCheck({kind:"finite",message:P.toString(e)})}safe(e){return this._addCheck({kind:"min",inclusive:!0,value:Number.MIN_SAFE_INTEGER,message:P.toString(e)})._addCheck({kind:"max",inclusive:!0,value:Number.MAX_SAFE_INTEGER,message:P.toString(e)})}get minValue(){let e=null;for(const a of this._def.checks)a.kind==="min"&&(e===null||a.value>e)&&(e=a.value);return e}get maxValue(){let e=null;for(const a of this._def.checks)a.kind==="max"&&(e===null||a.value<e)&&(e=a.value);return e}get isInt(){return!!this._def.checks.find(e=>e.kind==="int"||e.kind==="multipleOf"&&se.isInteger(e.value))}get isFinite(){let e=null,a=null;for(const s of this._def.checks){if(s.kind==="finite"||s.kind==="int"||s.kind==="multipleOf")return!0;s.kind==="min"?(a===null||s.value>a)&&(a=s.value):s.kind==="max"&&(e===null||s.value<e)&&(e=s.value)}return Number.isFinite(a)&&Number.isFinite(e)}}Jt.create=t=>new Jt({checks:[],typeName:V.ZodNumber,coerce:(t==null?void 0:t.coerce)||!1,...K(t)});class ba extends ae{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte}_parse(e){if(this._def.coerce)try{e.data=BigInt(e.data)}catch{return this._getInvalidInput(e)}if(this._getType(e)!==O.bigint)return this._getInvalidInput(e);let s;const n=new De;for(const r of this._def.checks)r.kind==="min"?(r.inclusive?e.data<r.value:e.data<=r.value)&&(s=this._getOrReturnCtx(e,s),T(s,{code:w.too_small,type:"bigint",minimum:r.value,inclusive:r.inclusive,message:r.message}),n.dirty()):r.kind==="max"?(r.inclusive?e.data>r.value:e.data>=r.value)&&(s=this._getOrReturnCtx(e,s),T(s,{code:w.too_big,type:"bigint",maximum:r.value,inclusive:r.inclusive,message:r.message}),n.dirty()):r.kind==="multipleOf"?e.data%r.value!==BigInt(0)&&(s=this._getOrReturnCtx(e,s),T(s,{code:w.not_multiple_of,multipleOf:r.value,message:r.message}),n.dirty()):se.assertNever(r);return{status:n.value,value:e.data}}_getInvalidInput(e){const a=this._getOrReturnCtx(e);return T(a,{code:w.invalid_type,expected:O.bigint,received:a.parsedType}),Z}gte(e,a){return this.setLimit("min",e,!0,P.toString(a))}gt(e,a){return this.setLimit("min",e,!1,P.toString(a))}lte(e,a){return this.setLimit("max",e,!0,P.toString(a))}lt(e,a){return this.setLimit("max",e,!1,P.toString(a))}setLimit(e,a,s,n){return new ba({...this._def,checks:[...this._def.checks,{kind:e,value:a,inclusive:s,message:P.toString(n)}]})}_addCheck(e){return new ba({...this._def,checks:[...this._def.checks,e]})}positive(e){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!1,message:P.toString(e)})}negative(e){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!1,message:P.toString(e)})}nonpositive(e){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!0,message:P.toString(e)})}nonnegative(e){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!0,message:P.toString(e)})}multipleOf(e,a){return this._addCheck({kind:"multipleOf",value:e,message:P.toString(a)})}get minValue(){let e=null;for(const a of this._def.checks)a.kind==="min"&&(e===null||a.value>e)&&(e=a.value);return e}get maxValue(){let e=null;for(const a of this._def.checks)a.kind==="max"&&(e===null||a.value<e)&&(e=a.value);return e}}ba.create=t=>new ba({checks:[],typeName:V.ZodBigInt,coerce:(t==null?void 0:t.coerce)??!1,...K(t)});class vs extends ae{_parse(e){if(this._def.coerce&&(e.data=!!e.data),this._getType(e)!==O.boolean){const s=this._getOrReturnCtx(e);return T(s,{code:w.invalid_type,expected:O.boolean,received:s.parsedType}),Z}return He(e.data)}}vs.create=t=>new vs({typeName:V.ZodBoolean,coerce:(t==null?void 0:t.coerce)||!1,...K(t)});class Na extends ae{_parse(e){if(this._def.coerce&&(e.data=new Date(e.data)),this._getType(e)!==O.date){const r=this._getOrReturnCtx(e);return T(r,{code:w.invalid_type,expected:O.date,received:r.parsedType}),Z}if(Number.isNaN(e.data.getTime())){const r=this._getOrReturnCtx(e);return T(r,{code:w.invalid_date}),Z}const s=new De;let n;for(const r of this._def.checks)r.kind==="min"?e.data.getTime()<r.value&&(n=this._getOrReturnCtx(e,n),T(n,{code:w.too_small,message:r.message,inclusive:!0,exact:!1,minimum:r.value,type:"date"}),s.dirty()):r.kind==="max"?e.data.getTime()>r.value&&(n=this._getOrReturnCtx(e,n),T(n,{code:w.too_big,message:r.message,inclusive:!0,exact:!1,maximum:r.value,type:"date"}),s.dirty()):se.assertNever(r);return{status:s.value,value:new Date(e.data.getTime())}}_addCheck(e){return new Na({...this._def,checks:[...this._def.checks,e]})}min(e,a){return this._addCheck({kind:"min",value:e.getTime(),message:P.toString(a)})}max(e,a){return this._addCheck({kind:"max",value:e.getTime(),message:P.toString(a)})}get minDate(){let e=null;for(const a of this._def.checks)a.kind==="min"&&(e===null||a.value>e)&&(e=a.value);return e!=null?new Date(e):null}get maxDate(){let e=null;for(const a of this._def.checks)a.kind==="max"&&(e===null||a.value<e)&&(e=a.value);return e!=null?new Date(e):null}}Na.create=t=>new Na({checks:[],coerce:(t==null?void 0:t.coerce)||!1,typeName:V.ZodDate,...K(t)});class cn extends ae{_parse(e){if(this._getType(e)!==O.symbol){const s=this._getOrReturnCtx(e);return T(s,{code:w.invalid_type,expected:O.symbol,received:s.parsedType}),Z}return He(e.data)}}cn.create=t=>new cn({typeName:V.ZodSymbol,...K(t)});class dn extends ae{_parse(e){if(this._getType(e)!==O.undefined){const s=this._getOrReturnCtx(e);return T(s,{code:w.invalid_type,expected:O.undefined,received:s.parsedType}),Z}return He(e.data)}}dn.create=t=>new dn({typeName:V.ZodUndefined,...K(t)});class un extends ae{_parse(e){if(this._getType(e)!==O.null){const s=this._getOrReturnCtx(e);return T(s,{code:w.invalid_type,expected:O.null,received:s.parsedType}),Z}return He(e.data)}}un.create=t=>new un({typeName:V.ZodNull,...K(t)});class pn extends ae{constructor(){super(...arguments),this._any=!0}_parse(e){return He(e.data)}}pn.create=t=>new pn({typeName:V.ZodAny,...K(t)});class mn extends ae{constructor(){super(...arguments),this._unknown=!0}_parse(e){return He(e.data)}}mn.create=t=>new mn({typeName:V.ZodUnknown,...K(t)});class Mt extends ae{_parse(e){const a=this._getOrReturnCtx(e);return T(a,{code:w.invalid_type,expected:O.never,received:a.parsedType}),Z}}Mt.create=t=>new Mt({typeName:V.ZodNever,...K(t)});class fn extends ae{_parse(e){if(this._getType(e)!==O.undefined){const s=this._getOrReturnCtx(e);return T(s,{code:w.invalid_type,expected:O.void,received:s.parsedType}),Z}return He(e.data)}}fn.create=t=>new fn({typeName:V.ZodVoid,...K(t)});class it extends ae{_parse(e){const{ctx:a,status:s}=this._processInputParams(e),n=this._def;if(a.parsedType!==O.array)return T(a,{code:w.invalid_type,expected:O.array,received:a.parsedType}),Z;if(n.exactLength!==null){const o=a.data.length>n.exactLength.value,d=a.data.length<n.exactLength.value;(o||d)&&(T(a,{code:o?w.too_big:w.too_small,minimum:d?n.exactLength.value:void 0,maximum:o?n.exactLength.value:void 0,type:"array",inclusive:!0,exact:!0,message:n.exactLength.message}),s.dirty())}if(n.minLength!==null&&a.data.length<n.minLength.value&&(T(a,{code:w.too_small,minimum:n.minLength.value,type:"array",inclusive:!0,exact:!1,message:n.minLength.message}),s.dirty()),n.maxLength!==null&&a.data.length>n.maxLength.value&&(T(a,{code:w.too_big,maximum:n.maxLength.value,type:"array",inclusive:!0,exact:!1,message:n.maxLength.message}),s.dirty()),a.common.async)return Promise.all([...a.data].map((o,d)=>n.type._parseAsync(new $t(a,o,a.path,d)))).then(o=>De.mergeArray(s,o));const r=[...a.data].map((o,d)=>n.type._parseSync(new $t(a,o,a.path,d)));return De.mergeArray(s,r)}get element(){return this._def.type}min(e,a){return new it({...this._def,minLength:{value:e,message:P.toString(a)}})}max(e,a){return new it({...this._def,maxLength:{value:e,message:P.toString(a)}})}length(e,a){return new it({...this._def,exactLength:{value:e,message:P.toString(a)}})}nonempty(e){return this.min(1,e)}}it.create=(t,e)=>new it({type:t,minLength:null,maxLength:null,exactLength:null,typeName:V.ZodArray,...K(e)});function Kt(t){if(t instanceof _e){const e={};for(const a in t.shape){const s=t.shape[a];e[a]=St.create(Kt(s))}return new _e({...t._def,shape:()=>e})}else return t instanceof it?new it({...t._def,type:Kt(t.element)}):t instanceof St?St.create(Kt(t.unwrap())):t instanceof ta?ta.create(Kt(t.unwrap())):t instanceof Ft?Ft.create(t.items.map(e=>Kt(e))):t}class _e extends ae{constructor(){super(...arguments),this._cached=null,this.nonstrict=this.passthrough,this.augment=this.extend}_getCached(){if(this._cached!==null)return this._cached;const e=this._def.shape(),a=se.objectKeys(e);return this._cached={shape:e,keys:a},this._cached}_parse(e){if(this._getType(e)!==O.object){const f=this._getOrReturnCtx(e);return T(f,{code:w.invalid_type,expected:O.object,received:f.parsedType}),Z}const{status:s,ctx:n}=this._processInputParams(e),{shape:r,keys:o}=this._getCached(),d=[];if(!(this._def.catchall instanceof Mt&&this._def.unknownKeys==="strip"))for(const f in n.data)o.includes(f)||d.push(f);const p=[];for(const f of o){const m=r[f],y=n.data[f];p.push({key:{status:"valid",value:f},value:m._parse(new $t(n,y,n.path,f)),alwaysSet:f in n.data})}if(this._def.catchall instanceof Mt){const f=this._def.unknownKeys;if(f==="passthrough")for(const m of d)p.push({key:{status:"valid",value:m},value:{status:"valid",value:n.data[m]}});else if(f==="strict")d.length>0&&(T(n,{code:w.unrecognized_keys,keys:d}),s.dirty());else if(f!=="strip")throw new Error("Internal ZodObject error: invalid unknownKeys value.")}else{const f=this._def.catchall;for(const m of d){const y=n.data[m];p.push({key:{status:"valid",value:m},value:f._parse(new $t(n,y,n.path,m)),alwaysSet:m in n.data})}}return n.common.async?Promise.resolve().then(async()=>{const f=[];for(const m of p){const y=await m.key,b=await m.value;f.push({key:y,value:b,alwaysSet:m.alwaysSet})}return f}).then(f=>De.mergeObjectSync(s,f)):De.mergeObjectSync(s,p)}get shape(){return this._def.shape()}strict(e){return P.errToObj,new _e({...this._def,unknownKeys:"strict",...e!==void 0?{errorMap:(a,s)=>{var r,o;const n=((o=(r=this._def).errorMap)==null?void 0:o.call(r,a,s).message)??s.defaultError;return a.code==="unrecognized_keys"?{message:P.errToObj(e).message??n}:{message:n}}}:{}})}strip(){return new _e({...this._def,unknownKeys:"strip"})}passthrough(){return new _e({...this._def,unknownKeys:"passthrough"})}extend(e){return new _e({...this._def,shape:()=>({...this._def.shape(),...e})})}merge(e){return new _e({unknownKeys:e._def.unknownKeys,catchall:e._def.catchall,shape:()=>({...this._def.shape(),...e._def.shape()}),typeName:V.ZodObject})}setKey(e,a){return this.augment({[e]:a})}catchall(e){return new _e({...this._def,catchall:e})}pick(e){const a={};for(const s of se.objectKeys(e))e[s]&&this.shape[s]&&(a[s]=this.shape[s]);return new _e({...this._def,shape:()=>a})}omit(e){const a={};for(const s of se.objectKeys(this.shape))e[s]||(a[s]=this.shape[s]);return new _e({...this._def,shape:()=>a})}deepPartial(){return Kt(this)}partial(e){const a={};for(const s of se.objectKeys(this.shape)){const n=this.shape[s];e&&!e[s]?a[s]=n:a[s]=n.optional()}return new _e({...this._def,shape:()=>a})}required(e){const a={};for(const s of se.objectKeys(this.shape))if(e&&!e[s])a[s]=this.shape[s];else{let r=this.shape[s];for(;r instanceof St;)r=r._def.innerType;a[s]=r}return new _e({...this._def,shape:()=>a})}keyof(){return An(se.objectKeys(this.shape))}}_e.create=(t,e)=>new _e({shape:()=>t,unknownKeys:"strip",catchall:Mt.create(),typeName:V.ZodObject,...K(e)});_e.strictCreate=(t,e)=>new _e({shape:()=>t,unknownKeys:"strict",catchall:Mt.create(),typeName:V.ZodObject,...K(e)});_e.lazycreate=(t,e)=>new _e({shape:t,unknownKeys:"strip",catchall:Mt.create(),typeName:V.ZodObject,...K(e)});class Fa extends ae{_parse(e){const{ctx:a}=this._processInputParams(e),s=this._def.options;function n(r){for(const d of r)if(d.result.status==="valid")return d.result;for(const d of r)if(d.result.status==="dirty")return a.common.issues.push(...d.ctx.common.issues),d.result;const o=r.map(d=>new pt(d.ctx.common.issues));return T(a,{code:w.invalid_union,unionErrors:o}),Z}if(a.common.async)return Promise.all(s.map(async r=>{const o={...a,common:{...a.common,issues:[]},parent:null};return{result:await r._parseAsync({data:a.data,path:a.path,parent:o}),ctx:o}})).then(n);{let r;const o=[];for(const p of s){const f={...a,common:{...a.common,issues:[]},parent:null},m=p._parseSync({data:a.data,path:a.path,parent:f});if(m.status==="valid")return m;m.status==="dirty"&&!r&&(r={result:m,ctx:f}),f.common.issues.length&&o.push(f.common.issues)}if(r)return a.common.issues.push(...r.ctx.common.issues),r.result;const d=o.map(p=>new pt(p));return T(a,{code:w.invalid_union,unionErrors:d}),Z}}get options(){return this._def.options}}Fa.create=(t,e)=>new Fa({options:t,typeName:V.ZodUnion,...K(e)});function bs(t,e){const a=wt(t),s=wt(e);if(t===e)return{valid:!0,data:t};if(a===O.object&&s===O.object){const n=se.objectKeys(e),r=se.objectKeys(t).filter(d=>n.indexOf(d)!==-1),o={...t,...e};for(const d of r){const p=bs(t[d],e[d]);if(!p.valid)return{valid:!1};o[d]=p.data}return{valid:!0,data:o}}else if(a===O.array&&s===O.array){if(t.length!==e.length)return{valid:!1};const n=[];for(let r=0;r<t.length;r++){const o=t[r],d=e[r],p=bs(o,d);if(!p.valid)return{valid:!1};n.push(p.data)}return{valid:!0,data:n}}else return a===O.date&&s===O.date&&+t==+e?{valid:!0,data:t}:{valid:!1}}class ja extends ae{_parse(e){const{status:a,ctx:s}=this._processInputParams(e),n=(r,o)=>{if(rn(r)||rn(o))return Z;const d=bs(r.value,o.value);return d.valid?((on(r)||on(o))&&a.dirty(),{status:a.value,value:d.data}):(T(s,{code:w.invalid_intersection_types}),Z)};return s.common.async?Promise.all([this._def.left._parseAsync({data:s.data,path:s.path,parent:s}),this._def.right._parseAsync({data:s.data,path:s.path,parent:s})]).then(([r,o])=>n(r,o)):n(this._def.left._parseSync({data:s.data,path:s.path,parent:s}),this._def.right._parseSync({data:s.data,path:s.path,parent:s}))}}ja.create=(t,e,a)=>new ja({left:t,right:e,typeName:V.ZodIntersection,...K(a)});class Ft extends ae{_parse(e){const{status:a,ctx:s}=this._processInputParams(e);if(s.parsedType!==O.array)return T(s,{code:w.invalid_type,expected:O.array,received:s.parsedType}),Z;if(s.data.length<this._def.items.length)return T(s,{code:w.too_small,minimum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),Z;!this._def.rest&&s.data.length>this._def.items.length&&(T(s,{code:w.too_big,maximum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),a.dirty());const r=[...s.data].map((o,d)=>{const p=this._def.items[d]||this._def.rest;return p?p._parse(new $t(s,o,s.path,d)):null}).filter(o=>!!o);return s.common.async?Promise.all(r).then(o=>De.mergeArray(a,o)):De.mergeArray(a,r)}get items(){return this._def.items}rest(e){return new Ft({...this._def,rest:e})}}Ft.create=(t,e)=>{if(!Array.isArray(t))throw new Error("You must pass an array of schemas to z.tuple([ ... ])");return new Ft({items:t,typeName:V.ZodTuple,rest:null,...K(e)})};class hn extends ae{get keySchema(){return this._def.keyType}get valueSchema(){return this._def.valueType}_parse(e){const{status:a,ctx:s}=this._processInputParams(e);if(s.parsedType!==O.map)return T(s,{code:w.invalid_type,expected:O.map,received:s.parsedType}),Z;const n=this._def.keyType,r=this._def.valueType,o=[...s.data.entries()].map(([d,p],f)=>({key:n._parse(new $t(s,d,s.path,[f,"key"])),value:r._parse(new $t(s,p,s.path,[f,"value"]))}));if(s.common.async){const d=new Map;return Promise.resolve().then(async()=>{for(const p of o){const f=await p.key,m=await p.value;if(f.status==="aborted"||m.status==="aborted")return Z;(f.status==="dirty"||m.status==="dirty")&&a.dirty(),d.set(f.value,m.value)}return{status:a.value,value:d}})}else{const d=new Map;for(const p of o){const f=p.key,m=p.value;if(f.status==="aborted"||m.status==="aborted")return Z;(f.status==="dirty"||m.status==="dirty")&&a.dirty(),d.set(f.value,m.value)}return{status:a.value,value:d}}}}hn.create=(t,e,a)=>new hn({valueType:e,keyType:t,typeName:V.ZodMap,...K(a)});class ya extends ae{_parse(e){const{status:a,ctx:s}=this._processInputParams(e);if(s.parsedType!==O.set)return T(s,{code:w.invalid_type,expected:O.set,received:s.parsedType}),Z;const n=this._def;n.minSize!==null&&s.data.size<n.minSize.value&&(T(s,{code:w.too_small,minimum:n.minSize.value,type:"set",inclusive:!0,exact:!1,message:n.minSize.message}),a.dirty()),n.maxSize!==null&&s.data.size>n.maxSize.value&&(T(s,{code:w.too_big,maximum:n.maxSize.value,type:"set",inclusive:!0,exact:!1,message:n.maxSize.message}),a.dirty());const r=this._def.valueType;function o(p){const f=new Set;for(const m of p){if(m.status==="aborted")return Z;m.status==="dirty"&&a.dirty(),f.add(m.value)}return{status:a.value,value:f}}const d=[...s.data.values()].map((p,f)=>r._parse(new $t(s,p,s.path,f)));return s.common.async?Promise.all(d).then(p=>o(p)):o(d)}min(e,a){return new ya({...this._def,minSize:{value:e,message:P.toString(a)}})}max(e,a){return new ya({...this._def,maxSize:{value:e,message:P.toString(a)}})}size(e,a){return this.min(e,a).max(e,a)}nonempty(e){return this.min(1,e)}}ya.create=(t,e)=>new ya({valueType:t,minSize:null,maxSize:null,typeName:V.ZodSet,...K(e)});class gn extends ae{get schema(){return this._def.getter()}_parse(e){const{ctx:a}=this._processInputParams(e);return this._def.getter()._parse({data:a.data,path:a.path,parent:a})}}gn.create=(t,e)=>new gn({getter:t,typeName:V.ZodLazy,...K(e)});class ys extends ae{_parse(e){if(e.data!==this._def.value){const a=this._getOrReturnCtx(e);return T(a,{received:a.data,code:w.invalid_literal,expected:this._def.value}),Z}return{status:"valid",value:e.data}}get value(){return this._def.value}}ys.create=(t,e)=>new ys({value:t,typeName:V.ZodLiteral,...K(e)});function An(t,e){return new Qt({values:t,typeName:V.ZodEnum,...K(e)})}class Qt extends ae{_parse(e){if(typeof e.data!="string"){const a=this._getOrReturnCtx(e),s=this._def.values;return T(a,{expected:se.joinValues(s),received:a.parsedType,code:w.invalid_type}),Z}if(this._cache||(this._cache=new Set(this._def.values)),!this._cache.has(e.data)){const a=this._getOrReturnCtx(e),s=this._def.values;return T(a,{received:a.data,code:w.invalid_enum_value,options:s}),Z}return He(e.data)}get options(){return this._def.values}get enum(){const e={};for(const a of this._def.values)e[a]=a;return e}get Values(){const e={};for(const a of this._def.values)e[a]=a;return e}get Enum(){const e={};for(const a of this._def.values)e[a]=a;return e}extract(e,a=this._def){return Qt.create(e,{...this._def,...a})}exclude(e,a=this._def){return Qt.create(this.options.filter(s=>!e.includes(s)),{...this._def,...a})}}Qt.create=An;class vn extends ae{_parse(e){const a=se.getValidEnumValues(this._def.values),s=this._getOrReturnCtx(e);if(s.parsedType!==O.string&&s.parsedType!==O.number){const n=se.objectValues(a);return T(s,{expected:se.joinValues(n),received:s.parsedType,code:w.invalid_type}),Z}if(this._cache||(this._cache=new Set(se.getValidEnumValues(this._def.values))),!this._cache.has(e.data)){const n=se.objectValues(a);return T(s,{received:s.data,code:w.invalid_enum_value,options:n}),Z}return He(e.data)}get enum(){return this._def.values}}vn.create=(t,e)=>new vn({values:t,typeName:V.ZodNativeEnum,...K(e)});class Ua extends ae{unwrap(){return this._def.type}_parse(e){const{ctx:a}=this._processInputParams(e);if(a.parsedType!==O.promise&&a.common.async===!1)return T(a,{code:w.invalid_type,expected:O.promise,received:a.parsedType}),Z;const s=a.parsedType===O.promise?a.data:Promise.resolve(a.data);return He(s.then(n=>this._def.type.parseAsync(n,{path:a.path,errorMap:a.common.contextualErrorMap})))}}Ua.create=(t,e)=>new Ua({type:t,typeName:V.ZodPromise,...K(e)});class ea extends ae{innerType(){return this._def.schema}sourceType(){return this._def.schema._def.typeName===V.ZodEffects?this._def.schema.sourceType():this._def.schema}_parse(e){const{status:a,ctx:s}=this._processInputParams(e),n=this._def.effect||null,r={addIssue:o=>{T(s,o),o.fatal?a.abort():a.dirty()},get path(){return s.path}};if(r.addIssue=r.addIssue.bind(r),n.type==="preprocess"){const o=n.transform(s.data,r);if(s.common.async)return Promise.resolve(o).then(async d=>{if(a.value==="aborted")return Z;const p=await this._def.schema._parseAsync({data:d,path:s.path,parent:s});return p.status==="aborted"?Z:p.status==="dirty"||a.value==="dirty"?fa(p.value):p});{if(a.value==="aborted")return Z;const d=this._def.schema._parseSync({data:o,path:s.path,parent:s});return d.status==="aborted"?Z:d.status==="dirty"||a.value==="dirty"?fa(d.value):d}}if(n.type==="refinement"){const o=d=>{const p=n.refinement(d,r);if(s.common.async)return Promise.resolve(p);if(p instanceof Promise)throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");return d};if(s.common.async===!1){const d=this._def.schema._parseSync({data:s.data,path:s.path,parent:s});return d.status==="aborted"?Z:(d.status==="dirty"&&a.dirty(),o(d.value),{status:a.value,value:d.value})}else return this._def.schema._parseAsync({data:s.data,path:s.path,parent:s}).then(d=>d.status==="aborted"?Z:(d.status==="dirty"&&a.dirty(),o(d.value).then(()=>({status:a.value,value:d.value}))))}if(n.type==="transform")if(s.common.async===!1){const o=this._def.schema._parseSync({data:s.data,path:s.path,parent:s});if(!Yt(o))return Z;const d=n.transform(o.value,r);if(d instanceof Promise)throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");return{status:a.value,value:d}}else return this._def.schema._parseAsync({data:s.data,path:s.path,parent:s}).then(o=>Yt(o)?Promise.resolve(n.transform(o.value,r)).then(d=>({status:a.value,value:d})):Z);se.assertNever(n)}}ea.create=(t,e,a)=>new ea({schema:t,typeName:V.ZodEffects,effect:e,...K(a)});ea.createWithPreprocess=(t,e,a)=>new ea({schema:e,effect:{type:"preprocess",transform:t},typeName:V.ZodEffects,...K(a)});class St extends ae{_parse(e){return this._getType(e)===O.undefined?He(void 0):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}}St.create=(t,e)=>new St({innerType:t,typeName:V.ZodOptional,...K(e)});class ta extends ae{_parse(e){return this._getType(e)===O.null?He(null):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}}ta.create=(t,e)=>new ta({innerType:t,typeName:V.ZodNullable,...K(e)});class xs extends ae{_parse(e){const{ctx:a}=this._processInputParams(e);let s=a.data;return a.parsedType===O.undefined&&(s=this._def.defaultValue()),this._def.innerType._parse({data:s,path:a.path,parent:a})}removeDefault(){return this._def.innerType}}xs.create=(t,e)=>new xs({innerType:t,typeName:V.ZodDefault,defaultValue:typeof e.default=="function"?e.default:()=>e.default,...K(e)});class ws extends ae{_parse(e){const{ctx:a}=this._processInputParams(e),s={...a,common:{...a.common,issues:[]}},n=this._def.innerType._parse({data:s.data,path:s.path,parent:{...s}});return Ia(n)?n.then(r=>({status:"valid",value:r.status==="valid"?r.value:this._def.catchValue({get error(){return new pt(s.common.issues)},input:s.data})})):{status:"valid",value:n.status==="valid"?n.value:this._def.catchValue({get error(){return new pt(s.common.issues)},input:s.data})}}removeCatch(){return this._def.innerType}}ws.create=(t,e)=>new ws({innerType:t,typeName:V.ZodCatch,catchValue:typeof e.catch=="function"?e.catch:()=>e.catch,...K(e)});class bn extends ae{_parse(e){if(this._getType(e)!==O.nan){const s=this._getOrReturnCtx(e);return T(s,{code:w.invalid_type,expected:O.nan,received:s.parsedType}),Z}return{status:"valid",value:e.data}}}bn.create=t=>new bn({typeName:V.ZodNaN,...K(t)});class Gr extends ae{_parse(e){const{ctx:a}=this._processInputParams(e),s=a.data;return this._def.type._parse({data:s,path:a.path,parent:a})}unwrap(){return this._def.type}}class Ms extends ae{_parse(e){const{status:a,ctx:s}=this._processInputParams(e);if(s.common.async)return(async()=>{const r=await this._def.in._parseAsync({data:s.data,path:s.path,parent:s});return r.status==="aborted"?Z:r.status==="dirty"?(a.dirty(),fa(r.value)):this._def.out._parseAsync({data:r.value,path:s.path,parent:s})})();{const n=this._def.in._parseSync({data:s.data,path:s.path,parent:s});return n.status==="aborted"?Z:n.status==="dirty"?(a.dirty(),{status:"dirty",value:n.value}):this._def.out._parseSync({data:n.value,path:s.path,parent:s})}}static create(e,a){return new Ms({in:e,out:a,typeName:V.ZodPipeline})}}class ks extends ae{_parse(e){const a=this._def.innerType._parse(e),s=n=>(Yt(n)&&(n.value=Object.freeze(n.value)),n);return Ia(a)?a.then(n=>s(n)):s(a)}unwrap(){return this._def.innerType}}ks.create=(t,e)=>new ks({innerType:t,typeName:V.ZodReadonly,...K(e)});var V;(function(t){t.ZodString="ZodString",t.ZodNumber="ZodNumber",t.ZodNaN="ZodNaN",t.ZodBigInt="ZodBigInt",t.ZodBoolean="ZodBoolean",t.ZodDate="ZodDate",t.ZodSymbol="ZodSymbol",t.ZodUndefined="ZodUndefined",t.ZodNull="ZodNull",t.ZodAny="ZodAny",t.ZodUnknown="ZodUnknown",t.ZodNever="ZodNever",t.ZodVoid="ZodVoid",t.ZodArray="ZodArray",t.ZodObject="ZodObject",t.ZodUnion="ZodUnion",t.ZodDiscriminatedUnion="ZodDiscriminatedUnion",t.ZodIntersection="ZodIntersection",t.ZodTuple="ZodTuple",t.ZodRecord="ZodRecord",t.ZodMap="ZodMap",t.ZodSet="ZodSet",t.ZodFunction="ZodFunction",t.ZodLazy="ZodLazy",t.ZodLiteral="ZodLiteral",t.ZodEnum="ZodEnum",t.ZodEffects="ZodEffects",t.ZodNativeEnum="ZodNativeEnum",t.ZodOptional="ZodOptional",t.ZodNullable="ZodNullable",t.ZodDefault="ZodDefault",t.ZodCatch="ZodCatch",t.ZodPromise="ZodPromise",t.ZodBranded="ZodBranded",t.ZodPipeline="ZodPipeline",t.ZodReadonly="ZodReadonly"})(V||(V={}));const R=kt.create,Q=Jt.create,Va=vs.create;Mt.create;it.create;const Le=_e.create;Fa.create;ja.create;Ft.create;const Kr=ys.create,Lt=Qt.create;Ua.create;St.create;ta.create;const Ls=Lt(["poem","song","clip"]),Rn=Lt(["manual","stub","ai_live"]),Xr=Lt(["text","audio","video"]);Le({mode:Ls,provider:R(),configured:Va(),label:R()});const On=Lt(["pending","processing","ready","failed"]),Yr=Lt(["topup","charge","refund","admin_adjust"]),Jr=Lt(["user","admin"]);Le({id:R(),email:R().email(),displayName:R(),role:Jr,balanceKopeks:Q().int().nonnegative(),balanceRub:Q(),acceptedLegalAt:Q().int(),createdAt:Q().int()});const Pn=Lt(["per_word","fixed"]),Qr=Le({pricingMode:Pn.default("per_word"),wordPrice:Q().min(0).max(1e4),minWords:Q().int().min(0).max(1e4),minOrderRub:Q().min(0).max(1e5),maxOrderRub:Q().min(0).max(1e6).default(0),coefPoem:Q().min(0).max(1e5),coefSong:Q().min(0).max(1e5),coefClip:Q().min(0).max(1e5),updatedAt:Q().int()});Le({brandName:R(),operatorTelegramUrl:R(),operatorMaxUrl:R().default("https://max.ru"),paymentUrl:R(),paymentHint:R(),contactEmail:R(),legalEntity:R(),legalDetails:R().default(""),generationMode:Rn.default("stub"),calculator:Qr});Le({id:R(),question:R(),answer:R(),sortOrder:Q().int(),isPublished:Va()});const qn=Le({genre:R().trim().min(1).max(60).optional(),mood:R().trim().min(1).max(60).optional(),voice:R().trim().min(1).max(60).optional(),format:Lt(["16:9","9:16"]).optional()});Le({id:R(),userId:R(),userEmail:R().optional(),mode:Ls,title:R(),prompt:R(),wordCount:Q().int().nonnegative(),appliedCoef:Q().nonnegative(),costKopeks:Q().int().nonnegative(),costRub:Q().nonnegative(),params:qn,status:On,resultText:R().nullable(),resultUrl:R().nullable(),providerName:R().nullable().default(null),externalJobId:R().nullable().default(null),errorMessage:R().nullable().default(null),mediaType:Xr.nullable().default(null),mediaMime:R().nullable().default(null),progressPct:Q().int().min(0).max(100).default(0),createdAt:Q().int(),updatedAt:Q().int()});Le({id:R(),userId:R(),orderId:R().nullable(),type:Yr,amountKopeks:Q().int(),amountRub:Q(),balanceAfterKopeks:Q().int(),balanceAfterRub:Q(),comment:R(),createdBy:R(),createdAt:Q().int()});Le({id:R(),adminId:R(),adminEmail:R().optional(),action:R(),targetId:R().nullable(),payloadJson:R(),createdAt:Q().int()});const ei=Le({email:R().trim().email("Введите корректный email").max(160),password:R().min(8,"Пароль должен быть не короче 8 символов").max(128).refine(t=>t.trim().length>=8,"Пароль не может состоять только из пробелов"),displayName:R().trim().min(2,"Имя должно быть не короче 2 символов").max(80),acceptLegal:Kr(!0,{errorMap:()=>({message:"Необходимо принять Пользовательское соглашение и Политику конфиденциальности"})})}),ti=Le({email:R().trim().email("Введите корректный email").max(160),password:R().min(1,"Введите пароль").max(128)});Le({currentPassword:R().min(1,"Введите текущий пароль").max(128),newPassword:R().min(8,"Новый пароль должен быть не короче 8 символов").max(128).refine(t=>t.trim().length>=8,"Пароль не может состоять только из пробелов")});const ai=Le({mode:Ls,title:R().trim().min(1).max(120).optional(),prompt:R().trim().min(2,"Введите текст или описание идеи").max(4e3),params:qn.default({})}),si=Le({brandName:R().trim().min(1).max(80),paymentUrl:R().trim().min(1).max(500),paymentHint:R().trim().min(1).max(500),operatorTelegramUrl:R().trim().min(1).max(300),operatorMaxUrl:R().trim().max(300).optional(),contactEmail:R().trim().email().max(160),legalEntity:R().trim().min(2).max(200),legalDetails:R().trim().max(2e3).optional(),generationMode:Rn.optional()}),ni=Le({pricingMode:Pn.default("per_word"),wordPrice:Q().min(0).max(1e4),minWords:Q().int().min(0).max(1e4),minOrderRub:Q().min(0).max(1e5),maxOrderRub:Q().min(0).max(1e6).default(0),coefPoem:Q().min(0).max(1e5),coefSong:Q().min(0).max(1e5),coefClip:Q().min(0).max(1e5)}).refine(t=>t.maxOrderRub===0||t.maxOrderRub>=t.minOrderRub,{message:"Максимальная сумма заказа не может быть меньше минимальной",path:["maxOrderRub"]}),ri=Le({amountRub:Q().finite().refine(t=>t!==0&&Math.abs(t)<=1e6,{message:"Сумма должна быть не равна 0 и в пределах ±1 000 000 ₽"}).refine(t=>Math.abs(t*100-Math.round(t*100))<1e-6,{message:"Сумма не может содержать более 2 знаков после запятой"}),comment:R().trim().min(2,"Укажите комментарий").max(300)}),ii=Le({status:On,resultText:R().trim().max(1e4).nullable().optional(),resultUrl:R().trim().max(500).nullable().optional(),refundOnFail:Va().optional().default(!1)}),oi=Le({question:R().trim().min(3).max(300),answer:R().trim().min(3).max(4e3),sortOrder:Q().int().min(0).max(1e4).default(10),isPublished:Va().default(!0)}),za={bpm:118,key:"Am",cover:"/kwork-demos/zvukkadr-v2/img/cover1.jpg",accent:"#F5C518",scale:[220,246.94,261.63,293.66,329.63,349.23,392],bass:[110,87.31,98,82.41],pattern:"pop"},Es={Поп:za,Рэп:{bpm:94,key:"Cm",cover:"/kwork-demos/zvukkadr-v2/img/cover2.jpg",accent:"#9D7BFF",scale:[261.63,293.66,311.13,349.23,392,415.3,466.16],bass:[65.41,65.41,77.78,58.27],pattern:"rap"},Рок:{bpm:132,key:"Em",cover:"/kwork-demos/zvukkadr-v2/img/cover3.jpg",accent:"#29C7D9",scale:[329.63,369.99,392,440,493.88,523.25,587.33],bass:[82.41,98,110,73.42],pattern:"rock"},Шансон:{bpm:96,key:"Dm",cover:"/kwork-demos/zvukkadr-v2/img/cover1.jpg",accent:"#F59E0B",scale:[293.66,329.63,349.23,392,440,466.16,523.25],bass:[73.42,87.31,98,110],pattern:"chanson"},Синтвейв:{bpm:108,key:"Fm",cover:"/kwork-demos/zvukkadr-v2/img/cover2.jpg",accent:"#C084FC",scale:[349.23,392,415.3,466.16,523.25,554.37,622.25],bass:[87.31,69.3,77.78,65.41],pattern:"synthwave"}};function Bn(t,e){const a=[];let s=t*9301+49297;for(let n=0;n<e;n++){s=(s*9301+49297)%233280;const r=s/233280,o=n/e,d=o<.1?.35+o*4:o<.28?.58+Math.sin(o*24)*.14:o<.54?.85+Math.sin(o*36)*.12:o<.68?.52+Math.cos(o*20)*.12:o<.9?.92+Math.sin(o*40)*.08:Math.max(.22,(1-o)*7.5),p=Math.min(1,Math.max(.14,d*(.52+r*.56)));a.push(Number(p.toFixed(3)))}return a}class li{constructor(e){ze(this,"ctx",null);ze(this,"masterGain",null);ze(this,"analyser",null);ze(this,"freqData",null);ze(this,"stepTimer",null);ze(this,"noiseBuffer",null);ze(this,"cb");ze(this,"stepIndex",0);this.cb=e}init(){if(this.ctx)return;const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.analyser=this.ctx.createAnalyser(),this.analyser.fftSize=128,this.analyser.smoothingTimeConstant=.78,this.freqData=new Uint8Array(new ArrayBuffer(this.analyser.frequencyBinCount));const a=this.ctx.createDynamicsCompressor();a.threshold.value=-14,a.ratio.value=4,this.masterGain.connect(a),a.connect(this.analyser),this.analyser.connect(this.ctx.destination);const s=Math.floor(this.ctx.sampleRate*.25);this.noiseBuffer=this.ctx.createBuffer(1,s,this.ctx.sampleRate);const n=this.noiseBuffer.getChannelData(0);for(let r=0;r<s;r++)n[r]=Math.random()*2-1;this.applyVolume()}applyVolume(){if(!this.masterGain||!this.ctx)return;const e=this.cb.isMuted()||!this.cb.isAudioLaneEnabled()?0:this.cb.getVolume()*.42;this.masterGain.gain.setTargetAtTime(e,this.ctx.currentTime,.03)}start(e){if(this.init(),!this.ctx)return;this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.stop(),this.applyVolume();const a=60/e.bpm/4*1e3;this.syncTime(this.cb.getCurrentTime(),e.bpm),this.triggerStep(e),this.stepTimer=setInterval(()=>{if(this.cb.isPlaying()){if(this.cb.getTrimRange){const s=this.cb.getTrimRange(),n=this.cb.getCurrentTime();if(n<s.start-.05||n>s.end+.05)return}this.triggerStep(this.cb.getActiveTrack())}},a)}syncTime(e,a){this.stepIndex=Math.max(0,Math.floor(e*(a/60)*4))%64}stop(){this.stepTimer!==null&&(clearInterval(this.stepTimer),this.stepTimer=null)}destroy(){this.stop(),this.ctx&&(this.ctx.close().catch(()=>{}),this.ctx=null,this.masterGain=null,this.analyser=null,this.freqData=null)}triggerStep(e){if(!this.ctx||!this.masterGain)return;const a=Es[e.genre]??za,s=this.ctx.currentTime,n=this.stepIndex%16,r=Math.floor(this.stepIndex/16)%4,o=60/e.bpm/4,d=a.pattern,p=d==="pop"?[0,4,8,12]:d==="rap"?[0,7,10]:d==="rock"?[0,3,6,8,11]:d==="chanson"?[0,8]:[0,4,8,12],f=d==="rap"?[8]:[4,12],m=d==="rap"?[0,2,4,6,8,9,10,12,14,15]:d==="chanson"?[2,6,10,14]:[0,2,4,6,8,10,12,14];p.includes(n)&&this.playKick(s,d==="rap"?135:155,d==="rap"?.34:.22),f.includes(n)&&this.playSnare(s,d==="rock"?.22:.14),m.includes(n)&&this.playHat(s,n%4===2?.08:.045);const y=a.bass[r%a.bass.length]??110;if((d==="synthwave"&&n%2===0||d==="rock"&&n%2===0||d==="pop"&&[0,3,6,8,11,14].includes(n)||d==="rap"&&[0,7,10].includes(n)||d==="chanson"&&[0,6,8,14].includes(n))&&this.playBass(s,y,o*(d==="rap"?3.2:1.7),d),n===0||d==="chanson"&&(n===4||n===12)){const _=r%4,$=a.scale[_%a.scale.length]??220,z=a.scale[(_+2)%a.scale.length]??261.63,D=a.scale[(_+4)%a.scale.length]??329.63;this.playChord(s,[$,z,D],o*(d==="chanson"?3.5:14),d)}if([0,2,4,7,8,10,12,14].includes(n)){const _=(e.seed+r*3+n)%a.scale.length;let $=a.scale[_]??220;e.voice==="Женский"?$*=1.5:e.voice==="Мужской"?$*=.75:e.voice==="Дуэт"&&($*=n%4===0?1.5:1),(e.seed+n+r)%5!==0&&this.playLead(s,$,o*1.9,e.voice)}this.stepIndex=(this.stepIndex+1)%64}playKick(e,a,s){if(!this.ctx||!this.masterGain)return;const n=this.ctx.createOscillator(),r=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(a,e),n.frequency.exponentialRampToValueAtTime(38,e+s),r.gain.setValueAtTime(.62,e),r.gain.exponentialRampToValueAtTime(.001,e+s),n.connect(r),r.connect(this.masterGain),n.start(e),n.stop(e+s+.02)}playSnare(e,a){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.value=1850;const r=this.ctx.createGain();r.gain.setValueAtTime(.24,e),r.gain.exponentialRampToValueAtTime(.001,e+a),s.connect(n),n.connect(r),r.connect(this.masterGain),s.start(e),s.stop(e+a+.02)}playHat(e,a){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="highpass",n.frequency.value=6800;const r=this.ctx.createGain();r.gain.setValueAtTime(.11,e),r.gain.exponentialRampToValueAtTime(.001,e+a),s.connect(n),n.connect(r),r.connect(this.masterGain),s.start(e),s.stop(e+a+.01)}playBass(e,a,s,n){if(!this.ctx||!this.masterGain)return;const r=this.ctx.createOscillator(),o=this.ctx.createBiquadFilter(),d=this.ctx.createGain();r.type=n==="synthwave"||n==="rock"?"sawtooth":"triangle",r.frequency.setValueAtTime(a,e),o.type="lowpass",o.frequency.setValueAtTime(n==="rap"?260:540,e),d.gain.setValueAtTime(.32,e),d.gain.exponentialRampToValueAtTime(.001,e+s),r.connect(o),o.connect(d),d.connect(this.masterGain),r.start(e),r.stop(e+s+.02)}playChord(e,a,s,n){if(!(!this.ctx||!this.masterGain))for(const r of a){const o=this.ctx.createOscillator(),d=this.ctx.createBiquadFilter(),p=this.ctx.createGain();o.type=n==="rock"?"sawtooth":"triangle",o.frequency.setValueAtTime(r,e),d.type="lowpass",d.frequency.value=n==="synthwave"?1400:1050,p.gain.setValueAtTime(.001,e),p.gain.linearRampToValueAtTime(.075,e+.05),p.gain.exponentialRampToValueAtTime(.001,e+s),o.connect(d),d.connect(p),p.connect(this.masterGain),o.start(e),o.stop(e+s+.04)}}playLead(e,a,s,n){if(!this.ctx||!this.masterGain)return;const r=this.ctx.createOscillator(),o=this.ctx.createBiquadFilter(),d=this.ctx.createGain();r.type=n==="Мужской"?"triangle":"sine",r.frequency.setValueAtTime(a,e),o.type="bandpass",o.frequency.value=n==="Женский"?1600:950,o.Q.value=1.2,d.gain.setValueAtTime(.001,e),d.gain.linearRampToValueAtTime(.14,e+.03),d.gain.exponentialRampToValueAtTime(.001,e+s),r.connect(o),o.connect(d),d.connect(this.masterGain),r.start(e),r.stop(e+s+.03)}getEnergy(){if(!this.analyser||!this.freqData||!this.cb.isPlaying())return 0;this.analyser.getByteFrequencyData(this.freqData);let e=0;for(let a=0;a<24;a++)e+=this.freqData[a]??0;return e/6120}getSpectrum(){return!this.analyser||!this.freqData||!this.cb.isPlaying()?null:(this.analyser.getByteFrequencyData(this.freqData),this.freqData)}}function ci(t,e,a,s){const n=$s(e,a,s),r=Ba(a),o=n.rawWords>0&&n.rawWords<s.minWords?` (мин. ${s.minWords})`:"",d=n.pricingMode==="fixed"?`
      <div class="calc-metrics">
        <div class="calc-metric">
          <span class="calc-metric-label">Режим расчёта</span>
          <span class="calc-metric-val">Фикс. цена</span>
        </div>
        <div class="calc-metric">
          <span class="calc-metric-label">Тариф режима</span>
          <span class="calc-metric-val">${u(Ae(n.coef))}</span>
        </div>
      </div>
    `:`
      <div class="calc-metrics">
        <div class="calc-metric">
          <span class="calc-metric-label">Слов (X)</span>
          <span class="calc-metric-val">${u(String(Number(n.effectiveWords)||0))}${u(o)}</span>
        </div>
        <div class="calc-metric">
          <span class="calc-metric-label">Коэффициент (Кг)</span>
          <span class="calc-metric-val">× ${u(String(Number(n.coef)||0))}</span>
        </div>
      </div>
    `;t.innerHTML=`
    <div class="calc-box" aria-live="polite">
      <div class="calc-head">
        <span class="calc-title">Калькулятор · ${u(r)}</span>
        <span class="calc-formula-badge">${u(n.formulaText)}</span>
      </div>

      ${d}

      <div class="calc-total-row">
        <span>Примерная стоимость:</span>
        <strong class="calc-total-val">${u(Ae(n.totalRub))}</strong>
      </div>
    </div>
  `}function rt(t,e,a){return t<e?e:t>a?a:t}function yn(t){const e=1-rt(t,0,1);return 1-e*e*e}function xn(t,e,a){const s=rt(a,0,1);return[Math.round(t[0]+(e[0]-t[0])*s),Math.round(t[1]+(e[1]-t[1])*s),Math.round(t[2]+(e[2]-t[2])*s)]}function di(t){const e=document.createElement("canvas");e.className="studio-empty-wave-canvas",e.setAttribute("aria-hidden","true"),t.prepend(e);const a=e.getContext("2d");if(!a)return()=>e.remove();let s=1,n=1,r=1,o=Tt()==="dark",d=!1,p=!0,f=0;const m=typeof window<"u"&&typeof window.matchMedia=="function"?window.matchMedia("(prefers-reduced-motion: reduce)"):null;let y=(m==null?void 0:m.matches)??!1;const b=performance.now();let _=b,$=0,z=.5,D=.5,ne=.5,M=.5,L=0,j=0,E=.5,N=99;const g=()=>{const J=t.getBoundingClientRect();s=Math.max(1,Math.round(J.width)),n=Math.max(1,Math.round(J.height)),r=Math.min(window.devicePixelRatio||1,2),e.width=Math.max(1,Math.round(s*r)),e.height=Math.max(1,Math.round(n*r))},k=J=>{const h=Math.min(.05,Math.max(0,(J-_)/1e3));if(_=J,y)j=0,N=99;else{$+=h*1.45;const le=1-Math.exp(-h*11);ne+=(z-ne)*le,M+=(D-M)*le,j+=(L-j)*(1-Math.exp(-h*7)),N+=h}const de=y?1:rt((J-b)/1200,0,1),Ne=yn(de);a.setTransform(r,0,0,r,0,0),a.clearRect(0,0,s,n),a.save(),a.globalAlpha=Ne;const he=a.createRadialGradient(s*.24,n*.56,0,s*.24,n*.56,Math.max(s,n)*.55);he.addColorStop(0,o?"rgba(255, 230, 0, 0.15)":"rgba(255, 230, 0, 0.14)"),he.addColorStop(1,"rgba(255, 230, 0, 0)"),a.fillStyle=he,a.fillRect(0,0,s,n);const Ze=a.createRadialGradient(s*.76,n*.44,0,s*.76,n*.44,Math.max(s,n)*.55);if(Ze.addColorStop(0,o?"rgba(34, 211, 238, 0.13)":"rgba(255, 51, 0, 0.10)"),Ze.addColorStop(1,o?"rgba(34, 211, 238, 0)":"rgba(255, 51, 0, 0)"),a.fillStyle=Ze,a.fillRect(0,0,s,n),j>.01){const le=ne*s,we=M*n,Se=a.createRadialGradient(le,we,0,le,we,Math.max(s,n)*.34);Se.addColorStop(0,o?`rgba(255, 51, 0, ${(.18*j).toFixed(3)})`:`rgba(255, 230, 0, ${(.16*j).toFixed(3)})`),Se.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=Se,a.fillRect(0,0,s,n)}const ue=44;a.strokeStyle=o?"rgba(255, 255, 255, 0.05)":"rgba(15, 23, 42, 0.05)",a.lineWidth=1,a.beginPath();for(let le=s%ue*.5;le<s;le+=ue)a.moveTo(le,0),a.lineTo(le,n);for(let le=n%ue*.5;le<n;le+=ue)a.moveTo(0,le),a.lineTo(s,le);a.stroke();const ot=rt(Math.floor(s/11),40,96),Qe=s/ot,lt=Math.max(2,Math.min(4.2,Qe*.42)),ct=n*.5,mt=Math.min(n*.34,150),jt=o?[255,230,0]:[234,179,8],Fe=o?[255,51,0]:[255,51,0],ft=o?[34,211,238]:[8,145,178];a.strokeStyle=o?"rgba(255, 255, 255, 0.12)":"rgba(15, 23, 42, 0.1)",a.beginPath(),a.moveTo(0,ct),a.lineTo(s,ct),a.stroke();for(let le=0;le<ot;le++){const we=(le+.5)/ot,Se=Math.abs(we-.5)*2,dt=y?1:yn(rt((de-Se*.55)/.45,0,1));if(dt<=.005)continue;const Et=Math.sin(we*15+$*1.15),Ct=Math.cos(we*27-$*.85)*.55,At=Math.sin(we*43+$*1.9)*.28,ht=.36+.64*Math.pow(Math.sin(we*Math.PI),.75);let We=(.18+Math.abs(Et+Ct+At)*.38)*ht,ie=0;if(j>.01){const X=we-ne,Ce=1-rt(Math.abs(M-.5)*1.2,0,.65);ie=Math.exp(-(X*X)/.0085)*j*Ce,We+=ie*.78}let ke=0;if(N<1.3){const X=N*.85,Ce=Math.abs(Math.abs(we-E)-X);Ce<.12&&(ke=Math.cos(Ce/.12*Math.PI*.5)*Math.max(0,1-N/1.3),We+=ke*.55)}const Te=Math.max(2,Math.min(mt,We*mt)*dt),ge=we<.5?xn(jt,Fe,we*2):xn(Fe,ft,(we-.5)*2),Ue=rt((o?.24:.22)+ie*.42+ke*.35+(1-Se)*.08,.1,.85);a.fillStyle=`rgba(${ge[0]}, ${ge[1]}, ${ge[2]}, ${Ue.toFixed(3)})`;const Ge=we*s-lt*.5,Ke=ct-Te,Ee=lt*.5;a.beginPath(),typeof a.roundRect=="function"?a.roundRect(Ge,Ke,lt,Te*2,Ee):a.rect(Ge,Ke,lt,Te*2),a.fill()}a.restore()},H=J=>{d||(p&&document.visibilityState==="visible"&&k(J),y||(f=requestAnimationFrame(H)))},C=J=>{const h=t.getBoundingClientRect();h.width<=0||h.height<=0||(z=rt((J.clientX-h.left)/h.width,0,1),D=rt((J.clientY-h.top)/h.height,0,1),L=1)},x=()=>{L=0},S=J=>{const h=t.getBoundingClientRect();h.width<=0||(E=rt((J.clientX-h.left)/h.width,0,1),N=0)},G=()=>{o=Tt()==="dark",y&&k(performance.now())},q=()=>{y=(m==null?void 0:m.matches)??!1,cancelAnimationFrame(f),y?k(performance.now()):(_=performance.now(),f=requestAnimationFrame(H))},B=()=>{document.visibilityState==="visible"&&!y&&(_=performance.now())},U=new ResizeObserver(()=>{g(),y&&k(performance.now())});U.observe(t);const me=new IntersectionObserver(J=>{p=J.some(h=>h.isIntersecting)});return me.observe(t),t.addEventListener("pointermove",C,{passive:!0}),t.addEventListener("pointerleave",x,{passive:!0}),t.addEventListener("pointerdown",S,{passive:!0}),window.addEventListener(va,G),document.addEventListener("visibilitychange",B),m==null||m.addEventListener("change",q),g(),y?k(performance.now()):f=requestAnimationFrame(H),()=>{d=!0,cancelAnimationFrame(f),U.disconnect(),me.disconnect(),t.removeEventListener("pointermove",C),t.removeEventListener("pointerleave",x),t.removeEventListener("pointerdown",S),window.removeEventListener(va,G),document.removeEventListener("visibilitychange",B),m==null||m.removeEventListener("change",q),e.remove()}}const In="zvukkadr_timeline_edits_v1";function ps(){try{const t=localStorage.getItem(In);if(!t)return Object.create(null);const e=JSON.parse(t);if(!e||typeof e!="object"||Array.isArray(e))return Object.create(null);const a=Object.create(null);for(const s of Object.keys(e))s==="__proto__"||s==="constructor"||s==="prototype"||Object.prototype.hasOwnProperty.call(e,s)&&(a[s]=e[s]);return a}catch{return Object.create(null)}}function wn(t){try{localStorage.setItem(In,JSON.stringify(t))}catch{}}const ma={id:"empty",title:"Новый проект",genre:"Поп",mood:"Драйв",voice:"Женский",bpm:120,key:"Am",duration:120,cover:"/kwork-demos/zvukkadr-v2/img/cover1.jpg",hasVideo:!1,format:"16:9",fav:!1,seed:1,scenes:[{label:"Сцена 1",weight:100}],lyrics:[],waveform:Bn(1,108)},ui=[],pi={birthday:{prompt:"Тёплый и энергичный хит-поздравление на день рождения подруги Анны: искренние пожелания, звонкий припев для танцев, праздничный видеоряд с золотым конфетти и огнями.",genre:"Поп",mood:"Праздник",voice:"Женский",format:"16:9"},cyber:{prompt:"Ночная поездка по проспекту в стиле ретро-синтвейв 80-х: пульсирующий аналоговый бас, дуэтный вокал с эхом, неоновые отражения дождя на лобовом стекле.",genre:"Синтвейв",mood:"Ночной",voice:"Дуэт",format:"16:9"}},Da={Поп:`Зажигаем огни на закате дня,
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
Где мечты и мелодии вечными стали.`};function ms(t,e){var _;const a=t.params.genre??"Поп",s=t.params.mood??"Драйв",n=t.params.voice??"Женский",r=t.params.format??"16:9",o=Es[a]??za,p=(((_=t.resultText)==null?void 0:_.trim())||t.prompt.trim()).split(/\n+/).map($=>$.trim()).filter($=>$.length>0),f=p.length>0?p.slice(0,8):[(Da[a]??Da.Поп??"").split(`
`)[0]??t.title],m=140+e*11%34,y=Math.max(8,Math.floor(m/Math.max(1,f.length))),b=100+e*17;return{id:`order-${t.id}`,title:t.title||"Новый проект",genre:a,mood:s,voice:n,bpm:o.bpm,key:o.key,duration:m,cover:o.cover,hasVideo:t.mode==="clip",format:r,fav:!0,seed:b,scenes:[{label:`Интро · ${s}`,weight:22},{label:`Куплет · ${a}`,weight:28},{label:`Припев · ${r}`,weight:32},{label:"Финал · Мастер",weight:18}],lyrics:f.map(($,z)=>({time:z*y,text:$})),waveform:Bn(b,108)}}function mi(t,e){var Gs,Ks;const a=new Map,s=i=>i.map(l=>({...l})),n=i=>i.map(l=>({...l})),r=i=>{a.has(i.id)||a.set(i.id,{scenes:s(i.scenes),lyrics:n(i.lyrics)});const l=ps()[i.id];if(l&&(Array.isArray(l.scenes)&&l.scenes.length>0&&(i.scenes=l.scenes.filter(c=>c&&typeof c.label=="string"&&typeof c.weight=="number").map(c=>({label:c.label,weight:Math.max(1,c.weight)}))),Array.isArray(l.lyrics)&&l.lyrics.length>0&&(i.lyrics=l.lyrics.filter(c=>c&&typeof c.text=="string"&&typeof c.time=="number").map(c=>({time:Math.max(0,c.time),text:c.text}))),typeof l.trimStart=="number"&&typeof l.trimEnd=="number")){const c=Math.max(0,Math.min(i.duration-2,l.trimStart)),v=Math.max(c+2,Math.min(i.duration,l.trimEnd));i.trimStart=c,i.trimEnd=v}},o=ui.map(i=>{const l={...i,scenes:s(i.scenes),lyrics:n(i.lyrics)};return r(l),l});let d=((Gs=o[0])==null?void 0:Gs.id)??"",p="all",f="",m="cover",y=!1,b=0,_=!0,$=.78,z=!1,D=!0,ne=!0,M=!0,L=!1,j=null,E=!1,N=!1,g=null,k=0,H="song";const C={genre:"Поп",mood:"Драйв",voice:"Женский",format:"16:9"},x=()=>o.find(i=>i.id===d)??o[0]??ma,S=i=>{const l=Math.max(0,Math.min(i.duration-2,i.trimStart??0)),c=Math.max(l+2,Math.min(i.duration,i.trimEnd??i.duration));return{start:l,end:c}},G=i=>{const l=i.scenes.reduce((v,A)=>v+Math.max(1,A.weight),0)||1;let c=0;return i.scenes.map((v,A)=>{const W=Math.max(1,v.weight),ee=W/l,Y=c,te=A===i.scenes.length-1?i.duration:c+ee*i.duration;return c=te,{start:Y,end:te,weight:W}})},q=()=>{const i=x(),l=S(i),c=ps();c[i.id]={scenes:s(i.scenes),lyrics:n(i.lyrics),trimStart:l.start,trimEnd:l.end},wn(c)},B=()=>{if(o.length===0)return{prev:ma,next:ma};const i=Math.max(0,o.findIndex(A=>A.id===d)),l=o.length,c=o[(i-1+l)%l]??o[0]??ma,v=o[(i+1)%l]??o[0]??ma;return{prev:c,next:v}},U=new li({getActiveTrack:x,isPlaying:()=>y,getCurrentTime:()=>b,getVolume:()=>$,isMuted:()=>z,isAudioLaneEnabled:()=>ne,getTrimRange:()=>S(x())}),me=Pe(I.publicConfig.operatorTelegramUrl),J=Pe(I.publicConfig.operatorMaxUrl);t.innerHTML=`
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
            Выберите режим — стих, песня или видеоклип — опишите идею, и стоимость рассчитается сразу до старта. Готовые заказы появятся здесь и в Личном кабинете.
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
            ${me?`<a id="studioOperatorLink" href="${u(me)}" target="_blank" rel="noopener noreferrer" class="operator-help-link">Telegram</a>`:""}
            ${J?`<a id="studioOperatorMaxLink" href="${u(J)}" target="_blank" rel="noopener noreferrer" class="operator-help-link operator-help-link-secondary">MAX</a>`:""}
            ${!me&&!J?'<span class="operator-help-link">Оператор</span>':""}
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
  `;const h=i=>t.querySelector(i),de=h("#workspace"),Ne=h("#studioCenterPanel"),he=h("#studioEmptyStage"),Ze=he?di(he):null,ue=h("#trackList"),ot=h("#trackCountBadge"),Qe=h("#activeTrackTitle"),lt=h("#metaGenre"),ct=h("#metaBpm"),mt=h("#metaKey"),jt=h("#metaVoice"),Fe=h("#viewCover"),ft=h("#viewVideo"),le=h("#viewLyrics"),we=h("#heroDisc"),Se=h("#heroCoverImg"),dt=h("#heroPlayOverlay"),Et=h("#heroPlayIcon"),Ct=h("#prevCoverBtn"),At=h("#prevCoverImg"),ht=h("#prevCoverLabel"),We=h("#nextCoverBtn"),ie=h("#nextCoverImg"),ke=h("#nextCoverLabel"),Te=h("#captionCurrent"),ge=h("#captionNext"),qe=h("#haloCanvas"),Ue=h("#videoStageCanvas"),Ge=h("#videoSceneBadge"),Ke=h("#videoTimecodeBadge"),Ee=h("#lyricsStageBox"),X=h("#waveformWrap"),Ce=h("#waveformCanvas"),Ve=h("#waveTooltip"),wa=h("#timeCurrent"),aa=h("#timeDuration"),Rt=h("#playPauseBtn"),sa=h("#playPauseIcon"),na=h("#prevTrackBtn"),gt=h("#nextTrackBtn"),ra=h("#seekBackBtn"),Ha=h("#seekFwdBtn"),ka=h("#loopBtn"),Ot=h("#muteBtn"),_a=h("#volumeSlider"),Rs=h("#timelineTicks"),Be=h("#timelineGrid"),Wa=h("#timelineTrimZone"),Os=h("#timelinePlayhead"),Ga=h("#tlSplitBtn"),Ka=h("#tlTrimInBtn"),Xa=h("#tlTrimOutBtn"),ia=h("#tlMoveLeftBtn"),oa=h("#tlMoveRightBtn"),la=h("#tlDeleteClipBtn"),Ya=h("#tlResetBtn"),Ps=h("#tlTrimBadge"),Ut=h("#timelineClipEditor"),Ja=h("#tlClipEditorLabel"),vt=h("#tlClipEditInput"),Qa=h("#tlClipApplyBtn"),es=h("#tlClipCloseBtn"),et=h("#videoLane"),Dt=h("#audioLane"),Zt=h("#lyricsLane"),Sa=h("#toggleVideoLane"),Ta=h("#toggleAudioLane"),$a=h("#toggleLyricsLane"),ve=h("#promptInput"),ts=h("#autoLyricsBtn"),Pt=h("#generateBtn"),Vt=h("#genProgress"),Ma=h("#genStageLabel"),La=h("#genPercent"),zt=h("#genBarFill"),tt=h("#studioActiveOrderCard"),qs=h("#calculatorBoxMount"),Bs=new Map,as=i=>{const l=Bs.get(i);if(l)return l;const c=new Image;return c.src=i,Bs.set(i,c),c};["/kwork-demos/zvukkadr-v2/img/cover1.jpg","/kwork-demos/zvukkadr-v2/img/cover2.jpg","/kwork-demos/zvukkadr-v2/img/cover3.jpg"].forEach(as);const qt=()=>{qs&&ci(qs,(ve==null?void 0:ve.value)??"",H,I.publicConfig.calculator)},Un=()=>{const i=f.trim().toLowerCase();return o.filter(l=>p==="video"&&!l.hasVideo||p==="fav"&&!l.fav?!1:i?`${l.title} ${l.genre} ${l.mood} ${l.voice} ${l.lyrics.map(v=>v.text).join(" ")}`.toLowerCase().includes(i):!0)},Dn=()=>{Ne==null||Ne.classList.toggle("is-empty",o.length===0)},Xe=()=>{var l;if(Dn(),!ue||!ot)return;const i=Un();if(ot.textContent=String(i.length),o.length===0){I.authReady?I.user?ue.innerHTML='<div class="library-empty">У вас пока нет созданных проектов. Опишите идею справа и нажмите «Создать».</div>':(ue.innerHTML=`
          <div class="library-empty">
            <p style="margin: 0 0 12px;">Войдите в аккаунт, чтобы видеть ваши заказы и создавать проекты.</p>
            <button id="libLoginBtn" type="button" class="btn btn-gold">Войти</button>
          </div>
        `,(l=ue.querySelector("#libLoginBtn"))==null||l.addEventListener("click",()=>{e.onOpenAuth("login")})):ue.innerHTML='<div class="library-empty">Загрузка библиотеки...</div>';return}if(i.length===0){ue.innerHTML='<div class="library-empty">По выбранному фильтру треки не найдены</div>';return}ue.innerHTML=i.map(c=>{const v=c.id===d,A=v&&y?'<span class="eq-bars" aria-hidden="true"><span></span><span></span><span></span></span>':'<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="7 5 19 12 7 19 7 5" /></svg>';return`
          <div class="track-item ${v?"is-active":""}" data-track-id="${u(c.id)}" role="listitem" tabindex="0">
            <div class="track-thumb-wrap">
              <img class="track-thumb" src="${u(c.cover)}" alt="${u(c.title)}" />
              <span class="track-play-overlay">${A}</span>
            </div>
            <div class="track-info">
              <span class="track-name">${u(c.title)}</span>
              <span class="track-sub">${u(c.genre)} · ${c.bpm} BPM${c.hasVideo?" · Клип":""}</span>
            </div>
            <div class="track-right">
              <span class="track-dur">${st(c.duration)}</span>
              <button type="button" class="fav-btn ${c.fav?"is-fav":""}" data-fav-id="${u(c.id)}" aria-label="Добавить в избранное" title="Избранное">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="${c.fav?"currentColor":"none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </button>
            </div>
          </div>
        `}).join("")},ss=(i,l)=>{let c=0;for(let v=0;v<i.lyrics.length;v++){const A=i.lyrics[v];A&&l>=A.time&&(c=v)}return c},Ea=()=>{if(!Ee)return;const i=x(),l=ss(i,b);Ee.innerHTML=i.lyrics.map((c,v)=>`
          <button type="button" class="lyric-row ${v===l?"is-active":""}" data-lyric-time="${c.time}">
            <span class="lyric-time">${st(c.time)}</span>
            <span class="lyric-text">${u(c.text)}</span>
          </button>
        `).join("")},Zn=()=>{if(!Ut||!Ja||!vt)return;const i=x();if(!g){Ut.hidden=!0;return}if(g.lane==="video"){const l=i.scenes[g.index];if(!l){g=null,Ut.hidden=!0;return}Ut.hidden=!1,Ja.textContent=`Сцена #${g.index+1}`,vt.value=l.label}else{const l=i.lyrics[g.index];if(!l){g=null,Ut.hidden=!0;return}Ut.hidden=!1,Ja.textContent=`Титр #${g.index+1}`,vt.value=l.text}},at=()=>{const i=x(),l=S(i);if(Ps&&(Ps.textContent=`${st(l.start)} — ${st(l.end)}`),Rs){const c=[0,.25,.5,.75,1];Rs.innerHTML=c.map(v=>`<span>${st(i.duration*v)}</span>`).join("")}if(et&&(et.innerHTML=i.scenes.map((c,v)=>`
            <div class="tl-clip tl-clip-video ${(g==null?void 0:g.lane)==="video"&&g.index===v?"is-selected":""}" data-lane="video" data-clip-index="${v}" style="flex: ${c.weight} 1 0;">
              <img src="${u(i.cover)}" alt="" />
              <span>${u(c.label)}</span>
            </div>
          `).join(""),et.classList.toggle("is-dimmed",!D)),Dt){const c=[{label:`Вокальная дорожка (${i.voice})`,weight:46},{label:`Аранжировка и бас · ${i.bpm} BPM`,weight:34},{label:"Мастеринг -14 LUFS",weight:20}];Dt.innerHTML=c.map(v=>`
            <div class="tl-clip tl-clip-audio" style="flex: ${v.weight} 1 0;">
              <span>${u(v.label)}</span>
            </div>
          `).join(""),Dt.classList.toggle("is-dimmed",!ne)}if(Zt){const c=i.lyrics.slice(0,6);Zt.innerHTML=c.map((v,A)=>`
            <div class="tl-clip tl-clip-lyrics ${(g==null?void 0:g.lane)==="lyrics"&&g.index===A?"is-selected":""}" data-lane="lyrics" data-clip-index="${A}" style="flex: 1 1 0;">
              <span>${u(v.text)}</span>
            </div>
          `).join(""),Zt.classList.toggle("is-dimmed",!M)}if(ia&&oa){const c=(g==null?void 0:g.lane)==="video";ia.disabled=!c||((g==null?void 0:g.index)??0)<=0,oa.disabled=!c||((g==null?void 0:g.index)??0)>=i.scenes.length-1}if(la){const c=(g==null?void 0:g.lane)==="video"?i.scenes.length>1:(g==null?void 0:g.lane)==="lyrics"?i.lyrics.length>1:!1;la.disabled=!c}Zn()},ns=()=>{const i='<polygon points="7 5 19 12 7 19 7 5" />',l='<rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" />';sa&&(sa.innerHTML=y?l:i),Et&&(Et.innerHTML=y?l:i),we==null||we.classList.toggle("is-playing",y)},je=()=>{const i=x(),l=i.duration>0?Math.min(1,Math.max(0,b/i.duration)):0;wa&&(wa.textContent=st(b)),X==null||X.setAttribute("aria-valuenow",String(Math.round(l*100)));const c=ss(i,b),v=i.lyrics[c],A=i.lyrics[c+1];if(Te&&(Te.textContent=M?v?v.text:i.title:"Титры скрыты на дорожке ТИТРЫ"),ge&&(ge.textContent=M&&A?A.text:`${i.genre} · ${i.bpm} BPM · ${i.voice}`),Ee==null||Ee.querySelectorAll(".lyric-row").forEach((te,oe)=>{te.classList.toggle("is-active",oe===c)}),et&&Be&&Os){const te=et.getBoundingClientRect(),oe=Be.getBoundingClientRect();if(te.width>0&&oe.width>0){const be=te.left-oe.left,$e=be+l*te.width;if(Os.style.left=`${$e}px`,Wa){const Re=S(i),Ie=i.duration>0?Re.start/i.duration:0,ye=i.duration>0?Re.end/i.duration:1,ce=be+Ie*te.width,re=Math.max(8,(ye-Ie)*te.width);Wa.style.left=`${ce}px`,Wa.style.width=`${re}px`}}}let ee=G(i).findIndex(te=>b>=te.start&&b<=te.end);ee<0&&(ee=Math.min(Math.max(0,i.scenes.length-1),Math.floor(l*i.scenes.length)));const Y=i.scenes[ee];Ge&&(Ge.textContent=`СЦЕНА 0${ee+1} · ${Y?Y.label.toUpperCase():"КЛИП"}`),Ke&&(Ke.textContent=`${gr(b)} · 24 FPS`)},Ht=()=>{if(!Ce)return;const i=Ce.getContext("2d");if(!i)return;const l=window.devicePixelRatio||1,c=Ce.width/l,v=Ce.height/l;if(c<=0||v<=0)return;i.save(),i.scale(l,l),i.clearRect(0,0,c,v);const A=x(),W=A.waveform,ee=W.length,Y=A.duration>0?b/A.duration:0,te=U.getEnergy(),oe=10,be=c-oe*2,$e=be/ee,Re=Math.max(2,$e*.62),Ie=v*.5,ye=v*.42,ce=Tt()==="light";i.fillStyle=ce?"rgba(11, 13, 18, 0.08)":"rgba(255, 255, 255, 0.05)",i.fillRect(oe,Ie-.5,be,1);for(let xe=0;xe<ee;xe++){const Me=xe/ee,ut=oe+xe*$e,Gt=y&&Math.abs(Me-Y)<.045?1+te*.35:1,Kn=W[xe]??.3,Xs=Math.min(ye,Kn*ye*Gt),Xn=Me<=Y,Yn=j!==null&&Me<=j;Xn?i.fillStyle=ce?"#D97706":"#FFE600":Yn?i.fillStyle=ce?"rgba(217, 119, 6, 0.4)":"rgba(255, 230, 0, 0.42)":i.fillStyle=ce?"#CBD5E1":"#323747";const Ys=Ie-Xs,Js=Math.max(3,Xs*2);i.beginPath(),typeof i.roundRect=="function"?i.roundRect(ut,Ys,Re,Js,2):i.rect(ut,Ys,Re,Js),i.fill()}const re=oe+Y*be;i.fillStyle=ce?"#0B0D12":"#FFF7D6",i.fillRect(re-1,4,2,v-8),i.beginPath(),i.arc(re,Ie,5,0,Math.PI*2),i.fillStyle="#FFE600",i.fill(),i.lineWidth=2,i.strokeStyle=ce?"#0B0D12":"#0D0E12",i.stroke(),i.restore()},ca=()=>{if(!X||!Ce)return;const i=X.getBoundingClientRect();if(i.width<=0||i.height<=0)return;const l=window.devicePixelRatio||1;Ce.width=Math.round(i.width*l),Ce.height=Math.round(i.height*l),Ht()},Vn=i=>{if(!qe)return;const l=qe.getContext("2d");if(!l)return;const c=qe.width,v=qe.height,A=c/2,W=v/2;l.clearRect(0,0,c,v);const ee=48,Y=104,te=U.getSpectrum(),oe=i*.002;for(let be=0;be<ee;be++){const $e=be/ee*Math.PI*2-Math.PI/2;let Re=.08+Math.sin(oe+be*.45)*.04;te&&y&&(Re=.1+(te[be%32]??0)/255*.78);const Ie=6+Re*20,ye=A+Math.cos($e)*Y,ce=W+Math.sin($e)*Y,re=A+Math.cos($e)*(Y+Ie),xe=W+Math.sin($e)*(Y+Ie);l.strokeStyle=y?`rgba(245, 197, 24, ${.28+Re*.68})`:"rgba(245, 197, 24, 0.18)",l.lineWidth=2.4,l.lineCap="round",l.beginPath(),l.moveTo(ye,ce),l.lineTo(re,xe),l.stroke()}},Is=i=>{var Ie;if(!Ue)return;const l=Ue.getContext("2d");if(!l)return;const c=Ue.width,v=Ue.height,A=x(),W=as(A.cover),ee=U.getEnergy(),Y=U.getSpectrum(),te=i*.001;if(l.clearRect(0,0,c,v),l.fillStyle="#08090C",l.fillRect(0,0,c,v),W.complete&&W.naturalWidth>0){const ye=D?1.08+Math.sin(te*.45)*.05+ee*.06:1.02,ce=D?Math.cos(te*.35)*24:0,re=D?Math.sin(te*.28)*16:0,xe=W.naturalWidth/W.naturalHeight,Me=c/v;let ut=c*ye,Gt=v*ye;xe>Me?ut=Gt*xe:Gt=ut/xe,l.save(),l.drawImage(W,(c-ut)/2+ce,(v-Gt)/2+re,ut,Gt),l.restore()}const oe=l.createRadialGradient(c*.5,v*.45,c*.15,c*.5,v*.5,c*.68);if(oe.addColorStop(0,"rgba(13, 14, 18, 0.14)"),oe.addColorStop(1,"rgba(13, 14, 18, 0.82)"),l.fillStyle=oe,l.fillRect(0,0,c,v),D){const ye=Es[A.genre]??za,ce=l.createRadialGradient(c*(.3+Math.sin(te*.6)*.22),v*.35,10,c*.5,v*.5,c*.52);ce.addColorStop(0,`rgba(245, 197, 24, ${.14+ee*.32})`),ce.addColorStop(1,"rgba(245, 197, 24, 0)"),l.fillStyle=ce,l.fillRect(0,0,c,v);for(let re=0;re<16;re++){const xe=(re*89+te*(16+re%5*6))%(c+40)-20,Me=v-(re*53+te*(22+re%4*8))%(v+40),ut=2+re%4*1.4+ee*3;l.beginPath(),l.arc(xe,Me,ut,0,Math.PI*2),l.fillStyle=re%3===0?ye.accent:"rgba(245, 197, 24, 0.42)",l.globalAlpha=.28+re%3*.12,l.fill()}l.globalAlpha=1}const be=42,Re=(c-80)/be;for(let ye=0;ye<be;ye++){let ce=.14+Math.abs(Math.sin(te*2.5+ye*.35))*.12;Y&&y&&(ce=.12+(Y[ye%32]??0)/255*.85);const re=6+ce*44;l.fillStyle="rgba(245, 197, 24, 0.72)",l.fillRect(40+ye*Re,v-22-re,Math.max(4,Re*.58),re)}if(M){const ye=ss(A,b),ce=((Ie=A.lyrics[ye])==null?void 0:Ie.text)??A.title;l.save(),l.font='700 28px "Space Grotesk", "Inter", sans-serif',l.textAlign="center",l.textBaseline="middle";const re=Math.min(c-80,l.measureText(ce).width+44),xe=(c-re)/2,Me=v-134;l.fillStyle="rgba(13, 14, 18, 0.76)",l.beginPath(),typeof l.roundRect=="function"?l.roundRect(xe,Me,re,54,12):l.rect(xe,Me,re,54),l.fill(),l.strokeStyle="rgba(245, 197, 24, 0.45)",l.lineWidth=1.5,l.stroke(),l.fillStyle="#F4F5F7",l.fillText(ce,c/2,Me+28,c-110),l.restore()}},da=()=>{const i=x(),{prev:l,next:c}=B();Qe&&(Qe.textContent=i.title),lt&&(lt.textContent=i.genre),ct&&(ct.textContent=`${i.bpm} BPM`),mt&&(mt.textContent=i.key),jt&&(jt.textContent=i.voice),aa&&(aa.textContent=st(i.duration)),Se&&(Se.src=i.cover,Se.alt=`Обложка трека ${i.title}`),At&&(At.src=l.cover),ht&&(ht.textContent=l.title),ie&&(ie.src=c.cover),ke&&(ke.textContent=c.title),as(i.cover),Ea(),at(),je(),Ht()},rs=()=>{y=!1,U.stop(),ns(),Xe()},is=()=>{if(o.length===0)return;const i=x(),l=S(i);(b<l.start||b>=l.end-.15)&&(b=l.start),y=!0,U.start(i),ns(),Xe()},Ca=()=>{o.length!==0&&(y?rs():is())},Bt=(i,l)=>{if(!o.some(v=>v.id===i))return;d=i,g=null;const c=x();b=S(c).start,da(),Xe(),(l||y)&&is()},Ye=i=>{const l=x();b=Math.min(l.duration,Math.max(0,i)),y&&(U.stepIndex=Math.floor(b*(l.bpm/60)*4)%32),je(),Ht()},Aa=i=>{m=i,t.querySelectorAll("[data-stage-mode]").forEach(l=>{const c=l.dataset.stageMode===i;l.classList.toggle("is-active",c),l.setAttribute("aria-selected",String(c))}),Fe==null||Fe.classList.toggle("is-visible",i==="cover"),ft==null||ft.classList.toggle("is-visible",i==="video"),le==null||le.classList.toggle("is-visible",i==="lyrics"),i==="video"&&Is(performance.now())},Ra=i=>{de==null||de.setAttribute("data-mobile-tab",i),t.querySelectorAll("[data-mobile-switch]").forEach(l=>{l.classList.toggle("is-active",l.dataset.mobileSwitch===i)}),i==="stage"&&requestAnimationFrame(()=>{ca(),je()})},bt=(i,l)=>{i==="format"?C.format=l==="9:16"?"9:16":"16:9":C[i]=l;const c={genre:"#genreChips [data-genre]",mood:"#moodChips [data-mood]",voice:"#voiceToggle [data-voice]",format:"#videoFormatToggle [data-format]"},v={genre:"genre",mood:"mood",voice:"voice",format:"format"};t.querySelectorAll(c[i]).forEach(A=>{A.classList.toggle("is-selected",A.dataset[v[i]]===l)})},zn=i=>{H=i,t.querySelectorAll("[data-gen-mode]").forEach(l=>{const c=l.dataset.genMode===i;l.classList.toggle("is-selected",c),l.setAttribute("aria-selected",String(c))}),qt()};let Wt=null,Oa=null,yt=!1;const It=()=>{Wt!==null&&(clearTimeout(Wt),Wt=null)},os=i=>{var Ie,ye,ce;if(!tt||yt)return;const l=i;tt.hidden=!1;const c=Mn(l.resultUrl),v=typeof l.progressPct=="number"?Math.max(0,Math.min(100,Math.round(l.progressPct))):0,A=l.providerName==="manual";if(l.status==="pending"||l.status==="processing"){const re=l.status==="pending"?"В очереди":`Генерация ${v}%`,xe=l.status==="pending"?12:Math.max(8,v);tt.innerHTML=`
        <div class="studio-order-head">
          <strong class="studio-order-title">${u(l.title)}</strong>
          <span class="status-badge status-${u(l.status)}">${u(re)}</span>
        </div>
        <div class="gen-bar-track">
          <div class="gen-bar-fill" style="width: ${xe}%;"></div>
        </div>
        ${A?`<p class="studio-order-note">Заказ передан оператору. Готовый результат появится здесь и в Личном кабинете.</p>
               <div class="studio-order-actions">
                 <a href="/account" data-link class="btn btn-subtle studio-order-btn">Открыть в Личном кабинете</a>
               </div>`:""}
      `;return}if(l.status==="failed"){const re=((Ie=l.errorMessage)==null?void 0:Ie.trim())||"Не удалось выполнить генерацию";tt.innerHTML=`
        <div class="studio-order-head">
          <strong class="studio-order-title">${u(l.title)}</strong>
          <span class="status-badge status-failed">Ошибка</span>
        </div>
        <div class="studio-order-error">${u(re)}</div>
        <p class="studio-order-note">Средства автоматически возвращены на баланс</p>
      `;return}const W=!!(c&&(l.mediaType==="audio"||/\.(mp3|wav)$/i.test(c)||l.mode==="song"&&l.mediaType!=="video")),ee=!!(c&&!W&&(l.mediaType==="video"||/\.mp4$/i.test(c)||l.mode==="clip")),Y=c?c.startsWith("/api/media/")&&!c.includes("?download=1")?`${c}?download=1`:c:null,oe=!!(Y&&!Y.startsWith("/api/media/"))?' target="_blank" rel="noopener noreferrer"':" download",be=W&&c&&Y?`
          <audio controls preload="metadata" src="${u(c)}" class="studio-order-media"></audio>
          <div class="studio-order-actions">
            <a href="${u(Y)}"${oe} class="btn btn-subtle studio-order-btn">Скачать</a>
          </div>
        `:ee&&c&&Y?`
            <video controls playsinline preload="metadata" src="${u(c)}" class="studio-order-media"></video>
            <div class="studio-order-actions">
              <a href="${u(Y)}"${oe} class="btn btn-subtle studio-order-btn">Скачать</a>
            </div>
          `:"",$e=l.resultText?`
        <div class="studio-order-text-preview">${u(l.resultText)}</div>
        <div class="studio-order-actions">
          <button type="button" class="btn btn-subtle studio-order-btn" data-studio-copy-order>Скопировать текст</button>
          <button type="button" class="btn btn-subtle studio-order-btn" data-studio-download-txt>Скачать .txt</button>
        </div>
      `:"";tt.innerHTML=`
      <div class="studio-order-head">
        <strong class="studio-order-title">${u(l.title)}</strong>
        <span class="status-badge status-ready">Готово</span>
      </div>
      ${be}
      ${$e}
    `;const Re=l.resultText??"";Re&&((ye=tt.querySelector("[data-studio-copy-order]"))==null||ye.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(Re),F("Текст скопирован")}catch{F("Не удалось скопировать текст")}}),(ce=tt.querySelector("[data-studio-download-txt]"))==null||ce.addEventListener("click",()=>{const re=new Blob([Re],{type:"text/plain;charset=utf-8"}),xe=URL.createObjectURL(re),Me=document.createElement("a");Me.href=xe,Me.download=`${(l.title||"zvukkadr").replace(/[\\/:*?"<>|]+/g,"_")}.txt`,document.body.appendChild(Me),Me.click(),Me.remove(),window.setTimeout(()=>URL.revokeObjectURL(xe),1e3)}))},Hn=i=>{if(i.status!=="ready")return;const l=`order-${i.id}`,c=o.findIndex(A=>A.id===l),v=ms(i,c>=0?c+1:o.length+1);r(v),c>=0?o[c]=v:o.unshift(v),d=v.id,Xe(),da(),ca()},Ns=i=>{It(),Oa=i;const l=async()=>{if(!(yt||Oa!==i))try{const{order:c}=await pe.getOrderById(i);if(yt||Oa!==i)return;os(c);const v=c;if(c.status==="ready"){It(),Hn(c),F(`Заказ «${c.title}» готов!`);return}if(c.status==="failed"){It(),sn();return}v.providerName!=="manual"&&(Wt=setTimeout(()=>{l()},3e3))}catch(c){if(yt||Oa!==i)return;if(c instanceof Oe&&(c.status===401||c.status===404)){It();return}Wt=setTimeout(()=>{l()},3e3)}};Wt=setTimeout(()=>{l()},3e3)},Wn=async()=>{var c;if(L)return;if(!I.user){e.onOpenAuth("login");return}const i=(ve==null?void 0:ve.value.trim())??"",l=ai.safeParse({mode:H,prompt:i,params:{genre:C.genre,mood:C.mood,voice:C.voice,format:C.format}});if(!l.success){F(((c=l.error.issues[0])==null?void 0:c.message)??"Введите текст или описание идеи"),ve==null||ve.focus();return}L=!0,It(),Pt&&(Pt.disabled=!0),Vt==null||Vt.classList.add("is-active"),Ma&&(Ma.textContent="Отправка заказа в студию..."),La&&(La.textContent="40%"),zt&&(zt.style.width="40%");try{const v=await pe.createOrder(l.data);if(Xt(v.user),yt)return;if(Ma&&(Ma.textContent="Готово! Добавляем в студию..."),La&&(La.textContent="100%"),zt&&(zt.style.width="100%"),v.order.status==="ready"){const W=ms(v.order,o.length+1);r(W),o.some(ee=>ee.id===W.id)||o.unshift(W),p="all",t.querySelectorAll("[data-lib-filter]").forEach(ee=>{const Y=ee.dataset.libFilter==="all";ee.classList.toggle("is-active",Y),ee.setAttribute("aria-selected",String(Y))}),Bt(W.id,!1),v.order.mode==="poem"?Aa("lyrics"):v.order.mode==="clip"?Aa("video"):Aa("cover"),Ra("stage")}os(v.order);const A=v.order;(v.order.status==="pending"||v.order.status==="processing")&&A.providerName!=="manual"?Ns(v.order.id):v.order.status==="failed"&&sn(),F(v.order.status==="ready"?`Заказ «${v.order.title}» готов!`:`Заказ «${v.order.title}» передан в работу`)}catch(v){if(yt)return;v instanceof Oe?v.status===401?e.onOpenAuth("login"):v.status===402&&v.insufficientBalance?e.onOpenTopup(v.insufficientBalance):F(v.message):F("Не удалось создать заказ. Попробуйте снова.")}finally{L=!1,Pt&&(Pt.disabled=!1),Vt==null||Vt.classList.remove("is-active"),zt&&(zt.style.width="0%")}};let ua=null;const Fs=()=>{var l;const i=((l=I.user)==null?void 0:l.id)??null;!i||ua===i||(ua=i,pe.getOrders().then(c=>{var W,ee;if(yt||((W=I.user)==null?void 0:W.id)!==i)return;const v=c.orders.filter(Y=>Y.status==="ready");if(v.length>0){const Y=new Set(o.map(oe=>oe.id)),te=v.map((oe,be)=>{const $e=ms(oe,be+10);return r($e),$e}).filter(oe=>!Y.has(oe.id));te.length>0&&(o.unshift(...te),(!d||!o.some(oe=>oe.id===d))&&(d=((ee=o[0])==null?void 0:ee.id)??""),da(),Xe(),ca())}const A=c.orders.find(Y=>Y.status==="pending"||Y.status==="processing");A&&(os(A),A.providerName!=="manual"&&Ns(A.id))}).catch(()=>{ua===i&&(ua=null)}))};Fs(),ue==null||ue.addEventListener("click",i=>{const l=i.target,c=l.closest("[data-fav-id]");if(c){i.stopPropagation();const A=c.dataset.favId,W=o.find(ee=>ee.id===A);W&&(W.fav=!W.fav,Xe(),F(W.fav?`«${W.title}» добавлен в избранное`:`«${W.title}» убран из избранного`));return}const v=l.closest("[data-track-id]");if(v&&v.dataset.trackId){const A=v.dataset.trackId;A===d?Ca():Bt(A,!0),Ra("stage")}}),ue==null||ue.addEventListener("keydown",i=>{if(i.key==="Enter"||i.key===" "){const c=i.target.closest("[data-track-id]");c&&c.dataset.trackId&&(i.preventDefault(),Bt(c.dataset.trackId,!0))}}),t.querySelectorAll("[data-lib-filter]").forEach(i=>{i.addEventListener("click",()=>{const l=i.dataset.libFilter;(l==="all"||l==="video"||l==="fav")&&(p=l),t.querySelectorAll("[data-lib-filter]").forEach(c=>{const v=c===i;c.classList.toggle("is-active",v),c.setAttribute("aria-selected",String(v))}),Xe()})}),t.querySelectorAll("[data-stage-mode]").forEach(i=>{i.addEventListener("click",()=>{const l=i.dataset.stageMode;(l==="cover"||l==="video"||l==="lyrics")&&Aa(l)})}),Ct==null||Ct.addEventListener("click",()=>{const{prev:i}=B();Bt(i.id,y)}),We==null||We.addEventListener("click",()=>{const{next:i}=B();Bt(i.id,y)}),dt==null||dt.addEventListener("click",Ca),Ee==null||Ee.addEventListener("click",i=>{const c=i.target.closest("[data-lyric-time]");c&&(Ye(Number(c.dataset.lyricTime)),y||is())}),Rt==null||Rt.addEventListener("click",Ca),na==null||na.addEventListener("click",()=>{const{prev:i}=B();Bt(i.id,y)}),gt==null||gt.addEventListener("click",()=>{const{next:i}=B();Bt(i.id,y)}),ra==null||ra.addEventListener("click",()=>Ye(b-10)),Ha==null||Ha.addEventListener("click",()=>Ye(b+10)),ka==null||ka.addEventListener("click",()=>{_=!_,ka.classList.toggle("is-active",_),F(_?"Повтор трека включён":"Повтор трека выключен")}),Ot==null||Ot.addEventListener("click",()=>{z=!z,Ot.classList.toggle("is-active",z),U.applyVolume()}),_a==null||_a.addEventListener("input",()=>{$=Number(_a.value)/100,$>0&&z&&(z=!1,Ot==null||Ot.classList.remove("is-active")),U.applyVolume()});const js=i=>{if(!X)return 0;const l=X.getBoundingClientRect();return l.width<=0?0:Math.min(1,Math.max(0,(i-l.left)/l.width))};X==null||X.addEventListener("pointerdown",i=>{E=!0,X.setPointerCapture(i.pointerId);const l=js(i.clientX);Ye(l*x().duration)}),X==null||X.addEventListener("pointermove",i=>{const l=js(i.clientX);j=l;const c=X.getBoundingClientRect(),v=Math.min(c.width-28,Math.max(28,l*c.width));Ve&&(Ve.style.left=`${v}px`,Ve.textContent=st(l*x().duration),Ve.classList.add("is-visible")),E?Ye(l*x().duration):Ht()}),X==null||X.addEventListener("pointerup",()=>{E=!1}),X==null||X.addEventListener("pointercancel",()=>{E=!1}),X==null||X.addEventListener("pointerleave",()=>{E=!1,j=null,Ve==null||Ve.classList.remove("is-visible"),Ht()}),X==null||X.addEventListener("keydown",i=>{i.key==="ArrowLeft"?(i.preventDefault(),Ye(b-5)):i.key==="ArrowRight"?(i.preventDefault(),Ye(b+5)):i.key===" "&&(i.preventDefault(),Ca())});const Us=i=>{if(!et)return 0;const l=et.getBoundingClientRect();return l.width<=0?0:Math.min(1,Math.max(0,(i-l.left)/l.width))};let Ds=0,ls=!1;Be==null||Be.addEventListener("pointerdown",i=>{const l=i.target;if(l.closest(".lane-toggle")||l.closest(".lane-meta"))return;N=!0,Ds=i.clientX,ls=!1,Be.setPointerCapture(i.pointerId);const c=Us(i.clientX);Ye(c*x().duration)}),Be==null||Be.addEventListener("pointermove",i=>{if(!N)return;Math.abs(i.clientX-Ds)>3&&(ls=!0);const l=Us(i.clientX);Ye(l*x().duration)});const Gn=i=>{if(N&&(N=!1,!ls)){const c=i.target.closest(".tl-clip[data-lane][data-clip-index]");if(c){const v=c.dataset.lane,A=Number(c.dataset.clipIndex);(v==="video"||v==="lyrics")&&Number.isInteger(A)&&A>=0&&(g={lane:v,index:A},at(),je())}}};Be==null||Be.addEventListener("pointerup",Gn),Be==null||Be.addEventListener("pointercancel",()=>{N=!1}),Ga==null||Ga.addEventListener("click",()=>{const i=x(),l=G(i);let c=(g==null?void 0:g.lane)==="video"?g.index:l.findIndex($e=>b>=$e.start&&b<=$e.end);(c<0||c>=i.scenes.length)&&(c=0);const v=i.scenes[c],A=l[c];if(!v||!A)return;const W=Math.max(1,A.end-A.start);let ee=.5;b>A.start+1&&b<A.end-1&&(ee=Math.min(.85,Math.max(.15,(b-A.start)/W)));const Y=Math.max(2,v.weight),te=Math.max(1,Math.round(Y*ee)),oe=Math.max(1,Y-te),be=v.label.replace(/\s*\(\d+\)$/,"");i.scenes.splice(c,1,{label:`${be} (1)`,weight:te},{label:`${be} (2)`,weight:oe}),g={lane:"video",index:c+1},q(),at(),je(),F("Сцена разрезана на два фрагмента")}),Ka==null||Ka.addEventListener("click",()=>{const i=x(),l=S(i),c=Math.max(0,Math.min(l.end-2,Math.round(b*10)/10));i.trimStart=c,i.trimEnd=l.end,b<c&&Ye(c),q(),at(),je(),F(`Начало диапазона (In): ${st(c)}`)}),Xa==null||Xa.addEventListener("click",()=>{const i=x(),l=S(i),c=Math.min(i.duration,Math.max(l.start+2,Math.round(b*10)/10));i.trimStart=l.start,i.trimEnd=c,b>c&&Ye(c),q(),at(),je(),F(`Конец диапазона (Out): ${st(c)}`)});const Zs=i=>{if(!g||g.lane!=="video")return;const l=x(),c=g.index,v=c+i;if(v<0||v>=l.scenes.length)return;const A=l.scenes[c],W=l.scenes[v];!A||!W||(l.scenes[c]=W,l.scenes[v]=A,g={lane:"video",index:v},q(),at(),je())};ia==null||ia.addEventListener("click",()=>Zs(-1)),oa==null||oa.addEventListener("click",()=>Zs(1)),la==null||la.addEventListener("click",()=>{if(!g)return;const i=x();if(g.lane==="video"){if(i.scenes.length<=1){F("Нельзя удалить последнюю сцену");return}i.scenes.splice(g.index,1)}else{if(i.lyrics.length<=1){F("Нельзя удалить последний титр");return}i.lyrics.splice(g.index,1),Ea()}g=null,q(),at(),je(),F("Сегмент удалён")}),Ya==null||Ya.addEventListener("click",()=>{const i=x(),l=a.get(i.id);l&&(i.scenes=s(l.scenes),i.lyrics=n(l.lyrics)),i.trimStart=0,i.trimEnd=i.duration,g=null;const c=ps();delete c[i.id],wn(c),Ea(),at(),je(),F("Монтаж трека сброшен к исходному")});const Vs=()=>{if(!g||!vt)return;const i=vt.value.trim();if(!i){F("Введите текст");return}const l=x();if(g.lane==="video"){const c=l.scenes[g.index];c&&(c.label=i)}else{const c=l.lyrics[g.index];c&&(c.text=i),Ea()}q(),at(),je(),F("Изменения применены")};Qa==null||Qa.addEventListener("click",Vs),vt==null||vt.addEventListener("keydown",i=>{i.key==="Enter"&&(i.preventDefault(),Vs())}),es==null||es.addEventListener("click",()=>{g=null,at()}),Sa==null||Sa.addEventListener("click",()=>{D=!D,Sa.classList.toggle("is-muted",!D),et==null||et.classList.toggle("is-dimmed",!D),F(D?"Визуальные эффекты клипа включены":"Визуальные эффекты клипа скрыты")}),Ta==null||Ta.addEventListener("click",()=>{ne=!ne,Ta.classList.toggle("is-muted",!ne),Dt==null||Dt.classList.toggle("is-dimmed",!ne),U.applyVolume(),F(ne?"Аудиодорожка включена":"Аудиодорожка отключена (Mute)")}),$a==null||$a.addEventListener("click",()=>{M=!M,$a.classList.toggle("is-muted",!M),Zt==null||Zt.classList.toggle("is-dimmed",!M),je(),F(M?"Субтитры на клипе включены":"Субтитры на клипе скрыты")}),t.querySelectorAll("[data-gen-mode]").forEach(i=>{i.addEventListener("click",()=>{const l=i.dataset.genMode;(l==="poem"||l==="song"||l==="clip")&&zn(l)})}),t.querySelectorAll("[data-preset]").forEach(i=>{i.addEventListener("click",()=>{const l=i.dataset.preset,c=l?pi[l]:void 0;c&&(ve&&(ve.value=c.prompt),bt("genre",c.genre),bt("mood",c.mood),bt("voice",c.voice),bt("format",c.format),qt(),F(`Шаблон «${c.genre} · ${c.voice}» загружен в редактор`))})}),ts==null||ts.addEventListener("click",()=>{ve&&(ve.value=Da[C.genre]??Da.Поп??"",qt(),F(`Сгенерирован черновик текста в жанре «${C.genre}»`))}),ve==null||ve.addEventListener("input",()=>{qt()}),t.querySelectorAll("#genreChips [data-genre]").forEach(i=>{i.addEventListener("click",()=>{i.dataset.genre&&bt("genre",i.dataset.genre)})}),t.querySelectorAll("#moodChips [data-mood]").forEach(i=>{i.addEventListener("click",()=>{i.dataset.mood&&bt("mood",i.dataset.mood)})}),t.querySelectorAll("#voiceToggle [data-voice]").forEach(i=>{i.addEventListener("click",()=>{i.dataset.voice&&bt("voice",i.dataset.voice)})}),t.querySelectorAll("#videoFormatToggle [data-format]").forEach(i=>{i.addEventListener("click",()=>{i.dataset.format&&bt("format",i.dataset.format)})});let Nt=null;(Ks=h("#emptyFocusPromptBtn"))==null||Ks.addEventListener("click",()=>{Ra("create");const i=h(".prompt-panel");ve&&(ve.scrollIntoView({behavior:"smooth",block:"center"}),ve.focus({preventScroll:!0}));const l=[ve,i].filter(c=>c!==null);for(const c of l)c.classList.remove("is-spotlight"),c.offsetWidth,c.classList.add("is-spotlight");Nt!==null&&window.clearTimeout(Nt),Nt=window.setTimeout(()=>{for(const c of l)c.classList.remove("is-spotlight");Nt=null},1600),F("Введите описание идеи и нажмите «Создать»")}),Pt==null||Pt.addEventListener("click",()=>{Wn()}),t.querySelectorAll("[data-mobile-switch]").forEach(i=>{i.addEventListener("click",()=>{i.dataset.mobileSwitch&&Ra(i.dataset.mobileSwitch)})});const zs=()=>{ca(),je()};window.addEventListener("resize",zs);let Hs=performance.now();const Ws=i=>{const l=Math.min(.1,(i-Hs)/1e3);if(Hs=i,y){const c=x(),v=S(c);b+=l,b>=v.end&&(_?(b=v.start,U.syncTime(b,c.bpm)):(b=v.end,rs())),je(),Ht()}o.length>0&&(m==="cover"?Vn(i):m==="video"&&Is(i)),k=requestAnimationFrame(Ws)};return Xe(),da(),ns(),qt(),ca(),k=requestAnimationFrame(Ws),{setSearchQuery:i=>{f=i,Xe()},refreshConfig:()=>{qt();const i=h("#studioOperatorLink"),l=Pe(I.publicConfig.operatorTelegramUrl);i&&(l?(i.href=l,i.hidden=!1):(i.removeAttribute("href"),i.hidden=!0));const c=h("#studioOperatorMaxLink"),v=Pe(I.publicConfig.operatorMaxUrl);c&&(v?(c.href=v,c.hidden=!1):(c.removeAttribute("href"),c.hidden=!0))},refreshAuthState:()=>{if(I.user)Xe(),Fs();else{rs(),b=0,f="",ua=null,o.length=0,d="",g=null,It(),ve&&(ve.value="");const i=h("#tlClipEditInput");i&&(i.value=""),tt&&(tt.hidden=!0,tt.innerHTML=""),qt(),Xe(),da()}},destroy:()=>{yt=!0,Nt!==null&&(window.clearTimeout(Nt),Nt=null),It(),Ze==null||Ze(),cancelAnimationFrame(k),window.removeEventListener("resize",zs),U.destroy()}}}const fi={pending:"В очереди",processing:"В работе",ready:"Готово",failed:"Ошибка"},hi={topup:"Пополнение",charge:"Списание",refund:"Возврат",admin_adjust:"Корректировка"};function gi(t,e){let a="orders",s=[],n=[],r=!0,o="",d=null,p=!1,f=null;const m=()=>{f!==null&&(clearTimeout(f),f=null)},y=()=>s.some(M=>{const L=M;return(M.status==="pending"||M.status==="processing")&&L.providerName!=="manual"}),b=()=>{m(),!(p||!I.user||!y())&&(f=setTimeout(()=>{_()},4e3))},_=async()=>{if(!(p||!I.user))try{const M=await pe.getOrders();if(p)return;s=M.orders,$()}catch{}finally{b()}},$=()=>{var g,k,H,C;if(p)return;const{user:M,authReady:L}=I;if(!L){t.innerHTML='<main class="page-main"><div class="card"><div class="empty-state">Загрузка профиля...</div></div></main>';return}if(!M){t.innerHTML=`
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
      `,(g=t.querySelector("#accLoginBtn"))==null||g.addEventListener("click",()=>e.onOpenAuth("login")),(k=t.querySelector("#accRegBtn"))==null||k.addEventListener("click",()=>e.onOpenAuth("register"));return}t.innerHTML=`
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
              <span>РЕГИСТРАЦИЯ: ${u(ha(M.createdAt))}</span>
              <span class="stitch-status-active"><i aria-hidden="true"></i> АКТИВЕН</span>
            </div>
          </section>

          <section class="stitch-balance-island" aria-label="Баланс">
            <div class="stitch-balance-head">
              <span>ТЕКУЩИЙ БАЛАНС</span>
              <span>RUB</span>
            </div>
            <div class="stitch-balance-value">${u(Ae(M.balanceRub))}</div>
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
          <button type="button" class="page-tab-btn ${a==="orders"?"is-active":""}" data-acc-tab="orders">
            История заказов (${s.length})
          </button>
          <button type="button" class="page-tab-btn ${a==="transactions"?"is-active":""}" data-acc-tab="transactions">
            Пополнения и списания (${n.length})
          </button>
        </div>

        ${o?`<div class="form-error">${u(o)}</div>`:""}

        <section class="card">
          ${r?'<div class="empty-state">Загрузка данных...</div>':a==="orders"?z():D()}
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
    `;const j=t.querySelector("#accountPasswordForm"),E=t.querySelector("#accPasswordStatus"),N=t.querySelector("#accPasswordSubmitBtn");j==null||j.addEventListener("submit",async x=>{if(x.preventDefault(),!E)return;E.style.display="none",E.style.color="",E.textContent="";const S=new FormData(j),G=String(S.get("currentPassword")??""),q=String(S.get("newPassword")??""),B=String(S.get("confirmPassword")??"");if(q.length<8){E.textContent="Новый пароль должен содержать минимум 8 символов",E.style.display="block";return}if(q!==B){E.textContent="Новый пароль и подтверждение не совпадают",E.style.display="block";return}N&&(N.disabled=!0);try{await pe.changePassword({currentPassword:G,newPassword:q}),j.reset(),E.textContent="Пароль успешно обновлён",E.style.color="var(--success)",E.style.display="block",F("Пароль обновлён")}catch(U){E.textContent=U instanceof Oe?U.message:"Не удалось обновить пароль",E.style.display="block"}finally{N&&(N.disabled=!1)}}),(H=t.querySelector("#accTopupBtn"))==null||H.addEventListener("click",()=>e.onOpenTopup()),(C=t.querySelector("#accTopupArrowBtn"))==null||C.addEventListener("click",()=>e.onOpenTopup()),t.querySelectorAll("[data-acc-tab]").forEach(x=>{x.addEventListener("click",()=>{const S=x.dataset.accTab;(S==="orders"||S==="transactions")&&(a=S,$())})}),t.querySelectorAll("[data-toggle-order]").forEach(x=>{x.addEventListener("click",()=>{const S=x.dataset.toggleOrder??null;d=d===S?null:S,$()})})},z=()=>s.length===0?'<div class="empty-state">У вас пока нет заказов. Перейдите в <a href="/studio" data-link style="color: var(--gold);">Студию</a>, чтобы создать первый проект.</div>':`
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
            ${s.map(M=>{const L=M,j=d===L.id,E=Mn(L.resultUrl),N=L.status==="failed"&&!!L.errorMessage,g=!!(L.resultText||E||N),k=L.status==="processing"&&typeof L.progressPct=="number"&&L.progressPct>0?` · ${Math.round(L.progressPct)}%`:"",H=!!(E&&(L.mediaType==="audio"||/\.(mp3|wav)$/i.test(E))),C=!!(E&&!H&&(L.mediaType==="video"||/\.mp4$/i.test(E))),x=E?E.startsWith("/api/media/")&&!E.includes("?download=1")?`${E}?download=1`:E:null;return`
                  <tr>
                    <td style="white-space: nowrap; color: var(--text-secondary);">${u(ha(L.createdAt))}</td>
                    <td><span class="studio-tag is-accent">${u(Ba(L.mode))}</span></td>
                    <td>
                      <div style="font-weight: 600;">${u(L.title)}</div>
                      <div style="font-size: 12px; color: var(--text-muted); margin-top: 2px;">${u(L.prompt.slice(0,120))}${L.prompt.length>120?"…":""}</div>
                    </td>
                    <td style="font-family: var(--font-mono); white-space: nowrap;">${u(Ae(L.costRub))}</td>
                    <td><span class="status-badge status-${u(L.status)}">${u(fi[L.status])}${u(k)}</span></td>
                    <td>
                      ${g?`<button type="button" class="btn btn-subtle" data-toggle-order="${u(L.id)}">${j?"Скрыть":"Открыть"}</button>`:'<span style="color: var(--text-muted); font-size: 12px;">Ожидается</span>'}
                    </td>
                  </tr>
                  ${j&&g?`
                    <tr>
                      <td colspan="6" style="background: var(--bg-elevated);">
                        ${N&&L.errorMessage?`<div class="form-error" style="margin-bottom: 10px;">${u(L.errorMessage)}</div>`:""}
                        ${H&&E?`<audio controls preload="metadata" src="${u(E)}" style="width: 100%; margin-bottom: 10px;"></audio>`:""}
                        ${C&&E?`<video controls playsinline preload="metadata" src="${u(E)}" style="width: 100%; max-height: 360px; border-radius: 12px; margin-bottom: 10px; background: #000;"></video>`:""}
                        ${L.resultText?`<pre style="margin: 0 0 10px; white-space: pre-wrap; font-family: inherit; font-size: 13px; color: var(--text-primary);">${u(L.resultText)}</pre>`:""}
                        ${x?`<a href="${u(x)}" target="_blank" rel="noopener noreferrer" class="btn btn-gold" style="text-decoration: none;">Скачать файл</a>`:""}
                      </td>
                    </tr>
                  `:""}
                `}).join("")}
          </tbody>
        </table>
      </div>
    `,D=()=>n.length===0?'<div class="empty-state">Операций по балансу пока нет.</div>':`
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
            ${n.map(M=>{const L=M.amountKopeks>0?"+":"",j=M.amountKopeks>=0?"var(--success)":"var(--danger)";return`
                  <tr>
                    <td style="white-space: nowrap; color: var(--text-secondary);">${u(ha(M.createdAt))}</td>
                    <td>${u(hi[M.type])}</td>
                    <td style="font-family: var(--font-mono); color: ${j}; white-space: nowrap;">${L}${u(Ae(M.amountRub))}</td>
                    <td style="font-family: var(--font-mono); white-space: nowrap;">${u(Ae(M.balanceAfterRub))}</td>
                    <td style="color: var(--text-secondary);">${u(M.comment)}</td>
                  </tr>
                `}).join("")}
          </tbody>
        </table>
      </div>
    `;return(async()=>{if(!I.user){r=!1,$();return}r=!0,o="",$();try{const[M,L]=await Promise.all([pe.getOrders(),pe.getWalletTransactions()]);if(p)return;s=M.orders,n=L.transactions}catch(M){if(p)return;o=M instanceof Oe?M.message:"Не удалось загрузить данные кабинета"}finally{p||(r=!1,$(),b())}})(),()=>{p=!0,m()}}const vi=[{value:"pending",label:"В очереди"},{value:"processing",label:"В работе"},{value:"ready",label:"Готово"},{value:"failed",label:"Ошибка"}];function bi(t,e){let a="settings",s=!1,n={usersCount:0,ordersCount:0,totalBalanceKopeks:0},r=[],o=[],d="",p=null,f=[],m=null,y=[],b=null,_="Напиши яркую песню про ночной город и огни проспекта",$="song";const z=()=>{var g;t.innerHTML=`
      <main class="page-main">
        <div class="card" style="max-width: 520px; margin: 24px auto; text-align: center;">
          <h1 class="page-title" style="font-size: 22px;">Доступ запрещён</h1>
          <p class="page-subtitle">Эта страница доступна только администраторам сервиса.</p>
          <div>
            <button id="adminBackHomeBtn" type="button" class="btn btn-gold">На главную</button>
          </div>
        </div>
      </main>
    `,(g=t.querySelector("#adminBackHomeBtn"))==null||g.addEventListener("click",()=>{e("/")})},D=()=>{if(s)return;if(!I.authReady){t.innerHTML='<main class="page-main"><div class="card"><div class="empty-state">Проверка прав доступа...</div></div></main>';return}if(!I.user||I.user.role!=="admin"){z();return}t.innerHTML=`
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
            <strong>${u(String(Number(n.usersCount)||0))}</strong>
            <span>ПОЛЬЗОВАТЕЛЯ</span>
          </div>
          <div class="stitch-kpi-cell">
            <strong>${u(String(Number(n.ordersCount)||0))}</strong>
            <span>ЗАКАЗА</span>
          </div>
          <div class="stitch-kpi-cell">
            <strong>${u(Ae(n.totalBalanceKopeks/100))}</strong>
            <span>НА БАЛАНСАХ</span>
          </div>
        </div>

        <div class="page-tabs" role="tablist">
          <button type="button" class="page-tab-btn ${a==="settings"?"is-active":""}" data-admin-tab="settings">Настройки сайта</button>
          <button type="button" class="page-tab-btn ${a==="calculator"?"is-active":""}" data-admin-tab="calculator">Калькулятор</button>
          <button type="button" class="page-tab-btn ${a==="users"?"is-active":""}" data-admin-tab="users">Пользователи и балансы</button>
          <button type="button" class="page-tab-btn ${a==="orders"?"is-active":""}" data-admin-tab="orders">Заказы</button>
          <button type="button" class="page-tab-btn ${a==="faq"?"is-active":""}" data-admin-tab="faq">FAQ</button>
        </div>

        <section id="adminTabContent" class="card"></section>
      </main>
    `,t.querySelectorAll("[data-admin-tab]").forEach(k=>{k.addEventListener("click",()=>{const H=k.dataset.adminTab;H&&(a=H,N())})});const g=t.querySelector("#adminTabContent");g&&(a==="settings"?ne(g):a==="calculator"?M(g):a==="users"?L(g):a==="orders"?j(g):E(g))},ne=g=>{var x;const k=I.publicConfig,H=k.generationMode==="ai_live"?"ai_live":"manual",C={poem:"Стих",song:"Песня",clip:"Видеоклип"};g.innerHTML=`
      <h2 class="card-title">Настройки сайта</h2>
      <form id="adminSettingsForm" class="form-stack">
        <div class="grid-2">
          <div class="form-field">
            <label class="form-label" for="setBrandName">Название бренда (brandName)</label>
            <input id="setBrandName" name="brandName" class="form-input" value="${u(k.brandName)}" required />
          </div>
          <div class="form-field">
            <label class="form-label" for="setLegalEntity">Юр. лицо / владелец (legalEntity)</label>
            <input id="setLegalEntity" name="legalEntity" class="form-input" value="${u(k.legalEntity)}" required />
          </div>
        </div>
        <div class="grid-2">
          <div class="form-field">
            <label class="form-label" for="setContactEmail">Контактный Email</label>
            <input id="setContactEmail" name="contactEmail" type="email" class="form-input" value="${u(k.contactEmail)}" required />
          </div>
          <div class="form-field">
            <label class="form-label" for="setOperatorUrl">Telegram оператора (URL)</label>
            <input id="setOperatorUrl" name="operatorTelegramUrl" class="form-input" value="${u(k.operatorTelegramUrl)}" required />
          </div>
        </div>
        <div class="form-field">
          <label class="form-label" for="setOperatorMaxUrl">MAX оператора (URL, пусто — скрыть)</label>
          <input id="setOperatorMaxUrl" name="operatorMaxUrl" class="form-input" value="${u(k.operatorMaxUrl??"")}" placeholder="https://max.ru/..." />
        </div>
        <div class="grid-2">
          <div class="form-field">
            <label class="form-label" for="setPaymentUrl">Ссылка на оплату (paymentUrl)</label>
            <input id="setPaymentUrl" name="paymentUrl" class="form-input" value="${u(k.paymentUrl)}" required />
          </div>
          <div class="form-field">
            <label class="form-label" for="setGenerationMode">Режим генерации заказов</label>
            <select id="setGenerationMode" name="generationMode" class="form-select">
              <option value="manual" ${H==="manual"?"selected":""}>Ручная обработка оператором (manual)</option>
              <option value="ai_live" ${H==="ai_live"?"selected":""}>Автогенерация через ИИ-API (.env)</option>
            </select>
          </div>
        </div>
        <div class="form-field">
          <label class="form-label" for="setPaymentHint">Подсказка по оплате (paymentHint)</label>
          <textarea id="setPaymentHint" name="paymentHint" class="form-textarea" required>${u(k.paymentHint)}</textarea>
        </div>
        <div class="form-field">
          <label class="form-label" for="setLegalDetails">Полные реквизиты ИП / организации (для юр. страниц)</label>
          <textarea id="setLegalDetails" name="legalDetails" class="form-textarea" rows="6">${u(k.legalDetails??"")}</textarea>
        </div>
        ${r.length>0?`
          <div class="form-field">
            <span class="form-label">Статус ИИ-провайдеров (.env)</span>
            <div class="provider-status-grid">
              ${r.map(S=>`
                <div class="provider-pill ${S.configured?"is-ok":"is-off"}">
                  <div class="provider-pill-meta">
                    <strong>${u(C[S.mode])}</strong>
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
    `,(x=g.querySelector("#adminSettingsForm"))==null||x.addEventListener("submit",async S=>{var me;S.preventDefault();const G=new FormData(S.currentTarget),B=String(G.get("generationMode")??"manual")==="ai_live"?"ai_live":"manual",U=si.safeParse({brandName:String(G.get("brandName")??""),legalEntity:String(G.get("legalEntity")??""),contactEmail:String(G.get("contactEmail")??""),operatorTelegramUrl:String(G.get("operatorTelegramUrl")??""),operatorMaxUrl:String(G.get("operatorMaxUrl")??""),paymentUrl:String(G.get("paymentUrl")??""),paymentHint:String(G.get("paymentHint")??""),legalDetails:String(G.get("legalDetails")??"")});if(!U.success){F(((me=U.error.issues[0])==null?void 0:me.message)??"Проверьте поля");return}try{const J=await pe.updateAdminSettings({...U.data,generationMode:B});an(J.config),F("Настройки сайта сохранены")}catch(J){F(J instanceof Oe?J.message:"Ошибка сохранения")}})},M=g=>{const k=I.publicConfig.calculator,H=k.pricingMode??"per_word";g.innerHTML=`
      <h2 class="card-title">Настройки калькулятора</h2>
      <div class="grid-2">
        <form id="adminCalcForm" class="form-stack">
          <div class="form-field">
            <label class="form-label" for="calcPricingMode">Режим расчёта</label>
            <select id="calcPricingMode" name="pricingMode" class="form-select">
              <option value="per_word" ${H==="per_word"?"selected":""}>По словам (X × Кг)</option>
              <option value="fixed" ${H==="fixed"?"selected":""}>Фиксированная цена</option>
            </select>
          </div>
          <div class="grid-2">
            <div class="form-field">
              <label class="form-label" for="calcWordPrice">Цена слова (wordPrice)</label>
              <input id="calcWordPrice" name="wordPrice" type="number" step="0.01" min="0" class="form-input" value="${u(String(Number(k.wordPrice)||0))}" required />
            </div>
            <div class="form-field">
              <label class="form-label" for="calcMinWords">Мин. слов (minWords)</label>
              <input id="calcMinWords" name="minWords" type="number" step="1" min="0" class="form-input" value="${u(String(Number(k.minWords)||0))}" required />
            </div>
          </div>
          <div class="grid-2">
            <div class="form-field">
              <label class="form-label" for="calcMinOrderRub">Минимальная сумма заказа, ₽</label>
              <input id="calcMinOrderRub" name="minOrderRub" type="number" step="1" min="0" class="form-input" value="${u(String(Number(k.minOrderRub)||0))}" required />
            </div>
            <div class="form-field">
              <label class="form-label" for="calcMaxOrderRub">Макс. стоимость заказа, ₽ (0 = без лимита)</label>
              <input id="calcMaxOrderRub" name="maxOrderRub" type="number" step="1" min="0" class="form-input" value="${u(String(Number(k.maxOrderRub??0)||0))}" required />
            </div>
          </div>
          <div class="grid-3">
            <div class="form-field">
              <label class="form-label" for="calcPoem">Кг / Фикс · Стих</label>
              <input id="calcPoem" name="coefPoem" type="number" step="0.1" min="0" class="form-input" value="${u(String(Number(k.coefPoem)||0))}" required />
            </div>
            <div class="form-field">
              <label class="form-label" for="calcSong">Кг / Фикс · Песня</label>
              <input id="calcSong" name="coefSong" type="number" step="0.1" min="0" class="form-input" value="${u(String(Number(k.coefSong)||0))}" required />
            </div>
            <div class="form-field">
              <label class="form-label" for="calcClip">Кг / Фикс · Клип</label>
              <input id="calcClip" name="coefClip" type="number" step="0.1" min="0" class="form-input" value="${u(String(Number(k.coefClip)||0))}" required />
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
              <option value="poem" ${$==="poem"?"selected":""}>Стих</option>
              <option value="song" ${$==="song"?"selected":""}>Песня</option>
              <option value="clip" ${$==="clip"?"selected":""}>Видеоклип</option>
            </select>
          </div>
          <div class="form-field">
            <label class="form-label" for="calcPreviewPrompt">Тестовый промпт</label>
            <textarea id="calcPreviewPrompt" class="form-textarea">${u(_)}</textarea>
          </div>
          <div id="adminCalcPreviewOutput" class="calc-box stitch-admin-calc-out"></div>
        </div>
      </div>
    `;const C=g.querySelector("#adminCalcForm"),x=g.querySelector("#calcPreviewMode"),S=g.querySelector("#calcPreviewPrompt"),G=g.querySelector("#adminCalcPreviewOutput"),q=()=>{if(!C||!G)return;const B=new FormData(C),me={pricingMode:String(B.get("pricingMode")??"per_word")==="fixed"?"fixed":"per_word",wordPrice:Number(B.get("wordPrice")??0)||0,minWords:Math.max(0,Math.floor(Number(B.get("minWords")??0)||0)),minOrderRub:Number(B.get("minOrderRub")??0)||0,maxOrderRub:Math.max(0,Number(B.get("maxOrderRub")??0)||0),coefPoem:Number(B.get("coefPoem")??0)||0,coefSong:Number(B.get("coefSong")??0)||0,coefClip:Number(B.get("coefClip")??0)||0,updatedAt:k.updatedAt};$=(x==null?void 0:x.value)||"song",_=(S==null?void 0:S.value)??"";const J=$s(_,$,me);G.innerHTML=`
        <div class="calc-head">
          <span class="calc-title">${u(Ba($))}</span>
          <span class="calc-formula-badge">${u(J.formulaText)}</span>
        </div>
        <div class="calc-total-row">
          <span>Итого (${J.effectiveWords} сл.):</span>
          <strong class="calc-total-val">${u(Ae(J.totalRub))}</strong>
        </div>
      `};C==null||C.addEventListener("input",q),C==null||C.addEventListener("change",q),x==null||x.addEventListener("change",q),S==null||S.addEventListener("input",q),q(),C==null||C.addEventListener("submit",async B=>{var J;B.preventDefault();const U=new FormData(C),me=ni.safeParse({pricingMode:String(U.get("pricingMode")??"per_word"),wordPrice:Number(U.get("wordPrice")),minWords:Number(U.get("minWords")),minOrderRub:Number(U.get("minOrderRub")),maxOrderRub:Number(U.get("maxOrderRub")??0),coefPoem:Number(U.get("coefPoem")),coefSong:Number(U.get("coefSong")),coefClip:Number(U.get("coefClip"))});if(!me.success){F(((J=me.error.issues[0])==null?void 0:J.message)??"Проверьте числа");return}try{await pe.updateAdminCalculator(me.data),await fr(),F("Настройки калькулятора обновлены")}catch(h){F(h instanceof Oe?h.message:"Ошибка сохранения")}})},L=g=>{var k,H,C;g.innerHTML=`
      <div style="display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap;">
        <h2 class="card-title">Пользователи и балансы</h2>
        <form id="adminUserSearchForm" style="display: flex; gap: 8px;">
          <input id="adminUserSearchInput" class="form-input" style="width: 240px;" placeholder="Поиск по email или имени..." value="${u(d)}" />
          <button type="submit" class="btn btn-ghost" style="height: 38px;">Найти</button>
        </form>
      </div>

      ${p?`
        <form id="adminBalanceForm" class="card" style="background: var(--bg-elevated); padding: 14px;">
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px;">
            <strong>Корректировка баланса: ${u(p.displayName)} (${u(p.email)})</strong>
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
            ${o.length===0?'<tr><td colspan="6" class="empty-state">Пользователи не найдены</td></tr>':o.map(x=>`
                  <tr>
                    <td><strong>${u(x.displayName)}</strong></td>
                    <td>${u(x.email)}</td>
                    <td><span class="studio-tag ${x.role==="admin"?"is-accent":""}">${u(x.role)}</span></td>
                    <td style="font-family: var(--font-mono); color: var(--gold);">${u(Ae(x.balanceRub))}</td>
                    <td style="color: var(--text-secondary); white-space: nowrap;">${u(ha(x.createdAt))}</td>
                    <td>
                      <button type="button" class="btn btn-subtle" data-pick-user="${u(x.id)}">Изменить баланс</button>
                    </td>
                  </tr>
                `).join("")}
          </tbody>
        </table>
      </div>
    `,(k=g.querySelector("#adminUserSearchForm"))==null||k.addEventListener("submit",async x=>{x.preventDefault();const S=g.querySelector("#adminUserSearchInput");d=(S==null?void 0:S.value.trim())??"",await N()}),g.querySelectorAll("[data-pick-user]").forEach(x=>{x.addEventListener("click",()=>{const S=x.dataset.pickUser;p=o.find(G=>G.id===S)??null,D()})}),(H=g.querySelector("#cancelBalanceAdjustBtn"))==null||H.addEventListener("click",()=>{p=null,D()}),(C=g.querySelector("#adminBalanceForm"))==null||C.addEventListener("submit",async x=>{var q;if(x.preventDefault(),!p)return;const S=new FormData(x.currentTarget),G=ri.safeParse({amountRub:Number(S.get("amountRub")),comment:String(S.get("comment")??"")});if(!G.success){F(((q=G.error.issues[0])==null?void 0:q.message)??"Проверьте сумму и комментарий");return}try{await pe.adjustUserBalance(p.id,G.data),p=null,F("Баланс пользователя обновлён"),await N()}catch(B){F(B instanceof Oe?B.message:"Ошибка корректировки")}})},j=g=>{var S,G;g.innerHTML=`
      <h2 class="card-title">Заказы пользователей (${f.length})</h2>

      ${m?`
        <form id="adminOrderEditForm" class="card" style="background: var(--bg-elevated); padding: 14px;">
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px;">
            <strong>Редактирование заказа: ${u(m.title)}</strong>
            <button id="cancelOrderEditBtn" type="button" class="btn btn-subtle">Отмена</button>
          </div>
          <div class="form-field">
            <label class="form-label" for="ordStatus">Статус</label>
            <select id="ordStatus" name="status" class="form-select">
              ${vi.map(q=>`<option value="${q.value}" ${(m==null?void 0:m.status)===q.value?"selected":""}>${q.label}</option>`).join("")}
            </select>
          </div>
          <label id="ordRefundOnFailWrap" class="form-checkbox-row">
            <input id="ordRefundOnFail" name="refundOnFail" type="checkbox" />
            <span>Вернуть средства пользователю на баланс при статусе «Ошибка»</span>
          </label>
          <div class="form-field">
            <label class="form-label" for="ordResultText">Текст результата (resultText)</label>
            <textarea id="ordResultText" name="resultText" class="form-textarea">${u(m.resultText??"")}</textarea>
          </div>
          <div class="form-field">
            <label class="form-label" for="ordResultUrl">Ссылка на файл (resultUrl)</label>
            <input id="ordResultUrl" name="resultUrl" class="form-input" value="${u(m.resultUrl??"")}" placeholder="https://..." />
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
            ${f.length===0?'<tr><td colspan="7" class="empty-state">Заказов пока нет</td></tr>':f.map(q=>{const B=q,U=B.status==="failed"&&B.errorMessage?`<div style="font-size: 11.5px; color: var(--accent-red); margin-top: 4px;">${u(B.errorMessage.slice(0,120))}${B.errorMessage.length>120?"…":""}</div>`:"";return`
                  <tr>
                    <td style="white-space: nowrap; color: var(--text-secondary);">${u(ha(B.createdAt))}</td>
                    <td>${u(B.userEmail??B.userId)}</td>
                    <td><span class="studio-tag is-accent">${u(Ba(B.mode))}</span></td>
                    <td style="max-width: 280px;">
                      <div style="font-weight: 600;">${u(B.title)}</div>
                      <div style="font-size: 12px; color: var(--text-muted);">${u(B.prompt.slice(0,100))}${B.prompt.length>100?"…":""}</div>
                      ${U}
                    </td>
                    <td style="font-family: var(--font-mono); white-space: nowrap;">${u(Ae(B.costRub))}</td>
                    <td><span class="status-badge status-${u(B.status)}">${u(B.status)}</span></td>
                    <td style="white-space: nowrap;">
                      <div style="display: flex; gap: 6px; align-items: center;">
                        <button type="button" class="btn btn-subtle" data-edit-order="${u(B.id)}">Изменить</button>
                        ${B.status==="failed"?`<button type="button" class="btn btn-subtle" data-retry-order="${u(B.id)}">Повторить</button>`:""}
                      </div>
                    </td>
                  </tr>
                `}).join("")}
          </tbody>
        </table>
      </div>
    `,g.querySelectorAll("[data-edit-order]").forEach(q=>{q.addEventListener("click",()=>{const B=q.dataset.editOrder;m=f.find(U=>U.id===B)??null,D()})}),g.querySelectorAll("[data-retry-order]").forEach(q=>{q.addEventListener("click",async()=>{const B=q.dataset.retryOrder;if(B){q.disabled=!0;try{await pe.retryAdminOrder(B),F("Заказ поставлен на повторную генерацию"),await N()}catch(U){q.disabled=!1,F(U instanceof Oe?U.message:"Не удалось повторить заказ")}}})}),(S=g.querySelector("#cancelOrderEditBtn"))==null||S.addEventListener("click",()=>{m=null,D()});const k=g.querySelector("#ordStatus"),H=g.querySelector("#ordRefundOnFail"),C=g.querySelector("#ordRefundOnFailWrap"),x=()=>{if(!m||!k||!H)return;const q=k.value==="failed"&&m.status!=="failed"&&m.costKopeks>0;H.disabled=!q,q||(H.checked=!1),C&&(C.style.opacity=q?"1":"0.55")};k==null||k.addEventListener("change",x),x(),(G=g.querySelector("#adminOrderEditForm"))==null||G.addEventListener("submit",async q=>{var Ne;if(q.preventDefault(),!m)return;const B=q.currentTarget,U=new FormData(B),me=String(U.get("resultText")??"").trim(),J=String(U.get("resultUrl")??"").trim(),h=!!(H&&!H.disabled&&H.checked),de=ii.safeParse({status:String(U.get("status")??"pending"),resultText:me||null,resultUrl:J||null});if(!de.success){F(((Ne=de.error.issues[0])==null?void 0:Ne.message)??"Проверьте поля заказа");return}try{await pe.updateAdminOrder(m.id,{...de.data,refundOnFail:h}),m=null,F("Заказ обновлён"),await N()}catch(he){F(he instanceof Oe?he.message:"Ошибка обновления заказа")}})},E=g=>{var k,H;g.innerHTML=`
      <h2 class="card-title">Управление FAQ</h2>
      <form id="adminFaqForm" class="card" style="background: var(--bg-elevated); padding: 14px;">
        <div style="display: flex; align-items: center; justify-content: space-between;">
          <strong>${b?"Редактировать вопрос":"Добавить новый вопрос"}</strong>
          ${b?'<button id="cancelFaqEditBtn" type="button" class="btn btn-subtle">Отмена</button>':""}
        </div>
        <div class="form-field">
          <label class="form-label" for="faqQuestion">Вопрос</label>
          <input id="faqQuestion" name="question" class="form-input" value="${u((b==null?void 0:b.question)??"")}" required />
        </div>
        <div class="form-field">
          <label class="form-label" for="faqAnswer">Ответ</label>
          <textarea id="faqAnswer" name="answer" class="form-textarea" required>${u((b==null?void 0:b.answer)??"")}</textarea>
        </div>
        <div class="grid-2">
          <div class="form-field">
            <label class="form-label" for="faqSortOrder">Порядок сортировки</label>
            <input id="faqSortOrder" name="sortOrder" type="number" class="form-input" value="${u(String(Number((b==null?void 0:b.sortOrder)??10)||0))}" required />
          </div>
          <label class="form-checkbox-row" style="align-self: end; padding-bottom: 8px;">
            <input id="faqPublished" name="isPublished" type="checkbox" ${b?b.isPublished?"checked":"":"checked"} />
            <span>Опубликовано</span>
          </label>
        </div>
        <div>
          <button type="submit" class="btn btn-gold">${b?"Сохранить вопрос":"Добавить вопрос"}</button>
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
            ${y.length===0?'<tr><td colspan="4" class="empty-state">Вопросов пока нет</td></tr>':y.map(C=>`
                  <tr>
                    <td style="font-family: var(--font-mono);">${u(String(Number(C.sortOrder)||0))}</td>
                    <td>
                      <strong>${u(C.question)}</strong>
                      <div style="font-size: 12px; color: var(--text-muted); margin-top: 2px;">${u(C.answer.slice(0,110))}${C.answer.length>110?"…":""}</div>
                    </td>
                    <td>${C.isPublished?"Опубликован":"Скрыт"}</td>
                    <td style="white-space: nowrap;">
                      <button type="button" class="btn btn-subtle" data-edit-faq="${u(C.id)}">Изм.</button>
                      <button type="button" class="btn btn-subtle" style="color: var(--danger);" data-del-faq="${u(C.id)}">Удалить</button>
                    </td>
                  </tr>
                `).join("")}
          </tbody>
        </table>
      </div>
    `,(k=g.querySelector("#cancelFaqEditBtn"))==null||k.addEventListener("click",()=>{b=null,D()}),g.querySelectorAll("[data-edit-faq]").forEach(C=>{C.addEventListener("click",()=>{const x=C.dataset.editFaq;b=y.find(S=>S.id===x)??null,D()})}),g.querySelectorAll("[data-del-faq]").forEach(C=>{C.addEventListener("click",async()=>{const x=C.dataset.delFaq;if(x)try{await pe.deleteAdminFaq(x),(b==null?void 0:b.id)===x&&(b=null),F("Вопрос удалён"),await N()}catch(S){F(S instanceof Oe?S.message:"Ошибка удаления")}})}),(H=g.querySelector("#adminFaqForm"))==null||H.addEventListener("submit",async C=>{var B,U;C.preventDefault();const x=C.currentTarget,S=new FormData(x),G=((B=x.querySelector("#faqPublished"))==null?void 0:B.checked)===!0,q=oi.safeParse({question:String(S.get("question")??""),answer:String(S.get("answer")??""),sortOrder:Number(S.get("sortOrder")??10),isPublished:G});if(!q.success){F(((U=q.error.issues[0])==null?void 0:U.message)??"Проверьте поля FAQ");return}try{b?(await pe.updateAdminFaq(b.id,q.data),F("Вопрос обновлён")):(await pe.createAdminFaq(q.data),F("Вопрос добавлен")),b=null,await N()}catch(me){F(me instanceof Oe?me.message:"Ошибка сохранения FAQ")}})},N=async()=>{if(s||!I.user||I.user.role!=="admin"){D();return}try{const g=await pe.getAdminOverview();if(s)return;if(n=g.stats,r=g.providers??[],JSON.stringify(g.config)!==JSON.stringify(I.publicConfig)&&an(g.config),a==="users"){const k=await pe.getAdminUsers(d);s||(o=k.users)}else if(a==="orders"){const k=await pe.getAdminOrders();s||(f=k.orders)}else if(a==="faq"){const k=await pe.getAdminFaq();s||(y=k.items)}}catch(g){s||F(g instanceof Oe?g.message:"Ошибка загрузки админ-данных")}D()};return N(),()=>{s=!0}}function yi(t,e={}){let a=e.initialTab??"login",s="",n=!1,r=!1,o="",d="",p="",f=!1;const m=()=>{r||(r=!0,t.innerHTML="",document.removeEventListener("keydown",y))},y=$=>{$.key==="Escape"&&m()};document.addEventListener("keydown",y);const b=()=>{const $=t.querySelector("#authDisplayName"),z=t.querySelector("#authEmail"),D=t.querySelector("#authPassword"),ne=t.querySelector("#authAcceptLegal");$&&(o=$.value),z&&(d=z.value),D&&(p=D.value),ne&&(f=ne.checked)},_=()=>{var D,ne;if(r)return;t.innerHTML=`
      <div id="authModalBackdrop" class="modal-backdrop is-open" role="dialog" aria-modal="true" aria-labelledby="authModalTitle">
        <div class="modal-dialog modal-dialog-sm">
          <div class="modal-head">
            <div>
              <h2 id="authModalTitle">${a==="login"?"Вход в студию":"Регистрация"}</h2>
              <p>${a==="login"?"Войдите, чтобы создавать стихи, песни и клипы":"Создайте аккаунт для доступа к студии и балансу"}</p>
            </div>
            <button id="closeAuthModalBtn" type="button" class="modal-close" aria-label="Закрыть окно">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          <div class="auth-tabs" role="tablist">
            <button type="button" class="auth-tab-btn ${a==="login"?"is-active":""}" data-auth-tab="login">Вход</button>
            <button type="button" class="auth-tab-btn ${a==="register"?"is-active":""}" data-auth-tab="register">Регистрация</button>
          </div>

          ${s?`<div class="form-error" role="alert">${u(s)}</div>`:""}

          <form id="authForm" class="form-stack" novalidate>
            ${a==="register"?`
              <div class="form-field">
                <label class="form-label" for="authDisplayName">Имя</label>
                <input id="authDisplayName" name="displayName" type="text" class="form-input" value="${u(o)}" placeholder="Например, Алексей" required autocomplete="name" />
              </div>
            `:""}

            <div class="form-field">
              <label class="form-label" for="authEmail">Email</label>
              <input id="authEmail" name="email" type="email" class="form-input" value="${u(d)}" placeholder="name@mail.ru" required autocomplete="email" />
            </div>

            <div class="form-field">
              <label class="form-label" for="authPassword">Пароль</label>
              <input id="authPassword" name="password" type="password" class="form-input" placeholder="${a==="register"?"Минимум 8 символов":"Введите пароль"}" minlength="${a==="register"?"8":"1"}" required autocomplete="${a==="login"?"current-password":"new-password"}" />
            </div>

            ${a==="register"?`
              <label class="form-checkbox-row">
                <input id="authAcceptLegal" name="acceptLegal" type="checkbox" ${f?"checked":""} />
                <span>
                  Принимаю <a href="/legal/terms" data-link>Пользовательское соглашение</a> и
                  <a href="/legal/privacy" data-link>Политику конфиденциальности</a>
                </span>
              </label>
            `:""}

            <button type="submit" class="btn-generate" ${n?"disabled":""}>
              ${n?"Подождите...":a==="login"?"Войти":"Создать аккаунт"}
            </button>
          </form>
        </div>
      </div>
    `;const $=t.querySelector("#authPassword");$&&p&&($.value=p),(D=t.querySelector("#closeAuthModalBtn"))==null||D.addEventListener("click",m),(ne=t.querySelector("#authModalBackdrop"))==null||ne.addEventListener("click",M=>{M.target===M.currentTarget&&m()}),t.querySelectorAll("[data-auth-tab]").forEach(M=>{M.addEventListener("click",()=>{const L=M.dataset.authTab;(L==="login"||L==="register")&&(b(),L!==a&&(p=""),a=L,s="",_())})}),t.querySelectorAll("a[data-link]").forEach(M=>{M.addEventListener("click",()=>{m()})});const z=t.querySelector("#authForm");z==null||z.addEventListener("submit",async M=>{var N,g,k,H,C;if(M.preventDefault(),n||r)return;s="";const L=new FormData(z),j=String(L.get("email")??"").trim(),E=String(L.get("password")??"");if(d=j,p=E,a==="login"){const x=ti.safeParse({email:j,password:E});if(!x.success){s=((N=x.error.issues[0])==null?void 0:N.message)??"Проверьте поля формы",_();return}n=!0,_();try{const S=await pe.login(x.data);if(r){Xt(S.user);return}Xt(S.user),F(`Добро пожаловать, ${S.user.displayName}!`),m(),(g=e.onSuccess)==null||g.call(e)}catch(S){if(r)return;n=!1,s=S instanceof Oe?S.message:"Ошибка авторизации",_()}}else{const x=String(L.get("displayName")??"").trim(),S=((k=z.querySelector("#authAcceptLegal"))==null?void 0:k.checked)===!0;o=x,f=S;const G=ei.safeParse({email:j,password:E,displayName:x,acceptLegal:S});if(!G.success){s=((H=G.error.issues[0])==null?void 0:H.message)??"Проверьте поля формы",_();return}n=!0,_();try{const q=await pe.register(G.data);if(r){Xt(q.user);return}Xt(q.user),F(`Аккаунт создан! Добро пожаловать, ${q.user.displayName}`),m(),(C=e.onSuccess)==null||C.call(e)}catch(q){if(r)return;n=!1,s=q instanceof Oe?q.message:"Ошибка регистрации",_()}}})};return _(),m}const xi=[{id:"f1",question:"Как рассчитывается стоимость генерации?",answer:"Стоимость считается по формуле X × Кг = Y, где X — количество слов в вашем промпте (с учётом минимального порога), а Кг — коэффициент выбранного формата: стих, песня или видеоклип.",sortOrder:1,isPublished:!0},{id:"f2",question:"Как пополнить баланс на платформе?",answer:"Нажмите «+ Пополнить» в шапке или в личном кабинете, перейдите по защищённой ссылке оплаты и после подтверждения баланс обновится.",sortOrder:2,isPublished:!0},{id:"f3",question:"Чем отличаются режимы «Стих», «Песня» и «Видеоклип»?",answer:"«Стих» создаёт текст с ритмом и рифмой, «Песня» — готовый аудиомикс с вокалом и аранжировкой, а «Видеоклип» добавляет видеоряд и синхронизированные титры.",sortOrder:3,isPublished:!0},{id:"f4",question:"Сколько времени занимает обработка заказа?",answer:"Обычно генерация занимает от 30 секунд до нескольких минут. Готовый материал сразу появляется в Личном кабинете и в библиотеке Студии.",sortOrder:4,isPublished:!0},{id:"f5",question:"Можно ли скорректировать результат или уточнить параметры?",answer:"Да, в Студии доступна монтажная лента для подрезки и редактирования клипа, а также кнопка вызова оператора в Telegram.",sortOrder:5,isPublished:!0},{id:"f6",question:"Где хранятся мои заказы и история списаний?",answer:"Все созданные проекты и операции по балансу сохраняются в вашем Личном кабинете во вкладках «История заказов» и «Пополнения и списания».",sortOrder:6,isPublished:!0}];function wi(t){let e=[],a=!0,s=null,n=!1;const r=()=>{if(n)return;const{publicConfig:d}=I,p=Pe(d.operatorTelegramUrl),f=Pe(d.operatorMaxUrl);t.innerHTML=`
      <main class="stitch-faq-main">
        <h1 class="stitch-faq-h1">Частые<br/>вопросы</h1>

        

        <div class="stitch-faq-grid">
          <div class="stitch-faq-col-left">
            ${a?'<div class="empty-state">Загрузка вопросов...</div>':e.length===0?'<div class="empty-state">Список вопросов пока пуст.</div>':`
                <div class="stitch-faq-list">
                  ${e.map((m,y)=>{const b=s===m.id,_=String(y+1).padStart(2,"0");return`
                        <article class="stitch-faq-item ${b?"is-open":""}">
                          <button type="button" class="stitch-faq-trigger" data-faq-id="${u(m.id)}" aria-expanded="${String(b)}">
                            <span class="stitch-faq-num">${_}</span>
                            <span class="stitch-faq-q">${u(m.question)}</span>
                            <span class="stitch-faq-sign" aria-hidden="true">${b?"−":"+"}</span>
                          </button>
                          <div class="stitch-faq-answer">${u(m.answer)}</div>
                        </article>
                      `}).join("")}
                </div>
              `}
          </div>

          <aside class="stitch-faq-col-right">
            <div class="stitch-faq-operator-island">
              <p>Не знаете, как составить промт? Позовите оператора, и он вам поможет</p>
              <div class="cta-cluster" style="flex-wrap: wrap;">
                ${p?`<a href="${u(p)}" target="_blank" rel="noopener noreferrer" class="btn-pill stitch-faq-op-btn">Написать в Telegram</a>`:""}
                ${f?`<a href="${u(f)}" target="_blank" rel="noopener noreferrer" class="btn-pill stitch-faq-op-btn">Написать в MAX</a>`:""}
                ${!p&&!f?'<a href="/studio" data-link class="btn-pill stitch-faq-op-btn">Открыть студию</a>':""}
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
    `,t.querySelectorAll("[data-faq-id]").forEach(m=>{m.addEventListener("click",()=>{const y=m.dataset.faqId??null;s=s===y?null:y,r()})})};return(async()=>{var d,p;try{const f=await pe.getPublicFaq();if(n)return;e=f.items,s=((d=e[0])==null?void 0:d.id)??null}catch{if(n)return;e=xi,s=((p=e[0])==null?void 0:p.id)??null}finally{n||(a=!1,r())}})(),()=>{n=!0}}const ki=[{freq:1.75,speed:.72,ampScale:.95,phase:0,lineWidth:2.35,alphaDark:.88,alphaLight:.78,stops:["#FFE600","#FF3300","#FF8A00"],stopsLight:["#EAB308","#FF3300","#EA580C"]},{freq:2.35,speed:-.58,ampScale:.74,phase:1.4,lineWidth:1.75,alphaDark:.65,alphaLight:.56,stops:["#FF3300","#FFE600","#FF8A00"],stopsLight:["#FF3300","#D97706","#0B0D12"]},{freq:3.1,speed:.92,ampScale:.56,phase:2.7,lineWidth:1.35,alphaDark:.48,alphaLight:.42,stops:["#FFE600","#FF8A00","#FFFFFF"],stopsLight:["#CA8A04","#FF3300","#3F4654"]},{freq:1.25,speed:-.4,ampScale:1.08,phase:4.1,lineWidth:1.2,alphaDark:.34,alphaLight:.3,stops:["#FF8A00","#FF3300","#FFE600"],stopsLight:["#EA580C","#DC2626","#EAB308"]},{freq:4.05,speed:1.15,ampScale:.38,phase:5.2,lineWidth:1,alphaDark:.28,alphaLight:.24,stops:["#FFFFFF","#FFE600","#FF3300"],stopsLight:["#0B0D12","#D97706","#FF3300"]}];function _i(t){const e=Math.max(0,Math.min(1,t));return 1-Math.pow(1-e,3)}function Si(t){t.querySelectorAll(".stitch-hero-aura-canvas, .stitch-hero-aura-fallback").forEach(h=>h.remove());const a=document.createElement("canvas");a.className="stitch-hero-aura-canvas",a.setAttribute("aria-hidden","true"),t.prepend(a);const s=a.getContext("2d",{alpha:!0});if(!s)return()=>{a.remove()};let n=Tt(),r=0,o=0,d=1,p=0,f=!0,m=!0,y=!1;const b=window.matchMedia("(prefers-reduced-motion: reduce)");let _=b.matches;const $=performance.now();let z=$,D=.5,ne=.5,M=.5,L=.5,j=0,E=0;const N=[],g=()=>{const h=a.getBoundingClientRect();r=Math.max(1,Math.round(h.width)),o=Math.max(1,Math.round(h.height)),d=Math.min(window.devicePixelRatio||1,2),a.width=Math.round(r*d),a.height=Math.round(o*d)},k=h=>{if(y||r<=1||o<=1)return;const de=Math.min(.05,Math.max(.001,(h-z)/1e3));z=h;const Ne=1-Math.exp(-de*9);M+=(D-M)*Ne,L+=(ne-L)*Ne,E+=(j-E)*Ne;const he=_?1:_i((h-$)/1200),Ze=_?0:(h-$)/1e3;for(;N.length>0;){const ie=N[0];if(!ie||h-ie.bornAt<=1400)break;N.shift()}s.save(),s.setTransform(d,0,0,d,0,0),s.clearRect(0,0,r,o);const ue=n==="dark",ot=r*.5,Qe=o*.52,lt=Math.min(92,Math.max(36,o*.165))*he,ct=r*(.34+(M-.5)*.08),mt=o*(.48+(L-.5)*.08),jt=Math.min(r*.34,o*.68),Fe=s.createRadialGradient(ct,mt,0,ct,mt,jt);ue?(Fe.addColorStop(0,`rgba(255, 230, 0, ${(.16*he).toFixed(3)})`),Fe.addColorStop(.5,`rgba(255, 138, 0, ${(.065*he).toFixed(3)})`),Fe.addColorStop(1,"rgba(255, 230, 0, 0)")):(Fe.addColorStop(0,`rgba(255, 230, 0, ${(.14*he).toFixed(3)})`),Fe.addColorStop(.5,`rgba(255, 138, 0, ${(.05*he).toFixed(3)})`),Fe.addColorStop(1,"rgba(255, 230, 0, 0)")),s.fillStyle=Fe,s.fillRect(0,0,r,o);const ft=r*(.66+(M-.5)*.08),le=o*(.52+(L-.5)*.08),we=Math.min(r*.34,o*.66),Se=s.createRadialGradient(ft,le,0,ft,le,we);if(ue?(Se.addColorStop(0,`rgba(255, 51, 0, ${(.15*he).toFixed(3)})`),Se.addColorStop(.5,`rgba(255, 138, 0, ${(.055*he).toFixed(3)})`),Se.addColorStop(1,"rgba(255, 51, 0, 0)")):(Se.addColorStop(0,`rgba(255, 51, 0, ${(.095*he).toFixed(3)})`),Se.addColorStop(.5,`rgba(234, 88, 12, ${(.04*he).toFixed(3)})`),Se.addColorStop(1,"rgba(255, 51, 0, 0)")),s.fillStyle=Se,s.fillRect(0,0,r,o),E>.01){const ie=M*r,ke=L*o,Te=Math.min(r,o)*.34,ge=s.createRadialGradient(ie,ke,0,ie,ke,Te);ue?(ge.addColorStop(0,`rgba(255, 230, 0, ${(.16*E).toFixed(3)})`),ge.addColorStop(.45,`rgba(255, 51, 0, ${(.08*E).toFixed(3)})`),ge.addColorStop(1,"rgba(255, 51, 0, 0)")):(ge.addColorStop(0,`rgba(255, 230, 0, ${(.14*E).toFixed(3)})`),ge.addColorStop(.45,`rgba(255, 51, 0, ${(.06*E).toFixed(3)})`),ge.addColorStop(1,"rgba(255, 51, 0, 0)")),s.fillStyle=ge,s.fillRect(0,0,r,o)}const dt=r<560?44:76,Et=Math.min(r*.82,1080)*he,Ct=ot-Et*.5;s.lineWidth=1;for(let ie=0;ie<=dt;ie+=1){const ke=ie/dt,Te=Ct+ke*Et,ge=Math.sin(ke*Math.PI),qe=Math.abs(ke-M),Ue=E*Math.exp(-(qe*qe)/.018);let Ge=0;for(const Ee of N){const X=(h-Ee.bornAt)/1e3,Ce=X*.85,Ve=Math.abs(Math.abs(ke-Ee.xNorm)-Ce);Ve<.08&&(Ge+=(1-X/1.4)*Math.cos(Ve/.08*Math.PI*.5)*Ee.strength)}const Ke=(6+Math.abs(Math.sin(ke*15+Ze*1.4)*Math.cos(ke*7-Ze*.9))*26)*ge*he*(1+Ue*.95+Ge*.8);s.strokeStyle=ue?`rgba(255, 255, 255, ${(.12*ge+Ue*.2).toFixed(3)})`:`rgba(15, 23, 42, ${(.085*ge+Ue*.14).toFixed(3)})`,s.beginPath(),s.moveTo(Te,Qe-Ke),s.lineTo(Te,Qe+Ke),s.stroke()}const At=r<560?96:156,ht=Math.min(r*.92,1280)*he,We=ot-ht*.5;for(const ie of ki){const ke=ue?ie.stops:ie.stopsLight,Te=s.createLinearGradient(We,Qe,We+ht,Qe);Te.addColorStop(0,"rgba(0,0,0,0)"),Te.addColorStop(.16,ke[0]),Te.addColorStop(.5,ke[1]),Te.addColorStop(.84,ke[2]),Te.addColorStop(1,"rgba(0,0,0,0)"),s.save(),s.globalAlpha=(ue?ie.alphaDark:ie.alphaLight)*he,s.strokeStyle=Te,s.lineWidth=ie.lineWidth,s.lineCap="round",s.lineJoin="round",s.beginPath();for(let ge=0;ge<=At;ge+=1){const qe=ge/At,Ue=We+qe*ht,Ge=Math.pow(Math.sin(qe*Math.PI),1.35),Ke=qe-M,Ee=E*Math.exp(-(Ke*Ke)/.022),X=(L-.5)*32*Ee;let Ce=0;for(const Rt of N){const sa=(h-Rt.bornAt)/1e3,na=sa*.9,gt=Math.abs(qe-Rt.xNorm)-na;if(Math.abs(gt)<.11){const ra=Math.max(0,1-sa/1.4);Ce+=Math.sin(gt*58)*Math.exp(-(gt*gt)/.0028)*28*ra*Rt.strength}}const Ve=Math.sin(qe*Math.PI*2*ie.freq+Ze*ie.speed+ie.phase),wa=.42*Math.cos(qe*Math.PI*2*(ie.freq*1.65)-Ze*ie.speed*1.3+ie.phase),aa=Qe+(Ve+wa)*lt*ie.ampScale*Ge*(1+Ee*.55)+X+Ce*Ge;ge===0?s.moveTo(Ue,aa):s.lineTo(Ue,aa)}s.stroke(),s.restore()}s.restore()},H=h=>{if(!y){if(f&&m&&(k(h),!_)){p=window.requestAnimationFrame(H);return}p=0}},C=()=>{if(!y){if(_){k(performance.now());return}p===0&&f&&m&&(z=performance.now(),p=window.requestAnimationFrame(H))}},x=h=>{const de=a.getBoundingClientRect();de.width<=0||de.height<=0||(D=Math.max(0,Math.min(1,(h.clientX-de.left)/de.width)),ne=Math.max(0,Math.min(1,(h.clientY-de.top)/de.height)),j=1,_&&k(performance.now()))},S=()=>{j=0,_&&k(performance.now())},G=h=>{if(_)return;const de=a.getBoundingClientRect();if(de.width<=0)return;const Ne=Math.max(.05,Math.min(.95,(h.clientX-de.left)/de.width));N.push({xNorm:Ne,bornAt:performance.now(),strength:1}),C()},q=()=>{n=Tt(),k(performance.now())},B=()=>{f=!document.hidden,f?C():p!==0&&(window.cancelAnimationFrame(p),p=0)},U=h=>{_=h.matches,_&&p!==0&&(window.cancelAnimationFrame(p),p=0),C()},me=new ResizeObserver(()=>{g(),k(performance.now())});me.observe(a),me.observe(t);const J=new IntersectionObserver(h=>{m=h.some(de=>de.isIntersecting),m?C():p!==0&&(window.cancelAnimationFrame(p),p=0)},{threshold:.02});return J.observe(t),t.addEventListener("pointermove",x,{passive:!0}),t.addEventListener("pointerleave",S,{passive:!0}),t.addEventListener("pointerdown",G,{passive:!0}),window.addEventListener(va,q),document.addEventListener("visibilitychange",B),b.addEventListener("change",U),g(),C(),()=>{y=!0,p!==0&&(window.cancelAnimationFrame(p),p=0),me.disconnect(),J.disconnect(),t.removeEventListener("pointermove",x),t.removeEventListener("pointerleave",S),t.removeEventListener("pointerdown",G),window.removeEventListener(va,q),document.removeEventListener("visibilitychange",B),b.removeEventListener("change",U),a.remove()}}function Ti(t){let e=!1,a="song",s="Бодрый синти-поп трек про ночной мегаполис",n=null;const r=()=>{const p=t.querySelector("#landingCalcMount");if(!p)return;const f=I.publicConfig.calculator,m=$s(s,a,f);p.innerHTML=`<span class="stitch-calc-formula">${u(m.formulaText)}</span>`},o=()=>{const p=t.querySelector("#landingTariffsMount");if(!p)return;const f=I.publicConfig.calculator,m=f.pricingMode==="fixed",y=b=>m?Ae(b):`от ${Ae(Math.max(f.minOrderRub,f.minWords*f.wordPrice*b))}`;p.innerHTML=`
      <a href="/studio" data-link class="stitch-island-card is-sand" aria-label="01 Стих">
        <div class="stitch-island-stage">
          <div class="stitch-lyric-paper">
            <div class="stitch-lyric-tag">01 / ЛИРИКА</div>
            <p>В городе белых ночей<br/>звук обретает форму,<br/>каждый аккорд точней,<br/>каждый кадр — как норма.</p>
          </div>
        </div>
        <div class="stitch-island-foot">
          <span>01 СТИХ</span>
          <span>${u(y(f.coefPoem))}</span>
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
          <span>${u(y(f.coefSong))}</span>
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
          <span>${u(y(f.coefClip))}</span>
        </div>
      </a>
    `};return(()=>{if(e)return;const{publicConfig:p}=I,f=Pe(p.operatorTelegramUrl),m=Pe(p.operatorMaxUrl),y=u(p.brandName);t.innerHTML=`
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
              <button type="button" class="stitch-mode-pill ${a==="poem"?"is-selected":""}" data-landing-mode="poem">Стих</button>
              <button type="button" class="stitch-mode-pill ${a==="song"?"is-selected":""}" data-landing-mode="song">Песня</button>
              <button type="button" class="stitch-mode-pill ${a==="clip"?"is-selected":""}" data-landing-mode="clip">Клип</button>
            </div>

            <div class="stitch-calc-bottom">
              <div id="landingCalcMount"></div>
              <a href="/studio" data-link class="btn-pill">В студию →</a>
            </div>
          </div>
        </section>

        <!-- OPERATOR HELP STRIP -->
        <section class="stitch-operator-strip">
          <div class="stitch-mono-label">${y} · 2026</div>
          <div class="stitch-operator-row">
            <h3 class="stitch-operator-title">Нужна помощь с промтом?</h3>
            <div class="stitch-operator-actions">
              ${f?`<a href="${u(f)}" target="_blank" rel="noopener noreferrer" class="btn-pill btn-pill-outline">Позвать оператора в Telegram</a>`:""}
              ${m?`<a href="${u(m)}" target="_blank" rel="noopener noreferrer" class="btn-pill btn-pill-outline">Написать в MAX</a>`:""}
              ${!f&&!m?'<a href="/faq" data-link class="btn-pill btn-pill-outline">Перейти в FAQ</a>':""}
            </div>
          </div>
        </section>
      </main>
    `,o(),r(),t.querySelectorAll("[data-landing-mode]").forEach($=>{$.addEventListener("click",()=>{const z=$.dataset.landingMode;z&&(a=z,t.querySelectorAll("[data-landing-mode]").forEach(D=>{D.classList.toggle("is-selected",D.dataset.landingMode===z)}),r())})});const b=t.querySelector("#landingCalcPrompt");b==null||b.addEventListener("input",()=>{s=b.value,r()});const _=t.querySelector(".stitch-hero");_&&(n==null||n(),n=Si(_))})(),{refreshConfig:()=>{o(),r()},destroy:()=>{e=!0,n==null||n(),n=null}}}function fs(t,e){const{publicConfig:a}=I,s=a.brandName.trim(),n=a.legalEntity.trim(),r=u(s),o=u(n),p=n.length>0&&n.toLowerCase()!==s.toLowerCase()?`${r} · ${o}`:r,f=Ln(a.contactEmail),m=f?u(f):"",y=m?`<a href="mailto:${m}">${m}</a>`:"службу поддержки",b=Pe(a.operatorTelegramUrl),_=Pe(a.operatorMaxUrl),$=b?`<a href="${u(b)}" target="_blank" rel="noopener noreferrer">${u(b)}</a>`:"Telegram оператора",z=_?`<a href="${u(_)}" target="_blank" rel="noopener noreferrer">MAX оператора</a>`:"",D=z?`${$} или ${z}`:$,ne=(a.legalDetails??"").trim(),M=ne?`
      <h2>Реквизиты Исполнителя</h2>
      <div class="legal-requisites-box">
        ${ne.split(/\r?\n/).map(N=>N.trim()).filter(Boolean).map(N=>`<div>${u(N)}</div>`).join("")}
      </div>
    `:"",L={terms:"Пользовательское соглашение",privacy:"Политика конфиденциальности",cookies:"Политика использования файлов cookie"},j=(N,g)=>`<a href="/legal/${N}" data-link class="page-tab-btn ${N===e?"is-active":""}" style="display: inline-flex; align-items: center; text-decoration: none;">${g}</a>`,E=e==="terms"?`
        <h2>1. Общие положения</h2>
        <p>Настоящее Пользовательское соглашение регулирует порядок использования онлайн-сервиса <strong>${r}</strong> (далее — «Сервис»), предоставляемого <strong>${o}</strong>.</p>
        <p>Регистрируясь в Сервисе или оформляя заказ на генерацию стихов, песен или видеоклипов, пользователь подтверждает принятие условий настоящего Соглашения в полном объёме.</p>

        <h2>2. Предмет соглашения и порядок расчёта стоимости</h2>
        <p>Сервис предоставляет пользователю доступ к инструментам создания текстовых, музыкальных и видеоматериалов по описанию (промпту).</p>
        <p>Ориентировочная стоимость заказа рассчитывается в студии автоматически до подтверждения: по формуле <strong>X × Кг = Y</strong> (где X — количество слов в промпте с учётом минимального порога, а Кг — коэффициент режима «Стих», «Песня», «Видеоклип») либо по фиксированному тарифу режима, указанному в интерфейсе. Окончательная сумма списания фиксируется сервером в момент создания заказа.</p>

        <h2>3. Порядок оплаты и возврата денежных средств</h2>
        <p>Оплата заказов осуществляется с внутреннего баланса пользователя в российских рублях. При недостаточном балансе пользователь может пополнить его через платёжную форму или обратившись к оператору (${$}).</p>
        <p>Возврат неиспользованного остатка денежных средств на балансе, а также возврат по ошибочным или дублирующим списаниям осуществляется по обращению пользователя в службу поддержки на адрес ${y} или через ${$} с указанием email аккаунта, даты и суммы операции. Средства по неисполненным заказам (при техническом сбое со статусом «Ошибка») возвращаются на внутренний баланс или по исходным платёжным реквизитам в течение 3–10 рабочих дней.</p>

        <h2>4. Интеллектуальная собственность и ответственность</h2>
        <p>Пользователь обязуется не использовать Сервис для создания материалов, нарушающих законодательство РФ и права третьих лиц. Администрация Сервиса оставляет за собой право приостановить обслуживание при нарушении условий Соглашения.</p>

        <h2>5. Контакты</h2>
        <p>По всем вопросам работы Сервиса вы можете обратиться по адресу ${y} или через ${D}.</p>
        ${M}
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
        <p>Пользователь вправе запросить уточнение или удаление своих персональных данных, направив обращение на ${y} или оператору (${D}).</p>
        ${M}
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
        <p>Вопросы по политике cookie можно направлять на ${y}.</p>
      `;t.innerHTML=`
    <main class="page-main">
      <div class="page-header">
        <div>
          <h1 class="page-title">${u(L[e])}</h1>
          <p class="page-subtitle">${p}</p>
        </div>
        <a href="/studio" data-link class="btn btn-ghost">Вернуться в студию</a>
      </div>

      <nav class="legal-nav" aria-label="Юридические документы">
        ${j("terms","Пользовательское соглашение")}
        ${j("privacy","Политика конфиденциальности")}
        ${j("cookies","Политика cookie")}
      </nav>

      <article class="card legal-article">
        ${E}
      </article>
    </main>
  `}dr();nr(document);const Nn=document.getElementById("app");if(!Nn)throw new Error("Root #app element not found");Nn.innerHTML=`
  <div class="studio-shell">
    <div id="headerMount"></div>
    <div id="viewMount" style="display: flex; flex-direction: column; flex: 1; min-height: 0;"></div>
    <div id="footerMount"></div>
  </div>
  <div id="cookieMount"></div>
  <div id="modalMount"></div>
  <div id="toast" class="toast" role="status" aria-live="polite"></div>
`;const $i=document.getElementById("headerMount"),nt=document.getElementById("viewMount"),Mi=document.getElementById("footerMount"),Li=document.getElementById("cookieMount"),Fn=document.getElementById("modalMount");let xt=null,qa=null,_t=null,Je=null,ga=null;var Sn;let kn=((Sn=I.user)==null?void 0:Sn.id)??null,_n=I.authReady;const jn=t=>{var a;const e=((a=t.split("?")[0])==null?void 0:a.split("#")[0])||"/";return e.length>1&&e.endsWith("/")?e.slice(0,-1):e},_s=(t="login")=>{_t==null||_t(),_t=yi(Fn,{initialTab:t})},Ss=(t={})=>{_t==null||_t(),_t=kr(Fn,t)},Ts=()=>{wr($i,{onOpenAuth:_s,onOpenTopup:()=>Ss(),onNavigate:As,onSearchInput:t=>{I.studioSearchQuery=t,Je==null||Je.setSearchQuery(t)}}),vr(Mi)},Ei={"/":"ХитОК! — ИИ-студия стихов, песен и видеоклипов","/studio":"Студия — ХитОК!","/account":"Личный кабинет — ХитОК!","/faq":"FAQ и помощь — ХитОК!","/admin":"Админ-панель — ХитОК!"},xa=t=>{switch(qa&&(qa(),qa=null),xt&&(xt(),xt=null),Je=null,ga=null,I.currentPath=t,document.title=Ei[t]??(t.startsWith("/legal/")?"Правовая информация — ХитОК!":"ХитОК! — ИИ-студия стихов, песен и видеоклипов"),Ts(),t){case"/":{const e=Ti(nt);ga=e,xt=e.destroy;break}case"/studio":{const e=mi(nt,{onOpenAuth:_s,onOpenTopup:a=>Ss(a?{requiredKopeks:a.requiredKopeks,balanceKopeks:a.balanceKopeks,paymentUrl:a.paymentUrl}:{})});I.studioSearchQuery&&e.setSearchQuery(I.studioSearchQuery),Je=e,xt=e.destroy;break}case"/account":{xt=gi(nt,{onOpenAuth:_s,onOpenTopup:()=>Ss()});break}case"/faq":{xt=wi(nt);break}case"/admin":{xt=bi(nt,As);break}case"/legal/terms":{fs(nt,"terms");break}case"/legal/privacy":{fs(nt,"privacy");break}case"/legal/cookies":{fs(nt,"cookies");break}default:{nt.innerHTML=`
        <main class="page-main">
          <div class="card" style="max-width: 520px; margin: 24px auto; text-align: center;">
            <h1 class="page-title" style="font-size: 24px;">Страница не найдена</h1>
            <p class="page-subtitle">Запрошенный адрес не существует.</p>
            <div>
              <a href="/studio" data-link class="btn btn-gold" style="text-decoration: none;">Перейти в студию</a>
            </div>
          </div>
        </main>
      `;break}}qa=ir(nt)},Cs=()=>{{const t=window.location.hash.replace(/^#/,"");return jn(t||"/")}};function As(t){const e=jn(t);if(e===I.currentPath){window.scrollTo({top:0,behavior:"smooth"});return}window.location.hash=`#${e}`,xa(e),window.scrollTo({top:0})}document.addEventListener("click",t=>{const e=t.target,a=e==null?void 0:e.closest("a[data-link]");if(!a||t.metaKey||t.ctrlKey||t.shiftKey||t.altKey||a.target==="_blank")return;const s=a.getAttribute("href");!s||!s.startsWith("/")||(t.preventDefault(),As(s))});window.addEventListener("popstate",()=>{xa(Cs())});window.addEventListener("hashchange",()=>{const t=Cs();t!==I.currentPath&&xa(t)});mr(t=>{var s;Je==null||Je.refreshConfig(),ga==null||ga.refreshConfig();const e=((s=t.user)==null?void 0:s.id)??null;if(e!==kn||t.authReady&&!_n){if(kn=e,_n=t.authReady,t.currentPath==="/account"||t.currentPath==="/admin"){xa(t.currentPath);return}Ts(),t.currentPath==="/studio"&&(Je==null||Je.refreshAuthState());return}Ts()});ur(Li);xa(Cs());I.authReady=!0;
