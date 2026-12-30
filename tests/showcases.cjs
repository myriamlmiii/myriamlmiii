const assert = require('node:assert/strict');
const {chromium} = require('playwright');

(async () => {
  const browser = await chromium.launch({ executablePath:process.env.CHROME_PATH });
  try {
    for (const width of [390,1280]) {
      const page = await browser.newPage({viewport:{width,height:860}});
      const errors=[];
      page.on('pageerror', e=>errors.push(e.message));
      for (const route of ['meetings','robotics']) {
        await page.goto('http://127.0.0.1:8317/'+route+'/');
        assert(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth));
        if (route==='meetings') {
          assert.equal(await page.locator('.turn').count(),7);
          assert.match(await page.locator('#kind').innerText(),/Review/i);
          await page.locator('#next').click();
          assert.match(await page.locator('#why').innerText(),/Maya.*Friday/);
        } else {
          await page.getByText('Spin',{exact:true}).click();
          await page.locator('#go').click();
          await page.getByText('Pause',{exact:true}).click();
          assert.match(await page.locator('#status').innerText(),/0.00 m travelled/);
          await page.locator('#reset').click();
          assert.equal(await page.locator('#state').innerText(),'Ready');
        }
        await page.locator('summary').click();
        await page.waitForFunction(()=>[...document.images].every(i=>i.complete&&i.naturalWidth>0));
      }
      assert.deepEqual(errors,[]);
      await page.close();
    }
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
