import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
for(const mode of ['light','dark','light-mobile','dark-mobile']){
  test(mode+' keeps labels still and supports reduced motion',()=>{
    for(const name of ['connect','harvest','nutrition','toolkit']){
      const src=readFileSync('motion/'+name+'-'+mode+'.svg','utf8');
      assert.match(src,/prefers-reduced-motion:reduce/);
      assert.match(src,/animation:none/);
      const effect={connect:'transfer',nutrition:'bar',harvest:'scan',toolkit:'orbit'};
      assert.ok(src.includes('class="'+effect[name]+'"'));
      assert.doesNotMatch(src,/<text[^>]*class=|<script|<foreignObject|href=/i);
      if(name==='toolkit') {
        assert.equal(src.match(/class="accent"/g).length,27);
        assert.doesNotMatch(src,/undefined|Kotlin|TensorFlow|FastAPI/);
      }
      else assert.match(src,/class="(trace|signal)"/);
    }
  });
}
