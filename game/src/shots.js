import {route} from './maze.js'
import {step,tick,tool} from './state.js'

export function preset(s,name){
  const center=Math.floor(s.links.length/2)
  const stops=name==='cover'||name==='start'?[s.lamps[1],s.gate,center]:
    [s.lamps[0],s.lamps[1],s.lamps[2]]
  if(name==='end')stops.push(s.gate)
  for(const dest of stops)for(const q of route(s,s.p,dest)){
    tick(s,1.26)
    if(s.steps===9||s.steps===24)tool(s,'c')
    step(s,q)
  }
  s.move=0
  if(name==='start'){s.mode='title';delete s.total}
  if(name==='play'){s.notice=2;s.message='All lamps lit  ·  Gate unsealed';s.flash=.78}
}
