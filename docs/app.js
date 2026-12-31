'use strict'
const el=id=>document.getElementById(id)
const base='https://github.com/myriamlmiii/'
const icons={'Next.js':'nextdotjs','Node.js':'nodedotjs','Java':'openjdk','scikit-learn':'scikitlearn'}
const projectUrl=(i,path='')=>base+repos[i][0]+(path?'/blob/'+repos[i][1]+'/'+path.split('/').map(encodeURIComponent).join('/'):'')
const anchor=(label,url)=>`<a href="${esc(url)}">${esc(label)} ↗</a>`
const shortcut=([,slug,title,category])=>`<a href="#${slug}" data-id="${slug}"><span class="micro">${esc(category)}</span><strong>${esc(title)} ↗</strong></a>`
const idAt=n=>catalog[(n+catalog.length)%catalog.length][1]
let stageStep=0,active=0,values=[],runData={},shareTimer
function safeValue(raw,[,fallback,options,max,step=1]){
  if(raw===null||raw===undefined)return fallback
  if(Array.isArray(options))return options.includes(raw)?raw:fallback
  if(typeof fallback==='string')return String(raw).slice(0,220)
  const v=Number(raw)
  if(!Number.isFinite(v)||v<options||v>max)return fallback
  return Number((options+Math.round((v-options)/step)*step).toFixed(5))
}
function refresh(){
  const [,id]=catalog[active],{fields,run}=experiments[id]
  const output=run(...values)
  runData={experiment:id,mode:catalog[active][5],inputs:Object.fromEntries(fields.map(([name],i)=>[name,values[i]])),metrics:Object.fromEntries(output.metrics),result:output.data}
  el('visual').className=output.view
  const upper=output.data.moves?.length??output.data.path?.length??0
  stageStep=Math.min(stageStep,upper)
  el('visual').innerHTML=scenes[id](output,values,stageStep)
  if(['puzzle','blocks'].includes(id))runData.step=stageStep
  el('caption').textContent=output.caption
  el('metrics').innerHTML=output.metrics.map(([label,value])=>`<div><span>${esc(label)}</span><b>${esc(value)}</b></div>`).join('')
  el('share').textContent='Copy link ↗'
  if(id==='noor')el('hint').textContent=output.data.missed?'Aim for 48–72 hours of notice. A second alert follows A four hours later. Move the orange mirror into the yellow band.':'All three are in range. One repeat for A still counts against precision.'
}
function controls(params){
  const [,id]=catalog[active],{fields}=experiments[id]
  stageStep=safeValue(params.get('step'),['Step',0,0,100,1])
  values=fields.map((f,i)=>safeValue(params.get('v'+i),f))
  el('fields').replaceChildren()
  fields.forEach(([label,def,options,max,step=1,unit=''],i)=>{
    const group=document.createElement('div'),name=document.createElement('label')
    name.textContent=label;name.htmlFor='param'+i
    const choice=Array.isArray(options),numeric=typeof def==='number'
    const input=document.createElement(choice?'select':numeric?'input':'textarea')
    input.id=name.htmlFor
    if(choice)for(const opt of options)input.add(new Option(opt,opt))
    if(numeric){
      Object.assign(input,{type:'range',min:options,max,step})
      const reading=document.createElement('output')
      reading.textContent=values[i]+unit;reading.setAttribute('for',input.id);name.append(reading)
    }
    if(!choice&&!numeric)input.maxLength=220
    input.value=values[i]
    input.addEventListener('input',()=>{
      stageStep=0
      values[i]=safeValue(input.value,fields[i])
      if(numeric)name.lastElementChild.textContent=values[i]+unit
      refresh()
      if(location.hash.includes('?'))history.replaceState(null,'','#'+id)
    })
    group.append(name,input);el('fields').append(group)
  })
  refresh()
}
function openLab(){
  const [slug,query]=location.hash.slice(1).split('?')
  active=Math.max(0,catalog.findIndex(p=>p[1]===slug))
  const [repo,id,title,group,stack,kind,file,question,method,...links]=catalog[active]
  const [layout,face,controlName,hint]=designs[id]
  Object.assign(document.body.dataset,{id,layout,face})
  el('controlName').textContent=controlName
  document.title=title+' · Meriem Lmoubariki'
  el('quality').open=false
    el('meta').textContent=group
  el('title').textContent=title
  el('question').textContent=question
  if(el('facts'))el('facts').innerHTML=`<a href="${esc(repo===null?projectUrl(27,'docs/experiments.js'):projectUrl(repo))}">View source</a><span>${esc(stack.split(' · ').join(', '))}</span>`
  el('lead').innerHTML=stories[id]?.lead||''
  el('story').innerHTML=stories[id]?.body||''
  el('method').textContent=method
  el('kind').textContent=kind
  el('hint').textContent=hint+(experiments[id].fields.some(f=>typeof f[1]==='string'&&!f[2])?' Typed text stays out of shared links.':'')
  el('refs').innerHTML=(repo!==null?anchor('Project files',projectUrl(repo,file)):'')+
    links.map(([name,path])=>anchor(name,path.startsWith('https://')?path:projectUrl(repo,path))).join('')
  el('stack').innerHTML=stack.split(' · ').map(name=>{
    const mark=marks[icons[name]||name.toLowerCase().replaceAll(' ','')]
    return `<span class="tag">${mark?svg('<path d="'+mark+'"/>','0 0 24 24'):''}${esc(name)}</span>`
  }).join('')
  const examples=['dorms','neural','air','stream','kafka','logs','hive','hdfs','climate','motor']
  if(examples.includes(id)){
    el('refs').innerHTML+=anchor('Source',projectUrl(repo,'demo/'+id+'.js'))+
      anchor('Example JSON',projectUrl(repo,'demo/example.json'))
  }else if(id==='observer'||id==='puzzle'){
    el('refs').innerHTML+=anchor('Tests',projectUrl(repo,id==='observer'?'test/simulation.test.mjs':'15puzzle/test_heuristics.py'))
  }
  el('code').href=repo===null?projectUrl(27,'docs/experiments.js'):projectUrl(repo)
  el('code').textContent=repo===null?'View the example code ↗':'Open repository ↗'
  el('recommend').innerHTML=[1,2,3].map(k=>shortcut(catalog[(active+k)%catalog.length])).join('')
  controls(new URLSearchParams(query))
  window.scrollTo(0,0)
}
el('visual').onclick=e=>{
  const set=(index,value)=>{
    const input=el('param'+index)
    input.value=value
    input.dispatchEvent(new Event('input'))
  }
  const pick=e.target.closest('[data-field]')
  if(pick){set(pick.dataset.field,pick.dataset.set);return}
  const advance=e.target.closest('[data-step]')
  if(advance){
    const delta=Number(advance.dataset.step)
    stageStep=Math.max(0,stageStep+delta)
    refresh()
    const nav=el('visual').querySelectorAll('.stepper button')
    const choice=nav[delta===1?1:0]
    if(choice)(choice.disabled?nav[delta===1?0:1]:choice).focus({preventScroll:true})
    return
  }
  const cell=e.target.closest('[data-cell]')
  if(cell){
    const k=Number(cell.dataset.cell)
    set(0,k%13+1);set(1,Math.floor(k/13)+1)
    el('visual').querySelectorAll('[data-cell]')[k].focus({preventScroll:true})
    return
  }
  const mirror=e.target.closest('[data-mirror]')
  if(mirror){
    const i=Number(mirror.dataset.mirror)
    const slider=el('param'+i)
    slider.focus()
    slider.value=runData.result.matches[i]===null?60:24
    slider.dispatchEvent(new Event('input'))
  }
}
el('reset').onclick=()=>{
  history.replaceState(null,'','#'+idAt(active));controls(new URLSearchParams())
}
el('share').onclick=async()=>{
  const id=idAt(active),params=new URLSearchParams()
  experiments[id].fields.forEach((f,i)=>{if(f[2]!==undefined)params.set('v'+i,values[i])})
  if(stageStep)params.set('step',stageStep)
  const url=new URL(location.href)
  url.hash=id+(params.size?'?'+params.toString():'')
  try{
    await navigator.clipboard.writeText(url.href)
    el('share').textContent='Link copied ✓'
    clearTimeout(shareTimer);shareTimer=setTimeout(()=>el('share').textContent='Copy link ↗',2500)
  }catch{showData('Copy this link',url.href)}
}
function showData(title,text){
  el('dataheading').textContent=title
  el('json').textContent=text
  el('data').showModal()
}
el('inspect').onclick=()=>showData('Inputs & outputs',JSON.stringify(runData,null,2))
el('save').onclick=()=>{
  const url=URL.createObjectURL(new Blob([JSON.stringify(runData,null,2)],{type:'application/json'}))
  const a=document.createElement('a')
  a.href=url;a.download=idAt(active)+'-run.json';a.click()
  setTimeout(()=>URL.revokeObjectURL(url),1500)
}
el('back').onclick=()=>location.hash=idAt(active-1)
el('next').onclick=()=>location.hash=idAt(active+1)
const list=()=>{
  const term=el('search').value.trim().toLowerCase()
  el('list').innerHTML=catalog.filter(p=>p.slice(1,9).join(' ').toLowerCase().includes(term)).map(([,slug,title,cat,stack])=>
    `<a href="#${slug}" data-id="${slug}"><span><strong>${esc(title)}</strong><small>${esc(stack)}</small></span><span class="micro">${esc(cat)}</span></a>`).join('')||'<p>No matches. Try Python, Spark or research.</p>'
}
el('search').oninput=list
el('browse').onclick=el('browse2').onclick=()=>{
  el('search').value='';list();el('library').showModal();el('search').focus()
}
el('list').onclick=e=>{if(e.target.closest('a'))el('library').close()}
document.querySelectorAll('dialog').forEach(d=>d.querySelector('.close').onclick=()=>d.close())
window.addEventListener('hashchange',openLab)
openLab()
