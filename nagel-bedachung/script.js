'use strict';
const one = s => document.querySelector(s);
const menu = one('#menu'), nav = one('#nav');
function toggle(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}
menu.onclick = () => toggle(!nav.classList.contains('open'));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    toggle(false);
    menu.focus();
  }
});
for (const type of ['click','focusin']) document.addEventListener(type, e=>{
  if (!nav.contains(e.target) && !menu.contains(e.target)) toggle(false);
});
menu.addEventListener('click',()=>{if(nav.classList.contains('open')) nav.firstElementChild.focus()});
const photo=one('.back img');
if(photo){
  let index=0;
  const captions=["Schieferfassade mit Adlerornamenten", "Rotes Ziegeldach mit schieferverkleideter Gaube", "Übergang zwischen Ziegeldeckung und Abdichtung", "Vorbewitterte Kupferrinne an der Traufe", "Abdichtung mit Notüberlauf", "Abgedichtete Dachdurchführung", "Kupferdach mit Stehfalz", "Schieferdeckung mit Kupferanschlüssen"];
  document.querySelectorAll('.controls button').forEach((button,i)=>{
    button.onclick=()=>{
      index=(index+(i?1:7))%8;
      photo.src='assets/img/'+(index?'0'+index+'.webp':'titel.jpg');
      photo.alt=captions[index];
      one('.controls span').textContent='0'+(index+1);
      photo.parentElement.classList.toggle('detail',index!==0);
    };
  });
}
const modal=one('dialog');
if(modal){
  document.querySelectorAll('.zoom').forEach(b=>b.onclick=()=>{
    const copy=b.querySelector('img').cloneNode();
    copy.loading='eager';
    modal.querySelector('div').replaceChildren(copy);
    modal.querySelector('p').textContent=copy.alt;
    modal.showModal();
  });
  modal.onclick=e=>{if(e.target===modal || e.target.closest('button')) modal.close()};
}
const form=one('form');
if(form){
  const [who,contact,topic,message,submit]=form.elements;
  const status=form.querySelector('[role=status]');
  const wanted=new URLSearchParams(location.search).get('thema');
  if([...topic.options].some(o=>o.value===wanted))topic.value=wanted;
  submit.disabled=false;
  form.oninput=e=>{e.target.setCustomValidity('');status.textContent=''};
  form.onsubmit=e=>{
    e.preventDefault();
    const value=contact.value.trim();
    who.setCustomValidity(who.value.trim()?'':'Bitte geben Sie einen Namen ein.');
    contact.setCustomValidity(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ||
      (/^\+?[\d ()/-]+$/.test(value) && /^\d{6,15}$/.test(value.replace(/\D/g,'')))?'':'Bitte geben Sie eine Telefonnummer oder E-Mail-Adresse ein.');
    topic.setCustomValidity(topic.value?'':'Bitte wählen Sie ein Anliegen.');
    message.setCustomValidity(message.value.trim()?'':'Bitte geben Sie eine Nachricht ein.');
    if(form.reportValidity())status.textContent='Demo – es wurde nichts gesendet';
  };
}
