(() => {
  'use strict';
  const cs = document.documentElement.lang === 'cs';
  const l = (ru, cz) => cs ? cz : ru;
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  const el = (tag, text, attrs={}) => {
    const node=document.createElement(tag);
    if(text) node.textContent=text;
    for(const [key,value] of Object.entries(attrs)) node.setAttribute(key,value);
    return node;
  };
  const button = (text, fn) => {
    const b=el('button',text,{type:'button',class:'nd-flow-button'});
    b.addEventListener('click',fn);
    return b;
  };
  const select = (name, title, values) => {
    const label=el('label',title,{class:'nd-flow-label'});
    const s=el('select','',{name});
    values.forEach(([key,value])=>s.append(el('option',value,{value:key})));
    label.append(s);
    return [label,s];
  };
  const date = () => {
    const d = new Date();
    return [d.getFullYear(), d.getMonth()+1, d.getDate()].map(n=>String(n).padStart(2,'0')).join('-');
  };
  const crowns = n => new Intl.NumberFormat(cs?'cs-CZ':'ru-RU',{style:'currency',currency:'CZK',maximumFractionDigits:0}).format(n);
  const live = (tag='p') => el(tag,'',{role:'status',class:'nd-flow-note'});
  const disclaimer=l('Только пример: ничего не отправляется.','Jen ukázka: nic se neodesílá.');
  const estate = $('#estate-area');
  if (estate) {
    const [label,budget]=select('estate-budget',l('Бюджет до','Rozpočet do'),[['','—']]);
    label.classList.add('nd-estate-budget');
    estate.parentNode.after(label);
    const cards=$$('.listing[data-offer]');
    const price=card=>Number($('.price',card).textContent.split('Kč')[0].replace(/\D/g,''));
    const controls=$$('[data-estate-filter]');
    const count=$('#estate-count');
    const empty=$('#estate-empty');
    const apply=()=>{
      const offer=controls.find(t=>t.getAttribute('aria-pressed')==='true')?.dataset.estateFilter||'all';
      let shown=0;
      cards.forEach(card=>{
        const area=estate.value==='all'||card.dataset.area===estate.value;
        card.hidden=!(area&&(offer==='all'||offer===card.dataset.offer)&&(!budget.value||price(card)<=Number(budget.value)));
        if(!card.hidden) shown++;
      });
      count.textContent=shown+' '+count.dataset.label;
      empty.hidden=shown!==0;
    };
    const limits=()=>{
      const offer=controls.find(t=>t.getAttribute('aria-pressed')==='true')?.dataset.estateFilter||'all';
      budget.replaceChildren(el('option',l('Без ограничения','Bez omezení'),{value:''}));
      const max=offer==='sale'?[16000000,25000000]:offer==='rent'?[25000,35000]:[];
      max.forEach(n=>budget.append(el('option',crowns(n),{value:n})));
      budget.disabled=!max.length;
      label.title=max.length?'':l('Сначала выберите продажу или аренду','Nejprve vyberte prodej nebo pronájem');
      apply();
    };
    controls.forEach(t=>t.addEventListener('click',limits));
    $$('[data-estate-reset]').forEach(t=>t.addEventListener('click',limits));
    estate.addEventListener('change',apply);
    budget.addEventListener('change',apply);
    limits();
  }
  const products=$$('[data-ht-category]');
  if(products.length){
    const choices=new Map();
    const box=el('section','',{class:'nd-flow-basket','aria-label':l('Самовывоз','Vyzvednutí')});
    const details=el('details');
    const head=el('summary','');
    const items=el('ul');
    const result=live();
    const clear=button(l('Очистить','Vyprázdnit'),()=>{choices.clear();render(true);});
    details.append(head,el('p',l('Пример списка на самовывоз. Оплаты и заказа нет.','Ukázkový seznam k vyzvednutí. Bez objednání a platby.')),items,clear);
    box.append(details,result);
    $('.product-grid').after(box);
    const render=(announce=true)=>{
      items.replaceChildren();
      let count=0,total=0,from=false;
      for(const [name,item] of choices){
        count+=item.qty; total+=item.qty*item.price; from ||= item.from;
        const row=el('li',`${item.qty} × ${name}`);
        row.append(button(l('Убрать одну','Odebrat jeden kus'),()=>{
          if(--item.qty===0) choices.delete(name);
          render();
          (items.querySelector('button')||head).focus();
        }));
        items.append(row);
      }
      head.textContent=l('Список на самовывоз','Seznam k vyzvednutí')+` · ${count} · ${from?l('от ','od '):''}${crowns(total)}`;
      if(announce)result.textContent=head.textContent;
      clear.disabled=count===0;
    };
    products.forEach(card=>{
      const name=$('h3',card).textContent;
      const priceText=$('strong',card).textContent;
      const price=Number(priceText.replace(/\D/g,''));
      if(!price)return;
      const a=button(l('Добавить в список','Přidat do seznamu'),()=>{
        const item=choices.get(name)||{qty:0,price,from:/от|od/i.test(priceText)};
        item.qty++;choices.set(name,item);render();
      });
      a.setAttribute('aria-label',a.textContent+': '+name);
      $('.product-body',card).append(a);
    });
    render(false);
  }
  const table=$('[data-ht-booking]');
  if(table){
    const when=table.elements.namedItem('date');
    const old=table.elements.namedItem('time');
    when.min=date();
    const [,slots]=select('time',l('Пример времени','Ukázkový čas'),[['',l('Выберите время','Vyberte čas')],...Array.from({length:12},(_,i)=>[`${10+i}:00`,`${10+i}:00`])]);
    slots.required=true;
    old.replaceWith(slots);
    table.append(el('p',l('Часы в примере: 10:00–22:00. Слоты не показывают наличие столов.','Ukázkové hodiny: 10:00–22:00. Časy neověřují dostupnost stolu.'),{class:'nd-flow-note'}));
    table.addEventListener('input',()=>{$('[role=status]',table).textContent='';});
  }
  const beauty=$('#booking [data-demo-form]');
  if(beauty){
    const first=beauty.elements.namedItem('service');
    const slot=beauty.elements.namedItem('slot');
    const cards=$$('[data-choice]');
    const byService=new Map(cards.map(a=>[a.dataset.choice,$('.i-card-price',a.parentElement)?.textContent]));
    const out=$('output',beauty);
    const status=live();
    first.parentNode.after(status);
    const slots=['09:30','11:00','13:30','15:00','17:00'];
    slot.replaceChildren(el('option',l('Выберите пример времени','Vyberte ukázkový čas'),{value:''}),...slots.map(t=>el('option',t,{value:t})));
    const render=()=>{
      const description=byService.get(first.value);
      status.textContent=description?l('Длительность и цена: ','Délka a cena: ')+description+' · '+l('пример','ukázka'):l('Выберите услугу, чтобы увидеть цену и длительность.','Vyberte službu a zobrazte délku i cenu.');
      out.textContent='';
    };
    cards.forEach(a=>a.addEventListener('click',render));
    beauty.addEventListener('input',render);
    beauty.addEventListener('submit',()=>{
      if(out.textContent && byService.has(first.value))out.textContent+=' · '+byService.get(first.value);
    });
    render();
  }
  const pet=$('#booking form select[name=size]');
  if(pet){
    const form=pet.form, service=form.elements.namedItem('service');
    const range=[
      [[650,950,60,90],[850,1250,75,110],[1200,1750,90,150]],
      [[400,650,40,60],[550,850,50,80],[750,1200,70,100]],
      [[300,450,20,30],[350,500,20,35],[400,600,25,40]],
    ];
    const note=live();
    form.querySelector('button').before(note);
    const render=()=>{
      const [min,max,t1,t2]=range[service.selectedIndex][pet.selectedIndex];
      note.textContent=l('Пример: ','Ukázka: ')+crowns(min)+' – '+crowns(max)+' · '+t1+'–'+t2+' min. '+l('В реальности цену подтвердит салон.','Skutečnou cenu potvrdí salon.');
    };
    form.addEventListener('change',render);
    $$('[data-choose]').forEach(a=>a.addEventListener('click',render));
    form.addEventListener('submit',()=>{$('.preview',form).textContent+=' '+note.textContent;});
    render();
  }
  const photo=$('#interactive-demo .ix-controls');
  if(window.demoSlug==='event-photo'&&photo){
    const [label,coverage]=select('coverage',l('Часы съёмки','Hodiny focení'),[['2','2 h'],['4','4 h'],['8','8 h']]);
    const [locLabel,setting]=select('setting',l('Где проходит','Místo konání'),[['venue',l('На площадке','V prostoru akce')],['outdoor',l('На улице','Venku')],['mixed',l('Несколько локаций','Více lokalit')]]);
    $('.ix-fields',photo).append(label,locLabel);
    const summary=live();
    $('#interactive-demo .ix-output').after(summary);
    const render=()=>{
      const duration=Number(coverage.value);
      const format=$('[name=choice]:checked',photo)?.value;
      const edit=duration===2?'30–60':duration===4?'70–120':'140–220';
      const desc=format==='0'?l('портреты','portréty'):format==='1'?l('репортаж и портреты','reportáž a portréty'):l('репортаж и детали площадки','reportáž a detaily místa');
      summary.textContent=`${duration} h · ${setting.selectedOptions[0].textContent} · ${desc} · ${edit} ${l('кадров в примере','snímků v ukázce')}. ${disclaimer}`;
    };
    photo.addEventListener('change',render);
    render();
  }
  const tours=$('#tgrid');
  if(tours){
    const make=card=>{
      const name=$('.tc-name',card).textContent.trim();
      const original=$('.tc-btns a:first-child',card);
      if(!original||original.href.endsWith('#feat'))return;
      const detail=el('details','',{class:'nd-flow-tour'});
      const desc=$('.tc-desc',card).textContent.trim();
      detail.append(el('summary',l('О маршруте','O trase')),el('p',desc),el('p',l('Пример маршрута. Точку встречи, длительность и условия уточняет организатор.','Ukázková trasa. Místo srazu, délku a podmínky upřesní organizátor.')));
      $('.tc-foot',card).before(detail);
      original.replaceWith(button(l('Подробнее','Podrobnosti'),()=>{
        detail.open=true;detail.querySelector('summary').focus();
      }));
      const entry=$('.tc-btns a:last-child',card);
      entry.addEventListener('click',()=>{
        const options=$('#mb-tour');
        const match=[...options.options].find(x=>x.textContent.trim()===name);
        if(match)options.value=match.value;
        else {
          const prior=$('option[data-nd-route]',options);
          prior?.remove();
          const own=el('option',name,{value:name,'data-nd-route':''});
          options.append(own); options.value=own.value;
        }
      });
    };
    const render=()=>$$('.tc-card',tours).filter(c=>!c.dataset.ndFlow).forEach(c=>{c.dataset.ndFlow='1';make(c);});
    new MutationObserver(render).observe(tours,{childList:true});
    render();
  }
})();
