const fs = require("node:fs"), path = require("node:path"), vm = require("node:vm"), assert = require("node:assert/strict");
const root = path.resolve(__dirname, "../dist/legacy-pages");
let count = 0;
for(const file of fs.readdirSync(root,{recursive:true})){
  if(!file.endsWith(".html"))continue;
  const rel=file.split(path.sep).join("/");
  const html=fs.readFileSync(path.join(root,file),"utf8"), script=html.match(/<script>(.*?)<\/script>/s)?.[1];
  assert(script && html.includes('noindex,follow'),rel);
  const route="/"+rel.split("/").map(encodeURIComponent).join("/");
  const expected=rel==="index.html"?"/":rel.endsWith("/index.html")?route.slice(0,-"/index.html".length)+".html":route;
  let replaced=0;
  vm.runInNewContext(script,{URL,location:{pathname:"/kkbar_doc/"+rel,search:"?check=1",hash:"#test",replace:u=>{
    const url=new URL(u);assert.equal(url.origin,"https://ock.itycon.cn");assert.equal(url.pathname,expected);
    assert.equal(url.search,"?check=1");assert.equal(url.hash,"#test");replaced++;
  }}});
  assert.equal(replaced,1,rel); count++;
}
assert(count>=60,"Expected historical routes");
assert.equal(fs.statSync(path.join(root,"release/latest.zip")).size,2601819);
assert.equal(fs.statSync(path.join(root,"release/kkbar-full.zip")).size,178933905);
assert(!fs.existsSync(path.join(root,"assets")),"Must not ship duplicate site assets");
console.log("PASS "+count+" compatibility pages and archive paths");