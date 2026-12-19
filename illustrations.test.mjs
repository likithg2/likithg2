import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
test('all three illustrations animate locally with static fallbacks',()=>{
  for(const file of ['pi','agri','nutri']) {
    const svg=readFileSync(file+'.svg','utf8');
    assert.match(svg,/prefers-reduced-motion:reduce/);
    assert.match(svg,/<title>.+<\/title>/);
    assert.doesNotMatch(svg,/<script|href=|foreignObject/i);
  }
});
