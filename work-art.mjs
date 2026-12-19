import {readFileSync,writeFileSync} from 'node:fs';
const logos=JSON.parse(readFileSync(new URL('marks.json',import.meta.url),'utf8'));
const skills=[
 ['Java','Openjdk'],['Python','Python'],['JavaScript','JS'],['Kotlin','Kotlin'],
 ['React','React'],['Node.js','Nodedotjs'],['FastAPI','Fastapi'],['Express','Express'],
 ['SQL','database'],['MySQL','Mysql'],['MongoDB','Mongodb'],['Android Studio','Androidstudio'],
 ['TensorFlow','Tensorflow'],['Keras','Keras'],['XGBoost','tree'],['C','C']
];
const custom={
 JS:'<rect x="1" y="1" width="22" height="22" rx="4" fill="none" stroke="currentColor" stroke-width="1.7"/><text x="12" y="17" text-anchor="middle" font-size="12" font-weight="bold">JS</text>',
 database:'<path d="M3 5C3 1 21 1 21 5V19C21 23 3 23 3 19ZM3 5C3 9 21 9 21 5M3 12C3 16 21 16 21 12" stroke="currentColor" fill="none" stroke-width="1.8"/>',
 tree:'<path fill="none" stroke="currentColor" stroke-width="1.7" d="M12 4V10H4V19M12 10V19M12 10H20V19"/><circle cx="12" cy="4" r="3"/><circle cx="4" cy="19" r="2.7"/><circle cx="12" cy="19" r="2.7"/><circle cx="20" cy="19" r="2.7"/>'
};
function svg(c,width,height,title,body) {
 return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img">
<title>${title}</title>
<style>
@keyframes accent{0%,24%,100%{opacity:.18}12%{opacity:.68}}
@keyframes travel{0%,15%{stroke-dashoffset:16;opacity:0}27%,57%{opacity:.85}72%,100%{stroke-dashoffset:-98;opacity:0}}
@keyframes signal{0%,15%,80%,100%{opacity:.42}40%{opacity:1}}
.accent{animation:accent 22s ease-in-out infinite;opacity:.18}
.trace{stroke-dasharray:16 110;animation:travel 12s ease-in-out infinite}
.signal{animation:signal 9s ease-in-out infinite}
@media(prefers-reduced-motion:reduce){.trace,.accent,.signal{animation:none}.trace{display:none}}
</style>
<rect width="${width}" height="${height}" rx="16" fill="${c.paper}"/>
<g font-family="Arial,sans-serif" fill="${c.ink}">${body}</g></svg>\n`;
}

function grid(c,mobile) {
 const cols=mobile?2:4, width=mobile?640:1200;
 const height=mobile?93:91;
 const cells=skills.map(([label,id],i)=>{
   const x=(i%cols)*width/cols+32;
   const y=height*(Math.floor(i/cols)+.5)+10;
   const icon=custom[id] || '<path d="'+logos[id]+'"/>';
   return `<g transform="translate(${x} ${y})">
   <circle class="accent" style="animation-delay:-${((16-i)*1.375).toFixed(3)}s" cx="21" r="31" fill="${c.line}" fill-opacity=".32"/>
   <g transform="translate(3 -18) scale(1.5)" color="${c.muted}" fill="${c.muted}">${icon}</g>
   <text x="63" y="9" font-size="${mobile?27:25}">${label}</text></g>`;
 }).join('\n');
 const separators=Array.from({length:skills.length/cols-1},(_,i)=>
  '<path stroke="'+c.line+'" opacity=".22" d="M30 '+(height*(i+1)+10)+'H'+(width-30)+'"/>').join('');
 return svg(c,width,height*(skills.length/cols)+20,'Technical skills · '+skills.map(s=>s[0]).join(', '),separators+cells);
}

const projects=[
 ['connect','PiConnect','Kotlin · SSH · SFTP'],
 ['harvest','AgriShield','Computer vision · FastAPI'],
 ['nutrition','NutriVision AI','React · Node.js']
];
function drawing(id,c){
 if(id==='connect') return `<rect x="9" y="17" width="32" height="52" rx="6"/><path d="M21 61h8"/>
 <circle cx="26" cy="40" r="3" fill="${c.muted}"/>
 ${[0,1,2].map(i=>`<path class="signal" style="animation-delay:-${8-i*.7}s" d="M${50+i*9} ${32-i*7} q${7+i*5} ${10+i*7} 0 ${20+i*14}"/>`).join('')}`;
 const d=id==='harvest'?'M18 60C5 30 37 16 69 14Q74 76 23 64M12 75L54 32M32 54V36M42 44H56':
 'M43 9A34 34 0 1 0 77 43H43ZM52 9V34H77Q72 15 52 9Z';
 return `<path d="${d}"/><path d="${d}" class="trace" stroke="${c.blue}" stroke-width="5" pathLength="100" style="animation-delay:${id==='harvest'?'-3s':'-9s'}"/>`;
}
function project(c,mobile,[id,title,tech]) {
 const width=mobile?640:1200,h=mobile?138:120;
 const x=mobile?125:144;
 return svg(c,width,h,title+' · '+tech,`
 <g transform="translate(24 ${h/2-42})" stroke="${c.muted}" fill="none" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round">${drawing(id,c)}</g>
 <text x="${x}" y="${mobile?61:73}" font-family="Georgia,serif" font-size="${mobile?39:41}">${title}</text>
 <text x="${mobile?x:1083}" y="${mobile?102:69}" text-anchor="${mobile?'start':'end'}" fill="${c.muted}" font-size="${mobile?25:24}">${tech}</text>
 <path transform="translate(${width-73} ${h/2-17})" d="M5 29L29 5M6 5H29V28" stroke="${c.muted}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);
}
export function renderWork(c,suffix,mobile) {
 writeFileSync('skills-'+suffix+'.svg',grid(c,mobile));
 for(const item of projects) writeFileSync(item[0]+'-'+suffix+'.svg',project(c,mobile,item));
}
