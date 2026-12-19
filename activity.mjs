import {readFileSync,writeFileSync} from 'node:fs';
const html=readFileSync(0,'utf8');
const days=[...html.matchAll(/<td[^>]*data-date="(\d{4}-\d\d-\d\d)"[^>]*data-level="([0-4])"/g)]
  .map(([,date,level])=>({date,level:Number(level)})).sort((a,b)=>a.date.localeCompare(b.date));
if(days.length<350||days.length>371) throw Error('Incomplete calendar');
const start=Date.parse(days[0].date);
const palette=['','#9684ef','#5cdcd8','#ff9a87','#ffe59a'];
const food=new Map();
for(const {date,level} of days) {
  const day=(Date.parse(date)-start)/86400000;
  if(level) food.set(Math.floor(day/7)+','+day%7,level);
}
// Trace the occupied rows of each week, with a clear return lane along the top.
const route=[];
const targets=[];
function visit(x,y) {
  const level=food.get(x+','+y);
  const index=route.length;
  route.push([54+21*x,94+20*y]);
  if(level) targets.push({index,level});
}
let row=3;
for(let x=-1;x<=53;x++) {
  visit(x,row);
  const rows=Array.from({length:7},(_,i)=>i).filter(y=>food.has(x+','+y));
  if(!rows.length) continue;
  const low=rows[0],high=rows.at(-1);
  for(const end of row-low<high-row?[low,high]:[high,low]) {
    while(row!==end) {
      row+=Math.sign(end-row);
      if(!targets.some(t=>route[t.index][0]===54+21*x && route[t.index][1]===94+20*row)) visit(x,row);
      else route.push([54+21*x,94+20*row]);
    }
  }
}
for(let y=row-1;y>=-1;y--)visit(53,y);
for(let x=52;x>=-1;x--)visit(x,-1);
for(let y=0;y<3;y++)visit(-1,y);
if(targets.length!==food.size) throw Error('Unvisited active day');
const step=0.115;
const duration=route.length*step;
const initial=Math.floor(route.length*.23);
const frames=route.map(([x,y],i)=>(100*i/route.length).toFixed(3)+'%{transform:translate('+x+'px,'+y+'px)}').join('');
const snake=Array.from({length:10},(_,i)=>{
  const part=9-i;
  const [x,y]=route[initial-part];
  const size=10+i*.82;
  const head=part===0;
  return `<g class="segment" style="animation-delay:-${(initial-part)*step}s" transform="translate(${x} ${y})">
  <rect x="${-size/2}" y="${-size/2}" width="${size}" height="${size}" rx="5" fill="${head?'#f4ffcd':'#6bf4ce'}" opacity="${.28+i*.08}"/>
  ${head?'<circle cx="-4" cy="-2" r="2.1" fill="#14223c"/><circle cx="4" cy="-2" r="2.1" fill="#14223c"/><path d="M-3 3q3 3 6 0" fill="none" stroke="#14223c" stroke-width="1.4"/>':''}</g>`;
}).join('');
const pellets=targets.map(({index,level})=>{
  const [x,y]=route[index];
  return `<g transform="translate(${x} ${y})"><g class="pellet" style="animation-delay:${(index-initial-route.length)*step}s" fill="${palette[level]}"><circle r="9" opacity=".18"/><circle r="${4+level*.7}"/></g></g>`;
}).join('');
const stars=Array.from({length:86},(_,i)=>'<circle cx="'+(28+i*137%1140)+'" cy="'+(74+i*77%154)+'" r="1.3" fill="#857fc9" opacity=".32"/>').join('');
const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="250" viewBox="0 0 1200 250">
<title>Contribution snake · ${food.size} active days through ${days.at(-1).date}</title>
<style>
@keyframes slither{${frames}100%{transform:translate(33px,154px)}}
@keyframes bite{0%,9%{opacity:0;transform:scale(.1)}12%,99.5%{opacity:1;transform:scale(1)}100%{opacity:0}}
.segment{animation:slither ${duration}s linear infinite}
.pellet{animation:bite ${duration}s linear infinite}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style>
<rect width="1200" height="250" rx="22" fill="#101630"/>
<g font-family="monospace" font-size="21" letter-spacing="2">
<text x="36" y="44" fill="#a3f5de">CONTRIBUTION SNAKE</text>
<text x="1164" y="44" text-anchor="end" fill="#ffca99">${food.size} ACTIVE DAYS</text></g>
${stars}${pellets}${snake}</svg>`;
writeFileSync('site/activity.svg',svg);
