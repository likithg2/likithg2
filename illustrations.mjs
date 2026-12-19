import {writeFileSync} from 'node:fs';

function card(file,name,tag,color,art) {
  const image=`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="290" viewBox="0 0 400 290" role="img">
<title>${name} · ${tag}</title>
<defs>
<radialGradient id="glow"><stop stop-color="${color}" stop-opacity=".18"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>
<pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="10" cy="10" r="1.4" fill="#c3bce6" opacity=".13"/></pattern>
</defs>
<style>
@keyframes send{0%{transform:translateX(0);opacity:0}15%,85%{opacity:1}100%{transform:translateX(92px);opacity:0}}
@keyframes scan{0%,100%{transform:translateY(-49px)}50%{transform:translateY(49px)}}
@keyframes turn{to{transform:rotate(360deg)}}
@keyframes blink{50%{opacity:.35}}
.send{animation:send 2.8s ease-in-out infinite}.back{animation:send 2.8s ease-in-out infinite reverse;animation-delay:-1s}
.scan{animation:scan 4s ease-in-out infinite}.turn{transform-origin:200px 110px;animation:turn 22s linear infinite}.light{animation:blink 2s ease-in-out infinite}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style>
<rect width="400" height="290" rx="22" fill="#111630"/>
<rect width="400" height="290" rx="22" fill="url(#dots)"/>
<ellipse cx="200" cy="110" rx="199" ry="157" fill="url(#glow)"/>
<path d="M353 43l19-19m-17 0h17v17" stroke="${color}" fill="none" stroke-width="3" stroke-linecap="round"/>
${art}
<text text-anchor="middle" x="200" y="232" font-family="Arial,sans-serif" font-weight="700" font-size="34" fill="#fff8ef">${name}</text>
<text text-anchor="middle" x="200" y="267" font-family="monospace" font-size="18" letter-spacing="2" fill="${color}">${tag}</text>
</svg>`;
  writeFileSync(file+'.svg',image);
}

card('pi','PiConnect','ANDROID · KOTLIN','#a5f0e3',`
<rect x="72" y="36" width="82" height="144" rx="15" fill="#161832" stroke="#aceee9" stroke-width="4"/>
<rect x="80" y="52" width="66" height="108" rx="6" fill="#294563"/>
<path d="M94 84l11 10-11 10m19 0h18M103 170h20" stroke="#a1f7df" stroke-width="5" stroke-linecap="round" fill="none"/>
<g transform="translate(247 53)">
<rect width="92" height="110" rx="10" fill="#216a64" stroke="#a5f0df" stroke-width="3"/>
<path d="M12 12H79" stroke="#ffe19d" stroke-width="7" stroke-dasharray="4 4"/>
<path d="M17 30h46v41H17z" fill="#171f3a" stroke="#81cdc6" stroke-width="2"/>
<rect x="9" y="85" width="33" height="29" rx="3" fill="#a9cdd5"/><rect x="50" y="85" width="33" height="29" rx="3" fill="#a9cdd5"/>
<circle cx="77" cy="35" r="5" fill="#ffb783" class="light"/></g>
<path d="M158 92h86m-86 30h86" stroke="#a5f0e3" stroke-dasharray="4 6" stroke-width="2"/>
<circle class="send" cx="155" cy="92" r="6" fill="#a5f0e3"/><circle class="back" cx="155" cy="122" r="6" fill="#ffcc93"/>`);

card('agri','AgriShield','VISION · FASTAPI','#b7e898',`
<g stroke="#b7e898" fill="none" stroke-width="4" stroke-linecap="round"><path d="M119 65V39h26m110 0h26v26m0 82v26h-26m-110 0h-26v-26"/></g>
<path d="M200 72C121 40 124 154 188 159Q199 156 213 159C276 152 278 43 200 72Z" fill="#e76460"/>
<path d="M200 72C144 53 133 119 169 140Q206 163 238 120Q262 64 200 72" fill="#ff8d6c"/>
<path d="M200 72Q193 52 204 45M200 73L173 63 191 77 176 88 202 80 224 91 212 74 231 63Z" fill="#93d780" stroke="#99d787" stroke-width="6" stroke-linejoin="round"/>
<path d="M167 94q-8 8-6 19" stroke="#ffd2a1" stroke-width="8" stroke-linecap="round" fill="none"/>
<g class="scan"><path d="M109 106h182" stroke="#bdffaf" stroke-width="12" opacity=".22"/><path d="M109 106h182" stroke="#e5ffd0" stroke-width="3"/></g>`);

card('nutri','NutriVision AI','REACT · NODE.JS','#ffc293',`
<g class="turn" fill="none" stroke-linecap="round" stroke-width="7">
<circle cx="200" cy="110" r="78" stroke="#ffb78b" stroke-dasharray="202 300"/>
<circle cx="200" cy="110" r="78" stroke="#bbb2ff" stroke-dasharray="134 370" stroke-dashoffset="-222"/>
<circle cx="200" cy="110" r="78" stroke="#98e6cf" stroke-dasharray="94 408" stroke-dashoffset="-377"/></g>
<circle cx="200" cy="110" r="62" fill="#ffe2bd"/><circle cx="200" cy="110" r="52" fill="#fff6d9"/>
<path d="M199 67q-52 2-39 53q43 1 39-53" fill="#5ea878"/><path d="M159 120l26-34" stroke="#a1db84" stroke-width="4"/>
<circle cx="218" cy="91" r="20" fill="#f17964"/><circle cx="218" cy="91" r="14" fill="none" stroke="#ffb08a" stroke-width="4"/>
<rect x="174" y="119" width="56" height="25" rx="12" transform="rotate(-17 202 132)" fill="#f2ad57"/>
<path d="M95 67v33q12 14 24 0V67m-12 0v87m195 0V67q-18 10-18 49h18" transform="translate(-6)" stroke="#e6d9fb" stroke-width="6" stroke-linecap="round" fill="none"/>`);
