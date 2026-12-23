// Coordinates are in the original illustration's 1672 × 941 space.
(async function animatePortrait(){
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const art=new Image();
 art.src='sky.jpg';
 await art.decode();
 const canvas=document.createElement('canvas');
 canvas.className='portrait';
 canvas.setAttribute('aria-hidden','true');
 canvas.width=872; canvas.height=941;
 const out=canvas.getContext('2d',{alpha:false});
 out.translate(-800,0);
 const frame=document.createElement('canvas');
 frame.width=872; frame.height=941;
 const ctx=frame.getContext('2d',{alpha:false});
 ctx.translate(-800,0);
 const sin=Math.sin, clamp=n=>Math.min(1,Math.max(0,n));
 const smooth=n=>clamp(n)**2*(3-2*clamp(n));
 // The lid contours use a fourfold enlargement of the eye area.
 function blink(k){
  if(k<=0)return;
  ctx.save();
  ctx.translate(1190,250);ctx.scale(.25,.25);
  function paint(d,fill){
   ctx.fillStyle=fill;ctx.fill(new Path2D(d));
  }
  function lid(d,x,y,w,h,top,bottom){
   const g=ctx.createLinearGradient(x,y,x+w,y+h);
   g.addColorStop(0,top);g.addColorStop(1,bottom);
   paint(d,g);
  }
  const a=190+42*k,b=68+248*k,c=139+60*k;
  lid('M319 177 Q357 93 465 93 L503 73 L493 94 L566 94 L553 108 L604 114 L576 148 L559 '+c+' Q434 '+b+' 337 '+(a+3)+'Z',430,95,20,147,'#df9f8c','#edae99');
  if(k>.55){
   ctx.globalAlpha=smooth((k-.55)/.2);
   lid('M326 185 Q352 110 468 99 L580 134 Q541 220 488 230 Q403 266 342 239Z',430,100,25,148,'#e1a18e','#edac96');
   ctx.globalAlpha=1;
  }
  const start=211+9*k, mid=52+244*k, end=134+52*k;
  paint('M338 '+start+' Q407 '+mid+' 559 '+end+' L598 '+(end-17)+' L565 '+(end+15)+' L578 '+(end+16)+' L543 '+(end+24)+' Q421 '+(mid+28)+' 338 '+start,'#55231d');
  paint('M354 '+(start-14)+' Q416 '+(mid-4+15*k)+' 561 '+(end+7)+' Q420 '+(mid+13)+' 354 '+(start-14),'#321817');
  paint('M528 '+(end-3+34*k)+' l30 -23 -15 24Z M492 '+(end-8+62*k)+' l24 -23 -9 23Z','#55231d');
  const l=339+37*k,r=365+13*k,q=217+222*k;
  lid('M65 327 L78 302 L74 281 Q140 254 193 299 L230 318 L220 '+r+' Q152 '+q+' 74 '+l+'Z',130,272,18,128,'#e9a386','#ffc9a9');
  if(k>.57){
   ctx.globalAlpha=smooth((k-.57)/.2);
   lid('M60 323 Q124 244 189 304 Q218 341 218 373 L169 410 L128 397 L111 380 L61 383 L85 358Z',144,284,28,119,'#eaa486','#ffcead');
   ctx.globalAlpha=1;
  }
  paint('M215 '+r+' Q160 '+q+' 84 '+(l-15)+' L58 '+(l-22)+' L82 '+(l+3)+' L54 '+(l+9)+' L98 '+(l+18)+' Q159 '+(q+29)+' 215 '+r,'#51221b');
  ctx.restore();
 }
 // Feather each moving region into the still landscape.
 function region(x,y,w,h,anchor,amplitude,phase,spread,tilt=0){
  const layer=document.createElement('canvas');
  layer.width=w;layer.height=h;
  const g=layer.getContext('2d');
  const mask=document.createElement('canvas');mask.width=w;mask.height=h;
  const m=mask.getContext('2d');
  m.translate(w/2,h/2);m.transform(w/2,tilt*w/2,0,h/2,0,0);
  const fade=m.createRadialGradient(0,0,0,0,0,1);
  fade.addColorStop(0,'black');fade.addColorStop(.58,'black');fade.addColorStop(1,'transparent');
  m.fillStyle=fade;m.fillRect(-1,-1,2,2);
  return t=>{
   g.clearRect(0,0,w,h);
   for(let i=0;i<w;i+=3){
    const d=(x+i-anchor)/spread;
    const wave=sin(t*1.95+phase-d*2.7)+.34*sin(t*3.1-d*3.8+phase)+.23*sin(t*.83+phase);
    const dy=amplitude*smooth(Math.abs(d))*wave;
    g.drawImage(frame,x+i-800,y-dy,3,h,i,0,3,h);
   }
   g.globalCompositeOperation='destination-in';g.drawImage(mask,0,0);g.globalCompositeOperation='source-over';
   out.drawImage(layer,x,y);
  };
 }
 const parts=[
  region(952,300,314,285,1229,9,.2,-161,-.32),
  region(1040,165,184,275,1193,4,.9,-92),
  region(1380,253,365,270,1425,9,1,175,.22),
  region(1410,2,468,357,1435,14,.2,243,-.42),
  region(1466,318,430,350,1490,11,1.3,210,-.32),
  region(1360,522,582,326,1427,10,2.1,241,.43),
  region(815,737,405,289,1185,6,2.5,-304,-.35),
  region(1310,740,620,300,1350,5,2,300,.25)
 ];
 const cycle=[1.6,5.9,10.8,11.19,16.3,21.5,25.1];
 function render(t){
  const breath=sin(t*1.38-.6)+.14*sin(t*2.76);
  ctx.drawImage(art,800,0,872,941,800,0,872,941);
  const dt=Math.min(...cycle.map(v=>Math.abs(t%29-v)));
  blink(1-smooth((dt-.028)/.104));
  out.drawImage(frame,800,0);
  for(const draw of parts)draw(t);
  // Raise the shoulders and head together, with the waist held in place.
  const ease=2.7*breath;
  const body=bodyCtx;
  body.clearRect(0,0,872,941);
  body.drawImage(canvas,0,-ease,872,941+ease);
  body.globalCompositeOperation='destination-in';body.drawImage(bodyMask,0,0);body.globalCompositeOperation='source-over';
  out.drawImage(body.canvas,800,0);
 }
 const bodyCtx=document.createElement('canvas').getContext('2d');
 bodyCtx.canvas.width=872;bodyCtx.canvas.height=941;
 const bodyMask=document.createElement('canvas');bodyMask.width=872;bodyMask.height=941;
 const m=bodyMask.getContext('2d');
 m.filter='blur(22px)';m.fill(new Path2D('M305 115L650 54L769 310L695 469L725 745L351 873L309 582L400 430L276 345Z'));
 render(0);
 hero.prepend(canvas);
 function locate(){
  const s=sky.style;
  Object.assign(canvas.style,{left:(parseFloat(s.left)+parseFloat(s.width)*800/1672)+'px',top:s.top,height:s.height,width:parseFloat(s.width)*872/1672+'px'});
 }
 new ResizeObserver(locate).observe(hero);locate();
 let last=0,id,visible=true;
 const start=performance.now();
 function tick(now){
  if(now-last>=32){render((now-start)/1000);last=now}
  id=requestAnimationFrame(tick);
 }
 function sync(){
  cancelAnimationFrame(id);
  if(visible&&!reduce.matches&&!document.hidden)id=requestAnimationFrame(tick);
 }
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(hero);
 document.addEventListener('visibilitychange',sync);reduce.addEventListener('change',sync);sync();
})();

