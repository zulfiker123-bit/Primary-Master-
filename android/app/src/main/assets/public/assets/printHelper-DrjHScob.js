const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/jspdf.es.min-ClSUyz0t.js","assets/rolldown-runtime-XKyaHtl9.js","assets/index-0nbCldbq.js","assets/vendor-react-gyrkq9Qh.js","assets/vendor-ui-C0ITNMgY.js","assets/vendor-firebase-7XmrQkd5.js","assets/index-j3jXuGHS.css","assets/html2canvas-Bw0OShmD.js"])))=>i.map(i=>d[i]);
import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{i as t,r as n}from"./PageShell-B_klQnbF.js";import{u as r}from"./index-0nbCldbq.js";var i=null,a=/(oklch|oklab|color-mix|light-dark|\bcolor|\blab|\blch|\bhwb)\s*\(/i;function o(e){return!!(e&&a.test(e))}function s(e,t=`#1e293b`){if(!e)return t;if(!o(e))return e;try{if(!i&&typeof document<`u`){let e=document.createElement(`canvas`);e.width=1,e.height=1,i=e.getContext(`2d`)}if(i){i.fillStyle=`#010203`,i.fillStyle=e;let t=i.fillStyle;if(t&&t!==`#010203`&&!o(t))return t;i.fillStyle=`#fefefe`,i.fillStyle=e;let n=i.fillStyle;if(n&&n!==`#fefefe`&&!o(n))return n}}catch{}return e.toLowerCase().includes(`transparent`)||e.includes(`/ 0)`)?`rgba(0, 0, 0, 0)`:t}function c(e,t){if(!t||!e.includes(`var(`))return e;let n=e;for(let e=0;e<4&&n.includes(`var(`);e+=1)n=n.replace(/var\(\s*(--[a-zA-Z0-9_-]+)\s*(?:,\s*([^()]+))?\)/g,(e,n,r)=>t.getPropertyValue(n).trim()||(r?r.trim():`transparent`));return n}function l(e,t=null){if(!e||!o(e))return e;let n=[`color-mix(`,`light-dark(`,`oklch(`,`oklab(`,`color(`,`lch(`,`lab(`,`hwb(`],r=``,i=0;for(;i<e.length;){let a=e.slice(i,i+12).toLowerCase(),o=n.find(t=>!(!a.startsWith(t)||i>0&&/[a-zA-Z0-9_-]/.test(e[i-1])));if(!o){r+=e[i],i+=1;continue}let l=0,u=i+o.length-1;for(;u<e.length;){if(e[u]===`(`)l+=1;else if(e[u]===`)`&&(--l,l===0)){u+=1;break}u+=1}let d=c(e.slice(i,u),t);r+=s(d,o===`color-mix(`?`rgba(0, 0, 0, 0.04)`:`transparent`),i=u}return r}var u=[{js:`color`,css:`color`},{js:`backgroundColor`,css:`background-color`},{js:`borderTopColor`,css:`border-top-color`},{js:`borderRightColor`,css:`border-right-color`},{js:`borderBottomColor`,css:`border-bottom-color`},{js:`borderLeftColor`,css:`border-left-color`},{js:`outlineColor`,css:`outline-color`},{js:`textDecorationColor`,css:`text-decoration-color`},{js:`webkitTextStrokeColor`,css:`-webkit-text-stroke-color`},{js:`caretColor`,css:`caret-color`},{js:`columnRuleColor`,css:`column-rule-color`},{js:`fill`,css:`fill`},{js:`stroke`,css:`stroke`}];function d(e,r,i,a,c=!1){let d=e.defaultView,f=d?d.getComputedStyle(e.documentElement):null,p=r.classList.contains(`preserve-card-scale`),m=t(),h=n(m);if(h){let t=e.createElement(`style`);t.textContent=h,e.head.appendChild(t)}if(!p){let t=e.createElement(`style`);t.textContent=`
      .print-only-sheet:not(.preserve-card-scale),
      .a4-paper-sheet:not(.preserve-card-scale),
      .a4-landscape-sheet:not(.preserve-card-scale) {
        background-color: #ffffff !important;
        color: #000000 !important;
      }
      .print-only-sheet:not(.preserve-card-scale) *:not(img),
      .a4-paper-sheet:not(.preserve-card-scale) *:not(img),
      .a4-landscape-sheet:not(.preserve-card-scale) *:not(img) {
        color: #000000 !important;
        background-color: transparent !important;
        background-image: none !important;
        box-shadow: none !important;
        text-shadow: none !important;
        border-color: #111827 !important;
      }
      .print-only-sheet:not(.preserve-card-scale) thead th,
      .print-only-sheet:not(.preserve-card-scale) thead td,
      .print-only-sheet:not(.preserve-card-scale) tfoot th,
      .print-only-sheet:not(.preserve-card-scale) tfoot td,
      .a4-paper-sheet:not(.preserve-card-scale) thead th,
      .a4-paper-sheet:not(.preserve-card-scale) tfoot td {
        background-color: rgba(0, 0, 0, 0.045) !important;
      }
      .print-only-sheet:not(.preserve-card-scale) svg path[fill]:not([fill="none"]),
      .print-only-sheet:not(.preserve-card-scale) svg circle[fill]:not([fill="none"]),
      .print-only-sheet:not(.preserve-card-scale) svg rect[fill]:not([fill="none"]) {
        fill: #000000 !important;
      }
      .print-only-sheet:not(.preserve-card-scale) svg *[stroke]:not([stroke="none"]) {
        stroke: #000000 !important;
      }
      .official-watermark {
        opacity: 0.08 !important;
      }
      .official-logo,
      .official-watermark img,
      img {
        filter: none !important;
      }
    `,e.head.appendChild(t)}r.querySelectorAll(`.no-print`).forEach(e=>{e.style.display=`none`});let g=i===`landscape`?297:210,_=i===`landscape`?210:297,v=g-a*2,y=_-a*2,b=Math.round(v/25.4*96),x=Math.round(y/25.4*96);if(e.body.style.fontFamily=`'Kalpurush', 'Plus Jakarta Sans', system-ui, sans-serif`,r.style.fontFamily=`'Kalpurush', 'Plus Jakarta Sans', system-ui, sans-serif`,r.style.boxSizing=`border-box`,r.style.width=`${b}px`,r.style.maxWidth=`${b}px`,c?(r.style.height=`${x}px`,r.style.minHeight=`${x}px`,r.style.maxHeight=`${x}px`,r.style.overflow=`hidden`,r.style.padding=`0`):(r.style.minHeight=`auto`,r.style.overflow=`visible`,r.style.padding=p?`12px`:a>0?`8px 12px`:`18px 22px`),r.style.margin=`0`,r.style.backgroundColor=`#ffffff`,r.style.boxShadow=`none`,r.style.borderRadius=`0`,(r.classList.contains(`print-only-sheet`)||r.classList.contains(`a4-paper-sheet`)||r.classList.contains(`a4-landscape-sheet`))&&(r.style.border=`none`),r.querySelectorAll(`.overflow-x-auto, .max-h-72, .max-h-\\[92vh\\], .max-h-\\[94vh\\]`).forEach(e=>{e.style.overflow=`visible`,e.style.maxHeight=`none`}),d){let t=[e.documentElement,e.body,r,...Array.from(r.querySelectorAll(`*`))].filter(Boolean);for(let n of t){let t=n.getAttribute(`style`);t&&o(t)&&n.setAttribute(`style`,l(t,f));let i=d.getComputedStyle(n);if(!p&&n!==e.documentElement&&n!==e.body&&n!==r){if(n.tagName!==`IMG`){let e=(n.tagName===`TH`||n.tagName===`TD`)&&!!n.closest(`thead, tfoot`);n.style.setProperty(`color`,`#000000`,`important`),n.style.setProperty(`background-color`,e?`rgba(0, 0, 0, 0.045)`:`transparent`,`important`),n.style.setProperty(`background-image`,`none`,`important`),n.style.setProperty(`box-shadow`,`none`,`important`),n.style.setProperty(`text-shadow`,`none`,`important`),n.style.setProperty(`border-color`,`#111827`,`important`),n instanceof SVGElement&&(i.fill&&i.fill!==`none`&&n.style.setProperty(`fill`,`#000000`,`important`),i.stroke&&i.stroke!==`none`&&n.style.setProperty(`stroke`,`#000000`,`important`))}}else{for(let{js:e,css:t}of u){let r=i[e];if(r&&o(r)){let e=t===`color`?`#000000`:`transparent`;n.style.setProperty(t,s(r,e),`important`)}}if(i.webkitTextStrokeColor&&o(i.webkitTextStrokeColor)&&n.style.setProperty(`-webkit-text-stroke-color`,s(i.webkitTextStrokeColor,`#000000`),`important`),i.backgroundImage&&o(i.backgroundImage)){let e=l(i.backgroundImage,f);n.style.setProperty(`background-image`,o(e)?`none`:e,`important`)}if(i.boxShadow&&o(i.boxShadow)){let e=l(i.boxShadow,f);n.style.setProperty(`box-shadow`,o(e)?`none`:e,`important`)}if(i.textShadow&&o(i.textShadow)){let e=l(i.textShadow,f);n.style.setProperty(`text-shadow`,o(e)?`none`:e,`important`)}i.listStyleImage&&o(i.listStyleImage)&&n.style.setProperty(`list-style-image`,`none`,`important`)}}}e.querySelectorAll(`link[rel="stylesheet"]`).forEach(t=>{try{let n=t.sheet;if(!n)return;let r=n.cssRules,i=``;for(let e=0;e<r.length;e+=1)i+=r[e].cssText+`
`;if(o(i)){let n=e.createElement(`style`);n.textContent=l(i,f),t.parentNode?.insertBefore(n,t),t.remove()}}catch{}}),e.querySelectorAll(`style`).forEach(e=>{let t=e.textContent||``;o(t)&&(e.textContent=l(t,f))})}async function f(n,i,a={}){let o=t(),s=a.orientation||`portrait`,c=a.marginMm??o.marginMm,l=!!a.fitSinglePage,u=s===`landscape`?297:210,f=s===`landscape`?210:297,p=u-c*2,m=f-c*2,h=Math.round(p/25.4*96),[{jsPDF:g},_]=await Promise.all([r(()=>import(`./jspdf.es.min-ClSUyz0t.js`).then(e=>e.t),__vite__mapDeps([0,1,2,3,4,5,6])),r(()=>import(`./html2canvas-Bw0OShmD.js`).then(t=>e(t.default,1)),__vite__mapDeps([7,1]))]),v=_.default;document.fonts?.ready&&await document.fonts.ready;let y=await v(n,{scale:2,useCORS:!0,backgroundColor:`#ffffff`,logging:!1,windowWidth:h,onclone:(e,t)=>{d(e,t,s,c,l)}}),b=new g({orientation:s,unit:`mm`,format:`a4`,compress:!0});if(l){let e=y.toDataURL(`image/jpeg`,.96);b.addImage(e,`JPEG`,c,c,p,m,void 0,`FAST`);let t=i.endsWith(`.pdf`)?i:`${i}.pdf`;b.save(t);return}let x=Math.max(1,Math.floor(m/p*y.width)),S=0,C=0;for(;S<y.height;){let e=Math.min(x,y.height-S),t=document.createElement(`canvas`);t.width=y.width,t.height=e;let n=t.getContext(`2d`);n&&(n.fillStyle=`#ffffff`,n.fillRect(0,0,t.width,t.height),n.drawImage(y,0,S,y.width,e,0,0,y.width,e));let r=t.toDataURL(`image/jpeg`,.96),i=e*p/y.width;C>0&&b.addPage(`a4`,s),b.addImage(r,`JPEG`,c,c,p,i,void 0,`FAST`),S+=e,C+=1}let w=i.endsWith(`.pdf`)?i:`${i}.pdf`;b.save(w)}function p(e){typeof window<`u`&&window.dispatchEvent(new CustomEvent(`app-print-status`,{detail:e}))}function m(e,t,r,i=!1){if(typeof document>`u`)return;let a=`dynamic-a4-narrow-print-page`,o=document.getElementById(a);o||(o=document.createElement(`style`),o.id=a,document.head.appendChild(o));let s=e===`landscape`?`297mm`:`210mm`,c=e===`landscape`?`210mm`:`297mm`,l=n(t);o.textContent=`
    ${l}
    @media print {
      @page {
        size: A4 ${e};
        margin: ${r}mm !important;
      }
      html, body {
        margin: 0 !important;
        padding: 0 !important;
        ${i?`width: ${s} !important; height: ${c} !important; overflow: hidden !important;`:``}
      }
    }
  `}function h(e){if(e)return e;if(typeof document>`u`)return null;let t=Array.from(document.querySelectorAll(`.a4-landscape-sheet`)).filter(e=>e.offsetParent!==null);if(t.length>0)return t[t.length-1];let n=Array.from(document.querySelectorAll(`.a4-paper-sheet`)).filter(e=>e.offsetParent!==null);if(n.length>0)return n[n.length-1];let r=Array.from(document.querySelectorAll(`.print-only-sheet`)).filter(e=>e.offsetParent!==null);return r.length>0?r[r.length-1]:document.querySelector(`main`)||document.body}async function g(e={}){if(typeof window>`u`)return;let n=t(),r=e.orientation||`portrait`,i=e.marginMm??n.marginMm,a=!!e.fitSinglePage;m(r,n,i,a);let o=!1,s=()=>{o=!0};window.addEventListener(`beforeprint`,s,{once:!0});try{window.print()}catch{o=!1}if(await new Promise(e=>setTimeout(e,220)),window.removeEventListener(`beforeprint`,s),o)return;let c=h(e.element);if(!c)p({state:`error`,message:`প্রিন্ট করার জন্য কোনো ডকুমেন্ট পাওয়া যায়নি।`});else{p({state:`loading`,message:`A4 (মার্জিন: ${i} মিমি) প্রিন্ট PDF প্রস্তুত হচ্ছে...`});try{await f(c,e.filename||`print-a4-${new Date().toISOString().slice(0,10)}`,{orientation:r,marginMm:i,fitSinglePage:a}),p({state:`success`,message:`ডকুমেন্টটি স্বয়ংক্রিয়ভাবে A4 সাইজে (${i} মিমি মার্জিন) প্রিন্ট-রেডি PDF হিসেবে সেভ হয়েছে।`})}catch{p({state:`error`,message:`প্রিন্ট ফাইল তৈরি করতে সমস্যা হয়েছে। অনুগ্রহ করে পেজটি আলাদা ব্রাউজার ট্যাবে খুলে Ctrl+P চাপুন।`})}}}export{f as n,g as t};