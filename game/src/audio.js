let ctx,master,muted=false
function tone(f,end,duration,volume,delay=0,type='sine'){
  const start=ctx.currentTime+delay,o=ctx.createOscillator(),g=ctx.createGain()
  o.type=type;o.frequency.setValueAtTime(f,start)
  o.frequency.exponentialRampToValueAtTime(end,start+duration)
  g.gain.setValueAtTime(.00001,start)
  g.gain.exponentialRampToValueAtTime(volume,start+.013)
  g.gain.exponentialRampToValueAtTime(.00001,start+duration)
  o.connect(g).connect(master);o.start(start);o.stop(start+duration)
}
export function unlock(){
  if(ctx){ctx.resume();return}
  ctx=new AudioContext()
  master=ctx.createGain();master.connect(ctx.destination)
  const buffer=ctx.createBuffer(1,ctx.sampleRate*4,ctx.sampleRate)
  const data=buffer.getChannelData(0)
  for(let i=1;i<data.length;i++)data[i]=.97*data[i-1]+(Math.random()-.5)*.007
  const wind=ctx.createBufferSource()
  wind.buffer=buffer;wind.loop=true;wind.connect(master);wind.start()
  setInterval(()=>{for(let i=0;i<3;i++)tone(3550,3980,.09,.004,i*.14)},3400)
}
export function mute(){
  muted=!muted;master.gain.value=muted?0:1;return muted
}
export function sound(name){
  if(!ctx||!name)return
  if(name==='step')return tone(150,48,.11,.07)
  if(name==='bump')return tone(97,32,.32,.18,0,'triangle')
  if(name==='oil'){tone(300,620,.17,.09);return tone(240,540,.2,.1,.13)}
  if(name==='chalk')return tone(1650,800,.14,.03,0,'triangle')
  if(name==='gate')tone(86,29,2,.24,0,'triangle')
  const notes=name==='finish'?[392,494,587,784,988,1175,1568]:name==='pulse'?[440,880]:[659,988,1318]
  notes.forEach((n,i)=>tone(n,n,1.3,.085,i*.13))
}
