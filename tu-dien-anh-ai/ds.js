const fs=require("fs"),vm=require("vm");
const W=process.argv[2];
const ctx={window:{}};vm.runInNewContext(fs.readFileSync(W+"/chung/tu-dien.js","utf8"),ctx);
const D=ctx.window.CONG_TU_DIEN; const by=new Map(D.tu.map(t=>[t.t.normalize("NFC"),t]));
const md=fs.readFileSync(W+"/docs/tu-dien-hinh-dot-2.md","utf8");
const out=[];let sec=null,cd=null;
for(const l of md.split("\n")){
 if(/^## 1\./.test(l))sec=1; else if(/^## 2\./.test(l))sec=2; else if(/^## 3\./.test(l))sec=3; else if(/^## 4\./.test(l))sec=4;
 let m=l.match(/^### (.+?) \(/); if(m)cd=m[1];
 if(sec===1){m=l.match(/^\| (★|) *\| (.+?) \| (.+?) \|/); if(m&&m[2]!=="Từ")out.push({nhom:m[1]?"bac01":"cuthe",cd,tu:m[2]});}
 if((sec===2||sec===3)&&l&&!l.startsWith("#")&&!l.startsWith("Hình")){l.replace(/\.$/,"").split(", ").forEach(x=>{x=x.trim();const s=x.startsWith("★");out.push({nhom:sec===2?"nguoi":"mauso",sao:s,tu:x.replace("★","").trim()})});}
}
out.forEach(o=>{const t=by.get(o.tu.normalize("NFC")); if(!t){o.err=1;return;} o.id=t.i;o.en=t.n[0];o.all=t.n;o.c=t.c;});
const ord={bac01:0,cuthe:1,mauso:2,nguoi:3}; out.sort((a,b)=>ord[a.nhom]-ord[b.nhom]);
fs.writeFileSync(process.argv[3],JSON.stringify(out,null,0).replace(/\},\{/g,"},\n{"));
console.log(out.length, out.filter(o=>o.err).map(o=>o.tu), Object.entries(out.reduce((a,o)=>(a[o.nhom]=(a[o.nhom]||0)+1,a),{})));
