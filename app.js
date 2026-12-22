"use strict";
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const main=$('main'),dlg=$('#modal'),legal=$('#legal'),isMob=()=>matchMedia('(max-width:760px)').matches;
const esc=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const paths={chat:'M20 11.5a8.5 8.5 0 0 1-8.5 8.5 10 10 0 0 1-4.1-.91L3 20.5l1.48-4.28A8.5 8.5 0 1 1 20 11.5ZM8.1 11.6h.15m3.28 0h.15m3.28 0h.15',view:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7Zm13 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0',restart:'M3 11a9 9 0 1 1 2.8 7.2M3 4v7h7',send:'M12 20V4m-7 7 7-7 7 7',box:'M3 7l9-5 9 5v10l-9 5-9-5ZM3 7l9 5 9-5M12 12v10m-5-17 9 5',history:'M4 13a8 8 0 1 0 1-5M2 4v5h5m5-2v5l3 2',search:'M20 20l-5-5 M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0',compare:'M5 20V10m7 10V4m7 16V7',grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',x:'M6 6l12 12M6 18 18 6',right:'M4 12h16m-7-7 7 7-7 7',up:'M5 19 19 5M6 5h13v13',left:'M20 12H4m7-7-7 7 7 7',prev:'m15 6-6 6 6 6',next:'m9 6 6 6-6 6',down:'m6 9 6 6 6-6',menu:'M3 6h18M3 12h18M3 18h18',pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',phone:'M6.5 3H4a2 2 0 0 0-2 2A18 18 0 0 0 19 22a2 2 0 0 0 2-2v-3l-5-2-2 2a16 16 0 0 1-7-7l2-2z',filter:'M3 7h3m5 0h10M3 17h10m5 0h3 M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',pdf:'M12 3v12M7 10l5 5 5-5M4 15v5h16v-5',sort:'M7 3v18m-4-4 4 4 4-4M17 21V3m-4 4 4-4 4 4',close:'M5 5l14 14M5 19 19 5',zoom:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',check:'m4 12 5 5L20 6',plus:'M4 12h16M12 4v16',truck:'M2 17V5h12v12H9m-6 0H2m12-9h4l4 5v4h-1m-6 0h-1M9 17a3 3 0 1 1-6 0 3 3 0 1 1 6 0m12 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0',shield:'m12 2 8 4v6q0 6-8 10-8-4-8-10V6zM8 12l3 3 5-6',percent:'M5 19 19 5M10 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0M20 17a3 3 0 1 1-6 0 3 3 0 1 1 6 0'};
const ic=(k,n=20)=>`<svg aria-hidden="true" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${k==='compare'?2.6:1.85}" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`;
const icon=(k,l,attr='',cls='')=>`<button type="button" class="icon ${cls}" aria-label="${esc(l)}" title="${esc(l)}" ${attr}>${ic(k,23)}</button>`;
const photo=(k,alt='',cls='',priority=false)=>`<img class="${cls}" src="${IMG[k]}" alt="${esc(alt)}" ${priority?'fetchpriority="high"':'loading="lazy"'} draggable="false">`;
const logo=`<a class="brand" href="#home" aria-label="Вилкор, на главную"><svg width="48" height="40" viewBox="0 0 52 42" aria-hidden="true"><path fill="#ff8019" d="M0 4h11l10 23L31 4h11L26 39H16z"/><path fill="#ff8019" d="M44.7 4h6.6L36 39h-7z"/></svg>ВИЛКОР</a>`;
const links=[['task','Подбор техники'],['conditions','Условия'],['testdrive','Тест-драйв'],['about','О компании'],['articles','Статьи'],['contacts','Контакты']];
const terms=[['service','Гарантия и сервис','shield','Обслуживание, ремонт и подбор запчастей'],['leasing','Лизинг и рассрочка','percent','Расчёт платежей и обмен старой техники'],['delivery','Доставка и оплата','truck','Доставка по Уфе, Башкортостану и России']];
const catURL=i=>'#catalog?cat='+i, catLink=i=>`<a href="${catURL(i)}">${categories[i]}</a>`;
const alink=([a,b])=>`<a href="#${a}">${b}</a>`, qBtn=(label='Получить КП',type='quote',cls='orange',id='')=>`<button type="button" class="btn ${cls}" data-request="${type}" data-model="${id}">${label}</button>`;
const allCats=[0,1,3,4,5,2,6,7,8].map(catLink).join(''),allTerms=terms.map(alink).join('');
const call=`<a href="${tel}">${phone}</a>`,catalogLink=`<a class="btn orange" href="#catalog">Перейти в каталог ${ic('right')}</a>`;
const mLink=`https://yandex.ru/maps/?text=${encodeURIComponent(address)}`;
const drop=(name,url,content,isCat=false)=>`<div class="drop ${isCat?'catdrop':''}"><a href="#${url}">${isCat?ic('grid',19):''}${name}</a><button type="button" aria-label="Открыть меню «${name}»" aria-expanded="false" data-drop>${ic('down',16)}</button><div class="submenu">${content}</div></div>`;
$('#top').innerHTML=`<div class="wrap"><a href="#contacts">${ic('pin',17)}${address}</a><span>${ic('clock',17)}${hours}</span><nav><button class="topChat" type="button" data-assist aria-haspopup="dialog" aria-controls="advisor">${ic('chat',18)}Чат 24/7</button><button data-view>${ic('view',18)}Вид сайта</button>${links.slice(3).map(alink).join('')}</nav></div>`;
$('#head').innerHTML=`<div class="wrap head">${logo}<nav>${drop('Каталог','catalog',allCats,true)}${alink(links[0])}${drop('Условия','conditions',allTerms)}${alink(links[2])}</nav><div class="tools">${icon('search','Поиск','data-search')}<a href="#compare" aria-label="Сравнение" title="Сравнение" class="icon">${ic('compare',23)}<b id="counter"></b></a><a href="${tel}" class="icon mobphone" aria-label="Позвонить">${ic('phone')}</a></div><div class="num">${call}<button type="button" data-request="callback">Заказать звонок</button></div>${qBtn()}${icon('menu','Открыть меню','data-menu','burger')}</div>`;
$('footer').innerHTML=`<div class="wrap"><div class="footgrid"><div>${logo}<p>Вилочные погрузчики и складская техника в Уфе</p></div><div><strong>Техника</strong>${[0,1,3,2,4,5].map(catLink).join('')}</div><div><strong>Покупателям</strong>${allTerms}${links.slice(2).map(alink).join('')}</div><div><strong>${call}</strong>${hours}<a href="#contacts">${address}</a>${qBtn('Получить КП')}</div></div><div class="fine"><span>© 2026 ВИЛКОР</span><button data-view>${ic('view',18)} Вид сайта и история</button><a href="#privacy">Политика конфиденциальности</a><a href="#consent">Согласие на обработку данных</a></div></div>`;
let page='home',param='',query,selected=0,slide=0,frame=0,diff=false,compared=[],draft,tid,deliveryOK=false;
try{compared=[...new Set(JSON.parse(localStorage.getItem('vilkor:compare')||'[]'))].filter(n=>Number.isInteger(n)&&byId(n)).slice(0,4)}catch{}
const count=(n,a='модель',b='модели',c='моделей')=>n+' '+(n%100>=11&&n%100<=14?c:n%10===1?a:n%10>1&&n%10<5?b:c);
const crumb=(title,mid='')=>`<nav class="crumb" aria-label="Хлебные крошки"><a href="#home">Главная</a>${mid?ic('next',14)+mid:''}${ic('next',14)}<span>${esc(title)}</span></nav>`;
const section=(title,body,more='')=>`<section class="block"><div class="row heading"><h2>${title}</h2>${more}</div>${body}</section>`;
const toAll=`<a class="link" href="#catalog">Весь каталог ${ic('right')}</a>`;
const conditionCards=()=>`<div class="trio">${terms.map(([a,b,k,d])=>`<a class="term" href="#${a}">${ic(k,31)}<h3>${b}</h3><p>${d}</p>${ic('up')}</a>`).join('')}</div>`;
const lead=()=>`<aside class="lead"><div><h2>Получите коммерческое предложение</h2><p>Укажем цену с нужной комплектацией и стоимость доставки до вашего склада.</p></div>${qBtn('Оставить заявку '+ic('right'))}</aside>`;
const slides=[
['hero','Вилочные погрузчики <br>HELI в Уфе','Подберём технику для склада или производства, доставим на объект и возьмём на обслуживание.','Смотреть каталог','#catalog','Подобрать под задачу','#task',1],
['tall','Складская техника <br>для узких проходов','Ричтраки и штабелёры для работы между стеллажами. Выберите модель под высоту полок и вес паллеты.','Смотреть модели',catURL(2),'Подобрать под задачу','#task/2',3],
['yard','Погрузчики для <br>открытых площадок','Подберём машину для лесобазы, строительной площадки или погрузки на грунте.','Смотреть модели',catURL(5),'Условия доставки','#delivery',4]];
function hero(){
 const [img,title,text,b,url,b2,url2,id]=slides[slide];
 return `${photo(img,'','scene',true)}<div class="heroCopy"><h1>${title}</h1><p>${text}</p><div class="actions"><a class="btn orange" href="${url}">${b}${ic('right')}</a><a class="btn glass" href="${url2}">${b2}</a></div></div><div class="heroNav">${icon('left','Предыдущий слайд','data-slide="-1"')}${icon('right','Следующий слайд','data-slide="1"')}<div class="dots">${slides.map((_,i)=>`<button aria-label="Слайд ${i+1}" aria-pressed="${slide===i}" data-sel="${i}"></button>`).join('')}</div></div><a class="heroModel" href="#product/${id}">${byId(id).name} ${ic('up',17)}</a>`;
}
function category(i,picId){
 const l=products.filter(p=>inCat(p,i));
 return `<a href="${catURL(i)}" class="category"><h3>${i===1?'<span class="shortElectro">Электрические погрузчики</span><span class="longElectro">Электропогрузчики</span>':categories[i]}</h3><span>от ${money(Math.min(...l.map(p=>p.price)))}</span>${photo(byId(picId).photos[0],categories[i])}<i>${ic('up',21)}</i></a>`
}
function home(){
 return `<section class="hero" aria-label="Предложения" aria-roledescription="Карусель">${hero()}</section>`
 +recentSection()
 +(personalized()?personalSuggestions():'')
 +section('Каталог техники',`<div class="categories">${category(0,1)+category(1,2)+category(2,7)+category(5,4)}</div>`,toAll)
 +(personalized()?'':personalSuggestions())
 +section('Где будет работать техника?',taskBlock())
 +section('Условия покупки',conditionCards())
 +`<section class="split block">${photo('team','Обсуждение техники на площадке')}<div><h2>Тест-драйв на вашем складе</h2><p>Проверьте, как погрузчик проходит в ворота и разворачивается между стеллажами. Согласуем модель и удобную дату демонстрации.</p><div class="actions">${qBtn('Записаться','test')}<a class="link" href="#testdrive">Подробнее ${ic('right')}</a></div></div></section>`
 +section('Полезные статьи',articleGrid(relevantArticles()),`<a href="#articles" class="link">Все статьи ${ic('right')}</a>`)+questionBlock()+lead()
}
let collapsed=false;
function taskBlock(){
 const active=collapsed&&isMob()?-1:selected;
 return `<div class="taskbox">${tasks.map(([name,h,d,img,ask],i)=>`<button class="taskBtn ${i===active?'on':''}" data-task="${i}" aria-expanded="${i===active}">${name}${ic('next')}</button>${i===active?`<article class="taskDetail">${photo(img,name)}<div><h3>${h}</h3><p>${d}</p>${page==='task'?`<p><b>Что стоит уточнить</b><br>${ask}</p>`:''}<div class="actions"><a href="#catalog?task=${i}" class="btn orange">Показать подходящие модели</a>${qBtn('Отправить задачу менеджеру','task','plain')}</div></div></article>`:''}`).join('')}</div>`;
}
const comparisonCheck=p=>`<label class="compareCheck"><input type="checkbox" data-compare="${p.id}" ${compared.includes(p.id)?'checked':''}><span>Сравнить</span></label>`;
const badges=p=>`<div class="badges"><span class="${p.stock?'stock':'order'}">${p.stock?'В наличии':'Под заказ'}</span>${p.hit?'<span class="hit">Хит</span>':''}</div>`;
const shortSpecs=p=>`<dl class="specs"><div><dt>Грузоподъёмность</dt><dd>${format(p.c)} т</dd></div><div><dt>Подъём</dt><dd>${format(p.h)} м</dd></div><div><dt>Двигатель</dt><dd>${p.drive}</dd></div><div><dt>Скорость</dt><dd>${format(p.v)} км/ч</dd></div></dl>`;
const card=p=>`<article class="card" data-id="${p.id}"><a class="cover" href="#product/${p.id}">${badges(p)}${photo(p.photos[0],p.name)}</a><div class="cardbody"><span class="kind">${p.kind}</span><h3><a href="#product/${p.id}">${p.name}</a></h3>${shortSpecs(p)}<div class="cost"><strong>от ${money(p.price)}</strong>${comparisonCheck(p)}</div><div class="cardbottom"><a class="btn soft" href="#product/${p.id}">Подробнее</a>${page==='testdrive'&&p.testDrive?qBtn('Записаться','test','orange',p.id):qBtn('Узнать цену','price','orange',p.id)}</div></div></article>`;
const cards=list=>`<div class="cards">${list.map(card).join('')}</div>`;
const qstr=q=>q.toString()?'?'+q:'';
const sorts=['Сначала хиты','Сначала дешевле','Сначала дороже','По грузоподъёмности','По высоте подъёма'];
const norm=s=>s.toLowerCase().replace(/ё/g,'е').replace(/[,]/g,'.').replace(/[\s\-‐–×]/g,'').replace(/х/g,'x');
const matches=(p,s)=>s.trim().split(/\s+/).every(t=>norm([p.name,p.kind,p.drive,p.c+' т',categories[p.cat],p.e===1?'электрический электро '+p.battery:'',p.cat===8?'рохля':'',p.cat>=6?'складская техника':'',p.e===2?'газовый бензиновый':'','хели',p.cat<6?'погрузчик вилочный':''].join(' ')).includes(norm(t)));
function filtered(q) {
 const val=k=>q.get(k),has=k=>q.has(k);
 const list=products.filter(p=>(!has('cat')||inCat(p,+val('cat')))&&(!has('task')||p.ts.includes(+val('task')))&&(!has('engine')||p.e===+val('engine'))&&(!has('stock')||p.stock)&&(!val('budget')||p.price<=Number(val('budget')))&&(!val('q')||matches(p,val('q')))&&p.c>=+(val('cmin')||0)&&p.c<=+(val('cmax')||12)&&p.h>=+(val('hmin')||0)&&p.h<=+(val('hmax')||8));
 return list.sort((a,b)=>[b.hit-a.hit,a.price-b.price,b.price-a.price,b.c-a.c,b.h-a.h][+val('sort')||0])
}
const options=(a,v,all='')=>(all?`<option value="">${all}</option>`:'')+a.map((s,i)=>`<option value="${i}" ${String(v)===String(i)?'selected':''}>${esc(s)}</option>`).join('');
const pdfButton=`<button class="link dl" data-pdf>${ic('pdf')}Скачать каталог PDF</button>`;
function filterBody(q){
 const range=(k,label,max)=>`<fieldset><legend>${label}</legend><div class="range">${['min','max'].map((m,i)=>`<label>${i?'до':'от'}<input inputmode="decimal" type="number" step="0.1" min="0" max="${max}" data-f="${k+m}" placeholder="${i?max:0}" value="${esc(q.get(k+m))}" aria-label="${label} ${i?'до':'от'}"></label>`).join('')}</div>
 <div class="ranges">${['min','max'].map((m,i)=>`<input class="slider" type="range" min="0" max="${max}" step="0.1" data-range="${k+m}" value="${esc(q.get(k+m)??(i?max:0))}" aria-label="${label} ${i?'верхняя':'нижняя'} граница">`).join('')}</div></fieldset>`;
 return `<label>Тип техники<select data-f="cat">${options(categories,q.get('cat'),'Все категории')}</select></label>
 <label>Двигатель<select data-f="engine">${options(engine.slice(0,3),q.get('engine'),'Любой двигатель')}</select></label>
 ${range('c','Грузоподъёмность, т',12)}${range('h','Высота подъёма, м',8)}
 <label>Бюджет до, ₽<input data-f="budget" type="number" step="1000" inputmode="numeric" min="0" placeholder="Без ограничений" value="${esc(q.get('budget'))}"></label>
 <label class="check"><input type="checkbox" data-f="stock" ${q.has('stock')?'checked':''}>Только в наличии</label>
 ${q.has('task')?`<label>Задача<select data-f="task">${options(tasks.map(t=>t[0]),q.get('task'),'Все задачи')}</select></label>`:''}
 <button class="btn soft" data-reset>Сбросить фильтры</button>`
}
function chips(q){
 const labels={budget:'До '+money(q.get('budget')),task:tasks[q.get('task')]?.[0],cat:categories[q.get('cat')],engine:engine[q.get('engine')],stock:'В наличии',cmin:'Груз от '+format(q.get('cmin'))+' т',cmax:'Груз до '+format(q.get('cmax'))+' т',hmin:'Подъём от '+format(q.get('hmin'))+' м',hmax:'Подъём до '+format(q.get('hmax'))+' м',q:'Поиск «'+q.get('q')+'»'};
 return Object.keys(labels).filter(k=>q.has(k)).map(k=>`<button data-remove="${k}">${esc(labels[k])} ${ic('x',17)}</button>`).join('')
}
function catalog(){
 return `${crumb(page==='search'?'Результаты поиска':'Каталог')}<div class="row titleRow"><h1 id="catTitle"></h1><span id="results" role="status"></span>${pdfButton}</div>
 ${page==='search'?searchForm(query.get('q')||''):''}
 <div class="listing"><aside class="filters"><h3>Фильтры</h3><div class="filterBody">${filterBody(query)}</div></aside>
 <div><div class="toolbar"><button class="btn soft" data-filters>${ic('filter')}Фильтры</button><div class="chips"></div><label class="sort">${ic('sort')}<select data-f="sort" aria-label="Сортировка">${options(sorts,query.get('sort'))}</select></label></div><div id="list"></div></div></div>
 <div class="smallPDF">${pdfButton}</div>${lead()}`
}
function paintResults(){
 const list=filtered(query);
 const title=page==='search'?'Результаты поиска':categories[query.get('cat')]||'Каталог техники';
 $('#catTitle').textContent=title;
 document.title=title+' — ВИЛКОР';
 $('#results').textContent=count(list.length);
 $('.chips').innerHTML=chips(query);
 $('#list').innerHTML=list.length?cards(list):`<div class="empty"><h2>Подходящих моделей нет</h2><p>${query.has('q')?'Проверьте название модели или попробуйте другой запрос.':'Попробуйте изменить диапазон веса или высоту подъёма.'}</p><div class="actions"><button class="btn soft" data-reset>Сбросить фильтры</button>${qBtn('Помочь с подбором')}</div></div>`;
 paintRanges(main)
}
function paintRanges(scope){$$('.ranges',scope).forEach(el=>{
 const [a,b]=$$('input',el);
 el.style.setProperty('--lo',100*a.value/a.max+'%');el.style.setProperty('--hi',100*b.value/b.max+'%');a.style.zIndex=Number(a.value)>=Number(b.value)&&Number(b.value)>0?2:0
})}
function applyQuery(reset=false){
 if(query.has('task'))rememberTask(+query.get('task'));
 history.replaceState(history.state,'','#'+page+qstr(query));
 if(reset){$('.filters .filterBody').innerHTML=filterBody(query);if($('.searchInput',main))$('.searchInput',main).value=query.get('q')||'';$('.sort select').value=query.get('sort')||'0'}
 paintResults();
}
function updateFilter(el){
 const mobile=dlg.contains(el),q=mobile?draft:query,k=el.dataset.f||el.dataset.range,scope=mobile?dlg:main;
 let v=el.type==='checkbox'?(el.checked?'1':''):el.value;
 if(/^[ch]m/.test(k)){
 const max=k[0]==='c'?12:8,isMin=k.endsWith('min'),other=k[0]+(isMin?'max':'min');
 if(v!==''&&+v>max)v=String(max);
 if(v!==''&&+v<0)v='0';
 if(el.dataset.range){
 const boundary=Number(q.get(other)??(isMin?max:0));
 v=String(isMin?Math.min(+v,boundary):Math.max(+v,boundary));el.value=v;
 $('[data-f="'+k+'"]',scope).value=v
 }else if(v!==el.value)el.value=v;
 $('[data-range="'+k+'"]',scope).value=v===''?(isMin?0:max):v;
 if(+v===(isMin?0:max))v=''
 }
 if(v===''||k==='sort'&&v==='0')q.delete(k);else q.set(k,v);
 if(mobile){$('#apply').textContent='Показать '+count(filtered(q).length);paintRanges(dlg)}
 else applyQuery()
}
const searchForm=(s='')=>`<form class="searchForm" role="search">${ic('search',23)}<input autocomplete="off" type="search" class="searchInput" aria-label="Название или тип техники" placeholder="Например, CPD25 или ричтрак" value="${esc(s)}" maxlength="100"><button class="btn orange" type="submit">Найти</button></form>`;
function suggest(s){
 const l=products.filter(p=>matches(p,s));
 $('#suggest').innerHTML=`<h3>${s?'Найдено '+count(l.length):'Популярные модели'}</h3>`+l.slice(0,5).map(p=>`<a class="result" href="#product/${p.id}">${photo(p.photos[0])}<div><b>${p.name}</b><span>${p.kind}</span></div><strong>от ${money(p.price)}</strong>${ic('next')}</a>`).join('')+(l.length?`<a class="link" href="${s?'#search?q='+encodeURIComponent(s):'#catalog'}">${s?'Все результаты':'Весь каталог'} ${ic('right')}</a>`:'<p>Попробуйте другой запрос.</p>'+toAll)
}
const specs=p=>[['Грузоподъёмность',format(p.c)+' т'],['Высота подъёма',format(p.h)+' м'],['Двигатель',p.drive],['Скорость движения',format(p.v)+' км/ч'],['Масса машины',format(p.mass)+' кг'],['Ширина',format(p.width)+' мм'],['Мачта',p.mast],['Шины',p.tyres],['Аккумулятор',p.battery||'—'],['Тест-драйв',p.testDrive?'Доступен':'Недоступен'],['Наличие',p.stock?'В наличии':'Под заказ']];
const hints={'Грузоподъёмность':'Номинальный вес груза. Допустимая нагрузка на нужной высоте зависит от центра тяжести и комплектации машины.','Мачта':'Дуплекс состоит из двух секций, триплекс из трёх. У тележки подъём выполняется без мачты.','Аккумулятор':'В таблице указан тип тяговой батареи для электрических моделей.'};
const specTitle=k=>(k==='Грузоподъёмность'?'<span class="longCap">Грузоподъёмность</span><span class="shortCap">Вес груза</span>':esc(k))+(hints[k]?`<button class="help" type="button" aria-label="Пояснение к параметру ${k}" data-hint="${k}">?</button>`:'');
const gallery=(p,large=false)=>`<div class="gallery ${large?'big':''}"><div class="stage">${photo(p.photos[frame],p.name+', фото '+(frame+1),'machine',true)}
 ${icon('prev','Предыдущее фото','data-frame="-1"')}${icon('next','Следующее фото','data-frame="1"')}${large?'':icon('zoom','Увеличить фотографию','data-zoom')}<span aria-live="polite">${frame+1} / ${p.photos.length}</span></div>
 <div class="thumbs">${p.photos.map((k,i)=>`<button data-photo="${i}" aria-label="Фото ${i+1}" aria-pressed="${i===frame}">${photo(k)}</button>`).join('')}</div></div>`;
function moveFrame(index){
 const p=byId(param);if(!p)return;
 frame=(p.photos.length+index)%p.photos.length;
 $$('.gallery').forEach(g=>{const img=$('.machine',g);img.src=IMG[p.photos[frame]];img.alt=p.name+', фото '+(frame+1);$('.stage span',g).textContent=(frame+1)+' / '+p.photos.length;$$('[data-photo]',g).forEach((el,i)=>el.setAttribute('aria-pressed',String(frame===i)))})
}
function product(p){
 if(!p)return noPage();
 const similar=products.filter(a=>a!==p).sort((a,b)=>Math.abs(a.c-p.c)-Math.abs(b.c-p.c)+5*((b.e===p.e)-(a.e===p.e))+6*((b.cat===p.cat)-(a.cat===p.cat))).slice(0,4);
 return crumb(p.name,'<a href="#catalog">Каталог</a>')+`<div class="productTop">${gallery(p)}<div class="productInfo"><div class="row">${badges(p)}${comparisonCheck(p)}</div><div><p>${p.kind}</p><h1>${p.name}</h1></div>
 ${shortSpecs(p)}<div><h2>от ${money(p.price)}</h2><p class="note">Цена зависит от комплектации и доставки. На фото показаны варианты этой серии.</p></div><div class="actions">${qBtn('Узнать цену','price')}${qBtn('Рассчитать лизинг','lease','soft')}</div>${p.testDrive?qBtn('Записаться на тест-драйв '+ic('right'),'test','plain'):''}</div></div>
 <div class="infoGrid block"><article><h2>Где пригодится ${p.code}</h2><p>${p.use}</p><h3>Особенности модели</h3><p>${p.feature}</p><h3>Варианты комплектации</h3><p>${p.options}</p><div class="chips">${p.ts.map(i=>`<a href="#catalog?task=${i}">${tasks[i][0]} ${ic('up',17)}</a>`).join('')}</div></article>
 <div><h2>Характеристики</h2><dl class="specTable">${specs(p).map(([k,v])=>`<div><dt>${specTitle(k)}</dt><dd>${v}</dd></div>`).join('')}</dl><button class="link" data-expand aria-expanded="false">Все характеристики ${ic('down')}</button></div></div>`
 +section('Условия покупки',conditionCards())+section('Похожие модели',cards(similar),toAll)+lead()
}
function persist(){
 try{localStorage.setItem('vilkor:compare',JSON.stringify(compared))}catch{}
 $$('[data-compare]').forEach(e=>e.checked=compared.includes(+e.dataset.compare));
 if(page==='compare')main.innerHTML=comparison();
 bar()
}
function bar(){
 adjustLauncher();
 const n=compared.length;
 $('#counter').textContent=n||'';$('#counter').parentElement.setAttribute('aria-label','Сравнение, '+count(n));
 const show=n&&['home','catalog','search','product'].includes(page);
 $('#sticky').innerHTML=(show?`<div class="tray"><div class="miniatures">${compared.map(id=>{const p=byId(id);return `<div><a href="#product/${id}" title="${p.name}">${photo(p.photos[0],p.name)}</a>${icon('x','Убрать '+p.name,'data-del="'+id+'"')}</div>`}).join('')}</div><span>${count(n)}</span><a class="btn orange" href="#compare">Сравнить <b>${n}</b></a><button type="button" data-clear aria-label="Очистить сравнение">Очистить</button></div>`:'')+`<div class="mobilePanel"><a class="btn soft" href="${tel}">${ic('phone')}Позвонить</a><button type="button" class="mobileChat" data-assist aria-controls="advisor" aria-haspopup="dialog" aria-label="Чат 24/7">${ic('chat',22)}Чат</button>${qBtn()}</div>`;
 document.body.classList.toggle('hasTray',!!show)
}
function comparison(){
 const list=compared.map(byId);
 const head=crumb('Сравнение')+'<div class="row heading"><h1>Сравнение моделей</h1>'+ (list.length?'<button class="link" data-clear>Очистить сравнение</button>':'')+'</div>';
 if(list.length<2)return head+`<div class="empty">${list.map(p=>`<div class="one">${photo(p.photos[0])}<a href="#product/${p.id}">${p.name}</a>${icon('close','Убрать '+p.name,'data-del="'+p.id+'"')}</div>`).join('')}<h2>${list.length?'Добавьте ещё одну модель':'Добавьте минимум две модели'}</h2><p>Отметьте «Сравнить» у нужных товаров в каталоге.</p>${catalogLink}</div>`;
 const rows=specs(list[0]).map(([k],i)=>[k,list.map(p=>specs(p)[i][1])]);
 return head+`<div class="row heading"><label class="check"><input type="checkbox" id="diff" ${diff?'checked':''}>Показать только отличия</label>${list.length<4?'<a class="link" href="#catalog">Добавить модель '+ic('plus')+'</a>':''}</div>
 <div class="tableNav">${icon("left","Предыдущая модель","data-shift=\"-1\"")}<span>Листайте модели</span>${icon("right","Следующая модель","data-shift=\"1\"")}</div><div class="compareTable" tabindex="0" aria-label="Сравнение моделей"><table><thead><tr><th scope="col">Модель</th>${list.map(p=>`<th scope="col">${icon('close','Убрать '+p.name,'data-del="'+p.id+'"')}<a href="#product/${p.id}">${photo(p.photos[0])}${p.name}</a><p>от ${money(p.price)}</p></th>`).join('')}</tr></thead><tbody>
 ${rows.map(([k,a])=>`<tr ${new Set(a).size===1?'class="same"'+(diff?' hidden':''):''}><th scope="row">${specTitle(k)}</th>${a.map(v=>`<td>${v}</td>`).join('')}</tr>`).join('')}
 <tr><th scope="row">Действия</th>${list.map(p=>`<td><a class="btn soft" href="#product/${p.id}">Подробнее</a>${qBtn('Узнать цену','price','orange',p.id)}</td>`).join('')}</tr></tbody></table></div>${lead()}`
}
const abouts={
 service:['Гарантия и сервис','service','Согласуем плановое обслуживание, подберём запчасти или направим запрос на ремонт.','Обратиться в сервис','service',[
 ['Что входит в гарантию?','Срок в месяцах и моточасах зависит от модели. В предложении укажем оба ограничения и перечень узлов, на которые распространяется гарантия. Условия фиксируем в договоре.'],
 ['Как заказать обслуживание?','Укажите серийный номер, наработку и адрес, где находится погрузчик. Согласуем время и место осмотра, список работ и стоимость расходных материалов.'],
 ['Как подобрать запчасти?','Подготовьте фотографию шильдика машины и маркировку детали. По этим данным проверим совместимость и сообщим срок поставки.']]],
 leasing:['Лизинг и рассрочка','team','Рассчитаем несколько вариантов оплаты для выбранной модели. Укажите комфортный первый взнос и срок в комментарии к заявке.','Рассчитать лизинг','lease',[
 ['Как получить график платежей?','Выберите технику и комплектацию. Передадим параметры сделки лизинговой компании и запросим график с авансом, ежемесячными платежами и суммой выкупа.'],
 ['Можно ли оплатить в рассрочку?','Возможность рассрочки проверяем для конкретной поставки. Укажите модель, удобный график и сумму первого платежа.'],
 ['Можно ли сдать старую машину в зачёт?','Для предварительной оценки понадобятся год выпуска, марка и наработка. Согласуем осмотр и сообщим, какую сумму можно зачесть при покупке.']]],
 delivery:['Доставка и оплата','yard','Доставляем погрузчики по Уфе, Башкортостану и в другие регионы России. Стоимость зависит от маршрута, габаритов и способа разгрузки.','Рассчитать доставку','delivery',[
 ['Какие данные нужны для расчёта?','Укажите город и адрес склада, ограничения для въезда транспорта и наличие рампы. По этим данным подберём перевозчика и уточним цену.'],
 ['Когда привезут технику?','Для машины в наличии согласуем ближайшую отгрузку после оформления договора. Для заказных моделей укажем ориентир в предложении и закрепим срок в договоре.'],
 ['Как проходит оплата?','Согласуем комплектацию и направим договор со счётом. Можно запросить расчёт лизинга или рассрочки.']]],
 testdrive:['Тест-драйв погрузчика','hall','Выберите одну из доступных моделей. Если вы ещё не определились с датой, согласуйте её с менеджером позже. Показ можно провести в Уфе или на вашей площадке.','Записаться на тест-драйв','test',[
 ['Что можно проверить?','Покажем, сколько места занимает машина при повороте, как устроена кабина и какой обзор открывается с места водителя.'],
 ['Как подготовиться?','Сообщите размеры паллет, высоту стеллажей и ширину проходов. Заранее обсудим маршрут, место демонстрации и ответственного за работу с техникой.'],
 ['Когда будет известна точная дата?','Укажите удобный день в заявке или оставьте поле пустым. Менеджер согласует с вами дату, время и условия показа.']]],
 about:['О компании ВИЛКОР','team','Поставляем погрузчики HELI и складскую технику в Уфе. Помогаем предприятиям Башкортостана выбрать машину, организовать доставку и спланировать обслуживание.','Обсудить задачу','quote',[
 ['С чего начинается подбор?','Со схемы склада, размеров груза и графика смен. Если точных параметров пока нет, расскажите, где и как будет работать машина.'],
 ['Что входит в предложение?','Сравнение подходящих моделей, стоимость комплектации и доставки. По запросу добавим расчёт платежей в лизинг.'],
 ['К кому обращаться после поставки?','Отдел сервиса принимает обращения по общему телефону. Для заказа запчастей и записи на обслуживание подготовьте серийный номер погрузчика.']]]
};
const faq=items=>`<div class="faq">${items.map(([t,d])=>`<details><summary>${t}${ic('plus')}</summary><p>${d}</p></details>`).join('')}</div>`;
function about(k){
 if(k==='about')return companyStory();
 const [title,img,desc,btn,type,qs]=abouts[k];
 return crumb(title,terms.some(t=>t[0]===k)?'<a href="#conditions">Условия</a>':'')+`<section class="split">${photo(img,title)}<div><h1>${title}</h1><p>${desc}</p>${qBtn(btn,type)}</div></section>`
 +section('Частые вопросы',faq(qs))+(k==='testdrive'?section('Модели для тест-драйва',cards(testDriveModels()),'<span class="note">'+count(testDriveModels().length)+'</span>'):section('Условия покупки',conditionCards()))
}
function contacts(){
 const route='https://yandex.ru/maps/?rtext=%7E'+encodeURIComponent(address);
 return crumb('Контакты')+`<h1>Контакты</h1><div class="block split contact"><div><h2>${call}</h2><p>${hours} по местному времени</p><h3>${address}</h3><p>Перед визитом позвоните, чтобы мы подготовили интересующую вас модель.</p><div class="actions">${qBtn('Заказать звонок','callback')}${qBtn('Написать нам','contact','soft')}</div></div><div class="map"><div id="mapView"><iframe title="Индустриальное шоссе, 5 на карте Уфы" loading="lazy" src="https://yandex.ru/map-widget/v1/?lang=ru_RU&amp;mode=search&amp;text=${encodeURIComponent(address)}&amp;z=16"></iframe></div><div class="actions"><a class="link" href="${mLink}" rel="noopener" target="_blank">Яндекс Карты ${ic('up',17)}</a><a class="link" href="${route}" rel="noopener" target="_blank">Построить маршрут ${ic('up',17)}</a><a class="link" target="_blank" rel="noopener" href="https://2gis.ru/ufa/search/${encodeURIComponent(address)}">2ГИС ${ic('up',17)}</a></div></div></div>`+section('Отделы',conditionCards())
}
const articleGrid=list=>`<div class="trio">${list.map(a=>`<a class="articleCard" href="#article/${articles.indexOf(a)}">${photo(a[2],a[0])}<p>${a[1]}</p><h3>${a[0]}</h3></a>`).join('')}</div>`;
function blog(){
 const cats=['Все',...new Set(articles.map(a=>a[1]))],i=+param||0;
 return crumb('Статьи')+`<h1>Статьи о складской технике</h1><div class="chips artChips">${cats.map((c,j)=>`<a href="#articles/${j}" class="${i===j?'on':''}">${c}</a>`).join('')}</div>`+articleGrid(articles.filter(a=>i===0||a[1]===cats[i]))+lead()
}
function companyStory(){
 const sectors=[
 ['Склады и логистика','tall','Хранение на высоких стеллажах','Для распределительных центров подбираем ричтраки и штабелёры. Проверяем ширину рабочего прохода и допустимую массу паллеты на верхнем ярусе.',1],
 ['Производство','factory','Перемещение сырья и оборудования','Для цехов подбираем погрузчики с учётом габаритов заготовок, высоты ворот и сменной нагрузки. Согласуем длину вил и навесное оборудование.',3],
 ['Торговля','pack','Сборка и отгрузка заказов','Для оптовых баз и магазинов сравниваем электротележки и компактные штабелёры. Учитываем число заказов в час и расстояние от зоны хранения до отгрузки.',5],
 ['Открытые площадки','yard','Разгрузка машин на улице','Для строительных баз и складских дворов подбираем дизельные и внедорожные погрузчики. Сверяем тип шин с покрытием площадки и проверяем радиус разворота у борта.',4]
 ];
 const weights=products.map(p=>p.c);
 return crumb('О компании')+`
 <div class="vkCompany">
 <section class="vkIntro">${photo('team','Обсуждение комплектации погрузчика на площадке','',true)}
 <div><h1>О компании ВИЛКОР</h1>
 <p>Поставляем вилочные погрузчики и складскую технику HELI предприятиям Уфы и Башкортостана. Подбираем комплектацию, организуем тест-драйв и доставку, обслуживаем технику после покупки.</p>
 ${qBtn('Получить консультацию','callback')}</div></section>
 <div class="vkFacts">${[
 ['grid',count(products.length),'в каталоге HELI','#catalog'],
 ['box','От '+format(Math.min(...weights))+' до '+format(Math.max(...weights))+' т','грузоподъёмность техники','#task'],
 ['check',count(testDriveModels().length),'для тест-драйва','#testdrive']
 ].map(([icon,n,t,url])=>`<a href="${url}"><i>${ic(icon,25)}</i><div><strong>${n}</strong><span>${t}</span></div>${ic('up',19)}</a>`).join('')}</div>
 <section class="vkBenefits"><h2>Преимущества работы с ВИЛКОР</h2>
 <div class="trio">${[
 ['Сравнение комплектаций','Инженер сопоставит характеристики нескольких моделей с вашим маршрутом, грузом и графиком смен.','Подбор техники','task'],
 ['Прозрачная смета','В предложении отдельно указываем цену машины, оснащения и доставки. По запросу рассчитываем платежи по лизингу.','Условия покупки','conditions'],
 ['Сервис и запчасти','Сервисная служба согласует график ТО и подберёт расходные материалы по серийному номеру машины.','Обслуживание','service']
 ].map(([h,p,l,url])=>`<article><h3>${h}</h3><p>${p}</p><a class="link" href="#${url}">${l} ${ic('right',18)}</a></article>`).join('')}</div></section>
 <section><h2>Для кого мы работаем</h2>
 <div class="vkChips" role="group" aria-label="Сфера деятельности">${sectors.map(([t],i)=>`<button data-sector="${i}" aria-pressed="${!i}" aria-controls="vkIndustry${i}">${t}</button>`).join('')}</div>
 <div aria-live="polite">${sectors.map(([label,img,h,p,task],i)=>`<div class="vkCase" id="vkIndustry${i}" ${i?'hidden':''}>${photo(img,label)}<div><h3>${h}</h3><p>${p}</p><a class="btn orange" href="#catalog?task=${task}">Смотреть технику ${ic('right',18)}</a></div></div>`).join('')}</div></section>
 <section class="vkContact"><div><h2>ВИЛКОР в Уфе</h2><p>${address}<br>${hours}</p></div><div>${call}<a class="link" href="#contacts">Как добраться ${ic('up',17)}</a></div>${qBtn('Обсудить поставку','quote')}</section>
 </div>`
}
main.addEventListener('click',ev=>{
 const btn=ev.target.closest('.vkChips button');
 if(!btn)return;
 for(const item of btn.parentElement.children){
  item.setAttribute('aria-pressed',String(item===btn));
  document.getElementById(item.getAttribute('aria-controls')).hidden=item!==btn;
 }
});
function article(){
 const a=articles[param],copy=longReads[param];if(!a||!copy)return noPage();
 const lines=copy.split('\n'), minutes=Math.ceil(copy.split(/\s+/).length/175);
 const title=a[0];
 return crumb(a[1],'<a href="#articles">Статьи</a>')+`<article class="prose vilRead"><h1>${title}</h1><p class="note">${a[1]} &nbsp; / &nbsp; ${minutes} мин на чтение</p><p>${lines.shift()}</p>${photo(a[2],title)}${lines.map(l=>l.startsWith('#')?'<h2>'+l.slice(1)+'</h2>':'<p>'+l+'</p>').join('')}${toAll}</article>`+section('Другие статьи',articleGrid(articles.filter(o=>o!==a).slice(0,3)))
}
const docs={privacy:['Политика конфиденциальности','При заполнении формы вы указываете имя, телефон и, по желанию, сведения о компании и задаче. Эти данные предназначены для ответа на обращение и подготовки предложения.','В демонстрационной версии данные из формы остаются на устройстве до ухода со страницы результата. Файл с заявкой сохраняется только по вашему запросу. Список сравнения хранится в браузере, его можно удалить кнопкой «Очистить».','Для рекомендаций сайт запоминает номера четырёх последних просмотренных моделей и выбранную задачу. В настройках «Вид сайта» можно очистить историю и выключить персонализацию. Настройки оформления хранятся в этом браузере.','Чат автоматически ищет ответы в каталоге и материалах сайта. Переписка остаётся в памяти вкладки до перезагрузки или начала нового диалога. В заявку из чата можно перенести название модели и параметры подбора.','При открытии карты браузер связывается с сервисом Яндекс Карты. По вопросам работы сайта можно обратиться в ВИЛКОР по телефону '+phone+'.'],consent:['Согласие на обработку данных','Я разрешаю ВИЛКОР использовать указанные в форме имя, телефон и сведения о запросе для связи со мной, подбора техники и подготовки предложения.','Согласие относится к моему обращению и не распространяется на рекламные рассылки. Для отзыва согласия можно связаться с ВИЛКОР по телефону '+phone+'.']};
function documentText(k,modal=false){
 const [t,...ps]=docs[k];
 return `<article class="prose">${modal?`<h2 id="legalTitle">${t}</h2>`:`<h1>${t}</h1>`}${ps.map(s=>`<p>${s}</p>`).join('')}${!config.endpoint?'<p>Это пример текста для демонстрационной версии сайта.</p>':''}</article>`
}
function noPage(){return `<div class="empty"><b>404</b><h1>Такой страницы нет</h1><p>Проверьте адрес или позвоните нам по номеру ${call}.</p><div class="actions"><a href="#home" class="btn soft">На главную</a>${catalogLink}</div></div>`}
const closeIcon=icon('close','Закрыть','data-close','closer');
function openDialog(title,body,cls=''){
 if(dlg.open)dlg.close();
 dlg.className=cls;dlg.innerHTML=`<div class="modalTop"><h2 id="modalName">${esc(title)}</h2>${closeIcon}</div>${body}`;
 dlg.showModal();dlg.scrollTop=0;$('.searchInput,[name="name"]',dlg)?.focus({preventScroll:true})
}
const today=()=>{const d=new Date();return new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)};
const formTitles={quote:'Запросить предложение',price:'Узнать цену',test:'Запись на тест-драйв',lease:'Рассчитать лизинг',callback:'Заказать звонок',task:'Заявка на подбор',contact:'Написать нам',service:'Обратиться в сервис',delivery:'Рассчитать доставку'};
const field=(label,name,extra='',value='')=>`<label class="field">${label}<input name="${name}" ${extra} value="${esc(value)}"><small class="error"></small></label>`;
function request(kind,modelId,selection=null){
 const test=kind==='test',cb=kind==='callback',lease=kind==='lease';
 const model=byId(modelId|| (!selection&&page==='product'?param:0));
 const chosen=model?.name||selection?.models||(!selection&&page==='compare'&&!test?compared.map(i=>byId(i).name).join(', '):'');
 const task=selection?selection.task:kind==='task'||(page==='task'&&!collapsed)?selected:query.get('task');
 const title=formTitles[kind];
 const driveSelect=test?`<label class="field">Модель *<select name="model" required aria-describedby="driveModelError">
    <option value="">Выберите модель</option>
    ${testDriveModels().map(p=>`<option value="${esc(p.name)}" ${p.name===chosen?'selected':''}>${esc(p.name)} (${format(p.c)} т)</option>`).join('')}
  </select><small class="error" id="driveModelError" role="alert"></small></label>`:'';
 const models=test?'':`<datalist id="models">${products.map(p=>`<option value="${p.name}"></option>`).join('')}</datalist>`;
 const payment=`<label class="field">Способ оплаты<select name="payment">${['Уточню позже','Покупка','Лизинг','Рассрочка','Обмен старой техники'].map(x=>`<option ${lease&&x==='Лизинг'?'selected':''}>${x}</option>`).join('')}</select></label>`;
 const taskSelect=`<label class="field">Задача<select name="task"><option value="">Выберите задачу</option>${[...tasks.map(a=>a[0]),'Другое'].map((s,i)=>`<option ${String(task)===String(i)?'selected':''}>${s}</option>`).join('')}</select></label>`;
 openDialog(title,`<form id="request" data-kind="${kind}" novalidate>
 ${!config.endpoint?'<p class="demo">Демо-режим. Заявка доступна для скачивания без отправки менеджеру.</p>':''}
 <div class="formGrid">${field('Имя *','name','required autocomplete="given-name" maxlength="80" placeholder="Как к вам обращаться"')+field('Телефон *','phone','type="tel" inputmode="tel" required autocomplete="tel" placeholder="+7 (___) ___-__-__"')}</div>
 <input name="website" type="text" hidden tabindex="-1" autocomplete="off">
 ${cb?field('Когда удобно позвонить','time','placeholder="Например, завтра после 14:00"'):`${models}
 ${test?driveSelect:chosen.includes(', ')?`<label class="field">Модели<textarea name="model" rows="2">${esc(chosen)}</textarea></label>`:field('Модель','model','list="models" maxlength="120" placeholder="Помогите выбрать"',chosen)}
 ${test?field('Желаемая дата (необязательно)','date','type="date" min="'+today()+'"'):taskSelect}
 ${lease?payment:''}
 ${kind==='contact'?'<label class="field">Тема<select name="topic"><option>Подбор техники</option><option>Сервис и запчасти</option><option>Лизинг</option><option>Доставка</option></select></label>':''}
 <label class="field">${kind==='delivery'?'Адрес доставки':'Комментарий'}<textarea maxlength="1200" name="comment" rows="2" placeholder="${kind==='delivery'?'Город и адрес склада':'Что важно учесть?'}"></textarea></label>
 ${test?`<details><summary>Место показа и компания ${ic('plus',18)}</summary><div class="formGrid"><label class="field">Место тест-драйва<select name="venue"><option value="">Согласовать позже</option><option>В Уфе у ВИЛКОР</option><option>У меня на площадке</option></select></label>${field('Компания','company','autocomplete="organization" maxlength="100" placeholder="Название организации"')}</div></details>`:`<details><summary>Уточнить параметры ${ic('plus',18)}</summary><div class="formGrid">${field('Компания','company','autocomplete="organization" maxlength="100"')+field('Бюджет, ₽','budget','inputmode="numeric"',query.get('budget')||'')+field('Грузоподъёмность, т','capacity','inputmode="decimal"',query.get('cmin')||'')+field('Высота подъёма, м','height','inputmode="decimal"',query.get('hmin')||'')}</div>${lease?'':payment}</details>`}`}
 <div class="agreements"><input id="agree" type="checkbox" name="consent" required><div><label for="agree">Я даю </label><a href="#consent" data-legal="consent">согласие на обработку персональных данных</a> и принимаю <a href="#privacy" data-legal="privacy">политику конфиденциальности</a></div></div>
 <div role="alert" id="sendError"></div><div class="sendWrap"><button class="btn orange" id="send" disabled>Отправить заявку ${ic('right')}</button></div></form>`,'formModal');
 if(selection)prefillAssistantForm(selection);
}
function maskPhone(el){
 let n=el.value.replace(/\D/g,'');if(!n){el.value='';return}
 if(n.length===11&&/^[78]/.test(n)||el.value.startsWith('+7')||n.length===1&&/^[78]/.test(n))n=n.slice(1);
 n=n.slice(0,10);
 el.value='+7'+(n?' ('+n.slice(0,3):'')+(n.length>3?') '+n.slice(3,6):'')+(n.length>6?'-'+n.slice(6,8):'')+(n.length>8?'-'+n.slice(8):'')
}
const goal=event=>{window.dataLayer=window.dataLayer||[];window.dataLayer.push({event});if(config.counter&&typeof window.ym==='function')window.ym(config.counter,'reachGoal',event)};
let resultText='';
async function sendForm(form){
 const data=Object.fromEntries(new FormData(form));
 if(!data.consent||data.website||form.dataset.sending)return;
 let first=null;
 for(const [name,msg] of Object.entries({name:data.name.trim()?'':'Введите имя',phone:!data.phone?'Введите телефон':/^7\d{10}$/.test(data.phone.replace(/\D/g,''))?'':'Введите 10 цифр после +7',model:form.dataset.kind==='test'&&!testDriveModels().some(p=>p.name===data.model)?'Выберите доступную модель для тест-драйва':'',date:data.date&&data.date<today()?'Выберите сегодняшнюю или будущую дату':''})){
 const el=form.elements[name];
 if(!el||!el.nextElementSibling?.classList.contains('error')){if(msg){$('#sendError',form).textContent=msg;return}continue}
 el.setAttribute('aria-invalid',String(!!msg));el.nextElementSibling.textContent=msg;if(msg&&!first)first=el
 }
 if(first){first.focus();return}
 const kind=form.dataset.kind;data.type=formTitles[kind];data.source=location.protocol==='file:'?location.hash||'#home':location.href;data.timeSent=new Date().toISOString();
 const labels={name:'Имя',phone:'Телефон',company:'Компания',model:'Модель',task:'Задача',time:'Удобное время',date:'Желаемая дата',venue:'Место тест-драйва',capacity:'Грузоподъёмность, т',height:'Высота подъёма, м',budget:'Бюджет, ₽',comment:'Комментарий',payment:'Оплата',topic:'Тема',source:'Страница',timeSent:'Сформировано'};
 const txt='ВИЛКОР. '+data.type+'\n'+Object.entries(labels).filter(([k])=>data[k]).map(([k,l])=>l+': '+data[k]).join('\n');
 deliveryOK=false;
 if(config.endpoint){
 const btn=$('#send',form);btn.disabled=true;form.dataset.sending='1';btn.textContent='Отправляем…';
 try{
 const res=await fetch(config.endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:AbortSignal.timeout(15000)});
 if(!res.ok||(await res.json()).ok!==true)throw Error();
 deliveryOK=true;goal('lead_'+kind)
 }catch{
 $('#sendError',form).textContent='Не удалось отправить заявку. Повторите попытку или позвоните по номеру '+phone;
 delete form.dataset.sending;btn.disabled=!form.elements.consent.checked;btn.textContent='Отправить заявку';return
 }
 }
 if(!form.isConnected||!dlg.open)return;
 resultText=txt;dlg.close();navigate('spasibo')
}
function thanks(){return `<div class="empty"><span class="okay">${ic('check',34)}</span><h1>${deliveryOK?'Спасибо за заявку!':resultText?'Спасибо! Заявка сформирована':'Спасибо за интерес к технике ВИЛКОР'}</h1><p>${deliveryOK?'Менеджер свяжется с вами в рабочее время.':resultText?'Это демонстрация. Менеджеру данные не отправлены. Скачайте заявку или свяжитесь с отделом продаж по телефону '+call+'.':'Связаться с отделом продаж можно по телефону '+call+'.'}</p><div class="actions">${resultText&&!deliveryOK?'<button data-save class="btn orange">Скачать заявку</button>':''}<a class="btn soft" href="#catalog">Вернуться в каталог</a><a class="link" href="#home">На главную</a></div></div>`}
const places=new Map();let currentURL='',tip=null;
history.scrollRestoration='manual';
matchMedia('(max-width:760px)').addEventListener('change',()=>{if($('.taskbox')){$('.taskbox').outerHTML=taskBlock()}});
dlg.addEventListener('close',()=>{if(!dlg.open)dlg.replaceChildren()});
const closeMenus=()=>{$$('.drop.open').forEach(el=>{el.classList.remove('open');$('button',el).setAttribute('aria-expanded','false')})};
function navigate(hash){goingForward=true;if(location.hash==='#'+hash){render();goingForward=false}else location.hash=hash}
function render(){
 closeMenus();hideHint();if(advisor.open)advisor.close();if(legal.open)legal.close();if(dlg.open)dlg.close();
 const hash=(location.hash.slice(1)||'home').replace(/^\//,'');
 const [path,q]=hash.split('?');[page,param='']=path.split('/');query=new URLSearchParams(q);
 if(page!=='spasibo'){resultText='';deliveryOK=false}
 if(param&&!/^\d+$/.test(param)||path.split('/').length>2||param&&!['task','product','article','articles'].includes(page))page='404';
 if(page==='task'&&param&&tasks[+param])selected=+param;
 collapsed=isMob()&&!(page==='task'&&param);
 if(query.has('task')&&!tasks[+query.get('task')])query.delete('task');
 if(query.has('cat')&&!categories[+query.get('cat')])query.delete('cat');
 noteActivity();
 frame=0;main.className='wrap '+(page==='catalog'||page==='search'?'catalog':page==='home'?'home':'inner');
 let body;
 switch(page){
 case 'home':body=home();break;
 case 'catalog':case 'search':body=catalog();break;
 case 'task':body=crumb('Подбор техники')+'<h1>Подбор техники под задачу</h1><p class="intro">Выберите, как вы планируете использовать технику.</p>'+taskBlock()+section('Что подготовить для подбора',faq(articles[0][3]))+lead();break;
 case 'product':body=product(byId(param));break;
 case 'compare':body=comparison();break;
 case 'contacts':body=contacts();break;
 case 'conditions':body=crumb('Условия')+'<h1>Условия покупки</h1><div class="block">'+conditionCards()+'</div>'+section('Как проходит покупка',faq(abouts.about[5]))+lead();break;
 case 'articles':body=blog();break;
 case 'article':body=article();break;
 case 'privacy':case 'consent':body=crumb(docs[page][0])+documentText(page);break;
 case 'spasibo':case 'thanks':body=thanks();break;
 default:body=Object.hasOwn(abouts,page)?about(page):noPage()
 }
 main.innerHTML=body;
 document.title=page==='home'?'ВИЛКОР — вилочные погрузчики HELI в Уфе':($('h1',main)?.textContent||'Каталог')+' — ВИЛКОР';
 if($('#list'))paintResults();
 refreshMetadata();bar();currentURL=location.hash;main.focus({preventScroll:true});window.scrollTo(0,0);
}
function toast(text){
 const el=$('#notice');el.textContent=text;el.classList.add('visible');clearTimeout(tid);tid=setTimeout(()=>el.classList.remove('visible'),3200)
}
function download(blob,name){
 const link=document.createElement('a');link.download=name;link.href=URL.createObjectURL(blob);link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}
function hideHint(){tip?.remove();tip=null}
function showMenu(){openDialog('Меню',`<nav class="menu"><button data-assist>${ic('chat')} Чат с помощником 24/7</button><button data-view>${ic('view')} Вид сайта и история</button><a href="#catalog">Каталог техники ${ic('right')}</a><details><summary>Категории ${ic('down')}</summary>${allCats}</details>${alink(links[0])}<details><summary>Условия ${ic('down')}</summary>${allTerms}</details>${links.slice(2).map(alink).join('')}<a href="#compare">Сравнение (${compared.length})</a>${call}<p>${address}<br>${hours}</p>${qBtn('Заказать звонок','callback','soft')}${qBtn()}</nav>`,'menuDialog')}
function showFilters(){
 draft=new URLSearchParams(query);
 openDialog('Фильтры',`<div class="filterBody">${filterBody(draft)}</div><div class="applyBar"><button class="btn orange" id="apply">Показать ${count(filtered(draft).length)}</button></div>`,'filterModal');paintRanges(dlg)
}
document.addEventListener('click',ev=>{
 const el=ev.target.closest('button,a,dialog');
 if(!ev.target.closest('.drop'))closeMenus();
 const lastTip=tip?.dataset.k;hideHint();
 if(!el)return;
 if(el.tagName==='DIALOG'){const r=el.getBoundingClientRect();if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)el.close();return}
 const a=el.dataset,has=k=>k in a;
 if(el.tagName==='A'&&!has('legal')){
 const href=el.getAttribute('href');
 if(href.startsWith('tel:'))goal('phone_click');
 if(href==='#compare')goal('compare_click');
 if(href.startsWith('#')&&!ev.ctrlKey&&!ev.metaKey&&href!=='#content'){
 if(dlg.open)dlg.close();closeMenus();
 places.set(location.hash,window.scrollY);
 if(location.hash===href){ev.preventDefault();render();goingForward=false}
 }return
 }
 if(has('drop')){const par=el.parentElement,on=!par.classList.contains('open');closeMenus();par.classList.toggle('open',on);el.setAttribute('aria-expanded',on)}
 if(has('menu'))showMenu();
 if(has('assist'))showAssistant(el.dataset.topic);
 if(has('view'))showPreferences();
 if(has('search')){openDialog('Поиск по каталогу',searchForm()+'<div id="suggest"></div>','searchDialog');suggest('')}
 if(has('close'))el.closest('dialog').close();
 if(has('request'))request(a.request,a.model);
 if(has('legal')){ev.preventDefault();legal.innerHTML=closeIcon+documentText(a.legal,true);legal.showModal()}
 if(has('slide')||has('sel')){slide=has('sel')?+a.sel:(slide+slides.length+Number(a.slide))%slides.length;$('.hero').innerHTML=hero();$('.hero [data-'+(has('sel')?'sel="'+slide:'slide="'+a.slide)+'"]').focus({preventScroll:true})}
 if(has('task')){collapsed=isMob()&&!collapsed&&selected===+a.task;selected=+a.task;if(!collapsed)rememberTask(selected);$('.taskbox').outerHTML=taskBlock();const btn=$('[data-task="'+selected+'"]');btn.focus({preventScroll:true});if(isMob()&&!collapsed)btn.scrollIntoView({block:'start'});if(page==='task'){param=String(selected);history.replaceState(null,'','#task/'+selected)}}
 if(has('filters'))showFilters();
 if(el.id==='apply'){query=draft;dlg.close();applyQuery(true)}
 if(has('reset')){
 if(dlg.contains(el)){draft=new URLSearchParams();$('.filterBody',dlg).innerHTML=filterBody(draft);$('#apply').textContent='Показать '+count(products.length);paintRanges(dlg)}
 else{query=new URLSearchParams();applyQuery(true)}
 }
 if(has('remove')){query.delete(a.remove);applyQuery(true)}
 if(has('shift'))$('.compareTable').scrollBy({left:$('thead th:nth-child(2)').offsetWidth*Number(a.shift),behavior:'smooth'});
 if(has('del')){compared=compared.filter(i=>i!==+a.del);persist()}
 if(has('clear')){compared=[];diff=false;persist()}
 if(has('frame'))moveFrame(frame+Number(a.frame));
 if(has('photo'))moveFrame(+a.photo);
 if(has('zoom'))openDialog(byId(param).name,gallery(byId(param),true),'photoDialog');
 if(has('expand')){
 const open=$('.specTable').classList.toggle('full');el.setAttribute('aria-expanded',open);el.innerHTML=(open?'Основные характеристики':'Все характеристики')+ic('down')
 }
 if(has('hint')&&lastTip!==a.hint){
 tip=document.createElement('div');tip.className='tooltip';tip.setAttribute('role','tooltip');tip.dataset.k=a.hint;tip.textContent=hints[a.hint];document.body.append(tip);
 const r=el.getBoundingClientRect();tip.style.left=Math.max(10,Math.min(innerWidth-tip.offsetWidth-10,r.left-100))+'px';tip.style.top=(r.bottom+tip.offsetHeight+12>innerHeight?r.top-tip.offsetHeight-8:r.bottom+8)+'px'
 }
 if(has('pdf')&&!catalogPDF){const link=document.createElement('a');link.download='Vilkor-catalog.pdf';link.href='catalog.pdf';link.click();goal('catalog_download');return}
 if(has('pdf')){const bytes=Uint8Array.from(atob(catalogPDF),c=>c.charCodeAt(0));download(new Blob([bytes],{type:'application/pdf'}),'Vilkor-catalog.pdf');goal('catalog_download')}
 if(has('save'))download(new Blob(['\ufeff'+resultText],{type:'text/plain;charset=utf-8'}),'Vilkor-zayavka.txt');

});
document.addEventListener('change',ev=>{
 const el=ev.target;
 if(el.matches('[data-compare]')){
 const id=+el.dataset.compare;
 if(el.checked&&!compared.includes(id)){
 if(compared.length>=4){el.checked=false;toast('Можно сравнить до четырёх моделей. Уберите одну, чтобы добавить другую.');return}
 compared.push(id)
 }else compared=compared.filter(i=>i!==id);
 persist()
 }
 if(el.id==='diff'){diff=el.checked;$$('.same').forEach(tr=>tr.hidden=diff)}
 if(el.id==='agree')$('#send').disabled=!el.checked||!!$('#request').dataset.sending;
});
document.addEventListener('input',ev=>{
 const el=ev.target;
 if(el.matches('[data-f],[data-range]'))updateFilter(el);
 if(el.matches('dialog .searchInput'))suggest(el.value.trim());
 if(el.name==='phone'){if(ev.inputType?.startsWith('delete')&&el.value.replace(/\D/g,'').length<=1)el.value='';else maskPhone(el)}
 if(el.matches('[aria-invalid]')){el.removeAttribute('aria-invalid');el.nextElementSibling.textContent=''}
});
document.addEventListener('submit',ev=>{
 ev.preventDefault();const f=ev.target;
 if(f.classList.contains('searchForm')){const s=$('input',f).value.trim();if(dlg.open)dlg.close();navigate(s?'search?q='+encodeURIComponent(s):'catalog')}
 if(f.id==='request')sendForm(f)
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){hideHint();closeMenus()}
 if(!advisor.open&&page==='product'&&(!dlg.open||dlg.classList.contains('photoDialog'))&&['ArrowLeft','ArrowRight'].includes(e.key)&&!e.altKey&&!e.ctrlKey&&!e.metaKey)moveFrame(frame+(e.key==='ArrowLeft'?-1:1))
});
let touch;
document.addEventListener('touchstart',ev=>{touch=ev.touches.length===1&&ev.target.closest('.stage,.hero')?ev.touches[0]:null},{passive:true});
document.addEventListener('touchend',ev=>{
 if(!touch)return;const x=ev.changedTouches[0].clientX-touch.clientX,y=ev.changedTouches[0].clientY-touch.clientY;touch=null;
 if(Math.abs(x)>45&&Math.abs(x)>Math.abs(y)*1.5){const dir=x<0?1:-1;if(ev.target.closest('.hero'))$('[data-slide="'+dir+'"]').click();else moveFrame(frame+dir)}
},{passive:true});
window.addEventListener('scroll',hideHint,{passive:true});
window.addEventListener('storage',e=>{if(e.key==='vilkor:compare'){try{compared=[...new Set(JSON.parse(e.newValue||'[]'))].filter(n=>Number.isInteger(n)&&byId(n)).slice(0,4);bar();$$('[data-compare]').forEach(x=>x.checked=compared.includes(+x.dataset.compare));if(page==='compare')main.innerHTML=comparison()}catch{}}});
window.addEventListener('hashchange',()=>{render();if(places.has(location.hash)&&!goingForward)window.scrollTo(0,places.get(location.hash));goingForward=false});
let goingForward=false;
document.addEventListener('click',e=>{if(e.target.closest('a[href^="#"]:not([data-legal])'))goingForward=true},true);
// Start after the assistant and personalization modules have loaded.

