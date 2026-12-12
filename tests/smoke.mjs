import assert from 'node:assert/strict'
import {maze,route} from '../game/src/maze.js'
import {levelState,step,tool,tick} from '../game/src/state.js'
import {radius} from '../game/src/config.js'
import {preset} from '../game/src/shots.js'

function walk(s,target){
  const path=route(s,s.p,target)
  assert.ok(path)
  for(const p of path){
    const before=s.steps
    tick(s,.2)
    step(s,p)
    assert.equal(s.steps,before+1)
    assert.ok(s.seen.has(p))
  }
  assert.equal(s.p,target)
}
for(let seed=1;seed<=20;seed++){
  let prior
  for(let level=1;level<=5;level++){
    const s=levelState(seed,level,prior)
    assert.deepEqual(s.links,maze(seed,level).links)
    const seen=s.seen.size
    assert.equal(new Set([s.start,s.gate,...s.lamps]).size,5)
    for(const p of s.flasks)assert.equal(s.links[p].length,1)
    assert.ok(s.flasks.size)
    assert.equal(step(s,-1),'bump')
    assert.equal(s.steps,0)
    tool(s,'c');assert.ok(s.marks.has(s.start))
    tool(s,' ');assert.ok(s.lamps.includes(s.target))
    for(const p of s.lamps)walk(s,p)
    assert.equal(s.lit.size,3)
    assert.ok(s.seen.size>seen)
    assert.ok(s.time>0)
    assert.ok(s.oil<100)
    walk(s,s.gate)
    assert.equal(s.mode,level===5?'victory':'complete')
    assert.ok(s.total.score>s.prior.score)
    prior=s.total
  }
}
const s=levelState(1)
tick(s,200)
assert.equal(s.time,200)
assert.equal(s.oil,0)
assert.ok(radius(s)>1)
walk(s,[...s.flasks][0])
assert.ok(s.oil>0)
walk(s,s.gate)
assert.equal(s.mode,'playing')
assert.ok(s.lit.size<3)
for(const name of ['cover','start','play','end']){
  const a=levelState(1)
  preset(a,name)
  if(name==='cover'){
    assert.equal(a.lit.size,1)
    assert.ok(a.lamps.some(p=>a.seen.has(p)&&!a.lit.has(p)))
  }
  if(name==='play')assert.equal(a.lit.size,3)
  if(name==='end')assert.equal(a.mode,'complete')
}
console.log('PASS')
