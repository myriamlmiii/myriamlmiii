'use strict'

function neural(metric, count, data) {
  const scores = data || {
  "GRU": [
    0.8779319041614123,
    0.7016812311187736,
    0.680829352025898,
    0.6906456453373077
  ],
  "1D CNN": [
    0.885750315258512,
    0.7181625481952633,
    0.6802171444235589,
    0.6950587225575963
  ],
  "LSTM": [
    0.8723833543505675,
    0.700967390097318,
    0.6977414238721805,
    0.6990041253509859
  ],
  "RNN": [
    0.8708701134930643,
    0.6861813682986924,
    0.6803228775062656,
    0.6831895742227424
  ]
}
  const index=['Accuracy','Precision','Recall','F1'].indexOf(metric)
  if (index<0 || !Number.isInteger(count) || count<1 || count>4) throw Error('Invalid ranking')
  const ranking=Object.entries(scores).map(([name,metrics])=>[name,metrics[index]])
    .sort((a,b)=>b[1]-a[1])
  return {metric,ranking:ranking.slice(0,count),winner:ranking[0][0],
    marginPoints:100*(ranking[0][1]-ranking[1][1])}
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = neural
  if (require.main === module) {
    const args = process.argv[2] ? JSON.parse(process.argv[2]) : ["F1", 4]
    console.log(JSON.stringify(neural(...args), null, 2))
  }
}
