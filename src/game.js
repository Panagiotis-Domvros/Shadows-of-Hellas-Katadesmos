'use strict';
const ASSETS={workshop:'__WORKSHOP__',courtyard:'__COURTYARD__',agora:'__AGORA__',tablet:'__TABLET__',lane:'__LANE__',house:'__HOUSE__',store:'__STORE__',kerameikos:'__KERAMEIKOS__',final:'__FINAL__',second:'__SECOND__',marketdusk:'__MARKETDUSK__',kallias:'__KALLIAS__',extratablets:'__EXTRATABLETS__'};
for(const [k,v] of Object.entries(ASSETS)) document.documentElement.style.setProperty('--'+k,'url('+v+')');
const $=id=>document.getElementById(id);
const STORE='katadesmos.full.1';
const initial=()=>({version:2,chapter:1,ready:false,ending:null,advanced:{step:0,timeline:['second','delivery','first','money'],selected:[],slots:{},checked:false},location:'door',clues:[],faces:[],questions:[],phase:0,correct:[],selected:[],complete:false,speaker:'ΑΛΕΞΙΟΣ',narration:'Στην είσοδο του εργαστηρίου κάτι γυαλίζει αχνά. Ας κοιτάξω πιο προσεκτικά.'});
let state=initial(),playing=false,canSave=true,hintIndex=0,lastGoal='',returnFocus=null;
const clues={
 names:{title:'Τα τρία ονόματα',type:'Παρατήρηση',mark:'Α',description:'Στη μία όψη της πινακίδας διαβάζεις: Φίλων, Νικίας, Μένανδρος. Ο Φίλων είναι ο δάσκαλός σου. Δεν ξέρεις ακόμη γιατί χαράχτηκαν τα ονόματα.'},
 scratch:{title:'Το σημάδι στην πίσω όψη',type:'Παρατήρηση',mark:'Β',description:'Η πίσω όψη έχει μια μακριά χαραγμένη γραμμή. Το σημάδι μπορεί να σε βοηθήσει να συγκρίνεις αυτήν την πινακίδα με κάποια άλλη, αλλά μόνο του δεν φανερώνει ποιος τη χάραξε.'},
 fear:{title:'Η ανησυχία του Φίλωνα',type:'Μαρτυρία',mark:'Φ',description:'Ο Φίλων λέει ότι πρέπει σύντομα να μιλήσει σε μια δίκη (δικαστική διαδικασία) για τη διαφωνία σχετικά με μια παραγγελία. Φοβάται πως η πινακίδα είναι απειλή. Δεν είδε ποιος την άφησε.'},
 order:{title:'Η σημείωση της παραγγελίας',type:'Γραπτό στοιχείο',mark:'6',description:'Σε μια ιδιωτική σημείωση του εργαστηρίου αναφέρονται έξι αγγεία που παραδόθηκαν στον έμπορο Σώστρατο την προηγούμενη ημέρα και μια διαφωνία για την πληρωμή. Πρόκειται για σημείωση της μιας πλευράς, όχι απόδειξη της ενοχής του εμπόρου.'},
 witness:{title:'Η μαρτυρία του Νικία',type:'Μαρτυρία',mark:'Ν',description:'Ο Νικίας λέει ότι μέτρησε έξι αγγεία κατά την παράδοση. Ο Φίλων και ο Σώστρατος διαφώνησαν για την πληρωμή. Δεν είδε ποιος έγραψε την πινακίδα.'},
 rumor:{title:'Η φήμη στην Αγορά',type:'Φήμη',mark:';',description:'Ο περαστικός Δάμων άκουσε ότι όποιος έχει το όνομά του σε μια τέτοια πινακίδα χάνει τη φωνή του. Δεν γνωρίζει κανέναν που να το έπαθε και δεν έχει δει κάτι τέτοιο.'}
};
const scenes={
 door:{name:'Η είσοδος του εργαστηρίου',time:'1η ημέρα έρευνας · Ξημέρωμα',asset:'workshop',description:'Πήλινα αγγεία δίπλα στην είσοδο ενός εργαστηρίου, σε έναν ήσυχο δρόμο της Αθήνας.',narration:'Ο λύχνος (μικρό πήλινο φωτιστικό με λάδι) ακόμη καίει. Στο κατώφλι βρίσκεται ένα παράξενο κομμάτι μετάλλου.',spots:[{id:'tablet',label:'Πινακίδα',x:86,y:84,done:()=>has('names')&&has('scratch')},{id:'doorway',label:'Η είσοδος',x:80,y:40,done:()=>false}]},
 court:{name:'Μέσα στο εργαστήριο',time:'1η ημέρα έρευνας · Πρωί',asset:'courtyard',description:'Εσωτερικό εργαστηρίου με αγγεία, πάγκο και έναν τεχνίτη.',narration:'Ο Φίλων δεν έχει αρχίσει τη δουλειά του. Κοιτάζει την είσοδο χωρίς να μιλά.',spots:[{id:'philon',label:'Φίλων',x:61,y:48,done:()=>has('fear')},{id:'order',label:'Πάγκος',x:84,y:54,done:()=>has('order')}]},
 market:{name:'Η Αγορά',time:'1η ημέρα έρευνας · Πρωί',asset:'agora',description:'Αρχαία Αγορά με πάγκους εμπόρων, αγγεία και ανθρώπους που συνομιλούν.',narration:'Στην Αγορά οι έμποροι έχουν ανοίξει τους πάγκους τους. Κάποιοι μιλούν χαμηλόφωνα για την πινακίδα.',spots:[{id:'nikias',label:'Νικίας',x:84,y:48,done:()=>has('witness')},{id:'damon',label:'Δάμων',x:39,y:52,done:()=>has('rumor')}]}
};
const diaryNames=[['door','Είσοδος'],['court','Εργαστήριο'],['market','Αγορά']];
const chapters=['Η μολύβδινη πινακίδα','Οι ψίθυροι της Αγοράς','Ο σιωπηλός μάρτυρας','Οι σκιές του Κεραμεικού','Το τελευταίο όνομα'];
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");
const has=k=>state.clues.includes(k);
const add=k=>{if(!has(k)){state.clues.push(k);say('ΗΜΕΡΟΛΟΓΙΟ','Προστέθηκε στοιχείο: '+clues[k].title+'.');}save();render();};
const say=(name,text)=>{state.speaker=name;state.narration=text;};
function clean(s){return !!s&&s.version===2&&Number.isInteger(s.chapter)&&s.chapter>=1&&s.chapter<=5&&typeof s.ready==='boolean'&&[null,'truth','silence','blame'].includes(s.ending)&&s.advanced&&Array.isArray(s.advanced.timeline)&&Array.isArray(s.advanced.selected)&&!!s.advanced.slots&&typeof s.advanced.slots==='object'&&Object.hasOwn(scenes,s.location)&&config[s.chapter].locations.some(x=>x[0]===s.location)&&Array.isArray(s.clues)&&s.clues.every(k=>Object.hasOwn(clues,k))&&Array.isArray(s.faces)&&Array.isArray(s.questions)&&Number.isInteger(s.phase)&&s.phase>=0&&s.phase<=4&&Array.isArray(s.correct)&&Array.isArray(s.selected)&&typeof s.complete==='boolean'&&typeof s.speaker==='string'&&typeof s.narration==='string';}
function load(){try{const raw=localStorage.getItem(STORE),s=raw&&JSON.parse(raw);return clean(s)?s:null;}catch{canSave=false;return null;}}
function save(){try{localStorage.setItem(STORE,JSON.stringify(state));canSave=true;}catch{canSave=false;}if($('save-status'))$('save-status').textContent=canSave?'Η πρόοδος αποθηκεύεται στη συσκευή.':'Η αποθήκευση δεν είναι διαθέσιμη.'}
function modal(title,html,closable=true){const d=$('modal'),same=d.open&&$('modal-title').textContent===title,oldTop=same?(d.scrollTop||0):0,oldAction=same?document.activeElement?.dataset?.action:null;if(!d.open){returnFocus=document.activeElement;} $('modal-title').textContent=title;$('modal-body').innerHTML=html;$('close').hidden=!closable;if(!d.open)d.showModal();d.scrollTop=oldTop;if(same&&oldAction&&typeof $('modal-body').querySelectorAll==='function'){const btn=Array.from($('modal-body').querySelectorAll('[data-action]')).find(x=>x.dataset.action===oldAction&&!x.disabled);if(btn)btn.focus({preventScroll:true});else $('modal-title').focus({preventScroll:true});}else if(!same&&typeof $('modal-title').focus==='function')$('modal-title').focus({preventScroll:true});}
function closeModal(){const d=$('modal');if(d.open)d.close();}
$('modal').addEventListener('close',()=>{if(returnFocus&&returnFocus.isConnected&&!returnFocus.disabled)returnFocus.focus();else if(playing)$('journal').focus();returnFocus=null;});
$('modal').addEventListener('cancel',e=>{if($('close').hidden)e.preventDefault();});
$('close').onclick=closeModal;
function choices(xs){return '<div class="choices">'+xs.map(([action,label,klass=''])=>'<button data-action="'+esc(action)+'" class="'+klass+'">'+esc(label)+'</button>').join('')+'</div>'}
function start(saved=null){$("reset-status").hidden=true;guidedHintContext="";state=saved||initial();hintIndex=0;lastGoal='';playing=true;$('landing').hidden=true;$('game').hidden=false;closeModal();save();render();window.scrollTo(0,0);if(state.complete||state.ready)end();else if(state.chapter===1&&state.phase>0)board();}
function home(){save();playing=false;closeModal();$('game').hidden=true;$('landing').hidden=false;$('resume').hidden=!load();window.scrollTo(0,0);$('new').focus();}
function showHistory(begin=false){
 modal('Ένα πραγματικό εύρημα',`
 <p class="prologue-lead">Στην αρχαία Αθήνα έχουν βρεθεί λεπτές πινακίδες από μόλυβδο (μαλακό, γκρι μέταλλο) με χαραγμένες κατάρες. Οι αρχαιολόγοι τις ονομάζουν <strong>καταδέσμους</strong>.</p>
 <div class="artifact-grid"><div><div class="artifact-view" role="img" aria-label="Εικαστική αναπαράσταση μολύβδινης πινακίδας"></div><p class="subtle">Πρωτότυπη εικαστική αναπαράσταση, όχι φωτογραφία του πραγματικού ευρήματος.</p></div><div><h3>Τι γνωρίζουμε;</h3><p>Στον Κεραμεικό (αρχαίο νεκροταφείο και περιοχή της Αθήνας) βρέθηκε κατάδεσμος του 4ου αιώνα π.Χ. με ονόματα ανθρώπων. Στην Αγορά έχουν ανακαλυφθεί και άλλες πινακίδες της ίδιας εποχής. Μερικοί κατάδεσμοι φαίνεται ότι σχετίζονταν με αντιπάλους σε δικαστικές διαμάχες.</p><p>Κάποιοι Αθηναίοι πίστευαν ότι τέτοια αντικείμενα μπορούσαν να επηρεάσουν την τύχη ενός αντιπάλου. Οι πινακίδες δείχνουν τις πεποιθήσεις τους, όχι ότι οι κατάρες είχαν πραγματική δύναμη.</p></div></div>
 <div class="history-split"><article><h3>Η ιστορική Αθήνα</h3><p>Οι τεχνίτες εργάζονταν σε μικρά εργαστήρια. Στην Αγορά γινόταν εμπόριο και κυκλοφορούσαν ειδήσεις. Οι Αθηναίοι πολίτες συμμετείχαν στην πολιτική ζωή, ενώ οι μέτοικοι (ελεύθεροι κάτοικοι χωρίς αθηναϊκά πολιτικά δικαιώματα) και οι δούλοι δεν είχαν τα ίδια δικαιώματα.</p></article><article><h3>Η ιστορία του παιχνιδιού</h3><p>Βρισκόμαστε γύρω στο 350 π.Χ. Ο Αλέξιος είναι νεαρός μαθητευόμενος σε εργαστήριο κεραμικής. Ο ίδιος, τα άλλα πρόσωπα και το συγκεκριμένο μυστήριο είναι επινοημένα. Τα αντικείμενα και οι χώροι εμπνέονται από αρχαιολογικά και ιστορικά στοιχεία. Οι εικόνες είναι εικαστικές αναπαραστάσεις, όχι ακριβή αντίγραφα ή φωτογραφίες των ευρημάτων.</p></article></div>
 <h3>Πραγματικά τεκμήρια και πηγές</h3>
 <div class="source"><b>Κατάδεσμος από τον Κεραμεικό Αθηνών</b><span class="subtle">David Jordan, ΕΥΛΙΜΕΝΗ 3 (2002), σ. 95–98.</span><br><a target="_blank" rel="noopener noreferrer" href="https://ejournals.epublishing.ekt.gr/index.php/eulimene/article/view/32746">Διαβάστε τη δημοσίευση</a></div>
 <div class="source"><b>Κατάδεσμοι από την Αθηναϊκή Αγορά</b><span class="subtle">J. Curbera και J. L. Lamont, Hesperia 92 (2023), σ. 311–353.</span><br><a target="_blank" rel="noopener noreferrer" href="https://www.ascsa.edu.gr/publications/hesperia/article/92/2/311-353">Αρχαιολογική δημοσίευση</a></div>
 <div class="source"><b>Κατάδεσμοι και δικαστικές διαμάχες</b><span class="subtle">The Athenian Agora XXVIII, «A Curse Tablet Against Opponents at Law».</span><br><a target="_blank" rel="noopener noreferrer" href="https://www.ascsa.edu.gr/uploads/media/oa_ebooks/oa_agora/Agora_XXVIII.pdf#page=78">Αρχαιολογική μελέτη</a></div>
 <div class="source"><b>Αρχαιολογικό Μουσείο Κεραμεικού</b><br><a target="_blank" rel="noopener noreferrer" href="https://www.archaeologicalmuseums.gr/en/museum/5df34af3deca5e2d79e8c181/archaeological-museum-of-kerameikos">Τα ευρήματα από το αρχαίο νεκροταφείο</a></div>
 <div class="source"><b>Η αθηναϊκή κοινωνία και η καθημερινή ζωή</b><br><a target="_blank" rel="noopener noreferrer" href="https://ebooks.edu.gr/ebooks/v/html/8547/2290/Istoria_A-Gymnasiou_html-empl/index_05_04.html">Σχολικό βιβλίο Ιστορίας Α΄ Γυμνασίου (θεματική σύνδεση με τον 5ο αιώνα π.Χ.)</a></div>
 ${choices([[begin?'begin':'close',begin?'Στην αρχαία Αθήνα':'Επιστροφή','primary']])}`);
}
function newStory(){if(load())modal('Νέα ιστορία', '<p>Αν ξεκινήσεις νέα ιστορία, η προηγούμενη πρόοδος θα διαγραφεί.</p>'+choices([['new-confirm','Νέα ιστορία','primary'],['close','Άκυρο']]));else showHistory(true)}
$('new').onclick=newStory;$('resume').onclick=()=>{let s=load();if(s)start(s);else showHistory(true)};$('historical').onclick=()=>showHistory(false);
function getGoal(){
 if(state.chapter>1)return advancedGoal();
 if(!has('names')||!has('scratch'))return ['Εξέτασε την πινακίδα','Παρατήρησε και τις δύο όψεις της.', ['Πάτησε το σημείο «Πινακίδα» στην είσοδο του εργαστηρίου.','Άνοιξε και την πίσω όψη. Μπορεί να υπάρχει κάποιο σημάδι.']];
 if(!has('fear'))return ['Μίλησε με τον Φίλωνα','Πήγαινε στο εργαστήριο και μάθε γιατί ανησυχεί.', ['Μίλησε στον Φίλωνα.','Ρώτησέ τον για την ανησυχία του.']];
 if(!has('order'))return ['Εξέτασε τον πάγκο','Στο εργαστήριο, διάβασε τη σημείωση στον πάγκο και πάτησε «Καταγραφή στο ημερολόγιο».', ['Πάτησε το σημείο «Πάγκος» στο εργαστήριο.','Διάβασε και κατάγραψε τη σημείωση.']];
 if(!has('witness'))return ['Μίλησε στον Νικία','Πήγαινε στην Αγορά και ρώτησε τον Νικία τι γνωρίζει.', ['Πάτησε «Αγορά» και επίλεξε τον Νικία.','Διάβασε τις ερωτήσεις και άκου τι είδε ο ίδιος.']];
 if(!has('rumor'))return ['Μίλησε στον Δάμωνα','Στην Αγορά, άκου τι λέει ο Δάμων.', ['Πάτησε «Αγορά» και επίλεξε τον Δάμωνα.','Ξεχώρισε όσα άκουσε από όσα είδε.']];
 if(!state.ready)return ['Οργάνωσε τα στοιχεία','Άνοιξε τον πίνακα έρευνας. Ξεχώρισε όσα γνωρίζεις από όσα υποθέτεις.', ['Στον πίνακα έρευνας, μια παρατήρηση αφορά αυτό που είδες εσύ.','Σύνδεσε δύο στοιχεία που αναφέρονται στο ίδιο περιστατικό.']];
 return ['Το πρώτο ίχνος','Ολοκλήρωσες το πρώτο κεφάλαιο.', ['Μπορείς να ελέγξεις ξανά τα στοιχεία στο ημερολόγιο.']];
}
// A visible navigation aid: points to an unexamined place/person, never answers a puzzle.
const explorationRoutes={
 1:[['door','tablet',['names','scratch'],'Εξέτασε την πινακίδα'],['court','philon',['fear'],'Μίλησε στον Φίλωνα'],['court','order',['order'],'Εξέτασε τον πάγκο'],['market','nikias',['witness'],'Μίλησε στον Νικία'],['market','damon',['rumor'],'Μίλησε στον Δάμωνα']],
 2:[['lane2','tablet2',['secondName','secondMark'],'Εξέτασε την πινακίδα'],['market2','damon2',['secondTime'],'Μίλησε στον Δάμωνα'],['market2','nikias2',['address'],'Μίλησε στον Νικία'],['market2','lysias2',['money'],'Μίλησε στον Λυσία']],
 3:[['house3','menandros3',['menandros','threat'],'Μίλησε στον Μένανδρο'],['store3','seller3',['seller'],'Μίλησε στον Σώστρατο'],['store3','sellerNote3',['sellerNote'],'Εξέτασε τη σημείωση']],
 4:[['kerameikos4','third4',['thirdName','thirdMark'],'Εξέτασε την πινακίδα'],['kerameikos4','arist4',['arist','aristLimit'],'Μίλησε στον Αριστόδημο']],
 5:[['lane5','last5',['lastName'],'Εξέτασε την πινακίδα'],['store5','kallias5',['denial'],'Μίλησε στον Καλλία'],['final5','meeting5',['meeting'],'Μίλησε στον Φίλωνα']]
};
const locationLabels={door:'Πήγαινε στην είσοδο',court:'Πήγαινε στο εργαστήριο',market:'Πήγαινε στην Αγορά',lane2:'Πήγαινε στον δρόμο',market2:'Πήγαινε στην Αγορά',house3:'Πήγαινε στο σπίτι του Μενάνδρου',store3:'Πήγαινε στην αποθήκη',kerameikos4:'Πήγαινε στον Κεραμεικό',lane5:'Πήγαινε στον δρόμο',store5:'Πήγαινε στην αποθήκη',final5:'Πήγαινε στη συνάντηση'};
function nextExploration(){
 if(state.complete)return {label:'Δες την κατάληξη',run:()=>end()};
 if(state.ready)return {label:'Συνέχεια κεφαλαίου',run:()=>end()};
 const route=explorationRoutes[state.chapter].find(r=>r[2].some(k=>!has(k)));
 if(!route)return {label:state.chapter===5?'Η τελική απόφαση':'Άνοιγμα πίνακα έρευνας',run:()=>board()};
 const [location,spot,keys,label]=route;
 return location!==state.location?{label:locationLabels[location],run:()=>goToLocation(location)}:{label,spot,run:()=>openSpot(spot)};
}
function continueExploration(){if(playing)nextExploration().run();}
function render(){
 if(!playing)return;
 const s=scenes[state.location],cfg=config[state.chapter],current=cfg.needed.filter(has),next=nextExploration();
 $('chapter-number').textContent='ΚΕΦΑΛΑΙΟ '+romans[state.chapter-1];$('chapter-title').textContent=chapters[state.chapter-1];
 $('chapter-dots').innerHTML=romans.map((r,i)=>'<span class="'+(i<state.chapter-1||state.complete?'done':i===state.chapter-1?'current':'')+'" title="Κεφάλαιο '+r+'"></span>').join('');
 $('scene').src=ASSETS[s.asset];$('scene').alt=s.description;$('scene-name').textContent=s.name;$('time').textContent=s.time;
 $('hotspots').innerHTML=s.spots.map((p,i)=>`<button class="hotspot ${p.done()?'seen':''}${p.id===next.spot?' next-target':''}" data-marker="${i+1}" style="left:${p.x}%;top:${p.y}%" data-spot="${p.id}" aria-label="Σημείο ${i+1}: ${esc(p.label)}${p.done()?', εξετάστηκε':''}"><span class="spot-index" aria-hidden="true">${i+1}</span></button>`).join('');
 $('spot-list').innerHTML=s.spots.map((p,i)=>`<button class="scene-point ${p.done()?'seen':''}${p.id===next.spot?' next-target':''}" data-marker="${i+1}" data-spot="${p.id}" aria-label="Σημείο ${i+1}: ${esc(p.label)}${p.done()?', εξετάστηκε':''}"><span class="number" aria-hidden="true">${i+1}</span><span>${esc(p.label)}</span></button>`).join('');
 $('locations').innerHTML=cfg.locations.map(([id,n])=>{let locked=state.chapter===1&&(id==='court'&&!(has('names')&&has('scratch'))||id==='market'&&!(has('fear')&&has('order')));return `<button data-location="${id}" class="${id===state.location?'active':''}" ${locked?'disabled':''} aria-current="${id===state.location?'location':'false'}">${esc(n)}</button>`}).join('');
 $('speaker').textContent=state.speaker;$('narration').textContent=state.narration;
 const g=getGoal();resetGuidedHints(state.chapter+'|'+g[0]);if(g[0]!==lastGoal){lastGoal=g[0];hintIndex=0;$('hint-box').hidden=true;}
 $('goal').textContent=g[0];$('goal-jump').textContent='Η έρευνα: '+g[0];$('goal-detail').textContent=g[1];$('hint').hidden=state.ready||state.complete;
 $('board').hidden=!state.ready&&!state.complete&&current.length<cfg.needed.length;$('board').textContent=state.complete?'Δες την κατάληξη':state.ready?'Απολογισμός κεφαλαίου':state.chapter===5?'Η τελική απόφαση':'Άνοιγμα πίνακα έρευνας';
 $('count').textContent=current.length+' / '+cfg.needed.length;
 $('next-progress').textContent=state.complete?'Ολοκληρώθηκε':current.length+'/'+cfg.needed.length+' στοιχεία';
 const index=s.spots.findIndex(p=>p.id===next.spot),nextLabel=index>=0?'Σημείο '+(index+1)+' · '+next.label:next.label;$('next-step').textContent=nextLabel;$('next-step').setAttribute('aria-label','Συνέχεια έρευνας: '+nextLabel);
 $('items').innerHTML=current.length?current.map(k=>{let c=clues[k];return `<button class="item" data-clue="${k}"><span class="mark" aria-hidden="true">${esc(c.mark)}</span><span><b>${esc(c.title)}</b><small>${state.ready||state.complete?esc(c.type):'Καταγεγραμμένο στοιχείο'}</small></span></button>`;}).join(''):'<p class="empty">Δεν έχεις συγκεντρώσει ακόμη στοιχεία αυτού του κεφαλαίου.</p>';
}
function goToLocation(id){
 if(!config[state.chapter].locations.some(x=>x[0]===id)||!scenes[id])return;
 if(state.chapter===1&&(id==='court'&&!(has('names')&&has('scratch'))||id==='market'&&!(has('fear')&&has('order'))))return;
 state.location=id;say('ΑΛΕΞΙΟΣ',scenes[id].narration);save();render();
}
$('locations').addEventListener('click',e=>{const b=e.target.closest('[data-location]');if(!b||b.disabled)return;goToLocation(b.dataset.location);});
$('next-step').onclick=continueExploration;
function handleSpotClick(e){const b=e.target.closest('[data-spot]');if(b)openSpot(b.dataset.spot);}
function openSpot(id){if(!scenes[state.location].spots.some(p=>p.id===id))return;if(state.chapter>1){advancedSpot(id);return;}if(id==='tablet')tablet('front');if(id==='doorway')modal('Η είσοδος','<p>Το εργαστήριο είναι ανοιχτό. Δεν βλέπεις σπασμένα αγγεία ή άλλα ίχνη. Ο Φίλων βρίσκεται μέσα, όμως πρώτα πρέπει να καταλάβεις τι είναι αυτό που βρίσκεται στο κατώφλι.</p>'+choices([['close','Επιστροφή']]));if(id==='philon')dialogue('philon');if(id==='order')order();if(id==='nikias')dialogue('nikias');if(id==='damon')dialogue('damon');}
$('hotspots').addEventListener('click',handleSpotClick);$('spot-list').addEventListener('click',handleSpotClick);
$('items').addEventListener('click',e=>{let b=e.target.closest('[data-clue]');if(b)clueDetail(b.dataset.clue)});
$('hint').onclick=()=>{const g=getGoal();showGuidedHint(state.chapter+'|'+g[0],gameHintSteps(g))};
$('board').onclick=()=>state.complete||state.ready?end():board();
$('all-evidence').onclick=()=>journal();
function tablet(face='front',zoom=false){
 if(!state.faces.includes(face)){state.faces.push(face);save();}
 const back=face==='reverse',both=state.faces.includes('front')&&state.faces.includes('reverse'),collected=has('names')&&has('scratch');
 modal('Η μολύβδινη πινακίδα',`
 <div class="artifact-grid"><div><div class="artifact-view ${back?'reverse':''} ${zoom?'zoom':''}" role="img" aria-label="${back?'Πίσω όψη με μια μακριά γραμμή':'Μπροστινή όψη με χαραγμένα σημάδια'}"><span class="tag">${back?'Πίσω όψη':'Μπροστινή όψη'}</span></div><p class="subtle">Ενδεικτική αναπαράσταση του αντικειμένου. Τα ονόματα αποδίδονται στο κείμενο.</p></div>
 <div><div class="tabs"><button class="${!back?'active':''}" data-action="tablet-front" aria-pressed="${!back}">Μπροστά</button><button class="${back?'active':''}" data-action="tablet-back" aria-pressed="${back}">Πίσω</button></div><button style="margin-top:8px;width:100%;text-align:center" data-action="${zoom?'tablet-unzoom-':'tablet-zoom-'}${face}">${zoom?'Κανονικό μέγεθος':'Μεγέθυνση'}</button>
 ${back?`<div class="transcript"><strong>Τι παρατηρείς;</strong><p>Μια μακριά, χαραγμένη γραμμή στο μέταλλο.</p></div><p>Ίσως το σημάδι φανεί χρήσιμο αργότερα.</p>`:`<div class="transcript"><strong>Τα ονόματα που διαβάζει ο Αλέξιος:</strong><p>ΦΙΛΩΝ<br>ΝΙΚΙΑΣ<br>ΜΕΝΑΝΔΡΟΣ</p></div><p>Είναι ένας κατάδεσμος (πινακίδα με χαραγμένη κατάρα). Δεν γνωρίζεις ποιος τον άφησε.</p>`}
 </div></div><p class="statusline">${collected?'Η πινακίδα έχει καταγραφεί στο ημερολόγιο.':both?'Εξέτασες και τις δύο όψεις. Μπορείς να καταγράψεις όσα παρατήρησες.':'Εξέτασε και τις δύο όψεις πριν καταγράψεις τα στοιχεία.'}</p>
 ${collected?choices([['close','Επιστροφή']]):`<div class="choices">${!both?(back?'<button class="primary" data-action="tablet-front">Δες την μπροστινή όψη</button>':'<button class="primary" data-action="tablet-back">Δες την πίσω όψη</button>'):''}<button class="primary" data-action="tablet-collect" ${both?'':'disabled'}>Καταγραφή των στοιχείων</button></div>`}`);
}
const conversations={
 philon:{name:'Φίλων',intro:'Ο δάσκαλός σου σηκώνει το βλέμμα. «Πού τη βρήκες αυτή την πινακίδα;»',qs:[
  {id:'philon-names',q:'Γνωρίζεις τα ονόματα;',a:'Ο Νικίας ήταν μαζί μας στην παράδοση. Ο Μένανδρος γνωρίζει επίσης την υπόθεση. Και το δικό μου όνομα βρίσκεται εκεί.'},
  {id:'philon-fear',q:'Γιατί είσαι ανήσυχος;',a:'Πρέπει σύντομα να μιλήσω σε μια δίκη (δικαστική διαδικασία) για τη διαφωνία μου με τον Σώστρατο σχετικά με την πληρωμή μιας παραγγελίας. Φοβάμαι ότι κάποιος θέλει να με κάνει να σωπάσω. Δεν είδα ποιος άφησε την πινακίδα.',clue:'fear'},
  {id:'philon-order',q:'Τι παραγγελία;',a:'Έξι αγγεία. Υπάρχει μια σημείωση στον πάγκο. Κοίταξέ την.'}]},
 nikias:{name:'Νικίας',intro:'Ο Νικίας είναι μέτοικος (ελεύθερος κάτοικος της Αθήνας χωρίς αθηναϊκά πολιτικά δικαιώματα) και εργάζεται στην Αγορά. Μιλά χαμηλόφωνα.',qs:[
  {id:'nikias-delivery',q:'Τι είδες κατά την παράδοση;',a:'Ήμουν εκεί όταν έφεραν έξι αγγεία. Τα μέτρησα ο ίδιος. Άκουσα τον Φίλωνα και τον Σώστρατο να διαφωνούν για την πληρωμή. Δεν ξέρω ποιος έχει δίκιο.',clue:'witness'},
  {id:'nikias-tablet',q:'Είδες ποιος άφησε την πινακίδα;',a:'Όχι. Κανείς δεν μου την έδειξε μέχρι τώρα. Μη γράψεις ότι είδα κάτι που δεν είδα.'},
  {id:'nikias-menandros',q:'Πού μπορώ να βρω τον Μένανδρο;',a:'Σήμερα δεν τον έχω δει. Θα ρωτήσω τους ανθρώπους που δουλεύουν κοντά του.'}]},
 damon:{name:'Δάμων',intro:'Ο Δάμων ακούει ψιθυριστές συζητήσεις δίπλα στους πάγκους.',qs:[
  {id:'damon-rumor',q:'Για τι πράγμα μιλούν όλοι;',a:'Λένε ότι όποιος έχει το όνομά του σε μια τέτοια πινακίδα χάνει τη φωνή του. Έτσι άκουσα.',clue:'rumor'},
  {id:'damon-proof',q:'Είδες κάποιον να χάνει τη φωνή του;',a:'Όχι. Ούτε ξέρω κάποιον που να το έπαθε. Μου το είπε ένας περαστικός.'}]}
};
function dialogue(id,answer=''){
 const c=conversations[id];if(!c)return;
 const q=c.qs.find(x=>x.id===answer);
 modal(c.name,`<p>${esc(c.intro)}</p>${q?'<div class="reply"><strong>'+esc(c.name)+'</strong>'+esc(q.a)+'</div>':''}<div class="choices">${c.qs.map(x=>`<button data-action="ask:${id}:${x.id}" class="${state.questions.includes(x.id)?'quiet':''}">${esc(x.q)}${state.questions.includes(x.id)?' · Ακούστηκε':''}</button>`).join('')}<button data-action="close" class="primary">${q?.clue&&has(q.clue)?'Συνέχεια έρευνας':'Τέλος συζήτησης'}</button></div>`);
}
function ask(id,qid){const c=conversations[id];const q=c?.qs.find(x=>x.id===qid);if(!q)return;if(!state.questions.includes(qid))state.questions.push(qid);if(q.clue)add(q.clue);say(c.name.toUpperCase(),q.a);save();render();dialogue(id,qid);}
function order(){
 modal('Η σημείωση της παραγγελίας',`
 <p>Στον πάγκο βρίσκεται μια ιδιωτική σημείωση του Φίλωνα. Ο Αλέξιος τη διαβάζει.</p><div class="transcript" style="border-color:#bc94609e;background:#282c32"><p class="eyebrow">ΣΕ ΑΠΛΗ ΝΕΟΕΛΛΗΝΙΚΗ ΑΠΟΔΟΣΗ</p><p style="font:1.26rem/1.5 Georgia,serif;color:#f0e2c6">Σώστρατος — έξι αγγεία.<br>Παραδόθηκαν χθες.<br>Η πληρωμή αμφισβητείται.</p></div><p>Η σημείωση αναφέρει τη διαφωνία, αλλά δεν αποδεικνύει ποιος ευθύνεται για την πινακίδα.</p>
 ${choices([[has('order')?'close':'order-collect',has('order')?'Επιστροφή':'Καταγραφή στο ημερολόγιο','primary']])}`);
}
function clueDetail(k){
 const c=clues[k];if(!c||!has(k))return;
 modal(c.title,`<div class="eyebrow">${state.complete?esc(c.type):'ΣΤΟΙΧΕΙΟ ΤΗΣ ΕΡΕΥΝΑΣ'}</div><p>${esc(c.description)}</p>${k==='names'||k==='scratch'?choices([[k==='names'?'tablet-front':'tablet-back','Εξέταση της πινακίδας'],['close','Επιστροφή']]):choices([['close','Επιστροφή']])}`);
}
const questions=[
 {title:'Τι είδες πραγματικά;',statement:'Στην μπροστινή όψη της πινακίδας υπάρχουν τρία ονόματα.',options:['Παρατήρηση — το διαπίστωσα εγώ.','Μαρτυρία — μου το είπε κάποιος.','Φήμη — κάτι που ακούγεται χωρίς απόδειξη.'],correct:0,ok:'Σωστά. Εξέτασες την πινακίδα και είδες τα τρία ονόματα.',why:'Αυτό προκύπτει από την εξέταση της πινακίδας. Δεν εξαρτάται από τα λεγόμενα άλλων.'},
 {title:'Τι σου ανέφεραν;',statement:'Ο Νικίας λέει ότι μέτρησε έξι αγγεία κατά την παράδοση.',options:['Παρατήρηση — το είδα εγώ.','Μαρτυρία — μου το είπε άνθρωπος που ήταν εκεί.','Φήμη — κανείς δεν γνωρίζει από πού προέρχεται.'],correct:1,ok:'Σωστά. Είναι μαρτυρία: ο Νικίας αναφέρει κάτι που λέει ότι είδε ο ίδιος.',why:'Δεν παρακολούθησες την παράδοση. Ο Νικίας σου μεταφέρει τη δική του εμπειρία.'},
 {title:'Τι παραμένει ανεπιβεβαίωτο;',statement:'Ο Δάμων άκουσε ότι οι άνθρωποι χάνουν τη φωνή τους εξαιτίας της πινακίδας.',options:['Παρατήρηση — υπάρχει ορατό στοιχείο.','Μαρτυρία — ο Δάμων το είδε ο ίδιος.','Φήμη — κυκλοφορεί χωρίς επιβεβαίωση.'],correct:2,ok:'Σωστά. Άκουσε κάτι που δεν μπορεί να επιβεβαιώσει.',why:'Ο Δάμων δεν είδε κάποιον να χάνει τη φωνή του και δεν ξέρει κάποιον που να το έπαθε.'}
];
function progress(n,label){return `<div class="progress-label">${esc(label)}</div><div class="progress" aria-hidden="true">${Array.from({length:5},(_,i)=>`<span class="${i<n?'done':i===n?'current':''}"></span>`).join('')}</div>`;}
function board(feedback=null){
 if(state.chapter>1){advancedBoard(feedback);return;}
 if(state.clues.length<6){modal('Πίνακας έρευνας','<p>Χρειάζεσαι πρώτα τα έξι στοιχεία του κεφαλαίου.</p>'+choices([['close','Επιστροφή']]));return;}
 if(state.ready||state.complete){end();return;}
 if(state.phase<3){
  const q=questions[state.phase];
  if(!feedback&&state.correct.includes(state.phase))feedback={ok:true,msg:q.ok};
  modal('Πίνακας έρευνας',progress(state.phase,'Ξεχώρισε τα στοιχεία')+`<h3>${esc(q.title)}</h3><div class="transcript">${esc(q.statement)}</div>${feedback?`<div class="verdict ${feedback.ok?'good':'warn'}" role="status">${esc(feedback.msg)}</div>`:''}${feedback?.ok?choices([['board-next',state.phase===2?'Συνέχεια: σύνδεση στοιχείων':'Επόμενο στοιχείο','primary']]):'<div class="choices">'+q.options.map((x,i)=>`<button data-action="classify:${i}">${esc(x)}</button>`).join('')+'</div>'}`);
 }else if(state.phase===3){
  if(!feedback&&state.correct.includes(3))feedback={ok:true,msg:'Η σύνδεση των στοιχείων έχει ελεγχθεί.'};
  modal('Πίνακας έρευνας',progress(3,'Σύνδεσε δύο στοιχεία')+`<h3>Ποια δύο στοιχεία αναφέρονται στην ίδια διαφωνία για την παραγγελία των έξι αγγείων;</h3><p>Επίλεξε δύο κάρτες. Μπορείς να αλλάξεις την επιλογή σου.</p><div class="clue-grid">${['names','order','witness','rumor'].map(k=>`<button class="clue-card ${state.selected.includes(k)?'selected':''}" aria-pressed="${state.selected.includes(k)}" data-action="select:${k}"><b>${esc(clues[k].title)}</b><span>${esc(clues[k].description)}</span></button>`).join('')}</div>${feedback?`<div class="verdict ${feedback.ok?'good':'warn'}" role="status">${esc(feedback.msg)}</div>`:''}<div class="choices"><button class="primary" data-action="${feedback?.ok?'board-next':'link-check'}" ${state.selected.length!==2&&!feedback?.ok?'disabled':''}>${feedback?.ok?'Συνέχεια':'Έλεγχος σύνδεσης'}</button></div>`);
 }else{
  if(!feedback&&state.correct.includes(4))feedback={ok:true,msg:'Το συμπέρασμα έχει ελεγχθεί.'};
  modal('Πίνακας έρευνας',progress(4,'Η πρώτη υπόθεση')+`<h3>Ποιο συμπέρασμα δικαιολογούν τα στοιχεία;</h3><p>Η σημείωση και η μαρτυρία αναφέρονται στην ίδια διαφωνία. Η πινακίδα έχει ονόματα ανθρώπων που σχετίζονται με αυτήν.</p>${feedback?`<div class="verdict ${feedback.ok?'good':'warn'}" role="status">${esc(feedback.msg)}</div>`:''}<div class="choices">${feedback?.ok?'<button class="primary" data-action="complete">Ολοκλήρωση κεφαλαίου</button>':[
'Η κατάρα είναι αληθινή και θα χάσουν όλοι τη φωνή τους.',
'Ο Σώστρατος είναι ο ένοχος. Δεν χρειάζεται να ψάξω άλλο.',
'Η πινακίδα ίσως συνδέεται με τη διαφωνία. Χρειάζομαι περισσότερες αποδείξεις για να κατηγορήσω κάποιον.'
].map((x,i)=>`<button data-action="conclude:${i}">${esc(x)}</button>`).join('')}</div>`);
 }
}
function journal(){fullJournal();}
function chapterList(){fullChapterList();}
function end(){state.complete?showEnding():chapterEnd();}
function controls(){closeModal();openGuide('game')}
$('journal').onclick=journal;$('controls').onclick=controls;
$('menu').onclick=()=>modal('Μενού',choices([['close','Συνέχεια της έρευνας','primary'],['history','Τα πραγματικά ευρήματα'],['chapter-list','Τα κεφάλαια'],['controls','Χειρισμός'],['home','Αρχική οθόνη'],['restart','Νέα ιστορία']]));


$('modal-body').addEventListener('click',e=>{
 const b=e.target.closest('[data-action]');if(!b||b.disabled)return;const a=b.dataset.action;
 if(advancedAction(a))return;
 if(a==='close'){closeModal();return;}if(a==='begin'){start();openGuide('start');return;}if(a==='new-confirm'){showHistory(true);return;}if(a==='history'){showHistory(false);return;}if(a==='home'){home();return;}if(a==='journal'){journal();return;}if(a==='chapter-list'){chapterList();return;}if(a==='controls'){controls();return;}if(a==='restart'){modal('Νέα ιστορία','<p>Η προηγούμενη πρόοδος θα διαγραφεί αν ξεκινήσεις από την αρχή.</p>'+choices([['new-confirm','Ξεκίνα από την αρχή','primary'],['close','Άκυρο']]));return;}
 if(a==='tablet-front'){tablet('front');return;}if(a==='tablet-back'){tablet('reverse');return;}if(a.startsWith('tablet-zoom-')){tablet(a.slice(12),true);return;}if(a.startsWith('tablet-unzoom-')){tablet(a.slice(14),false);return;}
 if(a==='tablet-collect'){if(!(state.faces.includes('front')&&state.faces.includes('reverse')))return;add('names');add('scratch');say('ΑΛΕΞΙΟΣ','Ο Φίλων, ο Νικίας, ο Μένανδρος. Πρέπει να δείξω την πινακίδα στον Φίλωνα.');save();render();closeModal();return;}
 if(a==='order-collect'){add('order');closeModal();return;}
 if(a.startsWith('ask:')){const [,id,q]=a.split(':');ask(id,q);return;}
 if(a.startsWith('classify:')&&state.phase<3){const q=questions[state.phase];let ok=Number(a.split(':')[1])===q.correct;if(ok&&!state.correct.includes(state.phase))state.correct.push(state.phase);save();board({ok,msg:ok?q.ok:"Ξαναδιάβασε την πληροφορία. Την είδες εσύ, την περιέγραψε κάποιος που ήταν εκεί ή κυκλοφορεί χωρίς επιβεβαίωση;"});return;}
 if(a==='board-next'){
  if(state.phase<3&&!state.correct.includes(state.phase))return;
  if(state.phase===3&&!(state.correct.includes(3)&&state.selected.length===2&&state.selected.includes('order')&&state.selected.includes('witness')))return;
  state.phase=Math.min(4,state.phase+1);save();board();return;
 }
 if(a.startsWith('select:')&&state.phase===3){let k=a.split(':')[1];if(!['names','order','witness','rumor'].includes(k))return;if(state.selected.includes(k))state.selected=state.selected.filter(x=>x!==k);else if(state.selected.length<2)state.selected.push(k);else{board({ok:false,msg:'Έχεις ήδη επιλέξει δύο κάρτες. Πάτησε μία από αυτές για να την αποεπιλέξεις.'});return;}state.correct=state.correct.filter(x=>x!==3);save();board();return;}
 if(a==='link-check'&&state.phase===3){const ok=state.selected.length===2&&state.selected.includes('order')&&state.selected.includes('witness');if(ok&&!state.correct.includes(3))state.correct.push(3);save();board({ok,msg:ok?'Η ιδιωτική σημείωση και η μαρτυρία του Νικία αναφέρουν την ίδια παράδοση. Η σύγκριση ενισχύει το στοιχείο ότι υπήρξε διαφωνία.':'Σύγκρινε τις κάρτες μία προς μία. Ποιες αναφέρονται στο ίδιο περιστατικό και ποιες όχι;'});return;}
 if(a.startsWith('conclude:')&&state.phase===4){const n=Number(a.split(':')[1]);const msgs=['Οι πινακίδες μαρτυρούν μια αρχαία πεποίθηση, όχι υπερφυσική δύναμη. Δεν υπάρχει απόδειξη ότι χάθηκε κάποια φωνή.','Η διαφωνία δεν αποδεικνύει ότι ο Σώστρατος χάραξε την πινακίδα. Χρειάζεσαι περισσότερα στοιχεία.','Σωστά. Συνδέεις τα διαθέσιμα στοιχεία, χωρίς να κατηγορείς κάποιον πριν βρεις αποδείξεις.'];if(n===2&&!state.correct.includes(4))state.correct.push(4);save();board({ok:n===2,msg:msgs[n]});return;}
 if(a==='complete'&&state.phase===4&&state.correct.includes(4)){state.ready=true;say('ΑΛΕΞΙΟΣ','Το πρώτο ίχνος βρέθηκε. Πρέπει να συνεχίσω την έρευνα.');save();render();end();return;}
});
__EXTENSION__
$('resume').hidden=!load();

__GUIDE_SCRIPT__
/* Screen controls: responsive layout is CSS-based; fullscreen is optional. */
(function setupScreenControls(){
 const root=document.documentElement;
 const buttons=[$('full-start'),$('full-screen')];
 const notices=[$('full-start-status'),$('full-game-status')];
 const request=root.requestFullscreen||root.webkitRequestFullscreen;
 const exit=document.exitFullscreen||document.webkitExitFullscreen;
 const available=typeof request==='function'&&typeof exit==='function'&&(document.fullscreenEnabled!==false||document.webkitFullscreenEnabled===true);
 const isFull=()=>!!(document.fullscreenElement||document.webkitFullscreenElement);
 function update(){
  const active=isFull();
  for(const button of buttons){
   if(!button)continue;
   button.hidden=!available&&!active;
   button.textContent=active?'Έξοδος πλήρους οθόνης':'Πλήρης οθόνη';
   button.setAttribute('aria-pressed',String(active));
  }
 }
 function notice(message){for(const el of notices){if(el){el.textContent=message;el.hidden=!message}}}
 async function toggle(){
  try{
   notice('');
   if(isFull())await exit.call(document);else if(available)await request.call(root);else return;
   update();
  }catch(_){notice('Η πλήρης οθόνη δεν είναι διαθέσιμη εδώ. Χρησιμοποίησε την επιλογή του φυλλομετρητή, αν υπάρχει.');update();}
 }
 for(const button of buttons)if(button)button.onclick=toggle;
 if(typeof document.addEventListener==='function'){document.addEventListener('fullscreenchange',update);document.addEventListener('webkitfullscreenchange',update);}
 update();
 function jump(id){const el=$(id);if(el&&typeof el.scrollIntoView==='function'){el.scrollIntoView({block:'start',behavior:'auto'});if(typeof el.focus==='function')el.focus({preventScroll:true});}}
 if($('goal-jump'))$('goal-jump').onclick=()=>jump('research-panel');
 if($('scene-jump'))$('scene-jump').onclick=()=>jump('stage');
})();
