const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');

const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const policy=html.split('// BEGIN VIEW POLICIES')[1].split('// END VIEW POLICIES')[0];
const controller=html.slice(html.indexOf('function hashView(){'),html.indexOf('function finishStudy(){'));
const context=vm.createContext({console});
vm.runInContext(`
const routes=['home','library','activities','learn practice','study','study-results','progress','game','results'];
const panels=routes.map(view=>({dataset:{view},hidden:true}));
const navButtons=['home','library','learn','practice','progress'].map(route=>({dataset:{route},attrs:{},setAttribute(k,v){this.attrs[k]=v},removeAttribute(k){delete this.attrs[k]}}));
const elements={mainNav:{hidden:false,querySelectorAll:()=>navButtons}};
const $=id=>elements[id]??(elements[id]={setAttribute(){},focus(){focused=id}});
const document={body:{dataset:{}},querySelectorAll:()=>[document.body,...panels]};
const window={scrollTo(){}};
let openGroup=null,focused='',choice=true,currentView='home',nextAfterLibrary='activities',gameActive=false,studySession=null,timer=null,round=0,locked=false,updates=0;
const words=[{}],eligibleLesson=()=>choice;
const location={hash:'#home'};
const writes=[],history={pushState(state,unused,url){location.hash=url;writes.push(['push',url])},replaceState(state,unused,url){location.hash=url;writes.push(['replace',url])}};
let allowLeave=true;
const confirm=()=>allowLeave,clearInterval=()=>{},reviewText=(f,e,d)=>e;
const highlight=()=>{},navigationLabels=()=>{},updateDashboard=()=>{updates++},drawJournal=()=>{},updateStudyProgress=()=>{},updateSessionControls=()=>{},gamePool=()=>[];
`+policy+controller,context);
const run=x=>vm.runInContext(x,context);
const plain=x=>JSON.parse(JSON.stringify(x));
const visible=()=>plain(run("panels.filter(p=>!p.hidden).map(p=>p.dataset.view)"));

test('public routes are explicit; transient deep links restore only setup',()=>{
 for(const r of ['home','library','activities','learn','practice','progress'])assert.equal(run(`resolveView('${r}',true)`),r);
 for(const [r,expected] of [['game','practice'],['results','practice'],['study','learn'],['study-results','learn'],['anything','home']])assert.equal(run(`resolveView('${r}',true)`),expected);
 assert.equal(run("resolveView('game',true,true)"),'game');
 assert.equal(run("resolveView('learn',false)"),'library');
 assert.equal(run("resolveView('practice',false)"),'library');
 assert.equal(run("resolveView('activities',false)"),'library');
 assert.equal(run("resolveView('results',false,true)"),'results');
});

test('one visible route at a time; library, activities, game configuration and focus are separate',()=>{
 run("activateView('home',{focus:false});navigate('library')");
 assert.deepEqual(visible(),['library']);
 run("navigate('activities')");assert.deepEqual(visible(),['activities']);
 run("navigate('learn')");assert.deepEqual(visible(),['learn practice']);assert.equal(run("navButtons[2].attrs['aria-current']"),'page');
 run("navigate('study',{internal:true})");assert.deepEqual(visible(),['study']);assert.equal(run('$("mainNav").hidden'),true);assert.equal(run('focused'),'studyTitle');
 run("navigate('study-results',{internal:true,replace:true})");assert.deepEqual(visible(),['study-results']);assert.equal(run('$("mainNav").hidden'),false);assert.equal(run('focused'),'studyResultTitle');
 run("navigate('practice');gameActive=true;navigate('game',{internal:true})");assert.deepEqual(visible(),['game']);
 run("gameActive=false;navigate('results',{internal:true,replace:true})");assert.deepEqual(visible(),['results']);assert.equal(run('focused'),'resultHeading');assert.equal(run("writes.at(-1)[0]"),'replace');
});

test('empty selection redirects to library with intended destination',()=>{
 run("navigate('home');choice=false;navigate('learn')");
 assert.equal(run('currentView'),'library');assert.equal(run('nextAfterLibrary'),'learn');
 assert.deepEqual(visible(),['library']);
 run("choice=true;navigate(nextAfterLibrary)");
 assert.equal(run('currentView'),'learn');
});

test('browser back cannot silently abandon an active session when canceled',()=>{
 run("navigate('practice');gameActive=true;navigate('game',{internal:true});allowLeave=false;location.hash='#practice';navigate('practice',{fromHistory:true})");
 assert.equal(run('currentView'),'game');assert.equal(run('gameActive'),true);assert.equal(run('location.hash'),'#game');assert.deepEqual(visible(),['game']);
 run("allowLeave=true;location.hash='#practice';navigate('practice',{fromHistory:true})");
 assert.equal(run('currentView'),'practice');assert.equal(run('gameActive'),false);assert.equal(run('locked'),true);
});

test('progress independently refreshes; setup route remains selected across transitions',()=>{
 run("navigate('library');navigate('progress')");
 assert.deepEqual(visible(),['progress']);assert.equal(run('updates'),1);assert.equal(run("navButtons[4].attrs['aria-current']"),'page');
 run("navigate('library')");assert.equal(run('choice'),true);
});

test('document contains all route panels and no repeated control IDs',()=>{
 const views=[...html.matchAll(/data-view="([^"]+)"/g)].map(m=>m[1]).filter(x=>routesInMarkup(x));
 function routesInMarkup(value){return ['home','library','activities','learn practice','study','study-results','progress','game','results'].includes(value)}
 assert.deepEqual([...new Set(views)].sort(),['home','library','activities','learn practice','study','study-results','progress','game','results'].sort());
 const ids=[...html.split('<script>')[0].matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
 assert.equal(new Set(ids).size,ids.length);
});
