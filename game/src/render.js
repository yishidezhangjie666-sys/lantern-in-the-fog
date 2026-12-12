import {random} from './random.js'
import {radius,gold,ice} from './config.js'

import {route} from './maze.js'

const tau=Math.PI*2
let c
function dot(x,y,r,color){
  c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,tau);c.fill()
}
function path(points,fill,stroke,width=1){
  c.beginPath()
  for(let i=0;i<points.length;i+=2)c.lineTo(points[i],points[i+1])
  if(fill){c.closePath();c.fillStyle=fill;c.fill()}
  if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke()}
}
function glow(x,y,r,color){
  const g=c.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00')
  dot(x,y,r,g)
}
function lantern(){
  glow(0,0,40,'#ffad2299')
  dot(0,-20,5,gold);dot(0,-20,3,'#60361f')
  path([-15,-10,0,-19,15,-10,10,15,13,19,-13,19,-10,15],'#633811',gold,2)
  path([-11,-8,11,-8,7,13,-7,13],'#ffa724','#ffe482',2)
  path([-5,9,0,-6,5,9,0,13],'#fffdeb')
  path([-15,-10,15,-10],null,gold,3)
  glow(0,3,17,'#fff79ccc')
}
function traveler(t){
  dot(0,10,18,'#0008')
  for(const x of [-7,7])dot(x,16,5,'#311916')
  path([0,-14,-18,13,0,18,16,12],'#bd4e13','#ffbe42',2)
  path([-10,13,0,-6,5,15],'#803014')
  path([-17,-5,-12,-17,0,-26,12,-19,17,-5,10,5,-8,5],'#e68318','#ffdf76',2)
  path([-13,-4,1,-15,13,-5,9,2,0,6,-9,2],'#211219','#ffc655',1.6)
  dot(-4,-4,1.7,'#fff5ac');dot(5,-4,1.7,'#fff5ac')
  path([-11,4,1,7,12,3,6,10,-8,9],'#faac29')
  c.save();c.translate(19,6+Math.sin(t*5)*1.6);c.scale(.46,.46);lantern();c.restore()
}
function shrine(on,t){
  const edge=on?gold:'#b4dada'
  glow(0,0,66,on?'#ff9100d9':'#64cabc45')
  path([-19,21,-15,14,-9,12,-7,4,7,4,9,12,15,14,19,21],'#263337',edge,2)
  path([-17,-3,17,-3,9,6,-9,6],'#64472d',edge,2)
  path([0,-28,6,-22,0,-16,-6,-22],on?gold:'#153035',edge,2)
  if(on){
    glow(0,-12,32,'#ffbe21cf')
    path([-10,-7,-7,-19,-4,-14,2,-28+Math.sin(t*7)*3,10,-10,6,-3,-6,-3],'#ff9907','#fff07d',2)
    path([-5,-4,1,-16,5,-4],'#fffdda')
  }
}
function gate(open){
  glow(0,0,85,open?'#60faffdd':'#2ecbff99')
  path([-24,23,-24,-7,-18,-18,0,-29,18,-18,24,-7,24,23],'#143c52',ice,3)
  path([-17,22,-17,-6,-12,-14,0,-21,12,-14,17,-6,17,22],open?'#baffff':'#031723',ice,2)
  if(!open){
    for(let x=-12;x<=12;x+=6)path([x,-15+Math.abs(x)*.55,x,22],null,ice,2)
    path([-18,4,18,4],null,ice,3)
  }
  path([-26,23,26,23],null,'#eaffff',4)
  path([0,-31,6,-25,0,-19,-6,-25],ice,'#fff')
}
export function icons(){
  for(const id of ['logo','emblem','chalkIcon','pulseIcon']){
    const el=document.getElementById(id)
    c=el.getContext('2d');c.translate(el.width/2,el.height/2);c.scale(el.width/56,el.width/56)
    if(id==='chalkIcon'){
      path([-21,11,9,-19,20,-9,-10,21],'#93b5b0','#fff4d2',2)
      path([-21,11,9,-19,14,-15,-17,15],'#fffae5')
      dot(-16,16,6,'#bdded9')
    }else if(id==='pulseIcon'){
      dot(0,0,23,gold);dot(0,0,20,'#092831')
      for(let i=0;i<12;i++){c.rotate(tau/12);dot(0,-17,1,gold)}
      path([-14,15,-5,-5,14,-15,5,5],gold)
      path([-14,15,-5,-5,5,5],'#b37529')
    }else lantern()
  }
}

// Cache the masonry and moss. Fog and light change independently of stone.
function masonry(s){
  const layer=document.createElement('canvas')
  layer.width=60*s.w;layer.height=60*s.h
  c=layer.getContext('2d')
  const rand=random(s.seed+41)
  c.fillStyle='#062026';c.fillRect(0,0,layer.width,layer.height)
  function wall(x,y,vertical){
    c.save();c.translate(x,y)
    if(vertical)c.rotate(Math.PI/2)
    c.fillStyle='#02161b';c.fillRect(-7,-8,74,20)
    for(let i=-7;i<52;i+=15){
      c.fillStyle=['#328688','#388b87','#469e99','#2e7876'][Math.floor(rand()*4)]
      c.beginPath();c.roundRect(i,-7,14.4,14,2);c.fill()
      path([i+1,4,i+1,-5,i+12,-6],null,'#94d6bd',1.3)
      path([i+1,6,i+13,6,i+13,-4],null,'#174953',2)
      for(let j=0;j<8;j++)dot(i+rand()*12,rand()*9-4,rand()*1.7,'#082f3a40')
      if(rand()<.2)for(let j=0;j<19;j++)dot(i+rand()*16,rand()*13-8,rand()*3,['#386038','#60913c','#98ac49'][j%3])
    }
    c.restore()
  }
  for(let i=0;i<s.links.length;i++){
    const x=i%s.w*60,y=Math.floor(i/s.w)*60
    for(let k=0;k<50;k++)dot(x+rand()*60,y+rand()*60,rand()*2.6,'#52908b22')
    if(!s.links[i].includes(i-1))wall(x,y,true)
    if(!s.links[i].includes(i-s.w))wall(x,y,false)
    if(x===layer.width-60)wall(x+60,y,true)
    if(y===layer.height-60)wall(x,y+60,false)
  }
  return layer
}
export function paint(canvas,s,t){
  if(!s.layer){
    s.layer=masonry(s)
    canvas.width=s.layer.width*1.5;canvas.height=s.layer.height*1.5
  }
  c=canvas.getContext('2d');c.setTransform(1.5,0,0,1.5,0,0)
  c.drawImage(s.layer,0,0)
  const X=p=>p%s.w*60+30,Y=p=>Math.floor(p/s.w)*60+30
  const f=(s.move/.11)**2
  const x=X(s.p)+(X(s.from)-X(s.p))*f+s.shake*20*Math.sin(t*95)
  const y=Y(s.p)+(Y(s.from)-Y(s.p))*f
  const r=radius(s)*60
  for(let p=0;p<s.links.length;p++){
    if(!s.seen.has(p)){
      c.fillStyle='#04131df7';c.fillRect(X(p)-30,Y(p)-30,60,60)
    }
  }
  const shade=c.createRadialGradient(x,y,r*.55,x,y,r)
  shade.addColorStop(0,'#06192b00');shade.addColorStop(1,'#03122855')
  c.fillStyle=shade;c.fillRect(0,0,s.w*60,s.h*60)
  const rand=random(s.seed)
  for(let i=0;i<95;i++){
    glow(rand()*s.w*60+Math.sin(t*.3+i)*24,rand()*s.h*60,40+rand()*90,'#64bfc213')
  }
  c.globalCompositeOperation='lighter'
  glow(x,y,r,'#ff94003b');glow(x,y,r*.62,'#ff96004c');glow(x,y,81,'#ffad2188')
  if(s.flash)glow(x,y,200*s.flash,'#ffad42aa')
  c.globalCompositeOperation='source-over'
  function at(p,draw){c.save();c.translate(X(p),Y(p));draw();c.restore()}
  for(const p of s.marks)at(p,()=>path([-9,-8,8,9,0,0,9,-9,-9,8],null,'white',3))
  for(const p of s.flasks)if(s.seen.has(p))at(p,()=>{
    glow(0,0,25,'#ffbf3266')
    path([-4,-12,4,-12,4,-5,10,3,8,11,-8,11,-10,3,-4,-5],'#ac5118','#ffe598',2)
    dot(0,4,6,'#ffba26');dot(-3,2,2,'white')
  })
  for(const p of s.lamps)if(s.seen.has(p))at(p,()=>shrine(s.lit.has(p),t))
  at(s.gate,()=>gate(s.lit.size===3))
  for(let i=0;i<47;i++){
    const a=rand()*tau+t*.12,d=rand()*r
    const u=x+d*Math.cos(a),v=y+d*Math.sin(a)+Math.sin(t+i)*7
    glow(u,v,7,'#ffc33966');dot(u,v,.9+.65*Math.sin(t*2+i),'#fff799')
  }
  if(s.pulse){
    const trail=route(s,s.p,s.target).slice(0,6)
    for(const p of trail)at(p,()=>{glow(0,0,18,'#ffdf7388');dot(0,0,4,gold)})
    if(trail.length)at(s.p,()=>{
      c.rotate(Math.atan2(Y(trail[0])-Y(s.p),X(trail[0])-X(s.p)))
      path([26,-8,39,0,26,8],null,'#fff8b6',4)
    })
  }
  c.save();c.translate(x,y);traveler(t);c.restore()
}
