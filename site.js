
const html=document.documentElement;const menu=document.querySelector('[data-menu]');const toggle=document.querySelector('[data-menu-toggle]');if(toggle){toggle.addEventListener('click',()=>{const open=menu.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});}const languageButtons=document.querySelectorAll('[data-language],[data-set-lang]');
function buttonLanguage(button){return button.dataset.language||button.dataset.setLang;}
function setLanguage(language){
 html.lang=language;
 localStorage.setItem('isthmia-language',language);
 localStorage.setItem('isthmia-lang',language);
 languageButtons.forEach(button=>button.classList.toggle('active',buttonLanguage(button)===language));
 document.querySelectorAll('[data-lang]').forEach(element=>{element.style.display=element.dataset.lang===language?'revert':'none';});
 menu?.classList.remove('open');
}
languageButtons.forEach(button=>button.addEventListener('click',()=>setLanguage(buttonLanguage(button))));
const saved=localStorage.getItem('isthmia-language')||localStorage.getItem('isthmia-lang')||'el';
setLanguage(saved);
const year=document.querySelector('[data-year]');if(year)year.textContent=new Date().getFullYear();const form=document.querySelector('[data-contact-form]');if(form){form.addEventListener('submit',e=>{e.preventDefault();const fd=new FormData(form);const name=String(fd.get('name')||'').trim();const phone=String(fd.get('phone')||'').trim();const subject=String(fd.get('subject')||'').trim();const message=String(fd.get('message')||'').trim();const status=form.querySelector('.status');if(name.length<2||phone.length<6||message.length<5){status.textContent='Συμπληρώστε όνομα, τηλέφωνο και μήνυμα.';return;}status.textContent='';const text=`Νέο μήνυμα από isthmia.gr%0AΌνομα: ${encodeURIComponent(name)}%0AΤηλέφωνο: ${encodeURIComponent(phone)}%0AΘέμα: ${encodeURIComponent(subject)}%0AΜήνυμα: ${encodeURIComponent(message)}`;window.open(`https://wa.me/306906854686?text=${text}`,'_blank','noopener');});}
