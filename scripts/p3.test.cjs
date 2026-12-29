const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const c=vm.createContext({});
vm.runInContext(html.split('// BEGIN P3 POLICIES')[1].split('// END P3 POLICIES')[0],c);
const run=x=>JSON.parse(vm.runInContext(`JSON.stringify(${x})`,c));

test('imports Anki text and quoted CSV',()=>{
  const anki=run(`wordsFromRows(parseDelimited('#separator:tab\\n<b>der Test</b>\\ttest\\nlernen\\tیاد گرفتن'),'a')`);
  assert.deepEqual(anki.map(w=>[w.w,w.en,w.fa]),[['der Test','test',''],['lernen','','یاد گرفتن']]);
  const csv=run(`wordsFromRows(parseDelimited('Deutsch,English,Beispiel\\n"gut, sehr",good,"Er sagt ""ja""."\\nleer,,'),'b')`);
  assert.deepEqual(csv.map(w=>[w.w,w.en,w.ex]),[['gut, sehr','good','Er sagt "ja".']]);
});

test('counts recognised, produced and due cards',()=>{
  const out=run(`memoryStats([{w:'a'},{w:'b'}],{'a|forward':{state:2,due:1},'a|reverse':{state:1,due:200},'b|forward':{state:2,due:9e9}},'en',100,(w,t,d)=>w.w+'|'+d)`);
  assert.deepEqual(out,{recognise:2,produce:0,today:1,tomorrow:1});
});
