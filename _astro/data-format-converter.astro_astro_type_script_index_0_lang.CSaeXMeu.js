import{t as e}from"./locale.ICw0QNiK.js";import{i as t}from"./ui-feedback.BxqqutR4.js";import{n,t as r}from"./data-formats.CmMum7vh.js";var i={json:`[
  { "name": "Alice", "role": "engineer", "active": true },
  { "name": "Bob", "role": "designer", "active": false },
  { "name": "Carol", "role": "product", "active": true }
]`,yaml:`- name: Alice
  role: engineer
  active: true
- name: Bob
  role: designer
  active: false
- name: Carol
  role: product
  active: true
`,csv:`name,role,active
Alice,engineer,true
Bob,designer,false
Carol,product,true`},a=document.querySelector(`[data-data-format-converter]`);if(a){let o=e=>a.querySelector(e),s=[...a.querySelectorAll(`[data-from]`)],c=[...a.querySelectorAll(`[data-to]`)],l=o(`#df-delim`),u=o(`#df-indent`),d=o(`#df-bom`),f=o(`[data-swap]`),p=o(`[data-sample]`),m=o(`[data-clear]`),h=o(`[data-copy]`),g=o(`[data-download]`),_=o(`#df-input`),v=o(`#df-output`),y=o(`[data-in-meta]`),b=o(`[data-out-meta]`),x=o(`[data-status]`),S=`json`,C=`csv`,w=`csv`;function T(){s.forEach(e=>e.classList.toggle(`is-active`,e.dataset.from===S)),c.forEach(e=>e.classList.toggle(`is-active`,e.dataset.to===C))}function E(e,t=!1){x.textContent=e,x.dataset.error=String(t)}function D(){let e=_.value?_.value.split(/\r?\n/).length:0,t=v.value?v.value.split(/\r?\n/).length:0;y.textContent=`${e} L · ${_.value.length} C`,b.textContent=`${t} L · ${v.value.length} C`}function O(){return l.value===`tab`?`	`:l.value}async function k(){return window.loadJsYamlModule().catch(()=>{throw Error(e(`YAML 组件下载失败，请检查网络连接后重试。`))})}async function A(){let t=_.value;if(!t.trim())v.value=``,D(),_.removeAttribute(`aria-invalid`),E(``);else{_.removeAttribute(`aria-invalid`);try{let e;e=S===`json`?JSON.parse(t):S===`yaml`?(await k()).load(t):r(t,O());let i=``;if(C===`json`){let t=Number(u.value);i=t===0?JSON.stringify(e):JSON.stringify(e,null,t),w=`json`}else C===`yaml`?(i=(await k()).dump(e,{indent:2,lineWidth:120,noRefs:!0}),w=`yaml`):(i=n(e,O()),w=`csv`);v.value=i,D(),E(``)}catch(t){_.setAttribute(`aria-invalid`,`true`),E(e`转换失败：${t.message}`,!0)}}}let j;s.forEach(e=>e.addEventListener(`click`,()=>{S=e.dataset.from,T(),A()})),c.forEach(e=>e.addEventListener(`click`,()=>{C=e.dataset.to,T(),A()})),_.addEventListener(`input`,()=>{clearTimeout(j),j=setTimeout(()=>{A()},160)}),[l,u].forEach(e=>e.addEventListener(`change`,()=>{A()})),f.addEventListener(`click`,()=>{[S,C]=[C,S],T(),v.value&&(_.value=v.value),A()}),p.addEventListener(`click`,()=>{_.value=i[S]??i.json,A()}),m.addEventListener(`click`,()=>{_.value=``,v.value=``,D(),E(``)}),h.addEventListener(`click`,()=>{v.value&&t(v.value,h,e(`已复制到剪贴板。`),v)}),g.addEventListener(`click`,()=>{if(!v.value)return;let e=w===`csv`&&d.checked?`﻿`:``,t=w===`json`?`application/json`:w===`yaml`?`text/yaml`:`text/csv`,n=new Blob([e+v.value],{type:`${t};charset=utf-8`}),r=URL.createObjectURL(n),i=document.createElement(`a`);i.href=r,i.download=`converted.${w}`,i.click(),setTimeout(()=>URL.revokeObjectURL(r),1e3)}),_.value=i.json,T(),A()}