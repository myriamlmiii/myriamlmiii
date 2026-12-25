'use strict'

function hive(text, workers) {
  if (!Number.isInteger(workers)||workers<1||workers>8) throw Error('Invalid worker count')
  const words=text.toLowerCase().match(/[\p{L}\p{N}]+/gu)||[]
  const maps=Array.from({length:workers},()=>new Map())
  words.forEach((word,i)=>{
    const m=maps[i%workers]
    m.set(word,(m.get(word)||0)+1)
  })
  const totals=new Map()
  for (const m of maps) for (const [k,v] of m) totals.set(k,(totals.get(k)||0)+v)
  const ranking=[...totals].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]))
  return {tokens:words.length,mappers:maps.map(m=>Object.fromEntries(m)),ranking}
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = hive
  if (require.main === module) {
    const args = process.argv[2] ? JSON.parse(process.argv[2]) : ["sun grid sun power grid sun", 2]
    console.log(JSON.stringify(hive(...args), null, 2))
  }
}
