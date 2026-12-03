(() => {
  "use strict";
  const l = (ru, cs) => document.documentElement.lang === "cs" ? cs : ru;
  const slug = window.demoSlug;
  const content = {
    "auto-service": {
      mode: "service", title: l("С чего начнём?", "S čím začneme?"), label: l("Приём автомобиля", "Servisní příjem"),
      intro: l("Выберите отдельную операцию. Тип машины и пример времени уточняются на следующем шаге.", "Vyberte konkrétní práci. Typ vozu a ukázkový termín upřesníte v dalším kroku."),
      entries: [
        [l("Диагностика", "Diagnostika"), l("Если загорелся индикатор или появился необычный звук.", "Když svítí kontrolka nebo se ozývá nezvyklý zvuk."), l("Первичная проверка", "Úvodní kontrola")],
        [l("Замена масла", "Výměna oleje"), l("Плановое обслуживание: уточнение масла и фильтра под автомобиль.", "Pravidelná údržba: upřesnění oleje a filtru podle vozu."), l("Обслуживание", "Údržba")],
        [l("Замена шин", "Přezutí kol"), l("Сезонная замена колёс. Выберите тип машины, затем время.", "Sezónní výměna kol. Vyberte typ vozu a potom čas."), l("Сезонный сервис", "Sezónní servis")]
      ]
    },
    cleaning: {
      mode: "compare", title: l("Что именно нужно убрать?", "Co přesně potřebujete uklidit?"), label: l("Сравнение уборки", "Srovnání úklidu"),
      intro: l("Выберите подходящий объём. Следующий шаг рассчитает иллюстративную стоимость по площади и дополнительным работам.", "Vyberte vhodný rozsah. Další krok ukáže ilustrační cenu podle plochy a doplňkových prací."),
      entries: [
        [l("Регулярная", "Pravidelný úklid"), l("Санузел, поверхности и полы для поддержания порядка.", "Koupelna, povrchy a podlahy pro průběžnou údržbu."), l("Для дома", "Pro domácnost")],
        [l("Генеральная", "Generální úklid"), l("Более тщательная уборка. Окна и духовку можно добавить отдельно.", "Důkladnější úklid. Okna a troubu lze přidat zvlášť."), l("Расширенный объём", "Rozšířený rozsah")],
        [l("Офис", "Úklid kanceláře"), l("Рабочие и общие зоны. Укажите общую площадь помещения.", "Pracovní a společné prostory. Zadejte celkovou plochu."), l("Для бизнеса", "Pro firmu")]
      ]
    },
    "clinic-doctor": {
      mode: "care", title: l("Выберите цель визита", "Vyberte důvod návštěvy"), label: l("Маршрут пациента", "Cesta pacienta"),
      intro: l("Ни медицинские подробности, ни контактные данные не нужны. Здесь только демонстрация записи.", "Nepotřebujeme zdravotní informace ani kontaktní údaje. Jde pouze o ukázku objednání."),
      entries: [
        [l("Первичный осмотр", "Vstupní prohlídka"), l("Для знакомства с клиникой и первого планового осмотра.", "Pro seznámení s klinikou a první plánovanou prohlídku."), l("Первое обращение", "První návštěva")],
        [l("Гигиена", "Dentální hygiena"), l("Когда подходящее направление уже известно.", "Pokud už víte, jaký typ návštěvy potřebujete."), l("Отдельное направление", "Samostatná služba")],
        [l("Консультация", "Konzultace"), l("Чтобы предварительно обсудить вопросы о возможных следующих шагах.", "Pro předběžnou domluvu o možných dalších krocích."), l("Уточнить варианты", "Upřesnění možností")]
      ]
    },
    education: {
      mode: "course", title: l("Программы по уровню", "Programy podle úrovně"), label: l("Сравнение форматов", "Srovnání programů"),
      intro: l("Сравните учебную цель, затем откройте пример расписания для очного или онлайн-формата.", "Porovnejte cíl výuky a otevřete ukázkový rozvrh pro prezenční nebo online formu."),
      entries: [
        ["A1", l("Знакомство, базовые фразы и первые короткие диалоги.", "Seznámení, základní fráze a první krátké rozhovory."), l("С нуля", "Od začátku")],
        ["A2", l("Повседневные ситуации и расширение базового словаря.", "Běžné situace a rozšíření základní slovní zásoby."), l("Есть основа", "Máte základy")],
        ["B1", l("Связная речь и беседы на знакомые темы.", "Souvislé vyjadřování a rozhovory o známých tématech."), l("Самостоятельный уровень", "Samostatná úroveň")]
      ]
    },
    fitness: {
      mode: "service", title: l("Найдите формат тренировки", "Najděte svůj formát tréninku"), label: l("Выбор программы", "Volba programu"),
      intro: l("Сравните, где и с кем проходят занятия. Цель и пример времени выбираются дальше.", "Porovnejte, kde a s kým budete cvičit. Cíl a ukázkový čas vyberete následně."),
      entries: [
        [l("Персональная", "Individuální"), l("Один на один: техника, темп и упражнения под текущий уровень.", "Jeden na jednoho: technika, tempo a cviky podle současné úrovně."), l("С тренером", "S trenérem")],
        [l("Групповая", "Skupinová"), l("Общая программа и поддержка участников.", "Společný program a motivace ve skupině."), l("В группе", "Ve skupině")],
        [l("Онлайн", "Online"), l("Дистанционный формат без визита в зал.", "Na dálku, bez návštěvy posilovny."), l("Удалённо", "Na dálku")]
      ]
    },
    "hotel-apartment": {
      mode: "stay", title: l("Сравните варианты размещения", "Porovnejte typy ubytování"), label: l("Номера и вместимость", "Pokoje a kapacita"),
      intro: l("Фотографии и параметры иллюстративные. Выберите номер, затем рассчитайте пример стоимости на свои даты. Это не проверка наличия.", "Fotografie a parametry jsou ilustrační. Vyberte pokoj a spočítejte ukázku ceny pro své datum. Nejde o ověření dostupnosti."),
      entries: [
        [l("Стандарт", "Standard"), l("Компактный вариант для короткой поездки вдвоём.", "Kompaktní varianta na krátkou cestu ve dvou."), l("До 2 гостей", "Až 2 hosté"), "04"],
        [l("Студия", "Studio"), l("Больше пространства для отдыха после поездки.", "Více prostoru k odpočinku po cestě."), l("До 3 гостей", "Až 3 hosté"), "03"],
        [l("Апартаменты", "Apartmán"), l("Вариант для семьи или компании, которой нужно больше места.", "Varianta pro rodinu či skupinu, která potřebuje více místa."), l("До 5 гостей", "Až 5 hostů"), "14"]
      ]
    },
    "law-accounting": {
      mode: "care", title: l("С чем обратиться на первую консультацию?", "S čím přijít na první konzultaci?"), label: l("Темы обращения", "Témata konzultace"),
      intro: l("Примеры показывают, как устроить приём обращений. Это не юридическая консультация; документы и персональные данные не вводятся.", "Příklady ukazují, jak může vypadat příjem dotazů. Nejde o právní radu; nevkládejte podklady ani osobní údaje."),
      entries: [
        [l("Договор", "Smlouva"), l("Обозначить тип договора и вопрос, который хочется обсудить.", "Upřesnit druh smlouvy a otázku, kterou chcete prodiskutovat."), l("Проверка условий", "Podmínky smlouvy")],
        [l("Учёт и налоги", "Účetnictví a daně"), l("Описать общий вид деятельности и определить вопросы для разговора.", "Popsat obecný druh činnosti a vymezit témata rozhovoru."), l("Уточнение задачи", "Upřesnění zadání")],
        [l("Регистрация бизнеса", "Založení podnikání"), l("Подготовить перечень вопросов о форме бизнеса и этапах оформления.", "Připravit si otázky k formě podnikání a jednotlivým krokům."), l("Первый шаг", "První krok")]
      ]
    }
  }[slug];
  const preview = document.querySelector("#interactive-demo");
  if (!content || !preview || document.querySelector("#demo-customer-path")) return;

  const box = document.createElement("section");
  box.id = "demo-customer-path";
  box.className = "nroute nroute-" + content.mode;
  box.setAttribute("aria-labelledby", "demo-customer-title");
  const article = ([name, detail, note, image], i) => `<article class="nroute-card">
    ${image ? `<img src="../../assets/images/demo-media/hotel-apartment/photo-${image}.jpg" alt="" loading="lazy" decoding="async" width="640" height="400">` : ""}
    <div class="nroute-card-copy"><div class="nroute-card-meta"><span>${note}</span><b aria-hidden="true">0${i + 1}</b></div>
      <h3>${name}</h3><p>${detail}</p>
      <button type="button" class="nroute-pick" data-nroute-choice="${i}" aria-label="${l("Выбрать", "Vybrat")} · ${name}">${l("Выбрать", "Vybrat")}
        <svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h9m-4-4 4 4-4 4"/></svg></button>
    </div></article>`;
  box.innerHTML = `<div class="wrap nroute-inner"><div class="nroute-heading">
    <div><p class="nroute-label">${content.label} · ${l("ДЕМО", "UKÁZKA")}</p><h2 id="demo-customer-title">${content.title}</h2></div>
    <p>${content.intro}</p></div><div class="nroute-grid">${content.entries.map(article).join("")}</div></div>`;
  preview.before(box);

  const updateLink = document.querySelector('.industry-actions a.soft[href="#offers"]');
  if (updateLink) { updateLink.href = "#demo-customer-path"; }
  box.addEventListener("click", event => {
    const picked = event.target.closest("[data-nroute-choice]");
    if (!picked) return;
    const radio = [...preview.querySelectorAll('input[type="radio"][name="choice"]')].find(input => input.value === picked.dataset.nrouteChoice);
    if (!radio) return;
    radio.click();
    if (location.hash !== "#interactive-demo") history.replaceState(null, "", "#interactive-demo");
    preview.scrollIntoView({block:"start"});
    preview.querySelector(".ix-controls")?.setAttribute("tabindex", "-1");
    preview.querySelector(".ix-controls")?.focus({preventScroll:true});
  });
})();
