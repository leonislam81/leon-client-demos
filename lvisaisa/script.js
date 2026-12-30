for(const image of document.images){
 const show=()=>{if(image.naturalWidth){image.classList.add('ready');image.parentElement.classList.add('readyBox')}};
 image.addEventListener('load',show);
 if(image.complete)show();
}
const menu=document.querySelector('#menu'),nav=document.querySelector('#nav');
function toggle(open){
 nav.classList.toggle('open',open);
 menu.setAttribute('aria-expanded',String(open));
}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('keydown',event=>{
 if(event.key==='Escape' && nav.classList.contains('open')){toggle(false);menu.focus()}
});
document.addEventListener('click',event=>{if(!menu.contains(event.target))toggle(false)});
const pause=document.querySelector('.pause');
if(pause)pause.onclick=()=>{
 const scene=document.querySelector('.scene');
 const stop=scene.style.animationPlayState!=='paused';
 scene.style.animationPlayState=stop?'paused':'running';
 pause.textContent=stop?'▶':'Ⅱ';
 pause.setAttribute('aria-label',stop?'Jatka kuvan liikettä':'Pysäytä kuvan liike');
};
const form=document.querySelector('form');
if(form)form.onsubmit=event=>{
 event.preventDefault();
 const status=form.querySelector('[role=status]');
 for(const field of form.querySelectorAll('input,textarea')){
 const invalid=!field.value.trim()||!field.validity.valid;
 field.setAttribute('aria-invalid',String(invalid));
 if(invalid){status.textContent=field.type==='email'?'Anna toimiva sähköpostiosoite.':'Täytä kenttä: '+field.parentElement.textContent.trim();field.focus();return}
 }
 form.reset();
 status.textContent='Kiitos! Lomake on täytetty oikein. Tämä on demo, joten viestiä ei lähetetty.';
};
