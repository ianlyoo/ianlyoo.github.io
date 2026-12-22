import {renderer} from './optics.js'
import {ease,clamp,handoff} from './score.js'
import {scoreSound} from './music.js'

const $=s=>document.querySelector(s)
const page=document.documentElement
const canvas=$('canvas'), nav=$('nav'), sections=[...document.querySelectorAll('section')]
const reduce=matchMedia('(prefers-reduced-motion:reduce)')
const coarse=matchMedia('(pointer:coarse)')
const play=scoreSound($('#sound'))
const arrows='<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M2 16 16 2M4 2h12v12"/></svg>'
document.querySelectorAll('.source,footer a[target],#awards a[target]').forEach(a=>a.insertAdjacentHTML('beforeend',arrows))
if(coarse.matches)$('#begin span').textContent=$('#begin').dataset.swipe
let inAwards=false
let index=location.hash==='#awards'?5:Math.max(0,sections.findIndex(s=>s.id===location.hash.slice(1)))
let p=index,start=p,began=0,duration=0,active=-1,clock=0,then=0
let art,dirty=true,point=[0,0],focus=false
$('.lang')?.addEventListener('click',e=>{e.currentTarget.hash=inAwards?'awards':sections[index].id})
let move=[0,0],mouse=[0,0],hover=0,over=false
function measure(){
  const mark=$('#period').getBoundingClientRect(),w=canvas.clientWidth,h=canvas.clientHeight
  point=[(mark.x+mark.width*.5-w/2)/Math.min(w,h),(mark.y+mark.height*.69-h/2)/Math.min(w,h)]
  dirty=true
}
function stage(n){
  if(active===n)return
  active=n
  sections.forEach((el,i)=>el.inert=i!==n)
  nav.inert=n<1||n>=5
  if(!nav.inert)$('#next').setAttribute('aria-label',n===4?nav.dataset.closing:nav.dataset.next.replace('{}',sections[n+1].querySelector('h2').textContent))
  if(n>=0&&focus){
    sections[n].querySelector('a,button')?.focus({preventScroll:true})
    focus=false
  }
}
function paint(){
  let n=Math.round(p),d=p-n
  const shown=ease(-.245,-.012,d)*(1-ease(n===0?.045:.018,n===4?handoff:n===0?.26:.179,d))
  stage(shown>.001?n:-1)
  if(shown>.001){
    const section=sections[n]
    section.style.opacity=shown
    if(n===0){
      const time=reduce.matches||!art?6:clock
      section.querySelector('h1').style.opacity=ease(1.8,3.95,time)
      section.querySelector('p').style.opacity=ease(2.8,4.75,time)
      section.querySelector('button').style.opacity=ease(1,2.9,time)
    }
    if(n===5){
      const lines=section.querySelectorAll('p>span')
      lines.forEach((line,i)=>line.style.opacity=ease(-.163+i*.041,-.086+i*.041,d))
      section.querySelector('footer').style.opacity=ease(-.036,0,d)
    }
    for(const child of section.children){
      if(child.matches('button,footer,a')||n===5)continue
      child.style.transform='translateY('+(-d*78)+'px)'
    }
    if(section.matches('.project')){
      const a=section.firstElementChild
      Array.from(a.children).forEach((child,i)=>{
        const enter=ease(-.25+i*.03,-.1+i*.03,d)
        child.style.opacity=enter
        child.style.transform='translateY('+((1-enter)*20-Math.max(0,d)*90)+'px)'
      })
    }
  }
  const time=reduce.matches?6.5:clock
  art?.(p,time,mouse,point,(1-ease(-.55,3.7,time))*(1-ease(0,.39,p)),hover,inAwards)
  dirty=false
}
function go(n,key=false){
  n=Math.max(0,Math.min(5,n))
  if(location.hash&&n!==index)history.replaceState(null,'',location.href.split('#')[0]+'#'+sections[n].id)
  if(n===index&&duration&&!reduce.matches&&art)return
  start=p
  index=n
  began=performance.now()
  const span=[0,4920,6020,5700,6320,11600][Math.max(n,Math.ceil(p))]
  const remaining=Math.abs(n-p)
  duration=reduce.matches||!art?0:remaining>1?Math.min(11300,span*Math.sqrt(remaining)):span*remaining**.69
  focus=key
  play(n)
  if(!duration){p=n;stage(n)}
  dirty=true
}
function run(time){
  const dt=Math.min(.07,Math.max(0,time-then)/1000)
  then=time
  if(art)clock+=dt
  else clock=0
  if(duration){
    const f=clamp((time-began)/duration)
    const s=f*f*f*(10+f*(-15+6*f))
    const cubic=f*f*(3-2*f)
    const arch= Math.max(index,start)>4 ? .24*cubic+.76*f : .26*s+.32*cubic+.42*f
    p=start+(index-start)*arch
    if(f>=1){duration=0;p=index}
  }
  const k=1-Math.exp(-dt*4.7)
  hover+=((over?1:0)-hover)*k
  mouse=mouse.map((v,i)=>v+(move[i]-v)*k)
  if(!reduce.matches||dirty)paint()
  requestAnimationFrame(run)
}
function step(delta,key=false){
  const next=index+Math.sign(delta)
  if(duration&&Math.sign(index-start)===Math.sign(delta)&&Math.abs(index-p)>.38)return
  go(next,key)
}
let lastWheel=-1000,lastDirection=0
addEventListener('wheel',e=>{
  if(inAwards||e.ctrlKey)return
  const y=e.deltaY||e.deltaX
  if(Math.abs(y)<.3)return
  const now=performance.now(),direction=Math.sign(y)
  if(now-lastWheel>180||direction!==lastDirection)step(y)
  lastWheel=now
  lastDirection=direction
},{passive:true})
let finger
const title=document.title
function awards(){
  const opening=location.hash==='#awards'
  if(!opening&&!inAwards)return
  inAwards=opening
  document.title=opening?$('#awards').dataset.title:title
  finger=null
  duration=0
  focus=false
  p=index=5
  $('main').inert=$('header').inert=opening
  stage(5)
  measure()
  paint()
  if(opening)$('#awards').scrollTop=0
  $(opening?'#awards a':'a[href="#awards"]').focus({preventScroll:true})
}
addEventListener('hashchange',awards)
addEventListener('touchstart',e=>{
  if(inAwards)return
  const q=e.touches[0]
  finger=e.touches.length===1?[q.clientX,q.clientY]:null
},{passive:true})
addEventListener('touchmove',e=>{
  if(!finger||e.touches.length!==1)return
  const x=finger[0]-e.touches[0].clientX,y=finger[1]-e.touches[0].clientY
  if(Math.max(Math.abs(x),Math.abs(y))>26){
    step(Math.abs(y)>Math.abs(x)?y:x)
    finger=null
  }
},{passive:true})
addEventListener('keydown',e=>{
  if(e.metaKey||e.ctrlKey||e.altKey)return
  const k=e.key
  if(inAwards){
    if(k==='Escape')location.hash='end'
    return
  }
  if(k===' '&&e.target.closest('a,button'))return
  if(['ArrowDown','ArrowRight','PageDown',' '].includes(k))step(1,true)
  else if(['ArrowUp','ArrowLeft','PageUp'].includes(k))step(-1,true)
  else if(k==='Home')go(0,true)
  else if(k==='End')go(5,true)
  else return
  e.preventDefault()
})
document.querySelectorAll('[data-to]').forEach(a=>a.onclick=e=>{
  e.preventDefault()
  go(Number(a.dataset.to),!e.detail)
})
canvas.addEventListener('click',()=>{
  if(index<5)step(1)
})
$('#back').onclick=e=>step(-1,!e.detail)
$('#next').onclick=e=>step(1,!e.detail)
addEventListener('pointermove',e=>{
  if(e.pointerType==='touch'||reduce.matches)return
  move=[(e.clientX/innerWidth-.5)*.073,(e.clientY/innerHeight-.5)*.066]
})
document.querySelectorAll('.project a').forEach(a=>{
 a.onpointerenter=()=>over=true
 a.onpointerleave=()=>over=false
})
addEventListener('resize',measure)
document.fonts.ready.then(measure)
reduce.addEventListener('change',()=>go(index))
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();art=null;page.classList.remove('lit')})
canvas.addEventListener('webglcontextrestored',restore)
async function restore(){
  try{
    art=await renderer(canvas)
    page.classList.add('lit')
    page.classList.remove('boot')
    dirty=true
  }catch{
    page.classList.remove('lit','boot')
  }
}
page.classList.add('live','boot')
measure()
stage(index)
awards()
restore()
requestAnimationFrame(run)
