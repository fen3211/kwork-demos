var qn=Object.defineProperty;var Bn=(a,e,t)=>e in a?qn(a,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[e]=t;var Ee=(a,e,t)=>Bn(a,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))s(n);new MutationObserver(n=>{for(const i of n)if(i.type==="childList")for(const l of i.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&s(l)}).observe(document,{childList:!0,subtree:!0});function t(n){const i={};return n.integrity&&(i.integrity=n.integrity),n.referrerPolicy&&(i.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?i.credentials="include":n.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(n){if(n.ep)return;n.ep=!0;const i=t(n);fetch(n.href,i)}})();const In=90,Ua=".ui-press, .ui-switch, .ui-dim, .ui-link";function Nn(a,e,t){return a<e?e:a>t?t:a}function jn(a){return!!a.disabled||a.getAttribute("aria-disabled")==="true"}function Fn(a){if(a.classList.contains("ui-press--surface"))return"0.985";const e=a.getBoundingClientRect();return Nn(1-8/Math.max(e.width+e.height,1),.9,.985).toFixed(4)}function Fs(a,e,t){if(jn(a))return;const s=a.getBoundingClientRect();a.style.setProperty("--ui-press-scale",Fn(a)),e!==void 0&&t!==void 0&&s.width>0&&s.height>0?(a.style.setProperty("--ui-px",`${((e-s.left)/s.width*100).toFixed(1)}%`),a.style.setProperty("--ui-py",`${((t-s.top)/s.height*100).toFixed(1)}%`)):(a.style.setProperty("--ui-px","50%"),a.style.setProperty("--ui-py","50%")),a._uiPressAt=performance.now(),a._uiPressTimer!==void 0&&window.clearTimeout(a._uiPressTimer),a.setAttribute("data-pressed","")}function Da(a){if(!a||!a.hasAttribute("data-pressed"))return;const e=performance.now()-(a._uiPressAt??0),t=Math.max(0,In-e);a._uiPressTimer!==void 0&&window.clearTimeout(a._uiPressTimer),a._uiPressTimer=window.setTimeout(()=>{a.removeAttribute("data-pressed"),a.style.removeProperty("--ui-px"),a.style.removeProperty("--ui-py")},t)}function Us(a=document){a.querySelectorAll("button, .btn, .btn-pill, .btn-arrow-disc, .stitch-mode-pill, .stitch-faq-trigger, .operator-help-link").forEach(e=>{e.classList.add("ui-press","ui-focus"),(e.classList.contains("btn-gold")||e.classList.contains("btn-pill")||e.classList.contains("btn-arrow-disc")||e.classList.contains("play-btn")||e.classList.contains("balance-topup-btn")||e.classList.contains("operator-help-link"))&&(e.classList.contains("btn-pill-outline")||e.classList.add("ui-press--on-dark"))}),a.querySelectorAll('.stitch-island-card, .track-item, [role="slider"]:not(input)').forEach(e=>{e.classList.add("ui-press","ui-press--surface","ui-focus")}),a.querySelectorAll('a[href^="mailto:"], .cookie-text a, .empty-state a').forEach(e=>{e.classList.add("ui-link","ui-focus")}),a.querySelectorAll(".nav-link, .brand, .footer-links a, .stitch-faq-legal-links a, .user-name-link").forEach(e=>{e.classList.add("ui-dim","ui-focus")}),a.querySelectorAll('input:not([type="checkbox"]):not([type="radio"]):not([type="range"]), textarea, select').forEach(e=>{e.classList.add("ui-field")})}function Un(a=document){let e=null;const t=u=>{var q;const v=u;if(v.pointerType==="mouse"&&v.button!==0)return;const y=v.target,g=(q=y==null?void 0:y.closest)==null?void 0:q.call(y,Ua);!g||!a.contains(g)||(e=g,Fs(g,v.clientX,v.clientY))},s=()=>{Da(e),e=null},n=u=>{var q;const v=u;if(v.repeat)return;const y=v.target,g=(q=y==null?void 0:y.closest)==null?void 0:q.call(y,Ua);g&&(v.key===" "||v.key==="Enter")&&(v.type==="keydown"?Fs(g):Da(g))},i=u=>{var g;const v=u.target,y=(g=v==null?void 0:v.closest)==null?void 0:g.call(v,Ua);y&&Da(y)};a.addEventListener("pointerdown",t,{passive:!0}),window.addEventListener("pointerup",s,{passive:!0}),window.addEventListener("pointercancel",s,{passive:!0}),a.addEventListener("keydown",n),a.addEventListener("keyup",n),a.addEventListener("focusout",i);let l=!1;const d=document.getElementById("app")??document.body,m=new MutationObserver(()=>{l||(l=!0,requestAnimationFrame(()=>{l=!1,Us(d)}))});return m.observe(d,{childList:!0,subtree:!0}),Us(document),()=>{m.disconnect(),a.removeEventListener("pointerdown",t),window.removeEventListener("pointerup",s),window.removeEventListener("pointercancel",s),a.removeEventListener("keydown",n),a.removeEventListener("keyup",n),a.removeEventListener("focusout",i)}}const Dn=[".stitch-calc-section",".stitch-operator-strip",".stitch-faq-item",".stitch-balance-island",".stitch-admin-preview-island"].join(", ");function Vn(a){var n;if(typeof window>"u")return()=>{};const e=Array.from(a.querySelectorAll(Dn));if(e.length===0)return()=>{};if(((n=window.matchMedia)==null?void 0:n.call(window,"(prefers-reduced-motion: reduce)").matches)||typeof IntersectionObserver>"u")return e.forEach(i=>i.classList.add("is-visible")),()=>{};e.forEach(i=>{const l=i.getBoundingClientRect();i.classList.add("zk-reveal"),l.top<window.innerHeight*.96&&i.classList.add("is-visible")});const s=new IntersectionObserver(i=>{for(const l of i)l.isIntersecting&&(l.target.classList.add("is-visible"),s.unobserve(l.target))},{threshold:.08,rootMargin:"0px 0px -24px 0px"});return e.forEach(i=>{i.classList.contains("is-visible")||s.observe(i)}),()=>s.disconnect()}function Zn(a){a&&(a.classList.remove("is-spinning"),a.offsetWidth,a.classList.add("is-spinning"))}const dn="zvukkadr_theme",Wa="zvukkadr:theme-change";function un(a){return a==="dark"?"dark":"light"}function Ut(){if(typeof document>"u")return"light";const a=document.documentElement.dataset.theme;if(a==="dark"||a==="light")return a;try{return un(localStorage.getItem(dn))}catch{return"light"}}function zn(a){const e=un(a);typeof document<"u"&&(document.documentElement.dataset.theme=e,document.documentElement.style.colorScheme=e);try{localStorage.setItem(dn,e)}catch{}typeof window<"u"&&window.dispatchEvent(new CustomEvent(Wa,{detail:e}))}function Hn(){const a=Ut()==="dark"?"light":"dark";return zn(a),a}function Wn(){const a=Ut();return typeof document<"u"&&(document.documentElement.dataset.theme=a,document.documentElement.style.colorScheme=a),a}const Ds="zk_cookie_accepted";function Gn(a){let e=!1;try{e=localStorage.getItem(Ds)==="1"}catch{e=!1}if(e){a.innerHTML="";return}a.innerHTML=`
    <div id="cookieBanner" class="cookie-banner" role="region" aria-label="Уведомление об использовании cookie">
      <div class="cookie-text">
        Мы используем технические cookie-файлы для работы авторизации и сохранения настроек студии.
        Подробнее в <a href="/legal/cookies" data-link>Политике cookie</a>.
      </div>
      <button id="acceptCookieBtn" type="button" class="btn btn-gold">Принять</button>
    </div>
  `;const t=a.querySelector("#acceptCookieBtn"),s=a.querySelector("#cookieBanner");t==null||t.addEventListener("click",()=>{try{localStorage.setItem(Ds,"1")}catch{}s==null||s.classList.add("is-hidden")})}class xe extends Error{constructor(t,s,n="API_ERROR",i=null){super(s);Ee(this,"status");Ee(this,"code");Ee(this,"insufficientBalance");this.name="ApiError",this.status=t,this.code=n,this.insufficientBalance=i}}async function de(a,e){const t=new Headers(e==null?void 0:e.headers);(e==null?void 0:e.body)!==void 0&&!t.has("Content-Type")&&t.set("Content-Type","application/json");const s=await fetch(a,{...e,headers:t,credentials:"include"}),n=await s.text();let i=null;if(n)try{i=JSON.parse(n)}catch{i=null}if(!s.ok){const l=i&&typeof i=="object"?i:{},d=typeof l.error=="string"?l.error:"API_ERROR";if(s.status===402&&d==="INSUFFICIENT_BALANCE"){const u={error:"INSUFFICIENT_BALANCE",message:typeof l.message=="string"?l.message:"Недостаточно средств на балансе",requiredKopeks:typeof l.requiredKopeks=="number"?l.requiredKopeks:0,balanceKopeks:typeof l.balanceKopeks=="number"?l.balanceKopeks:0,paymentUrl:typeof l.paymentUrl=="string"?l.paymentUrl:""};throw new xe(s.status,u.message,d,u)}let m=typeof l.message=="string"?l.message:`Ошибка сервера (${s.status})`;if(Array.isArray(l.issues)&&l.issues.length>0){const u=l.issues[0];u&&typeof u.message=="string"&&(m=u.message)}throw new xe(s.status,m,d)}return i}const le={getPublicConfig(){return de("/api/public/config")},getPublicFaq(){return de("/api/public/faq")},register(a){return de("/api/auth/register",{method:"POST",body:JSON.stringify(a)})},login(a){return de("/api/auth/login",{method:"POST",body:JSON.stringify(a)})},logout(){return de("/api/auth/logout",{method:"POST"})},getMe(){return de("/api/auth/me")},changePassword(a){return de("/api/auth/change-password",{method:"POST",body:JSON.stringify(a)})},getOrders(){return de("/api/orders")},getOrderById(a){return de(`/api/orders/${encodeURIComponent(a)}`)},createOrder(a){return de("/api/orders",{method:"POST",body:JSON.stringify(a)})},getWalletTransactions(){return de("/api/wallet/transactions")},getAdminOverview(){return de("/api/admin/overview")},updateAdminSettings(a){return de("/api/admin/settings",{method:"PUT",body:JSON.stringify(a)})},updateAdminCalculator(a){return de("/api/admin/calculator",{method:"PUT",body:JSON.stringify(a)})},getAdminUsers(a=""){const e=new URLSearchParams({search:a});return de(`/api/admin/users?${e.toString()}`)},adjustUserBalance(a,e){return de(`/api/admin/users/${encodeURIComponent(a)}/balance`,{method:"POST",body:JSON.stringify(e)})},getAdminOrders(){return de("/api/admin/orders")},updateAdminOrder(a,e){return de(`/api/admin/orders/${encodeURIComponent(a)}`,{method:"PATCH",body:JSON.stringify(e)})},retryAdminOrder(a){return de(`/api/admin/orders/${encodeURIComponent(a)}/retry`,{method:"POST"})},getAdminFaq(){return de("/api/admin/faq")},createAdminFaq(a){return de("/api/admin/faq",{method:"POST",body:JSON.stringify(a)})},updateAdminFaq(a,e){return de(`/api/admin/faq/${encodeURIComponent(a)}`,{method:"PUT",body:JSON.stringify(e)})},deleteAdminFaq(a){return de(`/api/admin/faq/${encodeURIComponent(a)}`,{method:"DELETE"})},getAdminAudit(){return de("/api/admin/audit")}},Kn={brandName:"ЗВУККАДР",operatorTelegramUrl:"https://t.me/avironn",paymentUrl:"https://t.me/avironn",paymentHint:"Для пополнения баланса перейдите по ссылке оплаты или напишите оператору.",contactEmail:"support@zvukkadr.ru",legalEntity:"ЗВУККАДР",generationMode:"stub",calculator:{pricingMode:"per_word",wordPrice:1,minWords:5,minOrderRub:50,maxOrderRub:0,coefPoem:10,coefSong:25,coefClip:60,updatedAt:0}},Ga=new Set,U={publicConfig:Kn,user:null,authReady:!1,currentPath:window.location.pathname||"/",studioSearchQuery:""};function Xn(a){return Ga.add(a),()=>{Ga.delete(a)}}function ha(){for(const a of Ga)a(U)}function oa(a){U.user=a,U.authReady=!0,ha()}function Vs(a){U.publicConfig=a,ha()}async function Yn(){try{const a=await le.getPublicConfig();U.publicConfig=a,ha()}catch{}}async function Zs(){try{const a=await le.getMe();U.user=a.user}catch{U.user=null}finally{U.authReady=!0,ha()}}function p(a){return a.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Fe(a){if(!a)return null;const e=a.trim();if(!e)return null;try{const t=new URL(e);return t.protocol==="https:"||t.protocol==="http:"?t.toString():null}catch{return null}}function mn(a){if(!a)return null;const e=a.trim();return e?/^\/api\/media\/[A-Za-z0-9_-]+(?:\?download=1)?$/.test(e)?e:Fe(e):null}function Be(a){const e=Math.max(0,Math.floor(a)),t=Math.floor(e/60),s=e%60;return`${String(t).padStart(2,"0")}:${String(s).padStart(2,"0")}`}function Jn(a){const e=Math.max(0,a),t=Math.floor(e/60),s=Math.floor(e%60),n=Math.floor(e%1*24);return`${String(t).padStart(2,"0")}:${String(s).padStart(2,"0")}:${String(n).padStart(2,"0")}`}function jt(a){const e=a<1e12?a*1e3:a,t=new Date(e);return Number.isNaN(t.getTime())?"—":t.toLocaleString("ru-RU",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"})}let ia=null;function I(a){const e=document.getElementById("toast");e&&(e.textContent=a,e.classList.add("is-visible"),ia!==null&&clearTimeout(ia),ia=setTimeout(()=>{e.classList.remove("is-visible"),ia=null},3200))}function Qn(a){const{publicConfig:e}=U,t=e.brandName.trim(),s=e.legalEntity.trim(),n=p(t),i=p(s),l=s.length>0&&s.toLowerCase()!==t.toLowerCase(),d=p(e.contactEmail),m=Fe(e.operatorTelegramUrl);a.innerHTML=`
    <footer class="site-footer">
      <div class="site-footer-inner">
        <div>
          <strong>${n}</strong>${l?` · ${i}`:""}
          ${d?` · <a href="mailto:${d}" style="color: var(--text-secondary); text-decoration: none;">${d}</a>`:""}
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
  `}const ei={poem:"Стих",song:"Песня",clip:"Видеоклип"};function la(a){return ei[a]}function ti(a,e){switch(a){case"poem":return e.coefPoem;case"song":return e.coefSong;case"clip":return e.coefClip}}function ai(a){const e=a.trim();if(!e)return 0;const t=e.match(/[\p{L}\p{N}]+(?:[-'][\p{L}\p{N}]+)*/gu);return t?t.length:0}function ns(a,e,t){const s=t.pricingMode??"per_word",n=ai(a),i=n===0?0:Math.max(t.minWords,n),l=ti(e,t),d=t.wordPrice;if(s==="fixed"){let P=Math.max(t.minOrderRub,Math.round(l*100)/100);t.maxOrderRub>0&&(P=Math.min(t.maxOrderRub,P));const Q=Math.round(P*100);return{pricingMode:s,rawWords:n,effectiveWords:i,coef:l,wordPrice:d,totalRub:P,totalKopeks:Q,formulaText:`Фикс: ${ve(P)}`}}if(i===0)return{pricingMode:s,rawWords:0,effectiveWords:0,coef:l,wordPrice:d,totalRub:0,totalKopeks:0,formulaText:`0 × ${l} = 0 ₽`};const m=i*d*l,u=Math.round(m*100)/100;let v=Math.max(t.minOrderRub,u);t.maxOrderRub>0&&(v=Math.min(t.maxOrderRub,v));const y=Math.round(v*100),q=`${d===1?`${i}`:`${i} × ${d}`} × ${l} = ${ve(v)}`;return{pricingMode:s,rawWords:n,effectiveWords:i,coef:l,wordPrice:d,totalRub:v,totalKopeks:y,formulaText:q}}function ve(a){const e=Math.abs(a-Math.round(a))>.001;return a.toLocaleString("ru-RU",{minimumFractionDigits:e?2:0,maximumFractionDigits:2})+" ₽"}function si(a,e){const{publicConfig:t,user:s,currentPath:n,studioSearchQuery:i}=U,l=p(t.brandName),d=n==="/studio",m=(s==null?void 0:s.role)==="admin",u=(Z,B,K="")=>`<a href="${Z}" data-link class="nav-link ${K} ${n===Z?"is-active":""}">${B}</a>`,v=s?ve(s.balanceRub):"0 ₽";a.innerHTML=`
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
          ${m?u("/admin","админ","nav-link-admin"):""}
        </nav>
      </div>

      ${d?`
        <div class="topbar-search">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input id="trackSearchInput" type="search" value="${p(i)}" placeholder="Поиск треков, жанров, текста..." autocomplete="off" aria-label="Поиск по библиотеке треков" />
        </div>
      `:""}

      <div class="topbar-right">
        <button id="themeToggleBtn" type="button" class="theme-toggle-btn" aria-label="Переключить тему" aria-pressed="${Ut()==="dark"}" title="Сменить тему">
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
          <strong id="headerBalanceAmount">${p(v)}</strong>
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
        <span>Баланс: <strong>${p(v)}</strong></span>
        <button id="mobileTopupBtn" type="button" class="balance-topup-btn">+ Пополнить</button>
      </div>
      ${u("/","Главная")}
      ${u("/studio","Студия")}
      ${u("/account","Личный кабинет")}
      ${u("/faq","FAQ")}
      ${m?u("/admin","Админ-панель","nav-link-admin"):""}
    </div>
  `;const y=a.querySelector("#headerTopupBtn");y==null||y.addEventListener("click",()=>{if(!U.user){e.onOpenAuth("login");return}e.onOpenTopup()});const g=a.querySelector("#headerLoginBtn");g==null||g.addEventListener("click",()=>e.onOpenAuth("login"));const q=a.querySelector("#headerLoginArrowBtn");q==null||q.addEventListener("click",()=>e.onOpenAuth("login"));const P=a.querySelector("#headerLogoutBtn");P==null||P.addEventListener("click",async()=>{try{await le.logout(),oa(null),I("Вы вышли из аккаунта"),(U.currentPath==="/account"||U.currentPath==="/admin")&&e.onNavigate("/")}catch{I("Не удалось выйти из аккаунта")}});const Q=a.querySelector("#trackSearchInput");Q&&e.onSearchInput&&Q.addEventListener("input",()=>{var Z;(Z=e.onSearchInput)==null||Z.call(e,Q.value)});const D=a.querySelector("#mobileMenuBtn"),ie=a.querySelector("#mobileDrawer");D==null||D.addEventListener("click",()=>{const Z=(ie==null?void 0:ie.classList.toggle("is-open"))??!1;D.setAttribute("aria-expanded",String(Z))});const R=a.querySelector("#mobileTopupBtn");R==null||R.addEventListener("click",()=>{if(ie==null||ie.classList.remove("is-open"),D==null||D.setAttribute("aria-expanded","false"),!U.user){e.onOpenAuth("login");return}e.onOpenTopup()});const M=a.querySelector("#themeToggleBtn");M==null||M.addEventListener("click",()=>{const Z=Hn();M.setAttribute("aria-pressed",String(Z==="dark")),Zn(M)})}function ni(a,e={}){var y,g;const{publicConfig:t,user:s}=U,n=e.paymentUrl||t.paymentUrl,i=Fe(n),l=Fe(t.operatorTelegramUrl),d=e.balanceKopeks!==void 0?e.balanceKopeks/100:(s==null?void 0:s.balanceRub)??0,m=e.requiredKopeks!==void 0?e.requiredKopeks/100:null;a.innerHTML=`
    <div id="topupModalBackdrop" class="modal-backdrop is-open" role="dialog" aria-modal="true" aria-labelledby="topupModalTitle">
      <div class="modal-dialog modal-dialog-sm">
        <div class="modal-head">
          <div>
            <h2 id="topupModalTitle">Пополнение баланса</h2>
            <p>Текущий баланс: <strong>${p(ve(d))}</strong></p>
          </div>
          <button id="closeTopupModalBtn" type="button" class="modal-close" aria-label="Закрыть окно">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        ${m!==null?`<div class="form-error">Для этого заказа требуется ${p(ve(m))}. Пополните баланс, чтобы продолжить.</div>`:""}

        <div class="card" style="padding: 14px; gap: 10px; background: var(--bg-elevated);">
          <div style="font-size: 13px; color: var(--text-secondary); line-height: 1.5;">
            ${p(t.paymentHint)}
          </div>
        </div>

        <div class="form-stack">
          ${i?`<a href="${p(i)}" target="_blank" rel="noopener noreferrer" class="btn-generate" style="text-decoration: none;">Перейти к оплате</a>`:""}
          ${l?`<a href="${p(l)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost" style="text-decoration: none; height: 40px;">Написать оператору в Telegram</a>`:""}
        </div>
      </div>
    </div>
  `;const u=()=>{a.innerHTML="",document.removeEventListener("keydown",v)},v=q=>{q.key==="Escape"&&u()};document.addEventListener("keydown",v),(y=a.querySelector("#closeTopupModalBtn"))==null||y.addEventListener("click",u),(g=a.querySelector("#topupModalBackdrop"))==null||g.addEventListener("click",q=>{q.target===q.currentTarget&&u()})}var J;(function(a){a.assertEqual=n=>{};function e(n){}a.assertIs=e;function t(n){throw new Error}a.assertNever=t,a.arrayToEnum=n=>{const i={};for(const l of n)i[l]=l;return i},a.getValidEnumValues=n=>{const i=a.objectKeys(n).filter(d=>typeof n[n[d]]!="number"),l={};for(const d of i)l[d]=n[d];return a.objectValues(l)},a.objectValues=n=>a.objectKeys(n).map(function(i){return n[i]}),a.objectKeys=typeof Object.keys=="function"?n=>Object.keys(n):n=>{const i=[];for(const l in n)Object.prototype.hasOwnProperty.call(n,l)&&i.push(l);return i},a.find=(n,i)=>{for(const l of n)if(i(l))return l},a.isInteger=typeof Number.isInteger=="function"?n=>Number.isInteger(n):n=>typeof n=="number"&&Number.isFinite(n)&&Math.floor(n)===n;function s(n,i=" | "){return n.map(l=>typeof l=="string"?`'${l}'`:l).join(i)}a.joinValues=s,a.jsonStringifyReplacer=(n,i)=>typeof i=="bigint"?i.toString():i})(J||(J={}));var zs;(function(a){a.mergeShapes=(e,t)=>({...e,...t})})(zs||(zs={}));const T=J.arrayToEnum(["string","nan","number","integer","float","boolean","date","bigint","symbol","function","undefined","null","array","object","unknown","promise","void","never","map","set"]),Ke=a=>{switch(typeof a){case"undefined":return T.undefined;case"string":return T.string;case"number":return Number.isNaN(a)?T.nan:T.number;case"boolean":return T.boolean;case"function":return T.function;case"bigint":return T.bigint;case"symbol":return T.symbol;case"object":return Array.isArray(a)?T.array:a===null?T.null:a.then&&typeof a.then=="function"&&a.catch&&typeof a.catch=="function"?T.promise:typeof Map<"u"&&a instanceof Map?T.map:typeof Set<"u"&&a instanceof Set?T.set:typeof Date<"u"&&a instanceof Date?T.date:T.object;default:return T.unknown}},x=J.arrayToEnum(["invalid_type","invalid_literal","custom","invalid_union","invalid_union_discriminator","invalid_enum_value","unrecognized_keys","invalid_arguments","invalid_return_type","invalid_date","invalid_string","too_small","too_big","invalid_intersection_types","not_multiple_of","not_finite"]);class Ue extends Error{get errors(){return this.issues}constructor(e){super(),this.issues=[],this.addIssue=s=>{this.issues=[...this.issues,s]},this.addIssues=(s=[])=>{this.issues=[...this.issues,...s]};const t=new.target.prototype;Object.setPrototypeOf?Object.setPrototypeOf(this,t):this.__proto__=t,this.name="ZodError",this.issues=e}format(e){const t=e||function(i){return i.message},s={_errors:[]},n=i=>{for(const l of i.issues)if(l.code==="invalid_union")l.unionErrors.map(n);else if(l.code==="invalid_return_type")n(l.returnTypeError);else if(l.code==="invalid_arguments")n(l.argumentsError);else if(l.path.length===0)s._errors.push(t(l));else{let d=s,m=0;for(;m<l.path.length;){const u=l.path[m];m===l.path.length-1?(d[u]=d[u]||{_errors:[]},d[u]._errors.push(t(l))):d[u]=d[u]||{_errors:[]},d=d[u],m++}}};return n(this),s}static assert(e){if(!(e instanceof Ue))throw new Error(`Not a ZodError: ${e}`)}toString(){return this.message}get message(){return JSON.stringify(this.issues,J.jsonStringifyReplacer,2)}get isEmpty(){return this.issues.length===0}flatten(e=t=>t.message){const t={},s=[];for(const n of this.issues)if(n.path.length>0){const i=n.path[0];t[i]=t[i]||[],t[i].push(e(n))}else s.push(e(n));return{formErrors:s,fieldErrors:t}}get formErrors(){return this.flatten()}}Ue.create=a=>new Ue(a);const Ka=(a,e)=>{let t;switch(a.code){case x.invalid_type:a.received===T.undefined?t="Required":t=`Expected ${a.expected}, received ${a.received}`;break;case x.invalid_literal:t=`Invalid literal value, expected ${JSON.stringify(a.expected,J.jsonStringifyReplacer)}`;break;case x.unrecognized_keys:t=`Unrecognized key(s) in object: ${J.joinValues(a.keys,", ")}`;break;case x.invalid_union:t="Invalid input";break;case x.invalid_union_discriminator:t=`Invalid discriminator value. Expected ${J.joinValues(a.options)}`;break;case x.invalid_enum_value:t=`Invalid enum value. Expected ${J.joinValues(a.options)}, received '${a.received}'`;break;case x.invalid_arguments:t="Invalid function arguments";break;case x.invalid_return_type:t="Invalid function return type";break;case x.invalid_date:t="Invalid date";break;case x.invalid_string:typeof a.validation=="object"?"includes"in a.validation?(t=`Invalid input: must include "${a.validation.includes}"`,typeof a.validation.position=="number"&&(t=`${t} at one or more positions greater than or equal to ${a.validation.position}`)):"startsWith"in a.validation?t=`Invalid input: must start with "${a.validation.startsWith}"`:"endsWith"in a.validation?t=`Invalid input: must end with "${a.validation.endsWith}"`:J.assertNever(a.validation):a.validation!=="regex"?t=`Invalid ${a.validation}`:t="Invalid";break;case x.too_small:a.type==="array"?t=`Array must contain ${a.exact?"exactly":a.inclusive?"at least":"more than"} ${a.minimum} element(s)`:a.type==="string"?t=`String must contain ${a.exact?"exactly":a.inclusive?"at least":"over"} ${a.minimum} character(s)`:a.type==="number"?t=`Number must be ${a.exact?"exactly equal to ":a.inclusive?"greater than or equal to ":"greater than "}${a.minimum}`:a.type==="bigint"?t=`Number must be ${a.exact?"exactly equal to ":a.inclusive?"greater than or equal to ":"greater than "}${a.minimum}`:a.type==="date"?t=`Date must be ${a.exact?"exactly equal to ":a.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(a.minimum))}`:t="Invalid input";break;case x.too_big:a.type==="array"?t=`Array must contain ${a.exact?"exactly":a.inclusive?"at most":"less than"} ${a.maximum} element(s)`:a.type==="string"?t=`String must contain ${a.exact?"exactly":a.inclusive?"at most":"under"} ${a.maximum} character(s)`:a.type==="number"?t=`Number must be ${a.exact?"exactly":a.inclusive?"less than or equal to":"less than"} ${a.maximum}`:a.type==="bigint"?t=`BigInt must be ${a.exact?"exactly":a.inclusive?"less than or equal to":"less than"} ${a.maximum}`:a.type==="date"?t=`Date must be ${a.exact?"exactly":a.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(a.maximum))}`:t="Invalid input";break;case x.custom:t="Invalid input";break;case x.invalid_intersection_types:t="Intersection results could not be merged";break;case x.not_multiple_of:t=`Number must be a multiple of ${a.multipleOf}`;break;case x.not_finite:t="Number must be finite";break;default:t=e.defaultError,J.assertNever(a)}return{message:t}};let ii=Ka;function ri(){return ii}const oi=a=>{const{data:e,path:t,errorMaps:s,issueData:n}=a,i=[...t,...n.path||[]],l={...n,path:i};if(n.message!==void 0)return{...n,path:i,message:n.message};let d="";const m=s.filter(u=>!!u).slice().reverse();for(const u of m)d=u(l,{data:e,defaultError:d}).message;return{...n,path:i,message:d}};function w(a,e){const t=ri(),s=oi({issueData:e,data:a.data,path:a.path,errorMaps:[a.common.contextualErrorMap,a.schemaErrorMap,t,t===Ka?void 0:Ka].filter(n=>!!n)});a.common.issues.push(s)}class Ce{constructor(){this.value="valid"}dirty(){this.value==="valid"&&(this.value="dirty")}abort(){this.value!=="aborted"&&(this.value="aborted")}static mergeArray(e,t){const s=[];for(const n of t){if(n.status==="aborted")return j;n.status==="dirty"&&e.dirty(),s.push(n.value)}return{status:e.value,value:s}}static async mergeObjectAsync(e,t){const s=[];for(const n of t){const i=await n.key,l=await n.value;s.push({key:i,value:l})}return Ce.mergeObjectSync(e,s)}static mergeObjectSync(e,t){const s={};for(const n of t){const{key:i,value:l}=n;if(i.status==="aborted"||l.status==="aborted")return j;i.status==="dirty"&&e.dirty(),l.status==="dirty"&&e.dirty(),i.value!=="__proto__"&&(typeof l.value<"u"||n.alwaysSet)&&(s[i.value]=l.value)}return{status:e.value,value:s}}}const j=Object.freeze({status:"aborted"}),Nt=a=>({status:"dirty",value:a}),Ae=a=>({status:"valid",value:a}),Hs=a=>a.status==="aborted",Ws=a=>a.status==="dirty",Ct=a=>a.status==="valid",ca=a=>typeof Promise<"u"&&a instanceof Promise;var $;(function(a){a.errToObj=e=>typeof e=="string"?{message:e}:e||{},a.toString=e=>typeof e=="string"?e:e==null?void 0:e.message})($||($={}));class Qe{constructor(e,t,s,n){this._cachedPath=[],this.parent=e,this.data=t,this._path=s,this._key=n}get path(){return this._cachedPath.length||(Array.isArray(this._key)?this._cachedPath.push(...this._path,...this._key):this._cachedPath.push(...this._path,this._key)),this._cachedPath}}const Gs=(a,e)=>{if(Ct(e))return{success:!0,data:e.value};if(!a.common.issues.length)throw new Error("Validation failed but no issues detected.");return{success:!1,get error(){if(this._error)return this._error;const t=new Ue(a.common.issues);return this._error=t,this._error}}};function V(a){if(!a)return{};const{errorMap:e,invalid_type_error:t,required_error:s,description:n}=a;if(e&&(t||s))throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);return e?{errorMap:e,description:n}:{errorMap:(l,d)=>{const{message:m}=a;return l.code==="invalid_enum_value"?{message:m??d.defaultError}:typeof d.data>"u"?{message:m??s??d.defaultError}:l.code!=="invalid_type"?{message:d.defaultError}:{message:m??t??d.defaultError}},description:n}}class X{get description(){return this._def.description}_getType(e){return Ke(e.data)}_getOrReturnCtx(e,t){return t||{common:e.parent.common,data:e.data,parsedType:Ke(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}_processInputParams(e){return{status:new Ce,ctx:{common:e.parent.common,data:e.data,parsedType:Ke(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}}_parseSync(e){const t=this._parse(e);if(ca(t))throw new Error("Synchronous parse encountered promise.");return t}_parseAsync(e){const t=this._parse(e);return Promise.resolve(t)}parse(e,t){const s=this.safeParse(e,t);if(s.success)return s.data;throw s.error}safeParse(e,t){const s={common:{issues:[],async:(t==null?void 0:t.async)??!1,contextualErrorMap:t==null?void 0:t.errorMap},path:(t==null?void 0:t.path)||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:Ke(e)},n=this._parseSync({data:e,path:s.path,parent:s});return Gs(s,n)}"~validate"(e){var s,n;const t={common:{issues:[],async:!!this["~standard"].async},path:[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:Ke(e)};if(!this["~standard"].async)try{const i=this._parseSync({data:e,path:[],parent:t});return Ct(i)?{value:i.value}:{issues:t.common.issues}}catch(i){(n=(s=i==null?void 0:i.message)==null?void 0:s.toLowerCase())!=null&&n.includes("encountered")&&(this["~standard"].async=!0),t.common={issues:[],async:!0}}return this._parseAsync({data:e,path:[],parent:t}).then(i=>Ct(i)?{value:i.value}:{issues:t.common.issues})}async parseAsync(e,t){const s=await this.safeParseAsync(e,t);if(s.success)return s.data;throw s.error}async safeParseAsync(e,t){const s={common:{issues:[],contextualErrorMap:t==null?void 0:t.errorMap,async:!0},path:(t==null?void 0:t.path)||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:Ke(e)},n=this._parse({data:e,path:s.path,parent:s}),i=await(ca(n)?n:Promise.resolve(n));return Gs(s,i)}refine(e,t){const s=n=>typeof t=="string"||typeof t>"u"?{message:t}:typeof t=="function"?t(n):t;return this._refinement((n,i)=>{const l=e(n),d=()=>i.addIssue({code:x.custom,...s(n)});return typeof Promise<"u"&&l instanceof Promise?l.then(m=>m?!0:(d(),!1)):l?!0:(d(),!1)})}refinement(e,t){return this._refinement((s,n)=>e(s)?!0:(n.addIssue(typeof t=="function"?t(s,n):t),!1))}_refinement(e){return new Lt({schema:this,typeName:F.ZodEffects,effect:{type:"refinement",refinement:e}})}superRefine(e){return this._refinement(e)}constructor(e){this.spa=this.safeParseAsync,this._def=e,this.parse=this.parse.bind(this),this.safeParse=this.safeParse.bind(this),this.parseAsync=this.parseAsync.bind(this),this.safeParseAsync=this.safeParseAsync.bind(this),this.spa=this.spa.bind(this),this.refine=this.refine.bind(this),this.refinement=this.refinement.bind(this),this.superRefine=this.superRefine.bind(this),this.optional=this.optional.bind(this),this.nullable=this.nullable.bind(this),this.nullish=this.nullish.bind(this),this.array=this.array.bind(this),this.promise=this.promise.bind(this),this.or=this.or.bind(this),this.and=this.and.bind(this),this.transform=this.transform.bind(this),this.brand=this.brand.bind(this),this.default=this.default.bind(this),this.catch=this.catch.bind(this),this.describe=this.describe.bind(this),this.pipe=this.pipe.bind(this),this.readonly=this.readonly.bind(this),this.isNullable=this.isNullable.bind(this),this.isOptional=this.isOptional.bind(this),this["~standard"]={version:1,vendor:"zod",validate:t=>this["~validate"](t)}}optional(){return Ye.create(this,this._def)}nullable(){return Mt.create(this,this._def)}nullish(){return this.nullable().optional()}array(){return Ne.create(this)}promise(){return pa.create(this,this._def)}or(e){return ua.create([this,e],this._def)}and(e){return ma.create(this,e,this._def)}transform(e){return new Lt({...V(this._def),schema:this,typeName:F.ZodEffects,effect:{type:"transform",transform:e}})}default(e){const t=typeof e=="function"?e:()=>e;return new Qa({...V(this._def),innerType:this,defaultValue:t,typeName:F.ZodDefault})}brand(){return new Li({typeName:F.ZodBranded,type:this,...V(this._def)})}catch(e){const t=typeof e=="function"?e:()=>e;return new es({...V(this._def),innerType:this,catchValue:t,typeName:F.ZodCatch})}describe(e){const t=this.constructor;return new t({...this._def,description:e})}pipe(e){return is.create(this,e)}readonly(){return ts.create(this)}isOptional(){return this.safeParse(void 0).success}isNullable(){return this.safeParse(null).success}}const li=/^c[^\s-]{8,}$/i,ci=/^[0-9a-z]+$/,di=/^[0-9A-HJKMNP-TV-Z]{26}$/i,ui=/^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,mi=/^[a-z0-9_-]{21}$/i,pi=/^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/,fi=/^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,hi=/^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i,vi="^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";let Va;const gi=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,bi=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/,yi=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/,xi=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,ki=/^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,wi=/^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/,pn="((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",_i=new RegExp(`^${pn}$`);function fn(a){let e="[0-5]\\d";a.precision?e=`${e}\\.\\d{${a.precision}}`:a.precision==null&&(e=`${e}(\\.\\d+)?`);const t=a.precision?"+":"?";return`([01]\\d|2[0-3]):[0-5]\\d(:${e})${t}`}function Ti(a){return new RegExp(`^${fn(a)}$`)}function Si(a){let e=`${pn}T${fn(a)}`;const t=[];return t.push(a.local?"Z?":"Z"),a.offset&&t.push("([+-]\\d{2}:?\\d{2})"),e=`${e}(${t.join("|")})`,new RegExp(`^${e}$`)}function $i(a,e){return!!((e==="v4"||!e)&&gi.test(a)||(e==="v6"||!e)&&yi.test(a))}function Ci(a,e){if(!pi.test(a))return!1;try{const[t]=a.split(".");if(!t)return!1;const s=t.replace(/-/g,"+").replace(/_/g,"/").padEnd(t.length+(4-t.length%4)%4,"="),n=JSON.parse(atob(s));return!(typeof n!="object"||n===null||"typ"in n&&(n==null?void 0:n.typ)!=="JWT"||!n.alg||e&&n.alg!==e)}catch{return!1}}function Ei(a,e){return!!((e==="v4"||!e)&&bi.test(a)||(e==="v6"||!e)&&xi.test(a))}class Xe extends X{_parse(e){if(this._def.coerce&&(e.data=String(e.data)),this._getType(e)!==T.string){const i=this._getOrReturnCtx(e);return w(i,{code:x.invalid_type,expected:T.string,received:i.parsedType}),j}const s=new Ce;let n;for(const i of this._def.checks)if(i.kind==="min")e.data.length<i.value&&(n=this._getOrReturnCtx(e,n),w(n,{code:x.too_small,minimum:i.value,type:"string",inclusive:!0,exact:!1,message:i.message}),s.dirty());else if(i.kind==="max")e.data.length>i.value&&(n=this._getOrReturnCtx(e,n),w(n,{code:x.too_big,maximum:i.value,type:"string",inclusive:!0,exact:!1,message:i.message}),s.dirty());else if(i.kind==="length"){const l=e.data.length>i.value,d=e.data.length<i.value;(l||d)&&(n=this._getOrReturnCtx(e,n),l?w(n,{code:x.too_big,maximum:i.value,type:"string",inclusive:!0,exact:!0,message:i.message}):d&&w(n,{code:x.too_small,minimum:i.value,type:"string",inclusive:!0,exact:!0,message:i.message}),s.dirty())}else if(i.kind==="email")hi.test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"email",code:x.invalid_string,message:i.message}),s.dirty());else if(i.kind==="emoji")Va||(Va=new RegExp(vi,"u")),Va.test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"emoji",code:x.invalid_string,message:i.message}),s.dirty());else if(i.kind==="uuid")ui.test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"uuid",code:x.invalid_string,message:i.message}),s.dirty());else if(i.kind==="nanoid")mi.test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"nanoid",code:x.invalid_string,message:i.message}),s.dirty());else if(i.kind==="cuid")li.test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"cuid",code:x.invalid_string,message:i.message}),s.dirty());else if(i.kind==="cuid2")ci.test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"cuid2",code:x.invalid_string,message:i.message}),s.dirty());else if(i.kind==="ulid")di.test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"ulid",code:x.invalid_string,message:i.message}),s.dirty());else if(i.kind==="url")try{new URL(e.data)}catch{n=this._getOrReturnCtx(e,n),w(n,{validation:"url",code:x.invalid_string,message:i.message}),s.dirty()}else i.kind==="regex"?(i.regex.lastIndex=0,i.regex.test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"regex",code:x.invalid_string,message:i.message}),s.dirty())):i.kind==="trim"?e.data=e.data.trim():i.kind==="includes"?e.data.includes(i.value,i.position)||(n=this._getOrReturnCtx(e,n),w(n,{code:x.invalid_string,validation:{includes:i.value,position:i.position},message:i.message}),s.dirty()):i.kind==="toLowerCase"?e.data=e.data.toLowerCase():i.kind==="toUpperCase"?e.data=e.data.toUpperCase():i.kind==="startsWith"?e.data.startsWith(i.value)||(n=this._getOrReturnCtx(e,n),w(n,{code:x.invalid_string,validation:{startsWith:i.value},message:i.message}),s.dirty()):i.kind==="endsWith"?e.data.endsWith(i.value)||(n=this._getOrReturnCtx(e,n),w(n,{code:x.invalid_string,validation:{endsWith:i.value},message:i.message}),s.dirty()):i.kind==="datetime"?Si(i).test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{code:x.invalid_string,validation:"datetime",message:i.message}),s.dirty()):i.kind==="date"?_i.test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{code:x.invalid_string,validation:"date",message:i.message}),s.dirty()):i.kind==="time"?Ti(i).test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{code:x.invalid_string,validation:"time",message:i.message}),s.dirty()):i.kind==="duration"?fi.test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"duration",code:x.invalid_string,message:i.message}),s.dirty()):i.kind==="ip"?$i(e.data,i.version)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"ip",code:x.invalid_string,message:i.message}),s.dirty()):i.kind==="jwt"?Ci(e.data,i.alg)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"jwt",code:x.invalid_string,message:i.message}),s.dirty()):i.kind==="cidr"?Ei(e.data,i.version)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"cidr",code:x.invalid_string,message:i.message}),s.dirty()):i.kind==="base64"?ki.test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"base64",code:x.invalid_string,message:i.message}),s.dirty()):i.kind==="base64url"?wi.test(e.data)||(n=this._getOrReturnCtx(e,n),w(n,{validation:"base64url",code:x.invalid_string,message:i.message}),s.dirty()):J.assertNever(i);return{status:s.value,value:e.data}}_regex(e,t,s){return this.refinement(n=>e.test(n),{validation:t,code:x.invalid_string,...$.errToObj(s)})}_addCheck(e){return new Xe({...this._def,checks:[...this._def.checks,e]})}email(e){return this._addCheck({kind:"email",...$.errToObj(e)})}url(e){return this._addCheck({kind:"url",...$.errToObj(e)})}emoji(e){return this._addCheck({kind:"emoji",...$.errToObj(e)})}uuid(e){return this._addCheck({kind:"uuid",...$.errToObj(e)})}nanoid(e){return this._addCheck({kind:"nanoid",...$.errToObj(e)})}cuid(e){return this._addCheck({kind:"cuid",...$.errToObj(e)})}cuid2(e){return this._addCheck({kind:"cuid2",...$.errToObj(e)})}ulid(e){return this._addCheck({kind:"ulid",...$.errToObj(e)})}base64(e){return this._addCheck({kind:"base64",...$.errToObj(e)})}base64url(e){return this._addCheck({kind:"base64url",...$.errToObj(e)})}jwt(e){return this._addCheck({kind:"jwt",...$.errToObj(e)})}ip(e){return this._addCheck({kind:"ip",...$.errToObj(e)})}cidr(e){return this._addCheck({kind:"cidr",...$.errToObj(e)})}datetime(e){return typeof e=="string"?this._addCheck({kind:"datetime",precision:null,offset:!1,local:!1,message:e}):this._addCheck({kind:"datetime",precision:typeof(e==null?void 0:e.precision)>"u"?null:e==null?void 0:e.precision,offset:(e==null?void 0:e.offset)??!1,local:(e==null?void 0:e.local)??!1,...$.errToObj(e==null?void 0:e.message)})}date(e){return this._addCheck({kind:"date",message:e})}time(e){return typeof e=="string"?this._addCheck({kind:"time",precision:null,message:e}):this._addCheck({kind:"time",precision:typeof(e==null?void 0:e.precision)>"u"?null:e==null?void 0:e.precision,...$.errToObj(e==null?void 0:e.message)})}duration(e){return this._addCheck({kind:"duration",...$.errToObj(e)})}regex(e,t){return this._addCheck({kind:"regex",regex:e,...$.errToObj(t)})}includes(e,t){return this._addCheck({kind:"includes",value:e,position:t==null?void 0:t.position,...$.errToObj(t==null?void 0:t.message)})}startsWith(e,t){return this._addCheck({kind:"startsWith",value:e,...$.errToObj(t)})}endsWith(e,t){return this._addCheck({kind:"endsWith",value:e,...$.errToObj(t)})}min(e,t){return this._addCheck({kind:"min",value:e,...$.errToObj(t)})}max(e,t){return this._addCheck({kind:"max",value:e,...$.errToObj(t)})}length(e,t){return this._addCheck({kind:"length",value:e,...$.errToObj(t)})}nonempty(e){return this.min(1,$.errToObj(e))}trim(){return new Xe({...this._def,checks:[...this._def.checks,{kind:"trim"}]})}toLowerCase(){return new Xe({...this._def,checks:[...this._def.checks,{kind:"toLowerCase"}]})}toUpperCase(){return new Xe({...this._def,checks:[...this._def.checks,{kind:"toUpperCase"}]})}get isDatetime(){return!!this._def.checks.find(e=>e.kind==="datetime")}get isDate(){return!!this._def.checks.find(e=>e.kind==="date")}get isTime(){return!!this._def.checks.find(e=>e.kind==="time")}get isDuration(){return!!this._def.checks.find(e=>e.kind==="duration")}get isEmail(){return!!this._def.checks.find(e=>e.kind==="email")}get isURL(){return!!this._def.checks.find(e=>e.kind==="url")}get isEmoji(){return!!this._def.checks.find(e=>e.kind==="emoji")}get isUUID(){return!!this._def.checks.find(e=>e.kind==="uuid")}get isNANOID(){return!!this._def.checks.find(e=>e.kind==="nanoid")}get isCUID(){return!!this._def.checks.find(e=>e.kind==="cuid")}get isCUID2(){return!!this._def.checks.find(e=>e.kind==="cuid2")}get isULID(){return!!this._def.checks.find(e=>e.kind==="ulid")}get isIP(){return!!this._def.checks.find(e=>e.kind==="ip")}get isCIDR(){return!!this._def.checks.find(e=>e.kind==="cidr")}get isBase64(){return!!this._def.checks.find(e=>e.kind==="base64")}get isBase64url(){return!!this._def.checks.find(e=>e.kind==="base64url")}get minLength(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxLength(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}}Xe.create=a=>new Xe({checks:[],typeName:F.ZodString,coerce:(a==null?void 0:a.coerce)??!1,...V(a)});function Ai(a,e){const t=(a.toString().split(".")[1]||"").length,s=(e.toString().split(".")[1]||"").length,n=t>s?t:s,i=Number.parseInt(a.toFixed(n).replace(".","")),l=Number.parseInt(e.toFixed(n).replace(".",""));return i%l/10**n}class Et extends X{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte,this.step=this.multipleOf}_parse(e){if(this._def.coerce&&(e.data=Number(e.data)),this._getType(e)!==T.number){const i=this._getOrReturnCtx(e);return w(i,{code:x.invalid_type,expected:T.number,received:i.parsedType}),j}let s;const n=new Ce;for(const i of this._def.checks)i.kind==="int"?J.isInteger(e.data)||(s=this._getOrReturnCtx(e,s),w(s,{code:x.invalid_type,expected:"integer",received:"float",message:i.message}),n.dirty()):i.kind==="min"?(i.inclusive?e.data<i.value:e.data<=i.value)&&(s=this._getOrReturnCtx(e,s),w(s,{code:x.too_small,minimum:i.value,type:"number",inclusive:i.inclusive,exact:!1,message:i.message}),n.dirty()):i.kind==="max"?(i.inclusive?e.data>i.value:e.data>=i.value)&&(s=this._getOrReturnCtx(e,s),w(s,{code:x.too_big,maximum:i.value,type:"number",inclusive:i.inclusive,exact:!1,message:i.message}),n.dirty()):i.kind==="multipleOf"?Ai(e.data,i.value)!==0&&(s=this._getOrReturnCtx(e,s),w(s,{code:x.not_multiple_of,multipleOf:i.value,message:i.message}),n.dirty()):i.kind==="finite"?Number.isFinite(e.data)||(s=this._getOrReturnCtx(e,s),w(s,{code:x.not_finite,message:i.message}),n.dirty()):J.assertNever(i);return{status:n.value,value:e.data}}gte(e,t){return this.setLimit("min",e,!0,$.toString(t))}gt(e,t){return this.setLimit("min",e,!1,$.toString(t))}lte(e,t){return this.setLimit("max",e,!0,$.toString(t))}lt(e,t){return this.setLimit("max",e,!1,$.toString(t))}setLimit(e,t,s,n){return new Et({...this._def,checks:[...this._def.checks,{kind:e,value:t,inclusive:s,message:$.toString(n)}]})}_addCheck(e){return new Et({...this._def,checks:[...this._def.checks,e]})}int(e){return this._addCheck({kind:"int",message:$.toString(e)})}positive(e){return this._addCheck({kind:"min",value:0,inclusive:!1,message:$.toString(e)})}negative(e){return this._addCheck({kind:"max",value:0,inclusive:!1,message:$.toString(e)})}nonpositive(e){return this._addCheck({kind:"max",value:0,inclusive:!0,message:$.toString(e)})}nonnegative(e){return this._addCheck({kind:"min",value:0,inclusive:!0,message:$.toString(e)})}multipleOf(e,t){return this._addCheck({kind:"multipleOf",value:e,message:$.toString(t)})}finite(e){return this._addCheck({kind:"finite",message:$.toString(e)})}safe(e){return this._addCheck({kind:"min",inclusive:!0,value:Number.MIN_SAFE_INTEGER,message:$.toString(e)})._addCheck({kind:"max",inclusive:!0,value:Number.MAX_SAFE_INTEGER,message:$.toString(e)})}get minValue(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxValue(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}get isInt(){return!!this._def.checks.find(e=>e.kind==="int"||e.kind==="multipleOf"&&J.isInteger(e.value))}get isFinite(){let e=null,t=null;for(const s of this._def.checks){if(s.kind==="finite"||s.kind==="int"||s.kind==="multipleOf")return!0;s.kind==="min"?(t===null||s.value>t)&&(t=s.value):s.kind==="max"&&(e===null||s.value<e)&&(e=s.value)}return Number.isFinite(t)&&Number.isFinite(e)}}Et.create=a=>new Et({checks:[],typeName:F.ZodNumber,coerce:(a==null?void 0:a.coerce)||!1,...V(a)});class Dt extends X{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte}_parse(e){if(this._def.coerce)try{e.data=BigInt(e.data)}catch{return this._getInvalidInput(e)}if(this._getType(e)!==T.bigint)return this._getInvalidInput(e);let s;const n=new Ce;for(const i of this._def.checks)i.kind==="min"?(i.inclusive?e.data<i.value:e.data<=i.value)&&(s=this._getOrReturnCtx(e,s),w(s,{code:x.too_small,type:"bigint",minimum:i.value,inclusive:i.inclusive,message:i.message}),n.dirty()):i.kind==="max"?(i.inclusive?e.data>i.value:e.data>=i.value)&&(s=this._getOrReturnCtx(e,s),w(s,{code:x.too_big,type:"bigint",maximum:i.value,inclusive:i.inclusive,message:i.message}),n.dirty()):i.kind==="multipleOf"?e.data%i.value!==BigInt(0)&&(s=this._getOrReturnCtx(e,s),w(s,{code:x.not_multiple_of,multipleOf:i.value,message:i.message}),n.dirty()):J.assertNever(i);return{status:n.value,value:e.data}}_getInvalidInput(e){const t=this._getOrReturnCtx(e);return w(t,{code:x.invalid_type,expected:T.bigint,received:t.parsedType}),j}gte(e,t){return this.setLimit("min",e,!0,$.toString(t))}gt(e,t){return this.setLimit("min",e,!1,$.toString(t))}lte(e,t){return this.setLimit("max",e,!0,$.toString(t))}lt(e,t){return this.setLimit("max",e,!1,$.toString(t))}setLimit(e,t,s,n){return new Dt({...this._def,checks:[...this._def.checks,{kind:e,value:t,inclusive:s,message:$.toString(n)}]})}_addCheck(e){return new Dt({...this._def,checks:[...this._def.checks,e]})}positive(e){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!1,message:$.toString(e)})}negative(e){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!1,message:$.toString(e)})}nonpositive(e){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!0,message:$.toString(e)})}nonnegative(e){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!0,message:$.toString(e)})}multipleOf(e,t){return this._addCheck({kind:"multipleOf",value:e,message:$.toString(t)})}get minValue(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxValue(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}}Dt.create=a=>new Dt({checks:[],typeName:F.ZodBigInt,coerce:(a==null?void 0:a.coerce)??!1,...V(a)});class Xa extends X{_parse(e){if(this._def.coerce&&(e.data=!!e.data),this._getType(e)!==T.boolean){const s=this._getOrReturnCtx(e);return w(s,{code:x.invalid_type,expected:T.boolean,received:s.parsedType}),j}return Ae(e.data)}}Xa.create=a=>new Xa({typeName:F.ZodBoolean,coerce:(a==null?void 0:a.coerce)||!1,...V(a)});class da extends X{_parse(e){if(this._def.coerce&&(e.data=new Date(e.data)),this._getType(e)!==T.date){const i=this._getOrReturnCtx(e);return w(i,{code:x.invalid_type,expected:T.date,received:i.parsedType}),j}if(Number.isNaN(e.data.getTime())){const i=this._getOrReturnCtx(e);return w(i,{code:x.invalid_date}),j}const s=new Ce;let n;for(const i of this._def.checks)i.kind==="min"?e.data.getTime()<i.value&&(n=this._getOrReturnCtx(e,n),w(n,{code:x.too_small,message:i.message,inclusive:!0,exact:!1,minimum:i.value,type:"date"}),s.dirty()):i.kind==="max"?e.data.getTime()>i.value&&(n=this._getOrReturnCtx(e,n),w(n,{code:x.too_big,message:i.message,inclusive:!0,exact:!1,maximum:i.value,type:"date"}),s.dirty()):J.assertNever(i);return{status:s.value,value:new Date(e.data.getTime())}}_addCheck(e){return new da({...this._def,checks:[...this._def.checks,e]})}min(e,t){return this._addCheck({kind:"min",value:e.getTime(),message:$.toString(t)})}max(e,t){return this._addCheck({kind:"max",value:e.getTime(),message:$.toString(t)})}get minDate(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e!=null?new Date(e):null}get maxDate(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e!=null?new Date(e):null}}da.create=a=>new da({checks:[],coerce:(a==null?void 0:a.coerce)||!1,typeName:F.ZodDate,...V(a)});class Ks extends X{_parse(e){if(this._getType(e)!==T.symbol){const s=this._getOrReturnCtx(e);return w(s,{code:x.invalid_type,expected:T.symbol,received:s.parsedType}),j}return Ae(e.data)}}Ks.create=a=>new Ks({typeName:F.ZodSymbol,...V(a)});class Xs extends X{_parse(e){if(this._getType(e)!==T.undefined){const s=this._getOrReturnCtx(e);return w(s,{code:x.invalid_type,expected:T.undefined,received:s.parsedType}),j}return Ae(e.data)}}Xs.create=a=>new Xs({typeName:F.ZodUndefined,...V(a)});class Ys extends X{_parse(e){if(this._getType(e)!==T.null){const s=this._getOrReturnCtx(e);return w(s,{code:x.invalid_type,expected:T.null,received:s.parsedType}),j}return Ae(e.data)}}Ys.create=a=>new Ys({typeName:F.ZodNull,...V(a)});class Js extends X{constructor(){super(...arguments),this._any=!0}_parse(e){return Ae(e.data)}}Js.create=a=>new Js({typeName:F.ZodAny,...V(a)});class Qs extends X{constructor(){super(...arguments),this._unknown=!0}_parse(e){return Ae(e.data)}}Qs.create=a=>new Qs({typeName:F.ZodUnknown,...V(a)});class et extends X{_parse(e){const t=this._getOrReturnCtx(e);return w(t,{code:x.invalid_type,expected:T.never,received:t.parsedType}),j}}et.create=a=>new et({typeName:F.ZodNever,...V(a)});class en extends X{_parse(e){if(this._getType(e)!==T.undefined){const s=this._getOrReturnCtx(e);return w(s,{code:x.invalid_type,expected:T.void,received:s.parsedType}),j}return Ae(e.data)}}en.create=a=>new en({typeName:F.ZodVoid,...V(a)});class Ne extends X{_parse(e){const{ctx:t,status:s}=this._processInputParams(e),n=this._def;if(t.parsedType!==T.array)return w(t,{code:x.invalid_type,expected:T.array,received:t.parsedType}),j;if(n.exactLength!==null){const l=t.data.length>n.exactLength.value,d=t.data.length<n.exactLength.value;(l||d)&&(w(t,{code:l?x.too_big:x.too_small,minimum:d?n.exactLength.value:void 0,maximum:l?n.exactLength.value:void 0,type:"array",inclusive:!0,exact:!0,message:n.exactLength.message}),s.dirty())}if(n.minLength!==null&&t.data.length<n.minLength.value&&(w(t,{code:x.too_small,minimum:n.minLength.value,type:"array",inclusive:!0,exact:!1,message:n.minLength.message}),s.dirty()),n.maxLength!==null&&t.data.length>n.maxLength.value&&(w(t,{code:x.too_big,maximum:n.maxLength.value,type:"array",inclusive:!0,exact:!1,message:n.maxLength.message}),s.dirty()),t.common.async)return Promise.all([...t.data].map((l,d)=>n.type._parseAsync(new Qe(t,l,t.path,d)))).then(l=>Ce.mergeArray(s,l));const i=[...t.data].map((l,d)=>n.type._parseSync(new Qe(t,l,t.path,d)));return Ce.mergeArray(s,i)}get element(){return this._def.type}min(e,t){return new Ne({...this._def,minLength:{value:e,message:$.toString(t)}})}max(e,t){return new Ne({...this._def,maxLength:{value:e,message:$.toString(t)}})}length(e,t){return new Ne({...this._def,exactLength:{value:e,message:$.toString(t)}})}nonempty(e){return this.min(1,e)}}Ne.create=(a,e)=>new Ne({type:a,minLength:null,maxLength:null,exactLength:null,typeName:F.ZodArray,...V(e)});function $t(a){if(a instanceof pe){const e={};for(const t in a.shape){const s=a.shape[t];e[t]=Ye.create($t(s))}return new pe({...a._def,shape:()=>e})}else return a instanceof Ne?new Ne({...a._def,type:$t(a.element)}):a instanceof Ye?Ye.create($t(a.unwrap())):a instanceof Mt?Mt.create($t(a.unwrap())):a instanceof dt?dt.create(a.items.map(e=>$t(e))):a}class pe extends X{constructor(){super(...arguments),this._cached=null,this.nonstrict=this.passthrough,this.augment=this.extend}_getCached(){if(this._cached!==null)return this._cached;const e=this._def.shape(),t=J.objectKeys(e);return this._cached={shape:e,keys:t},this._cached}_parse(e){if(this._getType(e)!==T.object){const u=this._getOrReturnCtx(e);return w(u,{code:x.invalid_type,expected:T.object,received:u.parsedType}),j}const{status:s,ctx:n}=this._processInputParams(e),{shape:i,keys:l}=this._getCached(),d=[];if(!(this._def.catchall instanceof et&&this._def.unknownKeys==="strip"))for(const u in n.data)l.includes(u)||d.push(u);const m=[];for(const u of l){const v=i[u],y=n.data[u];m.push({key:{status:"valid",value:u},value:v._parse(new Qe(n,y,n.path,u)),alwaysSet:u in n.data})}if(this._def.catchall instanceof et){const u=this._def.unknownKeys;if(u==="passthrough")for(const v of d)m.push({key:{status:"valid",value:v},value:{status:"valid",value:n.data[v]}});else if(u==="strict")d.length>0&&(w(n,{code:x.unrecognized_keys,keys:d}),s.dirty());else if(u!=="strip")throw new Error("Internal ZodObject error: invalid unknownKeys value.")}else{const u=this._def.catchall;for(const v of d){const y=n.data[v];m.push({key:{status:"valid",value:v},value:u._parse(new Qe(n,y,n.path,v)),alwaysSet:v in n.data})}}return n.common.async?Promise.resolve().then(async()=>{const u=[];for(const v of m){const y=await v.key,g=await v.value;u.push({key:y,value:g,alwaysSet:v.alwaysSet})}return u}).then(u=>Ce.mergeObjectSync(s,u)):Ce.mergeObjectSync(s,m)}get shape(){return this._def.shape()}strict(e){return $.errToObj,new pe({...this._def,unknownKeys:"strict",...e!==void 0?{errorMap:(t,s)=>{var i,l;const n=((l=(i=this._def).errorMap)==null?void 0:l.call(i,t,s).message)??s.defaultError;return t.code==="unrecognized_keys"?{message:$.errToObj(e).message??n}:{message:n}}}:{}})}strip(){return new pe({...this._def,unknownKeys:"strip"})}passthrough(){return new pe({...this._def,unknownKeys:"passthrough"})}extend(e){return new pe({...this._def,shape:()=>({...this._def.shape(),...e})})}merge(e){return new pe({unknownKeys:e._def.unknownKeys,catchall:e._def.catchall,shape:()=>({...this._def.shape(),...e._def.shape()}),typeName:F.ZodObject})}setKey(e,t){return this.augment({[e]:t})}catchall(e){return new pe({...this._def,catchall:e})}pick(e){const t={};for(const s of J.objectKeys(e))e[s]&&this.shape[s]&&(t[s]=this.shape[s]);return new pe({...this._def,shape:()=>t})}omit(e){const t={};for(const s of J.objectKeys(this.shape))e[s]||(t[s]=this.shape[s]);return new pe({...this._def,shape:()=>t})}deepPartial(){return $t(this)}partial(e){const t={};for(const s of J.objectKeys(this.shape)){const n=this.shape[s];e&&!e[s]?t[s]=n:t[s]=n.optional()}return new pe({...this._def,shape:()=>t})}required(e){const t={};for(const s of J.objectKeys(this.shape))if(e&&!e[s])t[s]=this.shape[s];else{let i=this.shape[s];for(;i instanceof Ye;)i=i._def.innerType;t[s]=i}return new pe({...this._def,shape:()=>t})}keyof(){return hn(J.objectKeys(this.shape))}}pe.create=(a,e)=>new pe({shape:()=>a,unknownKeys:"strip",catchall:et.create(),typeName:F.ZodObject,...V(e)});pe.strictCreate=(a,e)=>new pe({shape:()=>a,unknownKeys:"strict",catchall:et.create(),typeName:F.ZodObject,...V(e)});pe.lazycreate=(a,e)=>new pe({shape:a,unknownKeys:"strip",catchall:et.create(),typeName:F.ZodObject,...V(e)});class ua extends X{_parse(e){const{ctx:t}=this._processInputParams(e),s=this._def.options;function n(i){for(const d of i)if(d.result.status==="valid")return d.result;for(const d of i)if(d.result.status==="dirty")return t.common.issues.push(...d.ctx.common.issues),d.result;const l=i.map(d=>new Ue(d.ctx.common.issues));return w(t,{code:x.invalid_union,unionErrors:l}),j}if(t.common.async)return Promise.all(s.map(async i=>{const l={...t,common:{...t.common,issues:[]},parent:null};return{result:await i._parseAsync({data:t.data,path:t.path,parent:l}),ctx:l}})).then(n);{let i;const l=[];for(const m of s){const u={...t,common:{...t.common,issues:[]},parent:null},v=m._parseSync({data:t.data,path:t.path,parent:u});if(v.status==="valid")return v;v.status==="dirty"&&!i&&(i={result:v,ctx:u}),u.common.issues.length&&l.push(u.common.issues)}if(i)return t.common.issues.push(...i.ctx.common.issues),i.result;const d=l.map(m=>new Ue(m));return w(t,{code:x.invalid_union,unionErrors:d}),j}}get options(){return this._def.options}}ua.create=(a,e)=>new ua({options:a,typeName:F.ZodUnion,...V(e)});function Ya(a,e){const t=Ke(a),s=Ke(e);if(a===e)return{valid:!0,data:a};if(t===T.object&&s===T.object){const n=J.objectKeys(e),i=J.objectKeys(a).filter(d=>n.indexOf(d)!==-1),l={...a,...e};for(const d of i){const m=Ya(a[d],e[d]);if(!m.valid)return{valid:!1};l[d]=m.data}return{valid:!0,data:l}}else if(t===T.array&&s===T.array){if(a.length!==e.length)return{valid:!1};const n=[];for(let i=0;i<a.length;i++){const l=a[i],d=e[i],m=Ya(l,d);if(!m.valid)return{valid:!1};n.push(m.data)}return{valid:!0,data:n}}else return t===T.date&&s===T.date&&+a==+e?{valid:!0,data:a}:{valid:!1}}class ma extends X{_parse(e){const{status:t,ctx:s}=this._processInputParams(e),n=(i,l)=>{if(Hs(i)||Hs(l))return j;const d=Ya(i.value,l.value);return d.valid?((Ws(i)||Ws(l))&&t.dirty(),{status:t.value,value:d.data}):(w(s,{code:x.invalid_intersection_types}),j)};return s.common.async?Promise.all([this._def.left._parseAsync({data:s.data,path:s.path,parent:s}),this._def.right._parseAsync({data:s.data,path:s.path,parent:s})]).then(([i,l])=>n(i,l)):n(this._def.left._parseSync({data:s.data,path:s.path,parent:s}),this._def.right._parseSync({data:s.data,path:s.path,parent:s}))}}ma.create=(a,e,t)=>new ma({left:a,right:e,typeName:F.ZodIntersection,...V(t)});class dt extends X{_parse(e){const{status:t,ctx:s}=this._processInputParams(e);if(s.parsedType!==T.array)return w(s,{code:x.invalid_type,expected:T.array,received:s.parsedType}),j;if(s.data.length<this._def.items.length)return w(s,{code:x.too_small,minimum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),j;!this._def.rest&&s.data.length>this._def.items.length&&(w(s,{code:x.too_big,maximum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),t.dirty());const i=[...s.data].map((l,d)=>{const m=this._def.items[d]||this._def.rest;return m?m._parse(new Qe(s,l,s.path,d)):null}).filter(l=>!!l);return s.common.async?Promise.all(i).then(l=>Ce.mergeArray(t,l)):Ce.mergeArray(t,i)}get items(){return this._def.items}rest(e){return new dt({...this._def,rest:e})}}dt.create=(a,e)=>{if(!Array.isArray(a))throw new Error("You must pass an array of schemas to z.tuple([ ... ])");return new dt({items:a,typeName:F.ZodTuple,rest:null,...V(e)})};class tn extends X{get keySchema(){return this._def.keyType}get valueSchema(){return this._def.valueType}_parse(e){const{status:t,ctx:s}=this._processInputParams(e);if(s.parsedType!==T.map)return w(s,{code:x.invalid_type,expected:T.map,received:s.parsedType}),j;const n=this._def.keyType,i=this._def.valueType,l=[...s.data.entries()].map(([d,m],u)=>({key:n._parse(new Qe(s,d,s.path,[u,"key"])),value:i._parse(new Qe(s,m,s.path,[u,"value"]))}));if(s.common.async){const d=new Map;return Promise.resolve().then(async()=>{for(const m of l){const u=await m.key,v=await m.value;if(u.status==="aborted"||v.status==="aborted")return j;(u.status==="dirty"||v.status==="dirty")&&t.dirty(),d.set(u.value,v.value)}return{status:t.value,value:d}})}else{const d=new Map;for(const m of l){const u=m.key,v=m.value;if(u.status==="aborted"||v.status==="aborted")return j;(u.status==="dirty"||v.status==="dirty")&&t.dirty(),d.set(u.value,v.value)}return{status:t.value,value:d}}}}tn.create=(a,e,t)=>new tn({valueType:e,keyType:a,typeName:F.ZodMap,...V(t)});class Vt extends X{_parse(e){const{status:t,ctx:s}=this._processInputParams(e);if(s.parsedType!==T.set)return w(s,{code:x.invalid_type,expected:T.set,received:s.parsedType}),j;const n=this._def;n.minSize!==null&&s.data.size<n.minSize.value&&(w(s,{code:x.too_small,minimum:n.minSize.value,type:"set",inclusive:!0,exact:!1,message:n.minSize.message}),t.dirty()),n.maxSize!==null&&s.data.size>n.maxSize.value&&(w(s,{code:x.too_big,maximum:n.maxSize.value,type:"set",inclusive:!0,exact:!1,message:n.maxSize.message}),t.dirty());const i=this._def.valueType;function l(m){const u=new Set;for(const v of m){if(v.status==="aborted")return j;v.status==="dirty"&&t.dirty(),u.add(v.value)}return{status:t.value,value:u}}const d=[...s.data.values()].map((m,u)=>i._parse(new Qe(s,m,s.path,u)));return s.common.async?Promise.all(d).then(m=>l(m)):l(d)}min(e,t){return new Vt({...this._def,minSize:{value:e,message:$.toString(t)}})}max(e,t){return new Vt({...this._def,maxSize:{value:e,message:$.toString(t)}})}size(e,t){return this.min(e,t).max(e,t)}nonempty(e){return this.min(1,e)}}Vt.create=(a,e)=>new Vt({valueType:a,minSize:null,maxSize:null,typeName:F.ZodSet,...V(e)});class an extends X{get schema(){return this._def.getter()}_parse(e){const{ctx:t}=this._processInputParams(e);return this._def.getter()._parse({data:t.data,path:t.path,parent:t})}}an.create=(a,e)=>new an({getter:a,typeName:F.ZodLazy,...V(e)});class Ja extends X{_parse(e){if(e.data!==this._def.value){const t=this._getOrReturnCtx(e);return w(t,{received:t.data,code:x.invalid_literal,expected:this._def.value}),j}return{status:"valid",value:e.data}}get value(){return this._def.value}}Ja.create=(a,e)=>new Ja({value:a,typeName:F.ZodLiteral,...V(e)});function hn(a,e){return new At({values:a,typeName:F.ZodEnum,...V(e)})}class At extends X{_parse(e){if(typeof e.data!="string"){const t=this._getOrReturnCtx(e),s=this._def.values;return w(t,{expected:J.joinValues(s),received:t.parsedType,code:x.invalid_type}),j}if(this._cache||(this._cache=new Set(this._def.values)),!this._cache.has(e.data)){const t=this._getOrReturnCtx(e),s=this._def.values;return w(t,{received:t.data,code:x.invalid_enum_value,options:s}),j}return Ae(e.data)}get options(){return this._def.values}get enum(){const e={};for(const t of this._def.values)e[t]=t;return e}get Values(){const e={};for(const t of this._def.values)e[t]=t;return e}get Enum(){const e={};for(const t of this._def.values)e[t]=t;return e}extract(e,t=this._def){return At.create(e,{...this._def,...t})}exclude(e,t=this._def){return At.create(this.options.filter(s=>!e.includes(s)),{...this._def,...t})}}At.create=hn;class sn extends X{_parse(e){const t=J.getValidEnumValues(this._def.values),s=this._getOrReturnCtx(e);if(s.parsedType!==T.string&&s.parsedType!==T.number){const n=J.objectValues(t);return w(s,{expected:J.joinValues(n),received:s.parsedType,code:x.invalid_type}),j}if(this._cache||(this._cache=new Set(J.getValidEnumValues(this._def.values))),!this._cache.has(e.data)){const n=J.objectValues(t);return w(s,{received:s.data,code:x.invalid_enum_value,options:n}),j}return Ae(e.data)}get enum(){return this._def.values}}sn.create=(a,e)=>new sn({values:a,typeName:F.ZodNativeEnum,...V(e)});class pa extends X{unwrap(){return this._def.type}_parse(e){const{ctx:t}=this._processInputParams(e);if(t.parsedType!==T.promise&&t.common.async===!1)return w(t,{code:x.invalid_type,expected:T.promise,received:t.parsedType}),j;const s=t.parsedType===T.promise?t.data:Promise.resolve(t.data);return Ae(s.then(n=>this._def.type.parseAsync(n,{path:t.path,errorMap:t.common.contextualErrorMap})))}}pa.create=(a,e)=>new pa({type:a,typeName:F.ZodPromise,...V(e)});class Lt extends X{innerType(){return this._def.schema}sourceType(){return this._def.schema._def.typeName===F.ZodEffects?this._def.schema.sourceType():this._def.schema}_parse(e){const{status:t,ctx:s}=this._processInputParams(e),n=this._def.effect||null,i={addIssue:l=>{w(s,l),l.fatal?t.abort():t.dirty()},get path(){return s.path}};if(i.addIssue=i.addIssue.bind(i),n.type==="preprocess"){const l=n.transform(s.data,i);if(s.common.async)return Promise.resolve(l).then(async d=>{if(t.value==="aborted")return j;const m=await this._def.schema._parseAsync({data:d,path:s.path,parent:s});return m.status==="aborted"?j:m.status==="dirty"||t.value==="dirty"?Nt(m.value):m});{if(t.value==="aborted")return j;const d=this._def.schema._parseSync({data:l,path:s.path,parent:s});return d.status==="aborted"?j:d.status==="dirty"||t.value==="dirty"?Nt(d.value):d}}if(n.type==="refinement"){const l=d=>{const m=n.refinement(d,i);if(s.common.async)return Promise.resolve(m);if(m instanceof Promise)throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");return d};if(s.common.async===!1){const d=this._def.schema._parseSync({data:s.data,path:s.path,parent:s});return d.status==="aborted"?j:(d.status==="dirty"&&t.dirty(),l(d.value),{status:t.value,value:d.value})}else return this._def.schema._parseAsync({data:s.data,path:s.path,parent:s}).then(d=>d.status==="aborted"?j:(d.status==="dirty"&&t.dirty(),l(d.value).then(()=>({status:t.value,value:d.value}))))}if(n.type==="transform")if(s.common.async===!1){const l=this._def.schema._parseSync({data:s.data,path:s.path,parent:s});if(!Ct(l))return j;const d=n.transform(l.value,i);if(d instanceof Promise)throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");return{status:t.value,value:d}}else return this._def.schema._parseAsync({data:s.data,path:s.path,parent:s}).then(l=>Ct(l)?Promise.resolve(n.transform(l.value,i)).then(d=>({status:t.value,value:d})):j);J.assertNever(n)}}Lt.create=(a,e,t)=>new Lt({schema:a,typeName:F.ZodEffects,effect:e,...V(t)});Lt.createWithPreprocess=(a,e,t)=>new Lt({schema:e,effect:{type:"preprocess",transform:a},typeName:F.ZodEffects,...V(t)});class Ye extends X{_parse(e){return this._getType(e)===T.undefined?Ae(void 0):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}}Ye.create=(a,e)=>new Ye({innerType:a,typeName:F.ZodOptional,...V(e)});class Mt extends X{_parse(e){return this._getType(e)===T.null?Ae(null):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}}Mt.create=(a,e)=>new Mt({innerType:a,typeName:F.ZodNullable,...V(e)});class Qa extends X{_parse(e){const{ctx:t}=this._processInputParams(e);let s=t.data;return t.parsedType===T.undefined&&(s=this._def.defaultValue()),this._def.innerType._parse({data:s,path:t.path,parent:t})}removeDefault(){return this._def.innerType}}Qa.create=(a,e)=>new Qa({innerType:a,typeName:F.ZodDefault,defaultValue:typeof e.default=="function"?e.default:()=>e.default,...V(e)});class es extends X{_parse(e){const{ctx:t}=this._processInputParams(e),s={...t,common:{...t.common,issues:[]}},n=this._def.innerType._parse({data:s.data,path:s.path,parent:{...s}});return ca(n)?n.then(i=>({status:"valid",value:i.status==="valid"?i.value:this._def.catchValue({get error(){return new Ue(s.common.issues)},input:s.data})})):{status:"valid",value:n.status==="valid"?n.value:this._def.catchValue({get error(){return new Ue(s.common.issues)},input:s.data})}}removeCatch(){return this._def.innerType}}es.create=(a,e)=>new es({innerType:a,typeName:F.ZodCatch,catchValue:typeof e.catch=="function"?e.catch:()=>e.catch,...V(e)});class nn extends X{_parse(e){if(this._getType(e)!==T.nan){const s=this._getOrReturnCtx(e);return w(s,{code:x.invalid_type,expected:T.nan,received:s.parsedType}),j}return{status:"valid",value:e.data}}}nn.create=a=>new nn({typeName:F.ZodNaN,...V(a)});class Li extends X{_parse(e){const{ctx:t}=this._processInputParams(e),s=t.data;return this._def.type._parse({data:s,path:t.path,parent:t})}unwrap(){return this._def.type}}class is extends X{_parse(e){const{status:t,ctx:s}=this._processInputParams(e);if(s.common.async)return(async()=>{const i=await this._def.in._parseAsync({data:s.data,path:s.path,parent:s});return i.status==="aborted"?j:i.status==="dirty"?(t.dirty(),Nt(i.value)):this._def.out._parseAsync({data:i.value,path:s.path,parent:s})})();{const n=this._def.in._parseSync({data:s.data,path:s.path,parent:s});return n.status==="aborted"?j:n.status==="dirty"?(t.dirty(),{status:"dirty",value:n.value}):this._def.out._parseSync({data:n.value,path:s.path,parent:s})}}static create(e,t){return new is({in:e,out:t,typeName:F.ZodPipeline})}}class ts extends X{_parse(e){const t=this._def.innerType._parse(e),s=n=>(Ct(n)&&(n.value=Object.freeze(n.value)),n);return ca(t)?t.then(n=>s(n)):s(t)}unwrap(){return this._def.innerType}}ts.create=(a,e)=>new ts({innerType:a,typeName:F.ZodReadonly,...V(e)});var F;(function(a){a.ZodString="ZodString",a.ZodNumber="ZodNumber",a.ZodNaN="ZodNaN",a.ZodBigInt="ZodBigInt",a.ZodBoolean="ZodBoolean",a.ZodDate="ZodDate",a.ZodSymbol="ZodSymbol",a.ZodUndefined="ZodUndefined",a.ZodNull="ZodNull",a.ZodAny="ZodAny",a.ZodUnknown="ZodUnknown",a.ZodNever="ZodNever",a.ZodVoid="ZodVoid",a.ZodArray="ZodArray",a.ZodObject="ZodObject",a.ZodUnion="ZodUnion",a.ZodDiscriminatedUnion="ZodDiscriminatedUnion",a.ZodIntersection="ZodIntersection",a.ZodTuple="ZodTuple",a.ZodRecord="ZodRecord",a.ZodMap="ZodMap",a.ZodSet="ZodSet",a.ZodFunction="ZodFunction",a.ZodLazy="ZodLazy",a.ZodLiteral="ZodLiteral",a.ZodEnum="ZodEnum",a.ZodEffects="ZodEffects",a.ZodNativeEnum="ZodNativeEnum",a.ZodOptional="ZodOptional",a.ZodNullable="ZodNullable",a.ZodDefault="ZodDefault",a.ZodCatch="ZodCatch",a.ZodPromise="ZodPromise",a.ZodBranded="ZodBranded",a.ZodPipeline="ZodPipeline",a.ZodReadonly="ZodReadonly"})(F||(F={}));const C=Xe.create,W=Et.create,va=Xa.create;et.create;Ne.create;const he=pe.create;ua.create;ma.create;dt.create;const Mi=Ja.create,tt=At.create;pa.create;Ye.create;Mt.create;const rs=tt(["poem","song","clip"]),vn=tt(["manual","stub","ai_live"]),Pi=tt(["text","audio","video"]);he({mode:rs,provider:C(),configured:va(),label:C()});const gn=tt(["pending","processing","ready","failed"]),Ri=tt(["topup","charge","refund","admin_adjust"]),Oi=tt(["user","admin"]);he({id:C(),email:C().email(),displayName:C(),role:Oi,balanceKopeks:W().int().nonnegative(),balanceRub:W(),acceptedLegalAt:W().int(),createdAt:W().int()});const bn=tt(["per_word","fixed"]),qi=he({pricingMode:bn.default("per_word"),wordPrice:W().min(0).max(1e4),minWords:W().int().min(0).max(1e4),minOrderRub:W().min(0).max(1e5),maxOrderRub:W().min(0).max(1e6).default(0),coefPoem:W().min(0).max(1e5),coefSong:W().min(0).max(1e5),coefClip:W().min(0).max(1e5),updatedAt:W().int()});he({brandName:C(),operatorTelegramUrl:C(),paymentUrl:C(),paymentHint:C(),contactEmail:C(),legalEntity:C(),generationMode:vn.default("stub"),calculator:qi});he({id:C(),question:C(),answer:C(),sortOrder:W().int(),isPublished:va()});const yn=he({genre:C().trim().min(1).max(60).optional(),mood:C().trim().min(1).max(60).optional(),voice:C().trim().min(1).max(60).optional(),format:tt(["16:9","9:16"]).optional()});he({id:C(),userId:C(),userEmail:C().optional(),mode:rs,title:C(),prompt:C(),wordCount:W().int().nonnegative(),appliedCoef:W().nonnegative(),costKopeks:W().int().nonnegative(),costRub:W().nonnegative(),params:yn,status:gn,resultText:C().nullable(),resultUrl:C().nullable(),providerName:C().nullable().default(null),externalJobId:C().nullable().default(null),errorMessage:C().nullable().default(null),mediaType:Pi.nullable().default(null),mediaMime:C().nullable().default(null),progressPct:W().int().min(0).max(100).default(0),createdAt:W().int(),updatedAt:W().int()});he({id:C(),userId:C(),orderId:C().nullable(),type:Ri,amountKopeks:W().int(),amountRub:W(),balanceAfterKopeks:W().int(),balanceAfterRub:W(),comment:C(),createdBy:C(),createdAt:W().int()});he({id:C(),adminId:C(),adminEmail:C().optional(),action:C(),targetId:C().nullable(),payloadJson:C(),createdAt:W().int()});const Bi=he({email:C().trim().email("Введите корректный email").max(160),password:C().min(6,"Пароль должен быть не короче 6 символов").max(128),displayName:C().trim().min(2,"Имя должно быть не короче 2 символов").max(80),acceptLegal:Mi(!0,{errorMap:()=>({message:"Необходимо принять Пользовательское соглашение и Политику конфиденциальности"})})}),Ii=he({email:C().trim().email("Введите корректный email").max(160),password:C().min(1,"Введите пароль").max(128)});he({currentPassword:C().min(1,"Введите текущий пароль").max(128),newPassword:C().min(8,"Новый пароль должен быть не короче 8 символов").max(128)});const Ni=he({mode:rs,title:C().trim().min(1).max(120).optional(),prompt:C().trim().min(2,"Введите текст или описание идеи").max(4e3),params:yn.default({})}),ji=he({brandName:C().trim().min(1).max(80),paymentUrl:C().trim().min(1).max(500),paymentHint:C().trim().min(1).max(500),operatorTelegramUrl:C().trim().min(1).max(300),contactEmail:C().trim().email().max(160),legalEntity:C().trim().min(2).max(200),generationMode:vn.optional()}),Fi=he({pricingMode:bn.default("per_word"),wordPrice:W().min(0).max(1e4),minWords:W().int().min(0).max(1e4),minOrderRub:W().min(0).max(1e5),maxOrderRub:W().min(0).max(1e6).default(0),coefPoem:W().min(0).max(1e5),coefSong:W().min(0).max(1e5),coefClip:W().min(0).max(1e5)}),Ui=he({amountRub:W().refine(a=>a!==0&&Math.abs(a)<=1e6,{message:"Сумма должна быть не равна 0 и в пределах ±1 000 000 ₽"}),comment:C().trim().min(2,"Укажите комментарий").max(300)}),Di=he({status:gn,resultText:C().trim().max(1e4).nullable().optional(),resultUrl:C().trim().max(500).nullable().optional(),refundOnFail:va().optional().default(!1)}),Vi=he({question:C().trim().min(3).max(300),answer:C().trim().min(3).max(4e3),sortOrder:W().int().min(0).max(1e4).default(10),isPublished:va().default(!0)}),ga={bpm:118,key:"Am",cover:"/kwork-demos/zvukkadr-v2/img/cover1.jpg",accent:"#F5C518",scale:[220,246.94,261.63,293.66,329.63,349.23,392],bass:[110,87.31,98,82.41],pattern:"pop"},os={Поп:ga,Рэп:{bpm:94,key:"Cm",cover:"/kwork-demos/zvukkadr-v2/img/cover2.jpg",accent:"#9D7BFF",scale:[261.63,293.66,311.13,349.23,392,415.3,466.16],bass:[65.41,65.41,77.78,58.27],pattern:"rap"},Рок:{bpm:132,key:"Em",cover:"/kwork-demos/zvukkadr-v2/img/cover3.jpg",accent:"#29C7D9",scale:[329.63,369.99,392,440,493.88,523.25,587.33],bass:[82.41,98,110,73.42],pattern:"rock"},Шансон:{bpm:96,key:"Dm",cover:"/kwork-demos/zvukkadr-v2/img/cover1.jpg",accent:"#F59E0B",scale:[293.66,329.63,349.23,392,440,466.16,523.25],bass:[73.42,87.31,98,110],pattern:"chanson"},Синтвейв:{bpm:108,key:"Fm",cover:"/kwork-demos/zvukkadr-v2/img/cover2.jpg",accent:"#C084FC",scale:[349.23,392,415.3,466.16,523.25,554.37,622.25],bass:[87.31,69.3,77.78,65.41],pattern:"synthwave"}};function ct(a,e){const t=[];let s=a*9301+49297;for(let n=0;n<e;n++){s=(s*9301+49297)%233280;const i=s/233280,l=n/e,d=l<.1?.35+l*4:l<.28?.58+Math.sin(l*24)*.14:l<.54?.85+Math.sin(l*36)*.12:l<.68?.52+Math.cos(l*20)*.12:l<.9?.92+Math.sin(l*40)*.08:Math.max(.22,(1-l)*7.5),m=Math.min(1,Math.max(.14,d*(.52+i*.56)));t.push(Number(m.toFixed(3)))}return t}class Zi{constructor(e){Ee(this,"ctx",null);Ee(this,"masterGain",null);Ee(this,"analyser",null);Ee(this,"freqData",null);Ee(this,"stepTimer",null);Ee(this,"noiseBuffer",null);Ee(this,"cb");Ee(this,"stepIndex",0);this.cb=e}init(){if(this.ctx)return;const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.analyser=this.ctx.createAnalyser(),this.analyser.fftSize=128,this.analyser.smoothingTimeConstant=.78,this.freqData=new Uint8Array(new ArrayBuffer(this.analyser.frequencyBinCount));const t=this.ctx.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=4,this.masterGain.connect(t),t.connect(this.analyser),this.analyser.connect(this.ctx.destination);const s=Math.floor(this.ctx.sampleRate*.25);this.noiseBuffer=this.ctx.createBuffer(1,s,this.ctx.sampleRate);const n=this.noiseBuffer.getChannelData(0);for(let i=0;i<s;i++)n[i]=Math.random()*2-1;this.applyVolume()}applyVolume(){if(!this.masterGain||!this.ctx)return;const e=this.cb.isMuted()||!this.cb.isAudioLaneEnabled()?0:this.cb.getVolume()*.42;this.masterGain.gain.setTargetAtTime(e,this.ctx.currentTime,.03)}start(e){if(this.init(),!this.ctx)return;this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.stop(),this.applyVolume();const t=60/e.bpm/4*1e3;this.syncTime(this.cb.getCurrentTime(),e.bpm),this.triggerStep(e),this.stepTimer=setInterval(()=>{if(this.cb.isPlaying()){if(this.cb.getTrimRange){const s=this.cb.getTrimRange(),n=this.cb.getCurrentTime();if(n<s.start-.05||n>s.end+.05)return}this.triggerStep(this.cb.getActiveTrack())}},t)}syncTime(e,t){this.stepIndex=Math.max(0,Math.floor(e*(t/60)*4))%64}stop(){this.stepTimer!==null&&(clearInterval(this.stepTimer),this.stepTimer=null)}destroy(){this.stop(),this.ctx&&(this.ctx.close().catch(()=>{}),this.ctx=null,this.masterGain=null,this.analyser=null,this.freqData=null)}triggerStep(e){if(!this.ctx||!this.masterGain)return;const t=os[e.genre]??ga,s=this.ctx.currentTime,n=this.stepIndex%16,i=Math.floor(this.stepIndex/16)%4,l=60/e.bpm/4,d=t.pattern,m=d==="pop"?[0,4,8,12]:d==="rap"?[0,7,10]:d==="rock"?[0,3,6,8,11]:d==="chanson"?[0,8]:[0,4,8,12],u=d==="rap"?[8]:[4,12],v=d==="rap"?[0,2,4,6,8,9,10,12,14,15]:d==="chanson"?[2,6,10,14]:[0,2,4,6,8,10,12,14];m.includes(n)&&this.playKick(s,d==="rap"?135:155,d==="rap"?.34:.22),u.includes(n)&&this.playSnare(s,d==="rock"?.22:.14),v.includes(n)&&this.playHat(s,n%4===2?.08:.045);const y=t.bass[i%t.bass.length]??110;if((d==="synthwave"&&n%2===0||d==="rock"&&n%2===0||d==="pop"&&[0,3,6,8,11,14].includes(n)||d==="rap"&&[0,7,10].includes(n)||d==="chanson"&&[0,6,8,14].includes(n))&&this.playBass(s,y,l*(d==="rap"?3.2:1.7),d),n===0||d==="chanson"&&(n===4||n===12)){const q=i%4,P=t.scale[q%t.scale.length]??220,Q=t.scale[(q+2)%t.scale.length]??261.63,D=t.scale[(q+4)%t.scale.length]??329.63;this.playChord(s,[P,Q,D],l*(d==="chanson"?3.5:14),d)}if([0,2,4,7,8,10,12,14].includes(n)){const q=(e.seed+i*3+n)%t.scale.length;let P=t.scale[q]??220;e.voice==="Женский"?P*=1.5:e.voice==="Мужской"?P*=.75:e.voice==="Дуэт"&&(P*=n%4===0?1.5:1),(e.seed+n+i)%5!==0&&this.playLead(s,P,l*1.9,e.voice)}this.stepIndex=(this.stepIndex+1)%64}playKick(e,t,s){if(!this.ctx||!this.masterGain)return;const n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(t,e),n.frequency.exponentialRampToValueAtTime(38,e+s),i.gain.setValueAtTime(.62,e),i.gain.exponentialRampToValueAtTime(.001,e+s),n.connect(i),i.connect(this.masterGain),n.start(e),n.stop(e+s+.02)}playSnare(e,t){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.value=1850;const i=this.ctx.createGain();i.gain.setValueAtTime(.24,e),i.gain.exponentialRampToValueAtTime(.001,e+t),s.connect(n),n.connect(i),i.connect(this.masterGain),s.start(e),s.stop(e+t+.02)}playHat(e,t){if(!this.ctx||!this.masterGain||!this.noiseBuffer)return;const s=this.ctx.createBufferSource();s.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="highpass",n.frequency.value=6800;const i=this.ctx.createGain();i.gain.setValueAtTime(.11,e),i.gain.exponentialRampToValueAtTime(.001,e+t),s.connect(n),n.connect(i),i.connect(this.masterGain),s.start(e),s.stop(e+t+.01)}playBass(e,t,s,n){if(!this.ctx||!this.masterGain)return;const i=this.ctx.createOscillator(),l=this.ctx.createBiquadFilter(),d=this.ctx.createGain();i.type=n==="synthwave"||n==="rock"?"sawtooth":"triangle",i.frequency.setValueAtTime(t,e),l.type="lowpass",l.frequency.setValueAtTime(n==="rap"?260:540,e),d.gain.setValueAtTime(.32,e),d.gain.exponentialRampToValueAtTime(.001,e+s),i.connect(l),l.connect(d),d.connect(this.masterGain),i.start(e),i.stop(e+s+.02)}playChord(e,t,s,n){if(!(!this.ctx||!this.masterGain))for(const i of t){const l=this.ctx.createOscillator(),d=this.ctx.createBiquadFilter(),m=this.ctx.createGain();l.type=n==="rock"?"sawtooth":"triangle",l.frequency.setValueAtTime(i,e),d.type="lowpass",d.frequency.value=n==="synthwave"?1400:1050,m.gain.setValueAtTime(.001,e),m.gain.linearRampToValueAtTime(.075,e+.05),m.gain.exponentialRampToValueAtTime(.001,e+s),l.connect(d),d.connect(m),m.connect(this.masterGain),l.start(e),l.stop(e+s+.04)}}playLead(e,t,s,n){if(!this.ctx||!this.masterGain)return;const i=this.ctx.createOscillator(),l=this.ctx.createBiquadFilter(),d=this.ctx.createGain();i.type=n==="Мужской"?"triangle":"sine",i.frequency.setValueAtTime(t,e),l.type="bandpass",l.frequency.value=n==="Женский"?1600:950,l.Q.value=1.2,d.gain.setValueAtTime(.001,e),d.gain.linearRampToValueAtTime(.14,e+.03),d.gain.exponentialRampToValueAtTime(.001,e+s),i.connect(l),l.connect(d),d.connect(this.masterGain),i.start(e),i.stop(e+s+.03)}getEnergy(){if(!this.analyser||!this.freqData||!this.cb.isPlaying())return 0;this.analyser.getByteFrequencyData(this.freqData);let e=0;for(let t=0;t<24;t++)e+=this.freqData[t]??0;return e/6120}getSpectrum(){return!this.analyser||!this.freqData||!this.cb.isPlaying()?null:(this.analyser.getByteFrequencyData(this.freqData),this.freqData)}}function zi(a,e,t,s){const n=ns(e,t,s),i=la(t),l=n.rawWords>0&&n.rawWords<s.minWords?` (мин. ${s.minWords})`:"",d=n.pricingMode==="fixed"?`
      <div class="calc-metrics">
        <div class="calc-metric">
          <span class="calc-metric-label">Режим расчёта</span>
          <span class="calc-metric-val">Фикс. цена</span>
        </div>
        <div class="calc-metric">
          <span class="calc-metric-label">Тариф режима</span>
          <span class="calc-metric-val">${p(ve(n.coef))}</span>
        </div>
      </div>
    `:`
      <div class="calc-metrics">
        <div class="calc-metric">
          <span class="calc-metric-label">Слов (X)</span>
          <span class="calc-metric-val">${n.effectiveWords}${p(l)}</span>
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

      ${d}

      <div class="calc-total-row">
        <span>Примерная стоимость:</span>
        <strong class="calc-total-val">${p(ve(n.totalRub))}</strong>
      </div>
    </div>
  `}const xn="zvukkadr_timeline_edits_v1";function Za(){try{const a=localStorage.getItem(xn);if(!a)return{};const e=JSON.parse(a);return!e||typeof e!="object"?{}:e}catch{return{}}}function rn(a){try{localStorage.setItem(xn,JSON.stringify(a))}catch{}}const Hi=[{id:"trk-1",title:"Огни на Садовом",genre:"Поп",mood:"Ночной",voice:"Женский",bpm:118,key:"Am",duration:148,cover:"/kwork-demos/zvukkadr-v2/img/cover1.jpg",hasVideo:!0,format:"16:9",fav:!0,seed:11,scenes:[{label:"Интро · Вокал в студии",weight:22},{label:"Куплет · Ночной проспект",weight:28},{label:"Припев · Огни кольца",weight:32},{label:"Финал · Крупный план",weight:18}],lyrics:[{time:0,text:"Огни на Садовом горят до утра"},{time:18,text:"И ритм мегаполиса шепчет нам да"},{time:36,text:"В наушниках пульс, отраженье витрин"},{time:56,text:"Мы крутим пластинку, и город един"},{time:76,text:"Лети выше крыш, лови этот свет"},{time:98,text:"На каждой волне оставляем свой след"},{time:120,text:"Огни на Садовом не гаснут для нас"}],waveform:ct(11,108)},{id:"trk-2",title:"Неоновый пульс",genre:"Синтвейв",mood:"Ночной",voice:"Дуэт",bpm:108,key:"Fm",duration:164,cover:"/kwork-demos/zvukkadr-v2/img/cover2.jpg",hasVideo:!0,format:"16:9",fav:!0,seed:27,scenes:[{label:"Интро · Аналоговый пульт",weight:20},{label:"Куплет · Лазерный тоннель",weight:30},{label:"Дроп · Неон и кассеты",weight:32},{label:"Аутро · Закат 1986",weight:18}],lyrics:[{time:0,text:"Холодный неон на ладонях дрожит"},{time:22,text:"Сквозь дымку винила синтезатор звучит"},{time:46,text:"Мы мчим по прямой в горизонт из огней"},{time:72,text:"И время застыло в кассете теней"},{time:98,text:"Включай этот пульс на предельную мощь"},{time:126,text:"Неоновый город встречает всю ночь"}],waveform:ct(27,108)},{id:"trk-3",title:"Стадион огней",genre:"Рок",mood:"Драйв",voice:"Мужской",bpm:132,key:"Em",duration:176,cover:"/kwork-demos/zvukkadr-v2/img/cover3.jpg",hasVideo:!0,format:"16:9",fav:!1,seed:43,scenes:[{label:"Выход на сцену · Прожекторы",weight:20},{label:"Рифф · Тысячи голосов",weight:28},{label:"Припев · Конфетти и свет",weight:34},{label:"Бис · Финальный аккорд",weight:18}],lyrics:[{time:0,text:"Взлетают прожекторы прямо в зенит"},{time:24,text:"И тысячи рук держат бешеный бит"},{time:52,text:"Гитара ревёт, поднимая волну"},{time:80,text:"Мы эту вершину сегодня возьмём"},{time:112,text:"Стадион огней поёт в унисон"},{time:144,text:"И гремит наш припев как живой горизонт"}],waveform:ct(43,108)},{id:"trk-4",title:"Ночной бит 808",genre:"Рэп",mood:"Драйв",voice:"Мужской",bpm:94,key:"Cm",duration:138,cover:"/kwork-demos/zvukkadr-v2/img/cover2.jpg",hasVideo:!0,format:"9:16",fav:!1,seed:59,scenes:[{label:"Интро · Сэмплер и бас",weight:24},{label:"Куплет 1 · Ночной квартал",weight:30},{label:"Хук · Красный неон",weight:28},{label:"Аутро · Затихание",weight:18}],lyrics:[{time:0,text:"Студия дышит, на пульте горят фейдера"},{time:20,text:"Восемьсот восьмой качает квартал до утра"},{time:44,text:"Каждое слово точнее, чем выстрел в бит"},{time:68,text:"Свой маршрут на карте, свой уверенный ритм"},{time:94,text:"Без лишних пауз — выкручивай звук на ноль"},{time:116,text:"Ночной мегаполис помнит наш пароль"}],waveform:ct(59,108)},{id:"trk-5",title:"Дорога до рассвета",genre:"Шансон",mood:"Лирика",voice:"Мужской",bpm:96,key:"Dm",duration:154,cover:"/kwork-demos/zvukkadr-v2/img/cover1.jpg",hasVideo:!1,format:"16:9",fav:!1,seed:73,scenes:[{label:"Интро · Тёплый микрофон",weight:25},{label:"Куплет · Трасса и фары",weight:32},{label:"Припев · Первые лучи",weight:27},{label:"Кода · Акустика",weight:16}],lyrics:[{time:0,text:"Километры ложатся под свет дальних фар"},{time:24,text:"Над рекою стелится утренний пар"},{time:52,text:"Пусть гитара споёт про друзей и пути"},{time:80,text:"Где бы ни был, тепло помогает идти"},{time:108,text:"До рассвета осталось всего полчаса"},{time:132,text:"И встречают родные на кухне глаза"}],waveform:ct(73,108)},{id:"trk-6",title:"Высота мечты",genre:"Поп",mood:"Праздник",voice:"Женский",bpm:124,key:"Gm",duration:140,cover:"/kwork-demos/zvukkadr-v2/img/cover3.jpg",hasVideo:!0,format:"9:16",fav:!0,seed:89,scenes:[{label:"Открытие · Вспышки света",weight:22},{label:"Куплет · Танцпол",weight:28},{label:"Припев · Конфетти",weight:32},{label:"Финал · Салют",weight:18}],lyrics:[{time:0,text:"Сегодня вечер зажигает миллион огней"},{time:22,text:"Поднимем руки выше, станет музыка сильней"},{time:46,text:"Сбывается всё то, о чём мечтали мы вчера"},{time:72,text:"И до рассвета продолжается наша игра"},{time:98,text:"На высоте мечты, где слышен смех друзей"},{time:120,text:"Лови мгновенье — этот праздник для тебя"}],waveform:ct(89,108)}],Wi={birthday:{prompt:"Тёплый и энергичный хит-поздравление на день рождения подруги Анны: искренние пожелания, звонкий припев для танцев, праздничный видеоряд с золотым конфетти и огнями.",genre:"Поп",mood:"Праздник",voice:"Женский",format:"16:9"},cyber:{prompt:"Ночная поездка по проспекту в стиле ретро-синтвейв 80-х: пульсирующий аналоговый бас, дуэтный вокал с эхом, неоновые отражения дождя на лобовом стекле.",genre:"Синтвейв",mood:"Ночной",voice:"Дуэт",format:"16:9"}},fa={Поп:`Зажигаем огни на закате дня,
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
Где мечты и мелодии вечными стали.`};function za(a,e){var q;const t=a.params.genre??"Поп",s=a.params.mood??"Драйв",n=a.params.voice??"Женский",i=a.params.format??"16:9",l=os[t]??ga,m=(((q=a.resultText)==null?void 0:q.trim())||a.prompt.trim()).split(/\n+/).map(P=>P.trim()).filter(P=>P.length>0),u=m.length>0?m.slice(0,8):[(fa[t]??fa.Поп??"").split(`
`)[0]??a.title],v=140+e*11%34,y=Math.max(8,Math.floor(v/Math.max(1,u.length))),g=100+e*17;return{id:`order-${a.id}`,title:a.title||"Новый проект",genre:t,mood:s,voice:n,bpm:l.bpm,key:l.key,duration:v,cover:l.cover,hasVideo:a.mode==="clip",format:i,fav:!0,seed:g,scenes:[{label:`Интро · ${s}`,weight:22},{label:`Куплет · ${t}`,weight:28},{label:`Припев · ${i}`,weight:32},{label:"Финал · Мастер",weight:18}],lyrics:u.map((P,Q)=>({time:Q*y,text:P})),waveform:ct(g,108)}}function Gi(a,e){var Bs;const t=new Map,s=r=>r.map(o=>({...o})),n=r=>r.map(o=>({...o})),i=r=>{t.has(r.id)||t.set(r.id,{scenes:s(r.scenes),lyrics:n(r.lyrics)});const o=Za()[r.id];if(o&&(Array.isArray(o.scenes)&&o.scenes.length>0&&(r.scenes=o.scenes.filter(c=>c&&typeof c.label=="string"&&typeof c.weight=="number").map(c=>({label:c.label,weight:Math.max(1,c.weight)}))),Array.isArray(o.lyrics)&&o.lyrics.length>0&&(r.lyrics=o.lyrics.filter(c=>c&&typeof c.text=="string"&&typeof c.time=="number").map(c=>({time:Math.max(0,c.time),text:c.text}))),typeof o.trimStart=="number"&&typeof o.trimEnd=="number")){const c=Math.max(0,Math.min(r.duration-2,o.trimStart)),f=Math.max(c+2,Math.min(r.duration,o.trimEnd));r.trimStart=c,r.trimEnd=f}},l=Hi.map(r=>{const o={...r,scenes:s(r.scenes),lyrics:n(r.lyrics)};return i(o),o});let d=((Bs=l[0])==null?void 0:Bs.id)??"trk-1",m="all",u="",v="cover",y=!1,g=24,q=!0,P=.78,Q=!1,D=!0,ie=!0,R=!0,M=!1,Z=null,B=!1,K=!1,h=null,O=0,H="song";const E={genre:"Поп",mood:"Драйв",voice:"Женский",format:"16:9"},k=()=>l.find(r=>r.id===d)??l[0],_=r=>{const o=Math.max(0,Math.min(r.duration-2,r.trimStart??0)),c=Math.max(o+2,Math.min(r.duration,r.trimEnd??r.duration));return{start:o,end:c}},te=r=>{const o=r.scenes.reduce((f,S)=>f+Math.max(1,S.weight),0)||1;let c=0;return r.scenes.map((f,S)=>{const z=Math.max(1,f.weight),ae=z/o,ne=c,ee=S===r.scenes.length-1?r.duration:c+ae*r.duration;return c=ee,{start:ne,end:ee,weight:z}})},A=()=>{const r=k(),o=_(r),c=Za();c[r.id]={scenes:s(r.scenes),lyrics:n(r.lyrics),trimStart:o.start,trimEnd:o.end},rn(c)},L=()=>{const r=Math.max(0,l.findIndex(S=>S.id===d)),o=l.length,c=l[(r-1+o)%o]??l[0],f=l[(r+1)%o]??l[0];return{prev:c,next:f}},N=new Zi({getActiveTrack:k,isPlaying:()=>y,getCurrentTime:()=>g,getVolume:()=>P,isMuted:()=>Q,isAudioLaneEnabled:()=>ie,getTrimRange:()=>_(k())}),re=Fe(U.publicConfig.operatorTelegramUrl);a.innerHTML=`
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
          ${re?`<a id="studioOperatorLink" href="${p(re)}" target="_blank" rel="noopener noreferrer" class="operator-help-link">Telegram</a>`:'<span class="operator-help-link">Оператор</span>'}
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
  `;const b=r=>a.querySelector(r),Le=b("#workspace"),ge=b("#trackList"),De=b("#trackCountBadge"),Ve=b("#activeTrackTitle"),Pt=b("#metaGenre"),at=b("#metaBpm"),Rt=b("#metaKey"),ut=b("#metaVoice"),mt=b("#viewCover"),pt=b("#viewVideo"),ft=b("#viewLyrics"),ht=b("#heroDisc"),Y=b("#heroCoverImg"),se=b("#heroPlayOverlay"),ke=b("#heroPlayIcon"),Re=b("#prevCoverBtn"),zt=b("#prevCoverImg"),ds=b("#prevCoverLabel"),ba=b("#nextCoverBtn"),us=b("#nextCoverImg"),ms=b("#nextCoverLabel"),ps=b("#captionCurrent"),fs=b("#captionNext"),Ht=b("#haloCanvas"),Wt=b("#videoStageCanvas"),hs=b("#videoSceneBadge"),vs=b("#videoTimecodeBadge"),Ze=b("#lyricsStageBox"),ce=b("#waveformWrap"),st=b("#waveformCanvas"),nt=b("#waveTooltip"),gs=b("#timeCurrent"),bs=b("#timeDuration"),ya=b("#playPauseBtn"),ys=b("#playPauseIcon"),xa=b("#prevTrackBtn"),ka=b("#nextTrackBtn"),wa=b("#seekBackBtn"),_a=b("#seekFwdBtn"),Gt=b("#loopBtn"),it=b("#muteBtn"),Kt=b("#volumeSlider"),xs=b("#timelineTicks"),we=b("#timelineGrid"),Ta=b("#timelineTrimZone"),ks=b("#timelinePlayhead"),Sa=b("#tlSplitBtn"),$a=b("#tlTrimInBtn"),Ca=b("#tlTrimOutBtn"),Ot=b("#tlMoveLeftBtn"),qt=b("#tlMoveRightBtn"),Bt=b("#tlDeleteClipBtn"),Ea=b("#tlResetBtn"),ws=b("#tlTrimBadge"),vt=b("#timelineClipEditor"),Aa=b("#tlClipEditorLabel"),ze=b("#tlClipEditInput"),La=b("#tlClipApplyBtn"),Ma=b("#tlClipCloseBtn"),Oe=b("#videoLane"),gt=b("#audioLane"),bt=b("#lyricsLane"),Xt=b("#toggleVideoLane"),Yt=b("#toggleAudioLane"),Jt=b("#toggleLyricsLane"),be=b("#promptInput"),Pa=b("#autoLyricsBtn"),rt=b("#generateBtn"),yt=b("#genProgress"),Qt=b("#genStageLabel"),ea=b("#genPercent"),xt=b("#genBarFill"),ot=b("#studioActiveOrderCard"),_s=b("#calculatorBoxMount"),Ts=new Map,Ra=r=>{const o=Ts.get(r);if(o)return o;const c=new Image;return c.src=r,Ts.set(r,c),c};["/kwork-demos/zvukkadr-v2/img/cover1.jpg","/kwork-demos/zvukkadr-v2/img/cover2.jpg","/kwork-demos/zvukkadr-v2/img/cover3.jpg"].forEach(Ra);const kt=()=>{_s&&zi(_s,(be==null?void 0:be.value)??"",H,U.publicConfig.calculator)},Sn=()=>{const r=u.trim().toLowerCase();return l.filter(o=>m==="video"&&!o.hasVideo||m==="fav"&&!o.fav?!1:r?`${o.title} ${o.genre} ${o.mood} ${o.voice} ${o.lyrics.map(f=>f.text).join(" ")}`.toLowerCase().includes(r):!0)},je=()=>{if(!ge||!De)return;const r=Sn();if(De.textContent=String(r.length),r.length===0){ge.innerHTML='<div class="library-empty">По выбранному фильтру треки не найдены</div>';return}ge.innerHTML=r.map(o=>{const c=o.id===d,f=c&&y?'<span class="eq-bars" aria-hidden="true"><span></span><span></span><span></span></span>':'<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="7 5 19 12 7 19 7 5" /></svg>';return`
          <div class="track-item ${c?"is-active":""}" data-track-id="${p(o.id)}" role="listitem" tabindex="0">
            <div class="track-thumb-wrap">
              <img class="track-thumb" src="${p(o.cover)}" alt="${p(o.title)}" />
              <span class="track-play-overlay">${f}</span>
            </div>
            <div class="track-info">
              <span class="track-name">${p(o.title)}</span>
              <span class="track-sub">${p(o.genre)} · ${o.bpm} BPM${o.hasVideo?" · Клип":""}</span>
            </div>
            <div class="track-right">
              <span class="track-dur">${Be(o.duration)}</span>
              <button type="button" class="fav-btn ${o.fav?"is-fav":""}" data-fav-id="${p(o.id)}" aria-label="Добавить в избранное" title="Избранное">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="${o.fav?"currentColor":"none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </button>
            </div>
          </div>
        `}).join("")},Oa=(r,o)=>{let c=0;for(let f=0;f<r.lyrics.length;f++){const S=r.lyrics[f];S&&o>=S.time&&(c=f)}return c},ta=()=>{if(!Ze)return;const r=k(),o=Oa(r,g);Ze.innerHTML=r.lyrics.map((c,f)=>`
          <button type="button" class="lyric-row ${f===o?"is-active":""}" data-lyric-time="${c.time}">
            <span class="lyric-time">${Be(c.time)}</span>
            <span class="lyric-text">${p(c.text)}</span>
          </button>
        `).join("")},$n=()=>{if(!vt||!Aa||!ze)return;const r=k();if(!h){vt.hidden=!0;return}if(h.lane==="video"){const o=r.scenes[h.index];if(!o){h=null,vt.hidden=!0;return}vt.hidden=!1,Aa.textContent=`Сцена #${h.index+1}`,ze.value=o.label}else{const o=r.lyrics[h.index];if(!o){h=null,vt.hidden=!0;return}vt.hidden=!1,Aa.textContent=`Титр #${h.index+1}`,ze.value=o.text}},qe=()=>{const r=k(),o=_(r);if(ws&&(ws.textContent=`${Be(o.start)} — ${Be(o.end)}`),xs){const c=[0,.25,.5,.75,1];xs.innerHTML=c.map(f=>`<span>${Be(r.duration*f)}</span>`).join("")}if(Oe&&(Oe.innerHTML=r.scenes.map((c,f)=>`
            <div class="tl-clip tl-clip-video ${(h==null?void 0:h.lane)==="video"&&h.index===f?"is-selected":""}" data-lane="video" data-clip-index="${f}" style="flex: ${c.weight} 1 0;">
              <img src="${p(r.cover)}" alt="" />
              <span>${p(c.label)}</span>
            </div>
          `).join(""),Oe.classList.toggle("is-dimmed",!D)),gt){const c=[{label:`Вокальная дорожка (${r.voice})`,weight:46},{label:`Аранжировка и бас · ${r.bpm} BPM`,weight:34},{label:"Мастеринг -14 LUFS",weight:20}];gt.innerHTML=c.map(f=>`
            <div class="tl-clip tl-clip-audio" style="flex: ${f.weight} 1 0;">
              <span>${p(f.label)}</span>
            </div>
          `).join(""),gt.classList.toggle("is-dimmed",!ie)}if(bt){const c=r.lyrics.slice(0,6);bt.innerHTML=c.map((f,S)=>`
            <div class="tl-clip tl-clip-lyrics ${(h==null?void 0:h.lane)==="lyrics"&&h.index===S?"is-selected":""}" data-lane="lyrics" data-clip-index="${S}" style="flex: 1 1 0;">
              <span>${p(f.text)}</span>
            </div>
          `).join(""),bt.classList.toggle("is-dimmed",!R)}if(Ot&&qt){const c=(h==null?void 0:h.lane)==="video";Ot.disabled=!c||((h==null?void 0:h.index)??0)<=0,qt.disabled=!c||((h==null?void 0:h.index)??0)>=r.scenes.length-1}if(Bt){const c=(h==null?void 0:h.lane)==="video"?r.scenes.length>1:(h==null?void 0:h.lane)==="lyrics"?r.lyrics.length>1:!1;Bt.disabled=!c}$n()},qa=()=>{const r='<polygon points="7 5 19 12 7 19 7 5" />',o='<rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" />';ys&&(ys.innerHTML=y?o:r),ke&&(ke.innerHTML=y?o:r),ht==null||ht.classList.toggle("is-playing",y)},Se=()=>{const r=k(),o=r.duration>0?Math.min(1,Math.max(0,g/r.duration)):0;gs&&(gs.textContent=Be(g)),ce==null||ce.setAttribute("aria-valuenow",String(Math.round(o*100)));const c=Oa(r,g),f=r.lyrics[c],S=r.lyrics[c+1];if(ps&&(ps.textContent=R?f?f.text:r.title:"Титры скрыты на дорожке ТИТРЫ"),fs&&(fs.textContent=R&&S?S.text:`${r.genre} · ${r.bpm} BPM · ${r.voice}`),Ze==null||Ze.querySelectorAll(".lyric-row").forEach((ee,fe)=>{ee.classList.toggle("is-active",fe===c)}),Oe&&we&&ks){const ee=Oe.getBoundingClientRect(),fe=we.getBoundingClientRect();if(ee.width>0&&fe.width>0){const me=ee.left-fe.left,ye=me+o*ee.width;if(ks.style.left=`${ye}px`,Ta){const _e=_(r),Te=r.duration>0?_e.start/r.duration:0,oe=r.duration>0?_e.end/r.duration:1,ue=me+Te*ee.width,G=Math.max(8,(oe-Te)*ee.width);Ta.style.left=`${ue}px`,Ta.style.width=`${G}px`}}}let ae=te(r).findIndex(ee=>g>=ee.start&&g<=ee.end);ae<0&&(ae=Math.min(Math.max(0,r.scenes.length-1),Math.floor(o*r.scenes.length)));const ne=r.scenes[ae];hs&&(hs.textContent=`СЦЕНА 0${ae+1} · ${ne?ne.label.toUpperCase():"КЛИП"}`),vs&&(vs.textContent=`${Jn(g)} · 24 FPS`)},wt=()=>{if(!st)return;const r=st.getContext("2d");if(!r)return;const o=window.devicePixelRatio||1,c=st.width/o,f=st.height/o;if(c<=0||f<=0)return;r.save(),r.scale(o,o),r.clearRect(0,0,c,f);const S=k(),z=S.waveform,ae=z.length,ne=S.duration>0?g/S.duration:0,ee=N.getEnergy(),fe=10,me=c-fe*2,ye=me/ae,_e=Math.max(2,ye*.62),Te=f*.5,oe=f*.42;r.fillStyle="rgba(255, 255, 255, 0.05)",r.fillRect(fe,Te-.5,me,1);for(let G=0;G<ae;G++){const $e=G/ae,Pe=fe+G*ye,We=y&&Math.abs($e-ne)<.045?1+ee*.35:1,St=z[G]??.3,Is=Math.min(oe,St*oe*We),Rn=$e<=ne,On=Z!==null&&$e<=Z;Rn?r.fillStyle="#F5C518":On?r.fillStyle="rgba(245, 197, 24, 0.42)":r.fillStyle="#323747";const Ns=Te-Is,js=Math.max(3,Is*2);r.beginPath(),typeof r.roundRect=="function"?r.roundRect(Pe,Ns,_e,js,2):r.rect(Pe,Ns,_e,js),r.fill()}const ue=fe+ne*me;r.fillStyle="#FFF7D6",r.fillRect(ue-1,4,2,f-8),r.beginPath(),r.arc(ue,Te,5,0,Math.PI*2),r.fillStyle="#F5C518",r.fill(),r.lineWidth=2,r.strokeStyle="#0D0E12",r.stroke(),r.restore()},Ba=()=>{if(!ce||!st)return;const r=ce.getBoundingClientRect();if(r.width<=0||r.height<=0)return;const o=window.devicePixelRatio||1;st.width=Math.round(r.width*o),st.height=Math.round(r.height*o),wt()},Cn=r=>{if(!Ht)return;const o=Ht.getContext("2d");if(!o)return;const c=Ht.width,f=Ht.height,S=c/2,z=f/2;o.clearRect(0,0,c,f);const ae=48,ne=104,ee=N.getSpectrum(),fe=r*.002;for(let me=0;me<ae;me++){const ye=me/ae*Math.PI*2-Math.PI/2;let _e=.08+Math.sin(fe+me*.45)*.04;ee&&y&&(_e=.1+(ee[me%32]??0)/255*.78);const Te=6+_e*20,oe=S+Math.cos(ye)*ne,ue=z+Math.sin(ye)*ne,G=S+Math.cos(ye)*(ne+Te),$e=z+Math.sin(ye)*(ne+Te);o.strokeStyle=y?`rgba(245, 197, 24, ${.28+_e*.68})`:"rgba(245, 197, 24, 0.18)",o.lineWidth=2.4,o.lineCap="round",o.beginPath(),o.moveTo(oe,ue),o.lineTo(G,$e),o.stroke()}},Ss=r=>{var Te;if(!Wt)return;const o=Wt.getContext("2d");if(!o)return;const c=Wt.width,f=Wt.height,S=k(),z=Ra(S.cover),ae=N.getEnergy(),ne=N.getSpectrum(),ee=r*.001;if(o.clearRect(0,0,c,f),o.fillStyle="#08090C",o.fillRect(0,0,c,f),z.complete&&z.naturalWidth>0){const oe=D?1.08+Math.sin(ee*.45)*.05+ae*.06:1.02,ue=D?Math.cos(ee*.35)*24:0,G=D?Math.sin(ee*.28)*16:0,$e=z.naturalWidth/z.naturalHeight,Pe=c/f;let We=c*oe,St=f*oe;$e>Pe?We=St*$e:St=We/$e,o.save(),o.drawImage(z,(c-We)/2+ue,(f-St)/2+G,We,St),o.restore()}const fe=o.createRadialGradient(c*.5,f*.45,c*.15,c*.5,f*.5,c*.68);if(fe.addColorStop(0,"rgba(13, 14, 18, 0.14)"),fe.addColorStop(1,"rgba(13, 14, 18, 0.82)"),o.fillStyle=fe,o.fillRect(0,0,c,f),D){const oe=os[S.genre]??ga,ue=o.createRadialGradient(c*(.3+Math.sin(ee*.6)*.22),f*.35,10,c*.5,f*.5,c*.52);ue.addColorStop(0,`rgba(245, 197, 24, ${.14+ae*.32})`),ue.addColorStop(1,"rgba(245, 197, 24, 0)"),o.fillStyle=ue,o.fillRect(0,0,c,f);for(let G=0;G<16;G++){const $e=(G*89+ee*(16+G%5*6))%(c+40)-20,Pe=f-(G*53+ee*(22+G%4*8))%(f+40),We=2+G%4*1.4+ae*3;o.beginPath(),o.arc($e,Pe,We,0,Math.PI*2),o.fillStyle=G%3===0?oe.accent:"rgba(245, 197, 24, 0.42)",o.globalAlpha=.28+G%3*.12,o.fill()}o.globalAlpha=1}const me=42,_e=(c-80)/me;for(let oe=0;oe<me;oe++){let ue=.14+Math.abs(Math.sin(ee*2.5+oe*.35))*.12;ne&&y&&(ue=.12+(ne[oe%32]??0)/255*.85);const G=6+ue*44;o.fillStyle="rgba(245, 197, 24, 0.72)",o.fillRect(40+oe*_e,f-22-G,Math.max(4,_e*.58),G)}if(R){const oe=Oa(S,g),ue=((Te=S.lyrics[oe])==null?void 0:Te.text)??S.title;o.save(),o.font='700 28px "Space Grotesk", "Inter", sans-serif',o.textAlign="center",o.textBaseline="middle";const G=Math.min(c-80,o.measureText(ue).width+44),$e=(c-G)/2,Pe=f-134;o.fillStyle="rgba(13, 14, 18, 0.76)",o.beginPath(),typeof o.roundRect=="function"?o.roundRect($e,Pe,G,54,12):o.rect($e,Pe,G,54),o.fill(),o.strokeStyle="rgba(245, 197, 24, 0.45)",o.lineWidth=1.5,o.stroke(),o.fillStyle="#F4F5F7",o.fillText(ue,c/2,Pe+28,c-110),o.restore()}},Ia=()=>{const r=k(),{prev:o,next:c}=L();Ve&&(Ve.textContent=r.title),Pt&&(Pt.textContent=r.genre),at&&(at.textContent=`${r.bpm} BPM`),Rt&&(Rt.textContent=r.key),ut&&(ut.textContent=r.voice),bs&&(bs.textContent=Be(r.duration)),Y&&(Y.src=r.cover,Y.alt=`Обложка трека ${r.title}`),zt&&(zt.src=o.cover),ds&&(ds.textContent=o.title),us&&(us.src=c.cover),ms&&(ms.textContent=c.title),Ra(r.cover),ta(),qe(),Se(),wt()},$s=()=>{y=!1,N.stop(),qa(),je()},Na=()=>{const r=k(),o=_(r);(g<o.start||g>=o.end-.15)&&(g=o.start),y=!0,N.start(r),qa(),je()},aa=()=>{y?$s():Na()},lt=(r,o)=>{if(!l.some(f=>f.id===r))return;d=r,h=null;const c=k();g=_(c).start,Ia(),je(),(o||y)&&Na()},Me=r=>{const o=k();g=Math.min(o.duration,Math.max(0,r)),y&&(N.stepIndex=Math.floor(g*(o.bpm/60)*4)%32),Se(),wt()},sa=r=>{v=r,a.querySelectorAll("[data-stage-mode]").forEach(o=>{const c=o.dataset.stageMode===r;o.classList.toggle("is-active",c),o.setAttribute("aria-selected",String(c))}),mt==null||mt.classList.toggle("is-visible",r==="cover"),pt==null||pt.classList.toggle("is-visible",r==="video"),ft==null||ft.classList.toggle("is-visible",r==="lyrics"),r==="video"&&Ss(performance.now())},ja=r=>{Le==null||Le.setAttribute("data-mobile-tab",r),a.querySelectorAll("[data-mobile-switch]").forEach(o=>{o.classList.toggle("is-active",o.dataset.mobileSwitch===r)}),r==="stage"&&requestAnimationFrame(()=>{Ba(),Se()})},He=(r,o)=>{r==="format"?E.format=o==="9:16"?"9:16":"16:9":E[r]=o;const c={genre:"#genreChips [data-genre]",mood:"#moodChips [data-mood]",voice:"#voiceToggle [data-voice]",format:"#videoFormatToggle [data-format]"},f={genre:"genre",mood:"mood",voice:"voice",format:"format"};a.querySelectorAll(c[r]).forEach(S=>{S.classList.toggle("is-selected",S.dataset[f[r]]===o)})},En=r=>{H=r,a.querySelectorAll("[data-gen-mode]").forEach(o=>{const c=o.dataset.genMode===r;o.classList.toggle("is-selected",c),o.setAttribute("aria-selected",String(c))}),kt()};let _t=null,na=null,It=!1;const Tt=()=>{_t!==null&&(clearTimeout(_t),_t=null)},Cs=r=>{var ye,_e,Te;if(!ot||It)return;const o=r;ot.hidden=!1;const c=mn(o.resultUrl),f=typeof o.progressPct=="number"?Math.max(0,Math.min(100,Math.round(o.progressPct))):0,S=o.providerName==="manual";if(o.status==="pending"||o.status==="processing"){const oe=o.status==="pending"?"В очереди":`Генерация ${f}%`,ue=o.status==="pending"?12:Math.max(8,f);ot.innerHTML=`
        <div class="studio-order-head">
          <strong class="studio-order-title">${p(o.title)}</strong>
          <span class="status-badge status-${p(o.status)}">${p(oe)}</span>
        </div>
        <div class="gen-bar-track">
          <div class="gen-bar-fill" style="width: ${ue}%;"></div>
        </div>
        ${S?'<p class="studio-order-note">Заказ передан оператору. Готовый результат появится в Личном кабинете</p>':""}
      `;return}if(o.status==="failed"){const oe=((ye=o.errorMessage)==null?void 0:ye.trim())||"Не удалось выполнить генерацию";ot.innerHTML=`
        <div class="studio-order-head">
          <strong class="studio-order-title">${p(o.title)}</strong>
          <span class="status-badge status-failed">Ошибка</span>
        </div>
        <div class="studio-order-error">${p(oe)}</div>
        <p class="studio-order-note">Средства автоматически возвращены на баланс</p>
      `;return}const z=!!(c&&(o.mediaType==="audio"||/\.(mp3|wav)$/i.test(c)||o.mode==="song"&&o.mediaType!=="video")),ae=!!(c&&!z&&(o.mediaType==="video"||/\.mp4$/i.test(c)||o.mode==="clip")),ne=c?c.startsWith("/api/media/")&&!c.includes("?download=1")?`${c}?download=1`:c:null,ee=z&&c&&ne?`
          <audio controls preload="metadata" src="${p(c)}" class="studio-order-media"></audio>
          <div class="studio-order-actions">
            <a href="${p(ne)}" download class="btn btn-subtle studio-order-btn">Скачать</a>
          </div>
        `:ae&&c&&ne?`
            <video controls playsinline preload="metadata" src="${p(c)}" class="studio-order-media"></video>
            <div class="studio-order-actions">
              <a href="${p(ne)}" download class="btn btn-subtle studio-order-btn">Скачать</a>
            </div>
          `:"",fe=o.resultText?`
        <div class="studio-order-text-preview">${p(o.resultText)}</div>
        <div class="studio-order-actions">
          <button type="button" class="btn btn-subtle studio-order-btn" data-studio-copy-order>Скопировать текст</button>
          <button type="button" class="btn btn-subtle studio-order-btn" data-studio-download-txt>Скачать .txt</button>
        </div>
      `:"";ot.innerHTML=`
      <div class="studio-order-head">
        <strong class="studio-order-title">${p(o.title)}</strong>
        <span class="status-badge status-ready">Готово</span>
      </div>
      ${ee}
      ${fe}
    `;const me=o.resultText??"";me&&((_e=ot.querySelector("[data-studio-copy-order]"))==null||_e.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(me),I("Текст скопирован")}catch{I("Не удалось скопировать текст")}}),(Te=ot.querySelector("[data-studio-download-txt]"))==null||Te.addEventListener("click",()=>{const oe=new Blob([me],{type:"text/plain;charset=utf-8"}),ue=URL.createObjectURL(oe),G=document.createElement("a");G.href=ue,G.download=`${(o.title||"zvukkadr").replace(/[\\/:*?"<>|]+/g,"_")}.txt`,document.body.appendChild(G),G.click(),G.remove(),URL.revokeObjectURL(ue)}))},An=r=>{const o=`order-${r.id}`,c=l.findIndex(S=>S.id===o);if(c===-1)return;const f=za(r,c+1);i(f),l[c]=f,je(),d===o&&Ia()},Ln=r=>{Tt(),na=r;const o=async()=>{if(!(It||na!==r))try{const{order:c}=await le.getOrderById(r);if(It||na!==r)return;Cs(c);const f=c;if(c.status==="ready"){Tt(),An(c),I(`Заказ «${c.title}» готов!`);return}if(c.status==="failed"){Tt(),Zs();return}f.providerName!=="manual"&&(_t=setTimeout(()=>{o()},3e3))}catch(c){if(It||na!==r)return;if(c instanceof xe&&(c.status===401||c.status===404)){Tt();return}_t=setTimeout(()=>{o()},3e3)}};_t=setTimeout(()=>{o()},3e3)},Mn=async()=>{var c;if(M)return;if(!U.user){e.onOpenAuth("login");return}const r=(be==null?void 0:be.value.trim())??"",o=Ni.safeParse({mode:H,prompt:r,params:{genre:E.genre,mood:E.mood,voice:E.voice,format:E.format}});if(!o.success){I(((c=o.error.issues[0])==null?void 0:c.message)??"Введите текст или описание идеи"),be==null||be.focus();return}M=!0,Tt(),rt&&(rt.disabled=!0),yt==null||yt.classList.add("is-active"),Qt&&(Qt.textContent="Отправка заказа в студию..."),ea&&(ea.textContent="40%"),xt&&(xt.style.width="40%");try{const f=await le.createOrder(o.data);Qt&&(Qt.textContent="Готово! Добавляем в студию..."),ea&&(ea.textContent="100%"),xt&&(xt.style.width="100%"),oa(f.user);const S=za(f.order,l.length+1);i(S),l.unshift(S),m="all",a.querySelectorAll("[data-lib-filter]").forEach(ae=>{const ne=ae.dataset.libFilter==="all";ae.classList.toggle("is-active",ne),ae.setAttribute("aria-selected",String(ne))}),lt(S.id,f.order.mode!=="poem"),f.order.mode==="poem"?sa("lyrics"):f.order.mode==="clip"?sa("video"):sa("cover"),ja("stage"),Cs(f.order);const z=f.order;(f.order.status==="pending"||f.order.status==="processing")&&z.providerName!=="manual"?Ln(f.order.id):f.order.status==="failed"&&Zs(),I(`Заказ «${S.title}» создан!`)}catch(f){f instanceof xe?f.status===401?e.onOpenAuth("login"):f.status===402&&f.insufficientBalance?e.onOpenTopup(f.insufficientBalance):I(f.message):I("Не удалось создать заказ. Попробуйте снова.")}finally{M=!1,rt&&(rt.disabled=!1),yt==null||yt.classList.remove("is-active"),xt&&(xt.style.width="0%")}};U.user&&le.getOrders().then(r=>{if(r.orders.length>0){const o=new Set(l.map(f=>f.id)),c=r.orders.map((f,S)=>{const z=za(f,S+10);return i(z),z}).filter(f=>!o.has(f.id));c.length>0&&(l.unshift(...c),je())}}).catch(()=>{}),ge==null||ge.addEventListener("click",r=>{const o=r.target,c=o.closest("[data-fav-id]");if(c){r.stopPropagation();const S=c.dataset.favId,z=l.find(ae=>ae.id===S);z&&(z.fav=!z.fav,je(),I(z.fav?`«${z.title}» добавлен в избранное`:`«${z.title}» убран из избранного`));return}const f=o.closest("[data-track-id]");if(f&&f.dataset.trackId){const S=f.dataset.trackId;S===d?aa():lt(S,!0),ja("stage")}}),ge==null||ge.addEventListener("keydown",r=>{if(r.key==="Enter"||r.key===" "){const c=r.target.closest("[data-track-id]");c&&c.dataset.trackId&&(r.preventDefault(),lt(c.dataset.trackId,!0))}}),a.querySelectorAll("[data-lib-filter]").forEach(r=>{r.addEventListener("click",()=>{const o=r.dataset.libFilter;(o==="all"||o==="video"||o==="fav")&&(m=o),a.querySelectorAll("[data-lib-filter]").forEach(c=>{const f=c===r;c.classList.toggle("is-active",f),c.setAttribute("aria-selected",String(f))}),je()})}),a.querySelectorAll("[data-stage-mode]").forEach(r=>{r.addEventListener("click",()=>{const o=r.dataset.stageMode;(o==="cover"||o==="video"||o==="lyrics")&&sa(o)})}),Re==null||Re.addEventListener("click",()=>{const{prev:r}=L();lt(r.id,y)}),ba==null||ba.addEventListener("click",()=>{const{next:r}=L();lt(r.id,y)}),se==null||se.addEventListener("click",aa),Ze==null||Ze.addEventListener("click",r=>{const c=r.target.closest("[data-lyric-time]");c&&(Me(Number(c.dataset.lyricTime)),y||Na())}),ya==null||ya.addEventListener("click",aa),xa==null||xa.addEventListener("click",()=>{const{prev:r}=L();lt(r.id,y)}),ka==null||ka.addEventListener("click",()=>{const{next:r}=L();lt(r.id,y)}),wa==null||wa.addEventListener("click",()=>Me(g-10)),_a==null||_a.addEventListener("click",()=>Me(g+10)),Gt==null||Gt.addEventListener("click",()=>{q=!q,Gt.classList.toggle("is-active",q),I(q?"Повтор трека включён":"Повтор трека выключен")}),it==null||it.addEventListener("click",()=>{Q=!Q,it.classList.toggle("is-active",Q),N.applyVolume()}),Kt==null||Kt.addEventListener("input",()=>{P=Number(Kt.value)/100,P>0&&Q&&(Q=!1,it==null||it.classList.remove("is-active")),N.applyVolume()});const Es=r=>{if(!ce)return 0;const o=ce.getBoundingClientRect();return o.width<=0?0:Math.min(1,Math.max(0,(r-o.left)/o.width))};ce==null||ce.addEventListener("pointerdown",r=>{B=!0,ce.setPointerCapture(r.pointerId);const o=Es(r.clientX);Me(o*k().duration)}),ce==null||ce.addEventListener("pointermove",r=>{const o=Es(r.clientX);Z=o;const c=ce.getBoundingClientRect(),f=Math.min(c.width-28,Math.max(28,o*c.width));nt&&(nt.style.left=`${f}px`,nt.textContent=Be(o*k().duration),nt.classList.add("is-visible")),B?Me(o*k().duration):wt()}),ce==null||ce.addEventListener("pointerup",()=>{B=!1}),ce==null||ce.addEventListener("pointerleave",()=>{B=!1,Z=null,nt==null||nt.classList.remove("is-visible"),wt()}),ce==null||ce.addEventListener("keydown",r=>{r.key==="ArrowLeft"?(r.preventDefault(),Me(g-5)):r.key==="ArrowRight"?(r.preventDefault(),Me(g+5)):r.key===" "&&(r.preventDefault(),aa())});const As=r=>{if(!Oe)return 0;const o=Oe.getBoundingClientRect();return o.width<=0?0:Math.min(1,Math.max(0,(r-o.left)/o.width))};let Ls=0,Fa=!1;we==null||we.addEventListener("pointerdown",r=>{const o=r.target;if(o.closest(".lane-toggle")||o.closest(".lane-meta"))return;K=!0,Ls=r.clientX,Fa=!1,we.setPointerCapture(r.pointerId);const c=As(r.clientX);Me(c*k().duration)}),we==null||we.addEventListener("pointermove",r=>{if(!K)return;Math.abs(r.clientX-Ls)>3&&(Fa=!0);const o=As(r.clientX);Me(o*k().duration)});const Pn=r=>{if(K&&(K=!1,!Fa)){const c=r.target.closest(".tl-clip[data-lane][data-clip-index]");if(c){const f=c.dataset.lane,S=Number(c.dataset.clipIndex);(f==="video"||f==="lyrics")&&Number.isInteger(S)&&S>=0&&(h={lane:f,index:S},qe(),Se())}}};we==null||we.addEventListener("pointerup",Pn),we==null||we.addEventListener("pointercancel",()=>{K=!1}),Sa==null||Sa.addEventListener("click",()=>{const r=k(),o=te(r);let c=(h==null?void 0:h.lane)==="video"?h.index:o.findIndex(ye=>g>=ye.start&&g<=ye.end);(c<0||c>=r.scenes.length)&&(c=0);const f=r.scenes[c],S=o[c];if(!f||!S)return;const z=Math.max(1,S.end-S.start);let ae=.5;g>S.start+1&&g<S.end-1&&(ae=Math.min(.85,Math.max(.15,(g-S.start)/z)));const ne=Math.max(2,f.weight),ee=Math.max(1,Math.round(ne*ae)),fe=Math.max(1,ne-ee),me=f.label.replace(/\s*\(\d+\)$/,"");r.scenes.splice(c,1,{label:`${me} (1)`,weight:ee},{label:`${me} (2)`,weight:fe}),h={lane:"video",index:c+1},A(),qe(),Se(),I("Сцена разрезана на два фрагмента")}),$a==null||$a.addEventListener("click",()=>{const r=k(),o=_(r),c=Math.max(0,Math.min(o.end-2,Math.round(g*10)/10));r.trimStart=c,r.trimEnd=o.end,g<c&&Me(c),A(),qe(),Se(),I(`Начало диапазона (In): ${Be(c)}`)}),Ca==null||Ca.addEventListener("click",()=>{const r=k(),o=_(r),c=Math.min(r.duration,Math.max(o.start+2,Math.round(g*10)/10));r.trimStart=o.start,r.trimEnd=c,g>c&&Me(c),A(),qe(),Se(),I(`Конец диапазона (Out): ${Be(c)}`)});const Ms=r=>{if(!h||h.lane!=="video")return;const o=k(),c=h.index,f=c+r;if(f<0||f>=o.scenes.length)return;const S=o.scenes[c],z=o.scenes[f];!S||!z||(o.scenes[c]=z,o.scenes[f]=S,h={lane:"video",index:f},A(),qe(),Se())};Ot==null||Ot.addEventListener("click",()=>Ms(-1)),qt==null||qt.addEventListener("click",()=>Ms(1)),Bt==null||Bt.addEventListener("click",()=>{if(!h)return;const r=k();if(h.lane==="video"){if(r.scenes.length<=1){I("Нельзя удалить последнюю сцену");return}r.scenes.splice(h.index,1)}else{if(r.lyrics.length<=1){I("Нельзя удалить последний титр");return}r.lyrics.splice(h.index,1),ta()}h=null,A(),qe(),Se(),I("Сегмент удалён")}),Ea==null||Ea.addEventListener("click",()=>{const r=k(),o=t.get(r.id);o&&(r.scenes=s(o.scenes),r.lyrics=n(o.lyrics)),r.trimStart=0,r.trimEnd=r.duration,h=null;const c=Za();delete c[r.id],rn(c),ta(),qe(),Se(),I("Монтаж трека сброшен к исходному")});const Ps=()=>{if(!h||!ze)return;const r=ze.value.trim();if(!r){I("Введите текст");return}const o=k();if(h.lane==="video"){const c=o.scenes[h.index];c&&(c.label=r)}else{const c=o.lyrics[h.index];c&&(c.text=r),ta()}A(),qe(),Se(),I("Изменения применены")};La==null||La.addEventListener("click",Ps),ze==null||ze.addEventListener("keydown",r=>{r.key==="Enter"&&(r.preventDefault(),Ps())}),Ma==null||Ma.addEventListener("click",()=>{h=null,qe()}),Xt==null||Xt.addEventListener("click",()=>{D=!D,Xt.classList.toggle("is-muted",!D),Oe==null||Oe.classList.toggle("is-dimmed",!D),I(D?"Визуальные эффекты клипа включены":"Визуальные эффекты клипа скрыты")}),Yt==null||Yt.addEventListener("click",()=>{ie=!ie,Yt.classList.toggle("is-muted",!ie),gt==null||gt.classList.toggle("is-dimmed",!ie),N.applyVolume(),I(ie?"Аудиодорожка включена":"Аудиодорожка отключена (Mute)")}),Jt==null||Jt.addEventListener("click",()=>{R=!R,Jt.classList.toggle("is-muted",!R),bt==null||bt.classList.toggle("is-dimmed",!R),Se(),I(R?"Субтитры на клипе включены":"Субтитры на клипе скрыты")}),a.querySelectorAll("[data-gen-mode]").forEach(r=>{r.addEventListener("click",()=>{const o=r.dataset.genMode;(o==="poem"||o==="song"||o==="clip")&&En(o)})}),a.querySelectorAll("[data-preset]").forEach(r=>{r.addEventListener("click",()=>{const o=r.dataset.preset,c=o?Wi[o]:void 0;c&&(be&&(be.value=c.prompt),He("genre",c.genre),He("mood",c.mood),He("voice",c.voice),He("format",c.format),kt(),I(`Шаблон «${c.genre} · ${c.voice}» загружен в редактор`))})}),Pa==null||Pa.addEventListener("click",()=>{be&&(be.value=fa[E.genre]??fa.Поп??"",kt(),I(`Сгенерирован черновик текста в жанре «${E.genre}»`))}),be==null||be.addEventListener("input",()=>{kt()}),a.querySelectorAll("#genreChips [data-genre]").forEach(r=>{r.addEventListener("click",()=>{r.dataset.genre&&He("genre",r.dataset.genre)})}),a.querySelectorAll("#moodChips [data-mood]").forEach(r=>{r.addEventListener("click",()=>{r.dataset.mood&&He("mood",r.dataset.mood)})}),a.querySelectorAll("#voiceToggle [data-voice]").forEach(r=>{r.addEventListener("click",()=>{r.dataset.voice&&He("voice",r.dataset.voice)})}),a.querySelectorAll("#videoFormatToggle [data-format]").forEach(r=>{r.addEventListener("click",()=>{r.dataset.format&&He("format",r.dataset.format)})}),rt==null||rt.addEventListener("click",()=>{Mn()}),a.querySelectorAll("[data-mobile-switch]").forEach(r=>{r.addEventListener("click",()=>{r.dataset.mobileSwitch&&ja(r.dataset.mobileSwitch)})});const Rs=()=>{Ba(),Se()};window.addEventListener("resize",Rs);let Os=performance.now();const qs=r=>{const o=Math.min(.1,(r-Os)/1e3);if(Os=r,y){const c=k(),f=_(c);g+=o,g>=f.end&&(q?(g=f.start,N.syncTime(g,c.bpm)):(g=f.end,$s())),Se(),wt()}v==="cover"?Cn(r):v==="video"&&Ss(r),O=requestAnimationFrame(qs)};return je(),Ia(),qa(),kt(),Ba(),O=requestAnimationFrame(qs),{setSearchQuery:r=>{u=r,je()},refreshConfig:()=>{kt();const r=b("#studioOperatorLink"),o=Fe(U.publicConfig.operatorTelegramUrl);r&&o&&(r.href=o)},destroy:()=>{It=!0,Tt(),cancelAnimationFrame(O),window.removeEventListener("resize",Rs),N.destroy()}}}const Ki={pending:"В очереди",processing:"В работе",ready:"Готово",failed:"Ошибка"},Xi={topup:"Пополнение",charge:"Списание",refund:"Возврат",admin_adjust:"Корректировка"};function Yi(a,e){let t="orders",s=[],n=[],i=!0,l="",d=null,m=!1,u=null;const v=()=>{u!==null&&(clearTimeout(u),u=null)},y=()=>s.some(R=>{const M=R;return(R.status==="pending"||R.status==="processing")&&M.providerName!=="manual"}),g=()=>{v(),!(m||!U.user||!y())&&(u=setTimeout(()=>{q()},4e3))},q=async()=>{if(!(m||!U.user))try{const R=await le.getOrders();if(m)return;s=R.orders,P()}catch{}finally{g()}},P=()=>{var h,O,H,E;if(m)return;const{user:R,authReady:M}=U;if(!M){a.innerHTML='<main class="page-main"><div class="card"><div class="empty-state">Загрузка профиля...</div></div></main>';return}if(!R){a.innerHTML=`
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
            <div class="stitch-profile-name">${p(R.displayName)}</div>
            <div class="stitch-profile-email">${p(R.email)}</div>
            <div class="stitch-profile-meta">
              <span>РЕГИСТРАЦИЯ: ${p(jt(R.createdAt))}</span>
              <span class="stitch-status-active"><i aria-hidden="true"></i> АКТИВЕН</span>
            </div>
          </section>

          <section class="stitch-balance-island" aria-label="Баланс">
            <div class="stitch-balance-head">
              <span>ТЕКУЩИЙ БАЛАНС</span>
              <span>RUB</span>
            </div>
            <div class="stitch-balance-value">${p(ve(R.balanceRub))}</div>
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

        ${l?`<div class="form-error">${p(l)}</div>`:""}

        <section class="card">
          ${i?'<div class="empty-state">Загрузка данных...</div>':t==="orders"?Q():D()}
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
    `;const Z=a.querySelector("#accountPasswordForm"),B=a.querySelector("#accPasswordStatus"),K=a.querySelector("#accPasswordSubmitBtn");Z==null||Z.addEventListener("submit",async k=>{if(k.preventDefault(),!B)return;B.style.display="none",B.style.color="",B.textContent="";const _=new FormData(Z),te=String(_.get("currentPassword")??""),A=String(_.get("newPassword")??""),L=String(_.get("confirmPassword")??"");if(A.length<8){B.textContent="Новый пароль должен содержать минимум 8 символов",B.style.display="block";return}if(A!==L){B.textContent="Новый пароль и подтверждение не совпадают",B.style.display="block";return}K&&(K.disabled=!0);try{await le.changePassword({currentPassword:te,newPassword:A}),Z.reset(),B.textContent="Пароль успешно обновлён",B.style.color="var(--success)",B.style.display="block",I("Пароль обновлён")}catch(N){B.textContent=N instanceof xe?N.message:"Не удалось обновить пароль",B.style.display="block"}finally{K&&(K.disabled=!1)}}),(H=a.querySelector("#accTopupBtn"))==null||H.addEventListener("click",()=>e.onOpenTopup()),(E=a.querySelector("#accTopupArrowBtn"))==null||E.addEventListener("click",()=>e.onOpenTopup()),a.querySelectorAll("[data-acc-tab]").forEach(k=>{k.addEventListener("click",()=>{const _=k.dataset.accTab;(_==="orders"||_==="transactions")&&(t=_,P())})}),a.querySelectorAll("[data-toggle-order]").forEach(k=>{k.addEventListener("click",()=>{const _=k.dataset.toggleOrder??null;d=d===_?null:_,P()})})},Q=()=>s.length===0?'<div class="empty-state">У вас пока нет заказов. Перейдите в <a href="/studio" data-link style="color: var(--gold);">Студию</a>, чтобы создать первый проект.</div>':`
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
            ${s.map(R=>{const M=R,Z=d===M.id,B=mn(M.resultUrl),K=M.status==="failed"&&!!M.errorMessage,h=!!(M.resultText||B||K),O=M.status==="processing"&&typeof M.progressPct=="number"&&M.progressPct>0?` · ${Math.round(M.progressPct)}%`:"",H=!!(B&&(M.mediaType==="audio"||/\.(mp3|wav)$/i.test(B))),E=!!(B&&!H&&(M.mediaType==="video"||/\.mp4$/i.test(B))),k=B?B.startsWith("/api/media/")&&!B.includes("?download=1")?`${B}?download=1`:B:null;return`
                  <tr>
                    <td style="white-space: nowrap; color: var(--text-secondary);">${p(jt(M.createdAt))}</td>
                    <td><span class="studio-tag is-accent">${p(la(M.mode))}</span></td>
                    <td>
                      <div style="font-weight: 600;">${p(M.title)}</div>
                      <div style="font-size: 12px; color: var(--text-muted); margin-top: 2px;">${p(M.prompt.slice(0,120))}${M.prompt.length>120?"…":""}</div>
                    </td>
                    <td style="font-family: var(--font-mono); white-space: nowrap;">${p(ve(M.costRub))}</td>
                    <td><span class="status-badge status-${p(M.status)}">${p(Ki[M.status])}${p(O)}</span></td>
                    <td>
                      ${h?`<button type="button" class="btn btn-subtle" data-toggle-order="${p(M.id)}">${Z?"Скрыть":"Открыть"}</button>`:'<span style="color: var(--text-muted); font-size: 12px;">Ожидается</span>'}
                    </td>
                  </tr>
                  ${Z&&h?`
                    <tr>
                      <td colspan="6" style="background: var(--bg-elevated);">
                        ${K&&M.errorMessage?`<div class="form-error" style="margin-bottom: 10px;">${p(M.errorMessage)}</div>`:""}
                        ${H&&B?`<audio controls preload="metadata" src="${p(B)}" style="width: 100%; margin-bottom: 10px;"></audio>`:""}
                        ${E&&B?`<video controls playsinline preload="metadata" src="${p(B)}" style="width: 100%; max-height: 360px; border-radius: 12px; margin-bottom: 10px; background: #000;"></video>`:""}
                        ${M.resultText?`<pre style="margin: 0 0 10px; white-space: pre-wrap; font-family: inherit; font-size: 13px; color: var(--text-primary);">${p(M.resultText)}</pre>`:""}
                        ${k?`<a href="${p(k)}" target="_blank" rel="noopener noreferrer" class="btn btn-gold" style="text-decoration: none;">Скачать файл</a>`:""}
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
            ${n.map(R=>{const M=R.amountKopeks>0?"+":"",Z=R.amountKopeks>=0?"var(--success)":"#FCA5A5";return`
                  <tr>
                    <td style="white-space: nowrap; color: var(--text-secondary);">${p(jt(R.createdAt))}</td>
                    <td>${p(Xi[R.type])}</td>
                    <td style="font-family: var(--font-mono); color: ${Z}; white-space: nowrap;">${M}${p(ve(R.amountRub))}</td>
                    <td style="font-family: var(--font-mono); white-space: nowrap;">${p(ve(R.balanceAfterRub))}</td>
                    <td style="color: var(--text-secondary);">${p(R.comment)}</td>
                  </tr>
                `}).join("")}
          </tbody>
        </table>
      </div>
    `;return(async()=>{if(!U.user){i=!1,P();return}i=!0,l="",P();try{const[R,M]=await Promise.all([le.getOrders(),le.getWalletTransactions()]);if(m)return;s=R.orders,n=M.transactions}catch(R){if(m)return;l=R instanceof xe?R.message:"Не удалось загрузить данные кабинета"}finally{m||(i=!1,P(),g())}})(),()=>{m=!0,v()}}const Ji=[{value:"pending",label:"В очереди"},{value:"processing",label:"В работе"},{value:"ready",label:"Готово"},{value:"failed",label:"Ошибка"}];function Qi(a,e){let t="settings",s=!1,n={usersCount:0,ordersCount:0,totalBalanceKopeks:0},i=[],l=[],d="",m=null,u=[],v=null,y=[],g=null,q="Напиши яркую песню про ночной город и огни проспекта",P="song";const Q=()=>{var h;a.innerHTML=`
      <main class="page-main">
        <div class="card" style="max-width: 520px; margin: 24px auto; text-align: center;">
          <h1 class="page-title" style="font-size: 22px;">Доступ запрещён</h1>
          <p class="page-subtitle">Эта страница доступна только администраторам сервиса.</p>
          <div>
            <button id="adminBackHomeBtn" type="button" class="btn btn-gold">На главную</button>
          </div>
        </div>
      </main>
    `,(h=a.querySelector("#adminBackHomeBtn"))==null||h.addEventListener("click",()=>{e("/")})},D=()=>{if(s)return;if(!U.authReady){a.innerHTML='<main class="page-main"><div class="card"><div class="empty-state">Проверка прав доступа...</div></div></main>';return}if(!U.user||U.user.role!=="admin"){Q();return}a.innerHTML=`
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
            <strong>${p(ve(n.totalBalanceKopeks/100))}</strong>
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
    `,a.querySelectorAll("[data-admin-tab]").forEach(O=>{O.addEventListener("click",()=>{const H=O.dataset.adminTab;H&&(t=H,K())})});const h=a.querySelector("#adminTabContent");h&&(t==="settings"?ie(h):t==="calculator"?R(h):t==="users"?M(h):t==="orders"?Z(h):B(h))},ie=h=>{var k;const O=U.publicConfig,H=O.generationMode??"stub",E={poem:"Стих",song:"Песня",clip:"Видеоклип"};h.innerHTML=`
      <h2 class="card-title">Настройки сайта</h2>
      <form id="adminSettingsForm" class="form-stack">
        <div class="grid-2">
          <div class="form-field">
            <label class="form-label" for="setBrandName">Название бренда (brandName)</label>
            <input id="setBrandName" name="brandName" class="form-input" value="${p(O.brandName)}" required />
          </div>
          <div class="form-field">
            <label class="form-label" for="setLegalEntity">Юр. лицо / владелец (legalEntity)</label>
            <input id="setLegalEntity" name="legalEntity" class="form-input" value="${p(O.legalEntity)}" required />
          </div>
        </div>
        <div class="grid-2">
          <div class="form-field">
            <label class="form-label" for="setContactEmail">Контактный Email</label>
            <input id="setContactEmail" name="contactEmail" type="email" class="form-input" value="${p(O.contactEmail)}" required />
          </div>
          <div class="form-field">
            <label class="form-label" for="setOperatorUrl">Telegram оператора (URL)</label>
            <input id="setOperatorUrl" name="operatorTelegramUrl" class="form-input" value="${p(O.operatorTelegramUrl)}" required />
          </div>
        </div>
        <div class="grid-2">
          <div class="form-field">
            <label class="form-label" for="setPaymentUrl">Ссылка на оплату (paymentUrl)</label>
            <input id="setPaymentUrl" name="paymentUrl" class="form-input" value="${p(O.paymentUrl)}" required />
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
          <textarea id="setPaymentHint" name="paymentHint" class="form-textarea" required>${p(O.paymentHint)}</textarea>
        </div>
        ${i.length>0?`
          <div class="form-field">
            <span class="form-label">Статус ИИ-провайдеров (.env)</span>
            <div class="provider-status-grid">
              ${i.map(_=>`
                <div class="provider-pill ${_.configured?"is-ok":"is-off"}">
                  <div class="provider-pill-meta">
                    <strong>${p(E[_.mode])}</strong>
                    <span>${p(_.label||_.provider)}</span>
                  </div>
                  <span class="provider-pill-badge">${_.configured?"Настроен":"Не задан в .env"}</span>
                </div>
              `).join("")}
            </div>
          </div>
        `:""}
        <div>
          <button type="submit" class="btn btn-gold">Сохранить настройки</button>
        </div>
      </form>
    `,(k=h.querySelector("#adminSettingsForm"))==null||k.addEventListener("submit",async _=>{var re;_.preventDefault();const te=new FormData(_.currentTarget),A=String(te.get("generationMode")??"stub"),L=A==="manual"||A==="ai_live"?A:"stub",N=ji.safeParse({brandName:String(te.get("brandName")??""),legalEntity:String(te.get("legalEntity")??""),contactEmail:String(te.get("contactEmail")??""),operatorTelegramUrl:String(te.get("operatorTelegramUrl")??""),paymentUrl:String(te.get("paymentUrl")??""),paymentHint:String(te.get("paymentHint")??"")});if(!N.success){I(((re=N.error.issues[0])==null?void 0:re.message)??"Проверьте поля");return}try{const b=await le.updateAdminSettings({...N.data,generationMode:L});Vs(b.config),I("Настройки сайта сохранены")}catch(b){I(b instanceof xe?b.message:"Ошибка сохранения")}})},R=h=>{const O=U.publicConfig.calculator,H=O.pricingMode??"per_word";h.innerHTML=`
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
              <option value="poem" ${P==="poem"?"selected":""}>Стих</option>
              <option value="song" ${P==="song"?"selected":""}>Песня</option>
              <option value="clip" ${P==="clip"?"selected":""}>Видеоклип</option>
            </select>
          </div>
          <div class="form-field">
            <label class="form-label" for="calcPreviewPrompt">Тестовый промпт</label>
            <textarea id="calcPreviewPrompt" class="form-textarea">${p(q)}</textarea>
          </div>
          <div id="adminCalcPreviewOutput" class="calc-box stitch-admin-calc-out"></div>
        </div>
      </div>
    `;const E=h.querySelector("#adminCalcForm"),k=h.querySelector("#calcPreviewMode"),_=h.querySelector("#calcPreviewPrompt"),te=h.querySelector("#adminCalcPreviewOutput"),A=()=>{if(!E||!te)return;const L=new FormData(E),re={pricingMode:String(L.get("pricingMode")??"per_word")==="fixed"?"fixed":"per_word",wordPrice:Number(L.get("wordPrice")??0)||0,minWords:Math.max(0,Math.floor(Number(L.get("minWords")??0)||0)),minOrderRub:Number(L.get("minOrderRub")??0)||0,maxOrderRub:Math.max(0,Number(L.get("maxOrderRub")??0)||0),coefPoem:Number(L.get("coefPoem")??0)||0,coefSong:Number(L.get("coefSong")??0)||0,coefClip:Number(L.get("coefClip")??0)||0,updatedAt:O.updatedAt};P=(k==null?void 0:k.value)||"song",q=(_==null?void 0:_.value)??"";const b=ns(q,P,re);te.innerHTML=`
        <div class="calc-head">
          <span class="calc-title">${p(la(P))}</span>
          <span class="calc-formula-badge">${p(b.formulaText)}</span>
        </div>
        <div class="calc-total-row">
          <span>Итого (${b.effectiveWords} сл.):</span>
          <strong class="calc-total-val">${p(ve(b.totalRub))}</strong>
        </div>
      `};E==null||E.addEventListener("input",A),E==null||E.addEventListener("change",A),k==null||k.addEventListener("change",A),_==null||_.addEventListener("input",A),A(),E==null||E.addEventListener("submit",async L=>{var b;L.preventDefault();const N=new FormData(E),re=Fi.safeParse({pricingMode:String(N.get("pricingMode")??"per_word"),wordPrice:Number(N.get("wordPrice")),minWords:Number(N.get("minWords")),minOrderRub:Number(N.get("minOrderRub")),maxOrderRub:Number(N.get("maxOrderRub")??0),coefPoem:Number(N.get("coefPoem")),coefSong:Number(N.get("coefSong")),coefClip:Number(N.get("coefClip"))});if(!re.success){I(((b=re.error.issues[0])==null?void 0:b.message)??"Проверьте числа");return}try{await le.updateAdminCalculator(re.data),await Yn(),I("Настройки калькулятора обновлены")}catch(Le){I(Le instanceof xe?Le.message:"Ошибка сохранения")}})},M=h=>{var O,H,E;h.innerHTML=`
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
            ${l.length===0?'<tr><td colspan="6" class="empty-state">Пользователи не найдены</td></tr>':l.map(k=>`
                  <tr>
                    <td><strong>${p(k.displayName)}</strong></td>
                    <td>${p(k.email)}</td>
                    <td><span class="studio-tag ${k.role==="admin"?"is-accent":""}">${p(k.role)}</span></td>
                    <td style="font-family: var(--font-mono); color: var(--gold);">${p(ve(k.balanceRub))}</td>
                    <td style="color: var(--text-secondary); white-space: nowrap;">${p(jt(k.createdAt))}</td>
                    <td>
                      <button type="button" class="btn btn-subtle" data-pick-user="${p(k.id)}">Изменить баланс</button>
                    </td>
                  </tr>
                `).join("")}
          </tbody>
        </table>
      </div>
    `,(O=h.querySelector("#adminUserSearchForm"))==null||O.addEventListener("submit",async k=>{k.preventDefault();const _=h.querySelector("#adminUserSearchInput");d=(_==null?void 0:_.value.trim())??"",await K()}),h.querySelectorAll("[data-pick-user]").forEach(k=>{k.addEventListener("click",()=>{const _=k.dataset.pickUser;m=l.find(te=>te.id===_)??null,D()})}),(H=h.querySelector("#cancelBalanceAdjustBtn"))==null||H.addEventListener("click",()=>{m=null,D()}),(E=h.querySelector("#adminBalanceForm"))==null||E.addEventListener("submit",async k=>{var A;if(k.preventDefault(),!m)return;const _=new FormData(k.currentTarget),te=Ui.safeParse({amountRub:Number(_.get("amountRub")),comment:String(_.get("comment")??"")});if(!te.success){I(((A=te.error.issues[0])==null?void 0:A.message)??"Проверьте сумму и комментарий");return}try{await le.adjustUserBalance(m.id,te.data),m=null,I("Баланс пользователя обновлён"),await K()}catch(L){I(L instanceof xe?L.message:"Ошибка корректировки")}})},Z=h=>{var _,te;h.innerHTML=`
      <h2 class="card-title">Заказы пользователей (${u.length})</h2>

      ${v?`
        <form id="adminOrderEditForm" class="card" style="background: var(--bg-elevated); padding: 14px;">
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px;">
            <strong>Редактирование заказа: ${p(v.title)}</strong>
            <button id="cancelOrderEditBtn" type="button" class="btn btn-subtle">Отмена</button>
          </div>
          <div class="form-field">
            <label class="form-label" for="ordStatus">Статус</label>
            <select id="ordStatus" name="status" class="form-select">
              ${Ji.map(A=>`<option value="${A.value}" ${(v==null?void 0:v.status)===A.value?"selected":""}>${A.label}</option>`).join("")}
            </select>
          </div>
          <label id="ordRefundOnFailWrap" class="form-checkbox-row">
            <input id="ordRefundOnFail" name="refundOnFail" type="checkbox" />
            <span>Вернуть средства пользователю на баланс при статусе «Ошибка»</span>
          </label>
          <div class="form-field">
            <label class="form-label" for="ordResultText">Текст результата (resultText)</label>
            <textarea id="ordResultText" name="resultText" class="form-textarea">${p(v.resultText??"")}</textarea>
          </div>
          <div class="form-field">
            <label class="form-label" for="ordResultUrl">Ссылка на файл (resultUrl)</label>
            <input id="ordResultUrl" name="resultUrl" class="form-input" value="${p(v.resultUrl??"")}" placeholder="https://..." />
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
            ${u.length===0?'<tr><td colspan="7" class="empty-state">Заказов пока нет</td></tr>':u.map(A=>{const L=A,N=L.status==="failed"&&L.errorMessage?`<div style="font-size: 11.5px; color: var(--accent-red); margin-top: 4px;">${p(L.errorMessage.slice(0,120))}${L.errorMessage.length>120?"…":""}</div>`:"";return`
                  <tr>
                    <td style="white-space: nowrap; color: var(--text-secondary);">${p(jt(L.createdAt))}</td>
                    <td>${p(L.userEmail??L.userId)}</td>
                    <td><span class="studio-tag is-accent">${p(la(L.mode))}</span></td>
                    <td style="max-width: 280px;">
                      <div style="font-weight: 600;">${p(L.title)}</div>
                      <div style="font-size: 12px; color: var(--text-muted);">${p(L.prompt.slice(0,100))}${L.prompt.length>100?"…":""}</div>
                      ${N}
                    </td>
                    <td style="font-family: var(--font-mono); white-space: nowrap;">${p(ve(L.costRub))}</td>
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
    `,h.querySelectorAll("[data-edit-order]").forEach(A=>{A.addEventListener("click",()=>{const L=A.dataset.editOrder;v=u.find(N=>N.id===L)??null,D()})}),h.querySelectorAll("[data-retry-order]").forEach(A=>{A.addEventListener("click",async()=>{const L=A.dataset.retryOrder;if(L){A.disabled=!0;try{await le.retryAdminOrder(L),I("Заказ поставлен на повторную генерацию"),await K()}catch(N){A.disabled=!1,I(N instanceof xe?N.message:"Не удалось повторить заказ")}}})}),(_=h.querySelector("#cancelOrderEditBtn"))==null||_.addEventListener("click",()=>{v=null,D()});const O=h.querySelector("#ordStatus"),H=h.querySelector("#ordRefundOnFail"),E=h.querySelector("#ordRefundOnFailWrap"),k=()=>{if(!v||!O||!H)return;const A=O.value==="failed"&&v.status!=="failed"&&v.costKopeks>0;H.disabled=!A,A||(H.checked=!1),E&&(E.style.opacity=A?"1":"0.55")};O==null||O.addEventListener("change",k),k(),(te=h.querySelector("#adminOrderEditForm"))==null||te.addEventListener("submit",async A=>{var De;if(A.preventDefault(),!v)return;const L=A.currentTarget,N=new FormData(L),re=String(N.get("resultText")??"").trim(),b=String(N.get("resultUrl")??"").trim(),Le=!!(H&&!H.disabled&&H.checked),ge=Di.safeParse({status:String(N.get("status")??"pending"),resultText:re||null,resultUrl:b||null});if(!ge.success){I(((De=ge.error.issues[0])==null?void 0:De.message)??"Проверьте поля заказа");return}try{await le.updateAdminOrder(v.id,{...ge.data,refundOnFail:Le}),v=null,I("Заказ обновлён"),await K()}catch(Ve){I(Ve instanceof xe?Ve.message:"Ошибка обновления заказа")}})},B=h=>{var O,H;h.innerHTML=`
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
            ${y.length===0?'<tr><td colspan="4" class="empty-state">Вопросов пока нет</td></tr>':y.map(E=>`
                  <tr>
                    <td style="font-family: var(--font-mono);">${E.sortOrder}</td>
                    <td>
                      <strong>${p(E.question)}</strong>
                      <div style="font-size: 12px; color: var(--text-muted); margin-top: 2px;">${p(E.answer.slice(0,110))}${E.answer.length>110?"…":""}</div>
                    </td>
                    <td>${E.isPublished?"Опубликован":"Скрыт"}</td>
                    <td style="white-space: nowrap;">
                      <button type="button" class="btn btn-subtle" data-edit-faq="${p(E.id)}">Изм.</button>
                      <button type="button" class="btn btn-subtle" style="color: #FCA5A5;" data-del-faq="${p(E.id)}">Удалить</button>
                    </td>
                  </tr>
                `).join("")}
          </tbody>
        </table>
      </div>
    `,(O=h.querySelector("#cancelFaqEditBtn"))==null||O.addEventListener("click",()=>{g=null,D()}),h.querySelectorAll("[data-edit-faq]").forEach(E=>{E.addEventListener("click",()=>{const k=E.dataset.editFaq;g=y.find(_=>_.id===k)??null,D()})}),h.querySelectorAll("[data-del-faq]").forEach(E=>{E.addEventListener("click",async()=>{const k=E.dataset.delFaq;if(k)try{await le.deleteAdminFaq(k),I("Вопрос удалён"),await K()}catch(_){I(_ instanceof xe?_.message:"Ошибка удаления")}})}),(H=h.querySelector("#adminFaqForm"))==null||H.addEventListener("submit",async E=>{var L,N;E.preventDefault();const k=E.currentTarget,_=new FormData(k),te=((L=k.querySelector("#faqPublished"))==null?void 0:L.checked)===!0,A=Vi.safeParse({question:String(_.get("question")??""),answer:String(_.get("answer")??""),sortOrder:Number(_.get("sortOrder")??10),isPublished:te});if(!A.success){I(((N=A.error.issues[0])==null?void 0:N.message)??"Проверьте поля FAQ");return}try{g?(await le.updateAdminFaq(g.id,A.data),I("Вопрос обновлён")):(await le.createAdminFaq(A.data),I("Вопрос добавлен")),g=null,await K()}catch(re){I(re instanceof xe?re.message:"Ошибка сохранения FAQ")}})},K=async()=>{if(s||!U.user||U.user.role!=="admin"){D();return}try{const h=await le.getAdminOverview();if(s)return;if(n=h.stats,i=h.providers??[],Vs(h.config),t==="users"){const O=await le.getAdminUsers(d);s||(l=O.users)}else if(t==="orders"){const O=await le.getAdminOrders();s||(u=O.orders)}else if(t==="faq"){const O=await le.getAdminFaq();s||(y=O.items)}}catch(h){s||I(h instanceof xe?h.message:"Ошибка загрузки админ-данных")}D()};return K(),()=>{s=!0}}function er(a,e={}){let t=e.initialTab??"login",s="",n=!1;const i=()=>{a.innerHTML="",document.removeEventListener("keydown",l)},l=m=>{m.key==="Escape"&&i()};document.addEventListener("keydown",l);const d=()=>{var u,v;a.innerHTML=`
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
    `,(u=a.querySelector("#closeAuthModalBtn"))==null||u.addEventListener("click",i),(v=a.querySelector("#authModalBackdrop"))==null||v.addEventListener("click",y=>{y.target===y.currentTarget&&i()}),a.querySelectorAll("[data-auth-tab]").forEach(y=>{y.addEventListener("click",()=>{const g=y.dataset.authTab;(g==="login"||g==="register")&&(t=g,s="",d())})}),a.querySelectorAll("a[data-link]").forEach(y=>{y.addEventListener("click",()=>{i()})});const m=a.querySelector("#authForm");m==null||m.addEventListener("submit",async y=>{var Q,D,ie,R,M;if(y.preventDefault(),n)return;s="";const g=new FormData(m),q=String(g.get("email")??"").trim(),P=String(g.get("password")??"");if(t==="login"){const Z=Ii.safeParse({email:q,password:P});if(!Z.success){s=((Q=Z.error.issues[0])==null?void 0:Q.message)??"Проверьте поля формы",d();return}n=!0,d();try{const B=await le.login(Z.data);oa(B.user),I(`Добро пожаловать, ${B.user.displayName}!`),i(),(D=e.onSuccess)==null||D.call(e)}catch(B){n=!1,s=B instanceof xe?B.message:"Ошибка авторизации",d()}}else{const Z=String(g.get("displayName")??"").trim(),B=((ie=m.querySelector("#authAcceptLegal"))==null?void 0:ie.checked)===!0,K=Bi.safeParse({email:q,password:P,displayName:Z,acceptLegal:B});if(!K.success){s=((R=K.error.issues[0])==null?void 0:R.message)??"Проверьте поля формы",d();return}n=!0,d();try{const h=await le.register(K.data);oa(h.user),I(`Аккаунт создан! Добро пожаловать, ${h.user.displayName}`),i(),(M=e.onSuccess)==null||M.call(e)}catch(h){n=!1,s=h instanceof xe?h.message:"Ошибка регистрации",d()}}})};d()}const tr=[{id:"f1",question:"Как рассчитывается стоимость генерации?",answer:"Стоимость считается по формуле X × Кг = Y, где X — количество слов в вашем промпте (с учётом минимального порога), а Кг — коэффициент выбранного формата: стих, песня или видеоклип.",sortOrder:1,isPublished:!0},{id:"f2",question:"Как пополнить баланс на платформе?",answer:"Нажмите «+ Пополнить» в шапке или в личном кабинете, перейдите по защищённой ссылке оплаты и после подтверждения баланс обновится.",sortOrder:2,isPublished:!0},{id:"f3",question:"Чем отличаются режимы «Стих», «Песня» и «Видеоклип»?",answer:"«Стих» создаёт текст с ритмом и рифмой, «Песня» — готовый аудиомикс с вокалом и аранжировкой, а «Видеоклип» добавляет видеоряд и синхронизированные титры.",sortOrder:3,isPublished:!0},{id:"f4",question:"Сколько времени занимает обработка заказа?",answer:"Обычно генерация занимает от 30 секунд до нескольких минут. Готовый материал сразу появляется в Личном кабинете и в библиотеке Студии.",sortOrder:4,isPublished:!0},{id:"f5",question:"Можно ли скорректировать результат или уточнить параметры?",answer:"Да, в Студии доступна монтажная лента для подрезки и редактирования клипа, а также кнопка вызова оператора в Telegram.",sortOrder:5,isPublished:!0},{id:"f6",question:"Где хранятся мои заказы и история списаний?",answer:"Все созданные проекты и операции по балансу сохраняются в вашем Личном кабинете во вкладках «История заказов» и «Пополнения и списания».",sortOrder:6,isPublished:!0}];function ar(a){let e=[],t=!0,s=null,n=!1;const i=()=>{if(n)return;const{publicConfig:d}=U,m=Fe(d.operatorTelegramUrl);a.innerHTML=`
      <main class="stitch-faq-main">
        <h1 class="stitch-faq-h1">Частые<br/>вопросы</h1>

        

        <div class="stitch-faq-grid">
          <div class="stitch-faq-col-left">
            ${t?'<div class="empty-state">Загрузка вопросов...</div>':e.length===0?'<div class="empty-state">Список вопросов пока пуст.</div>':`
                <div class="stitch-faq-list">
                  ${e.map((u,v)=>{const y=s===u.id,g=String(v+1).padStart(2,"0");return`
                        <article class="stitch-faq-item ${y?"is-open":""}">
                          <button type="button" class="stitch-faq-trigger" data-faq-id="${p(u.id)}" aria-expanded="${String(y)}">
                            <span class="stitch-faq-num">${g}</span>
                            <span class="stitch-faq-q">${p(u.question)}</span>
                            <span class="stitch-faq-sign" aria-hidden="true">${y?"−":"+"}</span>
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
    `,a.querySelectorAll("[data-faq-id]").forEach(u=>{u.addEventListener("click",()=>{const v=u.dataset.faqId??null;s=s===v?null:v,i()})})};return(async()=>{var d,m;try{const u=await le.getPublicFaq();if(n)return;e=u.items,s=((d=e[0])==null?void 0:d.id)??null}catch{if(n)return;e=tr,s=((m=e[0])==null?void 0:m.id)??null}finally{n||(t=!1,i())}})(),()=>{n=!0}}const sr=`
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`,nr=`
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
`;function on(a,e,t){const s=a.createShader(e);return s?(a.shaderSource(s,t),a.compileShader(s),a.getShaderParameter(s,a.COMPILE_STATUS)?s:(a.deleteShader(s),null)):null}function ir(a){var ht;if(typeof window>"u"||typeof document>"u")return()=>{};a.querySelectorAll(".stitch-hero-aura-canvas, .stitch-hero-aura-fallback").forEach(Y=>Y.remove());const e=document.createElement("canvas");e.className="stitch-hero-aura-canvas",e.setAttribute("aria-hidden","true"),a.insertBefore(e,a.firstChild);const t=e.getContext("webgl",{alpha:!0,antialias:!0,premultipliedAlpha:!0,powerPreference:"high-performance"});if(!t){e.remove();const Y=document.createElement("div");return Y.className="stitch-hero-aura-fallback",Y.setAttribute("aria-hidden","true"),a.insertBefore(Y,a.firstChild),()=>Y.remove()}const s=on(t,t.VERTEX_SHADER,sr),n=on(t,t.FRAGMENT_SHADER,nr);if(!s||!n)return e.remove(),()=>{};const i=t.createProgram();if(!i)return e.remove(),()=>{};if(t.attachShader(i,s),t.attachShader(i,n),t.linkProgram(i),!t.getProgramParameter(i,t.LINK_STATUS))return e.remove(),()=>{};const l=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,l),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),t.STATIC_DRAW);const d=t.getAttribLocation(i,"aPos");t.enableVertexAttribArray(d),t.vertexAttribPointer(d,2,t.FLOAT,!1,0,0);const m=t.getUniformLocation(i,"uTime"),u=t.getUniformLocation(i,"uIntro"),v=t.getUniformLocation(i,"uDarkMix"),y=t.getUniformLocation(i,"uResolution"),g=t.getUniformLocation(i,"uPointer"),q=t.getUniformLocation(i,"uPointerActive"),P=t.getUniformLocation(i,"uPulsePos"),Q=t.getUniformLocation(i,"uPulse");let D=Ut()==="dark"?1:0,ie=D,R=.5,M=.5,Z=.5,B=.5,K=0,h=0,O=.5,H=.5,E=0,k=!0,_=!document.hidden,te=!1,A=0,L=performance.now();const N=L,re=((ht=window.matchMedia)==null?void 0:ht.call(window,"(prefers-reduced-motion: reduce)").matches)??!1,b=()=>{const Y=e.getBoundingClientRect(),se=Math.min(window.devicePixelRatio||1,2),ke=Math.max(2,Math.floor(Y.width*se)),Re=Math.max(2,Math.floor(Y.height*se));(e.width!==ke||e.height!==Re)&&(e.width=ke,e.height=Re)},Le=(Y,se)=>{const ke=e.getBoundingClientRect();if(ke.width<=0||ke.height<=0)return null;const Re=(Y-ke.left)/ke.width,zt=1-(se-ke.top)/ke.height;return[Math.max(0,Math.min(1,Re)),Math.max(0,Math.min(1,zt))]},ge=Y=>{if(re)return;const se=Le(Y.clientX,Y.clientY);se&&(R=se[0],M=se[1],K=1)},De=()=>{K=0,R=.5,M=.5},Ve=Y=>{if(re)return;const se=Le(Y.clientX,Y.clientY);se&&(O=se[0],H=se[1],E=1,R=se[0],M=se[1],K=1)},Pt=()=>{D=Ut()==="dark"?1:0,re&&at(performance.now())},at=Y=>{const se=Math.min((Y-L)*.001,.05);L=Y;const ke=(Y-N)*.001;ie+=(D-ie)*Math.min(1,se*8),Z+=(R-Z)*Math.min(1,se*7),B+=(M-B)*Math.min(1,se*7),h+=(K-h)*Math.min(1,se*4),E=Math.max(0,E-se*1.15);const Re=re?1:Math.min(ke/1.15,1);t.viewport(0,0,e.width,e.height),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.useProgram(i),t.uniform1f(m,re?.8:ke),t.uniform1f(u,Re),t.uniform1f(v,ie),t.uniform2f(y,e.width,e.height),t.uniform2f(g,Z,B),t.uniform1f(q,h),t.uniform2f(P,O,H),t.uniform1f(Q,E),t.drawArrays(t.TRIANGLES,0,6)},Rt=Y=>{if(te||!k||!_||re){A=0;return}at(Y),A=requestAnimationFrame(Rt)},ut=()=>{te||A||!k||!_||re||(L=performance.now(),A=requestAnimationFrame(Rt))},mt=()=>{_=!document.hidden,_&&ut()},pt=new ResizeObserver(()=>{b(),re&&at(performance.now())});pt.observe(e);const ft=new IntersectionObserver(Y=>{var se;k=!!((se=Y[0])!=null&&se.isIntersecting),k&&ut()},{threshold:.01});return ft.observe(a),window.addEventListener("pointermove",ge,{passive:!0}),window.addEventListener("pointerdown",Ve,{passive:!0}),document.addEventListener("pointerleave",De,{passive:!0}),document.addEventListener("visibilitychange",mt),window.addEventListener(Wa,Pt),b(),at(performance.now()),ut(),()=>{var Y;te=!0,A&&cancelAnimationFrame(A),pt.disconnect(),ft.disconnect(),window.removeEventListener("pointermove",ge),window.removeEventListener("pointerdown",Ve),document.removeEventListener("pointerleave",De),document.removeEventListener("visibilitychange",mt),window.removeEventListener(Wa,Pt),e.remove();try{t.deleteBuffer(l),t.deleteProgram(i),t.deleteShader(s),t.deleteShader(n),(Y=t.getExtension("WEBGL_lose_context"))==null||Y.loseContext()}catch{}}}function rr(a){let e=!1,t="song",s="Бодрый синти-поп трек про ночной мегаполис",n=null;const i=()=>{const m=a.querySelector("#landingCalcMount");if(!m)return;const u=U.publicConfig.calculator,v=ns(s,t,u);m.innerHTML=`<span class="stitch-calc-formula">${p(v.formulaText)}</span>`},l=()=>{const m=a.querySelector("#landingTariffsMount");if(!m)return;const u=U.publicConfig.calculator,v=u.pricingMode==="fixed",y=g=>v?ve(g):`от ${ve(Math.max(u.minOrderRub,u.minWords*u.wordPrice*g))}`;m.innerHTML=`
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
    `};return(()=>{if(e)return;const{publicConfig:m}=U,u=Fe(m.operatorTelegramUrl),v=p(m.brandName);a.innerHTML=`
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
          <div class="stitch-mono-label">${v} · 2026</div>
          <div class="stitch-operator-row">
            <h3 class="stitch-operator-title">Нужна помощь с промтом?</h3>
            ${u?`<a href="${p(u)}" target="_blank" rel="noopener noreferrer" class="btn-pill btn-pill-outline">Позвать оператора в Telegram</a>`:'<a href="/faq" data-link class="btn-pill btn-pill-outline">Перейти в FAQ</a>'}
          </div>
        </section>
      </main>
    `,l(),i(),a.querySelectorAll("[data-landing-mode]").forEach(q=>{q.addEventListener("click",()=>{const P=q.dataset.landingMode;P&&(t=P,a.querySelectorAll("[data-landing-mode]").forEach(Q=>{Q.classList.toggle("is-selected",Q.dataset.landingMode===P)}),i())})});const y=a.querySelector("#landingCalcPrompt");y==null||y.addEventListener("input",()=>{s=y.value,i()});const g=a.querySelector(".stitch-hero");g&&(n==null||n(),n=ir(g))})(),{refreshConfig:()=>{l(),i()},destroy:()=>{e=!0,n==null||n(),n=null}}}function Ha(a,e){const{publicConfig:t}=U,s=t.brandName.trim(),n=t.legalEntity.trim(),i=p(s),l=p(n),m=n.length>0&&n.toLowerCase()!==s.toLowerCase()?`${i} · ${l}`:i,u=p(t.contactEmail),v=Fe(t.operatorTelegramUrl),y=v?`<a href="${p(v)}" target="_blank" rel="noopener noreferrer">${p(v)}</a>`:"Telegram оператора",g={terms:"Пользовательское соглашение",privacy:"Политика конфиденциальности",cookies:"Политика использования файлов cookie"},q=(Q,D)=>`<a href="/legal/${Q}" data-link class="page-tab-btn ${Q===e?"is-active":""}" style="display: inline-flex; align-items: center; text-decoration: none;">${D}</a>`,P=e==="terms"?`
        <h2>1. Общие положения</h2>
        <p>Настоящее Пользовательское соглашение регулирует порядок использования онлайн-сервиса <strong>${i}</strong> (далее — «Сервис»), предоставляемого <strong>${l}</strong>.</p>
        <p>Регистрируясь в Сервисе или оформляя заказ на генерацию стихов, песен или видеоклипов, пользователь подтверждает принятие условий настоящего Соглашения в полном объёме.</p>

        <h2>2. Предмет соглашения и порядок расчёта стоимости</h2>
        <p>Сервис предоставляет пользователю доступ к инструментам создания текстовых, музыкальных и видеоматериалов по описанию (промпту).</p>
        <p>Ориентировочная стоимость заказа рассчитывается в студии автоматически до подтверждения: по формуле <strong>X × Кг = Y</strong> (где X — количество слов в промпте с учётом минимального порога, а Кг — коэффициент режима «Стих», «Песня», «Видеоклип») либо по фиксированному тарифу режима, указанному в интерфейсе. Окончательная сумма списания фиксируется сервером в момент создания заказа.</p>

        <h2>3. Порядок оплаты и возврата денежных средств</h2>
        <p>Оплата заказов осуществляется с внутреннего баланса пользователя в российских рублях. При недостаточном балансе пользователь может пополнить его через платёжную форму или обратившись к оператору (${y}).</p>
        <p>Возврат неиспользованного остатка денежных средств на балансе, а также возврат по ошибочным или дублирующим списаниям осуществляется по обращению пользователя в службу поддержки на адрес <a href="mailto:${u}">${u}</a> или через ${y} с указанием email аккаунта, даты и суммы операции. Средства по неисполненным заказам (при техническом сбое со статусом «Ошибка») возвращаются на внутренний баланс или по исходным платёжным реквизитам в течение 3–10 рабочих дней.</p>

        <h2>4. Интеллектуальная собственность и ответственность</h2>
        <p>Пользователь обязуется не использовать Сервис для создания материалов, нарушающих законодательство РФ и права третьих лиц. Администрация Сервиса оставляет за собой право приостановить обслуживание при нарушении условий Соглашения.</p>

        <h2>5. Контакты</h2>
        <p>По всем вопросам работы Сервиса вы можете обратиться по адресу <a href="mailto:${u}">${u}</a> или через ${y}.</p>
      `:e==="privacy"?`
        <h2>1. Какие данные мы собираем</h2>
        <p>Сервис <strong>${i}</strong> (${l}) обрабатывает минимально необходимый объём персональных данных: адрес электронной почты, отображаемое имя, хеш пароля, историю заказов и операций по балансу.</p>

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
        <p>Пользователь вправе запросить уточнение или удаление своих персональных данных, направив обращение на <a href="mailto:${u}">${u}</a> или оператору (${y}).</p>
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
          <h1 class="page-title">${p(g[e])}</h1>
          <p class="page-subtitle">${m}</p>
        </div>
        <a href="/studio" data-link class="btn btn-ghost">Вернуться в студию</a>
      </div>

      <nav class="legal-nav" aria-label="Юридические документы">
        ${q("terms","Пользовательское соглашение")}
        ${q("privacy","Политика конфиденциальности")}
        ${q("cookies","Политика cookie")}
      </nav>

      <article class="card legal-article">
        ${P}
      </article>
    </main>
  `}Wn();Un(document);const kn=document.getElementById("app");if(!kn)throw new Error("Root #app element not found");kn.innerHTML=`
  <div class="studio-shell">
    <div id="headerMount"></div>
    <div id="viewMount" style="display: flex; flex-direction: column; flex: 1; min-height: 0;"></div>
    <div id="footerMount"></div>
  </div>
  <div id="cookieMount"></div>
  <div id="modalMount"></div>
  <div id="toast" class="toast" role="status" aria-live="polite"></div>
`;const or=document.getElementById("headerMount"),Ie=document.getElementById("viewMount"),lr=document.getElementById("footerMount"),cr=document.getElementById("cookieMount"),wn=document.getElementById("modalMount");let Ge=null,ra=null,Je=null,Ft=null,ln,cn=!1;const _n=a=>{var t;const e=((t=a.split("?")[0])==null?void 0:t.split("#")[0])||"/";return e.length>1&&e.endsWith("/")?e.slice(0,-1):e},as=(a="login")=>{er(wn,{initialTab:a})},ss=(a={})=>{ni(wn,a)},Tn=()=>{si(or,{onOpenAuth:as,onOpenTopup:()=>ss(),onNavigate:cs,onSearchInput:a=>{U.studioSearchQuery=a,Je==null||Je.setSearchQuery(a)}}),Qn(lr)},Zt=a=>{switch(ra&&(ra(),ra=null),Ge&&(Ge(),Ge=null),Je=null,Ft=null,U.currentPath=a,Tn(),a){case"/":{const e=rr(Ie);Ft=e,Ge=e.destroy;break}case"/studio":{const e=Gi(Ie,{onOpenAuth:as,onOpenTopup:t=>ss(t?{requiredKopeks:t.requiredKopeks,balanceKopeks:t.balanceKopeks,paymentUrl:t.paymentUrl}:{})});U.studioSearchQuery&&e.setSearchQuery(U.studioSearchQuery),Je=e,Ge=e.destroy;break}case"/account":{Ge=Yi(Ie,{onOpenAuth:as,onOpenTopup:()=>ss()});break}case"/faq":{Ge=ar(Ie);break}case"/admin":{Ge=Qi(Ie,cs);break}case"/legal/terms":{Ha(Ie,"terms");break}case"/legal/privacy":{Ha(Ie,"privacy");break}case"/legal/cookies":{Ha(Ie,"cookies");break}default:{Ie.innerHTML=`
        <main class="page-main">
          <div class="card" style="max-width: 520px; margin: 24px auto; text-align: center;">
            <h1 class="page-title" style="font-size: 24px;">Страница не найдена</h1>
            <p class="page-subtitle">Запрошенный адрес не существует.</p>
            <div>
              <a href="/studio" data-link class="btn btn-gold" style="text-decoration: none;">Перейти в студию</a>
            </div>
          </div>
        </main>
      `;break}}ra=Vn(Ie)},ls=()=>{{const a=window.location.hash.replace(/^#/,"");return _n(a||"/")}};function cs(a){const e=_n(a);if(e===U.currentPath){window.scrollTo({top:0,behavior:"smooth"});return}window.location.hash=`#${e}`,Zt(e),window.scrollTo({top:0})}document.addEventListener("click",a=>{const e=a.target,t=e==null?void 0:e.closest("a[data-link]");if(!t||a.metaKey||a.ctrlKey||a.shiftKey||a.altKey||t.target==="_blank")return;const s=t.getAttribute("href");!s||!s.startsWith("/")||(a.preventDefault(),cs(s))});window.addEventListener("popstate",()=>{Zt(ls())});window.addEventListener("hashchange",()=>{const a=ls();a!==U.currentPath&&Zt(a)});Xn(a=>{var s;Tn(),Je==null||Je.refreshConfig(),Ft==null||Ft.refreshConfig();const e=((s=a.user)==null?void 0:s.id)??null;(e!==ln||a.authReady!==cn)&&(ln=e,cn=a.authReady,(a.currentPath==="/account"||a.currentPath==="/admin")&&Zt(a.currentPath))});Gn(cr);Zt(ls());U.authReady=!0;
