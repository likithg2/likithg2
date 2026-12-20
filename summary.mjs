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

const number=i=>String(i+1).padStart(2,'0');
const pace=5;
const delay=(count,i)=>-((count-i)*pace+1)+'s';

export function tab(i,count,c,phone){
  const w=phone?104:190,h=phone?78:62;
  const slot=100/count;
  const initial=i===0?1:0;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
<title>Open repository ${number(i)}</title>
<style>
@keyframes selected{0%,${slot}%,100%{opacity:0}${slot*.1}%,${slot*.9}%{opacity:1}}
.selected{opacity:${initial};animation:selected ${pace*count}s ease ${delay(count,i)} infinite}
@media(prefers-reduced-motion:reduce){.selected{animation:none}}
</style>
<rect width="${w}" height="${h}" fill="${c.paper}"/>
<path stroke="${c.line}" opacity=".27" d="M0 0H${w}M0 14V${h-14}"/>
<g font-family="monospace" font-weight="600" font-size="${phone?30:24}" text-anchor="middle">
<text x="${w/2}" y="${h/2+9}" fill="${c.muted}">${number(i)}</text>
<g class="selected">
<rect x="4" y="4" rx="10" width="${w-8}" height="${h-8}" fill="${c.muted}"/>
<text x="${w/2}" y="${h/2+9}" fill="${c.paper}">${number(i)}</text>
</g></g></svg>\n`;
}

export function controls(pins){
  return pins.map((name,i)=>{
    const src='./motion/tab-'+pins.length+'-'+number(i)+'-';
    const width=Math.floor(10000/pins.length)/100;
    return `<a href="https://github.com/likithg2/${name}" title="Open ${name}"><picture><source media="(max-width: 700px) and (prefers-color-scheme: dark)" srcset="${src}dark-mobile.svg"><source media="(max-width: 700px)" srcset="${src}light-mobile.svg"><source media="(prefers-color-scheme: dark)" srcset="${src}dark.svg"><img width="${width}%" src="${src}light.svg" alt="${number(i)} · Open ${name}"></picture></a>`;
  }).join('');
}

export function summary({pins,days},c,phone){
  const w=phone?620:1140,h=phone?290:154;
  const total=days.reduce((sum,d)=>sum+d.count,0);
  const period=pace*pins.length,slot=100/pins.length;
  const track=pins.map((_,i)=>`<circle cx="${80+415*i/pins.length}" cy="128" r="5" fill="${c.line}"/>`).join('');
  const highest=Math.max(...days.map(d=>d.count),1);
  const graph=days.map(({count},i)=>(i?'L':'M')+(i*7)+' '+(46-44*count/highest)).join(' ');
  const names=pins.map((name,i)=>{
    const display=name.length>23?name.slice(0,21)+'…':name;
    return `<text class="repo r${i}" style="animation-delay:${delay(pins.length,i)}" x="80" y="104" font-size="${display.length>17?22:28}">${number(i)} · ${display}</text>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <title>${pins.join(', ')} · ${total} contributions over 30 days through ${days.at(-1).date}</title>
  <style>
  @keyframes rotatePin{0%{opacity:0;transform:translateY(18px)}${slot*.12}%,${slot*.87}%{opacity:1;transform:translateY(0)}${slot}%,100%{opacity:0;transform:translateY(-18px)}}
  @keyframes glide{to{stroke-dashoffset:-100}}
  @keyframes advance{to{transform:translateX(415px)}}
  .cursor{animation:advance ${period}s linear -1s infinite}
  .repo{opacity:0;animation:rotatePin ${period}s ease infinite}
  .r0{opacity:1}
  .glide,.point{stroke-dasharray:22 78;animation:glide 5s linear infinite}
  .point{stroke-dasharray:.1 99.9;animation-delay:-1.1s}
  @media(prefers-reduced-motion:reduce){.repo,.glide,.point,.cursor{animation:none}.glide,.point,.cursor{display:none}}
  </style>
  <path d="M0 ${h}V16Q0 0 16 0H${w-16}Q${w} 0 ${w} 16V${h}Z" fill="${c.paper}"/>
  <g font-family="Arial,sans-serif" fill="${c.ink}">
  <text x="34" y="46" font-family="monospace" letter-spacing="2" fill="${c.muted}" font-size="20">PINNED REPOSITORIES</text>
  <g transform="translate(35 78)" fill="none" stroke="${c.muted}" stroke-width="2.6" stroke-linejoin="round"><path d="M5 1H30V29H5Q0 29 0 24V6Q0 1 5 1ZM1 24Q1 20 6 20H30M8 7V14"/><path d="M9 26V36L14 32L19 36V26" fill="${c.paper}"/></g>
  ${names}
  <path d="M80 128H495" stroke="${c.line}" opacity=".5" stroke-width="2"/>
  ${track}
  <rect class="cursor" x="68" y="123" width="24" height="10" rx="5" fill="${c.ink}"/>
  <path d="${phone?'M34 145H586':'M555 26V128'}" stroke="${c.line}" opacity=".38"/>
  <g transform="translate(${phone?'34 144':'602 0'})">
  <text y="46" font-family="monospace" letter-spacing="1.5" fill="${c.muted}" font-size="20">30 DAYS · THROUGH ${days.at(-1).date}</text>
  <text y="102" font-size="30">${total} contributions</text>
  <g transform="translate(285 69)" stroke-linejoin="round" stroke-linecap="round" fill="none">
  <path d="${graph}" opacity=".43" stroke="${c.line}" stroke-width="3"/>
  <path class="glide" d="${graph}" pathLength="100" stroke="${c.muted}" stroke-width="5"/>
  <path class="point" d="${graph}" pathLength="100" stroke="${c.blue}" stroke-width="14"/>
  </g></g></g></svg>\n`;
}
if(process.argv.includes('--render')){
  const data=parsePublic(readFileSync('site/pins.html','utf8'),readFileSync('site/calendar.html','utf8'));
  const md=readFileSync('README.md','utf8');
  const start='<!-- pins -->',end='<!-- /pins -->';
  if(!md.includes(start)||md.indexOf(end)<md.indexOf(start)) throw Error('Missing pin markers');
  const updated=md.slice(0,md.indexOf(start)+start.length)+controls(data.pins)+md.slice(md.indexOf(end));
  const version='tabs~'+data.pins.join('~');
  writeFileSync('README.md',updated.replaceAll(/(profile-data\/pulse-[a-z-]+\.svg)(?:\?pins=[\w.,~-]+)?/g,'$1?pins='+version));
  console.log(data.pins,data.days.at(-1).date);
  mkdirSync('site/summary',{recursive:true});
  for(const [name,c] of Object.entries(themes)) for(const phone of [false,true]){
    data.pins.forEach((_,i)=>writeFileSync('motion/tab-'+data.pins.length+'-'+number(i)+'-'+name+(phone?'-mobile':'')+'.svg',tab(i,data.pins.length,c,phone)));
    writeFileSync('site/summary/pulse-'+name+(phone?'-mobile':'')+'.svg',summary(data,c,phone));
  }
}
