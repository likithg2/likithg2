import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const profile=readFileSync('README.md','utf8');
test('one responsive image and no linked animation widgets',()=>{
  assert.equal(profile.split('<img ').length,2);
  assert.doesNotMatch(profile,/activity\.svg|snake|\.pdf|mailto:|github\.io/i);
  assert.match(profile,/PiConnect/);
  assert.match(profile,/AgriShield/);
  assert.match(profile,/NutriVision/);
});
for(const mode of ['light','dark','light-mobile','dark-mobile']) {
  test(mode+' uses a self-contained header and respects reduced motion',()=>{
    const name='header-'+mode+'.svg';
    assert.ok(profile.includes('./'+name));
    const art=readFileSync(name,'utf8');
    assert.match(art,/prefers-reduced-motion:reduce/);
    assert.match(art,/animation:none/);
    assert.doesNotMatch(art,/Android|<script|<foreignObject|href=/i);
  });
}
