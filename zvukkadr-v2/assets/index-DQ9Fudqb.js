var zn=Object.defineProperty;var Hn=(t,e,a)=>e in t?zn(t,e,{enumerable:!0,configurable:!0,writable:!0,value:a}):t[e]=a;var Ve=(t,e,a)=>Hn(t,typeof e!="symbol"?e+"":e,a);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))s(n);new MutationObserver(n=>{for(const i of n)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function a(n){const i={};return n.integrity&&(i.integrity=n.integrity),n.referrerPolicy&&(i.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?i.credentials="include":n.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(n){if(n.ep)return;n.ep=!0;const i=a(n);fetch(n.href,i)}})();const Wn=90,is=".ui-press, .ui-switch, .ui-dim, .ui-link";function Gn(t,e,a){return t<e?e:t>a?a:t}function Kn(t){return!!t.disabled||t.getAttribute("aria-disabled")==="true"}function Xn(t){if(t.classList.contains("ui-press--surface"))return"0.985";const e=t.getBoundingClientRect();return Gn(1-8/Math.max(e.width+e.height,1),.9,.985).toFixed(4)}function Gs(t,e,a){if(Kn(t))return;const s=t.getBoundingClientRect();t.style.setProperty("--ui-press-scale",Xn(t)),e!==void 0&&a!==void 0&&s.width>0&&s.height>0?(t.style.setProperty("--ui-px",`${((e-s.left)/s.width*100).toFixed(1)}%`),t.style.setProperty("--ui-py",`${((a-s.top)/s.height*100).toFixed(1)}%`)):(t.style.setProperty("--ui-px","50%"),t.style.setProperty("--ui-py","50%")),t._uiPressAt=performance.now(),t._uiPressTimer!==void 0&&window.clearTimeout(t._uiPressTimer),t.setAttribute("data-pressed","")}function rs(t){if(!t||!t.hasAttribute("data-pressed"))return;const e=performance.now()-(t._uiPressAt??0),a=Math.max(0,Wn-e);t._uiPressTimer!==void 0&&window.clearTimeout(t._uiPressTimer),t._uiPressTimer=window.setTimeout(()=>{t.removeAttribute("data-pressed"),t.style.removeProperty("--ui-px"),t.style.removeProperty("--ui-py")},a)}function Ks(t=document){t.querySelectorAll("button, .btn, .btn-pill, .btn-arrow-disc, .stitch-mode-pill, .stitch-faq-trigger, .operator-help-link").forEach(e=>{e.classList.add("ui-press","ui-focus"),(e.classList.contains("btn-gold")||e.classList.contains("btn-pill")||e.classList.contains("btn-arrow-disc")||e.classList.contains("play-btn")||e.classList.contains("balance-topup-btn")||e.classList.contains("operator-help-link"))&&(e.classList.contains("btn-pill-outline")||e.classList.add("ui-press--on-dark"))}),t.querySelectorAll('.stitch-island-card, .track-item, [role="slider"]:not(input)').forEach(e=>{e.classList.add("ui-press","ui-press--surface","ui-focus")}),t.querySelectorAll('a[href^="mailto:"], .cookie-text a, .empty-state a').forEach(e=>{e.classList.add("ui-link","ui-focus")}),t.querySelectorAll(".nav-link, .brand, .footer-links a, .stitch-faq-legal-links a, .user-name-link").forEach(e=>{e.classList.add("ui-dim","ui-focus")}),t.querySelectorAll('input:not([type="checkbox"]):not([type="radio"]):not([type="range"]), textarea, select').forEach(e=>{e.classList.add("ui-field")})}function Yn(t=document){let e=null;const a=p=>{var E;const h=p;if(h.pointerType==="mouse"&&h.button!==0)return;const y=h.target,b=(E=y==null?void 0:y.closest)==null?void 0:E.call(y,is);!b||!t.contains(b)||(e=b,Gs(b,h.clientX,h.clientY))},s=()=>{rs(e),e=null},n=p=>{var E;const h=p;if(h.repeat)return;const y=h.target,b=(E=y==null?void 0:y.closest)==null?void 0:E.call(y,is);b&&(h.key===" "||h.key==="Enter")&&(h.type==="keydown"?Gs(b):rs(b))},i=p=>{var b;const h=p.target,y=(b=h==null?void 0:h.closest)==null?void 0:b.call(h,is);y&&rs(y)};t.addEventListener("pointerdown",a,{passive:!0}),window.addEventListener("pointerup",s,{passive:!0}),window.addEventListener("pointercancel",s,{passive:!0}),t.addEventListener("keydown",n),t.addEventListener("keyup",n),t.addEventListener("focusout",i);let o=!1;const d=document.getElementById("app")??document.body,u=new MutationObserver(()=>{o||(o=!0,requestAnimationFrame(()=>{o=!1,Ks(d)}))});return u.observe(d,{childList:!0,subtree:!0}),Ks(document),()=>{u.disconnect(),t.removeEventListener("pointerdown",a),window.removeEventListener("pointerup",s),window.removeEventListener("pointercancel",s),t.removeEventListener("keydown",n),t.removeEventListener("keyup",n),t.removeEventListener("focusout",i)}}const Jn=[".stitch-calc-section",".stitch-operator-strip",".stitch-faq-item",".stitch-balance-island",".stitch-admin-preview-island"].join(", ");function Qn(t){var n;if(typeof window>"u")return()=>{};const e=Array.from(t.querySelectorAll(Jn));if(e.length===0)return()=>{};if(((n=window.matchMedia)==null?void 0:n.call(window,"(prefers-reduced-motion: reduce)").matches)||typeof IntersectionObserver>"u")return e.forEach(i=>i.classList.add("is-visible")),()=>{};e.forEach(i=>{const o=i.getBoundingClientRect();i.classList.add("zk-reveal"),o.top<window.innerHeight*.96&&i.classList.add("is-visible")});const s=new IntersectionObserver(i=>{for(const o of i)o.isIntersecting&&(o.target.classList.add("is-visible"),s.unobserve(o.target))},{threshold:.08,rootMargin:"0px 0px -24px 0px"});return e.forEach(i=>{i.classList.contains("is-visible")||s.observe(i)}),()=>s.disconnect()}function ei(t){t&&(t.classList.remove("is-spinning"),t.offsetWidth,t.classList.add("is-spinning"))}const yn="zvukkadr_theme",pa="zvukkadr:theme-change";function xn(t){return t==="light"?"light":"dark"}function Pt(){if(typeof document>"u")return"dark";const t=document.documentElement.dataset.theme;if(t==="dark"||t==="light")return t;try{return xn(localStorage.getItem(yn))}catch{return"dark"}}function ti(t){const e=xn(t);typeof document<"u"&&(document.documentElement.dataset.theme=e,document.documentElement.style.colorScheme=e);try{localStorage.setItem(yn,e)}catch{}typeof window<"u"&&window.dispatchEvent(new CustomEvent(pa,{detail:e}))}function ai(){const t=Pt()==="dark"?"light":"dark";return ti(t),t}function si(){const t=Pt();return typeof document<"u"&&(document.documentElement.dataset.theme=t,document.documentElement.style.colorScheme=t),t}const Xs="zk_cookie_accepted";function ni(t){let e=!1;try{e=localStorage.getItem(Xs)==="1"}catch{e=!1}if(e){t.innerHTML="";return}t.innerHTML=`
    <div id="cookieBanner" class="cookie-banner" role="region" aria-label="Уведомление об использовании cookie">
      <div class="cookie-text">
        Мы используем технические cookie-файлы для работы авторизации и сохранения настроек студии.
        Подробнее в <a href="/legal/cookies" data-link>Политике cookie</a>.
      </div>
      <button id="acceptCookieBtn" type="button" class="btn btn-gold">Принять</button>
    </div>
  `;const a=t.querySelector("#acceptCookieBtn"),s=t.querySelector("#cookieBanner");a==null||a.addEventListener("click",()=>{try{localStorage.setItem(Xs,"1")}catch{}s==null||s.classList.add("is-hidden")})}class Ee extends Error{constructor(a,s,n="API_ERROR",i=null){super(s);Ve(this,"status");Ve(this,"code");Ve(this,"insufficientBalance");this.name="ApiError",this.status=a,this.code=n,this.insufficientBalance=i}}async function me(t,e){const a=new Headers(e==null?void 0:e.headers);(e==null?void 0:e.body)!==void 0&&!a.has("Content-Type")&&a.set("Content-Type","application/json");const s=await fetch(t,{...e,headers:a,credentials:"include"}),n=await s.text();let i=null;if(n)try{i=JSON.parse(n)}catch{i=null}if(!s.ok){const o=i&&typeof i=="object"?i:{},d=typeof o.error=="string"?o.error:"API_ERROR";if(s.status===402&&d==="INSUFFICIENT_BALANCE"){const p={error:"INSUFFICIENT_BALANCE",message:typeof o.message=="string"?o.message:"Недостаточно средств на балансе",requiredKopeks:typeof o.requiredKopeks=="number"?o.requiredKopeks:0,balanceKopeks:typeof o.balanceKopeks=="number"?o.balanceKopeks:0,paymentUrl:typeof o.paymentUrl=="string"?o.paymentUrl:""};throw new Ee(s.status,p.message,d,p)}let u=typeof o.message=="string"?o.message:`Ошибка сервера (${s.status})`;if(Array.isArray(o.issues)&&o.issues.length>0){const p=o.issues[0];p&&typeof p.message=="string"&&(u=p.message)}throw new Ee(s.status,u,d)}return i}const ue={getPublicConfig(){return me("/api/public/config")},getPublicFaq(){return me("/api/public/faq")},register(t){return me("/api/auth/register",{method:"POST",body:JSON.stringify(t)})},login(t){return me("/api/auth/login",{method:"POST",body:JSON.stringify(t)})},logout(){return me("/api/auth/logout",{method:"POST"})},getMe(){return me("/api/auth/me")},changePassword(t){return me("/api/auth/change-password",{method:"POST",body:JSON.stringify(t)})},getOrders(){return me("/api/orders")},getOrderById(t){return me(`/api/orders/${encodeURIComponent(t)}`)},createOrder(t){return me("/api/orders",{method:"POST",body:JSON.stringify(t)})},getWalletTransactions(){return me("/api/wallet/transactions")},getAdminOverview(){return me("/api/admin/overview")},updateAdminSettings(t){return me("/api/admin/settings",{method:"PUT",body:JSON.stringify(t)})},updateAdminCalculator(t){return me("/api/admin/calculator",{method:"PUT",body:JSON.stringify(t)})},getAdminUsers(t=""){const e=new URLSearchParams({search:t});return me(`/api/admin/users?${e.toString()}`)},adjustUserBalance(t,e){return me(`/api/admin/users/${encodeURIComponent(t)}/balance`,{method:"POST",body:JSON.stringify(e)})},getAdminOrders(){return me("/api/admin/orders")},updateAdminOrder(t,e){return me(`/api/admin/orders/${encodeURIComponent(t)}`,{method:"PATCH",body:JSON.stringify(e)})},retryAdminOrder(t){return me(`/api/admin/orders/${encodeURIComponent(t)}/retry`,{method:"POST"})},getAdminFaq(){return me("/api/admin/faq")},createAdminFaq(t){return me("/api/admin/faq",{method:"POST",body:JSON.stringify(t)})},updateAdminFaq(t,e){return me(`/api/admin/faq/${encodeURIComponent(t)}`,{method:"PUT",body:JSON.stringify(e)})},deleteAdminFaq(t){return me(`/api/admin/faq/${encodeURIComponent(t)}`,{method:"DELETE"})},getAdminAudit(){return me("/api/admin/audit")}},ii={brandName:"ХитОК!",operatorTelegramUrl:"https://t.me/avironn",operatorMaxUrl:"https://max.ru/u/f9LHodD0cOKCd5MUdF3pBLEXHaqIu0XyOGCHhPDQyq4bwr4HECx_B5M_Uec",paymentUrl:"https://t.me/avironn",paymentHint:"Перейдите по ссылке оплаты или напишите оператору в Telegram / MAX, указав email вашего аккаунта для зачисления баланса.",contactEmail:"527175@mail.ru",legalEntity:"ИП Филиппов Валерий Алексеевич (ИНН 434545299107)",legalDetails:["Полное наименование: Индивидуальный предприниматель Филиппов Валерий Алексеевич","ИНН: 434545299107","Юридический адрес: 610048, г. Киров, ул. Воровского, д. 169, кв. 92","Расчётный счёт: 40802 810 2 0013 0010380","Банк: АО КБ «ХЛЫНОВ»","БИК: 043304711","Корр. счёт банка: 30101810100000000711","Юридический адрес банка: 610002, г. Киров, ул. Успенская, д. 40","Контактный email: 527175@mail.ru"].join(`
`),generationMode:"manual",calculator:{pricingMode:"per_word",wordPrice:1,minWords:5,minOrderRub:50,maxOrderRub:0,coefPoem:10,coefSong:25,coefClip:60,updatedAt:0}},us=new Set,N={publicConfig:ii,user:null,authReady:!1,currentPath:window.location.pathname||"/",studioSearchQuery:""};function ri(t){return us.add(t),()=>{us.delete(t)}}function ja(){for(const t of us)t(N)}function Ra(t){N.user=t,N.authReady=!0,ja()}function Ys(t){N.publicConfig=t,ja()}async function oi(){try{const t=await ue.getPublicConfig();N.publicConfig=t,ja()}catch{}}async function Js(){try{const t=await ue.getMe();N.user=t.user}catch{N.user=null}finally{N.authReady=!0,ja()}}function m(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ae(t){if(!t)return null;const e=t.trim();if(!e)return null;try{const a=new URL(e);return a.protocol==="https:"||a.protocol==="http:"?a.toString():null}catch{return null}}function wn(t){if(!t)return null;const e=t.trim();return e?/^\/api\/media\/[A-Za-z0-9_-]+(?:\?download=1)?$/.test(e)?e:Ae(e):null}function at(t){const e=Math.max(0,Math.floor(t)),a=Math.floor(e/60),s=e%60;return`${String(a).padStart(2,"0")}:${String(s).padStart(2,"0")}`}function li(t){const e=Math.max(0,t),a=Math.floor(e/60),s=Math.floor(e%60),n=Math.floor(e%1*24);return`${String(a).padStart(2,"0")}:${String(s).padStart(2,"0")}:${String(n).padStart(2,"0")}`}function da(t){const e=t<1e12?t*1e3:t,a=new Date(e);return Number.isNaN(a.getTime())?"—":a.toLocaleString("ru-RU",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"})}let Ea=null;function F(t){const e=document.getElementById("toast");e&&(e.textContent=t,e.classList.add("is-visible"),Ea!==null&&clearTimeout(Ea),Ea=setTimeout(()=>{e.classList.remove("is-visible"),Ea=null},3200))}function ci(t){const{publicConfig:e}=N,a=e.brandName.trim(),s=e.legalEntity.trim(),n=m(a),i=m(s),o=s.length>0&&s.toLowerCase()!==a.toLowerCase(),d=m(e.contactEmail),u=Ae(e.operatorTelegramUrl),p=Ae(e.operatorMaxUrl);t.innerHTML=`
    <footer class="site-footer">
      <div class="site-footer-inner">
        <div>
          <strong>${n}</strong>${o?` · ${i}`:""}
          ${d?` · <a href="mailto:${d}" style="color: var(--text-secondary); text-decoration: none;">${d}</a>`:""}
        </div>

        <nav class="footer-links" aria-label="Ссылки подвала">
          <a href="/faq" data-link>FAQ</a>
          <a href="/legal/terms" data-link>Пользовательское соглашение</a>
          <a href="/legal/privacy" data-link>Политика конфиденциальности</a>
          <a href="/legal/cookies" data-link>Политика cookie</a>
          ${u?`<a href="${m(u)}" target="_blank" rel="noopener noreferrer">Telegram оператора</a>`:""}
          ${p?`<a href="${m(p)}" target="_blank" rel="noopener noreferrer">MAX оператора</a>`:""}
        </nav>
      </div>
    </footer>
  `}const di={poem:"Стих",song:"Песня",clip:"Видеоклип"};function Oa(t){return di[t]}function ui(t,e){switch(t){case"poem":return e.coefPoem;case"song":return e.coefSong;case"clip":return e.coefClip}}function pi(t){const e=t.trim();if(!e)return 0;const a=e.match(/[\p{L}\p{N}]+(?:[-'][\p{L}\p{N}]+)*/gu);return a?a.length:0}function ws(t,e,a){const s=a.pricingMode??"per_word",n=pi(t),i=n===0?0:Math.max(a.minWords,n),o=ui(e,a),d=a.wordPrice;if(s==="fixed"){let S=Math.max(a.minOrderRub,Math.round(o*100)/100);a.maxOrderRub>0&&(S=Math.min(a.maxOrderRub,S));const G=Math.round(S*100);return{pricingMode:s,rawWords:n,effectiveWords:i,coef:o,wordPrice:d,totalRub:S,totalKopeks:G,formulaText:`Фикс: ${Le(S)}`}}if(i===0)return{pricingMode:s,rawWords:0,effectiveWords:0,coef:o,wordPrice:d,totalRub:0,totalKopeks:0,formulaText:`0 × ${o} = 0 ₽`};const u=i*d*o,p=Math.round(u*100)/100;let h=Math.max(a.minOrderRub,p);a.maxOrderRub>0&&(h=Math.min(a.maxOrderRub,h));const y=Math.round(h*100),E=`${d===1?`${i}`:`${i} × ${d}`} × ${o} = ${Le(h)}`;return{pricingMode:s,rawWords:n,effectiveWords:i,coef:o,wordPrice:d,totalRub:h,totalKopeks:y,formulaText:E}}function Le(t){const e=Math.abs(t-Math.round(t))>.001;return t.toLocaleString("ru-RU",{minimumFractionDigits:e?2:0,maximumFractionDigits:2})+" ₽"}function mi(t,e){const{publicConfig:a,user:s,currentPath:n,studioSearchQuery:i}=N,o=m(a.brandName),d=n==="/studio",u=(s==null?void 0:s.role)==="admin",p=(B,R,V="")=>`<a href="${B}" data-link class="nav-link ${V} ${n===B?"is-active":""}">${R}</a>`,h=s?Le(s.balanceRub):"0 ₽";t.innerHTML=`
    <header class="topbar">
      <div class="topbar-left">
        <a class="brand" href="/" data-link aria-label="${o}">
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
          <span class="brand-name">${o}</span>
        </a>

        <nav class="topbar-nav" aria-label="Основная навигация">
          ${p("/","главная")}
          ${p("/studio","студия")}
          ${p("/account","кабинет")}
          ${p("/faq","faq")}
          ${u?p("/admin","админ","nav-link-admin"):""}
        </nav>
      </div>

      ${d?`
        <div class="topbar-search">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input id="trackSearchInput" type="search" value="${m(i)}" placeholder="Поиск треков, жанров, текста..." autocomplete="off" aria-label="Поиск по библиотеке треков" />
        </div>
      `:""}

      <div class="topbar-right">
        <button id="themeToggleBtn" type="button" class="theme-toggle-btn" aria-label="Переключить тему" aria-pressed="${Pt()==="dark"}" title="Сменить тему">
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
          <strong id="headerBalanceAmount">${m(h)}</strong>
          <button id="headerTopupBtn" type="button" class="balance-topup-btn">+ Пополнить</button>
        </div>

        ${s?`
          <div class="user-chip">
            <a href="/account" data-link class="user-name-link" title="${m(s.email)}">
              <span class="user-name-text">${m(s.displayName)}</span>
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
          <strong class="mobile-drawer-user-name">${m(s.displayName)}</strong>
          <span class="mobile-drawer-user-email">${m(s.email)}</span>
        </div>
      `:""}
      <div class="mobile-drawer-balance">
        <span>Баланс: <strong>${m(h)}</strong></span>
        <button id="mobileTopupBtn" type="button" class="balance-topup-btn">+ Пополнить</button>
      </div>
      ${p("/","Главная")}
      ${p("/studio","Студия")}
      ${p("/account","Личный кабинет")}
      ${p("/faq","FAQ")}
      ${u?p("/admin","Админ-панель","nav-link-admin"):""}
    </div>
  `;const y=t.querySelector("#headerTopupBtn");y==null||y.addEventListener("click",()=>{if(!N.user){e.onOpenAuth("login");return}e.onOpenTopup()});const b=t.querySelector("#headerLoginBtn");b==null||b.addEventListener("click",()=>e.onOpenAuth("login"));const E=t.querySelector("#headerLoginArrowBtn");E==null||E.addEventListener("click",()=>e.onOpenAuth("login"));const S=t.querySelector("#headerLogoutBtn");S==null||S.addEventListener("click",async()=>{try{await ue.logout(),Ra(null),F("Вы вышли из аккаунта"),(N.currentPath==="/account"||N.currentPath==="/admin")&&e.onNavigate("/")}catch{F("Не удалось выйти из аккаунта")}});const G=t.querySelector("#trackSearchInput");G&&e.onSearchInput&&G.addEventListener("input",()=>{var B;(B=e.onSearchInput)==null||B.call(e,G.value)});const U=t.querySelector("#mobileMenuBtn"),ne=t.querySelector("#mobileDrawer");U==null||U.addEventListener("click",()=>{const B=(ne==null?void 0:ne.classList.toggle("is-open"))??!1;U.setAttribute("aria-expanded",String(B))});const M=t.querySelector("#mobileTopupBtn");M==null||M.addEventListener("click",()=>{if(ne==null||ne.classList.remove("is-open"),U==null||U.setAttribute("aria-expanded","false"),!N.user){e.onOpenAuth("login");return}e.onOpenTopup()});const A=t.querySelector("#themeToggleBtn");A==null||A.addEventListener("click",()=>{const B=ai();A.setAttribute("aria-pressed",String(B==="dark")),ei(A)})}function hi(t,e={}){var b,E;const{publicConfig:a,user:s}=N,n=e.paymentUrl||a.paymentUrl,i=Ae(n),o=Ae(a.operatorTelegramUrl),d=Ae(a.operatorMaxUrl),u=e.balanceKopeks!==void 0?e.balanceKopeks/100:(s==null?void 0:s.balanceRub)??0,p=e.requiredKopeks!==void 0?e.requiredKopeks/100:null;t.innerHTML=`
    <div id="topupModalBackdrop" class="modal-backdrop is-open" role="dialog" aria-modal="true" aria-labelledby="topupModalTitle">
      <div class="modal-dialog modal-dialog-sm">
        <div class="modal-head">
          <div>
            <h2 id="topupModalTitle">Пополнение баланса</h2>
            <p>Текущий баланс: <strong>${m(Le(u))}</strong></p>
          </div>
          <button id="closeTopupModalBtn" type="button" class="modal-close" aria-label="Закрыть окно">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        ${p!==null?`<div class="form-error">Для этого заказа требуется ${m(Le(p))}. Пополните баланс, чтобы продолжить.</div>`:""}

        <div class="card" style="padding: 14px; gap: 10px; background: var(--bg-elevated);">
          <div style="font-size: 13px; color: var(--text-secondary); line-height: 1.5;">
            ${m(a.paymentHint)}
          </div>
        </div>

        <div class="form-stack">
          ${i?`<a href="${m(i)}" target="_blank" rel="noopener noreferrer" class="btn-generate" style="text-decoration: none;">Перейти к оплате</a>`:""}
          ${o?`<a href="${m(o)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost" style="text-decoration: none; height: 40px;">Написать оператору в Telegram</a>`:""}
          ${d?`<a href="${m(d)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost" style="text-decoration: none; height: 40px;">Написать оператору в MAX</a>`:""}
        </div>
      </div>
    </div>
  `;const h=()=>{t.innerHTML="",document.removeEventListener("keydown",y)},y=S=>{S.key==="Escape"&&h()};document.addEventListener("keydown",y),(b=t.querySelector("#closeTopupModalBtn"))==null||b.addEventListener("click",h),(E=t.querySelector("#topupModalBackdrop"))==null||E.addEventListener("click",S=>{S.target===S.currentTarget&&h()})}var se;(function(t){t.assertEqual=n=>{};function e(n){}t.assertIs=e;function a(n){throw new Error}t.assertNever=a,t.arrayToEnum=n=>{const i={};for(const o of n)i[o]=o;return i},t.getValidEnumValues=n=>{const i=t.objectKeys(n).filter(d=>typeof n[n[d]]!="number"),o={};for(const d of i)o[d]=n[d];return t.objectValues(o)},t.objectValues=n=>t.objectKeys(n).map(function(i){return n[i]}),t.objectKeys=typeof Object.keys=="function"?n=>Object.keys(n):n=>{const i=[];for(const o in n)Object.prototype.hasOwnProperty.call(n,o)&&i.push(o);return i},t.find=(n,i)=>{for(const o of n)if(i(o))return o},t.isInteger=typeof Number.isInteger=="function"?n=>Number.isInteger(n):n=>typeof n=="number"&&Number.isFinite(n)&&Math.floor(n)===n;function s(n,i=" | "){return n.map(o=>typeof o=="string"?`'${o}'`:o).join(i)}t.joinValues=s,t.jsonStringifyReplacer=(n,i)=>typeof i=="bigint"?i.toString():i})(se||(se={}));var Qs;(function(t){t.mergeShapes=(e,a)=>({...e,...a})})(Qs||(Qs={}));const C=se.arrayToEnum(["string","nan","number","integer","float","boolean","date","bigint","symbol","function","undefined","null","array","object","unknown","promise","void","never","map","set"]),yt=t=>{switch(typeof t){case"undefined":return C.undefined;case"string":return C.string;case"number":return Number.isNaN(t)?C.nan:C.number;case"boolean":return C.boolean;case"function":return C.function;case"bigint":return C.bigint;case"symbol":return C.symbol;case"object":return Array.isArray(t)?C.array:t===null?C.null:t.then&&typeof t.then=="function"&&t.catch&&typeof t.catch=="function"?C.promise:typeof Map<"u"&&t instanceof Map?C.map:typeof Set<"u"&&t instanceof Set?C.set:typeof Date<"u"&&t instanceof Date?C.date:C.object;default:return C.unknown}},x=se.arrayToEnum(["invalid_type","invalid_literal","custom","invalid_union","invalid_union_discriminator","invalid_enum_value","unrecognized_keys","invalid_arguments","invalid_return_type","invalid_date","invalid_string","too_small","too_big","invalid_intersection_types","not_multiple_of","not_finite"]);class dt extends Error{get errors(){return this.issues}constructor(e){super(),this.issues=[],this.addIssue=s=>{this.issues=[...this.issues,s]},this.addIssues=(s=[])=>{this.issues=[...this.issues,...s]};const a=new.target.prototype;Object.setPrototypeOf?Object.setPrototypeOf(this,a):this.__proto__=a,this.name="ZodError",this.issues=e}format(e){const a=e||function(i){return i.message},s={_errors:[]},n=i=>{for(const o of i.issues)if(o.code==="invalid_union")o.unionErrors.map(n);else if(o.code==="invalid_return_type")n(o.returnTypeError);else if(o.code==="invalid_arguments")n(o.argumentsError);else if(o.path.length===0)s._errors.push(a(o));else{let d=s,u=0;for(;u<o.path.length;){const p=o.path[u];u===o.path.length-1?(d[p]=d[p]||{_errors:[]},d[p]._errors.push(a(o))):d[p]=d[p]||{_errors:[]},d=d[p],u++}}};return n(this),s}static assert(e){if(!(e instanceof dt))throw new Error(`Not a ZodError: ${e}`)}toString(){return this.message}get message(){return JSON.stringify(this.issues,se.jsonStringifyReplacer,2)}get isEmpty(){return this.issues.length===0}flatten(e=a=>a.message){const a={},s=[];for(const n of this.issues)if(n.path.length>0){const i=n.path[0];a[i]=a[i]||[],a[i].push(e(n))}else s.push(e(n));return{formErrors:s,fieldErrors:a}}get formErrors(){return this.flatten()}}dt.create=t=>new dt(t);const ps=(t,e)=>{let a;switch(t.code){case x.invalid_type:t.received===C.undefined?a="Required":a=`Expected ${t.expected}, received ${t.received}`;break;case x.invalid_literal:a=`Invalid literal value, expected ${JSON.stringify(t.expected,se.jsonStringifyReplacer)}`;break;case x.unrecognized_keys:a=`Unrecognized key(s) in object: ${se.joinValues(t.keys,", ")}`;break;case x.invalid_union:a="Invalid input";break;case x.invalid_union_discriminator:a=`Invalid discriminator value. Expected ${se.joinValues(t.options)}`;break;case x.invalid_enum_value:a=`Invalid enum value. Expected ${se.joinValues(t.options)}, received '${t.received}'`;break;case x.invalid_arguments:a="Invalid function arguments";break;case x.invalid_return_type:a="Invalid function return type";break;case x.invalid_date:a="Invalid date";break;case x.invalid_string:typeof t.validation=="object"?"includes"in t.validation?(a=`Invalid input: must include "${t.validation.includes}"`,typeof t.validation.position=="number"&&(a=`${a} at one or more positions greater than or equal to ${t.validation.position}`)):"startsWith"in t.validation?a=`Invalid input: must start with "${t.validation.startsWith}"`:"endsWith"in t.validation?a=`Invalid input: must end with "${t.validation.endsWith}"`:se.assertNever(t.validation):t.validation!=="regex"?a=`Invalid ${t.validation}`:a="Invalid";break;case x.too_small:t.type==="array"?a=`Array must contain ${t.exact?"exactly":t.inclusive?"at least":"more than"} ${t.minimum} element(s)`:t.type==="string"?a=`String must contain ${t.exact?"exactly":t.inclusive?"at least":"over"} ${t.minimum} character(s)`:t.type==="number"?a=`Number must be ${t.exact?"exactly equal to ":t.inclusive?"greater than or equal to ":"greater than "}${t.minimum}`:t.type==="bigint"?a=`Number must be ${t.exact?"exactly equal to ":t.inclusive?"greater than or equal to ":"greater than "}${t.minimum}`:t.type==="date"?a=`Date must be ${t.exact?"exactly equal to ":t.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(t.minimum))}`:a="Invalid input";break;case x.too_big:t.type==="array"?a=`Array must contain ${t.exact?"exactly":t.inclusive?"at most":"less than"} ${t.maximum} element(s)`:t.type==="string"?a=`String must contain ${t.exact?"exactly":t.inclusive?"at most":"under"} ${t.maximum} character(s)`:t.type==="number"?a=`Number must be ${t.exact?"exactly":t.inclusive?"less than or equal to":"less than"} ${t.maximum}`:t.type==="bigint"?a=`BigInt must be ${t.exact?"exactly":t.inclusive?"less than or equal to":"less than"} ${t.maximum}`:t.type==="date"?a=`Date must be ${t.exact?"exactly":t.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(t.maximum))}`:a="Invalid input";break;case x.custom:a="Invalid input";break;case x.invalid_intersection_types:a="Intersection results could not be merged";break;case x.not_multiple_of:a=`Number must be a multiple of ${t.multipleOf}`;break;case x.not_finite:a="Number must be finite";break;default:a=e.defaultError,se.assertNever(t)}return{message:a}};let fi=ps;function gi(){return fi}const vi=t=>{const{data:e,path:a,errorMaps:s,issueData:n}=t,i=[...a,...n.path||[]],o={...n,path:i};if(n.message!==void 0)return{...n,path:i,message:n.message};let d="";const u=s.filter(p=>!!p).slice().reverse();for(const p of u)d=p(o,{data:e,defaultError:d}).message;return{...n,path:i,message:d}};function k(t,e){const a=gi(),s=vi({issueData:e,data:t.data,path:t.path,errorMaps:[t.common.contextualErrorMap,t.schemaErrorMap,a,a===ps?void 0:ps].filter(n=>!!n)});t.common.issues.push(s)}class Ue{constructor(){this.value="valid"}dirty(){this.value==="valid"&&(this.value="dirty")}abort(){this.value!=="aborted"&&(this.value="aborted")}static mergeArray(e,a){const s=[];for(const n of a){if(n.status==="aborted")return D;n.status==="dirty"&&e.dirty(),s.push(n.value)}return{status:e.value,value:s}}static async mergeObjectAsync(e,a){const s=[];for(const n of a){const i=await n.key,o=await n.value;s.push({key:i,value:o})}return Ue.mergeObjectSync(e,s)}static mergeObjectSync(e,a){const s={};for(const n of a){const{key:i,value:o}=n;if(i.status==="aborted"||o.status==="aborted")return D;i.status==="dirty"&&e.dirty(),o.status==="dirty"&&e.dirty(),i.value!=="__proto__"&&(typeof o.value<"u"||n.alwaysSet)&&(s[i.value]=o.value)}return{status:e.value,value:s}}}const D=Object.freeze({status:"aborted"}),ca=t=>({status:"dirty",value:t}),ze=t=>({status:"valid",value:t}),en=t=>t.status==="aborted",tn=t=>t.status==="dirty",Wt=t=>t.status==="valid",Pa=t=>typeof Promise<"u"&&t instanceof Promise;var P;(function(t){t.errToObj=e=>typeof e=="string"?{message:e}:e||{},t.toString=e=>typeof e=="string"?e:e==null?void 0:e.message})(P||(P={}));class kt{constructor(e,a,s,n){this._cachedPath=[],this.parent=e,this.data=a,this._path=s,this._key=n}get path(){return this._cachedPath.length||(Array.isArray(this._key)?this._cachedPath.push(...this._path,...this._key):this._cachedPath.push(...this._path,this._key)),this._cachedPath}}const an=(t,e)=>{if(Wt(e))return{success:!0,data:e.value};if(!t.common.issues.length)throw new Error("Validation failed but no issues detected.");return{success:!1,get error(){if(this._error)return this._error;const a=new dt(t.common.issues);return this._error=a,this._error}}};function W(t){if(!t)return{};const{errorMap:e,invalid_type_error:a,required_error:s,description:n}=t;if(e&&(a||s))throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);return e?{errorMap:e,description:n}:{errorMap:(o,d)=>{const{message:u}=t;return o.code==="invalid_enum_value"?{message:u??d.defaultError}:typeof d.data>"u"?{message:u??s??d.defaultError}:o.code!=="invalid_type"?{message:d.defaultError}:{message:u??a??d.defaultError}},description:n}}class ae{get description(){return this._def.description}_getType(e){return yt(e.data)}_getOrReturnCtx(e,a){return a||{common:e.parent.common,data:e.data,parsedType:yt(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}_processInputParams(e){return{status:new Ue,ctx:{common:e.parent.common,data:e.data,parsedType:yt(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}}_parseSync(e){const a=this._parse(e);if(Pa(a))throw new Error("Synchronous parse encountered promise.");return a}_parseAsync(e){const a=this._parse(e);return Promise.resolve(a)}parse(e,a){const s=this.safeParse(e,a);if(s.success)return s.data;throw s.error}safeParse(e,a){const s={common:{issues:[],async:(a==null?void 0:a.async)??!1,contextualErrorMap:a==null?void 0:a.errorMap},path:(a==null?void 0:a.path)||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:yt(e)},n=this._parseSync({data:e,path:s.path,parent:s});return an(s,n)}"~validate"(e){var s,n;const a={common:{issues:[],async:!!this["~standard"].async},path:[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:yt(e)};if(!this["~standard"].async)try{const i=this._parseSync({data:e,path:[],parent:a});return Wt(i)?{value:i.value}:{issues:a.common.issues}}catch(i){(n=(s=i==null?void 0:i.message)==null?void 0:s.toLowerCase())!=null&&n.includes("encountered")&&(this["~standard"].async=!0),a.common={issues:[],async:!0}}return this._parseAsync({data:e,path:[],parent:a}).then(i=>Wt(i)?{value:i.value}:{issues:a.common.issues})}async parseAsync(e,a){const s=await this.safeParseAsync(e,a);if(s.success)return s.data;throw s.error}async safeParseAsync(e,a){const s={common:{issues:[],contextualErrorMap:a==null?void 0:a.errorMap,async:!0},path:(a==null?void 0:a.path)||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:yt(e)},n=this._parse({data:e,path:s.path,parent:s}),i=await(Pa(n)?n:Promise.resolve(n));return an(s,i)}refine(e,a){const s=n=>typeof a=="string"||typeof a>"u"?{message:a}:typeof a=="function"?a(n):a;return this._refinement((n,i)=>{const o=e(n),d=()=>i.addIssue({code:x.custom,...s(n)});return typeof Promise<"u"&&o instanceof Promise?o.then(u=>u?!0:(d(),!1)):o?!0:(d(),!1)})}refinement(e,a){return this._refinement((s,n)=>e(s)?!0:(n.addIssue(typeof a=="function"?a(s,n):a),!1))}_refinement(e){return new Xt({schema:this,typeName:Z.ZodEffects,effect:{type:"refinement",refinement:e}})}superRefine(e){return this._refinement(e)}constructor(e){this.spa=this.safeParseAsync,this._def=e,this.parse=this.parse.bind(this),this.safeParse=this.safeParse.bind(this),this.parseAsync=this.parseAsync.bind(this),this.safeParseAsync=this.safeParseAsync.bind(this),this.spa=this.spa.bind(this),this.refine=this.refine.bind(this),this.refinement=this.refinement.bind(this),this.superRefine=this.superRefine.bind(this),this.optional=this.optional.bind(this),this.nullable=this.nullable.bind(this),this.nullish=this.nullish.bind(this),this.array=this.array.bind(this),this.promise=this.promise.bind(this),this.or=this.or.bind(this),this.and=this.and.bind(this),this.transform=this.transform.bind(this),this.brand=this.brand.bind(this),this.default=this.default.bind(this),this.catch=this.catch.bind(this),this.describe=this.describe.bind(this),this.pipe=this.pipe.bind(this),this.readonly=this.readonly.bind(this),this.isNullable=this.isNullable.bind(this),this.isOptional=this.isOptional.bind(this),this["~standard"]={version:1,vendor:"zod",validate:a=>this["~validate"](a)}}optional(){return wt.create(this,this._def)}nullable(){return Yt.create(this,this._def)}nullish(){return this.nullable().optional()}array(){return it.create(this)}promise(){return Fa.create(this,this._def)}or(e){return Ba.create([this,e],this._def)}and(e){return Ia.create(this,e,this._def)}transform(e){return new Xt({...W(this._def),schema:this,typeName:Z.ZodEffects,effect:{type:"transform",transform:e}})}default(e){const a=typeof e=="function"?e:()=>e;return new gs({...W(this._def),innerType:this,defaultValue:a,typeName:Z.ZodDefault})}brand(){return new ji({typeName:Z.ZodBranded,type:this,...W(this._def)})}catch(e){const a=typeof e=="function"?e:()=>e;return new vs({...W(this._def),innerType:this,catchValue:a,typeName:Z.ZodCatch})}describe(e){const a=this.constructor;return new a({...this._def,description:e})}pipe(e){return ks.create(this,e)}readonly(){return bs.create(this)}isOptional(){return this.safeParse(void 0).success}isNullable(){return this.safeParse(null).success}}const bi=/^c[^\s-]{8,}$/i,yi=/^[0-9a-z]+$/,xi=/^[0-9A-HJKMNP-TV-Z]{26}$/i,wi=/^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,ki=/^[a-z0-9_-]{21}$/i,_i=/^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/,Si=/^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,Ti=/^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i,$i="^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";let os;const Mi=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,Li=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/,Ci=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/,Ei=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,Ai=/^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,Ri=/^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/,kn="((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",Oi=new RegExp(`^${kn}$`);function _n(t){let e="[0-5]\\d";t.precision?e=`${e}\\.\\d{${t.precision}}`:t.precision==null&&(e=`${e}(\\.\\d+)?`);const a=t.precision?"+":"?";return`([01]\\d|2[0-3]):[0-5]\\d(:${e})${a}`}function Pi(t){return new RegExp(`^${_n(t)}$`)}function qi(t){let e=`${kn}T${_n(t)}`;const a=[];return a.push(t.local?"Z?":"Z"),t.offset&&a.push("([+-]\\d{2}:?\\d{2})"),e=`${e}(${a.join("|")})`,new RegExp(`^${e}$`)}function Bi(t,e){return!!((e==="v4"||!e)&&Mi.test(t)||(e==="v6"||!e)&&Ci.test(t))}function Ii(t,e){if(!_i.test(t))return!1;try{const[a]=t.split(".");if(!a)return!1;const s=a.replace(/-/g,"+").replace(/_/g,"/").padEnd(a.length+(4-a.length%4)%4,"="),n=JSON.parse(atob(s));return!(typeof n!="object"||n===null||"typ"in n&&(n==null?void 0:n.typ)!=="JWT"||!n.alg||e&&n.alg!==e)}catch{return!1}}function Fi(t,e){return!!((e==="v4"||!e)&&Li.test(t)||(e==="v6"||!e)&&Ei.test(t))}class xt extends ae{_parse(e){if(this._def.coerce&&(e.data=String(e.data)),this._getType(e)!==C.string){const i=this._getOrReturnCtx(e);return k(i,{code:x.invalid_type,expected:C.string,received:i.parsedType}),D}const s=new Ue;let n;for(const i of this._def.checks)if(i.kind==="min")e.data.length<i.value&&(n=this._getOrReturnCtx(e,n),k(n,{code:x.too_small,minimum:i.value,type:"string",inclusive:!0,exact:!1,message:i.message}),s.dirty());else if(i.kind==="max")e.data.length>i.value&&(n=this._getOrReturnCtx(e,n),k(n,{code:x.too_big,maximum:i.value,type:"string",inclusive:!0,exact:!1,message:i.message}),s.dirty());else if(i.kind==="length"){const o=e.data.length>i.value,d=e.data.length<i.value;(o||d)&&(n=this._getOrReturnCtx(e,n),o?k(n,{code:x.too_big,maximum:i.value,type:"string",inclusive:!0,exact:!0,message:i.message}):d&&k(n,{code:x.too_small,minimum:i.value,type:"string",inclusive:!0,exact:!0,message:i.message}),s.dirty())}else if(i.kind==="email")Ti.test(e.data)||(n=this._getOrReturnCtx(e,n),k(n,{validation:"email",code:x.invalid_string,message:i.message}),s.dirty());else if(i.kind==="emoji")os||(os=new RegExp($i,"u")),os.test(e.data)||(n=this._getOrReturnCtx(e,n),k(n,{validation:"emoji",code:x.invalid_string,message:i.message}),s.dirty());else if(i.kind==="uuid")wi.test(e.data)||(n=this._getOrReturnCtx(e,n),k(n,{validation:"uuid",code:x.invalid_string,message:i.message}),s.dirty());else if(i.kind==="nanoid")ki.test(e.data)||(n=this._getOrReturnCtx(e,n),k(n,{validation:"nanoid",code:x.invalid_string,message:i.message}),s.dirty());else if(i.kind==="cuid")bi.test(e.data)||(n=this._getOrReturnCtx(e,n),k(n,{validation:"cuid",code:x.invalid_string,message:i.message}),s.dirty());else if(i.kind==="cuid2")yi.test(e.data)||(n=this._getOrReturnCtx(e,n),k(n,{validation:"cuid2",code:x.invalid_string,message:i.message}),s.dirty());else if(i.kind==="ulid")xi.test(e.data)||(n=this._getOrReturnCtx(e,n),k(n,{validation:"ulid",code:x.invalid_string,message:i.message}),s.dirty());else if(i.kind==="url")try{new URL(e.data)}catch{n=this._getOrReturnCtx(e,n),k(n,{validation:"url",code:x.invalid_string,message:i.message}),s.dirty()}else i.kind==="regex"?(i.regex.lastIndex=0,i.regex.test(e.data)||(n=this._getOrReturnCtx(e,n),k(n,{validation:"regex",code:x.invalid_string,message:i.message}),s.dirty())):i.kind==="trim"?e.data=e.data.trim():i.kind==="includes"?e.data.includes(i.value,i.position)||(n=this._getOrReturnCtx(e,n),k(n,{code:x.invalid_string,validation:{includes:i.value,position:i.position},message:i.message}),s.dirty()):i.kind==="toLowerCase"?e.data=e.data.toLowerCase():i.kind==="toUpperCase"?e.data=e.data.toUpperCase():i.kind==="startsWith"?e.data.startsWith(i.value)||(n=this._getOrReturnCtx(e,n),k(n,{code:x.invalid_string,validation:{startsWith:i.value},message:i.message}),s.dirty()):i.kind==="endsWith"?e.data.endsWith(i.value)||(n=this._getOrReturnCtx(e,n),k(n,{code:x.invalid_string,validation:{endsWith:i.value},message:i.message}),s.dirty()):i.kind==="datetime"?qi(i).test(e.data)||(n=this._getOrReturnCtx(e,n),k(n,{code:x.invalid_string,validation:"datetime",message:i.message}),s.dirty()):i.kind==="date"?Oi.test(e.data)||(n=this._getOrReturnCtx(e,n),k(n,{code:x.invalid_string,validation:"date",message:i.message}),s.dirty()):i.kind==="time"?Pi(i).test(e.data)||(n=this._getOrReturnCtx(e,n),k(n,{code:x.invalid_string,validation:"time",message:i.message}),s.dirty()):i.kind==="duration"?Si.test(e.data)||(n=this._getOrReturnCtx(e,n),k(n,{validation:"duration",code:x.invalid_string,message:i.message}),s.dirty()):i.kind==="ip"?Bi(e.data,i.version)||(n=this._getOrReturnCtx(e,n),k(n,{validation:"ip",code:x.invalid_string,message:i.message}),s.dirty()):i.kind==="jwt"?Ii(e.data,i.alg)||(n=this._getOrReturnCtx(e,n),k(n,{validation:"jwt",code:x.invalid_string,message:i.message}),s.dirty()):i.kind==="cidr"?Fi(e.data,i.version)||(n=this._getOrReturnCtx(e,n),k(n,{validation:"cidr",code:x.invalid_string,message:i.message}),s.dirty()):i.kind==="base64"?Ai.test(e.data)||(n=this._getOrReturnCtx(e,n),k(n,{validation:"base64",code:x.invalid_string,message:i.message}),s.dirty()):i.kind==="base64url"?Ri.test(e.data)||(n=this._getOrReturnCtx(e,n),k(n,{validation:"base64url",code:x.invalid_string,message:i.message}),s.dirty()):se.assertNever(i);return{status:s.value,value:e.data}}_regex(e,a,s){return this.refinement(n=>e.test(n),{validation:a,code:x.invalid_string,...P.errToObj(s)})}_addCheck(e){return new xt({...this._def,checks:[...this._def.checks,e]})}email(e){return this._addCheck({kind:"email",...P.errToObj(e)})}url(e){return this._addCheck({kind:"url",...P.errToObj(e)})}emoji(e){return this._addCheck({kind:"emoji",...P.errToObj(e)})}uuid(e){return this._addCheck({kind:"uuid",...P.errToObj(e)})}nanoid(e){return this._addCheck({kind:"nanoid",...P.errToObj(e)})}cuid(e){return this._addCheck({kind:"cuid",...P.errToObj(e)})}cuid2(e){return this._addCheck({kind:"cuid2",...P.errToObj(e)})}ulid(e){return this._addCheck({kind:"ulid",...P.errToObj(e)})}base64(e){return this._addCheck({kind:"base64",...P.errToObj(e)})}base64url(e){return this._addCheck({kind:"base64url",...P.errToObj(e)})}jwt(e){return this._addCheck({kind:"jwt",...P.errToObj(e)})}ip(e){return this._addCheck({kind:"ip",...P.errToObj(e)})}cidr(e){return this._addCheck({kind:"cidr",...P.errToObj(e)})}datetime(e){return typeof e=="string"?this._addCheck({kind:"datetime",precision:null,offset:!1,local:!1,message:e}):this._addCheck({kind:"datetime",precision:typeof(e==null?void 0:e.precision)>"u"?null:e==null?void 0:e.precision,offset:(e==null?void 0:e.offset)??!1,local:(e==null?void 0:e.local)??!1,...P.errToObj(e==null?void 0:e.message)})}date(e){return this._addCheck({kind:"date",message:e})}time(e){return typeof e=="string"?this._addCheck({kind:"time",precision:null,message:e}):this._addCheck({kind:"time",precision:typeof(e==null?void 0:e.precision)>"u"?null:e==null?void 0:e.precision,...P.errToObj(e==null?void 0:e.message)})}duration(e){return this._addCheck({kind:"duration",...P.errToObj(e)})}regex(e,a){return this._addCheck({kind:"regex",regex:e,...P.errToObj(a)})}includes(e,a){return this._addCheck({kind:"includes",value:e,position:a==null?void 0:a.position,...P.errToObj(a==null?void 0:a.message)})}startsWith(e,a){return this._addCheck({kind:"startsWith",value:e,...P.errToObj(a)})}endsWith(e,a){return this._addCheck({kind:"endsWith",value:e,...P.errToObj(a)})}min(e,a){return this._addCheck({kind:"min",value:e,...P.errToObj(a)})}max(e,a){return this._addCheck({kind:"max",value:e,...P.errToObj(a)})}length(e,a){return this._addCheck({kind:"length",value:e,...P.errToObj(a)})}nonempty(e){return this.min(1,P.errToObj(e))}trim(){return new xt({...this._def,checks:[...this._def.checks,{kind:"trim"}]})}toLowerCase(){return new xt({...this._def,checks:[...this._def.checks,{kind:"toLowerCase"}]})}toUpperCase(){return new xt({...this._def,checks:[...this._def.checks,{kind:"toUpperCase"}]})}get isDatetime(){return!!this._def.checks.find(e=>e.kind==="datetime")}get isDate(){return!!this._def.checks.find(e=>e.kind==="date")}get isTime(){return!!this._def.checks.find(e=>e.kind==="time")}get isDuration(){return!!this._def.checks.find(e=>e.kind==="duration")}get isEmail(){return!!this._def.checks.find(e=>e.kind==="email")}get isURL(){return!!this._def.checks.find(e=>e.kind==="url")}get isEmoji(){return!!this._def.checks.find(e=>e.kind==="emoji")}get isUUID(){return!!this._def.checks.find(e=>e.kind==="uuid")}get isNANOID(){return!!this._def.checks.find(e=>e.kind==="nanoid")}get isCUID(){return!!this._def.checks.find(e=>e.kind==="cuid")}get isCUID2(){return!!this._def.checks.find(e=>e.kind==="cuid2")}get isULID(){return!!this._def.checks.find(e=>e.kind==="ulid")}get isIP(){return!!this._def.checks.find(e=>e.kind==="ip")}get isCIDR(){return!!this._def.checks.find(e=>e.kind==="cidr")}get isBase64(){return!!this._def.checks.find(e=>e.kind==="base64")}get isBase64url(){return!!this._def.checks.find(e=>e.kind==="base64url")}get minLength(){let e=null;for(const a of this._def.checks)a.kind==="min"&&(e===null||a.value>e)&&(e=a.value);return e}get maxLength(){let e=null;for(const a of this._def.checks)a.kind==="max"&&(e===null||a.value<e)&&(e=a.value);return e}}xt.create=t=>new xt({checks:[],typeName:Z.ZodString,coerce:(t==null?void 0:t.coerce)??!1,...W(t)});function Ni(t,e){const a=(t.toString().split(".")[1]||"").length,s=(e.toString().split(".")[1]||"").length,n=a>s?a:s,i=Number.parseInt(t.toFixed(n).replace(".","")),o=Number.parseInt(e.toFixed(n).replace(".",""));return i%o/10**n}class Gt extends ae{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte,this.step=this.multipleOf}_parse(e){if(this._def.coerce&&(e.data=Number(e.data)),this._getType(e)!==C.number){const i=this._getOrReturnCtx(e);return k(i,{code:x.invalid_type,expected:C.number,received:i.parsedType}),D}let s;const n=new Ue;for(const i of this._def.checks)i.kind==="int"?se.isInteger(e.data)||(s=this._getOrReturnCtx(e,s),k(s,{code:x.invalid_type,expected:"integer",received:"float",message:i.message}),n.dirty()):i.kind==="min"?(i.inclusive?e.data<i.value:e.data<=i.value)&&(s=this._getOrReturnCtx(e,s),k(s,{code:x.too_small,minimum:i.value,type:"number",inclusive:i.inclusive,exact:!1,message:i.message}),n.dirty()):i.kind==="max"?(i.inclusive?e.data>i.value:e.data>=i.value)&&(s=this._getOrReturnCtx(e,s),k(s,{code:x.too_big,maximum:i.value,type:"number",inclusive:i.inclusive,exact:!1,message:i.message}),n.dirty()):i.kind==="multipleOf"?Ni(e.data,i.value)!==0&&(s=this._getOrReturnCtx(e,s),k(s,{code:x.not_multiple_of,multipleOf:i.value,message:i.message}),n.dirty()):i.kind==="finite"?Number.isFinite(e.data)||(s=this._getOrReturnCtx(e,s),k(s,{code:x.not_finite,message:i.message}),n.dirty()):se.assertNever(i);return{status:n.value,value:e.data}}gte(e,a){return this.setLimit("min",e,!0,P.toString(a))}gt(e,a){return this.setLimit("min",e,!1,P.toString(a))}lte(e,a){return this.setLimit("max",e,!0,P.toString(a))}lt(e,a){return this.setLimit("max",e,!1,P.toString(a))}setLimit(e,a,s,n){return new Gt({...this._def,checks:[...this._def.checks,{kind:e,value:a,inclusive:s,message:P.toString(n)}]})}_addCheck(e){return new Gt({...this._def,checks:[...this._def.checks,e]})}int(e){return this._addCheck({kind:"int",message:P.toString(e)})}positive(e){return this._addCheck({kind:"min",value:0,inclusive:!1,message:P.toString(e)})}negative(e){return this._addCheck({kind:"max",value:0,inclusive:!1,message:P.toString(e)})}nonpositive(e){return this._addCheck({kind:"max",value:0,inclusive:!0,message:P.toString(e)})}nonnegative(e){return this._addCheck({kind:"min",value:0,inclusive:!0,message:P.toString(e)})}multipleOf(e,a){return this._addCheck({kind:"multipleOf",value:e,message:P.toString(a)})}finite(e){return this._addCheck({kind:"finite",message:P.toString(e)})}safe(e){return this._addCheck({kind:"min",inclusive:!0,value:Number.MIN_SAFE_INTEGER,message:P.toString(e)})._addCheck({kind:"max",inclusive:!0,value:Number.MAX_SAFE_INTEGER,message:P.toString(e)})}get minValue(){let e=null;for(const a of this._def.checks)a.kind==="min"&&(e===null||a.value>e)&&(e=a.value);return e}get maxValue(){let e=null;for(const a of this._def.checks)a.kind==="max"&&(e===null||a.value<e)&&(e=a.value);return e}get isInt(){return!!this._def.checks.find(e=>e.kind==="int"||e.kind==="multipleOf"&&se.isInteger(e.value))}get isFinite(){let e=null,a=null;for(const s of this._def.checks){if(s.kind==="finite"||s.kind==="int"||s.kind==="multipleOf")return!0;s.kind==="min"?(a===null||s.value>a)&&(a=s.value):s.kind==="max"&&(e===null||s.value<e)&&(e=s.value)}return Number.isFinite(a)&&Number.isFinite(e)}}Gt.create=t=>new Gt({checks:[],typeName:Z.ZodNumber,coerce:(t==null?void 0:t.coerce)||!1,...W(t)});class ma extends ae{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte}_parse(e){if(this._def.coerce)try{e.data=BigInt(e.data)}catch{return this._getInvalidInput(e)}if(this._getType(e)!==C.bigint)return this._getInvalidInput(e);let s;const n=new Ue;for(const i of this._def.checks)i.kind==="min"?(i.inclusive?e.data<i.value:e.data<=i.value)&&(s=this._getOrReturnCtx(e,s),k(s,{code:x.too_small,type:"bigint",minimum:i.value,inclusive:i.inclusive,message:i.message}),n.dirty()):i.kind==="max"?(i.inclusive?e.data>i.value:e.data>=i.value)&&(s=this._getOrReturnCtx(e,s),k(s,{code:x.too_big,type:"bigint",maximum:i.value,inclusive:i.inclusive,message:i.message}),n.dirty()):i.kind==="multipleOf"?e.data%i.value!==BigInt(0)&&(s=this._getOrReturnCtx(e,s),k(s,{code:x.not_multiple_of,multipleOf:i.value,message:i.message}),n.dirty()):se.assertNever(i);return{status:n.value,value:e.data}}_getInvalidInput(e){const a=this._getOrReturnCtx(e);return k(a,{code:x.invalid_type,expected:C.bigint,received:a.parsedType}),D}gte(e,a){return this.setLimit("min",e,!0,P.toString(a))}gt(e,a){return this.setLimit("min",e,!1,P.toString(a))}lte(e,a){return this.setLimit("max",e,!0,P.toString(a))}lt(e,a){return this.setLimit("max",e,!1,P.toString(a))}setLimit(e,a,s,n){return new ma({...this._def,checks:[...this._def.checks,{kind:e,value:a,inclusive:s,message:P.toString(n)}]})}_addCheck(e){return new ma({...this._def,checks:[...this._def.checks,e]})}positive(e){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!1,message:P.toString(e)})}negative(e){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!1,message:P.toString(e)})}nonpositive(e){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!0,message:P.toString(e)})}nonnegative(e){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!0,message:P.toString(e)})}multipleOf(e,a){return this._addCheck({kind:"multipleOf",value:e,message:P.toString(a)})}get minValue(){let e=null;for(const a of this._def.checks)a.kind==="min"&&(e===null||a.value>e)&&(e=a.value);return e}get maxValue(){let e=null;for(const a of this._def.checks)a.kind==="max"&&(e===null||a.value<e)&&(e=a.value);return e}}ma.create=t=>new ma({checks:[],typeName:Z.ZodBigInt,coerce:(t==null?void 0:t.coerce)??!1,...W(t)});class ms extends ae{_parse(e){if(this._def.coerce&&(e.data=!!e.data),this._getType(e)!==C.boolean){const s=this._getOrReturnCtx(e);return k(s,{code:x.invalid_type,expected:C.boolean,received:s.parsedType}),D}return ze(e.data)}}ms.create=t=>new ms({typeName:Z.ZodBoolean,coerce:(t==null?void 0:t.coerce)||!1,...W(t)});class qa extends ae{_parse(e){if(this._def.coerce&&(e.data=new Date(e.data)),this._getType(e)!==C.date){const i=this._getOrReturnCtx(e);return k(i,{code:x.invalid_type,expected:C.date,received:i.parsedType}),D}if(Number.isNaN(e.data.getTime())){const i=this._getOrReturnCtx(e);return k(i,{code:x.invalid_date}),D}const s=new Ue;let n;for(const i of this._def.checks)i.kind==="min"?e.data.getTime()<i.value&&(n=this._getOrReturnCtx(e,n),k(n,{code:x.too_small,message:i.message,inclusive:!0,exact:!1,minimum:i.value,type:"date"}),s.dirty()):i.kind==="max"?e.data.getTime()>i.value&&(n=this._getOrReturnCtx(e,n),k(n,{code:x.too_big,message:i.message,inclusive:!0,exact:!1,maximum:i.value,type:"date"}),s.dirty()):se.assertNever(i);return{status:s.value,value:new Date(e.data.getTime())}}_addCheck(e){return new qa({...this._def,checks:[...this._def.checks,e]})}min(e,a){return this._addCheck({kind:"min",value:e.getTime(),message:P.toString(a)})}max(e,a){return this._addCheck({kind:"max",value:e.getTime(),message:P.toString(a)})}get minDate(){let e=null;for(const a of this._def.checks)a.kind==="min"&&(e===null||a.value>e)&&(e=a.value);return e!=null?new Date(e):null}get maxDate(){let e=null;for(const a of this._def.checks)a.kind==="max"&&(e===null||a.value<e)&&(e=a.value);return e!=null?new Date(e):null}}qa.create=t=>new qa({checks:[],coerce:(t==null?void 0:t.coerce)||!1,typeName:Z.ZodDate,...W(t)});class sn extends ae{_parse(e){if(this._getType(e)!==C.symbol){const s=this._getOrReturnCtx(e);return k(s,{code:x.invalid_type,expected:C.symbol,received:s.parsedType}),D}return ze(e.data)}}sn.create=t=>new sn({typeName:Z.ZodSymbol,...W(t)});class nn extends ae{_parse(e){if(this._getType(e)!==C.undefined){const s=this._getOrReturnCtx(e);return k(s,{code:x.invalid_type,expected:C.undefined,received:s.parsedType}),D}return ze(e.data)}}nn.create=t=>new nn({typeName:Z.ZodUndefined,...W(t)});class rn extends ae{_parse(e){if(this._getType(e)!==C.null){const s=this._getOrReturnCtx(e);return k(s,{code:x.invalid_type,expected:C.null,received:s.parsedType}),D}return ze(e.data)}}rn.create=t=>new rn({typeName:Z.ZodNull,...W(t)});class on extends ae{constructor(){super(...arguments),this._any=!0}_parse(e){return ze(e.data)}}on.create=t=>new on({typeName:Z.ZodAny,...W(t)});class ln extends ae{constructor(){super(...arguments),this._unknown=!0}_parse(e){return ze(e.data)}}ln.create=t=>new ln({typeName:Z.ZodUnknown,...W(t)});class _t extends ae{_parse(e){const a=this._getOrReturnCtx(e);return k(a,{code:x.invalid_type,expected:C.never,received:a.parsedType}),D}}_t.create=t=>new _t({typeName:Z.ZodNever,...W(t)});class cn extends ae{_parse(e){if(this._getType(e)!==C.undefined){const s=this._getOrReturnCtx(e);return k(s,{code:x.invalid_type,expected:C.void,received:s.parsedType}),D}return ze(e.data)}}cn.create=t=>new cn({typeName:Z.ZodVoid,...W(t)});class it extends ae{_parse(e){const{ctx:a,status:s}=this._processInputParams(e),n=this._def;if(a.parsedType!==C.array)return k(a,{code:x.invalid_type,expected:C.array,received:a.parsedType}),D;if(n.exactLength!==null){const o=a.data.length>n.exactLength.value,d=a.data.length<n.exactLength.value;(o||d)&&(k(a,{code:o?x.too_big:x.too_small,minimum:d?n.exactLength.value:void 0,maximum:o?n.exactLength.value:void 0,type:"array",inclusive:!0,exact:!0,message:n.exactLength.message}),s.dirty())}if(n.minLength!==null&&a.data.length<n.minLength.value&&(k(a,{code:x.too_small,minimum:n.minLength.value,type:"array",inclusive:!0,exact:!1,message:n.minLength.message}),s.dirty()),n.maxLength!==null&&a.data.length>n.maxLength.value&&(k(a,{code:x.too_big,maximum:n.maxLength.value,type:"array",inclusive:!0,exact:!1,message:n.maxLength.message}),s.dirty()),a.common.async)return Promise.all([...a.data].map((o,d)=>n.type._parseAsync(new kt(a,o,a.path,d)))).then(o=>Ue.mergeArray(s,o));const i=[...a.data].map((o,d)=>n.type._parseSync(new kt(a,o,a.path,d)));return Ue.mergeArray(s,i)}get element(){return this._def.type}min(e,a){return new it({...this._def,minLength:{value:e,message:P.toString(a)}})}max(e,a){return new it({...this._def,maxLength:{value:e,message:P.toString(a)}})}length(e,a){return new it({...this._def,exactLength:{value:e,message:P.toString(a)}})}nonempty(e){return this.min(1,e)}}it.create=(t,e)=>new it({type:t,minLength:null,maxLength:null,exactLength:null,typeName:Z.ZodArray,...W(e)});function Ht(t){if(t instanceof we){const e={};for(const a in t.shape){const s=t.shape[a];e[a]=wt.create(Ht(s))}return new we({...t._def,shape:()=>e})}else return t instanceof it?new it({...t._def,type:Ht(t.element)}):t instanceof wt?wt.create(Ht(t.unwrap())):t instanceof Yt?Yt.create(Ht(t.unwrap())):t instanceof qt?qt.create(t.items.map(e=>Ht(e))):t}class we extends ae{constructor(){super(...arguments),this._cached=null,this.nonstrict=this.passthrough,this.augment=this.extend}_getCached(){if(this._cached!==null)return this._cached;const e=this._def.shape(),a=se.objectKeys(e);return this._cached={shape:e,keys:a},this._cached}_parse(e){if(this._getType(e)!==C.object){const p=this._getOrReturnCtx(e);return k(p,{code:x.invalid_type,expected:C.object,received:p.parsedType}),D}const{status:s,ctx:n}=this._processInputParams(e),{shape:i,keys:o}=this._getCached(),d=[];if(!(this._def.catchall instanceof _t&&this._def.unknownKeys==="strip"))for(const p in n.data)o.includes(p)||d.push(p);const u=[];for(const p of o){const h=i[p],y=n.data[p];u.push({key:{status:"valid",value:p},value:h._parse(new kt(n,y,n.path,p)),alwaysSet:p in n.data})}if(this._def.catchall instanceof _t){const p=this._def.unknownKeys;if(p==="passthrough")for(const h of d)u.push({key:{status:"valid",value:h},value:{status:"valid",value:n.data[h]}});else if(p==="strict")d.length>0&&(k(n,{code:x.unrecognized_keys,keys:d}),s.dirty());else if(p!=="strip")throw new Error("Internal ZodObject error: invalid unknownKeys value.")}else{const p=this._def.catchall;for(const h of d){const y=n.data[h];u.push({key:{status:"valid",value:h},value:p._parse(new kt(n,y,n.path,h)),alwaysSet:h in n.data})}}return n.common.async?Promise.resolve().then(async()=>{const p=[];for(const h of u){const y=await h.key,b=await h.value;p.push({key:y,value:b,alwaysSet:h.alwaysSet})}return p}).then(p=>Ue.mergeObjectSync(s,p)):Ue.mergeObjectSync(s,u)}get shape(){return this._def.shape()}strict(e){return P.errToObj,new we({...this._def,unknownKeys:"strict",...e!==void 0?{errorMap:(a,s)=>{var i,o;const n=((o=(i=this._def).errorMap)==null?void 0:o.call(i,a,s).message)??s.defaultError;return a.code==="unrecognized_keys"?{message:P.errToObj(e).message??n}:{message:n}}}:{}})}strip(){return new we({...this._def,unknownKeys:"strip"})}passthrough(){return new we({...this._def,unknownKeys:"passthrough"})}extend(e){return new we({...this._def,shape:()=>({...this._def.shape(),...e})})}merge(e){return new we({unknownKeys:e._def.unknownKeys,catchall:e._def.catchall,shape:()=>({...this._def.shape(),...e._def.shape()}),typeName:Z.ZodObject})}setKey(e,a){return this.augment({[e]:a})}catchall(e){return new we({...this._def,catchall:e})}pick(e){const a={};for(const s of se.objectKeys(e))e[s]&&this.shape[s]&&(a[s]=this.shape[s]);return new we({...this._def,shape:()=>a})}omit(e){const a={};for(const s of se.objectKeys(this.shape))e[s]||(a[s]=this.shape[s]);return new we({...this._def,shape:()=>a})}deepPartial(){return Ht(this)}partial(e){const a={};for(const s of se.objectKeys(this.shape)){const n=this.shape[s];e&&!e[s]?a[s]=n:a[s]=n.optional()}return new we({...this._def,shape:()=>a})}required(e){const a={};for(const s of se.objectKeys(this.shape))if(e&&!e[s])a[s]=this.shape[s];else{let i=this.shape[s];for(;i instanceof wt;)i=i._def.innerType;a[s]=i}return new we({...this._def,shape:()=>a})}keyof(){return Sn(se.objectKeys(this.shape))}}we.create=(t,e)=>new we({shape:()=>t,unknownKeys:"strip",catchall:_t.create(),typeName:Z.ZodObject,...W(e)});we.strictCreate=(t,e)=>new we({shape:()=>t,unknownKeys:"strict",catchall:_t.create(),typeName:Z.ZodObject,...W(e)});we.lazycreate=(t,e)=>new we({shape:t,unknownKeys:"strip",catchall:_t.create(),typeName:Z.ZodObject,...W(e)});class Ba extends ae{_parse(e){const{ctx:a}=this._processInputParams(e),s=this._def.options;function n(i){for(const d of i)if(d.result.status==="valid")return d.result;for(const d of i)if(d.result.status==="dirty")return a.common.issues.push(...d.ctx.common.issues),d.result;const o=i.map(d=>new dt(d.ctx.common.issues));return k(a,{code:x.invalid_union,unionErrors:o}),D}if(a.common.async)return Promise.all(s.map(async i=>{const o={...a,common:{...a.common,issues:[]},parent:null};return{result:await i._parseAsync({data:a.data,path:a.path,parent:o}),ctx:o}})).then(n);{let i;const o=[];for(const u of s){const p={...a,common:{...a.common,issues:[]},parent:null},h=u._parseSync({data:a.data,path:a.path,parent:p});if(h.status==="valid")return h;h.status==="dirty"&&!i&&(i={result:h,ctx:p}),p.common.issues.length&&o.push(p.common.issues)}if(i)return a.common.issues.push(...i.ctx.common.issues),i.result;const d=o.map(u=>new dt(u));return k(a,{code:x.invalid_union,unionErrors:d}),D}}get options(){return this._def.options}}Ba.create=(t,e)=>new Ba({options:t,typeName:Z.ZodUnion,...W(e)});function hs(t,e){const a=yt(t),s=yt(e);if(t===e)return{valid:!0,data:t};if(a===C.object&&s===C.object){const n=se.objectKeys(e),i=se.objectKeys(t).filter(d=>n.indexOf(d)!==-1),o={...t,...e};for(const d of i){const u=hs(t[d],e[d]);if(!u.valid)return{valid:!1};o[d]=u.data}return{valid:!0,data:o}}else if(a===C.array&&s===C.array){if(t.length!==e.length)return{valid:!1};const n=[];for(let i=0;i<t.length;i++){const o=t[i],d=e[i],u=hs(o,d);if(!u.valid)return{valid:!1};n.push(u.data)}return{valid:!0,data:n}}else return a===C.date&&s===C.date&&+t==+e?{valid:!0,data:t}:{valid:!1}}class Ia extends ae{_parse(e){const{status:a,ctx:s}=this._processInputParams(e),n=(i,o)=>{if(en(i)||en(o))return D;const d=hs(i.value,o.value);return d.valid?((tn(i)||tn(o))&&a.dirty(),{status:a.value,value:d.data}):(k(s,{code:x.invalid_intersection_types}),D)};return s.common.async?Promise.all([this._def.left._parseAsync({data:s.data,path:s.path,parent:s}),this._def.right._parseAsync({data:s.data,path:s.path,parent:s})]).then(([i,o])=>n(i,o)):n(this._def.left._parseSync({data:s.data,path:s.path,parent:s}),this._def.right._parseSync({data:s.data,path:s.path,parent:s}))}}Ia.create=(t,e,a)=>new Ia({left:t,right:e,typeName:Z.ZodIntersection,...W(a)});class qt extends ae{_parse(e){const{status:a,ctx:s}=this._processInputParams(e);if(s.parsedType!==C.array)return k(s,{code:x.invalid_type,expected:C.array,received:s.parsedType}),D;if(s.data.length<this._def.items.length)return k(s,{code:x.too_small,minimum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),D;!this._def.rest&&s.data.length>this._def.items.length&&(k(s,{code:x.too_big,maximum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),a.dirty());const i=[...s.data].map((o,d)=>{const u=this._def.items[d]||this._def.rest;return u?u._parse(new kt(s,o,s.path,d)):null}).filter(o=>!!o);return s.common.async?Promise.all(i).then(o=>Ue.mergeArray(a,o)):Ue.mergeArray(a,i)}get items(){return this._def.items}rest(e){return new qt({...this._def,rest:e})}}qt.create=(t,e)=>{if(!Array.isArray(t))throw new Error("You must pass an array of schemas to z.tuple([ ... ])");return new qt({items:t,typeName:Z.ZodTuple,rest:null,...W(e)})};class dn extends ae{get keySchema(){return this._def.keyType}get valueSchema(){return this._def.valueType}_parse(e){const{status:a,ctx:s}=this._processInputParams(e);if(s.parsedType!==C.map)return k(s,{code:x.invalid_type,expected:C.map,received:s.parsedType}),D;const n=this._def.keyType,i=this._def.valueType,o=[...s.data.entries()].map(([d,u],p)=>({key:n._parse(new kt(s,d,s.path,[p,"key"])),value:i._parse(new kt(s,u,s.path,[p,"value"]))}));if(s.common.async){const d=new Map;return Promise.resolve().then(async()=>{for(const u of o){const p=await u.key,h=await u.value;if(p.status==="aborted"||h.status==="aborted")return D;(p.status==="dirty"||h.status==="dirty")&&a.dirty(),d.set(p.value,h.value)}return{status:a.value,value:d}})}else{const d=new Map;for(const u of o){const p=u.key,h=u.value;if(p.status==="aborted"||h.status==="aborted")return D;(p.status==="dirty"||h.status==="dirty")&&a.dirty(),d.set(p.value,h.value)}return{status:a.value,value:d}}}}dn.create=(t,e,a)=>new dn({valueType:e,keyType:t,typeName:Z.ZodMap,...W(a)});class ha extends ae{_parse(e){const{status:a,ctx:s}=this._processInputParams(e);if(s.parsedType!==C.set)return k(s,{code:x.invalid_type,expected:C.set,received:s.parsedType}),D;const n=this._def;n.minSize!==null&&s.data.size<n.minSize.value&&(k(s,{code:x.too_small,minimum:n.minSize.value,type:"set",inclusive:!0,exact:!1,message:n.minSize.message}),a.dirty()),n.maxSize!==null&&s.data.size>n.maxSize.value&&(k(s,{code:x.too_big,maximum:n.maxSize.value,type:"set",inclusive:!0,exact:!1,message:n.maxSize.message}),a.dirty());const i=this._def.valueType;function o(u){const p=new Set;for(const h of u){if(h.status==="aborted")return D;h.status==="dirty"&&a.dirty(),p.add(h.value)}return{status:a.value,value:p}}const d=[...s.data.values()].map((u,p)=>i._parse(new kt(s,u,s.path,p)));return s.common.async?Promise.all(d).then(u=>o(u)):o(d)}min(e,a){return new ha({...this._def,minSize:{value:e,message:P.toString(a)}})}max(e,a){return new ha({...this._def,maxSize:{value:e,message:P.toString(a)}})}size(e,a){return this.min(e,a).max(e,a)}nonempty(e){return this.min(1,e)}}ha.create=(t,e)=>new ha({valueType:t,minSize:null,maxSize:null,typeName:Z.ZodSet,...W(e)});class un extends ae{get schema(){return this._def.getter()}_parse(e){const{ctx:a}=this._processInputParams(e);return this._def.getter()._parse({data:a.data,path:a.path,parent:a})}}un.create=(t,e)=>new un({getter:t,typeName:Z.ZodLazy,...W(e)});class fs extends ae{_parse(e){if(e.data!==this._def.value){const a=this._getOrReturnCtx(e);return k(a,{received:a.data,code:x.invalid_literal,expected:this._def.value}),D}return{status:"valid",value:e.data}}get value(){return this._def.value}}fs.create=(t,e)=>new fs({value:t,typeName:Z.ZodLiteral,...W(e)});function Sn(t,e){return new Kt({values:t,typeName:Z.ZodEnum,...W(e)})}class Kt extends ae{_parse(e){if(typeof e.data!="string"){const a=this._getOrReturnCtx(e),s=this._def.values;return k(a,{expected:se.joinValues(s),received:a.parsedType,code:x.invalid_type}),D}if(this._cache||(this._cache=new Set(this._def.values)),!this._cache.has(e.data)){const a=this._getOrReturnCtx(e),s=this._def.values;return k(a,{received:a.data,code:x.invalid_enum_value,options:s}),D}return ze(e.data)}get options(){return this._def.values}get enum(){const e={};for(const a of this._def.values)e[a]=a;return e}get Values(){const e={};for(const a of this._def.values)e[a]=a;return e}get Enum(){const e={};for(const a of this._def.values)e[a]=a;return e}extract(e,a=this._def){return Kt.create(e,{...this._def,...a})}exclude(e,a=this._def){return Kt.create(this.options.filter(s=>!e.includes(s)),{...this._def,...a})}}Kt.create=Sn;class pn extends ae{_parse(e){const a=se.getValidEnumValues(this._def.values),s=this._getOrReturnCtx(e);if(s.parsedType!==C.string&&s.parsedType!==C.number){const n=se.objectValues(a);return k(s,{expected:se.joinValues(n),received:s.parsedType,code:x.invalid_type}),D}if(this._cache||(this._cache=new Set(se.getValidEnumValues(this._def.values))),!this._cache.has(e.data)){const n=se.objectValues(a);return k(s,{received:s.data,code:x.invalid_enum_value,options:n}),D}return ze(e.data)}get enum(){return this._def.values}}pn.create=(t,e)=>new pn({values:t,typeName:Z.ZodNativeEnum,...W(e)});class Fa extends ae{unwrap(){return this._def.type}_parse(e){const{ctx:a}=this._processInputParams(e);if(a.parsedType!==C.promise&&a.common.async===!1)return k(a,{code:x.invalid_type,expected:C.promise,received:a.parsedType}),D;const s=a.parsedType===C.promise?a.data:Promise.resolve(a.data);return ze(s.then(n=>this._def.type.parseAsync(n,{path:a.path,errorMap:a.common.contextualErrorMap})))}}Fa.create=(t,e)=>new Fa({type:t,typeName:Z.ZodPromise,...W(e)});class Xt extends ae{innerType(){return this._def.schema}sourceType(){return this._def.schema._def.typeName===Z.ZodEffects?this._def.schema.sourceType():this._def.schema}_parse(e){const{status:a,ctx:s}=this._processInputParams(e),n=this._def.effect||null,i={addIssue:o=>{k(s,o),o.fatal?a.abort():a.dirty()},get path(){return s.path}};if(i.addIssue=i.addIssue.bind(i),n.type==="preprocess"){const o=n.transform(s.data,i);if(s.common.async)return Promise.resolve(o).then(async d=>{if(a.value==="aborted")return D;const u=await this._def.schema._parseAsync({data:d,path:s.path,parent:s});return u.status==="aborted"?D:u.status==="dirty"||a.value==="dirty"?ca(u.value):u});{if(a.value==="aborted")return D;const d=this._def.schema._parseSync({data:o,path:s.path,parent:s});return d.status==="aborted"?D:d.status==="dirty"||a.value==="dirty"?ca(d.value):d}}if(n.type==="refinement"){const o=d=>{const u=n.refinement(d,i);if(s.common.async)return Promise.resolve(u);if(u instanceof Promise)throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");return d};if(s.common.async===!1){const d=this._def.schema._parseSync({data:s.data,path:s.path,parent:s});return d.status==="aborted"?D:(d.status==="dirty"&&a.dirty(),o(d.value),{status:a.value,value:d.value})}else return this._def.schema._parseAsync({data:s.data,path:s.path,parent:s}).then(d=>d.status==="aborted"?D:(d.status==="dirty"&&a.dirty(),o(d.value).then(()=>({status:a.value,value:d.value}))))}if(n.type==="transform")if(s.common.async===!1){const o=this._def.schema._parseSync({data:s.data,path:s.path,parent:s});if(!Wt(o))return D;const d=n.transform(o.value,i);if(d instanceof Promise)throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");return{status:a.value,value:d}}else return this._def.schema._parseAsync({data:s.data,path:s.path,parent:s}).then(o=>Wt(o)?Promise.resolve(n.transform(o.value,i)).then(d=>({status:a.value,value:d})):D);se.assertNever(n)}}Xt.create=(t,e,a)=>new Xt({schema:t,typeName:Z.ZodEffects,effect:e,...W(a)});Xt.createWithPreprocess=(t,e,a)=>new Xt({schema:e,effect:{type:"preprocess",transform:t},typeName:Z.ZodEffects,...W(a)});class wt extends ae{_parse(e){return this._getType(e)===C.undefined?ze(void 0):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}}wt.create=(t,e)=>new wt({innerType:t,typeName:Z.ZodOptional,...W(e)});class Yt extends ae{_parse(e){return this._getType(e)===C.null?ze(null):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}}Yt.create=(t,e)=>new Yt({innerType:t,typeName:Z.ZodNullable,...W(e)});class gs extends ae{_parse(e){const{ctx:a}=this._processInputParams(e);let s=a.data;return a.parsedType===C.undefined&&(s=this._def.defaultValue()),this._def.innerType._parse({data:s,path:a.path,parent:a})}removeDefault(){return this._def.innerType}}gs.create=(t,e)=>new gs({innerType:t,typeName:Z.ZodDefault,defaultValue:typeof e.default=="function"?e.default:()=>e.default,...W(e)});class vs extends ae{_parse(e){const{ctx:a}=this._processInputParams(e),s={...a,common:{...a.common,issues:[]}},n=this._def.innerType._parse({data:s.data,path:s.path,parent:{...s}});return Pa(n)?n.then(i=>({status:"valid",value:i.status==="valid"?i.value:this._def.catchValue({get error(){return new dt(s.common.issues)},input:s.data})})):{status:"valid",value:n.status==="valid"?n.value:this._def.catchValue({get error(){return new dt(s.common.issues)},input:s.data})}}removeCatch(){return this._def.innerType}}vs.create=(t,e)=>new vs({innerType:t,typeName:Z.ZodCatch,catchValue:typeof e.catch=="function"?e.catch:()=>e.catch,...W(e)});class mn extends ae{_parse(e){if(this._getType(e)!==C.nan){const s=this._getOrReturnCtx(e);return k(s,{code:x.invalid_type,expected:C.nan,received:s.parsedType}),D}return{status:"valid",value:e.data}}}mn.create=t=>new mn({typeName:Z.ZodNaN,...W(t)});class ji extends ae{_parse(e){const{ctx:a}=this._processInputParams(e),s=a.data;return this._def.type._parse({data:s,path:a.path,parent:a})}unwrap(){return this._def.type}}class ks extends ae{_parse(e){const{status:a,ctx:s}=this._processInputParams(e);if(s.common.async)return(async()=>{const i=await this._def.in._parseAsync({data:s.data,path:s.path,parent:s});return i.status==="aborted"?D:i.status==="dirty"?(a.dirty(),ca(i.value)):this._def.out._parseAsync({data:i.value,path:s.path,parent:s})})();{const n=this._def.in._parseSync({data:s.data,path:s.path,parent:s});return n.status==="aborted"?D:n.status==="dirty"?(a.dirty(),{status:"dirty",value:n.value}):this._def.out._parseSync({data:n.value,path:s.path,parent:s})}}static create(e,a){return new ks({in:e,out:a,typeName:Z.ZodPipeline})}}class bs extends ae{_parse(e){const a=this._def.innerType._parse(e),s=n=>(Wt(n)&&(n.value=Object.freeze(n.value)),n);return Pa(a)?a.then(n=>s(n)):s(a)}unwrap(){return this._def.innerType}}bs.create=(t,e)=>new bs({innerType:t,typeName:Z.ZodReadonly,...W(e)});var Z;(function(t){t.ZodString="ZodString",t.ZodNumber="ZodNumber",t.ZodNaN="ZodNaN",t.ZodBigInt="ZodBigInt",t.ZodBoolean="ZodBoolean",t.ZodDate="ZodDate",t.ZodSymbol="ZodSymbol",t.ZodUndefined="ZodUndefined",t.ZodNull="ZodNull",t.ZodAny="ZodAny",t.ZodUnknown="ZodUnknown",t.ZodNever="ZodNever",t.ZodVoid="ZodVoid",t.ZodArray="ZodArray",t.ZodObject="ZodObject",t.ZodUnion="ZodUnion",t.ZodDiscriminatedUnion="ZodDiscriminatedUnion",t.ZodIntersection="ZodIntersection",t.ZodTuple="ZodTuple",t.ZodRecord="ZodRecord",t.ZodMap="ZodMap",t.ZodSet="ZodSet",t.ZodFunction="ZodFunction",t.ZodLazy="ZodLazy",t.ZodLiteral="ZodLiteral",t.ZodEnum="ZodEnum",t.ZodEffects="ZodEffects",t.ZodNativeEnum="ZodNativeEnum",t.ZodOptional="ZodOptional",t.ZodNullable="ZodNullable",t.ZodDefault="ZodDefault",t.ZodCatch="ZodCatch",t.ZodPromise="ZodPromise",t.ZodBranded="ZodBranded",t.ZodPipeline="ZodPipeline",t.ZodReadonly="ZodReadonly"})(Z||(Z={}));const $=xt.create,Y=Gt.create,Ua=ms.create;_t.create;it.create;const Te=we.create;Ba.create;Ia.create;qt.create;const Ui=fs.create,St=Kt.create;Fa.create;wt.create;Yt.create;const _s=St(["poem","song","clip"]),Tn=St(["manual","stub","ai_live"]),Di=St(["text","audio","video"]);Te({mode:_s,provider:$(),configured:Ua(),label:$()});const $n=St(["pending","processing","ready","failed"]),Zi=St(["topup","charge","refund","admin_adjust"]),Vi=St(["user","admin"]);Te({id:$(),email:$().email(),displayName:$(),role:Vi,balanceKopeks:Y().int().nonnegative(),balanceRub:Y(),acceptedLegalAt:Y().int(),createdAt:Y().int()});const Mn=St(["per_word","fixed"]),zi=Te({pricingMode:Mn.default("per_word"),wordPrice:Y().min(0).max(1e4),minWords:Y().int().min(0).max(1e4),minOrderRub:Y().min(0).max(1e5),maxOrderRub:Y().min(0).max(1e6).default(0),coefPoem:Y().min(0).max(1e5),coefSong:Y().min(0).max(1e5),coefClip:Y().min(0).max(1e5),updatedAt:Y().int()});Te({brandName:$(),operatorTelegramUrl:$(),operatorMaxUrl:$().default("https://max.ru"),paymentUrl:$(),paymentHint:$(),contactEmail:$(),legalEntity:$(),legalDetails:$().default(""),generationMode:Tn.default("stub"),calculator:zi});Te({id:$(),question:$(),answer:$(),sortOrder:Y().int(),isPublished:Ua()});const Ln=Te({genre:$().trim().min(1).max(60).optional(),mood:$().trim().min(1).max(60).optional(),voice:$().trim().min(1).max(60).optional(),format:St(["16:9","9:16"]).optional()});Te({id:$(),userId:$(),userEmail:$().optional(),mode:_s,title:$(),prompt:$(),wordCount:Y().int().nonnegative(),appliedCoef:Y().nonnegative(),costKopeks:Y().int().nonnegative(),costRub:Y().nonnegative(),params:Ln,status:$n,resultText:$().nullable(),resultUrl:$().nullable(),providerName:$().nullable().default(null),externalJobId:$().nullable().default(null),errorMessage:$().nullable().default(null),mediaType:Di.nullable().default(null),mediaMime:$().nullable().default(null),progressPct:Y().int().min(0).max(100).default(0),createdAt:Y().int(),updatedAt:Y().int()});Te({id:$(),userId:$(),orderId:$().nullable(),type:Zi,amountKopeks:Y().int(),amountRub:Y(),balanceAfterKopeks:Y().int(),balanceAfterRub:Y(),comment:$(),createdBy:$(),createdAt:Y().int()});Te({id:$(),adminId:$(),adminEmail:$().optional(),action:$(),targetId:$().nullable(),payloadJson:$(),createdAt:Y().int()});const Hi=Te({email:$().trim().email("Введите корректный email").max(160),password:$().min(6,"Пароль должен быть не короче 6 символов").max(128),displayName:$().trim().min(2,"Имя должно быть не короче 2 символов").max(80),acceptLegal:Ui(!0,{errorMap:()=>({message:"Необходимо принять Пользовательское соглашение и Политику конфиденциальности"})})}),Wi=Te({email:$().trim().email("Введите корректный email").max(160),password:$().min(1,"Введите пароль").max(128)});Te({currentPassword:$().min(1,"Введите текущий пароль").max(128),newPassword:$().min(8,"Новый пароль должен быть не короче 8 символов").max(128)});const Gi=Te({mode:_s,title:$().trim().min(1).max(120).optional(),prompt:$().trim().min(2,"Введите текст или описание идеи").max(4e3),params:Ln.default({})}),Ki=Te({brandName:$().trim().min(1).max(80),paymentUrl:$().trim().min(1).max(500),paymentHint:$().trim().min(1).max(500),operatorTelegramUrl:$().trim().min(1).max(300),operatorMaxUrl:$().trim().max(300).optional(),contactEmail:$().trim().email().max(160),legalEntity:$().trim().min(2).max(200),legalDetails:$().trim().max(2e3).optional(),generationMode:Tn.optional()}),Xi=Te({pricingMode:Mn.default("per_word"),wordPrice:Y().min(0).max(1e4),minWords:Y().int().min(0).max(1e4),minOrderRub:Y().min(0).max(1e5),maxOrderRub:Y().min(0).max(1e6).default(0),coefPoem:Y().min(0).max(1e5),coefSong:Y().min(0).max(1e5),coefClip:Y().min(0).max(1e5)}),Yi=Te({amountRub:Y().refine(t=>t!==0&&Math.abs(t)<=1e6,{message:"Сумма должна быть не равна 0 и в пределах ±1 000 000 ₽"}),comment:$().trim().min(2,"Укажите комментарий").max(300)}),Ji=Te({status:$n,resultText:$().trim().max(1e4).nullable().optional(),resultUrl:$().trim().max(500).nullable().optional(),refundOnFail:Ua().optional().default(!1)}),Qi=Te({question:$().trim().min(3).max(300),answer:$().trim().min(3).max(4e3),sortOrder:Y().int().min(0).max(1e4).default(10),isPublished:Ua().default(!0)}),Da={bpm:118,key:"Am",cover:"/kwork-demos/zvukkadr-v2/img/cover1.jpg",accent:"#F5C518",scale:[220,246.94,261.63,293.66,329.63,349.23,392],bass:[110,87.31,98,82.41],pattern:"pop"},Ss={Поп:Da,Рэп:{bpm:94,key:"Cm",cover:"/kwork-demos/zvukkadr-v2/img/cover2.jpg",accent:"#9D7BFF",scale:[261.63,293.66,311.13,349.23,392,415.3,466.16],bass:[65.41,65.41,77.78,58.27],pattern:"rap"},Рок:{bpm:132,key:"Em",cover:"/kwork-demos/zvukkadr-v2/img/cover3.jpg",accent:"#29C7D9",scale:[329.63,369.99,392,440,493.88,523.25,587.33],bass:[82.41,98,110,73.42],pattern:"rock"},Шансон:{bpm:96,key:"Dm",cover:"/kwork-demos/zvukkadr-v2/img/cover1.jpg",accent:"#F59E0B",scale:[293.66,329.63,349.23,392,440,466.16,523.25],bass:[73.42,87.31,98,110],pattern:"chanson"},Синтвейв:{bpm:108,key:"Fm",cover:"/kwork-demos/zvukkadr-v2/img/cover2.jpg",accent:"#C084FC",scale:[349.23,392,415.3,466.16,523.25,554.37,622.25],bass:[87.31,69.3,77.78,65.41],pattern:"synthwave"}};function Cn(t,e){const a=[];let s=t*9301+49297;for(let n=0;n<e;n++){s=(s*9301+49297)%233280;const i=s/233280,o=n/e,d=o<.1?.35+o*4:o<.28?.58+Math.sin(o*24)*.14:o<.54?.85+Math.sin(o*36)*.12:o<.68?.52+Math.cos(o*20)*.12:o<.9?.92+Math.sin(o*40)*.08:Math.max(.22,(1-o)*7.5),u=Math.min(1,Math.max(.14,d*(.52+i*.56)));a.push(Number(u.toFixed(3)))}return a}class er{constructor(e){Ve(this,"ctx",null);Ve(this,"masterGain",null);Ve(this,"analyser",null);Ve(this,"freqData",null);Ve(this,"stepTimer",null);Ve(this,"noiseBuffer",null);Ve(this,"cb");Ve(this,"stepIndex",0);this.cb=e}init(){if(this.ctx)return;const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.analyser=this.ctx.createAnalyser(),this.analyser.fftSize=128,this.analyser.smoothingTimeConstant=.78,this.freqData=new Uint8Array(new ArrayBuffer(this.analyser.frequencyBinCount));const a=this.ctx.createDynamicsCompressor();a.threshold.value=-14,a.ratio.value=4,this.masterGain.connect(a),a.connect(this.analyser),this.analyser.connect(this.ctx.destination);const s=Math.floor(this.ctx.sampleRate*.25);this.noiseBuffer=this.ctx.createBuffer(1,s,this.ctx.sampleRate);const n=this.noiseBuffer.getChannelData(0);for(let i=0;i<s;i++)n[i]=Math.random()*2-1;this.applyVolume()}applyVolume(){if(!this.masterGain||!this.ctx)return;const e=this.cb.isMuted()||!this.cb.isAudioLaneEnabled()?0:this.cb.getVolume()*.42;this.masterGain.gain.setTargetAtTime(e,this.ctx.currentTime,.03)}start(e){if(this.init(),!this.ctx)return;this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.stop(),this.applyVolume();const a=60/e.bpm/4*1e3;this.syncTime(this.cb.getCurrentTime(),e.bpm),this.triggerStep(e),this.stepTimer=setInterval(()=>{if(this.cb.isPlaying()){if(this.cb.getTrimRange){const s=this.cb.getTrimRange(),n=this.cb.getCurrentTime();if(n<s.start-.05||n>s.end+.05)return}this.triggerStep(this.cb.getActiveTrack())}},a)}syncTime(e,a){this.stepIndex=Math.max(0,Math.floor(e*(a/60)*4))%64}stop(){this.stepTimer!==null&&(clearInterval(this.stepTimer),this.stepTimer=null)}destroy(){this.stop(),this.ctx&&(this.ctx.close().catch(()=>{}),this.ctx=null,this.masterGain=null,this.analyser=null,this.freqData=null)}triggerStep(e){if(!this.ctx||!this.masterGain)return;const a=Ss[e.genre]??Da,s=this.ctx.currentTime,n=this.stepIndex%16,i=Math.floor(this.stepIndex/16)%4,o=60/e.bpm/4,d=a.pattern,u=d==="pop"?[0,4,8,12]:d==="rap"?[0,7,10]:d==="rock"?[0,3,6,8,11]:d==="chanson"?[0,8]:[0,4,8,12],p=d==="rap"?[8]:[4,12],h=d==="rap"?[0,2,4,6,8,9,10,12,14,15]:d==="chanson"?[2,6,10,14]:[0,2,4,6,8,10,12,14];u.includes(n)&&this.playKick(s,d==="rap"?135:155,d==="rap"?.34:.22),p.includes(n)&&this.playSnare(s,d==="rock"?.22:.14),h.includes(n)&&this.playHat(s,n%4===2?.08:.045);const y=a.bass[i%a.bass.length]??110;if((d==="synthwave"&&n%2===0||d==="rock"&&n%2===0||d==="pop"&&[0,3,6,8,11,14].includes(n)||d==="rap"&&[0,7,10].includes(n)||d==="chanson"&&[0,6,8,14].includes(n))&&this.playBass(s,y,o*(d==="rap"?3.2:1.7),d),n===0||d==="chanson"&&(n===4||n===12)){const E=i%4,S=a.scale[E%a.scale.length]??220,G=a.scale[(E+2)%a.scale.length]??261.63,U=a.scale[(E+4)%a.scale.length]??329.63;this.playChord(s,[S,G,U],o*(d==="chanson"?3.5:14),d)}if([0,2,4,7,8,10,12,14].includes(n)){const E=(e.seed+i*3+n)%a.scale.length;let S=a.scale[E]??220;e.voice==="Женский"?S*=1.5:e.voice==="Мужской"?S*=.75:e.voice==="Дуэт"&&(S*=n%4===0?1.5:1),(e.seed+n+i)%5!==0&&this.playLead(s,S,o*1.9,e.voice)}this.stepIndex=(this.stepIndex+1)%64}playKick(e,a,s){if(!this.ctx||!this.masterGain)return;const n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(a,e),n.frequency.exponentialRampToValueAtTime(38,e+s),i.gain.setValueAtTime(.62,e),i.gain.exponentialRampToValueAtTime(.001,e+s),n.connect(i),i.connect(this.masterGain),n.start(e),n.stop(e+s+.02)}playSnare(e,a){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.value=1850;const i=this.ctx.createGain();i.gain.setValueAtTime(.24,e),i.gain.exponentialRampToValueAtTime(.001,e+a),s.connect(n),n.connect(i),i.connect(this.masterGain),s.start(e),s.stop(e+a+.02)}playHat(e,a){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="highpass",n.frequency.value=6800;const i=this.ctx.createGain();i.gain.setValueAtTime(.11,e),i.gain.exponentialRampToValueAtTime(.001,e+a),s.connect(n),n.connect(i),i.connect(this.masterGain),s.start(e),s.stop(e+a+.01)}playBass(e,a,s,n){if(!this.ctx||!this.masterGain)return;const i=this.ctx.createOscillator(),o=this.ctx.createBiquadFilter(),d=this.ctx.createGain();i.type=n==="synthwave"||n==="rock"?"sawtooth":"triangle",i.frequency.setValueAtTime(a,e),o.type="lowpass",o.frequency.setValueAtTime(n==="rap"?260:540,e),d.gain.setValueAtTime(.32,e),d.gain.exponentialRampToValueAtTime(.001,e+s),i.connect(o),o.connect(d),d.connect(this.masterGain),i.start(e),i.stop(e+s+.02)}playChord(e,a,s,n){if(!(!this.ctx||!this.masterGain))for(const i of a){const o=this.ctx.createOscillator(),d=this.ctx.createBiquadFilter(),u=this.ctx.createGain();o.type=n==="rock"?"sawtooth":"triangle",o.frequency.setValueAtTime(i,e),d.type="lowpass",d.frequency.value=n==="synthwave"?1400:1050,u.gain.setValueAtTime(.001,e),u.gain.linearRampToValueAtTime(.075,e+.05),u.gain.exponentialRampToValueAtTime(.001,e+s),o.connect(d),d.connect(u),u.connect(this.masterGain),o.start(e),o.stop(e+s+.04)}}playLead(e,a,s,n){if(!this.ctx||!this.masterGain)return;const i=this.ctx.createOscillator(),o=this.ctx.createBiquadFilter(),d=this.ctx.createGain();i.type=n==="Мужской"?"triangle":"sine",i.frequency.setValueAtTime(a,e),o.type="bandpass",o.frequency.value=n==="Женский"?1600:950,o.Q.value=1.2,d.gain.setValueAtTime(.001,e),d.gain.linearRampToValueAtTime(.14,e+.03),d.gain.exponentialRampToValueAtTime(.001,e+s),i.connect(o),o.connect(d),d.connect(this.masterGain),i.start(e),i.stop(e+s+.03)}getEnergy(){if(!this.analyser||!this.freqData||!this.cb.isPlaying())return 0;this.analyser.getByteFrequencyData(this.freqData);let e=0;for(let a=0;a<24;a++)e+=this.freqData[a]??0;return e/6120}getSpectrum(){return!this.analyser||!this.freqData||!this.cb.isPlaying()?null:(this.analyser.getByteFrequencyData(this.freqData),this.freqData)}}function tr(t,e,a,s){const n=ws(e,a,s),i=Oa(a),o=n.rawWords>0&&n.rawWords<s.minWords?` (мин. ${s.minWords})`:"",d=n.pricingMode==="fixed"?`
      <div class="calc-metrics">
        <div class="calc-metric">
          <span class="calc-metric-label">Режим расчёта</span>
          <span class="calc-metric-val">Фикс. цена</span>
        </div>
        <div class="calc-metric">
          <span class="calc-metric-label">Тариф режима</span>
          <span class="calc-metric-val">${m(Le(n.coef))}</span>
        </div>
      </div>
    `:`
      <div class="calc-metrics">
        <div class="calc-metric">
          <span class="calc-metric-label">Слов (X)</span>
          <span class="calc-metric-val">${n.effectiveWords}${m(o)}</span>
        </div>
        <div class="calc-metric">
          <span class="calc-metric-label">Коэффициент (Кг)</span>
          <span class="calc-metric-val">× ${n.coef}</span>
        </div>
      </div>
    `;t.innerHTML=`
    <div class="calc-box" aria-live="polite">
      <div class="calc-head">
        <span class="calc-title">Калькулятор · ${m(i)}</span>
        <span class="calc-formula-badge">${m(n.formulaText)}</span>
      </div>

      ${d}

      <div class="calc-total-row">
        <span>Примерная стоимость:</span>
        <strong class="calc-total-val">${m(Le(n.totalRub))}</strong>
      </div>
    </div>
  `}function nt(t,e,a){return t<e?e:t>a?a:t}function hn(t){const e=1-nt(t,0,1);return 1-e*e*e}function fn(t,e,a){const s=nt(a,0,1);return[Math.round(t[0]+(e[0]-t[0])*s),Math.round(t[1]+(e[1]-t[1])*s),Math.round(t[2]+(e[2]-t[2])*s)]}function ar(t){const e=document.createElement("canvas");e.className="studio-empty-wave-canvas",e.setAttribute("aria-hidden","true"),t.prepend(e);const a=e.getContext("2d");if(!a)return()=>e.remove();let s=1,n=1,i=1,o=Pt()==="dark",d=!1,u=!0,p=0;const h=typeof window<"u"&&typeof window.matchMedia=="function"?window.matchMedia("(prefers-reduced-motion: reduce)"):null;let y=(h==null?void 0:h.matches)??!1;const b=performance.now();let E=b,S=0,G=.5,U=.5,ne=.5,M=.5,A=0,B=0,R=.5,V=99;const v=()=>{const K=t.getBoundingClientRect();s=Math.max(1,Math.round(K.width)),n=Math.max(1,Math.round(K.height)),i=Math.min(window.devicePixelRatio||1,2),e.width=Math.max(1,Math.round(s*i)),e.height=Math.max(1,Math.round(n*i))},L=K=>{const f=Math.min(.05,Math.max(0,(K-E)/1e3));if(E=K,y)B=0,V=99;else{S+=f*1.45;const oe=1-Math.exp(-f*11);ne+=(G-ne)*oe,M+=(U-M)*oe,B+=(A-B)*(1-Math.exp(-f*7)),V+=f}const le=y?1:nt((K-b)/1200,0,1),Be=hn(le);a.setTransform(i,0,0,i,0,0),a.clearRect(0,0,s,n),a.save(),a.globalAlpha=Be;const he=a.createRadialGradient(s*.24,n*.56,0,s*.24,n*.56,Math.max(s,n)*.55);he.addColorStop(0,o?"rgba(255, 230, 0, 0.15)":"rgba(255, 230, 0, 0.14)"),he.addColorStop(1,"rgba(255, 230, 0, 0)"),a.fillStyle=he,a.fillRect(0,0,s,n);const De=a.createRadialGradient(s*.76,n*.44,0,s*.76,n*.44,Math.max(s,n)*.55);if(De.addColorStop(0,o?"rgba(34, 211, 238, 0.13)":"rgba(255, 51, 0, 0.10)"),De.addColorStop(1,o?"rgba(34, 211, 238, 0)":"rgba(255, 51, 0, 0)"),a.fillStyle=De,a.fillRect(0,0,s,n),B>.01){const oe=ne*s,be=M*n,_e=a.createRadialGradient(oe,be,0,oe,be,Math.max(s,n)*.34);_e.addColorStop(0,o?`rgba(255, 51, 0, ${(.18*B).toFixed(3)})`:`rgba(255, 230, 0, ${(.16*B).toFixed(3)})`),_e.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=_e,a.fillRect(0,0,s,n)}const ce=44;a.strokeStyle=o?"rgba(255, 255, 255, 0.05)":"rgba(15, 23, 42, 0.05)",a.lineWidth=1,a.beginPath();for(let oe=s%ce*.5;oe<s;oe+=ce)a.moveTo(oe,0),a.lineTo(oe,n);for(let oe=n%ce*.5;oe<n;oe+=ce)a.moveTo(0,oe),a.lineTo(s,oe);a.stroke();const rt=nt(Math.floor(s/11),40,96),Qe=s/rt,ot=Math.max(2,Math.min(4.2,Qe*.42)),lt=n*.5,ut=Math.min(n*.34,150),Bt=o?[255,230,0]:[234,179,8],Ie=o?[255,51,0]:[255,51,0],pt=o?[34,211,238]:[8,145,178];a.strokeStyle=o?"rgba(255, 255, 255, 0.12)":"rgba(15, 23, 42, 0.1)",a.beginPath(),a.moveTo(0,lt),a.lineTo(s,lt),a.stroke();for(let oe=0;oe<rt;oe++){const be=(oe+.5)/rt,_e=Math.abs(be-.5)*2,ct=y?1:hn(nt((le-_e*.55)/.45,0,1));if(ct<=.005)continue;const Tt=Math.sin(be*15+S*1.15),$t=Math.cos(be*27-S*.85)*.55,Mt=Math.sin(be*43+S*1.9)*.28,mt=.36+.64*Math.pow(Math.sin(be*Math.PI),.75);let He=(.18+Math.abs(Tt+$t+Mt)*.38)*mt,ie=0;if(B>.01){const Q=be-ne,Me=1-nt(Math.abs(M-.5)*1.2,0,.65);ie=Math.exp(-(Q*Q)/.0085)*B*Me,He+=ie*.78}let ye=0;if(V<1.3){const Q=V*.85,Me=Math.abs(Math.abs(be-R)-Q);Me<.12&&(ye=Math.cos(Me/.12*Math.PI*.5)*Math.max(0,1-V/1.3),He+=ye*.55)}const Se=Math.max(2,Math.min(ut,He*ut)*ct),fe=be<.5?fn(Bt,Ie,be*2):fn(Ie,pt,(be-.5)*2),je=nt((o?.24:.22)+ie*.42+ye*.35+(1-_e)*.08,.1,.85);a.fillStyle=`rgba(${fe[0]}, ${fe[1]}, ${fe[2]}, ${je.toFixed(3)})`;const We=be*s-ot*.5,Ge=lt-Se,$e=ot*.5;a.beginPath(),typeof a.roundRect=="function"?a.roundRect(We,Ge,ot,Se*2,$e):a.rect(We,Ge,ot,Se*2),a.fill()}a.restore()},z=K=>{d||(u&&document.visibilityState==="visible"&&L(K),y||(p=requestAnimationFrame(z)))},O=K=>{const f=t.getBoundingClientRect();f.width<=0||f.height<=0||(G=nt((K.clientX-f.left)/f.width,0,1),U=nt((K.clientY-f.top)/f.height,0,1),A=1)},w=()=>{A=0},T=K=>{const f=t.getBoundingClientRect();f.width<=0||(R=nt((K.clientX-f.left)/f.width,0,1),V=0)},J=()=>{o=Pt()==="dark",y&&L(performance.now())},I=()=>{y=(h==null?void 0:h.matches)??!1,cancelAnimationFrame(p),y?L(performance.now()):(E=performance.now(),p=requestAnimationFrame(z))},q=()=>{document.visibilityState==="visible"&&!y&&(E=performance.now())},j=new ResizeObserver(()=>{v(),y&&L(performance.now())});j.observe(t);const pe=new IntersectionObserver(K=>{u=K.some(f=>f.isIntersecting)});return pe.observe(t),t.addEventListener("pointermove",O,{passive:!0}),t.addEventListener("pointerleave",w,{passive:!0}),t.addEventListener("pointerdown",T,{passive:!0}),window.addEventListener(pa,J),document.addEventListener("visibilitychange",q),h==null||h.addEventListener("change",I),v(),y?L(performance.now()):p=requestAnimationFrame(z),()=>{d=!0,cancelAnimationFrame(p),j.disconnect(),pe.disconnect(),t.removeEventListener("pointermove",O),t.removeEventListener("pointerleave",w),t.removeEventListener("pointerdown",T),window.removeEventListener(pa,J),document.removeEventListener("visibilitychange",q),h==null||h.removeEventListener("change",I),e.remove()}}const En="zvukkadr_timeline_edits_v1";function ls(){try{const t=localStorage.getItem(En);if(!t)return{};const e=JSON.parse(t);return!e||typeof e!="object"?{}:e}catch{return{}}}function gn(t){try{localStorage.setItem(En,JSON.stringify(t))}catch{}}const la={id:"empty",title:"Новый проект",genre:"Поп",mood:"Драйв",voice:"Женский",bpm:120,key:"Am",duration:120,cover:"/kwork-demos/zvukkadr-v2/img/cover1.jpg",hasVideo:!1,format:"16:9",fav:!1,seed:1,scenes:[{label:"Сцена 1",weight:100}],lyrics:[],waveform:Cn(1,108)},sr=[],nr={birthday:{prompt:"Тёплый и энергичный хит-поздравление на день рождения подруги Анны: искренние пожелания, звонкий припев для танцев, праздничный видеоряд с золотым конфетти и огнями.",genre:"Поп",mood:"Праздник",voice:"Женский",format:"16:9"},cyber:{prompt:"Ночная поездка по проспекту в стиле ретро-синтвейв 80-х: пульсирующий аналоговый бас, дуэтный вокал с эхом, неоновые отражения дождя на лобовом стекле.",genre:"Синтвейв",mood:"Ночной",voice:"Дуэт",format:"16:9"}},Na={Поп:`Зажигаем огни на закате дня,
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
Где мечты и мелодии вечными стали.`};function cs(t,e){var E;const a=t.params.genre??"Поп",s=t.params.mood??"Драйв",n=t.params.voice??"Женский",i=t.params.format??"16:9",o=Ss[a]??Da,u=(((E=t.resultText)==null?void 0:E.trim())||t.prompt.trim()).split(/\n+/).map(S=>S.trim()).filter(S=>S.length>0),p=u.length>0?u.slice(0,8):[(Na[a]??Na.Поп??"").split(`
`)[0]??t.title],h=140+e*11%34,y=Math.max(8,Math.floor(h/Math.max(1,p.length))),b=100+e*17;return{id:`order-${t.id}`,title:t.title||"Новый проект",genre:a,mood:s,voice:n,bpm:o.bpm,key:o.key,duration:h,cover:o.cover,hasVideo:t.mode==="clip",format:i,fav:!0,seed:b,scenes:[{label:`Интро · ${s}`,weight:22},{label:`Куплет · ${a}`,weight:28},{label:`Припев · ${i}`,weight:32},{label:"Финал · Мастер",weight:18}],lyrics:p.map((S,G)=>({time:G*y,text:S})),waveform:Cn(b,108)}}function ir(t,e){var Zs,Vs;const a=new Map,s=r=>r.map(l=>({...l})),n=r=>r.map(l=>({...l})),i=r=>{a.has(r.id)||a.set(r.id,{scenes:s(r.scenes),lyrics:n(r.lyrics)});const l=ls()[r.id];if(l&&(Array.isArray(l.scenes)&&l.scenes.length>0&&(r.scenes=l.scenes.filter(c=>c&&typeof c.label=="string"&&typeof c.weight=="number").map(c=>({label:c.label,weight:Math.max(1,c.weight)}))),Array.isArray(l.lyrics)&&l.lyrics.length>0&&(r.lyrics=l.lyrics.filter(c=>c&&typeof c.text=="string"&&typeof c.time=="number").map(c=>({time:Math.max(0,c.time),text:c.text}))),typeof l.trimStart=="number"&&typeof l.trimEnd=="number")){const c=Math.max(0,Math.min(r.duration-2,l.trimStart)),g=Math.max(c+2,Math.min(r.duration,l.trimEnd));r.trimStart=c,r.trimEnd=g}},o=sr.map(r=>{const l={...r,scenes:s(r.scenes),lyrics:n(r.lyrics)};return i(l),l});let d=((Zs=o[0])==null?void 0:Zs.id)??"",u="all",p="",h="cover",y=!1,b=0,E=!0,S=.78,G=!1,U=!0,ne=!0,M=!0,A=!1,B=null,R=!1,V=!1,v=null,L=0,z="song";const O={genre:"Поп",mood:"Драйв",voice:"Женский",format:"16:9"},w=()=>o.find(r=>r.id===d)??o[0]??la,T=r=>{const l=Math.max(0,Math.min(r.duration-2,r.trimStart??0)),c=Math.max(l+2,Math.min(r.duration,r.trimEnd??r.duration));return{start:l,end:c}},J=r=>{const l=r.scenes.reduce((g,_)=>g+Math.max(1,_.weight),0)||1;let c=0;return r.scenes.map((g,_)=>{const H=Math.max(1,g.weight),X=H/l,re=c,ee=_===r.scenes.length-1?r.duration:c+X*r.duration;return c=ee,{start:re,end:ee,weight:H}})},I=()=>{const r=w(),l=T(r),c=ls();c[r.id]={scenes:s(r.scenes),lyrics:n(r.lyrics),trimStart:l.start,trimEnd:l.end},gn(c)},q=()=>{if(o.length===0)return{prev:la,next:la};const r=Math.max(0,o.findIndex(_=>_.id===d)),l=o.length,c=o[(r-1+l)%l]??o[0]??la,g=o[(r+1)%l]??o[0]??la;return{prev:c,next:g}},j=new er({getActiveTrack:w,isPlaying:()=>y,getCurrentTime:()=>b,getVolume:()=>S,isMuted:()=>G,isAudioLaneEnabled:()=>ne,getTrimRange:()=>T(w())}),pe=Ae(N.publicConfig.operatorTelegramUrl),K=Ae(N.publicConfig.operatorMaxUrl);t.innerHTML=`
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
          <span>Движок: <strong>${m(N.publicConfig.brandName)}</strong></span>
          <span>48 кГц / WAV</span>
        </div>
      </aside>

      <!-- ZONE 2: CENTER STAGE + WAVEFORM + TIMELINE -->
      <section id="studioCenterPanel" class="panel center-panel ${o.length===0?"is-empty":""}" aria-label="Сцена и монтажная лента">
        <div id="studioEmptyStage" class="studio-empty-stage">
          <div class="studio-empty-badge">СТУДИЯ ${m(N.publicConfig.brandName)}</div>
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
            ${pe?`<a id="studioOperatorLink" href="${m(pe)}" target="_blank" rel="noopener noreferrer" class="operator-help-link">Telegram</a>`:""}
            ${K?`<a id="studioOperatorMaxLink" href="${m(K)}" target="_blank" rel="noopener noreferrer" class="operator-help-link operator-help-link-secondary">MAX</a>`:""}
            ${!pe&&!K?'<span class="operator-help-link">Оператор</span>':""}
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
  `;const f=r=>t.querySelector(r),le=f("#workspace"),Be=f("#studioCenterPanel"),he=f("#studioEmptyStage"),De=he?ar(he):null,ce=f("#trackList"),rt=f("#trackCountBadge"),Qe=f("#activeTrackTitle"),ot=f("#metaGenre"),lt=f("#metaBpm"),ut=f("#metaKey"),Bt=f("#metaVoice"),Ie=f("#viewCover"),pt=f("#viewVideo"),oe=f("#viewLyrics"),be=f("#heroDisc"),_e=f("#heroCoverImg"),ct=f("#heroPlayOverlay"),Tt=f("#heroPlayIcon"),$t=f("#prevCoverBtn"),Mt=f("#prevCoverImg"),mt=f("#prevCoverLabel"),He=f("#nextCoverBtn"),ie=f("#nextCoverImg"),ye=f("#nextCoverLabel"),Se=f("#captionCurrent"),fe=f("#captionNext"),Re=f("#haloCanvas"),je=f("#videoStageCanvas"),We=f("#videoSceneBadge"),Ge=f("#videoTimecodeBadge"),$e=f("#lyricsStageBox"),Q=f("#waveformWrap"),Me=f("#waveformCanvas"),Ze=f("#waveTooltip"),ga=f("#timeCurrent"),Jt=f("#timeDuration"),Lt=f("#playPauseBtn"),Qt=f("#playPauseIcon"),ea=f("#prevTrackBtn"),ht=f("#nextTrackBtn"),ta=f("#seekBackBtn"),Za=f("#seekFwdBtn"),va=f("#loopBtn"),Ct=f("#muteBtn"),ba=f("#volumeSlider"),Ms=f("#timelineTicks"),Oe=f("#timelineGrid"),Va=f("#timelineTrimZone"),Ls=f("#timelinePlayhead"),za=f("#tlSplitBtn"),Ha=f("#tlTrimInBtn"),Wa=f("#tlTrimOutBtn"),aa=f("#tlMoveLeftBtn"),sa=f("#tlMoveRightBtn"),na=f("#tlDeleteClipBtn"),Ga=f("#tlResetBtn"),Cs=f("#tlTrimBadge"),It=f("#timelineClipEditor"),Ka=f("#tlClipEditorLabel"),ft=f("#tlClipEditInput"),Xa=f("#tlClipApplyBtn"),Ya=f("#tlClipCloseBtn"),et=f("#videoLane"),Ft=f("#audioLane"),Nt=f("#lyricsLane"),ya=f("#toggleVideoLane"),xa=f("#toggleAudioLane"),wa=f("#toggleLyricsLane"),xe=f("#promptInput"),Ja=f("#autoLyricsBtn"),Et=f("#generateBtn"),jt=f("#genProgress"),ka=f("#genStageLabel"),_a=f("#genPercent"),Ut=f("#genBarFill"),At=f("#studioActiveOrderCard"),Es=f("#calculatorBoxMount"),As=new Map,Qa=r=>{const l=As.get(r);if(l)return l;const c=new Image;return c.src=r,As.set(r,c),c};["/kwork-demos/zvukkadr-v2/img/cover1.jpg","/kwork-demos/zvukkadr-v2/img/cover2.jpg","/kwork-demos/zvukkadr-v2/img/cover3.jpg"].forEach(Qa);const Dt=()=>{Es&&tr(Es,(xe==null?void 0:xe.value)??"",z,N.publicConfig.calculator)},qn=()=>{const r=p.trim().toLowerCase();return o.filter(l=>u==="video"&&!l.hasVideo||u==="fav"&&!l.fav?!1:r?`${l.title} ${l.genre} ${l.mood} ${l.voice} ${l.lyrics.map(g=>g.text).join(" ")}`.toLowerCase().includes(r):!0)},Bn=()=>{Be==null||Be.classList.toggle("is-empty",o.length===0)},Ke=()=>{var l;if(Bn(),!ce||!rt)return;const r=qn();if(rt.textContent=String(r.length),o.length===0){N.authReady?N.user?ce.innerHTML='<div class="library-empty">У вас пока нет созданных проектов. Опишите идею справа и нажмите «Создать».</div>':(ce.innerHTML=`
          <div class="library-empty">
            <p style="margin: 0 0 12px;">Войдите в аккаунт, чтобы видеть ваши заказы и создавать проекты.</p>
            <button id="libLoginBtn" type="button" class="btn btn-gold">Войти</button>
          </div>
        `,(l=ce.querySelector("#libLoginBtn"))==null||l.addEventListener("click",()=>{e.onOpenAuth("login")})):ce.innerHTML='<div class="library-empty">Загрузка библиотеки...</div>';return}if(r.length===0){ce.innerHTML='<div class="library-empty">По выбранному фильтру треки не найдены</div>';return}ce.innerHTML=r.map(c=>{const g=c.id===d,_=g&&y?'<span class="eq-bars" aria-hidden="true"><span></span><span></span><span></span></span>':'<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="7 5 19 12 7 19 7 5" /></svg>';return`
          <div class="track-item ${g?"is-active":""}" data-track-id="${m(c.id)}" role="listitem" tabindex="0">
            <div class="track-thumb-wrap">
              <img class="track-thumb" src="${m(c.cover)}" alt="${m(c.title)}" />
              <span class="track-play-overlay">${_}</span>
            </div>
            <div class="track-info">
              <span class="track-name">${m(c.title)}</span>
              <span class="track-sub">${m(c.genre)} · ${c.bpm} BPM${c.hasVideo?" · Клип":""}</span>
            </div>
            <div class="track-right">
              <span class="track-dur">${at(c.duration)}</span>
              <button type="button" class="fav-btn ${c.fav?"is-fav":""}" data-fav-id="${m(c.id)}" aria-label="Добавить в избранное" title="Избранное">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="${c.fav?"currentColor":"none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </button>
            </div>
          </div>
        `}).join("")},es=(r,l)=>{let c=0;for(let g=0;g<r.lyrics.length;g++){const _=r.lyrics[g];_&&l>=_.time&&(c=g)}return c},Sa=()=>{if(!$e)return;const r=w(),l=es(r,b);$e.innerHTML=r.lyrics.map((c,g)=>`
          <button type="button" class="lyric-row ${g===l?"is-active":""}" data-lyric-time="${c.time}">
            <span class="lyric-time">${at(c.time)}</span>
            <span class="lyric-text">${m(c.text)}</span>
          </button>
        `).join("")},In=()=>{if(!It||!Ka||!ft)return;const r=w();if(!v){It.hidden=!0;return}if(v.lane==="video"){const l=r.scenes[v.index];if(!l){v=null,It.hidden=!0;return}It.hidden=!1,Ka.textContent=`Сцена #${v.index+1}`,ft.value=l.label}else{const l=r.lyrics[v.index];if(!l){v=null,It.hidden=!0;return}It.hidden=!1,Ka.textContent=`Титр #${v.index+1}`,ft.value=l.text}},tt=()=>{const r=w(),l=T(r);if(Cs&&(Cs.textContent=`${at(l.start)} — ${at(l.end)}`),Ms){const c=[0,.25,.5,.75,1];Ms.innerHTML=c.map(g=>`<span>${at(r.duration*g)}</span>`).join("")}if(et&&(et.innerHTML=r.scenes.map((c,g)=>`
            <div class="tl-clip tl-clip-video ${(v==null?void 0:v.lane)==="video"&&v.index===g?"is-selected":""}" data-lane="video" data-clip-index="${g}" style="flex: ${c.weight} 1 0;">
              <img src="${m(r.cover)}" alt="" />
              <span>${m(c.label)}</span>
            </div>
          `).join(""),et.classList.toggle("is-dimmed",!U)),Ft){const c=[{label:`Вокальная дорожка (${r.voice})`,weight:46},{label:`Аранжировка и бас · ${r.bpm} BPM`,weight:34},{label:"Мастеринг -14 LUFS",weight:20}];Ft.innerHTML=c.map(g=>`
            <div class="tl-clip tl-clip-audio" style="flex: ${g.weight} 1 0;">
              <span>${m(g.label)}</span>
            </div>
          `).join(""),Ft.classList.toggle("is-dimmed",!ne)}if(Nt){const c=r.lyrics.slice(0,6);Nt.innerHTML=c.map((g,_)=>`
            <div class="tl-clip tl-clip-lyrics ${(v==null?void 0:v.lane)==="lyrics"&&v.index===_?"is-selected":""}" data-lane="lyrics" data-clip-index="${_}" style="flex: 1 1 0;">
              <span>${m(g.text)}</span>
            </div>
          `).join(""),Nt.classList.toggle("is-dimmed",!M)}if(aa&&sa){const c=(v==null?void 0:v.lane)==="video";aa.disabled=!c||((v==null?void 0:v.index)??0)<=0,sa.disabled=!c||((v==null?void 0:v.index)??0)>=r.scenes.length-1}if(na){const c=(v==null?void 0:v.lane)==="video"?r.scenes.length>1:(v==null?void 0:v.lane)==="lyrics"?r.lyrics.length>1:!1;na.disabled=!c}In()},ts=()=>{const r='<polygon points="7 5 19 12 7 19 7 5" />',l='<rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" />';Qt&&(Qt.innerHTML=y?l:r),Tt&&(Tt.innerHTML=y?l:r),be==null||be.classList.toggle("is-playing",y)},Fe=()=>{const r=w(),l=r.duration>0?Math.min(1,Math.max(0,b/r.duration)):0;ga&&(ga.textContent=at(b)),Q==null||Q.setAttribute("aria-valuenow",String(Math.round(l*100)));const c=es(r,b),g=r.lyrics[c],_=r.lyrics[c+1];if(Se&&(Se.textContent=M?g?g.text:r.title:"Титры скрыты на дорожке ТИТРЫ"),fe&&(fe.textContent=M&&_?_.text:`${r.genre} · ${r.bpm} BPM · ${r.voice}`),$e==null||$e.querySelectorAll(".lyric-row").forEach((ee,ke)=>{ee.classList.toggle("is-active",ke===c)}),et&&Oe&&Ls){const ee=et.getBoundingClientRect(),ke=Oe.getBoundingClientRect();if(ee.width>0&&ke.width>0){const ve=ee.left-ke.left,Ce=ve+l*ee.width;if(Ls.style.left=`${Ce}px`,Va){const Pe=T(r),qe=r.duration>0?Pe.start/r.duration:0,de=r.duration>0?Pe.end/r.duration:1,ge=ve+qe*ee.width,te=Math.max(8,(de-qe)*ee.width);Va.style.left=`${ge}px`,Va.style.width=`${te}px`}}}let X=J(r).findIndex(ee=>b>=ee.start&&b<=ee.end);X<0&&(X=Math.min(Math.max(0,r.scenes.length-1),Math.floor(l*r.scenes.length)));const re=r.scenes[X];We&&(We.textContent=`СЦЕНА 0${X+1} · ${re?re.label.toUpperCase():"КЛИП"}`),Ge&&(Ge.textContent=`${li(b)} · 24 FPS`)},Zt=()=>{if(!Me)return;const r=Me.getContext("2d");if(!r)return;const l=window.devicePixelRatio||1,c=Me.width/l,g=Me.height/l;if(c<=0||g<=0)return;r.save(),r.scale(l,l),r.clearRect(0,0,c,g);const _=w(),H=_.waveform,X=H.length,re=_.duration>0?b/_.duration:0,ee=j.getEnergy(),ke=10,ve=c-ke*2,Ce=ve/X,Pe=Math.max(2,Ce*.62),qe=g*.5,de=g*.42;r.fillStyle="rgba(255, 255, 255, 0.05)",r.fillRect(ke,qe-.5,ve,1);for(let te=0;te<X;te++){const Ne=te/X,Ye=ke+te*Ce,vt=y&&Math.abs(Ne-re)<.045?1+ee*.35:1,zt=H[te]??.3,zs=Math.min(de,zt*de*vt),Zn=Ne<=re,Vn=B!==null&&Ne<=B;Zn?r.fillStyle="#F5C518":Vn?r.fillStyle="rgba(245, 197, 24, 0.42)":r.fillStyle="#323747";const Hs=qe-zs,Ws=Math.max(3,zs*2);r.beginPath(),typeof r.roundRect=="function"?r.roundRect(Ye,Hs,Pe,Ws,2):r.rect(Ye,Hs,Pe,Ws),r.fill()}const ge=ke+re*ve;r.fillStyle="#FFF7D6",r.fillRect(ge-1,4,2,g-8),r.beginPath(),r.arc(ge,qe,5,0,Math.PI*2),r.fillStyle="#F5C518",r.fill(),r.lineWidth=2,r.strokeStyle="#0D0E12",r.stroke(),r.restore()},ia=()=>{if(!Q||!Me)return;const r=Q.getBoundingClientRect();if(r.width<=0||r.height<=0)return;const l=window.devicePixelRatio||1;Me.width=Math.round(r.width*l),Me.height=Math.round(r.height*l),Zt()},Fn=r=>{if(!Re)return;const l=Re.getContext("2d");if(!l)return;const c=Re.width,g=Re.height,_=c/2,H=g/2;l.clearRect(0,0,c,g);const X=48,re=104,ee=j.getSpectrum(),ke=r*.002;for(let ve=0;ve<X;ve++){const Ce=ve/X*Math.PI*2-Math.PI/2;let Pe=.08+Math.sin(ke+ve*.45)*.04;ee&&y&&(Pe=.1+(ee[ve%32]??0)/255*.78);const qe=6+Pe*20,de=_+Math.cos(Ce)*re,ge=H+Math.sin(Ce)*re,te=_+Math.cos(Ce)*(re+qe),Ne=H+Math.sin(Ce)*(re+qe);l.strokeStyle=y?`rgba(245, 197, 24, ${.28+Pe*.68})`:"rgba(245, 197, 24, 0.18)",l.lineWidth=2.4,l.lineCap="round",l.beginPath(),l.moveTo(de,ge),l.lineTo(te,Ne),l.stroke()}},Rs=r=>{var qe;if(!je)return;const l=je.getContext("2d");if(!l)return;const c=je.width,g=je.height,_=w(),H=Qa(_.cover),X=j.getEnergy(),re=j.getSpectrum(),ee=r*.001;if(l.clearRect(0,0,c,g),l.fillStyle="#08090C",l.fillRect(0,0,c,g),H.complete&&H.naturalWidth>0){const de=U?1.08+Math.sin(ee*.45)*.05+X*.06:1.02,ge=U?Math.cos(ee*.35)*24:0,te=U?Math.sin(ee*.28)*16:0,Ne=H.naturalWidth/H.naturalHeight,Ye=c/g;let vt=c*de,zt=g*de;Ne>Ye?vt=zt*Ne:zt=vt/Ne,l.save(),l.drawImage(H,(c-vt)/2+ge,(g-zt)/2+te,vt,zt),l.restore()}const ke=l.createRadialGradient(c*.5,g*.45,c*.15,c*.5,g*.5,c*.68);if(ke.addColorStop(0,"rgba(13, 14, 18, 0.14)"),ke.addColorStop(1,"rgba(13, 14, 18, 0.82)"),l.fillStyle=ke,l.fillRect(0,0,c,g),U){const de=Ss[_.genre]??Da,ge=l.createRadialGradient(c*(.3+Math.sin(ee*.6)*.22),g*.35,10,c*.5,g*.5,c*.52);ge.addColorStop(0,`rgba(245, 197, 24, ${.14+X*.32})`),ge.addColorStop(1,"rgba(245, 197, 24, 0)"),l.fillStyle=ge,l.fillRect(0,0,c,g);for(let te=0;te<16;te++){const Ne=(te*89+ee*(16+te%5*6))%(c+40)-20,Ye=g-(te*53+ee*(22+te%4*8))%(g+40),vt=2+te%4*1.4+X*3;l.beginPath(),l.arc(Ne,Ye,vt,0,Math.PI*2),l.fillStyle=te%3===0?de.accent:"rgba(245, 197, 24, 0.42)",l.globalAlpha=.28+te%3*.12,l.fill()}l.globalAlpha=1}const ve=42,Pe=(c-80)/ve;for(let de=0;de<ve;de++){let ge=.14+Math.abs(Math.sin(ee*2.5+de*.35))*.12;re&&y&&(ge=.12+(re[de%32]??0)/255*.85);const te=6+ge*44;l.fillStyle="rgba(245, 197, 24, 0.72)",l.fillRect(40+de*Pe,g-22-te,Math.max(4,Pe*.58),te)}if(M){const de=es(_,b),ge=((qe=_.lyrics[de])==null?void 0:qe.text)??_.title;l.save(),l.font='700 28px "Space Grotesk", "Inter", sans-serif',l.textAlign="center",l.textBaseline="middle";const te=Math.min(c-80,l.measureText(ge).width+44),Ne=(c-te)/2,Ye=g-134;l.fillStyle="rgba(13, 14, 18, 0.76)",l.beginPath(),typeof l.roundRect=="function"?l.roundRect(Ne,Ye,te,54,12):l.rect(Ne,Ye,te,54),l.fill(),l.strokeStyle="rgba(245, 197, 24, 0.45)",l.lineWidth=1.5,l.stroke(),l.fillStyle="#F4F5F7",l.fillText(ge,c/2,Ye+28,c-110),l.restore()}},ra=()=>{const r=w(),{prev:l,next:c}=q();Qe&&(Qe.textContent=r.title),ot&&(ot.textContent=r.genre),lt&&(lt.textContent=`${r.bpm} BPM`),ut&&(ut.textContent=r.key),Bt&&(Bt.textContent=r.voice),Jt&&(Jt.textContent=at(r.duration)),_e&&(_e.src=r.cover,_e.alt=`Обложка трека ${r.title}`),Mt&&(Mt.src=l.cover),mt&&(mt.textContent=l.title),ie&&(ie.src=c.cover),ye&&(ye.textContent=c.title),Qa(r.cover),Sa(),tt(),Fe(),Zt()},Os=()=>{y=!1,j.stop(),ts(),Ke()},as=()=>{if(o.length===0)return;const r=w(),l=T(r);(b<l.start||b>=l.end-.15)&&(b=l.start),y=!0,j.start(r),ts(),Ke()},Ta=()=>{o.length!==0&&(y?Os():as())},Rt=(r,l)=>{if(!o.some(g=>g.id===r))return;d=r,v=null;const c=w();b=T(c).start,ra(),Ke(),(l||y)&&as()},Xe=r=>{const l=w();b=Math.min(l.duration,Math.max(0,r)),y&&(j.stepIndex=Math.floor(b*(l.bpm/60)*4)%32),Fe(),Zt()},$a=r=>{h=r,t.querySelectorAll("[data-stage-mode]").forEach(l=>{const c=l.dataset.stageMode===r;l.classList.toggle("is-active",c),l.setAttribute("aria-selected",String(c))}),Ie==null||Ie.classList.toggle("is-visible",r==="cover"),pt==null||pt.classList.toggle("is-visible",r==="video"),oe==null||oe.classList.toggle("is-visible",r==="lyrics"),r==="video"&&Rs(performance.now())},Ma=r=>{le==null||le.setAttribute("data-mobile-tab",r),t.querySelectorAll("[data-mobile-switch]").forEach(l=>{l.classList.toggle("is-active",l.dataset.mobileSwitch===r)}),r==="stage"&&requestAnimationFrame(()=>{ia(),Fe()})},gt=(r,l)=>{r==="format"?O.format=l==="9:16"?"9:16":"16:9":O[r]=l;const c={genre:"#genreChips [data-genre]",mood:"#moodChips [data-mood]",voice:"#voiceToggle [data-voice]",format:"#videoFormatToggle [data-format]"},g={genre:"genre",mood:"mood",voice:"voice",format:"format"};t.querySelectorAll(c[r]).forEach(_=>{_.classList.toggle("is-selected",_.dataset[g[r]]===l)})},Nn=r=>{z=r,t.querySelectorAll("[data-gen-mode]").forEach(l=>{const c=l.dataset.genMode===r;l.classList.toggle("is-selected",c),l.setAttribute("aria-selected",String(c))}),Dt()};let Vt=null,La=null,oa=!1;const Ot=()=>{Vt!==null&&(clearTimeout(Vt),Vt=null)},ss=r=>{var Ce,Pe,qe;if(!At||oa)return;const l=r;At.hidden=!1;const c=wn(l.resultUrl),g=typeof l.progressPct=="number"?Math.max(0,Math.min(100,Math.round(l.progressPct))):0,_=l.providerName==="manual";if(l.status==="pending"||l.status==="processing"){const de=l.status==="pending"?"В очереди":`Генерация ${g}%`,ge=l.status==="pending"?12:Math.max(8,g);At.innerHTML=`
        <div class="studio-order-head">
          <strong class="studio-order-title">${m(l.title)}</strong>
          <span class="status-badge status-${m(l.status)}">${m(de)}</span>
        </div>
        <div class="gen-bar-track">
          <div class="gen-bar-fill" style="width: ${ge}%;"></div>
        </div>
        ${_?`<p class="studio-order-note">Заказ передан оператору. Готовый результат появится здесь и в Личном кабинете.</p>
               <div class="studio-order-actions">
                 <a href="/account" data-link class="btn btn-subtle studio-order-btn">Открыть в Личном кабинете</a>
               </div>`:""}
      `;return}if(l.status==="failed"){const de=((Ce=l.errorMessage)==null?void 0:Ce.trim())||"Не удалось выполнить генерацию";At.innerHTML=`
        <div class="studio-order-head">
          <strong class="studio-order-title">${m(l.title)}</strong>
          <span class="status-badge status-failed">Ошибка</span>
        </div>
        <div class="studio-order-error">${m(de)}</div>
        <p class="studio-order-note">Средства автоматически возвращены на баланс</p>
      `;return}const H=!!(c&&(l.mediaType==="audio"||/\.(mp3|wav)$/i.test(c)||l.mode==="song"&&l.mediaType!=="video")),X=!!(c&&!H&&(l.mediaType==="video"||/\.mp4$/i.test(c)||l.mode==="clip")),re=c?c.startsWith("/api/media/")&&!c.includes("?download=1")?`${c}?download=1`:c:null,ee=H&&c&&re?`
          <audio controls preload="metadata" src="${m(c)}" class="studio-order-media"></audio>
          <div class="studio-order-actions">
            <a href="${m(re)}" download class="btn btn-subtle studio-order-btn">Скачать</a>
          </div>
        `:X&&c&&re?`
            <video controls playsinline preload="metadata" src="${m(c)}" class="studio-order-media"></video>
            <div class="studio-order-actions">
              <a href="${m(re)}" download class="btn btn-subtle studio-order-btn">Скачать</a>
            </div>
          `:"",ke=l.resultText?`
        <div class="studio-order-text-preview">${m(l.resultText)}</div>
        <div class="studio-order-actions">
          <button type="button" class="btn btn-subtle studio-order-btn" data-studio-copy-order>Скопировать текст</button>
          <button type="button" class="btn btn-subtle studio-order-btn" data-studio-download-txt>Скачать .txt</button>
        </div>
      `:"";At.innerHTML=`
      <div class="studio-order-head">
        <strong class="studio-order-title">${m(l.title)}</strong>
        <span class="status-badge status-ready">Готово</span>
      </div>
      ${ee}
      ${ke}
    `;const ve=l.resultText??"";ve&&((Pe=At.querySelector("[data-studio-copy-order]"))==null||Pe.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(ve),F("Текст скопирован")}catch{F("Не удалось скопировать текст")}}),(qe=At.querySelector("[data-studio-download-txt]"))==null||qe.addEventListener("click",()=>{const de=new Blob([ve],{type:"text/plain;charset=utf-8"}),ge=URL.createObjectURL(de),te=document.createElement("a");te.href=ge,te.download=`${(l.title||"zvukkadr").replace(/[\\/:*?"<>|]+/g,"_")}.txt`,document.body.appendChild(te),te.click(),te.remove(),URL.revokeObjectURL(ge)}))},jn=r=>{if(r.status!=="ready")return;const l=`order-${r.id}`,c=o.findIndex(_=>_.id===l),g=cs(r,c>=0?c+1:o.length+1);i(g),c>=0?o[c]=g:o.unshift(g),d=g.id,Ke(),ra(),ia()},Ps=r=>{Ot(),La=r;const l=async()=>{if(!(oa||La!==r))try{const{order:c}=await ue.getOrderById(r);if(oa||La!==r)return;ss(c);const g=c;if(c.status==="ready"){Ot(),jn(c),F(`Заказ «${c.title}» готов!`);return}if(c.status==="failed"){Ot(),Js();return}g.providerName!=="manual"&&(Vt=setTimeout(()=>{l()},3e3))}catch(c){if(oa||La!==r)return;if(c instanceof Ee&&(c.status===401||c.status===404)){Ot();return}Vt=setTimeout(()=>{l()},3e3)}};Vt=setTimeout(()=>{l()},3e3)},Un=async()=>{var c;if(A)return;if(!N.user){e.onOpenAuth("login");return}const r=(xe==null?void 0:xe.value.trim())??"",l=Gi.safeParse({mode:z,prompt:r,params:{genre:O.genre,mood:O.mood,voice:O.voice,format:O.format}});if(!l.success){F(((c=l.error.issues[0])==null?void 0:c.message)??"Введите текст или описание идеи"),xe==null||xe.focus();return}A=!0,Ot(),Et&&(Et.disabled=!0),jt==null||jt.classList.add("is-active"),ka&&(ka.textContent="Отправка заказа в студию..."),_a&&(_a.textContent="40%"),Ut&&(Ut.style.width="40%");try{const g=await ue.createOrder(l.data);if(ka&&(ka.textContent="Готово! Добавляем в студию..."),_a&&(_a.textContent="100%"),Ut&&(Ut.style.width="100%"),Ra(g.user),g.order.status==="ready"){const H=cs(g.order,o.length+1);i(H),o.unshift(H),u="all",t.querySelectorAll("[data-lib-filter]").forEach(X=>{const re=X.dataset.libFilter==="all";X.classList.toggle("is-active",re),X.setAttribute("aria-selected",String(re))}),Rt(H.id,!1),g.order.mode==="poem"?$a("lyrics"):g.order.mode==="clip"?$a("video"):$a("cover"),Ma("stage")}ss(g.order);const _=g.order;(g.order.status==="pending"||g.order.status==="processing")&&_.providerName!=="manual"?Ps(g.order.id):g.order.status==="failed"&&Js(),F(g.order.status==="ready"?`Заказ «${g.order.title}» готов!`:`Заказ «${g.order.title}» передан в работу`)}catch(g){g instanceof Ee?g.status===401?e.onOpenAuth("login"):g.status===402&&g.insufficientBalance?e.onOpenTopup(g.insufficientBalance):F(g.message):F("Не удалось создать заказ. Попробуйте снова.")}finally{A=!1,Et&&(Et.disabled=!1),jt==null||jt.classList.remove("is-active"),Ut&&(Ut.style.width="0%")}};N.user&&ue.getOrders().then(r=>{var g;const l=r.orders.filter(_=>_.status==="ready");if(l.length>0){const _=new Set(o.map(X=>X.id)),H=l.map((X,re)=>{const ee=cs(X,re+10);return i(ee),ee}).filter(X=>!_.has(X.id));H.length>0&&(o.unshift(...H),(!d||!o.some(X=>X.id===d))&&(d=((g=o[0])==null?void 0:g.id)??""),ra(),Ke(),ia())}const c=r.orders.find(_=>_.status==="pending"||_.status==="processing");c&&(ss(c),c.providerName!=="manual"&&Ps(c.id))}).catch(()=>{}),ce==null||ce.addEventListener("click",r=>{const l=r.target,c=l.closest("[data-fav-id]");if(c){r.stopPropagation();const _=c.dataset.favId,H=o.find(X=>X.id===_);H&&(H.fav=!H.fav,Ke(),F(H.fav?`«${H.title}» добавлен в избранное`:`«${H.title}» убран из избранного`));return}const g=l.closest("[data-track-id]");if(g&&g.dataset.trackId){const _=g.dataset.trackId;_===d?Ta():Rt(_,!0),Ma("stage")}}),ce==null||ce.addEventListener("keydown",r=>{if(r.key==="Enter"||r.key===" "){const c=r.target.closest("[data-track-id]");c&&c.dataset.trackId&&(r.preventDefault(),Rt(c.dataset.trackId,!0))}}),t.querySelectorAll("[data-lib-filter]").forEach(r=>{r.addEventListener("click",()=>{const l=r.dataset.libFilter;(l==="all"||l==="video"||l==="fav")&&(u=l),t.querySelectorAll("[data-lib-filter]").forEach(c=>{const g=c===r;c.classList.toggle("is-active",g),c.setAttribute("aria-selected",String(g))}),Ke()})}),t.querySelectorAll("[data-stage-mode]").forEach(r=>{r.addEventListener("click",()=>{const l=r.dataset.stageMode;(l==="cover"||l==="video"||l==="lyrics")&&$a(l)})}),$t==null||$t.addEventListener("click",()=>{const{prev:r}=q();Rt(r.id,y)}),He==null||He.addEventListener("click",()=>{const{next:r}=q();Rt(r.id,y)}),ct==null||ct.addEventListener("click",Ta),$e==null||$e.addEventListener("click",r=>{const c=r.target.closest("[data-lyric-time]");c&&(Xe(Number(c.dataset.lyricTime)),y||as())}),Lt==null||Lt.addEventListener("click",Ta),ea==null||ea.addEventListener("click",()=>{const{prev:r}=q();Rt(r.id,y)}),ht==null||ht.addEventListener("click",()=>{const{next:r}=q();Rt(r.id,y)}),ta==null||ta.addEventListener("click",()=>Xe(b-10)),Za==null||Za.addEventListener("click",()=>Xe(b+10)),va==null||va.addEventListener("click",()=>{E=!E,va.classList.toggle("is-active",E),F(E?"Повтор трека включён":"Повтор трека выключен")}),Ct==null||Ct.addEventListener("click",()=>{G=!G,Ct.classList.toggle("is-active",G),j.applyVolume()}),ba==null||ba.addEventListener("input",()=>{S=Number(ba.value)/100,S>0&&G&&(G=!1,Ct==null||Ct.classList.remove("is-active")),j.applyVolume()});const qs=r=>{if(!Q)return 0;const l=Q.getBoundingClientRect();return l.width<=0?0:Math.min(1,Math.max(0,(r-l.left)/l.width))};Q==null||Q.addEventListener("pointerdown",r=>{R=!0,Q.setPointerCapture(r.pointerId);const l=qs(r.clientX);Xe(l*w().duration)}),Q==null||Q.addEventListener("pointermove",r=>{const l=qs(r.clientX);B=l;const c=Q.getBoundingClientRect(),g=Math.min(c.width-28,Math.max(28,l*c.width));Ze&&(Ze.style.left=`${g}px`,Ze.textContent=at(l*w().duration),Ze.classList.add("is-visible")),R?Xe(l*w().duration):Zt()}),Q==null||Q.addEventListener("pointerup",()=>{R=!1}),Q==null||Q.addEventListener("pointerleave",()=>{R=!1,B=null,Ze==null||Ze.classList.remove("is-visible"),Zt()}),Q==null||Q.addEventListener("keydown",r=>{r.key==="ArrowLeft"?(r.preventDefault(),Xe(b-5)):r.key==="ArrowRight"?(r.preventDefault(),Xe(b+5)):r.key===" "&&(r.preventDefault(),Ta())});const Bs=r=>{if(!et)return 0;const l=et.getBoundingClientRect();return l.width<=0?0:Math.min(1,Math.max(0,(r-l.left)/l.width))};let Is=0,ns=!1;Oe==null||Oe.addEventListener("pointerdown",r=>{const l=r.target;if(l.closest(".lane-toggle")||l.closest(".lane-meta"))return;V=!0,Is=r.clientX,ns=!1,Oe.setPointerCapture(r.pointerId);const c=Bs(r.clientX);Xe(c*w().duration)}),Oe==null||Oe.addEventListener("pointermove",r=>{if(!V)return;Math.abs(r.clientX-Is)>3&&(ns=!0);const l=Bs(r.clientX);Xe(l*w().duration)});const Dn=r=>{if(V&&(V=!1,!ns)){const c=r.target.closest(".tl-clip[data-lane][data-clip-index]");if(c){const g=c.dataset.lane,_=Number(c.dataset.clipIndex);(g==="video"||g==="lyrics")&&Number.isInteger(_)&&_>=0&&(v={lane:g,index:_},tt(),Fe())}}};Oe==null||Oe.addEventListener("pointerup",Dn),Oe==null||Oe.addEventListener("pointercancel",()=>{V=!1}),za==null||za.addEventListener("click",()=>{const r=w(),l=J(r);let c=(v==null?void 0:v.lane)==="video"?v.index:l.findIndex(Ce=>b>=Ce.start&&b<=Ce.end);(c<0||c>=r.scenes.length)&&(c=0);const g=r.scenes[c],_=l[c];if(!g||!_)return;const H=Math.max(1,_.end-_.start);let X=.5;b>_.start+1&&b<_.end-1&&(X=Math.min(.85,Math.max(.15,(b-_.start)/H)));const re=Math.max(2,g.weight),ee=Math.max(1,Math.round(re*X)),ke=Math.max(1,re-ee),ve=g.label.replace(/\s*\(\d+\)$/,"");r.scenes.splice(c,1,{label:`${ve} (1)`,weight:ee},{label:`${ve} (2)`,weight:ke}),v={lane:"video",index:c+1},I(),tt(),Fe(),F("Сцена разрезана на два фрагмента")}),Ha==null||Ha.addEventListener("click",()=>{const r=w(),l=T(r),c=Math.max(0,Math.min(l.end-2,Math.round(b*10)/10));r.trimStart=c,r.trimEnd=l.end,b<c&&Xe(c),I(),tt(),Fe(),F(`Начало диапазона (In): ${at(c)}`)}),Wa==null||Wa.addEventListener("click",()=>{const r=w(),l=T(r),c=Math.min(r.duration,Math.max(l.start+2,Math.round(b*10)/10));r.trimStart=l.start,r.trimEnd=c,b>c&&Xe(c),I(),tt(),Fe(),F(`Конец диапазона (Out): ${at(c)}`)});const Fs=r=>{if(!v||v.lane!=="video")return;const l=w(),c=v.index,g=c+r;if(g<0||g>=l.scenes.length)return;const _=l.scenes[c],H=l.scenes[g];!_||!H||(l.scenes[c]=H,l.scenes[g]=_,v={lane:"video",index:g},I(),tt(),Fe())};aa==null||aa.addEventListener("click",()=>Fs(-1)),sa==null||sa.addEventListener("click",()=>Fs(1)),na==null||na.addEventListener("click",()=>{if(!v)return;const r=w();if(v.lane==="video"){if(r.scenes.length<=1){F("Нельзя удалить последнюю сцену");return}r.scenes.splice(v.index,1)}else{if(r.lyrics.length<=1){F("Нельзя удалить последний титр");return}r.lyrics.splice(v.index,1),Sa()}v=null,I(),tt(),Fe(),F("Сегмент удалён")}),Ga==null||Ga.addEventListener("click",()=>{const r=w(),l=a.get(r.id);l&&(r.scenes=s(l.scenes),r.lyrics=n(l.lyrics)),r.trimStart=0,r.trimEnd=r.duration,v=null;const c=ls();delete c[r.id],gn(c),Sa(),tt(),Fe(),F("Монтаж трека сброшен к исходному")});const Ns=()=>{if(!v||!ft)return;const r=ft.value.trim();if(!r){F("Введите текст");return}const l=w();if(v.lane==="video"){const c=l.scenes[v.index];c&&(c.label=r)}else{const c=l.lyrics[v.index];c&&(c.text=r),Sa()}I(),tt(),Fe(),F("Изменения применены")};Xa==null||Xa.addEventListener("click",Ns),ft==null||ft.addEventListener("keydown",r=>{r.key==="Enter"&&(r.preventDefault(),Ns())}),Ya==null||Ya.addEventListener("click",()=>{v=null,tt()}),ya==null||ya.addEventListener("click",()=>{U=!U,ya.classList.toggle("is-muted",!U),et==null||et.classList.toggle("is-dimmed",!U),F(U?"Визуальные эффекты клипа включены":"Визуальные эффекты клипа скрыты")}),xa==null||xa.addEventListener("click",()=>{ne=!ne,xa.classList.toggle("is-muted",!ne),Ft==null||Ft.classList.toggle("is-dimmed",!ne),j.applyVolume(),F(ne?"Аудиодорожка включена":"Аудиодорожка отключена (Mute)")}),wa==null||wa.addEventListener("click",()=>{M=!M,wa.classList.toggle("is-muted",!M),Nt==null||Nt.classList.toggle("is-dimmed",!M),Fe(),F(M?"Субтитры на клипе включены":"Субтитры на клипе скрыты")}),t.querySelectorAll("[data-gen-mode]").forEach(r=>{r.addEventListener("click",()=>{const l=r.dataset.genMode;(l==="poem"||l==="song"||l==="clip")&&Nn(l)})}),t.querySelectorAll("[data-preset]").forEach(r=>{r.addEventListener("click",()=>{const l=r.dataset.preset,c=l?nr[l]:void 0;c&&(xe&&(xe.value=c.prompt),gt("genre",c.genre),gt("mood",c.mood),gt("voice",c.voice),gt("format",c.format),Dt(),F(`Шаблон «${c.genre} · ${c.voice}» загружен в редактор`))})}),Ja==null||Ja.addEventListener("click",()=>{xe&&(xe.value=Na[O.genre]??Na.Поп??"",Dt(),F(`Сгенерирован черновик текста в жанре «${O.genre}»`))}),xe==null||xe.addEventListener("input",()=>{Dt()}),t.querySelectorAll("#genreChips [data-genre]").forEach(r=>{r.addEventListener("click",()=>{r.dataset.genre&&gt("genre",r.dataset.genre)})}),t.querySelectorAll("#moodChips [data-mood]").forEach(r=>{r.addEventListener("click",()=>{r.dataset.mood&&gt("mood",r.dataset.mood)})}),t.querySelectorAll("#voiceToggle [data-voice]").forEach(r=>{r.addEventListener("click",()=>{r.dataset.voice&&gt("voice",r.dataset.voice)})}),t.querySelectorAll("#videoFormatToggle [data-format]").forEach(r=>{r.addEventListener("click",()=>{r.dataset.format&&gt("format",r.dataset.format)})});let Ca=null;(Vs=f("#emptyFocusPromptBtn"))==null||Vs.addEventListener("click",()=>{Ma("create");const r=f(".prompt-panel");xe&&(xe.scrollIntoView({behavior:"smooth",block:"center"}),xe.focus({preventScroll:!0}));const l=[xe,r].filter(c=>c!==null);for(const c of l)c.classList.remove("is-spotlight"),c.offsetWidth,c.classList.add("is-spotlight");Ca!==null&&window.clearTimeout(Ca),Ca=window.setTimeout(()=>{for(const c of l)c.classList.remove("is-spotlight");Ca=null},1600),F("Введите описание идеи в поле справа и нажмите «Создать»")}),Et==null||Et.addEventListener("click",()=>{Un()}),t.querySelectorAll("[data-mobile-switch]").forEach(r=>{r.addEventListener("click",()=>{r.dataset.mobileSwitch&&Ma(r.dataset.mobileSwitch)})});const js=()=>{ia(),Fe()};window.addEventListener("resize",js);let Us=performance.now();const Ds=r=>{const l=Math.min(.1,(r-Us)/1e3);if(Us=r,y){const c=w(),g=T(c);b+=l,b>=g.end&&(E?(b=g.start,j.syncTime(b,c.bpm)):(b=g.end,Os())),Fe(),Zt()}o.length>0&&(h==="cover"?Fn(r):h==="video"&&Rs(r)),L=requestAnimationFrame(Ds)};return Ke(),ra(),ts(),Dt(),ia(),L=requestAnimationFrame(Ds),{setSearchQuery:r=>{p=r,Ke()},refreshConfig:()=>{Dt();const r=f("#studioOperatorLink"),l=Ae(N.publicConfig.operatorTelegramUrl);r&&l&&(r.href=l);const c=f("#studioOperatorMaxLink"),g=Ae(N.publicConfig.operatorMaxUrl);c&&g&&(c.href=g)},refreshAuthState:()=>{N.user?Ke():(o.length=0,d="",Ot(),Ke(),ra())},destroy:()=>{oa=!0,Ot(),De==null||De(),cancelAnimationFrame(L),window.removeEventListener("resize",js),j.destroy()}}}const rr={pending:"В очереди",processing:"В работе",ready:"Готово",failed:"Ошибка"},or={topup:"Пополнение",charge:"Списание",refund:"Возврат",admin_adjust:"Корректировка"};function lr(t,e){let a="orders",s=[],n=[],i=!0,o="",d=null,u=!1,p=null;const h=()=>{p!==null&&(clearTimeout(p),p=null)},y=()=>s.some(M=>{const A=M;return(M.status==="pending"||M.status==="processing")&&A.providerName!=="manual"}),b=()=>{h(),!(u||!N.user||!y())&&(p=setTimeout(()=>{E()},4e3))},E=async()=>{if(!(u||!N.user))try{const M=await ue.getOrders();if(u)return;s=M.orders,S()}catch{}finally{b()}},S=()=>{var v,L,z,O;if(u)return;const{user:M,authReady:A}=N;if(!A){t.innerHTML='<main class="page-main"><div class="card"><div class="empty-state">Загрузка профиля...</div></div></main>';return}if(!M){t.innerHTML=`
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
      `,(v=t.querySelector("#accLoginBtn"))==null||v.addEventListener("click",()=>e.onOpenAuth("login")),(L=t.querySelector("#accRegBtn"))==null||L.addEventListener("click",()=>e.onOpenAuth("register"));return}t.innerHTML=`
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
            <div class="stitch-profile-name">${m(M.displayName)}</div>
            <div class="stitch-profile-email">${m(M.email)}</div>
            <div class="stitch-profile-meta">
              <span>РЕГИСТРАЦИЯ: ${m(da(M.createdAt))}</span>
              <span class="stitch-status-active"><i aria-hidden="true"></i> АКТИВЕН</span>
            </div>
          </section>

          <section class="stitch-balance-island" aria-label="Баланс">
            <div class="stitch-balance-head">
              <span>ТЕКУЩИЙ БАЛАНС</span>
              <span>RUB</span>
            </div>
            <div class="stitch-balance-value">${m(Le(M.balanceRub))}</div>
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

        ${o?`<div class="form-error">${m(o)}</div>`:""}

        <section class="card">
          ${i?'<div class="empty-state">Загрузка данных...</div>':a==="orders"?G():U()}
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
    `;const B=t.querySelector("#accountPasswordForm"),R=t.querySelector("#accPasswordStatus"),V=t.querySelector("#accPasswordSubmitBtn");B==null||B.addEventListener("submit",async w=>{if(w.preventDefault(),!R)return;R.style.display="none",R.style.color="",R.textContent="";const T=new FormData(B),J=String(T.get("currentPassword")??""),I=String(T.get("newPassword")??""),q=String(T.get("confirmPassword")??"");if(I.length<8){R.textContent="Новый пароль должен содержать минимум 8 символов",R.style.display="block";return}if(I!==q){R.textContent="Новый пароль и подтверждение не совпадают",R.style.display="block";return}V&&(V.disabled=!0);try{await ue.changePassword({currentPassword:J,newPassword:I}),B.reset(),R.textContent="Пароль успешно обновлён",R.style.color="var(--success)",R.style.display="block",F("Пароль обновлён")}catch(j){R.textContent=j instanceof Ee?j.message:"Не удалось обновить пароль",R.style.display="block"}finally{V&&(V.disabled=!1)}}),(z=t.querySelector("#accTopupBtn"))==null||z.addEventListener("click",()=>e.onOpenTopup()),(O=t.querySelector("#accTopupArrowBtn"))==null||O.addEventListener("click",()=>e.onOpenTopup()),t.querySelectorAll("[data-acc-tab]").forEach(w=>{w.addEventListener("click",()=>{const T=w.dataset.accTab;(T==="orders"||T==="transactions")&&(a=T,S())})}),t.querySelectorAll("[data-toggle-order]").forEach(w=>{w.addEventListener("click",()=>{const T=w.dataset.toggleOrder??null;d=d===T?null:T,S()})})},G=()=>s.length===0?'<div class="empty-state">У вас пока нет заказов. Перейдите в <a href="/studio" data-link style="color: var(--gold);">Студию</a>, чтобы создать первый проект.</div>':`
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
            ${s.map(M=>{const A=M,B=d===A.id,R=wn(A.resultUrl),V=A.status==="failed"&&!!A.errorMessage,v=!!(A.resultText||R||V),L=A.status==="processing"&&typeof A.progressPct=="number"&&A.progressPct>0?` · ${Math.round(A.progressPct)}%`:"",z=!!(R&&(A.mediaType==="audio"||/\.(mp3|wav)$/i.test(R))),O=!!(R&&!z&&(A.mediaType==="video"||/\.mp4$/i.test(R))),w=R?R.startsWith("/api/media/")&&!R.includes("?download=1")?`${R}?download=1`:R:null;return`
                  <tr>
                    <td style="white-space: nowrap; color: var(--text-secondary);">${m(da(A.createdAt))}</td>
                    <td><span class="studio-tag is-accent">${m(Oa(A.mode))}</span></td>
                    <td>
                      <div style="font-weight: 600;">${m(A.title)}</div>
                      <div style="font-size: 12px; color: var(--text-muted); margin-top: 2px;">${m(A.prompt.slice(0,120))}${A.prompt.length>120?"…":""}</div>
                    </td>
                    <td style="font-family: var(--font-mono); white-space: nowrap;">${m(Le(A.costRub))}</td>
                    <td><span class="status-badge status-${m(A.status)}">${m(rr[A.status])}${m(L)}</span></td>
                    <td>
                      ${v?`<button type="button" class="btn btn-subtle" data-toggle-order="${m(A.id)}">${B?"Скрыть":"Открыть"}</button>`:'<span style="color: var(--text-muted); font-size: 12px;">Ожидается</span>'}
                    </td>
                  </tr>
                  ${B&&v?`
                    <tr>
                      <td colspan="6" style="background: var(--bg-elevated);">
                        ${V&&A.errorMessage?`<div class="form-error" style="margin-bottom: 10px;">${m(A.errorMessage)}</div>`:""}
                        ${z&&R?`<audio controls preload="metadata" src="${m(R)}" style="width: 100%; margin-bottom: 10px;"></audio>`:""}
                        ${O&&R?`<video controls playsinline preload="metadata" src="${m(R)}" style="width: 100%; max-height: 360px; border-radius: 12px; margin-bottom: 10px; background: #000;"></video>`:""}
                        ${A.resultText?`<pre style="margin: 0 0 10px; white-space: pre-wrap; font-family: inherit; font-size: 13px; color: var(--text-primary);">${m(A.resultText)}</pre>`:""}
                        ${w?`<a href="${m(w)}" target="_blank" rel="noopener noreferrer" class="btn btn-gold" style="text-decoration: none;">Скачать файл</a>`:""}
                      </td>
                    </tr>
                  `:""}
                `}).join("")}
          </tbody>
        </table>
      </div>
    `,U=()=>n.length===0?'<div class="empty-state">Операций по балансу пока нет.</div>':`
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
            ${n.map(M=>{const A=M.amountKopeks>0?"+":"",B=M.amountKopeks>=0?"var(--success)":"#FCA5A5";return`
                  <tr>
                    <td style="white-space: nowrap; color: var(--text-secondary);">${m(da(M.createdAt))}</td>
                    <td>${m(or[M.type])}</td>
                    <td style="font-family: var(--font-mono); color: ${B}; white-space: nowrap;">${A}${m(Le(M.amountRub))}</td>
                    <td style="font-family: var(--font-mono); white-space: nowrap;">${m(Le(M.balanceAfterRub))}</td>
                    <td style="color: var(--text-secondary);">${m(M.comment)}</td>
                  </tr>
                `}).join("")}
          </tbody>
        </table>
      </div>
    `;return(async()=>{if(!N.user){i=!1,S();return}i=!0,o="",S();try{const[M,A]=await Promise.all([ue.getOrders(),ue.getWalletTransactions()]);if(u)return;s=M.orders,n=A.transactions}catch(M){if(u)return;o=M instanceof Ee?M.message:"Не удалось загрузить данные кабинета"}finally{u||(i=!1,S(),b())}})(),()=>{u=!0,h()}}const cr=[{value:"pending",label:"В очереди"},{value:"processing",label:"В работе"},{value:"ready",label:"Готово"},{value:"failed",label:"Ошибка"}];function dr(t,e){let a="settings",s=!1,n={usersCount:0,ordersCount:0,totalBalanceKopeks:0},i=[],o=[],d="",u=null,p=[],h=null,y=[],b=null,E="Напиши яркую песню про ночной город и огни проспекта",S="song";const G=()=>{var v;t.innerHTML=`
      <main class="page-main">
        <div class="card" style="max-width: 520px; margin: 24px auto; text-align: center;">
          <h1 class="page-title" style="font-size: 22px;">Доступ запрещён</h1>
          <p class="page-subtitle">Эта страница доступна только администраторам сервиса.</p>
          <div>
            <button id="adminBackHomeBtn" type="button" class="btn btn-gold">На главную</button>
          </div>
        </div>
      </main>
    `,(v=t.querySelector("#adminBackHomeBtn"))==null||v.addEventListener("click",()=>{e("/")})},U=()=>{if(s)return;if(!N.authReady){t.innerHTML='<main class="page-main"><div class="card"><div class="empty-state">Проверка прав доступа...</div></div></main>';return}if(!N.user||N.user.role!=="admin"){G();return}t.innerHTML=`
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
            <strong>${m(Le(n.totalBalanceKopeks/100))}</strong>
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
    `,t.querySelectorAll("[data-admin-tab]").forEach(L=>{L.addEventListener("click",()=>{const z=L.dataset.adminTab;z&&(a=z,V())})});const v=t.querySelector("#adminTabContent");v&&(a==="settings"?ne(v):a==="calculator"?M(v):a==="users"?A(v):a==="orders"?B(v):R(v))},ne=v=>{var w;const L=N.publicConfig,z=L.generationMode==="ai_live"?"ai_live":"manual",O={poem:"Стих",song:"Песня",clip:"Видеоклип"};v.innerHTML=`
      <h2 class="card-title">Настройки сайта</h2>
      <form id="adminSettingsForm" class="form-stack">
        <div class="grid-2">
          <div class="form-field">
            <label class="form-label" for="setBrandName">Название бренда (brandName)</label>
            <input id="setBrandName" name="brandName" class="form-input" value="${m(L.brandName)}" required />
          </div>
          <div class="form-field">
            <label class="form-label" for="setLegalEntity">Юр. лицо / владелец (legalEntity)</label>
            <input id="setLegalEntity" name="legalEntity" class="form-input" value="${m(L.legalEntity)}" required />
          </div>
        </div>
        <div class="grid-2">
          <div class="form-field">
            <label class="form-label" for="setContactEmail">Контактный Email</label>
            <input id="setContactEmail" name="contactEmail" type="email" class="form-input" value="${m(L.contactEmail)}" required />
          </div>
          <div class="form-field">
            <label class="form-label" for="setOperatorUrl">Telegram оператора (URL)</label>
            <input id="setOperatorUrl" name="operatorTelegramUrl" class="form-input" value="${m(L.operatorTelegramUrl)}" required />
          </div>
        </div>
        <div class="form-field">
          <label class="form-label" for="setOperatorMaxUrl">MAX оператора (URL, пусто — скрыть)</label>
          <input id="setOperatorMaxUrl" name="operatorMaxUrl" class="form-input" value="${m(L.operatorMaxUrl??"")}" placeholder="https://max.ru/..." />
        </div>
        <div class="grid-2">
          <div class="form-field">
            <label class="form-label" for="setPaymentUrl">Ссылка на оплату (paymentUrl)</label>
            <input id="setPaymentUrl" name="paymentUrl" class="form-input" value="${m(L.paymentUrl)}" required />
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
          <textarea id="setPaymentHint" name="paymentHint" class="form-textarea" required>${m(L.paymentHint)}</textarea>
        </div>
        <div class="form-field">
          <label class="form-label" for="setLegalDetails">Полные реквизиты ИП / организации (для юр. страниц)</label>
          <textarea id="setLegalDetails" name="legalDetails" class="form-textarea" rows="6">${m(L.legalDetails??"")}</textarea>
        </div>
        ${i.length>0?`
          <div class="form-field">
            <span class="form-label">Статус ИИ-провайдеров (.env)</span>
            <div class="provider-status-grid">
              ${i.map(T=>`
                <div class="provider-pill ${T.configured?"is-ok":"is-off"}">
                  <div class="provider-pill-meta">
                    <strong>${m(O[T.mode])}</strong>
                    <span>${m(T.label||T.provider)}</span>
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
    `,(w=v.querySelector("#adminSettingsForm"))==null||w.addEventListener("submit",async T=>{var pe;T.preventDefault();const J=new FormData(T.currentTarget),q=String(J.get("generationMode")??"manual")==="ai_live"?"ai_live":"manual",j=Ki.safeParse({brandName:String(J.get("brandName")??""),legalEntity:String(J.get("legalEntity")??""),contactEmail:String(J.get("contactEmail")??""),operatorTelegramUrl:String(J.get("operatorTelegramUrl")??""),operatorMaxUrl:String(J.get("operatorMaxUrl")??""),paymentUrl:String(J.get("paymentUrl")??""),paymentHint:String(J.get("paymentHint")??""),legalDetails:String(J.get("legalDetails")??"")});if(!j.success){F(((pe=j.error.issues[0])==null?void 0:pe.message)??"Проверьте поля");return}try{const K=await ue.updateAdminSettings({...j.data,generationMode:q});Ys(K.config),F("Настройки сайта сохранены")}catch(K){F(K instanceof Ee?K.message:"Ошибка сохранения")}})},M=v=>{const L=N.publicConfig.calculator,z=L.pricingMode??"per_word";v.innerHTML=`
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
              <input id="calcWordPrice" name="wordPrice" type="number" step="0.01" min="0" class="form-input" value="${L.wordPrice}" required />
            </div>
            <div class="form-field">
              <label class="form-label" for="calcMinWords">Мин. слов (minWords)</label>
              <input id="calcMinWords" name="minWords" type="number" step="1" min="0" class="form-input" value="${L.minWords}" required />
            </div>
          </div>
          <div class="grid-2">
            <div class="form-field">
              <label class="form-label" for="calcMinOrderRub">Минимальная сумма заказа, ₽</label>
              <input id="calcMinOrderRub" name="minOrderRub" type="number" step="1" min="0" class="form-input" value="${L.minOrderRub}" required />
            </div>
            <div class="form-field">
              <label class="form-label" for="calcMaxOrderRub">Макс. стоимость заказа, ₽ (0 = без лимита)</label>
              <input id="calcMaxOrderRub" name="maxOrderRub" type="number" step="1" min="0" class="form-input" value="${L.maxOrderRub??0}" required />
            </div>
          </div>
          <div class="grid-3">
            <div class="form-field">
              <label class="form-label" for="calcPoem">Кг / Фикс · Стих</label>
              <input id="calcPoem" name="coefPoem" type="number" step="0.1" min="0" class="form-input" value="${L.coefPoem}" required />
            </div>
            <div class="form-field">
              <label class="form-label" for="calcSong">Кг / Фикс · Песня</label>
              <input id="calcSong" name="coefSong" type="number" step="0.1" min="0" class="form-input" value="${L.coefSong}" required />
            </div>
            <div class="form-field">
              <label class="form-label" for="calcClip">Кг / Фикс · Клип</label>
              <input id="calcClip" name="coefClip" type="number" step="0.1" min="0" class="form-input" value="${L.coefClip}" required />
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
              <option value="poem" ${S==="poem"?"selected":""}>Стих</option>
              <option value="song" ${S==="song"?"selected":""}>Песня</option>
              <option value="clip" ${S==="clip"?"selected":""}>Видеоклип</option>
            </select>
          </div>
          <div class="form-field">
            <label class="form-label" for="calcPreviewPrompt">Тестовый промпт</label>
            <textarea id="calcPreviewPrompt" class="form-textarea">${m(E)}</textarea>
          </div>
          <div id="adminCalcPreviewOutput" class="calc-box stitch-admin-calc-out"></div>
        </div>
      </div>
    `;const O=v.querySelector("#adminCalcForm"),w=v.querySelector("#calcPreviewMode"),T=v.querySelector("#calcPreviewPrompt"),J=v.querySelector("#adminCalcPreviewOutput"),I=()=>{if(!O||!J)return;const q=new FormData(O),pe={pricingMode:String(q.get("pricingMode")??"per_word")==="fixed"?"fixed":"per_word",wordPrice:Number(q.get("wordPrice")??0)||0,minWords:Math.max(0,Math.floor(Number(q.get("minWords")??0)||0)),minOrderRub:Number(q.get("minOrderRub")??0)||0,maxOrderRub:Math.max(0,Number(q.get("maxOrderRub")??0)||0),coefPoem:Number(q.get("coefPoem")??0)||0,coefSong:Number(q.get("coefSong")??0)||0,coefClip:Number(q.get("coefClip")??0)||0,updatedAt:L.updatedAt};S=(w==null?void 0:w.value)||"song",E=(T==null?void 0:T.value)??"";const K=ws(E,S,pe);J.innerHTML=`
        <div class="calc-head">
          <span class="calc-title">${m(Oa(S))}</span>
          <span class="calc-formula-badge">${m(K.formulaText)}</span>
        </div>
        <div class="calc-total-row">
          <span>Итого (${K.effectiveWords} сл.):</span>
          <strong class="calc-total-val">${m(Le(K.totalRub))}</strong>
        </div>
      `};O==null||O.addEventListener("input",I),O==null||O.addEventListener("change",I),w==null||w.addEventListener("change",I),T==null||T.addEventListener("input",I),I(),O==null||O.addEventListener("submit",async q=>{var K;q.preventDefault();const j=new FormData(O),pe=Xi.safeParse({pricingMode:String(j.get("pricingMode")??"per_word"),wordPrice:Number(j.get("wordPrice")),minWords:Number(j.get("minWords")),minOrderRub:Number(j.get("minOrderRub")),maxOrderRub:Number(j.get("maxOrderRub")??0),coefPoem:Number(j.get("coefPoem")),coefSong:Number(j.get("coefSong")),coefClip:Number(j.get("coefClip"))});if(!pe.success){F(((K=pe.error.issues[0])==null?void 0:K.message)??"Проверьте числа");return}try{await ue.updateAdminCalculator(pe.data),await oi(),F("Настройки калькулятора обновлены")}catch(f){F(f instanceof Ee?f.message:"Ошибка сохранения")}})},A=v=>{var L,z,O;v.innerHTML=`
      <div style="display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap;">
        <h2 class="card-title">Пользователи и балансы</h2>
        <form id="adminUserSearchForm" style="display: flex; gap: 8px;">
          <input id="adminUserSearchInput" class="form-input" style="width: 240px;" placeholder="Поиск по email или имени..." value="${m(d)}" />
          <button type="submit" class="btn btn-ghost" style="height: 38px;">Найти</button>
        </form>
      </div>

      ${u?`
        <form id="adminBalanceForm" class="card" style="background: var(--bg-elevated); padding: 14px;">
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px;">
            <strong>Корректировка баланса: ${m(u.displayName)} (${m(u.email)})</strong>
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
                    <td><strong>${m(w.displayName)}</strong></td>
                    <td>${m(w.email)}</td>
                    <td><span class="studio-tag ${w.role==="admin"?"is-accent":""}">${m(w.role)}</span></td>
                    <td style="font-family: var(--font-mono); color: var(--gold);">${m(Le(w.balanceRub))}</td>
                    <td style="color: var(--text-secondary); white-space: nowrap;">${m(da(w.createdAt))}</td>
                    <td>
                      <button type="button" class="btn btn-subtle" data-pick-user="${m(w.id)}">Изменить баланс</button>
                    </td>
                  </tr>
                `).join("")}
          </tbody>
        </table>
      </div>
    `,(L=v.querySelector("#adminUserSearchForm"))==null||L.addEventListener("submit",async w=>{w.preventDefault();const T=v.querySelector("#adminUserSearchInput");d=(T==null?void 0:T.value.trim())??"",await V()}),v.querySelectorAll("[data-pick-user]").forEach(w=>{w.addEventListener("click",()=>{const T=w.dataset.pickUser;u=o.find(J=>J.id===T)??null,U()})}),(z=v.querySelector("#cancelBalanceAdjustBtn"))==null||z.addEventListener("click",()=>{u=null,U()}),(O=v.querySelector("#adminBalanceForm"))==null||O.addEventListener("submit",async w=>{var I;if(w.preventDefault(),!u)return;const T=new FormData(w.currentTarget),J=Yi.safeParse({amountRub:Number(T.get("amountRub")),comment:String(T.get("comment")??"")});if(!J.success){F(((I=J.error.issues[0])==null?void 0:I.message)??"Проверьте сумму и комментарий");return}try{await ue.adjustUserBalance(u.id,J.data),u=null,F("Баланс пользователя обновлён"),await V()}catch(q){F(q instanceof Ee?q.message:"Ошибка корректировки")}})},B=v=>{var T,J;v.innerHTML=`
      <h2 class="card-title">Заказы пользователей (${p.length})</h2>

      ${h?`
        <form id="adminOrderEditForm" class="card" style="background: var(--bg-elevated); padding: 14px;">
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px;">
            <strong>Редактирование заказа: ${m(h.title)}</strong>
            <button id="cancelOrderEditBtn" type="button" class="btn btn-subtle">Отмена</button>
          </div>
          <div class="form-field">
            <label class="form-label" for="ordStatus">Статус</label>
            <select id="ordStatus" name="status" class="form-select">
              ${cr.map(I=>`<option value="${I.value}" ${(h==null?void 0:h.status)===I.value?"selected":""}>${I.label}</option>`).join("")}
            </select>
          </div>
          <label id="ordRefundOnFailWrap" class="form-checkbox-row">
            <input id="ordRefundOnFail" name="refundOnFail" type="checkbox" />
            <span>Вернуть средства пользователю на баланс при статусе «Ошибка»</span>
          </label>
          <div class="form-field">
            <label class="form-label" for="ordResultText">Текст результата (resultText)</label>
            <textarea id="ordResultText" name="resultText" class="form-textarea">${m(h.resultText??"")}</textarea>
          </div>
          <div class="form-field">
            <label class="form-label" for="ordResultUrl">Ссылка на файл (resultUrl)</label>
            <input id="ordResultUrl" name="resultUrl" class="form-input" value="${m(h.resultUrl??"")}" placeholder="https://..." />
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
            ${p.length===0?'<tr><td colspan="7" class="empty-state">Заказов пока нет</td></tr>':p.map(I=>{const q=I,j=q.status==="failed"&&q.errorMessage?`<div style="font-size: 11.5px; color: var(--accent-red); margin-top: 4px;">${m(q.errorMessage.slice(0,120))}${q.errorMessage.length>120?"…":""}</div>`:"";return`
                  <tr>
                    <td style="white-space: nowrap; color: var(--text-secondary);">${m(da(q.createdAt))}</td>
                    <td>${m(q.userEmail??q.userId)}</td>
                    <td><span class="studio-tag is-accent">${m(Oa(q.mode))}</span></td>
                    <td style="max-width: 280px;">
                      <div style="font-weight: 600;">${m(q.title)}</div>
                      <div style="font-size: 12px; color: var(--text-muted);">${m(q.prompt.slice(0,100))}${q.prompt.length>100?"…":""}</div>
                      ${j}
                    </td>
                    <td style="font-family: var(--font-mono); white-space: nowrap;">${m(Le(q.costRub))}</td>
                    <td><span class="status-badge status-${m(q.status)}">${m(q.status)}</span></td>
                    <td style="white-space: nowrap;">
                      <div style="display: flex; gap: 6px; align-items: center;">
                        <button type="button" class="btn btn-subtle" data-edit-order="${m(q.id)}">Изменить</button>
                        ${q.status==="failed"?`<button type="button" class="btn btn-subtle" data-retry-order="${m(q.id)}">Повторить</button>`:""}
                      </div>
                    </td>
                  </tr>
                `}).join("")}
          </tbody>
        </table>
      </div>
    `,v.querySelectorAll("[data-edit-order]").forEach(I=>{I.addEventListener("click",()=>{const q=I.dataset.editOrder;h=p.find(j=>j.id===q)??null,U()})}),v.querySelectorAll("[data-retry-order]").forEach(I=>{I.addEventListener("click",async()=>{const q=I.dataset.retryOrder;if(q){I.disabled=!0;try{await ue.retryAdminOrder(q),F("Заказ поставлен на повторную генерацию"),await V()}catch(j){I.disabled=!1,F(j instanceof Ee?j.message:"Не удалось повторить заказ")}}})}),(T=v.querySelector("#cancelOrderEditBtn"))==null||T.addEventListener("click",()=>{h=null,U()});const L=v.querySelector("#ordStatus"),z=v.querySelector("#ordRefundOnFail"),O=v.querySelector("#ordRefundOnFailWrap"),w=()=>{if(!h||!L||!z)return;const I=L.value==="failed"&&h.status!=="failed"&&h.costKopeks>0;z.disabled=!I,I||(z.checked=!1),O&&(O.style.opacity=I?"1":"0.55")};L==null||L.addEventListener("change",w),w(),(J=v.querySelector("#adminOrderEditForm"))==null||J.addEventListener("submit",async I=>{var Be;if(I.preventDefault(),!h)return;const q=I.currentTarget,j=new FormData(q),pe=String(j.get("resultText")??"").trim(),K=String(j.get("resultUrl")??"").trim(),f=!!(z&&!z.disabled&&z.checked),le=Ji.safeParse({status:String(j.get("status")??"pending"),resultText:pe||null,resultUrl:K||null});if(!le.success){F(((Be=le.error.issues[0])==null?void 0:Be.message)??"Проверьте поля заказа");return}try{await ue.updateAdminOrder(h.id,{...le.data,refundOnFail:f}),h=null,F("Заказ обновлён"),await V()}catch(he){F(he instanceof Ee?he.message:"Ошибка обновления заказа")}})},R=v=>{var L,z;v.innerHTML=`
      <h2 class="card-title">Управление FAQ</h2>
      <form id="adminFaqForm" class="card" style="background: var(--bg-elevated); padding: 14px;">
        <div style="display: flex; align-items: center; justify-content: space-between;">
          <strong>${b?"Редактировать вопрос":"Добавить новый вопрос"}</strong>
          ${b?'<button id="cancelFaqEditBtn" type="button" class="btn btn-subtle">Отмена</button>':""}
        </div>
        <div class="form-field">
          <label class="form-label" for="faqQuestion">Вопрос</label>
          <input id="faqQuestion" name="question" class="form-input" value="${m((b==null?void 0:b.question)??"")}" required />
        </div>
        <div class="form-field">
          <label class="form-label" for="faqAnswer">Ответ</label>
          <textarea id="faqAnswer" name="answer" class="form-textarea" required>${m((b==null?void 0:b.answer)??"")}</textarea>
        </div>
        <div class="grid-2">
          <div class="form-field">
            <label class="form-label" for="faqSortOrder">Порядок сортировки</label>
            <input id="faqSortOrder" name="sortOrder" type="number" class="form-input" value="${(b==null?void 0:b.sortOrder)??10}" required />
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
            ${y.length===0?'<tr><td colspan="4" class="empty-state">Вопросов пока нет</td></tr>':y.map(O=>`
                  <tr>
                    <td style="font-family: var(--font-mono);">${O.sortOrder}</td>
                    <td>
                      <strong>${m(O.question)}</strong>
                      <div style="font-size: 12px; color: var(--text-muted); margin-top: 2px;">${m(O.answer.slice(0,110))}${O.answer.length>110?"…":""}</div>
                    </td>
                    <td>${O.isPublished?"Опубликован":"Скрыт"}</td>
                    <td style="white-space: nowrap;">
                      <button type="button" class="btn btn-subtle" data-edit-faq="${m(O.id)}">Изм.</button>
                      <button type="button" class="btn btn-subtle" style="color: #FCA5A5;" data-del-faq="${m(O.id)}">Удалить</button>
                    </td>
                  </tr>
                `).join("")}
          </tbody>
        </table>
      </div>
    `,(L=v.querySelector("#cancelFaqEditBtn"))==null||L.addEventListener("click",()=>{b=null,U()}),v.querySelectorAll("[data-edit-faq]").forEach(O=>{O.addEventListener("click",()=>{const w=O.dataset.editFaq;b=y.find(T=>T.id===w)??null,U()})}),v.querySelectorAll("[data-del-faq]").forEach(O=>{O.addEventListener("click",async()=>{const w=O.dataset.delFaq;if(w)try{await ue.deleteAdminFaq(w),F("Вопрос удалён"),await V()}catch(T){F(T instanceof Ee?T.message:"Ошибка удаления")}})}),(z=v.querySelector("#adminFaqForm"))==null||z.addEventListener("submit",async O=>{var q,j;O.preventDefault();const w=O.currentTarget,T=new FormData(w),J=((q=w.querySelector("#faqPublished"))==null?void 0:q.checked)===!0,I=Qi.safeParse({question:String(T.get("question")??""),answer:String(T.get("answer")??""),sortOrder:Number(T.get("sortOrder")??10),isPublished:J});if(!I.success){F(((j=I.error.issues[0])==null?void 0:j.message)??"Проверьте поля FAQ");return}try{b?(await ue.updateAdminFaq(b.id,I.data),F("Вопрос обновлён")):(await ue.createAdminFaq(I.data),F("Вопрос добавлен")),b=null,await V()}catch(pe){F(pe instanceof Ee?pe.message:"Ошибка сохранения FAQ")}})},V=async()=>{if(s||!N.user||N.user.role!=="admin"){U();return}try{const v=await ue.getAdminOverview();if(s)return;if(n=v.stats,i=v.providers??[],Ys(v.config),a==="users"){const L=await ue.getAdminUsers(d);s||(o=L.users)}else if(a==="orders"){const L=await ue.getAdminOrders();s||(p=L.orders)}else if(a==="faq"){const L=await ue.getAdminFaq();s||(y=L.items)}}catch(v){s||F(v instanceof Ee?v.message:"Ошибка загрузки админ-данных")}U()};return V(),()=>{s=!0}}function ur(t,e={}){let a=e.initialTab??"login",s="",n=!1;const i=()=>{t.innerHTML="",document.removeEventListener("keydown",o)},o=u=>{u.key==="Escape"&&i()};document.addEventListener("keydown",o);const d=()=>{var p,h;t.innerHTML=`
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

          ${s?`<div class="form-error" role="alert">${m(s)}</div>`:""}

          <form id="authForm" class="form-stack" novalidate>
            ${a==="register"?`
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
              <input id="authPassword" name="password" type="password" class="form-input" placeholder="Минимум 6 символов" required autocomplete="${a==="login"?"current-password":"new-password"}" />
            </div>

            ${a==="register"?`
              <label class="form-checkbox-row">
                <input id="authAcceptLegal" name="acceptLegal" type="checkbox" />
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
    `,(p=t.querySelector("#closeAuthModalBtn"))==null||p.addEventListener("click",i),(h=t.querySelector("#authModalBackdrop"))==null||h.addEventListener("click",y=>{y.target===y.currentTarget&&i()}),t.querySelectorAll("[data-auth-tab]").forEach(y=>{y.addEventListener("click",()=>{const b=y.dataset.authTab;(b==="login"||b==="register")&&(a=b,s="",d())})}),t.querySelectorAll("a[data-link]").forEach(y=>{y.addEventListener("click",()=>{i()})});const u=t.querySelector("#authForm");u==null||u.addEventListener("submit",async y=>{var G,U,ne,M,A;if(y.preventDefault(),n)return;s="";const b=new FormData(u),E=String(b.get("email")??"").trim(),S=String(b.get("password")??"");if(a==="login"){const B=Wi.safeParse({email:E,password:S});if(!B.success){s=((G=B.error.issues[0])==null?void 0:G.message)??"Проверьте поля формы",d();return}n=!0,d();try{const R=await ue.login(B.data);Ra(R.user),F(`Добро пожаловать, ${R.user.displayName}!`),i(),(U=e.onSuccess)==null||U.call(e)}catch(R){n=!1,s=R instanceof Ee?R.message:"Ошибка авторизации",d()}}else{const B=String(b.get("displayName")??"").trim(),R=((ne=u.querySelector("#authAcceptLegal"))==null?void 0:ne.checked)===!0,V=Hi.safeParse({email:E,password:S,displayName:B,acceptLegal:R});if(!V.success){s=((M=V.error.issues[0])==null?void 0:M.message)??"Проверьте поля формы",d();return}n=!0,d();try{const v=await ue.register(V.data);Ra(v.user),F(`Аккаунт создан! Добро пожаловать, ${v.user.displayName}`),i(),(A=e.onSuccess)==null||A.call(e)}catch(v){n=!1,s=v instanceof Ee?v.message:"Ошибка регистрации",d()}}})};d()}const pr=[{id:"f1",question:"Как рассчитывается стоимость генерации?",answer:"Стоимость считается по формуле X × Кг = Y, где X — количество слов в вашем промпте (с учётом минимального порога), а Кг — коэффициент выбранного формата: стих, песня или видеоклип.",sortOrder:1,isPublished:!0},{id:"f2",question:"Как пополнить баланс на платформе?",answer:"Нажмите «+ Пополнить» в шапке или в личном кабинете, перейдите по защищённой ссылке оплаты и после подтверждения баланс обновится.",sortOrder:2,isPublished:!0},{id:"f3",question:"Чем отличаются режимы «Стих», «Песня» и «Видеоклип»?",answer:"«Стих» создаёт текст с ритмом и рифмой, «Песня» — готовый аудиомикс с вокалом и аранжировкой, а «Видеоклип» добавляет видеоряд и синхронизированные титры.",sortOrder:3,isPublished:!0},{id:"f4",question:"Сколько времени занимает обработка заказа?",answer:"Обычно генерация занимает от 30 секунд до нескольких минут. Готовый материал сразу появляется в Личном кабинете и в библиотеке Студии.",sortOrder:4,isPublished:!0},{id:"f5",question:"Можно ли скорректировать результат или уточнить параметры?",answer:"Да, в Студии доступна монтажная лента для подрезки и редактирования клипа, а также кнопка вызова оператора в Telegram.",sortOrder:5,isPublished:!0},{id:"f6",question:"Где хранятся мои заказы и история списаний?",answer:"Все созданные проекты и операции по балансу сохраняются в вашем Личном кабинете во вкладках «История заказов» и «Пополнения и списания».",sortOrder:6,isPublished:!0}];function mr(t){let e=[],a=!0,s=null,n=!1;const i=()=>{if(n)return;const{publicConfig:d}=N,u=Ae(d.operatorTelegramUrl),p=Ae(d.operatorMaxUrl);t.innerHTML=`
      <main class="stitch-faq-main">
        <h1 class="stitch-faq-h1">Частые<br/>вопросы</h1>

        

        <div class="stitch-faq-grid">
          <div class="stitch-faq-col-left">
            ${a?'<div class="empty-state">Загрузка вопросов...</div>':e.length===0?'<div class="empty-state">Список вопросов пока пуст.</div>':`
                <div class="stitch-faq-list">
                  ${e.map((h,y)=>{const b=s===h.id,E=String(y+1).padStart(2,"0");return`
                        <article class="stitch-faq-item ${b?"is-open":""}">
                          <button type="button" class="stitch-faq-trigger" data-faq-id="${m(h.id)}" aria-expanded="${String(b)}">
                            <span class="stitch-faq-num">${E}</span>
                            <span class="stitch-faq-q">${m(h.question)}</span>
                            <span class="stitch-faq-sign" aria-hidden="true">${b?"−":"+"}</span>
                          </button>
                          <div class="stitch-faq-answer">${m(h.answer)}</div>
                        </article>
                      `}).join("")}
                </div>
              `}
          </div>

          <aside class="stitch-faq-col-right">
            <div class="stitch-faq-operator-island">
              <p>Не знаете, как составить промт? Позовите оператора, и он вам поможет</p>
              <div class="cta-cluster" style="flex-wrap: wrap;">
                ${u?`
                    <a href="${m(u)}" target="_blank" rel="noopener noreferrer" class="btn-pill stitch-faq-op-btn">Написать в Telegram</a>
                    <a href="${m(u)}" target="_blank" rel="noopener noreferrer" class="btn-arrow-disc stitch-faq-op-arrow" aria-label="Написать в Telegram">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
                      </svg>
                    </a>
                  `:""}
                ${p?`<a href="${m(p)}" target="_blank" rel="noopener noreferrer" class="btn-pill stitch-faq-op-btn">Написать в MAX</a>`:""}
                ${!u&&!p?'<a href="/studio" data-link class="btn-pill stitch-faq-op-btn">Открыть студию</a>':""}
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
    `,t.querySelectorAll("[data-faq-id]").forEach(h=>{h.addEventListener("click",()=>{const y=h.dataset.faqId??null;s=s===y?null:y,i()})})};return(async()=>{var d,u;try{const p=await ue.getPublicFaq();if(n)return;e=p.items,s=((d=e[0])==null?void 0:d.id)??null}catch{if(n)return;e=pr,s=((u=e[0])==null?void 0:u.id)??null}finally{n||(a=!1,i())}})(),()=>{n=!0}}const hr=[{freq:1.75,speed:.72,ampScale:.95,phase:0,lineWidth:2.35,alphaDark:.88,alphaLight:.78,stops:["#FFE600","#FF3300","#FF8A00"],stopsLight:["#EAB308","#FF3300","#EA580C"]},{freq:2.35,speed:-.58,ampScale:.74,phase:1.4,lineWidth:1.75,alphaDark:.65,alphaLight:.56,stops:["#FF3300","#FFE600","#FF8A00"],stopsLight:["#FF3300","#D97706","#0B0D12"]},{freq:3.1,speed:.92,ampScale:.56,phase:2.7,lineWidth:1.35,alphaDark:.48,alphaLight:.42,stops:["#FFE600","#FF8A00","#FFFFFF"],stopsLight:["#CA8A04","#FF3300","#3F4654"]},{freq:1.25,speed:-.4,ampScale:1.08,phase:4.1,lineWidth:1.2,alphaDark:.34,alphaLight:.3,stops:["#FF8A00","#FF3300","#FFE600"],stopsLight:["#EA580C","#DC2626","#EAB308"]},{freq:4.05,speed:1.15,ampScale:.38,phase:5.2,lineWidth:1,alphaDark:.28,alphaLight:.24,stops:["#FFFFFF","#FFE600","#FF3300"],stopsLight:["#0B0D12","#D97706","#FF3300"]}];function fr(t){const e=Math.max(0,Math.min(1,t));return 1-Math.pow(1-e,3)}function gr(t){t.querySelectorAll(".stitch-hero-aura-canvas, .stitch-hero-aura-fallback").forEach(f=>f.remove());const a=document.createElement("canvas");a.className="stitch-hero-aura-canvas",a.setAttribute("aria-hidden","true"),t.prepend(a);const s=a.getContext("2d",{alpha:!0});if(!s)return()=>{a.remove()};let n=Pt(),i=0,o=0,d=1,u=0,p=!0,h=!0,y=!1;const b=window.matchMedia("(prefers-reduced-motion: reduce)");let E=b.matches;const S=performance.now();let G=S,U=.5,ne=.5,M=.5,A=.5,B=0,R=0;const V=[],v=()=>{const f=a.getBoundingClientRect();i=Math.max(1,Math.round(f.width)),o=Math.max(1,Math.round(f.height)),d=Math.min(window.devicePixelRatio||1,2),a.width=Math.round(i*d),a.height=Math.round(o*d)},L=f=>{if(y||i<=1||o<=1)return;const le=Math.min(.05,Math.max(.001,(f-G)/1e3));G=f;const Be=1-Math.exp(-le*9);M+=(U-M)*Be,A+=(ne-A)*Be,R+=(B-R)*Be;const he=E?1:fr((f-S)/1200),De=E?0:(f-S)/1e3;for(;V.length>0;){const ie=V[0];if(!ie||f-ie.bornAt<=1400)break;V.shift()}s.save(),s.setTransform(d,0,0,d,0,0),s.clearRect(0,0,i,o);const ce=n==="dark",rt=i*.5,Qe=o*.52,ot=Math.min(92,Math.max(36,o*.165))*he,lt=i*(.34+(M-.5)*.08),ut=o*(.48+(A-.5)*.08),Bt=Math.min(i*.34,o*.68),Ie=s.createRadialGradient(lt,ut,0,lt,ut,Bt);ce?(Ie.addColorStop(0,`rgba(255, 230, 0, ${(.16*he).toFixed(3)})`),Ie.addColorStop(.5,`rgba(255, 138, 0, ${(.065*he).toFixed(3)})`),Ie.addColorStop(1,"rgba(255, 230, 0, 0)")):(Ie.addColorStop(0,`rgba(255, 230, 0, ${(.14*he).toFixed(3)})`),Ie.addColorStop(.5,`rgba(255, 138, 0, ${(.05*he).toFixed(3)})`),Ie.addColorStop(1,"rgba(255, 230, 0, 0)")),s.fillStyle=Ie,s.fillRect(0,0,i,o);const pt=i*(.66+(M-.5)*.08),oe=o*(.52+(A-.5)*.08),be=Math.min(i*.34,o*.66),_e=s.createRadialGradient(pt,oe,0,pt,oe,be);if(ce?(_e.addColorStop(0,`rgba(255, 51, 0, ${(.15*he).toFixed(3)})`),_e.addColorStop(.5,`rgba(255, 138, 0, ${(.055*he).toFixed(3)})`),_e.addColorStop(1,"rgba(255, 51, 0, 0)")):(_e.addColorStop(0,`rgba(255, 51, 0, ${(.095*he).toFixed(3)})`),_e.addColorStop(.5,`rgba(234, 88, 12, ${(.04*he).toFixed(3)})`),_e.addColorStop(1,"rgba(255, 51, 0, 0)")),s.fillStyle=_e,s.fillRect(0,0,i,o),R>.01){const ie=M*i,ye=A*o,Se=Math.min(i,o)*.34,fe=s.createRadialGradient(ie,ye,0,ie,ye,Se);ce?(fe.addColorStop(0,`rgba(255, 230, 0, ${(.16*R).toFixed(3)})`),fe.addColorStop(.45,`rgba(255, 51, 0, ${(.08*R).toFixed(3)})`),fe.addColorStop(1,"rgba(255, 51, 0, 0)")):(fe.addColorStop(0,`rgba(255, 230, 0, ${(.14*R).toFixed(3)})`),fe.addColorStop(.45,`rgba(255, 51, 0, ${(.06*R).toFixed(3)})`),fe.addColorStop(1,"rgba(255, 51, 0, 0)")),s.fillStyle=fe,s.fillRect(0,0,i,o)}const ct=i<560?44:76,Tt=Math.min(i*.82,1080)*he,$t=rt-Tt*.5;s.lineWidth=1;for(let ie=0;ie<=ct;ie+=1){const ye=ie/ct,Se=$t+ye*Tt,fe=Math.sin(ye*Math.PI),Re=Math.abs(ye-M),je=R*Math.exp(-(Re*Re)/.018);let We=0;for(const $e of V){const Q=(f-$e.bornAt)/1e3,Me=Q*.85,Ze=Math.abs(Math.abs(ye-$e.xNorm)-Me);Ze<.08&&(We+=(1-Q/1.4)*Math.cos(Ze/.08*Math.PI*.5)*$e.strength)}const Ge=(6+Math.abs(Math.sin(ye*15+De*1.4)*Math.cos(ye*7-De*.9))*26)*fe*he*(1+je*.95+We*.8);s.strokeStyle=ce?`rgba(255, 255, 255, ${(.12*fe+je*.2).toFixed(3)})`:`rgba(15, 23, 42, ${(.085*fe+je*.14).toFixed(3)})`,s.beginPath(),s.moveTo(Se,Qe-Ge),s.lineTo(Se,Qe+Ge),s.stroke()}const Mt=i<560?96:156,mt=Math.min(i*.92,1280)*he,He=rt-mt*.5;for(const ie of hr){const ye=ce?ie.stops:ie.stopsLight,Se=s.createLinearGradient(He,Qe,He+mt,Qe);Se.addColorStop(0,"rgba(0,0,0,0)"),Se.addColorStop(.16,ye[0]),Se.addColorStop(.5,ye[1]),Se.addColorStop(.84,ye[2]),Se.addColorStop(1,"rgba(0,0,0,0)"),s.save(),s.globalAlpha=(ce?ie.alphaDark:ie.alphaLight)*he,s.strokeStyle=Se,s.lineWidth=ie.lineWidth,s.lineCap="round",s.lineJoin="round",s.beginPath();for(let fe=0;fe<=Mt;fe+=1){const Re=fe/Mt,je=He+Re*mt,We=Math.pow(Math.sin(Re*Math.PI),1.35),Ge=Re-M,$e=R*Math.exp(-(Ge*Ge)/.022),Q=(A-.5)*32*$e;let Me=0;for(const Lt of V){const Qt=(f-Lt.bornAt)/1e3,ea=Qt*.9,ht=Math.abs(Re-Lt.xNorm)-ea;if(Math.abs(ht)<.11){const ta=Math.max(0,1-Qt/1.4);Me+=Math.sin(ht*58)*Math.exp(-(ht*ht)/.0028)*28*ta*Lt.strength}}const Ze=Math.sin(Re*Math.PI*2*ie.freq+De*ie.speed+ie.phase),ga=.42*Math.cos(Re*Math.PI*2*(ie.freq*1.65)-De*ie.speed*1.3+ie.phase),Jt=Qe+(Ze+ga)*ot*ie.ampScale*We*(1+$e*.55)+Q+Me*We;fe===0?s.moveTo(je,Jt):s.lineTo(je,Jt)}s.stroke(),s.restore()}s.restore()},z=f=>{if(!y){if(p&&h&&(L(f),!E)){u=window.requestAnimationFrame(z);return}u=0}},O=()=>{if(!y){if(E){L(performance.now());return}u===0&&p&&h&&(G=performance.now(),u=window.requestAnimationFrame(z))}},w=f=>{const le=a.getBoundingClientRect();le.width<=0||le.height<=0||(U=Math.max(0,Math.min(1,(f.clientX-le.left)/le.width)),ne=Math.max(0,Math.min(1,(f.clientY-le.top)/le.height)),B=1,E&&L(performance.now()))},T=()=>{B=0,E&&L(performance.now())},J=f=>{if(E)return;const le=a.getBoundingClientRect();if(le.width<=0)return;const Be=Math.max(.05,Math.min(.95,(f.clientX-le.left)/le.width));V.push({xNorm:Be,bornAt:performance.now(),strength:1}),O()},I=()=>{n=Pt(),L(performance.now())},q=()=>{p=!document.hidden,p?O():u!==0&&(window.cancelAnimationFrame(u),u=0)},j=f=>{E=f.matches,E&&u!==0&&(window.cancelAnimationFrame(u),u=0),O()},pe=new ResizeObserver(()=>{v(),L(performance.now())});pe.observe(a),pe.observe(t);const K=new IntersectionObserver(f=>{h=f.some(le=>le.isIntersecting),h?O():u!==0&&(window.cancelAnimationFrame(u),u=0)},{threshold:.02});return K.observe(t),t.addEventListener("pointermove",w,{passive:!0}),t.addEventListener("pointerleave",T,{passive:!0}),t.addEventListener("pointerdown",J,{passive:!0}),window.addEventListener(pa,I),document.addEventListener("visibilitychange",q),b.addEventListener("change",j),v(),O(),()=>{y=!0,u!==0&&(window.cancelAnimationFrame(u),u=0),pe.disconnect(),K.disconnect(),t.removeEventListener("pointermove",w),t.removeEventListener("pointerleave",T),t.removeEventListener("pointerdown",J),window.removeEventListener(pa,I),document.removeEventListener("visibilitychange",q),b.removeEventListener("change",j),a.remove()}}function vr(t){let e=!1,a="song",s="Бодрый синти-поп трек про ночной мегаполис",n=null;const i=()=>{const u=t.querySelector("#landingCalcMount");if(!u)return;const p=N.publicConfig.calculator,h=ws(s,a,p);u.innerHTML=`<span class="stitch-calc-formula">${m(h.formulaText)}</span>`},o=()=>{const u=t.querySelector("#landingTariffsMount");if(!u)return;const p=N.publicConfig.calculator,h=p.pricingMode==="fixed",y=b=>h?Le(b):`от ${Le(Math.max(p.minOrderRub,p.minWords*p.wordPrice*b))}`;u.innerHTML=`
      <a href="/studio" data-link class="stitch-island-card is-sand" aria-label="01 Стих">
        <div class="stitch-island-stage">
          <div class="stitch-lyric-paper">
            <div class="stitch-lyric-tag">01 / ЛИРИКА</div>
            <p>В городе белых ночей<br/>звук обретает форму,<br/>каждый аккорд точней,<br/>каждый кадр — как норма.</p>
          </div>
        </div>
        <div class="stitch-island-foot">
          <span>01 СТИХ</span>
          <span>${m(y(p.coefPoem))}</span>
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
          <span>${m(y(p.coefSong))}</span>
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
          <span>${m(y(p.coefClip))}</span>
        </div>
      </a>
    `};return(()=>{if(e)return;const{publicConfig:u}=N,p=Ae(u.operatorTelegramUrl),h=Ae(u.operatorMaxUrl),y=m(u.brandName);t.innerHTML=`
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
            <input id="landingCalcPrompt" type="text" class="stitch-calc-input" value="${m(s)}" placeholder="Опишите сюжет, настроение или повод..." />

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
              ${p?`<a href="${m(p)}" target="_blank" rel="noopener noreferrer" class="btn-pill btn-pill-outline">Позвать оператора в Telegram</a>`:""}
              ${h?`<a href="${m(h)}" target="_blank" rel="noopener noreferrer" class="btn-pill btn-pill-outline">Написать в MAX</a>`:""}
              ${!p&&!h?'<a href="/faq" data-link class="btn-pill btn-pill-outline">Перейти в FAQ</a>':""}
            </div>
          </div>
        </section>
      </main>
    `,o(),i(),t.querySelectorAll("[data-landing-mode]").forEach(S=>{S.addEventListener("click",()=>{const G=S.dataset.landingMode;G&&(a=G,t.querySelectorAll("[data-landing-mode]").forEach(U=>{U.classList.toggle("is-selected",U.dataset.landingMode===G)}),i())})});const b=t.querySelector("#landingCalcPrompt");b==null||b.addEventListener("input",()=>{s=b.value,i()});const E=t.querySelector(".stitch-hero");E&&(n==null||n(),n=gr(E))})(),{refreshConfig:()=>{o(),i()},destroy:()=>{e=!0,n==null||n(),n=null}}}function ds(t,e){const{publicConfig:a}=N,s=a.brandName.trim(),n=a.legalEntity.trim(),i=m(s),o=m(n),u=n.length>0&&n.toLowerCase()!==s.toLowerCase()?`${i} · ${o}`:i,p=m(a.contactEmail),h=Ae(a.operatorTelegramUrl),y=Ae(a.operatorMaxUrl),b=h?`<a href="${m(h)}" target="_blank" rel="noopener noreferrer">${m(h)}</a>`:"Telegram оператора",E=y?`<a href="${m(y)}" target="_blank" rel="noopener noreferrer">MAX оператора</a>`:"",S=E?`${b} или ${E}`:b,G=(a.legalDetails??"").trim(),U=G?`
      <h2>Реквизиты Исполнителя</h2>
      <div class="legal-requisites-box">
        ${G.split(/\r?\n/).map(B=>B.trim()).filter(Boolean).map(B=>`<div>${m(B)}</div>`).join("")}
      </div>
    `:"",ne={terms:"Пользовательское соглашение",privacy:"Политика конфиденциальности",cookies:"Политика использования файлов cookie"},M=(B,R)=>`<a href="/legal/${B}" data-link class="page-tab-btn ${B===e?"is-active":""}" style="display: inline-flex; align-items: center; text-decoration: none;">${R}</a>`,A=e==="terms"?`
        <h2>1. Общие положения</h2>
        <p>Настоящее Пользовательское соглашение регулирует порядок использования онлайн-сервиса <strong>${i}</strong> (далее — «Сервис»), предоставляемого <strong>${o}</strong>.</p>
        <p>Регистрируясь в Сервисе или оформляя заказ на генерацию стихов, песен или видеоклипов, пользователь подтверждает принятие условий настоящего Соглашения в полном объёме.</p>

        <h2>2. Предмет соглашения и порядок расчёта стоимости</h2>
        <p>Сервис предоставляет пользователю доступ к инструментам создания текстовых, музыкальных и видеоматериалов по описанию (промпту).</p>
        <p>Ориентировочная стоимость заказа рассчитывается в студии автоматически до подтверждения: по формуле <strong>X × Кг = Y</strong> (где X — количество слов в промпте с учётом минимального порога, а Кг — коэффициент режима «Стих», «Песня», «Видеоклип») либо по фиксированному тарифу режима, указанному в интерфейсе. Окончательная сумма списания фиксируется сервером в момент создания заказа.</p>

        <h2>3. Порядок оплаты и возврата денежных средств</h2>
        <p>Оплата заказов осуществляется с внутреннего баланса пользователя в российских рублях. При недостаточном балансе пользователь может пополнить его через платёжную форму или обратившись к оператору (${b}).</p>
        <p>Возврат неиспользованного остатка денежных средств на балансе, а также возврат по ошибочным или дублирующим списаниям осуществляется по обращению пользователя в службу поддержки на адрес <a href="mailto:${p}">${p}</a> или через ${b} с указанием email аккаунта, даты и суммы операции. Средства по неисполненным заказам (при техническом сбое со статусом «Ошибка») возвращаются на внутренний баланс или по исходным платёжным реквизитам в течение 3–10 рабочих дней.</p>

        <h2>4. Интеллектуальная собственность и ответственность</h2>
        <p>Пользователь обязуется не использовать Сервис для создания материалов, нарушающих законодательство РФ и права третьих лиц. Администрация Сервиса оставляет за собой право приостановить обслуживание при нарушении условий Соглашения.</p>

        <h2>5. Контакты</h2>
        <p>По всем вопросам работы Сервиса вы можете обратиться по адресу <a href="mailto:${p}">${p}</a> или через ${S}.</p>
        ${U}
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
        <p>Пользователь вправе запросить уточнение или удаление своих персональных данных, направив обращение на <a href="mailto:${p}">${p}</a> или оператору (${S}).</p>
        ${U}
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
        <p>Вопросы по политике cookie можно направлять на <a href="mailto:${p}">${p}</a>.</p>
      `;t.innerHTML=`
    <main class="page-main">
      <div class="page-header">
        <div>
          <h1 class="page-title">${m(ne[e])}</h1>
          <p class="page-subtitle">${u}</p>
        </div>
        <a href="/studio" data-link class="btn btn-ghost">Вернуться в студию</a>
      </div>

      <nav class="legal-nav" aria-label="Юридические документы">
        ${M("terms","Пользовательское соглашение")}
        ${M("privacy","Политика конфиденциальности")}
        ${M("cookies","Политика cookie")}
      </nav>

      <article class="card legal-article">
        ${A}
      </article>
    </main>
  `}si();Yn(document);const An=document.getElementById("app");if(!An)throw new Error("Root #app element not found");An.innerHTML=`
  <div class="studio-shell">
    <div id="headerMount"></div>
    <div id="viewMount" style="display: flex; flex-direction: column; flex: 1; min-height: 0;"></div>
    <div id="footerMount"></div>
  </div>
  <div id="cookieMount"></div>
  <div id="modalMount"></div>
  <div id="toast" class="toast" role="status" aria-live="polite"></div>
`;const br=document.getElementById("headerMount"),st=document.getElementById("viewMount"),yr=document.getElementById("footerMount"),xr=document.getElementById("cookieMount"),Rn=document.getElementById("modalMount");let bt=null,Aa=null,Je=null,ua=null,vn,bn=!1;const On=t=>{var a;const e=((a=t.split("?")[0])==null?void 0:a.split("#")[0])||"/";return e.length>1&&e.endsWith("/")?e.slice(0,-1):e},ys=(t="login")=>{ur(Rn,{initialTab:t})},xs=(t={})=>{hi(Rn,t)},Pn=()=>{mi(br,{onOpenAuth:ys,onOpenTopup:()=>xs(),onNavigate:$s,onSearchInput:t=>{N.studioSearchQuery=t,Je==null||Je.setSearchQuery(t)}}),ci(yr)},wr={"/":"ХитОК! — ИИ-студия стихов, песен и видеоклипов","/studio":"Студия — ХитОК!","/account":"Личный кабинет — ХитОК!","/faq":"FAQ и помощь — ХитОК!","/admin":"Админ-панель — ХитОК!"},fa=t=>{switch(Aa&&(Aa(),Aa=null),bt&&(bt(),bt=null),Je=null,ua=null,N.currentPath=t,document.title=wr[t]??(t.startsWith("/legal/")?"Правовая информация — ХитОК!":"ХитОК! — ИИ-студия стихов, песен и видеоклипов"),Pn(),t){case"/":{const e=vr(st);ua=e,bt=e.destroy;break}case"/studio":{const e=ir(st,{onOpenAuth:ys,onOpenTopup:a=>xs(a?{requiredKopeks:a.requiredKopeks,balanceKopeks:a.balanceKopeks,paymentUrl:a.paymentUrl}:{})});N.studioSearchQuery&&e.setSearchQuery(N.studioSearchQuery),Je=e,bt=e.destroy;break}case"/account":{bt=lr(st,{onOpenAuth:ys,onOpenTopup:()=>xs()});break}case"/faq":{bt=mr(st);break}case"/admin":{bt=dr(st,$s);break}case"/legal/terms":{ds(st,"terms");break}case"/legal/privacy":{ds(st,"privacy");break}case"/legal/cookies":{ds(st,"cookies");break}default:{st.innerHTML=`
        <main class="page-main">
          <div class="card" style="max-width: 520px; margin: 24px auto; text-align: center;">
            <h1 class="page-title" style="font-size: 24px;">Страница не найдена</h1>
            <p class="page-subtitle">Запрошенный адрес не существует.</p>
            <div>
              <a href="/studio" data-link class="btn btn-gold" style="text-decoration: none;">Перейти в студию</a>
            </div>
          </div>
        </main>
      `;break}}Aa=Qn(st)},Ts=()=>{{const t=window.location.hash.replace(/^#/,"");return On(t||"/")}};function $s(t){const e=On(t);if(e===N.currentPath){window.scrollTo({top:0,behavior:"smooth"});return}window.location.hash=`#${e}`,fa(e),window.scrollTo({top:0})}document.addEventListener("click",t=>{const e=t.target,a=e==null?void 0:e.closest("a[data-link]");if(!a||t.metaKey||t.ctrlKey||t.shiftKey||t.altKey||a.target==="_blank")return;const s=a.getAttribute("href");!s||!s.startsWith("/")||(t.preventDefault(),$s(s))});window.addEventListener("popstate",()=>{fa(Ts())});window.addEventListener("hashchange",()=>{const t=Ts();t!==N.currentPath&&fa(t)});ri(t=>{var s;Pn(),Je==null||Je.refreshConfig(),ua==null||ua.refreshConfig();const e=((s=t.user)==null?void 0:s.id)??null;(e!==vn||t.authReady!==bn)&&(vn=e,bn=t.authReady,t.currentPath==="/account"||t.currentPath==="/admin"?fa(t.currentPath):t.currentPath==="/studio"&&(Je==null||Je.refreshAuthState()))});ni(xr);fa(Ts());N.authReady=!0;
