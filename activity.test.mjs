import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
test('profile artwork is self contained and respects motion preferences',()=>{
  for(const path of ['skyline.svg','activity.svg']){
    const src=readFileSync(path,'utf8');
    assert.match(src,/prefers-reduced-motion/);
    assert.doesNotMatch(src,/<script|href=|foreignObject/i);
  }
  assert.ok(readFileSync('activity.svg','utf8').split('<rect ').length>=351);
});
