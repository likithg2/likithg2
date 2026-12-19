import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
test('only GitHub renders the contribution calendar',()=>{
  const md=readFileSync('README.md','utf8');
  assert.doesNotMatch(md,/github\.io|contribution snake|activity\.svg|contribution.graph|heatmap/i);
  assert.doesNotMatch(readFileSync('.github/workflows/profile.yml','utf8'),/contents: write|schedule:/);
});
