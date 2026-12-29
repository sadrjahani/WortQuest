const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
const policy = html.split('// BEGIN REVIEW POLICIES')[1].split('// END REVIEW POLICIES')[0] + html.split('// BEGIN SESSION POLICIES')[1].split('// END SESSION POLICIES')[0];
const label = ['inferredLessonLabel','personalLessonLabel','catalogLabel','lessonLabel'].map(name=>html.split('\n').find(line=>line.startsWith('function '+name+'('))).join('\n');
const questionSource = html.match(/^function question\(w,target=sessionTranslation\).*$/m)[0];
const poolFunction = html.slice(html.indexOf('function gamePool(game){'), html.indexOf('function studyPool(){'));
const context = vm.createContext({ Date, console });
vm.runInContext(`
const norm=s=>s.trim().normalize('NFC').toLowerCase().replace(/\\s+/g,' ');
const key=w=>norm(w.w);
let mode='fa',translationLang='fa',sessionTranslation='fa',words=[],hist={},studyReviews={},selected=new Set();
let errorsOnly=false;
const lessonLabels=Object.create(null),sampleNames=new Set(['Sample']);
const libraryCatalog=new Map([['legacy-key',{level:'B2',title:'Synthetic topic'}]]);
const sourceOf=w=>w.sourceType; const tr=s=>s;
const $=()=>({checked:errorsOnly});
const eligibleLesson=w=>selected.has(w.l);
const base=w=>w.w.replace(/^(der|die|das)\\s+/i,'').split(/[,;(]/)[0].trim();
`+policy+label+questionSource+poolFunction,context);
const run = code => vm.runInContext(code,context);
const plain = x => JSON.parse(JSON.stringify(x));

test('session count is bounded, valid, and pair games never exceed eight', () => {
  for(const n of [5,10,20,30,50,100]){
    assert.equal(run(`sessionLimit(${n},'study')`),n);
    assert.equal(run(`sessionLimit(${n},'memory')`),Math.min(n,8));
    assert.equal(run(`sessionLimit(${n},'match')`),Math.min(n,8));
  }
  assert.equal(run("sessionLimit('50','study')"),50);
  for(const v of ['0','-1','101','Infinity','NaN','undefined','null'])assert.equal(run(`sessionLimit(${v},'fa')`),10);
});

test('study uses available meaning or examples and deduplicates identical content', () => {
  const result = run(`uniqueStudyWords([
    {w:'die Probe',fa:'نمونه',l:'A'},
    {w:' DIE PROBE ',fa:'نمونه',l:'B'},
    {w:'die Probe',en:'test',l:'B'},
    {w:'lernen',ex:'Wir lernen.',l:'A'},
    {w:'leer',l:'A'},
    {w:'',fa:'empty',l:'A'}
  ]).map(w=>w.w)`);
  assert.deepEqual(plain(result),['die Probe','die Probe','lernen']);
});

test('study session navigation, completion, and marks are independent', () => {
  const result=run(`(()=>{
    const x=makeStudySession([{w:'A'},{w:'B'}]);x.marked.add(0);x.viewed.add(0);x.revealed=true;
    moveStudy(x,-1);const clamped=x.index===0&&!x.revealed;
    moveStudy(x,1);const next=x.index===1&&!x.revealed;
    moveStudy(x,1);const done=x.done;
    moveStudy(x,-1);return {clamped,next,done,resumed:!x.done&&x.index===1,marked:x.marked.size,viewed:x.viewed.size};
  })()`);
  assert.deepEqual(plain(result),{clamped:true,next:true,done:true,resumed:true,marked:1,viewed:1});
  assert.equal(run('makeStudySession([{w:"C"}]).marked.size'),0);
});

test('pair pool removes ambiguous identical terms and meanings', () => {
  assert.deepEqual(plain(run(`uniquePairs([{w:'A',fa:'one'},{w:'a',fa:'two'},{w:'B',fa:'ONE'},{w:'C',fa:'three'},{w:'D',fa:''}]).map(w=>w.w)`)),['A','C']);
});

test('game pool applies selected lesson, eligibility, mistakes and due review without changing the game mode', () => {
  run(`words=[{w:'der Test',fa:'آزمون',l:'A'},{w:'die Probe',fa:'نمونه',l:'A'},{w:'lernen',fa:'یاد گرفتن',l:'A'},{w:'das Buch',fa:'کتاب',l:'B'}];
    selected=new Set(['A']);hist={'der test':{missed:true,due:0},'die probe':{missed:false,due:Date.now()+86400000},lernen:{missed:false,due:0}};mode='fa'`);
  run(`studyReviews={};
    for(const w of [words[0],words[2]])studyReviews[studyReviewKey(w,'fa','forward')]={};
    studyReviews[studyReviewKey(words[1],'fa','forward')]={};
    studyReviews[studyReviewKey(words[1],'fa','reverse')]={due:Date.now()+86400000}`);
  assert.equal(run("gamePool('article').length"),2);
  assert.equal(run('mode'),'fa');
  assert.equal(run("gamePool('review').length"),2);
  run('errorsOnly=true');
  assert.equal(run("gamePool('article').length"),1);
  assert.equal(run('mode'),'fa');
  run("selected.clear();errorsOnly=false");
  assert.equal(run("gamePool('fa').length"),0);
});

test('personal labels preserve level including B1+ without revealing filenames or textbook lesson numbers', () => {
  assert.equal(run("personalLessonLabel('Sicher_B1+_L07_copy · Wortschatz',0)"),'B1+ · Vocabulary 1');
  assert.equal(run("personalLessonLabel('Starten_wir_B1_L2 · Wortschatz',1)"),'B1 · Vocabulary 2');
  assert.equal(run("personalLessonLabel('Private notes',2)"),'Vocabulary 3');
  assert.equal(run("personalLessonLabel('Private notes',-1)"),'Vocabulary');
});

test('catalog labels are independent of stable keys and user labels remain available', () => {
  assert.equal(run("lessonLabel('legacy-key')"),'B2 · Synthetic topic');
  run("words=[{l:'Private B1_L7',sourceType:'personal'}];lessonLabels['Private B1_L7']='B1 · Reisen'");
  assert.equal(run("lessonLabel('Private B1_L7')"),'B1 · Reisen');
  assert.equal(run("lessonLabel('Sample')"),'Sample');
});

test('synthetic large pool remains capped at 100 cards and eight pairs', () => {
  const result=run(`(()=>{
    const entries=Array.from({length:20000},(_,i)=>({w:'Test '+i,fa:'معنی '+i,l:'A'}));
    const pool=entries.concat(entries);
    return {unique:uniqueStudyWords(pool).length,study:uniqueStudyWords(pool).slice(0,sessionLimit(100,'study')).length,pairs:uniquePairs(pool).slice(0,sessionLimit(100,'memory')).length}
  })()`);
  assert.deepEqual(plain(result),{unique:20000,study:100,pairs:8});
});

test('both translation directions use the selected field, including English-only words',()=>{
  const results=run(`(()=>{
    const word={w:'das Buch',en:'the book',fa:'کتاب'},english={w:'lernen',en:'to learn'},persian={w:'gehen',fa:'رفتن'};
    return [
      translationQuestion(word,'fa','en'),
      translationQuestion(word,'fa','fa'),
      translationQuestion(english,'de','en'),
      translationQuestion(english,'review','en'),
      translationQuestion(english,'type','en'),
      translationQuestion(persian,'fa','en'),
      translationQuestion(english,'fa','fa'),
      translationQuestion({w:'leer',en:'  '},'speed','en')
    ];
  })()`);
  assert.deepEqual(plain(results),[['das Buch','the book'],['das Buch','کتاب'],['to learn','lernen'],['to learn','lernen'],['to learn','lernen'],null,null,null]);
});

test('English memory and matching exclude missing translations and duplicate English meanings',()=>{
  const result=run(`uniquePairs([{w:'A',en:'one',fa:'الف'},{w:'B',en:'ONE',fa:'ب'},{w:'C',fa:'ج'},{w:'D',en:'two'}],'en').map(w=>w.w)`);
  assert.deepEqual(plain(result),['A','D']);
});

test('translation eligibility respects preference and does not change the active round language',()=>{
  run(`words=[{w:'A',en:'one',l:'A'},{w:'B',fa:'دو',l:'A'},{w:'C',en:'one',fa:'سه',l:'A'},{w:'D',en:'four',l:'B'}];
    selected=new Set(['A']);hist={};errorsOnly=false;translationLang='en';sessionTranslation='fa';mode='article'`);
  assert.equal(run("gamePool('fa').length"),2);
  assert.equal(run("gamePool('memory').length"),1);
  assert.equal(run("gamePool('de').length"),2);
  assert.equal(run('mode'),'article');
  assert.equal(run('sessionTranslation'),'fa');
  run("translationLang='fa'");
  assert.equal(run("gamePool('fa').length"),2);
  assert.equal(run("gamePool('memory').length"),2);
});

test('study and quiz flashcards never require Persian in English mode',()=>{
  assert.deepEqual(plain(run("studyDetails({w:'A',fa:'الف',en:'one',def:'D'},'en')")),['one','D']);
  assert.deepEqual(plain(run("studyDetails({w:'A',fa:'الف'},'en')")),[]);
  assert.deepEqual(plain(run("studyDetails({w:'A',fa:'الف',en:'one'},'fa')")),['الف','one']);
});

test('legacy journal entries retain Persian and new English rounds have distinct filter keys',()=>{
  assert.equal(run("journalModeKey({mode:'fa'})"),'fa|fa');
  assert.equal(run("journalModeKey({mode:'fa',translation:'en'})"),'fa|en');
  assert.equal(run("journalModeKey({mode:'match',translation:'en'})"),'match|en');
  assert.equal(run("journalModeKey({mode:'article',translation:'en'})"),'article');
  assert.equal(run("normalizeTranslation('invalid')"),'en');
});

test('actual question generator uses English for translation, flash quiz and not German-only exercises',()=>{
 const result=run(`(()=>{
   const w={w:'das Buch',en:'book',fa:'کتاب',def:'Ein Lesestoff',syn:'der Band'};
   sessionTranslation='en';mode='fa';const a=question(w);
   mode='de';const b=question(w);
   mode='flash';const c=question(w);
   mode='article';const d=question(w);
   mode='def';const e=question(w);
   return [a,b,c,d,e]
 })()`);
 assert.deepEqual(plain(result),[['das Buch','book'],['book','das Buch'],['das Buch','book\nEin Lesestoff\nder Band'],['Buch','das'],['Ein Lesestoff','das Buch']]);
});

test('manifest loading supports new levels without changing stored lesson keys and rejects mismatched metadata', async () => {
  const loader=html.split('\n').find(line=>line.startsWith('async function loadLessonLibrary('));
  const fixture=[
    {w:'Test',l:'stable-new-key',sourceType:'library',contentOrigin:'synthetic-independent'}
  ];
  const manifest={version:2,catalogueGeneration:'independent-v1',lessons:[{
    path:'B1/new.json',rightsStatus:'original-demo',contentOrigin:'synthetic-independent',count:1,lessonKey:'stable-new-key',level:'B1+',title:'Synthetic topic'
  }]};
  let refreshed=0, warnings=0;
  const ctx=vm.createContext({
    URL,location:{protocol:'http:',href:'http://localhost/'},console:{warn:()=>warnings++},
    fetch:async url=>({ok:true,json:async()=>url.pathname.endsWith('manifest.json')?manifest:fixture}),
    refresh:()=>refreshed++, applyEdits:x=>x, read:()=>({})
  });
  vm.runInContext("let libraryCatalog=new Map(), readyWords=[], words=[{l:'private',sourceType:'personal'}];"+loader,ctx);
  await vm.runInContext('loadLessonLibrary()',ctx);
  assert.equal(refreshed,1);
  assert.equal(vm.runInContext("libraryCatalog.get('stable-new-key').level",ctx),'B1+');
  assert.equal(vm.runInContext('words[0].l',ctx),'private');
  assert.equal(vm.runInContext('readyWords[0].l',ctx),'stable-new-key');
  manifest.lessons[0]={...manifest.lessons[0],lessonKey:'incorrect'};
  await vm.runInContext('loadLessonLibrary()',ctx);
  assert.equal(warnings,1);
  assert.equal(refreshed,1);
  assert.equal(vm.runInContext("libraryCatalog.get('stable-new-key').title",ctx),'Synthetic topic');
  manifest.lessons[0].lessonKey='stable-new-key';
  delete manifest.catalogueGeneration;
  await vm.runInContext('loadLessonLibrary()',ctx);
  assert.equal(warnings,2);assert.equal(refreshed,1);
  manifest.catalogueGeneration='independent-v1';
  fixture[0].contentOrigin='old-catalogue';
  await vm.runInContext('loadLessonLibrary()',ctx);
  assert.equal(warnings,3);assert.equal(refreshed,1);

});

test('review-only catalogue requires explicit review metadata and rejects mixed statuses',async()=>{
  const loader=html.split('\n').find(line=>line.startsWith('async function loadLessonLibrary('));
  const fixture=[{w:'Synthetic',l:'review-key',sourceType:'library'}];
  const manifest={version:2,lessons:[{
    path:'B2/synthetic.json',rightsStatus:'reviewed-candidate',count:1,lessonKey:'review-key',level:'B2',title:'Synthetic topic'
  }]};
  let refreshed=0,warnings=0;
  const ctx=vm.createContext({
    URL,location:{protocol:'http:',href:'http://localhost/'},console:{warn:()=>warnings++},
    fetch:async url=>({ok:true,json:async()=>url.pathname.endsWith('manifest.json')?manifest:fixture}),
    refresh:()=>refreshed++, applyEdits:x=>x, read:()=>({})
  });
  vm.runInContext("let libraryCatalog=new Map(), readyWords=[], words=[{l:'private',sourceType:'personal'}];"+loader,ctx);
  await vm.runInContext('loadLessonLibrary()',ctx);
  assert.equal(warnings,1);assert.equal(refreshed,0);
  manifest.releaseStatus='local-review-candidate';manifest.reviewRequired=true;
  await vm.runInContext('loadLessonLibrary()',ctx);
  assert.equal(refreshed,1);
  assert.equal(vm.runInContext('words[0].l',ctx),'private');
  manifest.lessons.push({...manifest.lessons[0],rightsStatus:'original-demo'});
  await vm.runInContext('loadLessonLibrary()',ctx);
  assert.equal(warnings,2);assert.equal(refreshed,1);
});

test('annotated headwords use existing verb forms without revealing conjugations in the prompt',()=>{
 const source=html.slice(html.indexOf('const verbBank='),html.indexOf('function question(w,target='));
 const ctx=vm.createContext({});
 vm.runInContext("const norm=s=>s.trim().toLowerCase();const $=()=>({value:'Perfekt'});"+source,ctx);
 const result=vm.runInContext("verbQuestion({w:'lernen (lernt, lernte, hat gelernt)',verbLemma:'lernen'})",ctx);
 assert.deepEqual(plain(result),['lernen · Perfekt · er / sie / es','hat gelernt']);
 for(const tense of ['Präsens','Präteritum','Perfekt']){
   const forms=vm.runInContext("verbForms({w:'Synthetic',verbLemma:'lernen'},"+JSON.stringify(tense)+")",ctx);
   assert.equal(forms.length,6);
 }
 assert.equal(vm.runInContext("verbForms({w:'unknown'},'Perfekt')",ctx),null);
});

test('verb lookup rejects inherited keys on the curated bank',()=>{
 const source=html.slice(html.indexOf('const verbBank='),html.indexOf('function question(w,target='));
 const ctx=vm.createContext({});
 vm.runInContext("const norm=s=>s.trim().toLowerCase();const $=()=>({value:'Perfekt'});"+source,ctx);
 for (const lemma of ['constructor','__proto__','toString']){
   assert.equal(vm.runInContext("verbForms({w:'lernen',verbLemma:"+JSON.stringify(lemma)+"},'Perfekt')",ctx),null);
 }
});
