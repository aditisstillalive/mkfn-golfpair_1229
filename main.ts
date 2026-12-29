const f=require('fs'),I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
for(const n of f.readdirSync(I))if(n.endsWith('.in')){let t=f.readFileSync(I+'/'+n,'utf8').split('\n');t[t.length-1]===''&&t.pop();f.writeFileSync(O+'/'+n.slice(0,-3)+'.out',t.map(l=>l.replace(/([^\n])([^\n])/gu,'$2$1')).join('\n')+(t.length?'\n':''),'utf8');}
