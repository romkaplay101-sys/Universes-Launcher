const actors=[
 {
  "name": "Shinori",
  "role": "Люмин, Фурина, Далия",
  "photo": "avatars/Lumine.jpg"
 },
 {
  "name": "Denis Ocelot",
  "role": "Невиллет",
  "photo": "avatars/Oratric_mechanic_denalis_kardenal.jpg"
 },
 {
  "name": "Зарина Кудашова",
  "role": "Анастасия",
  "photo": "avatars/Tsaritsa.jpg"
 },
 {
  "name": "Allisyao",
  "role": "Джинн",
  "photo": "avatars/Jean.jpg"
 },
 {
  "name": "Dagor",
  "role": "Кэйа",
  "photo": "avatars/Keya.jpg"
 },
 {
  "name": "FoxVol",
  "role": "Тигнари",
  "photo": "avatars/Tignari.png"
 },
 {
  "name": "SantleX",
  "role": "Иллуга",
  "photo": "avatars/Illuga.jpg"
 },
 {
  "name": "Роман Солдатов",
  "role": "Варка",
  "photo": "avatars/ZaVarka.jpg"
 },
 {
  "name": "Markichxl",
  "role": "Сяо",
  "photo": "avatars/Syao.jpg"
 },
 {
  "name": "floppa",
  "role": "Итто",
  "photo": "avatars/Itto.jpg"
 },
 {
  "name": "Полина Горлова",
  "role": "Кирара",
  "photo": "avatars/Kirara.jpg"
 },
 {
  "name": "Софья Фирсал",
  "role": "Дэхья",
  "photo": "avatars/Dehya.jpg"
 },
 {
  "name": "Yuri Winnight",
  "role": "Сёгун Райдэн (Баал)",
  "photo": "avatars/Raiden.jpg"
 },
 {
  "name": "Дрок",
  "role": "Кавех",
  "photo": "avatars/Kaveh.jpg"
 },
 {
  "name": "Xopkevich",
  "role": "Кадзуха, Аль-Хайтам, Лоэн",
  "photo": "avatars/Haitam.jpg"
 },
 {
  "name": "Eliza",
  "role": "Фишль, Сахароза",
  "photo": "avatars/Sucrose.jpg"
 },
 {
  "name": "Boonya",
  "role": "Итер, Сетос",
  "photo": "avatars/Aether.jpg"
 },
 {
  "name": "Екатерина Вдовик",
  "role": "Арлекино",
  "photo": "avatars/Arlechino.jpg"
 },
 {
  "name": "SovaSia",
  "role": "Беннет",
  "photo": "avatars/Bennet.jpg"
 },
 {
  "name": "Lilisa",
  "role": "Мона",
  "photo": "avatars/Mona.jpg"
 },
 {
  "name": "Seidji",
  "role": "Сайно, Оз (ворон Фишль)",
  "photo": "avatars/Sayno.jpg"
 },
 {
  "name": "yumeyumiii",
  "role": "Гань Юй",
  "photo": "avatars/17.jpg"
 },
 {
  "name": "Libertina",
  "role": "Эмбер",
  "photo": "avatars/Amber.jpg"
 },
 {
  "name": "Сакурами Мицука",
  "role": "Кли, Айно",
  "photo": "avatars/Aino.jpg"
 },
 {
  "name": "Кирилл Каллаш",
  "role": "Дилюк, Флинс",
  "photo": "avatars/Flins.jpg"
 },
 {
  "name": "DARNI",
  "role": "Странник",
  "photo": ""
 }
];
const list=document.querySelector('#cast');
const search=document.querySelector('#castSearch');
const normalizeName=s=>s.toLowerCase().replaceAll('ё','е').replace(/[\s-]/g,'');
for(const actor of actors){
 const row=document.createElement('li');
 const avatar=document.createElement('span');
 avatar.textContent=actor.name[0];
 avatar.setAttribute('aria-hidden','true');
 if(actor.photo){
  const photo=new Image(56,56);
  photo.alt='';
  photo.onload=()=>avatar.replaceChildren(photo);
  photo.src=actor.photo;
 }
 const label=document.createElement('div');
 const name=document.createElement('strong');
 name.textContent=actor.name;
 label.append(name,actor.role);
 row.append(avatar,label);
 row.dataset.match=normalizeName(actor.name+' '+actor.role);
 list.append(row);
}
search.oninput=()=>{
 const query=normalizeName(search.value);
 for(const row of list.children)row.hidden=!row.dataset.match.includes(query);
 document.querySelector('#noCast').hidden=!!list.querySelector('li:not([hidden])');
 list.scrollTop=0;
};
document.querySelector('#actors').onclose=()=>{search.value='';search.oninput()};
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
const navigation=document.querySelector('nav');
function highlight(button){
 navigation.style.setProperty('--pos',button.offsetLeft+'px');
 navigation.style.setProperty('--size',button.offsetWidth+'px');
 navigation.classList.add('tracking');
}
function clearHighlight(){navigation.classList.remove('tracking')}
navigation.onpointerleave=clearHighlight;
navigation.onfocusout=clearHighlight;
for (const button of navigation.querySelectorAll('button')){
 button.onpointerenter=button.onfocus=()=>highlight(button);
 const panel=document.getElementById(button.dataset.id);
 button.setAttribute('aria-haspopup','dialog');
  button.setAttribute('aria-controls',panel.id);
 button.onclick=()=>{
  panel.showModal();
  clearHighlight();
 };
 function dismiss(){
  if(!panel.open||panel.classList.contains('closing'))return;
  panel.classList.add('closing');
  // CSS keyframes work even without @starting-style / Web Animations API.
  let timer;
  function finish(){
   clearTimeout(timer);
   panel.removeEventListener('animationend',onEnd);
   panel.classList.remove('closing');
   if(panel.open)panel.close();
  }
  function onEnd(event){
   if(event.target===panel && (event.animationName==='glass-close'||event.animationName==='glass-fade-out'))finish();
  }
  panel.addEventListener('animationend',onEnd);
  timer=setTimeout(finish,420);
 }
 panel.oncancel=e=>{e.preventDefault();dismiss()};
 const closeButton=document.createElement('button');
 closeButton.textContent='×';
 closeButton.setAttribute('aria-label','Закрыть');
 closeButton.onclick=dismiss;
 panel.prepend(closeButton);
 panel.onclick=e=>{
 const r=panel.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss();
 };
}

// Два слоя облаков с разной скоростью ветра.
const hero = document.querySelector('.hero');
const sky = document.createElement('div');
sky.className = 'clouds';
sky.setAttribute('aria-hidden','true');
hero.prepend(sky);
function cloudLayer(seed, warm) {
 const canvas = document.createElement('canvas');
 canvas.width=1024;
 canvas.height=192;
 const ctx=canvas.getContext('2d');
 const pixels=ctx.createImageData(1024,192);
 const field=new Float32Array(1024*192);
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const smooth=t=>t*t*(3-2*t);
 for(let scale=128;scale>=2;scale/=2){
   const cols=1024/scale;
   const grid=Float32Array.from({length:cols*(Math.ceil(192/scale)+2)},random);
   for(let y=0;y<192;y++){
     const row=Math.floor(y/scale)*cols;
     const v=smooth(y%scale/scale);
     for(let x=0;x<1024;x++){
       const a=row+Math.floor(x/scale), b=row+(a+1)%cols;
       const u=smooth(x%scale/scale);
       field[y*1024+x]+=((grid[a]*(1-u)+grid[b]*u)*(1-v)+(grid[a+cols]*(1-u)+grid[b+cols]*u)*v-.5)*Math.pow(scale/128,.65);
     }
   }
 }
 for(let i=0;i<field.length;i++){
   const h=Math.floor(i/1024)/192;
   const density=Math.min(1,Math.max(0,field[i]*2.1+.36-6*(h-.55)**2));
   pixels.data.set([warm?255:154,warm?188:183,warm?159:255,Math.round(density*(warm?98:76))],4*i);
 }
 ctx.putImageData(pixels,0,0);
 const layer=document.createElement('div');
 layer.style.backgroundImage='url('+canvas.toDataURL()+')';
 sky.append(layer);
}
cloudLayer(35,false);
cloudLayer(914,true);
function positionClouds(){
 const mobile=matchMedia('(max-width:740px),(max-aspect-ratio:4/5)').matches;
 const w=hero.clientWidth,h=hero.clientHeight;
 const height=mobile?h*.65:Math.max(h,w*941/1672);
 const width=height*1672/941;
 Object.assign(sky.style,{width:width+'px',height:height+'px',left:(w-width)*(mobile?.88:.72)+'px',top:(mobile?55:(h-height)*.45)+'px'});
}
new ResizeObserver(positionClouds).observe(hero);
positionClouds();


const reveal=new IntersectionObserver(entries=>{
 for(const item of entries){
  if(!item.isIntersecting)continue;
  reveal.unobserve(item.target);
  if(!reducedMotion.matches)item.target.animate(
   [{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],
   {duration:500,delay:Number(item.target.dataset.delay||0),easing:'cubic-bezier(.23,1,.32,1)',fill:'backwards'}
  );
 }
});
document.querySelectorAll('#install h2, #install li, footer').forEach((el,i)=>{
 el.dataset.delay=el.tagName==='LI'?(i-1)*60:0;
 reveal.observe(el);
});
