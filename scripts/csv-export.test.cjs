const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = fs.readFileSync(path.join(__dirname,'..','app.js'),'utf8');
const end = source.indexOf('\nconst $=');
assert.ok(end > 0, 'expected CSV helper before DOM initialization');
const ctx = vm.createContext({});
vm.runInContext(source.slice(0,end),ctx);
const cases = [
['normal','"normal"'],['=1+2','"Text: =1+2"'],[' +1','"Text:  +1"'],
['-2','"Text: -2"'],['@foo','"Text: @foo"'],['\tword','"Text: \tword"'],
['\nword','"Text: \nword"'],['\rword','"Text: \rword"'],['＝1','"Text: ＝1"'],
['\uFEFF@foo','"Text: \uFEFF@foo"'],['a","=1','"a"",""=1"'],
[null,'""'],[2.5,'"2.5"'],['A, B','"A, B"'],['  normal','"  normal"']
];
cases.forEach(([input,expected],i)=>test('CSV cell '+i,()=>assert.equal(ctx.csvCell(input),expected)));
test('export invokes helper',()=>assert.ok(source.includes('let quote=csvCell,s=')));
