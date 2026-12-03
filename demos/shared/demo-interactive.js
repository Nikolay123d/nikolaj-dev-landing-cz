(() => {
  const cs = document.documentElement.lang === 'cs';
  const l = (ru, cz) => cs ? cz : ru;
  const slug = window.demoSlug;
  const hero = document.querySelector('.industry-hero');
  if (!hero) return;
  const data = {
    'auto-service': [
      l('Подобрать время в сервисе','Vyberte termín v servisu'),
      l('Выберите работу, тип автомобиля и удобное окно.','Vyberte práci, typ vozidla a čas návštěvy.'),
      [[l('Диагностика','Diagnostika'),690],[l('Замена масла','Výměna oleje'),1490],[l('Замена шин','Přezutí kol'),990]],
      [l('Автомобиль','Vozidlo'),[l('Легковой','Osobní vůz'),l('Внедорожник','SUV')]],'appointment'
    ],
    'clinic-doctor': [
      l('Спланировать первый визит','Naplánujte první návštěvu'),
      l('Выберите причину обращения и предпочтительное время. Медицинские данные не нужны.','Vyberte důvod návštěvy a preferovaný termín. Zdravotní údaje nejsou potřeba.'),
      [[l('Первичный осмотр','Vstupní prohlídka')],[l('Гигиена','Dentální hygiena')],[l('Консультация','Konzultace')]],
      [l('Пациент','Pacient'),[l('Первый визит','Nový pacient'),l('Повторный визит','Stávající pacient')]],'appointment'
    ],
    cleaning: [
      l('Рассчитать уборку','Spočítejte úklid'),
      l('Укажите площадь и нужные работы. Сумма пересчитывается сразу.','Zadejte plochu a rozsah práce. Částka se přepočítá okamžitě.'),
      [[l('Регулярная','Pravidelný úklid'),27],[l('Генеральная','Generální úklid'),44],[l('Офис','Úklid kanceláře'),32]],
      null,'clean'
    ],
    education: [
      l('Подобрать курс по уровню','Najděte kurz podle úrovně'),
      l('Сравните формат и темп. В карточке показаны расписание и учебная цель.','Porovnejte formát a tempo. Karta ukazuje rozvrh i cíl výuky.'),
      [[l('Начинающий · A1','Začátečník · A1')],[l('Базовый · A2','Mírně pokročilý · A2')],[l('Средний · B1','Středně pokročilý · B1')]],
      [l('Формат','Forma'),[l('В классе','Prezenčně'),l('Онлайн','Online')]],'course'
    ],
    'hotel-apartment': [
      l('Рассчитать стоимость проживания','Spočítejte cenu pobytu'),
      l('Выберите номер, количество гостей и даты. Это не проверка наличия.','Vyberte pokoj, počet hostů a data. Nejde o ověření dostupnosti.'),
      [[l('Стандарт · 2 гостя','Standard · 2 hosté'),1690],[l('Студия · 3 гостя','Studio · 3 hosté'),2190],[l('Апартаменты · 5 гостей','Apartmán · 5 hostů'),2890]],
      null,'stay'
    ],
    'event-photo': [l('Подобрать съёмку','Vyberte focení'),l('Выберите формат и примерную дату.','Vyberte formát a přibližné datum.'),[[l('Портрет','Portrét')],[l('Свадьба','Svatba')],[l('Событие','Událost')]],null,'appointment'],
    fitness: [l('Выбрать тренировку','Vyberte trénink'),l('Соберите пример записи под свою цель.','Sestavte ukázku rezervace podle svého cíle.'),[[l('Персональная','Individuální')],[l('Групповая','Skupinová')],[l('Онлайн','Online')]], [l('Цель','Cíl'),[l('Начать заниматься','Začít cvičit'),l('Улучшить выносливость','Zlepšit kondici'),l('Набрать силу','Získat sílu')]],'appointment'],
    'law-accounting': [l('Подготовить консультацию','Připravte konzultaci'),l('Выберите тему. Не вводите личные данные и не прикрепляйте документы.','Vyberte téma. Nezadávejte osobní údaje ani nepřikládejte dokumenty.'),[[l('Договор','Smlouva')],[l('Учёт и налоги','Účetnictví a daně')],[l('Регистрация бизнеса','Založení podnikání')]], [l('Формат','Forma'),[l('Онлайн','Online'),l('В офисе','V kanceláři')]],'appointment'],
    'product-catalog': [l('Найти товар в каталоге','Najděte produkt v katalogu'),l('Выберите категорию и сравните примеры позиций.','Vyberte kategorii a porovnejte ukázkové položky.'),[[l('Освещение','Osvětlení')],[l('Организация','Organizace')],[l('Текстиль','Textil')]],null,'catalog'],
    recruitment: [l('Подобрать вакансию','Najděte pracovní pozici'),l('Сравните примерные смены и требования. Вакансии вымышлены.','Porovnejte ukázkové směny a požadavky. Nabídky jsou fiktivní.'),[[l('Курьер','Kurýr')],[l('Склад','Sklad')],[l('Поддержка','Zákaznická podpora')]], [l('Занятость','Úvazek'),[l('Полная','Plný'),l('Частичная','Částečný')]],'jobs'],
    'personal-brand': [l('Выбрать формат работы','Vyberte způsob spolupráce'),l('Посмотрите, с чего начать сотрудничество.','Zjistěte, jak začít spolupráci.'),[[l('Консультация','Konzultace')],[l('Разовый проект','Jednorázový projekt')],[l('Сопровождение','Dlouhodobá spolupráce')]], [l('Когда начать','Kdy začít'),[l('На этой неделе','Tento týden'),l('В этом месяце','Tento měsíc')]],'brief'],
    'start-landing': [l('Собрать черновик лендинга','Sestavte zadání pro landing page'),l('Выберите цель, чтобы увидеть рекомендуемые блоки.','Vyberte cíl a zobrazte doporučené bloky.'),[[l('Получать заявки','Získávat poptávky')],[l('Запустить продукт','Představit produkt')],[l('Продвигать событие','Propagovat akci')]],null,'brief'],
    'business-website': [l('Собрать структуру сайта','Sestavte strukturu webu'),l('Посмотрите, какие страницы подходят под вашу задачу.','Podívejte se, jaké stránky odpovídají vašemu cíli.'),[[l('Компания услуг','Poskytovatel služeb')],[l('Компания с каталогом','Firma s katalogem')],[l('Компания с филиалами','Firma s pobočkami')]],null,'brief'],
    'mvp-platform': [l('Подобрать состав прототипа','Navrhněte rozsah prototypu'),l('Выберите основной сценарий продукта.','Vyberte hlavní scénář produktu.'),[[l('Заявки и статусы','Poptávky a stavy')],[l('Личные кабинеты','Uživatelské účty')],[l('Панель оператора','Panel operátora')]],null,'brief'],
    'project-rescue': [l('Собрать план аудита','Sestavte plán auditu'),l('Выберите область, с которой стоит начать.','Vyberte oblast, kterou má smysl prověřit jako první.'),[[l('Мобильная версия','Mobilní zobrazení')],[l('Заявки и ссылки','Formuláře a odkazy')],[l('Публикация','Nasazení webu')]],null,'brief'],
    'bug-fixing': [l('Подготовить описание ошибки','Připravte popis chyby'),l('Выберите тип проблемы и получите список для заявки.','Vyberte typ problému a zobrazte kontrolní seznam.'),[[l('Не работает форма','Nefunguje formulář')],[l('Сломалась вёрстка','Rozbité rozvržení')],[l('Сайт не обновился','Web se neaktualizoval')]],null,'brief']
  }[slug];
  if (!data) return;
  const briefs = {
    'personal-brand': [[l('Цель и вопросы','Cíl a otázky'),l('Следующие шаги','Další kroky')],[l('Чёткий результат','Jasný výsledek'),l('Срок и материалы','Termín a podklady')],[l('Регулярные задачи','Pravidelné úkoly'),l('Период пересмотра','Termín vyhodnocení')]],
    'start-landing': [[l('Услуги и преимущества','Služby a výhody'),l('Короткая форма','Krátký formulář')],[l('Демонстрация продукта','Ukázka produktu'),l('Призыв к действию','Výzva k akci')],[l('Дата и программа','Termín a program'),l('Регистрация','Registrace')]],
    'business-website': [[l('Услуги','Služby'),l('Примеры работ и контакты','Reference a kontakty')],[l('Категории товаров','Kategorie produktů'),l('Запрос по позиции','Poptávka produktu')],[l('Страницы филиалов','Stránky poboček'),l('Местные контакты','Kontakty poboček')]],
    'mvp-platform': [[l('Форма и журнал заявок','Formulář a přehled poptávek'),l('Изменение статуса','Změna stavu')],[l('Вход и профиль','Přihlášení a profil'),l('Права доступа','Přístupová práva')],[l('Очередь задач','Fronta úkolů'),l('Фильтры и журнал действий','Filtry a historie akcí')]],
    'project-rescue': [[l('Проверка меню и кнопок','Kontrola menu a tlačítek'),l('Проверка разных размеров экрана','Kontrola různých šířek')],[l('Проверка пути до формы','Kontrola cesty k formuláři'),l('Проверка подтверждения','Kontrola potvrzení')],[l('Сравнение версий','Porovnání verzí'),l('Проверка сайта после выпуска','Kontrola webu po nasazení')]],
    'bug-fixing': [[l('Страница и точный шаг','Stránka a přesný krok'),l('Сообщение при отправке','Hláška při odeslání')],[l('Устройство и ширина экрана','Zařízení a šířka displeje'),l('Скриншот и ожидаемый вид','Snímek a očekávaný vzhled')],[l('Что поменялось','Co se změnilo'),l('Какая версия сейчас открывается','Jaká verze se zobrazuje')]]
  };
  const [title, intro, options, secondary, type] = data;
  const currency = new Intl.NumberFormat(cs ? 'cs-CZ' : 'ru-RU', {maximumFractionDigits:0});
  const fmt = n => currency.format(n)+'\u00a0Kč';
  const localDate = delta => {
    const d = new Date();
    d.setDate(d.getDate() + delta);
    return [d.getFullYear(), d.getMonth()+1, d.getDate()].map(x=>String(x).padStart(2,'0')).join('-');
  };
  const dateLabel = value => new Intl.DateTimeFormat(cs ? 'cs-CZ' : 'ru-RU').format(new Date(value+'T12:00:00'));
  const opts = list => list.map((name,i)=>`<option value="${i}">${name}</option>`).join('');
  const date = (key,label,days,min=days) => `<label>${label}<input type="date" name="${key}" value="${localDate(days)}" min="${localDate(min)}" required></label>`;
  const hours = ['09:00','11:30','14:00','16:30'];
  const extras = type === 'appointment' ? date('date',l('Дата','Datum'),1,0) + `<label>${l('Время','Čas')}<select name="time">${opts(hours)}</select></label>`
    : type === 'clean' ? `<label>${l('Площадь, м²','Plocha, m²')}<input type="number" name="area" value="60" min="15" max="600" required></label><div class="ix-check"><label><input type="checkbox" name="windows">${l('Мытьё окон','Mytí oken')}</label><label><input type="checkbox" name="oven">${l('Чистка духовки','Čištění trouby')}</label></div>`
    : type === 'stay' ? date('arrive',l('Заезд','Příjezd'),1,0) + date('leave',l('Выезд','Odjezd'),3,2) + `<label>${l('Гости','Hosté')}<select name="guests">${[1,2,3,4,5].map(n=>`<option>${n}</option>`).join('')}</select></label>` : '';
  const tabLabels = {appointment:l('Услуга','Služba'),stay:l('Номер','Pokoj'),clean:l('Тип уборки','Typ úklidu'),course:l('Уровень','Úroveň'),catalog:l('Категория','Kategorie'),jobs:l('Направление','Oblast'),brief:l('Задача','Cíl')};
  const section = document.createElement('section');
  section.className = 'ix-section';
  section.id = 'interactive-demo';
  section.innerHTML = `<div class="ix-inner wrap">
    <div class="ix-header"><span class="ix-badge">${l('ИНТЕРАКТИВНОЕ ДЕМО','INTERAKTIVNÍ UKÁZKA')}</span><h2>${title}</h2><p>${intro}</p></div>
    <div class="ix-grid">
      <form class="ix-controls" autocomplete="off">
        <fieldset><legend>${tabLabels[type]}</legend><div class="ix-options">${options.map(([name],i)=>`<label><input type="radio" name="choice" value="${i}" ${i===0?'checked':''}><span>${name}</span></label>`).join('')}</div></fieldset>
        <div class="ix-fields">${secondary ? `<label>${secondary[0]}<select name="secondary">${opts(secondary[1])}</select></label>` : ''}${extras}</div>
        <button class="ix-button" type="submit">${l('Собрать пример','Vytvořit ukázku')}</button>
      </form>
      <div class="ix-summary"><span class="ix-small">${l('ПРЕДПРОСМОТР','NÁHLED')}</span><div class="ix-output"></div><p class="ix-disclaimer">${l('Демонстрационные данные. Ничего не отправляется и не бронируется.','Ilustrační údaje. Nic se neodesílá ani nerezervuje.')}</p><p class="ix-status" role="status"></p></div>
    </div>
  </div>`;
  hero.after(section);
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      document.body.classList.toggle('ix-in-view', entry.isIntersecting);
    }, {rootMargin:'-30% 0px -30% 0px'});
    observer.observe(section);
  }
  for (const link of document.querySelectorAll('.industry-actions a.primary, .site-nav .nav-inner > a.btn.primary')) {
    link.href = '#interactive-demo';
    link.textContent = l('Попробовать в демо','Vyzkoušet ukázku');
  }
  const form = section.querySelector('form');
  const output = section.querySelector('.ix-output');
  const status = section.querySelector('.ix-status');
  const catalog = [
    [[l('Настольная лампа','Stolní lampa'),890],[l('Подвесной светильник','Závěsné svítidlo'),1590]],
    [[l('Набор коробов','Sada boxů'),490],[l('Модульная полка','Modulární police'),1290]],
    [[l('Хлопковый плед','Bavlněný pléd'),690],[l('Льняная наволочка','Lněný povlak'),390]]
  ];
  const render = (submit=false) => {
    const f = form.elements;
    if (type === 'stay' && f.arrive.value) {
      const ms = Date.parse(f.arrive.value) + 86400000;
      f.leave.min = new Date(ms).toISOString().slice(0,10);
      if (f.leave.value && f.leave.value < f.leave.min) f.leave.value = f.leave.min;
    }
    const i = Number(f.choice.value);
    const [name,price] = options[i];
    const rows = [];
    let problem = '';
    if (secondary) rows.push([secondary[0],secondary[1][Number(f.secondary.value)]]);
    if (type === 'appointment' && f.date.value && f.date.validity.valid) {
      rows.push([l('Выбранное время','Vybraný čas'),dateLabel(f.date.value)+' · '+hours[Number(f.time.value)]]);
      if (price) rows.push([l('Пример цены от','Ukázková cena od'),fmt(price + (Number(f.secondary.value) ? [0,200,250][i] : 0))]);
    } else if (type === 'clean' && f.area.validity.valid) {
      const base = Math.max(1500,Math.round(Number(f.area.value)*price/10)*10);
      if (f.windows.checked) rows.push([l('Мытьё окон','Mytí oken'),fmt(450)]);
      if (f.oven.checked) rows.push([l('Чистка духовки','Čištění trouby'),fmt(300)]);
      rows.push([l('Ориентир','Orientační cena'),fmt(base+(f.windows.checked?450:0)+(f.oven.checked?300:0))]);
    } else if (type === 'stay' && f.arrive.value && f.leave.value && f.arrive.validity.valid && f.leave.validity.valid) {
      const nights = Math.round((Date.parse(f.leave.value)-Date.parse(f.arrive.value))/86400000);
      rows.push([l('Ночей','Počet nocí'),String(nights)]);
      if (Number(f.guests.value)>[2,3,5][i]) problem=l('Для такого количества гостей выберите номер побольше.','Pro tento počet hostů vyberte větší pokoj.');
      else rows.push([l('Стоимость за весь период','Cena za celý pobyt'),fmt(nights*price)]);
    } else if (type === 'course') {
      rows.push([l('Расписание','Rozvrh'),(Number(f.secondary.value) ? [l('Пн','Po'),l('Вт','Út'),l('Ср','St')] : [l('Сб','So'),l('Вт и чт','Út a čt'),l('Пн и ср','Po a st')])[i]+' · '+(Number(f.secondary.value)?'19:00':i===0?'10:00':'17:30')]);
      rows.push([l('Цель курса','Cíl kurzu'),[l('Базовые фразы','Základní fráze'),l('Повседневные ситуации','Běžné situace'),l('Уверенная беседа','Samostatná konverzace')][i]]);
    } else if (type === 'catalog') {
      catalog[i].forEach(([item,p])=>rows.push([item,fmt(p)]));
    } else if (type === 'jobs') {
      rows.push([l('Пример смены','Ukázka směny'),(Number(f.secondary.value)?['17:00–21:00','16:00–20:00','09:00–13:00']:['12:00–20:00','06:00–14:00','09:00–17:00'])[i]]);
      rows.push([l('Что важно','Požadavek'),[l('Знание города','Znalost města'),l('Точность комплектации','Přesnost při vychystávání'),l('Вежливая переписка','Zdvořilá písemná komunikace')][i]]);
    } else if (type === 'brief') {
      briefs[slug][i].forEach((item,j)=>rows.push([String(j+1).padStart(2,'0'),item]));
    }
    if (!rows.length) problem ||= l('Проверьте значения в полях.','Zkontrolujte hodnoty v polích.');
    const heading = document.createElement('h3');
    heading.textContent = name;
    output.replaceChildren(heading);
    const dl = document.createElement('dl');
    rows.forEach(([label,value])=>{
      const row=document.createElement('div'), dt=document.createElement('dt'), dd=document.createElement('dd');
      dt.textContent=label; dd.textContent=value; row.append(dt,dd); dl.append(row);
    });
    output.append(dl);
    if (problem) {
      const p=document.createElement('p'); p.className='ix-error'; p.textContent=problem; output.append(p);
    }
    status.textContent = submit ? problem || l('Пример готов. Данные не отправлены.','Ukázka je připravena. Údaje nebyly odeslány.') : '';
  };
  form.addEventListener('input',()=>render());
  form.addEventListener('submit',e=>{
    e.preventDefault();
    render(true);
    if (window.matchMedia('(max-width:680px)').matches) {
      status.scrollIntoView({block:'nearest'});
    }
  });
  render();
})();
