import {readFileSync,writeFileSync} from 'node:fs';
const logos=JSON.parse(readFileSync(new URL('marks.json',import.meta.url),'utf8'));
const skills=[
 ["C","C"],
 ["Python","Python"],
 ["Java","Openjdk"],
 ["JavaScript","JS"],
 ["SQL","database"],
 ["HTML","Html5"],
 ["CSS","Css"],
 ["React.js","React"],
 ["Node.js","Nodedotjs"],
 ["Express.js","Express"],
 ["EJS","Ejs"],
 ["Tailwind CSS","Tailwindcss"],
 ["Bootstrap","Bootstrap"],
 ["MySQL","Mysql"],
 ["MongoDB","Mongodb"],
 ["Git","Git"],
 ["GitHub","Github"],
 ["Postman","Postman"],
 ["Android Studio","Androidstudio"],
 ["Ubuntu/Linux CLI","Ubuntu"],
 ["Hoppscotch","Hoppscotch"],
 ["REST APIs","api"],
 ["SSH","Gnubash"],
 ["SFTP","folder"],
 ["Google Antigravity","peak"],
 ["OpenAI Codex","Openai"],
 ["Vercel","Vercel"]
];
const custom={
 JS:'<rect x="1" y="1" width="22" height="22" rx="4" fill="none" stroke="currentColor" stroke-width="1.7"/><text x="12" y="17" text-anchor="middle" font-size="12" font-weight="bold">JS</text>',
 database:'<path d="M3 5C3 1 21 1 21 5V19C21 23 3 23 3 19ZM3 5C3 9 21 9 21 5M3 12C3 16 21 16 21 12" stroke="currentColor" fill="none" stroke-width="1.8"/>',
 api:'<path fill="none" stroke="currentColor" stroke-width="2" d="M8 5L1 12L8 19M16 5L23 12L16 19M14 3L10 21"/>',
 folder:'<path fill="none" stroke="currentColor" stroke-width="1.8" d="M2 5H9L12 8H22V21H2ZM12 18V11M8 15L12 11L16 15"/>',
 peak:'<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2.7" d="M2 19C8 19 8 5 12 5S16 19 22 19"/>'
};
function svg(c,width,height,title,body) {
 return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img">
<title>${title}</title>
<style>
@keyframes accent{0%,24%,100%{opacity:.18}12%{opacity:.68}}
@keyframes travel{0%,15%{stroke-dashoffset:16;opacity:0}27%,57%{opacity:.85}72%,100%{stroke-dashoffset:-98;opacity:0}}
@keyframes signal{0%,15%,80%,100%{opacity:.42}40%{opacity:1}}
.accent{animation:accent 7s ease-in-out infinite;opacity:.18}
.trace{stroke-dasharray:20 110;animation:travel 4s ease-in-out infinite}
.signal{animation:signal 2.8s ease-in-out infinite}
@keyframes slide{to{stroke-dashoffset:-100}}
.transfer{stroke-dasharray:7 18;animation:slide 5s linear infinite}
.back{animation-direction:reverse}
@keyframes scan{from{transform:translateX(-82px)}to{transform:translateX(82px)}}
.scan{animation:scan 2.3s ease-in-out infinite alternate}
@keyframes measure{from{transform:scaleY(.23)}to{transform:scaleY(1)}}
.bar{animation:measure 1.8s ease-in-out infinite alternate}
@keyframes orbit{0%{stroke-dashoffset:0;opacity:.13}30%,100%{stroke-dashoffset:-100;opacity:.13}14%{opacity:1}}
.orbit{animation:orbit 7s ease-in-out infinite;stroke-dasharray:35 65}
@media(prefers-reduced-motion:reduce){*{animation:none!important}.trace,.orbit{display:none}}
</style>
<rect width="${width}" height="${height}" rx="16" fill="${c.paper}"/>
<g font-family="Arial,sans-serif" fill="${c.ink}">${body}</g></svg>\n`;
}

function grid(c,mobile) {
 const cols=mobile?2:3, width=mobile?640:1200;
 const height=mobile?93:91;
 const cells=skills.map(([label,id],i)=>{
   const x=(i%cols)*width/cols+32;
   const y=height*(Math.floor(i/cols)+.5)+10;
   const icon=custom[id] || '<path d="'+logos[id]+'"/>';
   return `<g transform="translate(${x} ${y})">
   <g style="animation-delay:-${(7-i*7/skills.length).toFixed(3)}s">
   <circle class="accent" style="animation-delay:inherit" cx="21" r="31" fill="${c.line}" fill-opacity=".58"/>
   <circle class="orbit" style="animation-delay:inherit" cx="21" r="32" fill="none" stroke="${c.line}" stroke-width="3" stroke-linecap="round" pathLength="100"/></g>
   <g transform="translate(3 -18) scale(1.5)" color="${c.muted}" fill="${c.muted}">${icon}</g>
   <text x="63" y="9" font-size="${mobile?Math.min(27,395/label.length):25}">${label}</text></g>`;
 }).join('\n');
 const separators=Array.from({length:Math.ceil(skills.length/cols)-1},(_,i)=>
  '<path stroke="'+c.line+'" opacity=".22" d="M30 '+(height*(i+1)+10)+'H'+(width-30)+'"/>').join('');
 return svg(c,width,height*(Math.ceil(skills.length/cols))+20,'Technical skills · '+skills.map(s=>s[0]).join(', '),separators+cells);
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
function scene(id,c){
 if(id==='connect') return `<g fill="none" stroke-linecap="round">
 <path stroke="${c.line}" opacity=".35" stroke-width="2" d="M-96 -10H96M-96 10H96"/>
 <path class="transfer" pathLength="100" stroke="${c.muted}" stroke-width="7" d="M-96 -10H96"/>
 <path class="transfer back" pathLength="100" stroke="${c.blue}" stroke-width="7" d="M-96 10H96"/>
 <path stroke="${c.line}" stroke-width="4" d="M-109 -20V20M109 -20V20"/></g>`;
 if(id==='harvest') return `<g stroke="${c.line}" fill="none" stroke-width="3">
 <path d="M-108 -12V-32H-86M86 -32H108V-12M108 12V32H86M-86 32H-108V12"/>
 ${[-60,0,60].map(x=>'<path transform="translate('+x+' 0)" fill="'+c.mist+'" d="M-16 17Q-28 -16 19 -19Q22 23 -16 17L6 -6"/>').join('')}
 <g class="scan"><rect x="-11" y="-29" width="22" height="58" fill="${c.line}" opacity=".25" stroke="none"/><path stroke="${c.muted}" stroke-width="5" d="M0 -31V31"/></g></g>`;
 return `<g transform="translate(-105 29)">${Array.from({length:14},(_,i)=>{
   const height=32+((i*17)%31);
   return '<rect class="bar" x="'+i*15+'" y="-'+height+'" width="9" height="'+height+'" rx="4" fill="'+(i%3?c.line:c.blue)+'" style="animation-delay:-'+(i*.27).toFixed(2)+'s"/>';
 }).join('')}</g>`;
}
function project(c,mobile,[id,title,tech]) {
 const width=mobile?640:1200,h=mobile?138:120;
 const x=mobile?125:144;
 return svg(c,width,h,title+' · '+tech,`
 <g transform="translate(${mobile?492:600} ${mobile?48:60}) scale(${mobile?.55:1})">${scene(id,c)}</g>
 <g transform="translate(24 ${h/2-42})" stroke="${c.muted}" fill="none" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round">${drawing(id,c)}</g>
 <text x="${x}" y="${mobile?61:73}" font-family="Georgia,serif" font-size="${mobile?39:41}">${title}</text>
 <text x="${mobile?x:1083}" y="${mobile?102:69}" text-anchor="${mobile?'start':'end'}" fill="${c.muted}" font-size="${mobile?25:24}">${tech}</text>
 <path transform="translate(${width-73} ${h/2-17})" d="M5 29L29 5M6 5H29V28" stroke="${c.muted}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);
}
export function renderWork(c,suffix,mobile) {
 writeFileSync('motion/toolkit-'+suffix+'.svg',grid(c,mobile));
 for(const item of projects) writeFileSync('motion/'+item[0]+'-'+suffix+'.svg',project(c,mobile,item));
}
