import {route,roads,stops,order,free,update,totals,fleet} from './fleet.mjs';
import {estimateFare} from './core.mjs';
const copy={
ky:'Сыноо үчүн гана. Схема ойдон чыгарылган. Баракты жаңыртсаңыз, сапарлар өчөт.|Маршрут|Кайдан|Кайда|Сапардын чыгымы (сом)|Заказ түзүү|Аяктаган сапарлар · сом|Айдоочулар|Заказдар|Кол менен эсептөө|Ала-Бука картасы ↗|Пикир калтыруу|Базар|Мектеп|Бекет|Парк|Борбор|Көл|Киреше|Чыгым|Калдык|Бош|Бош эмес|Заказ жок|Жаңы|Кабыл алынды|Жолдо|Аяктады|Жокко чыгарылды|Дайындоо|Баштоо|Аяктоо|Жокко чыгаруу|сом|км|Эң азы',
ru:'Демо с вымышленной схемой. При обновлении поездки удаляются.|Маршрут|Откуда|Куда|Расход за поездку (сом)|Создать заказ|Завершённые поездки · сом|Водители|Заказы|Ручной расчёт|Карта Ала-Буки ↗|Оставить отзыв|Рынок|Школа|Вокзал|Парк|Центр|Озеро|Выручка|Расходы|Итог|Свободен|Занят|Нет заказов|Новый|Принят|В пути|Завершён|Отменён|Назначить|Начать|Завершить|Отменить|сом|км|Минимум',
en:'Simulation only. Fictional network. Reloading clears all trips.|Route planner|From|To|Trip expense (KGS)|Create trip|Completed trips · KGS|Drivers|Dispatch|Manual calculator|Ala-Buka map ↗|Give feedback|Market|School|Station|Park|Center|Lake|Income|Expense|Net|Available|Busy|No trips yet|New|Assigned|In progress|Completed|Cancelled|Assign|Start|Finish|Cancel|KGS|km|Minimum',
uz:'Sinov uchun xayoliy xarita. Sahifa yangilansa, safarlar o‘chadi.|Yo‘nalish|Qayerdan|Qayerga|Safar xarajati (KGS)|Buyurtma yaratish|Yakunlangan safarlar · KGS|Haydovchilar|Buyurtmalar|Qo‘lda hisoblash|Ala-Buka xaritasi ↗|Fikr bildirish|Bozor|Maktab|Bekat|Bog‘|Markaz|Ko‘l|Daromad|Xarajat|Qoldiq|Bo‘sh|Band|Buyurtma yo‘q|Yangi|Biriktirildi|Yo‘lda|Yakunlandi|Bekor qilindi|Biriktirish|Boshlash|Tugatish|Bekor qilish|KGS|km|Kamida',
kk:'Оқу үлгісі. Сызба ойдан алынған. Бет жаңарса, сапарлар өшеді.|Бағыт|Қайдан|Қайда|Сапар шығыны (KGS)|Тапсырыс беру|Аяқталған сапарлар · KGS|Жүргізушілер|Тапсырыстар|Қолмен есептеу|Ала-Бука картасы ↗|Пікір қалдыру|Базар|Мектеп|Бекет|Саябақ|Орталық|Көл|Кіріс|Шығыс|Қалдық|Бос|Бос емес|Тапсырыс жоқ|Жаңа|Бекітілді|Жолда|Аяқталды|Бас тартылды|Бекіту|Бастау|Аяқтау|Бас тарту|KGS|км|Ең азы'
};
const $=id=>document.getElementById(id);
const coords=[[34,38],[161,38],[318,38],[34,133],[161,133],[318,133]];
let rides=[],a=0,b=5,seq=0,t;
function draw(){
  const {path,km}=route(a,b);
  $('path').textContent=path.map(i=>stops[i]).join(' → ')+' · '+km+' '+t[34];
  $('price').textContent=estimateFare(km)+' '+t[33];
  $('rate').textContent='60 + 15 '+t[33]+'/'+t[34]+' · '+t[35]+' 80 '+t[33];
  const map=$('map');
  map.replaceChildren();
  function svg(name,attrs,label=''){
    const el=document.createElementNS(map.namespaceURI,name);
    for(const [k,v] of Object.entries(attrs)) el.setAttribute(k,v);
    el.textContent=label;
    map.append(el);
  }
  for(const [u,v] of roads) svg('polyline',{points:[coords[u],coords[v]].join(' '),stroke:'#fff','stroke-width':12});
  svg('polyline',{points:path.map(i=>coords[i]).join(' '),stroke:'#007b6c','stroke-width':7,fill:'none','stroke-linejoin':'round'});
  coords.forEach(([x,y],i)=>{
    svg('circle',{cx:x,cy:y,r:15,fill:i===a||i===b?'#ffc441':'white',stroke:'#174b42','stroke-width':2});
    svg('text',{x,y:y+5,'text-anchor':'middle'},stops[i]);
  });
}
function add(parent,tag,label,cls=''){
  const el=document.createElement(tag);
  el.textContent=label;el.className=cls;parent.append(el);
  return el;
}
function dispatch(){
  const cars=free(rides);
  for(const id of ['totals','cars','rides']) $(id).replaceChildren();
  totals(rides).forEach((n,i)=>{
    const box=add($('totals'),'div','');
    add(box,'small',t[18+i]);add(box,'b',n);
  });
  for(const c of fleet) add(add($('cars'),'div','#'+c,cars.includes(c)?'':'busy'),'small',t[cars.includes(c)?21:22]);
  if(!rides.length) add($('rides'),'p',t[23]);
  for(const r of rides){
    const box=add($('rides'),'article','');
    add(box,'b',t[12+r.a]+' → '+t[12+r.b]+' · '+r.fare+' '+t[33]);
    add(box,'small',t[24+['new','accepted','in_progress','completed','cancelled'].indexOf(r.status)]+(r.car?' · #'+r.car:'')+' · −'+r.cost+' '+t[33]);
    function action(label,status,car){
      const button=add(box,'button',t[label]+(car?' #'+car:''),status==='cancelled'?'cancel':'');
      button.onclick=()=>{rides=update(rides,r.id,status,car);dispatch()};
    }
    if(r.status==='new') for(const c of cars) action(29,'accepted',c);
    if(r.status==='accepted') action(30,'in_progress');
    if(r.status==='in_progress') action(31,'completed');
    if(['new','accepted'].includes(r.status)) action(32,'cancelled');
  }
}
function render(){
  document.documentElement.lang=$('lang').value;
  t=copy[$('lang').value].split('|');
  'notice title origin destination cost add shift drivers queue manual osm feedback'.split(' ').forEach((id,i)=>$(id).textContent=t[i]);
  for(const id of ['a','b']){
    $(id).replaceChildren();
    stops.forEach((s,i)=>{if(id==='a'||i!==a) $(id).add(new Option(s+' · '+t[i+12],i))});
    $(id).value=id==='a'?a:b;
  }
  draw();dispatch();
}
$('lang').onchange=render;
$('a').onchange=()=>{const old=a;a=+$('a').value;if(a===b)b=old;render()};
$('b').onchange=()=>{b=+$('b').value;draw()};
$('add').onclick=()=>{
  if(!$('expense').reportValidity())return;
  rides.unshift(order(a,b,$('expense').valueAsNumber,'trip-'+(++seq)));
  dispatch();$('rides').scrollTop=0;
  if(matchMedia('(max-width:740px)').matches) $('shift').scrollIntoView();
};
render();
if('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(()=>{});
