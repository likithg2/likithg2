import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const profile=readFileSync('README.md','utf8');
test('responsive skill and project graphics',()=>{
  for(const key of ['connect','harvest','nutrition','skills-live']){
    assert.ok(profile.includes('./motion/'+key+'-light.svg'));
    assert.ok(profile.includes('./motion/'+key+'-dark-mobile.svg'));
  }
  assert.doesNotMatch(profile,/activity\.svg|snake|\.pdf|mailto:|github\.io/i);
  assert.match(profile,/### Experience/);
  assert.match(profile,/More about my work and training/);
  assert.match(profile,/PiConnect/);
  assert.match(profile,/AgriShield/);
  assert.match(profile,/NutriVision/);
});
for(const mode of ['light','dark','light-mobile','dark-mobile']) {
  test(mode+' uses a self-contained header and respects reduced motion',()=>{
    const name='motion/rail-'+mode+'.svg';
    assert.ok(profile.includes('./'+name));
    const art=readFileSync(name,'utf8');
    assert.match(art,/prefers-reduced-motion:reduce/);
    assert.match(art,/animation:none/);
    assert.match(art,/animation:cross \d+s linear infinite/);
    assert.doesNotMatch(art,/Android|<script|<foreignObject|href=/i);
  });
}

test('training details stay outside the pin controls',()=>{
  assert.ok(profile.indexOf('</details>')<profile.indexOf('<!-- pins -->'));
  assert.doesNotMatch(profile.split('<!-- pins -->')[1],/<details>/);
});
