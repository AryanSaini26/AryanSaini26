const {screenReaderTest:test}=require('@guidepup/playwright');
const assert=require('node:assert/strict');
test.use({reducedMotion:'reduce',extraHTTPHeaders:{DNT:'1'}});
test('Spoken headings, links and controls',async ({page,screenReader:sr})=>{
 await page.goto('https://aryansaini.dev/');
 await sr.navigateToWebContent();
 console.log("START",await sr.lastSpokenPhrase());
 const phrases=[];
 for(let i=0;i<16;i++){
  await sr.nextHeading();
  const txt=await sr.lastSpokenPhrase();console.log("HEAD",i,txt);phrases.push(txt);
  if(/code\s*trials/i.test(txt))break;
 }
 assert.match(phrases.join(' '),/Experience/i);
 assert.match(phrases.join(' '),/selected projects/i);
 assert.match(phrases.join(' '),/my\s*finance/i);
 assert.match(phrases.join(' '),/stratum/i);
 assert.match(phrases.join(' '),/code\s*trials/i);
 for(let i=0;i<3;i++){
  await sr.nextLink();console.log('LINK',i,await sr.lastSpokenPhrase())
 }
 let activated=false;for(let i=0;i<12;i++){
  if(sr.nextButton)await sr.nextButton();
  else if(sr.nextFormField)await sr.nextFormField();
  else await sr.next();
  const val=await sr.lastSpokenPhrase();
  console.log('CONTROL',i,val);
  if(/patch (3|three)/i.test(val)){
    await sr.act();console.log('ACT',await sr.lastSpokenPhrase());
    await page.locator('#verdict').getByText('Sensitive data flagged',{exact:false}).waitFor({timeout:4500});
    const deadline=Date.now()+6500;
    let speech=[];
    do {
     speech=await sr.spokenPhraseLog();
     if(/sensitive data flagged/i.test(speech.join(' '))) break;
     await new Promise(r=>setTimeout(r,250));
    } while(Date.now()<deadline);
    console.log("SPOKEN-RESULT",JSON.stringify(speech.slice(-5)));
    assert.match(speech.join(' '),/sensitive data flagged/i,'Must speak the selected verdict');
    activated=true;break;
  }
 }
 assert.ok(activated,'Screen reader must reach and activate Patch 3');
 console.log('SUMMARY',JSON.stringify(await sr.spokenPhraseLog()).slice(-2400));
});