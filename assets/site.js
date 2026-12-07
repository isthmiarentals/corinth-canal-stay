const html=document.documentElement;
const menu=document.querySelector('[data-menu]');
const toggle=document.querySelector('[data-menu-toggle]');
if(toggle)toggle.addEventListener('click',()=>{const open=menu.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
const L=['en','de','fr','it','es'];
const T={
'Καταλύματα στην Ισθμία':['Stays in Isthmia','Unterkünfte in Isthmia','Hébergements à Isthmia','Alloggi a Isthmia','Alojamientos en Isthmia'],
'Δύο πλήρως εξοπλισμένα σπίτια με ιδιωτικό parking και απευθείας κρατήσεις.':['Two fully equipped homes with private parking and direct booking.','Zwei voll ausgestattete Häuser mit Privatparkplatz und Direktbuchung.','Deux maisons entièrement équipées avec parking privé et réservation directe.','Due case completamente attrezzate con parcheggio privato e prenotazione diretta.','Dos casas totalmente equipadas con aparcamiento privado y reserva directa.'],
'Έως 5 άτομα':['Up to 5 guests','Bis zu 5 Gäste','Jusqu’à 5 personnes','Fino a 5 ospiti','Hasta 5 personas'],
'Έως 3 άτομα':['Up to 3 guests','Bis zu 3 Gäste','Jusqu’à 3 personnes','Fino a 3 ospiti','Hasta 3 personas'],
'Ιδιωτικό parking':['Private parking','Privatparkplatz','Parking privé','Parcheggio privato','Aparcamiento privado'],
'Κλειστό parking με χειριστήριο':['Enclosed parking with remote control','Geschlossener Parkplatz mit Fernbedienung','Parking fermé avec télécommande','Parcheggio chiuso con telecomando','Aparcamiento cerrado con mando'],
'Κήπος 500 τ.μ.':['500 m² garden','500 m² Garten','Jardin de 500 m²','Giardino di 500 m²','Jardín de 500 m²'],
'Προβολή':['View','Ansehen','Voir','Visualizza','Ver'],
'Χωρητικότητα και παροχές':['Capacity and amenities','Kapazität und Ausstattung','Capacité et équipements','Capacità e servizi','Capacidad y servicios'],
'Κλειστός χώρος parking με προσωπικό χειριστήριο συρόμενης πόρτας':['Enclosed parking with a personal remote for the sliding gate','Geschlossener Parkplatz mit persönlicher Fernbedienung für das Schiebetor','Parking fermé avec télécommande personnelle pour le portail coulissant','Parcheggio chiuso con telecomando personale per il cancello scorrevole','Aparcamiento cerrado con mando personal para la puerta corredera'],
'Κήπος 500 τ.μ. για χαλάρωση':['500 m² garden for relaxation','500 m² Garten zum Entspannen','Jardin de 500 m² pour se détendre','Giardino di 500 m² per il relax','Jardín de 500 m² para relajarse'],
'Κουζίνα και παροχές ροφημάτων':['Kitchen and beverage amenities','Küche und Getränkeausstattung','Cuisine et boissons','Cucina e bevande','Cocina y bebidas'],
'Μηχανή καφέ Dolce Gusto':['Dolce Gusto coffee machine','Dolce-Gusto-Kaffeemaschine','Machine à café Dolce Gusto','Macchina da caffè Dolce Gusto','Cafetera Dolce Gusto'],
'Βραστήρας':['Kettle','Wasserkocher','Bouilloire','Bollitore','Hervidor'],
'Ηλεκτρικός βραστήρας':['Electric kettle','Wasserkocher','Bouilloire électrique','Bollitore elettrico','Hervidor eléctrico'],
'Τοστιέρα':['Sandwich toaster','Sandwichtoaster','Appareil à croque-monsieur','Tostiera','Sandwichera'],
'Ηλεκτρική κουζίνα':['Electric cooker','Elektroherd','Cuisinière électrique','Cucina elettrica','Cocina eléctrica'],
'Απευθείας κράτηση':['Direct booking','Direktbuchung','Réservation directe','Prenotazione diretta','Reserva directa'],
'Επικοινωνήστε απευθείας για την καλύτερη διαθέσιμη προσφορά.':['Contact us directly for our best available offer.','Kontaktieren Sie uns direkt für unser bestes Angebot.','Contactez-nous directement pour notre meilleure offre.','Contattateci direttamente per la migliore offerta.','Contáctenos directamente para la mejor oferta.'],
'Κλήση':['Call','Anrufen','Appeler','Chiama','Llamar'],
'Δείτε φωτογραφίες και βίντεο του καταλύματος.':['View photos and a video of the accommodation.','Fotos und Video der Unterkunft ansehen.','Voir les photos et la vidéo de l’hébergement.','Guarda foto e video dell’alloggio.','Ver fotos y vídeo del alojamiento.'],
'Πατήστε σε μια φωτογραφία για προβολή σε πλήρες μέγεθος.':['Select a photo to view full size.','Wählen Sie ein Foto für die Vollbildansicht.','Sélectionnez une photo pour l’afficher en grand.','Seleziona una foto per vederla a dimensione intera.','Seleccione una foto para verla a tamaño completo.'],
'Θαλάσσιες εμπειρίες':['Sea experiences','Meereserlebnisse','Expériences en mer','Esperienze in mare','Experiencias marítimas'],
'Διάπλους της Διώρυγας με το Άννα ΙΙ και ημερήσια εκδρομή σε Αίγινα και Αγκίστρι.':['Corinth Canal crossing aboard Anna II and a day trip to Aegina and Agistri.','Fahrt durch den Kanal von Korinth mit der Anna II und Tagesausflug nach Ägina und Agistri.','Traversée du canal de Corinthe avec l’Anna II et excursion à Égine et Agistri.','Traversata del Canale di Corinto con Anna II ed escursione a Egina e Agistri.','Travesía del Canal de Corinto en el Anna II y excursión a Egina y Agistri.'],
'Διάπλους του Ισθμού με το Άννα ΙΙ':['Corinth Canal crossing aboard Anna II','Fahrt durch den Kanal von Korinth mit der Anna II','Traversée du canal de Corinthe avec l’Anna II','Traversata del Canale di Corinto con Anna II','Travesía del Canal de Corinto en el Anna II'],
'Κράτηση μέσω WhatsApp':['Book via WhatsApp','Über WhatsApp buchen','Réserver via WhatsApp','Prenota tramite WhatsApp','Reservar por WhatsApp'],
'Ημερήσια εκδρομή σε Αίγινα και Αγκίστρι':['Day trip to Aegina and Agistri','Tagesausflug nach Ägina und Agistri','Excursion à Égine et Agistri','Escursione a Egina e Agistri','Excursión a Egina y Agistri'],
'Ζωντανές πληροφορίες Ισθμού':['Live Isthmus information','Live-Informationen zum Isthmus','Informations en direct sur l’isthme','Informazioni in tempo reale sull’istmo','Información en directo del istmo'],
'Κίνηση πλοίων':['Vessel traffic','Schiffsverkehr','Trafic maritime','Traffico navale','Tráfico marítimo'],
'Βυθιζόμενη γέφυρα':['Submersible bridge','Absenkbare Brücke','Pont submersible','Ponte sommergibile','Puente sumergible'],
'Οδηγός Ισθμίας':['Isthmia guide','Isthmia-Reiseführer','Guide d’Isthmia','Guida di Isthmia','Guía de Isthmia'],
'Παραλίες, αρχαιολογικοί χώροι και σημεία ενδιαφέροντος κοντά στα καταλύματα.':['Beaches, archaeological sites and places of interest near the accommodations.','Strände, archäologische Stätten und Sehenswürdigkeiten in der Nähe der Unterkünfte.','Plages, sites archéologiques et lieux d’intérêt près des hébergements.','Spiagge, siti archeologici e luoghi d’interesse vicino agli alloggi.','Playas, yacimientos arqueológicos y lugares de interés cerca de los alojamientos.'],
'Αξιοθέατα και μουσεία':['Attractions and museums','Sehenswürdigkeiten und Museen','Sites et musées','Attrazioni e musei','Atracciones y museos'],
'Παραλίες έως περίπου 10 km':['Beaches within about 10 km','Strände im Umkreis von etwa 10 km','Plages dans un rayon de 10 km','Spiagge entro circa 10 km','Playas a unos 10 km'],
'Οι αποστάσεις είναι ενδεικτικές και οι παροχές μπορεί να είναι εποχικές.':['Distances are approximate and facilities may be seasonal.','Die Entfernungen sind Richtwerte und Einrichtungen können saisonabhängig sein.','Les distances sont approximatives et les services peuvent être saisonniers.','Le distanze sono indicative e i servizi possono essere stagionali.','Las distancias son aproximadas y los servicios pueden ser estacionales.'],
'Γεύσεις και καφές':['Food and coffee','Essen und Kaffee','Saveurs et café','Sapori e caffè','Sabores y café'],
'Επιλεγμένα σημεία κοντά στα καταλύματα. Πατήστε για άνοιγμα στους Χάρτες Google.':['Selected places near the accommodations. Select to open in Google Maps.','Ausgewählte Orte in der Nähe der Unterkünfte. Zum Öffnen in Google Maps auswählen.','Adresses sélectionnées près des hébergements. Sélectionnez pour ouvrir dans Google Maps.','Luoghi selezionati vicino agli alloggi. Seleziona per aprire in Google Maps.','Lugares seleccionados cerca de los alojamientos. Seleccione para abrir en Google Maps.'],
'Καφετέριες':['Cafés','Cafés','Cafés','Caffetterie','Cafeterías'],
'Γρήγορο φαγητό':['Quick bites','Schnelle Küche','Restauration rapide','Pasti veloci','Comida rápida'],
'Ταβέρνες και εστιατόρια':['Taverns and restaurants','Tavernen und Restaurants','Tavernes et restaurants','Taverne e ristoranti','Tabernas y restaurantes'],
'Φούρνοι και αρτοποιεία':['Bakeries','Bäckereien','Boulangeries','Panetterie','Panaderías'],
'Χρήσιμες πληροφορίες':['Useful information','Nützliche Informationen','Informations utiles','Informazioni utili','Información útil'],
'Ταξί':['Taxis','Taxis','Taxis','Taxi','Taxis'],
'Φαρμακεία Ισθμίας':['Pharmacies in Isthmia','Apotheken in Isthmia','Pharmacies à Isthmia','Farmacie a Isthmia','Farmacias en Isthmia'],
'Επικοινωνία και κρατήσεις':['Contact and bookings','Kontakt und Buchung','Contact et réservations','Contatti e prenotazioni','Contacto y reservas'],
'Άμεση επικοινωνία':['Direct contact','Direkter Kontakt','Contact direct','Contatto diretto','Contacto directo'],
'Για διαθεσιμότητα, τιμές και ειδικά αιτήματα.':['For availability, prices and special requests.','Für Verfügbarkeit, Preise und besondere Wünsche.','Pour les disponibilités, tarifs et demandes spéciales.','Per disponibilità, prezzi e richieste speciali.','Para disponibilidad, precios y solicitudes especiales.'],
'Στείλτε μήνυμα':['Send a message','Nachricht senden','Envoyer un message','Invia un messaggio','Enviar un mensaje'],
'Ονοματεπώνυμο':['Full name','Vollständiger Name','Nom complet','Nome completo','Nombre completo'],
'Τηλέφωνο':['Phone','Telefon','Téléphone','Telefono','Teléfono'],
'Ενδιαφέρομαι για':['I am interested in','Ich interessiere mich für','Je suis intéressé par','Mi interessa','Me interesa'],
'Μήνυμα':['Message','Nachricht','Message','Messaggio','Mensaje'],
'Αποστολή μέσω WhatsApp':['Send via WhatsApp','Über WhatsApp senden','Envoyer via WhatsApp','Invia tramite WhatsApp','Enviar por WhatsApp'],
'Φόρμα επικοινωνίας':['Contact form','Kontaktformular','Formulaire de contact','Modulo di contatto','Formulario de contacto']
};
const original=new WeakMap();
const norm=s=>s.replace(/\s+/g,' ').trim();
function translated(key,lang){const clean=key.replace(/^[\p{Emoji_Presentation}\p{Extended_Pictographic}\s]+/u,'');return T[key]?.[L.indexOf(lang)]||T[clean]?.[L.indexOf(lang)]||null;}
function translatePage(lang){
 document.querySelectorAll('body *:not(script):not(style)').forEach(el=>Array.from(el.childNodes).filter(n=>n.nodeType===3).forEach(n=>{if(!original.has(n))original.set(n,n.nodeValue);const src=original.get(n),key=norm(src);if(lang==='el'){n.nodeValue=src;return;}const tr=translated(key,lang);n.nodeValue=tr?src.replace(key,tr):src;}));
 document.querySelectorAll('[data-lang]').forEach(el=>{el.style.display=el.dataset.lang===lang?'revert':'none';});
}
const buttons=document.querySelectorAll('[data-language],[data-set-lang]');
const code=b=>b.dataset.language||b.dataset.setLang;
function setLanguage(lang){html.lang=lang;localStorage.setItem('isthmia-language',lang);buttons.forEach(b=>b.classList.toggle('active',code(b)===lang));translatePage(lang);menu?.classList.remove('open');}
buttons.forEach(b=>b.addEventListener('click',()=>setLanguage(code(b))));
setLanguage(localStorage.getItem('isthmia-language')||'el');
const year=document.querySelector('[data-year]');if(year)year.textContent=new Date().getFullYear();
const form=document.querySelector('[data-contact-form]');if(form)form.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(form),name=String(f.get('name')||'').trim(),phone=String(f.get('phone')||'').trim(),subject=String(f.get('subject')||''),message=String(f.get('message')||'').trim(),status=form.querySelector('.status');if(name.length<2||phone.length<6||message.length<5){status.textContent='Συμπληρώστε όνομα, τηλέφωνο και μήνυμα.';return;}status.textContent='';window.open(`https://wa.me/306906854686?text=Νέο%20μήνυμα%20από%20isthmia.gr%0AΌνομα:%20${encodeURIComponent(name)}%0AΤηλέφωνο:%20${encodeURIComponent(phone)}%0AΘέμα:%20${encodeURIComponent(subject)}%0AΜήνυμα:%20${encodeURIComponent(message)}`,'_blank','noopener');});
