var Bn=Object.defineProperty;var In=(a,e,t)=>e in a?Bn(a,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[e]=t;var Me=(a,e,t)=>In(a,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))s(n);new MutationObserver(n=>{for(const r of n)if(r.type==="childList")for(const l of r.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&s(l)}).observe(document,{childList:!0,subtree:!0});function t(n){const r={};return n.integrity&&(r.integrity=n.integrity),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?r.credentials="include":n.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(n){if(n.ep)return;n.ep=!0;const r=t(n);fetch(n.href,r)}})();const Nn=90,Fa=".ui-press, .ui-switch, .ui-dim, .ui-link";function Un(a,e,t){return a<e?e:a>t?t:a}function jn(a){return!!a.disabled||a.getAttribute("aria-disabled")==="true"}function Fn(a){if(a.classList.contains("ui-press--surface"))return"0.985";const e=a.getBoundingClientRect();return Un(1-8/Math.max(e.width+e.height,1),.9,.985).toFixed(4)}function Fs(a,e,t){if(jn(a))return;const s=a.getBoundingClientRect();a.style.setProperty("--ui-press-scale",Fn(a)),e!==void 0&&t!==void 0&&s.width>0&&s.height>0?(a.style.setProperty("--ui-px",`${((e-s.left)/s.width*100).toFixed(1)}%`),a.style.setProperty("--ui-py",`${((t-s.top)/s.height*100).toFixed(1)}%`)):(a.style.setProperty("--ui-px","50%"),a.style.setProperty("--ui-py","50%")),a._uiPressAt=performance.now(),a._uiPressTimer!==void 0&&window.clearTimeout(a._uiPressTimer),a.setAttribute("data-pressed","")}function Da(a){if(!a||!a.hasAttribute("data-pressed"))return;const e=performance.now()-(a._uiPressAt??0),t=Math.max(0,Nn-e);a._uiPressTimer!==void 0&&window.clearTimeout(a._uiPressTimer),a._uiPressTimer=window.setTimeout(()=>{a.removeAttribute("data-pressed"),a.style.removeProperty("--ui-px"),a.style.removeProperty("--ui-py")},t)}function Ds(a=document){a.querySelectorAll("button, .btn, .btn-pill, .btn-arrow-disc, .stitch-mode-pill, .stitch-faq-trigger, .operator-help-link").forEach(e=>{e.classList.add("ui-press","ui-focus"),(e.classList.contains("btn-gold")||e.classList.contains("btn-pill")||e.classList.contains("btn-arrow-disc")||e.classList.contains("play-btn")||e.classList.contains("balance-topup-btn")||e.classList.contains("operator-help-link"))&&(e.classList.contains("btn-pill-outline")||e.classList.add("ui-press--on-dark"))}),a.querySelectorAll('.stitch-island-card, .track-item, [role="slider"]:not(input)').forEach(e=>{e.classList.add("ui-press","ui-press--surface","ui-focus")}),a.querySelectorAll('a[href^="mailto:"], .cookie-text a, .empty-state a').forEach(e=>{e.classList.add("ui-link","ui-focus")}),a.querySelectorAll(".nav-link, .brand, .footer-links a, .stitch-faq-legal-links a, .user-name-link").forEach(e=>{e.classList.add("ui-dim","ui-focus")}),a.querySelectorAll('input:not([type="checkbox"]):not([type="radio"]):not([type="range"]), textarea, select').forEach(e=>{e.classList.add("ui-field")})}function Dn(a=document){let e=null;const t=u=>{var I;const v=u;if(v.pointerType==="mouse"&&v.button!==0)return;const y=v.target,g=(I=y==null?void 0:y.closest)==null?void 0:I.call(y,Fa);!g||!a.contains(g)||(e=g,Fs(g,v.clientX,v.clientY))},s=()=>{Da(e),e=null},n=u=>{var I;const v=u;if(v.repeat)return;const y=v.target,g=(I=y==null?void 0:y.closest)==null?void 0:I.call(y,Fa);g&&(v.key===" "||v.key==="Enter")&&(v.type==="keydown"?Fs(g):Da(g))},r=u=>{var g;const v=u.target,y=(g=v==null?void 0:v.closest)==null?void 0:g.call(v,Fa);y&&Da(y)};a.addEventListener("pointerdown",t,{passive:!0}),window.addEventListener("pointerup",s,{passive:!0}),window.addEventListener("pointercancel",s,{passive:!0}),a.addEventListener("keydown",n),a.addEventListener("keyup",n),a.addEventListener("focusout",r);let l=!1;const d=document.getElementById("app")??document.body,p=new MutationObserver(()=>{l||(l=!0,requestAnimationFrame(()=>{l=!1,Ds(d)}))});return p.observe(d,{childList:!0,subtree:!0}),Ds(document),()=>{p.disconnect(),a.removeEventListener("pointerdown",t),window.removeEventListener("pointerup",s),window.removeEventListener("pointercancel",s),a.removeEventListener("keydown",n),a.removeEventListener("keyup",n),a.removeEventListener("focusout",r)}}const Vn=[".stitch-calc-section",".stitch-operator-strip",".stitch-faq-item",".stitch-balance-island",".stitch-admin-preview-island"].join(", ");function Zn(a){var n;if(typeof window>"u")return()=>{};const e=Array.from(a.querySelectorAll(Vn));if(e.length===0)return()=>{};if(((n=window.matchMedia)==null?void 0:n.call(window,"(prefers-reduced-motion: reduce)").matches)||typeof IntersectionObserver>"u")return e.forEach(r=>r.classList.add("is-visible")),()=>{};e.forEach(r=>{const l=r.getBoundingClientRect();r.classList.add("zk-reveal"),l.top<window.innerHeight*.96&&r.classList.add("is-visible")});const s=new IntersectionObserver(r=>{for(const l of r)l.isIntersecting&&(l.target.classList.add("is-visible"),s.unobserve(l.target))},{threshold:.08,rootMargin:"0px 0px -24px 0px"});return e.forEach(r=>{r.classList.contains("is-visible")||s.observe(r)}),()=>s.disconnect()}function zn(a){a&&(a.classList.remove("is-spinning"),a.offsetWidth,a.classList.add("is-spinning"))}const un="zvukkadr_theme",Wa="zvukkadr:theme-change";function mn(a){return a==="dark"?"dark":"light"}function Dt(){if(typeof document>"u")return"light";const a=document.documentElement.dataset.theme;if(a==="dark"||a==="light")return a;try{return mn(localStorage.getItem(un))}catch{return"light"}}function Hn(a){const e=mn(a);typeof document<"u"&&(document.documentElement.dataset.theme=e,document.documentElement.style.colorScheme=e);try{localStorage.setItem(un,e)}catch{}typeof window<"u"&&window.dispatchEvent(new CustomEvent(Wa,{detail:e}))}function Wn(){const a=Dt()==="dark"?"light":"dark";return Hn(a),a}function Gn(){const a=Dt();return typeof document<"u"&&(document.documentElement.dataset.theme=a,document.documentElement.style.colorScheme=a),a}const Vs="zk_cookie_accepted";function Kn(a){let e=!1;try{e=localStorage.getItem(Vs)==="1"}catch{e=!1}if(e){a.innerHTML="";return}a.innerHTML=`
    <div id="cookieBanner" class="cookie-banner" role="region" aria-label="Уведомление об использовании cookie">
      <div class="cookie-text">
        Мы используем технические cookie-файлы для работы авторизации и сохранения настроек студии.
        Подробнее в <a href="/legal/cookies" data-link>Политике cookie</a>.
      </div>
      <button id="acceptCookieBtn" type="button" class="btn btn-gold">Принять</button>
    </div>
  `;const t=a.querySelector("#acceptCookieBtn"),s=a.querySelector("#cookieBanner");t==null||t.addEventListener("click",()=>{try{localStorage.setItem(Vs,"1")}catch{}s==null||s.classList.add("is-hidden")})}class ke extends Error{constructor(t,s,n="API_ERROR",r=null){super(s);Me(this,"status");Me(this,"code");Me(this,"insufficientBalance");this.name="ApiError",this.status=t,this.code=n,this.insufficientBalance=r}}async function de(a,e){const t=new Headers(e==null?void 0:e.headers);(e==null?void 0:e.body)!==void 0&&!t.has("Content-Type")&&t.set("Content-Type","application/json");const s=await fetch(a,{...e,headers:t,credentials:"include"}),n=await s.text();let r=null;if(n)try{r=JSON.parse(n)}catch{r=null}if(!s.ok){const l=r&&typeof r=="object"?r:{},d=typeof l.error=="string"?l.error:"API_ERROR";if(s.status===402&&d==="INSUFFICIENT_BALANCE"){const u={error:"INSUFFICIENT_BALANCE",message:typeof l.message=="string"?l.message:"Недостаточно средств на балансе",requiredKopeks:typeof l.requiredKopeks=="number"?l.requiredKopeks:0,balanceKopeks:typeof l.balanceKopeks=="number"?l.balanceKopeks:0,paymentUrl:typeof l.paymentUrl=="string"?l.paymentUrl:""};throw new ke(s.status,u.message,d,u)}let p=typeof l.message=="string"?l.message:`Ошибка сервера (${s.status})`;if(Array.isArray(l.issues)&&l.issues.length>0){const u=l.issues[0];u&&typeof u.message=="string"&&(p=u.message)}throw new ke(s.status,p,d)}return r}const le={getPublicConfig(){return de("/api/public/config")},getPublicFaq(){return de("/api/public/faq")},register(a){return de("/api/auth/register",{method:"POST",body:JSON.stringify(a)})},login(a){return de("/api/auth/login",{method:"POST",body:JSON.stringify(a)})},logout(){return de("/api/auth/logout",{method:"POST"})},getMe(){return de("/api/auth/me")},changePassword(a){return de("/api/auth/change-password",{method:"POST",body:JSON.stringify(a)})},getOrders(){return de("/api/orders")},getOrderById(a){return de(`/api/orders/${encodeURIComponent(a)}`)},createOrder(a){return de("/api/orders",{method:"POST",body:JSON.stringify(a)})},getWalletTransactions(){return de("/api/wallet/transactions")},getAdminOverview(){return de("/api/admin/overview")},updateAdminSettings(a){return de("/api/admin/settings",{method:"PUT",body:JSON.stringify(a)})},updateAdminCalculator(a){return de("/api/admin/calculator",{method:"PUT",body:JSON.stringify(a)})},getAdminUsers(a=""){const e=new URLSearchParams({search:a});return de(`/api/admin/users?${e.toString()}`)},adjustUserBalance(a,e){return de(`/api/admin/users/${encodeURIComponent(a)}/balance`,{method:"POST",body:JSON.stringify(e)})},getAdminOrders(){return de("/api/admin/orders")},updateAdminOrder(a,e){return de(`/api/admin/orders/${encodeURIComponent(a)}`,{method:"PATCH",body:JSON.stringify(e)})},retryAdminOrder(a){return de(`/api/admin/orders/${encodeURIComponent(a)}/retry`,{method:"POST"})},getAdminFaq(){return de("/api/admin/faq")},createAdminFaq(a){return de("/api/admin/faq",{method:"POST",body:JSON.stringify(a)})},updateAdminFaq(a,e){return de(`/api/admin/faq/${encodeURIComponent(a)}`,{method:"PUT",body:JSON.stringify(e)})},deleteAdminFaq(a){return de(`/api/admin/faq/${encodeURIComponent(a)}`,{method:"DELETE"})},getAdminAudit(){return de("/api/admin/audit")}},Xn={brandName:"ХитОК!",operatorTelegramUrl:"https://t.me/avironn",operatorMaxUrl:"https://max.ru/u/f9LHodD0cOKCd5MUdF3pBLEXHaqIu0XyOGCHhPDQyq4bwr4HECx_B5M_Uec",paymentUrl:"https://t.me/avironn",paymentHint:"Перейдите по ссылке оплаты или напишите оператору в Telegram / MAX, указав email вашего аккаунта для зачисления баланса.",contactEmail:"527175@mail.ru",legalEntity:"ИП Филиппов Валерий Алексеевич (ИНН 434545299107)",legalDetails:["Полное наименование: Индивидуальный предприниматель Филиппов Валерий Алексеевич","ИНН: 434545299107","Юридический адрес: 610048, г. Киров, ул. Воровского, д. 169, кв. 92","Расчётный счёт: 40802 810 2 0013 0010380","Банк: АО КБ «ХЛЫНОВ»","БИК: 043304711","Корр. счёт банка: 30101810100000000711","Юридический адрес банка: 610002, г. Киров, ул. Успенская, д. 40","Контактный email: 527175@mail.ru"].join(`
`),generationMode:"stub",calculator:{pricingMode:"per_word",wordPrice:1,minWords:5,minOrderRub:50,maxOrderRub:0,coefPoem:10,coefSong:25,coefClip:60,updatedAt:0}},Ga=new Set,N={publicConfig:Xn,user:null,authReady:!1,currentPath:window.location.pathname||"/",studioSearchQuery:""};function Yn(a){return Ga.add(a),()=>{Ga.delete(a)}}function ha(){for(const a of Ga)a(N)}function oa(a){N.user=a,N.authReady=!0,ha()}function Zs(a){N.publicConfig=a,ha()}async function Qn(){try{const a=await le.getPublicConfig();N.publicConfig=a,ha()}catch{}}async function zs(){try{const a=await le.getMe();N.user=a.user}catch{N.user=null}finally{N.authReady=!0,ha()}}function m(a){return a.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function we(a){if(!a)return null;const e=a.trim();if(!e)return null;try{const t=new URL(e);return t.protocol==="https:"||t.protocol==="http:"?t.toString():null}catch{return null}}function pn(a){if(!a)return null;const e=a.trim();return e?/^\/api\/media\/[A-Za-z0-9_-]+(?:\?download=1)?$/.test(e)?e:we(e):null}function Ie(a){const e=Math.max(0,Math.floor(a)),t=Math.floor(e/60),s=e%60;return`${String(t).padStart(2,"0")}:${String(s).padStart(2,"0")}`}function Jn(a){const e=Math.max(0,a),t=Math.floor(e/60),s=Math.floor(e%60),n=Math.floor(e%1*24);return`${String(t).padStart(2,"0")}:${String(s).padStart(2,"0")}:${String(n).padStart(2,"0")}`}function jt(a){const e=a<1e12?a*1e3:a,t=new Date(e);return Number.isNaN(t.getTime())?"—":t.toLocaleString("ru-RU",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"})}let ra=null;function B(a){const e=document.getElementById("toast");e&&(e.textContent=a,e.classList.add("is-visible"),ra!==null&&clearTimeout(ra),ra=setTimeout(()=>{e.classList.remove("is-visible"),ra=null},3200))}function er(a){const{publicConfig:e}=N,t=e.brandName.trim(),s=e.legalEntity.trim(),n=m(t),r=m(s),l=s.length>0&&s.toLowerCase()!==t.toLowerCase(),d=m(e.contactEmail),p=we(e.operatorTelegramUrl),u=we(e.operatorMaxUrl);a.innerHTML=`
    <footer class="site-footer">
      <div class="site-footer-inner">
        <div>
          <strong>${n}</strong>${l?` · ${r}`:""}
          ${d?` · <a href="mailto:${d}" style="color: var(--text-secondary); text-decoration: none;">${d}</a>`:""}
        </div>

        <nav class="footer-links" aria-label="Ссылки подвала">
          <a href="/faq" data-link>FAQ</a>
          <a href="/legal/terms" data-link>Пользовательское соглашение</a>
          <a href="/legal/privacy" data-link>Политика конфиденциальности</a>
          <a href="/legal/cookies" data-link>Политика cookie</a>
          ${p?`<a href="${m(p)}" target="_blank" rel="noopener noreferrer">Telegram оператора</a>`:""}
          ${u?`<a href="${m(u)}" target="_blank" rel="noopener noreferrer">MAX оператора</a>`:""}
        </nav>
      </div>
    </footer>
  `}const tr={poem:"Стих",song:"Песня",clip:"Видеоклип"};function la(a){return tr[a]}function ar(a,e){switch(a){case"poem":return e.coefPoem;case"song":return e.coefSong;case"clip":return e.coefClip}}function sr(a){const e=a.trim();if(!e)return 0;const t=e.match(/[\p{L}\p{N}]+(?:[-'][\p{L}\p{N}]+)*/gu);return t?t.length:0}function ns(a,e,t){const s=t.pricingMode??"per_word",n=sr(a),r=n===0?0:Math.max(t.minWords,n),l=ar(e,t),d=t.wordPrice;if(s==="fixed"){let E=Math.max(t.minOrderRub,Math.round(l*100)/100);t.maxOrderRub>0&&(E=Math.min(t.maxOrderRub,E));const Y=Math.round(E*100);return{pricingMode:s,rawWords:n,effectiveWords:r,coef:l,wordPrice:d,totalRub:E,totalKopeks:Y,formulaText:`Фикс: ${ge(E)}`}}if(r===0)return{pricingMode:s,rawWords:0,effectiveWords:0,coef:l,wordPrice:d,totalRub:0,totalKopeks:0,formulaText:`0 × ${l} = 0 ₽`};const p=r*d*l,u=Math.round(p*100)/100;let v=Math.max(t.minOrderRub,u);t.maxOrderRub>0&&(v=Math.min(t.maxOrderRub,v));const y=Math.round(v*100),I=`${d===1?`${r}`:`${r} × ${d}`} × ${l} = ${ge(v)}`;return{pricingMode:s,rawWords:n,effectiveWords:r,coef:l,wordPrice:d,totalRub:v,totalKopeks:y,formulaText:I}}function ge(a){const e=Math.abs(a-Math.round(a))>.001;return a.toLocaleString("ru-RU",{minimumFractionDigits:e?2:0,maximumFractionDigits:2})+" ₽"}function nr(a,e){const{publicConfig:t,user:s,currentPath:n,studioSearchQuery:r}=N,l=m(t.brandName),d=n==="/studio",p=(s==null?void 0:s.role)==="admin",u=(F,q,G="")=>`<a href="${F}" data-link class="nav-link ${G} ${n===F?"is-active":""}">${q}</a>`,v=s?ge(s.balanceRub):"0 ₽";a.innerHTML=`
    <header class="topbar">
      <div class="topbar-left">
        <a class="brand" href="/" data-link aria-label="${l}">
          <span class="brand-name">${l}</span>
        </a>

        <nav class="topbar-nav" aria-label="Основная навигация">
          ${u("/","главная")}
          ${u("/studio","студия")}
          ${u("/account","кабинет")}
          ${u("/faq","faq")}
          ${p?u("/admin","админ","nav-link-admin"):""}
        </nav>
      </div>

      ${d?`
        <div class="topbar-search">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input id="trackSearchInput" type="search" value="${m(r)}" placeholder="Поиск треков, жанров, текста..." autocomplete="off" aria-label="Поиск по библиотеке треков" />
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
          <strong id="headerBalanceAmount">${m(v)}</strong>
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
        <span>Баланс: <strong>${m(v)}</strong></span>
        <button id="mobileTopupBtn" type="button" class="balance-topup-btn">+ Пополнить</button>
      </div>
      ${u("/","Главная")}
      ${u("/studio","Студия")}
      ${u("/account","Личный кабинет")}
      ${u("/faq","FAQ")}
      ${p?u("/admin","Админ-панель","nav-link-admin"):""}
    </div>
  `;const y=a.querySelector("#headerTopupBtn");y==null||y.addEventListener("click",()=>{if(!N.user){e.onOpenAuth("login");return}e.onOpenTopup()});const g=a.querySelector("#headerLoginBtn");g==null||g.addEventListener("click",()=>e.onOpenAuth("login"));const I=a.querySelector("#headerLoginArrowBtn");I==null||I.addEventListener("click",()=>e.onOpenAuth("login"));const E=a.querySelector("#headerLogoutBtn");E==null||E.addEventListener("click",async()=>{try{await le.logout(),oa(null),B("Вы вышли из аккаунта"),(N.currentPath==="/account"||N.currentPath==="/admin")&&e.onNavigate("/")}catch{B("Не удалось выйти из аккаунта")}});const Y=a.querySelector("#trackSearchInput");Y&&e.onSearchInput&&Y.addEventListener("input",()=>{var F;(F=e.onSearchInput)==null||F.call(e,Y.value)});const j=a.querySelector("#mobileMenuBtn"),re=a.querySelector("#mobileDrawer");j==null||j.addEventListener("click",()=>{const F=(re==null?void 0:re.classList.toggle("is-open"))??!1;j.setAttribute("aria-expanded",String(F))});const P=a.querySelector("#mobileTopupBtn");P==null||P.addEventListener("click",()=>{if(re==null||re.classList.remove("is-open"),j==null||j.setAttribute("aria-expanded","false"),!N.user){e.onOpenAuth("login");return}e.onOpenTopup()});const R=a.querySelector("#themeToggleBtn");R==null||R.addEventListener("click",()=>{const F=Wn();R.setAttribute("aria-pressed",String(F==="dark")),zn(R)})}function rr(a,e={}){var g,I;const{publicConfig:t,user:s}=N,n=e.paymentUrl||t.paymentUrl,r=we(n),l=we(t.operatorTelegramUrl),d=we(t.operatorMaxUrl),p=e.balanceKopeks!==void 0?e.balanceKopeks/100:(s==null?void 0:s.balanceRub)??0,u=e.requiredKopeks!==void 0?e.requiredKopeks/100:null;a.innerHTML=`
    <div id="topupModalBackdrop" class="modal-backdrop is-open" role="dialog" aria-modal="true" aria-labelledby="topupModalTitle">
      <div class="modal-dialog modal-dialog-sm">
        <div class="modal-head">
          <div>
            <h2 id="topupModalTitle">Пополнение баланса</h2>
            <p>Текущий баланс: <strong>${m(ge(p))}</strong></p>
          </div>
          <button id="closeTopupModalBtn" type="button" class="modal-close" aria-label="Закрыть окно">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        ${u!==null?`<div class="form-error">Для этого заказа требуется ${m(ge(u))}. Пополните баланс, чтобы продолжить.</div>`:""}

        <div class="card" style="padding: 14px; gap: 10px; background: var(--bg-elevated);">
          <div style="font-size: 13px; color: var(--text-secondary); line-height: 1.5;">
            ${m(t.paymentHint)}
          </div>
        </div>

        <div class="form-stack">
          ${r?`<a href="${m(r)}" target="_blank" rel="noopener noreferrer" class="btn-generate" style="text-decoration: none;">Перейти к оплате</a>`:""}
          ${l?`<a href="${m(l)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost" style="text-decoration: none; height: 40px;">Написать оператору в Telegram</a>`:""}
          ${d?`<a href="${m(d)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost" style="text-decoration: none; height: 40px;">Написать оператору в MAX</a>`:""}
        </div>
      </div>
    </div>
  `;const v=()=>{a.innerHTML="",document.removeEventListener("keydown",y)},y=E=>{E.key==="Escape"&&v()};document.addEventListener("keydown",y),(g=a.querySelector("#closeTopupModalBtn"))==null||g.addEventListener("click",v),(I=a.querySelector("#topupModalBackdrop"))==null||I.addEventListener("click",E=>{E.target===E.currentTarget&&v()})}var ee;(function(a){a.assertEqual=n=>{};function e(n){}a.assertIs=e;function t(n){throw new Error}a.assertNever=t,a.arrayToEnum=n=>{const r={};for(const l of n)r[l]=l;return r},a.getValidEnumValues=n=>{const r=a.objectKeys(n).filter(d=>typeof n[n[d]]!="number"),l={};for(const d of r)l[d]=n[d];return a.objectValues(l)},a.objectValues=n=>a.objectKeys(n).map(function(r){return n[r]}),a.objectKeys=typeof Object.keys=="function"?n=>Object.keys(n):n=>{const r=[];for(const l in n)Object.prototype.hasOwnProperty.call(n,l)&&r.push(l);return r},a.find=(n,r)=>{for(const l of n)if(r(l))return l},a.isInteger=typeof Number.isInteger=="function"?n=>Number.isInteger(n):n=>typeof n=="number"&&Number.isFinite(n)&&Math.floor(n)===n;function s(n,r=" | "){return n.map(l=>typeof l=="string"?`'${l}'`:l).join(r)}a.joinValues=s,a.jsonStringifyReplacer=(n,r)=>typeof r=="bigint"?r.toString():r})(ee||(ee={}));var Hs;(function(a){a.mergeShapes=(e,t)=>({...e,...t})})(Hs||(Hs={}));const S=ee.arrayToEnum(["string","nan","number","integer","float","boolean","date","bigint","symbol","function","undefined","null","array","object","unknown","promise","void","never","map","set"]),Ke=a=>{switch(typeof a){case"undefined":return S.undefined;case"string":return S.string;case"number":return Number.isNaN(a)?S.nan:S.number;case"boolean":return S.boolean;case"function":return S.function;case"bigint":return S.bigint;case"symbol":return S.symbol;case"object":return Array.isArray(a)?S.array:a===null?S.null:a.then&&typeof a.then=="function"&&a.catch&&typeof a.catch=="function"?S.promise:typeof Map<"u"&&a instanceof Map?S.map:typeof Set<"u"&&a instanceof Set?S.set:typeof Date<"u"&&a instanceof Date?S.date:S.object;default:return S.unknown}},b=ee.arrayToEnum(["invalid_type","invalid_literal","custom","invalid_union","invalid_union_discriminator","invalid_enum_value","unrecognized_keys","invalid_arguments","invalid_return_type","invalid_date","invalid_string","too_small","too_big","invalid_intersection_types","not_multiple_of","not_finite"]);class De extends Error{get errors(){return this.issues}constructor(e){super(),this.issues=[],this.addIssue=s=>{this.issues=[...this.issues,s]},this.addIssues=(s=[])=>{this.issues=[...this.issues,...s]};const t=new.target.prototype;Object.setPrototypeOf?Object.setPrototypeOf(this,t):this.__proto__=t,this.name="ZodError",this.issues=e}format(e){const t=e||function(r){return r.message},s={_errors:[]},n=r=>{for(const l of r.issues)if(l.code==="invalid_union")l.unionErrors.map(n);else if(l.code==="invalid_return_type")n(l.returnTypeError);else if(l.code==="invalid_arguments")n(l.argumentsError);else if(l.path.length===0)s._errors.push(t(l));else{let d=s,p=0;for(;p<l.path.length;){const u=l.path[p];p===l.path.length-1?(d[u]=d[u]||{_errors:[]},d[u]._errors.push(t(l))):d[u]=d[u]||{_errors:[]},d=d[u],p++}}};return n(this),s}static assert(e){if(!(e instanceof De))throw new Error(`Not a ZodError: ${e}`)}toString(){return this.message}get message(){return JSON.stringify(this.issues,ee.jsonStringifyReplacer,2)}get isEmpty(){return this.issues.length===0}flatten(e=t=>t.message){const t={},s=[];for(const n of this.issues)if(n.path.length>0){const r=n.path[0];t[r]=t[r]||[],t[r].push(e(n))}else s.push(e(n));return{formErrors:s,fieldErrors:t}}get formErrors(){return this.flatten()}}De.create=a=>new De(a);const Ka=(a,e)=>{let t;switch(a.code){case b.invalid_type:a.received===S.undefined?t="Required":t=`Expected ${a.expected}, received ${a.received}`;break;case b.invalid_literal:t=`Invalid literal value, expected ${JSON.stringify(a.expected,ee.jsonStringifyReplacer)}`;break;case b.unrecognized_keys:t=`Unrecognized key(s) in object: ${ee.joinValues(a.keys,", ")}`;break;case b.invalid_union:t="Invalid input";break;case b.invalid_union_discriminator:t=`Invalid discriminator value. Expected ${ee.joinValues(a.options)}`;break;case b.invalid_enum_value:t=`Invalid enum value. Expected ${ee.joinValues(a.options)}, received '${a.received}'`;break;case b.invalid_arguments:t="Invalid function arguments";break;case b.invalid_return_type:t="Invalid function return type";break;case b.invalid_date:t="Invalid date";break;case b.invalid_string:typeof a.validation=="object"?"includes"in a.validation?(t=`Invalid input: must include "${a.validation.includes}"`,typeof a.validation.position=="number"&&(t=`${t} at one or more positions greater than or equal to ${a.validation.position}`)):"startsWith"in a.validation?t=`Invalid input: must start with "${a.validation.startsWith}"`:"endsWith"in a.validation?t=`Invalid input: must end with "${a.validation.endsWith}"`:ee.assertNever(a.validation):a.validation!=="regex"?t=`Invalid ${a.validation}`:t="Invalid";break;case b.too_small:a.type==="array"?t=`Array must contain ${a.exact?"exactly":a.inclusive?"at least":"more than"} ${a.minimum} element(s)`:a.type==="string"?t=`String must contain ${a.exact?"exactly":a.inclusive?"at least":"over"} ${a.minimum} character(s)`:a.type==="number"?t=`Number must be ${a.exact?"exactly equal to ":a.inclusive?"greater than or equal to ":"greater than "}${a.minimum}`:a.type==="bigint"?t=`Number must be ${a.exact?"exactly equal to ":a.inclusive?"greater than or equal to ":"greater than "}${a.minimum}`:a.type==="date"?t=`Date must be ${a.exact?"exactly equal to ":a.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(a.minimum))}`:t="Invalid input";break;case b.too_big:a.type==="array"?t=`Array must contain ${a.exact?"exactly":a.inclusive?"at most":"less than"} ${a.maximum} element(s)`:a.type==="string"?t=`String must contain ${a.exact?"exactly":a.inclusive?"at most":"under"} ${a.maximum} character(s)`:a.type==="number"?t=`Number must be ${a.exact?"exactly":a.inclusive?"less than or equal to":"less than"} ${a.maximum}`:a.type==="bigint"?t=`BigInt must be ${a.exact?"exactly":a.inclusive?"less than or equal to":"less than"} ${a.maximum}`:a.type==="date"?t=`Date must be ${a.exact?"exactly":a.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(a.maximum))}`:t="Invalid input";break;case b.custom:t="Invalid input";break;case b.invalid_intersection_types:t="Intersection results could not be merged";break;case b.not_multiple_of:t=`Number must be a multiple of ${a.multipleOf}`;break;case b.not_finite:t="Number must be finite";break;default:t=e.defaultError,ee.assertNever(a)}return{message:t}};let ir=Ka;function or(){return ir}const lr=a=>{const{data:e,path:t,errorMaps:s,issueData:n}=a,r=[...t,...n.path||[]],l={...n,path:r};if(n.message!==void 0)return{...n,path:r,message:n.message};let d="";const p=s.filter(u=>!!u).slice().reverse();for(const u of p)d=u(l,{data:e,defaultError:d}).message;return{...n,path:r,message:d}};function w(a,e){const t=or(),s=lr({issueData:e,data:a.data,path:a.path,errorMaps:[a.common.contextualErrorMap,a.schemaErrorMap,t,t===Ka?void 0:Ka].filter(n=>!!n)});a.common.issues.push(s)}class Ae{constructor(){this.value="valid"}dirty(){this.value==="valid"&&(this.value="dirty")}abort(){this.value!=="aborted"&&(this.value="aborted")}static mergeArray(e,t){const s=[];for(const n of t){if(n.status==="aborted")return D;n.status==="dirty"&&e.dirty(),s.push(n.value)}return{status:e.value,value:s}}static async mergeObjectAsync(e,t){const s=[];for(const n of t){const r=await n.key,l=await n.value;s.push({key:r,value:l})}return Ae.mergeObjectSync(e,s)}static mergeObjectSync(e,t){const s={};for(const n of t){const{key:r,value:l}=n;if(r.status==="aborted"||l.status==="aborted")return D;r.status==="dirty"&&e.dirty(),l.status==="dirty"&&e.dirty(),r.value!=="__proto__"&&(typeof l.value<"u"||n.alwaysSet)&&(s[r.value]=l.value)}return{status:e.value,value:s}}}const D=Object.freeze({status:"aborted"}),Ut=a=>({status:"dirty",value:a}),Le=a=>({status:"valid",value:a}),Ws=a=>a.status==="aborted",Gs=a=>a.status==="dirty",$t=a=>a.status==="valid",ca=a=>typeof Promise<"u"&&a instanceof Promise;var C;(function(a){a.errToObj=e=>typeof e=="string"?{message:e}:e||{},a.toString=e=>typeof e=="string"?e:e==null?void 0:e.message})(C||(C={}));class Je{constructor(e,t,s,n){this._cachedPath=[],this.parent=e,this.data=t,this._path=s,this._key=n}get path(){return this._cachedPath.length||(Array.isArray(this._key)?this._cachedPath.push(...this._path,...this._key):this._cachedPath.push(...this._path,this._key)),this._cachedPath}}const Ks=(a,e)=>{if($t(e))return{success:!0,data:e.value};if(!a.common.issues.length)throw new Error("Validation failed but no issues detected.");return{success:!1,get error(){if(this._error)return this._error;const t=new De(a.common.issues);return this._error=t,this._error}}};function Z(a){if(!a)return{};const{errorMap:e,invalid_type_error:t,required_error:s,description:n}=a;if(e&&(t||s))throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);return e?{errorMap:e,description:n}:{errorMap:(l,d)=>{const{message:p}=a;return l.code==="invalid_enum_value"?{message:p??d.defaultError}:typeof d.data>"u"?{message:p??s??d.defaultError}:l.code!=="invalid_type"?{message:d.defaultError}:{message:p??t??d.defaultError}},description:n}}class X{get description(){return this._def.description}_getType(e){return Ke(e.data)}_getOrReturnCtx(e,t){return t||{common:e.parent.common,data:e.data,parsedType:Ke(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}_processInputParams(e){return{status:new Ae,ctx:{common:e.parent.common,data:e.data,parsedType:Ke(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}}_parseSync(e){const t=this._parse(e);if(ca(t))throw new Error("Synchronous parse encountered promise.");return t}_parseAsync(e){const t=this._parse(e);return Promise.resolve(t)}parse(e,t){const s=this.safeParse(e,t);if(s.success)return s.data;throw s.error}safeParse(e,t){const s={common:{issues:[],async:(t==null?void 0:t.async)??!1,contextualErrorMap:t==null?void 0:t.errorMap},path:(t==null?void 0:t.path)||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:Ke(e)},n=this._parseSync({data:e,path:s.path,parent:s});return Ks(s,n)}"~validate"(e){var s,n;const t={common:{issues:[],async:!!this["~standard"].async},path:[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:Ke(e)};if(!this["~standard"].async)try{const r=this._parseSync({data:e,path:[],parent:t});return $t(r)?{value:r.value}:{issues:t.common.issues}}catch(r){(n=(s=r==null?void 0:r.message)==null?void 0:s.toLowerCase())!=null&&n.includes("encountered")&&(this["~standard"].async=!0),t.common={issues:[],async:!0}}return this._parseAsync({data:e,path:[],parent:t}).then(r=>$t(r)?{value:r.value}:{issues:t.common.issues})}async parseAsync(e,t){const s=await this.safeParseAsync(e,t);if(s.success)return s.data;throw s.error}async safeParseAsync(e,t){const s={common:{issues:[],contextualErrorMap:t==null?void 0:t.errorMap,async:!0},path:(t==null?void 0:t.path)||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:Ke(e)},n=this._parse({data:e,path:s.path,parent:s}),r=await(ca(n)?n:Promise.resolve(n));return Ks(s,r)}refine(e,t){const s=n=>typeof t=="string"||typeof t>"u"?{message:t}:typeof t=="function"?t(n):t;return this._refinement((n,r)=>{const l=e(n),d=()=>r.addIssue({code:b.custom,...s(n)});return typeof Promise<"u"&&l instanceof Promise?l.then(p=>p?!0:(d(),!1)):l?!0:(d(),!1)})}refinement(e,t){return this._refinement((s,n)=>e(s)?!0:(n.addIssue(typeof t=="function"?t(s,n):t),!1))}_refinement(e){return new At({schema:this,typeName:V.ZodEffects,effect:{type:"refinement",refinement:e}})}superRefine(e){return this._refinement(e)}constructor(e){this.spa=this.safeParseAsync,this._def=e,this.parse=this.parse.bind(this),this.safeParse=this.safeParse.bind(this),this.parseAsync=this.parseAsync.bind(this),this.safeParseAsync=this.safeParseAsync.bind(this),this.spa=this.spa.bind(this),this.refine=this.refine.bind(this),this.refinement=this.refinement.bind(this),this.superRefine=this.superRefine.bind(this),this.optional=this.optional.bind(this),this.nullable=this.nullable.bind(this),this.nullish=this.nullish.bind(this),this.array=this.array.bind(this),this.promise=this.promise.bind(this),this.or=this.or.bind(this),this.and=this.and.bind(this),this.transform=this.transform.bind(this),this.brand=this.brand.bind(this),this.default=this.default.bind(this),this.catch=this.catch.bind(this),this.describe=this.describe.bind(this),this.pipe=this.pipe.bind(this),this.readonly=this.readonly.bind(this),this.isNullable=this.isNullable.bind(this),this.isOptional=this.isOptional.bind(this),this["~standard"]={version:1,vendor:"zod",validate:t=>this["~validate"](t)}}optional(){return Ye.create(this,this._def)}nullable(){return Mt.create(this,this._def)}nullish(){return this.nullable().optional()}array(){return Ue.create(this)}promise(){return pa.create(this,this._def)}or(e){return ua.create([this,e],this._def)}and(e){return ma.create(this,e,this._def)}transform(e){return new At({...Z(this._def),schema:this,typeName:V.ZodEffects,effect:{type:"transform",transform:e}})}default(e){const t=typeof e=="function"?e:()=>e;return new Ja({...Z(this._def),innerType:this,defaultValue:t,typeName:V.ZodDefault})}brand(){return new Lr({typeName:V.ZodBranded,type:this,...Z(this._def)})}catch(e){const t=typeof e=="function"?e:()=>e;return new es({...Z(this._def),innerType:this,catchValue:t,typeName:V.ZodCatch})}describe(e){const t=this.constructor;return new t({...this._def,description:e})}pipe(e){return rs.create(this,e)}readonly(){return ts.create(this)}isOptional(){return this.safeParse(void 0).success}isNullable(){return this.safeParse(null).success}}const cr=/^c[^\s-]{8,}$/i,dr=/^[0-9a-z]+$/,ur=/^[0-9A-HJKMNP-TV-Z]{26}$/i,mr=/^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,pr=/^[a-z0-9_-]{21}$/i,fr=/^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/,hr=/^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,vr=/^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i,gr="^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";let Va;const br=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,yr=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/,xr=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/,kr=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,wr=/^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,_r=/^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/,fn="((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",Tr=new RegExp(`^${fn}$`);function hn(a){let e="[0-5]\\d";a.precision?e=`${e}\\.\\d{${a.precision}}`:a.precision==null&&(e=`${e}(\\.\\d+)?`);const t=a.precision?"+":"?";return`([01]\\d|2[0-3]):[0-5]\\d(:${e})${t}`}function Sr(a){return new RegExp(`^${hn(a)}$`)}function $r(a){let e=`${fn}T${hn(a)}`;const t=[];return t.push(a.local?"Z?":"Z"),a.offset&&t.push("([+-]\\d{2}:?\\d{2})"),e=`${e}(${t.join("|")})`,new RegExp(`^${e}$`)}function Cr(a,e){return!!((e==="v4"||!e)&&br.test(a)||(e==="v6"||!e)&&xr.test(a))}function Er(a,e){if(!fr.test(a))return!1;try{const[t]=a.split(".");if(!t)return!1;const s=t.replace(/-/g,"+").replace(/_/g,"/").padEnd(t.length+(4-t.length%4)%4,"="),n=JSON.parse(atob(s));return!(typeof n!="object"||n===null||"typ"in n&&(n==null?void 0:n.typ)!=="JWT"||!n.alg||e&&n.alg!==e)}catch{return!1}}function Ar(a,e){return!!((e==="v4"||!e)&&yr.test(a)||(e==="v6"||!e)&&kr.test(a))}class Xe extends X{_parse(e){if(this._def.coerce&&(e.data=String(e.data)),this._getType(e)!==S.string){const r=this._getOrReturnCtx(e);return w(r,{code:b.invalid_type,expected:S.string,received:r.parsedType}),D}const s=new Ae;let n;for(const r of this._def.checks)if(r.kind==="min")e.data.length<r.value&&(n=this._getOrReturnCtx(e,n),w(n,{code:b.too_small,minimum:r.value,type:"string",inclusive:!0,exact:!1,message:r.message}),s.dirty());else if(r.kind==="max")e.data.length>r.value&&(n=this._getOrReturnCtx(e,n),w(n,{code:b.too_big,maximum:r.value,type:"string",inclusive:!0,exact:!1,message:r.message}),s.dirty());else if(r.kind==="length"){const l=e.data.length>r.value,d=e.data.length<r.value;(l||d)&&(n=this._getOrReturnCtx(e,n),l?w(n,{code:b.too_big,maximum:r.value,type:"string",inclusive:!0,exact:!0,message:r.message}):d&&w(n,{code:b.too_small,minimum:r.value,type:"string",inclusive:!0,exact:!0,message:r.message}),s.dirty())}else if(r.kind==="email")vr.test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"email",code:b.invalid_string,message:r.message}),s.dirty());else if(r.kind==="emoji")Va||(Va=new RegExp(gr,"u")),Va.test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"emoji",code:b.invalid_string,message:r.message}),s.dirty());else if(r.kind==="uuid")mr.test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"uuid",code:b.invalid_string,message:r.message}),s.dirty());else if(r.kind==="nanoid")pr.test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"nanoid",code:b.invalid_string,message:r.message}),s.dirty());else if(r.kind==="cuid")cr.test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"cuid",code:b.invalid_string,message:r.message}),s.dirty());else if(r.kind==="cuid2")dr.test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"cuid2",code:b.invalid_string,message:r.message}),s.dirty());else if(r.kind==="ulid")ur.test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"ulid",code:b.invalid_string,message:r.message}),s.dirty());else if(r.kind==="url")try{new URL(e.data)}catch{n=this._getOrReturnCtx(e,n),w(n,{validation:"url",code:b.invalid_string,message:r.message}),s.dirty()}else r.kind==="regex"?(r.regex.lastIndex=0,r.regex.test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"regex",code:b.invalid_string,message:r.message}),s.dirty())):r.kind==="trim"?e.data=e.data.trim():r.kind==="includes"?e.data.includes(r.value,r.position)||(n=this._getOrReturnCtx(e,n),w(n,{code:b.invalid_string,validation:{includes:r.value,position:r.position},message:r.message}),s.dirty()):r.kind==="toLowerCase"?e.data=e.data.toLowerCase():r.kind==="toUpperCase"?e.data=e.data.toUpperCase():r.kind==="startsWith"?e.data.startsWith(r.value)||(n=this._getOrReturnCtx(e,n),w(n,{code:b.invalid_string,validation:{startsWith:r.value},message:r.message}),s.dirty()):r.kind==="endsWith"?e.data.endsWith(r.value)||(n=this._getOrReturnCtx(e,n),w(n,{code:b.invalid_string,validation:{endsWith:r.value},message:r.message}),s.dirty()):r.kind==="datetime"?$r(r).test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{code:b.invalid_string,validation:"datetime",message:r.message}),s.dirty()):r.kind==="date"?Tr.test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{code:b.invalid_string,validation:"date",message:r.message}),s.dirty()):r.kind==="time"?Sr(r).test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{code:b.invalid_string,validation:"time",message:r.message}),s.dirty()):r.kind==="duration"?hr.test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"duration",code:b.invalid_string,message:r.message}),s.dirty()):r.kind==="ip"?Cr(e.data,r.version)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"ip",code:b.invalid_string,message:r.message}),s.dirty()):r.kind==="jwt"?Er(e.data,r.alg)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"jwt",code:b.invalid_string,message:r.message}),s.dirty()):r.kind==="cidr"?Ar(e.data,r.version)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"cidr",code:b.invalid_string,message:r.message}),s.dirty()):r.kind==="base64"?wr.test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"base64",code:b.invalid_string,message:r.message}),s.dirty()):r.kind==="base64url"?_r.test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"base64url",code:b.invalid_string,message:r.message}),s.dirty()):ee.assertNever(r);return{status:s.value,value:e.data}}_regex(e,t,s){return this.refinement(n=>e.test(n),{validation:t,code:b.invalid_string,...C.errToObj(s)})}_addCheck(e){return new Xe({...this._def,checks:[...this._def.checks,e]})}email(e){return this._addCheck({kind:"email",...C.errToObj(e)})}url(e){return this._addCheck({kind:"url",...C.errToObj(e)})}emoji(e){return this._addCheck({kind:"emoji",...C.errToObj(e)})}uuid(e){return this._addCheck({kind:"uuid",...C.errToObj(e)})}nanoid(e){return this._addCheck({kind:"nanoid",...C.errToObj(e)})}cuid(e){return this._addCheck({kind:"cuid",...C.errToObj(e)})}cuid2(e){return this._addCheck({kind:"cuid2",...C.errToObj(e)})}ulid(e){return this._addCheck({kind:"ulid",...C.errToObj(e)})}base64(e){return this._addCheck({kind:"base64",...C.errToObj(e)})}base64url(e){return this._addCheck({kind:"base64url",...C.errToObj(e)})}jwt(e){return this._addCheck({kind:"jwt",...C.errToObj(e)})}ip(e){return this._addCheck({kind:"ip",...C.errToObj(e)})}cidr(e){return this._addCheck({kind:"cidr",...C.errToObj(e)})}datetime(e){return typeof e=="string"?this._addCheck({kind:"datetime",precision:null,offset:!1,local:!1,message:e}):this._addCheck({kind:"datetime",precision:typeof(e==null?void 0:e.precision)>"u"?null:e==null?void 0:e.precision,offset:(e==null?void 0:e.offset)??!1,local:(e==null?void 0:e.local)??!1,...C.errToObj(e==null?void 0:e.message)})}date(e){return this._addCheck({kind:"date",message:e})}time(e){return typeof e=="string"?this._addCheck({kind:"time",precision:null,message:e}):this._addCheck({kind:"time",precision:typeof(e==null?void 0:e.precision)>"u"?null:e==null?void 0:e.precision,...C.errToObj(e==null?void 0:e.message)})}duration(e){return this._addCheck({kind:"duration",...C.errToObj(e)})}regex(e,t){return this._addCheck({kind:"regex",regex:e,...C.errToObj(t)})}includes(e,t){return this._addCheck({kind:"includes",value:e,position:t==null?void 0:t.position,...C.errToObj(t==null?void 0:t.message)})}startsWith(e,t){return this._addCheck({kind:"startsWith",value:e,...C.errToObj(t)})}endsWith(e,t){return this._addCheck({kind:"endsWith",value:e,...C.errToObj(t)})}min(e,t){return this._addCheck({kind:"min",value:e,...C.errToObj(t)})}max(e,t){return this._addCheck({kind:"max",value:e,...C.errToObj(t)})}length(e,t){return this._addCheck({kind:"length",value:e,...C.errToObj(t)})}nonempty(e){return this.min(1,C.errToObj(e))}trim(){return new Xe({...this._def,checks:[...this._def.checks,{kind:"trim"}]})}toLowerCase(){return new Xe({...this._def,checks:[...this._def.checks,{kind:"toLowerCase"}]})}toUpperCase(){return new Xe({...this._def,checks:[...this._def.checks,{kind:"toUpperCase"}]})}get isDatetime(){return!!this._def.checks.find(e=>e.kind==="datetime")}get isDate(){return!!this._def.checks.find(e=>e.kind==="date")}get isTime(){return!!this._def.checks.find(e=>e.kind==="time")}get isDuration(){return!!this._def.checks.find(e=>e.kind==="duration")}get isEmail(){return!!this._def.checks.find(e=>e.kind==="email")}get isURL(){return!!this._def.checks.find(e=>e.kind==="url")}get isEmoji(){return!!this._def.checks.find(e=>e.kind==="emoji")}get isUUID(){return!!this._def.checks.find(e=>e.kind==="uuid")}get isNANOID(){return!!this._def.checks.find(e=>e.kind==="nanoid")}get isCUID(){return!!this._def.checks.find(e=>e.kind==="cuid")}get isCUID2(){return!!this._def.checks.find(e=>e.kind==="cuid2")}get isULID(){return!!this._def.checks.find(e=>e.kind==="ulid")}get isIP(){return!!this._def.checks.find(e=>e.kind==="ip")}get isCIDR(){return!!this._def.checks.find(e=>e.kind==="cidr")}get isBase64(){return!!this._def.checks.find(e=>e.kind==="base64")}get isBase64url(){return!!this._def.checks.find(e=>e.kind==="base64url")}get minLength(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxLength(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}}Xe.create=a=>new Xe({checks:[],typeName:V.ZodString,coerce:(a==null?void 0:a.coerce)??!1,...Z(a)});function Mr(a,e){const t=(a.toString().split(".")[1]||"").length,s=(e.toString().split(".")[1]||"").length,n=t>s?t:s,r=Number.parseInt(a.toFixed(n).replace(".","")),l=Number.parseInt(e.toFixed(n).replace(".",""));return r%l/10**n}class Ct extends X{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte,this.step=this.multipleOf}_parse(e){if(this._def.coerce&&(e.data=Number(e.data)),this._getType(e)!==S.number){const r=this._getOrReturnCtx(e);return w(r,{code:b.invalid_type,expected:S.number,received:r.parsedType}),D}let s;const n=new Ae;for(const r of this._def.checks)r.kind==="int"?ee.isInteger(e.data)||(s=this._getOrReturnCtx(e,s),w(s,{code:b.invalid_type,expected:"integer",received:"float",message:r.message}),n.dirty()):r.kind==="min"?(r.inclusive?e.data<r.value:e.data<=r.value)&&(s=this._getOrReturnCtx(e,s),w(s,{code:b.too_small,minimum:r.value,type:"number",inclusive:r.inclusive,exact:!1,message:r.message}),n.dirty()):r.kind==="max"?(r.inclusive?e.data>r.value:e.data>=r.value)&&(s=this._getOrReturnCtx(e,s),w(s,{code:b.too_big,maximum:r.value,type:"number",inclusive:r.inclusive,exact:!1,message:r.message}),n.dirty()):r.kind==="multipleOf"?Mr(e.data,r.value)!==0&&(s=this._getOrReturnCtx(e,s),w(s,{code:b.not_multiple_of,multipleOf:r.value,message:r.message}),n.dirty()):r.kind==="finite"?Number.isFinite(e.data)||(s=this._getOrReturnCtx(e,s),w(s,{code:b.not_finite,message:r.message}),n.dirty()):ee.assertNever(r);return{status:n.value,value:e.data}}gte(e,t){return this.setLimit("min",e,!0,C.toString(t))}gt(e,t){return this.setLimit("min",e,!1,C.toString(t))}lte(e,t){return this.setLimit("max",e,!0,C.toString(t))}lt(e,t){return this.setLimit("max",e,!1,C.toString(t))}setLimit(e,t,s,n){return new Ct({...this._def,checks:[...this._def.checks,{kind:e,value:t,inclusive:s,message:C.toString(n)}]})}_addCheck(e){return new Ct({...this._def,checks:[...this._def.checks,e]})}int(e){return this._addCheck({kind:"int",message:C.toString(e)})}positive(e){return this._addCheck({kind:"min",value:0,inclusive:!1,message:C.toString(e)})}negative(e){return this._addCheck({kind:"max",value:0,inclusive:!1,message:C.toString(e)})}nonpositive(e){return this._addCheck({kind:"max",value:0,inclusive:!0,message:C.toString(e)})}nonnegative(e){return this._addCheck({kind:"min",value:0,inclusive:!0,message:C.toString(e)})}multipleOf(e,t){return this._addCheck({kind:"multipleOf",value:e,message:C.toString(t)})}finite(e){return this._addCheck({kind:"finite",message:C.toString(e)})}safe(e){return this._addCheck({kind:"min",inclusive:!0,value:Number.MIN_SAFE_INTEGER,message:C.toString(e)})._addCheck({kind:"max",inclusive:!0,value:Number.MAX_SAFE_INTEGER,message:C.toString(e)})}get minValue(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxValue(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}get isInt(){return!!this._def.checks.find(e=>e.kind==="int"||e.kind==="multipleOf"&&ee.isInteger(e.value))}get isFinite(){let e=null,t=null;for(const s of this._def.checks){if(s.kind==="finite"||s.kind==="int"||s.kind==="multipleOf")return!0;s.kind==="min"?(t===null||s.value>t)&&(t=s.value):s.kind==="max"&&(e===null||s.value<e)&&(e=s.value)}return Number.isFinite(t)&&Number.isFinite(e)}}Ct.create=a=>new Ct({checks:[],typeName:V.ZodNumber,coerce:(a==null?void 0:a.coerce)||!1,...Z(a)});class Vt extends X{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte}_parse(e){if(this._def.coerce)try{e.data=BigInt(e.data)}catch{return this._getInvalidInput(e)}if(this._getType(e)!==S.bigint)return this._getInvalidInput(e);let s;const n=new Ae;for(const r of this._def.checks)r.kind==="min"?(r.inclusive?e.data<r.value:e.data<=r.value)&&(s=this._getOrReturnCtx(e,s),w(s,{code:b.too_small,type:"bigint",minimum:r.value,inclusive:r.inclusive,message:r.message}),n.dirty()):r.kind==="max"?(r.inclusive?e.data>r.value:e.data>=r.value)&&(s=this._getOrReturnCtx(e,s),w(s,{code:b.too_big,type:"bigint",maximum:r.value,inclusive:r.inclusive,message:r.message}),n.dirty()):r.kind==="multipleOf"?e.data%r.value!==BigInt(0)&&(s=this._getOrReturnCtx(e,s),w(s,{code:b.not_multiple_of,multipleOf:r.value,message:r.message}),n.dirty()):ee.assertNever(r);return{status:n.value,value:e.data}}_getInvalidInput(e){const t=this._getOrReturnCtx(e);return w(t,{code:b.invalid_type,expected:S.bigint,received:t.parsedType}),D}gte(e,t){return this.setLimit("min",e,!0,C.toString(t))}gt(e,t){return this.setLimit("min",e,!1,C.toString(t))}lte(e,t){return this.setLimit("max",e,!0,C.toString(t))}lt(e,t){return this.setLimit("max",e,!1,C.toString(t))}setLimit(e,t,s,n){return new Vt({...this._def,checks:[...this._def.checks,{kind:e,value:t,inclusive:s,message:C.toString(n)}]})}_addCheck(e){return new Vt({...this._def,checks:[...this._def.checks,e]})}positive(e){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!1,message:C.toString(e)})}negative(e){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!1,message:C.toString(e)})}nonpositive(e){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!0,message:C.toString(e)})}nonnegative(e){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!0,message:C.toString(e)})}multipleOf(e,t){return this._addCheck({kind:"multipleOf",value:e,message:C.toString(t)})}get minValue(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxValue(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}}Vt.create=a=>new Vt({checks:[],typeName:V.ZodBigInt,coerce:(a==null?void 0:a.coerce)??!1,...Z(a)});class Xa extends X{_parse(e){if(this._def.coerce&&(e.data=!!e.data),this._getType(e)!==S.boolean){const s=this._getOrReturnCtx(e);return w(s,{code:b.invalid_type,expected:S.boolean,received:s.parsedType}),D}return Le(e.data)}}Xa.create=a=>new Xa({typeName:V.ZodBoolean,coerce:(a==null?void 0:a.coerce)||!1,...Z(a)});class da extends X{_parse(e){if(this._def.coerce&&(e.data=new Date(e.data)),this._getType(e)!==S.date){const r=this._getOrReturnCtx(e);return w(r,{code:b.invalid_type,expected:S.date,received:r.parsedType}),D}if(Number.isNaN(e.data.getTime())){const r=this._getOrReturnCtx(e);return w(r,{code:b.invalid_date}),D}const s=new Ae;let n;for(const r of this._def.checks)r.kind==="min"?e.data.getTime()<r.value&&(n=this._getOrReturnCtx(e,n),w(n,{code:b.too_small,message:r.message,inclusive:!0,exact:!1,minimum:r.value,type:"date"}),s.dirty()):r.kind==="max"?e.data.getTime()>r.value&&(n=this._getOrReturnCtx(e,n),w(n,{code:b.too_big,message:r.message,inclusive:!0,exact:!1,maximum:r.value,type:"date"}),s.dirty()):ee.assertNever(r);return{status:s.value,value:new Date(e.data.getTime())}}_addCheck(e){return new da({...this._def,checks:[...this._def.checks,e]})}min(e,t){return this._addCheck({kind:"min",value:e.getTime(),message:C.toString(t)})}max(e,t){return this._addCheck({kind:"max",value:e.getTime(),message:C.toString(t)})}get minDate(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e!=null?new Date(e):null}get maxDate(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e!=null?new Date(e):null}}da.create=a=>new da({checks:[],coerce:(a==null?void 0:a.coerce)||!1,typeName:V.ZodDate,...Z(a)});class Xs extends X{_parse(e){if(this._getType(e)!==S.symbol){const s=this._getOrReturnCtx(e);return w(s,{code:b.invalid_type,expected:S.symbol,received:s.parsedType}),D}return Le(e.data)}}Xs.create=a=>new Xs({typeName:V.ZodSymbol,...Z(a)});class Ys extends X{_parse(e){if(this._getType(e)!==S.undefined){const s=this._getOrReturnCtx(e);return w(s,{code:b.invalid_type,expected:S.undefined,received:s.parsedType}),D}return Le(e.data)}}Ys.create=a=>new Ys({typeName:V.ZodUndefined,...Z(a)});class Qs extends X{_parse(e){if(this._getType(e)!==S.null){const s=this._getOrReturnCtx(e);return w(s,{code:b.invalid_type,expected:S.null,received:s.parsedType}),D}return Le(e.data)}}Qs.create=a=>new Qs({typeName:V.ZodNull,...Z(a)});class Js extends X{constructor(){super(...arguments),this._any=!0}_parse(e){return Le(e.data)}}Js.create=a=>new Js({typeName:V.ZodAny,...Z(a)});class en extends X{constructor(){super(...arguments),this._unknown=!0}_parse(e){return Le(e.data)}}en.create=a=>new en({typeName:V.ZodUnknown,...Z(a)});class et extends X{_parse(e){const t=this._getOrReturnCtx(e);return w(t,{code:b.invalid_type,expected:S.never,received:t.parsedType}),D}}et.create=a=>new et({typeName:V.ZodNever,...Z(a)});class tn extends X{_parse(e){if(this._getType(e)!==S.undefined){const s=this._getOrReturnCtx(e);return w(s,{code:b.invalid_type,expected:S.void,received:s.parsedType}),D}return Le(e.data)}}tn.create=a=>new tn({typeName:V.ZodVoid,...Z(a)});class Ue extends X{_parse(e){const{ctx:t,status:s}=this._processInputParams(e),n=this._def;if(t.parsedType!==S.array)return w(t,{code:b.invalid_type,expected:S.array,received:t.parsedType}),D;if(n.exactLength!==null){const l=t.data.length>n.exactLength.value,d=t.data.length<n.exactLength.value;(l||d)&&(w(t,{code:l?b.too_big:b.too_small,minimum:d?n.exactLength.value:void 0,maximum:l?n.exactLength.value:void 0,type:"array",inclusive:!0,exact:!0,message:n.exactLength.message}),s.dirty())}if(n.minLength!==null&&t.data.length<n.minLength.value&&(w(t,{code:b.too_small,minimum:n.minLength.value,type:"array",inclusive:!0,exact:!1,message:n.minLength.message}),s.dirty()),n.maxLength!==null&&t.data.length>n.maxLength.value&&(w(t,{code:b.too_big,maximum:n.maxLength.value,type:"array",inclusive:!0,exact:!1,message:n.maxLength.message}),s.dirty()),t.common.async)return Promise.all([...t.data].map((l,d)=>n.type._parseAsync(new Je(t,l,t.path,d)))).then(l=>Ae.mergeArray(s,l));const r=[...t.data].map((l,d)=>n.type._parseSync(new Je(t,l,t.path,d)));return Ae.mergeArray(s,r)}get element(){return this._def.type}min(e,t){return new Ue({...this._def,minLength:{value:e,message:C.toString(t)}})}max(e,t){return new Ue({...this._def,maxLength:{value:e,message:C.toString(t)}})}length(e,t){return new Ue({...this._def,exactLength:{value:e,message:C.toString(t)}})}nonempty(e){return this.min(1,e)}}Ue.create=(a,e)=>new Ue({type:a,minLength:null,maxLength:null,exactLength:null,typeName:V.ZodArray,...Z(e)});function St(a){if(a instanceof fe){const e={};for(const t in a.shape){const s=a.shape[t];e[t]=Ye.create(St(s))}return new fe({...a._def,shape:()=>e})}else return a instanceof Ue?new Ue({...a._def,type:St(a.element)}):a instanceof Ye?Ye.create(St(a.unwrap())):a instanceof Mt?Mt.create(St(a.unwrap())):a instanceof dt?dt.create(a.items.map(e=>St(e))):a}class fe extends X{constructor(){super(...arguments),this._cached=null,this.nonstrict=this.passthrough,this.augment=this.extend}_getCached(){if(this._cached!==null)return this._cached;const e=this._def.shape(),t=ee.objectKeys(e);return this._cached={shape:e,keys:t},this._cached}_parse(e){if(this._getType(e)!==S.object){const u=this._getOrReturnCtx(e);return w(u,{code:b.invalid_type,expected:S.object,received:u.parsedType}),D}const{status:s,ctx:n}=this._processInputParams(e),{shape:r,keys:l}=this._getCached(),d=[];if(!(this._def.catchall instanceof et&&this._def.unknownKeys==="strip"))for(const u in n.data)l.includes(u)||d.push(u);const p=[];for(const u of l){const v=r[u],y=n.data[u];p.push({key:{status:"valid",value:u},value:v._parse(new Je(n,y,n.path,u)),alwaysSet:u in n.data})}if(this._def.catchall instanceof et){const u=this._def.unknownKeys;if(u==="passthrough")for(const v of d)p.push({key:{status:"valid",value:v},value:{status:"valid",value:n.data[v]}});else if(u==="strict")d.length>0&&(w(n,{code:b.unrecognized_keys,keys:d}),s.dirty());else if(u!=="strip")throw new Error("Internal ZodObject error: invalid unknownKeys value.")}else{const u=this._def.catchall;for(const v of d){const y=n.data[v];p.push({key:{status:"valid",value:v},value:u._parse(new Je(n,y,n.path,v)),alwaysSet:v in n.data})}}return n.common.async?Promise.resolve().then(async()=>{const u=[];for(const v of p){const y=await v.key,g=await v.value;u.push({key:y,value:g,alwaysSet:v.alwaysSet})}return u}).then(u=>Ae.mergeObjectSync(s,u)):Ae.mergeObjectSync(s,p)}get shape(){return this._def.shape()}strict(e){return C.errToObj,new fe({...this._def,unknownKeys:"strict",...e!==void 0?{errorMap:(t,s)=>{var r,l;const n=((l=(r=this._def).errorMap)==null?void 0:l.call(r,t,s).message)??s.defaultError;return t.code==="unrecognized_keys"?{message:C.errToObj(e).message??n}:{message:n}}}:{}})}strip(){return new fe({...this._def,unknownKeys:"strip"})}passthrough(){return new fe({...this._def,unknownKeys:"passthrough"})}extend(e){return new fe({...this._def,shape:()=>({...this._def.shape(),...e})})}merge(e){return new fe({unknownKeys:e._def.unknownKeys,catchall:e._def.catchall,shape:()=>({...this._def.shape(),...e._def.shape()}),typeName:V.ZodObject})}setKey(e,t){return this.augment({[e]:t})}catchall(e){return new fe({...this._def,catchall:e})}pick(e){const t={};for(const s of ee.objectKeys(e))e[s]&&this.shape[s]&&(t[s]=this.shape[s]);return new fe({...this._def,shape:()=>t})}omit(e){const t={};for(const s of ee.objectKeys(this.shape))e[s]||(t[s]=this.shape[s]);return new fe({...this._def,shape:()=>t})}deepPartial(){return St(this)}partial(e){const t={};for(const s of ee.objectKeys(this.shape)){const n=this.shape[s];e&&!e[s]?t[s]=n:t[s]=n.optional()}return new fe({...this._def,shape:()=>t})}required(e){const t={};for(const s of ee.objectKeys(this.shape))if(e&&!e[s])t[s]=this.shape[s];else{let r=this.shape[s];for(;r instanceof Ye;)r=r._def.innerType;t[s]=r}return new fe({...this._def,shape:()=>t})}keyof(){return vn(ee.objectKeys(this.shape))}}fe.create=(a,e)=>new fe({shape:()=>a,unknownKeys:"strip",catchall:et.create(),typeName:V.ZodObject,...Z(e)});fe.strictCreate=(a,e)=>new fe({shape:()=>a,unknownKeys:"strict",catchall:et.create(),typeName:V.ZodObject,...Z(e)});fe.lazycreate=(a,e)=>new fe({shape:a,unknownKeys:"strip",catchall:et.create(),typeName:V.ZodObject,...Z(e)});class ua extends X{_parse(e){const{ctx:t}=this._processInputParams(e),s=this._def.options;function n(r){for(const d of r)if(d.result.status==="valid")return d.result;for(const d of r)if(d.result.status==="dirty")return t.common.issues.push(...d.ctx.common.issues),d.result;const l=r.map(d=>new De(d.ctx.common.issues));return w(t,{code:b.invalid_union,unionErrors:l}),D}if(t.common.async)return Promise.all(s.map(async r=>{const l={...t,common:{...t.common,issues:[]},parent:null};return{result:await r._parseAsync({data:t.data,path:t.path,parent:l}),ctx:l}})).then(n);{let r;const l=[];for(const p of s){const u={...t,common:{...t.common,issues:[]},parent:null},v=p._parseSync({data:t.data,path:t.path,parent:u});if(v.status==="valid")return v;v.status==="dirty"&&!r&&(r={result:v,ctx:u}),u.common.issues.length&&l.push(u.common.issues)}if(r)return t.common.issues.push(...r.ctx.common.issues),r.result;const d=l.map(p=>new De(p));return w(t,{code:b.invalid_union,unionErrors:d}),D}}get options(){return this._def.options}}ua.create=(a,e)=>new ua({options:a,typeName:V.ZodUnion,...Z(e)});function Ya(a,e){const t=Ke(a),s=Ke(e);if(a===e)return{valid:!0,data:a};if(t===S.object&&s===S.object){const n=ee.objectKeys(e),r=ee.objectKeys(a).filter(d=>n.indexOf(d)!==-1),l={...a,...e};for(const d of r){const p=Ya(a[d],e[d]);if(!p.valid)return{valid:!1};l[d]=p.data}return{valid:!0,data:l}}else if(t===S.array&&s===S.array){if(a.length!==e.length)return{valid:!1};const n=[];for(let r=0;r<a.length;r++){const l=a[r],d=e[r],p=Ya(l,d);if(!p.valid)return{valid:!1};n.push(p.data)}return{valid:!0,data:n}}else return t===S.date&&s===S.date&&+a==+e?{valid:!0,data:a}:{valid:!1}}class ma extends X{_parse(e){const{status:t,ctx:s}=this._processInputParams(e),n=(r,l)=>{if(Ws(r)||Ws(l))return D;const d=Ya(r.value,l.value);return d.valid?((Gs(r)||Gs(l))&&t.dirty(),{status:t.value,value:d.data}):(w(s,{code:b.invalid_intersection_types}),D)};return s.common.async?Promise.all([this._def.left._parseAsync({data:s.data,path:s.path,parent:s}),this._def.right._parseAsync({data:s.data,path:s.path,parent:s})]).then(([r,l])=>n(r,l)):n(this._def.left._parseSync({data:s.data,path:s.path,parent:s}),this._def.right._parseSync({data:s.data,path:s.path,parent:s}))}}ma.create=(a,e,t)=>new ma({left:a,right:e,typeName:V.ZodIntersection,...Z(t)});class dt extends X{_parse(e){const{status:t,ctx:s}=this._processInputParams(e);if(s.parsedType!==S.array)return w(s,{code:b.invalid_type,expected:S.array,received:s.parsedType}),D;if(s.data.length<this._def.items.length)return w(s,{code:b.too_small,minimum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),D;!this._def.rest&&s.data.length>this._def.items.length&&(w(s,{code:b.too_big,maximum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),t.dirty());const r=[...s.data].map((l,d)=>{const p=this._def.items[d]||this._def.rest;return p?p._parse(new Je(s,l,s.path,d)):null}).filter(l=>!!l);return s.common.async?Promise.all(r).then(l=>Ae.mergeArray(t,l)):Ae.mergeArray(t,r)}get items(){return this._def.items}rest(e){return new dt({...this._def,rest:e})}}dt.create=(a,e)=>{if(!Array.isArray(a))throw new Error("You must pass an array of schemas to z.tuple([ ... ])");return new dt({items:a,typeName:V.ZodTuple,rest:null,...Z(e)})};class an extends X{get keySchema(){return this._def.keyType}get valueSchema(){return this._def.valueType}_parse(e){const{status:t,ctx:s}=this._processInputParams(e);if(s.parsedType!==S.map)return w(s,{code:b.invalid_type,expected:S.map,received:s.parsedType}),D;const n=this._def.keyType,r=this._def.valueType,l=[...s.data.entries()].map(([d,p],u)=>({key:n._parse(new Je(s,d,s.path,[u,"key"])),value:r._parse(new Je(s,p,s.path,[u,"value"]))}));if(s.common.async){const d=new Map;return Promise.resolve().then(async()=>{for(const p of l){const u=await p.key,v=await p.value;if(u.status==="aborted"||v.status==="aborted")return D;(u.status==="dirty"||v.status==="dirty")&&t.dirty(),d.set(u.value,v.value)}return{status:t.value,value:d}})}else{const d=new Map;for(const p of l){const u=p.key,v=p.value;if(u.status==="aborted"||v.status==="aborted")return D;(u.status==="dirty"||v.status==="dirty")&&t.dirty(),d.set(u.value,v.value)}return{status:t.value,value:d}}}}an.create=(a,e,t)=>new an({valueType:e,keyType:a,typeName:V.ZodMap,...Z(t)});class Zt extends X{_parse(e){const{status:t,ctx:s}=this._processInputParams(e);if(s.parsedType!==S.set)return w(s,{code:b.invalid_type,expected:S.set,received:s.parsedType}),D;const n=this._def;n.minSize!==null&&s.data.size<n.minSize.value&&(w(s,{code:b.too_small,minimum:n.minSize.value,type:"set",inclusive:!0,exact:!1,message:n.minSize.message}),t.dirty()),n.maxSize!==null&&s.data.size>n.maxSize.value&&(w(s,{code:b.too_big,maximum:n.maxSize.value,type:"set",inclusive:!0,exact:!1,message:n.maxSize.message}),t.dirty());const r=this._def.valueType;function l(p){const u=new Set;for(const v of p){if(v.status==="aborted")return D;v.status==="dirty"&&t.dirty(),u.add(v.value)}return{status:t.value,value:u}}const d=[...s.data.values()].map((p,u)=>r._parse(new Je(s,p,s.path,u)));return s.common.async?Promise.all(d).then(p=>l(p)):l(d)}min(e,t){return new Zt({...this._def,minSize:{value:e,message:C.toString(t)}})}max(e,t){return new Zt({...this._def,maxSize:{value:e,message:C.toString(t)}})}size(e,t){return this.min(e,t).max(e,t)}nonempty(e){return this.min(1,e)}}Zt.create=(a,e)=>new Zt({valueType:a,minSize:null,maxSize:null,typeName:V.ZodSet,...Z(e)});class sn extends X{get schema(){return this._def.getter()}_parse(e){const{ctx:t}=this._processInputParams(e);return this._def.getter()._parse({data:t.data,path:t.path,parent:t})}}sn.create=(a,e)=>new sn({getter:a,typeName:V.ZodLazy,...Z(e)});class Qa extends X{_parse(e){if(e.data!==this._def.value){const t=this._getOrReturnCtx(e);return w(t,{received:t.data,code:b.invalid_literal,expected:this._def.value}),D}return{status:"valid",value:e.data}}get value(){return this._def.value}}Qa.create=(a,e)=>new Qa({value:a,typeName:V.ZodLiteral,...Z(e)});function vn(a,e){return new Et({values:a,typeName:V.ZodEnum,...Z(e)})}class Et extends X{_parse(e){if(typeof e.data!="string"){const t=this._getOrReturnCtx(e),s=this._def.values;return w(t,{expected:ee.joinValues(s),received:t.parsedType,code:b.invalid_type}),D}if(this._cache||(this._cache=new Set(this._def.values)),!this._cache.has(e.data)){const t=this._getOrReturnCtx(e),s=this._def.values;return w(t,{received:t.data,code:b.invalid_enum_value,options:s}),D}return Le(e.data)}get options(){return this._def.values}get enum(){const e={};for(const t of this._def.values)e[t]=t;return e}get Values(){const e={};for(const t of this._def.values)e[t]=t;return e}get Enum(){const e={};for(const t of this._def.values)e[t]=t;return e}extract(e,t=this._def){return Et.create(e,{...this._def,...t})}exclude(e,t=this._def){return Et.create(this.options.filter(s=>!e.includes(s)),{...this._def,...t})}}Et.create=vn;class nn extends X{_parse(e){const t=ee.getValidEnumValues(this._def.values),s=this._getOrReturnCtx(e);if(s.parsedType!==S.string&&s.parsedType!==S.number){const n=ee.objectValues(t);return w(s,{expected:ee.joinValues(n),received:s.parsedType,code:b.invalid_type}),D}if(this._cache||(this._cache=new Set(ee.getValidEnumValues(this._def.values))),!this._cache.has(e.data)){const n=ee.objectValues(t);return w(s,{received:s.data,code:b.invalid_enum_value,options:n}),D}return Le(e.data)}get enum(){return this._def.values}}nn.create=(a,e)=>new nn({values:a,typeName:V.ZodNativeEnum,...Z(e)});class pa extends X{unwrap(){return this._def.type}_parse(e){const{ctx:t}=this._processInputParams(e);if(t.parsedType!==S.promise&&t.common.async===!1)return w(t,{code:b.invalid_type,expected:S.promise,received:t.parsedType}),D;const s=t.parsedType===S.promise?t.data:Promise.resolve(t.data);return Le(s.then(n=>this._def.type.parseAsync(n,{path:t.path,errorMap:t.common.contextualErrorMap})))}}pa.create=(a,e)=>new pa({type:a,typeName:V.ZodPromise,...Z(e)});class At extends X{innerType(){return this._def.schema}sourceType(){return this._def.schema._def.typeName===V.ZodEffects?this._def.schema.sourceType():this._def.schema}_parse(e){const{status:t,ctx:s}=this._processInputParams(e),n=this._def.effect||null,r={addIssue:l=>{w(s,l),l.fatal?t.abort():t.dirty()},get path(){return s.path}};if(r.addIssue=r.addIssue.bind(r),n.type==="preprocess"){const l=n.transform(s.data,r);if(s.common.async)return Promise.resolve(l).then(async d=>{if(t.value==="aborted")return D;const p=await this._def.schema._parseAsync({data:d,path:s.path,parent:s});return p.status==="aborted"?D:p.status==="dirty"||t.value==="dirty"?Ut(p.value):p});{if(t.value==="aborted")return D;const d=this._def.schema._parseSync({data:l,path:s.path,parent:s});return d.status==="aborted"?D:d.status==="dirty"||t.value==="dirty"?Ut(d.value):d}}if(n.type==="refinement"){const l=d=>{const p=n.refinement(d,r);if(s.common.async)return Promise.resolve(p);if(p instanceof Promise)throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");return d};if(s.common.async===!1){const d=this._def.schema._parseSync({data:s.data,path:s.path,parent:s});return d.status==="aborted"?D:(d.status==="dirty"&&t.dirty(),l(d.value),{status:t.value,value:d.value})}else return this._def.schema._parseAsync({data:s.data,path:s.path,parent:s}).then(d=>d.status==="aborted"?D:(d.status==="dirty"&&t.dirty(),l(d.value).then(()=>({status:t.value,value:d.value}))))}if(n.type==="transform")if(s.common.async===!1){const l=this._def.schema._parseSync({data:s.data,path:s.path,parent:s});if(!$t(l))return D;const d=n.transform(l.value,r);if(d instanceof Promise)throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");return{status:t.value,value:d}}else return this._def.schema._parseAsync({data:s.data,path:s.path,parent:s}).then(l=>$t(l)?Promise.resolve(n.transform(l.value,r)).then(d=>({status:t.value,value:d})):D);ee.assertNever(n)}}At.create=(a,e,t)=>new At({schema:a,typeName:V.ZodEffects,effect:e,...Z(t)});At.createWithPreprocess=(a,e,t)=>new At({schema:e,effect:{type:"preprocess",transform:a},typeName:V.ZodEffects,...Z(t)});class Ye extends X{_parse(e){return this._getType(e)===S.undefined?Le(void 0):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}}Ye.create=(a,e)=>new Ye({innerType:a,typeName:V.ZodOptional,...Z(e)});class Mt extends X{_parse(e){return this._getType(e)===S.null?Le(null):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}}Mt.create=(a,e)=>new Mt({innerType:a,typeName:V.ZodNullable,...Z(e)});class Ja extends X{_parse(e){const{ctx:t}=this._processInputParams(e);let s=t.data;return t.parsedType===S.undefined&&(s=this._def.defaultValue()),this._def.innerType._parse({data:s,path:t.path,parent:t})}removeDefault(){return this._def.innerType}}Ja.create=(a,e)=>new Ja({innerType:a,typeName:V.ZodDefault,defaultValue:typeof e.default=="function"?e.default:()=>e.default,...Z(e)});class es extends X{_parse(e){const{ctx:t}=this._processInputParams(e),s={...t,common:{...t.common,issues:[]}},n=this._def.innerType._parse({data:s.data,path:s.path,parent:{...s}});return ca(n)?n.then(r=>({status:"valid",value:r.status==="valid"?r.value:this._def.catchValue({get error(){return new De(s.common.issues)},input:s.data})})):{status:"valid",value:n.status==="valid"?n.value:this._def.catchValue({get error(){return new De(s.common.issues)},input:s.data})}}removeCatch(){return this._def.innerType}}es.create=(a,e)=>new es({innerType:a,typeName:V.ZodCatch,catchValue:typeof e.catch=="function"?e.catch:()=>e.catch,...Z(e)});class rn extends X{_parse(e){if(this._getType(e)!==S.nan){const s=this._getOrReturnCtx(e);return w(s,{code:b.invalid_type,expected:S.nan,received:s.parsedType}),D}return{status:"valid",value:e.data}}}rn.create=a=>new rn({typeName:V.ZodNaN,...Z(a)});class Lr extends X{_parse(e){const{ctx:t}=this._processInputParams(e),s=t.data;return this._def.type._parse({data:s,path:t.path,parent:t})}unwrap(){return this._def.type}}class rs extends X{_parse(e){const{status:t,ctx:s}=this._processInputParams(e);if(s.common.async)return(async()=>{const r=await this._def.in._parseAsync({data:s.data,path:s.path,parent:s});return r.status==="aborted"?D:r.status==="dirty"?(t.dirty(),Ut(r.value)):this._def.out._parseAsync({data:r.value,path:s.path,parent:s})})();{const n=this._def.in._parseSync({data:s.data,path:s.path,parent:s});return n.status==="aborted"?D:n.status==="dirty"?(t.dirty(),{status:"dirty",value:n.value}):this._def.out._parseSync({data:n.value,path:s.path,parent:s})}}static create(e,t){return new rs({in:e,out:t,typeName:V.ZodPipeline})}}class ts extends X{_parse(e){const t=this._def.innerType._parse(e),s=n=>($t(n)&&(n.value=Object.freeze(n.value)),n);return ca(t)?t.then(n=>s(n)):s(t)}unwrap(){return this._def.innerType}}ts.create=(a,e)=>new ts({innerType:a,typeName:V.ZodReadonly,...Z(e)});var V;(function(a){a.ZodString="ZodString",a.ZodNumber="ZodNumber",a.ZodNaN="ZodNaN",a.ZodBigInt="ZodBigInt",a.ZodBoolean="ZodBoolean",a.ZodDate="ZodDate",a.ZodSymbol="ZodSymbol",a.ZodUndefined="ZodUndefined",a.ZodNull="ZodNull",a.ZodAny="ZodAny",a.ZodUnknown="ZodUnknown",a.ZodNever="ZodNever",a.ZodVoid="ZodVoid",a.ZodArray="ZodArray",a.ZodObject="ZodObject",a.ZodUnion="ZodUnion",a.ZodDiscriminatedUnion="ZodDiscriminatedUnion",a.ZodIntersection="ZodIntersection",a.ZodTuple="ZodTuple",a.ZodRecord="ZodRecord",a.ZodMap="ZodMap",a.ZodSet="ZodSet",a.ZodFunction="ZodFunction",a.ZodLazy="ZodLazy",a.ZodLiteral="ZodLiteral",a.ZodEnum="ZodEnum",a.ZodEffects="ZodEffects",a.ZodNativeEnum="ZodNativeEnum",a.ZodOptional="ZodOptional",a.ZodNullable="ZodNullable",a.ZodDefault="ZodDefault",a.ZodCatch="ZodCatch",a.ZodPromise="ZodPromise",a.ZodBranded="ZodBranded",a.ZodPipeline="ZodPipeline",a.ZodReadonly="ZodReadonly"})(V||(V={}));const _=Xe.create,W=Ct.create,va=Xa.create;et.create;Ue.create;const ve=fe.create;ua.create;ma.create;dt.create;const Pr=Qa.create,tt=Et.create;pa.create;Ye.create;Mt.create;const is=tt(["poem","song","clip"]),gn=tt(["manual","stub","ai_live"]),Rr=tt(["text","audio","video"]);ve({mode:is,provider:_(),configured:va(),label:_()});const bn=tt(["pending","processing","ready","failed"]),Or=tt(["topup","charge","refund","admin_adjust"]),qr=tt(["user","admin"]);ve({id:_(),email:_().email(),displayName:_(),role:qr,balanceKopeks:W().int().nonnegative(),balanceRub:W(),acceptedLegalAt:W().int(),createdAt:W().int()});const yn=tt(["per_word","fixed"]),Br=ve({pricingMode:yn.default("per_word"),wordPrice:W().min(0).max(1e4),minWords:W().int().min(0).max(1e4),minOrderRub:W().min(0).max(1e5),maxOrderRub:W().min(0).max(1e6).default(0),coefPoem:W().min(0).max(1e5),coefSong:W().min(0).max(1e5),coefClip:W().min(0).max(1e5),updatedAt:W().int()});ve({brandName:_(),operatorTelegramUrl:_(),operatorMaxUrl:_().default("https://max.ru"),paymentUrl:_(),paymentHint:_(),contactEmail:_(),legalEntity:_(),legalDetails:_().default(""),generationMode:gn.default("stub"),calculator:Br});ve({id:_(),question:_(),answer:_(),sortOrder:W().int(),isPublished:va()});const xn=ve({genre:_().trim().min(1).max(60).optional(),mood:_().trim().min(1).max(60).optional(),voice:_().trim().min(1).max(60).optional(),format:tt(["16:9","9:16"]).optional()});ve({id:_(),userId:_(),userEmail:_().optional(),mode:is,title:_(),prompt:_(),wordCount:W().int().nonnegative(),appliedCoef:W().nonnegative(),costKopeks:W().int().nonnegative(),costRub:W().nonnegative(),params:xn,status:bn,resultText:_().nullable(),resultUrl:_().nullable(),providerName:_().nullable().default(null),externalJobId:_().nullable().default(null),errorMessage:_().nullable().default(null),mediaType:Rr.nullable().default(null),mediaMime:_().nullable().default(null),progressPct:W().int().min(0).max(100).default(0),createdAt:W().int(),updatedAt:W().int()});ve({id:_(),userId:_(),orderId:_().nullable(),type:Or,amountKopeks:W().int(),amountRub:W(),balanceAfterKopeks:W().int(),balanceAfterRub:W(),comment:_(),createdBy:_(),createdAt:W().int()});ve({id:_(),adminId:_(),adminEmail:_().optional(),action:_(),targetId:_().nullable(),payloadJson:_(),createdAt:W().int()});const Ir=ve({email:_().trim().email("Введите корректный email").max(160),password:_().min(6,"Пароль должен быть не короче 6 символов").max(128),displayName:_().trim().min(2,"Имя должно быть не короче 2 символов").max(80),acceptLegal:Pr(!0,{errorMap:()=>({message:"Необходимо принять Пользовательское соглашение и Политику конфиденциальности"})})}),Nr=ve({email:_().trim().email("Введите корректный email").max(160),password:_().min(1,"Введите пароль").max(128)});ve({currentPassword:_().min(1,"Введите текущий пароль").max(128),newPassword:_().min(8,"Новый пароль должен быть не короче 8 символов").max(128)});const Ur=ve({mode:is,title:_().trim().min(1).max(120).optional(),prompt:_().trim().min(2,"Введите текст или описание идеи").max(4e3),params:xn.default({})}),jr=ve({brandName:_().trim().min(1).max(80),paymentUrl:_().trim().min(1).max(500),paymentHint:_().trim().min(1).max(500),operatorTelegramUrl:_().trim().min(1).max(300),operatorMaxUrl:_().trim().max(300).optional(),contactEmail:_().trim().email().max(160),legalEntity:_().trim().min(2).max(200),legalDetails:_().trim().max(2e3).optional(),generationMode:gn.optional()}),Fr=ve({pricingMode:yn.default("per_word"),wordPrice:W().min(0).max(1e4),minWords:W().int().min(0).max(1e4),minOrderRub:W().min(0).max(1e5),maxOrderRub:W().min(0).max(1e6).default(0),coefPoem:W().min(0).max(1e5),coefSong:W().min(0).max(1e5),coefClip:W().min(0).max(1e5)}),Dr=ve({amountRub:W().refine(a=>a!==0&&Math.abs(a)<=1e6,{message:"Сумма должна быть не равна 0 и в пределах ±1 000 000 ₽"}),comment:_().trim().min(2,"Укажите комментарий").max(300)}),Vr=ve({status:bn,resultText:_().trim().max(1e4).nullable().optional(),resultUrl:_().trim().max(500).nullable().optional(),refundOnFail:va().optional().default(!1)}),Zr=ve({question:_().trim().min(3).max(300),answer:_().trim().min(3).max(4e3),sortOrder:W().int().min(0).max(1e4).default(10),isPublished:va().default(!0)}),ga={bpm:118,key:"Am",cover:"/kwork-demos/zvukkadr-v2/img/cover1.jpg",accent:"#F5C518",scale:[220,246.94,261.63,293.66,329.63,349.23,392],bass:[110,87.31,98,82.41],pattern:"pop"},os={Поп:ga,Рэп:{bpm:94,key:"Cm",cover:"/kwork-demos/zvukkadr-v2/img/cover2.jpg",accent:"#9D7BFF",scale:[261.63,293.66,311.13,349.23,392,415.3,466.16],bass:[65.41,65.41,77.78,58.27],pattern:"rap"},Рок:{bpm:132,key:"Em",cover:"/kwork-demos/zvukkadr-v2/img/cover3.jpg",accent:"#29C7D9",scale:[329.63,369.99,392,440,493.88,523.25,587.33],bass:[82.41,98,110,73.42],pattern:"rock"},Шансон:{bpm:96,key:"Dm",cover:"/kwork-demos/zvukkadr-v2/img/cover1.jpg",accent:"#F59E0B",scale:[293.66,329.63,349.23,392,440,466.16,523.25],bass:[73.42,87.31,98,110],pattern:"chanson"},Синтвейв:{bpm:108,key:"Fm",cover:"/kwork-demos/zvukkadr-v2/img/cover2.jpg",accent:"#C084FC",scale:[349.23,392,415.3,466.16,523.25,554.37,622.25],bass:[87.31,69.3,77.78,65.41],pattern:"synthwave"}};function ct(a,e){const t=[];let s=a*9301+49297;for(let n=0;n<e;n++){s=(s*9301+49297)%233280;const r=s/233280,l=n/e,d=l<.1?.35+l*4:l<.28?.58+Math.sin(l*24)*.14:l<.54?.85+Math.sin(l*36)*.12:l<.68?.52+Math.cos(l*20)*.12:l<.9?.92+Math.sin(l*40)*.08:Math.max(.22,(1-l)*7.5),p=Math.min(1,Math.max(.14,d*(.52+r*.56)));t.push(Number(p.toFixed(3)))}return t}class zr{constructor(e){Me(this,"ctx",null);Me(this,"masterGain",null);Me(this,"analyser",null);Me(this,"freqData",null);Me(this,"stepTimer",null);Me(this,"noiseBuffer",null);Me(this,"cb");Me(this,"stepIndex",0);this.cb=e}init(){if(this.ctx)return;const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.analyser=this.ctx.createAnalyser(),this.analyser.fftSize=128,this.analyser.smoothingTimeConstant=.78,this.freqData=new Uint8Array(new ArrayBuffer(this.analyser.frequencyBinCount));const t=this.ctx.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=4,this.masterGain.connect(t),t.connect(this.analyser),this.analyser.connect(this.ctx.destination);const s=Math.floor(this.ctx.sampleRate*.25);this.noiseBuffer=this.ctx.createBuffer(1,s,this.ctx.sampleRate);const n=this.noiseBuffer.getChannelData(0);for(let r=0;r<s;r++)n[r]=Math.random()*2-1;this.applyVolume()}applyVolume(){if(!this.masterGain||!this.ctx)return;const e=this.cb.isMuted()||!this.cb.isAudioLaneEnabled()?0:this.cb.getVolume()*.42;this.masterGain.gain.setTargetAtTime(e,this.ctx.currentTime,.03)}start(e){if(this.init(),!this.ctx)return;this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.stop(),this.applyVolume();const t=60/e.bpm/4*1e3;this.syncTime(this.cb.getCurrentTime(),e.bpm),this.triggerStep(e),this.stepTimer=setInterval(()=>{if(this.cb.isPlaying()){if(this.cb.getTrimRange){const s=this.cb.getTrimRange(),n=this.cb.getCurrentTime();if(n<s.start-.05||n>s.end+.05)return}this.triggerStep(this.cb.getActiveTrack())}},t)}syncTime(e,t){this.stepIndex=Math.max(0,Math.floor(e*(t/60)*4))%64}stop(){this.stepTimer!==null&&(clearInterval(this.stepTimer),this.stepTimer=null)}destroy(){this.stop(),this.ctx&&(this.ctx.close().catch(()=>{}),this.ctx=null,this.masterGain=null,this.analyser=null,this.freqData=null)}triggerStep(e){if(!this.ctx||!this.masterGain)return;const t=os[e.genre]??ga,s=this.ctx.currentTime,n=this.stepIndex%16,r=Math.floor(this.stepIndex/16)%4,l=60/e.bpm/4,d=t.pattern,p=d==="pop"?[0,4,8,12]:d==="rap"?[0,7,10]:d==="rock"?[0,3,6,8,11]:d==="chanson"?[0,8]:[0,4,8,12],u=d==="rap"?[8]:[4,12],v=d==="rap"?[0,2,4,6,8,9,10,12,14,15]:d==="chanson"?[2,6,10,14]:[0,2,4,6,8,10,12,14];p.includes(n)&&this.playKick(s,d==="rap"?135:155,d==="rap"?.34:.22),u.includes(n)&&this.playSnare(s,d==="rock"?.22:.14),v.includes(n)&&this.playHat(s,n%4===2?.08:.045);const y=t.bass[r%t.bass.length]??110;if((d==="synthwave"&&n%2===0||d==="rock"&&n%2===0||d==="pop"&&[0,3,6,8,11,14].includes(n)||d==="rap"&&[0,7,10].includes(n)||d==="chanson"&&[0,6,8,14].includes(n))&&this.playBass(s,y,l*(d==="rap"?3.2:1.7),d),n===0||d==="chanson"&&(n===4||n===12)){const I=r%4,E=t.scale[I%t.scale.length]??220,Y=t.scale[(I+2)%t.scale.length]??261.63,j=t.scale[(I+4)%t.scale.length]??329.63;this.playChord(s,[E,Y,j],l*(d==="chanson"?3.5:14),d)}if([0,2,4,7,8,10,12,14].includes(n)){const I=(e.seed+r*3+n)%t.scale.length;let E=t.scale[I]??220;e.voice==="Женский"?E*=1.5:e.voice==="Мужской"?E*=.75:e.voice==="Дуэт"&&(E*=n%4===0?1.5:1),(e.seed+n+r)%5!==0&&this.playLead(s,E,l*1.9,e.voice)}this.stepIndex=(this.stepIndex+1)%64}playKick(e,t,s){if(!this.ctx||!this.masterGain)return;const n=this.ctx.createOscillator(),r=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(t,e),n.frequency.exponentialRampToValueAtTime(38,e+s),r.gain.setValueAtTime(.62,e),r.gain.exponentialRampToValueAtTime(.001,e+s),n.connect(r),r.connect(this.masterGain),n.start(e),n.stop(e+s+.02)}playSnare(e,t){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.value=1850;const r=this.ctx.createGain();r.gain.setValueAtTime(.24,e),r.gain.exponentialRampToValueAtTime(.001,e+t),s.connect(n),n.connect(r),r.connect(this.masterGain),s.start(e),s.stop(e+t+.02)}playHat(e,t){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="highpass",n.frequency.value=6800;const r=this.ctx.createGain();r.gain.setValueAtTime(.11,e),r.gain.exponentialRampToValueAtTime(.001,e+t),s.connect(n),n.connect(r),r.connect(this.masterGain),s.start(e),s.stop(e+t+.01)}playBass(e,t,s,n){if(!this.ctx||!this.masterGain)return;const r=this.ctx.createOscillator(),l=this.ctx.createBiquadFilter(),d=this.ctx.createGain();r.type=n==="synthwave"||n==="rock"?"sawtooth":"triangle",r.frequency.setValueAtTime(t,e),l.type="lowpass",l.frequency.setValueAtTime(n==="rap"?260:540,e),d.gain.setValueAtTime(.32,e),d.gain.exponentialRampToValueAtTime(.001,e+s),r.connect(l),l.connect(d),d.connect(this.masterGain),r.start(e),r.stop(e+s+.02)}playChord(e,t,s,n){if(!(!this.ctx||!this.masterGain))for(const r of t){const l=this.ctx.createOscillator(),d=this.ctx.createBiquadFilter(),p=this.ctx.createGain();l.type=n==="rock"?"sawtooth":"triangle",l.frequency.setValueAtTime(r,e),d.type="lowpass",d.frequency.value=n==="synthwave"?1400:1050,p.gain.setValueAtTime(.001,e),p.gain.linearRampToValueAtTime(.075,e+.05),p.gain.exponentialRampToValueAtTime(.001,e+s),l.connect(d),d.connect(p),p.connect(this.masterGain),l.start(e),l.stop(e+s+.04)}}playLead(e,t,s,n){if(!this.ctx||!this.masterGain)return;const r=this.ctx.createOscillator(),l=this.ctx.createBiquadFilter(),d=this.ctx.createGain();r.type=n==="Мужской"?"triangle":"sine",r.frequency.setValueAtTime(t,e),l.type="bandpass",l.frequency.value=n==="Женский"?1600:950,l.Q.value=1.2,d.gain.setValueAtTime(.001,e),d.gain.linearRampToValueAtTime(.14,e+.03),d.gain.exponentialRampToValueAtTime(.001,e+s),r.connect(l),l.connect(d),d.connect(this.masterGain),r.start(e),r.stop(e+s+.03)}getEnergy(){if(!this.analyser||!this.freqData||!this.cb.isPlaying())return 0;this.analyser.getByteFrequencyData(this.freqData);let e=0;for(let t=0;t<24;t++)e+=this.freqData[t]??0;return e/6120}getSpectrum(){return!this.analyser||!this.freqData||!this.cb.isPlaying()?null:(this.analyser.getByteFrequencyData(this.freqData),this.freqData)}}function Hr(a,e,t,s){const n=ns(e,t,s),r=la(t),l=n.rawWords>0&&n.rawWords<s.minWords?` (мин. ${s.minWords})`:"",d=n.pricingMode==="fixed"?`
      <div class="calc-metrics">
        <div class="calc-metric">
          <span class="calc-metric-label">Режим расчёта</span>
          <span class="calc-metric-val">Фикс. цена</span>
        </div>
        <div class="calc-metric">
          <span class="calc-metric-label">Тариф режима</span>
          <span class="calc-metric-val">${m(ge(n.coef))}</span>
        </div>
      </div>
    `:`
      <div class="calc-metrics">
        <div class="calc-metric">
          <span class="calc-metric-label">Слов (X)</span>
          <span class="calc-metric-val">${n.effectiveWords}${m(l)}</span>
        </div>
        <div class="calc-metric">
          <span class="calc-metric-label">Коэффициент (Кг)</span>
          <span class="calc-metric-val">× ${n.coef}</span>
        </div>
      </div>
    `;a.innerHTML=`
    <div class="calc-box" aria-live="polite">
      <div class="calc-head">
        <span class="calc-title">Калькулятор · ${m(r)}</span>
        <span class="calc-formula-badge">${m(n.formulaText)}</span>
      </div>

      ${d}

      <div class="calc-total-row">
        <span>Примерная стоимость:</span>
        <strong class="calc-total-val">${m(ge(n.totalRub))}</strong>
      </div>
    </div>
  `}const kn="zvukkadr_timeline_edits_v1";function Za(){try{const a=localStorage.getItem(kn);if(!a)return{};const e=JSON.parse(a);return!e||typeof e!="object"?{}:e}catch{return{}}}function on(a){try{localStorage.setItem(kn,JSON.stringify(a))}catch{}}const Wr=[{id:"trk-1",title:"Огни на Садовом",genre:"Поп",mood:"Ночной",voice:"Женский",bpm:118,key:"Am",duration:148,cover:"/kwork-demos/zvukkadr-v2/img/cover1.jpg",hasVideo:!0,format:"16:9",fav:!0,seed:11,scenes:[{label:"Интро · Вокал в студии",weight:22},{label:"Куплет · Ночной проспект",weight:28},{label:"Припев · Огни кольца",weight:32},{label:"Финал · Крупный план",weight:18}],lyrics:[{time:0,text:"Огни на Садовом горят до утра"},{time:18,text:"И ритм мегаполиса шепчет нам да"},{time:36,text:"В наушниках пульс, отраженье витрин"},{time:56,text:"Мы крутим пластинку, и город един"},{time:76,text:"Лети выше крыш, лови этот свет"},{time:98,text:"На каждой волне оставляем свой след"},{time:120,text:"Огни на Садовом не гаснут для нас"}],waveform:ct(11,108)},{id:"trk-2",title:"Неоновый пульс",genre:"Синтвейв",mood:"Ночной",voice:"Дуэт",bpm:108,key:"Fm",duration:164,cover:"/kwork-demos/zvukkadr-v2/img/cover2.jpg",hasVideo:!0,format:"16:9",fav:!0,seed:27,scenes:[{label:"Интро · Аналоговый пульт",weight:20},{label:"Куплет · Лазерный тоннель",weight:30},{label:"Дроп · Неон и кассеты",weight:32},{label:"Аутро · Закат 1986",weight:18}],lyrics:[{time:0,text:"Холодный неон на ладонях дрожит"},{time:22,text:"Сквозь дымку винила синтезатор звучит"},{time:46,text:"Мы мчим по прямой в горизонт из огней"},{time:72,text:"И время застыло в кассете теней"},{time:98,text:"Включай этот пульс на предельную мощь"},{time:126,text:"Неоновый город встречает всю ночь"}],waveform:ct(27,108)},{id:"trk-3",title:"Стадион огней",genre:"Рок",mood:"Драйв",voice:"Мужской",bpm:132,key:"Em",duration:176,cover:"/kwork-demos/zvukkadr-v2/img/cover3.jpg",hasVideo:!0,format:"16:9",fav:!1,seed:43,scenes:[{label:"Выход на сцену · Прожекторы",weight:20},{label:"Рифф · Тысячи голосов",weight:28},{label:"Припев · Конфетти и свет",weight:34},{label:"Бис · Финальный аккорд",weight:18}],lyrics:[{time:0,text:"Взлетают прожекторы прямо в зенит"},{time:24,text:"И тысячи рук держат бешеный бит"},{time:52,text:"Гитара ревёт, поднимая волну"},{time:80,text:"Мы эту вершину сегодня возьмём"},{time:112,text:"Стадион огней поёт в унисон"},{time:144,text:"И гремит наш припев как живой горизонт"}],waveform:ct(43,108)},{id:"trk-4",title:"Ночной бит 808",genre:"Рэп",mood:"Драйв",voice:"Мужской",bpm:94,key:"Cm",duration:138,cover:"/kwork-demos/zvukkadr-v2/img/cover2.jpg",hasVideo:!0,format:"9:16",fav:!1,seed:59,scenes:[{label:"Интро · Сэмплер и бас",weight:24},{label:"Куплет 1 · Ночной квартал",weight:30},{label:"Хук · Красный неон",weight:28},{label:"Аутро · Затихание",weight:18}],lyrics:[{time:0,text:"Студия дышит, на пульте горят фейдера"},{time:20,text:"Восемьсот восьмой качает квартал до утра"},{time:44,text:"Каждое слово точнее, чем выстрел в бит"},{time:68,text:"Свой маршрут на карте, свой уверенный ритм"},{time:94,text:"Без лишних пауз — выкручивай звук на ноль"},{time:116,text:"Ночной мегаполис помнит наш пароль"}],waveform:ct(59,108)},{id:"trk-5",title:"Дорога до рассвета",genre:"Шансон",mood:"Лирика",voice:"Мужской",bpm:96,key:"Dm",duration:154,cover:"/kwork-demos/zvukkadr-v2/img/cover1.jpg",hasVideo:!1,format:"16:9",fav:!1,seed:73,scenes:[{label:"Интро · Тёплый микрофон",weight:25},{label:"Куплет · Трасса и фары",weight:32},{label:"Припев · Первые лучи",weight:27},{label:"Кода · Акустика",weight:16}],lyrics:[{time:0,text:"Километры ложатся под свет дальних фар"},{time:24,text:"Над рекою стелится утренний пар"},{time:52,text:"Пусть гитара споёт про друзей и пути"},{time:80,text:"Где бы ни был, тепло помогает идти"},{time:108,text:"До рассвета осталось всего полчаса"},{time:132,text:"И встречают родные на кухне глаза"}],waveform:ct(73,108)},{id:"trk-6",title:"Высота мечты",genre:"Поп",mood:"Праздник",voice:"Женский",bpm:124,key:"Gm",duration:140,cover:"/kwork-demos/zvukkadr-v2/img/cover3.jpg",hasVideo:!0,format:"9:16",fav:!0,seed:89,scenes:[{label:"Открытие · Вспышки света",weight:22},{label:"Куплет · Танцпол",weight:28},{label:"Припев · Конфетти",weight:32},{label:"Финал · Салют",weight:18}],lyrics:[{time:0,text:"Сегодня вечер зажигает миллион огней"},{time:22,text:"Поднимем руки выше, станет музыка сильней"},{time:46,text:"Сбывается всё то, о чём мечтали мы вчера"},{time:72,text:"И до рассвета продолжается наша игра"},{time:98,text:"На высоте мечты, где слышен смех друзей"},{time:120,text:"Лови мгновенье — этот праздник для тебя"}],waveform:ct(89,108)}],Gr={birthday:{prompt:"Тёплый и энергичный хит-поздравление на день рождения подруги Анны: искренние пожелания, звонкий припев для танцев, праздничный видеоряд с золотым конфетти и огнями.",genre:"Поп",mood:"Праздник",voice:"Женский",format:"16:9"},cyber:{prompt:"Ночная поездка по проспекту в стиле ретро-синтвейв 80-х: пульсирующий аналоговый бас, дуэтный вокал с эхом, неоновые отражения дождя на лобовом стекле.",genre:"Синтвейв",mood:"Ночной",voice:"Дуэт",format:"16:9"}},fa={Поп:`Зажигаем огни на закате дня,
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
Где мечты и мелодии вечными стали.`};function za(a,e){var I;const t=a.params.genre??"Поп",s=a.params.mood??"Драйв",n=a.params.voice??"Женский",r=a.params.format??"16:9",l=os[t]??ga,p=(((I=a.resultText)==null?void 0:I.trim())||a.prompt.trim()).split(/\n+/).map(E=>E.trim()).filter(E=>E.length>0),u=p.length>0?p.slice(0,8):[(fa[t]??fa.Поп??"").split(`
`)[0]??a.title],v=140+e*11%34,y=Math.max(8,Math.floor(v/Math.max(1,u.length))),g=100+e*17;return{id:`order-${a.id}`,title:a.title||"Новый проект",genre:t,mood:s,voice:n,bpm:l.bpm,key:l.key,duration:v,cover:l.cover,hasVideo:a.mode==="clip",format:r,fav:!0,seed:g,scenes:[{label:`Интро · ${s}`,weight:22},{label:`Куплет · ${t}`,weight:28},{label:`Припев · ${r}`,weight:32},{label:"Финал · Мастер",weight:18}],lyrics:u.map((E,Y)=>({time:Y*y,text:E})),waveform:ct(g,108)}}function Kr(a,e){var Is;const t=new Map,s=i=>i.map(o=>({...o})),n=i=>i.map(o=>({...o})),r=i=>{t.has(i.id)||t.set(i.id,{scenes:s(i.scenes),lyrics:n(i.lyrics)});const o=Za()[i.id];if(o&&(Array.isArray(o.scenes)&&o.scenes.length>0&&(i.scenes=o.scenes.filter(c=>c&&typeof c.label=="string"&&typeof c.weight=="number").map(c=>({label:c.label,weight:Math.max(1,c.weight)}))),Array.isArray(o.lyrics)&&o.lyrics.length>0&&(i.lyrics=o.lyrics.filter(c=>c&&typeof c.text=="string"&&typeof c.time=="number").map(c=>({time:Math.max(0,c.time),text:c.text}))),typeof o.trimStart=="number"&&typeof o.trimEnd=="number")){const c=Math.max(0,Math.min(i.duration-2,o.trimStart)),f=Math.max(c+2,Math.min(i.duration,o.trimEnd));i.trimStart=c,i.trimEnd=f}},l=Wr.map(i=>{const o={...i,scenes:s(i.scenes),lyrics:n(i.lyrics)};return r(o),o});let d=((Is=l[0])==null?void 0:Is.id)??"trk-1",p="all",u="",v="cover",y=!1,g=24,I=!0,E=.78,Y=!1,j=!0,re=!0,P=!0,R=!1,F=null,q=!1,G=!1,h=null,O=0,H="song";const A={genre:"Поп",mood:"Драйв",voice:"Женский",format:"16:9"},k=()=>l.find(i=>i.id===d)??l[0],T=i=>{const o=Math.max(0,Math.min(i.duration-2,i.trimStart??0)),c=Math.max(o+2,Math.min(i.duration,i.trimEnd??i.duration));return{start:o,end:c}},Q=i=>{const o=i.scenes.reduce((f,$)=>f+Math.max(1,$.weight),0)||1;let c=0;return i.scenes.map((f,$)=>{const z=Math.max(1,f.weight),ae=z/o,ne=c,te=$===i.scenes.length-1?i.duration:c+ae*i.duration;return c=te,{start:ne,end:te,weight:z}})},M=()=>{const i=k(),o=T(i),c=Za();c[i.id]={scenes:s(i.scenes),lyrics:n(i.lyrics),trimStart:o.start,trimEnd:o.end},on(c)},L=()=>{const i=Math.max(0,l.findIndex($=>$.id===d)),o=l.length,c=l[(i-1+o)%o]??l[0],f=l[(i+1)%o]??l[0];return{prev:c,next:f}},U=new zr({getActiveTrack:k,isPlaying:()=>y,getCurrentTime:()=>g,getVolume:()=>E,isMuted:()=>Y,isAudioLaneEnabled:()=>re,getTrimRange:()=>T(k())}),ie=we(N.publicConfig.operatorTelegramUrl),pe=we(N.publicConfig.operatorMaxUrl);a.innerHTML=`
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
          <div class="operator-help-actions">
            ${ie?`<a id="studioOperatorLink" href="${m(ie)}" target="_blank" rel="noopener noreferrer" class="operator-help-link">Telegram</a>`:""}
            ${pe?`<a id="studioOperatorMaxLink" href="${m(pe)}" target="_blank" rel="noopener noreferrer" class="operator-help-link operator-help-link-secondary">MAX</a>`:""}
            ${!ie&&!pe?'<span class="operator-help-link">Оператор</span>':""}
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
  `;const x=i=>a.querySelector(i),Oe=x("#workspace"),_e=x("#trackList"),Ve=x("#trackCountBadge"),Lt=x("#activeTrackTitle"),at=x("#metaGenre"),Pt=x("#metaBpm"),ut=x("#metaKey"),Rt=x("#metaVoice"),mt=x("#viewCover"),pt=x("#viewVideo"),ft=x("#viewLyrics"),J=x("#heroDisc"),se=x("#heroCoverImg"),be=x("#heroPlayOverlay"),je=x("#heroPlayIcon"),Ot=x("#prevCoverBtn"),ds=x("#prevCoverImg"),us=x("#prevCoverLabel"),ba=x("#nextCoverBtn"),ms=x("#nextCoverImg"),ps=x("#nextCoverLabel"),fs=x("#captionCurrent"),hs=x("#captionNext"),Ht=x("#haloCanvas"),Wt=x("#videoStageCanvas"),vs=x("#videoSceneBadge"),gs=x("#videoTimecodeBadge"),Ze=x("#lyricsStageBox"),ce=x("#waveformWrap"),st=x("#waveformCanvas"),nt=x("#waveTooltip"),bs=x("#timeCurrent"),ys=x("#timeDuration"),ya=x("#playPauseBtn"),xs=x("#playPauseIcon"),xa=x("#prevTrackBtn"),ka=x("#nextTrackBtn"),wa=x("#seekBackBtn"),_a=x("#seekFwdBtn"),Gt=x("#loopBtn"),rt=x("#muteBtn"),Kt=x("#volumeSlider"),ks=x("#timelineTicks"),Te=x("#timelineGrid"),Ta=x("#timelineTrimZone"),ws=x("#timelinePlayhead"),Sa=x("#tlSplitBtn"),$a=x("#tlTrimInBtn"),Ca=x("#tlTrimOutBtn"),qt=x("#tlMoveLeftBtn"),Bt=x("#tlMoveRightBtn"),It=x("#tlDeleteClipBtn"),Ea=x("#tlResetBtn"),_s=x("#tlTrimBadge"),ht=x("#timelineClipEditor"),Aa=x("#tlClipEditorLabel"),ze=x("#tlClipEditInput"),Ma=x("#tlClipApplyBtn"),La=x("#tlClipCloseBtn"),qe=x("#videoLane"),vt=x("#audioLane"),gt=x("#lyricsLane"),Xt=x("#toggleVideoLane"),Yt=x("#toggleAudioLane"),Qt=x("#toggleLyricsLane"),ye=x("#promptInput"),Pa=x("#autoLyricsBtn"),it=x("#generateBtn"),bt=x("#genProgress"),Jt=x("#genStageLabel"),ea=x("#genPercent"),yt=x("#genBarFill"),ot=x("#studioActiveOrderCard"),Ts=x("#calculatorBoxMount"),Ss=new Map,Ra=i=>{const o=Ss.get(i);if(o)return o;const c=new Image;return c.src=i,Ss.set(i,c),c};["/kwork-demos/zvukkadr-v2/img/cover1.jpg","/kwork-demos/zvukkadr-v2/img/cover2.jpg","/kwork-demos/zvukkadr-v2/img/cover3.jpg"].forEach(Ra);const xt=()=>{Ts&&Hr(Ts,(ye==null?void 0:ye.value)??"",H,N.publicConfig.calculator)},$n=()=>{const i=u.trim().toLowerCase();return l.filter(o=>p==="video"&&!o.hasVideo||p==="fav"&&!o.fav?!1:i?`${o.title} ${o.genre} ${o.mood} ${o.voice} ${o.lyrics.map(f=>f.text).join(" ")}`.toLowerCase().includes(i):!0)},Fe=()=>{if(!_e||!Ve)return;const i=$n();if(Ve.textContent=String(i.length),i.length===0){_e.innerHTML='<div class="library-empty">По выбранному фильтру треки не найдены</div>';return}_e.innerHTML=i.map(o=>{const c=o.id===d,f=c&&y?'<span class="eq-bars" aria-hidden="true"><span></span><span></span><span></span></span>':'<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="7 5 19 12 7 19 7 5" /></svg>';return`
          <div class="track-item ${c?"is-active":""}" data-track-id="${m(o.id)}" role="listitem" tabindex="0">
            <div class="track-thumb-wrap">
              <img class="track-thumb" src="${m(o.cover)}" alt="${m(o.title)}" />
              <span class="track-play-overlay">${f}</span>
            </div>
            <div class="track-info">
              <span class="track-name">${m(o.title)}</span>
              <span class="track-sub">${m(o.genre)} · ${o.bpm} BPM${o.hasVideo?" · Клип":""}</span>
            </div>
            <div class="track-right">
              <span class="track-dur">${Ie(o.duration)}</span>
              <button type="button" class="fav-btn ${o.fav?"is-fav":""}" data-fav-id="${m(o.id)}" aria-label="Добавить в избранное" title="Избранное">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="${o.fav?"currentColor":"none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </button>
            </div>
          </div>
        `}).join("")},Oa=(i,o)=>{let c=0;for(let f=0;f<i.lyrics.length;f++){const $=i.lyrics[f];$&&o>=$.time&&(c=f)}return c},ta=()=>{if(!Ze)return;const i=k(),o=Oa(i,g);Ze.innerHTML=i.lyrics.map((c,f)=>`
          <button type="button" class="lyric-row ${f===o?"is-active":""}" data-lyric-time="${c.time}">
            <span class="lyric-time">${Ie(c.time)}</span>
            <span class="lyric-text">${m(c.text)}</span>
          </button>
        `).join("")},Cn=()=>{if(!ht||!Aa||!ze)return;const i=k();if(!h){ht.hidden=!0;return}if(h.lane==="video"){const o=i.scenes[h.index];if(!o){h=null,ht.hidden=!0;return}ht.hidden=!1,Aa.textContent=`Сцена #${h.index+1}`,ze.value=o.label}else{const o=i.lyrics[h.index];if(!o){h=null,ht.hidden=!0;return}ht.hidden=!1,Aa.textContent=`Титр #${h.index+1}`,ze.value=o.text}},Be=()=>{const i=k(),o=T(i);if(_s&&(_s.textContent=`${Ie(o.start)} — ${Ie(o.end)}`),ks){const c=[0,.25,.5,.75,1];ks.innerHTML=c.map(f=>`<span>${Ie(i.duration*f)}</span>`).join("")}if(qe&&(qe.innerHTML=i.scenes.map((c,f)=>`
            <div class="tl-clip tl-clip-video ${(h==null?void 0:h.lane)==="video"&&h.index===f?"is-selected":""}" data-lane="video" data-clip-index="${f}" style="flex: ${c.weight} 1 0;">
              <img src="${m(i.cover)}" alt="" />
              <span>${m(c.label)}</span>
            </div>
          `).join(""),qe.classList.toggle("is-dimmed",!j)),vt){const c=[{label:`Вокальная дорожка (${i.voice})`,weight:46},{label:`Аранжировка и бас · ${i.bpm} BPM`,weight:34},{label:"Мастеринг -14 LUFS",weight:20}];vt.innerHTML=c.map(f=>`
            <div class="tl-clip tl-clip-audio" style="flex: ${f.weight} 1 0;">
              <span>${m(f.label)}</span>
            </div>
          `).join(""),vt.classList.toggle("is-dimmed",!re)}if(gt){const c=i.lyrics.slice(0,6);gt.innerHTML=c.map((f,$)=>`
            <div class="tl-clip tl-clip-lyrics ${(h==null?void 0:h.lane)==="lyrics"&&h.index===$?"is-selected":""}" data-lane="lyrics" data-clip-index="${$}" style="flex: 1 1 0;">
              <span>${m(f.text)}</span>
            </div>
          `).join(""),gt.classList.toggle("is-dimmed",!P)}if(qt&&Bt){const c=(h==null?void 0:h.lane)==="video";qt.disabled=!c||((h==null?void 0:h.index)??0)<=0,Bt.disabled=!c||((h==null?void 0:h.index)??0)>=i.scenes.length-1}if(It){const c=(h==null?void 0:h.lane)==="video"?i.scenes.length>1:(h==null?void 0:h.lane)==="lyrics"?i.lyrics.length>1:!1;It.disabled=!c}Cn()},qa=()=>{const i='<polygon points="7 5 19 12 7 19 7 5" />',o='<rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" />';xs&&(xs.innerHTML=y?o:i),je&&(je.innerHTML=y?o:i),J==null||J.classList.toggle("is-playing",y)},Ce=()=>{const i=k(),o=i.duration>0?Math.min(1,Math.max(0,g/i.duration)):0;bs&&(bs.textContent=Ie(g)),ce==null||ce.setAttribute("aria-valuenow",String(Math.round(o*100)));const c=Oa(i,g),f=i.lyrics[c],$=i.lyrics[c+1];if(fs&&(fs.textContent=P?f?f.text:i.title:"Титры скрыты на дорожке ТИТРЫ"),hs&&(hs.textContent=P&&$?$.text:`${i.genre} · ${i.bpm} BPM · ${i.voice}`),Ze==null||Ze.querySelectorAll(".lyric-row").forEach((te,he)=>{te.classList.toggle("is-active",he===c)}),qe&&Te&&ws){const te=qe.getBoundingClientRect(),he=Te.getBoundingClientRect();if(te.width>0&&he.width>0){const me=te.left-he.left,xe=me+o*te.width;if(ws.style.left=`${xe}px`,Ta){const Se=T(i),$e=i.duration>0?Se.start/i.duration:0,oe=i.duration>0?Se.end/i.duration:1,ue=me+$e*te.width,K=Math.max(8,(oe-$e)*te.width);Ta.style.left=`${ue}px`,Ta.style.width=`${K}px`}}}let ae=Q(i).findIndex(te=>g>=te.start&&g<=te.end);ae<0&&(ae=Math.min(Math.max(0,i.scenes.length-1),Math.floor(o*i.scenes.length)));const ne=i.scenes[ae];vs&&(vs.textContent=`СЦЕНА 0${ae+1} · ${ne?ne.label.toUpperCase():"КЛИП"}`),gs&&(gs.textContent=`${Jn(g)} · 24 FPS`)},kt=()=>{if(!st)return;const i=st.getContext("2d");if(!i)return;const o=window.devicePixelRatio||1,c=st.width/o,f=st.height/o;if(c<=0||f<=0)return;i.save(),i.scale(o,o),i.clearRect(0,0,c,f);const $=k(),z=$.waveform,ae=z.length,ne=$.duration>0?g/$.duration:0,te=U.getEnergy(),he=10,me=c-he*2,xe=me/ae,Se=Math.max(2,xe*.62),$e=f*.5,oe=f*.42;i.fillStyle="rgba(255, 255, 255, 0.05)",i.fillRect(he,$e-.5,me,1);for(let K=0;K<ae;K++){const Ee=K/ae,Re=he+K*xe,We=y&&Math.abs(Ee-ne)<.045?1+te*.35:1,Tt=z[K]??.3,Ns=Math.min(oe,Tt*oe*We),On=Ee<=ne,qn=F!==null&&Ee<=F;On?i.fillStyle="#F5C518":qn?i.fillStyle="rgba(245, 197, 24, 0.42)":i.fillStyle="#323747";const Us=$e-Ns,js=Math.max(3,Ns*2);i.beginPath(),typeof i.roundRect=="function"?i.roundRect(Re,Us,Se,js,2):i.rect(Re,Us,Se,js),i.fill()}const ue=he+ne*me;i.fillStyle="#FFF7D6",i.fillRect(ue-1,4,2,f-8),i.beginPath(),i.arc(ue,$e,5,0,Math.PI*2),i.fillStyle="#F5C518",i.fill(),i.lineWidth=2,i.strokeStyle="#0D0E12",i.stroke(),i.restore()},Ba=()=>{if(!ce||!st)return;const i=ce.getBoundingClientRect();if(i.width<=0||i.height<=0)return;const o=window.devicePixelRatio||1;st.width=Math.round(i.width*o),st.height=Math.round(i.height*o),kt()},En=i=>{if(!Ht)return;const o=Ht.getContext("2d");if(!o)return;const c=Ht.width,f=Ht.height,$=c/2,z=f/2;o.clearRect(0,0,c,f);const ae=48,ne=104,te=U.getSpectrum(),he=i*.002;for(let me=0;me<ae;me++){const xe=me/ae*Math.PI*2-Math.PI/2;let Se=.08+Math.sin(he+me*.45)*.04;te&&y&&(Se=.1+(te[me%32]??0)/255*.78);const $e=6+Se*20,oe=$+Math.cos(xe)*ne,ue=z+Math.sin(xe)*ne,K=$+Math.cos(xe)*(ne+$e),Ee=z+Math.sin(xe)*(ne+$e);o.strokeStyle=y?`rgba(245, 197, 24, ${.28+Se*.68})`:"rgba(245, 197, 24, 0.18)",o.lineWidth=2.4,o.lineCap="round",o.beginPath(),o.moveTo(oe,ue),o.lineTo(K,Ee),o.stroke()}},$s=i=>{var $e;if(!Wt)return;const o=Wt.getContext("2d");if(!o)return;const c=Wt.width,f=Wt.height,$=k(),z=Ra($.cover),ae=U.getEnergy(),ne=U.getSpectrum(),te=i*.001;if(o.clearRect(0,0,c,f),o.fillStyle="#08090C",o.fillRect(0,0,c,f),z.complete&&z.naturalWidth>0){const oe=j?1.08+Math.sin(te*.45)*.05+ae*.06:1.02,ue=j?Math.cos(te*.35)*24:0,K=j?Math.sin(te*.28)*16:0,Ee=z.naturalWidth/z.naturalHeight,Re=c/f;let We=c*oe,Tt=f*oe;Ee>Re?We=Tt*Ee:Tt=We/Ee,o.save(),o.drawImage(z,(c-We)/2+ue,(f-Tt)/2+K,We,Tt),o.restore()}const he=o.createRadialGradient(c*.5,f*.45,c*.15,c*.5,f*.5,c*.68);if(he.addColorStop(0,"rgba(13, 14, 18, 0.14)"),he.addColorStop(1,"rgba(13, 14, 18, 0.82)"),o.fillStyle=he,o.fillRect(0,0,c,f),j){const oe=os[$.genre]??ga,ue=o.createRadialGradient(c*(.3+Math.sin(te*.6)*.22),f*.35,10,c*.5,f*.5,c*.52);ue.addColorStop(0,`rgba(245, 197, 24, ${.14+ae*.32})`),ue.addColorStop(1,"rgba(245, 197, 24, 0)"),o.fillStyle=ue,o.fillRect(0,0,c,f);for(let K=0;K<16;K++){const Ee=(K*89+te*(16+K%5*6))%(c+40)-20,Re=f-(K*53+te*(22+K%4*8))%(f+40),We=2+K%4*1.4+ae*3;o.beginPath(),o.arc(Ee,Re,We,0,Math.PI*2),o.fillStyle=K%3===0?oe.accent:"rgba(245, 197, 24, 0.42)",o.globalAlpha=.28+K%3*.12,o.fill()}o.globalAlpha=1}const me=42,Se=(c-80)/me;for(let oe=0;oe<me;oe++){let ue=.14+Math.abs(Math.sin(te*2.5+oe*.35))*.12;ne&&y&&(ue=.12+(ne[oe%32]??0)/255*.85);const K=6+ue*44;o.fillStyle="rgba(245, 197, 24, 0.72)",o.fillRect(40+oe*Se,f-22-K,Math.max(4,Se*.58),K)}if(P){const oe=Oa($,g),ue=(($e=$.lyrics[oe])==null?void 0:$e.text)??$.title;o.save(),o.font='700 28px "Space Grotesk", "Inter", sans-serif',o.textAlign="center",o.textBaseline="middle";const K=Math.min(c-80,o.measureText(ue).width+44),Ee=(c-K)/2,Re=f-134;o.fillStyle="rgba(13, 14, 18, 0.76)",o.beginPath(),typeof o.roundRect=="function"?o.roundRect(Ee,Re,K,54,12):o.rect(Ee,Re,K,54),o.fill(),o.strokeStyle="rgba(245, 197, 24, 0.45)",o.lineWidth=1.5,o.stroke(),o.fillStyle="#F4F5F7",o.fillText(ue,c/2,Re+28,c-110),o.restore()}},Ia=()=>{const i=k(),{prev:o,next:c}=L();Lt&&(Lt.textContent=i.title),at&&(at.textContent=i.genre),Pt&&(Pt.textContent=`${i.bpm} BPM`),ut&&(ut.textContent=i.key),Rt&&(Rt.textContent=i.voice),ys&&(ys.textContent=Ie(i.duration)),se&&(se.src=i.cover,se.alt=`Обложка трека ${i.title}`),ds&&(ds.src=o.cover),us&&(us.textContent=o.title),ms&&(ms.src=c.cover),ps&&(ps.textContent=c.title),Ra(i.cover),ta(),Be(),Ce(),kt()},Cs=()=>{y=!1,U.stop(),qa(),Fe()},Na=()=>{const i=k(),o=T(i);(g<o.start||g>=o.end-.15)&&(g=o.start),y=!0,U.start(i),qa(),Fe()},aa=()=>{y?Cs():Na()},lt=(i,o)=>{if(!l.some(f=>f.id===i))return;d=i,h=null;const c=k();g=T(c).start,Ia(),Fe(),(o||y)&&Na()},Pe=i=>{const o=k();g=Math.min(o.duration,Math.max(0,i)),y&&(U.stepIndex=Math.floor(g*(o.bpm/60)*4)%32),Ce(),kt()},sa=i=>{v=i,a.querySelectorAll("[data-stage-mode]").forEach(o=>{const c=o.dataset.stageMode===i;o.classList.toggle("is-active",c),o.setAttribute("aria-selected",String(c))}),mt==null||mt.classList.toggle("is-visible",i==="cover"),pt==null||pt.classList.toggle("is-visible",i==="video"),ft==null||ft.classList.toggle("is-visible",i==="lyrics"),i==="video"&&$s(performance.now())},Ua=i=>{Oe==null||Oe.setAttribute("data-mobile-tab",i),a.querySelectorAll("[data-mobile-switch]").forEach(o=>{o.classList.toggle("is-active",o.dataset.mobileSwitch===i)}),i==="stage"&&requestAnimationFrame(()=>{Ba(),Ce()})},He=(i,o)=>{i==="format"?A.format=o==="9:16"?"9:16":"16:9":A[i]=o;const c={genre:"#genreChips [data-genre]",mood:"#moodChips [data-mood]",voice:"#voiceToggle [data-voice]",format:"#videoFormatToggle [data-format]"},f={genre:"genre",mood:"mood",voice:"voice",format:"format"};a.querySelectorAll(c[i]).forEach($=>{$.classList.toggle("is-selected",$.dataset[f[i]]===o)})},An=i=>{H=i,a.querySelectorAll("[data-gen-mode]").forEach(o=>{const c=o.dataset.genMode===i;o.classList.toggle("is-selected",c),o.setAttribute("aria-selected",String(c))}),xt()};let wt=null,na=null,Nt=!1;const _t=()=>{wt!==null&&(clearTimeout(wt),wt=null)},Es=i=>{var xe,Se,$e;if(!ot||Nt)return;const o=i;ot.hidden=!1;const c=pn(o.resultUrl),f=typeof o.progressPct=="number"?Math.max(0,Math.min(100,Math.round(o.progressPct))):0,$=o.providerName==="manual";if(o.status==="pending"||o.status==="processing"){const oe=o.status==="pending"?"В очереди":`Генерация ${f}%`,ue=o.status==="pending"?12:Math.max(8,f);ot.innerHTML=`
        <div class="studio-order-head">
          <strong class="studio-order-title">${m(o.title)}</strong>
          <span class="status-badge status-${m(o.status)}">${m(oe)}</span>
        </div>
        <div class="gen-bar-track">
          <div class="gen-bar-fill" style="width: ${ue}%;"></div>
        </div>
        ${$?'<p class="studio-order-note">Заказ передан оператору. Готовый результат появится в Личном кабинете</p>':""}
      `;return}if(o.status==="failed"){const oe=((xe=o.errorMessage)==null?void 0:xe.trim())||"Не удалось выполнить генерацию";ot.innerHTML=`
        <div class="studio-order-head">
          <strong class="studio-order-title">${m(o.title)}</strong>
          <span class="status-badge status-failed">Ошибка</span>
        </div>
        <div class="studio-order-error">${m(oe)}</div>
        <p class="studio-order-note">Средства автоматически возвращены на баланс</p>
      `;return}const z=!!(c&&(o.mediaType==="audio"||/\.(mp3|wav)$/i.test(c)||o.mode==="song"&&o.mediaType!=="video")),ae=!!(c&&!z&&(o.mediaType==="video"||/\.mp4$/i.test(c)||o.mode==="clip")),ne=c?c.startsWith("/api/media/")&&!c.includes("?download=1")?`${c}?download=1`:c:null,te=z&&c&&ne?`
          <audio controls preload="metadata" src="${m(c)}" class="studio-order-media"></audio>
          <div class="studio-order-actions">
            <a href="${m(ne)}" download class="btn btn-subtle studio-order-btn">Скачать</a>
          </div>
        `:ae&&c&&ne?`
            <video controls playsinline preload="metadata" src="${m(c)}" class="studio-order-media"></video>
            <div class="studio-order-actions">
              <a href="${m(ne)}" download class="btn btn-subtle studio-order-btn">Скачать</a>
            </div>
          `:"",he=o.resultText?`
        <div class="studio-order-text-preview">${m(o.resultText)}</div>
        <div class="studio-order-actions">
          <button type="button" class="btn btn-subtle studio-order-btn" data-studio-copy-order>Скопировать текст</button>
          <button type="button" class="btn btn-subtle studio-order-btn" data-studio-download-txt>Скачать .txt</button>
        </div>
      `:"";ot.innerHTML=`
      <div class="studio-order-head">
        <strong class="studio-order-title">${m(o.title)}</strong>
        <span class="status-badge status-ready">Готово</span>
      </div>
      ${te}
      ${he}
    `;const me=o.resultText??"";me&&((Se=ot.querySelector("[data-studio-copy-order]"))==null||Se.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(me),B("Текст скопирован")}catch{B("Не удалось скопировать текст")}}),($e=ot.querySelector("[data-studio-download-txt]"))==null||$e.addEventListener("click",()=>{const oe=new Blob([me],{type:"text/plain;charset=utf-8"}),ue=URL.createObjectURL(oe),K=document.createElement("a");K.href=ue,K.download=`${(o.title||"zvukkadr").replace(/[\\/:*?"<>|]+/g,"_")}.txt`,document.body.appendChild(K),K.click(),K.remove(),URL.revokeObjectURL(ue)}))},Mn=i=>{const o=`order-${i.id}`,c=l.findIndex($=>$.id===o);if(c===-1)return;const f=za(i,c+1);r(f),l[c]=f,Fe(),d===o&&Ia()},Ln=i=>{_t(),na=i;const o=async()=>{if(!(Nt||na!==i))try{const{order:c}=await le.getOrderById(i);if(Nt||na!==i)return;Es(c);const f=c;if(c.status==="ready"){_t(),Mn(c),B(`Заказ «${c.title}» готов!`);return}if(c.status==="failed"){_t(),zs();return}f.providerName!=="manual"&&(wt=setTimeout(()=>{o()},3e3))}catch(c){if(Nt||na!==i)return;if(c instanceof ke&&(c.status===401||c.status===404)){_t();return}wt=setTimeout(()=>{o()},3e3)}};wt=setTimeout(()=>{o()},3e3)},Pn=async()=>{var c;if(R)return;if(!N.user){e.onOpenAuth("login");return}const i=(ye==null?void 0:ye.value.trim())??"",o=Ur.safeParse({mode:H,prompt:i,params:{genre:A.genre,mood:A.mood,voice:A.voice,format:A.format}});if(!o.success){B(((c=o.error.issues[0])==null?void 0:c.message)??"Введите текст или описание идеи"),ye==null||ye.focus();return}R=!0,_t(),it&&(it.disabled=!0),bt==null||bt.classList.add("is-active"),Jt&&(Jt.textContent="Отправка заказа в студию..."),ea&&(ea.textContent="40%"),yt&&(yt.style.width="40%");try{const f=await le.createOrder(o.data);Jt&&(Jt.textContent="Готово! Добавляем в студию..."),ea&&(ea.textContent="100%"),yt&&(yt.style.width="100%"),oa(f.user);const $=za(f.order,l.length+1);r($),l.unshift($),p="all",a.querySelectorAll("[data-lib-filter]").forEach(ae=>{const ne=ae.dataset.libFilter==="all";ae.classList.toggle("is-active",ne),ae.setAttribute("aria-selected",String(ne))}),lt($.id,f.order.mode!=="poem"),f.order.mode==="poem"?sa("lyrics"):f.order.mode==="clip"?sa("video"):sa("cover"),Ua("stage"),Es(f.order);const z=f.order;(f.order.status==="pending"||f.order.status==="processing")&&z.providerName!=="manual"?Ln(f.order.id):f.order.status==="failed"&&zs(),B(`Заказ «${$.title}» создан!`)}catch(f){f instanceof ke?f.status===401?e.onOpenAuth("login"):f.status===402&&f.insufficientBalance?e.onOpenTopup(f.insufficientBalance):B(f.message):B("Не удалось создать заказ. Попробуйте снова.")}finally{R=!1,it&&(it.disabled=!1),bt==null||bt.classList.remove("is-active"),yt&&(yt.style.width="0%")}};N.user&&le.getOrders().then(i=>{if(i.orders.length>0){const o=new Set(l.map(f=>f.id)),c=i.orders.map((f,$)=>{const z=za(f,$+10);return r(z),z}).filter(f=>!o.has(f.id));c.length>0&&(l.unshift(...c),Fe())}}).catch(()=>{}),_e==null||_e.addEventListener("click",i=>{const o=i.target,c=o.closest("[data-fav-id]");if(c){i.stopPropagation();const $=c.dataset.favId,z=l.find(ae=>ae.id===$);z&&(z.fav=!z.fav,Fe(),B(z.fav?`«${z.title}» добавлен в избранное`:`«${z.title}» убран из избранного`));return}const f=o.closest("[data-track-id]");if(f&&f.dataset.trackId){const $=f.dataset.trackId;$===d?aa():lt($,!0),Ua("stage")}}),_e==null||_e.addEventListener("keydown",i=>{if(i.key==="Enter"||i.key===" "){const c=i.target.closest("[data-track-id]");c&&c.dataset.trackId&&(i.preventDefault(),lt(c.dataset.trackId,!0))}}),a.querySelectorAll("[data-lib-filter]").forEach(i=>{i.addEventListener("click",()=>{const o=i.dataset.libFilter;(o==="all"||o==="video"||o==="fav")&&(p=o),a.querySelectorAll("[data-lib-filter]").forEach(c=>{const f=c===i;c.classList.toggle("is-active",f),c.setAttribute("aria-selected",String(f))}),Fe()})}),a.querySelectorAll("[data-stage-mode]").forEach(i=>{i.addEventListener("click",()=>{const o=i.dataset.stageMode;(o==="cover"||o==="video"||o==="lyrics")&&sa(o)})}),Ot==null||Ot.addEventListener("click",()=>{const{prev:i}=L();lt(i.id,y)}),ba==null||ba.addEventListener("click",()=>{const{next:i}=L();lt(i.id,y)}),be==null||be.addEventListener("click",aa),Ze==null||Ze.addEventListener("click",i=>{const c=i.target.closest("[data-lyric-time]");c&&(Pe(Number(c.dataset.lyricTime)),y||Na())}),ya==null||ya.addEventListener("click",aa),xa==null||xa.addEventListener("click",()=>{const{prev:i}=L();lt(i.id,y)}),ka==null||ka.addEventListener("click",()=>{const{next:i}=L();lt(i.id,y)}),wa==null||wa.addEventListener("click",()=>Pe(g-10)),_a==null||_a.addEventListener("click",()=>Pe(g+10)),Gt==null||Gt.addEventListener("click",()=>{I=!I,Gt.classList.toggle("is-active",I),B(I?"Повтор трека включён":"Повтор трека выключен")}),rt==null||rt.addEventListener("click",()=>{Y=!Y,rt.classList.toggle("is-active",Y),U.applyVolume()}),Kt==null||Kt.addEventListener("input",()=>{E=Number(Kt.value)/100,E>0&&Y&&(Y=!1,rt==null||rt.classList.remove("is-active")),U.applyVolume()});const As=i=>{if(!ce)return 0;const o=ce.getBoundingClientRect();return o.width<=0?0:Math.min(1,Math.max(0,(i-o.left)/o.width))};ce==null||ce.addEventListener("pointerdown",i=>{q=!0,ce.setPointerCapture(i.pointerId);const o=As(i.clientX);Pe(o*k().duration)}),ce==null||ce.addEventListener("pointermove",i=>{const o=As(i.clientX);F=o;const c=ce.getBoundingClientRect(),f=Math.min(c.width-28,Math.max(28,o*c.width));nt&&(nt.style.left=`${f}px`,nt.textContent=Ie(o*k().duration),nt.classList.add("is-visible")),q?Pe(o*k().duration):kt()}),ce==null||ce.addEventListener("pointerup",()=>{q=!1}),ce==null||ce.addEventListener("pointerleave",()=>{q=!1,F=null,nt==null||nt.classList.remove("is-visible"),kt()}),ce==null||ce.addEventListener("keydown",i=>{i.key==="ArrowLeft"?(i.preventDefault(),Pe(g-5)):i.key==="ArrowRight"?(i.preventDefault(),Pe(g+5)):i.key===" "&&(i.preventDefault(),aa())});const Ms=i=>{if(!qe)return 0;const o=qe.getBoundingClientRect();return o.width<=0?0:Math.min(1,Math.max(0,(i-o.left)/o.width))};let Ls=0,ja=!1;Te==null||Te.addEventListener("pointerdown",i=>{const o=i.target;if(o.closest(".lane-toggle")||o.closest(".lane-meta"))return;G=!0,Ls=i.clientX,ja=!1,Te.setPointerCapture(i.pointerId);const c=Ms(i.clientX);Pe(c*k().duration)}),Te==null||Te.addEventListener("pointermove",i=>{if(!G)return;Math.abs(i.clientX-Ls)>3&&(ja=!0);const o=Ms(i.clientX);Pe(o*k().duration)});const Rn=i=>{if(G&&(G=!1,!ja)){const c=i.target.closest(".tl-clip[data-lane][data-clip-index]");if(c){const f=c.dataset.lane,$=Number(c.dataset.clipIndex);(f==="video"||f==="lyrics")&&Number.isInteger($)&&$>=0&&(h={lane:f,index:$},Be(),Ce())}}};Te==null||Te.addEventListener("pointerup",Rn),Te==null||Te.addEventListener("pointercancel",()=>{G=!1}),Sa==null||Sa.addEventListener("click",()=>{const i=k(),o=Q(i);let c=(h==null?void 0:h.lane)==="video"?h.index:o.findIndex(xe=>g>=xe.start&&g<=xe.end);(c<0||c>=i.scenes.length)&&(c=0);const f=i.scenes[c],$=o[c];if(!f||!$)return;const z=Math.max(1,$.end-$.start);let ae=.5;g>$.start+1&&g<$.end-1&&(ae=Math.min(.85,Math.max(.15,(g-$.start)/z)));const ne=Math.max(2,f.weight),te=Math.max(1,Math.round(ne*ae)),he=Math.max(1,ne-te),me=f.label.replace(/\s*\(\d+\)$/,"");i.scenes.splice(c,1,{label:`${me} (1)`,weight:te},{label:`${me} (2)`,weight:he}),h={lane:"video",index:c+1},M(),Be(),Ce(),B("Сцена разрезана на два фрагмента")}),$a==null||$a.addEventListener("click",()=>{const i=k(),o=T(i),c=Math.max(0,Math.min(o.end-2,Math.round(g*10)/10));i.trimStart=c,i.trimEnd=o.end,g<c&&Pe(c),M(),Be(),Ce(),B(`Начало диапазона (In): ${Ie(c)}`)}),Ca==null||Ca.addEventListener("click",()=>{const i=k(),o=T(i),c=Math.min(i.duration,Math.max(o.start+2,Math.round(g*10)/10));i.trimStart=o.start,i.trimEnd=c,g>c&&Pe(c),M(),Be(),Ce(),B(`Конец диапазона (Out): ${Ie(c)}`)});const Ps=i=>{if(!h||h.lane!=="video")return;const o=k(),c=h.index,f=c+i;if(f<0||f>=o.scenes.length)return;const $=o.scenes[c],z=o.scenes[f];!$||!z||(o.scenes[c]=z,o.scenes[f]=$,h={lane:"video",index:f},M(),Be(),Ce())};qt==null||qt.addEventListener("click",()=>Ps(-1)),Bt==null||Bt.addEventListener("click",()=>Ps(1)),It==null||It.addEventListener("click",()=>{if(!h)return;const i=k();if(h.lane==="video"){if(i.scenes.length<=1){B("Нельзя удалить последнюю сцену");return}i.scenes.splice(h.index,1)}else{if(i.lyrics.length<=1){B("Нельзя удалить последний титр");return}i.lyrics.splice(h.index,1),ta()}h=null,M(),Be(),Ce(),B("Сегмент удалён")}),Ea==null||Ea.addEventListener("click",()=>{const i=k(),o=t.get(i.id);o&&(i.scenes=s(o.scenes),i.lyrics=n(o.lyrics)),i.trimStart=0,i.trimEnd=i.duration,h=null;const c=Za();delete c[i.id],on(c),ta(),Be(),Ce(),B("Монтаж трека сброшен к исходному")});const Rs=()=>{if(!h||!ze)return;const i=ze.value.trim();if(!i){B("Введите текст");return}const o=k();if(h.lane==="video"){const c=o.scenes[h.index];c&&(c.label=i)}else{const c=o.lyrics[h.index];c&&(c.text=i),ta()}M(),Be(),Ce(),B("Изменения применены")};Ma==null||Ma.addEventListener("click",Rs),ze==null||ze.addEventListener("keydown",i=>{i.key==="Enter"&&(i.preventDefault(),Rs())}),La==null||La.addEventListener("click",()=>{h=null,Be()}),Xt==null||Xt.addEventListener("click",()=>{j=!j,Xt.classList.toggle("is-muted",!j),qe==null||qe.classList.toggle("is-dimmed",!j),B(j?"Визуальные эффекты клипа включены":"Визуальные эффекты клипа скрыты")}),Yt==null||Yt.addEventListener("click",()=>{re=!re,Yt.classList.toggle("is-muted",!re),vt==null||vt.classList.toggle("is-dimmed",!re),U.applyVolume(),B(re?"Аудиодорожка включена":"Аудиодорожка отключена (Mute)")}),Qt==null||Qt.addEventListener("click",()=>{P=!P,Qt.classList.toggle("is-muted",!P),gt==null||gt.classList.toggle("is-dimmed",!P),Ce(),B(P?"Субтитры на клипе включены":"Субтитры на клипе скрыты")}),a.querySelectorAll("[data-gen-mode]").forEach(i=>{i.addEventListener("click",()=>{const o=i.dataset.genMode;(o==="poem"||o==="song"||o==="clip")&&An(o)})}),a.querySelectorAll("[data-preset]").forEach(i=>{i.addEventListener("click",()=>{const o=i.dataset.preset,c=o?Gr[o]:void 0;c&&(ye&&(ye.value=c.prompt),He("genre",c.genre),He("mood",c.mood),He("voice",c.voice),He("format",c.format),xt(),B(`Шаблон «${c.genre} · ${c.voice}» загружен в редактор`))})}),Pa==null||Pa.addEventListener("click",()=>{ye&&(ye.value=fa[A.genre]??fa.Поп??"",xt(),B(`Сгенерирован черновик текста в жанре «${A.genre}»`))}),ye==null||ye.addEventListener("input",()=>{xt()}),a.querySelectorAll("#genreChips [data-genre]").forEach(i=>{i.addEventListener("click",()=>{i.dataset.genre&&He("genre",i.dataset.genre)})}),a.querySelectorAll("#moodChips [data-mood]").forEach(i=>{i.addEventListener("click",()=>{i.dataset.mood&&He("mood",i.dataset.mood)})}),a.querySelectorAll("#voiceToggle [data-voice]").forEach(i=>{i.addEventListener("click",()=>{i.dataset.voice&&He("voice",i.dataset.voice)})}),a.querySelectorAll("#videoFormatToggle [data-format]").forEach(i=>{i.addEventListener("click",()=>{i.dataset.format&&He("format",i.dataset.format)})}),it==null||it.addEventListener("click",()=>{Pn()}),a.querySelectorAll("[data-mobile-switch]").forEach(i=>{i.addEventListener("click",()=>{i.dataset.mobileSwitch&&Ua(i.dataset.mobileSwitch)})});const Os=()=>{Ba(),Ce()};window.addEventListener("resize",Os);let qs=performance.now();const Bs=i=>{const o=Math.min(.1,(i-qs)/1e3);if(qs=i,y){const c=k(),f=T(c);g+=o,g>=f.end&&(I?(g=f.start,U.syncTime(g,c.bpm)):(g=f.end,Cs())),Ce(),kt()}v==="cover"?En(i):v==="video"&&$s(i),O=requestAnimationFrame(Bs)};return Fe(),Ia(),qa(),xt(),Ba(),O=requestAnimationFrame(Bs),{setSearchQuery:i=>{u=i,Fe()},refreshConfig:()=>{xt();const i=x("#studioOperatorLink"),o=we(N.publicConfig.operatorTelegramUrl);i&&o&&(i.href=o);const c=x("#studioOperatorMaxLink"),f=we(N.publicConfig.operatorMaxUrl);c&&f&&(c.href=f)},destroy:()=>{Nt=!0,_t(),cancelAnimationFrame(O),window.removeEventListener("resize",Os),U.destroy()}}}const Xr={pending:"В очереди",processing:"В работе",ready:"Готово",failed:"Ошибка"},Yr={topup:"Пополнение",charge:"Списание",refund:"Возврат",admin_adjust:"Корректировка"};function Qr(a,e){let t="orders",s=[],n=[],r=!0,l="",d=null,p=!1,u=null;const v=()=>{u!==null&&(clearTimeout(u),u=null)},y=()=>s.some(P=>{const R=P;return(P.status==="pending"||P.status==="processing")&&R.providerName!=="manual"}),g=()=>{v(),!(p||!N.user||!y())&&(u=setTimeout(()=>{I()},4e3))},I=async()=>{if(!(p||!N.user))try{const P=await le.getOrders();if(p)return;s=P.orders,E()}catch{}finally{g()}},E=()=>{var h,O,H,A;if(p)return;const{user:P,authReady:R}=N;if(!R){a.innerHTML='<main class="page-main"><div class="card"><div class="empty-state">Загрузка профиля...</div></div></main>';return}if(!P){a.innerHTML=`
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
            <div class="stitch-profile-name">${m(P.displayName)}</div>
            <div class="stitch-profile-email">${m(P.email)}</div>
            <div class="stitch-profile-meta">
              <span>РЕГИСТРАЦИЯ: ${m(jt(P.createdAt))}</span>
              <span class="stitch-status-active"><i aria-hidden="true"></i> АКТИВЕН</span>
            </div>
          </section>

          <section class="stitch-balance-island" aria-label="Баланс">
            <div class="stitch-balance-head">
              <span>ТЕКУЩИЙ БАЛАНС</span>
              <span>RUB</span>
            </div>
            <div class="stitch-balance-value">${m(ge(P.balanceRub))}</div>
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

        ${l?`<div class="form-error">${m(l)}</div>`:""}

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
    `;const F=a.querySelector("#accountPasswordForm"),q=a.querySelector("#accPasswordStatus"),G=a.querySelector("#accPasswordSubmitBtn");F==null||F.addEventListener("submit",async k=>{if(k.preventDefault(),!q)return;q.style.display="none",q.style.color="",q.textContent="";const T=new FormData(F),Q=String(T.get("currentPassword")??""),M=String(T.get("newPassword")??""),L=String(T.get("confirmPassword")??"");if(M.length<8){q.textContent="Новый пароль должен содержать минимум 8 символов",q.style.display="block";return}if(M!==L){q.textContent="Новый пароль и подтверждение не совпадают",q.style.display="block";return}G&&(G.disabled=!0);try{await le.changePassword({currentPassword:Q,newPassword:M}),F.reset(),q.textContent="Пароль успешно обновлён",q.style.color="var(--success)",q.style.display="block",B("Пароль обновлён")}catch(U){q.textContent=U instanceof ke?U.message:"Не удалось обновить пароль",q.style.display="block"}finally{G&&(G.disabled=!1)}}),(H=a.querySelector("#accTopupBtn"))==null||H.addEventListener("click",()=>e.onOpenTopup()),(A=a.querySelector("#accTopupArrowBtn"))==null||A.addEventListener("click",()=>e.onOpenTopup()),a.querySelectorAll("[data-acc-tab]").forEach(k=>{k.addEventListener("click",()=>{const T=k.dataset.accTab;(T==="orders"||T==="transactions")&&(t=T,E())})}),a.querySelectorAll("[data-toggle-order]").forEach(k=>{k.addEventListener("click",()=>{const T=k.dataset.toggleOrder??null;d=d===T?null:T,E()})})},Y=()=>s.length===0?'<div class="empty-state">У вас пока нет заказов. Перейдите в <a href="/studio" data-link style="color: var(--gold);">Студию</a>, чтобы создать первый проект.</div>':`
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
            ${s.map(P=>{const R=P,F=d===R.id,q=pn(R.resultUrl),G=R.status==="failed"&&!!R.errorMessage,h=!!(R.resultText||q||G),O=R.status==="processing"&&typeof R.progressPct=="number"&&R.progressPct>0?` · ${Math.round(R.progressPct)}%`:"",H=!!(q&&(R.mediaType==="audio"||/\.(mp3|wav)$/i.test(q))),A=!!(q&&!H&&(R.mediaType==="video"||/\.mp4$/i.test(q))),k=q?q.startsWith("/api/media/")&&!q.includes("?download=1")?`${q}?download=1`:q:null;return`
                  <tr>
                    <td style="white-space: nowrap; color: var(--text-secondary);">${m(jt(R.createdAt))}</td>
                    <td><span class="studio-tag is-accent">${m(la(R.mode))}</span></td>
                    <td>
                      <div style="font-weight: 600;">${m(R.title)}</div>
                      <div style="font-size: 12px; color: var(--text-muted); margin-top: 2px;">${m(R.prompt.slice(0,120))}${R.prompt.length>120?"…":""}</div>
                    </td>
                    <td style="font-family: var(--font-mono); white-space: nowrap;">${m(ge(R.costRub))}</td>
                    <td><span class="status-badge status-${m(R.status)}">${m(Xr[R.status])}${m(O)}</span></td>
                    <td>
                      ${h?`<button type="button" class="btn btn-subtle" data-toggle-order="${m(R.id)}">${F?"Скрыть":"Открыть"}</button>`:'<span style="color: var(--text-muted); font-size: 12px;">Ожидается</span>'}
                    </td>
                  </tr>
                  ${F&&h?`
                    <tr>
                      <td colspan="6" style="background: var(--bg-elevated);">
                        ${G&&R.errorMessage?`<div class="form-error" style="margin-bottom: 10px;">${m(R.errorMessage)}</div>`:""}
                        ${H&&q?`<audio controls preload="metadata" src="${m(q)}" style="width: 100%; margin-bottom: 10px;"></audio>`:""}
                        ${A&&q?`<video controls playsinline preload="metadata" src="${m(q)}" style="width: 100%; max-height: 360px; border-radius: 12px; margin-bottom: 10px; background: #000;"></video>`:""}
                        ${R.resultText?`<pre style="margin: 0 0 10px; white-space: pre-wrap; font-family: inherit; font-size: 13px; color: var(--text-primary);">${m(R.resultText)}</pre>`:""}
                        ${k?`<a href="${m(k)}" target="_blank" rel="noopener noreferrer" class="btn btn-gold" style="text-decoration: none;">Скачать файл</a>`:""}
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
            ${n.map(P=>{const R=P.amountKopeks>0?"+":"",F=P.amountKopeks>=0?"var(--success)":"#FCA5A5";return`
                  <tr>
                    <td style="white-space: nowrap; color: var(--text-secondary);">${m(jt(P.createdAt))}</td>
                    <td>${m(Yr[P.type])}</td>
                    <td style="font-family: var(--font-mono); color: ${F}; white-space: nowrap;">${R}${m(ge(P.amountRub))}</td>
                    <td style="font-family: var(--font-mono); white-space: nowrap;">${m(ge(P.balanceAfterRub))}</td>
                    <td style="color: var(--text-secondary);">${m(P.comment)}</td>
                  </tr>
                `}).join("")}
          </tbody>
        </table>
      </div>
    `;return(async()=>{if(!N.user){r=!1,E();return}r=!0,l="",E();try{const[P,R]=await Promise.all([le.getOrders(),le.getWalletTransactions()]);if(p)return;s=P.orders,n=R.transactions}catch(P){if(p)return;l=P instanceof ke?P.message:"Не удалось загрузить данные кабинета"}finally{p||(r=!1,E(),g())}})(),()=>{p=!0,v()}}const Jr=[{value:"pending",label:"В очереди"},{value:"processing",label:"В работе"},{value:"ready",label:"Готово"},{value:"failed",label:"Ошибка"}];function ei(a,e){let t="settings",s=!1,n={usersCount:0,ordersCount:0,totalBalanceKopeks:0},r=[],l=[],d="",p=null,u=[],v=null,y=[],g=null,I="Напиши яркую песню про ночной город и огни проспекта",E="song";const Y=()=>{var h;a.innerHTML=`
      <main class="page-main">
        <div class="card" style="max-width: 520px; margin: 24px auto; text-align: center;">
          <h1 class="page-title" style="font-size: 22px;">Доступ запрещён</h1>
          <p class="page-subtitle">Эта страница доступна только администраторам сервиса.</p>
          <div>
            <button id="adminBackHomeBtn" type="button" class="btn btn-gold">На главную</button>
          </div>
        </div>
      </main>
    `,(h=a.querySelector("#adminBackHomeBtn"))==null||h.addEventListener("click",()=>{e("/")})},j=()=>{if(s)return;if(!N.authReady){a.innerHTML='<main class="page-main"><div class="card"><div class="empty-state">Проверка прав доступа...</div></div></main>';return}if(!N.user||N.user.role!=="admin"){Y();return}a.innerHTML=`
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
            <strong>${m(ge(n.totalBalanceKopeks/100))}</strong>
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
    `,a.querySelectorAll("[data-admin-tab]").forEach(O=>{O.addEventListener("click",()=>{const H=O.dataset.adminTab;H&&(t=H,G())})});const h=a.querySelector("#adminTabContent");h&&(t==="settings"?re(h):t==="calculator"?P(h):t==="users"?R(h):t==="orders"?F(h):q(h))},re=h=>{var k;const O=N.publicConfig,H=O.generationMode??"stub",A={poem:"Стих",song:"Песня",clip:"Видеоклип"};h.innerHTML=`
      <h2 class="card-title">Настройки сайта</h2>
      <form id="adminSettingsForm" class="form-stack">
        <div class="grid-2">
          <div class="form-field">
            <label class="form-label" for="setBrandName">Название бренда (brandName)</label>
            <input id="setBrandName" name="brandName" class="form-input" value="${m(O.brandName)}" required />
          </div>
          <div class="form-field">
            <label class="form-label" for="setLegalEntity">Юр. лицо / владелец (legalEntity)</label>
            <input id="setLegalEntity" name="legalEntity" class="form-input" value="${m(O.legalEntity)}" required />
          </div>
        </div>
        <div class="grid-2">
          <div class="form-field">
            <label class="form-label" for="setContactEmail">Контактный Email</label>
            <input id="setContactEmail" name="contactEmail" type="email" class="form-input" value="${m(O.contactEmail)}" required />
          </div>
          <div class="form-field">
            <label class="form-label" for="setOperatorUrl">Telegram оператора (URL)</label>
            <input id="setOperatorUrl" name="operatorTelegramUrl" class="form-input" value="${m(O.operatorTelegramUrl)}" required />
          </div>
        </div>
        <div class="form-field">
          <label class="form-label" for="setOperatorMaxUrl">MAX оператора (URL, пусто — скрыть)</label>
          <input id="setOperatorMaxUrl" name="operatorMaxUrl" class="form-input" value="${m(O.operatorMaxUrl??"")}" placeholder="https://max.ru/..." />
        </div>
        <div class="grid-2">
          <div class="form-field">
            <label class="form-label" for="setPaymentUrl">Ссылка на оплату (paymentUrl)</label>
            <input id="setPaymentUrl" name="paymentUrl" class="form-input" value="${m(O.paymentUrl)}" required />
          </div>
          <div class="form-field">
            <label class="form-label" for="setGenerationMode">Режим генерации заказов</label>
            <select id="setGenerationMode" name="generationMode" class="form-select">
              <option value="stub" ${H==="stub"?"selected":""}>Демо-генерация (stub)</option>
              <option value="manual" ${H==="manual"?"selected":""}>Ручная обработка оператором (manual)</option>
              <option value="ai_live" ${H==="ai_live"?"selected":""}>Боевые ИИ-провайдеры (ai_live)</option>
            </select>
          </div>
        </div>
        <div class="form-field">
          <label class="form-label" for="setPaymentHint">Подсказка по оплате (paymentHint)</label>
          <textarea id="setPaymentHint" name="paymentHint" class="form-textarea" required>${m(O.paymentHint)}</textarea>
        </div>
        <div class="form-field">
          <label class="form-label" for="setLegalDetails">Полные реквизиты ИП / организации (для юр. страниц)</label>
          <textarea id="setLegalDetails" name="legalDetails" class="form-textarea" rows="6">${m(O.legalDetails??"")}</textarea>
        </div>
        ${r.length>0?`
          <div class="form-field">
            <span class="form-label">Статус ИИ-провайдеров (.env)</span>
            <div class="provider-status-grid">
              ${r.map(T=>`
                <div class="provider-pill ${T.configured?"is-ok":"is-off"}">
                  <div class="provider-pill-meta">
                    <strong>${m(A[T.mode])}</strong>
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
    `,(k=h.querySelector("#adminSettingsForm"))==null||k.addEventListener("submit",async T=>{var ie;T.preventDefault();const Q=new FormData(T.currentTarget),M=String(Q.get("generationMode")??"stub"),L=M==="manual"||M==="ai_live"?M:"stub",U=jr.safeParse({brandName:String(Q.get("brandName")??""),legalEntity:String(Q.get("legalEntity")??""),contactEmail:String(Q.get("contactEmail")??""),operatorTelegramUrl:String(Q.get("operatorTelegramUrl")??""),operatorMaxUrl:String(Q.get("operatorMaxUrl")??""),paymentUrl:String(Q.get("paymentUrl")??""),paymentHint:String(Q.get("paymentHint")??""),legalDetails:String(Q.get("legalDetails")??"")});if(!U.success){B(((ie=U.error.issues[0])==null?void 0:ie.message)??"Проверьте поля");return}try{const pe=await le.updateAdminSettings({...U.data,generationMode:L});Zs(pe.config),B("Настройки сайта сохранены")}catch(pe){B(pe instanceof ke?pe.message:"Ошибка сохранения")}})},P=h=>{const O=N.publicConfig.calculator,H=O.pricingMode??"per_word";h.innerHTML=`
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
            <textarea id="calcPreviewPrompt" class="form-textarea">${m(I)}</textarea>
          </div>
          <div id="adminCalcPreviewOutput" class="calc-box stitch-admin-calc-out"></div>
        </div>
      </div>
    `;const A=h.querySelector("#adminCalcForm"),k=h.querySelector("#calcPreviewMode"),T=h.querySelector("#calcPreviewPrompt"),Q=h.querySelector("#adminCalcPreviewOutput"),M=()=>{if(!A||!Q)return;const L=new FormData(A),ie={pricingMode:String(L.get("pricingMode")??"per_word")==="fixed"?"fixed":"per_word",wordPrice:Number(L.get("wordPrice")??0)||0,minWords:Math.max(0,Math.floor(Number(L.get("minWords")??0)||0)),minOrderRub:Number(L.get("minOrderRub")??0)||0,maxOrderRub:Math.max(0,Number(L.get("maxOrderRub")??0)||0),coefPoem:Number(L.get("coefPoem")??0)||0,coefSong:Number(L.get("coefSong")??0)||0,coefClip:Number(L.get("coefClip")??0)||0,updatedAt:O.updatedAt};E=(k==null?void 0:k.value)||"song",I=(T==null?void 0:T.value)??"";const pe=ns(I,E,ie);Q.innerHTML=`
        <div class="calc-head">
          <span class="calc-title">${m(la(E))}</span>
          <span class="calc-formula-badge">${m(pe.formulaText)}</span>
        </div>
        <div class="calc-total-row">
          <span>Итого (${pe.effectiveWords} сл.):</span>
          <strong class="calc-total-val">${m(ge(pe.totalRub))}</strong>
        </div>
      `};A==null||A.addEventListener("input",M),A==null||A.addEventListener("change",M),k==null||k.addEventListener("change",M),T==null||T.addEventListener("input",M),M(),A==null||A.addEventListener("submit",async L=>{var pe;L.preventDefault();const U=new FormData(A),ie=Fr.safeParse({pricingMode:String(U.get("pricingMode")??"per_word"),wordPrice:Number(U.get("wordPrice")),minWords:Number(U.get("minWords")),minOrderRub:Number(U.get("minOrderRub")),maxOrderRub:Number(U.get("maxOrderRub")??0),coefPoem:Number(U.get("coefPoem")),coefSong:Number(U.get("coefSong")),coefClip:Number(U.get("coefClip"))});if(!ie.success){B(((pe=ie.error.issues[0])==null?void 0:pe.message)??"Проверьте числа");return}try{await le.updateAdminCalculator(ie.data),await Qn(),B("Настройки калькулятора обновлены")}catch(x){B(x instanceof ke?x.message:"Ошибка сохранения")}})},R=h=>{var O,H,A;h.innerHTML=`
      <div style="display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap;">
        <h2 class="card-title">Пользователи и балансы</h2>
        <form id="adminUserSearchForm" style="display: flex; gap: 8px;">
          <input id="adminUserSearchInput" class="form-input" style="width: 240px;" placeholder="Поиск по email или имени..." value="${m(d)}" />
          <button type="submit" class="btn btn-ghost" style="height: 38px;">Найти</button>
        </form>
      </div>

      ${p?`
        <form id="adminBalanceForm" class="card" style="background: var(--bg-elevated); padding: 14px;">
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px;">
            <strong>Корректировка баланса: ${m(p.displayName)} (${m(p.email)})</strong>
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
            ${l.length===0?'<tr><td colspan="6" class="empty-state">Пользователи не найдены</td></tr>':l.map(k=>`
                  <tr>
                    <td><strong>${m(k.displayName)}</strong></td>
                    <td>${m(k.email)}</td>
                    <td><span class="studio-tag ${k.role==="admin"?"is-accent":""}">${m(k.role)}</span></td>
                    <td style="font-family: var(--font-mono); color: var(--gold);">${m(ge(k.balanceRub))}</td>
                    <td style="color: var(--text-secondary); white-space: nowrap;">${m(jt(k.createdAt))}</td>
                    <td>
                      <button type="button" class="btn btn-subtle" data-pick-user="${m(k.id)}">Изменить баланс</button>
                    </td>
                  </tr>
                `).join("")}
          </tbody>
        </table>
      </div>
    `,(O=h.querySelector("#adminUserSearchForm"))==null||O.addEventListener("submit",async k=>{k.preventDefault();const T=h.querySelector("#adminUserSearchInput");d=(T==null?void 0:T.value.trim())??"",await G()}),h.querySelectorAll("[data-pick-user]").forEach(k=>{k.addEventListener("click",()=>{const T=k.dataset.pickUser;p=l.find(Q=>Q.id===T)??null,j()})}),(H=h.querySelector("#cancelBalanceAdjustBtn"))==null||H.addEventListener("click",()=>{p=null,j()}),(A=h.querySelector("#adminBalanceForm"))==null||A.addEventListener("submit",async k=>{var M;if(k.preventDefault(),!p)return;const T=new FormData(k.currentTarget),Q=Dr.safeParse({amountRub:Number(T.get("amountRub")),comment:String(T.get("comment")??"")});if(!Q.success){B(((M=Q.error.issues[0])==null?void 0:M.message)??"Проверьте сумму и комментарий");return}try{await le.adjustUserBalance(p.id,Q.data),p=null,B("Баланс пользователя обновлён"),await G()}catch(L){B(L instanceof ke?L.message:"Ошибка корректировки")}})},F=h=>{var T,Q;h.innerHTML=`
      <h2 class="card-title">Заказы пользователей (${u.length})</h2>

      ${v?`
        <form id="adminOrderEditForm" class="card" style="background: var(--bg-elevated); padding: 14px;">
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px;">
            <strong>Редактирование заказа: ${m(v.title)}</strong>
            <button id="cancelOrderEditBtn" type="button" class="btn btn-subtle">Отмена</button>
          </div>
          <div class="form-field">
            <label class="form-label" for="ordStatus">Статус</label>
            <select id="ordStatus" name="status" class="form-select">
              ${Jr.map(M=>`<option value="${M.value}" ${(v==null?void 0:v.status)===M.value?"selected":""}>${M.label}</option>`).join("")}
            </select>
          </div>
          <label id="ordRefundOnFailWrap" class="form-checkbox-row">
            <input id="ordRefundOnFail" name="refundOnFail" type="checkbox" />
            <span>Вернуть средства пользователю на баланс при статусе «Ошибка»</span>
          </label>
          <div class="form-field">
            <label class="form-label" for="ordResultText">Текст результата (resultText)</label>
            <textarea id="ordResultText" name="resultText" class="form-textarea">${m(v.resultText??"")}</textarea>
          </div>
          <div class="form-field">
            <label class="form-label" for="ordResultUrl">Ссылка на файл (resultUrl)</label>
            <input id="ordResultUrl" name="resultUrl" class="form-input" value="${m(v.resultUrl??"")}" placeholder="https://..." />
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
            ${u.length===0?'<tr><td colspan="7" class="empty-state">Заказов пока нет</td></tr>':u.map(M=>{const L=M,U=L.status==="failed"&&L.errorMessage?`<div style="font-size: 11.5px; color: var(--accent-red); margin-top: 4px;">${m(L.errorMessage.slice(0,120))}${L.errorMessage.length>120?"…":""}</div>`:"";return`
                  <tr>
                    <td style="white-space: nowrap; color: var(--text-secondary);">${m(jt(L.createdAt))}</td>
                    <td>${m(L.userEmail??L.userId)}</td>
                    <td><span class="studio-tag is-accent">${m(la(L.mode))}</span></td>
                    <td style="max-width: 280px;">
                      <div style="font-weight: 600;">${m(L.title)}</div>
                      <div style="font-size: 12px; color: var(--text-muted);">${m(L.prompt.slice(0,100))}${L.prompt.length>100?"…":""}</div>
                      ${U}
                    </td>
                    <td style="font-family: var(--font-mono); white-space: nowrap;">${m(ge(L.costRub))}</td>
                    <td><span class="status-badge status-${m(L.status)}">${m(L.status)}</span></td>
                    <td style="white-space: nowrap;">
                      <div style="display: flex; gap: 6px; align-items: center;">
                        <button type="button" class="btn btn-subtle" data-edit-order="${m(L.id)}">Изменить</button>
                        ${L.status==="failed"?`<button type="button" class="btn btn-subtle" data-retry-order="${m(L.id)}">Повторить</button>`:""}
                      </div>
                    </td>
                  </tr>
                `}).join("")}
          </tbody>
        </table>
      </div>
    `,h.querySelectorAll("[data-edit-order]").forEach(M=>{M.addEventListener("click",()=>{const L=M.dataset.editOrder;v=u.find(U=>U.id===L)??null,j()})}),h.querySelectorAll("[data-retry-order]").forEach(M=>{M.addEventListener("click",async()=>{const L=M.dataset.retryOrder;if(L){M.disabled=!0;try{await le.retryAdminOrder(L),B("Заказ поставлен на повторную генерацию"),await G()}catch(U){M.disabled=!1,B(U instanceof ke?U.message:"Не удалось повторить заказ")}}})}),(T=h.querySelector("#cancelOrderEditBtn"))==null||T.addEventListener("click",()=>{v=null,j()});const O=h.querySelector("#ordStatus"),H=h.querySelector("#ordRefundOnFail"),A=h.querySelector("#ordRefundOnFailWrap"),k=()=>{if(!v||!O||!H)return;const M=O.value==="failed"&&v.status!=="failed"&&v.costKopeks>0;H.disabled=!M,M||(H.checked=!1),A&&(A.style.opacity=M?"1":"0.55")};O==null||O.addEventListener("change",k),k(),(Q=h.querySelector("#adminOrderEditForm"))==null||Q.addEventListener("submit",async M=>{var _e;if(M.preventDefault(),!v)return;const L=M.currentTarget,U=new FormData(L),ie=String(U.get("resultText")??"").trim(),pe=String(U.get("resultUrl")??"").trim(),x=!!(H&&!H.disabled&&H.checked),Oe=Vr.safeParse({status:String(U.get("status")??"pending"),resultText:ie||null,resultUrl:pe||null});if(!Oe.success){B(((_e=Oe.error.issues[0])==null?void 0:_e.message)??"Проверьте поля заказа");return}try{await le.updateAdminOrder(v.id,{...Oe.data,refundOnFail:x}),v=null,B("Заказ обновлён"),await G()}catch(Ve){B(Ve instanceof ke?Ve.message:"Ошибка обновления заказа")}})},q=h=>{var O,H;h.innerHTML=`
      <h2 class="card-title">Управление FAQ</h2>
      <form id="adminFaqForm" class="card" style="background: var(--bg-elevated); padding: 14px;">
        <div style="display: flex; align-items: center; justify-content: space-between;">
          <strong>${g?"Редактировать вопрос":"Добавить новый вопрос"}</strong>
          ${g?'<button id="cancelFaqEditBtn" type="button" class="btn btn-subtle">Отмена</button>':""}
        </div>
        <div class="form-field">
          <label class="form-label" for="faqQuestion">Вопрос</label>
          <input id="faqQuestion" name="question" class="form-input" value="${m((g==null?void 0:g.question)??"")}" required />
        </div>
        <div class="form-field">
          <label class="form-label" for="faqAnswer">Ответ</label>
          <textarea id="faqAnswer" name="answer" class="form-textarea" required>${m((g==null?void 0:g.answer)??"")}</textarea>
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
                      <strong>${m(A.question)}</strong>
                      <div style="font-size: 12px; color: var(--text-muted); margin-top: 2px;">${m(A.answer.slice(0,110))}${A.answer.length>110?"…":""}</div>
                    </td>
                    <td>${A.isPublished?"Опубликован":"Скрыт"}</td>
                    <td style="white-space: nowrap;">
                      <button type="button" class="btn btn-subtle" data-edit-faq="${m(A.id)}">Изм.</button>
                      <button type="button" class="btn btn-subtle" style="color: #FCA5A5;" data-del-faq="${m(A.id)}">Удалить</button>
                    </td>
                  </tr>
                `).join("")}
          </tbody>
        </table>
      </div>
    `,(O=h.querySelector("#cancelFaqEditBtn"))==null||O.addEventListener("click",()=>{g=null,j()}),h.querySelectorAll("[data-edit-faq]").forEach(A=>{A.addEventListener("click",()=>{const k=A.dataset.editFaq;g=y.find(T=>T.id===k)??null,j()})}),h.querySelectorAll("[data-del-faq]").forEach(A=>{A.addEventListener("click",async()=>{const k=A.dataset.delFaq;if(k)try{await le.deleteAdminFaq(k),B("Вопрос удалён"),await G()}catch(T){B(T instanceof ke?T.message:"Ошибка удаления")}})}),(H=h.querySelector("#adminFaqForm"))==null||H.addEventListener("submit",async A=>{var L,U;A.preventDefault();const k=A.currentTarget,T=new FormData(k),Q=((L=k.querySelector("#faqPublished"))==null?void 0:L.checked)===!0,M=Zr.safeParse({question:String(T.get("question")??""),answer:String(T.get("answer")??""),sortOrder:Number(T.get("sortOrder")??10),isPublished:Q});if(!M.success){B(((U=M.error.issues[0])==null?void 0:U.message)??"Проверьте поля FAQ");return}try{g?(await le.updateAdminFaq(g.id,M.data),B("Вопрос обновлён")):(await le.createAdminFaq(M.data),B("Вопрос добавлен")),g=null,await G()}catch(ie){B(ie instanceof ke?ie.message:"Ошибка сохранения FAQ")}})},G=async()=>{if(s||!N.user||N.user.role!=="admin"){j();return}try{const h=await le.getAdminOverview();if(s)return;if(n=h.stats,r=h.providers??[],Zs(h.config),t==="users"){const O=await le.getAdminUsers(d);s||(l=O.users)}else if(t==="orders"){const O=await le.getAdminOrders();s||(u=O.orders)}else if(t==="faq"){const O=await le.getAdminFaq();s||(y=O.items)}}catch(h){s||B(h instanceof ke?h.message:"Ошибка загрузки админ-данных")}j()};return G(),()=>{s=!0}}function ti(a,e={}){let t=e.initialTab??"login",s="",n=!1;const r=()=>{a.innerHTML="",document.removeEventListener("keydown",l)},l=p=>{p.key==="Escape"&&r()};document.addEventListener("keydown",l);const d=()=>{var u,v;a.innerHTML=`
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

          ${s?`<div class="form-error" role="alert">${m(s)}</div>`:""}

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
    `,(u=a.querySelector("#closeAuthModalBtn"))==null||u.addEventListener("click",r),(v=a.querySelector("#authModalBackdrop"))==null||v.addEventListener("click",y=>{y.target===y.currentTarget&&r()}),a.querySelectorAll("[data-auth-tab]").forEach(y=>{y.addEventListener("click",()=>{const g=y.dataset.authTab;(g==="login"||g==="register")&&(t=g,s="",d())})}),a.querySelectorAll("a[data-link]").forEach(y=>{y.addEventListener("click",()=>{r()})});const p=a.querySelector("#authForm");p==null||p.addEventListener("submit",async y=>{var Y,j,re,P,R;if(y.preventDefault(),n)return;s="";const g=new FormData(p),I=String(g.get("email")??"").trim(),E=String(g.get("password")??"");if(t==="login"){const F=Nr.safeParse({email:I,password:E});if(!F.success){s=((Y=F.error.issues[0])==null?void 0:Y.message)??"Проверьте поля формы",d();return}n=!0,d();try{const q=await le.login(F.data);oa(q.user),B(`Добро пожаловать, ${q.user.displayName}!`),r(),(j=e.onSuccess)==null||j.call(e)}catch(q){n=!1,s=q instanceof ke?q.message:"Ошибка авторизации",d()}}else{const F=String(g.get("displayName")??"").trim(),q=((re=p.querySelector("#authAcceptLegal"))==null?void 0:re.checked)===!0,G=Ir.safeParse({email:I,password:E,displayName:F,acceptLegal:q});if(!G.success){s=((P=G.error.issues[0])==null?void 0:P.message)??"Проверьте поля формы",d();return}n=!0,d();try{const h=await le.register(G.data);oa(h.user),B(`Аккаунт создан! Добро пожаловать, ${h.user.displayName}`),r(),(R=e.onSuccess)==null||R.call(e)}catch(h){n=!1,s=h instanceof ke?h.message:"Ошибка регистрации",d()}}})};d()}const ai=[{id:"f1",question:"Как рассчитывается стоимость генерации?",answer:"Стоимость считается по формуле X × Кг = Y, где X — количество слов в вашем промпте (с учётом минимального порога), а Кг — коэффициент выбранного формата: стих, песня или видеоклип.",sortOrder:1,isPublished:!0},{id:"f2",question:"Как пополнить баланс на платформе?",answer:"Нажмите «+ Пополнить» в шапке или в личном кабинете, перейдите по защищённой ссылке оплаты и после подтверждения баланс обновится.",sortOrder:2,isPublished:!0},{id:"f3",question:"Чем отличаются режимы «Стих», «Песня» и «Видеоклип»?",answer:"«Стих» создаёт текст с ритмом и рифмой, «Песня» — готовый аудиомикс с вокалом и аранжировкой, а «Видеоклип» добавляет видеоряд и синхронизированные титры.",sortOrder:3,isPublished:!0},{id:"f4",question:"Сколько времени занимает обработка заказа?",answer:"Обычно генерация занимает от 30 секунд до нескольких минут. Готовый материал сразу появляется в Личном кабинете и в библиотеке Студии.",sortOrder:4,isPublished:!0},{id:"f5",question:"Можно ли скорректировать результат или уточнить параметры?",answer:"Да, в Студии доступна монтажная лента для подрезки и редактирования клипа, а также кнопка вызова оператора в Telegram.",sortOrder:5,isPublished:!0},{id:"f6",question:"Где хранятся мои заказы и история списаний?",answer:"Все созданные проекты и операции по балансу сохраняются в вашем Личном кабинете во вкладках «История заказов» и «Пополнения и списания».",sortOrder:6,isPublished:!0}];function si(a){let e=[],t=!0,s=null,n=!1;const r=()=>{if(n)return;const{publicConfig:d}=N,p=we(d.operatorTelegramUrl),u=we(d.operatorMaxUrl);a.innerHTML=`
      <main class="stitch-faq-main">
        <h1 class="stitch-faq-h1">Частые<br/>вопросы</h1>

        

        <div class="stitch-faq-grid">
          <div class="stitch-faq-col-left">
            ${t?'<div class="empty-state">Загрузка вопросов...</div>':e.length===0?'<div class="empty-state">Список вопросов пока пуст.</div>':`
                <div class="stitch-faq-list">
                  ${e.map((v,y)=>{const g=s===v.id,I=String(y+1).padStart(2,"0");return`
                        <article class="stitch-faq-item ${g?"is-open":""}">
                          <button type="button" class="stitch-faq-trigger" data-faq-id="${m(v.id)}" aria-expanded="${String(g)}">
                            <span class="stitch-faq-num">${I}</span>
                            <span class="stitch-faq-q">${m(v.question)}</span>
                            <span class="stitch-faq-sign" aria-hidden="true">${g?"−":"+"}</span>
                          </button>
                          <div class="stitch-faq-answer">${m(v.answer)}</div>
                        </article>
                      `}).join("")}
                </div>
              `}
          </div>

          <aside class="stitch-faq-col-right">
            <div class="stitch-faq-operator-island">
              <p>Не знаете, как составить промт? Позовите оператора, и он вам поможет</p>
              <div class="cta-cluster" style="flex-wrap: wrap;">
                ${p?`
                    <a href="${m(p)}" target="_blank" rel="noopener noreferrer" class="btn-pill stitch-faq-op-btn">Написать в Telegram</a>
                    <a href="${m(p)}" target="_blank" rel="noopener noreferrer" class="btn-arrow-disc stitch-faq-op-arrow" aria-label="Написать в Telegram">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
                      </svg>
                    </a>
                  `:""}
                ${u?`<a href="${m(u)}" target="_blank" rel="noopener noreferrer" class="btn-pill stitch-faq-op-btn">Написать в MAX</a>`:""}
                ${!p&&!u?'<a href="/studio" data-link class="btn-pill stitch-faq-op-btn">Открыть студию</a>':""}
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
    `,a.querySelectorAll("[data-faq-id]").forEach(v=>{v.addEventListener("click",()=>{const y=v.dataset.faqId??null;s=s===y?null:y,r()})})};return(async()=>{var d,p;try{const u=await le.getPublicFaq();if(n)return;e=u.items,s=((d=e[0])==null?void 0:d.id)??null}catch{if(n)return;e=ai,s=((p=e[0])==null?void 0:p.id)??null}finally{n||(t=!1,r())}})(),()=>{n=!0}}const ni=`
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`,ri=`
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
`;function ln(a,e,t){const s=a.createShader(e);return s?(a.shaderSource(s,t),a.compileShader(s),a.getShaderParameter(s,a.COMPILE_STATUS)?s:(a.deleteShader(s),null)):null}function ii(a){var ft;if(typeof window>"u"||typeof document>"u")return()=>{};a.querySelectorAll(".stitch-hero-aura-canvas, .stitch-hero-aura-fallback").forEach(J=>J.remove());const e=document.createElement("canvas");e.className="stitch-hero-aura-canvas",e.setAttribute("aria-hidden","true"),a.insertBefore(e,a.firstChild);const t=e.getContext("webgl",{alpha:!0,antialias:!0,premultipliedAlpha:!0,powerPreference:"high-performance"});if(!t){e.remove();const J=document.createElement("div");return J.className="stitch-hero-aura-fallback",J.setAttribute("aria-hidden","true"),a.insertBefore(J,a.firstChild),()=>J.remove()}const s=ln(t,t.VERTEX_SHADER,ni),n=ln(t,t.FRAGMENT_SHADER,ri);if(!s||!n)return e.remove(),()=>{};const r=t.createProgram();if(!r)return e.remove(),()=>{};if(t.attachShader(r,s),t.attachShader(r,n),t.linkProgram(r),!t.getProgramParameter(r,t.LINK_STATUS))return e.remove(),()=>{};const l=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,l),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),t.STATIC_DRAW);const d=t.getAttribLocation(r,"aPos");t.enableVertexAttribArray(d),t.vertexAttribPointer(d,2,t.FLOAT,!1,0,0);const p=t.getUniformLocation(r,"uTime"),u=t.getUniformLocation(r,"uIntro"),v=t.getUniformLocation(r,"uDarkMix"),y=t.getUniformLocation(r,"uResolution"),g=t.getUniformLocation(r,"uPointer"),I=t.getUniformLocation(r,"uPointerActive"),E=t.getUniformLocation(r,"uPulsePos"),Y=t.getUniformLocation(r,"uPulse");let j=Dt()==="dark"?1:0,re=j,P=.5,R=.5,F=.5,q=.5,G=0,h=0,O=.5,H=.5,A=0,k=!0,T=!document.hidden,Q=!1,M=0,L=performance.now();const U=L,ie=((ft=window.matchMedia)==null?void 0:ft.call(window,"(prefers-reduced-motion: reduce)").matches)??!1,pe=()=>{const J=e.getBoundingClientRect(),se=Math.min(window.devicePixelRatio||1,2),be=Math.max(2,Math.floor(J.width*se)),je=Math.max(2,Math.floor(J.height*se));(e.width!==be||e.height!==je)&&(e.width=be,e.height=je)},x=(J,se)=>{const be=e.getBoundingClientRect();if(be.width<=0||be.height<=0)return null;const je=(J-be.left)/be.width,Ot=1-(se-be.top)/be.height;return[Math.max(0,Math.min(1,je)),Math.max(0,Math.min(1,Ot))]},Oe=J=>{if(ie)return;const se=x(J.clientX,J.clientY);se&&(P=se[0],R=se[1],G=1)},_e=()=>{G=0,P=.5,R=.5},Ve=J=>{if(ie)return;const se=x(J.clientX,J.clientY);se&&(O=se[0],H=se[1],A=1,P=se[0],R=se[1],G=1)},Lt=()=>{j=Dt()==="dark"?1:0,ie&&at(performance.now())},at=J=>{const se=Math.min((J-L)*.001,.05);L=J;const be=(J-U)*.001;re+=(j-re)*Math.min(1,se*8),F+=(P-F)*Math.min(1,se*7),q+=(R-q)*Math.min(1,se*7),h+=(G-h)*Math.min(1,se*4),A=Math.max(0,A-se*1.15);const je=ie?1:Math.min(be/1.15,1);t.viewport(0,0,e.width,e.height),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.useProgram(r),t.uniform1f(p,ie?.8:be),t.uniform1f(u,je),t.uniform1f(v,re),t.uniform2f(y,e.width,e.height),t.uniform2f(g,F,q),t.uniform1f(I,h),t.uniform2f(E,O,H),t.uniform1f(Y,A),t.drawArrays(t.TRIANGLES,0,6)},Pt=J=>{if(Q||!k||!T||ie){M=0;return}at(J),M=requestAnimationFrame(Pt)},ut=()=>{Q||M||!k||!T||ie||(L=performance.now(),M=requestAnimationFrame(Pt))},Rt=()=>{T=!document.hidden,T&&ut()},mt=new ResizeObserver(()=>{pe(),ie&&at(performance.now())});mt.observe(e);const pt=new IntersectionObserver(J=>{var se;k=!!((se=J[0])!=null&&se.isIntersecting),k&&ut()},{threshold:.01});return pt.observe(a),window.addEventListener("pointermove",Oe,{passive:!0}),window.addEventListener("pointerdown",Ve,{passive:!0}),document.addEventListener("pointerleave",_e,{passive:!0}),document.addEventListener("visibilitychange",Rt),window.addEventListener(Wa,Lt),pe(),at(performance.now()),ut(),()=>{var J;Q=!0,M&&cancelAnimationFrame(M),mt.disconnect(),pt.disconnect(),window.removeEventListener("pointermove",Oe),window.removeEventListener("pointerdown",Ve),document.removeEventListener("pointerleave",_e),document.removeEventListener("visibilitychange",Rt),window.removeEventListener(Wa,Lt),e.remove();try{t.deleteBuffer(l),t.deleteProgram(r),t.deleteShader(s),t.deleteShader(n),(J=t.getExtension("WEBGL_lose_context"))==null||J.loseContext()}catch{}}}function oi(a){let e=!1,t="song",s="Бодрый синти-поп трек про ночной мегаполис",n=null;const r=()=>{const p=a.querySelector("#landingCalcMount");if(!p)return;const u=N.publicConfig.calculator,v=ns(s,t,u);p.innerHTML=`<span class="stitch-calc-formula">${m(v.formulaText)}</span>`},l=()=>{const p=a.querySelector("#landingTariffsMount");if(!p)return;const u=N.publicConfig.calculator,v=u.pricingMode==="fixed",y=g=>v?ge(g):`от ${ge(Math.max(u.minOrderRub,u.minWords*u.wordPrice*g))}`;p.innerHTML=`
      <a href="/studio" data-link class="stitch-island-card is-sand" aria-label="01 Стих">
        <div class="stitch-island-stage">
          <div class="stitch-lyric-paper">
            <div class="stitch-lyric-tag">01 / ЛИРИКА</div>
            <p>В городе белых ночей<br/>звук обретает форму,<br/>каждый аккорд точней,<br/>каждый кадр — как норма.</p>
          </div>
        </div>
        <div class="stitch-island-foot">
          <span>01 СТИХ</span>
          <span>${m(y(u.coefPoem))}</span>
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
          <span>${m(y(u.coefSong))}</span>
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
          <span>${m(y(u.coefClip))}</span>
        </div>
      </a>
    `};return(()=>{if(e)return;const{publicConfig:p}=N,u=we(p.operatorTelegramUrl),v=we(p.operatorMaxUrl),y=m(p.brandName);a.innerHTML=`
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
            <input id="landingCalcPrompt" type="text" class="stitch-calc-input" value="${m(s)}" placeholder="Опишите сюжет, настроение или повод..." />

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
              ${u?`<a href="${m(u)}" target="_blank" rel="noopener noreferrer" class="btn-pill btn-pill-outline">Позвать оператора в Telegram</a>`:""}
              ${v?`<a href="${m(v)}" target="_blank" rel="noopener noreferrer" class="btn-pill btn-pill-outline">Написать в MAX</a>`:""}
              ${!u&&!v?'<a href="/faq" data-link class="btn-pill btn-pill-outline">Перейти в FAQ</a>':""}
            </div>
          </div>
        </section>
      </main>
    `,l(),r(),a.querySelectorAll("[data-landing-mode]").forEach(E=>{E.addEventListener("click",()=>{const Y=E.dataset.landingMode;Y&&(t=Y,a.querySelectorAll("[data-landing-mode]").forEach(j=>{j.classList.toggle("is-selected",j.dataset.landingMode===Y)}),r())})});const g=a.querySelector("#landingCalcPrompt");g==null||g.addEventListener("input",()=>{s=g.value,r()});const I=a.querySelector(".stitch-hero");I&&(n==null||n(),n=ii(I))})(),{refreshConfig:()=>{l(),r()},destroy:()=>{e=!0,n==null||n(),n=null}}}function Ha(a,e){const{publicConfig:t}=N,s=t.brandName.trim(),n=t.legalEntity.trim(),r=m(s),l=m(n),p=n.length>0&&n.toLowerCase()!==s.toLowerCase()?`${r} · ${l}`:r,u=m(t.contactEmail),v=we(t.operatorTelegramUrl),y=we(t.operatorMaxUrl),g=v?`<a href="${m(v)}" target="_blank" rel="noopener noreferrer">${m(v)}</a>`:"Telegram оператора",I=y?`<a href="${m(y)}" target="_blank" rel="noopener noreferrer">MAX оператора</a>`:"",E=I?`${g} или ${I}`:g,Y=(t.legalDetails??"").trim(),j=Y?`
      <h2>Реквизиты Исполнителя</h2>
      <div class="legal-requisites-box">
        ${Y.split(/\r?\n/).map(F=>F.trim()).filter(Boolean).map(F=>`<div>${m(F)}</div>`).join("")}
      </div>
    `:"",re={terms:"Пользовательское соглашение",privacy:"Политика конфиденциальности",cookies:"Политика использования файлов cookie"},P=(F,q)=>`<a href="/legal/${F}" data-link class="page-tab-btn ${F===e?"is-active":""}" style="display: inline-flex; align-items: center; text-decoration: none;">${q}</a>`,R=e==="terms"?`
        <h2>1. Общие положения</h2>
        <p>Настоящее Пользовательское соглашение регулирует порядок использования онлайн-сервиса <strong>${r}</strong> (далее — «Сервис»), предоставляемого <strong>${l}</strong>.</p>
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
        <p>По всем вопросам работы Сервиса вы можете обратиться по адресу <a href="mailto:${u}">${u}</a> или через ${E}.</p>
        ${j}
      `:e==="privacy"?`
        <h2>1. Какие данные мы собираем</h2>
        <p>Сервис <strong>${r}</strong> (${l}) обрабатывает минимально необходимый объём персональных данных: адрес электронной почты, отображаемое имя, хеш пароля, историю заказов и операций по балансу.</p>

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
        <p>Пользователь вправе запросить уточнение или удаление своих персональных данных, направив обращение на <a href="mailto:${u}">${u}</a> или оператору (${E}).</p>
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
          <h1 class="page-title">${m(re[e])}</h1>
          <p class="page-subtitle">${p}</p>
        </div>
        <a href="/studio" data-link class="btn btn-ghost">Вернуться в студию</a>
      </div>

      <nav class="legal-nav" aria-label="Юридические документы">
        ${P("terms","Пользовательское соглашение")}
        ${P("privacy","Политика конфиденциальности")}
        ${P("cookies","Политика cookie")}
      </nav>

      <article class="card legal-article">
        ${R}
      </article>
    </main>
  `}Gn();Dn(document);const wn=document.getElementById("app");if(!wn)throw new Error("Root #app element not found");wn.innerHTML=`
  <div class="studio-shell">
    <div id="headerMount"></div>
    <div id="viewMount" style="display: flex; flex-direction: column; flex: 1; min-height: 0;"></div>
    <div id="footerMount"></div>
  </div>
  <div id="cookieMount"></div>
  <div id="modalMount"></div>
  <div id="toast" class="toast" role="status" aria-live="polite"></div>
`;const li=document.getElementById("headerMount"),Ne=document.getElementById("viewMount"),ci=document.getElementById("footerMount"),di=document.getElementById("cookieMount"),_n=document.getElementById("modalMount");let Ge=null,ia=null,Qe=null,Ft=null,cn,dn=!1;const Tn=a=>{var t;const e=((t=a.split("?")[0])==null?void 0:t.split("#")[0])||"/";return e.length>1&&e.endsWith("/")?e.slice(0,-1):e},as=(a="login")=>{ti(_n,{initialTab:a})},ss=(a={})=>{rr(_n,a)},Sn=()=>{nr(li,{onOpenAuth:as,onOpenTopup:()=>ss(),onNavigate:cs,onSearchInput:a=>{N.studioSearchQuery=a,Qe==null||Qe.setSearchQuery(a)}}),er(ci)},zt=a=>{switch(ia&&(ia(),ia=null),Ge&&(Ge(),Ge=null),Qe=null,Ft=null,N.currentPath=a,Sn(),a){case"/":{const e=oi(Ne);Ft=e,Ge=e.destroy;break}case"/studio":{const e=Kr(Ne,{onOpenAuth:as,onOpenTopup:t=>ss(t?{requiredKopeks:t.requiredKopeks,balanceKopeks:t.balanceKopeks,paymentUrl:t.paymentUrl}:{})});N.studioSearchQuery&&e.setSearchQuery(N.studioSearchQuery),Qe=e,Ge=e.destroy;break}case"/account":{Ge=Qr(Ne,{onOpenAuth:as,onOpenTopup:()=>ss()});break}case"/faq":{Ge=si(Ne);break}case"/admin":{Ge=ei(Ne,cs);break}case"/legal/terms":{Ha(Ne,"terms");break}case"/legal/privacy":{Ha(Ne,"privacy");break}case"/legal/cookies":{Ha(Ne,"cookies");break}default:{Ne.innerHTML=`
        <main class="page-main">
          <div class="card" style="max-width: 520px; margin: 24px auto; text-align: center;">
            <h1 class="page-title" style="font-size: 24px;">Страница не найдена</h1>
            <p class="page-subtitle">Запрошенный адрес не существует.</p>
            <div>
              <a href="/studio" data-link class="btn btn-gold" style="text-decoration: none;">Перейти в студию</a>
            </div>
          </div>
        </main>
      `;break}}ia=Zn(Ne)},ls=()=>{{const a=window.location.hash.replace(/^#/,"");return Tn(a||"/")}};function cs(a){const e=Tn(a);if(e===N.currentPath){window.scrollTo({top:0,behavior:"smooth"});return}window.location.hash=`#${e}`,zt(e),window.scrollTo({top:0})}document.addEventListener("click",a=>{const e=a.target,t=e==null?void 0:e.closest("a[data-link]");if(!t||a.metaKey||a.ctrlKey||a.shiftKey||a.altKey||t.target==="_blank")return;const s=t.getAttribute("href");!s||!s.startsWith("/")||(a.preventDefault(),cs(s))});window.addEventListener("popstate",()=>{zt(ls())});window.addEventListener("hashchange",()=>{const a=ls();a!==N.currentPath&&zt(a)});Yn(a=>{var s;Sn(),Qe==null||Qe.refreshConfig(),Ft==null||Ft.refreshConfig();const e=((s=a.user)==null?void 0:s.id)??null;(e!==cn||a.authReady!==dn)&&(cn=e,dn=a.authReady,(a.currentPath==="/account"||a.currentPath==="/admin")&&zt(a.currentPath))});Kn(di);zt(ls());N.authReady=!0;
