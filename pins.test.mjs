import {readFileSync} from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {card,links} from './pins.mjs';
import {themes} from './design.mjs';

test('every displayed repository links to its own matching artwork',()=>{
  const md=readFileSync('README.md','utf8').split('<!-- pins -->')[1].split('<!-- /pins -->')[0].trim();
  const names=[...md.matchAll(/alt="Open ([\w.-]+) repository"/g)].map(m=>m[1]);
  assert.ok(names.length>0 && names.length<=6);
  assert.equal(md,links(names));
  for(const name of names){
    assert.ok(md.includes('href="https://github.com/likithg2/'+name+'"'));
    for(const [theme,c] of Object.entries(themes)) for(const mobile of [false,true]){
      const art=readFileSync('pins/'+name+'-'+theme+(mobile?'-mobile':'')+'.svg','utf8');
      assert.equal(art,card(name,c,mobile));
      assert.match(art,/prefers-reduced-motion:reduce/);
      assert.doesNotMatch(art,/<script|foreignObject|href=/);
    }
  }
});
