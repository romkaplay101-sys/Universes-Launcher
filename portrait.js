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
  
  {box:[1367,279,111,160],anchor:1401,spread:82,amplitude:3.5,phase:1.1,
   path:'M1407 293 Q1437 304 1453 332 C1465 352 1464 373 1448 394 Q1424 420 1392 424 C1417 401 1424 373 1423 351 Q1427 323 1407 293 Z'},
  {box:[1496,310,122,143],anchor:1503,spread:108,amplitude:3.0,phase:2.7,
   path:'M1512 325 C1546 339 1581 358 1597 384 C1609 403 1611 419 1594 434 C1600 415 1590 394 1576 376 Q1558 351 1512 325 Z'},
  // Free ends of the ribbons, scarf and dress. Their borders stay anchored.
  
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
  const mask=surface(), m=mask.getContext('2d',{willReadFrequently:true});
  m.translate(-x,-y);m.fillStyle='#fff';m.fill(new Path2D(path));
  const alpha=m.getImageData(0,0,w,h).data;
  const layer=surface(), g=layer.getContext('2d',{willReadFrequently:true});
  g.drawImage(art,x,y,w,h,0,0,w,h);
  const original=g.getImageData(0,0,w,h).data;
  const displaced=g.createImageData(w,h),dest=displaced.data;
  // Distance from the traced silhouette. Restrict every sample to the
  // selected material and taper deformation towards its stationary edge.
  const length=w*h,dist=new Float32Array(length);
  for(let i=0;i<length;i++)dist[i]=alpha[i*4+3]>248&&i>=w&&i<length-w&&i%w>0&&i%w<w-1?1e4:0;
  for(let j=1;j<h-1;j++)for(let i=1;i<w-1;i++){
   const k=j*w+i;dist[k]=Math.min(dist[k],dist[k-1]+1,dist[k-w]+1,dist[k-w-1]+1.414,dist[k-w+1]+1.414);
  }
  for(let j=h-2;j>0;j--)for(let i=w-2;i>0;i--){
   const k=j*w+i;dist[k]=Math.min(dist[k],dist[k+1]+1,dist[k+w]+1,dist[k+w+1]+1.414,dist[k+w-1]+1.414);
  }
  const horizontal=y<400,active=[];
  for(let k=0;k<length;k++){
   const room=dist[k];if(room<2.1)continue;
   const px=k%w,py=Math.floor(k/w);
   const d=horizontal?clamp((py-3)/(h*.86)):clamp(Math.abs((x+px-anchor)/spread));
   const range=Math.min(amplitude*3.8*smooth(d),room*.82);
   if(range<.3)continue;
   active.push({k,range,angle:phase-d*2.7,d,alpha:255*smooth((room-1)/5)});
  }
  return t=>{
   const time=t*1.72,time2=t*2.78;
   for(const a of active){
    const shift=a.range*(.75*sin(time+a.angle)+.25*sin(time2+phase-a.d*3.1));
    const j=Math.floor(shift),f=shift-j,step=horizontal?1:w;
    const i0=(a.k+j*step)*4,i1=i0+step*4,q=a.k*4;
    for(let c=0;c<3;c++)dest[q+c]=original[i0+c]*(1-f)+original[i1+c]*f;
    dest[q+3]=a.alpha;
   }
   g.putImageData(displaced,0,0);out.drawImage(layer,x,y);
  };
 }
 // Free ends have a separate transparent cutout and fixed clean plate.
 // Only the original silhouette is removed; all existing sky pixels remain stationary.
 const freeEnds=[
  {box:[1015,396,145,133],axis:'x',anchor:412,spread:87,amplitude:13,phase:.7,
   path:'M1121 409 C1095 412 1060 429 1052 447 C1045 463 1051 483 1063 487 C1053 473 1054 455 1073 442 L1083 435 C1071 451 1067 469 1070 486 C1072 501 1079 511 1089 518 C1078 503 1080 488 1088 475 L1094 465 C1097 480 1107 491 1123 493 Q1140 493 1146 473 Q1138 489 1123 485 C1104 479 1098 455 1103 437 Q1110 420 1125 411 Z'},
  {box:[1220,602,100,145],axis:'x',anchor:639,spread:87,amplitude:12,phase:2.4,
   path:'M1236 619 C1253 627 1277 641 1288 656 C1296 673 1297 703 1293 725 Q1278 713 1265 697 C1250 675 1248 650 1236 619 Z'},
  {box:[1490,20,182,244],axis:'y',anchor:1504,spread:168,amplitude:18,phase:1.9,
   path:'M1500 246 C1525 230 1545 210 1559 187 C1568 177 1570 170 1565 163 C1540 146 1552 130 1570 111 C1588 88 1599 76 1617 71 C1637 65 1657 57 1672 51 L1672 110 C1640 109 1605 132 1583 153 C1574 173 1580 188 1580 198 C1580 222 1559 231 1534 238 L1500 250 Z'}
 ];
 function floatingRegion({box,axis,anchor,spread,amplitude,phase,path}){
  const [x,y,w,h]=box;
  function surface(){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
  const original=surface(), orig=original.getContext('2d',{willReadFrequently:true});
  orig.drawImage(art,x,y,w,h,0,0,w,h);
  const pixels=orig.getImageData(0,0,w,h).data;
  const mask=surface(), m=mask.getContext('2d',{willReadFrequently:true});
  m.translate(-x,-y);m.fillStyle='#fff';m.fill(new Path2D(path));
  const alpha=m.getImageData(0,0,w,h).data;
  const plate=surface(), p=plate.getContext('2d'), clean=p.createImageData(w,h);
  const layer=surface(), l=layer.getContext('2d'), part=l.createImageData(w,h);
  const isMask=(px,py)=>px>=0&&px<w&&py>=0&&py<h&&alpha[(py*w+px)*4+3]>16;
  function sample(px,py,dx,dy){
   let n=0;
   while(isMask(px,py)&&n<Math.max(w,h)){px+=dx;py+=dy;n++}
   if(px<0||px>=w||py<0||py>=h)return null;
   // Skip the original antialiased edge before sampling the fixed scenery.
   const ax=px+dx*4,ay=py+dy*4;
   if(ax>=0&&ax<w&&ay>=0&&ay<h&&!isMask(ax,ay)){px=ax;py=ay;n+=4}
   return {i:(py*w+px)*4,d:Math.max(1,n)};
  }
  for(let py=0;py<h;py++)for(let px=0;px<w;px++){
   const i=(py*w+px)*4,a=alpha[i+3]/255;
   if(a===0)continue;
   const samples=[sample(px,py,-1,0),sample(px,py,1,0),sample(px,py,0,-1),sample(px,py,0,1)].filter(Boolean);
   const weights=samples.map(s=>1/(s.d*s.d+2)),total=weights.reduce((sum,v)=>sum+v,0)||1;
   for(let c=0;c<3;c++){
    const bg=samples.reduce((sum,s,j)=>sum+pixels[s.i+c]*weights[j],0)/total;
    clean.data[i+c]=bg;
    part.data[i+c]=clamp((pixels[i+c]-bg*(1-a))/Math.max(.05,a)/255)*255;
   }
   clean.data[i+3]=255;part.data[i+3]=alpha[i+3];
  }
  p.putImageData(clean,0,0);
  const displaced=l.createImageData(w,h),dest=displaced.data,src=part.data;
  const horizontal=axis==='x',length=horizontal?h:w,cross=horizontal?w:h;
  // Inverse-sample the cutout with premultiplied alpha, rather than drawing
  // individual stripes. This keeps the moving contours smooth at any offset.
  return t=>{
   dest.fill(0);
   for(let i=0;i<length;i++){
    const pos=(horizontal?y:x)+i+.5,d=clamp((pos-anchor)/spread);
    const wave=.77*sin(t*1.95+phase-d*1.6)+.23*sin(t*3.1+phase-d*2.9);
    const shift=amplitude*smooth(d)*wave;
    for(let j=0;j<cross;j++){
     const v=j-shift,k=Math.floor(v),f=v-k;
     const a0=k>=0&&k<cross?(horizontal?i*w+k:k*w+i)*4:-1;
     const a1=k+1>=0&&k+1<cross?(horizontal?i*w+k+1:(k+1)*w+i)*4:-1;
     const w0=a0<0?0:src[a0+3]*(1-f),w1=a1<0?0:src[a1+3]*f,sum=w0+w1;
     if(sum<.1)continue;
     const q=(horizontal?i*w+j:j*w+i)*4;
     dest[q+3]=sum;
     for(let c=0;c<3;c++)dest[q+c]=((a0<0?0:src[a0+c]*w0)+(a1<0?0:src[a1+c]*w1))/sum;
    }
   }
   l.putImageData(displaced,0,0);
   out.drawImage(plate,x,y);out.drawImage(layer,x,y);
  };
 }
 const floating=freeEnds.map(floatingRegion);
 const parts=motionAreas.map(maskedRegion);
 const cycle=[1.6,5.9,10.8,11.19,16.3,21.5,25.1];
 function render(t){
  // Keep the original landscape absolutely fixed for every frame.
  ctx.drawImage(art,800,0,872,941,800,0,872,941);
  const dt=Math.min(...cycle.map(v=>Math.abs(t%29-v)));
  blink(1-smooth((dt-.028)/.104));
  out.drawImage(frame,800,0);
  for(const draw of parts)draw(t);
  for(const draw of floating)draw(t);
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
