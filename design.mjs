import {writeFileSync} from 'node:fs';
import {renderWork} from './work-art.mjs';

export const themes={
  light:{paper:'#f2f4ee',mist:'#dce8e5',ink:'#314745',muted:'#4b6866',line:'#588e88',blue:'#657d9a'},
  dark:{paper:'#202c32',mist:'#2b3e44',ink:'#dfebe7',muted:'#afc8c2',line:'#8bbcb3',blue:'#94abc9'}
};

function ribbon(n) {
  const t=n/38;
  const y=155+t*140;
  const top=35+205*t;
  return `<path d="M320 ${y} C535 ${y-80}, 570 ${360-230*t}, 718 ${167+t*77} S890 ${top-114}, 1030 ${top+30} S1260 ${228-t*322}, 1380 125"/>`;
}
function city(c,h) {
  const towers=Array.from({length:12},(_,i)=>{
    const rise=[22,32,16,44,27,15,35,25,50,28,18,32][i];
    const x=i*50;
    return `<path d="M${x} 0v-${rise}h12v-4h18v4h10V0Z"/><path stroke="${c.paper}" stroke-width="4" stroke-dasharray="5 4" d="M${x+6} ${8-rise}h29m-29 8h29"/>`;
  }).join('');
  return `<g transform="translate(0 ${h-11})" fill="${c.line}" opacity=".23"><g class="city">${[0,600,1200].map(x=>'<g transform="translate('+x+' 0)">'+towers+'</g>').join('')}</g></g>`;
}
function rail(c,w,h) {
  const cars=Array.from({length:3},(_,i)=>{
    const windows=Array.from({length:i===2?5:6},(_,n)=>'<rect x="'+(11+14*n)+'" y="7" width="9" height="7" rx="1.6" fill="'+c.paper+'"/>').join('');
    return `<g transform="translate(${i*100} 0)">
      <path fill="${c.muted}" d="${i===2?'M0 5Q0 2 5 2H75Q82 2 89 10L99 20Q102 26 92 26H0Z':'M0 6Q0 2 6 2H92Q98 2 98 6V26H0Z'}"/>
      ${windows}
      <path d="M1 19H96" stroke="${c.mist}" stroke-width="2"/>
      <g fill="${c.ink}"><circle cx="12" cy="27" r="3"/><circle cx="82" cy="27" r="3"/></g>
    </g>`;
  }).join('');
  return `<g transform="translate(0 ${h-41})">
    <path d="M0 31H${w}M0 36H${w}" stroke="${c.line}" stroke-opacity=".46"/>
    <g class="train"><g transform="scale(.86 1)">${cars}</g></g>
  </g>`;
}
function banner(c,phone) {
  const [w,h]=phone?[700,324]:[1200,318];
  const left=phone?38:63;
  const wave=phone?'translate(249 32) scale(.45 .8)':'translate(0 0)';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img">
<title>Likith G · Bengaluru, India · Java, full stack and applied ML</title>
<defs>
<linearGradient id="paper"><stop stop-color="${c.paper}"/><stop offset="1" stop-color="${c.mist}"/></linearGradient>
<linearGradient id="lines" gradientUnits="userSpaceOnUse" x1="448" x2="1230">
<stop stop-color="${c.line}" stop-opacity="0"/><stop offset=".35" stop-color="${c.line}" stop-opacity=".57"/><stop offset=".74" stop-color="${c.blue}" stop-opacity=".73"/><stop offset="1" stop-color="${c.line}" stop-opacity=".42"/>
</linearGradient>
<clipPath id="frame"><rect width="${w}" height="${h}" rx="17"/></clipPath>
<style>
@keyframes drift {from{transform:translate(-22px,14px)}to{transform:translate(20px,-16px)}}
.thread{animation:drift 5s ease-in-out infinite alternate}
@keyframes panorama{to{transform:translateX(-600px)}}
.city{animation:panorama 46s linear infinite}
@keyframes stream{to{stroke-dashoffset:-110}}
.stream{stroke-dasharray:9 46;animation:stream 8s linear infinite}
@keyframes cross {from{transform:translateX(-262px)}to{transform:translateX(${w+4}px)}}
.train{animation:cross ${phone?11:16}s linear infinite;animation-delay:${phone?-6:-9}s;opacity:.94}
@media(prefers-reduced-motion:reduce){.thread,.train,.city,.stream{animation:none}.stream{display:none}.train{transform:translateX(${w-324}px)}}
</style>
</defs>
<g clip-path="url(#frame)">
<rect width="${w}" height="${h}" fill="url(#paper)"/>
<g transform="${wave}" fill="none" stroke="url(#lines)" stroke-width="1.6">
${Array.from({length:39},(_,i)=>'<g class="thread" style="animation-delay:-'+(i*.17).toFixed(2)+'s">'+ribbon(i)+(i%13===6?ribbon(i).replace('<path ', '<path class="stream" pathLength="100" stroke-width="5" style="animation-delay:-'+i/6+'s" '):'')+'</g>').join('\n')}
</g>
<g transform="translate(${left} 0)">
<text y="65" font-size="${phone?23:19}" fill="${c.muted}" font-family="monospace" letter-spacing="3">BENGALURU, INDIA</text>
<text x="-4" y="178" fill="${c.ink}" font-size="${phone?94:106}" font-family="Georgia,serif" letter-spacing="-4">Likith G</text>
<text y="241" font-size="${phone?27:26}" font-family="Arial,sans-serif" fill="${c.muted}">Java   /  Full stack   /  Applied ML</text>
</g>
${city(c,h)}${rail(c,w,h)}</g></svg>\n`;
}

for(const [theme,colors] of Object.entries(themes)) {
  for(const phone of [false,true]) {
    writeFileSync('motion/rail-'+theme+(phone?'-mobile':'')+'.svg',banner(colors,phone));
    renderWork(colors,theme+(phone?'-mobile':''),phone);
  }
}
