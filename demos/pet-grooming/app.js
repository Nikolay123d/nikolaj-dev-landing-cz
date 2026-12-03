(() => {
  const form=document.querySelector('#booking form');
  if(!form) return;
  const cs=document.documentElement.lang==='cs', service=form.elements.namedItem('service'), size=form.elements.namedItem('size'), slot=form.elements.namedItem('slot'), output=form.querySelector('.preview');
  form.querySelector('button').disabled=false;
  document.querySelectorAll('[data-choose]').forEach(a=>a.addEventListener('click',()=>{service.value=a.dataset.choose;output.hidden=true;}));
  form.addEventListener('change',()=>{output.hidden=true;});
  form.addEventListener('submit',e=>{e.preventDefault();const choice=service.selectedOptions[0].textContent;
    output.hidden=false;
    output.textContent=cs?`Poptávka: ${choice} · ${size.value} · ${slot.value}. Jde o demo, nic se neodeslalo.`:`Запрос: ${choice} · ${size.value} · ${slot.value}. Это демо, ничего не отправлено.`;
  });
})();
