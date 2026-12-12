import {maze,route} from './maze.js'
import {chalk,pulses,drain,refill,radius,levels} from './config.js'

export function levelState(seed,level=1,prior={time:0,steps:0,score:0}){
  const m=maze(seed,level)
  const s={...m,seed,level,prior,p:m.start,from:m.start,mode:'playing',time:0,steps:0,
    oil:100,lit:new Set(),marks:new Set(),seen:new Set(),move:0,
    chalk,pulses,pulse:0,shake:0,flash:0,notice:0}
  explore(s)
  return s
}
export function distance(s,p,q){
  return Math.hypot(p%s.w-q%s.w,Math.floor(p/s.w)-Math.floor(q/s.w))
}
export function explore(s){
  s.links.forEach((_,i)=>{if(distance(s,s.p,i)<=radius(s))s.seen.add(i)})
}
export function tick(s,dt){
  if(s.mode!=='playing')return
  s.time+=dt
  s.oil=Math.max(0,s.oil-dt*drain)
  for(const k of ['move','pulse','shake','flash','notice'])s[k]=Math.max(0,s[k]-dt)
}
function message(s,text){s.message=text;s.notice=2}
export function tool(s,key){
  if(key==='c'&&s.chalk&&!s.marks.has(s.p)){
    s.chalk--
    s.marks.add(s.p)
    return 'chalk'
  }
  if(key===' '&&s.pulses&&!s.pulse){
    s.pulses--
    s.pulse=4
    const goals=s.lit.size===3?[s.gate]:s.lamps.filter(p=>!s.lit.has(p))
    s.target=goals.sort((a,b)=>route(s,s.p,a).length-route(s,s.p,b).length)[0]
    return 'pulse'
  }
}
export function step(s,q){
  if(s.mode!=='playing')return
  if(!s.links[s.p].includes(q)){s.shake=.17;return 'bump'}
  s.from=s.p;s.p=q;s.move=.11;s.steps++
  let sound='step'
  if(s.flasks.delete(q)){
    s.oil=Math.min(100,s.oil+refill)
    sound='oil';message(s,'Oil replenished')
  }
  explore(s)
  if(s.lamps.includes(q)&&!s.lit.has(q)){
    s.lit.add(q);s.flash=1.2;s.pulse=0
    sound=s.lit.size===3?'gate':'lamp'
    message(s,sound==='gate'?'All lamps lit  ·  Gate unsealed':'Lamp kindled  ·  '+s.lit.size+' / 3')
  }
  if(q===s.gate){
    if(s.lit.size<3)message(s,'Gate sealed  ·  Light all three lamps')
    else{
      s.mode=s.level===levels?'victory':'complete'
      s.score=Math.round(120000*s.level/(30+s.time+s.steps*.16)+s.oil*10)
      s.total={time:s.time+s.prior.time,score:s.score+s.prior.score,steps:s.steps+s.prior.steps}
      s.move=0
      sound='finish'
    }
  }
  return sound
}
export function clock(t){
  return [Math.floor(t/60),Math.floor(t%60)].map(n=>String(n).padStart(2,'0')).join(':')
}
