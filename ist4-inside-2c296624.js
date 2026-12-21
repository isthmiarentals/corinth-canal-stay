'use strict';
const athensDate=(date=new Date())=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Athens',year:'numeric',month:'2-digit',day:'2-digit'}).format(date);
const isoDay=date=>date.toISOString().slice(0,10);
const parseDay=s=>new Date(s+'T12:00:00Z');
const plus=(day,n)=>isoDay(new Date(+parseDay(day)+n*86400000));
const pretty=day=>parseDay(day).toLocaleDateString(pick('el-GR','en-GB'),{timeZone:'UTC',day:'numeric',month:'short',year:'numeric'});
const openWA=lines=>window.open('https://wa.me/306906854686?text='+encodeURIComponent(lines.filter(Boolean).join('\n')),'_blank','noopener,noreferrer');
if($('.calendar'))setupAvailability();
function setupAvailability(){
 const box=$('.calendar'),slug=box.dataset.prop,house=photos[slug.slice(8)],start=$('#arrival'),end=$('#departure');
 const guestPicker=$('.guest-picker'),ageFields=$('#child-ages'),ageHint=$('#child-age-hint'),request=$('#request');
 const adultsOut=$('#adults-count'),childrenOut=$('#children-count');
 const max=house.max,initialAdults=2;
 let adults=initialAdults,children=0;
 const ageSelects=()=>[...ageFields.querySelectorAll('select')];
 const agesOK=()=>adults>=1&&children>=0&&adults+children<=max&&ageSelects().length===children&&
  ageSelects().every(s=>s.value!==''&&Number.isInteger(+s.value)&&+s.value>=0&&+s.value<=17);
 function validateRequest(){
  const datesOK=spanOK(start.value,end.value),guestOK=agesOK();
  request.disabled=!datesOK||!guestOK;
  $('#child-age-needed').hidden=!datesOK||guestOK;
 }
 function syncGuests(){
  adultsOut.textContent=adults;childrenOut.textContent=children;
  $('#party-limit').textContent=pick('Έως '+max+' άτομα συνολικά.','Up to '+max+' guests in total.');
  ageFields.hidden=ageHint.hidden=children===0;
  let fields=ageSelects();
  for(let i=fields.length;i>children;i--)fields[i-1].parentElement.remove();
  for(let i=fields.length;i<children;i++){
   const label=document.createElement('label'),name=document.createElement('span'),select=document.createElement('select');
   select.required=true;select.setAttribute('aria-describedby','child-age-hint');
   select.append(new Option('', ''));
   for(let age=0;age<=17;age++)select.append(new Option(String(age),String(age)));
   label.append(name,select);ageFields.append(label);
  }
  ageSelects().forEach((select,i)=>{
   select.previousElementSibling.textContent=pick('Ηλικία παιδιού '+(i+1),'Age of child '+(i+1));
   select.options[0].textContent=pick('Επιλέξτε ηλικία','Select age');
   select.options[1].textContent=pick('Κάτω του 1 έτους','Under 1 year');
  });
  const guestName={adults:pick('ενήλικες','adults'),children:pick('παιδιά','children')};
  guestPicker.querySelectorAll('[data-guest]').forEach(button=>{
   const {guest,delta}=button.dataset, inc=Number(delta)>0;
   button.setAttribute('aria-label',pick(inc?'Αύξηση: ':'Μείωση: ',inc?'Increase: ':'Decrease: ')+guestName[guest]);
   const available=inc?adults+children<max:(guest==='adults'?adults>1:children>0);
   button.setAttribute('aria-disabled',String(!available));
  });
  validateRequest();
 }
 guestPicker.addEventListener('click',e=>{
  const button=e.target.closest('[data-guest]');
  if(!button||button.getAttribute('aria-disabled')==='true')return;
  const delta=Number(button.dataset.delta);
  if(button.dataset.guest==='adults')adults+=delta;
  else children+=delta;
  syncGuests();
 });
 ageFields.addEventListener('change',validateRequest);
 let today=athensDate(),limit=plus(today,365),month=today.slice(0,7)+'-01';
 let blocked=null,updated=0,pending=false,message='',stale=false,windowEnd=null;
 const updateLimit=()=>{const rolling=plus(today,365);limit=windowEnd&&windowEnd<rolling?windowEnd:rolling};
 const MAX_FEED_AGE=3*60*60*1000;
 const active=()=>!!blocked&&Date.now()-updated<=MAX_FEED_AGE&&updated<=Date.now()+300000;
 const nextMonth=n=>{const d=parseDay(month);d.setUTCMonth(d.getUTCMonth()+n);return isoDay(d)};
 const spanOK=(a,b)=>{if(!active()||!a||!b||a<today||a>=b||b>limit)return false;
  for(let d=a;d<b;d=plus(d,1))if(blocked.has(d))return false;
  return true;};
 function draw(){
  const ready=active(),a=start.value,b=end.value;start.min=today;start.max=plus(limit,-1);end.min=plus(a||today,1);end.max=limit;
  const valid=spanOK(a,b),grid=$('.days');
  $('.calnav strong').textContent=parseDay(month).toLocaleDateString(pick('el-GR','en-GB'),{timeZone:'UTC',month:'long',year:'numeric'});
  $('[data-move="-1"]').disabled=month.slice(0,7)<=today.slice(0,7);
  $('[data-move="1"]').disabled=nextMonth(1)>limit;
  grid.replaceChildren();
  pick(['Δε','Τρ','Τε','Πε','Πα','Σα','Κυ'],['Mo','Tu','We','Th','Fr','Sa','Su']).forEach(day=>{const h=document.createElement('span');h.textContent=day;grid.append(h)});
  for(let i=0;i<(parseDay(month).getUTCDay()+6)%7;i++)grid.append(document.createElement('i'));
  const next=nextMonth(1);
  for(let day=month;day<next;day=plus(day,1)){
    const btn=document.createElement('button'),busy=ready&&blocked.has(day),past=day<today||day>limit;
    const departureOnly=!!(a&&!b&&day>a&&spanOK(a,day));
    btn.type='button';btn.dataset.day=day;btn.textContent=Number(day.slice(-2));
    btn.disabled=!ready||past||((busy||day===limit)&&!departureOnly);
    btn.className=!ready||past?'unknown':busy?'busy':'free';
    if(busy&&departureOnly)btn.classList.add('checkonly');
    const chosen=day===a||day===b||valid&&day>a&&day<b;
    if(chosen)btn.classList.add('chosen');
    if(day===today)btn.setAttribute('aria-current','date');
    btn.setAttribute('aria-pressed',String(!!chosen));
    btn.setAttribute('aria-label',pretty(day)+' · '+(!ready||past?pick('Χωρίς στοιχεία','No data'):busy?(departureOnly?pick('Μόνο αναχώρηση','Check-out only'):pick('Κλειστό','Unavailable')):pick('Πιθανώς διαθέσιμο','Likely available')));
    btn.onclick=()=>{
     if(!active()){refresh();return}
     message='';
     if(a&&!b&&day>a){
      if(spanOK(a,day))end.value=day;
      else message='gap';
     }else{start.value=day;end.value=''}
     draw();
     grid.querySelector('[data-day="'+day+'"]')?.focus({preventScroll:true});
    };
    grid.append(btn);
  }
  $('.reset').disabled=!a&&!b;
  validateRequest();
  $('.rescue').hidden=pending||ready;
  const nights=(+parseDay(b)-parseDay(a))/86400000;
  $('#nights').textContent=valid?nights+' '+(nights===1?pick('νύχτα','night'):pick('νύχτες','nights')):'';
  $('#stamp').textContent=ready?pick('Ενημέρωση ','Updated ')+new Date(updated).toLocaleString(pick('el-GR','en-GB'),{timeZone:'Europe/Athens',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',hour12:false}):'';
  $('.calstatus').textContent=!ready?
   pending?pick('Φόρτωση ημερολογίου…','Loading calendar…'):
   stale?pick('Η ενημέρωση έχει παλιώσει. Ρωτήστε μας για τις ημερομηνίες σας.','The calendar is out of date. Ask us about your dates.'):pick('Δεν λάβαμε ενημέρωση διαθεσιμότητας.','We could not load availability.'):
   message==='gap'?pick('Μεσολαβεί κλειστή νύχτα. Επιλέξτε νωρίτερη αναχώρηση.','Your stay includes an unavailable night. Choose an earlier check-out.'):
   a&&b&&!valid?pick('Ελέγξτε το διάστημα και τις κλειστές ημερομηνίες.','Please check the range and unavailable dates.'):
   a&&(a<today||a>=limit||blocked.has(a))?pick('Διαλέξτε άλλη άφιξη.','Choose a different arrival.'):
   !a?pick('Επιλέξτε ημέρα άφιξης.','Choose your arrival date.'):
   !b?pick('Επιλέξτε αναχώρηση. Μπορείτε να φύγετε την πρώτη κλειστή ημέρα.','Choose check-out. You can leave on the first blocked day.'):
   pick('Οι ημερομηνίες φαίνονται διαθέσιμες.','These dates appear available.');
 }
 async function refresh(){
  if(pending)return;
  pending=true;stale=false;draw();
  const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),12500);
  try{
   const source=['www.isthmia.gr','isthmia.gr'].includes(location.hostname)?'assets/availability.json':'https://www.isthmia.gr/assets/availability.json';
   const resp=await fetch(source,{cache:'no-store',credentials:'omit',signal:controller.signal});
   if(!resp.ok)throw Error('feed');
   const data=await resp.json(),record=data.properties?.[slug],dates=record?.unavailable;
   const stamp=Date.parse(record?.updated||data.updated);
   if(!Array.isArray(dates)||!dates.every(x=>typeof x==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x))||!Number.isFinite(stamp)||record?.error||record?.ok===false)throw Error('format');
   if(stamp>Date.now()+300000||Date.now()-stamp>MAX_FEED_AGE){stale=true;throw Error('stale')}
   const publishedEnd=data.windowEnd;
   if(publishedEnd!==undefined&&publishedEnd!==plus(athensDate(new Date(stamp)),365))throw Error('window');
   windowEnd=publishedEnd??null;updateLimit();updated=stamp;blocked=new Set(dates);
  }catch{blocked=null;updated=0}
  finally{clearTimeout(timeout);pending=false;draw()}
 }
 for(const b of all('[data-move]'))b.onclick=()=>{month=nextMonth(+b.dataset.move);draw()};
 for(const field of [start,end])field.onchange=()=>{
  if(field===start&&end.value<=start.value)end.value='';
  if(field.value>=today&&field.value<=limit)month=field.value.slice(0,7)+'-01';
  message='';draw()
 };
 $('.retry').onclick=refresh;
 $('.reset').onclick=()=>{message='';start.value=end.value='';draw()};
 $('#request').onclick=()=>{
  if(athensDate()!==today||!spanOK(start.value,end.value)){tick();return}
  if(!agesOK()){validateRequest();return}
  const ageList=ageSelects().map(({value})=>value==='0'?
   pick('κάτω του 1 έτους','under 1 year'):
   value==='1'?pick('1 έτους','1 year old'):value+pick(' ετών',' years old')).join(', ');
  openWA([pick('Καλησπέρα, θα ήθελα διαθεσιμότητα και τιμή για το ','Hello, could you confirm availability and price for ')+house.name+'?',
   pick('Άφιξη ','Check-in ')+pretty(start.value),pick('Αναχώρηση ','Check-out ')+pretty(end.value),pick('Ενήλικες: ','Adults: ')+adults,
   pick('Παιδιά: ','Children: ')+children+(children?' ('+ageList+')':'')]);
 };
 function tick(){
  if(today!==athensDate()){today=athensDate();updateLimit();if(month.slice(0,7)<today.slice(0,7))month=today.slice(0,7)+'-01'}
  refresh();
 }
 document.addEventListener('langupdate',()=>{syncGuests();draw()});
 syncGuests();
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()});
 setInterval(()=>{if(!document.hidden)tick()},900000);
 refresh();
}

if($('.catalog')){
 const search=$('.find input');
 const clean=s=>s.toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ς/g,'σ');
 function filter(){
  const q=clean(search.value.trim());
  let matches=0;
  for(const g of all('.group')){
   let count=0;
   for(const a of g.querySelectorAll('.place')){
    const name=a.querySelector('strong');
    a.hidden=!clean([name.dataset.el,name.dataset.en,a.textContent].join(' ')).includes(q);
    if(!a.hidden)count++;
   }
   matches+=count;g.hidden=!count;
  }
  $('.empty').hidden=!!matches;
 }
 function clearFilter(){search.value='';filter()}
 all('.jump').forEach(l=>l.onclick=clearFilter);
 $('.empty button').onclick=()=>{clearFilter();search.focus()};
 search.oninput=filter;
 addEventListener('hashchange',()=>{clearFilter();document.getElementById(location.hash.slice(1))?.scrollIntoView()});
 document.addEventListener('langupdate',filter)
}
if($('#booking')){
 const form=$('#booking'),sel=$('#subject'),a=$('#arrival'),d=$('#departure'),guests=$('#guests'),err=$('#formerror');
 const query=new URLSearchParams(location.search).get('house');
 if(Object.hasOwn(photos,query))sel.value=query;
 function mode(){
  const stay=Object.hasOwn(photos,sel.value),other=sel.value==='other';
  $('#dates').hidden=!stay;$('#countLabel').hidden=other;
  a.disabled=d.disabled=!stay;guests.disabled=other;
  guests.max=stay?photos[sel.value].max:99;
  if(+guests.value>+guests.max)guests.value=guests.max;
  a.min=athensDate();d.min=plus(a.value||athensDate(),1);
  $('#message').required=other;err.textContent='';
 }
 sel.onchange=mode;a.onchange=()=>{if(d.value<=a.value)d.value='';mode()};
 form.oninput=()=>{err.textContent=''};
 document.addEventListener('langupdate',mode);mode();
 form.onsubmit=e=>{
  e.preventDefault();
  const who=$('#name').value.trim(),tel=$('#phone').value.trim(),note=$('#message').value.trim();
  if(!who){err.textContent=pick('Συμπληρώστε το όνομά σας.','Please enter your name.');return}
  if(!a.disabled&&((!!a.value!==!!d.value)||(a.value&&(a.value<athensDate()||d.value<=a.value)))){
   err.textContent=pick('Επιλέξτε άφιξη και αναχώρηση ή αφήστε και τα δύο πεδία κενά.','Select both dates or leave both blank.');return}
  if(sel.value==='other'&&!note){err.textContent=pick('Γράψτε ένα μήνυμα.','Please add your message.');return}
  openWA([pick('Καλησπέρα, είμαι ο/η ','Hello, my name is ')+who+'.',tel&&pick('Τηλέφωνο ','Phone ')+tel,
    pick('Ενδιαφέρομαι για ','Enquiry about ')+sel.selectedOptions[0].textContent+'.',
    !a.disabled&&a.value&&pick('Άφιξη ','Check-in ')+pretty(a.value),
    !d.disabled&&d.value&&pick('Αναχώρηση ','Check-out ')+pretty(d.value),
    !guests.disabled&&pick('Άτομα ','Guests ')+guests.value,note]);
 };
}

