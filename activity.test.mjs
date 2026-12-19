import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
test('banner features Java, AI and full stack with all three project highlights',()=>{
  const banner=readFileSync('bengaluru.svg','utf8');
  assert.doesNotMatch(banner,/android/i);
  for(const item of ['Java','AI &amp; ML','Full Stack','AgriShield','NutriVision AI','PiConnect'])
    assert.ok(banner.includes(item));
});
test('profile works entirely on GitHub',()=>{
  const profile=readFileSync('README.md','utf8');
  assert.doesNotMatch(profile,/github\.io|project line|pick a project/i);
  for(const file of ['bengaluru.svg','activity.svg']) assert.ok(profile.includes('src="./'+file+'"'));
});
test('profile artwork is self contained and respects motion preferences',()=>{
  for(const path of ['bengaluru.svg','activity.svg']){
    const src=readFileSync(path,'utf8');
    assert.match(src,/prefers-reduced-motion/);
    assert.doesNotMatch(src,/<script|href=|foreignObject/i);
  }
  assert.ok(readFileSync('activity.svg','utf8').split('<rect ').length>=351);
});
