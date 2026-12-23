/* Public Wikipedia lookup (no key or account). Only keywords are sent.
   Text excerpts are attributed, short quotations; source pages remain clickable. */
(() => {
  'use strict';
  const domains={kk:'kk.wikipedia.org',ru:'ru.wikipedia.org',en:'en.wikipedia.org'};
  const stop=new Set('кім кімдер кімнің не ненің нені неде деген туралы айтып берші беріңіз түсіндір қашан қай жылы жылдары қайда қандай неше нешінші қалай неге неліктен себебі себептері салдары басталды аяқталды болды болған құрылған құрылды пайда болды туған дүниеге келді өмір сүрді қайтыс болды өмірбаяны жыл ғасыр тарихы тарих айтып бер мәлімет маған ақпарат қысқаша толық кіммен не үшін осы ол оның это кто что когда где почему как какой какая какое какие году год годы в каком каком родился родилась умер умерла когда появился появилась какова расскажи расскажите объясни историю история про о об был была были произошло началась закончилась причины последствия не чем является что такое is are was were the a an when where who what why how did does do in of about tell me explain born birth died death happened started ended founded created begin began end causes effects history please'.split(' '));
  const safeTopic=/суицид|самоубий|самоповреж|өзін.?өзі.?өлтір|өзін.?өзі.?жара|suicide|self.harm|porn|порн|эрот|erotic|наркот|наркоти|есіртк|how to (make|build|hide|buy)|как (сделать|купить|спрятать)|қалай (жасауға|сатып алуға|жасыруға)|weapon model|модель оружия|қару моделі|attack timing|attacker entry|attack plan|shooting details|подробности нападения|оружие напад|расстрел|mass shooting|terrorist attack|теракт/i;
  function allowed(q){return !safeTopic.test(q)&&!/@|https?:|\b\d{8,}\b/.test(q)}
  const canon=s=>s.toLowerCase().replace(/ё/g,'е').replace(/[^\p{L}\p{N}\s]/gu,' ').replace(/\s+/g,' ').trim();
  function keywords(q){
    const words=canon(q).split(' ').filter(w=>w&&!stop.has(w));
    return words.slice(0,10).join(' ').slice(0,160);
  }
  function terms(s){return canon(s).split(' ').filter(w=>w.length>2||/\d/.test(w))}
  function overlap(text,keys){
    const words=terms(text);
    return keys.filter(k=>words.some(w=>w===k||(k.length>=5&&w.length>=5&&(w.startsWith(k.slice(0,-2))||k.startsWith(w.slice(0,-2)))))).length;
  }
  // Select a relevant short excerpt, not a fabricated summary.
  function selectExcerpt(text,q,topic){
    const wantDate=/(қашан|қай жылы|кай жылы|когда|в каком году|when|what year|what date)/i.test(q);
    const wantEnd=/(аяқтал|бітті|оконч|законч|ended|end date)/i.test(q);
    const wantStart=/(бастал|құрыл|пайда бол|начал|основан|started|founded|established|begin|began)/i.test(q);
    const wantReason=/(неге|неліктен|себеп|почему|причин|why|cause)/i.test(q);
    const clean=text.replace(/\s+/g,' ').trim();
    const sentences=typeof Intl.Segmenter==='function'?Array.from(new Intl.Segmenter(undefined,{granularity:'sentence'}).segment(clean),s=>s.segment.trim()):clean.split(/(?<=[.!?])\s+/);
    const suitable=sentences.filter(s=>s.length>15&&!safeTopic.test(s));
    const keys=terms(topic);
    const score=s=>overlap(s,keys)*2+(wantDate&&/\b\d{3,4}\b/.test(s)?6:0)+(wantStart&&/(бастал|құрыл|начал|основан|founded|established|began|started)/i.test(s)?5:0)+(wantEnd&&/(аяқтал|оконч|законч|ended|concluded)/i.test(s)?5:0)+(wantReason&&/(себеп|салдар|причин|because|due to|resulted)/i.test(s)?5:0);
    const best=(wantDate||wantReason?suitable.map((s,i)=>({s,i,score:score(s)})).sort((a,b)=>b.score-a.score||a.i-b.i)[0]?.s:suitable[0])||'';
    const words=best.split(/\s+/).filter(Boolean);
    // Keep at most 22 words verbatim, including a date if it lies later in a long sentence.
    let start=0;
    if(wantDate&&words.length>22){const date=words.findIndex(w=>/\d{3,4}/.test(w));if(date>17)start=Math.max(0,date-10)}
    return (start?'… ':'')+words.slice(start,start+22).join(' ')+(words.length>start+22?' …':'');
  }
  async function request(topic,language,q){
    const params=new URLSearchParams({action:'query',format:'json',formatversion:'2',origin:'*',generator:'search',gsrsearch:topic,gsrnamespace:'0',gsrlimit:'3',prop:'extracts|info|pageprops',exintro:'1',explaintext:'1',exchars:'1200',exlimit:'3',inprop:'url',ppprop:'disambiguation',redirects:'1'});
    const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),6500);
    try{
      const res=await fetch('https://'+domains[language]+'/w/api.php?'+params,{credentials:'omit',signal:controller.signal,referrerPolicy:'no-referrer'});
      if(!res.ok)throw Error('Encyclopedia unavailable.');
      const data=await res.json();if(data.error)throw Error('Encyclopedia query failed.');
      const keys=terms(topic);
      return (data.query?.pages||[]).filter(p=>p.pageid&&p.extract&&p.title&&p.pageprops?.disambiguation===undefined&&!safeTopic.test(p.title)).map(p=>{
        const titleScore=overlap(p.title,keys),extractScore=overlap(p.extract,keys);
        return {p,score:titleScore*4+extractScore-(Number(p.index)||1)*.05};
      }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,2).map(({p})=>({
        title:p.title,language,
        url:'https://'+domains[language]+'/?curid='+Number(p.pageid),
        excerpt:selectExcerpt(p.extract,q,topic),
        context:p.extract.slice(0,1100)
      })).filter(x=>x.excerpt);
    }finally{clearTimeout(timer)}
  }
  async function search(q,language){
    if(!allowed(q))return [];
    const topic=keywords(q);if(topic.length<2)return [];
    const preferred=domains[language]?language:'kk';
    const next=preferred==='kk'?'ru':preferred==='ru'?'kk':'ru';
    try{const first=await request(topic,preferred,q);if(first.length)return first}catch{}
    const shorter=topic.split(' ').slice(0,3).join(' ');
    if(shorter!==topic){try{const retry=await request(shorter,preferred,q);if(retry.length)return retry}catch{}}
    // Proper names sometimes return a useful result in a second language.
    try{return await request(topic,next,q)}catch{return []}
  }
  window.tarihHistorySearch={search,allowed,keywords};
})();

(() => {
  'use strict';
  const copy = {
    kk:{title:'Тарих AI',sub:'Қазақстан және әлем тарихы',hello:'Сәлем! Қазақстан және әлем тарихы туралы сұрақ қойыңыз. Қай дәуір сізді қызықтырады?',placeholder:'Тарихи сұрағыңызды жазыңыз…',send:'Жіберу',close:'Жабу',clear:'Чатты тазалау',waiting:'Жауап дайындалуда…',note:'Белгісіз тақырыпты Wikipedia-дан іздейді. Жеке мәлімет жазбаңыз. AI жауабын тексеріңіз.',local:'Сайттың тарихи дерекқорынан:',unknown:'Сенімді дерек табылмады. Тақырыптың, оқиғаның немесе тұлғаның атын нақтылап жазыңыз.',offline:'AI жауап бере алмады · Анықтама режимі',online:'AI жауабы · Деректі тексеріңіз',ready:'Тарихи анықтамалар',examples:['Қазақ хандығы қашан құрылды?','Ұлы Жібек жолы деген не?','Француз революциясы қашан басталды?']},
    ru:{title:'История AI',sub:'История Казахстана и мира',hello:'Здравствуйте! Задайте вопрос об истории Казахстана или мира. Какая эпоха вас интересует?',placeholder:'Напишите исторический вопрос…',send:'Отправить',close:'Закрыть',clear:'Очистить чат',waiting:'Готовлю ответ…',note:'Неизвестные темы ищутся в Wikipedia. Не вводите личные данные. Проверяйте ответы AI.',local:'Из исторической базы сайта:',unknown:'Не найден подходящий источник. Уточните название события или имя исторической личности.',offline:'AI не ответил · Справочный режим',online:'Ответ AI · Проверьте факты',ready:'Исторические справки',examples:['Когда основано Казахское ханство?','Что такое Шёлковый путь?','Когда началась Французская революция?']},
    en:{title:'History AI',sub:'Kazakhstan and world history',hello:'Hello! Ask a question about Kazakhstan or world history. Which era interests you?',placeholder:'Write your history question…',send:'Send',close:'Close',clear:'Clear chat',waiting:'Preparing an answer…',note:'Unknown topics are searched on Wikipedia. Do not enter personal data. Verify AI answers.',local:'From the site’s historical references:',unknown:'No suitable source was found. Try specifying the event or historical figure.',offline:'AI could not respond · Reference mode',online:'AI response · Verify facts',ready:'Historical references',examples:['When was the Kazakh Khanate founded?','What was the Silk Road?','When did the French Revolution begin?']}
  };
  const modelCopy={
    kk:{load:'✦ AI-ды іске қосу',retry:'Қайта жүктеу',intro:'Браузердегі AI · Алғашқы жүктеу үлкен көлемді. Wi-Fi ұсынылады.',loading:'AI моделі жүктелуде',active:'✓ AI дайын · Браузерде жұмыс істейді',failed:'AI жүктелмеді. Интернет пен құрылғы жадын тексеріңіз.',unsupported:'AI үшін HTTPS сайт және WebGPU қолдайтын браузер қажет. Анықтамалар қолжетімді.',reference:'Анықтама режимі · AI әлі қосылмаған',label:'AI жауабы (тексерілмеген)'},
    ru:{load:'✦ Запустить AI',retry:'Повторить загрузку',intro:'AI в браузере · Первая загрузка большого объёма. Рекомендуется Wi-Fi.',loading:'Загрузка модели AI',active:'✓ AI готов · Работает в браузере',failed:'Не удалось загрузить AI. Проверьте интернет и память устройства.',unsupported:'Для AI нужен HTTPS и браузер с WebGPU. Справки доступны.',reference:'Справочный режим · AI ещё не запущен',label:'Ответ AI (не проверен)'},
    en:{load:'✦ Start AI',retry:'Retry download',intro:'In-browser AI · Large first-time download. Wi-Fi recommended.',loading:'Downloading AI model',active:'✓ AI ready · Runs in your browser',failed:'AI could not load. Check your connection and device memory.',unsupported:'AI requires HTTPS and a WebGPU browser. References remain available.',reference:'Reference mode · AI not started yet',label:'AI response (unverified)'}
  };
  const searchCopy={
    kk:{searching:'Энциклопедиядан ізделуде…',source:'Табылған тарихи дерек',quote:'Дереккөзден қысқа үзінді',ai:'AI түсіндірмесі (тексеріңіз)',foreign:'Дереккөз түпнұсқа тілінде:',blocked:'Бұл чат тарихи тақырыптарды қауіпсіз, білім беру мақсатында түсіндіреді. Тарихи оқиғаны жалпы сипатта сұраңыз.',license:'Мәтін: Wikipedia, CC BY-SA 4.0'},
    ru:{searching:'Поиск в энциклопедии…',source:'Найденный исторический источник',quote:'Краткая цитата из источника',ai:'Пояснение AI (проверьте факты)',foreign:'Источник на языке оригинала:',blocked:'Чат предназначен для безопасного изучения истории. Задайте вопрос об общем историческом контексте.',license:'Текст: Wikipedia, CC BY-SA 4.0'},
    en:{searching:'Searching the encyclopedia…',source:'Historical source found',quote:'Short quotation from the source',ai:'AI explanation (verify facts)',foreign:'Source in its original language:',blocked:'This is a safe educational history chat. Ask about broad historical context.',license:'Text: Wikipedia, CC BY-SA 4.0'}
  };
  const root=document.createElement('aside'); root.className='history-assistant';
  root.innerHTML='<section class="hai-panel" id="hai-panel" hidden aria-labelledby="hai-title"><div class="hai-header"><div class="hai-avatar" aria-hidden="true">✦</div><div class="hai-title"><strong id="hai-title"></strong><small id="hai-sub"></small></div><button class="hai-clear" type="button" id="hai-clear">↻</button><button class="hai-close" type="button" id="hai-close">×</button></div><div class="hai-model" id="hai-model"><div class="hai-model-line"><span id="hai-model-text" role="status"></span><button type="button" id="hai-load" class="hai-load"></button></div><progress id="hai-progress" max="100" value="0" hidden></progress></div><div class="hai-log" id="hai-log" role="log" aria-live="polite"><div class="hai-message" id="hai-hello"></div><div class="hai-suggestions" id="hai-suggestions"></div></div><div class="hai-status" id="hai-status" role="status"></div><form class="hai-form" id="hai-form"><textarea id="hai-input" rows="2" maxlength="1000" required></textarea><button class="hai-send" id="hai-send" type="submit"></button></form><div class="hai-note" id="hai-note"></div></section><button class="hai-launch" id="hai-launch" type="button" aria-expanded="false" aria-controls="hai-panel"><span aria-hidden="true">✦</span><span id="hai-label"></span></button>';
  document.body.append(root);
  const get=id=>root.querySelector('#hai-'+id);
  const lang=()=>{const l=window.historyLanguage?.()||document.documentElement.lang;return copy[l]?l:'kk'};
  let pending=false, generation=0, status='ready', conversation=[];
  let modelState=window.tarihWebLLM?.supported()?'idle':'unsupported', progress=0;
  function refreshModel(){
    const m=modelCopy[lang()];
    const label={idle:m.intro,loading:m.loading+' '+progress+'%',ready:m.active,failed:m.failed,unsupported:m.unsupported};
    get('model-text').textContent=label[modelState];
    get('load').textContent=modelState==='failed'?m.retry:m.load;
    get('load').hidden=!['idle','failed'].includes(modelState);
    get('load').disabled=pending;
    get('progress').hidden=modelState!=='loading';
    get('progress').value=progress;
    if(modelState==='idle'||modelState==='unsupported')get('model').dataset.mode='reference';
    else get('model').dataset.mode=modelState;
  }
  async function startModel(){
    if(pending||!['idle','failed'].includes(modelState))return;
    modelState='loading';progress=0;refreshModel();
    try{
      await window.tarihWebLLM.load(fraction=>{progress=Math.max(progress,Math.min(100,Math.round(fraction*100)));refreshModel()});
      modelState='ready';progress=100;
    }catch(error){console.warn('History AI model load failed',error);modelState='failed'}
    refresh();
  }

  function refresh(){
    const c=copy[lang()];
    for (const id of ['title','sub','hello','send','note']) get(id).textContent=c[id];
    get('label').textContent=c.title;
    get('input').placeholder=c.placeholder;get('input').setAttribute('aria-label',c.placeholder);
    for(const id of ['clear','close']){get(id).setAttribute('aria-label',c[id]);get(id).title=c[id]}
    get('status').textContent=status==='ready'?'':(searchCopy[lang()][status]||c[status]||'');
    refreshModel();
    get('suggestions').replaceChildren(...c.examples.map(example=>{const b=document.createElement('button');b.type='button';b.textContent=example;b.disabled=pending;b.onclick=()=>submit(example);return b}));
  }
  function open(value){get('panel').hidden=!value;get('launch').setAttribute('aria-expanded',String(value));(value?get('input'):get('launch')).focus()}
  function bubble(message,role){const b=document.createElement('div');b.className='hai-message';b.dataset.role=role;b.textContent=message;get('log').append(b);get('log').scrollTop=get('log').scrollHeight}
  function sourceBubble(sources,l){
    const t=searchCopy[l];
    const box=document.createElement('div');box.className='hai-message hai-sources';box.dataset.role='assistant';
    const head=document.createElement('strong');head.textContent=t.source;box.append(head);
    for(const src of sources){
      const article=document.createElement('div');article.className='hai-source';
      const a=document.createElement('a');a.href=src.url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=src.title+' ↗';article.append(a);
      const label=document.createElement('small');label.textContent=(src.language!==l?t.foreign+' '+src.language.toUpperCase()+' · ':'')+t.quote;article.append(label);
      const quote=document.createElement('div');quote.textContent='«'+src.excerpt+'»';article.append(quote);
      const license=document.createElement('small');license.textContent=t.license;article.append(license);
      box.append(article);
    }
    get('log').append(box);get('log').scrollTop=get('log').scrollHeight;
  }
  const equivalents={'ә':'а','ғ':'г','қ':'к','ң':'н','ө':'о','ұ':'у','ү':'у','і':'и','һ':'х'};
  const norm=s=>s.toLocaleLowerCase().replace(/ё/g,'е').replace(/[әғқңөұүіһ]/g,ch=>equivalents[ch]).replace(/[^\p{L}\p{N}\s]/gu,' ').replace(/\s+/g,' ').trim();
  const exactWord=(q,a)=>(' '+q+' ').includes(' '+a+' ');
  function matches(q,alias){
    const a=norm(alias);if(!a)return false;
    if(/^\d+$/.test(a))return q===a;
    if(/^(wwi|wwii|world war i|world war ii)$/.test(a))return exactWord(q,a);
    return q.includes(a);
  }
  function aliasesMatch(query,row){
    if(row[0].includes('қазақстан тәуелсіз') && /казакстан|казахстан|kazakhstan/.test(query) && /тауелсиз|независим|independen/.test(query))return 100;
    return Math.max(0,...row[0].filter(a=>matches(query,a)).map(a=>norm(a).length));
  }

  function localAnswer(q,l){
    const c=copy[l],query=norm(q),index={kk:1,ru:2,en:3}[l];
    const facts=(window.tarihChatFacts||[]).map(row=>({row,score:aliasesMatch(query,row)})).filter(x=>x.score>0).sort((a,b)=>b.score-a.score);
    if(facts.length)return c.local+'\n\n'+facts.slice(0,1).map(x=>x.row[index]).join('\n\n');
    // Search existing site timeline as a secondary reference, including translated titles.
    const tr=window.historyTranslate||((x)=>x);
    const events=typeof E!=='undefined'?E:[];
    const hit=events.find(row=>query===String(row[0])||['kk','ru','en'].some(language=>query.includes(norm(tr(row[1],language)))));
    return hit?c.local+'\n\n'+hit[0]+' · '+tr(hit[1],l)+'\n'+tr(hit[3],l):c.unknown;
  }
  async function submit(question){
    const q=question.trim();if(!q||pending||q.length>1000)return;
    const l=lang(),id=++generation;
    bubble(q,'user');get('input').value='';pending=true;get('send').disabled=true;get('clear').disabled=true;status='waiting';refresh();
    const reference=localAnswer(q,l),found=reference!==copy[l].unknown;
    let sources=[];
    try{
      if(!window.tarihHistorySearch?.allowed(q)){
        bubble(searchCopy[l].blocked,'assistant');
      }else if(found){
        status='ready';bubble(reference,'assistant');
      }else{
        status='searching';refresh();
        sources=await window.tarihHistorySearch.search(q,l);
        if(id!==generation)return;
        if(sources.length){
          status='source';sourceBubble(sources,l);
          // Preserve original excerpts and links. An AI paraphrase is optional and never replaces evidence.
          if(modelState==='ready'){
            const context=sources.map(src=>src.title+': '+src.context).join('\n').slice(0,2000);
            try{
              status='waiting';refresh();
              const explanation=await window.tarihWebLLM.answer({question:q,language:l,history:[],reference:context});
              if(id===generation&&explanation)bubble(searchCopy[l].ai+':\n\n'+explanation,'assistant');
            }catch(err){console.warn('History AI explanation unavailable',err)}
            status='source';
          }
        }else{
          status='ready';bubble(copy[l].unknown,'assistant');
        }
      }
    }catch(err){status='offline';bubble(copy[l].unknown,'assistant')}
    if(id!==generation)return;
    pending=false;get('send').disabled=false;get('clear').disabled=false;refresh();if(!get('panel').hidden)get('input').focus();
  }
  get('load').onclick=startModel;
  get('launch').onclick=()=>open(get('panel').hidden);
  get('close').onclick=()=>open(false);
  get('clear').onclick=()=>{if(pending)return;generation++;pending=false;conversation=[];get('send').disabled=false;get('log').querySelectorAll('[data-role]').forEach(b=>b.remove());get('input').value='';status='ready';refresh()};
  get('form').onsubmit=e=>{e.preventDefault();submit(get('input').value)};
  get('input').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();submit(get('input').value)}});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!get('panel').hidden)open(false)});
  document.addEventListener('history-language-change',refresh);
  refresh();
})();
