
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const mint='#8ceac9',sun='#ffba79',cream='#fff7db',gray='#416966'
const rect=(x,y,w,h,fill,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`
const circle=(x,y,r,fill)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`
const txt=(x,y,value,color=cream,s=18,anchor='middle')=>`<text x="${x}" y="${y}" fill="${color}" font-size="${s}" text-anchor="${anchor}">${esc(value)}</text>`
const path=(points,color,width=2,extra='')=>`<polyline points="${points.map(p=>p.join(',')).join(' ')}" stroke="${color}" fill="none" stroke-linejoin="round" stroke-width="${width}" ${extra}/>`
const svg=(content,box='0 0 680 265')=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" aria-hidden="true">${content}</svg>`
function field({matches}){
  // Perspective view of a heliostat field. All three marked mirrors
  // have the same target. The warning colour depends on the lead time.
  let scene=`<defs>
   <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#093535"/><stop offset=".2" stop-color="#386a67"/><stop offset=".42" stop-color="#ed9963"/><stop offset=".53" stop-color="#ffcd83"/><stop offset="1" stop-color="#a94829"/></linearGradient>
   <linearGradient id="land" x2=".2" y2="1"><stop stop-color="#944a2e"/><stop offset="1" stop-color="#251f24"/></linearGradient>
   <linearGradient id="glass" x2=".3" y2="1"><stop stop-color="#ffd391"/><stop offset=".35" stop-color="#c68555"/><stop offset=".44" stop-color="#60918e"/><stop offset="1" stop-color="#195458"/></linearGradient>
   <radialGradient id="glow"><stop stop-color="#fffbd0"/><stop offset=".12" stop-color="#ffdb70" stop-opacity=".9"/><stop offset="1" stop-color="#ff961c" stop-opacity="0"/></radialGradient>
   <g id="panel"><path d="M0 1V11" stroke="#171e21" stroke-width="3"/><rect x="-19" y="-8" width="38" height="16" fill="url(#glass)" stroke="#e2b587" stroke-width=".8"/><path d="M-10 -8v16 M0 -8v16 M10 -8v16 M-19 0h38" stroke="#183639" stroke-width=".9"/></g>
  </defs>`+rect(0,0,940,410,'url(#sky)')+circle(659,153,137,'url(#glow)')+circle(659,153,33,'#fff3bf')
  for(let layer=0;layer<4;layer++){
    const pts=range(119).map(i=>[i*8,Math.round(168+layer*14+Math.sin(i*.18+layer*2)*12+Math.sin(i*.38+layer)*7+Math.sin(i*9)*4+10*Math.cos(i*.07))])
    scene+=`<polygon fill="${['#b77052','#914e3d','#613a32','#393032'][layer]}" points="0,245 ${pts.join(' ')} 944,245"/>`
  }
  scene+=rect(0,223,940,190,'url(#land)')
  scene+='<path fill="#412827" d="M456 240L466 113H483L494 240Z"/><path fill="#fcb66d" d="M478 113H483L494 240H477Z"/>'+rect(463,94,24,31,'#fceeb3')+rect(461,92,28,5,'#1e3738')+rect(474,78,2,14,'#202e31')
  let beams=''
  for(let row=0;row<12;row++){
    const scale=.19+.0066*row*row
    for(let col=-Math.ceil(11/scale);col<=Math.ceil(11/scale);col++){
      const x=470+(col+row%2/2)*48*scale
      const y=232+row*4+.94*row*row-34*((x-470)/490)**2
      if(x< -20||x>960||Math.abs(x-475)<16+row)continue
      const slope=(x-470)/55
      scene+=`<use href="#panel" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${slope.toFixed(1)}) scale(${scale.toFixed(3)})"/>`
      if((row*5+col)%11===0) beams+=path([[x,y],[475,105]],'#ffe4a5',.65,'opacity=".34"')
    }
  }
  scene+=`<g class="beam">${beams}${circle(475,108,63,'url(#glow)')}</g>`+circle(475,108,9,'#fffde1')
  ;[[246,325],[536,369],[708,302]].forEach(([x,y],i)=>{
    const ink=matches[i]?mint:sun,py=y-78
    scene+=`<g data-mirror="${i}">${path([[x,y],[x,py]],ink,2)}${circle(x,y,14,ink+'48')}${circle(x,y,6,ink)}${circle(x,py,25,'#093331')}<circle cx="${x}" cy="${py}" r="24" fill="none" stroke="${ink}" stroke-width="2"/>${txt(x,py+8,'ABC'[i],ink,25)}</g>`
  })
  return svg(scene,'0 0 940 410').replace('<svg ','<svg preserveAspectRatio="xMidYMid slice" ')
}
function draw({view,rows:r,data:d}){
  let s=''
  if(view==='solar')return field(d)
  if(view==='quote')return `<div class="quote" dir="auto">${esc(r[0])}</div>`
  if(view==='bars'){
    const lo=Math.min(0,...r.map(a=>a[1])),hi=Math.max(0,...r.map(a=>a[1]))
    const x=v=>300*(v-lo)/(hi-lo||1)
    return '<div class="bars">'+r.map(([key,v,on=true])=>`<div class="bar"><span dir="auto">${esc(key)}</span><svg preserveAspectRatio="none" viewBox="0 0 300 14">${rect(0,0,300,14,gray,4)}${rect(x(Math.min(v,0)),0,Math.abs(x(0)-x(v)),14,on?(v<0?sun:mint):'#71928b',4)}</svg><b>${fmt(v,Math.abs(v)<1?3:2)}</b></div>`).join('')+'</div>'
  }
  if(view==='matrix'||view==='steps'){
    const rows=view==='steps'?r.map((label,i)=>[i+1+' · '+label]):r
    return '<div class="matrix">'+rows.map(row=>'<div>'+row.map(x=>`<span class="${x==='Lost'?'lost':x==='—'||x==='Idle'?'off':''}">${esc(x)}</span>`).join('')+'</div>').join('')+'</div>'
  }
  if(view==='map'){
    const coords={Gate:[64,142],Quad:[230,82],Gym:[316,214],North:[470,92],West:[376,34],East:[600,180]}
    const points=d.path.map(x=>coords[x])
    for(let i=0;i<14;i++)s+=path([[i*55,0],[i*55-70,268]],'#255354',1)
    d.links.forEach(([a,b])=>s+=path([coords[a],coords[b]],gray,7))
    s+=path(points,mint,6,'class="trace"')
    for(const [k,[x,y]] of Object.entries(coords))s+=circle(x,y,10,d.path.includes(k)?mint:gray)+txt(x,y+(y<60?36:-20),k,cream,19)
    let j=d.legs.findIndex(leg=>leg>=d.walked)||1
    if(j<0)j=d.legs.length-1
    const t=(d.walked-d.legs[j-1])/(d.legs[j]-d.legs[j-1])
    const p=points[j].map((v,i)=>v*t+(1-t)*points[j-1][i])
    s+=circle(...p,18,'#efa45c55')+circle(...p,10,sun)
  }
  if(view==='puzzle'){
    for(const [index,board] of [d.board,r].entries()){
      const x0=48+index*374
      s+=txt(x0+100,21,index?'Goal':'Start',mint)
      board.forEach((v,i)=>{
        const x=x0+i%4*52,y=38+(i>>2)*52
        s+=rect(x,y,48,48,v?(index?mint:cream):'#0a2625',7)
        if(v)s+=txt(x+24,y+31,v,'#06352f',23)
      })
    }
    s+=txt(337,152,'→',sun,42)
  }
  if(view==='line'){
    let lo=Math.min(...r.flat()),hi=Math.max(...r.flat())
    const y=v=>207-(v-lo)/(hi-lo||1)*172
    for(let i=0;i<4;i++){
      const v=lo+(hi-lo)*i/3
      s+=txt(89,y(v)+6,fmt(v,3),'#b6dcd0',16,'end')+path([[100,y(v)],[649,y(v)]],gray,1)
    }
    r.forEach((values,i)=>{
      const pts=values.map((v,j)=>[100+549*j/(values.length-1),y(v)])
      s+=path(pts,[mint,sun,cream][i],3,'class="trace"')
      if(d.curve)s+=circle(...pts[d.angle/5],9,sun)
    })
    const labels=d.curve?['Torque (mN·m)']:d.adam?['Adam','Gradient descent']:['Observed','Mean','Last']
    labels.forEach((l,i)=>s+=txt(i*182+150,250,l,[mint,sun,cream][i],17))
  }
  if(view==='columns'||view==='timeline'){
    if(view==='columns'){
      const w=640/r.length,m=Math.max(...r.map(x=>x[1]))||1
      r.forEach(([key,v],i)=>{
        const x=20+(i+.5)*w,h=v*165/m
        s+=rect(x-w*.36,215-h,w*.72,h,v===m?sun:mint,4)+txt(x,245,key)+txt(x,205-h,fmt(v,r.length>8?0:1),cream,15)
      })
    }else{
      r.forEach(([k,a,b],i)=>{s+=txt(16,82+i*85,k,cream,18,'start')+rect(168+a*.15,57+i*85,(b-a)*.15,36,i?mint:sun,5)})
      for(let i=0;i<4;i++)s+=txt(168+150*i,228,i+' s')
    }
  }
  if(view==='orbits')r.forEach((pts,i)=>{
    const mapped=pts.map(([x,y])=>[x*.55,y*.35])
    s+=path(mapped,i%4?mint:sun,1.6,'class="trace"')+circle(...mapped.at(-1),4,cream)
  })
  if(view==='ghost')d.cells.forEach((v,i)=>s+=rect(134+i%13*32,6+Math.floor(i/13)*32,28,28,[gray,mint,sun][v],5))
  if(view==='network'){
    const nodes=[[32,131],[121,131],[210,70],[298,38],[298,149],[393,70],[211,215],[519,70],[465,199],[632,131]]
    d.graph.forEach((deps,i)=>deps.forEach(j=>s+=path([nodes[j],nodes[i]],i===0?sun:gray,3)))
    nodes.forEach(([x,y],i)=>{s+=circle(x,y,24,d.ids.includes(i)?mint:cream)+txt(x,y+6,i+1,'#102f2c')})
  }
  if(view==='heap'){
    const weight=node=>1+sum(node[1].map(weight)),step=640/sum(d.roots.map(weight))
    let i=0
    function branch(node,y,parent){
      const p=[20+(i+++.5)*step,y]
      if(parent)s+=path([parent,p],gray,3)
      for(const child of node[1])branch(child,y+62,p)
      s+=circle(...p,21,node[0]===d.minimum?sun:mint)+txt(p[0],y+6,node[0],'#112f2d')
    }
    d.roots.forEach(root=>branch(root,40))
  }
  return svg(s)
}
