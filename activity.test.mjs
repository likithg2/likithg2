import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
test('profile works entirely on GitHub',()=>{
  const profile=readFileSync('README.md','utf8');
  assert.doesNotMatch(profile,/github\.io|project line|pick a project/i);
  for(const file of ['skyline.svg','activity.svg']) assert.ok(profile.includes('src="./'+file+'"'));
});
test('profile artwork is self contained and respects motion preferences',()=>{
  for(const path of ['skyline.svg','activity.svg']){
    const src=readFileSync(path,'utf8');
    assert.match(src,/prefers-reduced-motion/);
    assert.doesNotMatch(src,/<script|href=|foreignObject/i);
  }
  assert.ok(readFileSync('activity.svg','utf8').split('<rect ').length>=351);
});
