const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'..');
const app=fs.readFileSync(path.join(root,'src/app.js'),'utf8'),css=fs.readFileSync(path.join(root,'src/styles.css'),'utf8'),html=fs.readFileSync(path.join(root,'src/template.html'),'utf8');
test('Ruhig cues are explicit articles or an explicit plural field, not inferred words',()=>{
 const policy=app.split('// BEGIN RUHIG CUE POLICIES')[1].split('// END RUHIG CUE POLICIES')[0];
 const ctx=vm.createContext({});vm.runInContext(policy,ctx);
 for(const [value,plural,want] of [['der Tisch',false,'der'],['die Probe',false,'die'],['das Buch',false,'das'],['  Der Test  ',false,'der'],['Bücher',true,'plural'],['',true,''],['beachten',false,''],['Die',false,''],[null,false,'']]){
   assert.equal(vm.runInContext('grammarCue('+JSON.stringify(value)+','+plural+')',ctx),want);
 }
});
test('Ruhig palette, shape redundancy, and real progress panel are present',()=>{
 const theme=css.split('/* Ruhig — shared semantic palette')[1];
 for(const value of ['#4683f2','#e8548c','#22a063','#c8620f','#eaf1fb','#ffffff','#dbe7f8','#c3d7f5','#2c333a','#59646a','#dce4f0','#cbd8ec','#94a6c2','#f6dada','#f0ead2','#d3eadb'])assert.ok(theme.includes(value),value);
 assert.match(theme,/grid-template-columns:230px minmax\(0,1fr\) 240px/);
 assert.match(theme,/\[data-gender="die"\]::before\{border-radius:50%\}/);
 assert.match(theme,/\[data-gender="das"\]::before\{clip-path:polygon/);
 assert.match(theme,/\[data-gender="plural"\]::before\{transform:rotate\(45deg\)/);
 assert.match(theme,/--radius-control:14px/);assert.match(theme,/--radius-card:22px/);
 assert.match(html,/id="ruhigNewProgress" value="0" max="10"/);
 assert.match(app,/Number\(todayIntroduced\(\)\)/);
 assert.match(app,/activity\[localDay\(\)\]\?\.attempts/);
 assert.match(html,/class="study-controls"/);
});
