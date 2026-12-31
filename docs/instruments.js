
scenes.air=({rows,data})=>{
  let s=group(circle(567,75,49,'#ffd294')+many(45,i=>{
    const y=176+Math.abs(Math.sin(i*137))*74
    return rect(i*16,y,14,300-y,'#527393')+many(3,j=>rect(i*16+5,y+6+j*11,4,4,'#aacbd1'))
  })+shape('M152 271V142L140 136V120H151L154 61L157 120H169V136L157 142V271Z','#a6c5d1'),'opacity=".37"')
  s+=linePlot(rows,68,35,630,225,[cream,'#8dffd4','#ffad83'])
  s+=many(4,i=>{
    const j=Math.round(i*(data.predictions.length-1)/3)
    return txt(68+630*j/(data.predictions.length-1),282,String(data.predictions[j].hour).padStart(2,'0')+'h',ink,15)
  })
  return frame(s+['Observed','Rolling mean','Previous hour'].map((v,i)=>txt(139+i*224,324,v,[cream,'#8dffd4','#ffad83'][i],18)).join(''))
}
scenes.optimizer=({data:d,rows})=>{
  // Contours trace the radial component of the same sine loss.
  const p=(x,y)=>[158+10*x,168-10*y]
  let s=many(17,i=>arc(158,168,9*i+1,0,360,i%3?'#473750':'#795479',1))
  s+=path([[158,8],[158,326]],'#58415e',1)+path([[0,168],[320,168]],'#58415e',1)
  s+=symbol(...p(10,8),6,cream,'')
  const marks=[d.adam,d.gd]
  marks.forEach((m,i)=>{
    const [x,y]=p(...m.xy)
    s+=arc(x,y,8+i*5,0,360,[mint,sun][i],4)
  })
  s+=linePlot(rows,429,68,268,191,[mint,sun])
  s+=txt(158,333,'FINAL POSITION',ink,16)+txt(555,34,'LOSS / STEP',ink,16)
  return frame(s+txt(450,301,'Adam',mint,18)+txt(598,301,'Gradient',sun,18))
}
scenes.ghost=({data:d})=>`<div class="ghost-grid">${d.cells.map((c,i)=>`<button data-cell="${i}" class="cell-${c}" aria-label="Column ${i%13+1} row ${1+Math.floor(i/13)} · ${['excluded','possible','probe'][c]}">${c===2?svg(shape('M5 28V14C5 0 27 0 27 14V28L21 24L16 28L11 24Z','#caff83')+circle(13,14,2,'#291734')+circle(20,14,2,'#291734'),'0 0 32 32'):''}</button>`).join('')}</div>`
scenes.heap=({data:d})=>{
  const weight=node=>1+sum(node[1].map(weight)),w=662/sum(d.roots.map(weight))
  let i=0,s=''
  function branch(node,y,parent){
    const p=[29+(i++ + .5)*w,y]
    if(parent)s+=path([parent,[p[0],parent[1]],p],'#8b7295',2)
    for(const child of node[1])branch(child,y+72,p)
    const small=node[0]===d.minimum
    s+=circle(...p,25,small?'#673683':'#e9dcf0')+txt(p[0],y+7,node[0],small?'#fff':ink,21)
  }
  d.roots.forEach(root=>branch(root,52))
  return frame(s+txt(350,327,'ROOT LIST  ·  '+d.roots.map(n=>n[0]).join('  /  '),ink,17))
}
scenes.blocks=({data:{path:actions}},v,step)=>{
  const at=Math.min(actions.length,step)
  const names=v[0].split('').sort(),stacks=names.map(c=>[c])
  let held=null
  for(const action of actions.slice(0,at)){
    const [first,second]=action.match(/[A-C]\b/g)
    if(action.startsWith('Pick')||action.startsWith('Unstack'))held=stacks.find(row=>row.includes(first)).pop()
    else{
      const target=action.startsWith('Stack')?stacks.find(row=>row.includes(second)):stacks.find(row=>!row.length)
      target.push(held);held=null
    }
  }
  function block(x,y,c){
    const color={A:'#ff9c62',B:'#86c8ff',C:'#ffda5e'}[c]
    return group(rect(0,0,96,65,'#1c344f',7)+rect(0,-5,96,65,color,7)+txt(48,38,c,'#132c4a',35),`transform="translate(${x-48} ${y-32})"`)
  }
  let s=rect(55,15,610,10,'#a6b7c7')+rect(40,292,640,12,'#193658',5)
  stacks.forEach((row,i)=>row.forEach((c,j)=>s+=block(145+i*209,257-69*j,c)))
  const x=held?365:565
  s+=rect(x-36,10,72,27,'#244567',5)+path([[x,26],[x,58]],'#244567',5)
  s+=path([[x-62,95],[x-62,55],[x+62,55],[x+62,95]],'#244567',9)
  if(held)s+=block(x,99,held)
  return steps(frame(s),at,actions.length,at?actions[at-1]:'Start')
}
scenes.debug=({data:d},v)=>`<div class="profiler"><small>● &nbsp; ● &nbsp; ● &nbsp;&nbsp; traversal.py</small>
  <h3>depth = ${d.depth} <i>/ ${esc(v[1])}</i></h3>
  ${['dfs','bfs'].map(k=>`<div><b>${k.toUpperCase()}</b><code>${d[k]}${d.unit}</code></div><div class="segs">${many(32,j=>`<span class="${j<Math.round(32*d[k]/Math.max(d.dfs,d.bfs))?'on':''}"></span>`)}</div>`).join('')}</div>`
scenes.incubator=({data:d})=>`<div class="mentor-list">${d.rows.map(([name,n],i)=>`<div class="mentor"><b>${esc(name.slice(0,1))}</b><div><strong>${esc(name)}</strong><small>${esc(d.profiles[name].join('  /  '))}</small></div><em>${n} of 2</em></div>`).join('')}</div>`
scenes.shop=({data:d},v)=>{
  // A lookbook page: the garment, a price, and sizes you can see are sold out.
  const [style,size,wanted]=v,tee=style==='Tee',sizes=['S','M','L','XL']
  const ink=tee?'#ff4b1f':'#2438c9',price=tee?160:320
  const body=tee?'M150 50L80 78L24 168L88 204L108 172L104 372H336L332 172L352 204L416 168L360 78L290 50Q220 108 150 50Z'
    :'M150 50L78 82L26 330L86 344L120 190L114 372H326L320 190L354 344L414 330L362 82L290 50Q220 108 150 50Z'
  const art=shape(body,ink)+shape('M150 50Q220 108 290 50Q220 84 150 50Z','#0000002e')+shape(tee?'M108 352H332':'M114 346H326M114 372V346M326 372V346','none','stroke="#ffffff55" stroke-width="3"')+txt(220,200,'BIGONEZ','#fff',46)+txt(220,232,'BRAND','#fff',18)
  const have=d.stock[sizes.indexOf(size)]
  const picks=sizes.map((z,i)=>{
    const out=!d.stock[i]
    const face=rect(1,1,70,58,z===size?'var(--ink)':'transparent')+txt(36,39,z,z===size?'var(--paper)':'currentColor',24)+(out?path([[8,52],[64,8]],'currentColor',2):'')
    return `<div class="size${out?' out':''}">${svg(group(face,`data-field="1" data-set="${z}"`),'0 0 72 60')}<span>${out?'sold out':d.stock[i]+' left'}</span></div>`
  }).join('')
  const say=!have?`No ${style.toLowerCase()} in ${size}.`:d.units<wanted?`Only ${d.units} of ${wanted} can ship.`:`All ${wanted} can ship.`
  return `<div class="look"><p class="name">${esc(style)}</p>${svg(art,'0 0 440 390')}
    <div class="buy"><p class="price">${price}<small>MAD</small></p><p class="say">${say}</p></div>
    <div class="sizes">${picks}</div></div>`
}
scenes.plans=({data:d},v)=>{
  let s=shape('M42 47Q360 -8 678 47L667 151Q360 119 53 151Z','#faeee0')+txt(360,91,v[0].toUpperCase(),'#7a1631',27)
  s+=shape('M60 148L0 337H720L660 148Q365 118 60 148','#ad2239','opacity=".12"')
  for(let i=0;i<6;i++){
    const col=i>=v[1]?'#35242a':i<d.capacity[v[0]]?'#ffaca1':'#903840'
    let chair=rect(-33,-50,66,76,col,15)+rect(-43,-13,86,35,col,12)+rect(-35,1,70,6,'#291522',3)
    chair+=txt(0,-16,i>=v[1]?'·':i<d.capacity[v[0]]?i+1:'×',i>=v[1]||i>=d.capacity[v[0]]?cream:'#641d30',22)
    s+=touch(1,i+1,group(chair,`transform="translate(${98+i*104} ${239+Math.abs(i-2.5)*10})"`))
  }
  return frame(s+txt(360,325,'Available seats · '+d.capacity[v[0]],cream,16))
}
scenes.retail=({data:d,rows:r})=>{
  const peak=d.peak[1]/1000
  return frame(txt(20,28,'SALES / £000',ink,17,'start')+txt(700,28,'HOURLY TOTALS',ink,17,'end')+
    path([[18,55],[702,55]],ink,1,'stroke-dasharray="4 5"')+
    r.map(([k,v],i)=>{
      const w=652/r.length,x=34+w*i,h=v/peak*184,hot=k===d.peak[0]
      return rect(x+w*.16,275-h,w*.68,h,hot?'#d75f32':'#196650',2)+
        txt(x+w/2,303,k,ink,16)+((hot||r.length<=8)?txt(x+w/2,263-h,fmt(v,0),ink,16):'')
    }).join('')+path([[18,325],[702,325]],ink,1,'stroke-dasharray="4 5"'))
}
scenes.stream=({data:d},v)=>{
  let s=txt(18,45,'EVENT OFFSET',ink,18,'start')+txt(699,45,'LAG '+d.lag,gold,18,'end')
  s+=many(12,i=>touch(1,i+1,rect(19+57*i,73,50,50,i<d.nextOffset?mint:'#294759',7)+txt(44+57*i,105,i,i<d.nextOffset?'#132731':ink,18)))
  d.batches.forEach(({start,end,counts},i)=>{
    const w=(end-start+1)*57-7,x=19+start*57
    s+=path([[x,141],[x,158],[x+w,158],[x+w,141]],ink,2)+txt(x+w/2,189,'B'+(i+1),ink,16)
    let j=0
    for(const k of ['ok','retry','fail']){
      const n=counts[k]||0
      if(n)s+=rect(x+(j*57),211,n*57-7,44,{ok:mint,retry:gold,fail:'#ff8877'}[k],4)
      j+=n
    }
  })
  return frame(s+['Success','Retry','Failure'].map((k,i)=>txt(135+221*i,313,k,[mint,gold,'#ff8877'][i],19)).join(''))
}
scenes.kafka=({data:d},v)=>{
  // Drawn as a transit map: each partition is a line, each consumer a station.
  const [partitions,consumers,groups]=v
  const inks=['#e32017','#0057b8','#00843d','#f2a900','#8e258d','#f36f21','#0098d8','#8a5a2b','#e4579b']
  const idle=Math.max(0,consumers-partitions)
  const head=idle?`${idle} consumer${idle>1?'s have':' has'} nothing to read.`
    :consumers===partitions?'Full. One line per consumer.':'Every consumer is busy.'
  const sub=`${partitions} partition${partitions>1?'s':''}, ${consumers} consumer${consumers>1?'s':''} in each group`
  const maps=d.assignments.map(({group,members})=>{
    const rows=Math.max(partitions,consumers),height=rows*34+10
    const from=p=>22+34*p,to=i=>22+34*i
    let lines='',stations=''
    members.forEach((list,i)=>{
      list.forEach((p,k)=>{
        const y0=from(p),y1=to(i)+(k-(list.length-1)/2)*Math.min(7,22/list.length)
        const run=Math.min(150,Math.abs(y1-y0)),x=250-run/2
        lines+=path([[44,y0],[x,y0],[x+run,y1],[356,y1]],inks[p],5,'class="trace"')
      })
      const y=to(i)
      stations+=`<g class="${list.length?'on':'off'}">${rect(352,y-14,22,28,'var(--station)',11)}${txt(386,y+6,list.length?'Consumer '+(i+1):'Consumer '+(i+1)+', idle','currentColor',21,'start')}</g>`
    })
    const starts=range(partitions).map(p=>circle(30,from(p),14,inks[p])+txt(30,from(p)+6,p,p===3?'#111':'#fff',16)).join('')
    return `<figure><figcaption>Group ${group}</figcaption>${svg(lines+starts+stations,'0 0 580 '+height)}</figure>`
  }).join('')
  return `<div class="metro"><p class="say">${head}</p><p class="sub">${sub}</p>${maps}</div>`
}
scenes.logs=({data:d},v)=>{
  // Every request is one dot on a latency axis, so the slow ones stand apart.
  const [filter,slow]=v,total=sum(d.rows.map(r=>r.slow))
  const worst=[...d.rows].sort((a,b)=>b.slow-a.slow||b.average-a.average)[0]
  const head=!worst?'No requests match.':!total?`Nothing is as slow as ${slow} ms.`
    :`<em>${esc(worst.path)}</em> has ${worst.slow} of ${total} slow request${total>1?'s':''}.`
  const x=ms=>24+Math.min(700,ms)/700*512
  const lanes=d.rows.map(r=>{
    const dots=d.requests.filter(q=>q.path===r.path).map(q=>`<circle cx="${x(q.duration)}" cy="34" r="11" class="${q.duration>=slow?'late':'fine'}${q.status>=400?' bad':''}"/>`).join('')
    const line=path([[24,34],[536,34]],'var(--rule)',2)
    const mark=path([[x(slow),6],[x(slow),62]],'currentColor',2,'stroke-dasharray="3 5"')
    return `<div class="lane"><p><b>${esc(r.path)}</b><span>mean ${fmt(r.average)} ms, ${r.errors} error${r.errors===1?'':'s'}</span></p>${svg(line+mark+dots,'0 0 560 68')}</div>`
  }).join('')
  return `<div class="probe"><p class="say">${head}</p><p class="key"><i class="late"></i>${slow} ms or slower <i class="fine"></i>faster <i class="ring"></i>error response</p>${lanes}<p class="axis"><span>0 ms</span><span>350 ms</span><span>700 ms</span></p><p class="sub">${d.rejected} malformed line skipped. ${filter==='All'?'All statuses':filter+' only'}.</p></div>`
}
scenes.hive=({rows:r,data:d})=>{
  let s=txt(24,39,'MAPPERS',ink,17,'start')
  d.mappers.forEach((m,i)=>{
    const y=77+i*43
    const count=sum(Object.values(m))
    s+=rect(20,y-15,169,32,'#ffe291',16)+txt(103,y+7,'M'+(i+1)+' · '+count,ink,18)
    s+=path([[190,y],[232,168],[303,168]],'#c48428',1.4)
  })
  if(!r.length)s+=txt(490,181,'Enter some words',ink,22)
  r.forEach(([word,n],i)=>{
    const x=339+(i%3)*146,y=96+Math.floor(i/3)*143
    const pts=polar(x,y,69,6,0)
    s+=shape('M'+pts.join('L')+'Z',['#ffb627','#ffd167','#ffdc93','#ffdf84','#ffdf84','#ffdf84'][i],'stroke="#fff3c5" stroke-width="6"')
    s+=txt(x,y-7,word.length>9?[...word].slice(0,8).join('')+'…':word,ink,17)+txt(x,y+26,n,ink,25)
  })
  return frame(s)
}
scenes.hdfs=({data:d},v)=>{
  let s=many(4,i=>{
    const x=20+i*175,down=v[2]==='Node '+(i+1)
    let host=rect(x,22,154,292,down?'#542c35':'#244561',12)+txt(x+77,59,'Node '+(i+1),ink,22)
    host+=d.blocks.map((b,j)=>{
      const used=b.nodes.includes(i+1)
      return rect(x+16,77+j*33,122,27,used?(down?'#ff9289':mint):'#102a40',4)+txt(x+77,96,used?'B'+(j+1)+' '+b.size+'MB':'—',used?'#13283e':gray,15)
    }).join('')
    host+=txt(x+77,299,down?'OFFLINE':'ONLINE',down?'#ffb1ac':mint,16)
    return touch(2,down?'None':'Node '+(i+1),host)
  })
  return frame(s)
}
scenes.climate=({data:d},v)=>{
  // A wall panel: big readings, then the history, with a missed reading left as a gap.
  const [sample,unit]=v,latest=d.latest,stale=latest.sample!==sample
  const byId=new Map(d.series.map(r=>[r.sample,r]))
  const x=i=>25+(i-1)*50
  const chart=(key,lo,hi,cls,pick)=>{
    const y=val=>72-(val-lo)/(hi-lo)*64
    let s=many(3,i=>path([[0,8+i*32],[600,8+i*32]],'var(--rule)',1)),run=[]
    const flush=()=>{if(run.length>1)s+=path(run,'currentColor',3);run=[]}
    for(let i=1;i<=sample;i++){
      const r=byId.get(i)
      if(!r){flush();s+=rect(x(i)-25,0,50,80,'var(--gap)');continue}
      run.push([x(i),y(r[key])])
    }
    flush()
    s+=d.series.map(r=>circle(x(r.sample),y(r[key]),r.sample===latest.sample?7:3.5,'currentColor')).join('')
    if(pick)s+=many(12,i=>touch(0,i+1,rect(i*50,0,50,80,'transparent')))
    return `<div class="rm-chart ${cls}"><p>${key==='temp'?'Temperature':'Humidity'}<span>${lo} to ${hi}${key==='temp'?unit:'%'}</span></p>${svg(s,'0 0 600 80')}</div>`
  }
  const missed=range(sample).map(i=>i+1).filter(i=>!byId.has(i))
  const status=stale?`Sensor missed sample ${sample}. Showing the reading from sample ${latest.sample}.`
    :`Sample ${sample} of 12${missed.length?`. Sample ${missed.join(', ')} was missed and left blank`:''}.`
  const [lo,hi]=unit==='°C'?[15,30]:[59,86]
  return `<div class="rm ${stale?'stale':''}">
    <div class="rm-now">
      <div class="rm-temp"><span>Temperature</span><b>${latest.temp}<small>${unit}</small></b></div>
      <div class="rm-hum"><span>Humidity</span><b>${latest.humidity}<small>%</small></b></div>
    </div>
    <p class="rm-status">${status}</p>
    ${chart('temp',lo,hi,'rm-t',true)}${chart('humidity',30,70,'rm-h',false)}
    <p class="rm-axis"><span>Sample 1</span><span>Sample 12</span></p>
  </div>`
}
scenes.motor=({data:d,rows},v)=>{
  let s=many(23,i=>path([[i*32,0],[i*32,336]],'#193860',1))+many(11,i=>path([[0,32*i],[720,32*i]],'#193860',1))
  s+=rect(5,99,61,142,'#ec705e',6)+rect(297,99,61,142,'#418cce',6)+txt(35,177,'N',cream,26)+txt(328,177,'S',cream,26)
  s+=many(6,i=>path([[66,112+22*i],[296,112+22*i]],'#89b9ea',1,'stroke-dasharray="4 6"'))
  const theta=v[0]*Math.PI/180,dx=92*Math.sin(theta),dy=92*Math.cos(theta)
  const poly=[[181-dx,170+dy],[181+dx,170-dy]]
  s+=path(poly,'#ffc582',16)+path(poly,'#753922',2)
  s+=circle(181,170,14,'#ffdfbc')+circle(181,170,6,'#244675')
  s+=path([[181,170],rotate(181,170,99,90+v[0])],mint,3)+circle(...rotate(181,170,99,90+v[0]),6,mint)
  const peak=Math.max(...rows[0].map(Math.abs))||1
  const curve=d.curve.map(([a,t])=>[418+a*.79,165-103*t/peak])
  s+=path([[400,165],[711,165]],gray,2)+path(curve,gold,3)+circle(...curve[v[0]/5],9,mint)
  return frame(s+txt(184,321,'COIL  /  '+v[0]+'°',ink,18)+txt(550,321,'TORQUE  /  mN·m',ink,18))
}
