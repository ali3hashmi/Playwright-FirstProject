import { test, chromium } from '@playwright/test';

test('close cookies', async ({ page }) => {
  await page.goto('https://www.udemy.com/');
});

  test('Browser fixtures',async({browser})=>{
  const context= await browser.newContext();
  const page= await context.newPage();
  await page.goto('https://www.udemy.com/');
})

test('create page manually',async()=>{
const browser= await chromium.launch();
const context= await browser.newContext();
const page= await context.newPage();
await page.goto('https://www.udemy.com/');

})