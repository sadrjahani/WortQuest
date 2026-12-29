const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const block=name=>html.split(`// BEGIN ${name} POLICIES`)[1].split(`// END ${name} POLICIES`)[0];
const c=vm.createContext({});
vm.runInContext("const studyReviewKey=(w,t,d)=>d+':'+w.w;\n"+block('TODAY'),c);
const run=x=>JSON.parse(vm.runInContext(`JSON.stringify(${x})`,c));

test('today puts due cards first and limits new words',()=>{
  const out=run(`buildTodayPlan([{w:'a'},{w:'b'},{w:'c'},{w:'d'},{w:'e'},{w:'f'}],{
    'forward:a':{due:5},'reverse:b':{due:1},'forward:c':{due:999,state:2,last:999},'forward:d':{due:999999999,state:2,last:0}},'en',100000000,1,x=>x)
    .map(x=>x.word.w+':'+x.kind)`);
  assert.deepEqual(out,['b:type','a:choose','c:choose','d:type','e:intro']);
});

test('requeue and cloze',()=>{
  assert.deepEqual(run("(()=>{const q=[1,2,3,4,5];requeue(q,0,9,3);return q})()"),[1,2,3,4,9,5]);
  assert.equal(run("clozeText({w:'der Ausweis, -e',ex:'Der Ausweis fehlt.'})"),'Der _____ fehlt.');
  assert.equal(run("clozeText({w:'teilnehmen',ex:'Er nimmt teil.'})"),null);
});
