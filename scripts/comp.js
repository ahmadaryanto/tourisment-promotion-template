// Coordinates use the UHD design frame. Animation depends only on local frame time.
const W=3840,H=2160,CX=W/2,CY=H/2,FPS=30,TAU=Math.PI*2;
const c=document.querySelector('canvas').getContext('2d');
function kanvas(w,h){return Object.assign(document.createElement('canvas'),{width:w,height:h})}
function rng(seed){let n=seed|0;return ()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)}
const clamp=x=>Math.min(1,Math.max(0,x)),halus=x=>clamp(x)**2*(3-2*clamp(x)),lerp=(x,y,u)=>x+(y-x)*u;
const TEX={puff:kanvas(256,256)};
{
 const d=TEX.puff.getContext('2d'),g=d.createRadialGradient(128,128,0,128,128,128);
 g.addColorStop(0,'#fff8ec');g.addColorStop(1,'#fff8ec00');d.fillStyle=g;d.fillRect(0,0,256,256)
}
function haze(x,y,r,alpha,scale=1){
 c.save();c.globalAlpha=clamp(alpha);c.globalCompositeOperation='screen';
 c.drawImage(TEX.puff,x-r,y-r*scale,2*r,2*r*scale);c.restore()
}
function atmosphere(s,t,p){
 const a=s.atur||{},r=rng(s.n*3251),has=k=>s.fx.includes(k);
 if(has('steam')&&s.motion!=='steam')for(let j=0;j<7;j++){
  let q=(t*.56+j/7)%1;haze(W*(a.steamX??.5)+110*(j-3)+110*sin(7*q+j),H*((a.steamY??.5)-q*.36),150+210*q,.125*sin(PI*q),1.6)
 }
 if(has('mist'))for(let j=-1;j<6;j++)haze(j*900+t*90,H*(a.mistY??.65)+100*sin(j+t),1080,.115,.24);
 if(has('matahari')){
  const [x,y,X,Y,size]=a.matahari||[.5,.55,.5,.4,40];
  haze(W*lerp(x,X,p),H*lerp(y,Y,p),size*7,.4)
 }
 if(has('glow')){const [x,y]=a.glow||[.5,.62];haze(W*x,H*y,1240,.09+.05*sin(t*5))}
 if(has('birds'))for(let i=0;i<6;i++){
  const x=W*(.11+.04*i)+t*230,y=H*(.29+r()*.11)-t*38,b=15*sin(16*t+i);
  c.strokeStyle='#14212ac0';c.lineWidth=4;c.beginPath();c.moveTo(x-29,y-b);c.quadraticCurveTo(x-11,y-6,x,y);c.quadraticCurveTo(x+11,y-6,x+29,y-b);c.stroke()
 }
 if(has('ripple'))for(let i=0;i<130;i++){
  const y=a.air??.78;c.fillStyle='rgba(255,234,211,'+(.04+.036*sin(i+t*5))+')';
  c.fillRect(W*r()+34*sin(t*2+i),H*(y+r()*(1-y)),35+r()*160,2+r()*4)
 }
 if(has('sweep')){
  const [x,y,rx,ry]=a.sapu||[.5,1,.5,.5],angle=PI*(1+p);
  haze(W*(x+rx*cos(angle)),H*(y+ry*sin(angle)),600,.31*sin(PI*p))
 }
 if(has('sparkle'))for(let i=0;i<16;i++){
  const x=W*(.15+r()*.7),y=H*(.4+.45*r()),alpha=Math.max(0,sin(i*16+t*8))**5;
  haze(x,y,65,alpha,.1);haze(x,y,9,alpha,7)
 }
 if(has('bayang')){c.fillStyle='#12132328';c.rotate(-.35);c.fillRect(900+200*sin(t),0,420,H*2)}
 if(has('dust')||has('remah'))for(let i=0;i<90;i++){
  const x=W*r()+t*90,y=(r()*H+t*(has('remah')?720:-90)+H)%H;
  haze(x,y,r()*18+4,.56)
 }
}
function caption(s){
 if(!s.title&&!s.sub)return;
 const g=c.createLinearGradient(0,0,0,H*.47);g.addColorStop(0,'#110e1b99');g.addColorStop(1,'#110e1b00');
 c.fillStyle=g;c.fillRect(0,0,W,H*.47);
 c.textAlign='center';c.textBaseline='middle';c.fillStyle='white';c.shadowColor='#04030bea';c.shadowBlur=25;c.shadowOffsetY=5;
 for(const [str,y,size,face,spacing] of [[s.title,s.big?470:520,s.big?176:142,'Georgia, serif',12],[s.sub,s.big?690:663,s.big?80:76,'Arial, sans-serif',6]]){
  if(!str)continue;c.font='bold '+size+'px '+face;c.letterSpacing=spacing+'px';c.fillText(str,CX+(s.tx||0),y+(s.ty||0),W*.86)
 }
}
let active;
async function frame(s,f,base){
 if(active?.s.n!==s.n){
  const load=async name=>{const i=new Image();i.src=base+name+'.png';await i.decode();return i};
  const img=await load(s.img),action=s.action?await load(s.action):null;
  const sprites=await Promise.all((s.layers||[]).map(l=>load(l.img)));active={sprites,s,img,action,A:s.atur||{}}
 }
 const o=active,t=(f-s.a)/FPS,p=(f-s.a)/(s.b-s.a-1),m=s.motion;
 c.save();c.setTransform(1,0,0,1,0,0);c.fillStyle='#07090f';c.fillRect(0,0,W,H);
 const z=1+(s.lock?0:(s.zoom??.038))*(s.reverse?1-p:p);
 c.translate(CX,CY);c.scale(z,z);
 if(s.fx.includes('getar'))c.translate(0,5*sin(t*TAU*11)*Math.exp(-t*7));
 if(s.fx.includes('putar'))c.rotate(.012*(p-.5));
 c.translate(-CX,-CY);
 if(m==='sunset')sunset(o,p);
 else if(m==='moonrise')moonrise(o,p);
 else{
  c.drawImage(o.img,0,0,W,H);
  if(m in wetShots){
   const span={droplet:.29,coffee:.78,wave:.42,barrel:.44,shore:.41}[m];
   wet(o,span ? p*span : t);
  }
  if(m==='headlights')lights(f-s.a,s.atur?.flashes);
  if(m==='coffeePour'||m==='curryPour')serveFood(o,t,p);
  if(m==='steam'){c.save();noodleSteam(t);c.restore()}
 }
 
 for(const [i,l] of (s.layers||[]).entries()){
  const u=clamp((p-(l.start??0))/((l.stop??1)-(l.start??0)));
  const q=l.linear?u:halus(u), [x,y]=l.from,[X,Y]=l.to;
  c.save();c.translate(W*lerp(x,X,q),H*(lerp(y,Y,q)+(l.bob||0)*sin(TAU*(l.cycles||1)*p)));
  c.rotate(lerp(l.turn?.[0]??0,l.turn?.[1]??0,q)*Math.PI/180);
  c.globalAlpha=clamp(lerp(l.alpha?.[0]??1,l.alpha?.[1]??1,q));
  const img=o.sprites[i],w=W*l.width*lerp(1,l.scale??1,q),h=w*img.height/img.width;
  c.drawImage(img,-w/2,-h/2,w,h);c.restore()
 }
 atmosphere(s,t,p);c.restore();c.save();caption(s);c.restore()
}
