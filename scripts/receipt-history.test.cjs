const test=require('node:test');
const assert=require('node:assert/strict');
const {csvCell,appendReceipt}=require('../receipt-history.js');
const valid={"yard":" Yard ","metal":"Copper","weight":"2","paid":"3","date":"2026-12-09"};
function reject(input){try{appendReceipt([],input,"b");return false}catch{return true}}
test("preserve old history",()=>assert.ok((()=>appendReceipt([{id:"a",date:"2026-12-01"}],valid,"b").length===2)()));
test("older entry retained",()=>assert.ok((()=>appendReceipt([{id:"a",date:"2026-12-10"}],valid,"b")[0].id==="a")()));
test("no input mutation",()=>assert.ok((()=>{const a=Object.freeze([{id:"a"}]);appendReceipt(a,valid,"b");return a.length===1})()));
test("trim yard",()=>assert.ok((()=>appendReceipt([],valid,"b")[0].yard==="Yard")()));
test("zero paid allowed",()=>assert.ok((()=>appendReceipt([],{...valid,paid:"0"},"b")[0].paid===0)()));
test("blank paid rejected",()=>assert.ok((()=>reject({...valid,paid:""}))()));
test("infinite weight rejected",()=>assert.ok((()=>reject({...valid,weight:"Infinity"}))()));
test("zero weight rejected",()=>assert.ok((()=>reject({...valid,weight:"0"}))()));
test("impossible date rejected",()=>assert.ok((()=>reject({...valid,date:"2026-02-30"}))()));
test("formula neutralized",()=>assert.ok((()=>csvCell("=1+1")==="\"'=1+1\"")()));
test("leading spaces formula",()=>assert.ok((()=>csvCell("  @SUM(A1)")==="\"'  @SUM(A1)\"")()));
test("quoted text",()=>assert.ok((()=>csvCell('a"b')==='"a""b"')()));
test("ordinary number",()=>assert.ok((()=>csvCell(3)==='"3"')()));
test("tab prefix",()=>assert.ok((()=>csvCell("\ttext")==="\"'\ttext\"")()));
