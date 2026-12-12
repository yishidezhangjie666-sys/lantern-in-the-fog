import {gold,ice,mint} from './config.js'
export function minimap(canvas,s){
  const c=canvas.getContext('2d'),w=564/s.w,h=404/s.h
  const x=p=>18+(p%s.w+.5)*w,y=p=>18+(Math.floor(p/s.w)+.5)*h
  c.clearRect(0,0,600,440)
  c.strokeStyle='#437e7f';c.lineWidth=Math.min(w,h)*.56;c.lineCap='square'
  c.beginPath()
  for(const p of s.seen)for(const q of s.links[p])if(s.seen.has(q)){
    c.moveTo(x(p),y(p));c.lineTo(x(q),y(q))
  }
  c.stroke()
  function mark(p,symbol,color){
    c.font='bold '+Math.min(w*1.32,48)+'px system-ui'
    c.textAlign='center';c.textBaseline='middle';c.lineWidth=6;c.strokeStyle='#031920'
    c.strokeText(symbol,x(p),y(p));c.fillStyle=color;c.fillText(symbol,x(p),y(p))
  }
  for(const p of s.marks)mark(p,'×','white')
  for(const p of s.lamps)mark(p,s.lit.has(p)?'◆':'◇',s.lit.has(p)?gold:mint)
  mark(s.gate,'♜',ice)
  mark(s.p,'●','#fff5d3')
}
