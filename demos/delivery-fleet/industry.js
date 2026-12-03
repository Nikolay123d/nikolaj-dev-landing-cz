(() => {
  const form=document.querySelector('[data-rf-form]');
  const result=document.querySelector('.rf-result');
  if(!form || !result) return;
  const cs=document.documentElement.lang==='cs';
  form.querySelector('button[type=submit]').disabled=false;
  const from=form.elements.namedItem('from'), to=form.elements.namedItem('to'), mode=form.elements.namedItem('mode');
  document.querySelectorAll('[data-rf-mode]').forEach(a=>a.addEventListener('click',()=>{mode.value=a.dataset.rfMode;result.hidden=true;}));
  const size=form.elements.namedItem("size"), pickup=form.elements.namedItem("pickup");
  [from,to,mode,size,pickup].forEach(field=>field.addEventListener('input',()=>{field.setCustomValidity('');if(field===from)to.setCustomValidity('');result.hidden=true;}));
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const a=from.value.trim(), b=to.value.trim();
    if(!a || !b){const target=a?to:from;target.setCustomValidity(cs?'Doplňte prosím místo.':'Укажите точку маршрута.');target.reportValidity();return;}
    if(a.toLowerCase()===b.toLowerCase()){to.setCustomValidity(cs?'Místo doručení se musí lišit od místa vyzvednutí.':'Укажите другую точку доставки.');to.reportValidity();return;}
    const task=mode.selectedOptions[0].textContent;
    result.textContent=cs?`Připravená trasa: ${a} → ${b}. Typ: ${task} · ${size.value}${pickup.value ? " · " + pickup.value : ""}. Jde o nezávaznou ukázku, nic se neodeslalo.`:`Маршрут подготовлен: ${a} → ${b}. Услуга: ${task} · ${size.value}${pickup.value ? " · " + pickup.value : ""}. Это демонстрация, данные не отправлены.`;
    result.hidden=false;
  });
})();
