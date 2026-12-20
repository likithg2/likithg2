import test from 'node:test';
import assert from 'node:assert/strict';
import route from './profile-motion/route.js';
test('snake covers every active day, including partial weeks',()=>{
  const cells=[];
  for(let row=0;row<7;row++) for(let x=1;x<=53;x++){
    if((x===1 && row<4)||(x===53 && row>1)) continue;
    cells.push({cellIndex:x,parentElement:{sectionRowIndex:row},dataset:{level:0}});
  }
  assert.deepEqual(route(cells),[]);
  for(const d of cells) if([1,24,44,53].includes(d.cellIndex)) d.dataset.level=3;
  const path=route(cells);
  assert.ok(path.every(d=>cells.includes(d)));
  assert.ok(cells.filter(d=>d.dataset.level).every(d=>path.includes(d)));
});
