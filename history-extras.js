(() => {
'use strict';
const C={
kk:{today:'Бүгін тарихта',todayLead:'Осы күнге сәйкес тарихи оқиғалар мен дереккөздер.',source:'Дереккөз ↗',loading:'Бүгінгі деректер ізделуде…',empty:'Осы күнге арналған қысқаша дерек табылмады. Күннің энциклопедиялық бетін ашыңыз.',wiki:'Күннің Wikipedia бетін ашу',fallback:'Қазақша дерек жеткіліксіз болғандықтан, төменде басқа тілдегі дереккөздер берілген.',refresh:'Жаңарту'},
ru:{today:'Сегодня в истории',todayLead:'Исторические события этой даты и их источники.',source:'Источник ↗',loading:'Ищем события этого дня…',empty:'Краткие сведения не найдены. Откройте энциклопедическую страницу даты.',wiki:'Открыть дату в Wikipedia',fallback:'Сведений на русском недостаточно. Ниже представлены источники на другом языке.',refresh:'Обновить'},
en:{today:'Today in history',todayLead:'Historical events on this date and their sources.',source:'Source ↗',loading:'Finding events for this date…',empty:'No short entries found. Open the encyclopedia page for this date.',wiki:'Open this date in Wikipedia',fallback:'Sources in another language are shown below.',refresh:'Refresh'}
};
const facts={
"12-24":[[1951, ["Ливияның тәуелсіздігі", "Независимость Ливии", "Libyan independence"], ["Ливия тәуелсіз мемлекет болып жарияланды.", "Ливия была провозглашена независимым государством.", "Libya was proclaimed an independent state."], "https://digitallibrary.un.org/record/704492/files/A_1949_Add-1-EN.pdf#page=35"], [1968, ["Apollo 8 Ай орбитасына шықты", "Apollo 8 вышел на орбиту Луны", "Apollo 8 entered lunar orbit"], ["Ғарышкерлер мінген Apollo 8 кемесі алғаш рет Айды айнала ұшты.", "Apollo 8 стал первым пилотируемым кораблём на орбите Луны.", "Apollo 8 became the first crewed spacecraft in lunar orbit."], "https://www.nasa.gov/missions/apollo/apollo-8-christmas-at-the-moon/"]],
"12-25":[[2021, ["James Webb телескопы ұшырылды", "Запуск телескопа James Webb", "James Webb Space Telescope launched"], ["Ғарыш телескопы галактикалар мен жұлдыздарды зерттеу үшін ұшырылды.", "Космический телескоп отправился изучать галактики и звёзды.", "The space telescope launched to study galaxies and stars."], "https://science.nasa.gov/mission/webb/launch/"]],
"12-26":[[1898, ["Радийдің ашылуы жарияланды", "Объявлено об открытии радия", "Discovery of radium announced"], ["Мария және Пьер Кюри жаңа химиялық элементтің ашылғанын жариялады.", "Мария и Пьер Кюри объявили об открытии нового химического элемента.", "Marie and Pierre Curie announced the discovery of a new chemical element."], "https://edu.rsc.org/resources/on-this-day-dec-26--radium-was-discovered/11226.article"], [1991, ["КСРО-ның ресми тарауы", "Официальный распад СССР", "Formal dissolution of the USSR"], ["Жоғарғы Кеңес Кеңес Одағының тарауын ресми түрде бекітті.", "Верховный Совет официально оформил прекращение существования СССР.", "The Supreme Soviet formally dissolved the Soviet Union."], "https://www.elibrary.imf.org/downloadpdf/display/book/9781616350840/ch002.pdf#page=17"]],

'12-23':[[1947,['Алғашқы транзистордың көрсетілімі','Демонстрация первого транзистора','Demonstration of the first transistor'],['Джон Бардин мен Уолтер Браттейн Bell зертханасында жаңа электрондық құрылғыны көрсетті.','Джон Бардин и Уолтер Браттейн представили новое электронное устройство в Bell Labs.','John Bardeen and Walter Brattain presented their new electronic device at Bell Labs.'],'https://www.computerhistory.org/tdih/december/23/'],[1913,['АҚШ Федералдық резерв жүйесінің құрылуы','Создание Федеральной резервной системы США','Creation of the US Federal Reserve System'],['Президент Вудро Вильсон АҚШ орталық банк жүйесінің негізін қалаған заңға қол қойды.','Президент Вудро Вильсон подписал закон, положивший начало центральной банковской системе США.','President Woodrow Wilson signed the law that established the US central banking system.'],'https://www.federalreservehistory.org/essays/federal-reserve-act-signed']],
'12-16':[[1991,['Қазақстанның тәуелсіздігі','Независимость Казахстана','Kazakhstan’s independence'],['Мемлекеттік тәуелсіздік туралы конституциялық заң қабылданды.','Принят конституционный закон о государственной независимости.','The constitutional law on state independence was adopted.'],'https://adilet.zan.kz/kaz/docs/Z910004400_']]
};
const main=document.querySelector('main'),header=document.querySelector('.history-tools'),nav=document.querySelector('#links');
if(!main||!header||!nav)return;
const page=document.body.dataset.historyPage||'home';
const routes=[['today','hx-nav-day','history-today.html'],['game','hx-nav-game','history-game.html'],['achievements','hx-nav-achievements','history-achievements.html'],['museum','hx-nav-museum','history-museum.html'],['time','hx-nav-time','history-time.html'],['compare','hx-nav-compare','history-compare.html']];
const names={kk:{museum:'Музей',time:'Уақыт машинасы',compare:'Бұрын және қазір',achievements:'Жетістіктер',home:'Басты бет',today:'Бүгін тарихта',game:'Тарихи ойын',site:'ТАРИХ ӘЛЕМІ',sub:'ИНТЕРАКТИВТІ ЭНЦИКЛОПЕДИЯ',language:'Тіл'},ru:{museum:'Музей',time:'Машина времени',compare:'Тогда и сейчас',achievements:'Достижения',home:'Главная',today:'Сегодня в истории',game:'Историческая игра',site:'МИР ИСТОРИИ',sub:'ИНТЕРАКТИВНАЯ ЭНЦИКЛОПЕДИЯ',language:'Язык'},en:{museum:'Museum',time:'Time machine',compare:'Then and now',achievements:'Achievements',home:'Home',today:'Today in history',game:'History match',site:'WORLD OF HISTORY',sub:'INTERACTIVE ENCYCLOPEDIA',language:'Language'}};
const standalone=routes.some(r=>r[0]===page);
if(standalone){
 let initial='kk';try{const saved=localStorage.getItem('tarih-language');if(C[saved])initial=saved}catch{}
 window.historyLanguage=()=>initial;document.documentElement.lang=initial;
 const syncLanguage=()=>{let saved;try{saved=localStorage.getItem('tarih-language')}catch{}if(C[saved]&&saved!==initial){initial=saved;document.documentElement.lang=initial;document.dispatchEvent(new Event('history-language-change'))}};
 window.addEventListener('pageshow',e=>{if(e.persisted)syncLanguage()});
 window.addEventListener('storage',e=>{if(e.key==='tarih-language')syncLanguage()});
 header.addEventListener('click',e=>{const b=e.target.closest('[data-lang]');if(!b||!C[b.dataset.lang])return;initial=b.dataset.lang;document.documentElement.lang=initial;try{localStorage.setItem('tarih-language',initial)}catch{}document.dispatchEvent(new Event('history-language-change'))});
}
const lang=()=>{const l=window.historyLanguage?.()||document.documentElement.lang;return C[l]?l:'kk'};
const ix=l=>({kk:0,ru:1,en:2}[l]);
const $=id=>document.getElementById(id);
if(standalone){
 const controls=header;
 const read=(k,f)=>{try{return localStorage.getItem(k)||f}catch{return f}};
 const save=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
  const modes=['off','snow','leaves','sparkles','stars'];
  let mode=read('tarih-effect','off');
  if(!modes.includes(mode))mode='off';
  const layer=document.createElement('div');
  layer.className='history-particles';
  layer.setAttribute('aria-hidden','true');
  document.body.append(layer);
  const labels={
    kk:{language:'Тіл',effects:'Эффектілер',off:'◌ Өшіру',snow:'❄ Қар',leaves:'🍂 Жапырақ',sparkles:'✦ Ұшқын',stars:'★ Жұлдыз'},
    ru:{language:'Язык',effects:'Эффекты',off:'◌ Выкл.',snow:'❄ Снег',leaves:'🍂 Листья',sparkles:'✦ Искры',stars:'★ Звёзды'},
    en:{language:'Language',effects:'Effects',off:'◌ Off',snow:'❄ Snow',leaves:'🍂 Leaves',sparkles:'✦ Sparks',stars:'★ Stars'}
  };
  function updateControls(){
    const language=lang(),l=labels[language];
    controls.setAttribute('aria-label',l.language+' / '+l.effects);
    controls.querySelectorAll('[data-label]').forEach(e=>e.textContent=l[e.dataset.label]);
    controls.querySelectorAll('[data-lang]').forEach(e=>e.setAttribute('aria-pressed',e.dataset.lang===language));
    controls.querySelectorAll('[data-effect]').forEach(e=>{e.textContent=l[e.dataset.effect];e.setAttribute('aria-pressed',e.dataset.effect===mode)});
  }
  function animate(){
    layer.replaceChildren();layer.dataset.mode=mode;
    if(mode==='off'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const configs={
      snow:{symbols:['❄','❅','❆','•'],colors:['#fff','#c5e5fb','#f4fbff']},
      leaves:{symbols:['🍂','🍁','🍃'],colors:['#be7036','#caa352']},
      sparkles:{symbols:['✧','✦','·'],colors:['#eec16a','#b98a39','#ffebac']},
      stars:{symbols:['★','✦','✧'],colors:['#ffe2a0','#d6a953','#fff7de']}
    };
    const c=configs[mode],count=innerWidth<600?24:46;
    for(let i=0;i<count;i++){
      const el=document.createElement('span');el.className='history-particle';
      el.textContent=c.symbols[i%c.symbols.length];
      const duration=mode==='stars'?2+Math.random()*4:6+Math.random()*9;
      el.style.cssText='--x:'+Math.random()*100+'%;--y:'+Math.random()*100+'%;--size:'+(9+Math.random()*18)+'px;--tone:'+c.colors[i%c.colors.length]+';--duration:'+duration+'s;--delay:'+(-Math.random()*duration)+'s;--drift:'+(-80+Math.random()*160)+'px';
      layer.append(el);
    }
  }

 controls.addEventListener('click',e=>{const b=e.target.closest('[data-effect]');if(!b||!modes.includes(b.dataset.effect))return;mode=b.dataset.effect;save('tarih-effect',mode);updateControls();animate()});
 document.addEventListener('history-language-change',updateControls);
 function syncEffect(){const next=read('tarih-effect','off');mode=modes.includes(next)?next:'off';updateControls();animate()}
 window.addEventListener('pageshow',e=>{if(e.persisted)syncEffect()});
 window.addEventListener('storage',e=>{if(e.key==='tarih-effect')syncEffect()});
 updateControls();animate();
}

// Add the two feature links alongside the existing main navigation.
for(const [key,id,target] of routes){
 const a=document.createElement('a');a.id=id;a.className='hx-feature-link';a.href=target;
 a.onclick=()=>nav.classList.remove('open');if(key===page)a.setAttribute('aria-current','page');
 const feedback=nav.querySelector('[href="feedback/index.html"]');
 nav.insertBefore(a,feedback||null);
}
const navCopy={kk:['Оқиғалар','Тұлғалар','Хронология','Карта','Галерея','Викторина','Бейнеролик','Авторлар','Кері байланыс'],ru:['События','Личности','Хронология','Карта','Галерея','Викторина','Видеоролик','Авторы','Обратная связь'],en:['Events','Figures','Timeline','Map','Gallery','Quiz','Video','Authors','Feedback']};
function navLabels(){const l=lang(),n=names[l];for(const [key,id] of routes)$(id).textContent=n[key];
 if(standalone){
 for(const [id,key] of [['hx-home','home'],['hx-brand','site'],['hx-sub','sub']])if($(id))$(id).textContent=n[key];
 if($('hx-back'))$('hx-back').textContent=page==='achievements'?({kk:'Артқа қайту',ru:'Вернуться назад',en:'Go back'})[l]:n.home;
 nav.querySelectorAll('[data-nav-index]').forEach(a=>a.textContent=navCopy[l][Number(a.dataset.navIndex)]);
 header.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===l)));
 document.title=n[page]+' — '+n.site;
 const menu=$('menu');if(menu)menu.setAttribute('aria-label',({kk:'Мәзір',ru:'Меню',en:'Menu'})[l]);
 }}
if(standalone){
 const menu=$('menu');
 if(menu){menu.onclick=()=>menu.setAttribute('aria-expanded',String(nav.classList.toggle('open')));
 nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));}
}
document.addEventListener('history-language-change',navLabels);navLabels();
if(!standalone){
 const old=routes.find(r=>location.hash==='#history-'+r[0]);
 if(old)location.replace(old[2]);
 return;
}
const today=document.createElement('section');today.id='history-today';today.className='section hx-feature-section';
today.innerHTML='<div class="hx-heading"><h1 id="hx-today-title"></h1><div class="hx-controls"><time class="hx-date" id="hx-date"></time><button type="button" class="hx-control" id="hx-refresh"></button></div></div><p class="lead" id="hx-today-lead"></p><div class="rule"></div><div id="hx-events" class="hx-grid"></div><p id="hx-day-status" class="hx-status" role="status"></p><a class="hx-source" id="hx-day-link" target="_blank" rel="noopener noreferrer"></a>';
if(page==='today')main.append(today);
let requestId=0,lastDay='',lastLang='',searchController=null;
const months={kk:['қаңтар','ақпан','наурыз','сәуір','мамыр','маусым','шілде','тамыз','қыркүйек','қазан','қараша','желтоқсан'],ru:['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'],en:['January','February','March','April','May','June','July','August','September','October','November','December']};
const dayTitle=(d,l)=>l==='en'?months.en[d.getMonth()]+' '+d.getDate():d.getDate()+' '+months[l][d.getMonth()];
const dateKey=d=>String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const wikiURL=(l,title)=>'https://'+l+'.wikipedia.org/wiki/'+encodeURIComponent(title.replace(/ /g,'_'));
const positive=/space telescope|space station|spaceflight|astronom|planetarium|observator|independence|invention|university|research institute|literature|астроном|обсерватор|независимост|литератур|университет|ғарыш|тәуелсіздік|астроном|әдебиет|университет|museum|universit|library|telescope|scient|discover|invent|transistor|spacecraft|satellite|exhibition|publication|composer|orchestra|book|theatre|theater|academy|constitution|музей|университет|библиотек|телескоп|наук|открыти|изобрет|транзистор|спутник|космическ|выставк|публикац|оркестр|книг|театр|академ|конституц|мұражай|кітапхана|ғылым|өнертабыс|ғарыш|жер серігі|көрме|басылым|кітап|тәуелсіз/i;
const negative=/kill|dead|death|died|injur|shoot|attack|war\b|battle|bomb|terror|massacre|suicide|murder|assassin|execution|weapon|gun|nuclear|drug|alcohol|tobacco|gambl|crash|disaster|rape|sex|войн|убий|убит|погиб|ранен|атак|расстрел|взрыв|бои?\b|террор|суицид|самоуб|казн|оруж|ядер|наркот|алкогол|табак|авари|катастроф|смерт|секс|соғыс|шайқас|шабуыл|қаза|қайтыс|өлтір|жарақат|қару|жарыл|апат|есірткі|жыныс/i;
function addCard(year,title,description,url,sourceLabel){const el=document.createElement('article');el.className='hx-card';const y=document.createElement('div');y.className='hx-year';y.textContent=year;const h=document.createElement('h3');h.textContent=title;el.append(y,h);if(description){const p=document.createElement('p');p.textContent=description;el.append(p)}const a=document.createElement('a');a.className='hx-source';a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=sourceLabel;el.append(a);$('hx-events').append(el)}
async function fetchJSON(url,outer,ms=4000){
 const ctrl=new AbortController(),abort=()=>ctrl.abort();
 if(outer.aborted)throw Error('aborted');
 outer.addEventListener('abort',abort,{once:true});const timer=setTimeout(abort,ms);
 try{const res=await fetch(url,{signal:ctrl.signal,credentials:'omit'});if(!res.ok)throw Error('feed');return await res.json()}
 finally{clearTimeout(timer);outer.removeEventListener('abort',abort)}
}
const safeTitle=t=>typeof t==='string'&&t.length>2&&t.length<=140&&positive.test(t)&&!negative.test(t);
async function feed(l,d,signal){
 const [m,day]=dateKey(d).split('-');
 const j=await fetchJSON('https://'+l+'.wikipedia.org/api/rest_v1/feed/onthisday/events/'+m+'/'+day,signal);
 return (j.events||[]).filter(e=>Number.isInteger(e.year)&&positive.test(e.text)&&!negative.test(e.text)).map(e=>{
 const p=(e.pages||[]).find(p=>safeTitle(p.normalizedtitle)||((positive.test(p.normalizedtitle+' '+(p.description||'')))&&!negative.test(p.normalizedtitle+' '+(p.description||''))));
 return p&&p.normalizedtitle?{year:e.year,title:p.normalizedtitle,url:wikiURL(l,p.normalizedtitle)}:null}).filter(Boolean);
}
async function actionFeed(d,signal){
 const title=dayTitle(d,'en');
 const query=new URLSearchParams({action:'parse',page:title,prop:'text',section:'1',format:'json',formatversion:'2',origin:'*'});
 const j=await fetchJSON('https://en.wikipedia.org/w/api.php?'+query,signal,5000);
 const html=j.parse?.text;if(typeof html!=='string')return [];
 const doc=new DOMParser().parseFromString(html,'text/html');
 const heading=doc.querySelector('h2');
 if(heading&&!/events/i.test(heading.textContent))return [];
 const result=[];
 for(const li of doc.querySelectorAll('li')){
  const str=li.textContent.trim(),match=str.match(/^([0-9]{1,4})\s*[–—-]/);
  if(!match||!positive.test(str)||negative.test(str))continue;
  const link=[...li.querySelectorAll('a[title]')].find(a=>safeTitle(a.title));
  if(!link)continue;
  result.push({year:Number(match[1]),title:link.title,url:wikiURL('en',link.title)});
 }
 return result;
}
const readCached=(key,l)=>{try{const v=JSON.parse(localStorage.getItem('tarih-day-v2:'+key+':'+l)||'null');return v&&Array.isArray(v.entries)?v:null}catch{return null}};
const cache=(key,l,v)=>{try{localStorage.setItem('tarih-day-v2:'+key+':'+l,JSON.stringify(v))}catch{}};
async function updateDate(force=false){
 const d=new Date(),key=dateKey(d),l=lang(),c=C[l];
 if(!force&&key===lastDay&&l===lastLang)return;
 lastDay=key;lastLang=l;const id=++requestId;searchController?.abort();searchController=new AbortController();const controller=searchController;
 $('hx-date').textContent=dayTitle(d,l);$('hx-date').dateTime=d.getFullYear()+'-'+key;$('hx-day-link').href=wikiURL(l,dayTitle(d,l));$('hx-events').replaceChildren();
 const local=facts[key]||[];local.forEach(row=>addCard(row[0],row[1][ix(l)],row[2][ix(l)],row[3],c.source));
 $('hx-day-status').textContent=local.length?'':c.loading;
 const langs=l==='kk'?['kk','ru','en']:l==='ru'?['ru','en']:['en'];
 try{
  let entries=[],used=l;
  const results=await Promise.all(langs.map(async candidate=>{try{return await feed(candidate,d,controller.signal)}catch{return []}}));
  const idx=results.findIndex(e=>e.length);
  if(idx>=0){entries=results[idx];used=langs[idx]}else{
    try{entries=await actionFeed(d,controller.signal);used='en'}catch{}
  }
  if(id!==requestId||controller.signal.aborted)return;
  if(entries.length)cache(key,l,{entries,used});
  else {const saved=readCached(key,l);if(saved){entries=saved.entries;used=saved.used}}
  const seen=new Set(local.map(r=>r[0]));let remoteCount=0;
  for(const e of entries){if(seen.has(e.year))continue;seen.add(e.year);addCard(e.year,e.title,'',e.url,c.source);remoteCount++;if($('hx-events').children.length>=4)break}
  $('hx-day-status').textContent=remoteCount&&used!==l?c.fallback:$('hx-events').children.length?'':c.empty;
 }catch{if(id===requestId)$('hx-day-status').textContent=local.length?'':c.empty}
}
// A bilingual/trilingual, offline matching game with original educational prompts.
const gameCopy={
 kk:{title:'Тарихи ойын',lead:'Оқиғаны тиісті жылымен сәйкестендір. Бір оқиға мен бір жылды таңда.',events:'Тарихи оқиғалар',years:'Жылдар',progress:'Табылған жұптар',mistakes:'Қателер',restart:'↻ Жаңа ойын',correct:'Дұрыс! Келесі жұпты тап.',wrong:'Бұл жұп сәйкес келмейді. Қайта таңда.',start:'Оқиғаны немесе жылды таңда.',chooseYear:'Енді сәйкес жылды таңда.',chooseEvent:'Енді сәйкес оқиғаны таңда.',complete:'Барлық жұпты таптың!',matched:'Сәйкес жұп'},
 ru:{title:'Историческая игра',lead:'Сопоставьте события и годы. Выберите одно событие и один год.',events:'Исторические события',years:'Годы',progress:'Найдено пар',mistakes:'Ошибки',restart:'↻ Новая игра',correct:'Верно! Найдите следующую пару.',wrong:'Эта пара не совпадает. Попробуйте ещё раз.',start:'Выберите событие или год.',chooseYear:'Теперь выберите подходящий год.',chooseEvent:'Теперь выберите подходящее событие.',complete:'Все пары найдены!',matched:'Найденная пара'},
 en:{title:'History match',lead:'Match each historical event to its year. Select one event and one year.',events:'Historical events',years:'Years',progress:'Pairs found',mistakes:'Mistakes',restart:'↻ New game',correct:'Correct! Find the next pair.',wrong:'That pair does not match. Try again.',start:'Choose an event or a year.',chooseYear:'Now choose its year.',chooseEvent:'Now choose its event.',complete:'You found every pair!',matched:'Matched pair'}
};
const gameFacts=[
 [552,'Түрік қағанатының құрылуы','Образование Тюркского каганата','Foundation of the Turkic Khaganate'],
 [603,'Батыс Түрік қағанатының қалыптасуы','Образование Западнотюркского каганата','Formation of the Western Turkic Khaganate'],
 [751,'Атлах шайқасы','Таласская битва','Battle of Talas'],
 [1789,'Француз революциясының басталуы','Начало Французской революции','Start of the French Revolution'],
 [1837,'Кенесары Қасымұлы көтерілісінің басталуы','Начало восстания Кенесары Касымова','Start of Kenesary Kasymov’s uprising'],
 [1916,'Қазақстандағы ұлт-азаттық көтеріліс','Национально-освободительное восстание в Казахстане','National liberation uprising in Kazakhstan'],
 [1917,'Алаш автономиясының жариялануы','Провозглашение автономии Алаш','Proclamation of Alash autonomy'],
 [1945,'БҰҰ-ның құрылуы','Создание ООН','Founding of the United Nations'],
 [1957,'Алғашқы жасанды жер серігінің ұшырылуы','Запуск первого искусственного спутника Земли','Launch of the first artificial Earth satellite'],
 [1961,'Юрий Гагариннің ғарышқа ұшуы','Полёт Юрия Гагарина в космос','Yuri Gagarin’s spaceflight'],
 [1969,'Адамның Айға алғаш қонуы','Первая высадка человека на Луну','First human landing on the Moon'],
 [1991,'Қазақстанның тәуелсіздік алуы','Провозглашение независимости Казахстана','Declaration of Kazakhstan’s independence'],
 [1992,'Қазақстанның БҰҰ-ға мүше болуы','Вступление Казахстана в ООН','Kazakhstan joins the United Nations'],
 [1993,'Теңгенің айналымға енгізілуі','Введение тенге','Introduction of the tenge'],
 [1995,'Қазақстанның қазіргі Конституциясының қабылдануы','Принятие действующей Конституции Казахстана','Adoption of Kazakhstan’s current Constitution'],
 [2017,'Астанада EXPO көрмесінің өтуі','Проведение EXPO в Астане','EXPO exhibition in Astana']
];
const game=document.createElement('section');game.id='history-game';game.className='section hx-feature-section';
game.innerHTML='<h1 id="hx-game-title"></h1><p class="lead" id="hx-game-lead"></p><div class="rule"></div><div class="hx-game-panel"><div class="hx-game-top"><div><strong id="hx-game-score"></strong><span id="hx-game-errors"></span></div><button type="button" class="hx-control" id="hx-game-restart"></button></div><progress id="hx-game-progress" max="5" value="0"></progress><div class="hx-game-board"><div><h3 id="hx-game-events-label"></h3><div id="hx-game-events" class="hx-game-list"></div></div><div><h3 id="hx-game-years-label"></h3><div id="hx-game-years" class="hx-game-list"></div></div></div><div id="hx-game-feedback" class="hx-game-feedback" aria-live="polite" role="status"></div></div>';
if(page==='game')main.append(game);
const shuffle=arr=>{const a=arr.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let gameEvents=[],gameYears=[],found=new Set(),selectedEvent=null,selectedYear=null,mistakes=0,feedback='start',previousRound='';
function newGame(){
 let next;
 do{next=shuffle(gameFacts).slice(0,5)}while(next.map(x=>x[0]).sort().join(',')===previousRound);
 previousRound=next.map(x=>x[0]).sort().join(',');
 gameEvents=next;gameYears=shuffle(next.map(x=>x[0]));found=new Set();selectedEvent=null;selectedYear=null;mistakes=0;feedback='start';renderGame()
}
function choosePair(side,year){
 if(found.has(year))return;
 if(side==='event')selectedEvent=selectedEvent===year?null:year;
 else selectedYear=selectedYear===year?null:year;
 if(selectedEvent!==null&&selectedYear!==null){
   if(selectedEvent===selectedYear){found.add(year);feedback=found.size===gameEvents.length?'complete':'correct'}
   else{mistakes++;feedback='wrong'}
   selectedEvent=null;selectedYear=null;
 }else feedback=selectedEvent!==null?'chooseYear':selectedYear!==null?'chooseEvent':'start';
 renderGame();
}
function renderGame(){
 const l=lang(),c=gameCopy[l];if($('hx-nav-game'))$('hx-nav-game').textContent=c.title;
 $('hx-game-title').textContent=c.title;$('hx-game-lead').textContent=c.lead;$('hx-game-events-label').textContent=c.events;$('hx-game-years-label').textContent=c.years;$('hx-game-restart').textContent=c.restart;
 $('hx-game-score').textContent=c.progress+': '+found.size+' / '+gameEvents.length;$('hx-game-errors').textContent=c.mistakes+': '+mistakes;
 $('hx-game-progress').max=gameEvents.length||5;$('hx-game-progress').value=found.size;$('hx-game-progress').setAttribute('aria-label',c.progress);
 for(const [side,items,id] of [['event',gameEvents,'hx-game-events'],['year',gameYears,'hx-game-years']]){
  const root=$(id);root.replaceChildren();for(const item of items){
   const year=side==='event'?item[0]:item;
   const b=document.createElement('button');b.type='button';b.className='hx-match';
   b.textContent=(found.has(year)?'✓ ':'')+(side==='event'?item[ix(l)+1]:year);
   b.disabled=found.has(year);b.setAttribute('aria-pressed',String((side==='event'?selectedEvent:selectedYear)===year));
   if(found.has(year)){b.className+=' hx-matched';b.setAttribute('aria-label',c.matched+': '+b.textContent)}
   b.dataset.year=String(year);b.onclick=()=>{const keyboard=document.activeElement===b;choosePair(side,year);if(keyboard){const next=[...root.children].find(x=>x.dataset.year===String(year)&&!x.disabled)||[...root.children].find(x=>!x.disabled);(next||$('hx-game-restart')).focus?.({preventScroll:true})}};root.append(b)
  }
 }
 const result=$('hx-game-feedback');result.textContent=c[feedback];result.dataset.result=feedback;
}
if(page==='game')$('hx-game-restart').onclick=newGame;

function render(){
 const c=C[lang()];
 for(const [id,key] of [['hx-today-title','today'],['hx-today-lead','todayLead'],['hx-day-link','wiki'],['hx-refresh','refresh']])if($(id))$(id).textContent=c[key];
 if(page==='game')renderGame();else if(page==='today')updateDate();
}
document.addEventListener('history-language-change',render);
if(page==='today'){
 $('hx-refresh').onclick=()=>updateDate(true);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)updateDate()});
 setInterval(()=>updateDate(),60000);
}
if(page==='game')newGame();render();
})();
