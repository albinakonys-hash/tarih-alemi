(() => {
'use strict';
const key='tarih-achievements-v1';
const $=id=>document.getElementById(id);
const lang=()=>{const l=window.historyLanguage?.()||document.documentElement.lang;return ['kk','ru','en'].includes(l)?l:'kk'};


const copy={
kk:{achievements:'Жетістіктер',title:'Менің жетістіктерім',lead:'Викторинаны аяқтап, дұрыс жауаптарыңыз үшін ұпай жинаңыз. Жаңа деңгейлер мен сертификат ашыңыз.',points:'Жалпы ұпай',attempts:'Аяқталған викторина',level:'Деңгей',levels:['Ізденуші','Зерттеуші','Тарих білгірі','Тарих шебері'],next:'Келесі деңгейге дейін',remaining:'ұпай қалды',max:'Ең жоғары деңгей ашылды!',quiz:'Викторинаға өту →',cert:'Виртуалды сертификат',locked:'Сертификат 15 ұпай жиналғанда ашылады.',unlocked:'Сертификатыңыз дайын! Қаласаңыз, есіміңізді енгізіп, PDF ретінде сақтаңыз.',name:'Есіміңіз (міндетті емес)',guest:'Тарих зерттеушісі',print:'PDF сақтау / басып шығару',awarded:'Тарих бойынша білімін шыңдап,',earned:'ұпай жинағаны үшін марапатталады.',stamp:'Оқу жобасының виртуалды сертификаты. Ресми құжат емес.',note:'Әр аяқталған викторинадағы әр дұрыс жауап — 1 ұпай. Қайта ойнауға болады. Нәтиже тек осы браузерде сақталады; құрылғылар арасында көшірілмейді.',saved:'Осы викторинадан қосылды:',total:'Жалпы:',error:'Браузерде сақтау мүмкін болмады. Ұпай осы бет жабылғанда жоғалуы мүмкін.'},
ru:{achievements:'Достижения',title:'Мои достижения',lead:'Завершайте викторины, получайте баллы за верные ответы и открывайте новые уровни и сертификат.',points:'Всего баллов',attempts:'Завершено викторин',level:'Уровень',levels:['Новичок','Исследователь','Знаток истории','Мастер истории'],next:'До следующего уровня',remaining:'баллов',max:'Достигнут высший уровень!',quiz:'Перейти к викторине →',cert:'Виртуальный сертификат',locked:'Сертификат откроется при достижении 15 баллов.',unlocked:'Сертификат готов! При желании введите имя и сохраните в PDF.',name:'Ваше имя (необязательно)',guest:'Исследователь истории',print:'Сохранить PDF / печать',awarded:'Награждается за изучение истории и получение',earned:'баллов.',stamp:'Виртуальный сертификат учебного проекта. Не официальный документ.',note:'За каждый верный ответ в завершённой викторине начисляется 1 балл. Можно играть повторно. Результаты сохраняются только в этом браузере, без синхронизации.',saved:'Получено за викторину:',total:'Всего:',error:'Хранилище недоступно. Баллы могут исчезнуть после закрытия страницы.'},
en:{achievements:'Achievements',title:'My achievements',lead:'Finish quizzes, earn points for correct answers and unlock levels and a certificate.',points:'Total points',attempts:'Quizzes completed',level:'Level',levels:['Explorer','Researcher','History expert','History master'],next:'Until the next level',remaining:'points left',max:'Highest level unlocked!',quiz:'Go to quiz →',cert:'Virtual certificate',locked:'The certificate unlocks at 15 points.',unlocked:'Your certificate is ready! Optionally enter a name and save it as a PDF.',name:'Your name (optional)',guest:'History explorer',print:'Save PDF / print',awarded:'Awarded for studying history and earning',earned:'points.',stamp:'Virtual certificate from an educational project. Not an official credential.',note:'Each correct answer in a completed quiz earns 1 point. You can replay. Progress is saved only in this browser, without device syncing.',saved:'Points earned:',total:'Total:',error:'Storage is unavailable. Points may disappear when you close this page.'}
};
let memory={points:0,attempts:0},storageOK=true,last=null;
function read(){try{const raw=localStorage.getItem(key);if(raw){const p=JSON.parse(raw);memory={points:Math.max(0,Math.floor(Number(p.points)||0)),attempts:Math.max(0,Math.floor(Number(p.attempts)||0))};}}catch{storageOK=false}return {...memory}}
function record(score,total){const p=read();const n=Math.max(0,Math.min(Math.floor(Number(score)||0),Math.floor(Number(total)||0)));memory={points:p.points+n,attempts:p.attempts+1};try{localStorage.setItem(key,JSON.stringify(memory));storageOK=true}catch{storageOK=false}last=n;refresh();return {...memory}}
window.historyAchievements={record,read};
const levels=[0,5,10,15];
function levelOf(points){return levels.reduce((r,x,i)=>points>=x?i:r,0)}
const app=$('ha-app'),page=document.body.dataset.historyPage;
function label(el,c){el.querySelectorAll('[data-ha]').forEach(e=>{if(c[e.dataset.ha])e.textContent=c[e.dataset.ha]})}
if(page==='achievements'&&app){
app.innerHTML='<section class="ha-page" id="ha-achievement-page"><h1 data-ha="title"></h1><p class="lead" data-ha="lead"></p><div class="ha-stats"><div class="ha-tile"><small data-ha="points"></small><strong id="ha-points">0</strong></div><div class="ha-tile"><small data-ha="attempts"></small><strong id="ha-attempts">0</strong></div><div class="ha-tile"><small data-ha="level"></small><strong id="ha-level"></strong></div></div><div class="ha-panel"><div class="ha-row"><strong id="ha-level-next"></strong></div><div class="ha-progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" id="ha-progress"><span id="ha-bar"></span></div><a class="ha-link" href="index.html#quiz" data-ha="quiz"></a><p class="ha-note" data-ha="note"></p><p id="ha-storage" class="ha-note" role="status"></p></div><div class="ha-panel" style="margin-top:20px"><h2 data-ha="cert"></h2><p id="ha-cert-state"></p><div id="ha-cert-form" hidden><div class="ha-row"><label for="ha-name" data-ha="name"></label><input id="ha-name" type="text" maxlength="70" autocomplete="off"></div><div class="ha-certificate" id="ha-certificate"><div class="ha-medal" aria-hidden="true">✦</div><p>ТАРИХ ӘЛЕМІ</p><h2 data-ha="cert"></h2><strong id="ha-cert-name"></strong><p><span data-ha="awarded"></span> <b id="ha-cert-points"></b> <span data-ha="earned"></span></p><p id="ha-cert-date"></p><p class="ha-note" data-ha="stamp"></p></div><button class="ha-button" id="ha-print" type="button" data-ha="print"></button></div></div></section>';
$('ha-name').addEventListener('input',()=>{$('ha-cert-name').textContent=$('ha-name').value.trim()||copy[lang()].guest});
$('ha-print').addEventListener('click',()=>{if(read().points>=15)window.print()});
}
function refresh(){
const c=copy[lang()];document.querySelectorAll('[data-ha]').forEach(el=>{if(c[el.dataset.ha])el.textContent=c[el.dataset.ha]});
const p=read(),l=levelOf(p.points);
if($('ha-quiz-update')&&last!==null)$('ha-quiz-update').textContent=c.saved+' '+last+' · '+c.total+' '+p.points+(!storageOK?' · '+c.error:'');
if(page==='achievements'&&app){
$('ha-points').textContent=p.points;$('ha-attempts').textContent=p.attempts;$('ha-level').textContent=(l+1)+'. '+c.levels[l];
const progress=l===3?100:Math.round(100*(p.points-levels[l])/(levels[l+1]-levels[l]));
$('ha-bar').style.width=progress+'%';$('ha-progress').setAttribute('aria-valuenow',progress);
$('ha-level-next').textContent=l===3?c.max:c.next+': '+(levels[l+1]-p.points)+' '+c.remaining;
$('ha-cert-state').textContent=p.points>=15?c.unlocked:c.locked;$('ha-cert-form').hidden=p.points<15;
$('ha-cert-name').textContent=$('ha-name').value.trim()||c.guest;$('ha-cert-points').textContent=p.points;$('ha-cert-date').textContent=new Date().toLocaleDateString(lang()==='kk'?'kk-KZ':lang()==='ru'?'ru-RU':'en-GB');$('ha-storage').textContent=storageOK?'':c.error;
}

}
document.addEventListener('history-language-change',refresh);
window.addEventListener('pageshow',refresh);window.addEventListener('storage',e=>{if(e.key===key)refresh()});
refresh();
})();
