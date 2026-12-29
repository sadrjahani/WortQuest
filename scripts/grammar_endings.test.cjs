const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const section=name=>html.split('// BEGIN '+name+' POLICIES')[1].split('// END '+name+' POLICIES')[0];
const take=(from,to)=>html.slice(html.indexOf(from),html.indexOf(to,html.indexOf(from)));
const ctx=vm.createContext({});
vm.runInContext(`
const norm=s=>s.trim().normalize('NFC').toLowerCase().replace(/\\s+/g,' ');
const base=w=>w.w.replace(/^(der|die|das)\\s+/i,'');
const key=w=>w.adjId?'wq-grammar-adj:'+w.adjId:w.w.toLowerCase();
const usesTranslation=()=>false, shuffle=a=>[...a],pickDistractors=()=>[],tr=x=>x;
let lang='en', mode='fa', sessionTranslation='en',translationLang='en', words=[],hist={},studyReviews={},selected=new Set();
let i=0,queue=[],score=0,locked=false,currentQuestion,sessionChoices=[];
const eligibleLesson=w=>selected.has(w.l), dueForRecall=()=>false, ux=(fa,en,de)=>lang==='fa'?fa:lang==='de'?de:en,reviewText=ux;
const els={},element=()=>({children:[],dataset:{},hidden:false,checked:false,textContent:'',value:'',append(...x){this.children.push(...x)},replaceChildren(...x){this.children=x},setAttribute(){},focus(){},scrollIntoView(){}});
const $=id=>els[id]??(els[id]=element());
const document={createElement:()=>element(),createTextNode:x=>x};
let captured=[],records=[];
const logAnswer=(w,q,a,given,ok)=>captured.push({q,a,given,ok}),record=(w,ok)=>records.push([key(w),ok]);
const showResults=()=>{},updateDashboard=()=>{},updateStats=()=>{},highlight=()=>{};
const practiceFeedbackKind=ok=>ok?'correct':'again';
const btn=(text,onclick)=>{const b=element();b.textContent=text;b.onclick=onclick;$('options').append(b);return b};
`+section('GRAMMAR PAIR')+'\n'+section('ADJECTIVE ENDING')+'\n'+take('function question(w,target=','let sessionAnswers=')+'\n'+take('function gamePool(game){','function studyPool(){')+'\n'+take('function render(){','function record(w,ok)')+'\n'+take("function finish(ok,given,hint=''){","$('stop').onclick="),ctx);
const run=x=>vm.runInContext(x,ctx),plain=x=>JSON.parse(JSON.stringify(x));
test('96 original prompts cover every case, gender and declension combination twice',()=>{
 const bank=plain(run('adjectiveExercises'));
 assert.equal(bank.length,96);assert.equal(new Set(bank.map(w=>w.adjId)).size,96);assert.equal(new Set(bank.map(w=>w.w)).size,96);
 const cases=['Nominativ','Akkusativ','Dativ','Genitiv'],genders=['Maskulinum','Femininum','Neutrum','Plural'];
 const expected={weak:['e e e en','en e e en','en en en en','en en en en'],mixed:['er e es en','en e es en','en en en en','en en en en'],strong:['er e es e','en e es e','em er em en','en er en er']};
 for(const [k,kasus] of cases.entries())for(const [g,gender] of genders.entries())for(const [type,rows] of Object.entries(expected)){
  const matches=bank.filter(w=>w.adjCase===kasus&&w.adjGender===gender&&w.adjType===type);
  assert.equal(matches.length,2);
  for(const w of matches){
   const ending=rows[k].split(' ')[g];assert.equal(w.adjEnding,ending);
   assert.equal(w.adjAnswer,w.adjStem+ending);
   assert.equal(w.w.replace('___',ending),w.ex);
   assert.equal((w.w.match(/___/g)||[]).length,1);
   assert.equal(w.adjDeterminer==='',type==='strong');
  }
 }
 for(const ex of ['Mit einem frischen Kaffee beginnen wir den Tag.','Die Auswahl passenden Materials kostet Zeit.','Mit neuen Geräten arbeitet das Team schneller.','Der Duft des frischen Kaffees erfüllt den Raum.','Die Wirkung meiner klaren Kommunikation ist im Alltag spürbar.'])assert.ok(bank.some(w=>w.ex===ex),ex);
});
test('adjective suffix or full word is accepted, an incorrect ending is not; journal uses the same policy',()=>{
 const bank=plain(run('adjectiveExercises'));
 for(const w of bank){
  ctx.exercise=w;
  for(const input of [w.adjEnding,'-'+w.adjEnding,w.adjAnswer,' '+w.adjAnswer.replaceAll('ß','ẞ').toUpperCase()+' ']){
   ctx.given=input;assert.equal(run('isCorrectAdjective(given,exercise)'),true,input);
   assert.equal(run("journalAnswerCorrect({mode:'adj',q:exercise.w,a:exercise.adjAnswer},given)"),true,input);
  }
  ctx.given=w.adjEnding==='en'?'es':'en';
  assert.equal(run('isCorrectAdjective(given,exercise)'),false);
  assert.equal(run("journalAnswerCorrect({mode:'adj',q:exercise.w,a:exercise.adjAnswer},given)"),false);
  assert.equal(run("isCorrectAdjective('',exercise)"),false);
  for(const lang of ['fa','en','de']){
   ctx.language=lang;
   assert.ok(run('adjectiveRule(exercise,language)').includes(w.adjCase));
   assert.ok(run('adjectiveRule(exercise,language)').endsWith('-'+w.adjEnding));
  }
 }
});
test('plural answers accept optional die in both directions but never a wrong article or missing plural ending',()=>{
 for(const expected of ['Auslastungen','die Auslastungen','die Mängel','Mängel']){
  for(const input of [expected.replace(/^die /,''),'die '+expected.replace(/^die /,'')]){
   ctx.expected=expected;ctx.given=input;
   assert.equal(run("grammarAnswerCorrect('plural',given,expected)"),true);
   assert.equal(run("journalAnswerCorrect({mode:'plural',a:expected},given)"),true);
  }
 }
 for(const input of ['der Auslastungen','das Auslastungen','den Auslastungen','die Auslastung','Auslastung','die die Auslastungen','']){
  ctx.given=input;assert.equal(run("isCorrectPlural(given,'Auslastungen')"),false,input);
 }
 assert.equal(run("grammarAnswerCorrect('article','die','der')"),false);
});
test('adjective pool is independent of selected lessons and misses filter works without changing vocabulary or FSRS',()=>{
 run("words=[{w:'der Test',l:'vocab',plural:'Tests'}];selected=new Set(['vocab']);mode='fa'");
 assert.equal(run("gamePool('adj').length"),96);
 assert.equal(run("gamePool('plural').length"),1);
 assert.equal(run('words.length'),1);assert.equal(run('mode'),'fa');
 run("hist[key(adjectiveExercises[0])]={missed:true};$('miss').checked=true");
 assert.equal(run("gamePool('adj').length"),1);assert.equal(run("gamePool('plural').length"),0);
 run("$('miss').checked=false;selected.clear()");
 assert.equal(run("gamePool('adj').length"),96);assert.equal(run("gamePool('plural').length"),0);
 const review=section('REVIEW');
 const skill=review.slice(review.indexOf('function gameSkill('),review.indexOf('function applyGameReview('));
 assert.equal(vm.runInNewContext(skill+"\ngameSkill('adj')"),null);
});
test('actual rendered input and feedback grade optional plural article, adjective ending and full answer',()=>{
 run("mode='plural';queue=[{w:'die Auslastung',plural:'Auslastungen',l:'vocab'}];i=0;render()");
 run("$('options').children[0].value='die Auslastungen';$('options').children[1].onclick()");
 assert.equal(run('captured.at(-1).ok'),true);assert.equal(run("$('feedback').dataset.ok"),'true');
 run("mode='adj';queue=[adjectiveExercises.find(w=>w.adjCase==='Dativ'&&w.adjType==='mixed')];render()");
 assert.equal(run("$('speak').hidden"),true);
 assert.match(run("$('question').textContent"),/___/);
 run("$('options').children[0].value=queue[0].adjEnding;$('options').children[0].onkeydown({key:'Enter'})");
 assert.equal(run('captured.at(-1).ok'),true);
 assert.ok(run("$('feedback').children.some(e=>e.children.some(x=>typeof x==='string'&&x.includes('Dativ')))"));
 assert.ok(run("$('feedback').children.some(e=>e.children.includes(queue[0].ex))"));
 run("render();$('options').children[0].value='es';$('options').children[1].onclick()");
 assert.equal(run('captured.at(-1).ok'),false);
 run("render();$('options').children[0].value=queue[0].adjAnswer;$('options').children[1].onclick()");
 assert.equal(run('captured.at(-1).ok'),true);
});
