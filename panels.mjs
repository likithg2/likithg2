import {writeFileSync} from 'node:fs';
const mint='#86edd9', peach='#ffbf91', lilac='#c2adff',sky='#8dcaff';
const css=`
@keyframes follow{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes pulse{0%,100%{opacity:.3}50%{opacity:1}}
@keyframes draw{0%,10%{stroke-dashoffset:110}60%,100%{stroke-dashoffset:0}}
@keyframes move{to{stroke-dashoffset:-360}}
@keyframes spread{0%{transform:scale(.55);opacity:.85}80%,100%{transform:scale(1.7);opacity:0}}
@keyframes focus{0%,20%,100%{opacity:.035}7%,13%{opacity:.21}}
@keyframes trace{from{transform:translateX(-145px)}to{transform:translateX(1140px)}}
.spin,.spread{transform-box:fill-box;transform-origin:center}
.spin{animation:spin 13s linear infinite}
.follow{animation:follow 3.8s ease-in-out infinite}
.pulse{animation:pulse 2.9s ease infinite}
.draw{stroke-dasharray:110;animation:draw 5s ease infinite alternate}
.wire{stroke-dasharray:18 162;animation:move 7s linear infinite}
.spread{animation:spread 3.5s ease-out infinite}
.focus{opacity:.09;animation:focus 10s linear infinite}
.trace{animation:trace 9s linear infinite}
@media(prefers-reduced-motion:reduce){*{animation:none!important}.spread,.trace{display:none}}
`;
function render(id,w,h,title,body) {
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
<title>${title}</title>
<defs>
<linearGradient id="bg" x2=".9" y2="1"><stop stop-color="#0e1530"/><stop offset="1" stop-color="#201f43"/></linearGradient>
<linearGradient id="ray"><stop stop-color="#bbaaff" stop-opacity="0"/><stop offset="1" stop-color="#bbaaff"/></linearGradient>
</defs>
<style>${css}</style>
<rect width="${w}" height="${h}" rx="21" fill="url(#bg)"/>
<g font-family="Arial,sans-serif" fill="#fff8f0">${body}</g></svg>`;
 writeFileSync(id+'.svg',svg);
}
function text(x,y,s,size=24,c='#fff5ed',other='') {
 return `<text x="${x}" y="${y}" font-size="${size}" fill="${c}" ${other}>${s}</text>`;
}
function path(d,cls='',width=3) {
 return `<path d="${d}" class="${cls}" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="${width}"/>`;
}
function dot(x,y,r,cls='') {
 return `<circle class="${cls}" cx="${x}" cy="${y}" r="${r}" fill="currentColor"/>`;
}
const db=path('M4 9C4 1 36 1 36 9V31C36 39 4 39 4 31ZM4 9C4 17 36 17 36 9M4 20C4 28 36 28 36 20');
const nodes=path('M5 9L21 5L35 19L21 35L5 30Z M5 9L21 35 M5 30L21 5 M5 9L35 19L5 30', '',1.8)+
 [[5,9],[21,5],[35,19],[21,35],[5,30]].map(([x,y])=>dot(x,y,4)).join('');
const atom='<g class="spin">'+[0,60,120].map(a=>'<ellipse cx="20" cy="20" rx="21" ry="8" fill="none" stroke="currentColor" stroke-width="2" transform="rotate('+a+' 20 20)"/>').join('')+'</g>'+dot(20,20,3);
const symbol=s=>text(20,29,s,24,'currentColor','font-weight="700" text-anchor="middle"');
const rows=[
 ['Languages',mint,[
 ['Java',path('M4 18H29V26Q29 33 18 33H14Q4 33 4 26ZM29 20Q42 18 31 28M3 38H31')+path('M14 14C6 8 23 7 17 1M22 13Q20 9 26 6','pulse')],
 ['Python',path('M4 12H14V5Q14 2 20 2H27Q31 2 31 8V19H13V28H4ZM36 28H26V35Q26 38 20 38H13Q9 38 9 32M36 28V12H32')+dot(20,8,2)+dot(20,32,2)],
 ['JavaScript',symbol('JS')],['Kotlin',path('M4 4H36L20 20L36 36H4ZM4 22L22 4')],['SQL',db]]],
 ['Web',sky,[
 ['React',atom],['Node.js',path('M20 2L36 11V29L20 38L4 29V11Z')+text(20,27,'N',20,'currentColor','text-anchor="middle" font-weight="bold"')],
 ['Express',symbol('ex')],['FastAPI',path('M24 1L5 23H18L14 39L35 16H21Z','pulse')],
 ['Tailwind',path('M2 17Q9 3 21 12Q30 19 38 10Q29 24 18 16Q11 10 2 17ZM2 30Q9 16 21 25Q30 32 38 23Q29 37 18 29Q11 23 2 30Z')]]],
 ['Data &amp; ML',lilac,[
 ['MySQL',db+dot(27,30,2,'pulse')],['MongoDB',path('M20 1Q-3 24 20 35Q43 24 20 1ZM20 15V39')],
 ['TensorFlow',path('M4 12L20 3L36 12M20 4V37M20 18L32 25','',5)],
 ['Keras',symbol('K')],['XGBoost',nodes]]],
 ['Tools',peach,[
 ['Git',path('M10 4V34M10 24Q31 24 31 10')+dot(10,6,5)+dot(10,34,5)+dot(31,8,5)],
 ['Linux',path('M4 8L16 20L4 32')+path('M21 31H36','pulse')],
 ['Postman',path('M3 20L37 3L25 37L18 23ZM18 23L37 3')],
 ['SSH',path('M10 18V12A10 10 0 0 1 30 12V18M5 18H35V37H5Z')+dot(20,27,3,'pulse')],
 ['Vercel','<path fill="currentColor" d="M20 3L39 36H1Z"/>']]]];
const header=(title,sub)=>text(38,52,title,31,'#fff7ee','font-weight="700"')+
 text(1158,50,sub,19,'#bdb9e3','font-family="monospace" letter-spacing="2" text-anchor="end"')+
 '<path d="M38 76H1160" stroke="#404669"/><rect class="trace" x="0" y="75" width="150" height="2" fill="url(#ray)"/>';
const lanes=rows.map(([title,color,skills],r)=>{
 const cells=skills.map(([label,icon],i)=>{
 const delay=2*i+r*.42-10;
 return `<g transform="translate(${202+i*193} 0)">
 <rect x="0" y="0" width="181" height="105" rx="15" fill="#ffffff" opacity=".028"/>
 <rect class="focus" style="animation-delay:${delay}s" width="181" height="105" rx="15" fill="${color}"/>
 <g transform="translate(70 14)" color="${color}"><g class="follow" style="animation-delay:${delay}s">${icon}</g></g>
 ${text(90,87,label,23,'#eeeefa','text-anchor="middle" font-weight="600"')}</g>`;
 }).join('');
 return `<g transform="translate(0 ${96+r*119})" color="${color}">
 ${text(37,47,title,25,color,'font-weight="600"')}${path('M38 68H165','',1)}${path('M38 68H165','wire',4)}${cells}</g>`;
}).join('');
render('skills',1200,584,'Languages, frameworks, data science and development tools',header('My toolkit','20 TECHNOLOGIES')+lanes);
const steps=[
 [mint,'2023 – 2027','B.E. Computer Science','Bangalore Institute of Technology'],
 [peach,'SEP – NOV 2025','Android Developer Intern','InnovationHub Technologies'],
 [lilac,'BEYOND CODE','NCC · B &amp; C certificates','Three years of training · Two camps']
];
const line=steps.map(([color,date,title,body],i)=>`<g transform="translate(${40+i*389} 0)" color="${color}">
${text(0,126,date,20,color,'font-family="monospace" letter-spacing="1"')}
<g transform="translate(13 167)"><circle r="13" fill="#191f3a" stroke="${color}" stroke-width="3"/>${dot(0,0,6)}<circle r="12" stroke="${color}" fill="none" class="spread" style="animation-delay:-${i}s"/></g>
${text(0,224,title,25,'#fff9f3','font-weight="bold"')}
${text(0,260,body,21,'#cbcee8')}</g>`).join('');
render('journey',1200,300,'Education, internship and NCC training',header('My journey','BENGALURU · INDIA')+
 '<path d="M53 167H1155" stroke="#454d71" stroke-width="3"/><path d="M53 167H1155" class="wire" stroke="#a5f0df" stroke-width="3"/>'+line);
const mobileSkills=rows.map(([heading,color,tools],r)=>{
 const cells=tools.map(([label,icon],i)=>`<g transform="translate(0 ${42+i*64})">
 <rect width="264" height="58" rx="11" fill="currentColor" opacity=".045"/>
 <rect class="focus" style="animation-delay:${2*i+r*.42-10}s" width="264" height="58" rx="11" fill="currentColor"/>
 <g transform="translate(16 10) scale(.9)"><g class="follow" style="animation-delay:-${i*.4}s">${icon}</g></g>
 ${text(70,38,label,25)}</g>`).join('');
 return `<g transform="translate(${26+r%2*283} ${92+Math.floor(r/2)*377})" color="${color}">${text(2,25,heading,26,color,'font-weight="bold"')}${cells}</g>`;
}).join('');
render('skills-phone',600,852,'Technology toolkit',text(28,54,'My toolkit',35,'#fff5ee','font-weight="bold"')+mobileSkills);
const mobileSteps=steps.map(([color,date,title,body],i)=>`<g transform="translate(48 ${114+133*i})" color="${color}">
 ${dot(0,2,9)}<circle r="12" cy="2" fill="none" stroke="${color}" class="spread" style="animation-delay:-${i}s"/>
 ${text(38,10,date,21,color,'font-family="monospace"')}
 ${text(38,49,title,29,'#fff5ee','font-weight="bold"')}${text(38,82,body,24,'#cbcee8')}</g>`).join('');
render('journey-phone',600,507,'My journey',text(30,55,'My journey',35,'#fff5ee','font-weight="bold"')+
 '<path d="M48 115V382" stroke="#584e8a" stroke-width="3"/><path d="M48 115V382" stroke="#b9f6ee" stroke-width="4" class="wire"/>'+mobileSteps);
for(const [id,label,color,icon] of [
 ['portfolio','Portfolio',peach,path('M3 12H37V36H3ZM13 12V5H27V12M3 21H37M18 21V25H22V21')],
 ['linkedin','LinkedIn',sky,symbol('in')],
 ['practice','Java practice',mint,path('M12 8L1 20L12 32M28 8L39 20L28 32M23 5L17 35')]
]) render(id,400,85,label,`<g transform="translate(28 23)" color="${color}"><g class="follow">${icon}</g></g>
${text(95,53,label,30,color,'font-weight="bold"')}<g color="${color}" transform="translate(340 23)">${path('M6 32L32 6M9 6H32V29','draw',3)}</g>`);
