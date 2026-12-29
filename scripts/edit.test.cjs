const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const context=vm.createContext({});
vm.runInContext(html.split('// BEGIN EDIT POLICIES')[1].split('// END EDIT POLICIES')[0]+
  "\nconst keyFor=(w,t,d)=>[t,d,w.w,w[t]||''].join('|');",context);
const run=x=>JSON.parse(vm.runInContext(`JSON.stringify(${x})`,context));

test('editing a meaning moves its card and can be undone',()=>{
  const out=run(`(()=>{const w={id:'x',w:'die Probe',en:'sample'},edits={},r={'en|forward|die Probe|sample':{n:1}};
    editWord(w,{en:'rehearsal'},edits,r,keyFor);const moved=Object.keys(r),fresh=applyEdits([{id:'x',w:'die Probe',en:'sample'}],edits)[0].en;
    editWord(w,edits.x.original,edits,r,keyFor);return [moved,fresh,Object.keys(r),Object.keys(edits).length,w.en]})()`);
  assert.deepEqual(out,[['en|forward|die Probe|rehearsal'],'rehearsal',['en|forward|die Probe|sample'],0,'sample']);
});

test('search ranks the headword first and accepts Arabic letter forms',()=>{
  const list="[{w:'die Probe',en:'sample'},{w:'proben',en:'rehearse'},{w:'der Test',en:'probe',fa:'آزمایشی'}]";
  assert.deepEqual(run(`searchWords(${list},'prob',5).map(w=>w.w)`),['die Probe','proben','der Test']);
  assert.deepEqual(run(`searchWords(${list},'آزمايشي',5).map(w=>w.w)`),['der Test']);
  assert.deepEqual(run(`searchWords(${list},'p',5)`),[]);
});

test('hardest words are the forgotten and difficult ones',()=>{
  const out=run(`hardestWords([{w:'a'},{w:'b'},{w:'c'},{w:'d'}],{
    'en|forward|a|':{lapses:0,rating:'again',difficulty:5},'en|forward|b|':{lapses:2,rating:'good',difficulty:6},
    'en|forward|c|':{lapses:0,rating:'good',difficulty:3}},'en',10,keyFor).map(w=>w.w)`);
  assert.deepEqual(out,['b','a']);
});
