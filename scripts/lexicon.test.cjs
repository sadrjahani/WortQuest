const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const library=path.join(__dirname,'../data/library');
const manifest=JSON.parse(fs.readFileSync(path.join(library,'manifest.json'),'utf8'));
const words=manifest.lessons.flatMap(l=>JSON.parse(fs.readFileSync(path.join(library,l.path),'utf8')));
const find=text=>words.find(w=>w.w.includes(text));

test('verb forms are complete and separable verbs are labelled',()=>{
  for(const w of words.filter(w=>w.forms))for(const key of ['present','past','participle'])assert.ok(w.forms[key],w.w);
  const separable=find('teilnehmen');
  assert.ok(separable.grammar.includes('trennbares Verb'));
  assert.equal(separable.forms.present,'nimmt teil');
  for(const w of words.filter(w=>/überweisen$/.test(w.w)))assert.ok(!(w.grammar||[]).includes('trennbares Verb'),w.w);
});

test('structured plurals are bare words and articles match the headword',()=>{
  for(const w of words){
    if(w.plural)assert.match(w.plural,/^[A-ZÄÖÜ][\wäöüÄÖÜß-]*$/,w.w);
    if(w.article)assert.ok(w.w.startsWith(w.article),w.w);
  }
});
