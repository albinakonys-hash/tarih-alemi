(() => {
  'use strict';
  const copy = {
    kk:{title:'Тарих AI',sub:'Қазақстан және әлем тарихы',hello:'Сәлем! Қазақстан және әлем тарихы туралы сұрақ қойыңыз. Қай дәуір сізді қызықтырады?',placeholder:'Тарихи сұрағыңызды жазыңыз…',send:'Жіберу',close:'Жабу',clear:'Чатты тазалау',waiting:'Жауап дайындалуда…',note:'AI жауаптарын оқулықтармен тексеріңіз. Сұрақтар осы браузерде өңделеді.',local:'Сайттың тарихи дерекқорынан:',unknown:'Бұл сұраққа сайттың шағын дерекқорынан жауап табылмады. Басқа тақырыпты сұрап көріңіз.',offline:'AI жауап бере алмады · Анықтама режимі',online:'AI жауабы · Деректі тексеріңіз',ready:'Тарихи анықтамалар',examples:['Қазақ хандығы қашан құрылды?','Ұлы Жібек жолы деген не?','Француз революциясы қашан басталды?']},
    ru:{title:'История AI',sub:'История Казахстана и мира',hello:'Здравствуйте! Задайте вопрос об истории Казахстана или мира. Какая эпоха вас интересует?',placeholder:'Напишите исторический вопрос…',send:'Отправить',close:'Закрыть',clear:'Очистить чат',waiting:'Готовлю ответ…',note:'Проверяйте ответы AI по учебникам. Вопросы обрабатываются в этом браузере.',local:'Из исторической базы сайта:',unknown:'В небольшой базе сайта нет ответа на этот вопрос. Попробуйте другую тему.',offline:'AI не ответил · Справочный режим',online:'Ответ AI · Проверьте факты',ready:'Исторические справки',examples:['Когда основано Казахское ханство?','Что такое Шёлковый путь?','Когда началась Французская революция?']},
    en:{title:'History AI',sub:'Kazakhstan and world history',hello:'Hello! Ask a question about Kazakhstan or world history. Which era interests you?',placeholder:'Write your history question…',send:'Send',close:'Close',clear:'Clear chat',waiting:'Preparing an answer…',note:'Verify AI answers against textbooks. Questions are processed in this browser.',local:'From the site’s historical references:',unknown:'The site’s small reference collection does not cover this question. Try another topic.',offline:'AI could not respond · Reference mode',online:'AI response · Verify facts',ready:'Historical references',examples:['When was the Kazakh Khanate founded?','What was the Silk Road?','When did the French Revolution begin?']}
  };
  const modelCopy={
    kk:{load:'✦ AI-ды іске қосу',retry:'Қайта жүктеу',intro:'Браузердегі AI · Алғашқы жүктеу үлкен көлемді. Wi-Fi ұсынылады.',loading:'AI моделі жүктелуде',active:'✓ AI дайын · Браузерде жұмыс істейді',failed:'AI жүктелмеді. Интернет пен құрылғы жадын тексеріңіз.',unsupported:'AI үшін HTTPS сайт және WebGPU қолдайтын браузер қажет. Анықтамалар қолжетімді.',reference:'Анықтама режимі · AI әлі қосылмаған',label:'AI жауабы (тексерілмеген)'},
    ru:{load:'✦ Запустить AI',retry:'Повторить загрузку',intro:'AI в браузере · Первая загрузка большого объёма. Рекомендуется Wi-Fi.',loading:'Загрузка модели AI',active:'✓ AI готов · Работает в браузере',failed:'Не удалось загрузить AI. Проверьте интернет и память устройства.',unsupported:'Для AI нужен HTTPS и браузер с WebGPU. Справки доступны.',reference:'Справочный режим · AI ещё не запущен',label:'Ответ AI (не проверен)'},
    en:{load:'✦ Start AI',retry:'Retry download',intro:'In-browser AI · Large first-time download. Wi-Fi recommended.',loading:'Downloading AI model',active:'✓ AI ready · Runs in your browser',failed:'AI could not load. Check your connection and device memory.',unsupported:'AI requires HTTPS and a WebGPU browser. References remain available.',reference:'Reference mode · AI not started yet',label:'AI response (unverified)'}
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
    get('status').textContent=status==='ready'?(modelState==='ready'?'':modelCopy[lang()].reference):(c[status]||'');
    refreshModel();
    get('suggestions').replaceChildren(...c.examples.map(example=>{const b=document.createElement('button');b.type='button';b.textContent=example;b.disabled=pending;b.onclick=()=>submit(example);return b}));
  }
  function open(value){get('panel').hidden=!value;get('launch').setAttribute('aria-expanded',String(value));(value?get('input'):get('launch')).focus()}
  function bubble(message,role){const b=document.createElement('div');b.className='hai-message';b.dataset.role=role;b.textContent=message;get('log').append(b);get('log').scrollTop=get('log').scrollHeight}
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
    let answer,reference=localAnswer(q,l);
    const found=reference!==copy[l].unknown;
    const asksDate=/(?:^| )(кашан|кай жылы|кай жылда|кай куни|кай гасыр|когда|в каком году|какого числа|when|what year|what date|which year|which century)(?: |$)/u.test(norm(q));
    if(found){
      status='ready';
      bubble(reference,'assistant');
    }else if(modelState==='ready'&&!asksDate){
      try{
        const generated=await window.tarihWebLLM.answer({question:q,language:l,history:[],reference:''});
        if(id===generation){answer=generated;status='online'}
      }catch(err){console.warn('History AI inference rejected',err);if(id===generation)status='offline'}
    }else status='ready';
    if(id!==generation)return;
    if(!found){if(answer)bubble(modelCopy[l].label+':\n\n'+answer,'assistant');else bubble(copy[l].unknown,'assistant')}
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
