'use strict'

function air(window, scenario) {
  const series = [32,34,35,32,28,26,24,28,38,43,46,43,39,41,44,47,48,50,53,55,51,48,44,42]
  if (scenario==='Evening spike') series.splice(18,4,79,92,83,66)
  if (!Number.isInteger(window)||window<1||window>12) throw Error('Choose 1 to 12 hours')
  // Rolling origin. Both baselines see exactly the same history.
  const predictions = series.map((actual,t)=>{
    if (t<window) return null
    const history=series.slice(t-window,t)
    return {hour:t,actual,mean:history.reduce((a,b)=>a+b,0)/window,last:history.at(-1)}
  }).filter(Boolean)
  function mae(key) {
    return predictions.reduce((s,p)=>s+Math.abs(p.actual-p[key]),0)/predictions.length
  }
  return {predictions,meanError:mae('mean'),lastError:mae('last')}
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = air
  if (require.main === module) {
    const args = process.argv[2] ? JSON.parse(process.argv[2]) : [4, "Evening spike"]
    console.log(JSON.stringify(air(...args), null, 2))
  }
}
