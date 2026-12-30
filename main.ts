import fs from 'node:fs';
const q = fs.readdirSync('/input')[0];
fs.writeFileSync('/output/'+q.slice(0,-3)+'.out',fs.readFileSync('/input/'+q,'utf8').replace(/([^\n])([^\n])/gu,'$2$1'));
