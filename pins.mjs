import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';

const series=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
function illustration(name,c){
  switch(name){
    case 'Leetcode-Problems':
      return series(10,i=>`<rect class="sort" x="${i*14}" y="-${22+i*4}" height="${22+i*4}" width="9" rx="3" fill="${i%3?c.line:c.blue}" style="animation-delay:-${i*.24}s"/>`);
    case 'AgriShield':
      return `<g fill="none" stroke="${c.line}" stroke-width="2">
        ${series(3,i=>`<g transform="translate(${23+i*44} -8)"><path d="M0 0V-30M0 -17Q-22 -19 -20 -36Q-2 -33 0 -17M0 -27Q0 -45 18 -49Q19 -31 0 -27" fill="${c.mist}"/></g>`)}
        <path d="M0 -7H135"/><g class="scan"><path stroke-width="12" opacity=".18" d="M0 0V-65"/><path d="M0 0V-65"/></g></g>`;
    case 'NutriVisionAI':
      return series(3,i=>`<g transform="translate(${36+34*i} -32)"><circle r="${30-6*i}" stroke="${i===1?c.blue:c.line}" fill="none" stroke-width="5" stroke-linecap="round" pathLength="100" stroke-dasharray="68 32" class="dial" style="animation-delay:-${i*1.6}s"/></g>`);
    case 'Portfolio':
      return series(11,i=>`<path class="wave" style="animation-delay:-${i*.14}s" stroke="${i%3?c.line:c.blue}" stroke-width="1.3" fill="none" d="M0 ${-34+i*2} C42 ${-112+i*6} 88 ${38-i*6} 139 ${-50+i*3}"/>`);
    case 'PiConnect':
      return series(3,i=>`<path class="line" pathLength="100" style="animation-delay:-${i*.9}s;animation-direction:${i===1?'reverse':'normal'}" fill="none" stroke="${i===1?c.blue:c.line}" stroke-width="5" stroke-linecap="round" d="M0 ${-50+i*18}H40l32 ${i===1?-14:12}h65"/>`);
    default:
      return series(9,i=>`<rect class="tile" style="animation-delay:-${i*.4}s" x="${(i%3)*44}" y="${-62+Math.floor(i/3)*22}" width="39" height="16" rx="3" fill="${i%2?c.line:c.blue}"/>`);
  }
}

export function card(name,c,phone){
  const w=phone?226:422,h=phone?110:96;
  const size=Math.min(phone?18:22,(phone?176:221)/(name.length*.55));
  const label=name.length>22?name.slice(0,19)+'…':name;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
<title>${name} · Open repository</title>
<style>
@keyframes sort{from{transform:scaleY(.32)}to{transform:scaleY(1)}}
@keyframes scan{from{transform:translateX(2px)}to{transform:translateX(130px)}}
@keyframes dial{to{transform:rotate(360deg)}}
@keyframes wave{from{transform:translateY(-9px)}to{transform:translateY(8px)}}
@keyframes line{to{stroke-dashoffset:-100}}
@keyframes tile{0%,70%,100%{opacity:.25}30%{opacity:1;transform:translateY(-3px)}}
.sort{animation:sort 1.7s ease-in-out infinite alternate}
.scan{animation:scan 2.4s ease-in-out infinite alternate}
.dial{animation:dial 6s linear infinite}
.wave{animation:wave 2s ease-in-out infinite alternate}
.line{stroke-dasharray:9 16;animation:line 4s linear infinite}
.tile{animation:tile 4s ease-in-out infinite}
@media(prefers-reduced-motion:reduce){*{animation:none}}
</style>
<defs><linearGradient id="bg"><stop stop-color="${c.paper}"/><stop offset="1" stop-color="${c.mist}"/></linearGradient></defs>
<rect width="${w}" height="${h}" rx="12" fill="url(#bg)"/>
<g transform="translate(${phone?'60 102) scale(.78':'265 80) scale(1'})">${illustration(name,c)}</g>
<text x="16" y="${phone?28:56}" fill="${c.ink}" font-family="Arial,sans-serif" font-weight="600" font-size="${Math.max(13,size).toFixed(1)}">${label}</text>
<path transform="translate(${phone?'194 15':'233 40'})" d="M0 14L14 0M1 0H14V13" stroke="${c.muted}" stroke-linejoin="round" stroke-linecap="round" stroke-width="2" fill="none"/>
</svg>\n`;
}

export function links(pins){
  return pins.map((name,i)=>{
    const path='./pins/'+name+'-';
    return `<a href="https://github.com/likithg2/${name}"><picture><source media="(max-width: 700px) and (prefers-color-scheme: dark)" srcset="${path}dark-mobile.svg"><source media="(max-width: 700px)" srcset="${path}light-mobile.svg"><source media="(prefers-color-scheme: dark)" srcset="${path}dark.svg"><img width="49%" src="${path}light.svg" alt="Open ${name} repository"></picture></a>${i%2?'\n\n':' '}`;
  }).join('').trim();
}

export function renderPins(pins,themes){
  if(!pins.every(name=>/^[\w.-]+$/.test(name))) throw Error('Invalid pin');
  mkdirSync('pins',{recursive:true});
  for(const name of pins) for(const [mode,c] of Object.entries(themes)) for(const phone of [false,true])
    writeFileSync('pins/'+name+'-'+mode+(phone?'-mobile':'')+'.svg',card(name,c,phone));
  const md=readFileSync('README.md','utf8');
  const start='<!-- pins -->',end='<!-- /pins -->';
  if(!md.includes(start)||md.indexOf(end)<md.indexOf(start)) throw Error('Missing pin markers');
  writeFileSync('README.md',md.slice(0,md.indexOf(start)+start.length)+'\n\n'+links(pins)+'\n\n'+md.slice(md.indexOf(end)));
}
