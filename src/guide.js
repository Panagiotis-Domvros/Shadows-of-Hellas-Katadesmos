const guideConfig={"name": "ΚΑΤΑΔΕΣΜΟΣ", "mission": "Είσαι ο Αλέξιος, μαθητευόμενος σε εργαστήριο κεραμικής στην Αθήνα. Μια παράξενη πινακίδα από μόλυβδο (μαλακό μέταλλο) έχει εμφανιστεί. Αναζήτησε στοιχεία για να καταλάβεις τι συμβαίνει, χωρίς βιαστικές κατηγορίες.", "puzzles": ["Πινακίδες: πάτησε για να τις ανοίξεις. Δες την μπροστινή και την πίσω όψη, χρησιμοποίησε μεγέθυνση αν χρειάζεται και κατάγραψε το εύρημα.", "Στον πίνακα έρευνας θα ξεχωρίσεις παρατηρήσεις (όσα είδες), μαρτυρίες (όσα λένε οι μάρτυρες) και φήμες. Σκέψου αν κάποιος είδε κάτι ο ίδιος ή απλώς το άκουσε.", "Για να συνδέσεις στοιχεία, πάτησε τις κάρτες που θέλεις και πάτησε έλεγχο. Για σειρά γεγονότων χρησιμοποίησε τα βέλη. Όταν πρέπει να συνδέσεις ένα στοιχείο με τη θέση του, διάλεξε πρώτα το στοιχείο και μετά τη θέση του.", "Διάβασε όλα τα διαθέσιμα στοιχεία πριν αποφασίσεις πώς θα αντιδράσεις στο τέλος."], "progress": "Τα σημεία πάνω στην εικόνα έχουν αριθμούς. Οι ίδιοι αριθμοί εμφανίζονται στη λίστα «Σημεία εξερεύνησης» μαζί με τα ονόματα. Αν δεν ξέρεις πώς να συνεχίσεις την έρευνα, κοίτα το χρωματιστό κουμπί δίπλα στον τίτλο του κεφαλαίου: όταν υπάρχει σημείο προς εξερεύνηση, σου δείχνει και τον αριθμό του. Πάτησέ το για να πας στο κατάλληλο σημείο ή στον γρίφο. Εξερεύνησε ελεύθερα και λύσε μόνος σου τους γρίφους.", "notes": "Όσα βρίσκεις εμφανίζονται στην έρευνα και αποθηκεύονται στο «Ημερολόγιο». Πάτησε μια καταχώριση για να την ξαναδιαβάσεις."};

function openGuide(mode='game'){
 const dlg=$('guide-modal'); if(dlg.open)return;
 $('guide-title').textContent=mode==='start'?'Πριν αρχίσεις την έρευνα':'Πώς παίζεται — '+guideConfig.name;
 $('guide-mission').textContent=guideConfig.mission;$('guide-progress').textContent=guideConfig.progress;$('guide-notes').textContent=guideConfig.notes;
 $('guide-puzzles').innerHTML=guideConfig.puzzles.map(t=>'<li>'+t+'</li>').join('');
 $('guide-sample-result').hidden=true;$('guide-sample-saved').hidden=true;$('guide-sample-save').disabled=false;$('guide-sample').setAttribute('aria-pressed','false');
 $('guide-types').open=mode==='modal';$('guide-primary').textContent=mode==='start'?'Ξεκίνα την έρευνα':mode==='landing'?'Επιστροφή στην αρχική οθόνη':mode==='modal'?'Επιστροφή στο παράθυρο':'Επιστροφή στην έρευνα';
 dlg.showModal();$('guide-title').focus?.({preventScroll:true});dlg.scrollTop=0;
}
function closeGuide(){if($('guide-modal').open)$('guide-modal').close();}
$('guide-open').onclick=()=>openGuide('landing');$('guide-help').onclick=()=>openGuide('game');$('guide-in-modal').onclick=()=>openGuide('modal');$('guide-close').onclick=closeGuide;$('guide-primary').onclick=closeGuide;
$('guide-sample').onclick=()=>{$('guide-sample-result').hidden=false;$('guide-sample').setAttribute('aria-pressed','true');};
$('guide-sample-save').onclick=()=>{$('guide-sample-saved').hidden=false;$('guide-sample-save').disabled=true;};
let guidedHintContext='',guidedHintIndex=0;
function resetGuidedHints(context){const box=$('hint-box'),button=$('hint');if(context!==guidedHintContext){guidedHintContext=context;guidedHintIndex=0;box.hidden=true;button.textContent='Υπόδειξη';button.setAttribute('aria-expanded','false');}}
function showGuidedHint(context,steps){
 resetGuidedHints(context);const box=$('hint-box'),button=$('hint');
 if(!box.hidden&&guidedHintIndex>=steps.length){box.hidden=true;guidedHintIndex=0;button.textContent='Υπόδειξη';button.setAttribute('aria-expanded','false');return;}
 box.textContent='Υπόδειξη '+(guidedHintIndex+1)+' από '+steps.length+' — '+steps[guidedHintIndex];guidedHintIndex++;box.hidden=false;button.textContent=guidedHintIndex===steps.length?'Κρύψε την υπόδειξη':'Επόμενη υπόδειξη';button.setAttribute('aria-expanded','true');
}
const safeGuidance={"Βάλε τα γεγονότα στη σειρά": ["Ψάξε λέξεις που δείχνουν πότε συνέβη κάθε περιστατικό.", "Σύγκρινε τη σειρά σου με τις μαρτυρίες και χρησιμοποιήσε τα βέλη αν χρειάζεται."], "Βρες τι συμφωνεί": ["Διάβασε ξανά τις δύο εκδοχές και ξεχώρισε τι αναφέρουν και οι δύο.", "Πρόσεξε αν ένα στοιχείο στηρίζει μόνο μέρος μιας υπόθεσης ή ολόκληρη την υπόθεση."], "Η τελική απόφαση": ["Ξαναδιάβασε τις ερωτήσεις και τα καταγεγραμμένα στοιχεία.", "Για κάθε ισχυρισμό έλεγξε αν τον στηρίζει ένα συγκεκριμένο τεκμήριο. Μην κατηγορήσεις κάποιον χωρίς αρκετές αποδείξεις."], "Οργάνωσε τα στοιχεία": ["Σκέψου αν κάθε πληροφορία προέρχεται από προσωπική παρατήρηση, μαρτυρία ή φήμη.", "Για τη σύνδεση, ψάξε ποια στοιχεία αναφέρονται στο ίδιο περιστατικό."], "Ξεχώρισε τα όρια της μαρτυρίας": ["Ξαναδιάβασε τη μαρτυρία και σημείωσε τι γνωρίζει ο ίδιος ο μάρτυρας.", "Έλεγξε τι δεν μπορεί να βεβαιώσει και επίλεξε στοιχεία που πράγματι απαντούν στην ερώτηση."]};
function gameHintSteps(g){return safeGuidance[g[0]]||['Διάβασε ξανά τον στόχο στην ενότητα «Η έρευνα».',...g[2]];}


/* Explicit, isolated new-game and reset controls. No global storage clearing. */
(function setupSessionControls(){
 const dlg=$("session-dialog");
 if(!dlg)return;
 let pending=null;
 const status=$("reset-status");
 function dismiss(){pending=null;if(dlg.open)dlg.close();}
 function ask(title,message,label,action){
  pending=action;$("session-title").textContent=title;$("session-message").textContent=message;
  $("session-confirm").textContent=label;dlg.showModal();$("session-cancel").focus?.({preventScroll:true});
 }
 $("session-cancel").onclick=dismiss;
 $("session-confirm").onclick=()=>{const action=pending;dismiss();if(action)action();};
 dlg.addEventListener("cancel",()=>{pending=null;});
 function beginDirect(){
  status.hidden=true;start();openGuide("start");
 }
 $("start-direct").onclick=()=>{
  if(playing||load())ask("Νέα ιστορία;","Αν ξεκινήσεις τώρα, θα αντικατασταθεί η προηγούμενη πρόοδος αυτού του παιχνιδιού.","Έναρξη από την αρχή",beginDirect);
  else beginDirect();
 };
 function resetSession(){
  // Discard in-memory state before closing anything that could trigger a save.
  playing=false;state=initial();lastGoal="";hintIndex=0;
  guidedHintContext="";guidedHintIndex=0;
  closeGuide();closeModal();$("hint-box").hidden=true;$("hint").textContent="Υπόδειξη";$("hint").setAttribute("aria-expanded","false");
  let cleared=true;
  try{for(const k of [STORE])localStorage.removeItem(k);for(const k of [STORE])if(localStorage.getItem(k)!==null)cleared=false;}catch(_){cleared=false;}
  $("game").hidden=true;$("landing").hidden=false;$("resume").hidden=true;
  status.textContent=cleared?"Η πρόοδος αυτού του παιχνιδιού διαγράφηκε. Μπορείς να ξεκινήσεις ξανά.":"Το παιχνίδι αρχικοποιήθηκε στην τρέχουσα σελίδα. Ο φυλλομετρητής δεν επέτρεψε την επιβεβαίωση διαγραφής της αποθήκευσης.";
  status.hidden=false;window.scrollTo?.(0,0);$("start-direct").focus?.({preventScroll:true});
 }
 function resetRequest(){ask("Αρχικοποίηση παιχνιδιού;","Θα διαγραφεί η πρόοδος μόνο αυτού του παιχνιδιού και θα επιστρέψεις στην αρχική οθόνη. Η διαγραφή δεν αναιρείται.","Διαγραφή προόδου",resetSession);}
 $("reset-start").onclick=resetRequest;$("reset-game").onclick=resetRequest;
 
})();

// V7: measure the actual header/footer, the uncollapsed controls and the next
// action. Only lock the page height when the wide workspace truly fits.
(function configureWorkspace(){
 const game=document.getElementById('game'),dock=document.getElementById('control-dock'),stage=document.getElementById('stage');
 if(!game||!dock||!stage||typeof game.querySelector!=='function'||typeof window.requestAnimationFrame!=='function'||typeof ResizeObserver!=='function')return;
 const grid=game.querySelector('.gamegrid'),action=grid?.querySelector('.next-action');
 const root=document.documentElement;
 if(!grid||!action)return;
 let pending=false;
 function refresh(){
  pending=false;
  if(game.hidden)return;
  const h=window.innerHeight||root.clientHeight;
  const wide=window.matchMedia('(min-width:1050px) and (min-height:560px)').matches&&(!window.CSS||window.CSS.supports('width','1cqw')&&window.CSS.supports('height','1cqh')&&window.CSS.supports('overflow','clip'));
  const style=getComputedStyle(game),gstyle=getComputedStyle(grid);
  const number=v=>parseFloat(v)||0;
  let chrome=number(style.paddingTop)+number(style.paddingBottom),count=0;
  for(const el of game.children){
   if(el===grid||el.hidden||getComputedStyle(el).display==='none')continue;
   const box=el.getBoundingClientRect();
   if(box.height>0){
    const c=getComputedStyle(el);
    chrome+=box.height+number(c.marginTop)+number(c.marginBottom);
    count++;
   }
  }
  chrome+=count*number(style.rowGap);
  const available=h-chrome;
  // Dock is never stretched or scrolled. Reserve sufficient space for it;
  // separately reserve a useful 16:9 picture area above the action.
  const need=Math.max(dock.getBoundingClientRect().height+6,action.getBoundingClientRect().height+number(gstyle.rowGap)+180);
  const next=wide&&available>=need?'fit':'flow';
  if(game.getAttribute('data-workspace')!==next){
   game.setAttribute('data-workspace',next);
   schedule();
  }
 }
 function schedule(){if(!pending){pending=true;window.requestAnimationFrame(refresh);}}
 const observer=new ResizeObserver(schedule);
 observer.observe(dock);observer.observe(action);
 for(const el of game.children)if(el!==grid)observer.observe(el);
 window.addEventListener('resize',schedule);document.addEventListener('fullscreenchange',schedule);
 schedule();
})();
