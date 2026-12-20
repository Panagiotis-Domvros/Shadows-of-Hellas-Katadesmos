const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const path=process.argv[2]||'index.html';
const html=fs.readFileSync(path,'utf8');
const src=html.match(/<script>([\s\S]*?)<\/script>/)[1];
const screen=src.slice(src.indexOf('(function setupScreenControls(){'));
assert(screen.startsWith('(function setupScreenControls(){'));
const ids=['stage','research-panel','spot-list','scene-points','goal-jump','scene-jump','full-start','full-screen','full-start-status','full-game-status'];
ids.forEach(id=>assert.equal([...html.matchAll(new RegExp('id="'+id+'"','g'))].length,1,id));
assert(html.includes('#game .stage{width:100%'));
assert(html.includes('grid-template-rows:none;grid-auto-rows:auto'));
assert(html.includes('aspect-ratio:16/9'));
assert(html.includes('@media(max-width:899px)'));
assert(html.includes('100dvh'));
assert(html.includes('scene-point'));
function setup(supported=true,error=false,small=true){
 const els=new Map(ids.map(id=>[id,{id,attrs:{},hidden:true,textContent:'',open:false,setAttribute(k,v){this.attrs[k]=v},scrollIntoView(){this.scrolled=true},focus(){this.focused=true}}]));
 const events={};const mq={matches:small,addEventListener(e,fn){this.update=fn}};
 const doc={documentElement:{},fullscreenEnabled:supported,fullscreenElement:null,addEventListener(e,fn){events[e]=fn}};
 if(supported){doc.documentElement.requestFullscreen=async()=>{if(error)throw Error('fullscreen denied');doc.fullscreenElement=doc.documentElement;events.fullscreenchange?.()};doc.exitFullscreen=async()=>{doc.fullscreenElement=null;events.fullscreenchange?.()}}
 vm.runInNewContext(screen,{document:doc,window:{matchMedia:()=>mq},$:id=>els.get(id)});
 return {els,doc,mq};
}
(async()=>{
 const a=setup();const b=a.els.get('full-screen'),p=a.els.get('scene-points');
 assert.equal(b.hidden,false);assert.match(html,/<section class="scene-points" id="scene-points"/);assert(!html.includes('<details class="scene-points"'));
 await b.onclick();assert(a.doc.fullscreenElement);assert.equal(b.attrs['aria-pressed'],'true');assert.equal(a.els.get('full-start').textContent,'Έξοδος πλήρους οθόνης');
 await b.onclick();assert.equal(a.doc.fullscreenElement,null);assert.equal(b.attrs['aria-pressed'],'false');
 a.els.get('goal-jump').onclick();assert(a.els.get('research-panel').scrolled);a.els.get('scene-jump').onclick();assert(a.els.get('stage').scrolled);
 const denied=setup(true,true);await denied.els.get('full-screen').onclick();assert(!denied.els.get('full-game-status').hidden);assert(denied.els.get('full-game-status').textContent.includes('δεν είναι διαθέσιμη'));
 const unsupported=setup(false);assert(unsupported.els.get('full-screen').hidden);assert(unsupported.els.get('full-start').hidden);
 console.log('PASS responsive markup, optional fullscreen entry/exit/error, permanent points group and navigation controls (simulated DOM).');
})().catch(err=>{console.error(err);process.exitCode=1});
