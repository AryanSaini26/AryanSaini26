import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
const browser=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--disable-dev-shm-usage']});
const errors=[];
for(const width of [320,390,768,781,1024,1440]){
 const page=await browser.newPage();
 const check=async (name,expression)=>{const ok=await page.evaluate(expression); console.log('CHECK',width,name,ok);if(!ok)errors.push([width,name])};
 try {
 await page.setViewport({width,height:850,hasTouch:width<500,isMobile:width<500});
 await page.setExtraHTTPHeaders({DNT:'1'});
 await page.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
 const response=await page.goto('https://aryansaini.dev/',{waitUntil:'load'});
 await page.evaluate(()=>document.fonts.ready);
 console.log('DELIVERY',width,response.status(),response.headers()['cache-control'],response.headers()['content-encoding'],await page.evaluate(()=>performance.getEntriesByType('resource').filter(e=>e.name.includes('/cdn-cgi/challenge-platform/')).length));
   // Measure and scan natural dimensions after every demo has entered view.
   for(const key of ['myfinance','stratum','codetrials']){
     await page.$eval('#card-'+key,n=>n.scrollIntoView({block:'center',behavior:'instant'}));
     await page.waitForSelector('#try-'+key,{visible:true,timeout:6000});
   }
   await page.evaluate(()=>window.scrollTo(0,0));
   await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 console.log('DIM',JSON.stringify([width,await page.evaluate(()=>[document.documentElement.scrollHeight,...['.opening','#experience','#projects', '#card-myfinance','#card-stratum','#card-codetrials','#open-source','#writing','#about','#contact'].map(s=>Math.round(document.querySelector(s).getBoundingClientRect().height))])]));
 await check('hero links',()=>document.querySelector('.go .strong-link')?.hash==='#projects'&&!!document.querySelector('.bar a[href="/resume.pdf"]')&&!document.querySelector('.go a[href="/resume.pdf"]'));
 await check('case study metrics',()=>['61% higher throughput','42 of 51 issues','723 wrong outputs'].every(t=>document.querySelector('#projects').textContent.includes(t)));
 const press=k=>page.keyboard.press(k);
 await press('Tab');
 await check('skip',()=>document.activeElement.matches('.skip:focus-visible')&&document.activeElement.getBoundingClientRect().left>=0);
 await press('Enter');
 await page.waitForSelector('#main:focus',{timeout:2000});
 await check('target',()=>document.activeElement.id==='main');
 const nav=await page.evaluate(()=>document.querySelector('#menu').getBoundingClientRect().width>0);
 if(nav){
   await page.focus('#menu');await press('Enter');
   await check('mobile links',()=>document.activeElement.matches('#navigation a'));
   await press('Escape');await check('return menu',()=>document.activeElement.matches('#menu[aria-expanded=false]'));
 }
 await page.focus('#mode');await press('Enter');await check('theme',()=>document.activeElement.matches('#options input'));
 await press('Escape');await check('return theme',()=>document.activeElement.id==='mode');
 await page.focus('#quick');await press('Enter');await check('dialog',()=>document.activeElement.id==='find-action');
 await press('ArrowDown');await check('dialog link',()=>document.activeElement.matches('#commands > a,#commands > button'));
 await press('Escape');await check('return dialog',()=>document.activeElement.id==='quick');
 await page.focus('#card-codetrials details summary');await press('Enter');
 await press('Tab');await check('grid entry',()=>document.activeElement.matches('.matrix button'));
 await press('ArrowRight');await check('grid right',()=>document.activeElement===document.querySelectorAll('.matrix button')[1]);
 await press('End');await check('grid end',()=>document.activeElement===[...document.querySelectorAll('.matrix button')].at(-1));
 await press('Home');await check('grid home',()=>document.activeElement===document.querySelector('.matrix button')&&document.querySelectorAll('.matrix button[tabindex="0"]').length===1);
 await press('Tab');await check('grid exit',()=>!document.activeElement.matches('.matrix button'));
 await check('overflow',()=>document.documentElement.scrollWidth<=innerWidth);
 await check('header',()=>[...document.querySelectorAll('header .tools button:not([hidden]),header .resume,header .logo,header nav a')].every(n=>{const b=n.getBoundingClientRect();return b.width===0||b.left>=0&&b.right<=innerWidth&&b.top>=0&&b.bottom<=85}));
 console.log('CARDS',width,await page.evaluate(()=>[...document.querySelectorAll('#projects .instrument')].map(x=>Math.round(x.getBoundingClientRect().width))));
 }catch(e){console.log('ERROR',width,e.message);errors.push([width,e.message])}
 await page.close();
}
for(const width of [390,1440]){
 const page=await browser.newPage();
 await page.setViewport({width,height:844,isMobile:width<500});
 await page.setExtraHTTPHeaders({DNT:'1'});
 await page.goto("https://aryansaini.dev/",{waitUntil:"load"});
 await page.$eval('#machine',el=>el.scrollIntoView({block:'center',behavior:'instant'}));
 await page.waitForSelector('#machine.in-view');
 if(width===1440){
   await page.waitForSelector('html[data-motion="stop"]');
   console.log('PERSIST',width,'pause preference preserved');
   await page.click('#motion');
   await page.waitForSelector('html[data-motion="run"]');
 }
 await page.waitForSelector('#machine[data-active="code"]',{timeout:16000});
 await page.click('#motion');
 await page.waitForSelector('html[data-motion="stop"]');
 console.log('TOUR',width,'advance and pause passed');
 for(const id of ['experience','card-myfinance','card-stratum','card-codetrials','contact']){
  await page.evaluate(id=>location.hash=id,id);
  await page.waitForFunction(id=>{
    const el=document.getElementById(id),r=el.getBoundingClientRect();
    return r.top>=0 && r.top<innerHeight*.6 && r.bottom>100 && el.querySelector('a,button,p').getBoundingClientRect().width>0;
  },{timeout:5500},id);
  console.log('JUMP',width,id,'passed');
 }
 await page.close();
}
await browser.close();
assert.deepEqual(errors,[]);
