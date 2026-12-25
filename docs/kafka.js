'use strict'

function kafka(partitions, consumers, groups) {
  if (![partitions,consumers,groups].every(n=>Number.isInteger(n)&&n>0&&n<=12)) throw Error('Invalid topology')
  const assignments=Array.from({length:groups},(_,g)=>{
    const members=Array.from({length:consumers},()=>[])
    for(let p=0;p<partitions;p++) members[p%consumers].push(p)
    return {group:g+1,members}
  })
  return {assignments,idle:Math.max(0,consumers-partitions)*groups,deliveries:partitions*groups}
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = kafka
  if (require.main === module) {
    const args = process.argv[2] ? JSON.parse(process.argv[2]) : [6, 3, 2]
    console.log(JSON.stringify(kafka(...args), null, 2))
  }
}
