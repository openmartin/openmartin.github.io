import{t as e}from"./locale.ICw0QNiK.js";import{i as t}from"./ui-feedback.BxqqutR4.js";var n=`# 星作社 Markdown 预览

在浏览器本地实时渲染 **Markdown**，导出干净的 HTML 或直接打印为 PDF。

- 支持 GFM 表格与代码块
- 输出经 DOMPurify 严格净化，防止 XSS
- 离线可用，内容不上传服务器

| 项目 | 说明 |
| --- | --- |
| 解析引擎 | marked@15.0.12 |
| 安全净化 | dompurify@3.2.4 |

\`\`\`js
console.log('Hello xingzuoshe!');
\`\`\`
`,r=document.querySelector(`[data-markdown-preview]`);if(r){let i=e=>r.querySelector(e),a=i(`#md-input`),o=i(`[data-md-preview]`),s=i(`[data-md-stats]`),c=i(`#md-file`),l=i(`[data-status]`),u=[...r.querySelectorAll(`[data-view]`)],d,f,p=``;function m(e,t=!1){l.textContent=e,l.dataset.error=String(t)}async function h(){if(!d){let t=await window.loadMarkedModule().catch(()=>{throw Error(e(`Markdown 解析组件下载失败，请检查网络连接后重试。`))});d=t.marked??t,d.setOptions?.({gfm:!0,breaks:!0})}if(!f){let t=await window.loadDomPurifyModule().catch(()=>{throw Error(e(`HTML 安全净化组件下载失败，请检查网络连接后重试。`))});f=t.default??t}}function g(t){let n=t.length,r=t?t.split(/\r?\n/).length:0,i=t.trim()?t.trim().split(/\s+/).length:0,a=Math.max(1,Math.ceil(n/400));s.textContent=e`${n} 字符 · ${i} 词 · ${r} 行 · 约 ${a} 分钟阅读`}async function _(){let e=a.value;g(e);try{await h();let t=d.parse(e),n=f.sanitize(t,{USE_PROFILES:{html:!0}});p=n;let r=new DOMParser().parseFromString(n,`text/html`);r.querySelectorAll(`a[href]`).forEach(e=>{e.setAttribute(`rel`,`noopener noreferrer`),e.setAttribute(`target`,`_blank`)}),o.replaceChildren(...[...r.body.childNodes].map(e=>document.importNode(e,!0))),m(``)}catch(e){m(e.message,!0)}}function v(e){let t=a.selectionStart??a.value.length,n=a.selectionEnd??a.value.length,r=a.value.slice(t,n)||`text`,i=r;e===`h2`?i=`\n## ${r}\n`:e===`bold`?i=`**${r}**`:e===`italic`?i=`*${r}*`:e===`code`?i=r.includes(`
`)?`\n\`\`\`\n${r}\n\`\`\`\n`:`\`${r}\``:e===`quote`?i=`\n> ${r}\n`:e===`link`?i=`[${r}](https://example.com)`:e===`table`&&(i=`
| Col 1 | Col 2 |
| --- | --- |
| A | B |
`),a.value=a.value.slice(0,t)+i+a.value.slice(n),a.focus(),a.setSelectionRange(t+i.length,t+i.length),_()}r.querySelectorAll(`[data-fmt]`).forEach(e=>{e.addEventListener(`click`,()=>v(e.dataset.fmt))});let y=`xingzuoshe:markdown-preview:v1`,b;a.addEventListener(`input`,()=>{clearTimeout(b),b=setTimeout(()=>{try{localStorage.setItem(y,a.value)}catch{}_()},120)}),a.addEventListener(`scroll`,()=>{if(!o)return;let e=a.scrollHeight-a.clientHeight,t=o.scrollHeight-o.clientHeight;e>0&&t>0&&(o.scrollTop=a.scrollTop/e*t)}),u.forEach(e=>e.addEventListener(`click`,()=>{let t=e.dataset.view;r.dataset.mobileView=t,u.forEach(e=>{let n=e.dataset.view===t;e.classList.toggle(`is-active`,n),e.setAttribute(`aria-pressed`,String(n))})})),i(`[data-open-file]`).addEventListener(`click`,()=>c.click()),c.addEventListener(`change`,async()=>{let e=c.files?.[0];c.value=``,e&&(a.value=await e.text(),_())}),i(`[data-load-sample]`).addEventListener(`click`,()=>{a.value=n,_()}),i(`[data-clear]`).addEventListener(`click`,()=>{a.value=``,_()}),i(`[data-copy-html]`).addEventListener(`click`,n=>{p&&t(p,n.currentTarget,e(`已复制净化后的 HTML。`))}),i(`[data-download-md]`).addEventListener(`click`,()=>{let e=new Blob([a.value],{type:`text/markdown;charset=utf-8`}),t=URL.createObjectURL(e),n=document.createElement(`a`);n.href=t,n.download=`document.md`,n.click(),setTimeout(()=>URL.revokeObjectURL(t),1e3)}),i(`[data-download-html]`).addEventListener(`click`,()=>{let e=`<!doctype html><html><head><meta charset="utf-8"><title>Markdown</title><style>body{max-width:780px;margin:2rem auto;padding:0 1rem;font-family:system-ui,sans-serif;line-height:1.7;color:#1f2937}pre{background:#f3f4f6;padding:1rem;border-radius:8px;overflow:auto}table{border-collapse:collapse;width:100%}th,td{border:1px solid #d1d5db;padding:6px 10px;text-align:left}</style></head><body>${p}</body></html>`,t=new Blob([e],{type:`text/html;charset=utf-8`}),n=URL.createObjectURL(t),r=document.createElement(`a`);r.href=n,r.download=`document.html`,r.click(),setTimeout(()=>URL.revokeObjectURL(n),1e3)}),i(`[data-print]`).addEventListener(`click`,()=>{window.print()});let x=n;try{let e=localStorage.getItem(y);e&&e.trim()&&(x=e)}catch{}a.value=x,_()}