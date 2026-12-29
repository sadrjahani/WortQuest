const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..');
const app=fs.readFileSync(path.join(root,'src/app.js'),'utf8'),css=fs.readFileSync(path.join(root,'src/styles.css'),'utf8'),template=fs.readFileSync(path.join(root,'src/template.html'),'utf8');
const policy=app.split('// BEGIN ACTIVITY HUB POLICIES')[1].split('// END ACTIVITY HUB POLICIES')[0];
const modeMarkup=template.split('<select id="mode">')[1].split('</select>')[0];
const modes=[...modeMarkup.matchAll(/<option value="([^"]+)">/g)].map(m=>m[1]);
const context=vm.createContext({});
vm.runInContext(policy,context);
const result=x=>JSON.parse(JSON.stringify(vm.runInContext(x,context)));
test('every one of the 25 activity IDs is routed exactly once',()=>{
 const groups=result('groups'),all=Object.values(groups).flat();
 assert.equal(all.length,25);assert.equal(new Set(all).size,25);
 assert.deepEqual([...all].sort(),[...modes].sort());
 assert.equal(Object.keys(groups).filter(g=>g!=='review').length,6);
 assert.deepEqual(groups.review,['review']);
});
test('availability uses the current pool, unique-pair minimum and due-review eligibility',()=>{
 const state=result("activityVisibility(m=>({fa:0,de:1,match:1,memory:2,review:0,verb:3})[m]||0)");
 assert.equal(state.fa,false);assert.equal(state.de,true);assert.equal(state.match,false);assert.equal(state.memory,true);assert.equal(state.review,false);assert.equal(state.verb,true);
 assert.deepEqual(result("visibleActivities('vocab',{de:true,def:true,syn:true,type:true,guess:true})"),['de','def','syn','type','guess']);
 assert.deepEqual(result("visibleActivities(null,{de:true})"),[]);
});
test('near-miss presentation does not turn an incorrect answer into a correct answer',()=>{
 assert.equal(result("practiceFeedbackKind(false,'Check the article')"),'near');
 assert.equal(result("practiceFeedbackKind(false,'')"),'again');
 assert.equal(result("practiceFeedbackKind(true,'ignored')"),'correct');
 assert.match(app,/finish\(ok,inp\.value,!ok&&typed\?nearHint/);
 assert.match(app,/logAnswer\(w,q,a,given\|\|reviewText\([^;]+,ok\);if\(ok\)score\+\+;record\(w,ok\)/);
});
test('the category chips and feedback text have readable contrast in light and dark',()=>{
 const section=css.split('/* Ruhig 1.10.5')[1],light=section.split('body.dark{')[0],dark=section.split('body.dark{')[1].split('}')[0];
 const token=(text,k)=>new RegExp('--'+k+':(#[0-9a-f]{6})','i').exec(text)?.[1];
 function luminance(hex){return [1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0)}
 function contrast(a,b){const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)}
 for(const theme of [light,dark]){
  for(const name of ['vocab','memory','grammar','connections','language','formation','review']){
   assert.ok(contrast(token(theme,'category-'+name+'-bg'),token(theme,'category-'+name+'-ink'))>=4.5,name);
  }
  assert.ok(contrast(token(theme,'brand'),token(theme,'button-ink'))>=4.5);
 }
 const old=css.split('/* Ruhig — shared semantic palette')[1];
 const oldLight=old.split('body.dark{')[0],oldDark=old.split('body.dark{')[1].split('}')[0];
 for(const [a,b] of [[oldLight,light],[oldDark,dark]]){
  assert.ok(contrast(token(a,'rate-again'),token(a,'error-ink'))>=4.5);
  assert.ok(contrast(token(a,'rate-good'),token(a,'success-ink'))>=4.5);
  assert.ok(contrast(token(a,'rate-hard'),token(b,'near-ink'))>=4.5);
 }
 assert.equal(token(light,'category-vocab-bg'),'#cad3ef');
 assert.equal(token(light,'category-review-bg'),'#e8c8d6');
 assert.match(section,/body\[data-focus=true\] \.ruhig-rail\{display:none\}/);
 assert.match(section,/@media\(max-width:700px\)\{#categories\{grid-template-columns:1fr/);
});
test('category-first renderer starts closed, opens only the clicked category, closes and switches without duplicates',()=>{
 class El{
  constructor(tag='div'){this.tag=tag;this.children=[];this.parent=null;this.dataset={};this.hidden=false;this.checked=false;this.open=false;this.className='';this.textContent='';this.attrs={}}
  append(...nodes){for(const node of nodes){assert.ok(node instanceof El);if(node.parent)node.parent.children=node.parent.children.filter(x=>x!==node);node.parent=this;this.children.push(node)}}
  replaceChildren(...nodes){for(const n of this.children)n.parent=null;this.children=[];this.append(...nodes)}
  setAttribute(k,v){this.attrs[k]=v}
  querySelectorAll(s){const out=[];const match=n=>s==='button[data-mode]'?n.tag==='button'&&n.dataset.mode:s.startsWith('.')?n.className.split(' ').includes(s.slice(1)):n.tag===s;const visit=n=>{for(const child of n.children){if(match(child))out.push(child);visit(child)}};visit(this);return out}
  querySelector(s){return this.querySelectorAll(s)[0]||null}
 }
 const elements={};const $=id=>elements[id]??(elements[id]=new El());
 for(const m of modes){const b=new El('button');b.dataset.mode=m;b.textContent=m;$('menu').append(b)}
 const original=$('menu').querySelectorAll('button[data-mode]');
 $('mode').value='fa';$('mode').selectedOptions=[{textContent:'German → English'}];
 let counts=Object.fromEntries(modes.map(m=>[m,4]));counts.review=0;
 const ctx=vm.createContext({$,document:{createElement:t=>new El(t)},gamePool:m=>Array(counts[m]||0),modeName:m=>m,categoryIcon:g=>new El('svg'),lang:'en'});
 const renderer=app.slice(app.indexOf('let openGroup=null;'),app.indexOf("$('quickReady').onclick="));
 ctx.highlight=()=>vm.runInContext('updatePicker()',ctx);
 vm.runInContext(policy+'\n'+app.slice(app.indexOf('function gameButtons(){'),app.indexOf('for(let [g,ms] of Object.entries(groups))for(let m of ms)'))+'\n'+renderer+'\nbuildPicker()',ctx);
 const category=g=>$('categories').children.find(b=>b.dataset.group===g);
 const visible=()=>$('menu').querySelectorAll('button[data-mode]').filter(b=>!b.hidden).map(b=>b.dataset.mode);
 assert.equal($('categories').children.filter(b=>!b.hidden).length,7);
 assert.equal(category('review').querySelector('small').textContent,'0 of 1 available');
 assert.equal($('menu').hidden,true);
 assert.deepEqual(visible(),[]);
 assert.equal($('start').hidden,true);
 assert.equal($('menu').querySelectorAll('button[data-mode]').length,25);
 category('vocab').onclick();
 assert.equal($('menu').hidden,false);
 assert.equal(category('vocab').attrs['aria-expanded'],'true');
 assert.deepEqual(visible(),result('groups.vocab'));
 assert.equal($('start').hidden,false);
 category('memory').onclick();
 assert.equal(category('vocab').attrs['aria-expanded'],'false');
 assert.deepEqual(visible(),['memory','match']);
 assert.equal($('start').hidden,true);
 $('mode').value='memory';vm.runInContext('updatePicker()',ctx);
 assert.equal($('start').hidden,false);
 category('memory').onclick();assert.equal($('menu').hidden,true);assert.deepEqual(visible(),[]);
 counts={fa:0,de:1,flash:1,memory:1,match:0,review:1};
 category('vocab').onclick();
 assert.deepEqual(visible(),result('groups.vocab'));
 assert.equal(category('memory').hidden,false);assert.equal(category('review').hidden,false);
 assert.equal($('categories').children.filter(c=>!c.hidden).length,7);
 assert.equal(category('vocab').querySelector('small').textContent,'2 of 10 available');
 assert.equal(original.find(b=>b.dataset.mode==='fa').dataset.available,'false');
 assert.match(original.find(b=>b.dataset.mode==='fa').textContent,/Not ready/);
 $('mode').value='fa';vm.runInContext('updatePicker()',ctx);
 assert.equal($('start').disabled,true);assert.equal($('suggestDemo').hidden,false);
 $('mode').value='de';vm.runInContext('updatePicker()',ctx);
 assert.equal($('start').disabled,false);
 category('memory').onclick();$('mode').value='memory';vm.runInContext('updatePicker()',ctx);
 assert.equal($('start').disabled,true);
 assert.match($('eligibility').textContent,/two distinct/);
 assert.equal(category('memory').querySelector('small').textContent,'0 of 2 available');
 category('review').onclick();$('mode').value='review';vm.runInContext('updatePicker()',ctx);
 assert.equal($('start').disabled,false);
 counts.review=0;vm.runInContext('updatePicker()',ctx);
 assert.deepEqual(visible(),['review']);assert.equal($('start').disabled,true);
 assert.match($('eligibility').textContent,/No words are due/);
 assert.equal($('suggestDemo').hidden,true);
 ctx.lang='de';vm.runInContext('buildPicker()',ctx);
 assert.equal(category('vocab').querySelector('strong').textContent,'Wortschatz');
 assert.equal(category('review').querySelector('small').textContent,'0 von 1 verfügbar');
 assert.deepEqual(visible(),['review']);
 assert.equal($('menu').querySelectorAll('button[data-mode]').length,25);
 assert.ok(original.every(b=>$('menu').querySelectorAll('button[data-mode]').includes(b)));
 counts={};vm.runInContext('updatePicker()',ctx);
 assert.equal($('menu').hidden,false);assert.deepEqual(visible(),['review']);
 assert.equal($('start').disabled,true);
 assert.equal($('categories').children.filter(c=>!c.hidden).length,7);
});
test('shared selection states use blue in both themes without changing category and correctness roles',()=>{
 const section=css.split('/* Ruhig 1.10.5')[1],light=section.split('body.dark{')[0],dark=section.split('body.dark{')[1].split('}')[0];
 const token=(text,k)=>new RegExp('--'+k+':(#[0-9a-f]{6})','i').exec(text)?.[1];
 function luminance(hex){return [1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0)}
 function contrast(a,b){const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)}
 for(const [theme,active,outline,brand,ink] of [[light,'#c3d7f5','#344e73','#3d4450','#2c333a'],[dark,'#354d6d','#c3d7f5','#c3d7f5','#eef3fb']]){
  assert.equal(token(theme,'nav-active'),active);
  assert.equal(token(theme,'selected'),outline);
  assert.equal(token(theme,'brand'),brand);
  assert.ok(contrast(active,ink)>=4.5);
  assert.ok(contrast(active,outline)>=3);
 }
 assert.doesNotMatch(css,/#menu button\.active\{[^}]*#176b70/);
 assert.match(section,/button\.activity-category\[aria-expanded=true\]\{border:2px solid var\(--selected\)/);
 assert.match(section,/button\[data-mode\]\.active\{[^}]*background:var\(--nav-active\)[^}]*border-color:var\(--selected\)[^}]*box-shadow:none/);
 assert.match(section,/#sourceTabs button\[aria-pressed=true\]\{background:var\(--nav-active\)/);
 assert.match(section,/\.lessonRow:has\(input:checked\)\{background:var\(--nav-active\)/);
 assert.equal(token(light,'category-grammar-bg'),'#c5dfc7');
 assert.equal(token(dark,'category-grammar-bg'),'#36533e');
 assert.match(template,/<rect width="48" height="48" rx="13" fill="#3d4450"/);
});

test('scheduled review uses the former Dusty Rose palette in both themes',()=>{
 assert.match(css,/--category-review-bg:#e8c8d6;--category-review-ink:#704057/);
 assert.match(css,/--category-review-bg:#5c4053;--category-review-ink:#f9ddea/);
 assert.match(css,/\.activity-category\[data-group=review\]\{--group-bg:var\(--category-review-bg\);--group-ink:var\(--category-review-ink\)\}/);
});
