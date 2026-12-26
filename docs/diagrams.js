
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
