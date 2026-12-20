import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const profile=readFileSync('README.md','utf8');
test('responsive skills from the skills section alone',()=>{
  for(const key of ['toolkit']){
    assert.ok(profile.includes('./motion/'+key+'-light.svg'));
    assert.ok(profile.includes('./motion/'+key+'-dark-mobile.svg'));
  }
  assert.doesNotMatch(profile,/activity\.svg|snake|\.pdf|mailto:|github\.io/i);
  assert.doesNotMatch(profile,/### Experience|Selected work|Kotlin|TensorFlow|training|Bengaluru/i);
});
for(const mode of ['light','dark','light-mobile','dark-mobile']) {
  test(mode+' uses a self-contained header and respects reduced motion',()=>{
    const name='motion/banner-'+mode+'.svg';
    assert.ok(profile.includes('./'+name));
    const art=readFileSync(name,'utf8');
    assert.match(art,/prefers-reduced-motion:reduce/);
    assert.match(art,/animation:none/);
    assert.match(art,/animation:cross \d+s linear infinite/);
    assert.doesNotMatch(art,/Android|<script|<foreignObject|href=/i);
  });
}
