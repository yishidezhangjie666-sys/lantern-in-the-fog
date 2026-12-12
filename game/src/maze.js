import {size} from './config.js'
import {random} from './random.js'

export function route(m,from,to){
  const queue=[from], parent=new Map([[from,null]])
  for(const p of queue){
    if(p===to){
      const path=[]
      for(let q=p;q!==from;q=parent.get(q))path.unshift(q)
      return path
    }
    for(const q of m.links[p])if(!parent.has(q)){
      parent.set(q,p)
      queue.push(q)
    }
  }
}

export function maze(seed,level){
  const [w,h]=size(level), rand=random(seed+level*7919)
  const links=Array.from({length:w*h},()=>[])
  const start=w*(h-1), gate=w-1
  const neighbors=p=>[p-w,p+w,p%w?p-1:-1,p%w<w-1?p+1:-1].filter(q=>links[q])
  function connect(p,q){links[p].push(q);links[q].push(p)}
  // A growing tree with occasional random branches, then short loops for alternate routes.
  const active=[start]
  while(active.length){
    const i=rand()<.78?active.length-1:Math.floor(rand()*active.length)
    const p=active[i], options=neighbors(p).filter(q=>!links[q].length)
    if(!options.length){active.splice(i,1);continue}
    const q=options[Math.floor(rand()*options.length)]
    connect(p,q)
    active.push(q)
  }
  for(let i=0;i<w*h*.08;i++){
    const p=Math.floor(rand()*links.length)
    const q=neighbors(p).find(q=>!links[p].includes(q))
    if(q!==undefined)connect(p,q)
  }
  const distance=(p,q)=>Math.hypot(p%w-q%w,Math.floor(p/w)-Math.floor(q/w))
  const lamps=[], ends=links.map((_,i)=>i).filter(i=>links[i].length===1&&i!==start&&i!==gate)
  while(lamps.length<3){
    const pool=ends.length>level+3?ends:links.map((_,i)=>i)
    const merit=p=>Math.min(...[start,gate,...lamps].map(q=>distance(p,q)))+rand()*1.8
    const lamp=pool.map(p=>[p,merit(p)]).sort((a,b)=>b[1]-a[1])[0][0]
    lamps.push(lamp)
    if(ends.includes(lamp))ends.splice(ends.indexOf(lamp),1)
  }
  const flasks=new Set()
  while(ends.length&&flasks.size<level+3)flasks.add(ends.splice(Math.floor(rand()*ends.length),1)[0])
  return {w,h,links,start,gate,lamps,flasks}
}
