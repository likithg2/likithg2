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
<title id="title">Likith G · Bengaluru · Java, AI and full-stack development</title>
<defs>
<linearGradient id="sky" x2="0" y2="1"><stop stop-color="#0b1236"/><stop offset=".38" stop-color="#302966"/><stop offset=".64" stop-color="#a25491"/><stop offset=".82" stop-color="#ffac78"/><stop offset="1" stop-color="#fab68d"/></linearGradient>
<linearGradient id="shade"><stop stop-color="#0a122e"/><stop offset=".36" stop-color="#0d1533" stop-opacity=".91"/><stop offset=".7" stop-color="#191741" stop-opacity="0"/></linearGradient>
<radialGradient id="halo"><stop stop-color="#ffcc92" stop-opacity=".65"/><stop offset="1" stop-color="#ff9b82" stop-opacity="0"/></radialGradient>
<clipPath id="round"><rect width="1200" height="366" rx="22"/></clipPath>
<style>
@keyframes rail {from{transform:translateX(-470px)}to{transform:translateX(1250px)}}
@keyframes shine {50%{opacity:.22}}
@keyframes meteor {0%,70%{opacity:0;transform:translate(0,0)}74%{opacity:1}87%,100%{opacity:0;transform:translate(-290px,110px)}}
@keyframes cycle {0%,27%{opacity:1;transform:translateY(0)}32%{opacity:0;transform:translateY(-22px)}33%,94%{opacity:0;transform:translateY(22px)}100%{opacity:1;transform:translateY(0)}}
@keyframes countdown {from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes shimmer {50%{opacity:.45;transform:translateX(12px)}}
.focus{animation:cycle 15s ease infinite}.second{animation-delay:-10s;opacity:0}.third{animation-delay:-5s;opacity:0}
.progress{transform-origin:68px 326px;animation:countdown 5s linear infinite}
.ripples{animation:shimmer 5s ease-in-out infinite alternate}
.train{animation:rail 24s linear infinite;animation-delay:-16s}
.spark{animation:shine 3s ease-in-out infinite}.meteor{animation:meteor 8s ease infinite}
@media(prefers-reduced-motion:reduce){*{animation:none!important}.train{transform:translateX(710px)}.meteor{display:none}}
</style>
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
<g font-family="monospace" font-size="19" fill="#ffc99c">
<circle cx="73" cy="54" r="6" fill="#89f2d4" class="spark"/>
<text x="96" y="61" letter-spacing="4">BENGALURU / INDIA</text>
<text x="59" y="160" font-family="Arial,sans-serif" font-weight="700" font-size="104" letter-spacing="-5" fill="#fff8ed">Likith G<tspan fill="#ffae88">.</tspan></text>
<g font-family="Arial,sans-serif" font-size="32" font-weight="700">
<text x="66" y="213" fill="#a2f1dd">Java</text>
<text x="164" y="213" fill="#817ab4">/</text>
<text x="204" y="213" fill="#d7c4ff">AI &amp; ML</text>
<text x="354" y="213" fill="#817ab4">/</text>
<text x="394" y="213" fill="#ffcf9f">Full Stack</text>
</g>
<rect x="64" y="254" width="525" height="74" rx="12" fill="#0a112b" stroke="#57547f"/>
<text x="84" y="299" font-size="26" fill="#87efd9">❯</text>
${[['AgriShield','95.94% accuracy'],['NutriVision AI','29 indicators'],['PiConnect','16 file formats']].map(([name,result],i)=>
  '<text class="focus '+['first','second','third'][i]+'" x="117" y="298" font-size="22" fill="#fff5e8">'+name+'<tspan x="320" fill="#c3b4f6">→</tspan><tspan x="357" fill="#94edd8">'+result+'</tspan></text>').join('')}
<rect class="progress" x="68" y="325" width="516" height="3" rx="1.5" fill="#ffb68c"/>
</g></g></svg>`;
writeFileSync('bengaluru.svg',svg);
