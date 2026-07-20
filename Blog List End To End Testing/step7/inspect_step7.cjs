const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('http://localhost:5179');
  await page.fill('#username', 'testuser');
  await page.fill('#password', 'password123');
  await page.click('button:has-text("login")');
  await page.waitForTimeout(500);
  console.log('AFTER LOGIN:');
  console.log(await page.locator('body').innerText());
  console.log('BUTTONS:', await page.evaluate(() => Array.from(document.querySelectorAll('button')).map(b => ({ text: b.innerText, visible: b.offsetParent !== null }))));
  await page.click('button:has-text("create new blog")');
  await page.waitForTimeout(500);
  console.log('AFTER OPEN FORM:');
  console.log(await page.locator('body').innerText());
  console.log('BUTTONS:', await page.evaluate(() => Array.from(document.querySelectorAll('button')).map(b => ({ text: b.innerText, visible: b.offsetParent !== null, id: b.id }))));
  console.log('INPUTS:', await page.evaluate(() => Array.from(document.querySelectorAll('input')).map(i => ({ id: i.id, value: i.value, type: i.type }))))
  await browser.close();
})();
