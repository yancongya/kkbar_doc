// A release appears as available only when the explicitly published public manifest is valid.
export function parsePublicRelease(value, displayName="OCK"){
  if(!value||value.schemaVersion!==1||value.channel!=="stable"||typeof value.version!=="string"||!/^\d+\.\d+\.\d+(?:-[A-Za-z0-9.-]+)?$/.test(value.version)||!Array.isArray(value.assets))return null;
  const stem=displayName.toLowerCase();
  const signed=displayName+"_"+value.version+".zxp";
  const expected=[signed,stem+"-full.zip",stem+"-latest.zip"];
  if(value.assets.length!==expected.length||new Set(value.assets.map(a=>a?.name)).size!==expected.length)return null;
  if(!expected.every(name=>value.assets.some(a=>a?.name===name&&Number.isSafeInteger(a.bytes)&&a.bytes>0&&typeof a.sha256==="string"&&/^[a-f0-9]{64}$/i.test(a.sha256))))return null;
  return {version:value.version,full:value.assets.find(a=>a.name===stem+"-full.zip"),signed:value.assets.find(a=>a.name===signed),manual:value.assets.find(a=>a.name===stem+"-latest.zip")};
}