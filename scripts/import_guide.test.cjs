const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const policy=html.split('// BEGIN IMPORT GUIDE')[1].split('// END IMPORT GUIDE')[0];
const expected=['Deutsch Wort','Definition','Synonym','Beispiel','معنی فارسی','English','Tag'];
function setup({clipboard,legacyCopy=false}={}){
 const elements=new Map(),events=[],downloads=[];
 function el(tag='div'){return {tag,children:[],handlers:{},value:'',textContent:'',dir:'',append(...x){this.children.push(...x)},replaceChildren(...x){this.children=x},addEventListener(k,f){this.handlers[k]=f},click(){if(this.tag==='a')downloads.push({name:this.download,href:this.href});else events.push('choose')},remove(){},focus(){this.focused=true},select(){this.selected=true},setSelectionRange(a,b){this.selection=[a,b]}}}
 const document={createElement:tag=>el(tag),body:el('body'),execCommand:()=>legacyCopy};
 const context=vm.createContext({document,navigator:clipboard?{clipboard}:{},atob,Uint8Array,Blob,URL:{createObjectURL:blob=>{events.push(blob);return 'blob:local'},revokeObjectURL:()=>{}},setTimeout:fn=>fn(),$:id=>{if(!elements.has(id))elements.set(id,el());return elements.get(id)}});
 vm.runInContext('let lang="en";'+policy,context);const run=expr=>vm.runInContext(expr,context);
 return {run,elements,events,downloads};
}
test('exact seven headers, all three prompt languages, fallback and optional exercise contract',()=>{
 const {run}=setup();
 assert.deepEqual(Array.from(run('importGuideRows.map(r=>r[0])')),expected);
 for(const lang of ['fa','de','en']){
  const p=run('importPromptFor('+JSON.stringify(lang)+')');
  assert.ok(p.includes(expected.join(' | ')));assert.ok(p.includes('.xlsx'));
  for(const token of ['Nomen-Verb-Verbindung','Präposition','Wortfamilie','Korrektur','eine Frage | stellen','Ich warte _____ den Bus. | auf'])assert.ok(p.includes(token),token);
 }
 assert.equal(run('importPromptFor("xx")'),run('importPromptFor("en")'));
});
test('offline template matches the public example byte for byte',()=>{
 const {run}=setup();
 assert.deepEqual(Buffer.from(run('importTemplateBytes()')),fs.readFileSync(path.join(root,'examples','WortQuest-Vocabulary-Template.xlsx')));
});
test('guide initializes independently, language switch updates prompt, existing upload opens',()=>{
 const {run,elements,events,downloads}=setup();
 run('initializeImportGuide()');
 assert.equal(elements.get('importColumns').children.length,14);
 assert.equal(elements.get('advancedImportFields').children.length,16);
 assert.equal(elements.get('importGuideTitle').textContent,'Create your own vocabulary file');
 run('lang="fa";importGuideLabels()');assert.equal(elements.get('importPrompt').dir,'rtl');
 assert.equal(elements.get('importPrompt').value,run('importPromptFor("fa")'));
 run('lang="de";importGuideLabels()');assert.equal(elements.get('importPrompt').dir,'ltr');
 assert.equal(elements.get('importGuideTitle').textContent,'Eigene Wortschatzdatei erstellen');
 elements.get('importGuideChoose').handlers.click();assert.equal(elements.get('library').open,true);assert.equal(events[0],'choose');
 elements.get('downloadVocabularyTemplate').handlers.click();elements.get('downloadImportPrompt').handlers.click();
 assert.deepEqual(downloads.map(d=>d.name),['WortQuest-Vocabulary-Template.xlsx','WortQuest-Excel-Prompt-de.txt']);
});
test('copy confirms success only when clipboard reports success',async()=>{
 let captured;const {run,elements}=setup({clipboard:{writeText:async s=>{captured=s}}});
 run('initializeImportGuide()');await run('copyVocabularyPrompt()');
 assert.equal(captured,run('importPromptFor("en")'));assert.equal(elements.get('importGuideStatus').textContent,'Prompt copied.');
});
test('denied or unavailable clipboard selects the full prompt for manual copying',async()=>{
 const {run,elements}=setup({clipboard:{writeText:async()=>{throw Error('denied')}}});
 run('initializeImportGuide()');await run('copyVocabularyPrompt()');
 assert.equal(elements.get('importPrompt').selected,true);assert.equal(elements.get('importGuideStatus').textContent,'Text selected. Copy it manually or download the prompt.');
});
test('guide is collapsed by default and the prompt has a label and is read-only',()=>{
 assert.ok(html.includes('<details id="importGuide">'));
 assert.ok(html.includes('<textarea id="importPrompt" readonly rows="8" aria-labelledby="importPromptTitle"'));
});
