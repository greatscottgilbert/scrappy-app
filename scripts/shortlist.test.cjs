const {test}=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const source=fs.readFileSync(__dirname+'/../shortlist.js','utf8');
function load(initial,fail=false){
 let stored=initial;const alerts=[];
 const ctx=vm.createContext({localStorage:{getItem:()=>stored,setItem:(_,v)=>{if(fail)throw Error('quota');stored=v}},alert:m=>alerts.push(m),searchResults:[]});
 vm.runInContext(source,ctx);return {ctx,alerts,stored:()=>stored};
}
const plain=x=>JSON.parse(JSON.stringify(x));
for(const raw of ['null','42','{}','"string"','{bad'])test('invalid saved state '+raw,()=>assert.deepEqual(plain(load(raw).ctx.shortlistIds()),[]));
test('mixed values and duplicates are cleaned without changing valid ID types',()=>assert.deepEqual(plain(load('[1,"1",1,"",null,{},true,"ABC","ABC"]').ctx.shortlistIds()),[1,'1','ABC']));
test('save preserves old IDs and adds unique valid selected IDs',()=>{const x=load('["old"]');x.ctx.searchResults=[{id:'new',selected:true},{id:'new',selected:true},{id:null,selected:true},{id:'other',selected:false}];x.ctx.saveShortlist();assert.deepEqual(JSON.parse(x.stored()),['old','new']);assert.match(x.alerts[0],/saved/)});
test('storage quota failure does not announce success',()=>{const x=load('["old"]',true);x.ctx.searchResults=[{id:'new',selected:true}];x.ctx.saveShortlist();assert.equal(x.stored(),'["old"]');assert.match(x.alerts[0],/No save was confirmed/)});
test('no valid selection does not change storage',()=>{const x=load('["old"]');x.ctx.searchResults=[{id:{},selected:true}];x.ctx.saveShortlist();assert.equal(x.stored(),'["old"]');assert.match(x.alerts[0],/valid IDs/)});
test('removal write keeps nonremoved IDs and preserves types',()=>{const x=load('[1,"1","other"]');assert.equal(x.ctx.writeShortlist(x.ctx.shortlistIds().filter(id=>id!==1)),true);assert.deepEqual(JSON.parse(x.stored()),['1','other'])});
