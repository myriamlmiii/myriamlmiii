'use strict'

function logs(filter, slow, lines) {
  const source=lines||['GET /solar 200 93','GET /api 503 480','GET /solar 200 288',
    'GET /static 404 16','GET /api 200 312','GET /api 502 640','GET /solar 200 152','invalid']
  let rejected=0
  const rows = new Map(),requests=[]
  for (const line of source) {
    const match=/^GET (\/[a-z]+) ([1-5]\d\d) (\d{1,7})$/.exec(line)
    if (!match) {rejected++; continue}
    const [,path,status,duration]=match
    if (filter!=='All' && status[0]!==filter[0]) continue
    requests.push({path,status:Number(status),duration:Number(duration)})
    const row=rows.get(path)||{path,requests:0,errors:0,slow:0,total:0}
    row.requests++
    row.total+=Number(duration)
    row.errors+=Number(status)>=400?1:0
    row.slow+=Number(duration)>=slow?1:0
    rows.set(path,row)
  }
  return {rejected,requests,rows:[...rows.values()].map(r=>({...r,average:r.total/r.requests}))}
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = logs
  if (require.main === module) {
    const args = process.argv[2] ? JSON.parse(process.argv[2]) : ["All", 200]
    console.log(JSON.stringify(logs(...args), null, 2))
  }
}
