const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const context=vm.createContext({});
vm.runInContext("const norm=s=>s.trim().normalize('NFC').toLowerCase().replace(/\\s+/g,' ');\n"+html.split('// BEGIN SENTENCE POLICIES')[1].split('// END SENTENCE POLICIES')[0],context);

test('only the example order and the adverb swap are accepted',()=>{
  const ok=context.acceptsOrder;
  assert.equal(ok('ich gehe heute ins Kino','Heute gehe ich ins Kino.'),true);
  assert.equal(ok('Heute gehe ich ins Kino','Ich gehe heute ins Kino.'),true);
  assert.equal(ok('heute ich gehe ins Kino','Ich gehe heute ins Kino.'),false);
  assert.equal(ok('ins Kino gehe ich heute','Heute gehe ich ins Kino.'),false);
});
