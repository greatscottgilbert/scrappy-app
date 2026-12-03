// Run with node --test receipt-history.test.cjs from repository root.
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const src=fs.readFileSync(__dirname+'/app.js','utf8');
const start=src.indexOf("let p=Object.fromEntries(new FormData(e.target))");
const end=src.indexOf("$('photo').value='';",start);
const submit=new Function('e','FormData','prices','crypto','save','alert',src.slice(start,end)+';return prices');
function run(input,old=[],fail=false){let saved,alerts=[];const result=submit({target:input},class{constructor(o){return Object.entries(o)}},old,{randomUUID:()=> 'new-id'},(k,v)=>{if(fail)throw Error('full');saved=v},v=>alerts.push(v));return {result,saved,alerts}}
const valid={yard:' Yard ',metal:'Copper #1',weight:'3',paid:'12',date:'2026-10-20',reference:' ref '};
test('older receipt retained with reference',()=>{const old=[{date:'2026-11-01',yard:'Yard',metal:'Copper #1'}];let r=run(valid,old);assert.equal(r.saved.length,2);assert.equal(r.saved[1].reference,'ref');assert.equal(r.saved[1].yard,'Yard');assert.equal(old.length,1)});
test('storage failure retains input and does not mutate history',()=>{let old=[{id:'old'}];let r=run(valid,old,true);assert.equal(r.saved,undefined);assert.equal(old.length,1);assert.match(r.alerts[0],/retained/)});
test('nonfinite weight rejected',()=>{let r=run({...valid,weight:'Infinity'});assert.equal(r.saved,undefined);assert.equal(r.alerts.length,1)});
test('blank yard rejected',()=>{assert.equal(run({...valid,yard:'  '}).saved,undefined)});
test('CSV formula cells escaped',()=>{const q=src.match(/let quote=s=>\{.*?\},s=\[/s)[0];const quote=new Function(q.slice(0,-4)+';return quote;')();assert.equal(quote('=1+1'),"\"'=1+1\"");assert.equal(quote('  @SUM(A1)'),"\"'  @SUM(A1)\"");assert.equal(quote('normal'),'"normal"')});
