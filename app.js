'use strict';
const projects=[
  ['StillValid','stillvalid','01 / WEB · OFFLINE','When a lab changes rooms twice, which notice still counts? Compare the source and issue time before adding a date to your calendar.','Room A was confirmed. A newer notice says Room B.','Official update','Forwarded message','Room B · latest verified update','Keep Room A under review. Export paused.'],
  ['Waitless','waitless','02 / ANDROID · JAVA','Set a fallback for a message you need. A notification that only says “sending soon” should leave the timer running.','You’re waiting for a Google Meet link.','Sending soon','Meet link received','Still waiting · fallback stays on','Possible match · check the link before finishing'],
  ['Relief Relay','relief-relay','03 / NODE.JS · SQLITE','Follow a shipment from reservation to handoff. This training simulator reopens missing demand without adding imaginary stock.','10 cases dispatched. How many arrived?'],
  ['Handin Check','handin-check','04 / JAVASCRIPT · CLI','Check a submission offline before uploading. Try the word limit from a 200–250 word brief.','How many words are in the report?']
];
const el=id=>document.getElementById(id);
const nav=document.querySelector('nav');
const controls=el('controls');
function button(root,text,fn) {
  const b=document.createElement('button');
  b.textContent=text;
  b.onclick=fn;
  root.append(b);
  return b;
}
let active=0;
function select(i) {
  active=i;
  const [title,slug,stack,body,question,a,b,yes,no]=projects[i];
  [...nav.children].forEach((item,k)=>item.setAttribute('aria-pressed',String(i===k)));
  el('stack').textContent=stack;
  el('name').textContent=title;
  el('intro').textContent=body;
  el('question').textContent=question;
  el('source').href='https://github.com/likithg2/'+slug;
  el('live').href=i===3?'https://github.com/likithg2/handin-check/archive/refs/tags/v1.0.1.zip':'https://likithg2.github.io/'+slug+'/';
  el('live').textContent=i===3?'Download ZIP ↓':'Launch app ↗';
  const show=text=>{el('out').textContent=text;};
  controls.replaceChildren();
  if(i<2) {
    show('Choose a message to see the outcome.');
    button(controls,a,()=>show(yes));
    button(controls,b,()=>show(no));
  } else {
    const slider=document.createElement('input');
    slider.type='range';
    slider.max=i===2?10:350;
    slider.value=i===2?7:220;
    slider.setAttribute('aria-label',question);
    controls.append(slider);
    slider.oninput=()=>{
      const n=Number(slider.value);
      if(i===2) show(n+' received · '+(10-n)+' still needed');
      else show(n+' words · '+(n<200?'Add '+(200-n):n>250?'Remove '+(n-250):'Within limit'));
    };
    slider.oninput();
  }
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
    el('project').animate([{opacity:.55,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:240});
}
function navigate(i) {
  history.replaceState(null,'','#'+projects[i][1]);
  select(i);
}
projects.forEach(([name],i)=>button(nav,name,()=>navigate(i)));
nav.onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight'].includes(e.key)) return;
  e.preventDefault();
  navigate((active+(e.key==='ArrowLeft'?-1:1)+projects.length)%projects.length);
  nav.children[active].focus();
};
function route(){select(Math.max(0,projects.findIndex(p=>'#'+p[1]===location.hash)));}
window.addEventListener('hashchange',route);
route();
