const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const html=fs.readFileSync('index.html','utf8');
const src=html.match(/<script>([\s\S]*?)<\/script>/)[1];
function setup(shared=new Map(),storageFailure=false){
 const elements=new Map();
 class Elem{
  constructor(id){this.id=id;this.hidden=false;this.disabled=false;this.open=false;this.isConnected=true;this.style={setProperty(){}};this.attrs={};this.handlers={};this.textContent='';this.innerHTML='';}
  addEventListener(name,fn){this.handlers[name]=fn;}
  setAttribute(a,b){this.attrs[a]=b;}
  showModal(){this.open=true;}
  close(){this.open=false;this.handlers.close?.();}
  focus(){}
  click(){if(!this.disabled){assert.equal(typeof this.onclick,'function','missing click '+this.id);this.onclick();}}
 }
 for(const m of html.split('<script>')[0].matchAll(/\bid="([^"]+)"/g))elements.set(m[1],new Elem(m[1]));
 let doc={documentElement:new Elem('root'),activeElement:new Elem('active'),getElementById:id=>elements.get(id)||null};
 const ctx=vm.createContext({document:doc,window:{scrollTo(){}},localStorage:{getItem:k=>{if(storageFailure)throw Error('disabled');return shared.get(k)||null},setItem:(k,v)=>{if(storageFailure)throw Error('disabled');shared.set(k,v)}},console,setTimeout});
 vm.runInContext(src,ctx,{filename:'index.html'});
 const check=(expr,msg)=>assert(vm.runInContext(expr,ctx),msg||expr);
 const raw=id=>doc.getElementById(id);
 const click=id=>raw(id).click();
 const event=(id,key,value)=>{
  const el=raw(id),matcher=/\<button\b[^>]*\>/g,buttons=[...el.innerHTML.matchAll(matcher)].map(x=>x[0]);
  const match=buttons.find(btn=>btn.includes('data-'+key+'="'+value+'"'));
  assert(match,'missing action: '+key+'='+value+' in '+id);
  const target={dataset:{[key]:value},disabled:/\sdisabled(?:\s|>)/.test(match),closest(selector){return selector==='[data-'+key+']'?this:null}};
  if(!target.disabled)el.handlers.click({target});
  return !target.disabled;
 };
 return {raw,click,event,act:a=>event('modal-body','action',a),spot:a=>event('hotspots','spot',a),go:a=>event('locations','location',a),item:a=>event('items','clue',a),check,store:shared};
}
function begin(a){
 a.click('new');assert(a.raw('modal-body').innerHTML.includes('Πραγματικά τεκμήρια'));
 a.act('begin');assert(a.raw('guide-modal').open);a.click('guide-sample');a.click('guide-sample-save');assert(!a.raw('guide-sample-saved').hidden);a.check('state.clues.length===0');a.click('guide-primary');a.check("playing&&state.location==='door'&&state.clues.length===0");
 assert(!a.go('court'));assert(!a.go('market'));
 a.click('hint');assert(!a.raw('hint-box').hidden);
 a.spot('doorway');a.act('close');
 a.spot('tablet');assert(!a.act('tablet-collect'));a.act('tablet-zoom-front');assert(a.raw('modal-body').innerHTML.includes('artifact-view  zoom'));a.act('tablet-unzoom-front');
 a.act('tablet-back');a.act('tablet-zoom-reverse');assert(a.raw('modal-body').innerHTML.includes('artifact-view reverse zoom'));a.act('tablet-unzoom-reverse');
 a.act('tablet-collect');a.check("has('names')&&has('scratch')");a.item('names');a.act('close');
 assert(a.go('court'));a.check("state.location==='court'");assert(!a.go('market'));
}
function collect(a,reverse=false){
 if(reverse){a.spot('order');a.act('order-collect')}
 a.spot('philon');a.act('ask:philon:philon-names');a.act('ask:philon:philon-fear');a.act('ask:philon:philon-fear');
 a.check("has('fear')&&state.clues.filter(x=>x==='fear').length===1");a.act('close');
 if(!reverse){a.spot('order');a.act('order-collect')}
 a.go('market');a.check("state.location==='market'");
 if(reverse){a.spot('damon');a.act('ask:damon:damon-rumor');a.act('ask:damon:damon-proof');a.act('close')}
 a.spot('nikias');a.act('ask:nikias:nikias-tablet');a.act('ask:nikias:nikias-delivery');a.act('close');
 if(!reverse){a.spot('damon');a.act('ask:damon:damon-rumor');a.act('ask:damon:damon-proof');a.act('close')}
 a.check('state.clues.length===6');assert(!a.raw('board').hidden);
}
function solve1(a){
 a.click('board');a.act('classify:1');a.check('state.phase===0&&state.correct.length===0');
 a.act('classify:0');a.act('board-next');a.act('classify:1');a.act('board-next');a.act('classify:0');a.check('state.phase===2');a.act('classify:2');a.act('board-next');
 a.check('state.phase===3');a.act('select:names');a.act('select:rumor');a.act('link-check');a.check('state.phase===3');
 a.act('select:order');a.check('state.selected.length===2');a.act('select:names');a.act('select:rumor');a.act('select:order');a.act('select:witness');a.act('link-check');a.act('board-next');
 a.check('state.phase===4');a.act('conclude:0');a.act('conclude:1');a.check('!state.correct.includes(4)');a.act('conclude:2');a.act('complete');a.check('state.ready&&!state.complete&&state.chapter===1');assert(a.raw('modal-body').innerHTML.includes('Οι ψίθυροι της Αγοράς'));a.act('adv-next');a.check('state.chapter===2&&state.location==="lane2"');
}
function two(a,alternate){
 const talk=()=>{a.go('market2');a.spot('damon2');a.act('ask:damon2:damon2-time');a.act('close');a.spot('nikias2');a.act('ask:nikias2:nikias2-address');a.act('close');a.spot('lysias2');a.act('ask:lysias2:lysias2-money');a.act('close')};
 if(alternate)talk();
 a.go('lane2');a.spot('tablet2');assert(!a.act('adv-take-tablet:second'));a.act('adv-face:second:reverse');a.act('adv-take-tablet:second');
 if(!alternate)talk();a.check('config[2].needed.every(has)');
 a.click('board');a.act('adv-compare:0');a.check('!state.advanced.checked');a.act('adv-compare:1');a.act('adv-step');
 a.act('adv-time-check');a.check('!state.advanced.checked');a.act('adv-move:0:1');a.act('adv-move:3:-1');a.act('adv-move:2:-1');a.act('adv-move:3:-1');
 a.check("state.advanced.timeline.join(',')==='delivery,money,first,second'");
 a.act('adv-time-check');a.act('adv-finish');a.check('state.chapter===2&&state.ready');
 a.click('close');a.click('board');a.act('adv-next');a.check('state.chapter===3&&state.location==="house3"');
}
function three(a,alternate){
 const seller=()=>{a.go('store3');a.spot('seller3');a.act('ask:seller3:seller3-payment');a.act('close');a.spot('sellerNote3');a.act('adv-take:sellerNote')};
 if(alternate)seller();
 a.go('house3');a.spot('menandros3');a.act('ask:menandros3:menandros3-heard');a.act('ask:menandros3:menandros3-threat');a.act('close');
 if(!alternate)seller();a.check('config[3].needed.every(has)');
 a.click('board');a.act('adv-select:menandros');a.act('adv-select:order');a.act('adv-link-check');a.check('!state.advanced.checked');a.act('adv-select:menandros');a.act('adv-select:order');a.act('adv-select:money');a.act('adv-select:sellerNote');a.act('adv-link-check');a.act('adv-step');
 a.act('adv-gap:0');a.act('adv-gap:1');a.act('adv-finish');a.check('state.ready&&state.chapter===3');a.act('adv-next');
}
function four(a,alternate){
 a.check('state.chapter===4');a.spot('stela4');a.act('close');
 const talk=()=>{a.spot('arist4');a.act('ask:arist4:arist4-limits');a.act('ask:arist4:arist4-saw');a.act('close')};
 if(alternate)talk();
 a.spot('third4');assert(!a.act('adv-take-tablet:third'));a.act('adv-face:third:reverse');a.act('adv-take-tablet:third');
 if(!alternate)talk();a.check('config[4].needed.every(has)');
 a.go('lane4');a.spot('laneLook4');a.act('close');a.click('board');
 a.act('adv-slot:placed:thirdMark');a.act('adv-slot:name:thirdName');a.act('adv-slot:limit:rumor');a.act('adv-ker-check');a.check('!state.advanced.checked');
 a.act('adv-slot:placed:arist');a.act('adv-slot:limit:aristLimit');a.act('adv-ker-check');a.act('adv-finish');a.check('state.ready&&state.chapter===4');a.act('adv-next');a.check('state.chapter===5');
}
function prepare5(a,alternate){
 const talk=()=>{a.go('store5');a.spot('kallias5');a.act('ask:kallias5:kallias5-pay');a.act('ask:kallias5:kallias5-tablets');a.act('close');a.go('final5');a.spot('meeting5');a.act('ask:meeting5:meeting5-ready');a.act('close')};
 if(alternate)talk();a.go('lane5');a.spot('last5');a.act('adv-take:lastName');
 if(!alternate)talk();a.check('config[5].needed.every(has)&&state.clues.length===22');
}
function finalChoice(a,ending){
 a.click('board');
 if(ending==='truth'){
  a.act('adv-slot:received:witness');a.act('adv-slot:record:order');a.act('adv-slot:intimidation:fear');a.act('adv-slot:placement:thirdMark');a.act('adv-case-check');a.check('!state.advanced.checked');
  a.act('adv-final-open');assert(!a.act('adv-end:truth'));a.act('adv-final-back');
  a.act('adv-slot:received:money');a.act('adv-slot:record:sellerNote');a.act('adv-slot:intimidation:threat');a.act('adv-slot:placement:arist');a.act('adv-case-check');a.check('state.advanced.checked');a.act('adv-final-open');a.act('adv-end:truth');
 }else{
  a.act('adv-final-open');assert(!a.act('adv-end:truth'));a.act('adv-end:'+ending);a.act('adv-final-open');a.act('adv-end:'+ending);a.act('adv-confirm:'+ending);
 }
 a.check('state.complete&&state.ending==='+JSON.stringify(ending));assert(a.raw('modal-body').innerHTML.includes({truth:'Η αλήθεια',silence:'Η σιωπή',blame:'Η άδικη κατηγορία'}[ending]));
 a.act('journal');a.act('adv-review');a.check('state.complete');a.act('home');
}
for(const [ending,alternate] of [['truth',false],['silence',true],['blame',false]]){
 let a=setup();begin(a);collect(a,alternate);solve1(a);two(a,alternate);three(a,alternate);
 // reload after chapter III and preserve cumulative evidence, then finish the story
 let b=setup(a.store);b.click('resume');b.check('state.chapter===4&&state.clues.length===15');four(b,alternate);prepare5(b,alternate);finalChoice(b,ending);
 let c=setup(b.store);c.click('resume');c.check('state.complete&&state.ending==='+JSON.stringify(ending));
 c.act('adv-revisit');c.check('!state.complete&&state.chapter===5');c.act('adv-end:silence');c.act('adv-confirm:silence');c.check('state.ending==="silence"');c.act('home');c.click('new');c.act('new-confirm');c.act('begin');c.check('state.chapter===1&&!state.complete&&state.clues.length===0');
 console.log('PASS full route: '+ending+' / alternative order='+alternate);
}
const d=setup(new Map(),true);begin(d);collect(d,true);solve1(d);two(d,true);three(d,false);four(d,true);prepare5(d,true);finalChoice(d,'truth');assert(d.raw('save-status').textContent.includes('δεν είναι διαθέσιμη'));console.log('PASS full route: storage denied');
assert(!html.includes('Ιστορική μυθοπλασία · Χωρίς μάχες'));
assert.equal((html.match(/Παναγιώτης Δόμβρος, Εκπαιδευτικός – Θεατρολόγος, Επιμορφωτής ΤΠΕ, Διευθυντής 1ου Γυμνασίου Πυλαίας/g)||[]).length,2);
assert(!/__(WORKSHOP|COURTYARD|AGORA|TABLET|LANE|HOUSE|STORE|KERAMEIKOS|FINAL|SECOND|MARKETDUSK|KALLIAS|EXTRATABLETS|EXTENSION|SCRIPT)__/.test(html));
assert.equal((src.match(/data:image\/webp;base64,/g)||[]).length,13);
console.log('PASS all five chapters, three endings, wrong and correct solutions, chapter resume, final decision revisit, reset, credits and self-contained HTML.');

const touch=setup();touch.click('new');touch.act('begin');
assert(touch.raw('spot-list').innerHTML.includes('data-spot="tablet"'));
touch.event('spot-list','spot','tablet');touch.act('tablet-back');touch.act('tablet-collect');
touch.check("has('names')&&has('scratch')");
console.log('PASS mobile scene point list uses original interaction handlers.');

function verifyMarkers(a){
 const scene=[...a.raw('hotspots').innerHTML.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/g)];
 const list=[...a.raw('spot-list').innerHTML.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/g)];
 assert.equal(scene.length,list.length);assert(scene.length>0);
 let target=null,listed=null;
 for(let i=0;i<scene.length;i++){
  const n=String(i+1),attr='data-marker="'+n+'"';
  assert(scene[i][1].includes(attr)&&list[i][1].includes(attr),'marker number corresponds to list');
  assert.match(scene[i][2],new RegExp('^<span class="(?:spot-index|num)" aria-hidden="true">'+n+'</span>$'));
  if(scene[i][1].includes('next-target')){assert(!target);target=n;}
  if(list[i][1].includes('next-target')){assert(!listed);listed=n;}
 }
 assert.equal(target,listed);
 const label=a.raw('next-step').textContent;
 if(target)assert(label.startsWith('Σημείο '+target+' · '));
 else assert(!label.startsWith('Σημείο '));
}
// Regression: the first scene after collecting five clues, with the witness missing.
// Reproduce the reported screenshot, and use the new action without the scrollable dossier.
const guided=setup();
guided.click('start-direct');guided.click('guide-primary');verifyMarkers(guided);
assert.equal(guided.raw('next-step').textContent.replace(/^Σημείο \d+ · /,''),'Εξέτασε την πινακίδα');
guided.click('next-step');assert(guided.raw('modal-body').innerHTML.includes('Δες την πίσω όψη'));
guided.act('tablet-back');guided.act('tablet-collect');
assert.equal(guided.raw('next-step').textContent.replace(/^Σημείο \d+ · /,''),'Πήγαινε στο εργαστήριο');
guided.click('next-step');guided.click('next-step');
guided.act('ask:philon:philon-fear');guided.act('close');
guided.check('state.clues.length===3');verifyMarkers(guided);
assert.equal(guided.raw('next-step').textContent.replace(/^Σημείο \d+ · /,''),'Εξέτασε τον πάγκο');
guided.click('next-step');guided.act('order-collect');
guided.click('next-step');guided.spot('damon');guided.act('ask:damon:damon-rumor');guided.act('close');
guided.go('door');
guided.check("state.clues.length===5&&state.location==='door'&&!has('witness')");
assert.equal(guided.raw('next-step').textContent.replace(/^Σημείο \d+ · /,''),'Πήγαινε στην Αγορά');
const reopened=setup(guided.store);reopened.click('resume');
reopened.check("state.clues.length===5&&!has('witness')");
reopened.click('next-step');
verifyMarkers(reopened);assert.equal(reopened.raw('next-step').textContent.replace(/^Σημείο \d+ · /,''),'Μίλησε στον Νικία');
reopened.click('next-step');reopened.act('ask:nikias:nikias-delivery');reopened.act('close');
reopened.check('state.clues.length===6');
assert.equal(reopened.raw('next-step').textContent.replace(/^Σημείο \d+ · /,''),'Άνοιγμα πίνακα έρευνας');
reopened.click('next-step');reopened.act('classify:0');reopened.act('board-next');reopened.act('classify:1');reopened.act('board-next');reopened.act('classify:2');
// The successful third classification remains completed after closing/reopening.
reopened.click('close');reopened.click('next-step');
assert(reopened.raw('modal-body').innerHTML.includes('Συνέχεια: σύνδεση στοιχείων'));
reopened.act('board-next');reopened.act('select:order');reopened.act('select:witness');reopened.act('link-check');
reopened.click('close');reopened.click('next-step');reopened.act('board-next');reopened.act('conclude:2');
reopened.click('close');reopened.click('next-step');reopened.act('complete');reopened.act('adv-next');
reopened.check('state.chapter===2');
assert.equal(reopened.raw('next-step').textContent.replace(/^Σημείο \d+ · /,''),'Εξέτασε την πινακίδα');
console.log('PASS regression: 3/6 next bench, reported 5/6 with missing witness and old save, 6/6 board, third classification and subsequent confirmations survive reopening, chapter II opens.');

let k=reopened;
function kNext(label){verifyMarkers(k);assert.equal(k.raw('next-step').textContent.replace(/^Σημείο \d+ · /,''),label);k.click('next-step');}
function kAct(...xs){xs.forEach(x=>k.act(x))}
function kReload(ch){const label=k.raw('next-step').textContent,progress=k.raw('next-progress').textContent;k=setup(k.store);k.click('resume');k.check('state.chapter==='+ch);assert.equal(k.raw('next-step').textContent,label);assert.equal(k.raw('next-progress').textContent,progress);}
kNext('Εξέτασε την πινακίδα');kAct('adv-face:second:reverse','adv-take-tablet:second');kNext('Πήγαινε στην Αγορά');kNext('Μίλησε στον Δάμωνα');kAct('ask:damon2:damon2-time','close');kNext('Μίλησε στον Νικία');kAct('ask:nikias2:nikias2-address','close');kReload(2);kNext('Μίλησε στον Λυσία');kAct('ask:lysias2:lysias2-money','close');kNext('Άνοιγμα πίνακα έρευνας');kAct('adv-compare:1','adv-step','adv-move:0:1','adv-move:3:-1','adv-move:2:-1','adv-move:3:-1','adv-time-check','adv-finish');k.click('close');kNext('Συνέχεια κεφαλαίου');kAct('adv-next');
k.check('state.chapter===3');console.log('PASS next-step + partial saved state katadesmos chapter 2');
kNext('Μίλησε στον Μένανδρο');kAct('ask:menandros3:menandros3-heard','close');kNext('Μίλησε στον Μένανδρο');kAct('ask:menandros3:menandros3-threat','close');kNext('Πήγαινε στην αποθήκη');kNext('Μίλησε στον Σώστρατο');kAct('ask:seller3:seller3-payment','close');kReload(3);kNext('Εξέτασε τη σημείωση');kAct('adv-take:sellerNote');kNext('Άνοιγμα πίνακα έρευνας');kAct('adv-select:money','adv-select:sellerNote','adv-link-check','adv-step','adv-gap:1','adv-finish');k.click('close');kNext('Συνέχεια κεφαλαίου');kAct('adv-next');
k.check('state.chapter===4');console.log('PASS next-step + partial saved state katadesmos chapter 3');
kNext('Εξέτασε την πινακίδα');kAct('adv-face:third:reverse','adv-take-tablet:third');kNext('Μίλησε στον Αριστόδημο');kAct('ask:arist4:arist4-saw','close');kReload(4);kNext('Μίλησε στον Αριστόδημο');kAct('ask:arist4:arist4-limits','close');kNext('Άνοιγμα πίνακα έρευνας');kAct('adv-slot:placed:arist','adv-slot:name:thirdName','adv-slot:limit:aristLimit','adv-ker-check','adv-finish');k.click('close');kNext('Συνέχεια κεφαλαίου');kAct('adv-next');
k.check('state.chapter===5');console.log('PASS next-step + partial saved state katadesmos chapter 4');
kNext('Εξέτασε την πινακίδα');kAct('adv-take:lastName');kNext('Πήγαινε στην αποθήκη');kNext('Μίλησε στον Καλλία');kAct('ask:kallias5:kallias5-pay','close');kReload(5);kNext('Πήγαινε στη συνάντηση');kNext('Μίλησε στον Φίλωνα');kAct('ask:meeting5:meeting5-ready','close');kNext('Η τελική απόφαση');kAct('adv-slot:received:money','adv-slot:record:sellerNote','adv-slot:intimidation:threat','adv-slot:placement:arist','adv-case-check','adv-final-open','adv-end:truth');k.check("state.complete&&state.ending==='truth'");
console.log('PASS next-step + partial saved state katadesmos chapter 5');

assert(!/AudioContext|createOscillator|createBufferSource|id="(?:sound|audio)"/.test(html));console.log('PASS numbered scene markers and matching next targets in guided route; no sound code or control.');
