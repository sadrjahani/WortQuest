const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const context=vm.createContext({});
vm.runInContext(html.split('// BEGIN REGROUP POLICIES')[1].split('// END REGROUP POLICIES')[0],context);
const run=x=>JSON.parse(vm.runInContext(`JSON.stringify(${x})`,context));

test('saved section choices move to the new catalogue',()=>{
  const moves="{n1:{a:8,b:2},n2:{a:1,c:9},n3:{d:5}}";
  assert.deepEqual(run(`movedSelection(['a','personal'],${moves})`),['personal','n1']);
  assert.deepEqual(run(`movedSelection(['n3','personal'],${moves})`),['n3','personal']);
  assert.deepEqual(run(`movedSelection(['b'],${moves})`),['n1']);
});

test('removed sections map to their remaining topic without losing active or personal keys',()=>{
 const aliases="{oldCareer:'career',oldFamily:'people'}";
 assert.deepEqual(run(`reducedSelection(['oldCareer','career','oldFamily','my-list'],${aliases})`),['career','people','my-list']);
 assert.deepEqual(run(`reducedSelection([], ${aliases})`),[]);
});
