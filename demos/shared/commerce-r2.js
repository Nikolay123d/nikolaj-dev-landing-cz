(()=>{'use strict';
const q=(s,r=document)=>r.querySelector(s),all=(s,r=document)=>[...r.querySelectorAll(s)],cs=document.documentElement.lang==='cs',t=(ru,cz)=>cs?cz:ru,slug=location.pathname.split('/').filter(Boolean).filter(s=>!s.endsWith('.html')).at(-1);
const mk=(tag,txt,cls)=>{let e=document.createElement(tag);if(txt)e.textContent=txt;if(cls)e.className=cls;return e};
const btn=(txt,fn)=>{const b=mk('button',txt);b.type='button';b.onclick=fn;return b};
const options=(name,labels,change)=>{const l=mk('label',name),s=mk('select');labels.forEach(x=>s.append(mk('option',x)));s.onchange=change;l.append(s);return [l,s]};
const area=(title,copy,where=q('main .hero,.hero'))=>{if(!where)return;let s=mk('section','','nd-commerce-r2');s.append(mk('h2',title),mk('p',copy));where.after(s);return s};
const note=t('Пример. Ничего не отправляется.','Ukázka. Nic se neodesílá.');
if(slug==='product-catalog'||slug==='recruitment'||slug==='personal-brand'){
 const old=q('.ix-demo,.ix-section,[data-ix-demo]'), personal=slug==='personal-brand', product=slug==='product-catalog';
 const base=q('main .hero,.hero');const s=area(personal?t('Избранные проекты','Vybrané projekty'):product?t('Позиции каталога','Položky katalogu'):t('Примеры вакансий','Ukázkové pozice'),note,base);if(!s)return;
 const data=personal?[
 [t('Айдентика сервиса','Identita služby'),t('Дизайн','Design'),t('Система знаков и шаблоны коммуникаций','Systém značek a komunikační šablony')],
 [t('Сайт эксперта','Web specialisty'),t('Веб','Web'),t('Портфолио, карточки услуг и форма связи','Portfolio, karty služeb a kontakt')],
 [t('Иллюстрации для каталога','Ilustrace pro katalog'),t('Графика','Grafika'),t('Серия изображений и правила применения','Sada ilustrací a pravidla použití')]]:
 product?[
 [t('Настольная лампа','Stolní lampa'),t('Освещение','Osvětlení'),'NC-L01 · 890 Kč · 38 cm'],
 [t('Подвесной светильник','Závěsné svítidlo'),t('Освещение','Osvětlení'),'NC-L02 · 1 590 Kč · Ø 30 cm'],
 [t('Органайзер','Organizér'),t('Организация','Organizace'),'NC-O01 · 420 Kč · 28 × 18 cm'],
 [t('Плед','Přehoz'),t('Текстиль','Textil'),'NC-T01 · 690 Kč · 130 × 170 cm']]:[
 [t('Курьер','Kurýr'),'Praha 8',t('Частичная · 12:00–20:00 · знание города','Částečný úvazek · 12:00–20:00 · znalost města')],
 [t('Складской сотрудник','Skladník'),'Praha 9',t('Полная · 07:00–15:00 · комплектация','Plný úvazek · 07:00–15:00 · kompletace')],
 [t('Специалист поддержки','Pracovník podpory'),'Praha 4',t('Полная · 09:00–17:00 · работа с запросами','Plný úvazek · 09:00–17:00 · vyřizování dotazů')]];
 const list=mk('div','','nd-commerce-grid'),report=mk('p');report.setAttribute('role','status');
 const [lab,filter]=options(product?t('Категория','Kategorie'):personal?t('Направление','Obor'):t('Район','Lokalita'),[t('Все','Vše'),...new Set(data.map(d=>d[1]))],()=>render());s.append(lab,list,report);
 function render(){list.replaceChildren();report.textContent='';for(const [i,d] of data.entries()){if(filter.selectedIndex&&filter.value!==d[1])continue;
 const a=mk('article'),title=mk('h3',d[0]),more=mk('div');more.hidden=true;
 if(personal){const img=mk('img');img.src='../../assets/images/demo-media/personal-brand/photo-0'+(i+1)+'.jpg';img.alt='';img.loading='lazy';img.onerror=()=>img.remove();a.append(img);}
 a.append(mk('small',d[1]),title,mk('p',d[2]),btn(t('Подробнее','Podrobnosti'),()=>{more.hidden=!more.hidden;}),more);
 more.append(mk('p',personal?t('Что входит: согласование задачи, черновик и передача результата.','Rozsah: zadání, pracovní návrh a předání výstupu.'):product?t('В запрос войдут название, артикул и количество.','Dotaz bude obsahovat název, kód a množství.'):t('В примере отклика появятся роль и район.','Ukázka reakce uvede pozici a lokalitu.')));
 let amount;if(product){amount=mk('input');amount.type='number';amount.min='1';amount.max='99';amount.value='1';amount.setAttribute('aria-label',t('Количество','Množství'));more.append(amount);}
 more.append(btn(personal?t('Обсудить похожий проект','Probrat podobný projekt'):product?t('Подготовить запрос','Připravit dotaz'):t('Подготовить отклик','Připravit reakci'),()=>{if(amount&&!amount.reportValidity())return;report.textContent=[d[0],d[1],d[2],amount?'× '+amount.value:'',note].filter(Boolean).join(' · ');}));
 list.append(a);}}
 render();
}
if(slug==='mini-shop'){
 const grid=q('#catalogGrid');if(!grid)return;const s=mk('div','','nd-commerce-r2 nd-commerce-inline'),label=mk('label','Ціна до, ₴ '),limit=mk('input'),status=mk('p');limit.type='number';limit.min=0;limit.step=1;limit.placeholder='Без обмеження';status.setAttribute('role','status');label.append(limit);s.append(label,btn('Скинути',()=>{limit.value='';apply();}),status);grid.before(s);
 const synced=new WeakMap();function apply(){const articles=all('.product-card',grid);let count=0;for(const c of articles){const p=q('.product-price strong',c)?.textContent||'',n=Number(p.replace(/[^0-9]/g,'')),visible=!limit.value||n<=Number(limit.value);c.hidden=!visible;if(visible)count++;const rating=q('.product-rating small',c);if(rating&&!synced.has(rating)){rating.textContent+=' · демо';synced.set(rating,1)}}status.textContent='Товарів у показаній категорії: '+count+(count?'':' · Збільште ліміт або скиньте його.');}
 limit.addEventListener('input',apply);new MutationObserver(apply).observe(grid,{childList:true});apply();
}
if(slug==='rempro'){
 const cards=all('.gallery-grid button'),select=q('[data-demo-form] select[name=service]');if(!cards.length||!select)return;
 const data=[t('Коммуникации и отделка','Rozvody a povrchy'),t('Гидроизоляция, облицовка и сантехника','Hydroizolace, obklady a sanita'),t('Пол, свет и чистовая отделка','Podlaha, osvětlení a finální úpravy')];
 cards.forEach((card,i)=>{const wrap=mk('div','','nd-commerce-case');card.before(wrap);wrap.append(card,mk('p',data[i%3]));const a=mk('a',t('Включить в запрос →','Přidat do poptávky →'));a.href='#contact';a.onclick=()=>{select.selectedIndex=i%3+1;};wrap.append(a);});
}
if(slug==='tedition-eu'){
 const s=area('Выберите, с чего начать','Шаблон запроса, не консультация. Документы и личные данные в демо не нужны.',q('#sec0'));if(!s)return;
 const [la,a]=options('Кто обращается?',['Частное лицо','Компания'],refresh),[lb,b]=options('Что нужно?',['Работа / специалисты','Документы / пребывание','Проект для компании'],refresh);
 const out=mk('p');const next=mk('a','Перейти к выбранной теме →');next.href='#contact';next.onclick=()=>{const f=q('#requestType');if(f)f.value=b.value;};s.append(la,lb,out,next);function refresh(){out.textContent=a.value+': '+['Подготовьте описание задачи и желаемый срок.','Укажите тему вопроса, но не прикрепляйте документы.','Опишите проект, регион и желаемый срок.'][b.selectedIndex];}refresh();
}
})();
