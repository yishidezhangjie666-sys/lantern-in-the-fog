const directions={arrowup:[0,-1],arrowdown:[0,1],arrowleft:[-1,0],arrowright:[1,0],
  w:[0,-1],s:[0,1],a:[-1,0],d:[1,0]}
export function controls(canvas,get,action,walk){
  let held='',next=0,start
  function move(key){
    walk(...directions[key])
    next=performance.now()+133
  }
  window.onkeydown=e=>{
    const k=e.key.toLowerCase()
    if(!Object.hasOwn(directions,k)&&![' ','enter','p','m','r','c'].includes(k))return
    e.preventDefault()
    if(e.repeat)return
    if(Object.hasOwn(directions,k)){
      if(get().mode==='playing'){held=k;move(k)}
    }else action(k)
  }
  window.onkeyup=e=>{if(e.key.toLowerCase()===held)held=''}
  window.onblur=()=>{held='';if(get().mode==='playing')action('p')}
  document.querySelectorAll('[data-key]').forEach(b=>b.onclick=()=>action(b.dataset.key))
  canvas.onpointerdown=e=>{
    start=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)
  }
  canvas.onpointerup=e=>{
    if(!start)return
    const dx=e.clientX-start[0],dy=e.clientY-start[1]
    start=null
    if(Math.hypot(dx,dy)>14){
      if(Math.abs(dx)>Math.abs(dy))walk(Math.sign(dx),0)
      else walk(0,Math.sign(dy))
    }else{
      const r=canvas.getBoundingClientRect(),s=get()
      const a=Math.floor((e.clientX-r.left)*s.w/r.width)-s.p%s.w
      const b=Math.floor((e.clientY-r.top)*s.h/r.height)-Math.floor(s.p/s.w)
      if(Math.abs(a)+Math.abs(b)===1)walk(a,b)
    }
  }
  return now=>{
    if(get().mode!=='playing')held=''
    if(held&&now>=next)move(held)
  }
}
