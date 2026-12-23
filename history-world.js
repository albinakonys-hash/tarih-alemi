(() => {
'use strict';
const maps=[{"year": 400, "file": "atlas-maps/400.png", "author": "Javierfv1212", "license": "Public domain", "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/", "source": "https://commons.wikimedia.org/wiki/File:World_in_400_CE.png"}, {"year": 700, "file": "atlas-maps/700.png", "author": "Javierfv1212", "license": "Public domain", "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/", "source": "https://commons.wikimedia.org/wiki/File:World_in_700_CE.png"}, {"year": 1200, "file": "atlas-maps/1200.jpg", "author": "World History Project/OER", "license": "CC BY 4.0", "licenseUrl": "https://creativecommons.org/licenses/by/4.0/", "source": "https://commons.wikimedia.org/wiki/File:World_map_1200.jpg"}, {"year": 1500, "file": "atlas-maps/1500.png", "author": "Babelia", "license": "CC BY 4.0", "licenseUrl": "https://creativecommons.org/licenses/by/4.0/", "source": "https://commons.wikimedia.org/wiki/File:World_map_1500.png"}, {"year": 1648, "file": "atlas-maps/1648.png", "author": "Babelia", "license": "CC BY 4.0", "licenseUrl": "https://creativecommons.org/licenses/by/4.0/", "source": "https://commons.wikimedia.org/wiki/File:World_map_1648.png"}, {"year": 1750, "file": "atlas-maps/1750.png", "author": "Babelia", "license": "CC BY 4.0", "licenseUrl": "https://creativecommons.org/licenses/by/4.0/", "source": "https://commons.wikimedia.org/wiki/File:World_map_1750.png"}, {"year": 1914, "file": "atlas-maps/1914.jpg", "author": "World History Project/OER", "license": "CC BY 4.0", "licenseUrl": "https://creativecommons.org/licenses/by/4.0/", "source": "https://commons.wikimedia.org/wiki/File:World_map_1914.jpg"}, {"year": 1954, "file": "atlas-maps/1954.png", "author": "Universalis", "license": "CC BY 4.0", "licenseUrl": "https://creativecommons.org/licenses/by/4.0/", "source": "https://commons.wikimedia.org/wiki/File:World_map_1954.png"}, {"year": 1990, "file": "atlas-maps/1990.svg", "author": "Colohisto", "license": "CC0 1.0", "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/", "source": "https://commons.wikimedia.org/wiki/File:BlankMap-World_1990.svg"}, {"year": 2023, "file": "atlas-maps/2023.jpg", "author": "National Geospatial-Intelligence Agency", "license": "Public domain (US)", "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/", "source": "https://commons.wikimedia.org/wiki/File:World_map%2C_2023.jpg"}, {"year": 2026, "type": "google", "embed": "https://www.google.com/maps/embed?pb=!1m10!1m8!1m3!1d59244599.91184971!2d0!3d25!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2skz!4v1798014827335!5m2!1sen!2skz", "source": "https://www.google.com/maps/@?api=1&map_action=map&center=25%2C0&zoom=3", "author": "Google Maps", "license": "Terms of Service", "licenseUrl": "https://developers.google.com/maps/terms"}];
const $=id=>document.getElementById(id);
const read=(k,f)=>{try{return localStorage.getItem(k)??f}catch{return f}};
const save=(k,v)=>{try{localStorage.setItem(k,String(v))}catch{}};
const lang=()=>{const l=window.historyLanguage?.()||document.documentElement.lang;return ['kk','ru','en'].includes(l)?l:'kk'};
const texts={
kk:{eyebrow:'Тарихи география',title:'Әлемдік тарихи атлас',lead:'Жылды таңдап, әлем мемлекеттері мен халықтарының тарихи аумақтарын салыстырыңыз.',period:'Кезеңді таңдаңыз',note:'Карталардағы шекаралар шамамен берілген; барлық шағын мемлекеттер көрсетілмеуі мүмкін. Атаулар түпнұсқа тілінде. Бұл карталар қазіргі шекаралардың ресми дереккөзі емес.',source:'Дереккөз:',full:'Толық картаны ашу ↗',map:'Әлем картасы',year:'жыл',minus:'Кішірейту',plus:'Үлкейту',reset:'Бастапқы өлшем',failed:'Карта ашылмады. Дереккөз сілтемесін басып көріңіз.',music:'♫ Музыка',pause:'Ⅱ Музыканы тоқтату',volume:'Дыбыс деңгейі',resume:'Қосу үшін музыка батырмасын басыңыз.',audioError:'Аудио ашылмады.',telegram:'Telegram ботты ашу'},
ru:{eyebrow:'Историческая география',title:'Всемирный исторический атлас',lead:'Выберите год и сравните исторические территории государств и народов мира.',period:'Выберите период',note:'Границы приблизительны; не все малые государства показаны. Подписи на языке оригинала. Карты не являются официальным источником современных границ.',source:'Источник:',full:'Открыть карту целиком ↗',map:'Карта мира',year:'год',minus:'Уменьшить',plus:'Увеличить',reset:'Исходный размер',failed:'Карта не открылась. Попробуйте перейти к источнику.',music:'♫ Музыка',pause:'Ⅱ Остановить музыку',volume:'Громкость',resume:'Нажмите кнопку музыки, чтобы продолжить.',audioError:'Аудио не загрузилось.',telegram:'Открыть Telegram-бота'},
en:{eyebrow:'Historical geography',title:'World historical atlas',lead:'Choose a year and compare the historical territories of states and peoples around the world.',period:'Choose a period',note:'Borders are approximate; some smaller states may be omitted. Map labels retain their original language. These are not authoritative maps of current borders.',source:'Source:',full:'Open full map ↗',map:'World map',year:'year',minus:'Zoom out',plus:'Zoom in',reset:'Reset zoom',failed:'Map could not load. Try opening the source.',music:'♫ Music',pause:'Ⅱ Pause music',volume:'Volume',resume:'Press the music button to resume.',audioError:'Audio could not load.',telegram:'Open Telegram bot'}
};
const googleTexts={
 kk:{liveNote:'2026 · Google Maps: қазіргі интерактивті әлем картасы. Картаны жылжытып, үлкейтіп, кішірейтуге болады. Деректер уақыт өте жаңарады; бұл 2026 жылғы бекітілген архивтік карта емес. Интернет қажет.',open:'Google Maps-та ашу ↗',terms:'Пайдалану шарттары',frame:'Google Maps — қазіргі әлем картасы'},
 ru:{liveNote:'2026 · Google Maps: современная интерактивная карта мира. Карту можно перемещать и масштабировать. Данные обновляются со временем; это не фиксированный архивный снимок 2026 года. Требуется интернет.',open:'Открыть в Google Maps ↗',terms:'Условия использования',frame:'Google Maps — современная карта мира'},
 en:{liveNote:'2026 · Google Maps: interactive map of the world today. Pan and zoom to explore. Data changes over time; this is not a fixed archival snapshot of 2026. Internet required.',open:'Open in Google Maps ↗',terms:'Terms of Service',frame:'Google Maps — current world map'}
};
const c=()=>texts[lang()];
const atlas=$('wa-atlas');
let selected=3,zoom=1,zoomButton,volume,player,musicNote,musicError='',requested=false,musicBusy=false,telegram;
if(atlas){
 const range=$('wa-range'),image=$('wa-image'),viewport=$('wa-viewport'),years=$('wa-years');
 const mapShell=viewport.parentElement,zoomControls=atlas.querySelector('.wa-zoom');
 const googleFrame=document.createElement('iframe');
 googleFrame.id='wa-google-map';
 googleFrame.title=googleTexts[lang()].frame;
 googleFrame.setAttribute('allowfullscreen','');
 googleFrame.setAttribute('referrerpolicy','strict-origin-when-cross-origin');
 googleFrame.loading='lazy';
 googleFrame.style.cssText='display:none;width:100%;height:clamp(320px,65vh,600px);border:0;';
 mapShell.insertBefore(googleFrame, $('wa-map-status'));
 range.max=maps.length-1;
 maps.forEach((m,i)=>{const b=document.createElement('button');b.className='wa-year';b.type='button';b.textContent=m.year;b.addEventListener('click',()=>select(i));years.append(b)});
 function drawZoom(preserve=false){
   const centerX=(viewport.scrollLeft+viewport.clientWidth/2)/Math.max(1,image.offsetWidth);
   const centerY=(viewport.scrollTop+viewport.clientHeight/2)/Math.max(1,image.offsetHeight);
   image.style.width=zoom*100+'%';$('wa-reset').textContent=Math.round(zoom*100)+'%';$('wa-minus').disabled=zoom<=1;$('wa-plus').disabled=zoom>=4;
   if(preserve){viewport.scrollLeft=centerX*image.offsetWidth-viewport.clientWidth/2;viewport.scrollTop=centerY*image.offsetHeight-viewport.clientHeight/2;}
   else{viewport.scrollLeft=0;viewport.scrollTop=0;}
 }
 function select(i){
  if(!maps[i])return;selected=i;const m=maps[i];
  range.value=i;$('wa-year').textContent=m.year;
  [...years.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
  const isGoogle=m.type==='google';
  viewport.style.display=isGoogle?'none':'';
  zoomControls.style.display=isGoogle?'none':'';
  googleFrame.style.display=isGoogle?'block':'none';
  $('wa-map-status').hidden=true;
  if(isGoogle){
    if(googleFrame.getAttribute('src')!==m.embed)googleFrame.src=m.embed;
  }else{
    image.hidden=false;image.src=m.file;zoom=1;drawZoom();
  }
  $('wa-source').href=m.source;$('wa-source').textContent=isGoogle?m.author:m.author+' · Wikimedia Commons';$('wa-license').href=m.licenseUrl;$('wa-license').textContent=m.license;$('wa-full').href=isGoogle?m.source:m.file;
  render();
 }
 image.addEventListener('error',()=>{if(maps[selected].type==='google')return;image.hidden=true;$('wa-map-status').hidden=false;$('wa-map-status').textContent=c().failed});
 image.addEventListener('load',()=>{if(maps[selected].type==='google')return;image.hidden=false;$('wa-map-status').hidden=true});
 range.addEventListener('input',()=>select(Number(range.value)));
 $('wa-plus').addEventListener('click',()=>{zoom=Math.min(4,zoom+.5);drawZoom(true)});
 $('wa-minus').addEventListener('click',()=>{zoom=Math.max(1,zoom-.5);drawZoom(true)});
 $('wa-reset').addEventListener('click',()=>{zoom=1;drawZoom()});
 select(selected);
}
function render(){
 const l=c();
 document.querySelectorAll('[data-wa]').forEach(e=>{if(l[e.dataset.wa])e.textContent=l[e.dataset.wa]});
 if(atlas){
  const m=maps[selected];$('wa-image').alt=l.map+' · '+m.year;$('wa-viewport').setAttribute('aria-label',l.map);
  $('wa-range').setAttribute('aria-valuetext',String(m.year));$('wa-minus').setAttribute('aria-label',l.minus);$('wa-plus').setAttribute('aria-label',l.plus);$('wa-reset').setAttribute('aria-label',l.reset);
  if(!$('wa-map-status').hidden)$('wa-map-status').textContent=l.failed;
  if(m.type==='google'){
    const g=googleTexts[lang()];
    atlas.querySelector('[data-wa="note"]').textContent=g.liveNote;
    $('wa-full').textContent=g.open;$('wa-license').textContent=g.terms;
    $('wa-google-map').title=g.frame;
  }else{
    $('wa-license').textContent=m.license;
  }
 }
 if(zoomButton&&player){const playing=!player.paused&&!player.ended;zoomButton.textContent=playing?l.pause:l.music;zoomButton.setAttribute('aria-pressed',String(playing));volume.setAttribute('aria-label',l.volume);musicNote.textContent=musicError?l[musicError]:'';musicNote.hidden=!musicError;}
 if(telegram){telegram.setAttribute('aria-label',l.telegram);telegram.title=l.telegram;}
}
const controls=document.querySelector('.history-tools');
if(controls){
 const group=document.createElement('div');group.className='history-tool-group wa-music';
 zoomButton=document.createElement('button');zoomButton.type='button';zoomButton.id='wa-music-toggle';zoomButton.setAttribute('aria-pressed','false');
 volume=document.createElement('input');volume.type='range';volume.min='0';volume.max='1';volume.step='0.05';volume.value=String(Math.min(1,Math.max(0,Number(read('tarih-music-volume','0.35'))||0)));
 musicNote=document.createElement('span');musicNote.className='wa-music-status';musicNote.setAttribute('role','status');musicNote.hidden=true;
 group.append(zoomButton,volume,musicNote);controls.append(group);
 player=document.createElement('audio');player.src='history-background.mp3';player.preload='none';player.loop=true;player.volume=Number(volume.value);player.hidden=true;document.body.append(player);
 requested=read('tarih-music-enabled','0')==='1';
 let savedTime=Number(read('tarih-music-time','0'))||0;
 player.addEventListener('loadedmetadata',()=>{if(Number.isFinite(player.duration)&&savedTime>0&&savedTime<player.duration)player.currentTime=savedTime});
 let lastSaved=0;
 player.addEventListener('timeupdate',()=>{if(Math.abs(player.currentTime-lastSaved)>2){lastSaved=player.currentTime;save('tarih-music-time',lastSaved)}});
 volume.addEventListener('input',()=>{player.volume=Number(volume.value);save('tarih-music-volume',volume.value)});
 for(const event of ['play','pause','ended'])player.addEventListener(event,render);
 player.addEventListener('error',()=>{musicError='audioError';render()});
 async function play(){
  if(musicBusy)return;musicBusy=true;musicError='';try{await player.play();requested=true;save('tarih-music-enabled','1')}catch(e){musicError=e?.name==='NotAllowedError'?'resume':'audioError'}finally{musicBusy=false;render()}
 }
 zoomButton.addEventListener('click',()=>{if(!player.paused){requested=false;save('tarih-music-enabled','0');player.pause();musicError='';render()}else play()});
 window.addEventListener('pagehide',()=>{if(!player.paused)save('tarih-music-time',player.currentTime)});
 // Resume only when a visitor previously chose to enable music; browsers may require another click.
 if(requested)play();
}
function attachTelegram(){
 const root=document.querySelector('.history-assistant');if(!root||root.querySelector('.wa-telegram'))return false;
 telegram=document.createElement('a');telegram.className='wa-telegram';telegram.href='https://t.me/tarih_alemi_6_bot';telegram.target='_blank';telegram.rel='noopener noreferrer';
 telegram.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M21.2 3.1 2.9 10.5c-1.2.5-1.2 1.1-.2 1.4l4.7 1.5 1.8 5.6c.2.6.1.9.8.9.6 0 .8-.3 1.1-.5l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.7c.3-1.3-.5-1.9-1.7-2.1zM8.3 13.1l10.5-6.6c.5-.3.9-.1.5.3l-8.7 7.9-.3 3.1-2-4.7z"/></svg>';
 root.append(telegram);render();return true;
}
if(!attachTelegram()){const observer=new MutationObserver(()=>{if(attachTelegram())observer.disconnect()});observer.observe(document.body,{childList:true,subtree:true});window.addEventListener('pagehide',()=>observer.disconnect(),{once:true})}
document.addEventListener('history-language-change',render);render();
})();
