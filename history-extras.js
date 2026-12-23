(() => {
'use strict';
const C={
kk:{today:'Бүгін тарихта',todayLead:'Осы күнге сәйкес тарихи оқиғалар мен дереккөздер.',guide:'Аудиогид',guideLead:'Тақырыпты таңдап, тарихи әңгімелерді тыңдаңыз.',source:'Дереккөз ↗',loading:'Бүгінгі деректер ізделуде…',empty:'Осы күнге арналған қысқаша дерек табылмады. Күннің энциклопедиялық бетін ашыңыз.',wiki:'Күннің Wikipedia бетін ашу',fallback:'Қазақша дерек жеткіліксіз болғандықтан, төменде басқа тілдегі дереккөздер берілген.',listen:'▶ Тыңдау',stop:'■ Тоқтату',speaking:'Аудиогид оқып жатыр…',done:'Тыңдау аяқталды.',noVoice:'Бұл құрылғыда қазақша дауыс қолжетімсіз. Мәтінді оқуға немесе басқа тілге ауысуға болады.',error:'Дыбысты ойнату мүмкін болмады.',topics:'Аудиогид тақырыптары',refresh:'Жаңарту'},
ru:{today:'Сегодня в истории',todayLead:'Исторические события этой даты и их источники.',guide:'Аудиогид',guideLead:'Выберите тему и послушайте исторический рассказ.',source:'Источник ↗',loading:'Ищем события этого дня…',empty:'Краткие сведения не найдены. Откройте энциклопедическую страницу даты.',wiki:'Открыть дату в Wikipedia',fallback:'Сведений на русском недостаточно. Ниже представлены источники на другом языке.',listen:'▶ Слушать',stop:'■ Остановить',speaking:'Аудиогид читает…',done:'Прослушивание завершено.',noVoice:'На устройстве нет русского голоса. Можно прочитать текст или сменить язык.',error:'Не удалось воспроизвести звук.',topics:'Темы аудиогида',refresh:'Обновить'},
en:{today:'Today in history',todayLead:'Historical events on this date and their sources.',guide:'Audio guide',guideLead:'Choose a topic and listen to a historical story.',source:'Source ↗',loading:'Finding events for this date…',empty:'No short entries found. Open the encyclopedia page for this date.',wiki:'Open this date in Wikipedia',fallback:'Sources in another language are shown below.',listen:'▶ Listen',stop:'■ Stop',speaking:'Audio guide is speaking…',done:'Finished listening.',noVoice:'An English voice is not available on this device. Read the text or switch languages.',error:'Audio could not be played.',topics:'Audio guide topics',refresh:'Refresh'}
};
const guides=[
[['Қазақ хандығы','Қазақ хандығы XV ғасырдың ортасында Керей мен Жәнібек сұлтандардың бастауымен қалыптасты. Оның негізін қалаған кезең шамамен 1465–1466 жылдарға жатқызылады. Хандықтың құрылуы қазақ мемлекеттілігінің тарихындағы маңызды белес болды.'],['Казахское ханство','Казахское ханство возникло в середине пятнадцатого века под руководством Керея и Жанибека. Его образование обычно относят к 1465–1466 годам. Это важный этап истории казахской государственности.'],['The Kazakh Khanate','The Kazakh Khanate emerged in the mid-fifteenth century under Kerey and Janibek. Its formation is commonly dated to around 1465–1466. It marked an important stage in the history of Kazakh statehood.']],
[['Ұлы Жібек жолы','Ұлы Жібек жолы — Еуразияны байланыстырған сауда жолдарының желісі. Қазақстан аумағындағы Тараз, Отырар және басқа қалалар сауда мен мәдени алмасудың орталықтарына айналды. Бұл жолдар арқылы тауарлармен бірге білім, өнер және дәстүрлер тарады.'],['Великий Шёлковый путь','Великий Шёлковый путь был сетью торговых маршрутов Евразии. Тараз, Отырар и другие города на территории Казахстана стали центрами торговли и культурного обмена. Вместе с товарами распространялись знания, искусство и традиции.'],['The Silk Road','The Silk Road was a network of trade routes across Eurasia. Taraz, Otrar and other cities in present-day Kazakhstan became centers of commerce and cultural exchange. Along these routes, ideas, art and traditions traveled alongside goods.']],
[['Әбу Насыр әл-Фараби','Әл-Фараби — ортағасырлық көрнекті философ және ғалым. Ол шамамен 870 жылы дүниеге келген. Логика, музыка және философия салаларында еңбектер жазып, ғылым тарихында үлкен із қалдырды.'],['Аль-Фараби','Аль-Фараби был выдающимся средневековым философом и учёным. Он родился примерно в 870 году. Его труды по логике, музыке и философии занимают важное место в истории науки.'],['Al-Farabi','Al-Farabi was a prominent medieval philosopher and scholar. He was born around the year 870. His works on logic, music and philosophy hold an important place in the history of learning.']],
[['Қазақстан тәуелсіздігі','Қазақстан 1991 жылғы 16 желтоқсанда мемлекеттік тәуелсіздігін жариялады. Осы күні мемлекеттік тәуелсіздік туралы конституциялық заң қабылданды. Бұл Қазақстанның қазіргі тарихындағы маңызды кезеңнің басталуын білдірді.'],['Независимость Казахстана','16 декабря 1991 года Казахстан провозгласил государственную независимость. В этот день был принят конституционный закон о государственной независимости. Так начался новый этап современной истории страны.'],['Kazakhstan’s independence','Kazakhstan declared its state independence on 16 December 1991. A constitutional law on state independence was adopted that day. It marked the beginning of a new chapter in the country’s modern history.']],
[['Ежелгі Мысыр','Ежелгі Мысыр өркениеті Ніл өзенінің бойында дамыды. Мысырлықтар жазу, сәулет және ауыл шаруашылығы салаларында маңызды жетістіктерге жетті. Гиза пирамидалары сол дәуірдің сәулет мұрасын көрсетеді.'],['Древний Египет','Древнеегипетская цивилизация развивалась вдоль реки Нил. Египтяне достигли значительных успехов в письменности, архитектуре и земледелии. Пирамиды Гизы напоминают об архитектурном наследии этой эпохи.'],['Ancient Egypt','Ancient Egyptian civilization developed along the Nile River. Egyptians achieved remarkable advances in writing, architecture and agriculture. The pyramids of Giza demonstrate the architectural legacy of that era.']]
];
const facts={
'12-23':[[1947,['Алғашқы транзистордың көрсетілімі','Демонстрация первого транзистора','Demonstration of the first transistor'],['Джон Бардин мен Уолтер Браттейн Bell зертханасында жаңа электрондық құрылғыны көрсетті.','Джон Бардин и Уолтер Браттейн представили новое электронное устройство в Bell Labs.','John Bardeen and Walter Brattain presented their new electronic device at Bell Labs.'],'https://www.computerhistory.org/tdih/december/23/'],[1913,['АҚШ Федералдық резерв жүйесінің құрылуы','Создание Федеральной резервной системы США','Creation of the US Federal Reserve System'],['Президент Вудро Вильсон АҚШ орталық банк жүйесінің негізін қалаған заңға қол қойды.','Президент Вудро Вильсон подписал закон, положивший начало центральной банковской системе США.','President Woodrow Wilson signed the law that established the US central banking system.'],'https://www.federalreservehistory.org/essays/federal-reserve-act-signed']],
'12-16':[[1991,['Қазақстанның тәуелсіздігі','Независимость Казахстана','Kazakhstan’s independence'],['Мемлекеттік тәуелсіздік туралы конституциялық заң қабылданды.','Принят конституционный закон о государственной независимости.','The constitutional law on state independence was adopted.'],'https://adilet.zan.kz/kaz/docs/Z910004400_']]
};
const main=document.querySelector('main'),header=document.querySelector('.history-tools'),nav=document.querySelector('#links');
if(!main||!header||!nav)return;
const page=document.body.dataset.historyPage||'home';
const routes=[['today','hx-nav-day','history-today.html'],['guide','hx-nav-guide','history-guide.html'],['game','hx-nav-game','history-game.html']];
const names={kk:{home:'Басты бет',today:'Бүгін тарихта',guide:'Аудиогид',game:'Тарихи ойын',site:'ТАРИХ ӘЛЕМІ',sub:'ИНТЕРАКТИВТІ ЭНЦИКЛОПЕДИЯ',language:'Тіл'},ru:{home:'Главная',today:'Сегодня в истории',guide:'Аудиогид',game:'Историческая игра',site:'МИР ИСТОРИИ',sub:'ИНТЕРАКТИВНАЯ ЭНЦИКЛОПЕДИЯ',language:'Язык'},en:{home:'Home',today:'Today in history',guide:'Audio guide',game:'History match',site:'WORLD OF HISTORY',sub:'INTERACTIVE ENCYCLOPEDIA',language:'Language'}};
const standalone=routes.some(r=>r[0]===page);
if(standalone){
 let initial='kk';try{const saved=localStorage.getItem('tarih-language');if(C[saved])initial=saved}catch{}
 window.historyLanguage=()=>initial;document.documentElement.lang=initial;
 header.addEventListener('click',e=>{const b=e.target.closest('[data-lang]');if(!b||!C[b.dataset.lang])return;initial=b.dataset.lang;document.documentElement.lang=initial;try{localStorage.setItem('tarih-language',initial)}catch{}document.dispatchEvent(new Event('history-language-change'))});
}
const lang=()=>{const l=window.historyLanguage?.()||document.documentElement.lang;return C[l]?l:'kk'};
const ix=l=>({kk:0,ru:1,en:2}[l]);
const $=id=>document.getElementById(id);
// Keep feature navigation separate from the fixed-position Tarih AI widget.
const featureNav=document.createElement('div');featureNav.className='hx-feature-nav';featureNav.setAttribute('role','navigation');
const featureInner=document.createElement('div');featureInner.className='hx-feature-inner';featureNav.append(featureInner);header.after(featureNav);
for(const [key,id,target] of routes){const a=document.createElement('a');a.id=id;a.className='hx-feature-link';a.href=target;a.onclick=()=>nav.classList.remove('open');if(key===page)a.setAttribute('aria-current','page');featureInner.append(a)}

function navLabels(){const l=lang(),n=names[l];featureNav.setAttribute('aria-label',({kk:'Қосымша бөлімдер',ru:'Дополнительные разделы',en:'More sections'})[l]);for(const [key,id] of routes)$(id).textContent=n[key];if(standalone){for(const [id,key] of [['hx-home','home'],['hx-back','home'],['hx-brand','site'],['hx-sub','sub'],['hx-language','language']])if($(id))$(id).textContent=n[key];header.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===l)));document.title=n[page]+' — '+n.site;}}
document.addEventListener('history-language-change',navLabels);navLabels();
if(!standalone){
 const old=routes.find(r=>location.hash==='#history-'+r[0]);
 if(old)location.replace(old[2]);
 return;
}
const today=document.createElement('section');today.id='history-today';today.className='section hx-feature-section';
today.innerHTML='<div class="hx-heading"><h1 id="hx-today-title"></h1><div class="hx-controls"><time class="hx-date" id="hx-date"></time><button type="button" class="hx-control" id="hx-refresh"></button></div></div><p class="lead" id="hx-today-lead"></p><div class="rule"></div><div id="hx-events" class="hx-grid"></div><p id="hx-day-status" class="hx-status" role="status"></p><a class="hx-source" id="hx-day-link" target="_blank" rel="noopener noreferrer"></a>';
if(page==='today')main.append(today);
const guide=document.createElement('section');guide.id='history-guide';guide.className='section hx-feature-section';
guide.innerHTML='<h1 id="hx-guide-title"></h1><p class="lead" id="hx-guide-lead"></p><div class="rule"></div><div class="hx-guide"><div id="hx-topics" class="hx-topics" role="group"></div><div class="hx-guide-detail"><h3 id="hx-story-title"></h3><p id="hx-story-text"></p><div class="hx-controls"><button id="hx-listen" class="hx-control" type="button"></button><button id="hx-stop" class="hx-control" type="button" disabled></button></div><div id="hx-guide-status" class="hx-status" role="status"></div></div></div>';
if(page==='guide')main.append(guide);
let topic=0, speaking=false, utterance=null, speechStatus='',requestId=0,lastDay='',lastLang='',searchController=null;
const synth=window.speechSynthesis;
function guideLabels(){const c=C[lang()];$('hx-guide-status').textContent=speechStatus?c[speechStatus]:'';$('hx-listen').disabled=speaking;$('hx-stop').disabled=!speaking}
function stopVoice(){const old=utterance;utterance=null;if(old&&synth)synth.cancel();speaking=false;speechStatus='';guideLabels()}
function selectGuide(n){stopVoice();topic=n;renderGuide()}
function renderGuide(){const l=lang(),c=C[l];$('hx-topics').replaceChildren();$('hx-topics').setAttribute('aria-label',c.topics);
guides.forEach((row,n)=>{const b=document.createElement('button');b.type='button';b.className='hx-control';b.textContent=row[ix(l)][0];b.setAttribute('aria-pressed',String(n===topic));b.onclick=()=>selectGuide(n);$('hx-topics').append(b)});
const [title,story]=guides[topic][ix(l)];$('hx-story-title').textContent=title;$('hx-story-text').textContent=story;$('hx-listen').textContent=c.listen;$('hx-stop').textContent=c.stop;guideLabels()}
if(page==='guide'){$('hx-stop').onclick=stopVoice;
$('hx-listen').onclick=()=>{stopVoice();const l=lang();if(!synth||!window.SpeechSynthesisUtterance){speechStatus='noVoice';guideLabels();return}
const voices=synth.getVoices(),matches=voices.filter(v=>v.lang.toLowerCase().split(/[-_]/)[0]===l);
if(!matches.length){speechStatus='noVoice';guideLabels();return}
const u=new SpeechSynthesisUtterance(guides[topic][ix(l)].join('. '));u.voice=matches.find(v=>v.localService)||matches[0];u.lang=u.voice.lang;u.rate=.9;utterance=u;speaking=true;speechStatus='speaking';guideLabels();
u.onend=()=>{if(utterance!==u)return;utterance=null;speaking=false;speechStatus='done';guideLabels()};
u.onerror=()=>{if(utterance!==u)return;utterance=null;speaking=false;speechStatus='error';guideLabels()};
try{synth.speak(u)}catch{u.onerror()}};
synth?.getVoices();window.addEventListener('pagehide',()=>{if(utterance)synth?.cancel()});}
const months={kk:['қаңтар','ақпан','наурыз','сәуір','мамыр','маусым','шілде','тамыз','қыркүйек','қазан','қараша','желтоқсан'],ru:['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'],en:['January','February','March','April','May','June','July','August','September','October','November','December']};
const dayTitle=(d,l)=>l==='en'?months.en[d.getMonth()]+' '+d.getDate():d.getDate()+' '+months[l][d.getMonth()];
const dateKey=d=>String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const wikiURL=(l,title)=>'https://'+l+'.wikipedia.org/wiki/'+encodeURIComponent(title.replace(/ /g,'_'));
const positive=/museum|universit|library|telescope|scient|discover|invent|transistor|spacecraft|satellite|exhibition|publication|composer|orchestra|book|theatre|theater|academy|constitution|музей|университет|библиотек|телескоп|наук|открыти|изобрет|транзистор|спутник|космическ|выставк|публикац|оркестр|книг|театр|академ|конституц|мұражай|кітапхана|ғылым|өнертабыс|ғарыш|жер серігі|көрме|басылым|кітап|тәуелсіз/i;
const negative=/kill|dead|death|died|injur|shoot|attack|war\b|battle|bomb|terror|massacre|suicide|murder|assassin|execution|weapon|gun|nuclear|drug|alcohol|tobacco|gambl|crash|disaster|rape|sex|войн|убий|убит|погиб|ранен|атак|расстрел|взрыв|бои?\b|террор|суицид|самоуб|казн|оруж|ядер|наркот|алкогол|табак|авари|катастроф|смерт|секс|соғыс|шайқас|шабуыл|қаза|қайтыс|өлтір|жарақат|қару|жарыл|апат|есірткі|жыныс/i;
function addCard(year,title,description,url,sourceLabel){const el=document.createElement('article');el.className='hx-card';const y=document.createElement('div');y.className='hx-year';y.textContent=year;const h=document.createElement('h3');h.textContent=title;el.append(y,h);if(description){const p=document.createElement('p');p.textContent=description;el.append(p)}const a=document.createElement('a');a.className='hx-source';a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=sourceLabel;el.append(a);$('hx-events').append(el)}
async function feed(l,d,signal){const [m,day]=dateKey(d).split('-');const res=await fetch('https://'+l+'.wikipedia.org/api/rest_v1/feed/onthisday/events/'+m+'/'+day,{signal,credentials:'omit'});if(!res.ok)throw Error('feed');const j=await res.json();return (j.events||[]).filter(e=>Number.isInteger(e.year)&&positive.test(e.text)&&!negative.test(e.text)).map(e=>{const page=(e.pages||[]).find(p=>p.normalizedtitle&&positive.test(p.normalizedtitle+' '+(p.description||''))&&!negative.test(p.normalizedtitle+' '+(p.description||'')));return page?{year:e.year,title:page.normalizedtitle,url:wikiURL(l,page.normalizedtitle)}:null}).filter(Boolean)}
async function updateDate(force=false){const d=new Date(),key=dateKey(d),l=lang(),c=C[l];if(!force&&key===lastDay&&l===lastLang)return;lastDay=key;lastLang=l;const id=++requestId;searchController?.abort();searchController=new AbortController();const controller=searchController;const timer=setTimeout(()=>controller.abort(),10000);
$('hx-date').textContent=dayTitle(d,l);$('hx-date').dateTime=d.getFullYear()+'-'+key;$('hx-day-link').href=wikiURL(l,dayTitle(d,l));$('hx-events').replaceChildren();$('hx-day-status').textContent=c.loading;
const local=facts[key]||[];local.forEach(row=>addCard(row[0],row[1][ix(l)],row[2][ix(l)],row[3],c.source));
try{let entries=[],used=l;for(const candidate of (l==='kk'?['kk','ru','en']:l==='ru'?['ru','en']:['en'])){if(controller.signal.aborted)break;try{entries=await feed(candidate,d,controller.signal);if(entries.length){used=candidate;break}}catch{}}
if(id!==requestId)return;let remoteCount=0;const seen=new Set(local.map(r=>r[0]));for(const e of entries){if(seen.has(e.year))continue;seen.add(e.year);addCard(e.year,e.title,'',e.url,c.source);remoteCount++;if($('hx-events').children.length>=4)break}
$('hx-day-status').textContent=remoteCount&&used!==l?c.fallback:$('hx-events').children.length?'':c.empty;
}catch{if(id===requestId)$('hx-day-status').textContent=local.length?'':c.empty}finally{clearTimeout(timer)}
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
 for(const [id,key] of [['hx-today-title','today'],['hx-today-lead','todayLead'],['hx-guide-title','guide'],['hx-guide-lead','guideLead'],['hx-day-link','wiki'],['hx-refresh','refresh']])if($(id))$(id).textContent=c[key];
 if(page==='guide')renderGuide();else if(page==='game')renderGame();else if(page==='today')updateDate();
}
document.addEventListener('history-language-change',()=>{if(page==='guide')stopVoice();render()});
if(page==='today'){
 $('hx-refresh').onclick=()=>updateDate(true);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)updateDate()});
 setInterval(()=>updateDate(),60000);
}
if(page==='game')newGame();render();
})();
