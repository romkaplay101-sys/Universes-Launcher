// The official team file is read directly from the team's public GitHub repository.
const TEAM_URL='https://raw.githubusercontent.com/CreepaDev/Universal-VA/main/team.json';
const TEAM_CACHE_KEY='universes-team-v2';
const list=document.querySelector('#cast');
const search=document.querySelector('#castSearch');
const status=document.querySelector('#castStatus');
const noCast=document.querySelector('#noCast');
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
let loadedCount=0,sourceLabel='';
function safeUrl(value){
 if(typeof value!=='string'||!value.trim())return '';
 try{const u=new URL(value);return u.protocol==='https:'?u.href:''}catch{return ''}
}
function normalizeName(s){return String(s??'').toLowerCase().replaceAll('ё','е').replace(/[\s\-‐–—]/g,'')}
function validTeam(data){
 if(!data||!Array.isArray(data.voiceactors)||!data.voiceactors.length)throw new Error('Invalid team.json');
 const roster=data.voiceactors.filter(row=>row&&typeof row.name==='string'&&row.name.trim());
 if(!roster.length)throw new Error('Empty roster');
 return roster;
}
function makeLink(href,label){
 const a=document.createElement('a');a.href=href;a.textContent=label;a.target='_blank';a.rel='noopener noreferrer';return a;
}
function filterActors(){
 const query=normalizeName(search.value);let count=0;
 for(const row of list.children){row.hidden=!row.dataset.match.includes(query);if(!row.hidden)count++}
 noCast.hidden=!loadedCount||count>0;
 status.textContent=query?('Найдено: '+count+' из '+loadedCount+' · '+sourceLabel):('Участников: '+loadedCount+' · '+sourceLabel);
}
function displayTeam(data,label){
 const roster=validTeam(data),fragment=document.createDocumentFragment();
 for(const actor of roster){
  const row=document.createElement('li');row.className='glass cast-card';
  row.dataset.match=normalizeName(actor.name+' '+(actor.description||''));
  const avatar=document.createElement('span');avatar.className='cast-avatar';avatar.textContent=actor.name.trim()[0];avatar.setAttribute('aria-hidden','true');
  const src=safeUrl(actor.avatar);
  if(src){
   const img=document.createElement('img');img.alt='';img.width=56;img.height=56;img.loading='lazy';img.decoding='async';img.referrerPolicy='no-referrer';
   img.addEventListener('load',()=>{img.style.opacity='1';avatar.replaceChildren(img)},{once:true});
   img.addEventListener('error',()=>{
    img.remove();
    // Use an already hosted portrait when GitHub's image CDN is unreachable.
    let filename='';try{filename=decodeURIComponent(new URL(src).pathname.split('/').pop())}catch{}
    if(!/^[a-zA-Z0-9_.-]+\.(?:png|jpe?g|webp)$/i.test(filename))return;
    const fallback=new Image(56,56);fallback.alt='';fallback.onload=()=>{fallback.style.opacity='1';avatar.replaceChildren(fallback)};fallback.src='avatars/'+encodeURIComponent(filename);
   },{once:true});
   avatar.append(img);
   img.src=src;
  }
  const label=document.createElement('div');label.className='cast-data';
  const name=document.createElement('strong');name.className='cast-name';name.textContent=actor.name;
  const desc=document.createElement('div');desc.className='cast-description';desc.textContent=typeof actor.description==='string'?actor.description:'';
  label.append(name,desc);
  const links=document.createElement('div');links.className='cast-actions';
  const profile=safeUrl(actor.link),boosty=safeUrl(actor.boosty);
  if(profile)links.append(makeLink(profile,'Профиль ↗'));
  if(boosty)links.append(makeLink(boosty,'Boosty ↗'));
  if(links.children.length)label.append(links);
  row.append(avatar,label);fragment.append(row);
 }
 list.replaceChildren(fragment);loadedCount=roster.length;sourceLabel=label;filterActors();
}
search.addEventListener('input',filterActors);
async function loadTeam(){
 const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),10000);
 try{
  const response=await fetch(TEAM_URL,{cache:'no-store',signal:controller.signal});
  if(!response.ok)throw new Error('HTTP '+response.status);
  const data=await response.json();validTeam(data);
  try{localStorage.setItem(TEAM_CACHE_KEY,JSON.stringify(data))}catch{}
  displayTeam(data,'актуальный список с GitHub');
 }catch(error){
  let cached;
  try{cached=JSON.parse(localStorage.getItem(TEAM_CACHE_KEY)||'null');validTeam(cached)}catch{cached=null}
  displayTeam(cached||teamSnapshot,'GitHub недоступен, показана сохранённая версия');
 }finally{clearTimeout(timeout)}
}
// The embedded snapshot is the exact official team.json at deployment, not a
// separate manually maintained roster. GitHub always takes precedence.
const teamSnapshot=
{
  "voiceactors": [
    {
      "avatar": "https://raw.githubusercontent.com/CreepaDev/Universal-VA/main/HYPER%20COOL%20AVATARS%20EVER/Sava.jpg",
      "link": "https://t.me/sav4y4kas",
      "boosty": "https://boosty.to/savayaka/donate",
      "name": "Savayaka",
      "description": "Создатель проекта, главный по рекламе, менеджменту и озвучке."
    },
    {
      "avatar": "https://raw.githubusercontent.com/CreepaDev/Universal-VA/main/HYPER%20COOL%20AVATARS%20EVER/Lumine.jpg",
      "link": "",
      "boosty": "https://boosty.to/shinoriactor/donate",
      "name": "Shinori",
      "description": "Звукорежиссер, озвучка Люмин, Фурины и Далии(8:08...)"
    },
    {
      "avatar": "https://raw.githubusercontent.com/CreepaDev/Universal-VA/main/HYPER%20COOL%20AVATARS%20EVER/Oratric_mechanic_denalis_kardenal.jpg",
      "link": "",
      "boosty": "",
      "name": "Denis Ocelot",
      "description": "Главный звукарь, озвучивал Невиллета"
    },
    {
      "avatar": "https://raw.githubusercontent.com/CreepaDev/Universal-VA/main/HYPER%20COOL%20AVATARS%20EVER/HyTaoVicineko.jpg",
      "link": "https://t.me/universesdev",
      "boosty": "https://boosty.to/nextlife_creepdev",
      "name": "Vadim",
      "description": "Разработка логики лаунчера,и дизайна сайта"
    },
    {
      "avatar": "https://raw.githubusercontent.com/CreepaDev/Universal-VA/main/HYPER%20COOL%20AVATARS%20EVER/SlimeVicineko.jpg",
      "link": "https://t.me/universesdev",
      "boosty": "https://boosty.to/nextlife_creepdev",
      "name": "Дима",
      "description": "Разработка UX-дизайна лаунчера, тестировщик лаунчера"
    },
    {
      "avatar": "https://raw.githubusercontent.com/CreepaDev/Universal-VA/main/HYPER%20COOL%20AVATARS%20EVER/Tsaritsa.jpg",
      "link": "https://t.me/zarikovoice",
      "boosty": "",
      "name": "Зарина Кудашова",
      "description": "Актриса озвучки Анастасии"
    },
    {
      "avatar": "https://raw.githubusercontent.com/CreepaDev/Universal-VA/main/HYPER%20COOL%20AVATARS%20EVER/Jean.jpg",
      "link": "https://t.me/allisyao_0",
      "boosty": "",
      "name": "Allisyao",
      "description": "Актриса озвучки Джинн"
    },
    {
      "avatar": "https://raw.githubusercontent.com/CreepaDev/Universal-VA/main/HYPER%20COOL%20AVATARS%20EVER/Keya.jpg",
      "link": "https://vk.ru/vilenko",
      "boosty": "https://boosty.to/vilenko",
      "name": "Dagor",
      "description": "Актёр озвучки Кэйи"
    },
    {
      "avatar": "https://raw.githubusercontent.com/CreepaDev/Universal-VA/main/HYPER%20COOL%20AVATARS%20EVER/Tignari.png",
      "link": "https://t.me/FoxVol_Channel",
      "boosty": "",
      "name": "FoxVol",
      "description": "Актёр озвучки Тигнари"
    },
    {
      "avatar": "https://raw.githubusercontent.com/CreepaDev/Universal-VA/main/HYPER%20COOL%20AVATARS%20EVER/Illuga.jpg",
      "link": "",
      "boosty": "",
      "name": "SantleX",
      "description": "Актёр озвучки Иллуги"
    },
    {
      "avatar": "https://raw.githubusercontent.com/CreepaDev/Universal-VA/main/HYPER%20COOL%20AVATARS%20EVER/ZaVarka.jpg",
      "link": "https://t.me/AnabiozRS",
      "boosty": "",
      "name": "Роман Солдатов",
      "description": "Актёр озвучки Варки"
    },
    {
      "avatar": "https://raw.githubusercontent.com/CreepaDev/Universal-VA/main/HYPER%20COOL%20AVATARS%20EVER/Syao.jpg",
      "link": "https://t.me/markichxl",
      "boosty": "",
      "name": "Markichxl",
      "description": "Актёр озвучки Сяо"
    },
    {
      "avatar": "https://raw.githubusercontent.com/CreepaDev/Universal-VA/main/HYPER%20COOL%20AVATARS%20EVER/Itto.jpg",
      "link": "https://t.me/Iuselinuxarchbtw",
      "boosty": "",
      "name": "floppa",
      "description": "Актёр озвучки Итто"
    },
    {
      "avatar": "https://raw.githubusercontent.com/CreepaDev/Universal-VA/main/HYPER%20COOL%20AVATARS%20EVER/Kirara.jpg",
      "link": "https://t.me/SoCuteVoice",
      "boosty": "",
      "name": "Полина Горлова",
      "description": "Актриса озвучки Кирары"
    },
    {
      "avatar": "https://raw.githubusercontent.com/CreepaDev/Universal-VA/main/HYPER%20COOL%20AVATARS%20EVER/Dehya.jpg",
      "link": "https://t.me/Phyrsal",
      "boosty": "",
      "name": "Софья Фирсал",
      "description": "Актриса озвучки Дэхьи"
    },
    {
      "avatar": "https://raw.githubusercontent.com/CreepaDev/Universal-VA/main/HYPER%20COOL%20AVATARS%20EVER/Raiden.jpg",
      "link": "https://t.me/YuriWinnight",
      "boosty": "https://boosty.to/yuriwinnight",
      "name": "Yuri Winnight",
      "description": "Актриса озвучки Сёгун Райдэн (Баал)"
    },
    {
      "avatar": "https://raw.githubusercontent.com/CreepaDev/Universal-VA/main/HYPER%20COOL%20AVATARS%20EVER/Kaveh.jpg",
      "link": "https://t.me/derdrok",
      "boosty": "https://boosty.to/derdrok2",
      "name": "Дрок",
      "description": "Актёр озвучки Кавеха"
    },
    {
      "avatar": "https://raw.githubusercontent.com/CreepaDev/Universal-VA/main/HYPER%20COOL%20AVATARS%20EVER/Haitam.jpg",
      "link": "https://t.me/Xopkevich",
      "boosty": "https://boosty.to/xopkevich",
      "name": "Xopkevich",
      "description": "Актёр озвучки Кадзухи, Аль Хайтама и Лоэна"
    },
    {
      "avatar": "https://raw.githubusercontent.com/CreepaDev/Universal-VA/main/HYPER%20COOL%20AVATARS%20EVER/Sucrose.jpg",
      "link": "https://t.me/ginessj5",
      "boosty": "https://boosty.to/elizabeth228",
      "name": "Eliza",
      "description": "Актриса озвучки Фишль и Сахарозы"
    },
    {
      "avatar": "https://raw.githubusercontent.com/CreepaDev/Universal-VA/main/HYPER%20COOL%20AVATARS%20EVER/Aether.jpg",
      "link": "https://t.me/boonyanya",
      "boosty": "https://boosty.to/boonyava",
      "name": "Boonya",
      "description": "Актёр озвучки Итера и Сетоса"
    },
    {
      "avatar": "https://raw.githubusercontent.com/CreepaDev/Universal-VA/main/HYPER%20COOL%20AVATARS%20EVER/Arlechino.jpg",
      "link": "https://t.me/logistosuss",
      "boosty": "https://boosty.to/logistosus",
      "name": "Екатерина Вдовик",
      "description": "Актриса озвучки Арлекино"
    },
    {
      "avatar": "https://raw.githubusercontent.com/CreepaDev/Universal-VA/main/HYPER%20COOL%20AVATARS%20EVER/Bennet.jpg",
      "link": "https://t.me/SovaSiadub",
      "boosty": "https://boosty.to/sovasia",
      "name": "SovaSia",
      "description": "Актриса озвучки Беннета"
    },
    {
      "avatar": "https://raw.githubusercontent.com/CreepaDev/Universal-VA/main/HYPER%20COOL%20AVATARS%20EVER/Mona.jpg",
      "link": "https://t.me/lilisa_gu",
      "boosty": "https://boosty.to/lilisa",
      "name": "Lilisa",
      "description": "Актриса озвучки Моны"
    },
    {
      "avatar": "https://raw.githubusercontent.com/CreepaDev/Universal-VA/main/HYPER%20COOL%20AVATARS%20EVER/Sayno.jpg",
      "link": "https://t.me/SeidjiYno",
      "boosty": "https://boosty.to/shinoriactor/donate",
      "name": "Seidji",
      "description": "Актёр озвучки Сайно и ворона Фишль, Оза"
    },
    {
      "avatar": "https://raw.githubusercontent.com/CreepaDev/Universal-VA/main/HYPER%20COOL%20AVATARS%20EVER/17.jpg",
      "link": "https://t.me/enchaart",
      "boosty": "https://boosty.to/yumeyumiii",
      "name": "yumeyumiii",
      "description": "Актриса озвучки Гань Юй"
    },
    {
      "avatar": "https://raw.githubusercontent.com/CreepaDev/Universal-VA/main/HYPER%20COOL%20AVATARS%20EVER/Amber.jpg",
      "link": "https://t.me/libertina98",
      "boosty": "https://boosty.to/libertina98/donate",
      "name": "Libertina",
      "description": "Актриса озвучки Эмбер"
    },
    {
      "avatar": "https://raw.githubusercontent.com/CreepaDev/Universal-VA/main/HYPER%20COOL%20AVATARS%20EVER/Aino.jpg",
      "link": "https://t.me/SakuramiMitsuka",
      "boosty": "https://boosty.to/savayaka/donate",
      "name": "Сакурами Мицука",
      "description": "Актриса озвучки Кли и Айно"
    },
    {
      "avatar": "https://raw.githubusercontent.com/CreepaDev/Universal-VA/main/HYPER%20COOL%20AVATARS%20EVER/Flins.jpg",
      "link": "https://t.me/kira_kiriru",
      "boosty": "https://boosty.to/kallash/donate",
      "name": "Кирилл Каллаш",
      "description": "Актёр озвучки Дилюка и Флинса"
    },
    {
      "avatar": "https://raw.githubusercontent.com/CreepaDev/Universal-VA/main/HYPER%20COOL%20AVATARS%20EVER/26.jpg",
      "link": "https://t.me/DarnichDUB",
      "boosty": "https://boosty.to/darniqt",
      "name": "DARNI",
      "description": "Актёр озвучки Странника"
    },
    {
      "avatar": "https://raw.githubusercontent.com/CreepaDev/Universal-VA/main/HYPER%20COOL%20AVATARS%20EVER/Simba.jpg",
      "link": "https://t.me/Iuselinuxarchbtw",
      "boosty": "https://boosty.to/nextlife_creepdev",
      "name": "Симба",
      "description": "Моральная поддержка на протяжении всей разработки лаунчера."
    },
    {
      "avatar": "https://raw.githubusercontent.com/CreepaDev/Universal-VA/main/HYPER%20COOL%20AVATARS%20EVER/Seryi.jpg",
      "link": "https://t.me/Miles_Tristitilae",
      "boosty": "",
      "name": "Серый",
      "description": "Поддержка проекта"
    }
  ]
};
loadTeam();

// The header follows the current section without opening modal windows.
const nav=document.querySelector('nav');
const navLinks=[...nav.querySelectorAll('a[href^="#"]')];
const sectionLinks=navLinks.map(link=>({link,section:document.querySelector(link.hash)})).filter(item=>item.section);
const header=document.querySelector('.site-header');
let queued=false;
function syncNavigation(){
 queued=false;const line=header.getBoundingClientRect().bottom+45;let active=null;
 for(const item of sectionLinks){if(item.section.getBoundingClientRect().top<=line)active=item.link}
 if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-4)active=sectionLinks.at(-1)?.link;
 for(const link of navLinks){if(link===active)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current')}
}
function queueNavigation(){if(!queued){queued=true;requestAnimationFrame(syncNavigation)}}
window.addEventListener('scroll',queueNavigation,{passive:true});
window.addEventListener('resize',queueNavigation,{passive:true});
syncNavigation();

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


// Gentle section entrances, preserving the existing independent sky animation.
if('IntersectionObserver' in window && !reducedMotion.matches){
 const reveal=new IntersectionObserver(entries=>{
  for(const item of entries){
   if(!item.isIntersecting)continue;
   reveal.unobserve(item.target);
   if(!reducedMotion.matches)item.target.animate(
    [{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],
    {duration:420,easing:'cubic-bezier(.23,1,.32,1)',fill:'backwards'}
   );
  }
 },{threshold:.12});
 document.querySelectorAll('.about-grid,.steps,.section-heading,.support-grid,.social-grid').forEach(el=>reveal.observe(el));
}
