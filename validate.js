const fs=require('fs'),vm=require('vm'),path=require('path');
let bad=0;
for(const id of process.argv.slice(2)){
  const f=path.join(__dirname,'data',id+'.js');
  if(!fs.existsSync(f)){console.log(id,'MISSING');bad++;continue;}
  const ctx={window:{}};
  try{vm.runInNewContext(fs.readFileSync(f,'utf8'),ctx);}catch(e){console.log(id,'PARSE ERROR',e.message);bad++;continue;}
  const d=ctx.window.QUIZ_DATA&&ctx.window.QUIZ_DATA[id];
  if(!d){console.log(id,'no data key');bad++;continue;}
  const errs=[];
  (d.essays||[]).forEach((x,i)=>{
    if(!x.q||!x.a)errs.push('essay '+i+' thiếu q/a');
    if(!Array.isArray(x.kw)||x.kw.length<2||!x.kw.every(g=>Array.isArray(g)&&g.length&&g.every(s=>typeof s==='string'&&s)))errs.push('essay '+i+' kw sai');
  });
  const cnt=[0,0,0,0];
  (d.mcqs||[]).forEach((x,i)=>{
    if(!x.q||!Array.isArray(x.o)||x.o.length!==4||!x.o.every(s=>typeof s==='string'&&s))errs.push('mcq '+i+' o sai');
    else if(!Number.isInteger(x.a)||x.a<0||x.a>3)errs.push('mcq '+i+' a sai');
    else cnt[x.a]++;
    if(!x.e)errs.push('mcq '+i+' thiếu e');
  });
  console.log(id,errs.length?'ERR':'OK','essays='+(d.essays||[]).length,'mcqs='+(d.mcqs||[]).length,'dist='+cnt.join('/'));
  errs.slice(0,8).forEach(e=>console.log('  -',e));
  if(errs.length)bad++;
}
process.exit(bad?1:0);
