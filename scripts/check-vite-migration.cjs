const fs=require('node:fs'), path=require('node:path');
const findings=[], vars=new Set();
function walk(dir) {
  for(const e of fs.readdirSync(dir,{withFileTypes:true})){
    const file=path.join(dir,e.name);
    if(e.isDirectory()) { if(e.name!=='__tests__') walk(file); continue; }
    if(!/\.[jt]sx?$/.test(file)) continue;
    const code=fs.readFileSync(file,'utf8');
    for(const m of code.matchAll(/process\.env\.([A-Z_][A-Z0-9_]*)/g)) vars.add(m[1]);
    for(const [pattern,label] of [[/\brequire\.context\s*\(/,'require.context'],[/\bReactComponent\s+as\b/,'CRA SVG component import'],[/process\.env\s*\[/,'dynamic environment lookup']]){
      if(pattern.test(code)) findings.push({file,label});
    }
  }
}
walk('src');
console.log('Public environment variable names:', [...vars].sort().join(', '));
for(const v of vars) if(!v.startsWith('REACT_APP_')&&!['NODE_ENV','PUBLIC_URL'].includes(v)) findings.push({label:'Non-public or unsupported environment key',key:v});
for(const f of findings) console.log(JSON.stringify(f));
if(findings.length) process.exitCode=1;
