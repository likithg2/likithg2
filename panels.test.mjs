import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
test('all panels are local, animated and offer reduced motion',()=>{
  for(const name of ['skills','journey','portfolio','linkedin','practice','skills-phone','journey-phone']){
    const src=readFileSync(name+'.svg','utf8');
    assert.match(src,/prefers-reduced-motion/);
    assert.doesNotMatch(src,/<script|href=|foreignObject/i);
    assert.match(src,/class="(?:follow|trace|wire)"/);
  }
  assert.equal(readFileSync('skills.svg','utf8').split('class="focus"').length-1,20);
});
