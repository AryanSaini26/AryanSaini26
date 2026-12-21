import {nvda,voiceOver} from '@guidepup/guidepup';
import {chromium,webkit} from 'playwright';
import {setTimeout as pause} from 'node:timers/promises';
const mac=process.platform==='darwin',sr=mac?voiceOver:nvda;
const browser=await (mac?webkit:chromium).launch({headless:false,...mac?{}:{channel:'chrome',args:['--force-renderer-accessibility']}});
const page=await browser.newPage({reducedMotion:'reduce',extraHTTPHeaders:{DNT:'1'}});
const log=async label=>console.log('SPEECH',label,JSON.stringify((await sr.spokenPhraseLog()).slice(-4)).slice(0,500));
try{
 await sr.start();
 await page.goto('https://aryansaini.dev/',{waitUntil:'load'});
 await page.bringToFront();
 await pause(1400);
 console.log("KEYS",Object.keys(sr.keyboardCommands||{}).filter(x=>/heading|webcontent|nextlink/i.test(x)));
 if(typeof sr.navigateToWebContent==='function')await sr.navigateToWebContent();
 await page.keyboard.press("Tab"); await pause(650);await log('skip');
 await page.keyboard.press("Enter");await pause(800);
 await log('web');
 for(let i=0;i<17;i++){
  try{
   if(typeof sr.nextHeading==='function')await sr.nextHeading();
   else if(!mac){await page.keyboard.press('h');await pause(500)}
   else await sr.perform(sr.keyboardCommands.findNextHeading);
  }catch(e){console.log('HEAD ERR',e.message);break}
 const txt=await sr.lastSpokenPhrase();console.log('HEAD',i,txt);
  if(/CodeTrials/i.test(txt))break;
 }
 for(let i=0;i<3;i++){try{if(sr.nextLink)await sr.nextLink();else{await page.keyboard.press("Tab");await pause(500)}}catch(e){console.log('LINK ERR',e.message);break}console.log('LINK',i,await sr.lastSpokenPhrase())}
 for(const [sel,key] of [['#patches button:nth-child(3)','Space'],['#roots button:nth-child(2)','Space'],['#quick','Enter'],['#find-action','Escape'],['#depth','Space']]){
  await page.focus(sel);await pause(600);await log('focus '+sel);
  await page.keyboard.press(key);await pause(950);await log('act '+sel);
 }
 console.log('SPOKEN',JSON.stringify(await sr.spokenPhraseLog()).slice(-4200));
}finally{try{await sr.stop()}finally{await browser.close()}}
