import{t as e}from"./locale.ICw0QNiK.js";import{i as t}from"./ui-feedback.BxqqutR4.js";var n={flowchart:`flowchart LR
  A[Start] --> B{Valid?}
  B -->|Yes| C[Process Locally]
  B -->|No| D[Show Error]
  C --> E[Export Result]`,sequence:`sequenceDiagram
  participant User
  participant Browser
  User->>Browser: Drop local file
  Browser->>Browser: Process in WASM
  Browser-->>User: Download output`,class:`classDiagram
  class Tool {
    +String slug
    +run(input)
  }
  class WorkerTool {
    +terminate()
  }
  Tool <|-- WorkerTool`,er:`erDiagram
  USER ||--o{ ORDER : places
  ORDER ||--|{ LINE_ITEM : contains
  PRODUCT ||--o{ LINE_ITEM : ordered_in`,gantt:`gantt
  title Release Plan
  dateFormat YYYY-MM-DD
  section Build
  Design :a1, 2026-01-01, 5d
  Develop :after a1, 10d
  section QA
  Verify :5d`,state:`stateDiagram-v2
  [*] --> Idle
  Idle --> Processing: upload
  Processing --> Done: success
  Processing --> Error: fail
  Error --> Idle: retry
  Done --> [*]`,mindmap:`mindmap
  root((Project))
    Frontend
      Astro
      Vanilla JS
    Assets
      Canvas
      Web Workers
    Deploy
      GitHub Pages`,pie:`pie showData
  title Traffic Share
  "Direct" : 42
  "Search" : 38
  "Referral" : 20`},r=document.querySelector(`[data-mermaid-editor]`);if(r){let i=r.querySelector(`#mm-input`),a=[...r.querySelectorAll(`[data-preset]`)],o=r.querySelector(`#mm-theme`),s=r.querySelector(`[data-stage]`),c=s.parentElement,l=r.querySelector(`[data-zoom-val]`),u=r.querySelector(`[data-copy-src]`),d=r.querySelector(`[data-copy-svg]`),f=r.querySelector(`[data-dl-svg]`),p=r.querySelector(`[data-dl-png]`),m=r.querySelector(`[data-status]`),h=``,g=100,_=0,v=null,y=(e,t=!1)=>{m&&(m.textContent=e,m.dataset.error=String(t))};function b(){l.textContent=`${g}%`,s.style.transform=`scale(${g/100})`}r.querySelectorAll(`[data-zoom]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=Number(e.dataset.zoom);g=t===0?100:Math.max(50,Math.min(250,g+t)),b()})}),c?.addEventListener(`wheel`,e=>{(e.ctrlKey||e.metaKey)&&(e.preventDefault(),g=Math.max(50,Math.min(250,g+(e.deltaY<0?10:-10))),b())},{passive:!1});async function x(){let t=i.value.trim();if(c.classList.toggle(`is-dark`,o.value===`dark`),!t)s.replaceChildren(),h=``,f.disabled=!0,p.disabled=!0,d.disabled=!0;else try{if(y(e(`正在渲染图表…`)),!v){let e=await window.loadMermaidModule();v=e.default??e}v.initialize({startOnLoad:!1,securityLevel:`strict`,theme:o.value});let{svg:n}=await v.render(`xzs_mm_${++_}`,t),r=new DOMParser().parseFromString(n,`image/svg+xml`).documentElement;if(r.nodeName.toLowerCase()!==`svg`)throw Error(e(`图表语法有误，无法生成 SVG。`));h=new XMLSerializer().serializeToString(r),s.replaceChildren(document.importNode(r,!0)),f.disabled=!1,p.disabled=!1,d.disabled=!1,y(``)}catch(t){f.disabled=!0,p.disabled=!0,d.disabled=!0,y(t instanceof Error?t.message:e(`图表语法有误，请检查代码。`),!0)}}let S;i?.addEventListener(`input`,()=>{clearTimeout(S),S=setTimeout(x,260)}),o?.addEventListener(`change`,x),a.forEach(e=>{e.addEventListener(`click`,()=>{let t=n[e.dataset.preset];t&&(a.forEach(t=>t.classList.toggle(`is-active`,t===e)),i.value=t,x())})}),u?.addEventListener(`click`,()=>{t(i.value,u,e(`已复制到剪贴板。`))}),d?.addEventListener(`click`,()=>{t(h,d,e(`已复制到剪贴板。`))}),f?.addEventListener(`click`,()=>{if(!h)return;let e=URL.createObjectURL(new Blob([h],{type:`image/svg+xml;charset=utf-8`}));Object.assign(document.createElement(`a`),{href:e,download:`diagram.svg`}).click(),setTimeout(()=>URL.revokeObjectURL(e),1e3)}),p?.addEventListener(`click`,()=>{if(!h)return;let t=new Image,n=URL.createObjectURL(new Blob([h],{type:`image/svg+xml;charset=utf-8`}));t.onload=()=>{let e=document.createElement(`canvas`),r=Math.max(400,t.naturalWidth||800),i=Math.max(240,t.naturalHeight||500);e.width=r*2,e.height=i*2;let a=e.getContext(`2d`);a.fillStyle=o.value===`dark`?`#0f172a`:`#ffffff`,a.fillRect(0,0,e.width,e.height),a.drawImage(t,0,0,e.width,e.height),URL.revokeObjectURL(n),e.toBlob(e=>{if(!e)return;let t=URL.createObjectURL(e);Object.assign(document.createElement(`a`),{href:t,download:`diagram.png`}).click(),setTimeout(()=>URL.revokeObjectURL(t),1e3)},`image/png`)},t.onerror=()=>{URL.revokeObjectURL(n),y(e(`导出 PNG 失败，请改用 SVG 下载。`),!0)},t.src=n}),x()}