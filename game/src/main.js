import {levelState,step,tick,tool,clock} from './state.js'
import {controls} from './input.js'
import {paint,icons} from './render.js'
import {minimap} from './minimap.js'
import {unlock,mute,sound} from './audio.js'
import {preset} from './shots.js'

const $=id=>document.getElementById(id)
const query=new URLSearchParams(location.search)
const seed=Number(query.get('seed')??1)
const shot=query.get('shot')
let s=levelState(seed),last=performance.now(),elapsed=0,previous
const frozen=['cover','start','play','end'].includes(shot)
preset(s,frozen?shot:'start')
icons()

function walk(dx,dy){
  if(frozen||s.mode!=='playing')return
  sound(step(s,s.p+dx+s.w*dy))
}
function action(key){
  if(frozen)return
  unlock()
  if(key==='m'){
    document.querySelector('[data-key=m]').textContent=mute()?'×':'♪'
    return
  }
  if(key==='r'&&['playing','paused'].includes(s.mode))s=levelState(seed,s.level,s.prior)
  else if(key==='p'&&['playing','paused'].includes(s.mode))s.mode=s.mode==='paused'?'playing':'paused'
  else if(s.mode==='playing')sound(tool(s,key))
  else if(key==='enter'||key===' '){
    if(s.mode==='paused')s.mode='playing'
    else if(s.mode==='complete')s=levelState(seed,s.level+1,s.total)
    else s=levelState(seed)
  }
  last=performance.now()
}
const repeat=controls($('maze'),()=>s,action,walk)
$('veil').onclick=()=>action('enter')
function text(id,value){
  if($(id).textContent!==String(value))$(id).textContent=value
}
function overlay(){
  $('veil').hidden=s.mode==='playing'
  if($('veil').hidden)return
  const help='Light the 3 lamps, then find the gate<p>WASD / Arrows · Click adjacent cells · Swipe<br>C · Mark with chalk &nbsp; Space · Compass pulse<br>P · Pause &nbsp; M · Mute &nbsp; R · Restart level</p>'
  let detail=help,title='Lantern in the Fog',button='Click to begin'
  if(s.mode==='paused'){title='Paused';button='Resume'}
  if(s.total){
    const win=s.mode==='victory',stats=win?s.total:s
    title=win?'Victory · Dawn breaks':'Level complete'
    button=win?'Play again':'Next level  →'
    const key='fog-best-'+seed+'-'+s.level
    let best=s.total.time
    try{
      if(!frozen)best=Math.min(best,Number(localStorage.getItem(key))||Infinity)
      if(!frozen)localStorage.setItem(key,String(best))
    }catch{}
    detail=(win?'Total time ':'Time ')+clock(stats.time)+' &nbsp; · &nbsp; '+stats.steps+' steps<br>Oil left '+Math.ceil(s.oil)+'% &nbsp; · &nbsp; Score '+stats.score+'<p>Best through level '+s.level+' &nbsp; '+clock(best)+'</p>'
  }
  document.querySelector('h2').textContent=title
  $('detail').innerHTML=detail;text('begin',button)
}
function frame(now){
  const dt=Math.max(0,(now-last)/1000);last=now
  if(!frozen){
    tick(s,dt);repeat(now)
    if(s.mode==='playing'||s.mode==='title')elapsed+=dt
  }
  if(previous!==s.mode){overlay();previous=s.mode}
  text('time',clock(s.time));text('level','0'+s.level+' / 05')
  text('steps',s.steps);text('lamps',s.lit.size+' / 3')
  text('chalk',s.chalk);text('pulse',s.pulses)
  text('percent',Math.ceil(s.oil)+'%')
  document.querySelector('.gauge div').style.width=s.oil+'%'
  text('banner',s.notice&&s.mode==='playing'?s.message:'')
  paint($('maze'),s,elapsed);minimap($('map'),s)
  if(!frozen)requestAnimationFrame(frame)
}
frame(last)
