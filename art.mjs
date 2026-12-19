import {writeFileSync} from 'node:fs';
let seed=144;
const pick=n=>{seed=(seed*16807)%2147483647;return seed%n};
const series=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
const box=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>';
function city(start,base,color,scale) {
  let x=start;
  let skyline='';
  while(x<1240) {
    const w=22+pick(39),h=Math.round((24+pick(scale))*(x<560?.35:1)),y=base-h;
    skyline+=box(x,y,w,h,color)+box(x+5,y-6,w/3,7,color);
    if(pick(4)===1) skyline+=box(x+8,y-20,2,20,color)+box(x+8,y-20,2,2,'#ff9173');
    for(let j=y+7;j<base-5;j+=10) for(let k=x+6;k<x+w-6;k+=9) {
      if(pick(5)<2) skyline+=box(k,j,4,3,['#779cc8','#ec9679','#ffdf9f','#575a93'][pick(4)]);
    }
    x+=w+pick(6);
  }
  return skyline;
}
const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 366" width="1200" height="366" role="img" aria-labelledby="title">
<title id="title">Likith G · Bengaluru · Full-stack web, Android and machine learning</title>
<defs>
<linearGradient id="sky" x2="0" y2="1"><stop stop-color="#0b1236"/><stop offset=".38" stop-color="#302966"/><stop offset=".64" stop-color="#a25491"/><stop offset=".82" stop-color="#ffac78"/><stop offset="1" stop-color="#fab68d"/></linearGradient>
<linearGradient id="shade"><stop stop-color="#0a122e"/><stop offset=".36" stop-color="#0d1533" stop-opacity=".91"/><stop offset=".7" stop-color="#191741" stop-opacity="0"/></linearGradient>
<radialGradient id="halo"><stop stop-color="#ffcc92" stop-opacity=".65"/><stop offset="1" stop-color="#ff9b82" stop-opacity="0"/></radialGradient>
<clipPath id="round"><rect width="1200" height="366" rx="22"/></clipPath>
<style>
@keyframes rail {from{transform:translateX(-470px)}to{transform:translateX(1250px)}}
@keyframes shine {50%{opacity:.22}}
@keyframes meteor {0%,70%{opacity:0;transform:translate(0,0)}74%{opacity:1}87%,100%{opacity:0;transform:translate(-290px,110px)}}
@keyframes type {0%,76%{width:490px}88%,90%{width:0}100%{width:490px}}
@keyframes cursor {0%,76%{transform:translateX(490px)}88%,90%{transform:translateX(0)}100%{transform:translateX(490px)}}
@keyframes cycle {0%,28%{opacity:1}29%,99%{opacity:0}100%{opacity:1}}
@keyframes shimmer {50%{opacity:.45;transform:translateX(12px)}}
.focus{animation:cycle 18s linear infinite}.android{animation-delay:-12s;opacity:0}.ml{animation-delay:-6s;opacity:0}
.ripples{animation:shimmer 5s ease-in-out infinite alternate}
.train{animation:rail 24s linear infinite;animation-delay:-16s}
.spark{animation:shine 3s ease-in-out infinite}.meteor{animation:meteor 8s ease infinite}
.words{animation:type 6s steps(28) infinite}.caret{animation:cursor 6s steps(28) infinite}
@media(prefers-reduced-motion:reduce){*{animation:none!important}.train{transform:translateX(710px)}.caret,.meteor{display:none}}
</style>
<clipPath id="type"><rect class="words" x="64" y="194" height="52" width="490"/></clipPath>
</defs>
<g clip-path="url(#round)">
<rect width="1200" height="366" fill="url(#sky)"/>
${series(155,i=>'<circle cx="'+pick(1200)+'" cy="'+pick(184)+'" r="'+(pick(12)+4)/10+'" fill="#ffeaca" opacity=".'+(4+pick(6))+'"/>')}
<circle cx="931" cy="125" r="187" fill="url(#halo)"/>
<circle cx="931" cy="125" r="66" fill="#ffdfad"/>
<path d="M812 131h117l-13 4H788zM944 160h147l18 4H956z" fill="#ed8d96" opacity=".65"/>
<path class="meteor" d="M900 9l-96 34 4 1z" fill="white"/>
<g class="spark" fill="#fff">${series(19,()=>'<path transform="translate('+(530+pick(670))+' '+pick(170)+')" d="M0-5L1-1 5 0 1 1 0 5 -1 1 -5 0 -1-1Z"/>')}</g>
<path fill="#605083" d="M0 279L440 198 510 224 623 169 673 197 783 149 886 215 947 193 1044 138 1100 180 1200 125V320H0Z"/>
<path fill="#393666" d="M0 310L500 249 620 206 710 250 811 183 899 219 1020 186 1059 212 1200 160V315H0Z"/>
${city(0,293,'#2d2d57',87)}
${city(0,309,'#181e40',112)}
<path d="M766 237L787 110 808 237M780 149H794M775 177H799M772 201H802M787 110V71" fill="none" stroke="#151832" stroke-width="4"/>
<path d="M778 138H796M773 180H801" stroke="#161934" stroke-width="9"/>
<circle cx="787" cy="71" r="3" class="spark" fill="#ff937c"/>
<rect y="309" width="1200" height="57" fill="#20234b"/>
${series(180,()=>box(pick(1200),310+pick(55),pick(49)+2,1,['#4c487f','#8472a5','#372e68','#b87883'][pick(4)]))}
<g class="ripples">${series(40,()=>box(880+pick(97),309+pick(57),pick(32),1,'#ffb685'))}</g>
<path d="M0 293H1200" stroke="#10162e" stroke-width="13"/>
${series(12,i=>box(i*115,297,9,70,'#10162e'))}
<g class="train">${series(4,i=>'<g transform="translate('+i*110+' 262)"><rect width="108" height="25" rx="5" fill="#252443" stroke="#ab93a3"/>'+box(0,18,108,3,'#e47965')+series(8,k=>box(6+k*12,5,8,9,'#ffcb86'))+'</g>')}<circle cx="438" cy="279" r="3" fill="#fff0cf"/></g>
<rect width="1200" height="366" fill="url(#shade)"/>
<g font-family="monospace" font-size="20" fill="#ffc99c"><text x="65" y="80" letter-spacing="4">BENGALURU  /  INDIA</text>
<text x="60" y="181" font-family="Arial,sans-serif" font-weight="700" font-size="95" letter-spacing="-4" fill="#fff8ed">Likith G</text>
<g clip-path="url(#type)" fill="#dbddff" font-size="28">
<text x="66" y="227" class="focus">Full-stack developer</text>
<text x="66" y="227" class="focus android">Android development</text>
<text x="66" y="227" class="focus ml">Machine learning</text>
</g>
<rect class="caret" x="65" y="201" width="3" height="31" fill="#ffc99c"/>
<text x="66" y="310" font-size="19" letter-spacing="2" fill="#caccf5">B.E. COMPUTER SCIENCE · 2027</text></g></g></svg>`;
writeFileSync('skyline.svg',svg.replaceAll('490px','340px').replaceAll('steps(28)','steps(20)'));
