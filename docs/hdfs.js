'use strict'

function hdfs(sizeMB, replicas, failure) {
  if (!Number.isInteger(sizeMB)||sizeMB<1||sizeMB>4096||
      !Number.isInteger(replicas)||replicas<1||replicas>4) throw Error('Invalid allocation')
  const blocks=Array.from({length:Math.ceil(sizeMB/128)},(_,i)=>{
    const nodes=Array.from({length:replicas},(_,r)=>(i+r)%4+1)
    const available=nodes.filter(n=>'Node '+n!==failure)
    return {block:i+1,size:Math.min(128,sizeMB-i*128),nodes,available}
  })
  return {blocks,allocatedMB:sizeMB*replicas,
    readable:blocks.every(b=>b.available.length>0),
    underReplicated:blocks.filter(b=>b.available.length<replicas).length}
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = hdfs
  if (require.main === module) {
    const args = process.argv[2] ? JSON.parse(process.argv[2]) : [380, 2, "Node 2"]
    console.log(JSON.stringify(hdfs(...args), null, 2))
  }
}
