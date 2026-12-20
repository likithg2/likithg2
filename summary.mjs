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

// The trail is a counter, not a second calendar. All segments use the same clock.
export function trail(total,w,c){
  const unit=Math.max(1,Math.ceil(total/26));
  const count=Math.ceil(total/unit);
  const y=x=>Math.round(17*Math.sin(x*4*Math.PI/w));
  const time=x=>80*(x+32)/(w+64);
  const frames=Array.from({length:101},(_,i)=>{
    const x=(w+64)*i/100-32;
    return `${(i*.8).toFixed(2)}%{transform:translate(${x.toFixed(2)}px,${y(x)}px)}`;
  }).join('');
  let bites="";
  const food=Array.from({length:count},(_,i)=>{
    const x=Math.round(40+(w-80)*(i+.5)/count);
    bites+="@keyframes eat"+i+"{0%,"+(time(x)-.6).toFixed(2)+"%{opacity:1}"+time(x).toFixed(2)+"%,91%{opacity:0}96%,100%{opacity:1}}";
    const size=10+5*Math.min(1,(total-i*unit)/unit);
    return `<rect class="food" x="${x-size/2}" y="${y(x)-size/2}" width="${size}" height="${size}" rx="4" fill="${i%3===0?'#45976d':'#6aba88'}" style="animation-name:eat${i}"/>`;
  }).join('');
  const body=Array.from({length:9},(_,i)=>{
    const n=8-i, size=19-n;
    const delay=15*n*16*.8/(w+64);
    return `<g class="segment" style="animation-delay:${delay.toFixed(3)}s"><rect x="${-size/2}" y="${-size/2}" width="${size}" height="${size}" rx="5" fill="${n?c.blue:c.ink}" opacity="${1-n*.075}"/>${n?'':'<circle cx="3" cy="-2" r="2.5" fill="'+c.paper+'"/>'}</g>`;
  }).join('');
  return `<style>
    @keyframes follow{${frames}100%{transform:translateX(${w+32}px)}}
    ${bites}
    .food{animation-duration:15s;animation-iteration-count:infinite;animation-timing-function:linear}
    .segment{transform:translateX(-32px);animation:follow 15s linear infinite}
    @media(prefers-reduced-motion:reduce){.food,.segment{animation:none!important}.segment{display:none}}
  </style>${food}${body}`;
}

export function summary({pins,days},c,phone){
  const w=phone?620:1140,h=phone?356:220;
  const total=days.reduce((sum,d)=>sum+d.count,0);
  const pace=4.5, period=pace*pins.length,slot=100/pins.length;
  const track=pins.map((_,i)=>`<circle cx="${80+415*i/pins.length}" cy="128" r="5" fill="${c.line}"/>`).join('');
  const names=pins.map((name,i)=>{
    const display=name.length>26?name.slice(0,23)+'…':name;
    return `<text class="repo r${i}" style="animation-delay:-${(pins.length-i)*pace+1}s" x="80" y="104" font-size="${display.length>20?23:30}">${display}</text>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <title>${pins.join(', ')} · ${total} contributions over 30 days through ${days.at(-1).date}</title>
  <style>
  @keyframes rotatePin{0%{opacity:0;transform:translateY(18px)}${slot*.12}%,${slot*.87}%{opacity:1;transform:translateY(0)}${slot}%,100%{opacity:0;transform:translateY(-18px)}}
  @keyframes advance{to{transform:translateX(415px)}}
  .cursor{animation:advance ${period}s linear -1s infinite}
  .repo{opacity:0;animation:rotatePin ${period}s ease infinite}
  .r0{opacity:1}
  @media(prefers-reduced-motion:reduce){.repo,.cursor{animation:none}.cursor{display:none}}
  </style>
  <rect width="${w}" height="${h}" rx="16" fill="${c.paper}"/>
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
  <rect x="295" y="86" width="15" height="15" rx="4" fill="#45976d"/>
  <text x="320" y="101" font-size="20" fill="${c.muted}">≈ ${Math.max(1,Math.ceil(total/26))} contributions</text>
  </g></g>
  <g transform="translate(0 ${h-44})">${trail(total,w,c)}</g></svg>\n`;
}
if(process.argv.includes('--render')){
  const data=parsePublic(readFileSync('site/pins.html','utf8'),readFileSync('site/calendar.html','utf8'));
  console.log(data.pins,data.days.at(-1).date);
  mkdirSync('site/summary',{recursive:true});
  for(const [name,c] of Object.entries(themes)) for(const phone of [false,true])
    writeFileSync('site/summary/pulse-'+name+(phone?'-mobile':'')+'.svg',summary(data,c,phone));
}
