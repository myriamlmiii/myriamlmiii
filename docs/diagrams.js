
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const mint='#8ceac9',sun='#ffba79',cream='#fff7db',gray='#416966'
const rect=(x,y,w,h,fill,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`
const circle=(x,y,r,fill)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`
const txt=(x,y,value,color=cream,s=18,anchor='middle')=>`<text x="${x}" y="${y}" fill="${color}" font-size="${s}" text-anchor="${anchor}">${esc(value)}</text>`
const path=(points,color,width=2,extra='')=>`<polyline points="${points.map(p=>p.join(',')).join(' ')}" stroke="${color}" fill="none" stroke-linejoin="round" stroke-width="${width}" ${extra}/>`
const svg=(content,box='0 0 680 265')=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" aria-hidden="true">${content}</svg>`
function field({matches,leads}){
  // Hours of notice before each failure, on one shared timeline.
  const x=h=>60+(84-Math.max(12,Math.min(84,h)))/72*470
  let line=rect(x(72),8,x(48)-x(72),204,'var(--window)')+txt((x(72)+x(48))/2,30,'in time','currentColor',17)
  ;[84,72,48,24,12].forEach(h=>{line+=path([[x(h),212],[x(h),220]],'currentColor',1.5)+txt(x(h),240,h+' h','currentColor',16)})
  line+=path([[60,212],[530,212]],'currentColor',1.5)
  leads.forEach((list,i)=>{
    const y=70+i*55,ok=matches[i]!==null
    let row=rect(0,y-26,560,52,'transparent')+path([[60,y],[530,y]],'var(--rule)',2)
    row+=list.map(h=>`<circle cx="${x(h)}" cy="${y}" r="${h===matches[i]?13:9}" class="${h===matches[i]?'hit':'miss'}"/>`).join('')
    row+=circle(24,y,17,ok?'#1f2a7a':'#e8502a')+txt(24,y+7,'ABC'[i],'#fff',19)
    line+=`<g data-mirror="${i}">${row}</g>`
  })
  const n=matches.filter(h=>h!==null).length
  return `<div class="noor"><p class="say">${n===3?'All three mirrors were flagged in time.':n+' of 3 mirrors flagged in time.'}</p>${svg(line,'0 0 560 250')}<p class="sub">Hours of notice before each failure. Press a mirror to move its alert.</p></div>`
}
