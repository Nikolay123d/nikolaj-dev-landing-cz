(() => {
 "use strict";
 const slug=window.demoSlug;
 const ru=document.documentElement.lang==="ru";
 const t=(r,c)=>ru?r:c, L=(...pairs)=>pairs.map(([r,c])=>t(r,c));
 const hooks={
  "start-landing": [
    t("Посмотрите, как цель меняет лендинг","Podívejte se, jak cíl mění landing page"),
    t("Выберите задачу и попробуйте первую кнопку прямо в примере.","Vyberte cíl a vyzkoušejte první tlačítko v ukázce.")
  ],
  "business-website": [
    t("Пройдите по страницам как клиент","Projděte web jako zákazník"),
    t("Выберите тип бизнеса, откройте нужную страницу и проверьте следующий шаг.","Vyberte typ firmy, otevřete stránku a vyzkoušejte další krok.")
  ],
  "mvp-platform": [
    t("Одна заявка, две роли","Jedna poptávka, dvě role"),
    t("Создайте тестовую заявку, обработайте её как оператор и вернитесь к клиентскому статусу.","Vytvořte zkušební poptávku, zpracujte ji jako operátor a vraťte se ke stavu zákazníka.")
  ],
  "project-rescue": [
    t("С чего безопасно начать","Jak bezpečně začít"),
    t("Отметьте, к чему действительно есть подтверждённый доступ. Не вводите ссылки, пароли или ключи.","Označte, k čemu máte ověřený přístup. Nevkládejte odkazy, hesla ani klíče.")
  ],
  "bug-fixing": [
    t("Подготовьте описание ошибки","Připravte popis chyby"),
    t("Отделите наблюдение от ожидания. Используйте условный пример и не указывайте пароли, данные клиентов или токены.","Oddělte skutečný výsledek od očekávaného. Použijte fiktivní příklad, bez hesel, údajů zákazníků nebo tokenů.")
  ]
 };
 if(!hooks[slug])return;
 const hero=document.querySelector(".industry-hero")||document.querySelector("main .hero");
 const old=document.querySelector(".ix-section");
 if(old)old.remove();
 const section=document.createElement("section");section.className="project-flow";section.id="interactive-demo";
 const [header,intro]=hooks[slug];
 section.innerHTML=`<div class="pf-inner"><header><p class="pf-eyebrow">${t("ИНТЕРАКТИВНОЕ ДЕМО","INTERAKTIVNÍ UKÁZKA")}</p><h2>${header}</h2><p>${intro}</p></header><div class="pf-grid"><div class="pf-input"></div><div class="pf-preview"></div></div><p class="pf-note">${t("Пример работает в этом окне. Данные не отправляются.","Ukázka pracuje v tomto okně. Údaje se nikam neodesílají.")}</p></div>`;
 if(hero)hero.after(section);else document.querySelector("main").prepend(section);
 const $=s=>section.querySelector(s), left=$(".pf-input"),right=$(".pf-preview");
 const msg=(s)=>{const box=$(".pf-feedback");if(box)box.textContent=s;};
 const feedback=()=>'<p role="status" class="pf-feedback"></p>';
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 function button(s,cls="",attrs=""){return `<button type="button" class="pf-button ${cls}" ${attrs}>${s}</button>`;}
 function choices(ls,name) {return `<fieldset><legend>${name}</legend><div class="pf-choices">${ls.map((x,i)=>`<label><input type="radio" name="pf-choice" value="${i}" ${i===0?"checked":""}><span>${x}</span></label>`).join("")}</div></fieldset>`;}
 const selected=()=>Number($('input[name="pf-choice"]:checked').value);
 const previewTag=()=>`<span class="pf-tag">${t("ПРЕДПРОСМОТР","NÁHLED")}</span>`;
 const dynamicSummary=(title,desc,lines)=>`<h3>${title}</h3><p>${desc}</p><ol class="pf-list">${lines.map(x=>`<li>${x}</li>`).join("")}</ol>`;
 document.querySelectorAll(".industry-actions a.primary,.site-nav .nav-inner > a.btn.primary").forEach(a=>{a.href="#interactive-demo";a.textContent=t("Попробовать в демо","Vyzkoušet ukázku");});

 if(slug==="start-landing"){
  const sets=[
   [t("Получать заявки","Získávat poptávky"),t("Выездной сервис для вашего дома","Servis přímo u vás doma"),t("Выберите услугу, узнайте порядок работы и подготовьте заявку.","Vyberte službu, zjistěte průběh a připravte poptávku."),L(["Услуги","Služby"],["Порядок работы","Jak pracujeme"],["Короткая форма","Krátký formulář"]),t("Подготовить заявку","Připravit poptávku"),t("Следующий экран: какую услугу выбрать и как связаться. Ничего не отправлено.","Další obrazovka: výběr služby a kontaktu. Nic se neodeslalo.")],
   [t("Запустить продукт","Představit produkt"),t("Организуйте день в одном приложении","Naplánujte den v jedné aplikaci"),t("Увидьте продукт в действии до регистрации.","Prohlédněte si produkt před registrací."),L(["Что умеет продукт","Co produkt umí"],["Пример экрана","Ukázka obrazovky"],["Начало работы","První kroky"]),t("Открыть пример","Otevřít ukázku"),t("Пример: общая лента задач, быстрый фильтр и календарь.","Ukázka: společný seznam úkolů, rychlý filtr a kalendář.")],
   [t("Продвигать событие","Propagovat akci"),t("Встреча для тех, кто создаёт","Setkání pro kreativní lidi"),t("Сначала программа и формат, потом выбор места.","Nejdřív program a formát, potom výběr místa."),L(["Дата и место","Termín a místo"],["Программа","Program"],["Регистрация","Registrace"]),t("Посмотреть программу","Prohlédnout program"),t("Пример: открытие, две практические сессии и время для вопросов.","Ukázka: zahájení, dvě praktické části a prostor pro dotazy.")]
  ];
  left.innerHTML=choices(sets.map(x=>x[0]),t("Цель страницы","Cíl stránky"));
  const draw=()=>{const [,title,desc,steps,label,detail]=sets[selected()];right.innerHTML=previewTag()+`<div class="pf-wire">${dynamicSummary(title,desc,steps)}${button(label,"main",'data-preview-open')}${feedback()}</div>`; $("[data-preview-open]").onclick=()=>msg(detail);};
  left.addEventListener("change",draw);draw();
 }
 if(slug==="business-website"){
  const sets=[
   [t("Услуги","Služby"),[[t("Главная","Úvod"),t("Ремонт и обслуживание","Opravy a údržba"),t("Сравните услуги и выберите нужную.","Porovnejte služby a vyberte vhodnou.")],[t("Услуги","Služby"),t("Диагностика, ремонт или обслуживание","Diagnostika, oprava nebo údržba"),t("Следующий шаг: выбрать услугу и подготовить запрос.","Další krok: vybrat službu a připravit poptávku.")],[t("Контакты","Kontakt"),t("Обсуждение задачи","Probrání zadání"),t("Запрос по выбранной услуге без обязательств.","Nezávazná poptávka vybrané služby.")]]],
   [t("Каталог","Katalog"),[[t("Главная","Úvod"),t("Оснащение для малого бизнеса","Vybavení pro malé firmy"),t("Выберите категорию и откройте пример товара.","Vyberte kategorii a otevřete ukázkový produkt.")],[t("Товары","Produkty"),t("Модульная полка","Modulární police"),t("Карточка товара: размеры, материал и уточнение наличия.","Karta produktu: rozměry, materiál a dotaz na dostupnost.")],[t("Запрос","Poptávka"),t("Запрос по товару","Poptávka produktu"),t("Название позиции уже подставлено в пример запроса.","Název položky je již vyplněn v ukázce poptávky.")]]],
   [t("Филиалы","Pobočky"),[[t("Главная","Úvod"),t("Сервис с несколькими филиалами","Služba s více pobočkami"),t("Найдите удобную точку, не открывая общий контакт.","Najděte vhodnou pobočku bez hledání obecných kontaktů.")],[t("Филиалы","Pobočky"),t("Пример: Прага 8, район Карлин","Příklad: Praha 8, Karlín"),t("На реальном сайте здесь график и проверенный адрес.","Na skutečném webu zde budou hodiny a ověřená adresa.")],[t("Контакт","Kontakt"),t("Связь с выбранным филиалом","Kontakt na vybranou pobočku"),t("Запрос направлялся бы в выбранный филиал, но здесь он не отправляется.","Poptávka by směřovala na vybranou pobočku, zde se však neodesílá.")]]]
  ];
  left.innerHTML=choices(sets.map(x=>x[0]),t("Тип компании","Typ firmy"));
  let pg=0;
  const draw=()=>{const pages=sets[selected()][1],[label,title,desc]=pages[pg];right.innerHTML=previewTag()+`<nav class="pf-nav" aria-label="${t("Страницы примера","Stránky ukázky")}">${pages.map(([x],i)=>button(x,pg===i?"selected":"",`data-page-index="${i}" aria-current="${pg===i?"page":"false"}"`)).join("")}</nav><div class="pf-wire"><h3>${title}</h3><p>${desc}</p>${button(pg<2?t("Следующая страница","Další stránka"):t("Проверить запрос","Ověřit poptávku"),"main","data-next-page")}${feedback()}</div>`;};
  right.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.pageIndex!==undefined){pg=+b.dataset.pageIndex;draw();$('[data-page-index="'+pg+'"]').focus();}else if(b.hasAttribute("data-next-page")){if(pg<2){pg++;draw();$("[data-next-page]").focus();}else msg(t("Вы дошли до запроса. Данные не отправлены.","Došli jste k poptávce. Údaje se neodeslaly."));}});
  left.addEventListener("change",()=>{pg=0;draw();});draw();
 }
 if(slug==="mvp-platform"){
  let role=0,record=null;
  const statuses=L(["Новая","Nová"],["В работе","Ve zpracování"],["Решена","Vyřešená"]);
  left.innerHTML=choices(L(["Клиент","Zákazník"],["Оператор","Operátor"]),t("Роль в системе","Role v systému"))+`<p class="pf-note">${t("Запись существует до перезагрузки. Вход и база данных не подключены.","Záznam existuje do obnovení stránky. Přihlášení ani databáze nejsou připojené.")}</p>`;
  const draw=()=>{right.innerHTML=previewTag()+(record?`<div class="pf-wire"><h3>DEMO-001 · ${esc(record.title)}</h3><p><strong>${t("Статус:","Stav:")}</strong> ${statuses[record.status]}</p>${role? `<label>${t("Новый статус","Nový stav")} <select data-status>${statuses.map((x,i)=>`<option value="${i}" ${i===record.status?"selected":""}>${x}</option>`).join("")}</select></label>${button(t("Сохранить статус","Uložit stav"),"main","data-save-status")}`:""}${feedback()}</div>` : role?`<div class="pf-wire"><h3>${t("Очередь пуста","Fronta je prázdná")}</h3><p>${t("Сначала создайте заявку в роли клиента.","Nejdřív vytvořte poptávku v roli zákazníka.")}</p></div>`:`<form class="pf-wire" data-create><h3>${t("Новая тестовая заявка","Nová zkušební poptávka")}</h3><label>${t("Тема","Název")} <input name="subject" required maxlength="80" placeholder="${t("Например: обновить описание","Například upravit popis")}"></label><button class="pf-button main" type="submit">${t("Создать в демо","Vytvořit v ukázce")}</button></form>`);};
  right.addEventListener("submit",e=>{e.preventDefault();const title=new FormData(e.target).get("subject").trim();if(!title)return;record={title,status:0};draw();msg(t("Заявка появилась в очереди оператора.","Poptávka se objevila ve frontě operátora."));});
  right.addEventListener("click",e=>{if(e.target.closest("[data-save-status]")&&record){record.status=Number($("[data-status]").value);draw();$("[data-save-status]").focus();msg(t("Статус сохранён. Клиент видит это изменение.","Stav byl uložen. Zákazník změnu vidí."));}});
  left.addEventListener("change",()=>{role=selected();draw()});draw();
 }
 if(slug==="project-rescue"){
  const assets=L(["Исходный код и права","Zdrojový kód a práva"],["Хостинг и публикация","Hosting a nasazení"],["Актуальная резервная копия","Aktuální záloha"],["Повторяемая сборка","Reprodukovatelné sestavení"]);
  const suggestions=L(["Зафиксировать, кто управляет исходниками, и получить разрешённый доступ. Не передавать пароли в чате.","Zdokumentovat správu zdrojů a získat oprávněný přístup. Nesdílet hesla v chatu."],["Согласовать доступ к публикации и потоку отката до изменений.","Dohodnout přístup k nasazení a návrat k předchozí verzi před změnami."],["Сделать и отдельно проверить резервную копию до изменений.","Před změnami vytvořit a samostatně ověřit zálohu."],["Собрать текущую версию в отдельной среде и записать проверяемую команду и результат.","Sestavit stávající verzi v odděleném prostředí a zaznamenat ověřitelný příkaz a výsledek."]);
  left.innerHTML=`<fieldset><legend>${t("Инвентарь доступа","Přehled přístupů")}</legend>${assets.map((x,i)=>`<label>${x}<select data-asset="${i}"><option value="unknown">${t("Не проверено","Neověřeno")}</option><option value="yes">${t("Подтверждён","Potvrzeno")}</option><option value="no">${t("Нет доступа","Bez přístupu")}</option></select></label>`).join("")}</fieldset>`;
  const draw=()=>{const choices=[...left.querySelectorAll("select")].map(x=>x.value);const i=choices.findIndex(x=>x!=="yes"), verified=choices.filter(x=>x==="yes").length;right.innerHTML=previewTag()+`<div class="pf-wire"><h3>${i<0?t("Можно планировать безопасный следующий шаг","Lze plánovat bezpečný další krok"):assets[i]}</h3><p>${i<0?t("Определить первый минимальный выпуск и проверку отката. Результат опирается на вашу самооценку, не на доступ к проекту.","Vymezit první malou verzi a ověřit návrat k předchozí. Výsledek vychází z vašeho hodnocení, ne z přístupu k projektu."):suggestions[i]}</p><p><strong>${t("Подтверждено:","Potvrzeno:")} ${verified}/4</strong></p></div>`;};
  left.addEventListener("change",draw);draw();
 }
 if(slug==="bug-fixing"){
  const fields=L(["Где и в какой версии","Kde a v jaké verzi"],["Какой шаг приводит к проблеме","Krok vedoucí k problému"],["Что получилось","Skutečný výsledek"],["Что ожидалось","Očekávaný výsledek"]);
  left.innerHTML=`<form data-build><fieldset><legend>${t("Карточка наблюдения","Karta pozorování")}</legend>${fields.map((x,i)=>`<label>${x}<textarea name="field${i}" rows="2" required maxlength="260"></textarea></label>`).join("")}<button class="pf-button main" type="submit">${t("Собрать карточку","Sestavit kartu")}</button></fieldset></form>`;
  right.innerHTML=previewTag()+`<div class="pf-wire"><pre class="pf-report" tabindex="0">${t("Заполните четыре поля. Карточка появится здесь.","Vyplňte čtyři pole. Karta se zobrazí zde.")}</pre>${button(t("Скопировать","Kopírovat"),"","data-copy disabled")}${feedback()}</div>`;
  let report="";
  left.addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.target),vals=fields.map((_,i)=>String(f.get("field"+i)||"").trim());if(vals.some(x=>!x))return;report=fields.map((name,i)=>name+": "+vals[i]).join("\n\n");$(".pf-report").textContent=report;$("[data-copy]").disabled=false;msg(t("Карточка обновлена.","Karta byla aktualizována."));});
  $("[data-copy]").onclick=async()=>{try{await navigator.clipboard.writeText(report);msg(t("Скопировано.","Zkopírováno."));}catch{const selection=window.getSelection(), range=document.createRange();range.selectNodeContents($(".pf-report"));selection.removeAllRanges();selection.addRange(range);msg(t("Текст выделен. Скопируйте его вручную.","Text je označen. Zkopírujte ho ručně."));}};
 }
})();
