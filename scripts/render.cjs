#!/usr/bin/env node
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
const {spawn,execFileSync}=require('node:child_process');
const [mode='check',folder='assets/sumatra',out,from,to]=process.argv.slice(2).filter(a=>a!=='--fixed');
const root=path.resolve(folder),file=n=>path.join(root,n);
function requireThat(v,msg){if(!v)throw Error(msg)}
const shots=require('./timing.cjs').load(root,{fixed:process.argv.includes('--fixed')});
const names='rain droplet coffee wave barrel shore waterfall headlights coffeePour curryPour steam sunset moonrise'.split(' ');
const layers='steam mist matahari glow birds ripple sweep sparkle bayang dust remah getar putar'.split(' ');
let total=0;const seen=new Set();
for(const s of shots){
 const tag='Shot '+s.n+' ';
 requireThat(Number.isInteger(s.n)&&!seen.has(s.n),tag+'needs a unique numeric ID');seen.add(s.n);
 requireThat(s.a===total&&Number.isInteger(s.b)&&s.b-s.a>=2,tag+'must begin at '+total+' and last at least two frames');total=s.b;
 requireThat(s.motion===undefined||names.includes(s.motion),tag+'unknown motion '+s.motion);
 requireThat(Array.isArray(s.fx)&&s.fx.every(x=>layers.includes(x)),tag+'invalid fx');

 for(const l of s.layers||[]){
  requireThat(/^[A-Za-z0-9_-]+$/.test(l.img)&&fs.existsSync(file('img/'+l.img+'.png')),tag+'missing sprite');
  requireThat([l.from,l.to].every(a=>Array.isArray(a)&&a.length===2&&a.every(Number.isFinite))&&l.width>0&&(l.start??0)<(l.stop??1),tag+'bad layer geometry')
 }
 for(const key of ['img',...(['coffeePour','curryPour'].includes(s.motion)?['action']:[])]){
  requireThat(typeof s[key]==='string'&&/^[A-Za-z0-9_-]+$/.test(s[key])&&fs.existsSync(file('img/'+s[key]+'.png')),tag+'missing '+key+' PNG')
 }
}
requireThat(total>0,'No shots');
console.log(shots.length+' shots, '+total+' frames, '+(total/30).toFixed(3)+' seconds');
async function run(){
 if(mode==='check'){
  console.table(shots.map(s=>({id:s.n,title:s.title,start:s.a,stop:s.b,seconds:((s.b-s.a)/30).toFixed(2),added:s.b-s.a-(s.sourceB-s.sourceA),short:s.b-s.a<s.readingFrames})));
  return
 }
 requireThat(['sheet','video'].includes(mode)&&out,'Use check, sheet PROJECT OUT.jpg [frames] or video PROJECT OUT.mp4 [first stop]');
 requireThat(!fs.existsSync(out),'Choose a new output filename');
 fs.mkdirSync(path.dirname(path.resolve(out)),{recursive:true});
 const chrome=[process.env.CHROME,'/usr/bin/google-chrome','/usr/bin/chromium','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','C:/Program Files/Google/Chrome/Application/chrome.exe'].find(v=>v&&fs.existsSync(v));
 requireThat(chrome,'Set CHROME to your browser executable');
 const browser=await require('puppeteer-core').launch({executablePath:chrome,args:['--allow-file-access-from-files','--force-color-profile=srgb']});
 let ff,audio;
 try{
  const page=await browser.newPage();
  await page.goto(pathToFileURL(path.join(__dirname,'comp.html')).href);
  const base=pathToFileURL(file('img')+path.sep).href;
  const paint=async f=>{
   const shot=shots.find(s=>s.a<=f&&s.b>f);
   requireThat(Number.isInteger(f)&&shot,'Invalid frame '+f);
   await page.evaluate((s,f,url)=>frame(s,f,url),shot,f,base)
  };
  if(mode==='sheet'){
   const list=from?from.split(',').map(Number):shots.map(s=>Math.floor((s.a+s.b)/2));
   await page.evaluate(n=>{window.grid=kanvas(480*Math.min(n,5),270*Math.ceil(n/5))},list.length);
   for(const [i,f] of list.entries()){
    await paint(f);
    await page.evaluate((i,f)=>{let g=grid.getContext('2d'),x=i%5*480,y=Math.floor(i/5)*270;
     g.drawImage(c.canvas,x,y,480,270);g.fillStyle='gold';g.font='bold 15px Arial';g.fillText('f'+f,x+7,y+19)},i,f)
   }
   const jpeg=await page.evaluate(()=>grid.toDataURL('image/jpeg',.92));
   fs.writeFileSync(out,Buffer.from(jpeg.split(',')[1],'base64'));return
  }
  const start=Number(from??0),stop=Number(to??total),duration=(stop-start)/30;
  requireThat(Number.isInteger(start)&&Number.isInteger(stop)&&start>=0&&stop<=total&&stop>start,'Invalid frame range');
  const args=['-v','error','-n','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','pipe:0'];
  audio=require('./audio.cjs').prepare(root,shots);
  if(audio.file)args.push('-ss',String(start/30),'-t',String(duration),'-i',audio.file,'-c:a','aac','-b:a','320k');
  else console.warn('Rendering silent video.');
  args.push('-vf','scale=in_color_matrix=bt601:in_range=full:out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-preset','veryfast','-crf','15','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-movflags','+faststart',out);
  ff=spawn('ffmpeg',args,{stdio:['pipe','inherit','inherit']});
  const done=new Promise(resolve=>{ff.once('close',resolve);ff.once('error',()=>resolve(-1))});
  ff.stdin.on('error',()=>{});
  for(let f=start;f<stop;f++){
   await paint(f);
   const jpg=await page.evaluate(()=>c.canvas.toDataURL('image/jpeg',.96).split(',')[1]);
   await new Promise((resolve,reject)=>ff.stdin.write(Buffer.from(jpg,'base64'),err=>err?reject(err):resolve()));
   if(f%60===0)console.log(f,'/',stop)
  }
  ff.stdin.end();requireThat(await done===0,'FFmpeg failed');
 }finally{if(ff&&ff.exitCode===null)ff.kill();audio?.cleanup?.();await browser.close()}
}
run().catch(err=>{console.error(err.message);process.exitCode=1})
