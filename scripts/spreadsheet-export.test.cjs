// Tests extract the exact helper used by the browser's export path.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const source=fs.readFileSync(require('node:path').join(__dirname,'../app.js'),'utf8');
const start=source.indexOf('function spreadsheetCell('),end=source.indexOf('\nfunction exportData(',start);
assert.ok(start>=0&&end>start);assert.ok(source.includes('let quote=spreadsheetCell,s='));
const quote=vm.runInNewContext(source.slice(start,end)+';spreadsheetCell');
for(const [name,value,expected] of [["ordinary","Capital Salvage","\"Capital Salvage\""],["equals","=1+1","\"'=1+1\""],["plus","+1","\"'+1\""],["minus","-3","\"'-3\""],["at","@SUM(1)","\"'@SUM(1)\""],["spaces","  =1","\"'  =1\""],["tab","\tword","\"'\tword\""],["newline","\nword","\"'\nword\""],["CR","\rword","\"'\rword\""],["BOM","﻿=1","\"'﻿=1\""],["fullwidth","＝1","\"'＝1\""],["comma","Yard, Inc","\"Yard, Inc\""],["quote","A \"B\"","\"A \"\"B\"\"\""],["numeric",1.65,"\"1.65\""],["null",null,"\"\""]]) test(name,()=>assert.equal(quote(value),expected));
