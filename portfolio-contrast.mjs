import puppeteer from 'puppeteer-core';
import {PNG} from 'pngjs';
const browser=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
function lum(rgb){
 const [r,g,b]=rgb.map(n=>n/255).map(x=>x<=.04045?x/12.92:Math.pow((x+.055)/1.055,2.4));
 return r*.2126+g*.7152+b*.0722;
}
function contrast(fg,bg){
 const a=lum(fg),b=lum(bg);
 return (Math.max(a,b)+.05)/(Math.min(a,b)+.05);
}
try {
for (let width of [375,1440]) for(let mode of ['dark','light']) {
const tab=await browser.newPage();
await tab.setViewport({width,height:950,deviceScaleFactor:1});
await tab.setExtraHTTPHeaders({DNT:'1'});
await tab.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
await tab.evaluateOnNewDocument(m=>localStorage.setItem('appearance',m),mode);
for(let path of ['/','/work/myfinance/','/work/stratum/','/work/codetrials/','/resume/']){
 await tab.goto('https://aryansaini.dev'+path,{waitUntil:'networkidle2'});
 await tab.addStyleTag({content:'*{content-visibility:visible!important;animation:none!important;transition:none!important}'});
 await tab.evaluate(async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))) });
 const runs=await tab.evaluate(async()=>{
  await document.fonts.ready;
  const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  const canvas=document.createElement('canvas').getContext('2d',{willReadFrequently:true});
  const samples=[];
  let n;
  while(n=w.nextNode()){
   const el=n.parentElement;
   if(!n.textContent.trim()||el.closest('svg,video,script,style,noscript,[hidden],.sr-only,.sr-punctuation'))continue;
   const css=getComputedStyle(el);
   if(css.visibility!=='visible'||!el.checkVisibility({opacityProperty:true,visibilityProperty:true}))continue;
   const range=document.createRange();range.selectNodeContents(n);
   canvas.clearRect(0,0,1,1); canvas.fillStyle=css.color;canvas.fillRect(0,0,1,1);
   let fg=Array.from(canvas.getImageData(0,0,1,1).data);
   let a=fg[3]/255; for(let p=el;p;p=p.parentElement)a*=Number(getComputedStyle(p).opacity);
   const size=parseFloat(css.fontSize), min=size>=24||(size>=18.67&&parseFloat(css.fontWeight)>=700)?3:4.5;
   for(const r of range.getClientRects()){
    if(r.width<3||r.height<5||r.left<0||r.top<0||r.right>innerWidth+1)continue;
    samples.push({points:[.2,.5,.8].map(k=>[Math.floor(r.x+r.width*k),Math.floor(r.y+r.height*.5)]),label:n.textContent.trim().slice(0,47),min,fg:fg.slice(0,3),a});
   }
  }
  return samples;
 });
 await tab.addStyleTag({content:'*{-webkit-text-fill-color:transparent!important;text-shadow:none!important}'});
 const png=PNG.sync.read(await tab.screenshot({fullPage:true,captureBeyondViewport:true}));
 const results=[];
 for(const item of runs){
   let min=22,bgs=[];
   for(const [x,y] of item.points){
    if(y>=png.height)continue;
    const i=(png.width*y+x)*4;
    const bg=Array.from(png.data.subarray(i,i+3));
    bgs.push(bg);const fg=item.fg.map((color,i)=>color*item.a+bg[i]*(1-item.a));
    min=Math.min(min,contrast(fg,bg));
   }
   if(min<22)results.push([item.label,Number(min.toFixed(3)),item.min,item.fg,item.points[1],bgs]);
 }
 const issues=results.filter(r=>r[1]<r[2]);
 console.log('PIXEL',JSON.stringify([width,mode,path,results.length,issues.length,issues.slice(0,16)]));
}
await tab.close();
}
} finally{await browser.close();}
