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
  assert.match(svg,/Sample/);
  assert.doesNotMatch(svg,/<script|href=|foreignObject/i);
});

test('public trail uses a single moving body and bounded contribution groups',()=>{
  const days=[{date:'2026-12-01',count:119}];
  for(const mobile of [true,false]){
    const svg=summary({days,pins:['Example']},themes.light,mobile);
    assert.equal(svg.match(/class="segment"/g).length,9);
    assert.equal(svg.match(/class="food"/g).length,24);
    assert.equal(svg.match(/@keyframes eat/g).length,24);
    assert.doesNotMatch(svg,/calendar|data-date|<script/i);
  }
});
