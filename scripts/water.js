// Tourism animation library. Coordinates are in a 600-wide camera plane.
const wetShots={rain:4,droplet:5,coffee:13,wave:28,barrel:29,shore:30,waterfall:38};
const PI=Math.PI, sin=Math.sin, cos=Math.cos, sq=x=>x*x, e=Math.exp;
function drop(x,y,r,stretch,alpha,amber=false){
 c.save(); c.translate(x,y);c.scale(r,r*stretch);
 let g=c.createRadialGradient(-.27,-.51,.02,0,0,1);
 g.addColorStop(0,'#ffffff');g.addColorStop(.21,amber?'#e7a15a':'#c7dedd');
 g.addColorStop(.57,amber?'#491402':'#374339');g.addColorStop(.83,amber?'#9d430f':'#98b2a2');g.addColorStop(1,'#ffffff');
 c.globalAlpha=alpha;c.fillStyle=g;c.beginPath();c.arc(0,0,1,0,TAU);c.fill();c.restore()
}
function line(x,y,X,Y,w,col){
 c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()
}
function rain(t,close){
 let r=rng(close?504:404);c.lineCap='round';
 for(let i=0;i<(close?210:1090);i++){
  const h=r(),v=520+1050*h,y=(r()*420+t*v)%420-40,x=(r()*760+740-v*t*.17)%760-60;
  let l=v*(.009+.015*r());if(close&&y<160)continue;
  c.globalAlpha=(.12+.36*r())*(close?.55:1);
  line(x,y,x-.17*l,y+l,.22+h*h*.84,'#e0f5ff')
 }
 c.globalAlpha=1;
 if(close){
  for(const [x,y,f,radius] of [[302,210,.061,6.6],[183,169,-.023,3],[367,186,.023,3.7],[438,158,-.044,3.3],[104,148,.087,2.8],[262,210,.006,2.7],[555,112,.048,3.3]]){
   let age=t-f,rx=radius*clamp(1+age*9,.38,1),fall=Math.max(0,age),yy=y+fall*105+fall*fall*4680;
   if(age<.039)line(x,y-8,x,yy,Math.max(.35,rx*.92*(1-fall/.04)),'#dbe4dfbd')
   drop(x,yy,rx,age<0?1.65:1.17+.34*cos(age*92),.98);
   if(age>0)drop(x+.6,y+3+fall*fall*1920,rx*.32,1.31,.9)
  }return
 }
 for(let i=0;i<420;i++){
  let x0=r()*600,ya=155+107*sq((x0-300)/300)+r()**3*76,age=(t+r()*.7)%.68;
  let strength=r(); if(age>.18)continue;
  let rr=rng(i+998);for(let j=0;j<9;j++){
   let vx=(rr()-.52)*(130+90*strength),vy=rr()*200+25;
   let x=x0+vx*age,y=ya-vy*age+1020*age*age;
   if(y>ya+2)continue;c.globalAlpha=clamp(1-age*5)*(.48+rr()*.49)
   line(x,y,x-vx*.008,y+(vy-2040*age)*.008,.38+rr()*.97,'#ecfaff')
  }
 }
 c.globalAlpha=1
}
function waterfall(t){
 let r=rng(735);c.lineCap='round';
 // Narrow ribbon breaks into accelerating jets. Integrate fall distance from each emission time.
 for(let i=0;i<760;i++){
  let b=r(),v=72+r()*79,age=(t+r())%1, y=166+v*age+307*age*age;
  let x=304.1+(b-.5)*(7.1+age*12)+age*2.6+age*2*sin(12*(t-age)+b*5);
  let dy=(v+614*age)*(.011+r()*.037);
  if(y>345) continue;
  c.globalAlpha=(.23+.66*r())*(1-age*.62);
  line(x,y,x+age*(r()-.5)*2,y+dy,.36+r()*1.77,sin(36*(t-age)+2*b)+.47*cos(67*(t-age))>-.12?'#f4faff':'#91a5b3')
 }
 for(let i=0;i<1450;i++){
  let a=(r()+t*1.5)%1, vx=(r()-.5)*168, vy=10+r()*96;
  let x=305+a*vx,y=338-a*vy+65*a*a;
  c.globalAlpha=.65*(1-a);line(x,y,x+vx*.01,y-vy*.009,.24+r()*.83,'#fbffff')
 }
 for(let i=0;i<45;i++){
  let u=(r()+t*1.05)%1,w=22+85*u;
  let x=305+(r()-.5)*(26+160*u),y=342-u*(29+66*r());
  c.globalAlpha=.235*(1-u);c.drawImage(TEX.puff,x-w/2,y-w/2,w,w)
 }
 c.globalAlpha=1
}
function coffee(t){
 // Free jet accelerates and narrows with depth. Light reflects along the wet facets.
 const Y=289+2*sin(45*t)-11*t, X=368-28*t+2*sin(24*t);
 const curve=y=>X+65*(1-y/Y)+23*sq(1-y/Y)+2.3*sin(29*t-y*.037)+1.2*sin(63*t-y*.072);
 const radius=y=> (14.6+4.4*(1-y/Y))*(1+.073*sin(y*.067-64*t)+.038*sin(y*.157-139*t));
 const axis=curve(Y)
 for(let i=0;i<5;i++){
  let q=(t*2.73+i*.2)%1;c.globalAlpha=.45*(1-q);c.lineWidth=1.05*(1-q)+.4;c.strokeStyle=i%2?'#ffbc61':'#280a02';c.beginPath();c.ellipse(axis,Y,21+q*93,5+q*30,.08,0,TAU);c.stroke()
 }
 c.globalAlpha=1;
 const pool=c.createRadialGradient(axis,Y,4,axis,Y,53);pool.addColorStop(0,'#1e0700');pool.addColorStop(.36,'#4a1902');pool.addColorStop(.55,'#c5732eaa');pool.addColorStop(1,'#bf621300');
 c.save();c.translate(axis,Y);c.scale(1,.45);c.fillStyle=pool;c.fillRect(-55,-55,110,110);c.restore();
 for(let k=-5;k<Y+3;k+=.5){
  let x=curve(k),r=radius(k)+Math.max(0,k-Y+13)**2*.038;
  let g=c.createLinearGradient(x-r,k,x+r,k),p=.31+.09*sin(.03*k-27*t)+.035*sin(.117*k-91*t);
  for(let [u,col] of [[0,'#e28d48'],[.05,'#793008'],[p-.08,'#ae5018'],[p-.023,'#f29b4a'],[p,'#ffdfa2'],[p+.035,'#ad4912'],[.57,'#511701'],[.76,'#260802'],[.9,'#5f1e04'],[.95,'#d17b33'],[1,'#722105']])g.addColorStop(u,col)
  c.fillStyle=g;c.fillRect(x-r,k,r*2,.8)
 }
 c.fillStyle='#491702';c.beginPath();c.ellipse(axis,Y+1,15,5,.09,0,TAU);c.fill();let r=rng(917);
 for(let j=0;j<245;j++){
  let u=(t*1.9+r())%1,a=r()*TAU,dist=16+u*(30+46*r()),sz=r()*2.5+.46
  drop(axis+cos(a)*dist,Y+sin(a)*dist*.39+3,sz,.8,(1-u)*.91,true)
 }
 for(let i=0;i<80;i++){
  let u=(r()+t*2.7)%1,vx=(r()-.5)*157,vy=74+104*r(),x=axis+Math.sign(vx)*(15+Math.abs(vx)*u),y=Y-u*vy+222*u*u;
  if(y<Y+3)drop(x,y,.36+r()*1.68,1.3,.84,true)
 }
}
function surf(t,id){
 let r=rng(6189);
 if(id===30){
  for(let j=0;j<4100;j++){
   let a=(r()-.5)*2.93,q=(t*1.73+r())%1;
   let x=173+(250+20*q)*cos(a)+r()*7,y=203+(66+9*q)*sin(a)-.00043*sq(x-416)*Math.sign(a)+r()*3;
   if(y>282||y<132)continue;
   c.globalAlpha=.48*sin(q*PI);line(x,y,x+1+r()*3,y-.1,.35+r()*.83,'#fff8e7')
  }
  c.globalAlpha=1;return
 }
 let barrel=id===29;
 for(let i=0;i<4900;i++){
  let b=r(),age=(r()+t*2.38)%1,spread=r(),x,y,vx,vy;
  if(!barrel){
   let x0=300+(b-.5)*600,phase=(x0-310)*.018-t*6;
   let y0=175+.00068*sq(x0-300)-t*122+4*sin(phase)+r()*8;
   vx=-32-105*spread;vy=35+202*r()*r();
   let a=age*.44;x=x0+vx*a;y=y0-vy*a+570*a*a;
   if(y>y0+13)continue;
   c.globalAlpha=(.44+.47*r())*(1-age)*clamp(1.32-Math.abs(b-.5)*2.2)*(.6+1.3*t)
  }else{
   let a=age*.34;
   if(b<.53){
    let x0=80+r()*315; vx=-60-r()*160;vy=r()*75;
    x=x0+vx*a;y=55+.0016*sq(x0-250)+t*68+vy*a+558*a*a;
    c.globalAlpha=.61*(1-age);
   }else{
    vx=(r()-.55)*345;vy=25+220*r();x=r()*242+vx*a;y=258+22*r()-vy*a+390*a*a;
    c.globalAlpha=.66*(1-age)
   }
  }
  let w=.18+1.23*r()**3;line(x,y,x+vx*.006,y+(barrel&&b<.53?1:-1)*vy*.005,w,'#f4fdff')
 }
 c.globalAlpha=1
}
// Surface advection. Inputs are sampled in a cylindrical frame around the wave axis.
function surface(o,t){
 const id=wetShots[o.s.motion],w=1920,h=1080;
 if(!o.flow){
  const k=kanvas(w,h),ctx=k.getContext('2d',{willReadFrequently:true});ctx.drawImage(o.img,0,0,w,h);
  o.flow={k,ctx,raw:ctx.getImageData(0,0,w,h),b:ctx.getImageData(0,0,w,h)};
 }
 const {k,ctx,raw,b}=o.flow,d=raw.data,p=b.data;
 const scale=w/600,begin=id===28?110:id===13?203:id===30?89:0;
 for(let j=Math.floor(begin*scale);j<h;j++){
  let y=j/scale;
  for(let i=0;i<w;i++){
   const x=i/scale,idx=(j*w+i)*4;
   let X=x,Y=y,light=1;
   if(id===28){
    let crest=174+.00067*sq(x-300);
    let z=y-crest+t*122;
    if(z< -19)continue;
    const A=halus((z+19)/22),B=halus(1-(y-151)/185),D=t*(.4+B);
    let a=x*.035+y*.059-t*9,b=x*.079-y*.095+t*17;
    X+=A*(D*67+5*sin(a)+3*cos(b))*sin(PI*x/600);
    Y+=A*B*(t*121+6*cos(a)+3*sin(b)+2*sin(x*.143-t*18));
    light+=halus(z/11)*(.08*sin(a)+.08*cos(b)+.1*sin(x*.104+y*.103-t*27));
   }else if(id===29){
    const dx=x-248,dy=y-157,rr=Math.sqrt(sq(dx/199)+sq(dy/104));
    let water=halus((d[idx+1]-d[idx]-14)/43)*halus((d[idx+2]-d[idx]-8)/30);
    const A=halus((rr-.93)/.27)*(.64+.36*water);
    if(A<.01)continue;
    let ang=.91*t*A+.021*A*sin(rr*14-t*21),C=cos(ang),S=sin(ang),z=1-t*.27*A;
    X=248+(dx*C-dy*1.85*S)*z;Y=157+(dy*C+dx*.52*S)*z;
    let k=halus((rr-1.06)/.36);
    X+=k*5*sin(rr*23-t*14+y*.019);Y+=k*4*cos(rr*22-t*26+x*.048);
    light+=A*(.09*cos(17*rr-t*12)+.045*sin(x*.13+y*.07-t*25));
   }else if(id===30){
    if(x>456||y>302)continue;
    const A=halus((d[idx+2]-d[idx]+18)/39)*halus((y-96)/39)*halus((300-y)/27)*halus((456-x)/25);
    X-=A*(t*32+2*cos(.17*y-17*t));Y-=A*(t*45*(y-200)/100+1.35*sin(.16*x-19*t));
   }else{
    let dx=x-(368-28*t),dy=y-(289-11*t),rr=Math.sqrt(dx*dx+dy*dy*5);
    let A=halus((y-214-.00095*sq(x-300))/15),k=A*e(-rr*.009);
    if(A<=0)continue;
    let ang=rr*.202-38*t;
    X-=k*(9*sin(ang)+28*t)*dx/(rr+1);Y+=A*t*20-k*(6*sin(ang)+17*t)*dy/(rr+1);
    light+=k*(.23*sin(ang)+.14*cos(ang*1.7))
   }
   let U=X*scale,V=Y*scale;
   if(U<0)U=-U;if(U>w-1)U=2*w-2-U;if(V<0)V=-V;if(V>h-1)V=2*h-2-V;
   const l=Math.min(w-2,U|0),m=Math.min(h-2,V|0),a=U-l,bb=V-m,src=(m*w+l)*4;
   for(let n=0;n<3;n++){let q=src+n;
    p[idx+n]=light*((1-bb)*(d[q]*(1-a)+d[q+4]*a)+bb*(d[q+4*w]*(1-a)+d[q+4*w+4]*a))
   }
  }
 }
 ctx.putImageData(b,0,0);c.drawImage(k,0,0,W,H)
}
function wet(o,t){
 const id=wetShots[o.s.motion];c.save();
 if([13,28,29,30].includes(id))surface(o,t);
 c.scale(W/600,W/600);
 if(id===4||id===5)rain(t,id===5);
 if(id===13)coffee(t);
 if(id>=28&&id<=30)surf(t,id);
 if(id===38)waterfall(t);
 c.restore()
}
function lights(j,flashes){
 let on=0;
 for(let [a,b] of flashes??[[9,17],[22,31],[46,54]])on+=halus((j-a+1)/2)*halus((b-j+1)/3);
 if(!on)return;
 c.save();c.scale(W/1672,H/941);c.globalCompositeOperation='screen';
 function flare(x,y,w,h,a,col){
  c.save();c.translate(x,y);c.scale(w,h);c.globalAlpha=a*on;
  let g=c.createRadialGradient(0,0,0,0,0,1);
  g.addColorStop(0,col);g.addColorStop(.22,col+'92');g.addColorStop(.6,col+'23');g.addColorStop(1,col+'00');
  c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()
 }
 for(let x of [627,1046]){
  c.globalAlpha=on*.9;c.fillStyle='#ffcd78';c.beginPath();c.roundRect(x-47,611,94,55,6);c.fill();
  flare(x,639,221,181,.83,'#ff9c32');flare(x,639,104,68,1,'#fff9cc');
  flare(x,639,300,5,.52,'#ffd89a');flare(x,639,42,44,1,'#ffffff');
  flare(x,739,38,18,.62,'#ff6a08');
  const r=rng(x);
  let xx=x+(x-836)*.27;
  flare(xx,956,143,116,.56,'#ffac43');
  for(let i=0;i<190;i++){
   let y=880+r()*75,a=(y-880)/66;
   flare(xx+(r()+r()-1)*90,y,6+49*r(),1+6*r(),r()*a*.81,'#ffdf90')
  }
 }
 c.restore()
}
function serveFood(o,t,u){
 const A=o.action, draw=(a)=>c.drawImage(a,0,0,960,540),ease=x=>.5-.5*cos(PI*clamp(x));
 c.save();c.scale(4,4);
 const soup=o.s.motion==='curryPour', x0=soup?286:376,y0=soup?173:199,Y=soup?278:385-5*u;
 let tilt=soup?-.098+.15*ease(u)+.016*sin(t*4):-.052+.068*ease(u*1.9)-.07*ease((u-.76)*4.25);
 const shift=soup?-10+8*sin(t*3):-4+3*sin(3*t),pivot=soup?155:85;
 const X=pivot+(x0-pivot)*cos(tilt)+shift,B=y0+(x0-pivot)*sin(tilt);
 if(soup){
  c.save();c.beginPath();c.ellipse(312,282,13+118*ease(u*1.45+.06),12+160*ease(u*1.17),0,0,TAU);c.clip();
  c.drawImage(A,380,463,350,308,218,266,201,177);c.restore()
 }
 c.save();c.translate(pivot+shift,y0);c.rotate(tilt);c.translate(-pivot,-y0);
 c.clip(new Path2D(soup?'M-5 31 Q98 72 114 65 Q124 60 132 42 Q158 -4 227 26 Q291 54 313 124 L317 151 L316 178 L268 183 Q173 214 125 120 Q95 94 -5 65Z':'M-4 71 Q64 96 30 108 L77 148 L70 169 Q121 206 231 178 Q331 157 376 190 L384 198 L380 211 Q332 177 240 198 Q129 224 56 194 L-3 284Z'));
 draw(A);c.restore();
 let endX=(soup?312:465)+shift+sin(t*7)*(soup?6:3);
 let endY=Y+(soup?1:0)*sin(7*t);
 let path=p=>X+(endX-X)*(soup?1-(1-p)**3:1.83*p-.83*p*p)+sin(p*PI)*(1.5*sin(14*t-p*7)+.47*sin(42*t-16*p));
 let width=p=>(soup?8+18*(1-p)**3:5.2+3*(1-p))*(1+.086*sin(21*t-12*p)+.046*sin(48*t-31*p))*(soup?1:1-.55*ease((u-.8)*5));
 let head=soup?1:clamp((t+.04)*3.3)**1.65;for(let j=-2;j<(Math.ceil(endY-B)*2+3)*head;j++){
  const p=clamp(j*.5/(endY-B)),y=B+j*.5,x=path(p),r=width(p);
  const sy=soup?173+101*p:199+179*p, sx=soup?286+26*(1-(1-p)**3):376+86*(1.71*p-.71*p*p);
  let sr=soup?6+16*(1-p)**3:4.5;
  c.drawImage(A,(sx-sr)*A.width/960,sy*A.height/540,sr*2*A.width/960,1,x-r,y,2*r,.85)
 }
 for(let i=0;i<145;i++){
  let h=(i*.61803+t*(soup?1.85:2.3))%1,p=h*(.47+.53*h),r=width(p),x=path(p)+r*.84*sin(i*82.5),y=B+(endY-B)*p;
  if(p>head)continue;c.fillStyle=i%4===0?'#ffedbd':soup?'#8a2700':'#ff8a13';c.globalAlpha=(.22+.48*sq(sin(i*25)))*sin(PI*p);
  c.beginPath();c.ellipse(x,y,.28+.53*sq(sin(i)),(soup?1.25:3.3)*(1+p),-Math.atan((path(p+.001)-path(p-.001))*500/(endY-B)),0,TAU);c.fill()
 }
 if(head<1){c.restore();return}for(let i=0;i<4;i++){
  const h=(t*2.9+i*.25)%1;c.globalAlpha=.66*(1-h);c.lineWidth=1.2-h*.7;c.strokeStyle=i%2?'#ffdb86':soup?'#b24403':'#391709';c.beginPath();c.ellipse(endX,endY,5+30*h,1+5*h,0,0,TAU);c.stroke()
 }
 for(let i=0;i<37;i++){
  let h=(i*.618+t*3.6)%1;
  drop(endX+sin(31*i)*h*38,endY-(soup?21:48)*h*(1-h)*sq(sin(i))+cos(i*5)*h*4,.45+.92*sq(sin(i*9)),1.2,1-h*h,true)
 }
 if(soup)for(let i=0;i<34;i++){
  let h=(t*1.2+i*.618)%1;
  c.globalAlpha=.65*sin(PI*h);c.fillStyle='#ffe09b';c.beginPath();c.ellipse(309+sin(i*19)*18-10*h,281+h*67,1,1+h*2,.18,0,TAU);c.fill()
 }
 c.restore()
}


function noodleSteam(t){
 const layer=document.createElement('canvas');layer.width=960;layer.height=540;
 const d=layer.getContext('2d');
 for(let i=0;i<7;i++){
  const x=324+52*i,base=283+16*cos(i*2),height=155+30*sin(4*i),phase=2.6*i;
  for(let k=0;k<2;k++){
   d.beginPath();
   for(let j=0;j<=80;j++){
    let q=j/80,z=t*3.6-q*8+phase;
    d.lineTo(x+(6+19*q)*sin(z)+10*q*sin(1.9*z+phase)+q*q*30,base-height*q);
   }
   const g=d.createLinearGradient(0,base,0,base-height);
   g.addColorStop(0,'#fff8df00');g.addColorStop(.26,'#fff8dfbd');g.addColorStop(.56,'#fff8df80');g.addColorStop(1,'#fff8df00');
   d.strokeStyle=g;d.filter=k?'blur(4px)':'blur(12px)';d.lineWidth=k?5:27;
   d.globalAlpha=(k?.28:.36)*(.78+.22*sin(t*4+phase));d.stroke()
  }
 }
 c.globalCompositeOperation='screen';c.drawImage(layer,0,0,W,H)
}

function sunset(o,p){
 // The disc moves behind the cloud texture and a fixed ocean horizon.
 c.save(); c.scale(W/960,H/540);
 const sea=472,top=291+199*p, radius=386, pic=o.img;
 const iw=pic.width,ih=pic.height;
 c.drawImage(pic,0,0,960,540);
 c.save();c.beginPath();c.rect(0,0,960,sea);c.clip();
 c.drawImage(pic,0,0,iw,ih*.498,-26+25*p,0,1012,sea);
 let haze=c.createLinearGradient(0,0,0,sea);
 haze.addColorStop(0,'#131d49');haze.addColorStop(.55,'#4c2b54');haze.addColorStop(.86,'#cc4b36');haze.addColorStop(1,'#ff772c');
 c.globalAlpha=.13+.76*p*p;c.fillStyle=haze;c.fillRect(0,0,960,sea);
 c.globalCompositeOperation='screen';
 let halo=c.createRadialGradient(478,sea,0,478,sea,367);
 halo.addColorStop(0,'#ff960c');halo.addColorStop(.65,'#eb310944');halo.addColorStop(1,'#f5280000');
 c.globalAlpha=.74-.49*p;c.fillStyle=halo;c.fillRect(0,0,960,sea);
 c.globalAlpha=1;c.globalCompositeOperation='source-over';
 c.beginPath();c.arc(475+10*p,top+radius,radius,0,TAU);c.clip();
 c.drawImage(pic,0,0,960,540);
 c.globalCompositeOperation='screen';c.globalAlpha=.44*p;
 let glow=c.createLinearGradient(0,top,0,top+72);glow.addColorStop(0,'#ffdf55');glow.addColorStop(1,'#ff4e00');
 c.fillStyle=glow;c.fillRect(0,top,960,76);c.restore();
 for(let j=0;j<136;j++){
  let d=j/136,y=sea+j/2,shift=sin(j*.28-p*24)*4+sin(j*.15+p*17)*6;
  c.drawImage(pic,0,y*ih/540,iw,ih/1080,-12+shift,y,984,.5);
 }
 let seaLight=c.createLinearGradient(0,472,0,540);
 seaLight.addColorStop(0,'#41273e');seaLight.addColorStop(1,'#101737');
 c.fillStyle=seaLight;c.globalAlpha=.86*p*p;c.fillRect(0,472,960,68);
 c.globalAlpha=1;c.restore()
}
function moonrise(o,p){
 c.save();c.scale(W/960,H/540);
 const img=o.img, rx=img.width/960,ry=img.height/540;
 const x=475+5*p,y=375-129*p;
 const reveal=clamp((358-y+16)/32);
 c.drawImage(img,0,0,960,540);
 // Reconstruct the local sky and lake from neighboring unlit strips.
 if(!o.night){
  const layer=document.createElement('canvas');layer.width=1920;layer.height=1080;
  const d=layer.getContext('2d');d.scale(2,2);
  for(const [top,bottom,r,delta] of [[140,321,99,132],[411,540,104,125]]){
   for(let j=-r;j<r;j++){
    const q=Math.abs(j)/r;
    d.globalAlpha=1-clamp((q-.36)/.64)**2*(3-2*clamp((q-.36)/.64));
    d.drawImage(img,(480+(j<0?-1:1)*(delta+(r-delta)*q))*rx,top*ry,rx,(bottom-top)*ry,480+j,top,1,bottom-top)
   }
  }
  d.globalAlpha=1;d.beginPath();d.rect(0,140,960,181);d.clip();d.globalCompositeOperation='destination-in';
  const mask=d.createLinearGradient(0,140,0,321);
  mask.addColorStop(0,'#0000');mask.addColorStop(.32,'#000');mask.addColorStop(.75,'#000');mask.addColorStop(1,'#0000');
  d.fillStyle=mask;d.fillRect(0,140,960,181);
  o.night=layer
 }
 c.drawImage(o.night,0,0,1920,800,0,0,960,400);
 for(let j=0;j<258;j++){
  const h=j/258,k=clamp(reveal*(.48+.52*clamp((p-.1)*2.3))+.24*p-.22*h);
  c.globalAlpha=1-k;
  c.drawImage(o.night,0,822+j,1920,1,0,411+j*.5,960,.5);
 }
 c.globalAlpha=1;
 c.save();
 c.beginPath();c.moveTo(0,0);c.lineTo(960,0);c.lineTo(960,323);
 c.lineTo(610,353);c.lineTo(530,353);c.lineTo(500,356);c.lineTo(474,359);c.lineTo(430,353);c.lineTo(380,355);c.lineTo(0,320);c.closePath();c.clip();
 const glow=c.createRadialGradient(x,y,13,x,y,89);
 glow.addColorStop(0,'#ffcc87aa');glow.addColorStop(.27,'#ffbd7744');glow.addColorStop(1,'#ffc69900');
 c.globalCompositeOperation='screen';c.globalAlpha=.65+.33*reveal;c.fillStyle=glow;c.fillRect(x-90,y-90,180,180);
 c.globalCompositeOperation='source-over';c.globalAlpha=1;
 c.beginPath();c.arc(x,y,16.65,0,TAU);c.clip();
 c.drawImage(img,(480-18)*rx,228*ry,36*rx,36*ry,x-18,y-18,36,36);
 c.fillStyle='rgba(255,133,44,'+(.42*(1-p)**3)+')';c.fillRect(x-18,y-18,36,36);c.restore();
 c.globalCompositeOperation='screen';c.globalAlpha=.25*(1-p)**3;
 const dusk=c.createLinearGradient(0,170,0,390);dusk.addColorStop(0,'#ff622000');dusk.addColorStop(.88,'#ff6220');dusk.addColorStop(1,'#ff622000');c.fillStyle=dusk;c.fillRect(0,170,960,220);
 c.restore()
}

