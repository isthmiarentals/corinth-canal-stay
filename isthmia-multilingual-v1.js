// Localize the existing photo, calendar and inquiry interactions without changing their logic.
const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)];
const localeTables={"de": {"terms": {"en-GB": "de-DE", "Select age": "Alter auswählen", "Under 1 year": "Unter 1 Jahr", "adults": "Erwachsene", "children": "Kinder", "Increase: ": "Erhöhen: ", "Decrease: ": "Verringern: ", "No data": "Keine Daten", "Check-out only": "Nur Abreise möglich", "night": "Nacht", "nights": "Nächte", "Updated ": "Aktualisiert am ", "Loading calendar…": "Kalender wird geladen …", "The calendar is out of date. Ask us about your dates.": "Der Kalender ist nicht mehr aktuell. Fragen Sie uns nach Ihren gewünschten Reisedaten.", "We could not load availability.": "Die Verfügbarkeit konnte nicht geladen werden.", "Your stay includes an unavailable night. Choose an earlier check-out.": "In Ihrem Reisezeitraum ist eine Nacht nicht verfügbar. Wählen Sie bitte ein früheres Abreisedatum.", "Please check the range and unavailable dates.": "Bitte prüfen Sie den Zeitraum und die nicht verfügbaren Termine.", "Choose a different arrival.": "Wählen Sie ein anderes Anreisedatum.", "Choose your arrival date.": "Wählen Sie Ihr Anreisedatum.", "Choose check-out. You can leave on the first blocked day.": "Wählen Sie Ihr Abreisedatum. Die Abreise ist am ersten nicht verfügbaren Tag möglich.", "These dates appear available.": "Diese Reisedaten sind voraussichtlich verfügbar.", "under 1 year": "unter 1 Jahr", "1 year old": "1 Jahr alt", " years old": " Jahre alt", "Hello, could you confirm availability and price for ": "Hallo, könnten Sie mir die Verfügbarkeit und den Preis für diese Unterkunft bestätigen: ", "Check-in ": "Anreise: ", "Check-out ": "Abreise: ", "Adults: ": "Erwachsene: ", "Children: ": "Kinder: ", "Please enter your name.": "Bitte geben Sie Ihren Namen ein.", "Select both dates or leave both blank.": "Wählen Sie beide Reisedaten aus oder lassen Sie beide Felder frei.", "Please add your message.": "Bitte geben Sie Ihre Nachricht ein.", "Hello, my name is ": "Hallo, ich heiße ", "Phone ": "Telefon: ", "Enquiry about ": "Anfrage zu ", "Guests ": "Gäste: ", "This image is unavailable.": "Dieses Bild ist nicht verfügbar.", "Unavailable": "Nicht verfügbar", "Likely available": "Voraussichtlich frei", "Bedroom with a wooden bed": "Schlafzimmer mit Holzbett", "Second bedroom": "Zweites Schlafzimmer", "Kitchen and dining area": "Küche und Essbereich", "Living room": "Wohnzimmer", "Terrace": "Terrasse", "Garden": "Garten", "Shower": "Dusche", "Bathroom": "Badezimmer", "Double and single beds": "Doppelbett und Einzelbett", "Single bed and wardrobe": "Einzelbett und Kleiderschrank", "Table by the window": "Tisch am Fenster", "Kitchen": "Küche", "Dining area": "Essbereich", "Living area detail": "Detail des Wohnbereichs", "Interior": "Innenansicht", "Bathroom and shower": "Bad mit Dusche", "Decor": "Dekoration", "Private parking": "Privatparkplatz", "The garden": "Der Garten", "Terrace · Isthmus Filoxenia": "Terrasse · Isthmus Filoxenia", "Canal cruise": "Fahrt durch den Kanal"}, "days": ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"], "limit": "Insgesamt bis zu {n} Gäste.", "age": "Alter von Kind {n}"}, "it": {"terms": {"en-GB": "it-IT", "Select age": "Seleziona l’età", "Under 1 year": "Meno di 1 anno", "adults": "adulti", "children": "bambini", "Increase: ": "Aumenta: ", "Decrease: ": "Diminuisci: ", "No data": "Dati non disponibili", "Check-out only": "Solo check-out", "night": "notte", "nights": "notti", "Updated ": "Aggiornato il ", "Loading calendar…": "Caricamento del calendario…", "The calendar is out of date. Ask us about your dates.": "Il calendario non è aggiornato. Contattaci per verificare le tue date.", "We could not load availability.": "Non è stato possibile caricare la disponibilità.", "Your stay includes an unavailable night. Choose an earlier check-out.": "Il soggiorno include una notte non disponibile. Scegli una data di check-out precedente.", "Please check the range and unavailable dates.": "Controlla il periodo selezionato e le date non disponibili.", "Choose a different arrival.": "Scegli un’altra data di arrivo.", "Choose your arrival date.": "Scegli la data di arrivo.", "Choose check-out. You can leave on the first blocked day.": "Scegli la data di check-out. Puoi partire il primo giorno non disponibile.", "These dates appear available.": "Queste date risultano disponibili.", "under 1 year": "meno di 1 anno", "1 year old": "1 anno", " years old": " anni", "Hello, could you confirm availability and price for ": "Buongiorno, potresti confermarmi la disponibilità e la tariffa per ", "Check-in ": "Check-in: ", "Check-out ": "Check-out: ", "Adults: ": "Adulti: ", "Children: ": "Bambini: ", "Please enter your name.": "Inserisci il tuo nome.", "Select both dates or leave both blank.": "Seleziona entrambe le date o lascia vuoti entrambi i campi.", "Please add your message.": "Scrivi il tuo messaggio.", "Hello, my name is ": "Buongiorno, mi chiamo ", "Phone ": "Telefono: ", "Enquiry about ": "Richiesta per ", "Guests ": "Ospiti: ", "This image is unavailable.": "Questa immagine non è disponibile.", "Unavailable": "Non disponibile", "Likely available": "Disponibilità indicativa", "Bedroom with a wooden bed": "Camera da letto con letto in legno", "Second bedroom": "Seconda camera da letto", "Kitchen and dining area": "Cucina e zona pranzo", "Living room": "Soggiorno", "Terrace": "Terrazza", "Garden": "Giardino", "Shower": "Doccia", "Bathroom": "Bagno", "Double and single beds": "Letto matrimoniale e letto singolo", "Single bed and wardrobe": "Letto singolo e armadio", "Table by the window": "Tavolo vicino alla finestra", "Kitchen": "Cucina", "Dining area": "Zona pranzo", "Living area detail": "Dettaglio del soggiorno", "Interior": "Interni", "Bathroom and shower": "Bagno con doccia", "Decor": "Arredi e decorazioni", "Private parking": "Parcheggio privato", "The garden": "Il giardino", "Terrace · Isthmus Filoxenia": "Terrazza · Isthmus Filoxenia", "Canal cruise": "Crociera sul canale"}, "days": ["Lu", "Ma", "Me", "Gi", "Ve", "Sa", "Do"], "limit": "Fino a {n} ospiti in totale.", "age": "Età del bambino {n}"}, "es": {"terms": {"en-GB": "es-ES", "Select age": "Seleccione la edad", "Under 1 year": "Menos de 1 año", "adults": "adultos", "children": "niños", "Increase: ": "Aumentar: ", "Decrease: ": "Reducir: ", "No data": "Sin datos", "Check-out only": "Solo salida", "night": "noche", "nights": "noches", "Updated ": "Última actualización: ", "Loading calendar…": "Cargando el calendario…", "The calendar is out of date. Ask us about your dates.": "El calendario no está actualizado. Consúltenos sobre las fechas que le interesan.", "We could not load availability.": "No se ha podido cargar la disponibilidad.", "Your stay includes an unavailable night. Choose an earlier check-out.": "Su estancia incluye una noche no disponible. Elija una fecha de salida anterior.", "Please check the range and unavailable dates.": "Revise las fechas seleccionadas y las fechas no disponibles.", "Choose a different arrival.": "Elija otra fecha de llegada.", "Choose your arrival date.": "Elija su fecha de llegada.", "Choose check-out. You can leave on the first blocked day.": "Elija su fecha de salida. Puede salir el primer día no disponible.", "These dates appear available.": "Estas fechas parecen estar disponibles.", "under 1 year": "menos de 1 año", "1 year old": "1 año", " years old": " años", "Hello, could you confirm availability and price for ": "Hola, ¿podrían confirmarme la disponibilidad y el precio de ", "Check-in ": "Llegada: ", "Check-out ": "Salida: ", "Adults: ": "Adultos: ", "Children: ": "Niños: ", "Please enter your name.": "Indique su nombre.", "Select both dates or leave both blank.": "Seleccione las dos fechas o deje ambos campos en blanco.", "Please add your message.": "Escriba su mensaje.", "Hello, my name is ": "Hola, me llamo ", "Phone ": "Teléfono: ", "Enquiry about ": "Consulta sobre ", "Guests ": "Huéspedes: ", "This image is unavailable.": "Esta imagen no está disponible.", "Unavailable": "No disponible", "Likely available": "Posiblemente disponible", "Bedroom with a wooden bed": "Dormitorio con cama de madera", "Second bedroom": "Segundo dormitorio", "Kitchen and dining area": "Cocina y comedor", "Living room": "Sala de estar", "Terrace": "Terraza", "Garden": "Jardín", "Shower": "Ducha", "Bathroom": "Baño", "Double and single beds": "Una cama doble y una individual", "Single bed and wardrobe": "Cama individual y armario", "Table by the window": "Mesa junto a la ventana", "Kitchen": "Cocina", "Dining area": "Zona de comedor", "Living area detail": "Detalle de la sala de estar", "Interior": "Interior", "Bathroom and shower": "Baño con ducha", "Decor": "Decoración", "Private parking": "Aparcamiento privado", "The garden": "El jardín", "Terrace · Isthmus Filoxenia": "Terraza · Isthmus Filoxenia", "Canal cruise": "Crucero por el canal"}, "days": ["Lu", "Ma", "Mi", "Ju", "Vi", "Sá", "Do"], "limit": "Hasta {n} huéspedes en total.", "age": "Edad del menor {n}"}};
const localeTerms=localeTables[document.documentElement.lang];
const pick=(_el,en)=>{
 if(Array.isArray(en))return localeTerms.days;
 if(Object.hasOwn(localeTerms.terms,en))return localeTerms.terms[en];
 const limit=/^Up to (\d+) guests in total\.$/.exec(en);
 if(limit)return localeTerms.limit.replace('{n}',limit[1]);
 const age=/^Age of child (\d+)$/.exec(en);
 if(age)return localeTerms.age.replace('{n}',age[1]);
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
