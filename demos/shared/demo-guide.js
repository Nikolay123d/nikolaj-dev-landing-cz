(() => {
  "use strict";

  const slug = window.demoSlug || location.pathname.split("/").filter(Boolean).filter(part => part !== "index.html").at(-1);
  const routes = {
    "auto-service": ["Autoservis a detailing", "servisní nabídky, orientační ceny a kontaktní část"],
    "bakery-cafe": ["Pekárna a kavárna", "menu, atmosféru podniku a galerii", "menu", "gallery"],
    "beauty-salon": ["Salon krásy", "služby, ceník a rezervační část", "services", "booking"],
    "bug-fixing": ["Opravy a údržba webu", "rozsah prací, postup řešení a poptávku"],
    "business-website": ["Firemní web", "představení firmy, nabídku služeb a kontakt"],
    "cleaning": ["Úklidové služby", "typy úklidu, rozsah nabídky a poptávku"],
    "clinic-doctor": ["Ordinace a klinika", "přehled služeb, kontaktní údaje a ukázku poptávky"],
    "czechtrip": ["CzechTrip · výlety", "katalog výletů, filtr nabídky a rezervační okno", "tours", "flow"],
    "delivery-fleet": ["Rozvoz a logistika", "služby, zóny doručení a poptávku", "services", "zones"],
    "education": ["Kurzy a vzdělávání", "přehled programů, průběh a kontaktní část"],
    "event-photo": ["Fotograf a eventy", "ukázky stylu, balíčky a poptávku"],
    "fitness": ["Trenér a fitness", "strukturu nabídky, ceny a poptávku"],
    "hotel-apartment": ["Hotel a apartmány", "způsob představení ubytování, ceny a poptávku"],
    "law-accounting": ["Advokacie a účetnictví", "členění služeb, informace a kontakt"],
    "mvp-platform": ["MVP a platforma", "prezentaci produktu, rozsah nabídky a další krok"],
    "personal-brand": ["Osobní značka a portfolio", "představení služeb, ukázky a způsob kontaktování"],
    "product-catalog": ["Produktový katalog", "přehled položek, vizuální karty a poptávku"],
    "project-rescue": ["Audit a záchrana projektu", "přehled služeb, pracovní postup a poptávku"],
    "real-estate": ["Realitní web", "strukturu realitní nabídky, ukázkové kroky a kontakt"],
    "recruitment": ["Náborový web", "představení náboru, postup a kontaktní část"],
    "rempro": ["RemPro · rekonstrukce", "přehled služeb, galerii realizací v ukázce a kalkulační formulář", "services", "portfolio"],
    "restaurant-cafe": ["Restaurace a bistro", "menu, galerii a rezervační část", "menu", "booking"],
    "start-landing": ["Prodejní landing page", "strukturu nabídky, balíčky a poptávku"]
  };
  if (!Object.hasOwn(routes, slug)) return;

  const [name, highlights, firstId = "offers", secondId = "prices"] = routes[slug];
  const hero = document.querySelector("main .hero, #hero");
  if (!hero) return;
  const siteUrl = new URL("../../index.html", window.location.href);
  const catalogUrl = new URL(siteUrl);
  const leadUrl = new URL(siteUrl);
  catalogUrl.hash = "catalog";
  leadUrl.searchParams.set("lead", "1");
  leadUrl.searchParams.set("template", name);
  leadUrl.hash = "contacts";

  const make = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  };
  const makeLink = (text, href, cls) => {
    const link = make("a", cls, text);
    link.href = href;
    return link;
  };

  const region = make("div", "nd-guide");
  region.setAttribute("role", "region");
  region.setAttribute("aria-labelledby", "nd-demo-guide-title");
  const composition = make("div", "nd-guide__container");
  const introduction = make("div", "nd-guide__intro");
  const label = make("p", "nd-guide__label", "Nikolaj Dev / Interaktivní ukázka");
  const heading = make("h2", "nd-guide__title", name);
  heading.id = "nd-demo-guide-title";
  introduction.append(label, heading, make("p", "nd-guide__introtext",
    "Tuto ukázku vytvořilo studio Nikolaj Dev. Prohlédněte si, jak může vypadat web pro váš obor. Nejde o samostatnou nabídku služeb zobrazené značky."));

  const split = make("div", "nd-guide__grid");
  const browse = make("div", "nd-guide__card");
  browse.append(make("span", "nd-guide__number", "01 / Prohlídka"), make("h3", "", "Co si vyzkoušet"),
    make("p", "", "Projít si " + highlights + ". Obsah, ceny a formuláře slouží jako ukázka struktury webu."));
  const browseLinks = make("div", "nd-guide__actions");
  const first = document.getElementById(firstId);
  const second = document.getElementById(secondId);
  if (first) browseLinks.append(makeLink("Projít hlavní část ↓", "#" + first.id, "nd-guide__link"));
  if (second && second !== first) browseLinks.append(makeLink("Další část ↓", "#" + second.id, "nd-guide__link"));
  if (browseLinks.childNodes.length) browse.append(browseLinks);

  const enquire = make("div", "nd-guide__card nd-guide__card--offer");
  enquire.append(make("span", "nd-guide__number", "02 / Web pro vás"), make("h3", "", "Chcete podobný web?"),
    make("p", "", "Obsah, barvy i uspořádání můžeme upravit pro váš podnik. Poptávka vede přímo do studia Nikolaj Dev."));
  const offerLinks = make("div", "nd-guide__actions");
  offerLinks.append(makeLink("Poptat podobný web", leadUrl.href, "nd-guide__primary"),
    makeLink("Všechny ukázky", catalogUrl.href, "nd-guide__link"));
  enquire.append(offerLinks);
  split.append(browse, enquire);
  composition.append(introduction, split);
  region.append(composition);
  const following = hero.nextElementSibling;
  const after = following?.classList.contains("info-strip") ? following : hero;
  after.insertAdjacentElement("afterend", region);

  document.querySelectorAll(".demo-bar a.order, .demo-bar a.order-link, .nd-demo-bar a.order").forEach(link => {
    link.href = leadUrl.href;
    link.textContent = "Poptat podobný web";
  });
  document.querySelectorAll(".demo-bar a:not(.order,.order-link), .nd-demo-bar a:not(.order)").forEach(link => {
    if (!link.href.includes("../../") && !link.href.includes("index.html")) return;
    if (link.textContent.includes("Zpět")) link.href = catalogUrl.href;
  });
})();
