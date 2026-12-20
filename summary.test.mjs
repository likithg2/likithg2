import test from 'node:test';
import assert from 'node:assert/strict';
import {parsePublic,summary} from './summary.mjs';
import {themes} from './design.mjs';
const date=i=>'2026-09-'+String(i).padStart(2,'0');
const rows=Array.from({length:30},(_,i)=>'<td data-date="'+date(i+1)+'" id="contribution-day-component-0-'+i+'"><tool-tip for="contribution-day-component-0-'+i+'">'+(i===4?'1 contribution':'No contributions')+' on Sept</tool-tip>');
const pin='<a title="PINNED_REPO" href="/likithg2/Sample">';
test('preserve public activity and reject missing or incomplete data',()=>{
  const data=parsePublic(pin,rows.join(''));
  assert.equal(data.days[4].count,1);
  assert.equal(data.days[0].count,0);
  assert.throws(()=>parsePublic(pin,rows.slice(1).join('')));
  assert.throws(()=>parsePublic('',rows.join('')));
  const svg=summary(data,themes.dark,true);
  assert.match(svg,/prefers-reduced-motion/);
  assert.deepEqual(data.pins,['Sample']);
  assert.doesNotMatch(svg,/<script|href=|foreignObject/i);
});
test('summary keeps totals without a snake trail',()=>{
  for(const phone of [true,false]){
    const svg=summary({pins:['Example'],days:[{date:'2026-12-20',count:121}]},themes.dark,phone);
    assert.match(svg,/121 contributions/);
    assert.doesNotMatch(svg,/rotatePin/);
    assert.doesNotMatch(svg,/class="(segment|food)"|@keyframes follow/);
  }
});
