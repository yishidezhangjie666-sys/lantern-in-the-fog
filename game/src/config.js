export const levels=5, chalk=5, pulses=3, refill=38, drain=.64
export const size=l=>[15+2*(l-1),11+2*(l-1)]
export const radius=s=>1.65+(2.85-.27*(s.level-1))*s.oil/100
export const gold='#ffcf66', ice='#77ecff', mint='#81d7cb'
