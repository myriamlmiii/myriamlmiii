const assert=require('node:assert/strict')

module.exports = async page=>{
  const go=async slug=>{
    await page.goto('http://127.0.0.1:8317/#'+slug)
    await page.waitForFunction(id=>runData.experiment===id,slug,{timeout:5000})
  }
  const pick=async (selector,value,index=0)=>{
    await page.locator('#visual '+selector).first().click()
    assert.equal(await page.locator('#param'+index).inputValue(),String(value))
  }
  await go('dorms')
  await pick('[data-set="West"] text','West')
  await go('ghost')
  await pick('[data-cell="28"]',3)
  assert.equal(await page.locator('#param1').inputValue(),'3')
  await go('hdfs')
  await pick('[data-set="None"] text','None',2)
  await go('tutor')
  await pick('[data-set="Substitution"]','Substitution')
  await go('shop')
  await pick('[data-set="XL"] text','XL',1)
  await go('climate')
  await pick('[data-set="6"] rect',6)
  await go('neighbors')
  await pick('[data-set="F"] text','F')
  for(const id of ['blocks','puzzle']){
    await go(id)
    const n=await page.evaluate(()=>runData.result.moves?.length??runData.result.path.length)
    for(let i=1;i<=n;i++){
      await page.locator('button[data-step="1"]').click()
      assert.equal(await page.evaluate(()=>runData.step),i)
    }
    assert.equal(await page.locator('button[data-step="1"]').isDisabled(),true)
    await page.locator('#reset').click()
    assert.equal(await page.evaluate(()=>runData.step),0)
  }
}
