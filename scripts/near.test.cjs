const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const block=name=>html.split(`// BEGIN ${name} POLICIES`)[1].split(`// END ${name} POLICIES`)[0];
const context=vm.createContext({});
vm.runInContext("const norm=s=>s.trim().normalize('NFC').toLowerCase().replace(/\\s+/g,' ');\n"+block('ANSWER')+block('NEAR'),context);

test('near answers are explained, exact and distant ones are not',()=>{
  const kind=(given,answer)=>context.nearKind(given,[answer]);
  assert.equal(kind('die Ausweis','der Ausweis, -e'),'article');
  assert.equal(kind('uberzeugen','überzeugen'),'letter');
  assert.equal(kind('verstehne','verstehen'),'letter');
  assert.equal(kind('der Ausweis','der Ausweis, -e'),null);
  assert.equal(kind('lernen','überzeugen'),null);
  assert.equal(kind('','überzeugen'),null);
});
