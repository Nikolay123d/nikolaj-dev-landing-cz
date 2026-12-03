const form=document.querySelector('[data-demo-form]');
const output=form?.querySelector('output');
const field=form?.querySelector('select');
document.querySelectorAll('[data-choice]').forEach((el)=>el.addEventListener('click',()=>{
  if(field) field.value=el.dataset.choice;
}));
if(form?.querySelector('input[type=date]')) {
  const d=new Date(); d.setMinutes(d.getMinutes()-d.getTimezoneOffset()); form.querySelector('input[type=date]').min=d.toISOString().slice(0,10);
}
form?.addEventListener('submit',(event)=>{
  event.preventDefault();
  if(!form.reportValidity())return;
  const data=new FormData(form);
  const fields=[field.value,data.get('date'),data.get('slot'),data.get('area')?String(data.get('area'))+' m²':'',data.get('place')].filter(Boolean);
  output.textContent=form.dataset.done+'\n'+fields.join(' · ');
  output.focus({preventScroll:true});
});
const dialog=document.querySelector('.i-dialog');
document.querySelectorAll('.gallery-grid button').forEach(button=>button.addEventListener('click',()=>{
  const img=button.querySelector('img'); const zoom=dialog.querySelector('img'); zoom.src=img.src;zoom.alt=img.alt;dialog.showModal();
}));
dialog?.querySelector('button').addEventListener('click',()=>dialog.close());
