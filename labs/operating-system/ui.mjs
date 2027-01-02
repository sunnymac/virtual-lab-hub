export const $=id=>document.getElementById(id)
export const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
export const button=(id,label,main=false)=>`<button type="button" id="${id}" ${main?'class="primary"':''}>${label}</button>`
export const field=(id,label,value='',type='text')=>`<label>${label}<input id="${id}" type="${type}" maxlength="1000" value="${esc(value)}"></label>`
export const select=(id,label,options)=>`<label>${label}<select id="${id}">${options.map(x=>`<option>${esc(x)}</option>`).join('')}</select></label>`
export const table=(heads,rows)=>`<div class="scroll" role="region" aria-label="${esc(heads.join(', '))}" tabindex="0"><table><thead><tr>${heads.map(x=>`<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>'<tr>'+row.map(x=>`<td>${esc(x??'—')}</td>`).join('')+'</tr>').join('')}</tbody></table></div>`
export const detail=(q,a)=>`<details><summary>${esc(q)}</summary>${a}</details>`
export const flow=list=>`<div class="flow">${list.map(x=>`<span>${esc(x)}</span>`).join('<b aria-hidden="true">→</b>')}</div>`
export function download(name,body) {
  const a=document.createElement('a')
  a.download=name
  a.href=URL.createObjectURL(new Blob([body],{type:'application/octet-stream'}))
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
export function requireValue(test,message) {if(!test) throw Error(message)}
export function number(v,min=0,max=9999) {
  requireValue(/^-?\d+$/.test(String(v).trim())&&+v>=min&&+v<=max,`Enter a whole number from ${min} to ${max}.`)
  return +v
}
export function numbers(s,min,max,limit=32) {
  const a=s.trim().split(/\s*,\s*|\s+/)
  requireValue(a.length<=limit,`Use at most ${limit} entries.`)
  return a.map(x=>number(x,min,max))
}
