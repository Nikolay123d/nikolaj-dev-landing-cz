(() => {
  "use strict";
  const ru=document.documentElement.lang==="ru";
  const t=(r,c)=>ru?r:c;
  const paths={
    search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',
    pin:'<path d="M20 10c0 5-8 11-8 11s-8-6-8-11a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.4"/>',
    party:'<path d="M3 21 7 9l8 8L3 21Zm7-16 2-3m4 8 4-2m-5-3 3-3m1 11 3 1"/>',
    people:'<circle cx="9" cy="8" r="3"/><path d="M3 19v-2a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v2m1-14a3 3 0 0 1 0 6m2 2a4 4 0 0 1 3 4v2"/>',
    heart:'<path d="M20.8 4.7a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1 7.8 7.8 7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8Z"/>'
  };
  const icon=n=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths[n]+'</svg>';
  document.querySelectorAll("[data-icon]").forEach(node=>{node.innerHTML=icon(node.dataset.icon);});
  const name={work:t("Деловые встречи","Firemní akce"),party:t("Вечеринки","Večírky"),dining:t("Частный ужин","Soukromá večeře"),shoot:t("Съёмка","Focení")};
  const cards=[
   {id:"amber",title:"Amber Dining Room",district:"Praha 1",neighborhood:t("Старе-Место","Staré Město"),people:46,price:5600,type:["dining","party"],image:"restaurant-cafe/hero-food.jpg",alt:t("Зал с деревянной мебелью и тёплым освещением","Sál s dřevěným nábytkem a teplým osvětlením"),desc:t("Камерный зал для ужинов, дней рождения и встреч за общим столом.","Komorní sál pro večeře, narozeniny a setkání u společného stolu."),features:[t("Отдельный бар","Samostatný bar"),t("Сервировка","Prostírání"),t("Вечерний свет","Večerní osvětlení")]},
   {id:"ivory",title:"Ivory Hall",district:"Praha 2",neighborhood:"Vinohrady",people:96,price:10200,type:["party","dining","work"],image:"restaurant-cafe/interior.jpg",alt:t("Светлый зал с несколькими круглыми столами","Světlý sál s několika kulatými stoly"),desc:t("Светлый зал с банкетной посадкой и местом под выступление.","Světlý sál s banketovým sezením a prostorem pro vystoupení."),features:[t("Банкетная посадка","Banketové sezení"),t("Гардероб","Šatna"),t("Звуковая система","Ozvučení")]},
   {id:"walnut",title:"Walnut Salon",district:"Praha 8",neighborhood:"Karlín",people:26,price:3900,type:["work","dining","shoot"],image:"restaurant-cafe/gallery-table.jpg",alt:t("Камерный зал с приглушённым светом","Komorní sál s tlumeným světlem"),desc:t("Отдельная комната для небольшой команды, съёмки или закрытой встречи.","Samostatný prostor pro menší tým, focení nebo uzavřené jednání."),features:[t("Отдельный зал","Soukromý salonek"),"Wi‑Fi",t("Тихая комната","Klidná místnost")]},
   {id:"copper",title:"Copper Bar Studio",district:"Praha 7",neighborhood:"Holešovice",people:72,price:8100,type:["party","shoot"],image:"restaurant-cafe/gallery-bar.jpg",alt:t("Интерьер бара со стойкой","Interiér baru s pultem"),desc:t("Урбанистический интерьер для вечерних мероприятий и предметных съёмок.","Městský interiér pro večerní akce a produktové focení."),features:[t("Барная стойка","Barový pult"),t("Вечерний свет","Večerní osvětlení"),t("Музыка","Hudba")]},
   {id:"linen",title:"Linen Daylight Room",district:"Praha 5",neighborhood:"Smíchov",people:14,price:2400,type:["shoot","work"],image:"demo-media/hotel-apartment/photo-13.jpg",alt:t("Пространство с креслом и дневным светом","Prostor s křeslem a denním světlem"),desc:t("Небольшое пространство с дневным светом для портретов и брифингов.","Malý prostor s denním světlem pro portréty nebo krátké týmové setkání."),features:[t("Дневной свет","Denní světlo"),"Wi‑Fi",t("Зона отдыха","Odpočinková zóna")]},
   {id:"table",title:"The Long Table",district:"Praha 1",neighborhood:"Nové Město",people:32,price:4700,type:["dining","work"],image:"bakery-cafe/interior.jpg",alt:t("Неформальное пространство кафе","Neformální prostor kavárny"),desc:t("Неформальное место для командного завтрака или частного ужина.","Neformální prostor pro týmovou snídani nebo soukromou večeři."),features:[t("Гибкая посадка","Variabilní sezení"),t("Кофе-зона","Kávový kout"),"Wi‑Fi"]}
  ];
  const image=c=>"../../assets/images/"+c.image;
  const price=c=>Intl.NumberFormat(ru?"ru-RU":"cs-CZ").format(c.price)+" Kč";
  const savedKey="nd-venue-finder-v1";
  let saved=new Set();
  try {const ids=JSON.parse(localStorage.getItem(savedKey)||"[]"); if(Array.isArray(ids))saved=new Set(ids.filter(id=>cards.some(c=>c.id===id)));} catch {}
  const form=document.querySelector("#search"), select=form.elements.namedItem("type"), grid=document.querySelector("#results"), modal=document.querySelector("#panel"), panel=document.querySelector("#panel-body"), count=document.querySelector("#result-count"), sort=document.querySelector("#sort");
  let shown=null, returnFocus=null;
  const stored=()=>{try{localStorage.setItem(savedKey,JSON.stringify([...saved]));}catch{}};
  const cap=c=>c.people+" "+t("гостей","hostů");
  const caption=c=>c.district+" · "+c.neighborhood;
  const saveLabel=c=>(saved.has(c.id)?t("Убрать из избранного: ","Odebrat z oblíbených: "):t("Сохранить: ","Uložit: "))+c.title;
  const smallFeature=(c,n)=>`<div class="features"><span>${icon("people")} ${cap(c)}</span>${c.features.slice(0,n).map(f=>"<span>"+f+"</span>").join("")}</div>`;
  function render(){
    const filters=new FormData(form);
    const target=Number(filters.get("guests"))||0;
    const type=filters.get("type");
    const district=filters.get("district");
    const matching=cards.filter(c=>(!type||c.type.includes(type))&&c.people>=target&&(!district||c.district===district));
    if(sort.value==="capacity")matching.sort((a,b)=>b.people-a.people);
    if(sort.value==="price")matching.sort((a,b)=>a.price-b.price);
    count.textContent=t("Найдено: ","Výsledky: ")+matching.length;
    document.querySelectorAll("[data-type]").forEach(btn=>{const active=btn.dataset.type===type;btn.classList.toggle("active",active);btn.setAttribute("aria-pressed",String(active));});
    document.querySelectorAll("[data-count]").forEach(el=>{el.textContent=saved.size;});
    grid.innerHTML=matching.length?matching.map(c=>`
      <article class="card">
        <div class="photo"><img src="${image(c)}" alt="${c.alt}" loading="lazy" decoding="async" width="640" height="400"><span class="tag">${name[c.type[0]]}</span><button type="button" class="fave" data-save="${c.id}" aria-pressed="${saved.has(c.id)}" aria-label="${saveLabel(c)}">${icon("heart")}</button></div>
        <div class="card-body"><p class="place">${icon("pin")}${caption(c)}</p><h3>${c.title}</h3><p class="card-desc">${c.desc}</p>${smallFeature(c,2)}
        <div class="card-foot"><div><strong>${t("от ","od ")}${price(c)}</strong><small>${t("пример за мероприятие","ukázka za akci")}</small></div><button type="button" class="outline" data-detail="${c.id}">${t("Детали","Detail")} →</button></div></div>
      </article>`).join(""):`<div class="empty"><h3>${t("Не нашли подходящих площадок","Žádný prostor nevyhovuje")}</h3><p>${t("Попробуйте уменьшить число гостей или выбрать другой район.","Zkuste menší počet hostů nebo jinou městskou část.")}</p><button class="outline" type="button" data-reset>${t("Сбросить фильтры","Zrušit filtry")}</button></div>`;
  }
  function show(entry,trigger){
    if(!modal.open)returnFocus=trigger||document.activeElement;
    shown=entry;
    if(entry==="saved"){
      panel.innerHTML=`<div class="saved-body"><p class="eyebrow dark">${t("ЛИЧНАЯ ПОДБОРКА","VLASTNÍ VÝBĚR")}</p><h2 id="modal-heading">${t("Избранное","Oblíbené")} · ${saved.size}</h2><p>${t("Сравните вместимость и ориентировочную цену.","Porovnejte kapacitu a orientační cenu.")}</p>${saved.size?cards.filter(c=>saved.has(c.id)).map(c=>`<div class="saved-row"><img src="${image(c)}" alt=""><div><strong>${c.title}</strong><small>${cap(c)} · ${price(c)}</small></div><button type="button" class="outline" data-detail="${c.id}">${t("Детали","Detail")}</button></div>`).join(""):`<p>${t("Нажмите на сердце рядом с площадкой, чтобы добавить её.","Pro uložení prostoru klikněte na srdíčko u karty.")}</p>`}</div>`;
    }else{
      const c=cards.find(item=>item.id===entry); if(!c)return;
      panel.innerHTML=`<img class="detail-photo" src="${image(c)}" alt="${c.alt}"><div class="detail-body"><p class="place">${icon("pin")}${caption(c)}</p><h2 id="modal-heading">${c.title}</h2><p>${c.desc}</p>${smallFeature(c,3)}<p><strong>${t("Ориентир: ","Orientačně: ")}${price(c)}</strong> · ${t("за мероприятие","za akci")}</p><p>${t("Это демонстрационный объект; реальные цены и бронирование не предусмотрены.","Jde o ukázkový prostor bez skutečné ceny a rezervace.")}</p><button type="button" class="outline" data-save="${c.id}" aria-pressed="${saved.has(c.id)}">${icon("heart")}${saved.has(c.id)?t("Убрать из избранного","Odebrat z oblíbených"):t("Добавить в избранное","Uložit do oblíbených")}</button> <button class="outline" type="button" data-saved-open>${t("К подборке","Zobrazit výběr")}</button></div>`;
    }
    if(!modal.open){modal.showModal(); document.querySelector("#close").focus();}
  }
  function reset(){
    form.reset(); sort.value="recommended"; render();
  }
  form.addEventListener("submit",e=>{e.preventDefault();render();document.querySelector("#venues").scrollIntoView();});
  form.addEventListener("change",()=>{if(form.checkValidity())render();});
  sort.addEventListener("change",render);
  document.querySelector("#reset").addEventListener("click",reset);
  document.querySelector("#close").addEventListener("click",()=>modal.close());
  modal.addEventListener("click",e=>{if(e.target===modal)modal.close();});
  modal.addEventListener("close",()=>{shown=null;if(returnFocus?.isConnected)returnFocus.focus();else document.querySelector("[data-saved-open]").focus();});
  document.addEventListener("click",e=>{
    const btn=e.target.closest("button");if(!btn)return;
    if(Object.hasOwn(btn.dataset,"type")){select.value=btn.dataset.type;render();}
    else if(Object.hasOwn(btn.dataset,"reset"))reset();
    else if(Object.hasOwn(btn.dataset,"savedOpen"))show("saved",btn);
    else if(btn.dataset.detail)show(btn.dataset.detail,btn);
    else if(btn.dataset.save){
      const id=btn.dataset.save;
      if(saved.has(id))saved.delete(id);else saved.add(id);
      stored();render(); window.dispatchEvent(new Event("nd-venue-saved"));
      if(modal.open){show(shown);panel.querySelector("[data-save]")?.focus();}
      else grid.querySelector('[data-save="'+id+'"]')?.focus();
    }
  });
  const requestForm=document.querySelector("#request-venue-form"), requestStatus=document.querySelector("#venue-request-status"), requestSummary=document.querySelector("#venue-request-summary"), saveRequest=document.querySelector("#venue-request-download");
  const invalidateRequest=()=>{requestSummary.hidden=true;saveRequest.hidden=true;requestSummary.textContent="";requestStatus.textContent="";};
  const dateField=requestForm.elements.namedItem("date");
  const local=new Date();local.setMinutes(local.getMinutes()-local.getTimezoneOffset());dateField.min=local.toISOString().slice(0,10);
  requestForm.addEventListener("input",invalidateRequest);
  window.addEventListener("nd-venue-saved",invalidateRequest);
  requestForm.addEventListener("submit",event=>{
    event.preventDefault();invalidateRequest();
    const fav=cards.filter(x=>saved.has(x.id));
    if(!fav.length){requestStatus.textContent=t("Сохраните хотя бы одну площадку по сердечку.","Nejdřív uložte aspoň jedno místo srdíčkem.");return;}
    const v=new FormData(requestForm),budget=Number(v.get("budget")), date=v.get("date");
    const list=fav.filter(x=>x.price<=budget).sort((a,b)=>a.price-b.price);
    if(!list.length){requestStatus.textContent=t("В избранном нет примеров в этом бюджете. Увеличьте лимит или выберите другие площадки.","V oblíbených nejsou ukázky v daném rozpočtu. Upravte limit nebo výběr.");return;}
    const humanDate=new Intl.DateTimeFormat(ru?"ru-RU":"cs-CZ").format(new Date(date+"T12:00:00"));
    const money=new Intl.NumberFormat(ru?"ru-RU":"cs-CZ").format(budget)+" Kč";
    requestSummary.textContent=[
      t("Демо-запрос · дата не подтверждена","Demo poptávka · termín nepotvrzen"),
      t("Желаемая дата: ","Preferovaný termín: ")+humanDate,
      t("Бюджет: ","Rozpočet: ")+money,"",
      ...list.map(c=>c.title+" — "+caption(c)+" · "+cap(c)+" · "+price(c)),
      "",t("Цены условные, запрос никуда не отправлен.","Ceny jsou ukázkové, poptávka nebyla odeslána.")
    ].join("\n");
    requestSummary.hidden=false;saveRequest.hidden=false;requestStatus.textContent=t("Готово: ","Hotovo: ")+list.length+"/"+fav.length;
  });
  saveRequest.addEventListener("click",()=>{
    if(!requestSummary.textContent)return;
    const url=URL.createObjectURL(new Blob([requestSummary.textContent],{type:"text/plain;charset=utf-8"}));
    const a=Object.assign(document.createElement("a"),{href:url,download:"misto-demo-request.txt"});a.click();setTimeout(()=>URL.revokeObjectURL(url),1200);
  });
  render();
})();
