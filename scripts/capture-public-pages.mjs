import { chromium } from 'playwright';
import fs from 'node:fs/promises';
import path from 'node:path';

const root = 'https://goaiplus.shop';
const dir = 'assets/screenshots';
const pages = [
  ['home','/','GoAIPlus 首页',/go\s*ai\s*plus/i],
  ['chatgpt','/product/chatgpt','ChatGPT 商品页',/chatgpt/i],
  ['claude','/product/claude','Claude 商品页',/claude/i],
  ['gemini','/product/gemini','Gemini 商品页',/gemini/i],
  ['grok','/product/grok','Grok 商品页',/grok/i],
];
const results = [];
const day = new Date().toISOString().slice(0,10);
await fs.mkdir(dir,{recursive:true});
const browser = await chromium.launch({headless:true});
try {
  for (const [id,route,label,product] of pages) {
    const ctx = await browser.newContext({viewport:{width:1440,height:1000},deviceScaleFactor:1,locale:'zh-CN',serviceWorkers:'block'});
    try {
      const page = await ctx.newPage();
      const response = await page.goto(root+route,{waitUntil:'domcontentloaded',timeout:40000});
      if (!response || !response.ok()) throw Error('HTTP status '+response?.status());
      await page.waitForTimeout(4000);
      await page.locator('body').waitFor({state:'visible',timeout:10000});
      const url = new URL(page.url());
      if (url.origin!==root || url.pathname.replace(/\/$/,'')!==route.replace(/\/$/,'')) throw Error('unexpected redirect');
      const content = await page.locator('body').innerText();
      if (content.trim().length<80 || !product.test(content) || /checking your browser|verify you are human|access denied|just a moment|captcha required|502 bad gateway|403 forbidden|页面不存在|服务暂不可用|请登录后查看/i.test(content)) throw Error('not a verified public product page');
      // Public anonymous browsing only. Never click checkout, login or submit a form.
      const file=id+'.png';
      const buf=await page.screenshot({animations:'disabled',fullPage:false});
      if (buf.length<10000) throw Error('blank or incomplete screenshot');
      await fs.writeFile(path.join(dir,file),buf);
      results.push({label,route,file});
      console.log('CAPTURED',route,buf.length);
    } catch(e) { console.warn('SKIPPED',route,e.message); }
    finally { await ctx.close(); }
  }
} finally { await browser.close(); }
if (!results.length) throw Error('No verified screenshots: existing repository assets remain unchanged.');
const text=['# GoAIPlus 公开页面截图','', '采集日期（UTC）：'+day+'。以下为公开页面的匿名浏览截图，不代表购买、付款、会员到账或售后实测。未成功渲染的页面不展示。','',...results.flatMap(r=>['## '+r.label,'','[访问原页面]('+root+r.route+')','','!['+r.label+' '+day+']('+r.file+')','']),'[返回指南](../../README.md)',''].join('\n');
await fs.writeFile(path.join(dir,'README.md'),text);
