import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
for(const mode of ['light','dark','light-mobile','dark-mobile']){
  test(mode+' keeps labels still and supports reduced motion',()=>{
    for(const name of ['connect','harvest','nutrition','skills']){
      const src=readFileSync('motion/'+name+'-'+mode+'.svg','utf8');
      assert.match(src,/prefers-reduced-motion:reduce/);
      assert.match(src,/animation:none/);
      const effect={connect:'transfer',nutrition:'bar',harvest:'scan',skills:'orbit'};
      assert.ok(src.includes('class="'+effect[name]+'"'));
      assert.doesNotMatch(src,/<text[^>]*class=|<script|<foreignObject|href=/i);
      if(name==='skills') assert.equal(src.match(/class="accent"/g).length,16);
      else assert.match(src,/class="(trace|signal)"/);
    }
  });
}
