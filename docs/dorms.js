'use strict'

function dorms(dorm, weather, elapsed) {
  // Fictional campus graph. Distances are metres along paths.
  const links = [['Gate','Quad',230],['Gate','Gym',310],['Gym','East',200],
    ['Quad','East',440],['Quad','North',280],['Quad','West',360],
    ['Gym','North',510],['West','North',220]]
  const nodes = [...new Set(links.flatMap(([u,v])=>[u,v]))]
  if (!['East','West','North'].includes(dorm) || !['Dry','Rain','Snow'].includes(weather)
      || !Number.isFinite(elapsed) || elapsed<0) throw Error('Invalid delivery scenario')
  const speed = {Dry:80,Rain:62,Snow:45}[weather]
  const paths = {Gate:['Gate']}, distance = {Gate:0}
  const queue = new Set(nodes)
  while (queue.size) {
    const u = [...queue].sort((a,b)=>(distance[a]??Infinity)-(distance[b]??Infinity))[0]
    queue.delete(u)
    for (const [a,b,cost] of links) {
      if (a!==u && b!==u) continue
      if (weather==='Snow' && [a,b].includes('Gym')) continue
      const v = a===u?b:a
      if (!queue.has(v) || !(distance[u]+cost < (distance[v]??Infinity))) continue
      distance[v]=distance[u]+cost
      paths[v]=[...paths[u],v]
    }
  }
  const metres=distance[dorm], eta=2+Math.ceil(metres/speed)
  const status=elapsed<2?'At gate':elapsed>=eta?'Delivered':'On foot'
  const path=paths[dorm]
  return {status, path, links, metres, eta, remaining:Math.max(eta-elapsed,0),
    legs:path.map(n=>distance[n]), walked:Math.min(metres, Math.max(0,elapsed-2)*speed)}
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = dorms
  if (require.main === module) {
    const args = process.argv[2] ? JSON.parse(process.argv[2]) : ["East", "Rain", 6]
    console.log(JSON.stringify(dorms(...args), null, 2))
  }
}
