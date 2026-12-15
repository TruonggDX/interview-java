const fs=require('fs'),vm=require('vm'),path=require('path');let bad=0;
for(const id of process.argv.slice(2)){
  const f=path.join(__dirname,'theory',id+'.js');
  if(!fs.existsSync(f)){console.log(id,'MISSING');bad++;continue;}
  const c={window:{}};
  try{vm.runInNewContext(fs.readFileSync(f,'utf8'),c);}catch(e){console.log(id,'PARSE ERROR',e.message);bad++;continue;}
  const d=c.window.THEORY&&c.window.THEORY[id];const errs=[];
  if(!Array.isArray(d)||d.length<3)errs.push('cần >=3 mục');
  else d.forEach((s,i)=>{
    if(!s.h||typeof s.h!=='string')errs.push('mục '+i+' thiếu h');
    if(!s.md||typeof s.md!=='string'||s.md.length<60)errs.push('mục '+i+' md quá ngắn');
    else{const n=(s.md.match(/^```/gm)||[]).length;if(n%2)errs.push('mục '+i+' code block không đóng');if(/^#{1,6} /m.test(s.md.replace(/^```[\s\S]*?^```/gm,'')))errs.push('mục '+i+' không dùng heading #');}
  });
  const len=d?d.reduce((a,s)=>a+(s.md||'').length,0):0;
  console.log(id,errs.length?'ERR':'OK','sections='+(d||[]).length,'chars='+len);
  errs.slice(0,6).forEach(e=>console.log('  -',e));if(errs.length)bad++;
}
process.exit(bad?1:0);
