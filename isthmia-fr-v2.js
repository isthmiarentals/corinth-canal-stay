// French shell, preserving the shared availability and contact logic.
const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)];
const frTerms=new Map(Object.entries({"Bedroom with a wooden bed": "Chambre avec lit en bois", "Second bedroom": "Deuxième chambre", "Kitchen and dining area": "Cuisine et coin repas", "Living room": "Salon", "Terrace": "Terrasse", "Garden": "Jardin", "Shower": "Douche", "Bathroom": "Salle de bains", "Double and single beds": "Un lit double et un lit simple", "Single bed and wardrobe": "Lit simple et armoire", "Table by the window": "Table près de la fenêtre", "Kitchen": "Cuisine", "Dining area": "Coin repas", "Living area detail": "Détail du salon", "Interior": "Intérieur", "Bathroom and shower": "Salle de bains avec douche", "Decor": "Décoration", "Private parking": "Parking privé", "Unavailable": "Indisponible", "Likely available": "Disponible à titre indicatif", "en-GB": "fr-FR", "Select age": "Choisir l’âge", "Under 1 year": "Moins d’un an", "adults": "adultes", "children": "enfants", "Increase: ": "Augmenter : ", "Decrease: ": "Diminuer : ", "No data": "Pas de données", "Check-out only": "Départ uniquement", "night": "nuit", "nights": "nuits", "Updated ": "Mis à jour le ", "Loading calendar…": "Chargement du calendrier…", "The calendar is out of date. Ask us about your dates.": "Le calendrier n’est plus à jour. Contactez-nous pour vérifier vos dates.", "We could not load availability.": "Impossible de charger les disponibilités.", "Your stay includes an unavailable night. Choose an earlier check-out.": "Votre séjour comprend une nuit indisponible. Choisissez une date de départ plus proche.", "Please check the range and unavailable dates.": "Vérifiez les dates choisies et les nuits indisponibles.", "Choose a different arrival.": "Choisissez une autre date d’arrivée.", "Choose your arrival date.": "Choisissez votre date d’arrivée.", "Choose check-out. You can leave on the first blocked day.": "Choisissez votre date de départ. Le départ est possible le premier jour indisponible.", "These dates appear available.": "Ces dates semblent disponibles.", "under 1 year": "moins d’un an", "1 year old": "1 an", " years old": " ans", "Hello, could you confirm availability and price for ": "Bonjour, pourriez-vous me confirmer les disponibilités et le tarif pour ", "Check-in ": "Arrivée : ", "Check-out ": "Départ : ", "Adults: ": "Adultes : ", "Children: ": "Enfants : ", "Please enter your name.": "Indiquez votre nom.", "Select both dates or leave both blank.": "Indiquez les deux dates ou laissez les deux champs vides.", "Please add your message.": "Écrivez votre message.", "Hello, my name is ": "Bonjour, je m’appelle ", "Phone ": "Téléphone : ", "Enquiry about ": "Ma demande concerne ", "Guests ": "Voyageurs : ", "This image is unavailable.": "Cette image est indisponible.", "The garden": "Le jardin", "Terrace · Isthmus Filoxenia": "Terrasse · Isthmus Filoxenia", "Canal cruise": "Croisière sur le canal"}));
const pick=(_el,en)=>{
 if(Array.isArray(en))return ['Lu','Ma','Me','Je','Ve','Sa','Di'];
 if(frTerms.has(en))return frTerms.get(en);
 const limit=/^Up to (\d+) guests in total\.$/.exec(en);
 if(limit)return 'Jusqu’à '+limit[1]+' personnes au total.';
 const age=/^Age of child (\d+)$/.exec(en);
 if(age)return 'Âge de l’enfant '+age[1];
 return en;
};
const covers=[
 ['ist4-filoxenia-garden.webp','Ο κήπος','The garden'],
 ['ist4-filoxenia-terrace.webp','Βεράντα · Isthmus Filoxenia','Terrace · Isthmus Filoxenia'],
 ['ist4-anna2.jpg','Διάπλους του Ισθμού','Canal cruise']
];
let idx=0;
function showSlide(i){
 idx=i;
 const cap=pick(covers[i][1],covers[i][2]);
 $('#cover').src=covers[i][0];
 $('#cover').alt=cap;
 all('.slides button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
}
all('.slides button').forEach((b,i)=>b.onclick=()=>showSlide(i));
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
