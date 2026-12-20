/* Chapters II–V. The historical anchor is genuine; all names, evidence and events in the case are fictional. */
const romans=['Ι','ΙΙ','ΙΙΙ','IV','V'];
const config={
 1:{needed:['names','scratch','fear','order','witness','rumor'],locations:diaryNames,start:'door'},
 2:{needed:['secondName','secondMark','secondTime','address','money'],locations:[['lane2','Δρόμος'],['market2','Αγορά']],start:'lane2'},
 3:{needed:['menandros','threat','seller','sellerNote'],locations:[['house3','Σπίτι Μενάνδρου'],['store3','Αποθήκη']],start:'house3'},
 4:{needed:['thirdName','thirdMark','arist','aristLimit'],locations:[['kerameikos4','Κεραμεικός'],['lane4','Δρόμος']],start:'kerameikos4'},
 5:{needed:['lastName','denial','meeting'],locations:[['lane5','Δρόμος'],['store5','Αποθήκη'],['final5','Συνάντηση']],start:'lane5'}
};
Object.assign(clues,{
 secondName:{title:'Το δεύτερο όνομα',type:'Παρατήρηση',mark:'Λ',description:'Η δεύτερη πινακίδα βρέθηκε κοντά στους πάγκους της Αγοράς. Ο Αλέξιος διαβάζει το όνομα ΛΥΣΙΑΣ.'},
 secondMark:{title:'Η δεύτερη χαραγμένη γραμμή',type:'Παρατήρηση',mark:'Ⅱ',description:'Στην πίσω όψη της δεύτερης πινακίδας φαίνεται μια μακριά λοξή γραμμή, παρόμοια με εκείνη της πρώτης. Η ομοιότητα βοηθά τη σύγκριση, αλλά δεν αποδεικνύει κοινό δημιουργό.'},
 secondTime:{title:'Πότε βρέθηκε η δεύτερη πινακίδα',type:'Μαρτυρία',mark:'Δ',description:'Ο Δάμων λέει ότι βρήκε τη δεύτερη πινακίδα το σημερινό σούρουπο, όταν έκλειναν οι πάγκοι. Δεν είδε ποιος την άφησε.'},
 address:{title:'Πού βρίσκεται ο Μένανδρος',type:'Μαρτυρία',mark:'Μ',description:'Ο Νικίας λέει ότι ο Μένανδρος γύρισε στο σπίτι του. Φοβάται να εμφανιστεί στην Αγορά και να μιλήσει για την παραγγελία.'},
 money:{title:'Η παράδοση των χρημάτων',type:'Μαρτυρία',mark:'Λ',description:'Ο Λυσίας λέει ότι χθες, μετά τη διαφωνία για τα έξι αγγεία, είδε τον Σώστρατο να δίνει ένα πουγκί (μικρό σακούλι) στον Καλλία. Άκουσε τον Σώστρατο να ζητά να δοθούν τα χρήματα στον Φίλωνα. Δεν ξέρει αν παραδόθηκαν.'},
 menandros:{title:'Όσα άκουσε ο Μένανδρος',type:'Μαρτυρία',mark:'Μ',description:'Ο Μένανδρος ήταν κοντά στην αποθήκη, μετά την παράδοση. Άκουσε τον Καλλία να λέει στον Σώστρατο ότι ο Φίλων είχε ήδη πληρωθεί. Δεν είδε ο ίδιος να πληρώνεται ο Φίλων.'},
 threat:{title:'Η απειλή στον Μένανδρο',type:'Μαρτυρία',mark:'!',description:'Ο Μένανδρος λέει ότι σήμερα το πρωί ο Καλλίας τον πλησίασε και του είπε: «Μην πεις σε κανέναν όσα άκουσες. Εσύ ξέρεις τι σημαίνουν οι πινακίδες.» Φοβήθηκε και έμεινε στο σπίτι. Δεν είδε τον Καλλία να γράφει κάποια πινακίδα.'},
 seller:{title:'Η εκδοχή του Σώστρατου',type:'Μαρτυρία',mark:'Σ',description:'Ο Σώστρατος δηλώνει ότι έδωσε στον Καλλία χρήματα για τον Φίλωνα. Ο Καλλίας τού είπε ότι τα παρέδωσε. Ο ίδιος ο Σώστρατος δεν ήταν εκεί όταν έγινε, υποτίθεται, η πληρωμή.'},
 sellerNote:{title:'Η σημείωση της αποθήκης',type:'Γραπτό στοιχείο',mark:'≡',description:'Η ιδιωτική σημείωση του Σώστρατου αναφέρει: «Χρήματα για τα έξι αγγεία του Φίλωνα — δόθηκαν στον Καλλία για να τα παραδώσει». Δεν υπάρχει σημείωση που να δείχνει ότι ο Φίλων τα παρέλαβε.'},
 thirdName:{title:'Το τρίτο όνομα',type:'Παρατήρηση',mark:'Σ',description:'Στον δρόμο του Κεραμεικού, δίπλα στον χαμηλό τοίχο ενός τάφου, υπάρχει μια πινακίδα με το όνομα ΣΩΣΤΡΑΤΟΣ. Ο Αλέξιος την παρατηρεί χωρίς να πειράξει τον τάφο.'},
 thirdMark:{title:'Ένα ακόμη παρόμοιο σημάδι',type:'Παρατήρηση',mark:'Ⅲ',description:'Η τρίτη πινακίδα έχει μια μακριά γραμμή στην πίσω όψη. Η ομοιότητα με τις προηγούμενες υποστηρίζει μια πιθανή σύνδεση, όχι ταυτότητα δημιουργού.'},
 arist:{title:'Ο άνθρωπος που άφησε την πινακίδα',type:'Μαρτυρία',mark:'Α',description:'Ο Αριστόδημος λέει ότι, καθώς επισκεπτόταν τον οικογενειακό του τάφο, είδε τον Καλλία να αφήνει την πινακίδα δίπλα στον τοίχο. Τον γνώριζε ήδη από την Αγορά και τον είδε από κοντά, στο φως του λύχνου.'},
 aristLimit:{title:'Τα όρια της μαρτυρίας',type:'Μαρτυρία',mark:'?',description:'Ο Αριστόδημος δεν είδε ποιος χάραξε την τρίτη πινακίδα και δεν ήταν παρών όταν βρέθηκαν οι προηγούμενες. Μπορεί να μιλήσει μόνο για αυτό που παρατήρησε στον Κεραμεικό.'},
 lastName:{title:'Το τελευταίο όνομα',type:'Παρατήρηση',mark:'Α',description:'Το επόμενο σούρουπο, στην είσοδο του εργαστηρίου, ο Αλέξιος βρίσκει μια τέταρτη πινακίδα. Διαβάζει το δικό του όνομα: ΑΛΕΞΙΟΣ. Δεν είδε ποιος την άφησε.'},
 denial:{title:'Η άρνηση του Καλλία',type:'Μαρτυρία',mark:'Κ',description:'Ο Καλλίας ισχυρίζεται ότι έδωσε τα χρήματα στον Φίλωνα και ότι δεν έχει σχέση με τις πινακίδες. Δεν δείχνει κάποιο στοιχείο που να επιβεβαιώνει την πληρωμή.'},
 meeting:{title:'Η πρόσκληση σε συνάντηση',type:'Μαρτυρία',mark:'Φ',description:'Ο Φίλων δέχεται να συναντήσει τον Σώστρατο και τους μάρτυρες στο εργαστήριο. Θέλει να ακούσει όσα γνωρίζουν πριν γίνει η δίκη. Ο Αλέξιος μπορεί να του παρουσιάσει τα στοιχεία.'}
});
function spot(id,label,x,y,keys=[]){return {id,label,x,y,done:()=>keys.length>0&&keys.every(has)}}
function scene(name,time,asset,description,narration,spots){return {name,time,asset,description,narration,spots}}
Object.assign(scenes,{
 lane2:scene('Ο δρόμος πίσω από την Αγορά','1η ημέρα έρευνας · Σούρουπο','lane','Ήσυχος δρόμος της Αθήνας με χαμηλά σπίτια και λίγους λύχνους.','Ο Δάμων είχε δίκιο. Ένα κομμάτι μετάλλου βρίσκεται κοντά στο σκαλοπάτι. Αυτή τη φορά έχει ένα μόνο όνομα.',[spot('tablet2','Δεύτερη πινακίδα',84,82,['secondName','secondMark']),spot('laneLook2','Ο δρόμος',33,44)]),
 market2:scene('Η Αγορά','1η ημέρα έρευνας · Σούρουπο','marketdusk','Αρχαία Αγορά με εμπόρους και τεχνίτες.','Οι τελευταίοι έμποροι ετοιμάζονται να φύγουν. Ο Νικίας κι ο Λυσίας σε περιμένουν.',[spot('damon2','Δάμων',18,46,['secondTime']),spot('nikias2','Νικίας',84,45,['address']),spot('lysias2','Λυσίας',54,49,['money'])]),
 house3:scene('Το σπίτι του Μενάνδρου','2η ημέρα έρευνας · Πρωί','house','Μικρή αυλή ενός αθηναϊκού σπιτιού, με έναν άνδρα που κάθεται.','Ο Μένανδρος δεν πήγε στην Αγορά. Σε δέχεται, αλλά χαμηλώνει τη φωνή μόλις αναφέρεις το όνομα του Καλλία.',[spot('menandros3','Μένανδρος',68,49,['menandros','threat']),spot('houseLook3','Η αυλή',31,56)]),
 store3:scene('Η αποθήκη του Σώστρατου','2η ημέρα έρευνας · Απόγευμα','store','Μικρή εμπορική αποθήκη με αγγεία, κιβώτια και έναν έμπορο.','Ο Σώστρατος δείχνει τα αγγεία. «Δεν καταλαβαίνω γιατί ο Φίλων λέει πως δεν πληρώθηκε.»',[spot('seller3','Σώστρατος',27,46,['seller']),spot('sellerNote3','Η σημείωση',83,64,['sellerNote'])]),
 kerameikos4:scene('Ο δρόμος του Κεραμεικού','2η ημέρα έρευνας · Σούρουπο','kerameikos','Αρχαίο νεκροταφείο με επιτύμβιες στήλες και χαμηλούς τοίχους.','Οι μακριές σκιές πέφτουν πάνω στις στήλες. Ο Αριστόδημος περιμένει στον δρόμο. Δίπλα σε έναν τοίχο, κοντά στον λύχνο, διακρίνεις κάτι γκρι.',[spot('third4','Τρίτη πινακίδα',37,82,['thirdName','thirdMark']),spot('arist4','Αριστόδημος',82,51,['arist','aristLimit']),spot('stela4','Επιτύμβια στήλη',26,44)]),
 lane4:scene('Ο δρόμος προς το εργαστήριο','2η ημέρα έρευνας · Σούρουπο','lane','Ήρεμος, σκοτεινός δρόμος με σπίτια και μικρούς λύχνους.','Η πόλη δείχνει διαφορετική στο σκοτάδι. Ο λύχνος τρεμοπαίζει στην είσοδο.',[spot('laneLook4','Ο λύχνος',90,27)]),
 lane5:scene('Η είσοδος του εργαστηρίου','3η ημέρα έρευνας · Σούρουπο','workshop','Η είσοδος ενός εργαστηρίου με αγγεία και μικρό κομμάτι μετάλλου στο κατώφλι.','Το νέο όνομα είναι το δικό σου. Ο φόβος δεν πρέπει να αποφασίσει για σένα.',[spot('last5','Τέταρτη πινακίδα',86,84,['lastName'])]),
 store5:scene('Η αποθήκη του Σώστρατου','3η ημέρα έρευνας · Σούρουπο','kallias','Αποθήκη με πήλινα αγγεία και ξύλινο πάγκο.','Ο Καλλίας σε περιμένει μόνος στην αποθήκη. Ζήτησε την εκδοχή του, χωρίς να τον κατηγορήσεις πριν παρουσιάσεις τα στοιχεία.',[spot('kallias5','Καλλίας',74,50,['denial'])]),
 final5:scene('Η συνάντηση στο εργαστήριο','3η ημέρα έρευνας · Βράδυ','final','Τρεις άνθρωποι στο εργαστήριο συγκεντρωμένοι γύρω από έναν πάγκο.','Ο Φίλων, ο Σώστρατος και οι άλλοι έχουν δεχτεί να ακούσουν τι ανακάλυψες. Μπορείς να μιλήσεις ή να αφήσεις τη διαφωνία άλυτη.',[spot('meeting5','Φίλων',77,52,['meeting']),spot('table5','Τα στοιχεία',50,72)])
});
Object.assign(conversations,{
 damon2:{name:'Δάμων',intro:'Ο Δάμων στέκεται δίπλα στους πάγκους. «Μη με ρωτήσεις ποιος το έκανε. Δεν ξέρω.»',qs:[
  {id:'damon2-time',q:'Πότε βρήκες τη δεύτερη πινακίδα;',a:'Σήμερα το σούρουπο, την ώρα που έκλειναν τους πάγκους. Δεν είδα ποιος την άφησε.',clue:'secondTime'},
  {id:'damon2-rumor',q:'Μήπως κάποιος είδε κάτι;',a:'Πολλοί μιλούν, αλλά κανένας δεν μου είπε ότι είδε κάποιον να τη χαράζει.'}]},
 nikias2:{name:'Νικίας',intro:'Ο Νικίας κοιτάζει γύρω του. «Ο Μένανδρος δεν θέλει να βγει σήμερα.»',qs:[
  {id:'nikias2-address',q:'Πού μπορώ να βρω τον Μένανδρο;',a:'Γύρισε στο σπίτι του, στο στενό κοντά στην αποθήκη. Έχει φοβηθεί με όσα συμβαίνουν. Αύριο μπορείς να τον επισκεφθείς.',clue:'address'},
  {id:'nikias2-lysias',q:'Ποιος είναι ο Λυσίας;',a:'Βοηθά τους εμπόρους στην Αγορά. Ίσως έχει δει κάτι μετά την παράδοση των αγγείων.'}]},
 lysias2:{name:'Λυσίας',intro:'Μόλις του δείχνεις το όνομά του, ο Λυσίας τρομάζει. «Εγώ μόνο όσα είδα μπορώ να σου πω.»',qs:[
  {id:'lysias2-money',q:'Τι είδες χθες μετά τη διαφωνία;',a:'Είδα τον Σώστρατο να δίνει ένα πουγκί (μικρό σακούλι) στον Καλλία. Άκουσα: «Δώσε τα χρήματα στον Φίλωνα». Δεν είδα αν ο Φίλων τα παρέλαβε.',clue:'money'},
  {id:'lysias2-kallias',q:'Ποιος είναι ο Καλλίας;',a:'Είναι άνθρωπος που βοηθά τον Σώστρατο στις συναλλαγές του.'}]},
 menandros3:{name:'Μένανδρος',intro:'Ο Μένανδρος δείχνει ανήσυχος. «Δεν ήθελα να μιλήσω σε κανέναν. Όμως θα σου πω όσα γνωρίζω.»',qs:[
  {id:'menandros3-heard',q:'Τι άκουσες κοντά στην αποθήκη;',a:'Μετά την παράδοση των αγγείων άκουσα τον Καλλία να λέει στον Σώστρατο ότι ο Φίλων είχε πληρωθεί. Δεν είδα ο ίδιος να γίνεται πληρωμή.',clue:'menandros'},
  {id:'menandros3-threat',q:'Γιατί έμεινες στο σπίτι;',a:'Σήμερα το πρωί ο Καλλίας μού είπε: «Μην πεις σε κανέναν όσα άκουσες. Εσύ ξέρεις τι σημαίνουν οι πινακίδες.» Φοβήθηκα. Δεν τον είδα ποτέ να χαράζει πινακίδα.',clue:'threat'},
  {id:'menandros3-trust',q:'Θα μιλήσεις αν σε στηρίξουν οι άλλοι;',a:'Θα προσπαθήσω. Δεν θέλω να κατηγορήσω κάποιον για κάτι που δεν είδα.'}]},
 seller3:{name:'Σώστρατος',intro:'Ο έμπορος είναι ανήσυχος. «Παρέδωσα τα χρήματα στον Καλλία. Γιατί ο Φίλων επιμένει;»',qs:[
  {id:'seller3-payment',q:'Ποιος έπρεπε να πληρώσει τον Φίλωνα;',a:'Έδωσα τα χρήματα στον Καλλία για να τα παραδώσει. Μου είπε πως ο Φίλων τα πήρε. Δεν ήμουν παρών. Έχω κρατήσει μια ιδιωτική σημείωση στον πάγκο.',clue:'seller'},
  {id:'seller3-rumor',q:'Ξέρεις κάτι για τις πινακίδες;',a:'Άκουσα τις φήμες. Δεν ξέρω ποιος τις γράφει. Θέλω να ξεκαθαρίσει η διαφωνία.'}]},
 arist4:{name:'Αριστόδημος',intro:'Ο Αριστόδημος επισκέφθηκε τον τάφο της οικογένειάς του. Σε καλεί να παραμείνεις στον δρόμο, χωρίς να αγγίξεις τον τάφο.',qs:[
  {id:'arist4-saw',q:'Τι είδες δίπλα στον τοίχο;',a:'Είδα τον Καλλία να αφήνει αυτή την πινακίδα. Τον γνώριζα από την Αγορά και ήμουν κοντά του, στο φως του λύχνου.',clue:'arist'},
  {id:'arist4-limits',q:'Τον είδες να τη χαράζει; Ξέρεις για τις άλλες;',a:'Όχι. Τον είδα μόνο να αφήνει τη συγκεκριμένη πινακίδα. Δεν ήμουν εκεί όταν βρέθηκαν οι άλλες.',clue:'aristLimit'}]},
 philon4:{name:'Φίλων',intro:'Ο Φίλων σού ζητά να μην περπατάς μόνος στα στενά μετά το σούρουπο.',qs:[
  {id:'philon4-place',q:'Μπορεί να είναι απλώς κάποιος που θέλει να μας φοβίσει;',a:'Ναι, αλλά χρειαζόμαστε αποδείξεις. Πες μου τι είδες εσύ κι όσα σου είπαν οι μάρτυρες.'}]},
 kallias5:{name:'Καλλίας',intro:'Ο Καλλίας σηκώνει το βλέμμα, καθώς του αναφέρεις τα αγγεία και τις πινακίδες.',qs:[
  {id:'kallias5-pay',q:'Τι έγινε με τα χρήματα του Φίλωνα;',a:'Τα παρέδωσα. Δεν έχω κάποια σημείωση που να το αποδεικνύει, αλλά έτσι έγινε. Και δεν έχω σχέση με τις πινακίδες.',clue:'denial'},
  {id:'kallias5-tablets',q:'Γνωρίζεις κάτι για τις πινακίδες;',a:'Δεν έχω σχέση με αυτές. Οι άνθρωποι λένε πολλά στην Αγορά.'}]},
 meeting5:{name:'Φίλων',intro:'Ο Φίλων έχει ζητήσει από τον Σώστρατο και τους ανθρώπους που γνωρίζουν την υπόθεση να συναντηθούν στο εργαστήριο.',qs:[
  {id:'meeting5-ready',q:'Μπορώ να σας παρουσιάσω όσα συγκέντρωσα;',a:'Βεβαίως. Πρώτα όμως διάλεξε όσα στηρίζουν πραγματικά την εξήγησή σου. Δεν είμαστε δικαστές. Θα αποφασίσουμε τι πρέπει να πούμε στη δίκη.',clue:'meeting'}]}
});
const advBlank=()=>({step:0,timeline:['second','delivery','first','money'],selected:[],slots:{},checked:false,faces:{}});
function advancedGoal(){
 if(state.complete)return ['Το τέλος της ιστορίας','Μπορείς να δεις ξανά την κατάληξη ή το ημερολόγιο.',['Πάτησε «Δες την κατάληξη».']];
 if(state.ready)return ['Κεφάλαιο ολοκληρωμένο','Προχώρησε στο επόμενο κεφάλαιο όταν είσαι έτοιμος.',['Πάτησε «Απολογισμός κεφαλαίου».']];
 switch(state.chapter){
 case 2:
  if(!has('secondName')||!has('secondMark'))return ['Εξέτασε τη δεύτερη πινακίδα','Δες το όνομα και σύγκρινε τις δύο όψεις.',['Πήγαινε στον δρόμο πίσω από την Αγορά.','Πάτησε και τις δύο όψεις της πινακίδας.']];
  if(!has('secondTime')||!has('address')||!has('money'))return ['Ρώτησε τους ανθρώπους της Αγοράς','Βρες πότε εμφανίστηκε η πινακίδα, ποιος είδε τα χρήματα και πού βρίσκεται ο Μένανδρος.',['Μίλησε στον Δάμωνα, στον Νικία και στον Λυσία.','Ο Λυσίας αναφέρει κάτι που έγινε χθες, μετά τη διαφωνία.']];
  return ['Βάλε τα γεγονότα στη σειρά','Σύνδεσε τα ευρήματα και βρες με ποια σειρά έγιναν τα γεγονότα.',['Οι δύο γραμμές μοιάζουν αλλά αυτό δεν αποδεικνύει ποιος τις χάραξε.','Ψάξε στις μαρτυρίες λέξεις που δείχνουν πότε συνέβησαν τα γεγονότα.']];
 case 3:
  if(!has('menandros')||!has('threat'))return ['Άκουσε τον Μένανδρο','Μάθε γιατί φοβάται και τι ακριβώς άκουσε.',['Πήγαινε στο σπίτι του.','Ρώτησέ τον για την αποθήκη και γιατί έμεινε σπίτι.']];
  if(!has('seller')||!has('sellerNote'))return ['Εξέτασε τη δεύτερη πλευρά','Σύγκρινε όσα λέει ο Σώστρατος με όσα γράφει η σημείωσή του.',['Στην αποθήκη, μίλησε στον Σώστρατο και κοίταξε τη σημείωση στον πάγκο.','Ποιος παρέλαβε τα χρήματα για τον Φίλωνα;']];
  return ['Βρες τι συμφωνεί','Σύγκρινε τις δύο εκδοχές και δες τι δεν αποδεικνύεται ακόμη.',['Μια μαρτυρία και μια γραπτή σημείωση μπορούν να συμφωνούν.','Πρόσεξε: άλλο «παρέλαβε τα χρήματα» κι άλλο «τα παρέδωσε στον Φίλωνα».']];
 case 4:
  if(!has('thirdName')||!has('thirdMark'))return ['Εξέτασε το τρίτο εύρημα','Παρατήρησε την τρίτη πινακίδα δίπλα στον τοίχο, χωρίς να πειράξεις τον τάφο.',['Εξερεύνησε τον δρόμο του Κεραμεικού.','Δες και τις δύο όψεις.']];
  if(!has('arist')||!has('aristLimit'))return ['Μίλησε στον Αριστόδημο','Ξεκαθάρισε τι είδε και τι δεν είδε.',['Ρώτησέ τον ποιος άφησε την πινακίδα.','Μην παραλείψεις να τον ρωτήσεις για το τι δεν μπορεί να βεβαιώσει.']];
  return ['Ξεχώρισε τα όρια της μαρτυρίας','Αντιστοίχισε κάθε πληροφορία με το κατάλληλο στοιχείο.',['Άλλο ποιος άφησε το αντικείμενο και άλλο ποιος το χάραξε.','Χρησιμοποίησε το ημερολόγιο για να θυμηθείς όσα είπαν οι μάρτυρες.']];
 case 5:
  if(!has('lastName'))return ['Το όνομά σου','Εξέτασε την τελευταία πινακίδα στην είσοδο του εργαστηρίου.',['Πάτησε το κομμάτι μετάλλου στο κατώφλι.']];
  if(!has('denial')||!has('meeting'))return ['Άκουσε και την άλλη πλευρά','Ρώτησε τον Καλλία και μίλησε στον Φίλωνα πριν από τη συνάντηση.',['Πήγαινε στην αποθήκη και στη συνάντηση.','Μην παρουσιάσεις μια άρνηση ή μια υπόθεση ως αποδεδειγμένη αλήθεια.']];
  return ['Η τελική απόφαση','Στήριξε τα συμπεράσματά σου με στοιχεία ή αποφάσισε πώς θα αντιδράσεις.',['Σύγκρινε τις μαρτυρίες και τις σημειώσεις που αφορούν τα χρήματα.','Για κάθε ισχυρισμό εξέτασε τι επιβεβαιώνουν οι διαθέσιμες μαρτυρίες.']];
 }
}
function nextChapter(){
 if(!state.ready||state.chapter>=5||state.complete)return;
 state.chapter++;state.ready=false;state.phase=0;state.correct=[];state.selected=[];state.advanced=advBlank();state.location=config[state.chapter].start;
 say('ΑΛΕΞΙΟΣ',scenes[state.location].narration);lastGoal='';hintIndex=0;
 save();closeModal();render();window.scrollTo(0,0);
}
function advanceReady(narration){state.ready=true;say('ΑΛΕΞΙΟΣ',narration);save();render();chapterEnd();}
const simpleSpots={
 laneLook2:['Ο δρόμος','Δεν υπάρχει κανείς ακριβώς δίπλα στο εύρημα. Το ότι η πινακίδα βρίσκεται εδώ δεν αποδεικνύει ποιος την άφησε.'],
 houseLook3:['Η αυλή','Μια μικρή ανοιχτή αυλή ενώνει τα δωμάτια. Στα αρχαία σπίτια τέτοιοι χώροι εξυπηρετούσαν καθημερινές εργασίες.'],
 stela4:['Επιτύμβια στήλη','Μια επιτύμβια στήλη (λίθινη πλάκα που σημάδευε έναν τάφο) θυμίζει μια οικογένεια. Την παρατηρείς από τον δρόμο. Δεν είναι απόδειξη ότι κάποιος έκανε κάτι κακό.'],
 laneLook4:['Ο λύχνος','Ένας μικρός λύχνος φωτίζει το κατώφλι. Η σκιά του κινείται καθώς αλλάζει το φως. Δεν χρειάζεται να δώσεις υπερφυσική εξήγηση.'],
 table5:['Ο πίνακας έρευνας','Τα στοιχεία είναι στο ημερολόγιο. Όταν μιλήσεις στον Καλλία και στον Φίλωνα και εξετάσεις την τελευταία πινακίδα, μπορείς να τα παρουσιάσεις.']
};
function advancedSpot(id){
 if(simpleSpots[id]){const [t,p]=simpleSpots[id];modal(t,'<p>'+esc(p)+'</p>'+choices([['close','Επιστροφή']]));return;}
 if(id==='tablet2'){newTablet('second','front');return;}
 if(id==='third4'){newTablet('third','front');return;}
 if(id==='last5'){modal('Το τελευταίο όνομα',`<div class="artifact-grid"><div class="artifact-view last-tablet" role="img" aria-label="Εικαστική αναπαράσταση τέταρτης πινακίδας"></div><div><p>Διαβάζεις ένα όνομα:</p><div class="transcript"><strong>ΑΛΕΞΙΟΣ</strong></div><p>Δεν ξέρεις ποιος την άφησε. Το αντικείμενο σε φοβίζει, αλλά ο φόβος δεν είναι απόδειξη.</p><p class="subtle">Τα ονόματα αποδίδονται σε κείμενο· οι εικόνες είναι ενδεικτικές.</p></div></div>${choices([[has('lastName')?'close':'adv-take:lastName',has('lastName')?'Επιστροφή':'Καταγραφή στο ημερολόγιο','primary']])}`);return;}
 if(id==='sellerNote3'){modal('Η σημείωση της αποθήκης',`<p>Ο Σώστρατος σου δείχνει την ιδιωτική καταγραφή του.</p><div class="transcript"><div class="eyebrow">ΣΕ ΑΠΛΗ ΝΕΟΕΛΛΗΝΙΚΗ ΑΠΟΔΟΣΗ</div><p>Χρήματα για τα έξι αγγεία του Φίλωνα — δόθηκαν στον Καλλία για να τα παραδώσει.</p></div><p>Η γραπτή σημείωση δεν αναφέρει αν ο Φίλων παρέλαβε τελικά τα χρήματα.</p>${choices([[has('sellerNote')?'close':'adv-take:sellerNote',has('sellerNote')?'Επιστροφή':'Καταγραφή στο ημερολόγιο','primary']])}`);return;}
 if(conversations[id])dialogue(id);
}
function newTablet(which,face='front'){
 if(!state.advanced.faces)state.advanced.faces={};
 if(!state.advanced.faces[which])state.advanced.faces[which]=[];
 if(!state.advanced.faces[which].includes(face))state.advanced.faces[which].push(face);
 save();
 const isSecond=which==='second',name=isSecond?'ΛΥΣΙΑΣ':'ΣΩΣΤΡΑΤΟΣ',nameKey=isSecond?'secondName':'thirdName',markKey=isSecond?'secondMark':'thirdMark',back=face==='reverse',both=state.advanced.faces[which].length===2,collected=has(nameKey)&&has(markKey);
 modal(isSecond?'Η δεύτερη πινακίδα':'Η τρίτη πινακίδα',`
 <div class="artifact-grid"><div><div class="artifact-view ${isSecond?'second':'third-tablet'} ${back?'reverse':''}" role="img" aria-label="${back?'Πίσω όψη με μακριά γραμμή':'Μπροστινή όψη με χαραγμένα σημάδια'}"><span class="tag">${back?'Πίσω όψη':'Μπροστινή όψη'}</span></div><p class="subtle">Ενδεικτική αναπαράσταση. Το όνομα δίνεται στο κείμενο.</p></div><div><div class="tabs"><button class="${!back?'active':''}" aria-pressed="${!back}" data-action="adv-face:${which}:front">Μπροστά</button><button class="${back?'active':''}" aria-pressed="${back}" data-action="adv-face:${which}:reverse">Πίσω</button></div><div class="transcript">${back?'<strong>Μακριά γραμμή στο μέταλλο.</strong><p>Μοιάζει με το σημάδι που είχες ήδη παρατηρήσει. Δεν ξέρεις αν δημιουργήθηκε από το ίδιο εργαλείο ή χέρι.</p>':'<strong>'+name+'</strong><p>Ένα καινούριο όνομα, που συνδέεται με τους ανθρώπους της υπόθεσης.</p>'}</div></div></div>
 <p class="statusline">${collected?'Το εύρημα έχει καταγραφεί.':both?'Εξέτασες και τις δύο όψεις.':'Δες και τις δύο όψεις για να ολοκληρώσεις την εξέταση.'}</p>
 ${collected?choices([['close','Επιστροφή']]):'<div class="choices"><button class="primary" data-action="adv-take-tablet:'+which+'" '+(both?'':'disabled')+'>Καταγραφή των στοιχείων</button></div>'}`);
}
const timeEvents={
 delivery:'Χθες: παραδόθηκαν έξι αγγεία και έγινε η διαφωνία για την πληρωμή.',
 money:'Χθες, μετά τη διαφωνία: ο Λυσίας είδε τον Σώστρατο να δίνει τα χρήματα στον Καλλία.',
 first:'Σήμερα στο ξημέρωμα: βρέθηκε η πρώτη πινακίδα στο εργαστήριο.',
 second:'Σήμερα στο σούρουπο: ο Δάμων βρήκε τη δεύτερη πινακίδα κοντά στην Αγορά.'
};
const verdict=f=>f?'<div role="status" class="verdict '+(f.ok?'good':'warn')+'">'+esc(f.msg)+'</div>':'';
const textCards=(keys,selected,action='adv-select')=>'<div class="clue-grid">'+keys.map(k=>`<button class="clue-card ${selected.includes(k)?'selected':''}" aria-pressed="${selected.includes(k)}" data-action="${action}:${k}"><b>${esc(clues[k].title)}</b><span>${esc(clues[k].description)}</span></button>`).join('')+'</div>';
function advancedBoard(f=null){
 if(state.complete||state.ready){end();return;}
 if(!config[state.chapter].needed.every(has)){modal('Πίνακας έρευνας','<p>Συγκέντρωσε πρώτα τα στοιχεία του κεφαλαίου.</p>'+choices([['close','Επιστροφή']]));return;}
 const adv=state.advanced;
 if(state.chapter===2){
  if(adv.step===0){
   modal('Σύγκριση ευρημάτων',`<h3>Τι δείχνουν οι δύο πίσω όψεις;</h3><div class="compare-grid"><figure><div class="artifact-view reverse" role="img" aria-label="Πίσω όψη πρώτης πινακίδας"></div><figcaption>Πρώτη πινακίδα: μακριά γραμμή.</figcaption></figure><figure><div class="artifact-view second reverse" role="img" aria-label="Πίσω όψη δεύτερης πινακίδας"></div><figcaption>Δεύτερη πινακίδα: παρόμοια λοξή γραμμή.</figcaption></figure></div>${verdict(f)}${f?.ok?choices([['adv-step','Συνέχεια','primary']]):choices([['adv-compare:0','Αποδεικνύουν ότι ο ίδιος άνθρωπος χάραξε τις πινακίδες.'],['adv-compare:1','Δείχνουν ομοιότητα, αλλά δεν αποδεικνύουν κοινό δημιουργό.'],['adv-compare:2','Αποδεικνύουν ότι η κατάρα έχει πραγματική δύναμη.']])}`);
  }else{
   modal('Χρονολόγιο της έρευνας',`<h3>Βάλε τα τέσσερα γεγονότα από το παλαιότερο στο νεότερο.</h3><p>Χρησιμοποίησε τα βέλη για να μετακινήσεις κάθε κάρτα.</p><div class="order-list">${adv.timeline.map((k,i)=>`<div class="order-row"><span class="position">${i+1}</span><div class="event">${esc(timeEvents[k])}</div><button data-action="adv-move:${i}:-1" aria-label="Μετακίνηση πάνω" ${i===0?'disabled':''}>↑</button><button data-action="adv-move:${i}:1" aria-label="Μετακίνηση κάτω" ${i===3?'disabled':''}>↓</button></div>`).join('')}</div>${verdict(f)}${f?.ok?choices([['adv-finish','Ολοκλήρωση κεφαλαίου','primary']]):choices([['adv-time-check','Έλεγχος σειράς','primary']])}`);
  }
 }else if(state.chapter===3){
  if(adv.step===0){
   modal('Διασταύρωση στοιχείων',`<h3>Ποια δύο στοιχεία — μία μαρτυρία και μία γραπτή καταγραφή — συμφωνούν ότι ο Καλλίας παρέλαβε χρήματα για τον Φίλωνα;</h3><p>Επίλεξε δύο κάρτες.</p>${textCards(['menandros','money','sellerNote','order'],adv.selected)}${verdict(f)}<div class="choices"><button class="primary" data-action="${f?.ok?'adv-step':'adv-link-check'}" ${adv.selected.length!==2&&!f?.ok?'disabled':''}>${f?.ok?'Συνέχεια':'Έλεγχος σύνδεσης'}</button></div>`);
  }else{
   modal('Το κενό στην ιστορία',`<h3>Τι δεν ξέρεις ακόμη με βεβαιότητα;</h3><div class="transcript"><p>Ο Λυσίας είδε την παράδοση των χρημάτων στον Καλλία.</p><p>Η σημείωση της αποθήκης συμφωνεί.</p><p>Ο Μένανδρος άκουσε τον Καλλία να λέει ότι ο Φίλων πληρώθηκε.</p></div>${verdict(f)}${f?.ok?choices([['adv-finish','Ολοκλήρωση κεφαλαίου','primary']]):choices([['adv-gap:0','Αν στη διαφωνία υπήρχαν έξι αγγεία.'],['adv-gap:1','Αν ο Καλλίας παρέδωσε τα χρήματα στον Φίλωνα και αν ευθύνεται για τις πινακίδες.'],['adv-gap:2','Αν ο Λυσίας βρισκόταν στην Αθήνα.']])}`);
  }
 }else if(state.chapter===4){
  modal('Τι αποδεικνύει κάθε στοιχείο;',`<h3>Σύνδεσε τις πληροφορίες με τα ευρήματα ή τις μαρτυρίες.</h3><p>Για κάθε ερώτηση επίλεξε μία κάρτα. Μπορείς να αλλάξεις τις επιλογές σου.</p>${slotBlock('placed','Ποιος άφησε την τρίτη πινακίδα στον Κεραμεικό;',['arist','thirdMark','aristLimit'])}${slotBlock('name','Τι όνομα υπήρχε πάνω στην τρίτη πινακίδα;',['thirdName','arist','thirdMark'])}${slotBlock('limit','Μπορεί ο Αριστόδημος να βεβαιώσει ποιος χάραξε την πινακίδα;',['rumor','aristLimit','thirdName'])}${verdict(f)}<div class="choices"><button class="primary" data-action="${f?.ok?'adv-finish':'adv-ker-check'}" ${!['placed','name','limit'].every(k=>adv.slots[k])&&!f?.ok?'disabled':''}>${f?.ok?'Ολοκλήρωση κεφαλαίου':'Έλεγχος συνδέσεων'}</button></div>`);
 }else if(state.chapter===5){
  if(adv.step===1){finalDecision();return;}
  modal('Ο φάκελος της υπόθεσης',`<h3>Στήριξε τα συμπεράσματά σου.</h3><p>Διάλεξε για κάθε ερώτηση το στοιχείο που ανταποκρίνεται καλύτερα σε αυτήν.</p>${slotBlock('received','Ποια μαρτυρία αναφέρει ότι ο Καλλίας παρέλαβε τα χρήματα;',['witness','money','rumor'])}${slotBlock('record','Ποια γραπτή καταγραφή ενισχύει αυτή τη μαρτυρία;',['order','sellerNote','lastName'])}${slotBlock('intimidation','Ποιος ανέφερε ότι ο Καλλίας τού ζήτησε να σωπάσει;',['threat','fear','secondTime'])}${slotBlock('placement','Ποια μαρτυρία τον συνδέει με την τρίτη πινακίδα;',['thirdMark','arist','denial'])}${verdict(f)}<div class="choices"><button class="primary" data-action="${f?.ok?'adv-final-open':'adv-case-check'}" ${!['received','record','intimidation','placement'].every(k=>adv.slots[k])&&!f?.ok?'disabled':''}>${f?.ok?'Συνέχεια στη συνάντηση':'Έλεγχος φακέλου'}</button><button data-action="adv-final-open">Πήγαινε στη συνάντηση χωρίς έλεγχο</button></div>`);
 }
}
function slotBlock(id,title,keys){
 return `<section class="decision-block"><h3>${esc(title)}</h3><div class="decision-buttons">${keys.map(k=>`<button data-action="adv-slot:${id}:${k}" class="${state.advanced.slots[id]===k?'selected':''}" aria-pressed="${state.advanced.slots[id]===k}"><b>${esc(clues[k].title)}</b><div class="small" style="margin-top:5px">${esc(clues[k].description)}</div></button>`).join('')}</div></section>`;
}
const caseCorrect=()=>['received','record','intimidation','placement'].every((k,i)=>state.advanced.slots[k]===['money','sellerNote','threat','arist'][i]);
function finalDecision(){
 const valid=caseCorrect()&&state.advanced.checked;
 modal('Η απόφαση του Αλεξίου',`<div class="chapter-end"><img src="${ASSETS.final}" alt="Οι άνθρωποι της υπόθεσης συγκεντρωμένοι στο εργαστήριο"></div><p class="prologue-lead">Ο Φίλων σε κοιτάζει. «Λοιπόν, Αλέξιε. Τι πιστεύεις ότι πρέπει να πούμε;»</p><p>${valid?'Ο φάκελός σου συνδέει τις μαρτυρίες και τις καταγραφές χωρίς να παρουσιάζει μια υπόθεση ως βεβαιότητα.':'Ο φάκελος δεν έχει ακόμη ελεγχθεί σωστά. Μπορείς να επιστρέψεις στα στοιχεία αντί να βιαστείς.'}</p><div class="final-decision"><button class="primary" data-action="adv-end:truth" ${valid?'':'disabled'}>Παρουσίασε τα στοιχεία και ζήτησε να ακουστούν όλοι.</button><button data-action="adv-end:silence">Σώπασε. Ο φόβος σε κάνει να μη θέλεις να μιλήσεις.</button><button data-action="adv-end:blame">Κατηγόρησε τον Σώστρατο επειδή διαφώνησε για την πληρωμή.</button><button class="quiet" data-action="adv-final-back">Επιστροφή στον φάκελο</button></div>`);
}
function confirmChoice(type){
 if(type==='truth'){if(!caseCorrect()||!state.advanced.checked)return;finishEnding('truth');return;}
 const words=type==='silence'?['Να παραμείνεις σιωπηλός;','Αν δεν μιλήσεις, τα στοιχεία που συγκέντρωσες δεν θα βοηθήσουν τους ανθρώπους που φοβούνται.']:['Να κατηγορήσεις τον Σώστρατο;','Η διαφωνία για την πληρωμή δεν αποδεικνύει ότι ο Σώστρατος έγραψε τις πινακίδες. Μπορεί να αδικήσεις κάποιον.'];
 modal(words[0],'<p>'+esc(words[1])+'</p>'+choices([['adv-confirm:'+type,'Συνέχισε με αυτή την επιλογή'],['adv-final-open','Γύρισε στη συνάντηση','primary']]));
}
function finishEnding(type){
 if(!['truth','silence','blame'].includes(type))return;
 if(type==='truth'&&!(caseCorrect()&&state.advanced.checked))return;
 state.complete=true;state.ready=true;state.ending=type;say('ΑΛΕΞΙΟΣ',type==='truth'?'Η αλήθεια χρειάζεται στοιχεία και θάρρος.':type==='silence'?'Δεν μίλησα. Οι ψίθυροι συνεχίζονται.':'Μίλησα πριν ελέγξω όσα ήξερα.');save();render();showEnding();
}
const endings={
 truth:{title:'Η αλήθεια',image:'final',story:`<p>Παρουσιάζεις τη μαρτυρία του Λυσία και τη σημείωση της αποθήκης: ο Καλλίας παρέλαβε χρήματα για τον Φίλωνα. Ο Μένανδρος περιγράφει την απειλή, και ο Αριστόδημος όσα είδε στον Κεραμεικό.</p><p>Τα στοιχεία δεν αποδεικνύουν ακόμη κάθε λεπτομέρεια. Όμως ο Καλλίας, ακούγοντας όσα λένε οι άλλοι, παραδέχεται ότι κράτησε τα χρήματα και άφησε τις πινακίδες για να τους κάνει να φοβηθούν και να μη μιλήσουν.</p><p>Ο Φίλων και ο Σώστρατος συμφωνούν να παρουσιάσουν όσα γνωρίζουν στη δίκη. Οι μάρτυρες έχουν πια λόγο να συνεργαστούν, όχι επειδή νίκησαν κάποια κατάρα, αλλά επειδή μίλησαν με στοιχεία.</p>`,lesson:'Δεν αρκεί να υποψιαζόμαστε κάποιον. Χρειάζεται να συγκρίνουμε μαρτυρίες, γραπτά στοιχεία και όσα παρατηρήσαμε, και να αναγνωρίζουμε τι δεν γνωρίζουμε.'},
 silence:{title:'Η σιωπή',image:'lane',story:`<p>Κοιτάζεις την πινακίδα με το όνομά σου και αποφασίζεις να μην πεις τι έμαθες. Οι άλλοι περιμένουν, όμως δεν παρουσιάζεις τον φάκελο.</p><p>Η συνάντηση τελειώνει χωρίς να ξεκαθαρίσει η διαφωνία. Ο Μένανδρος εξακολουθεί να φοβάται, και η πόλη συνεχίζει να μιλά για κατάρες. Δεν φαίνεται ότι συνέβη κάτι υπερφυσικό· οι άνθρωποι όμως παραμένουν διχασμένοι.</p>`,lesson:'Ο φόβος είναι κατανοητός. Όταν υπάρχουν αξιόπιστα στοιχεία, η συνεργασία με ανθρώπους που εμπιστευόμαστε μπορεί να βοηθήσει να ακουστεί η αλήθεια.'},
 blame:{title:'Η άδικη κατηγορία',image:'store',story:`<p>Κατηγορείς τον Σώστρατο επειδή διαφώνησε με τον Φίλωνα. Ο έμπορος διαμαρτύρεται: «Γιατί λες ότι έγραψα τις πινακίδες; Τι στοιχείο έχεις;»</p><p>Δεν παρουσιάζεις τη μαρτυρία για την τρίτη πινακίδα και τη γραπτή καταγραφή των χρημάτων. Οι άνθρωποι διαφωνούν και η συνάντηση τελειώνει χωρίς να διαπιστωθεί τι πραγματικά έγινε. Ένας άνθρωπος κατηγορήθηκε χωρίς επαρκή στοιχεία.</p>`,lesson:'Η υποψία δεν είναι απόδειξη. Μια εύκολη κατηγορία μπορεί να ενισχύσει τον φόβο και να αδικήσει κάποιον.'}
};
function showEnding(){
 const e=endings[state.ending];if(!e)return;
 modal('Η κατάληξη της ιστορίας',`<div class="chapter-end"><div class="eyebrow">ΚΕΦΑΛΑΙΟ V · Η ΚΑΤΑΛΗΞΗ ΣΟΥ</div><h2>${esc(e.title)}</h2><img src="${ASSETS[e.image]}" alt="Εικαστική σκηνή της κατάληξης"><div style="text-align:left">${e.story}</div><section class="ending-summary"><h3>Τι μας δείχνει η ιστορία;</h3><p>${esc(e.lesson)}</p><p>Οι κατάδεσμοι είναι πραγματικά αρχαιολογικά ευρήματα. Η συγκεκριμένη υπόθεση είναι επινοημένη. Η ύπαρξη των πινακίδων δεν αποδεικνύει υπερφυσική δύναμη.</p></section>${choices([['journal','Δες τα στοιχεία της έρευνάς σου'],['adv-revisit','Γύρισε στην τελική απόφαση'],['home','Επιστροφή στην αρχική οθόνη','primary']])}</div>`);
}
const chapterSummaries={
 1:{title:'Το πρώτο ίχνος',image:'agora',text:'Η πινακίδα ίσως συνδέεται με τη διαφωνία για τα αγγεία. Όμως κανένα στοιχείο δεν αποδεικνύει ακόμη ποιος τη χάραξε.',next:'Ο Δάμων σε πλησιάζει. «Κάποιος βρήκε άλλη μια πινακίδα. Αυτή τη φορά έχει ένα καινούριο όνομα.»'},
 2:{title:'Η σειρά των γεγονότων',image:'lane',text:'Η διαφωνία και η παράδοση των χρημάτων προηγήθηκαν. Οι δύο πινακίδες εμφανίστηκαν την επόμενη ημέρα. Ο Λυσίας είδε τον Καλλία να παραλαμβάνει χρήματα.',next:'Ο Νικίας σε οδηγεί στο στενό όπου μένει ο Μένανδρος. «Αύριο θα τον βρεις εκεί. Προσπάθησε να τον ακούσεις.»'},
 3:{title:'Μια μαρτυρία αλλάζει την έρευνα',image:'house',text:'Η σημείωση και η μαρτυρία του Λυσία δείχνουν ότι ο Καλλίας παρέλαβε τα χρήματα. Ο Μένανδρος αναφέρει ότι ο Καλλίας προσπάθησε να τον κάνει να σωπάσει. Ακόμη δεν γνωρίζεις με βεβαιότητα ποιος αφήνει τις πινακίδες.',next:'Καθώς φεύγεις, μαθαίνεις ότι ο Αριστόδημος είδε κάτι παράξενο στον δρόμο του Κεραμεικού. Θέλει να σου μιλήσει.'},
 4:{title:'Ένα στοιχείο με όρια',image:'kerameikos',text:'Ο Αριστόδημος λέει ότι αναγνώρισε τον Καλλία να αφήνει την τρίτη πινακίδα. Δεν τον είδε να τη χαράζει. Τώρα έχεις περισσότερα στοιχεία, αλλά πρέπει να τα παρουσιάσεις με ακρίβεια.',next:'Το επόμενο σούρουπο βρίσκεις άλλη μία πινακίδα στην είσοδο του εργαστηρίου. Σκύβεις να διαβάσεις το όνομα.'}
};
function chapterEnd(){
 const n=state.chapter,s=chapterSummaries[n];if(!s||!state.ready)return;
 modal('Ολοκλήρωση κεφαλαίου',`<div class="chapter-end"><div class="eyebrow">ΚΕΦΑΛΑΙΟ ${romans[n-1]} · ΟΛΟΚΛΗΡΩΘΗΚΕ</div><h2>${esc(s.title)}</h2><img src="${ASSETS[s.image]}" alt="Εικαστική σκηνή του κεφαλαίου"><p>${esc(s.text)}</p><div class="reply" style="text-align:left"><strong>ΣΤΗ ΣΥΝΕΧΕΙΑ</strong>${esc(s.next)}</div><h3>Επόμενο κεφάλαιο: ${esc(chapters[n])}</h3>${choices([['adv-next','Συνέχεια στο κεφάλαιο '+romans[n],'primary'],['journal','Δες το ημερολόγιό σου'],['home','Αρχική οθόνη']])}</div>`);
}
function fullChapterList(){
 modal('Τα κεφάλαια',`<div class="chapter-list">${chapters.map((c,i)=>`<div class="${i===state.chapter-1?'current':i>=state.chapter?'locked':''}"><span>${romans[i]}. ${esc(c)}</span><span>${i<state.chapter-1||state.complete||i===state.chapter-1&&state.ready?'Ολοκληρώθηκε':i===state.chapter-1?'Σε εξέλιξη':'Δεν έχει ανοίξει'}</span></div>`).join('')}</div>${choices([['close','Επιστροφή']])}`);
}
function fullJournal(){
 const groups=Object.entries(config).filter(([n,c])=>c.needed.some(has)).map(([n,c])=>`<section class="evidence-group"><h3>${romans[Number(n)-1]}. ${esc(chapters[Number(n)-1])}</h3><div class="journal-list">${c.needed.filter(has).map(k=>{const cl=clues[k];return `<article><h3>${esc(cl.title)}</h3><p>${esc(cl.description)}</p></article>`;}).join('')}</div></section>`).join('');
 modal('Ημερολόγιο έρευνας',`<h3>Όσα συγκέντρωσες</h3>${groups||'<p>Δεν έχεις συγκεντρώσει ακόμη στοιχεία.</p>'}<div class="rule"></div><div class="glossary"><h3>Μικρό λεξικό</h3><dl><dt>Κατάδεσμος</dt><dd>Πινακίδα με χαραγμένη κατάρα.</dd><dt>Μόλυβδος</dt><dd>Μαλακό, βαρύ, γκρι μέταλλο.</dd><dt>Λύχνος</dt><dd>Μικρό φωτιστικό που έκαιγε λάδι.</dd><dt>Αγορά</dt><dd>Δημόσιος χώρος συναντήσεων και εμπορίου.</dd><dt>Μέτοικος</dt><dd>Ελεύθερος κάτοικος της Αθήνας χωρίς αθηναϊκά πολιτικά δικαιώματα.</dd><dt>Μαρτυρία</dt><dd>Πληροφορία που μεταφέρει κάποιος για όσα λέει ότι γνωρίζει ή είδε.</dd><dt>Φήμη</dt><dd>Πληροφορία που κυκλοφορεί χωρίς επιβεβαίωση.</dd><dt>Επιτύμβια στήλη</dt><dd>Όρθια λίθινη πλάκα που σημάδευε έναν τάφο.</dd><dt>Κεραμεικός</dt><dd>Περιοχή της αρχαίας Αθήνας όπου υπήρχε και σημαντικό νεκροταφείο.</dd><dt>Πουγκί</dt><dd>Μικρό σακούλι, συχνά για χρήματα.</dd><dt>Δίκη</dt><dd>Διαδικασία όπου εξετάζονται διαφορές και κατηγορίες ενώπιον δικαστών.</dd></dl></div>${choices([['history','Τα πραγματικά ευρήματα'],['chapter-list','Τα κεφάλαια'],...(state.ready||state.complete?[['adv-review','Δες '+(state.complete?'την κατάληξη':'τον απολογισμό')]]:[]),['close','Επιστροφή','primary']])}`);
}
function advancedAction(a){
 if(a==='adv-next'){nextChapter();return true;}
 if(a==='adv-review'){end();return true;}
 if(a==='adv-revisit'&&state.complete){state.complete=false;state.ready=false;state.ending=null;state.advanced.step=1;save();render();finalDecision();return true;}
 if(!a.startsWith('adv-'))return false;
 if(state.chapter<2||state.ready||state.complete)return true;
 const adv=state.advanced;
 if(a.startsWith('adv-face:')){const [,w,f]=a.split(':');if((state.chapter===2&&w==='second'||state.chapter===4&&w==='third')&&['front','reverse'].includes(f))newTablet(w,f);return true;}
 if(a.startsWith('adv-take-tablet:')){const w=a.split(':')[1];if(adv.faces?.[w]?.length===2){if(w==='second'&&state.chapter===2){add('secondName');add('secondMark');}if(w==='third'&&state.chapter===4){add('thirdName');add('thirdMark');}closeModal();}return true;}
 if(a.startsWith('adv-take:')){const k=a.split(':')[1];if(config[state.chapter].needed.includes(k)&&['sellerNote','lastName'].includes(k)){add(k);closeModal();}return true;}
 if(a.startsWith('adv-compare:')&&state.chapter===2&&adv.step===0){const ok=a.endsWith(':1');adv.checked=ok;save();advancedBoard({ok,msg:ok?'Σωστά. Οι δύο γραμμές μοιάζουν, αλλά δεν γνωρίζεις αν χαράχτηκαν από το ίδιο χέρι.':'Η ομοιότητα είναι ένα ίχνος, όχι απόδειξη ταυτότητας ή υπερφυσικής δύναμης.'});return true;}
 if(a==='adv-step'&&(state.chapter===2||state.chapter===3)&&adv.step===0&&adv.checked){adv.step=1;adv.checked=false;save();advancedBoard();return true;}
 if(a.startsWith('adv-move:')&&state.chapter===2&&adv.step===1){const [,i0,d0]=a.split(':'),i=Number(i0),j=i+Number(d0);if(Number.isInteger(i)&&i>=0&&i<4&&j>=0&&j<4&&Math.abs(i-j)===1){[adv.timeline[i],adv.timeline[j]]=[adv.timeline[j],adv.timeline[i]];adv.checked=false;save();advancedBoard();}return true;}
 if(a==='adv-time-check'&&state.chapter===2&&adv.step===1){const ok=adv.timeline.join(',')==='delivery,money,first,second';adv.checked=ok;save();advancedBoard({ok,msg:ok?'Σωστά. Η διαφωνία έγινε χθες. Η παράδοση των χρημάτων ακολούθησε, και οι δύο πινακίδες βρέθηκαν σήμερα.':'Κοίταξε τις χρονικές λέξεις σε κάθε κάρτα και βάλε τα γεγονότα στη σειρά που δείχνουν οι μαρτυρίες.'});return true;}
 if(a.startsWith('adv-select:')&&state.chapter===3&&adv.step===0){const k=a.split(':')[1];if(['menandros','money','sellerNote','order'].includes(k)){if(adv.selected.includes(k))adv.selected=adv.selected.filter(x=>x!==k);else if(adv.selected.length<2)adv.selected.push(k);else{advancedBoard({ok:false,msg:'Αφαίρεσε μία από τις δύο κάρτες πριν επιλέξεις άλλη.'});return true;}adv.checked=false;save();advancedBoard();}return true;}
 if(a==='adv-link-check'&&state.chapter===3&&adv.step===0){const ok=adv.selected.length===2&&adv.selected.includes('money')&&adv.selected.includes('sellerNote');adv.checked=ok;save();advancedBoard({ok,msg:ok?'Σωστά. Ο Λυσίας αναφέρει αυτό που είδε, και η γραπτή σημείωση του Σώστρατου συμφωνεί ότι ο Καλλίας παρέλαβε χρήματα. Δεν έχουν αποδείξει όμως την τελική πληρωμή.':'Ψάξε δύο ανεξάρτητα στοιχεία που συμφωνούν. Έλεγξε αν αναφέρονται στο ίδιο περιστατικό και στο ίδιο πρόσωπο.'});return true;}
 if(a.startsWith('adv-gap:')&&state.chapter===3&&adv.step===1){const ok=a.endsWith(':1');adv.checked=ok;save();advancedBoard({ok,msg:ok?'Σωστά. Τα χρήματα παραλήφθηκαν, αλλά η τελική πληρωμή και η ταυτότητα του ανθρώπου που άφησε τις πινακίδες δεν έχουν ακόμη αποδειχθεί.':'Ξαναδιάβασε όσα γνωρίζεις. Ποιο μέρος της υπόθεσης επιβεβαιώνεται και ποιο χρειάζεται ακόμη απόδειξη;'});return true;}
 if(a.startsWith('adv-slot:')&&(state.chapter===4||state.chapter===5)){const [,slot,k]=a.split(':');if(has(k)&&Object.hasOwn(clues,k)){adv.slots[slot]=k;adv.checked=false;save();advancedBoard();}return true;}
 if(a==='adv-ker-check'&&state.chapter===4){const ok=adv.slots.placed==='arist'&&adv.slots.name==='thirdName'&&adv.slots.limit==='aristLimit';adv.checked=ok;save();advancedBoard({ok,msg:ok?'Σωστά. Η μαρτυρία συνδέει τον Καλλία με την τοποθέτηση της τρίτης πινακίδας, όχι με τη χάραξή της. Το όνομα προκύπτει από την ίδια την πινακίδα.':'Έλεγξε κάθε ισχυρισμό ξεχωριστά. Σκέψου αν προκύπτει από ένα αντικείμενο, από μαρτυρία ή από υπόθεση.'});return true;}
 if(a==='adv-finish'&&state.chapter>=2&&state.chapter<=4&&adv.checked&&(state.chapter===4||adv.step===1)){advanceReady(['','', 'Τα γεγονότα μπήκαν στη σειρά. Αύριο πρέπει να βρω τον Μένανδρο.','Η μαρτυρία και η σημείωση συμφωνούν, αλλά η υπόθεση δεν λύθηκε ακόμη.','Τώρα μπορώ να συνδέσω τον Καλλία με την τρίτη πινακίδα. Πρέπει να ακούσω και τη δική του εκδοχή.'][state.chapter]);return true;}
 if(a==='adv-case-check'&&state.chapter===5){const ok=caseCorrect();adv.checked=ok;save();advancedBoard({ok,msg:ok?'Σωστά. Έχεις μαρτυρία και γραπτή καταγραφή για τα χρήματα, μαρτυρία για την απειλή, και αυτόπτη μάρτυρα (άνθρωπο που είδε κάτι ο ίδιος) για την τρίτη πινακίδα.':'Ξαναδιάβασε κάθε ερώτηση και άνοιξε τα σχετικά τεκμήρια. Έλεγξε αν το κάθε στοιχείο στηρίζει πράγματι την απάντηση που έδωσες.'});return true;}
 if(a==='adv-final-open'&&state.chapter===5){adv.step=1;save();finalDecision();return true;}
 if(a==='adv-final-back'&&state.chapter===5){adv.step=0;save();advancedBoard();return true;}
 if(a.startsWith('adv-end:')&&state.chapter===5){const type=a.split(':')[1];if(['truth','silence','blame'].includes(type))confirmChoice(type);return true;}
 if(a.startsWith('adv-confirm:')&&state.chapter===5){const type=a.split(':')[1];if(['silence','blame'].includes(type))finishEnding(type);return true;}
 return true;
}
