import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
for(const mode of ['light','dark','light-mobile','dark-mobile']){
  test(mode+' keeps labels still and supports reduced motion',()=>{
    for(const name of ['connect','harvest','nutrition','core']){
      const src=readFileSync('motion/'+name+'-'+mode+'.svg','utf8');
      assert.match(src,/prefers-reduced-motion:reduce/);
      assert.match(src,/animation:none/);
      const effect={connect:'transfer',nutrition:'bar',harvest:'scan',core:'orbit'};
      assert.ok(src.includes('class="'+effect[name]+'"'));
      assert.doesNotMatch(src,/<text[^>]*class=|<script|<foreignObject|href=/i);
      if(name==='core') {
        assert.equal(src.match(/class="accent"/g).length,12);
        assert.match(src,/Java, Python, JavaScript, Kotlin, C, SQL, React, Node.js, FastAPI, TensorFlow, MySQL, MongoDB/);
        assert.doesNotMatch(src,/undefined|Postman|Vercel|Android Studio/);
      }
      else assert.match(src,/class="(trace|signal)"/);
    }
  });
}
