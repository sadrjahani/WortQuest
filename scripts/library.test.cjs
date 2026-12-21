const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');

const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const policy=html.split('// BEGIN LIBRARY GROUP POLICIES')[1].split('// END LIBRARY GROUP POLICIES')[0];
const renderer=html.slice(html.indexOf('function libraryUI(){'),html.indexOf('\nfunction refresh(){'));
const context=vm.createContext({});
vm.runInContext(`
const entries=[
 {key:'one',label:'B2 · Synthetic topic · Nouns',count:3},
 {key:'two',label:' b2 · Synthetic  topic · Verbs ',count:4},
 {key:'three',label:'B1+ · Synthetic topic · Nouns',count:6},
 {key:'plain',label:'Vocabulary 1',count:2},
 {key:'four',label:'B2 · New topic · Phrases · Advanced',count:5}
];
const openLessonGroups=new Set(),libraryCatalog=new Map();
class El {
 constructor(tag){this.tag=tag;this.children=[];this.attrs={};this.dataset={};this.checked=false;this.indeterminate=false;this.hidden=false;this.textContent='';}
 append(...children){this.children.push(...children)}
 replaceChildren(...children){this.children=children;this.textContent=''}
 setAttribute(key,value){this.attrs[key]=value}
}
const elements={};
const $=id=>elements[id]??(elements[id]=new El('div'));
const document={createElement:tag=>new El(tag),createElementNS:(ns,tag)=>new El(tag)};
let source='library', lang='en', selected=new Set(['one']),updates=0;
let words=entries.flatMap(e=>Array.from({length:e.count},()=>({l:e.key,sourceType:'library'}))).concat([{l:'one',sourceType:'personal'}]);
const sourceOf=w=>w.sourceType,lessonLabel=l=>entries.find(e=>e.key===l).label;
const tr=t=>t==='واژه'?'words':t==='درس'?'lessons':t;
const persisted={};const save=(key,value)=>persisted[key]=value,highlight=()=>updates++;
const lessonLabels={};const refresh=()=>libraryUI();const prompt=()=>null,confirm=()=>false;
`+policy+renderer,context);
const run=x=>vm.runInContext(x,context);
const plain=x=>JSON.parse(JSON.stringify(x));

test('groups by level and theme, not pack order or lesson identity',()=>{
 const groups=plain(run("lessonGroups(entries,'library')"));
 assert.equal(groups.length,4);
 assert.equal(groups[0].title,'B2 · Synthetic topic');
 assert.deepEqual(groups[0].entries.map(x=>[x.key,x.shortLabel]),[['one','Nouns'],['two','Verbs']]);
 assert.equal(groups[1].title,'B1+ · Synthetic topic');
 assert.equal(groups[2].kind,'lesson');
 assert.equal(groups[3].entries[0].shortLabel,'Phrases · Advanced');
});
test('personal named groups work; practice and two-part labels stay independent',()=>{
 assert.equal(run("lessonGroups(entries,'personal')[0].kind"),'topic');
 assert.notEqual(run("lessonGroups(entries,'personal')[0].key"),run("lessonGroups(entries,'library')[0].key"));
 assert.equal(run("lessonGroups(entries,'practice').every(g=>g.kind==='lesson')"),true);
 assert.equal(run("lessonGroups([{label:'B2 · Vocabulary 1',key:'old',count:1}],'personal')[0].kind"),'lesson');
});
test('topic selection counts, selects and clears only its original leaf keys',()=>{
 const state=plain(run("topicSelection(lessonGroups(entries,'library')[0],new Set(['one']))"));
 assert.deepEqual(state,{count:1,total:2,words:3,totalWords:7,all:false,partial:true});
 assert.deepEqual(plain(run("(()=>{const chosen=new Set(['three']);const group=lessonGroups(entries,'library')[0];setTopicSelection(group,chosen,true);return [...chosen]})()")),['three','one','two']);
 assert.deepEqual(plain(run("(()=>{const chosen=new Set(['one','two','three']);setTopicSelection(lessonGroups(entries,'library')[0],chosen,false);return [...chosen]})()")),['three']);
});
test('collapsed card, independent expand, mixed state, cascading selection, saved leaf keys',()=>{
 run("libraryUI();var card=$('lessonList').children[0],head=card.children[0],toggle=head.children[0],parent=head.children[1].children[0],panel=card.children[1],leafCheck=panel.children[0].children[0].children[0]");
 assert.equal(run('panel.hidden'),true);
 assert.equal(run('parent.indeterminate'),true);
 assert.equal(run('parent.checked'),false);
 assert.equal(run('toggle.attrs["aria-expanded"]'),'false');
 run('toggle.onclick()');
 assert.equal(run('panel.hidden'),false);
 assert.deepEqual(plain(run('[...selected]')),['one']);
 run('parent.checked=true;parent.onchange()');
 assert.equal(run('parent.indeterminate'),false);
 assert.equal(run('parent.checked'),true);
 assert.equal(run('leafCheck.checked'),true);
 assert.deepEqual(plain(run('persisted.wq_selected')),['one','two']);
 assert.equal(run("$('selection').textContent"),'2 lessons · 7 words');
 run('leafCheck.checked=false;leafCheck.onchange()');
 assert.equal(run('parent.indeterminate'),true);
 assert.equal(run('parent.checked'),false);
 assert.deepEqual(plain(run('persisted.wq_selected')),['two']);
 assert.equal(run('panel.hidden'),false);
 assert.equal(run('updates'),2);
 run('toggle.onclick();libraryUI()');
 assert.equal(run("$('lessonList').children[0].children[1].hidden"),true);
});
test('source changes do not merge same-key vocabulary; localized controls remain labeled',()=>{
 run("source='personal';lang='de';libraryUI()");
 assert.equal(run("$('lessonList').children.length"),1);
 assert.equal(run("$('lessonList').children[0].children[0].children[1].children[1].textContent"),'Thema wählen');
 assert.equal(run("$('selection').textContent"),'0 lessons · 0 words');
 run("source='library';lang='fa';libraryUI()");
 assert.equal(run("$('lessonList').children[0].children[0].children[1].children[1].textContent"),'کل مبحث');
});

test('catalogue order is stable, display-only and leaves personal order unchanged',()=>{
 const result=plain(run("(()=>{const input=entries.map(e=>({...e,topicOrder:e.key==='four'?1:['one','two'].includes(e.key)?9:undefined}));const library=lessonGroups(input,'library');return {order:library.map(b=>b.title||b.entry.key),personal:lessonGroups(input,'personal').map(b=>b.title||b.entry.key),input:input.map(e=>e.key),leaves:library[1].entries.map(e=>e.key)}})()"));
 assert.deepEqual(result.order,['B2 · New topic','B2 · Synthetic topic','B1+ · Synthetic topic','plain']);
 assert.deepEqual(result.personal,['B2 · Synthetic topic','B1+ · Synthetic topic','plain','B2 · New topic']);
 assert.deepEqual(result.input,['one','two','three','plain','four']);
 assert.deepEqual(result.leaves,['one','two']);
});
test('renderer uses catalogue rank but preserves existing selection',()=>{
 run("source='library';lang='en';selected=new Set(['two']);libraryCatalog.set('four',{topicOrder:1});libraryCatalog.set('one',{topicOrder:9});libraryCatalog.set('two',{topicOrder:9});libraryUI()");
 assert.equal(run("$('lessonList').children[0].children[0].children[0].children[1].children[0].textContent"),'B2 · New topic');
 assert.deepEqual(plain(run('persisted.wq_selected')),['two']);
 assert.equal(run("$('lessonList').children[0].children[0].children[1].children[0].checked"),false);
 assert.equal(run("$('lessonList').children[1].children[0].children[1].children[0].indeterminate"),true);
});
