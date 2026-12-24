const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const policies=html.split('// BEGIN SESSION POLICIES')[1].split('// END SESSION POLICIES')[0];
const context=vm.createContext({console});
vm.runInContext(`
const norm=s=>s.trim().normalize('NFC').toLowerCase().replace(/\\s+/g,' ');
const demo={w:'die Probe',fa:'نمونه',en:'sample',def:'Ein Beispiel.',l:'Synthetic'};
const other={w:'der Test',en:'test',l:'Synthetic'};
const third={w:'die Frage',en:'question',l:'Synthetic'};
const noTranslation={w:'die Übung',def:'Ein Training.',l:'Synthetic'};
const now=1000000000;
`+policies,context);
const run=x=>vm.runInContext(x,context);
const plain=x=>JSON.parse(JSON.stringify(x));
test('reverse flashcards require the selected translation; German-first cards may use definitions',()=>{
 assert.equal(run("eligibleStudyWord(noTranslation,'en','forward')"),true);
 assert.equal(run("eligibleStudyWord(noTranslation,'en','reverse')"),false);
 assert.equal(run("eligibleStudyWord(other,'fa','reverse')"),false);
 assert.equal(run("eligibleStudyWord(other,'en','reverse')"),true);
});
test('review identity normalizes spelling and separates language, meaning and direction',()=>{
 assert.equal(run("studyReviewKey(demo,'en','forward')===studyReviewKey({...demo,w:' DIE PROBE ',l:'another'},'en','forward')"),true);
 for(const x of ["studyReviewKey(demo,'fa','forward')","studyReviewKey(demo,'en','reverse')","studyReviewKey({...demo,en:'different'},'en','forward')"])
   assert.notEqual(run("studyReviewKey(demo,'en','forward')"),run(x));
});
test('heuristic review intervals increase only after successful recall and reset on difficult cards',()=>{
 const r=plain(run(`(()=>{
  const a=nextStudyReview(null,'good',now),early=nextStudyReview(a,'good',now+1),b=nextStudyReview(a,'good',a.due),c=nextStudyReview(b,'hard',now),d=nextStudyReview(b,'again',now);
  return [a.due-now,b.due-a.due,c.due-now,d.due-now,a.streak,b.streak,c.streak,d.streak,early.due-a.due,early.streak,nextStudyReview(a,'invalid',now)]
 })()`));
 assert.deepEqual(r,[3*86400000,6*86400000,86400000,600000,1,2,0,0,0,1,null]);
 assert.equal(run("nextStudyReview({rating:'good',streak:10,due:now,updated:now},'good',now).due-now"),30*86400000);
});
test('rating is gated by reveal, advances once, flags difficult cards and re-rating cannot inflate streak',()=>{
 const result=plain(run(`(()=>{
  const st=makeStudySession([demo,other]);st.translation='en';st.direction='forward';const reviews={};
  const blocked=!applyStudyRating(st,'good',reviews,now);st.revealed=true;st.viewed.add(0);
  const advanced=applyStudyRating(st,'hard',reviews,now)&&st.index===1&&!st.revealed;
  const marked=st.marked.has(0);moveStudy(st,-1);st.revealed=true;applyStudyRating(st,'good',reviews,now+1);
  const first=reviews[studyReviewKey(demo,'en','forward')],unmarked=!st.marked.has(0);
  moveStudy(st,-1);st.revealed=true;applyStudyRating(st,'good',reviews,now+2);
  return [blocked,advanced,marked,unmarked,first.streak,reviews[studyReviewKey(demo,'en','forward')].streak,st.ratings.size];
 })()`));
 assert.deepEqual(result,[true,true,true,true,1,1,1]);
});
test('due-only review selects only eligible due records, normal learning prioritizes due then new then later',()=>{
 const result=plain(run(`(()=>{
  const reviews={[studyReviewKey(demo,'en','forward')]:nextStudyReview(null,'again',now-600000),[studyReviewKey(other,'en','forward')]:nextStudyReview(null,'good',now)};
  const pool=[other,third,demo,{...demo,l:'duplicate'}];
  return [studyQueue(pool,reviews,'en','forward',now).map(w=>w.w),studyQueue(pool,reviews,'en','forward',now,true).map(w=>w.w),studyQueue(pool,reviews,'en','reverse',now,true).length];
 })()`));
 assert.deepEqual(result,[['die Probe','die Frage','der Test'],['die Probe'],0]);
});
test('review restore accepts valid data, rejects malformed records, bounds retained records and survives JSON roundtrip',()=>{
 const r=plain(run(`(()=>{
  const valid=nextStudyReview(null,'good',now),raw={'["synthetic"]':valid,'invalid':valid,'["bad"]':{rating:'good',due:'tomorrow',updated:now,streak:0}};
  const checked=cleanStudyReviews(JSON.parse(JSON.stringify(raw)));
  const large=Object.fromEntries(Array.from({length:8100},(_,i)=>[JSON.stringify([i]),{...valid,updated:i}]));
  const bounded=cleanStudyReviews(large);
  return [Object.keys(checked),Object.keys(bounded).length,!!bounded['[8099]'],!!bounded['[0]']];
 })()`));
 assert.deepEqual(r,[['["synthetic"]'],8000,true,false]);
});
test('quick start opens existing study mode with at most ten cards and no library mutation',()=>{
 const quick=html.slice(html.indexOf('function quickStudyPlan(){'),html.indexOf('function updateSessionControls('));
 const c=vm.createContext({Date});
 vm.runInContext(`
 const norm=s=>s.trim().toLowerCase();
 let chosen=Array.from({length:12},(_,i)=>({w:'Item '+i,en:'English '+i,l:'personal'}));
 const readyWords=[{w:'Fallback',en:'word',l:'library'}],translationLang='en',studyDirection='forward',studyReviews={};
 const studyPool=()=>chosen;
 const shuffle=a=>[...a];
 `+policies+quick,c);
 assert.equal(vm.runInContext('quickStudyPlan().cards.length',c),10);
 assert.equal(vm.runInContext('quickStudyPlan().fallback',c),false);
 assert.equal(vm.runInContext('chosen=[];quickStudyPlan().cards[0].l',c),'library');
 assert.equal(vm.runInContext('chosen.length',c),0);
});
test('study controller reveals answers before ratings, hides reverse pronunciation, and saves ratings without game events',()=>{
 const controller=html.slice(html.indexOf('function studyLabels(){'),html.indexOf('const studyApply=applyLanguage;'));
 const c=vm.createContext({Date,console});
 vm.runInContext(`
 const norm=s=>s.trim().toLowerCase();
 class Node {
   constructor(){this.children=[];this.attrs={};this.hidden=false;this.disabled=false;this._text=''}
   append(...children){this.children.push(...children)}
   replaceChildren(...children){this.children=[...children];this._text=''}
   set textContent(value){this._text=String(value);this.children=[]}
   get textContent(){return this._text+this.children.map(n=>n.textContent).join('')}
   setAttribute(k,v){this.attrs[k]=v}
   focus(){}
   click(){if(!this.disabled)this.onclick?.()}
 }
 const nodes=new Map(),$=id=>{if(!nodes.has(id))nodes.set(id,new Node());return nodes.get(id)};
 let studySession=null,translationLang='en',studyDirection='reverse',studyReviews={},gameActive=false,timer=null,round=0,locked=false,currentView='home',saves=0,gameRecords=0;
 const window={speechSynthesis:{}},speechSynthesis={cancel(){}},document={createElement:()=>new Node(),addEventListener(){}};
 const reviewText=(fa,en,de)=>en,translationName=()=> 'English',clearInterval=()=>{},navigate=route=>{currentView=route},finishStudy=()=>{studySession.done=true;renderStudy();navigate('study-results')};
 const persistStudyReviews=()=>{saves++;return true},confirm=()=>true,alert=()=>{};
 const fixture={w:'die Probe',en:'sample',fa:'نمونه',def:'A synthetic definition',ex:'A synthetic example'};
 `+policies+controller,c);
 vm.runInContext("beginStudy([fixture],'en','reverse')",c);
 assert.equal(vm.runInContext("$('studyTerm').textContent",c),'sample');
 assert.equal(vm.runInContext("$('studySpeak').hidden",c),true);
 assert.equal(vm.runInContext("$('studyRating').hidden",c),true);
 vm.runInContext("$('rateGood').click()",c); // direct hidden-control dispatch must still be rejected
 assert.equal(vm.runInContext('saves',c),0);
 vm.runInContext("$('studyFlip').click()",c);
 assert.equal(vm.runInContext("$('studySpeak').hidden",c),false);
 assert.equal(vm.runInContext("$('studyRating').hidden",c),false);
 assert.ok(vm.runInContext("$('studyFields').textContent.includes('die Probe')",c));
 vm.runInContext("$('rateGood').click()",c);
 assert.equal(vm.runInContext('saves',c),1);
 assert.equal(vm.runInContext('gameRecords',c),0);
 assert.equal(vm.runInContext('currentView',c),'study-results');
 assert.ok(vm.runInContext("$('studySummary').textContent.includes('Knew it: 1')",c));
});
