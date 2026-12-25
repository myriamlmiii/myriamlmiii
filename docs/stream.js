'use strict'

function stream(size, offset, values=['ok','retry','ok','ok','fail','retry','ok','ok','fail','ok','ok','retry']) {
  if (![size,offset].every(Number.isInteger)||size<1||offset<0||offset>values.length) throw Error('Invalid offset')
  const batches=[], totals={}
  for(let start=0; start<offset; start+=size) {
    const batch=values.slice(start, Math.min(start+size,offset))
    const counts={}
    for (const v of batch) {
      if (!['ok','retry','fail'].includes(v)) throw Error('Invalid status')
      counts[v]=(counts[v]||0)+1
      totals[v]=(totals[v]||0)+1
    }
    batches.push({start,end:start+batch.length-1,counts})
  }
  return {batches,totals,nextOffset:offset,lag:values.length-offset}
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = stream
  if (require.main === module) {
    const args = process.argv[2] ? JSON.parse(process.argv[2]) : [5, 9]
    console.log(JSON.stringify(stream(...args), null, 2))
  }
}
