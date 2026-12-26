// The controls and the rendering use the same calculation and exact units.
const scenes = {noor:r=>field(r.data)}
const ink='var(--fg)',gold='#ffca6b',pink='#ff9dbe'
const many=(n,f)=>range(n).map(f).join('')
const frame=content=>svg(content,'0 0 720 340')
const group=(content,attributes)=>`<g ${attributes}>${content}</g>`
const shape=(d,fill,extra='')=>`<path d="${d}" fill="${fill}" ${extra}/>`
const rotate=(cx,cy,r,deg)=>[cx+r*Math.cos((deg-90)*Math.PI/180),cy+r*Math.sin((deg-90)*Math.PI/180)]
function arc(x,y,r,start,span,color,w=4) {
  const unit=Math.min(359.999,Math.max(0,span))
  return shape('M'+rotate(x,y,r,start)+' A'+[r,r,0,unit>180?1:0,1,...rotate(x,y,r,start+unit)].join(' '),'none',`stroke="${color}" stroke-width="${w}"`)
}
const symbol=(x,y,size,c,text)=>circle(x,y,size,c)+txt(x,y+6,text,'#161b2c',19)
const touch=(i,v,html)=>group(html,`data-field="${i}" data-set="${esc(v)}"`)
const button=(i,v,html,cls='')=>`<button class="pick ${cls}" data-field="${i}" data-set="${esc(v)}">${html}</button>`
function steps(markup,at,max,description){
  return markup+`<div class="stepper"><button aria-label="Previous step" data-step="-1" ${at===0?'disabled':''}>←</button><span aria-live="polite">${esc(description)} · ${at} / ${max}</span><button aria-label="Next step" data-step="1" ${at===max?'disabled':''}>→</button></div>`
}
const polar=(x,y,r,n,offset=0)=>range(n).map(i=>rotate(x,y,r,i*360/n+offset))
function linePlot(rows,x,y,w,h,colors){
  const lo=Math.min(...rows.flat()),hi=Math.max(...rows.flat())
  const yOf=v=>y+h-(v-lo)/(hi-lo||1)*h
  let s=many(3,i=>{
    const v=lo+(hi-lo)*i/2
    return txt(x-12,yOf(v)+5,fmt(v,2),ink,16,'end')+path([[x,yOf(v)],[x+w,yOf(v)]],ink,1,'opacity=".24"')
  })
  rows.forEach((values,i)=>{
    const points=values.map((v,j)=>[x+j*w/(values.length-1),yOf(v)])
    s+=path(points,colors[i],3,'class="trace"')+circle(...points.at(-1),4.5,colors[i])
  })
  return s
}
scenes.sova=({data:d,rows},v)=>{
  const pulse=d.interrupted?'#ff97ae':'#a6eacc'
  let s='<defs><linearGradient id="lens" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#ae99fb" stop-opacity=".42"/><stop offset="1" stop-color="#815aba" stop-opacity=".03"/></linearGradient></defs>'
  s+=many(7,i=>arc(360,121,31+i*16,0,360,'#342857',1))
  for(const flip of [1,-1]){
    let side=shape('M12 79Q52 62 139 78L154 89L146 112Q140 175 99 175L58 171Q26 166 12 102Z','url(#lens)','stroke="#d8c4ff" stroke-width="6"')
    side+=shape('M149 98L187 42L159 38L113 65','none','stroke="#9083c7" stroke-width="7" stroke-linejoin="round"')
    side+=path([[45,94],[90,86],[125,93]],'#d1cff8',1.4)
    side+=many(12,i=>rect(172+i*12,121-Math.abs(Math.sin(i*1.76+.9))*32,5,6+Math.abs(Math.sin(i*1.76+.9))*62,pulse,3))
    s+=group(side,'transform="translate(360 0) scale('+flip+' 1)"')
  }
  s+=path([[346,97],[374,97]],'#eadfff',8)+circle(360,92,13,'#cbbaff')+circle(360,92,8,'#120d23')+circle(363,89,3,mint)
  s+=txt(360,216,d.prompt,ink,25)
  rows.forEach(([label,a,b],i)=>{
    const y=244+i*50
    s+=txt(9,y+14,i?'Cue':'Voice',ink,18,'start')+rect(100,y,595,17,'#3f3260',8)+rect(100+a*.19,y,Math.max(2,(b-a)*.19),17,i?pulse:'#a78dfa',8)
  })
  return frame(s)
}
scenes.dorms=({data:d},v)=>{
  const snowy=v[1]==='Snow', coords={Gate:[62,197],Quad:[223,124],Gym:[355,264],West:[375,60],North:[573,105],East:[643,253]}
  let s=rect(0,0,720,340,snowy?'#e4f0f6':'#dcecc6',14)
  s+=shape('M0 271Q83 230 188 301T481 321T720 305V340H0Z','#92c8d2')
  for(const [x,y] of [[90,40],[296,221],[476,178],[606,75],[177,237],[428,277],[110,155],[522,40],[271,63]]){
    s+=many(6,i=>circle(x+(i%3)*14,y+(i>>1)*13,10,snowy?'#b4d7cb':'#8cba78'))
  }
  for(const [a,b] of d.links){
    s+=path([coords[a],coords[b]],'#fffcef',17)
    if(snowy&&[a,b].includes('Gym'))s+=path([coords[a],coords[b]],'#c7826f',4,'stroke-dasharray="7 5"')
  }
  const pts=d.path.map(k=>coords[k])
  s+=path(pts,'#103a31',11)+path(pts,'#ff8138',6,'class="trace"')
  for(const [name,[x,y]] of Object.entries(coords)){
    const f=name===v[0]?'#eb5721':'#224c40'
    const label=y<100?y+20:y-56
    const b=rect(x-21,y-15,42,29,'#fffefa',4)+shape(`M${x-27} ${y-10}l27 -22 27 22Z`,f)+rect(x-5,y-5,10,18,f)+
      rect(x-42,label,84,26,f,13)+txt(x,label+19,name,'#fff',18)
    s+=['East','North','West'].includes(name)?touch(0,name,b):b
  }
  const j=Math.max(1,d.legs.findIndex(x=>x>=d.walked))
  const t=(d.walked-d.legs[j-1])/(d.legs[j]-d.legs[j-1])
  const [x,y]=pts[j].map((n,i)=>n*t+pts[j-1][i]*(1-t))
  s+=circle(x,y,20,'#fff')+circle(x,y,15,'#163e30')+rect(x-7,y-6,14,13,'#ffb261',2)+rect(x-2,y-6,4,5,'#fff4dc')
  if(v[1]!=='Dry')s+=group(many(65,i=>snowy?circle((i*117)%708,(i*i*17)%321,3,'#fff'):path([[(i*117)%708,(i*i*17)%321],[(i*117)%708-4,(i*i*17)%321+9]],'#558d9a',1.4)),'class="weather" pointer-events="none"')
  return frame(s)+`<div class="route-stop">${['At gate','On foot','Delivered'].map((k,i)=>`<span class="${k===d.status?'current':''}">${i+1} · ${k}</span>`).join('')}</div>`
}
scenes.connect=({data:d},v)=>{
  const colors=['#c9ff7e','#87bcff','#ffbf95','#dfb0ff']
  let a=0,s=arc(190,167,123,0,360,'#283959',34)
  const rows=Object.entries(d.centimes)
  rows.forEach(([k,n],i)=>{
    const t=360*n/(v[0]*100)
    if(n)s+=arc(190,167,123,a,Math.max(.2,t-1.4),colors[i],34)
    a+=t
    s+=circle(377,79+57*i,7,colors[i])+txt(399,86+57*i,k,cream,19,'start')+txt(684,86+57*i,(n/100).toFixed(2),cream,23,'end')
    if(i<3)s+=path([[374,109+57*i],[686,109+57*i]],'#334b70',1)
  })
  return frame(s+txt(190,145,'SHIFT TOTAL','#ccdef8',16)+txt(190,193,v[0]+' MAD',cream,36)+txt(686,35,'MAD','#adc6e6',16,'end'))
}
scenes.darija=({rows},v)=>{
  const tile=many(12,i=>group(shape('M0 -42L8 -14L0 0L-8 -14Z',i%2?'#b0391d':'#154680')+shape('M0 -69L10 -50L0 -35L-10 -50Z',i%2?'#e2a43d':'#458d8e'),'transform="rotate('+i*30+')"'))
  const pattern=frame(many(5,i=>group(tile,`transform="translate(${80+i*140} 162)"`)))
  return `<div class="lexicon"><div class="lemma">${pattern}<b lang="ar" dir="rtl">${esc(v[0])}</b><small>Darija · الدارجة</small></div><div class="entries">${rows.map(([k,n,ok])=>`<div><strong dir="rtl" lang="ar">${esc(k)}</strong><span>${n.toFixed(3)} ${ok?'◆':'◇'}</span></div>`).join('')}</div></div>`
}
scenes.observer=({rows},v)=>{
  let s=many(170,i=>circle((i*193.67)%720,(i*i*67.3)%339,i%13===0?1.6:.6,i%5?'#7f87b5':'#ffc5a8'))
  s+=many(4,i=>arc(360,170,46+i*43,0,360,'#222747',1))
  s+=path([[60,170],[660,170]],'#353051',1,'stroke-dasharray="2 9"')+path([[360,8],[360,332]],'#353051',1,'stroke-dasharray="2 9"')
  rows.forEach((list,i)=>{
    const points=list.map(([x,y])=>[x*.56+24,y*.45+8])
    const c=['#8de5ff','#ffbc83','#c3acff'][i%3]
    s+=path(points,c,1.5,'class="trace"')+circle(...points.at(-1),8,c+'30')+circle(...points.at(-1),3,c)
  })
  return frame(s+txt(14,30,'T + '+v[2],ink,16,'start')+txt(706,315,'Σ 32',ink,16,'end'))
}
scenes.puzzle=({data:{board,moves}},v,step)=>{
  const a=board.slice(),at=Math.min(step,moves.length)
  for(const n of moves.slice(0,at)){const j=a.indexOf(0),k=a.indexOf(n);a[j]=n;a[k]=0}
  let s=''
  a.forEach((n,i)=>{
    const x=72+(i%4)*80,y=8+(i>>2)*80
    const tile=rect(x,y+5,73,72,n?'#ba786e':'#391326',10)+(n?rect(x,y,73,72,n===moves[at]?gold:n===i+1?'#ffd8bd':'#fff7ef',10)+txt(x+36,y+46,n,'#521d33',30):'')
    s+=n===moves[at]?group(tile,'data-step="1"'):tile
  })
  s+=txt(539,90,at===moves.length?'SOLVED':'NEXT TILE','#ffd8bd',19)+txt(539,183,moves[at]??'✓',gold,82)+txt(539,243,'A* · '+v[1],cream,18)
  return steps(frame(s),at,moves.length,'Move')
}
scenes.papers=({data:d})=>{
  const nodes=[[31,174],[123,174],[218,82],[310,42],[310,162],[410,71],[218,278],[530,84],[497,242],[671,174]]
  let s=many(13,i=>path([[0,15+i*26],[720,15+i*26]],'#e4e1da',1))
  d.graph.forEach((deps,i)=>deps.forEach(j=>{
    const [x,y]=nodes[j],[u,w]=nodes[i],angle=Math.atan2(w-y,u-x),r=180*angle/Math.PI
    const arrow=group(shape('M-10 -6L0 0L-10 6Z',i?'#6686a8':'#ca411b'),`transform="translate(${u-27*Math.cos(angle)} ${w-27*Math.sin(angle)}) rotate(${r})"`)
    s+=path([[x,y],[u,w]],i?'#89a3c3':'#ca411b',2,i?'':'stroke-dasharray="6 4"')+arrow
  }))
  nodes.forEach(([x,y],i)=>{
    const yes=d.ids.includes(i),level=d.layers.findIndex(row=>row.includes(i))
    const node=circle(x,y,25,yes?'#174675':'#e4e0d4')+txt(x,y+6,'P'+(i+1),yes?'#fff':ink,16)
    s+=level<0?node:touch(1,level+1,node)
  })
  return frame(s+txt(690,318,d.layers.length?'Prerequisite → paper':'Cyclic dependency',d.layers.length?ink:'#ac2f18',17,'end'))
}
scenes.clarity=({data:d},v)=>{
  const before=words(v[0])
  const final=d.result.split(/(\s+)/).map(w=>words(w).some(token=>!before.includes(token))?'<mark>'+esc(w)+'</mark>':esc(w)).join('')
  return `<div class="copydesk"><small>REVISED PASSAGE</small><p dir="auto">${final||'Your version will appear here.'}</p><hr><small>LOCAL DICTIONARY · ${esc(v[1].toUpperCase())}</small></div>`
}
scenes.tutor=({rows,data:d})=>`<div class="board"><small>CALCULUS II &nbsp; / &nbsp; LECTURE NOTES</small><p>${esc(rows[0])}</p><div>${['Integration by parts','Geometric series','Substitution'].map((k,i)=>button(0,k,`<b>0${i+1}</b> ${k}`)).join('')}</div></div>`
scenes.cnn=({data:d},v)=>{
  const accuracy=d.scores[v[0]]
  let s=many(100,i=>{
    const x=28+(i%10)*32,y=13+Math.floor(i/10)*32
    const p=Math.max(0,Math.min(1,accuracy-i))
    return rect(x,y,27,27,'#415995',2)+rect(x,y,27*p,27,'#cbff65',2)
  })
  s+=txt(402,55,'CHECKPOINTS','#adceff',18,'start')
  Object.entries(d.scores).forEach(([k,n],i)=>{
    const y=80+i*59,on=v[0]===k,color=on?'#172a65':ink
    s+=touch(0,k,rect(386,y,318,50,on?'#cbff65':'#253e82',4)+txt(403,y+32,k,color,18,'start')+txt(687,y+32,n+'%',color,19,'end'))
  })
  return frame(s)
}
scenes.neural=({data:d})=>`<div class="league"><small>MODEL STANDINGS &nbsp; / &nbsp; ${esc(d.metric.toUpperCase())}</small>${d.ranking.map(([name,score],i)=>`<div><em>0${i+1}</em><b>${esc(name)}</b><strong>${pct(score)}</strong></div>`).join('')}</div>`
scenes.baseline=({rows})=>`<div class="tokens"><small>TF–IDF &nbsp; / &nbsp; WEIGHTED TERMS</small><div>${rows.map(([k,x])=>`<span class="weight-${Math.round(x*4)}">${esc(k)}<sup>${fmt(x,2)}</sup></span>`).join('')}</div></div>`
scenes.neighbors=({data:d},v)=>{
  const points=[[53,165],[142,71],[263,94],[290,214],[178,273],[80,236]]
  const q='ABCDEF'.indexOf(v[0]),t='ABCDEF'.indexOf(d.rows[0][0])
  let s=many(6,i=>path([points[q],points[i]],i===t?gold:'#38606c',i===t?5:1.5))
  s+=points.map(([x,y],i)=>touch(0,'ABCDEF'[i],symbol(x,y,27,i===q?mint:i===t?gold:'#9fc2c6','ABCDEF'[i]))).join('')
  d.rows.forEach(([id,value],i)=>{
    const y=63+53*i
    s+=txt(363,y+6,id)+rect(505,y-6,2,12,cream)+rect(505+Math.min(0,value*108),y-6,Math.abs(value)*108,12,value<0?'#f3998d':mint,5)+txt(712,y+7,value.toFixed(3),ink,18,'end')
  })
  return frame(s+txt(504,26,'COSINE SIMILARITY',ink,16))
}
