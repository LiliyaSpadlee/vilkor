"use strict";
// Память сайта ограничена номерами моделей, последней задачей и настройками.
const storeKey='vilkor:preferences-v1';
function readPreferences(){
  let input;
  try {input=JSON.parse(localStorage.getItem(storeKey)||'{}')}catch{}
  const profile={enabled:input?.enabled!==false,large:input?.large===true,contrast:input?.contrast===true,recent:[],task:null};
  if(profile.enabled){
    if(Array.isArray(input?.recent))profile.recent=[...new Set(input.recent.filter(n=>Number.isInteger(n)&&byId(n)))].slice(0,4);
    if(Number.isInteger(input?.task)&&tasks[input.task])profile.task=input.task;
  }
  return profile;
}
let pref=readPreferences();
function savePreferences(){
  try{localStorage.setItem(storeKey,JSON.stringify(pref))}catch{}
}
function setReading(){
  document.documentElement.classList.toggle('read-large',pref.large);
  document.documentElement.classList.toggle('read-contrast',pref.contrast);
}
function rememberTask(t){
  if(!pref.enabled||!Number.isInteger(t)||!tasks[t])return;
  pref.task=t;
  savePreferences()
}
function noteActivity(){
  if(!pref.enabled)return;
  if(page==='product'&&byId(param)){
    const p=byId(param);
    pref.recent=[p.id,...pref.recent.filter(id=>id!==p.id)].slice(0,4);
    if(pref.task!=null&&!p.ts.includes(pref.task))pref.task=null;
    savePreferences();
  }
  if(page==='task'&&param)rememberTask(+param);
  if(['catalog','search'].includes(page)&&query.has('task'))rememberTask(+query.get('task'));
}
const personalized=()=>pref.enabled&&(pref.recent.length>0||pref.task!=null);
function recentSection(){
  if(!personalized())return '';
  const cards=pref.recent.map(byId).filter(Boolean).map(p=>`<a class="recentLink" href="#product/${p.id}">
    ${photo(p.photos[0])}<div><b>${p.name}</b><span>от ${money(p.price)}</span></div>${ic('next',18)}</a>`).join('');
  return `<section id="recent" aria-labelledby="lastTitle"><div class="row heading">
    <h2 id="lastTitle">${cards?'Вы смотрели':'Продолжить подбор'}</h2>
    <button class="link viewSettings" data-view>${ic('filter',18)}Настроить</button>
    </div><div class="recentList" aria-label="Последние модели">${cards}</div>
    ${pref.task==null?'':`<a class="continue" href="#catalog?task=${pref.task}">${ic('history',18)}<span>${cards?'Продолжить подбор по задаче «'+tasks[pref.task][0]+'»':tasks[pref.task][0]}</span>${ic('right',18)}</a>`}
    </section>`;
}
function personalSuggestions(){
  const viewed=pref.recent.map(byId).filter(Boolean);
  if(!pref.enabled||(!viewed.length&&pref.task==null))return section('Популярные модели',cards(products.filter(p=>p.hit)),`<a class="link" href="#compare">${ic('compare')}Сравнение</a>`);
  let sample=products.filter(p=>!pref.recent.includes(p.id)&&(pref.task==null||p.ts.includes(pref.task)));
  const rank=p=>viewed.reduce((sum,last,i)=>sum+(
    (p.cat===last.cat?10:0)+(p.e===last.e?4:0)+
    (p.ts.some(t=>last.ts.includes(t))?2:0)+3/(1+Math.abs(p.c-last.c))
    +1/(1+Math.abs(p.h-last.h)))/(i+1),p.stock*.5+p.hit*.4);
  if(!sample.length)sample=products.filter(p=>p.ts.includes(pref.task));
  sample.sort((a,b)=>rank(b)-rank(a));
  const title=pref.task!=null?'Для задачи «'+tasks[pref.task][0]+'»':'Похожие на '+viewed[0].name;
  const rec=sample.slice(0,4);
  return `<section class="block picks"><div class="row heading"><h2>${title}</h2>${toAll}</div>
    <p>${pref.task!=null?'Подборка по условиям работы, которые вы выбрали.':'Учитываем тип техники и грузоподъёмность моделей, которые вы открывали.'}</p>
    <div class="cards n${rec.length}">${rec.map(card).join('')}</div>
  </section>`;
}
function relevantArticles(){
  if(!personalized())return articles.slice(0,3);
  const el=byId(pref.recent[0]);
  const keys=pref.task===1||pref.task===2||el?.cat===6||el?.cat===7?[4,0,3]:pref.task===3||pref.task===4||el?.e===0?[1,7,2]:[0,1,3];
  return keys.map(n=>articles[n]);
}
function showPreferences(){
  if(advisor.open)advisor.close();
  const choice=(k,title,details)=>`<label class="prefRow"><span><strong>${title}</strong><small>${details}</small></span><input type="checkbox" role="switch" data-pref="${k}" ${pref[k]?'checked':''}></label>`;
  openDialog('Вид сайта и история',`
    ${choice('large','Крупный текст','Увеличить текст, подписи и параметры техники.')}
    ${choice('contrast','Высокий контраст','Сделать текст и границы элементов заметнее.')}
    ${choice('enabled','Персональные рекомендации','Показывать на главной последние четыре модели и подборку по вашим интересам. При отключении история удалится.')}
    <div class="prefFoot"><p>История хранится в этом браузере. Очистка не затрагивает список сравнения.</p>
    <button class="btn soft" data-purge ${pref.recent.length||pref.task!=null?'':'disabled'}>Очистить историю</button>
    <button class="btn orange" data-close>Готово</button></div>`,'prefsDialog');
}
function clearProfile(){
  pref.recent=[];pref.task=null;
  savePreferences();
  if($('.prefsDialog [data-purge]')){
    const button=$('[data-purge]',dlg);button.disabled=true;button.textContent='История очищена';
  }
  if(page==='home'){
    const y=scrollY;selected=0;collapsed=isMob();main.innerHTML=home();bar();window.scrollTo(0,Math.min(y,document.documentElement.scrollHeight-innerHeight))
  }
}
dlg.addEventListener('change',ev=>{
  const key=ev.target.dataset.pref;
  if(!['enabled','contrast','large'].includes(key))return;
  pref[key]=ev.target.checked;
  if(key==='enabled'&&!pref.enabled)clearProfile();
  setReading();savePreferences()
});
dlg.addEventListener('click',ev=>{if(ev.target.closest('[data-purge]'))clearProfile()});
const faqNode=$('#questions');
$$('summary',faqNode).forEach(el=>el.insertAdjacentHTML('beforeend',ic('plus')));
const questionHTML=faqNode.outerHTML;
const baseSchema=JSON.parse($('#facts').textContent);
const baseDescription=$('meta[name=description]').content;
function questionBlock(){
  return questionHTML.replace('</h2>',`</h2><button data-assist class="askFaq">${ic('chat',21)}Спросить помощника</button>`)
}
function refreshMetadata(){
  const product=page==='product'?byId(param):null;
  const currentTitle=$('h1',main)?.textContent||'ВИЛКОР';
  let desc=page==='home'?baseDescription:currentTitle+'. Подбор и поставка складской техники HELI в Уфе. '+phone;
  let structured=baseSchema;
  if(page!=='home'){
    let entity={'@type':'WebPage',name:currentTitle,description:desc,inLanguage:'ru-RU'};
    if(product){
      desc=product.kind+' '+product.name+'. '+product.use;
      entity={'@type':'Product',name:product.name,brand:{'@type':'Brand',name:'HELI'},model:product.code,category:product.kind,description:desc,
        additionalProperty:specs(product).slice(0,4).map(([name,value])=>({'@type':'PropertyValue',name,value}))};
    }else if(page==='article'&&articles[param]){
      const a=articles[param];desc=longReads[param].split('\n')[0].slice(0,180);
      entity={'@type':'Article',headline:a[0],wordCount:longReads[param].split(/\s+/).length,articleSection:a[1],inLanguage:'ru-RU',description:desc}
    }
    structured={'@context':'https://schema.org','@graph':[baseSchema['@graph'][0],entity]}
  }
  $('#facts').textContent=JSON.stringify(structured);
  $('meta[name=description]').content=desc;
  $('meta[property="og:description"]').content=desc;
  $('meta[property="og:title"]').content=document.title
}

// Панель диалога. Содержимое чата существует только до перезагрузки этой вкладки.
const advisor=$('#advisor'), adLog=$('#adLog'), adOptions=$('#adOptions'), adScroll=$('#adScroll'), adInput=$('#adInput'), adSend=$('.ad-send'), chatButton=$('#openChat');
const adIcon=`<span class="ad-mark" aria-hidden="true">${ic('chat',27)}</span>`;
chatButton.innerHTML=adIcon+'<span>Чат 24/7</span>';
chatButton.title='Чат с помощником 24/7';
chatButton.hidden=false;
$('.ad-head').innerHTML=`${adIcon}<div class="ad-heading"><h2 id="advisorName">Помощник ВИЛКОР</h2><p>Чат-бот на связи 24/7</p></div>
 ${icon('restart','Начать заново','data-bot="restart"')+icon('close','Закрыть чат','data-hide-chat')}`;
adSend.innerHTML=ic('send',22);
const blankState=()=>({q:new URLSearchParams(),step:'',focus:0,results:[],started:false,place:''});
let chat=blankState();
const control=(key,label,emphasis='')=>`<button type="button" class="ad-option ${emphasis}" data-bot="${esc(key)}">${esc(label)}</button>`;
const suggestions=(...choices)=>choices.map(([key,label,style])=>control(key,label,style)).join('');
const goLink=(url,label,primary=false)=>`<a class="ad-option ${primary?'prominent':''}" href="${esc(url)}">${esc(label)} ${ic('right',16)}</a>`;
const adRequest=(kind,label,id=0,style='prominent')=>control('form:'+kind+':'+id,label,style);
const adBack=()=>control('menu','В начало');
const adStart=()=>control('match','Подобрать технику','prominent');
const adTitle=()=>page==='product'&&byId(param)?byId(param):null;
function adjustLauncher(){
  const compact=page!=='home'||scrollY>56||compared.length>0||innerWidth<1850;
  chatButton.classList.toggle('compact',compact);
}
window.addEventListener('scroll',adjustLauncher,{passive:true});
window.addEventListener('resize',adjustLauncher,{passive:true});
function showAssistant(topic){
  if(dlg.open)dlg.close();
  if(!advisor.open)advisor.showModal();
  chatButton.setAttribute('aria-expanded','true');
  if(!chat.started)welcome();
  else if(chat.place!==location.hash){
    $('.ad-context',adOptions)?.remove();
    const item=adTitle();
    if(item){chat.step='';chat.focus=item.id;chat.results=[item.id];chat.q=new URLSearchParams();adOptions.innerHTML=control('price','Цена и наличие')+control('test','Тест-драйв')+control('match','Новый подбор')}
    if(item)adOptions.insertAdjacentHTML('afterbegin',control('model:'+item.id,'Обсудить '+item.name,'ad-context prominent'));
    else if(page==='testdrive')adOptions.insertAdjacentHTML('afterbegin',control('test','Модели для тест-драйва','ad-context prominent'));
    else if(page==='catalog'&&query.size)adOptions.insertAdjacentHTML('afterbegin',control('listing','Помочь с выбором в каталоге','ad-context prominent'));
    chat.place=location.hash;
    adScroll.scrollTop=adScroll.scrollHeight;
  }
  if(topic)actOnChat(topic,'Мой вопрос');
  if(!isMob())adInput.focus({preventScroll:true});
  fitEntry();
}
advisor.addEventListener('close',()=>chatButton.setAttribute('aria-expanded','false'));
function welcome(){
  const p=adTitle();
  const firstText=p?'Вы смотрите '+p.name+'. Могу рассказать о модели, подобрать похожую или помочь с заявкой.':'Подберу технику по весу груза и высоте подъёма. Ещё могу подсказать цену и условия покупки.';
  let direct=p?['model:'+p.id,'Обсудить '+p.name,p.photos[0]]:
    page==='testdrive'?['test','Техника для тест-драйва','p0_0']:
    page==='compare'&&compared.length>=2?['mine','Сравнить выбранные модели',byId(compared[0]).photos[0]]:
    page==='task'&&!collapsed?['job:'+selected,'Подбор по вашей задаче','p6_0']:
    page==='catalog'&&query.size?['listing','По моим фильтрам','p3_1']:
    ['match','Подобрать технику','p0_0'];
  chat.place=location.hash;chat.step='';chat.focus=p?.id||0;
  chat.results=p?[p.id]:[];chat.q=new URLSearchParams();
  // Активные фильтры каталога применяются только по кнопке «По моим фильтрам».
  const items=[
    [direct[0]==='match'?'price':'match',direct[0]==='match'?'Цены и наличие':'Подобрать технику','search'],
    ['delivery','Доставка и оплата','truck'],
    [page==='testdrive'?'price':'test',page==='testdrive'?'Цены и наличие':'Тест-драйв',page==='testdrive'?'search':'check'],
    ['service','Гарантия и сервис','shield'],['lease','Лизинг','percent'],['contacts','Контакты','phone']
  ];
  adLog.innerHTML=`<div class="welcome"><h3>Здравствуйте!</h3><p>${esc(firstText)}</p></div>`;
  adOptions.innerHTML=`<button class="ad-promo" data-bot="${direct[0]}"><span>${esc(direct[1])} ${ic('right',19)}</span>${photo(direct[2],'','',true)}</button>
    <div class="ad-topics">${items.map(([act,label,img])=>`<button data-bot="${act}">${ic(img,20)}<span>${label}</span></button>`).join('')}</div>
    <p class="ad-example">Можно спросить своими словами. Например, «Нужен погрузчик на 2 т до 3 млн рублей».</p>`;
  adScroll.scrollTop=0;
}
function newChat(){
  chat=blankState();adInput.value='';fitEntry();$('#adStatus').textContent='Начат новый диалог';welcome();
}
function fitEntry(){
  adInput.style.height='auto';
  adInput.style.height=Math.min(100,Math.max(28,adInput.scrollHeight))+'px';
  adSend.disabled=!adInput.value.trim()
}
function adAsk(text){
  if(!chat.started)adLog.replaceChildren();
  chat.started=true;
  const msg=document.createElement('div');msg.className='ad-user';msg.textContent=text.replace(/(\d) (?=млн|₽|т\b|кг|[тм](?:[ .,?!]|$))/g,'$1\u00a0');adLog.append(msg);
  adOptions.replaceChildren();
  while(adLog.childElementCount>40)adLog.firstElementChild.remove();
}
function adReply(text,choices='',content=''){
  const group=document.createElement('div');group.className='ad-reply';
  const bubble=document.createElement('div');bubble.className='ad-bubble';bubble.textContent=text;
  group.append(bubble);
  if(content)group.insertAdjacentHTML('beforeend',content);
  adLog.append(group);
  adOptions.innerHTML=choices;
  $('#adStatus').textContent=group.textContent;
  requestAnimationFrame(()=>{
    if(!advisor.open||!group.isConnected)return;
    const top=group.offsetTop-13;
    adScroll.scrollTop=Math.min(top,adScroll.scrollHeight-adScroll.clientHeight)
  });
}
function hitPreview(p){
  return `<a href="#product/${p.id}" class="ad-result">
    ${photo(p.photos[0],'','',true)}
    <div><b>${esc(p.name)}</b><span>${format(p.c)} т, подъём ${format(p.h)} м</span>
      <strong>от ${money(p.price)}</strong> <em class="${p.stock?'ready':''}">${p.stock?'В наличии':'Под заказ'}</em></div>${ic('next',16)}</a>`;
}
function showItems(list){
  return `<div class="ad-results">${list.map(hitPreview).join('')}</div>`
}
function finishOptions(){return control('match','Новый подбор')+control('contacts','Связаться с нами')}
function askPlace(){
  chat.q=new URLSearchParams();chat.step='place';chat.focus=0;chat.results=[];
  adReply('Где и как будет работать техника? Можно выбрать вариант или сразу написать вес груза, высоту подъёма и бюджет.',suggestions(
    ['indoor','Внутри склада'],['job:2','Узкие проходы'],['job:4','На улице'],['job:1','Высокие стеллажи'],['job:3','Тяжёлые грузы'],['job:0','Перемещение паллет'],['job:5','Сборка заказов'],['anyplace','Пока не знаю']
  ))
}
function askWeight(){
  chat.step='capacity';
  adReply('Сколько весит самый тяжёлый груз вместе с поддоном? Можно указать вес в тоннах или килограммах.',suggestions(['kg:1.5','1,5 т'],['kg:2','2 т'],['kg:3','3 т'],['kg:5','5 т'],['kg:8','8 т'],['kg:skip','Пока не знаю']))
}
function askLift(){
  chat.step='height';
  adReply('На какую высоту нужно поднимать груз?',suggestions(['lift:0.2','Только перевозить'],['lift:3','3 м'],['lift:4.5','4,5 м'],['lift:6','6 м'],['lift:8','8 м'],['lift:skip','Любая высота']))
}
function askBudget(){
  chat.step='budget';
  adReply('Какой бюджет заложить на технику? Напишите сумму в рублях или выберите верхнюю границу.',suggestions(['price:2000000','До 2 млн ₽'],['price:3000000','До 3 млн ₽'],['price:4000000','До 4 млн ₽'],['price:6000000','До 6 млн ₽'],['price:skip','Без ограничений','prominent']))
}
function pickTask(n){
  chat.q=new URLSearchParams({task:String(n)});
  rememberTask(n);chat.focus=0;chat.results=[];askWeight()
}
function explainProduct(p){
  chat.step='';chat.focus=p.id;chat.results=[p.id];chat.q=new URLSearchParams();
  const test=p.testDrive?adRequest('test','Записаться на тест-драйв',p.id):control('test','Другие модели для показа');
  adReply(p.kind+' '+p.name+'. '+p.use+' '+p.feature,
   adRequest('price','Узнать цену',p.id)+test+control('options','Комплектация')+control('related','Похожие модели')+adBack(),showItems([p]))
}
function compareSummary(list){
  if(list.length<2){
    adReply('Назовите две модели, например CPD25 и CPD30. Можно также отметить их в каталоге галочкой «Сравнить».',goLink('#catalog','В каталог',true)+adBack());return
  }
  chat.step='';chat.focus=0;chat.results=list.map(p=>p.id);
  const a=list[0],b=list[1],delta=Math.abs(a.price-b.price);
  let text=a.code+' и '+b.code+'. ';
  text+=delta?(a.price<b.price?a.code:b.code)+' дешевле на '+money(delta)+' в базовой комплектации. ':'У обеих моделей одинаковая базовая цена. ';
  text+=a.c===b.c?'Номинальная грузоподъёмность одинаковая.':(a.c>b.c?a.code:b.code)+' рассчитан на больший номинальный груз.';
  adReply(text,control('compare','Открыть сравнение','prominent')+adRequest('quote','Получить КП по моделям')+adBack(),showItems(list))
}
function selectedMachines(){
  return chat.results.map(byId).filter(Boolean)
}
function mergeCompared(){
  const ids=[...new Set([...compared,...chat.results])];
  if(ids.length>4){
    adReply('В таблице уже есть другие машины. Оставил ваш список без изменений. Уберите лишние модели, чтобы сравнить до четырёх сразу.',goLink('#compare','Открыть список',true)+control('compare','Добавить ещё раз')+adBack());return
  }
  compared=ids;persist();goal('compare_click');advisor.close();navigate('compare')
}
function recommend(){
  chat.step='';
  const q=chat.q, list=assistantProducts(q), best=list.slice(0,3);
  chat.results=best.map(p=>p.id);chat.focus=best.length===1?best[0].id:0;
  if(q.has('task'))rememberTask(+q.get('task'));
  const summary=filterSummary(q);
  const url='#catalog'+qstr(q);
  if(!best.length){
    const relax=[];
    const possible=[['stock','Включить под заказ'],['budget','Без ограничения цены'],['engine','Любой двигатель'],['cat','Другие типы техники']];
    for(const [key,label] of possible){
      if(!q.has(key))continue;
      const copy=new URLSearchParams(q);copy.delete(key);
      if(assistantProducts(copy).length)relax.push(control('omit:'+key,label));
    }
    const reason=+q.get('hmin')>Math.max(...products.map(p=>p.h))?'Такой высоты подъёма в каталоге нет.':+q.get('cmin')>Math.max(...products.map(p=>p.c))?'Для такого веса в каталоге нет техники.':'Совпадений в каталоге нет.';
    adReply(reason+' Ваши условия — '+summary+'. Можно уточнить параметры или передать их менеджеру.',adRequest('quote','Оформить запрос')+relax.join('')+control('match','Изменить параметры')+adBack());return
  }
  const short=summary?summary[0].toUpperCase()+summary.slice(1)+'. ':'';
  let text;
  if(list.length===1){
    const machine=list[0];
    const title=machine.kind.toLocaleLowerCase('ru-RU')+' '+machine.name;
    const pick=q.get('task')==='2'?'Для узких проходов':q.get('task')==='1'?'Для высоких стеллажей':'По этим параметрам';
    text=pick+' в каталоге есть '+title+'.';
    if(q.get('task')==='2'&&machine.cat===6)text+=' У него выдвижная мачта.';
    if(q.has('budget'))text+=' Базовая цена укладывается в ваш бюджет.';
  }else{
    text=short+'В каталоге '+count(list.length)+'.';
    if(list.length>3)text+=q.get('sort')==='1'?' Показываю три самых доступных.':' Вот три варианта.';
  }
  if(q.has('hmin')&&q.has('cmin')&&+q.get('hmin')>0.2)text+=' Чтобы подтвердить подъём '+format(q.get('cmin'))+' т на '+format(q.get('hmin'))+' м, нужно свериться с диаграммой нагрузок.';
  let buttons=goLink(url,list.length===1?'Показать в каталоге':'Показать '+count(list.length),true);
  if(best.length>1)buttons+=control('compare','Сравнить '+count(best.length));
  buttons+=adRequest('quote','Получить КП',0,'');
  if(!q.has('budget'))buttons+=control('budget','Указать бюджет');
  if(best.some(p=>!p.stock)&&!q.has('stock'))buttons+=control('stock','Только в наличии');
  if(best.length===1&&best[0].testDrive)buttons+=adRequest('test','Тест-драйв',best[0].id,'');
  buttons+=control('match','Новый подбор');
  adReply(text,buttons,showItems(best))
}

function answerTopic(topic,s='',model=null){
  chat.step='';
  let p=model||byId(chat.focus);
  if(model){chat.results=[model.id];chat.q=new URLSearchParams();chat.focus=model.id}
  const id=p?.id||0;
  if(topic==='contacts'){
    return adReply('Наш офис — '+address+'. Отдел продаж работает по будням с 9:00 до 18:00 по Уфе. Телефон '+phone+'. В чате автоматический помощник отвечает круглосуточно.',
      goLink(tel,'Позвонить',true)+adRequest('callback','Заказать звонок',0,'')+goLink('#contacts','Как добраться')+adBack())
  }
  if(topic==='test'){
    const text=p&&!p.testDrive?p.name+' сейчас недоступна для тест-драйва. Можно выбрать другую модель из доступных.':
      p?p.name+' доступна для тест-драйва. Модель уже выбрана в форме.':'Для показа доступно '+count(testDriveModels().length)+'. Выберите модель в форме.';
    return adReply(text+' Дату можно указать сейчас или согласовать с менеджером позже.',
     adRequest('test',p&&!p.testDrive?'Выбрать другую модель':'Записаться на тест-драйв',p?.testDrive?id:0)+goLink('#testdrive','Все модели для показа')+adBack())
  }
  if(topic==='price'){
    if(p)return adReply('Для '+p.name+' базовая цена от '+money(p.price)+'. '+(p.stock?'Машина в наличии.':'Машина под заказ.')+' Стоимость с учётом комплектации и доставки можно запросить у менеджера.',adRequest('price','Узнать цену',p.id)+control('options','Комплектация')+adBack(),showItems([p]));
    if(chat.results.length>1)return adReply('Цены указаны за базовую комплектацию. Наличие показано у каждой модели.',adRequest('quote','Запросить предложение')+control('compare','Сравнить')+adBack(),showItems(selectedMachines()));
    chat.step='lookup';
    return adReply('Какая модель вас интересует? Напишите её обозначение, например CPD25, или выберите тип техники.',suggestions(['type:0','Дизельные'],['type:1','Электрические'],['type:3','Газобензиновые'],['type:2','Для склада'],['stock','Всё в наличии'])+adBack())
  }
  if(topic==='quote')return adReply('Откройте заявку и проверьте параметры. При желании добавьте комментарий о грузе или месте работы.',adRequest('quote','Оформить заявку',id)+adBack());
  if(topic==='lease'||topic==='delivery'||topic==='service'){
    const [url,n]=topic==='lease'?['leasing',/рассроч/.test(s)?1:/обмен|trade|трейд/.test(s)?2:0]:topic==='delivery'?['delivery',/срок|когда|долго/.test(s)?1:/оплат/.test(s)?2:0]:['service',/запчаст|детал/.test(s)?2:/гарант/.test(s)?0:1];
    const section=abouts[url];
    let response=section[5][n][1];
    if(topic==='delivery'&&n===0)response=section[2]+' '+response;
    if(topic==='lease'&&n===0)response='Для расчёта нужны модель, срок и аванс. '+response;
    return adReply(response,adRequest(topic,section[3],id)+goLink('#'+url,'Подробнее')+adBack());
  }
}
function resolveQuestion(raw){
  const phase=chat.step,parsed=assistantData(raw,phase);
  const {s,fields,remove}=parsed;
  const models=modelKeys(s),p=models[0],inContext=p||byId(chat.focus);
  if(/^(начать заново|сброс|начать сначала|очистить чат|сначала)$/.test(s))return newChat();
  if(/^(здравствуйте|здравствуй|привет|добрый (?:день|вечер)|доброе утро|приветствую|меню|помощь|что ты умеешь)$/.test(s))return adReply('Здравствуйте! Опишите задачу или выберите тему. Я подбираю модели из каталога ВИЛКОР и отвечаю на вопросы об условиях покупки.',adStart()+control('price','Цены и наличие')+control('test','Тест-драйв')+control('contacts','Контакты'));
  if(/^(спасибо|благодарю|большое спасибо|спасибо большое|понятно)$/.test(s))return adReply('Пожалуйста! Если появятся ещё вопросы о технике, пишите.',adBack()+goLink('#catalog','В каталог'));
  if(/^(ты кто|кто ты|ты (?:бот|человек|ии)|вы (?:робот|бот))/.test(s))return adReply('Я автоматический помощник ВИЛКОР. Подбираю технику по каталогу и отвечаю по материалам сайта. Сотрудники отдела продаж доступны в рабочее время.',adStart()+control('contacts','Контакты'));
  if(/сравни|сравнен|чем отлич|разниц/.test(s)&&(!/ричтр|штабел/.test(s)||models.length>0))return compareSummary(models.length>=2?models.slice(0,4):compared.length>=2?compared.map(byId):selectedMachines());
  if(/тест[ -]?драйв|показ(?:ать технику на|а |у | машины| погрузчика)|демонстрац|попробовать|записаться/.test(s))return answerTopic('test',s,p);
  if(/телефон|позвон|контакт|соедини|перезвон|связаться|контакты|время работы|режим|адрес|офис|находитесь|расположены|где (?:ваш|вас|находится|находятся|найти)|как (?:добраться|проехать|доехать)|когда (?:открыт|закрыв|работаете)|час[ыа] работы|до скольки|график работы|сколько работаете|где вы|человек|оператор|живой менеджер|связь с менеджер/.test(s))return answerTopic('contacts',s);
  if(/гаранти|сервис|ремонт|обслужив|запчаст/.test(s))return answerTopic('service',s,p);
  if(/лизинг|рассроч|обмен|трейд|trade/.test(s))return answerTopic('lease',s,p);
  if(/достав|привез|отправляете|оплат/.test(s))return answerTopic('delivery',s,p);
  if(/заявк|предложени|(?:^| )кп(?: |$)|менеджер/.test(s))return answerTopic('quote',s,p);
  if(/что такое рич|чем отлич.*рич|что за рич|зачем.*рич|для чего.*рич/.test(s))return adReply(baseSchema['@graph'][1].mainEntity[1].acceptedAnswer.text,goLink(catURL(6),'Ричтраки',true)+adStart());
  if(/остаточн[а-я]* груз|диаграмм[а-я]* нагруз|можно ли поднять|поднимет ли/.test(s))return adReply(baseSchema['@graph'][1].mainEntity[2].acceptedAnswer.text,adRequest('quote','Запросить проверку',inContext?.id)+adBack());
  if(inContext&&/комплектац|опци|особенност|шины|батаре|мощност|габарит|скорост|характеристик|высот[аы] подъема|сколько весит/.test(s)){
    const info=specs(inContext).slice(0,6).map(([k,v])=>k+' — '+v.toLowerCase()).join('. ')+'.';
    chat.focus=inContext.id;chat.results=[inContext.id];
    return adReply(/комплектац|опции/.test(s)?inContext.options:info+' '+inContext.options,goLink('#product/'+inContext.id,'Открыть карточку',true)+adRequest('price','Уточнить у менеджера',inContext.id,'')+adBack())
  }
  const wantsPrice=/цен[ауые]|стоит|стоимост|почем|сколько стоит|по наличию/.test(s);
  if(p){
    if(wantsPrice||/в наличии|есть ли|купить/.test(s))return answerTopic('price',s,p);
    return explainProduct(p)
  }
  if(/(?:c[pqb]|с[рп]|c[dq])[a-zа-я]{0,5}[\s-]*\d{1,4}/.test(s))return adReply('Такого обозначения нет в каталоге. Проверьте код или опишите груз, и я поищу похожую технику.',adStart()+control('price','Проверить цену'));
  if(['capacity','height','budget'].includes(phase)&&/^(пропустить|не знаю|неважно|не важно|любой|нет|позже|без ограничений|пока не знаю)$/.test(s))return actOnChat(({capacity:'kg',height:'lift',budget:'price'})[phase]+':skip','',false);
  if(fields.cmin||fields.hmin||fields.budget||fields.task!=null||fields.engine!=null||fields.cat!=null||fields.stock||remove.length||/подешев|недорог|дешевле|бюджетн/.test(s)){
    if(/новый подбор|другой вариант с нуля|начнем заново/.test(s))chat.q=new URLSearchParams();
    chat.q=combineSelection(chat.q,parsed);
    if(phase==='place'&&!fields.cmin&&!fields.hmin&&!fields.budget)return askWeight();
    if(phase==='capacity'&&!fields.hmin&&!fields.budget)return askLift();
    if(phase==='height'&&!fields.budget)return askBudget();
    return recommend()
  }
  if(wantsPrice||/наличи|прайс|сколько стоит/.test(s))return answerTopic('price',s);
  if(/подбор|подобра|подбер|выбрать|погрузчик|подскажи|нужна техника|подойдет|помоги/.test(s))return askPlace();
  if(/каталог|модели|техник/.test(s))return adReply('В каталоге '+count(products.length)+'. Можно задать вес груза, тип двигателя, высоту подъёма и цену.',goLink('#catalog','Открыть каталог',true)+adStart());
  const retry={capacity:'Укажите вес, например 1,5 т или 900 кг.',height:'Укажите высоту, например 4,5 м.',budget:'Укажите бюджет, например 3 млн ₽.'}[phase];
  adReply(retry||'Пока не удалось понять вопрос. Я могу подсказать цену, найти технику по параметрам или рассказать о доставке. Попробуйте написать «электропогрузчик на 2 т».',adStart()+control('contacts','Связаться с менеджером')+adBack())
}
function prefillAssistantForm(data){
  const form=$('#request');
  if(!form||!data)return;
  const fields=form.elements;
  for(const name of ['budget','height','capacity']){
    if(fields[name])fields[name].value=data[name]||'';
  }
  if(data.note&&fields.comment&&form.dataset.kind!=='delivery')fields.comment.value=data.note;
}
function formFromChat(type,id){
  const choice=byId(id), q=chat.q, list=selectedMachines();
  const allowTest=choice?.testDrive?choice.id:0;
  const info={models:type==='test'?'':choice?.name||list.map(p=>p.name).join(', '),task:q.get('task'),capacity:q.get('cmin'),height:q.get('hmin'),budget:q.get('budget'),note:filterSummary(q)};
  advisor.close();
  request(type,type==='test'?allowTest:id,info)
}
function actOnChat(code,label,show=true){
  const [cmd,arg,v]=code.split(':');
  if(cmd==='restart'||cmd==='menu')return newChat();
  if(cmd==='form')return formFromChat(arg,Number(v));
  if(cmd==='compare')return mergeCompared();
  if(show)adAsk(label);
  if(cmd==='match')return askPlace();
  if(cmd==='model')return explainProduct(byId(arg));
  if(cmd==='job')return pickTask(+arg);
  if(cmd==='mine')return compareSummary(compared.map(byId));
  if(cmd==='indoor'||cmd==='anyplace'){
    chat.q=new URLSearchParams(cmd==='indoor'?{engine:1}:{});return askWeight()
  }
  if(cmd==='kg'||cmd==='lift'||cmd==='price'&&arg){
    const key={kg:'cmin',lift:'hmin',price:'budget'}[cmd];
    if(arg==='skip')chat.q.delete(key);else chat.q.set(key,arg);
    if(cmd==='kg')return askLift();
    if(cmd==='lift')return askBudget();
    return recommend()
  }
  if(cmd==='listing'){chat.q=filtersForAssistant(query);return recommend()}
  if(cmd==='type'){chat.q=new URLSearchParams({cat:arg,sort:'1'});return recommend()}
  if(cmd==='budget')return askBudget();
  if(cmd==='omit'){chat.q.delete(arg);return recommend()}
  if(cmd==='stock'){chat.q.set('stock','1');return recommend()}
  if(cmd==='options'){
    const p=byId(chat.focus);
    if(p)return adReply(p.options+' Наличие опций зависит от поставки.',adRequest('price','Уточнить комплектацию',p.id)+goLink('#product/'+p.id,'К карточке')+adBack())
  }
  if(cmd==='related'){
    const p=byId(chat.focus);
    if(p){
      const others=products.filter(row=>row!==p).sort((a,b)=>Math.abs(a.c-p.c)-Math.abs(b.c-p.c)+5*((b.e===p.e)-(a.e===p.e))+6*((b.cat===p.cat)-(a.cat===p.cat))).slice(0,2);
      chat.results=[p.id,...others.map(row=>row.id)];
      return adReply('К '+p.name+' можно добавить ещё две модели для сравнения.',control('compare','Сравнить три модели','prominent')+adBack(),showItems(others))
    }
  }
  return answerTopic(cmd)
}
advisor.addEventListener('click',ev=>{
  const target=ev.target.closest('button,a');
  if(!target){
    const box=advisor.getBoundingClientRect();
    if(ev.target===advisor&&(ev.clientX<box.left||ev.clientY<box.top||ev.clientX>box.right||ev.clientY>box.bottom))advisor.close();
    return
  }
  if(target.matches('a')){
    if(!ev.ctrlKey&&!ev.metaKey&&target.hash)advisor.close();
    return
  }
  if(target.matches('[data-hide-chat]')){advisor.close();return}
  if(target.dataset.bot){
    ev.stopPropagation();
    actOnChat(target.dataset.bot,target.textContent.trim());
    if(advisor.open&&!isMob())adInput.focus({preventScroll:true})
  }
});
adInput.addEventListener('keydown',ev=>{
  if(ev.key==='Enter'&&!ev.shiftKey&&!ev.isComposing){ev.preventDefault();if(!adSend.disabled)$('#adForm').requestSubmit()}
});
adInput.addEventListener('input',fitEntry);
$('#adForm').addEventListener('submit',ev=>{
  ev.stopPropagation();ev.preventDefault();
  const text=adInput.value.trim();if(!text)return;
  adInput.value='';fitEntry();
  adAsk(text);resolveQuestion(text);
  if(isMob())adInput.blur();else adInput.focus({preventScroll:true})
});
if(window.visualViewport){
  const fitView=()=>{
    if(!isMob())return;
    advisor.style.setProperty('--openHeight',window.visualViewport.height+'px');
    advisor.style.setProperty('--offsetY',window.visualViewport.offsetTop+'px')
  };
  window.visualViewport.addEventListener('resize',fitView);
  window.visualViewport.addEventListener('scroll',fitView);
  fitView()
}
setReading();
render();
