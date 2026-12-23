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
 status.textContent=(query?('Найдено: '+count+' из '+loadedCount):('Участников: '+loadedCount))+(sourceLabel?' · '+sourceLabel:'');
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
  displayTeam(data,'');
 }catch(error){
  let cached;
  try{cached=JSON.parse(localStorage.getItem(TEAM_CACHE_KEY)||'null');validTeam(cached)}catch{cached=null}
  displayTeam(cached||teamSnapshot,'Показан сохранённый список');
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

// The supplied artwork is separated into two independent depth planes.
// Only transform properties change on pointer movement; the interface stays still.
const hero=document.querySelector('.hero');
const scene=hero.querySelector('.hero-scene');
const backdrop=scene.querySelector('.scene-background');
const character=scene.querySelector('.scene-character');
const finePointer=matchMedia('(hover: hover) and (pointer: fine)');
let sceneReady=false,focusX=0,focusY=0,curX=0,curY=0,frameId=0,lastTime=0;
const clampUnit=n=>Math.max(-1,Math.min(1,n));
function drawParallax(time){
 frameId=0;
 const dt=lastTime?Math.min(time-lastTime,50):16.7;
 lastTime=time;
 const blend=1-Math.exp(-dt/105);
 curX+=(focusX-curX)*blend;curY+=(focusY-curY)*blend;
 if(Math.abs(focusX-curX)<.001)curX=focusX;
 if(Math.abs(focusY-curY)<.001)curY=focusY;
 backdrop.style.transform='translate3d('+(-curX*7).toFixed(2)+'px,'+(-curY*5).toFixed(2)+'px,0)';
 character.style.transform='translate3d('+(curX*20).toFixed(2)+'px,'+(curY*13).toFixed(2)+'px,0)';
 if(curX!==focusX||curY!==focusY)frameId=requestAnimationFrame(drawParallax);
 else lastTime=0;
}
function requestParallax(){if(!frameId)frameId=requestAnimationFrame(drawParallax)}
function resetParallax(){focusX=focusY=0;if(sceneReady&&finePointer.matches&&!reducedMotion.matches)requestParallax();else clearParallax()}
function clearParallax(){
 if(frameId)cancelAnimationFrame(frameId);
 frameId=0;lastTime=0;focusX=focusY=curX=curY=0;
 backdrop.style.transform='';character.style.transform='';
}
function checkLayers(){
 if(sceneReady)return;
 if(backdrop.complete&&backdrop.naturalWidth&&character.complete&&character.naturalWidth){
  sceneReady=true;scene.classList.add('is-ready');
 }
}
[backdrop,character].forEach(img=>img.addEventListener('load',checkLayers));
checkLayers();
hero.addEventListener('pointermove',event=>{
 if(!sceneReady||!finePointer.matches||reducedMotion.matches||event.pointerType==='touch')return;
 const rect=hero.getBoundingClientRect();
 focusX=clampUnit((event.clientX-rect.left)/rect.width*2-1);
 focusY=clampUnit((event.clientY-rect.top)/rect.height*2-1);
 requestParallax();
},{passive:true});
hero.addEventListener('pointerleave',resetParallax,{passive:true});
window.addEventListener('blur',resetParallax);
document.addEventListener('visibilitychange',()=>{if(document.hidden)clearParallax()});
finePointer.addEventListener('change',clearParallax);
reducedMotion.addEventListener('change',clearParallax);
if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)clearParallax()}).observe(hero);

// Gentle section entrances, independent from the artwork.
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
