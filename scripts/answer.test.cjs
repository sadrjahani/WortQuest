const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const policies=html.split('// BEGIN ANSWER POLICIES')[1].split('// END ANSWER POLICIES')[0];
const context=vm.createContext({});
vm.runInContext("const norm=s=>s.trim().normalize('NFC').toLowerCase().replace(/\\s+/g,' ');\n"+policies,context);
const {nextGameReview,isCorrectTyped,wordClass,pickDistractors}=context;
const day=86400000,now=1000000000;

test('early correct answers do not advance the schedule',()=>{
  const first=nextGameReview(undefined,true,now);
  const again=nextGameReview(first,true,now+60000);
  assert.equal(again.streak,1);
  assert.equal(again.due,first.due);
  assert.equal(again.attempts,2);
  assert.equal(nextGameReview(first,true,first.due).due,first.due+2*day);
  assert.equal(nextGameReview(first,false,now).streak,0);
});

test('typed answers ignore grammar notation but not real mistakes',()=>{
  for(const [given,answer] of [
    ['der Ausweis','der Ausweis, -e'],
    ['sich mit versöhnen','sich mit + Dat. versöhnen'],
    ['erwähnen','jdn. / etw. erwähnen'],
    ['die Nutzerin','der Nutzer, Nutzer / die Nutzerin, Nutzerinnen'],
    ['die Bekannte','der/die Bekannte, Pl. die Bekannten'],
    ['ein Praktikum absolvieren','ein Praktikum machen / absolvieren'],
    ['sowohl als auch','sowohl … als auch …'],
  ])assert.equal(isCorrectTyped(given,[answer]),true,given);
  for(const [given,answer] of [
    ['die Ausweis','der Ausweis, -e'],
    ['sich versöhnen','sich mit + Dat. versöhnen'],
    ['absolvieren','ein Praktikum machen / absolvieren'],
    ['','etw. äußern'],
  ])assert.equal(isCorrectTyped(given,[answer]),false,given);
});

test('wrong options prefer the same word class and lesson',()=>{
  assert.equal(wordClass({w:'sich mit + Dat. versöhnen'}),'verb');
  assert.equal(wordClass({w:'der/die Bekannte'}),'noun');
  const c=(value,kind,lesson)=>({value,kind,lesson});
  const choices=[c('n1','noun','A'),c('n2','noun','A'),c('n3','noun','B'),c('v1','verb','A'),c('ok','noun','A')];
  const result=pickDistractors({w:'der Ausweis',l:'A'},'ok',choices,x=>x);
  assert.deepEqual(Array.from(result),['n1','n2','n3']);
});
