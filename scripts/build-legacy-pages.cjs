const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const assert = require("node:assert/strict");
const site = path.resolve(__dirname, "..");
const out = path.join(site, "dist", "legacy-pages");
const base = "https://ock.itycon.cn";
const oldPrefix = "/kkbar_doc/";
const archives = {
  "latest.zip": [2601819, "0f954e216c930ae04bbb2f0c031a09be1e1e0653714c2b0f3cae9efd3bf39fc3"],
  "kkbar-full.zip": [178933905, "97d63503a6271eb1229871fda588a6a2319b61b04e566093a45200c4688a8c00"]
};
function esc(s){return s.replaceAll("&","&amp;").replaceAll('"',"&quot;").replaceAll("<","&lt;").replaceAll(">","&gt;")}
function encoded(rel){return rel.split("/").map(encodeURIComponent).join("/")}
function page(target, fallback=false) {
  const href=base+target;
  const script=fallback
    ? 'const t=new URL('+JSON.stringify(base)+');const p=location.pathname;t.pathname=p.startsWith('+JSON.stringify(oldPrefix)+')?"/"+p.slice('+oldPrefix.length+'): "/";t.search=location.search;t.hash=location.hash;location.replace(t.href);'
    : 'const t=new URL('+JSON.stringify(href)+');t.search=location.search;t.hash=location.hash;location.replace(t.href);';
  return '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="robots" content="noindex,follow"><title>OCK 官网已迁移</title><link rel="canonical" href="'+esc(href)+'"><script>'+script+'</script><meta http-equiv="refresh" content="0;url='+esc(href)+'"></head><body><p>OCK 官网已迁移。<a href="'+esc(href)+'">前往正式官网</a></p></body></html>\n';
}
function write(rel, html) {
  const dest=path.resolve(out,rel);assert(dest.startsWith(out+path.sep));
  fs.mkdirSync(path.dirname(dest),{recursive:true});
  fs.writeFileSync(dest,html,{flag:"wx"});
}
function walk(dir,rel="") {
  for(const entry of fs.readdirSync(dir,{withFileTypes:true})) {
    if(entry.name.startsWith(".")||(!rel&&entry.name==="public"))continue;
    const child=path.join(dir,entry.name), r=rel+entry.name;
    if(entry.isDirectory())walk(child,r+"/");
    else if(entry.isFile()&&entry.name.endsWith(".md")) {
      const stem=r.slice(0,-3);
      if(stem==="index"){write("index.html",page("/"));continue}
      const target="/"+encoded(stem)+".html";
      write(stem+".html",page(target));
      if(!stem.endsWith("/index"))write(stem+"/index.html",page(target));
    }
  }
}
async function main(){
  assert(!fs.existsSync(out)||fs.readdirSync(out).length===0,"Legacy output already exists; use a fresh checkout or clean only dist/legacy-pages.");
  // No public content from the VitePress build is copied; only old routes and exact archives.
  fs.mkdirSync(out,{recursive:true});
  walk(path.join(site,"docs"));
  write("404.html",page("/",true));
  write(".nojekyll","");
  for(const [name,[size,sha]] of Object.entries(archives)){
    const source=path.join(site,"docs/public/release",name);
    const st=fs.lstatSync(source);assert(st.isFile()&&!st.isSymbolicLink()&&st.size===size,name+" size mismatch");
    const digest=crypto.createHash("sha256");for await(const chunk of fs.createReadStream(source))digest.update(chunk);
    assert.equal(digest.digest("hex"),sha,name+" checksum mismatch");
    const dest=path.join(out,"release",name);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.copyFileSync(source,dest,fs.constants.COPYFILE_EXCL);
  }
  console.log("PASS redirect-only GitHub Pages output; both legacy archives verified");
}
main().catch(e=>{console.error(e);process.exitCode=1});