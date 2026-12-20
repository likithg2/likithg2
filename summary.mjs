import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {renderPins} from './pins.mjs';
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

export function summary({days},c,phone){
  const w=phone?620:1140,h=phone?116:126;
  const total=days.reduce((sum,d)=>sum+d.count,0);
  const highest=Math.max(...days.map(d=>d.count),1);
  const graph=days.map(({count},i)=>(i?'L':'M')+(i*(phone?7:21))+' '+(46-44*count/highest)).join(' ');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <title>${total} contributions over 30 days through ${days.at(-1).date}</title>
  <style>
  @keyframes glide{to{stroke-dashoffset:-100}}
  .glide,.point{stroke-dasharray:22 78;animation:glide 5s linear infinite}
  .point{stroke-dasharray:.1 99.9;animation-delay:-1.1s}
  @media(prefers-reduced-motion:reduce){.glide,.point{animation:none}.glide,.point{display:none}}
  </style>
  <rect width="${w}" height="${h}" rx="16" fill="${c.paper}"/>
  <g font-family="Arial,sans-serif" fill="${c.ink}">
  <g transform="translate(30 -9)">
  <text y="46" font-family="monospace" letter-spacing="1.5" fill="${c.muted}" font-size="20">30 DAYS · THROUGH ${days.at(-1).date}</text>
  <text y="102" font-size="30">${total} contributions</text>
  <g transform="translate(${phone?"345 60":"460 45"}) scale(${phone?"1 1":"1 1.4"})" stroke-linejoin="round" stroke-linecap="round" fill="none">
  <path d="${graph}" opacity=".43" stroke="${c.line}" stroke-width="3"/>
  <path class="glide" d="${graph}" pathLength="100" stroke="${c.muted}" stroke-width="5"/>
  <path class="point" d="${graph}" pathLength="100" stroke="${c.blue}" stroke-width="14"/>
  </g></g></g></svg>\n`;
}
if(process.argv.includes('--render')){
  const data=parsePublic(readFileSync('site/pins.html','utf8'),readFileSync('site/calendar.html','utf8'));
  renderPins(data.pins,themes);
  console.log(data.pins,data.days.at(-1).date);
  mkdirSync('site/summary',{recursive:true});
  for(const [name,c] of Object.entries(themes)) for(const phone of [false,true])
    writeFileSync('site/summary/pulse-'+name+(phone?'-mobile':'')+'.svg',summary(data,c,phone));
}
