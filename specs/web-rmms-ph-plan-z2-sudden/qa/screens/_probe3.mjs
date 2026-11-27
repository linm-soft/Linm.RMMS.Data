import pw from "file:///D:/AI-Extension/AI-AutoCode/node_modules/playwright/index.js";
const { chromium } = pw;
const user = process.env.QLBD_USER || "";
const password = process.env.QLBD_PASSWORD || "";
async function fillLogin(page){
  await page.goto("http://localhost:9301/dang-nhap",{waitUntil:"domcontentloaded",timeout:60000});
  await page.waitForSelector('#f-pass, input[type=password]',{timeout:12000});
  await page.locator('#f-user, input[type=text]').first().fill(user);
  await page.locator('#f-pass, input[type=password]').first().fill(password);
  await page.locator('#btn-login, button[type=submit]').first().click();
  await page.waitForFunction(()=>!/dang-nhap|login/i.test(location.pathname),{timeout:20000}).catch(()=>{});
}
const browser=await chromium.launch({headless:true});
const page=await browser.newPage({viewport:{width:430,height:900}});
await fillLogin(page);
for (const u of [
  "http://localhost:9301/cuc/ke-hoach?focus=planZone2Sudden",
  "http://localhost:9301/web-rmms-ph-plan-z2-sudden",
]) {
  await page.goto(u,{waitUntil:"domcontentloaded",timeout:60000});
  await page.waitForTimeout(4000);
  const path=locationPath(page);
  const t=(await page.locator('body').innerText()).replace(/\s+/g,' ').slice(0,350);
  console.log(JSON.stringify({u, path, sudden:/đột xuất/i.test(t), chua:t.includes('Chưa có màn hình'), keHoach:t.includes('Kế hoạch'), tuan:/Tuần đường/i.test(t), body:t}));
}
function locationPath(p){try{const x=new URL(p.url());return x.pathname+x.search;}catch{return "";}}
await browser.close();
