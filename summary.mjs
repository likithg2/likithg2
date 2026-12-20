import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {themes} from './design.mjs';

export function parsePublic(profile,calendar){
  const pins=[...profile.matchAll(/<a [^>]*PINNED_REPO[^>]*href="\/likithg2\/([\w.-]+)"/g)].map(m=>m[1]);
  if(!pins.length || pins.length>6) throw Error('Missing public pins');
  const counts=new Map();
  for(const m of calendar.matchAll(/<tool-tip [^>]*for="(contribution-day-component-[\d-]+)"[^>]*>(No|[\d,]+) contributions? on /g))
    counts.set(m[1],m[2]==='No'?0:Number(m[2].replaceAll(',','')));
  const days=[...calendar.matchAll(/<td [^>]*data-date="([\d-]+)"[^>]*id="(contribution-day-component-[\d-]+)"/g)]
    .map(m=>({date:m[1],count:counts.get(m[2])})).sort((a,b)=>a.date.localeCompare(b.date)).slice(-30);
  if(days.length!==30||days.some((d,i)=>!Number.isSafeInteger(d.count)||
    Date.parse(d.date)!==Date.parse(days[0].date)+86400000*i)) throw Error('Incomplete public history');
  return {pins,days};
}

export function summary({pins,days},c,phone){
  const w=phone?620:1140,h=phone?290:154;
  const total=days.reduce((sum,d)=>sum+d.count,0);
  const pace=7, period=pace*pins.length,slot=100/pins.length;
  const highest=Math.max(...days.map(d=>d.count),1);
  const graph=days.map(({count},i)=>(i?'L':'M')+(i*7)+' '+(46-44*count/highest)).join(' ');
  const names=pins.map((name,i)=>{
    const display=name.length>26?name.slice(0,23)+'…':name;
    return `<text class="repo r${i}" style="animation-delay:-${(pins.length-i)*pace+1}s" x="80" y="104" font-size="${display.length>20?23:30}">${display}</text>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <title>${pins.join(', ')} · ${total} contributions over 30 days through ${days.at(-1).date}</title>
  <style>
  @keyframes rotatePin{0%{opacity:0;transform:translateY(6px)}${slot*.12}%,${slot*.87}%{opacity:1;transform:translateY(0)}${slot}%,100%{opacity:0;transform:translateY(-6px)}}
  @keyframes glide{from{stroke-dashoffset:20}to{stroke-dashoffset:-100}}
  .repo{opacity:0;animation:rotatePin ${period}s ease infinite}
  .r0{opacity:1}
  .glide{stroke-dasharray:20 110;animation:glide 14s linear infinite}
  @media(prefers-reduced-motion:reduce){.repo,.glide{animation:none}.glide{display:none}}
  </style>
  <rect width="${w}" height="${h}" rx="16" fill="${c.paper}"/>
  <g font-family="Arial,sans-serif" fill="${c.ink}">
  <text x="34" y="46" font-family="monospace" letter-spacing="2" fill="${c.muted}" font-size="20">PINNED REPOSITORIES</text>
  <g transform="translate(35 78)" fill="none" stroke="${c.muted}" stroke-width="2.6" stroke-linejoin="round"><path d="M5 1H30V29H5Q0 29 0 24V6Q0 1 5 1ZM1 24Q1 20 6 20H30M8 7V14"/><path d="M9 26V36L14 32L19 36V26" fill="${c.paper}"/></g>
  ${names}
  <path d="${phone?'M34 145H586':'M555 26V128'}" stroke="${c.line}" opacity=".38"/>
  <g transform="translate(${phone?'34 144':'602 0'})">
  <text y="46" font-family="monospace" letter-spacing="1.5" fill="${c.muted}" font-size="20">30 DAYS · THROUGH ${days.at(-1).date}</text>
  <text y="102" font-size="30">${total} contributions</text>
  <g transform="translate(285 69)" stroke-linejoin="round" stroke-linecap="round" fill="none">
  <path d="${graph}" opacity=".43" stroke="${c.line}" stroke-width="3"/>
  <path class="glide" d="${graph}" pathLength="100" stroke="${c.muted}" stroke-width="3"/>
  </g></g></g></svg>\n`;
}
if(process.argv.includes('--render')){
  const data=parsePublic(readFileSync('site/pins.html','utf8'),readFileSync('site/calendar.html','utf8'));
  console.log(data.pins,data.days.at(-1).date);
  mkdirSync('site/summary',{recursive:true});
  for(const [name,c] of Object.entries(themes)) for(const phone of [false,true])
    writeFileSync('site/summary/pulse-'+name+(phone?'-mobile':'')+'.svg',summary(data,c,phone));
}
