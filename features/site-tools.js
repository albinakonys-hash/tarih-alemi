(() => {
  'use strict';
  const dict=window.historyTranslations||{};
  const languages=['kk','ru','en'];
  function read(k,f){try{return localStorage.getItem(k)||f}catch{return f}}
  function save(k,v){try{localStorage.setItem(k,v)}catch{}}
  let language=read('tarih-language','kk');
  if(!languages.includes(language))language='kk';
  const modes=['off','snow','leaves','sparkles','stars'];
  let mode=read('tarih-effect','off');
  if(!modes.includes(mode))mode='off';
  const text=(k,l=language)=>{
    if(l==='kk')return k;
    const i=l==='ru'?0:1;
    if(dict[k])return dict[k][i];
    const match=k.match(/^(\d+ · )(.+)$/);
    return match&&dict[match[2]]?match[1]+dict[match[2]][i]:k;
  };
  window.historyLanguage=()=>language;
  window.historyTranslate=text;
  const original=new WeakMap(), attrs=new WeakMap();
  const controls=document.createElement('div');
  controls.className='history-tools';
  controls.setAttribute('aria-label','Site settings');
  controls.innerHTML='<div class="history-tool-group"><span class="history-tool-label" data-label="language"></span><button type="button" data-lang="kk" lang="kk">ҚАЗ</button><button type="button" data-lang="ru" lang="ru">РУС</button><button type="button" data-lang="en" lang="en">ENG</button></div><div class="history-tool-group"><span class="history-tool-label" data-label="effects"></span><button type="button" data-effect="off"></button><button type="button" data-effect="snow"></button><button type="button" data-effect="leaves"></button><button type="button" data-effect="sparkles"></button><button type="button" data-effect="stars"></button></div>';
  const host=document.querySelector('header');
  if(document.querySelector('.hero') && host)host.append(controls);
  else if(document.querySelector('body > header') && !document.querySelector('body > header #nav'))host.append(controls);
  else {
    controls.classList.add('history-tools-static');
    const nav=document.querySelector('body > nav, body > header');
    if(nav)nav.after(controls);else document.body.prepend(controls);
  }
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
    const l=labels[language];
    controls.setAttribute('aria-label',l.language+' / '+l.effects);
    controls.querySelectorAll('[data-label]').forEach(e=>e.textContent=l[e.dataset.label]);
    controls.querySelectorAll('[data-lang]').forEach(e=>e.setAttribute('aria-pressed',e.dataset.lang===language));
    controls.querySelectorAll('[data-effect]').forEach(e=>{e.textContent=l[e.dataset.effect];e.setAttribute('aria-pressed',e.dataset.effect===mode)});
  }
  function translatePage(){
    document.documentElement.lang=language;
    const walker=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_TEXT);
    let n;
    while(n=walker.nextNode()){
      const p=n.parentElement;
      if(!p||p.closest('script,style,noscript,.history-tools,.history-particles,.history-assistant'))continue;
      if(!original.has(n))original.set(n,n.nodeValue);
      const raw=original.get(n),k=raw.trim();
      if(k)n.nodeValue=raw.replace(k,text(k));
    }
    document.querySelectorAll('[title],[placeholder],[alt],[aria-label]').forEach(el=>{
      if(el.closest('.history-tools,.history-particles,.history-assistant'))return;
      if(!attrs.has(el))attrs.set(el,{});
      const a=attrs.get(el);
      for(const name of ['title','placeholder','alt','aria-label']){
        if(!el.hasAttribute(name))continue;
        if(!(name in a))a[name]=el.getAttribute(name);
        el.setAttribute(name,text(a[name]));
      }
    });
    updateControls();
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
  controls.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;
    if(b.dataset.lang){language=b.dataset.lang;save('tarih-language',language);translatePage();document.dispatchEvent(new Event('history-language-change'))}
    if(b.dataset.effect){mode=b.dataset.effect;save('tarih-effect',mode);updateControls();animate()}
  });
  window.historyTranslatePage=translatePage;
  translatePage();animate();
})();
