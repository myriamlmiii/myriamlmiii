
const experiments = {}
const define=(id,fields,run)=>experiments[id]={fields,run}
const fmt=(n,d=1)=>Number(n.toFixed(d)).toLocaleString('en-US',{maximumFractionDigits:d})
const pct=x=>fmt(100*x,2)+'%'
const sum=xs=>xs.reduce((a,b)=>a+b,0)
const range=n=>Array.from({length:n},(_,i)=>i)
const output=(metrics,caption,data,view='bars',rows=[])=>({metrics,caption,data,view,rows})

define('noor',[['Mirror A',60,12,84,1,' h'],['Mirror B',12,12,84,1,' h'],['Mirror C',72,12,84,1,' h']],(a,b,c)=>{
  const leads=[[a,a-4],[b],[c]]
  const matches=leads.map(values=>values.find(x=>x>=48&&x<=72)??null)
  const n=matches.filter(x=>x!==null).length
  return output([['Failures flagged',n+' / 3'],['Precision',pct(n/4)],['Recall',pct(n/3)]],
    matches.map((lead,i)=>'ABC'[i]+' · '+(lead===null?(leads[i][0]<48?'too late':'too early'):lead+' h notice')).join('     /     '),
    {leads,matches,alerts:4,missed:3-n},'solar',leads)
})
define('dorms',[['Residence','East',['East','West','North']],['Weather','Rain',['Dry','Rain','Snow']],['Time since pickup request',6,0,20,1,' min']],(...args)=>{
  const r=dorms(...args)
  return output([['Order status',r.status],['Distance',r.metres+' m'],['Time left',r.remaining+' min']],r.path.join(' → ')+' · '+r.eta+' minutes including handoff.',r,'map')
})
define('sova',[['Language','Darija',['Darija','English']],['New event','Obstacle',['Obstacle','Text','Description']],['Arrival',600,0,2200,100,' ms']],(lang,event,t)=>{
  const prompt={Obstacle:['رد بالك، قدّامك عائق','Obstacle ahead'],Text:['الباب على اليمين','Door on the right'],Description:['كاين كرسي','There is a chair']}[event][Number(lang==='English')]
  const start=event==='Obstacle'?t:Math.max(t,1800),interrupted=start<1800
  return output([['Wait',start-t+' ms'],['Priority',event==='Obstacle'?'P1':'Queued'],['Language',lang]],prompt,
    {prompt,start,interrupted},'timeline',[['Current voice',0,Math.min(1800,start)],['New cue',start,start+850]])
})
define('connect',[['Shift earnings',300,50,1500,5,' MAD'],['Set aside',10,0,30,1,'%']],(income,rate)=>{
  const gross=income*100,tax=Math.floor(gross/100),reserve=Math.floor(gross*2/100),balance=gross-tax-reserve
  const savings=Math.floor(balance*rate/100),spend=balance-savings
  const pots={Spend:spend,Savings:savings,Tax:tax,Reserve:reserve}
  return output([['Available',fmt(spend/100,2)+' MAD'],['Saved',fmt(savings/100,2)+' MAD'],['Unallocated',gross-sum(Object.values(pots))+' ct']],
    'Each allocation rounds down to the nearest centime. The spending pot receives the remainder.',{centimes:pots},'bars',Object.entries(pots).map(([k,v])=>[k,v/100]))
})
define('darija',[['Query','بزاف',Object.keys(records.neighbors)],['Similarity cutoff',0.7,0.5,0.95,0.01]],(word,t)=>{
  const rows=records.neighbors[word],count=rows.filter(([,v])=>v>=t).length
  return output([['Closest term',rows[0][0]],['Cosine',rows[0][1].toFixed(3)],['Above cutoff',count+' / 5']],
    count?'Highlighted terms meet the cutoff. Similarity reflects shared context.':'No saved term clears this cutoff.',{rows,threshold:t},'bars',rows.map(([k,v])=>[k,v,v>=t]))
})
define('observer',[['World','swarm',['swarm','chaos','gravity']],['Gravity',28,0,80],['Steps',130,10,300,10]],(mode,gravity,steps)=>{
  let bodies=range(32).map(i=>({id:i,x:600+Math.cos(i*2.4)*(100+8*i),y:360+Math.sin(i*2.4)*(80+5*i),vx:Math.sin(i),vy:Math.cos(i),mass:18+i%5}))
  const paths=bodies.map(()=>[])
  for(let t=0;t<steps;t++){
    bodies=observer.physicsStep(bodies,{mode,gravity,entropy:0})
    if(t%3===0||t===steps-1)bodies.forEach((p,i)=>paths[i].push([p.x,p.y]))
  }
  const entropy=observer.shannonEntropy(bodies.map(b=>Math.hypot(b.vx,b.vy)),24)
  return output([['Speed entropy',fmt(entropy,3)],['Bodies',32],['Time steps',steps]],'Each trail follows a body. A wider variety of speeds can increase entropy.',{entropy,bodies},'orbits',paths)
})
define('puzzle',[['Scramble',16,4,22,2],['Heuristic','Manhattan',['Manhattan','Misplaced']]],(n,h)=>{
  const goal=range(16).map(i=>(i+1)%16)
  function moves(a) {
    const z=a.indexOf(0)
    return [z-4,z+4,z-1,z+1].filter(i=>i>=0&&i<16&&(i%4===z%4||Math.floor(i/4)===Math.floor(z/4)))
      .map(i=>{const b=a.slice();b[z]=a[i];b[i]=0;return b})
  }
  const cost=a=>sum(a.map((x,i)=>!x||i===x-1?0:h==='Misplaced'?1:Math.abs(i%4-(x-1)%4)+Math.abs((i>>2)-((x-1)>>2))))
  let board=goal,prior=''
  for(let i=0;i<n;i++){
    const choices=moves(board).filter(m=>m.join()!==prior)
    prior=board.join();board=choices[(i*7+3)%choices.length]
  }
  // A move changes either integer heuristic by at most one. Buckets
  // therefore need only advance towards higher estimated costs.
  const buckets=[],seen=new Set()
  let priority=cost(board)
  buckets[priority]=[{b:board,p:[]}]
  while(priority<buckets.length&&seen.size<50000){
    if(!buckets[priority]?.length){priority++;continue}
    const {b,p}=buckets[priority].pop(),key=b.join()
    if(seen.has(key))continue
    if(!cost(b))return output([['Moves',p.length],['Expanded',seen.size],['Start estimate',cost(board)]],
      'Slide these tiles into the blank in order · '+p.join(' → '),{board,moves:p,expanded:seen.size},'puzzle',b)
    seen.add(key)
    for(const next of moves(b))if(!seen.has(next.join()))(buckets[p.length+1+cost(next)]??=[]).push({b:next,p:[...p,next[b.indexOf(0)]]})
  }
  throw Error('Search exceeded budget')
})
define('papers',[['Citation graph','Original',['Original','Introduce cycle']],['Reading round',4,1,8]],(mode,step)=>{
  const graph=[mode==='Original'?[]:[9],[0],[1],[2],[0,2],[3,4],[1],[5,6],[4],[7,8]]
  const done=new Set(),layers=[]
  while(done.size<10){
    const ready=range(10).filter(i=>!done.has(i)&&graph[i].every(d=>done.has(d)))
    if(!ready.length)break
    layers.push(ready);ready.forEach(i=>done.add(i))
  }
  const ids=layers.slice(0,step).flat()
  return output([['Scheduled',ids.length+' / 10'],['Rounds',layers.length],['Status',done.size===10?'Acyclic':'Cycle']],
    done.size?'Read in order · '+ids.map(i=>'P'+(i+1)).join(' → '):'Paper 1 now depends on paper 10. Remove the added citation to recover the order.',
    {graph,layers,ids},'network')
})
const words=s=>s.toLowerCase().match(/[\p{L}\p{N}]+/gu)||[]
define('clarity',[['Text','We utilize sensors to identify anomalies prior to failure.'],['Level','Beginner',['Beginner','Technical']]],(input,level)=>{
  const pairs={'utilize':'use','prior to':'before','anomalies':'unusual changes','identify':'spot','initiate':'start','approximately':'about','subsequently':'then','facilitate':'help','terminate':'end','demonstrate':'show','obtain':'get','sufficient':'enough'}
  let edits=0
  const result=input.replace(new RegExp('\\b('+Object.keys(pairs).join('|')+')\\b','gi'),s=>{
    if(level==='Technical'&&['anomalies','identify'].includes(s.toLowerCase()))return s
    edits++;const v=pairs[s.toLowerCase()]
    return s[0]===s[0].toUpperCase()?v[0].toUpperCase()+v.slice(1):v
  })
  return output([['Replacements',edits],['Before',words(input).length+' words'],['After',words(result).length+' words']],edits?'Local rewrite · No network request.':'No matching terms. Try “utilize”, “anomalies” or “prior to”.',{result},'quote',[result||'Type a passage above.'])
})
define('tutor',[['Question','How does integration by parts work?']],q=>{
  const notes=[['01','integration by parts integral product','∫u dv = uv − ∫v du. Choose u so that differentiating it simplifies the next integral.'],['02','geometric series ratio converge','For |r| < 1 the series a + ar + ar² + … sums to a / (1 − r).'],['03','substitution change variables derivative','Set u = g(x). Then du = g′(x) dx. Rewrite the bounds when the integral is definite.']]
  const ranked=notes.map(([id,keys,answer])=>({id,answer,matches:words(keys).filter(x=>words(q).includes(x)&&x!=='by')})).sort((a,b)=>b.matches.length-a.matches.length)
  const top=ranked[0],valid=top.matches.length>ranked[1].matches.length
  return output([['Note',valid?top.id:'—'],['Matches',top.matches.length],['Indexed',3]],valid?'Matched terms · '+top.matches.join(', '):'Try “integration by parts” or “geometric series”.',{ranked,valid},'quote',[valid?top.answer:'I couldn’t find a clear match in these notes.'])
})
define('cnn',[['Measure','Tuned test',['Epoch 1','Epoch 5','Tuned validation','Tuned test']],['Batch size',1000,100,10000,100]],(metric,n)=>{
  const scores={'Epoch 1':46,'Epoch 5':67,'Tuned validation':72.4,'Tuned test':67.3}
  const correct=Math.round(n*scores[metric]/100)
  return output([['Accuracy',scores[metric]+'%'],['Est. correct',correct],['Est. errors',n-correct]],'The first two bars are approximate baseline validation results. Test accuracy is 5.1 points below tuned validation.',{scores,correct},'bars',Object.entries(scores).map(([k,v])=>[k,v,k===metric]))
})
define('neural',[['Rank by','F1',['F1','Precision','Recall','Accuracy']],['Show models',4,1,4]],(...a)=>{
  const r=neural(...a)
  return output([['Leader',r.winner],['Score',pct(r.ranking[0][1])],['Lead',fmt(r.marginPoints,2)+' pp']],'Compare the ranking under F1 and accuracy. Their leaders differ.',r,'bars',r.ranking.map(([k,v])=>[k,100*v]))
})
define('baseline',[['Message','the quiet campus train']],input=>{
  const corpus=['the late train','quiet campus','the campus train'].map(words)
  const tokens=words(input),vocab=[...new Set(corpus.flat())]
  const raw=vocab.map(w=>tokens.filter(t=>t===w).length*(1+Math.log(4/(1+corpus.filter(d=>d.includes(w)).length))))
  const norm=Math.hypot(...raw),rows=vocab.map((w,i)=>[w,raw[i]/(norm||1)]).sort((a,b)=>b[1]-a[1])
  return output([['Top term',norm?rows[0][0]:'—'],['Tokens',tokens.length],['Vocabulary',vocab.length]],norm?'Longer bars identify stronger features.':'No known terms. Try “quiet campus”.',{corpus,rows},'bars',rows)
})
define('neighbors',[['Vector','A',['A','B','C','D','E','F']],['Preprocessing','Standardize',['Standardize','Raw']]],(id,method)=>{
  const vectors=[[2,8,160],[5,3,120],[1,9,125],[4,6,200],[9,1,142],[3,8,190]]
  const norm=vectors.map(r=>r.map((v,i)=>{
    const mean=sum(vectors.map(x=>x[i]))/6
    return method==='Raw'?v:(v-mean)/Math.sqrt(sum(vectors.map(x=>(x[i]-mean)**2))/6)
  })).map(r=>r.map(x=>x/Math.hypot(...r)))
  const query=norm[id.charCodeAt(0)-65]
  const rows=norm.map((r,i)=>['ABCDEF'[i],sum(r.map((v,j)=>v*query[j]))]).filter(r=>r[0]!==id).sort((a,b)=>b[1]-a[1])
  return output([['Nearest',rows[0][0]],['Cosine',fmt(rows[0][1],3)],['Dimensions',3]],'Vectors with a negative cosine point in opposing directions.',{vectors,rows},'bars',rows)
})
define('air',[['Lookback',4,1,12,1,' h'],['Signal','Evening spike',['Evening spike','Calm']]],(...a)=>{
  const r=air(...a)
  return output([['Mean MAE',fmt(r.meanError,2)],['Last MAE',fmt(r.lastError,2)],['Forecasts',r.predictions.length]],'Observed · rolling mean · last observed value',r,'line',['actual','mean','last'].map(k=>r.predictions.map(p=>p[k])))
})
define('optimizer',[['Learning rate',0.001,0.001,0.08,0.001],['Iterations',10000,100,10000,100]],(rate,steps)=>{
  function solve(adam){
    let xy=[10,8],m=[0,0],v=[0,0],history=[]
    function loss(){return -.4+(xy[0]+15)/30+(xy[1]+15)/40+.5*Math.sin(Math.hypot(...xy))}
    history.push(loss())
    for(let i=1;i<=steps;i++){
      const r=Math.hypot(...xy)
      xy=xy.map((x,j)=>{
        const g=1/(j?40:30)+.5*x*Math.cos(r)/(r||1)
        if(!adam)return x-rate*g
        m[j]=.9*m[j]+.1*g;v[j]=.999*v[j]+.001*g*g
        return x-rate*(m[j]/(1-.9**i))/(Math.sqrt(v[j]/(1-.999**i))+1e-8)
      })
      if(i%(steps/100)===0)history.push(loss())
    }
    return {xy,loss:loss(),history}
  }
  const adam=solve(true),gd=solve(false)
  return output([['Adam loss',fmt(adam.loss,5)],['GD loss',fmt(gd.loss,5)],['Steps',steps]],'Adam · gradient descent. Lower values of the objective are better.',{adam,gd},'line',[adam.history,gd.history])
})
define('ghost',[['Probe column',7,1,13],['Probe row',4,1,8],['Clue','Yellow',['Orange','Yellow','Green']]],(x,y,clue)=>{
  const [l,h]={Orange:[1,2],Yellow:[3,4],Green:[5,10]}[clue]
  const cells=range(104).map(i=>Math.abs(i%13+1-x)+Math.abs((i/13|0)+1-y)).map(d=>d===0?2:d>=l&&d<=h?1:0)
  const n=cells.filter(c=>c===1).length
  return output([['Candidates',n],['Per cell',pct(1/n)],['Distance',l+'–'+h]],'The remaining possible cells share the probability equally.',{cells,n},'ghost')
})
define('heap',[['First key','4',['4','24','30']],['Operation',3,1,4]],(key,n)=>{
  const h=heaps[key][n-1]
  return output([['Minimum',h.minimum],['Roots',h.roots.length],['Step',n+' / 4']],h.action,h,'heap')
})
define('blocks',[['Goal','ABC',['AB','BA','ABC','CAB','CBA']]],goal=>{
  const stack=goal.split(''),letters=stack.slice().sort()
  const queue=[{p:letters.map(()=>'-'),path:[]}],seen=new Set()
  while(queue.length){
    const {p,path}=queue.shift(),id=p.join('')
    if(seen.has(id))continue
    seen.add(id)
    if(stack.every((c,i)=>p[letters.indexOf(c)]===(stack[i+1]||'-')))
      return output([['Actions',path.length],['States visited',seen.size],['Goal',goal]],'The leftmost letter belongs on top.',{goal,path},'steps',path)
    const held=p.indexOf('*')
    function add(i,s,action){const next=p.slice();next[i]=s;queue.push({p:next,path:[...path,action]})}
    letters.forEach((c,i)=>{
      if(p.includes(c))return
      if(held<0)add(i,'*',p[i]==='-'?'Pick up '+c:'Unstack '+c)
      else if(held===i)add(i,'-','Put down '+c)
      else add(held,c,'Stack '+letters[held]+' on '+c)
    })
  }
})
define('debug',[['Depth','50',['10','50','100']],['Measure','Memory',['Memory','Time']]],(depth,m)=>{
  const d=records.debug.find(r=>r[0]===+depth),j=m==='Memory'?2:1,unit=j===2?' KB':' ms'
  return output([['DFS',d[j]+unit],['BFS',d[j+2]+unit],['Difference',pct(1-d[j+2]/d[j])]],'Recorded benchmark at depth '+depth+'. Lower bars use fewer resources.',{depth,unit,dfs:d[j],bfs:d[j+2]},'bars',[['DFS',d[j]],['BFS',d[j+2]]])
})

define('incubator',[['Founder needs','Product + funding',['Product + funding','Data + product','Sales + funding','Data + sales']]],need=>{
  const profiles={Amal:['product','funding'],Nour:['data','product'],Ali:['sales','funding'],Imane:['sales','data']}
  const rows=Object.entries(profiles).map(([id,tags])=>[id,tags.filter(t=>need.toLowerCase().includes(t)).length]).sort((a,b)=>b[1]-a[1])
  return output([['Best match',rows[0][0]],['Skills',rows[0][1]+' / 2'],['Mentors',4]],'The score counts matching skills, with equal weight for each skill.',{profiles,rows},'bars',rows)
})
define('shop',[['Style','Tee',['Tee','Sweatshirt']],['Size','M',['S','M','L','XL']],['Units',3,1,8]],(style,size,n)=>{
  const prices={Tee:160,Sweatshirt:320},stock={Tee:[2,5,7,3],Sweatshirt:[3,2,0,4]}[style],sizes=['S','M','L','XL']
  const units=Math.min(stock[sizes.indexOf(size)],n),total=units*prices[style]
  return output([['Available',units+' / '+n],['Basket',total+' MAD'],['Missing',n-units]],'Available units by size. The highlighted bar is your selection.',{stock,units,total},'bars',stock.map((s,i)=>[sizes[i],s,size===sizes[i]]))
})
define('plans',[['Current plan','Standard',['Basic','Standard','Premium']],['Screens',3,1,6]],(plan,n)=>{
  const capacity={Basic:1,Standard:2,Premium:4},recommended=Object.keys(capacity).find(k=>capacity[k]>=n)||'None'
  return output([['Allowed',Math.min(n,capacity[plan])],['Blocked',Math.max(0,n-capacity[plan])],['Smallest fit',recommended]],'Simultaneous streams supported by each example plan.',{capacity,recommended},'bars',Object.entries(capacity).map(([k,v])=>[k,v,k===plan]))
})
define('retail',[['Start time',8,6,18,1,':00'],['Window',6,2,15,1,' h']],(start,n)=>{
  const rows=records.sales.filter(([h])=>h>=start&&h<start+n),peak=rows.reduce((p,v)=>p[1]>v[1]?p:v)
  return output([['Peak',peak[0]+':00'],['Window total','£'+fmt(sum(rows.map(r=>r[1]))/1e6,2)+'M'],['Hours',rows.length]],'Revenue in thousands of pounds. The export ends at 20:00.',{rows,peak},'columns',rows.map(([k,v])=>[k,v/1000]))
})
define('stream',[['Batch limit',5,1,6],['Read events',9,1,12]],(...a)=>{
  const r=stream(...a)
  return output([['Next offset',r.nextOffset],['Batches',r.batches.length],['Lag',r.lag]],'Each column represents a batch. The last batch can be smaller than the limit.',r,'columns',r.batches.map((b,i)=>[i+1,b.end-b.start+1]))
})
define('kafka',[['Partitions',6,1,9],['Members per group',3,1,6],['Groups',2,1,3]],(...a)=>{
  const r=kafka(...a)
  return output([['Deliveries',r.deliveries],['Idle members',r.idle],['Groups',a[2]]],'Rows are consumer groups. A cell lists partitions owned by one consumer.',r,'matrix',r.assignments.map(g=>g.members.map(list=>list.join(' · ')||'Idle')))
})
define('logs',[['Status','All',['All','2xx','4xx','5xx']],['Slow threshold',200,0,700,10,' ms']],(...a)=>{
  const r=logs(...a)
  return output([['Valid matches',sum(r.rows.map(x=>x.requests))],['Slow',sum(r.rows.map(x=>x.slow))],['Malformed',r.rejected]],'Average response time per endpoint in milliseconds. Slow counts include the threshold.',r,'bars',r.rows.map(x=>[x.path,x.average]))
})
define('hive',[['Passage','sun grid sun power grid sun'],['Workers',2,1,6]],(...a)=>{
  const r=hive(...a)
  return output([['Words',r.tokens],['Unique',r.ranking.length],['Workers',a[1]]],r.tokens?'The six most frequent terms after reduction.':'Enter a word to begin.',r,'bars',r.ranking.slice(0,6))
})
define('hdfs',[['File size',380,32,768,4,' MB'],['Copies',2,1,4],['Offline','Node 2',['None','Node 1','Node 2','Node 3','Node 4']]],(...a)=>{
  const r=hdfs(...a)
  return output([['File',r.readable?'Readable':'Unavailable'],['Storage',r.allocatedMB+' MB'],['Degraded',r.underReplicated]],'Each row is a block. Columns represent storage nodes 1 to 4.',r,'matrix',r.blocks.map(b=>range(4).map(i=>b.available.includes(i+1)?'Copy':b.nodes.includes(i+1)?'Lost':'—')))
})
define('climate',[['Sample',7,1,12],['Units','°C',['°C','°F']]],(...a)=>{
  const r=climate(...a)
  return output([['Latest',r.latest.temp+a[1]],['Humidity',r.latest.humidity+'%'],['Rejected',r.rejected]],'Temperature across valid readings. Sample six is missing and is excluded.',r,'columns',r.series.map(s=>[s.sample,s.temp]))
})
define('motor',[['Angle',60,0,360,5,'°'],['Turns',25,5,100,5],['Current',0.5,-1,1,0.05,' A']],(...a)=>{
  const r=motor(...a)
  return output([['Torque',fmt(r.torqueMilliNm,3)+' mN·m'],['Angle',r.angle+'°'],['Field',r.fieldTesla+' T']],'One rotation from 0° to 360°. The dot marks the selected angle.',r,'line',[r.curve.map(v=>v[1])])
})
