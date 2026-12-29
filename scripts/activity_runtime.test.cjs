const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const section=name=>html.split('// BEGIN '+name+' POLICIES')[1].split('// END '+name+' POLICIES')[0];
const take=(from,to)=>html.slice(html.indexOf(from),html.indexOf(to,html.indexOf(from)));
// Load the actual question generator AND its actual helper declarations from the assembled app.
// A mock gamePool that returns counts would not catch undefined grammar helpers.
const context=vm.createContext({});
vm.runInContext(`
const norm=s=>String(s||'').trim().normalize('NFC').toLowerCase().replace(/\\s+/g,' ');
const base=w=>w.w.replace(/^(der|die|das)\\s+/i,'').split(/[,;(]/)[0].trim();
const shuffle=a=>[...a];const tr=s=>s;const key=w=>norm(w.w);
const $=id=>id==='verbTense'?{value:'Präsens'}:{checked:false};
let words=[],mode='fa',sessionTranslation='en',translationLang='en',selected=new Set(['synthetic']),hist={},studyReviews={};
const eligibleLesson=w=>selected.has(w.l);
const dueForRecall=()=>false;
`+section('SESSION')+'\n'+take('const knownNVV=','let sessionAnswers=')+'\n'+take('function gamePool(game){','function studyPool(){')+'\n'+section('ACTIVITY HUB'),context);
const run=s=>vm.runInContext(s,context);const plain=x=>JSON.parse(JSON.stringify(x));
test('regression: all 25 real question paths execute on a nonempty selected set in both languages',()=>{
 run(`words=[{w:'der Test',l:'synthetic',en:'test',fa:'آزمون',plural:'Tests',def:'eine Probe',syn:'die Probe',ant:'Gegenteil',ex:'Der Test beginnt morgen.',family:'testen',error:'Der Test beginnen.',correction:'Der Test beginnt.',coll:'einen Test|machen',nvv:'eine Frage|stellen',prep:'auf den Test warten|auf'},
 {w:'lernen',l:'synthetic',en:'learn',fa:'یاد گرفتن',ex:'Wir lernen heute.'}];`);
 for(const target of ['en','fa']){
  const available=plain(run(`translationLang='${target}';activityVisibility(m=>gamePool(m).length)`));
  assert.equal(Object.keys(available).length,25);
  for(const name of ['flash','fa','de','def','syn','ant','type','guess','listen','speed','memory','match','article','plural','verb','prep','adj','coll','nvv','sentence','error','blank','family','scramble'])assert.equal(available[name],true,name);
  assert.equal(available.review,false);assert.equal(run('mode'),'fa');
 }
});
test('plural and word-family questions accept explicit metadata, preserve legacy full plurals and skip missing fields',()=>{
 assert.deepEqual(plain(run("pluralPair({w:'der Test',plural:'Tests'})")),['der Test','Tests']);
 assert.deepEqual(plain(run("pluralPair({w:'die Probe, die Proben'})")),['die Probe','die Proben']);
 assert.equal(run("pluralPair({w:'die Probe',plural:'  '})"),null);
 assert.equal(run("pluralPair({w:'lernen'})"),null);
 assert.deepEqual(plain(run("familyPair({w:'lernen',family:'das Lernen'})")),['lernen','das Lernen']);
 assert.equal(run("familyPair({w:'lernen',family:' '})"),null);
});
test('eligible activity refresh runs on all bundled public entries without exceptions',()=>{
 // Structural/runtime check of the shipped catalogue; assertions about question logic above use synthetic fixtures.
 run('words='+html.match(/^let readyWords=(\[.*?\]);/m)[1]+';selected=new Set(words.map(w=>w.l));translationLang="en"');
 const available=plain(run('activityVisibility(m=>gamePool(m).length)'));
 assert.equal(Object.keys(available).length,25);
 for(const group of ['vocab','memory','grammar','connections','language','formation'])assert.ok(run(`groups.${group}.some(m=>gamePool(m).length>=(${JSON.stringify(group)}==='memory'?2:1))`),group);
});
