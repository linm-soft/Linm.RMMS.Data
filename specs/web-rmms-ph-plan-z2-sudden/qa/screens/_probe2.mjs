import pw from "file:///D:/AI-Extension/AI-AutoCode/node_modules/playwright/index.js";
const { chromium } = pw;
const user = process.env.QLBD_USER || process.env.E2E_USER || "";
const password = process.env.QLBD_PASSWORD || process.env.E2E_PASSWORD || "";
const loginPage = "http://localhost:9301/dang-nhap";
const href = "http://localhost:9301/web-rmms-ph-plan-z2-sudden";
function pathOf(page){ try{return new URL(page.url()).pathname+new URL(page.url()).search;}catch{return "";}}
async function onLoginGate(page){
  if(/\/dang-nhap|\/login/i.test(pathOf(page))) return true;
  const pass=page.locator('#f-pass, input[name="password"], input[type="password"]').first();
  if(!(await pass.count())) return false;
  return pass.isVisible().catch(()=>false);
}
async function fillLogin(page){
  const userSel=['#f-user','input[name="username"]','input[name="userName"]','input[autocomplete="username"]','input[placeholder*="tài khoản" i]','input[placeholder*="đăng nhập" i]','input[type="text"]','input[type="email"]'];
  const passSel=['#f-pass','input[name="password"]','input[type="password"]'];
  const submitSel=['#btn-login','button[type="submit"]','button:has-text("Đăng nhập")','button:has-text("Login")'];
  if(!(await onLoginGate(page))){
    await page.goto(loginPage,{waitUntil:"domcontentloaded",timeout:60000}).catch(()=>{});
  }
  try{ await page.waitForSelector('#f-pass, input[name="password"], input[type="password"]',{timeout:12000}); }catch{ return; }
  for(const s of userSel){ const el=page.locator(s).first(); if(await el.count()){ await el.fill(user); break; } }
  for(const s of passSel){ const el=page.locator(s).first(); if(await el.count()){ await el.fill(password); break; } }
  for(const s of submitSel){ const el=page.locator(s).first(); if(await el.count()){ await Promise.all([page.waitForLoadState("networkidle").catch(()=>{}), el.click()]); await page.waitForFunction(()=>!/\/dang-nhap|\/login/i.test(location.pathname),{timeout:20000}).catch(()=>{}); return; } }
}
const browser=await chromium.launch({headless:true});
const page=await browser.newPage({viewport:{width:430,height:900}});
await fillLogin(page);
console.log("afterLogin", pathOf(page));
await page.goto(href,{waitUntil:"domcontentloaded",timeout:60000});
if(await onLoginGate(page)) await fillLogin(page);
await page.waitForTimeout(4500);
const t=(await page.locator('body').innerText()).replace(/\s+/g,' ').trim().slice(0,1000);
const hints=await page.evaluate(()=>{
  const x=document.body?.innerText||'';
  return {
    path: location.pathname+location.search,
    hasPh: !!document.querySelector('[data-placeholder="1"]'),
    feature: document.querySelector('[data-feature]')?.getAttribute('data-feature'),
    sudden: /đột xuất|Sửa chữa đột xuất/i.test(x),
    chua: x.includes('Chưa có màn hình'),
    keHoach: x.includes('Kế hoạch bảo trì'),
    tuan: /Tuần đường|Ghim vị trí/i.test(x),
    splash: /Đang tải/i.test(x),
    zone2: /Khu.*2|Zone\s*2|planZone2/i.test(x),
  };
});
console.log(JSON.stringify({...hints, body:t},null,2));
await page.goto(href+'/new',{waitUntil:'domcontentloaded',timeout:60000});
await page.waitForTimeout(1500);
const t2=(await page.locator('body').innerText()).replace(/\s+/g,' ').trim().slice(0,500);
console.log(JSON.stringify({qa20: locationPath(page), body:t2},null,2));
function locationPath(p){return pathOf(p);}
await browser.close();
