const assert = require('node:assert/strict');
const {test} = require('node:test');
const fs = require('node:fs');
const source = fs.readFileSync(require('node:path').join(__dirname,'../app.js'),'utf8');
const expr = source.slice(source.indexOf('let quote=s=>')+10,source.indexOf(',s=[cols.join'));
const quote = new Function('return ('+expr+')')();
const cases = [
 ['normal','"normal"'],['=1+1',"\"'=1+1\""],[' +1',"\"' +1\""],['-1',"\"'-1\""],['@x',"\"'@x\""],
 ['\ttext',"\"'\ttext\""],['\ntext',"\"'\ntext\""],['a"b','"a""b"'],[0,'"0"'],[null,'""'],['\uFEFF=foo',"\"'\uFEFF=foo\""]
];
for(const [input,expected] of cases) test('CSV cell '+JSON.stringify(input),()=>assert.equal(quote(input),expected));
test('app parses',()=>assert.doesNotThrow(()=>new Function(source)));
