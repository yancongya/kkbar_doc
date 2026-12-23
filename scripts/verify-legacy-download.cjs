// The former Kkbar full package is an immutable Git LFS object.
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const assert = require("node:assert/strict");
const root = path.resolve(__dirname, "..");
const rel = "release/kkbar-full.zip";
const sha = "97d63503a6271eb1229871fda588a6a2319b61b04e566093a45200c4688a8c00";
const size = 178933905;
const pointer = "version https://git-lfs.github.com/spec/v1\noid sha256:"+sha+"\nsize "+size+"\n";
const target = "https://media.githubusercontent.com/media/yancongya/kkbar_doc/37cf2b320b0c8ba4b96321628e012715484ba703/docs/public/"+rel;
const source=path.join(root,"docs/public",rel);
const mode=process.argv[2];
async function verify(file,allowPointer){
  const st=fs.lstatSync(file);
  assert(st.isFile()&&!st.isSymbolicLink(),"Legacy package is not a regular file");
  if(st.size===size){
    const hash=crypto.createHash("sha256");
    for await (const buf of fs.createReadStream(file)) hash.update(buf);
    assert.equal(hash.digest("hex"),sha,"Legacy archive SHA256 mismatch");
    return "archive";
  }
  assert(allowPointer&&st.size<512,"Legacy archive missing: run git lfs pull");
  assert.equal(fs.readFileSync(file,"utf8").replace(/\r\n/g,"\n"),pointer,"Legacy LFS pointer mismatch");
  return "pointer";
}
(async()=>{
  assert([undefined,"--vercel","--vercel-output"].includes(mode),"Invalid legacy verification mode");
  if(mode){
    const config=require("../vercel.json");
    assert(config.redirects.some(r=>r.source==="/"+rel&&r.destination===target&&r.permanent===false),"Legacy redirect missing or changed");
  }
  if(mode==="--vercel-output"){
    // The redirect serves the original immutable archive; never deploy an LFS pointer as a ZIP.
    const dist=path.join(root,"docs/.vitepress/dist");
    const output=path.join(dist,rel);
    assert.equal(fs.realpathSync(path.dirname(output)),path.join(fs.realpathSync(dist),"release"),"Unexpected output directory");
    await verify(output,true);
    fs.unlinkSync(output);
    console.log("PASS Vercel output: legacy archive served by verified redirect; no LFS pointer deployed");
  } else {
    console.log("PASS legacy package "+await verify(source,mode==="--vercel"));
  }
})().catch(e=>{console.error(e.message);process.exitCode=1;});