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
 // Confine the deformation to hand-traced interiors of the original strands
 // and fabrics. Both the source and destination are masked; the sky, scenery,
 // skin and the outer silhouette are never translated with these layers.
 const motionAreas=[
  // Hair: the left fringe, the loose lock, and the long back locks.
  {box:[1120,170,112,244],anchor:1218,spread:95,amplitude:3.3,phase:.1,
   path:'M1194 182 C1168 205 1149 247 1139 286 C1131 321 1143 349 1161 367 Q1176 386 1193 398 C1180 378 1174 353 1173 327 C1172 293 1182 261 1196 231 Q1211 202 1218 180 Q1206 176 1194 182 Z'},
  {box:[1198,164,92,155],anchor:1217,spread:70,amplitude:2.5,phase:1.6,
   path:'M1219 178 C1208 199 1209 222 1218 248 Q1230 278 1256 300 Q1244 277 1241 249 C1238 214 1235 193 1219 178 Z'},
  {box:[1047,397,143,109],anchor:1173,spread:110,amplitude:2.7,phase:2.2,
   path:'M1159 405 Q1129 413 1104 426 C1085 437 1072 455 1073 477 Q1078 464 1095 448 C1113 432 1140 423 1166 410 Z'},
  {box:[1367,279,111,160],anchor:1401,spread:82,amplitude:3.5,phase:1.1,
   path:'M1407 293 Q1437 304 1453 332 C1465 352 1464 373 1448 394 Q1424 420 1392 424 C1417 401 1424 373 1423 351 Q1427 323 1407 293 Z'},
  {box:[1496,310,122,143],anchor:1503,spread:108,amplitude:3.0,phase:2.7,
   path:'M1512 325 C1546 339 1581 358 1597 384 C1609 403 1611 419 1594 434 C1600 415 1590 394 1576 376 Q1558 351 1512 325 Z'},
  // Free ends of the ribbons, scarf and dress. Their borders stay anchored.
  {box:[1595,50,77,112],anchor:1597,spread:70,amplitude:3.6,phase:.7,
   path:'M1630 82 Q1651 68 1672 61 L1672 98 Q1646 110 1623 128 L1612 137 Q1618 102 1630 82 Z'},
  {box:[1510,424,162,165],anchor:1518,spread:143,amplitude:4.3,phase:1.4,
   path:'M1519 548 C1541 562 1568 572 1594 548 Q1621 522 1646 474 L1672 442 L1672 481 Q1650 500 1629 529 Q1599 567 1572 574 Q1548 579 1519 548 Z'},
  {box:[1440,582,232,193],anchor:1462,spread:205,amplitude:4.6,phase:1.9,
   path:'M1467 604 C1504 636 1546 653 1594 670 Q1636 682 1672 700 L1672 713 Q1615 693 1579 683 Q1516 662 1486 635 Z M1496 653 Q1541 682 1580 698 C1618 711 1645 727 1672 744 L1672 757 Q1598 739 1550 715 Q1513 685 1496 653 Z'},
  {box:[1164,610,118,190],anchor:1242,spread:93,amplitude:2.8,phase:2.3,
   path:'M1215 634 C1192 661 1186 687 1186 713 Q1178 757 1169 784 L1190 789 Q1212 748 1225 703 Q1235 670 1232 642 Z'},
  {box:[820,804,321,137],anchor:1125,spread:291,amplitude:3.9,phase:2.9,
   path:'M850 930 C889 908 935 901 980 890 Q1051 874 1115 828 L1102 854 Q1064 888 1008 938 L850 938 Z'},
  {box:[1320,807,352,134],anchor:1353,spread:308,amplitude:4.8,phase:3.3,
   path:'M1346 830 Q1400 867 1462 877 C1520 890 1568 914 1592 938 L1504 938 Q1453 908 1410 892 Q1373 868 1346 830 Z M1555 852 Q1608 843 1647 855 L1672 861 L1672 909 Q1620 876 1555 852 Z'}
 ];
 function maskedRegion({box,anchor,spread,amplitude,phase,path}){
  const [x,y,w,h]=box;
  function surface(){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
  const hard=surface(), edge=hard.getContext('2d');
  edge.translate(-x,-y);edge.fillStyle='#fff';edge.fill(new Path2D(path));
  const soft=surface(), feather=soft.getContext('2d');
  // Blur inwards only: intersect the soft alpha with the original contour.
  feather.filter='blur(3px)';feather.drawImage(hard,0,0);feather.filter='none';
  feather.globalCompositeOperation='destination-in';feather.drawImage(hard,0,0);
  feather.globalCompositeOperation='source-over';
  const source=surface(), src=source.getContext('2d');
  src.drawImage(art,x,y,w,h,0,0,w,h);
  src.globalCompositeOperation='destination-in';src.drawImage(hard,0,0);
  src.globalCompositeOperation='source-over';
  const layer=surface(), g=layer.getContext('2d');
  return t=>{
   g.clearRect(0,0,w,h);
   for(let i=0;i<w;i+=3){
    const width=Math.min(3,w-i);
    const d=(x+i+width/2-anchor)/spread;
    const wave=.74*sin(t*1.72+phase-d*2.7)+.26*sin(t*2.78+phase-d*3.1);
    const dy=amplitude*smooth(Math.abs(d))*wave;
    // Shift only pixels from this clipped source, never a rectangular sky crop.
    g.drawImage(source,i,0,width,h,i,dy,width,h);
   }
   g.globalCompositeOperation='destination-in';g.drawImage(soft,0,0);
   g.globalCompositeOperation='source-over';out.drawImage(layer,x,y);
  };
 }
 const parts=motionAreas.map(maskedRegion);
 const cycle=[1.6,5.9,10.8,11.19,16.3,21.5,25.1];
 function render(t){
  // Keep the original landscape absolutely fixed for every frame.
  ctx.drawImage(art,800,0,872,941,800,0,872,941);
  const dt=Math.min(...cycle.map(v=>Math.abs(t%29-v)));
  blink(1-smooth((dt-.028)/.104));
  out.drawImage(frame,800,0);
  for(const draw of parts)draw(t);
 }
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
