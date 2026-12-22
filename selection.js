"use strict";
// Русскоязычный подбор по полям текущего каталога. Текст сообщений не записывается в URL.
function plainQuestion(message) {
  return String(message).normalize('NFKC').toLowerCase().replace(/ё/g,'е')
    .replace(/(\d),(?=\d)/g,'$1.').replace(/(\d)\s+(?=\d{3}(?!\d))/g,'$1')
    .replace(/\s+/g,' ').replace(/[?!]+$/,'').trim();
}
function modelKeys(message) {
  const latin=plainQuestion(message).replace(/[срдвтнухеао]/g,x=>({'с':'c','р':'p','д':'d','в':'b','т':'t','н':'h','у':'y','х':'x','е':'e','а':'a','о':'o'}[x])).replace(/[\s-]/g,'');
  const list=products.map(p=>[p,latin.indexOf(p.code.split(' ')[0].toLowerCase())]);
  return list.filter(([,pos])=>pos>=0).sort((a,b)=>a[1]-b[1]).map(pair=>pair[0]);
}
function assistantData(message,phase='') {
  const s=plainQuestion(message);
  const fields={};let weight=0,lift=0,limit=0;
  const amount=s.match(/(\d+(?:\.\d+)?)\s*(млн|миллион[а-я]*|тыс(?:яч[а-я]*)?|млрд|₽|руб[а-я]*|р\.?)(?![а-яa-z])/);
  if(amount)limit=+amount[1]*(/^тыс/.test(amount[2])?1000:/млрд/.test(amount[2])?1e9:/^(млн|миллион)/.test(amount[2])?1e6:1);
  else if(/бюджет|цен[аеыу]|до |дешевле|за |стоимост/.test(s)||phase==='budget'){
    limit=+(s.match(/(?:^|[^\d])(\d{5,9})(?![\d])/ )?.[1]||0);
  }
  const kg=s.match(/(\d+(?:\.\d+)?)\s*(кг|килограмм[а-я]*|тонн[а-я]*|т|kg|t)(?![а-яa-z])/);
  const m=s.match(/(\d+(?:\.\d+)?)\s*(м(?:етр[а-я]*)?|мм|см|m)(?![а-яa-z])/);
  if(kg)weight=+kg[1]*(/^(к|k)/.test(kg[2])?0.001:1);
  if(m){
    const pre=s.slice(0,m.index);
    if(!/(?:ширин\w*|ширин[а-я]*|проход[а-я]*|ворот[а-я]*)\s*(?:от |до |в )?$/.test(pre))lift=+m[1]*(m[2]==='мм'?0.001:m[2]==='см'?0.01:1);
  }
  if(!kg&&!m&&!limit){
    const one=s.match(/^(?:до |от |на )?(\d+(?:\.\d+)?)$/);
    if(one){
      const n=+one[1];
      if(phase==='capacity')weight=n>=100?n/1000:n;
      if(phase==='height')lift=n;
      if(phase==='budget')limit=n<100?n*1000000:n<10000?n*1000:n;
    }
  }
  if(weight>0)fields.cmin=+weight.toFixed(3);
  if(lift>0)fields.hmin=+lift.toFixed(3);
  if(limit>0)fields.budget=Math.round(limit);
  if(/узк[а-я]* (?:межстеллажн[а-я]* )?(проход|коридор|склад)|между стеллаж|тесн[а-я]* (?:мест|склад)|мало места/.test(s))fields.task=2;
  else if(/высотн[а-я]* хранен|высок[а-я]* (?:полк|стеллаж|ярус)|верхн[а-я]* ярус/.test(s))fields.task=1;
  else if(/тяжел[а-я]* (?:груз|поддон)|станк[иа]|металлобаз|металлопрокат|многотонн/.test(s))fields.task=3;
  else if(/улиц|двор[еау]?|на улице|открыт[а-я]* площад|погрузк[а-я]* машин|разгрузк[а-я]* (?:фур|машин)|снаружи/.test(s))fields.task=4;
  else if(/комплектаци[яию] заказ|сборк[аиу] заказ|отбор[а-я]* товар/.test(s))fields.task=5;
  else if(/перемещ[а-я]* (?:пал[л]?ет|поддон)|возить (?:пал[л]?ет|поддон)|перевоз[а-я]* (?:пал[л]?ет|поддон)/.test(s))fields.task=0;
  if(/дизел/.test(s)&&!/без дизел/.test(s))fields.engine=0;
  else if(/электр|без выхлоп|на батаре|на аккумулятор|без дизел/.test(s))fields.engine=1;
  else if(/газ(?:[а-я]*бенз|ов|у| |$)|бензин/.test(s))fields.engine=2;
  if(/ричтр|рич тр|reach truck/.test(s))fields.cat=6;
  else if(/штабел/.test(s))fields.cat=7;
  else if(/рохл|тележк|электротел/.test(s))fields.cat=8;
  else if(/грунт|стройк|бездорож|внедорож|неровн|4[х×x]4/.test(s))fields.cat=5;
  else if(/складск[а-я]* техник/.test(s))fields.cat=2;
  else if(/погрузчик|вилочн/.test(s)&&![1,2].includes(fields.task))fields.cat=9;
  if(!/со склада|открыт[а-я]* склад/.test(s)&&(/склад[а-я]*|закрыт[а-я]* (?:помещ|цех)|в помещении|внутри/.test(s))&&fields.engine==null&&fields.task!==4&&fields.cat!==5)fields.engine=1;
  if(/в наличии|со склада|в наличии есть|из наличия|на складе есть/.test(s))fields.stock=1;
  const remove=[];
  if(/без (?:лимита|бюджета|ограничений по цене)|любой бюджет|цен[аы] не важ|не(?:т)? ограничени[яй] по цене/.test(s))remove.push('budget');
  if(/под заказ тоже|можно (?:и )?под заказ|наличие неважно|все варианты/.test(s))remove.push('stock');
  if(/люб[а-я]+ (?:двигател|привод)|любо[ей] топлив/.test(s))remove.push('engine','cat');
  if(/любая высота|без высот|высота не важ/.test(s))remove.push('hmin');
  return {s,fields,remove};
}
function filtersForAssistant(q) {
  const clean=new URLSearchParams();
  if(!q)return clean;
  for(const name of ['cat','task','engine','stock','budget','cmin','cmax','hmin','hmax']){
    if(q.has(name)&&/^\d+(?:\.\d+)?$/.test(q.get(name)))clean.set(name,q.get(name));
  }
  return clean;
}
function combineSelection(previous,details) {
  const {s,fields,remove}=details, q=filtersForAssistant(previous);
  if(fields.task!=null&&q.has('task')&&+q.get('task')!==fields.task){
    q.delete('cat');q.delete('engine');
  }
  if(fields.engine!=null&&q.has('cat')&&!products.some(p=>p.e===fields.engine&&inCat(p,+q.get('cat'))))q.delete('cat');
  if(fields.cat!=null&&q.has('engine')&&!products.some(p=>inCat(p,fields.cat)&&p.e===+q.get('engine')))q.delete('engine');
  if(fields.task===4&&fields.engine==null){q.delete('engine');q.delete('cat')}
  if(fields.task===2||fields.task===1)q.delete('cat');
  for(const [k,v] of Object.entries(fields))q.set(k,v);
  for(const k of remove)q.delete(k);
  if(/дешев|недорог|подешев|бюджетн|доступн[а-я]* по цене/.test(s))q.set('sort','1');
  return q;
}
function assistantProducts(q){
  const copy=new URLSearchParams(q);
  const list=filtered(copy);
  if(!copy.has('sort')){
    const load=+q.get('cmin')||0,high=+q.get('hmin')||0;
    const score=p=>{
      const oversize=load?Math.abs(p.c-load)*3:0;
      const tooTall=high?Math.max(0,p.h-high)*0.7:0;
      const floorOnly=p.h<1&&!q.has('cat')&&q.get('task')!=='0'&&q.get('task')!=='5';
      return oversize+tooTall+(p.stock?0:1.75)+(floorOnly?6:0)+(p.hit?0:0.2)+p.price/3e7;
    };
    list.sort((a,b)=>score(a)-score(b));
  }
  return list;
}
function filterSummary(q) {
  const v=k=>q.get(k), pieces=[];
  if(q.has('task')&&tasks[v('task')])pieces.push(tasks[v('task')][0]);
  if(q.has('cat')&&categories[v('cat')])pieces.push(categories[v('cat')].toLocaleLowerCase('ru-RU'));
  if(q.has('engine')&&!(v('engine')==='1'&&v('cat')==='1'))pieces.push(['дизель','электропривод','газ или бензин'][v('engine')]);
  if(+v('cmin'))pieces.push('груз от '+format(v('cmin'))+' т');
  if(+v('cmax'))pieces.push('груз до '+format(v('cmax'))+' т');
  if(+v('hmin'))pieces.push('подъём от '+format(v('hmin'))+' м');
  if(+v('hmax'))pieces.push('подъём до '+format(v('hmax'))+' м');
  if(+v('budget'))pieces.push('бюджет до '+money(v('budget')).replace(' ₽',' ₽'));
  if(q.has('stock'))pieces.push('в наличии');
  return pieces.filter(Boolean).join(', ');
}
