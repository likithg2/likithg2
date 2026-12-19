import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
test('each graphic has an accessible label and a repository destination',()=>{
  const md=readFileSync('README.md','utf8');
  for(const [file,repo] of [['pi','PiConnect'],['agri','AgriShield'],['nutri','NutriVisionAI']]) {
    assert.ok(md.includes('href="https://github.com/likithg2/'+repo+'"><img src="./'+file+'.svg"'));
  }
  assert.equal(md.match(/alt="[^"]+"/g)?.length,9);
  assert.doesNotMatch(md,/activity[.]svg|contribution snake/i);
  assert.doesNotMatch(md,/mailto:|tel:|drive\.google\.com|\.pdf/i);
});
test('all three illustrations animate locally with static fallbacks',()=>{
  for(const file of ['pi','agri','nutri']) {
    const svg=readFileSync(file+'.svg','utf8');
    assert.match(svg,/prefers-reduced-motion:reduce/);
    assert.match(svg,/<title>.+<\/title>/);
    assert.doesNotMatch(svg,/<script|href=|foreignObject/i);
  }
});
