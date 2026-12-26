const {readFileSync}=require('node:fs')
const {join}=require('node:path')
const test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm')
const context=vm.createContext({})
for(const file of 'catalog records heaps observer dorms air neural stream kafka logs hive hdfs climate motor experiments diagrams designs scenes instruments'.split(' ')) {
  vm.runInContext(readFileSync(join(__dirname,'../docs',file+'.js'),'utf8'),context,{filename:file})
}
const {experiments,catalog,scenes}=vm.runInContext('({experiments,catalog,scenes})',context)
let count=0
for(const [,slug] of catalog) test(slug,()=>{
  const {fields,run}=experiments[slug]
  const args=fields.map(f=>f[1])
  function exercise(params){
    const out=run(...params)
    const markup=scenes[slug](out,params,0)
    assert.ok(markup.length>5||slug==='hive')
    assert.doesNotMatch(markup,/<script>|NaN|undefined/)
    count++
    assert.equal(out.metrics.length,3)
    assert.ok(out.caption)
    assert.ok(out.data)
    JSON.stringify(out,(k,v)=>{if(typeof v==='number')assert.ok(Number.isFinite(v));return v})
    return out
  }
  exercise(args)
  fields.forEach(([,v,a,b,step=1],i)=>{
    const vals=Array.isArray(a)?a:typeof v==='string'?['','<script>','é مرحبا','a'.repeat(220)]:[a,b,a+step]
    for(const value of vals){const p=args.slice();p[i]=value;exercise(p)}
  })
})
test('search reaches the canonical goal',()=>{
  for(let n=4;n<=22;n+=2) for(const h of ['Manhattan','Misplaced']) {
    const {board,moves}=experiments.puzzle.run(n,h).data
    for(const v of moves){
      const i=board.indexOf(v),j=board.indexOf(0)
      assert.equal(Math.abs(i%4-j%4)+Math.abs((i>>2)-(j>>2)),1)
      ;[board[i],board[j]]=[board[j],board[i]]
    }
    assert.equal(board.join(),'1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,0')
  }
})
test('lead-time boundaries and duplicate credit',()=>{
  assert.equal(experiments.noor.run(60,12,72).data.missed,1)
  assert.equal(experiments.noor.run(72,48,48).data.missed,0)
  assert.equal(experiments.noor.run(75,47,73).data.matches[0],71)
})
test('conservation across every payout input',()=>{
  for(let i=50;i<=1500;i+=5)for(let r=0;r<=30;r++){
    assert.equal(Object.values(experiments.connect.run(i,r).data.centimes).reduce((s,x)=>s+x),100*i)
  }
})
test('catalog and native optimizer reference',()=>{
  assert.equal(catalog.length,31)
  assert.equal(new Set(catalog.map(p=>p[1])).size,31)
  const {adam}=experiments.optimizer.run(.001,10000).data
  assert.equal(adam.loss.toFixed(4),'0.4275')
  assert.equal(adam.xy[0].toFixed(4),'7.7969')
  console.log('Control scenarios exercised',count)
})
