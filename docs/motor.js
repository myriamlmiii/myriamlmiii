'use strict'

function motor(angle, turns, current) {
  if (![angle,turns,current].every(Number.isFinite)||turns<=0||turns>1000||Math.abs(current)>3) throw Error('Invalid motor input')
  const fieldTesla=0.08, areaM2=0.0025
  const peak=turns*current*fieldTesla*areaM2*1000
  const torque=degrees=>peak*Math.sin(degrees*Math.PI/180)
  return {angle,fieldTesla,areaM2,torqueMilliNm:torque(angle),
    curve:Array.from({length:73},(_,n)=>[n*5,torque(n*5)])}
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = motor
  if (require.main === module) {
    const args = process.argv[2] ? JSON.parse(process.argv[2]) : [60, 25, 0.5]
    console.log(JSON.stringify(motor(...args), null, 2))
  }
}
