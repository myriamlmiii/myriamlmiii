'use strict'

function climate(sample, unit, rows=[[20,41],[21,42],[21,45],[22,48],[24,50],[null,52],[25,55],[26,51],[24,49],[22,45],[21,43],[20,40]]) {
  if (!Number.isInteger(sample)||sample<1||sample>rows.length||!['°C','°F'].includes(unit)) throw Error('Invalid reading')
  const series=rows.slice(0,sample).map(([c,h],i)=>{
    if (!Number.isFinite(c)||c<0||c>50||!Number.isFinite(h)||h<0||h>100) return null
    return {sample:i+1,temp:unit==='°F'?Math.round((32+1.8*c)*10)/10:c,humidity:h}
  }).filter(Boolean)
  return {unit,series,latest:series.at(-1)||null,rejected:sample-series.length}
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = climate
  if (require.main === module) {
    const args = process.argv[2] ? JSON.parse(process.argv[2]) : [7, "°C"]
    console.log(JSON.stringify(climate(...args), null, 2))
  }
}
