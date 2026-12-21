(()=>{
const root=document.documentElement,key='isthmia-theme';
try{if(localStorage.getItem(key)==='dark')root.dataset.theme='dark'}catch{}
addEventListener('DOMContentLoaded',()=>{
const b=document.createElement('button');
b.type='button'; b.id='theme-switch';
b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z"/><g><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></g></svg>';
document.querySelector('header .lang-picker').before(b);
function label(){
const names={el:['Σκοτεινή εμφάνιση','Φωτεινή εμφάνιση'],en:['Dark mode','Light mode'],fr:['Mode sombre','Mode clair'],de:['Dunkler Modus','Heller Modus'],es:['Modo oscuro','Modo claro'],it:['Modalità scura','Modalità chiara']};
b.title=(names[root.lang.split('-')[0]]||names.en)[Number(root.dataset.theme==='dark')];b.setAttribute('aria-label',b.title)
}
b.onclick=()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem(key,root.dataset.theme)}catch{}label()};
label();new MutationObserver(label).observe(root,{attributes:true,attributeFilter:['lang']})
})
})();
