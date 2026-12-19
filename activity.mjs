import {readFileSync,writeFileSync} from 'node:fs';
const html=readFileSync(process.argv[2],'utf8');
const days=[...html.matchAll(/<td[^>]*data-date="(\d{4}-\d\d-\d\d)"[^>]*data-level="([0-4])"/g)]
  .map(([,date,level])=>({date,level:Number(level)})).sort((a,b)=>a.date.localeCompare(b.date));
if(days.length<350) throw Error('No complete contribution calendar');
const start=Date.parse(days[0].date);
const palette=['#272c4d','#58558c','#907ac3','#f1958e','#ffd399'];
const weeks=[];
let cells='';
for(const {date,level} of days) {
  const offset=(Date.parse(date)-start)/86400000;
  const week=Math.floor(offset/7);
  const x=44+week*21;
  const y=76+offset%7*18;
  cells+='<rect x="'+x+'" y="'+y+'" width="16" height="14" rx="3" fill="'+palette[level]+'"/>';
  weeks[week]=(weeks[week]??0)+level;
}
const line=weeks.map((total,i)=>(44+i*21)+' '+(223-total*2)).join(' L');
const svg='<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="258" viewBox="0 0 1200 258">'+
'<style>@keyframes travel{to{stroke-dashoffset:-2400}}.trail{animation:travel 18s linear infinite}@media(prefers-reduced-motion:reduce){.trail{animation:none}}</style>'+
'<rect width="1200" height="258" rx="20" fill="#101630"/>'+
'<g font-family="monospace" font-size="20" fill="#e7e5ff"><text x="44" y="46">CONTRIBUTIONS  /  '+days.filter(d=>d.level).length+' ACTIVE DAYS</text>'+
'<text x="1156" y="46" text-anchor="end" fill="#ffcb98">'+days[0].date+' — '+days.at(-1).date+'</text></g>'+cells+
'<path d="M'+line+'" stroke="#68608d" fill="none" stroke-width="2"/>'+
'<path class="trail" d="M'+line+'" stroke="#ffcb98" stroke-width="4" stroke-dasharray="45 255" fill="none"/></svg>';
writeFileSync(process.argv[3],svg);
