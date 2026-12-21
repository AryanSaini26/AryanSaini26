import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
const width=Number(process.argv[2]), root='https://aryansaini.dev';
const browser=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--disable-dev-shm-usage']});
const page=await browser.newPage();
const reports=[];
await page.setViewport({width,height:width===320?760:920,isMobile:width<500,hasTouch:width<500});
await page.setExtraHTTPHeaders({DNT:'1'});
await page.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
const log=(...x)=>console.log('TEST',...x);
async function audit(path,theme){
 await page.evaluate(async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))});
 const {findings,overflow,clipped,bad}=await page.evaluate(async()=>{
    const findings=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']},resultTypes:['violations','incomplete']});
    const overflow=document.documentElement.scrollWidth-innerWidth;
    const clipped=[...document.querySelectorAll('main a,main button,footer a,footer button,main p,main h1,main h2,main h3')].filter(n=>{const r=n.getBoundingClientRect();return r.width&&(r.left < -2||r.right > innerWidth+2)&&!n.closest('pre,table,[role="region"],.zoom')}).slice(0,5).map(n=>n.outerHTML.slice(0,90));
    const bad=[...document.querySelectorAll('img')].filter(i=>i.hasAttribute("src")&&i.complete&&i.naturalWidth===0).map(i=>i.getAttribute('src'));
    return {findings,overflow,clipped,bad};
 });
 const issues=findings.violations.map(v=>[v.id,v.nodes.length,v.nodes.slice(0,5).map(n=>[n.target.join(' '),n.failureSummary.slice(0,240)])]);
 const incomplete=findings.incomplete.map(v=>v.id);if(theme==='dark'&&(path==='/'||path.includes('/work/')))log('MANUAL',path,JSON.stringify(findings.incomplete.map(v=>[v.id,v.nodes.slice(0,5).map(n=>n.target[0])])));
 log(JSON.stringify([path,theme,overflow,clipped,bad,issues,incomplete]));
 reports.push({path,theme,width,overflow,clipped,bad,findings});
 fs.writeFileSync('axe-'+width+'.json',JSON.stringify(reports));
}
try{
 for(const path of ["/","/work/stratum/","/work/myfinance/","/work/codetrials/","/notes/symbol-search/","/notes/bank-sync/","/notes/patch-review/","/notes/worker-throughput/","/notes/crash-recovery/","/notes/search-tradeoffs/","/notes/passing-patches/","/resume/","/404.html"]){
  await page.goto(root+path,{waitUntil:'load',timeout:50000});
  await page.addScriptTag({path:'node_modules/axe-core/axe.min.js'});
  if(path==='/'){
   // Measure and scan natural dimensions after every demo has entered view.
   for(const key of ['myfinance','stratum','codetrials']){
     await page.$eval('#card-'+key,n=>n.scrollIntoView({block:'center',behavior:'instant'}));
     await page.waitForSelector('#try-'+key,{visible:true,timeout:6000});
   }
   await page.evaluate(()=>window.scrollTo(0,0));
   await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  }
  for(const t of ['dark','light']){
    await page.click('#mode');
    await page.click('#options input[value="'+t+'"]');
    await page.evaluate(()=>new Promise(r=>setTimeout(r,320)));
    await audit(path,t);
  }
  if(path.startsWith('/work/')){
    await page.evaluate(()=>document.getElementById('results').scrollIntoView());
    await page.waitForSelector('#comparison-tool:not([hidden])',{timeout:8500});
    const lab={'/work/myfinance/':'#worker-lab','/work/stratum/':'#query-box','/work/codetrials/':'#rounding-lab'}[path];
    await page.waitForSelector(lab+':not([hidden])',{timeout:8500});
    const start=await page.$eval('#case-position',el=>el.textContent);
    await page.click('#advance-case');
    if(start===await page.$eval('#case-position',el=>el.textContent))throw Error('Next result did not load');
    await audit(path,'benchmark controls');
  }
  if(path==='/'){
   log('Reduced motion',await page.evaluate(()=>[document.documentElement.dataset.motion,document.getElementById('motion').hidden]));
   await page.keyboard.press('Tab');
   await page.keyboard.press('Escape');
   await page.click('#quick');
   await audit(path,'quick actions');
   await page.keyboard.press('Escape');
   log('Focus returns to quick actions',await page.evaluate(()=>document.activeElement.id));
   if(width<600){
     await page.click('#menu');
     await audit(path,'navigation expanded');
     await page.keyboard.press('Escape');
   }
   await page.click('#depth');
   if(await page.$$eval('.work .term details[open]',nodes=>nodes.length)!==4)throw Error('Experience did not expand');
   await audit(path,'experience expanded');
   await page.click('#scan');
   if(await page.$$eval('.work .term details[open]',nodes=>nodes.length)!==0)throw Error('Experience did not collapse');
   await page.click('#patches button:nth-child(3)');
   await page.click('#roots button:last-of-type');
   await page.click('#card-codetrials details summary');
   await page.click('button[aria-controls="feed-example"]');
   await audit(path,'interactive demos');
   log('Visible projects',await page.evaluate(()=>[...document.querySelectorAll('#projects article')].filter(x=>x.getBoundingClientRect().height>0).length));
  }
 }
 if(reports.some(r=>r.findings.violations.length||r.overflow||r.clipped.length||r.bad.length))throw Error('Accessibility or layout regression');
}finally{await browser.close()}
