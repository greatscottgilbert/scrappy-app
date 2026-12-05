const assert = require('node:assert/strict');
const {test}=require('node:test');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const src=fs.readFileSync(path.join(__dirname,'..','app.js'),'utf8');
const start=src.indexOf('function quoteCsvCell('), end=src.indexOf('\nfunction exportData(',start);
assert.ok(start>=0 && end>start,'CSV helper missing');
const ctx={};vm.runInNewContext(src.slice(start,end),ctx);
const cases=[
 ['=1+1', '"\'=1+1"'], [' +1','"\' +1"'], ['-2','"\'-2"'], ['@SUM(A1)','"\'@SUM(A1)"'],
 ['\ttext','"\'\ttext"'],['\nhello','"\'\nhello"'],['\rhello','"\'\rhello"'],['\uFEFF=1','"\'\uFEFF=1"'],
 ['Vancouver, BC','"Vancouver, BC"'],['A "B"','"A ""B"""'],[0,'"0"'],[null,'""'],['Copper #1','"Copper #1"']
];
for(const [value,expected] of cases)test('CSV export '+JSON.stringify(value),()=>assert.equal(ctx.quoteCsvCell(value),expected));
test('actual exporter calls safe helper',()=>assert.ok(src.includes('let quote=quoteCsvCell,s=')));
