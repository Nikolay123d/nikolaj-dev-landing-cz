'use strict';
const q=(s)=>document.querySelector(s),all=(s)=>[...document.querySelectorAll(s)],loc=q('html').lang==='cs';
const l=(ru,cz)=>loc?cz:ru;
const state={step:0,layout:0,material:0,width:300};
const materials=['#b18a61','#82977d','#c9cbc8'];
const labels=[l('Дуб','Dub'),l('Шалфей','Šalvěj'),l('Светлый мат','Světlý mat')],layouts=[l('Линейная','Rovná'),l('Угловая','Rohová'),l('С островом','S ostrůvkem')];
const box=(x,y,w,h,fill='#53695c',r=1)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'" rx="'+r+'"/>';
function draw(){
 const c=materials[state.material],n=Math.max(3,Math.floor(state.width/61)),w=330/n;let s=box(0,0,660,350,'url(#wall)')+'<path d="M0 245H660V350H0Z" fill="url(#floor)"/><path d="M0 249H660M0 282H660M0 318H660M280 247L189 350M440 247l100 103" fill="none" stroke="#88735b" opacity=".22"/><rect x="474" y="46" width="145" height="152" fill="#dbe5d8" stroke="#726b5b" stroke-width="8"/><path d="M545 47v152M475 123h144" stroke="#fff9e9" stroke-width="5"/><path d="M107 67h329" stroke="#9e9179" stroke-width="5"/>';
 for(let i=0;i<n;i++){let x=96+i*w;s+=box(x+1,198,w-2,89,c,3)+box(x+w*.33,211,w*.34,3,'#334639')+box(x+1,83,w-2,64,i%2?c:'#f9f5e8',2)+box(x+w*.43,131,w*.15,3,'#5a5141')}
 s+=box(92,185,338,15,'#413e34',3)+box(195,189,63,5,'#141a18')+'<path d="M224 189v-17q0-13 12-13t12 10" fill="none" stroke="#4c5449" stroke-width="4"/><path d="M146 0v48m188-48v48" stroke="#514635" stroke-width="2"/><path d="M128 65l13-18h12l13 18zm188 0 13-18h12l13 18z" fill="#b98f54"/>';
 if(state.layout===1)s+='<path d="M426 186l128 47v67l-128-15z" fill="'+c+'"/><path d="M423 184l130 45v13l-130-43z" fill="#413e34"/>';
 if(state.layout===2)s+='<path d="M223 259h294v64H223z" fill="'+c+'"/><path d="M223 245h270l30 17H206z" fill="#51483c"/><path d="M310 267v49m96-49v49" stroke="#665847" opacity=".6"/>';
 q('#drawing').innerHTML=s;q('#caption').textContent=layouts[state.layout]+' · '+labels[state.material]+' · '+state.width+' cm';q('#snapshot').textContent=q('#caption').textContent;q('#widthOut').textContent=state.width+' cm';
}
function step(n){state.step=n;all('[role=tab]').forEach((b,i)=>{b.setAttribute('aria-selected',i===n);b.tabIndex=i===n?0:-1});all('[role=tabpanel]').forEach((x,i)=>x.hidden=i!==n);q('#back').hidden=n===0;q('#next').hidden=n===2;}
all('[role=tab]').forEach((b,i)=>{b.onclick=()=>step(i);b.onkeydown=e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const n=e.key==='Home'?0:e.key==='End'?2:(i+(e.key==='ArrowRight'?1:2))%3;step(n);all('[role=tab]')[n].focus();}});
all('[data-group]').forEach(b=>b.onclick=()=>{let k=b.dataset.group;state[k]=Number(b.dataset.n);all('[data-group='+k+']').forEach(x=>x.setAttribute('aria-pressed',x===b));draw();});
q('#width').oninput=e=>{state.width=Number(e.target.value);draw()};q('#next').onclick=()=>{step(state.step+1);all('[role=tab]')[state.step].focus()};q('#back').onclick=()=>{step(state.step-1);all('[role=tab]')[state.step].focus()};
q('#reset').onclick=()=>{state.layout=0;state.material=0;state.width=300;q('#width').value=300;all('[data-group]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.n==='0'));draw();step(0);q('#t0').focus();};
step(0);draw();

q('#download-brief').addEventListener('click',()=>{
 const original=q('#drawing').ownerSVGElement;
 const plan=original.cloneNode(true);
 plan.setAttribute('xmlns','http://www.w3.org/2000/svg');
 plan.setAttribute('viewBox','0 0 660 462');
 plan.setAttribute('width','660');plan.setAttribute('height','462');
 plan.removeAttribute('role');plan.removeAttribute('aria-label');
 const NS='http://www.w3.org/2000/svg';
 function append(tag,attrs,value) {
  const x=document.createElementNS(NS,tag);Object.entries(attrs).forEach(([k,v])=>x.setAttribute(k,v));if(value)x.textContent=value;plan.append(x);
 }
 append('rect',{x:0,y:350,width:660,height:112,fill:'#f8f6ec'});
 append('text',{x:20,y:376,fill:'#1b332a','font-family':'system-ui','font-size':16,'font-weight':700},l('FORMA STUDIO · ДЕМО-БРИФ','FORMA STUDIO · DEMO ZADÁNÍ'));
 append('text',{x:20,y:402,fill:'#1b332a','font-family':'system-ui','font-size':17},q('#snapshot').textContent);
 append('text',{x:20,y:430,fill:'#33443b','font-family':'system-ui','font-size':13},l('Концепция, не производственный чертёж и не смета.','Koncept, nikoli výrobní výkres ani rozpočet.'));
 const blob=new Blob([new XMLSerializer().serializeToString(plan)],{type:'image/svg+xml;charset=utf-8'});
 const uri=URL.createObjectURL(blob), a=Object.assign(document.createElement('a'),{href:uri,download:'forma-demo-kitchen.svg'});
 a.click();setTimeout(()=>URL.revokeObjectURL(uri),1200);
 q('#brief-status').textContent=l('Файл подготовлен. Настройки не отправлялись.','Soubor je připraven. Nastavení se neodeslalo.');
});
