const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const policy=html.split('// BEGIN PRIVATE LIBRARY IMPORT')[1].split('// END PRIVATE LIBRARY IMPORT')[0];
const context=vm.createContext({});
vm.runInContext(`
const norm=s=>s.trim().normalize('NFC').toLowerCase().replace(/\\s+/g,' ');
const sourceOf=w=>w.sourceType;
const payload={format:'wortquest-private-library-v1',labels:{'B2-private-set':'B2 · Synthetic topic'},words:[
 {w:'die Probe',l:'B2-private-set',en:'sample',fa:'نمونه',nvv:'synthetic|pair',sourceType:'library',secret:'drop'},
 {w:'die Übung',l:'B2-private-set',def:'A synthetic definition'}
]};
`+policy,context);
const run=x=>vm.runInContext(x,context);
const plain=x=>JSON.parse(JSON.stringify(x));
test('private import keeps vocabulary fields and labels but always uses personal source',()=>{
 const x=plain(run('parsePrivateLibrary(payload)'));
 assert.equal(x.records.length,2);
 assert.equal(x.records[0].sourceType,'personal');
 assert.equal(x.records[0].nvv,'synthetic|pair');
 assert.equal(x.records[0].secret,undefined);
 assert.equal(x.labels['B2-private-set'],'B2 · Synthetic topic');
});
test('private import rejects backup payload, empty words, reserved keys and non-string fields',()=>{
 for(const bad of [
   "parsePrivateLibrary({words:payload.words,hist:{}})",
   "parsePrivateLibrary({...payload,words:[]})",
   "parsePrivateLibrary(payload,new Set(['B2-private-set']))",
   "parsePrivateLibrary({...payload,words:[{w:' ',l:'private'}]})",
   "parsePrivateLibrary({...payload,words:[{w:'x',l:'private',en:12}]})"
 ])assert.throws(()=>run(bad));
});
test('merging private sets leaves unrelated personal sets, public demo and practice records untouched',()=>{
 const result=plain(run(`(()=>{
  const previous=[{w:'demo',l:'demo-set',sourceType:'library'},{w:'practice',l:'example',sourceType:'practice'},{w:'old',l:'B2-private-set',sourceType:'personal'},{w:'other',l:'other',sourceType:'personal'}];
  const next=mergePersonalWords(previous,parsePrivateLibrary(payload).records);
  return [next.words.map(w=>w.w),[...next.selected],next.count]
 })()`));
 assert.deepEqual(result,[['demo','practice','other','die Probe','die Übung'],['B2-private-set'],2]);
});
test('repeated import is idempotent and removes only identical words in the same private set',()=>{
 const result=run(`(()=>{
  const a=parsePrivateLibrary(payload).records;
  const first=mergePersonalWords([],a.concat(a));
  const second=mergePersonalWords(first.words,a);
  return [first.words.length,second.words.length]
 })()`);
 assert.deepEqual(plain(result),[2,2]);
});

test('private import keeps optional verb lookup metadata and rejects non-string values',()=>{
  const parsed=plain(run("parsePrivateLibrary({...payload,words:[{w:'lernen (lernt)',l:'private',verbLemma:'lernen'}]})"));
  assert.equal(parsed.records[0].verbLemma,'lernen');
  assert.throws(()=>run("parsePrivateLibrary({...payload,words:[{w:'lernen',l:'private',verbLemma:123}]})"));
});
