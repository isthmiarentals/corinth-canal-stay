const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)];
const covers=[
 ['ist4-filoxenia-garden.webp','Ο κήπος','The garden'],
 ['ist4-filoxenia-terrace.webp','Βεράντα · Isthmus Filoxenia','Terrace · Isthmus Filoxenia'],
 ['ist4-anna2.jpg','Διάπλους του Ισθμού','Canal cruise']
];
let idx=0, language='el';
const originalTitle=document.title;
const pick=(el,en)=>language==='el'?el:en;
const trFields=all('[data-placeholder]'), waLinks=all('[data-whats]');
trFields.forEach(n=>n.dataset.initial=n.placeholder);waLinks.forEach(n=>n.dataset.initial=n.href);
function showSlide(i){
 idx=i;
 const cap=covers[i][language==='el'?1:2];
 $('#cover').src=covers[i][0];
 $('#cover').alt=cap;
 all('.slides button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
}
all('.slides button').forEach((b,i)=>b.onclick=()=>showSlide(i));
const tr=all('[data-en]');
tr.forEach(n=>n.dataset.el=n.textContent);
function choose(l){
 language=l;
 document.documentElement.lang=l;
 document.title=pick(originalTitle,document.body.dataset.title+' | Isthmia.gr');
 tr.forEach(n=>n.textContent=n.dataset[l]);
 all('.languages button').forEach(b=>b.setAttribute('aria-pressed',l===b.lang));
 if($('#cover'))showSlide(idx);
 trFields.forEach(n=>n.placeholder=pick(n.dataset.initial,n.dataset.placeholder));
 waLinks.forEach(n=>n.href=pick(n.dataset.initial,n.dataset.whats));
 document.dispatchEvent(new Event('langupdate'));
}
all('.languages button').forEach(b=>b.onclick=()=>{choose(b.lang);try{localStorage.setItem('isthmia-language',b.lang);localStorage.setItem('lang-ist-v4',b.lang)}catch{}});
try{if((localStorage.getItem('isthmia-language')||localStorage.getItem('lang-ist-v4'))==='en')choose('en')}catch{}
const header=$('header'),menu=$('#menuBtn'),more=$('#more');
function solid(){header.classList.toggle('solid',scrollY>35)}
solid();addEventListener('scroll',solid,{passive:true});
function showMenu(open){
 header.classList.toggle('open',open);menu.setAttribute('aria-expanded',open);
 menu.querySelector('use').setAttribute('href',open?'#close':'#menu');
 if(!open)more.open=false;
}
const contact=$('.top-cta').cloneNode(true);
contact.className='contact-in-menu';$('#links').append(contact);
tr.push(contact);
menu.onclick=()=>showMenu(!header.classList.contains('open'));
document.addEventListener('click',e=>{
 if(e.target.closest('header a')||!header.contains(e.target))showMenu(false);
 if(!more.contains(e.target))more.open=false;
});
addEventListener('keydown',e=>{if(e.key==='Escape')showMenu(false)});
matchMedia('(max-width:890px)').addEventListener('change',()=>showMenu(false));
const gallery=$('#gallery');let active,pos=0;
function frame(k){
 const pics=photos[active].list;
 pos=(k+pics.length)%pics.length;
 const [src,el,en]=pics[pos];
 $('#photoError').hidden=true;
 $('#photo').src=src;
 $('#photo').alt=photos[active].name+' · '+pick(el,en);
 gallery.querySelector('output').textContent=(pos+1)+' / '+pics.length;
}
$('#photo').onerror=()=>{
 const error=$('#photoError');
 error.textContent=pick('Η εικόνα δεν είναι διαθέσιμη.','This image is unavailable.');
 error.hidden=false;
};
all('[data-house]').forEach(b=>b.onclick=()=>{
 active=b.dataset.house;$('#galleryName').textContent=photos[active].name;
 frame(Number(b.dataset.i||0));gallery.showModal();document.body.style.overflow='hidden';
});
gallery.onclose=()=>document.body.style.overflow='';
gallery.onclick=e=>{if(e.target===gallery)gallery.close()};
$('.dismiss').onclick=()=>gallery.close();
$('#prev').onclick=()=>frame(pos-1);$('#next').onclick=()=>frame(pos+1);
gallery.onkeydown=e=>{if(e.key==='ArrowRight')frame(pos+1);if(e.key==='ArrowLeft')frame(pos-1)};
let touch;
gallery.ontouchstart=e=>touch=e.changedTouches[0].clientX;
gallery.ontouchend=e=>{const d=touch-e.changedTouches[0].clientX;if(Math.abs(d)>58)frame(pos+Math.sign(d))};
for(const a of all('nav a,.footerpages a')) {
 if(a.getAttribute('href')===document.body.dataset.page+'.html')a.setAttribute('aria-current','page');
}
