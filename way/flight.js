import {renderer} from './optics.js?2'
import {ease,handoff,seatOf,sizeOf} from './score.js'
import {scoreSound} from './music.js'

const $=s=>document.querySelector(s)
const page=document.documentElement
const canvas=$('canvas'), nav=$('nav'), sections=[...document.querySelectorAll('section')]
const reduce=matchMedia('(prefers-reduced-motion:reduce)')
const coarse=matchMedia('(pointer:coarse)')
const play=scoreSound($('#sound'))
const arrows='<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M2 16 16 2M4 2h12v12"/></svg>'
document.querySelectorAll('.source,footer a[target],#record a[target]').forEach(a=>a.insertAdjacentHTML('beforeend',arrows))
if(coarse.matches)$('#begin span').textContent=$('#begin').dataset.swipe
// The record lies over the page. from: the place it was opened at; at: the entry the light is at; lit: the part one is reading; far: the last entry the light has been to;
// pointed: the one the hand points at; held: the one an address led to, until the reader has been there (`landed`) and moves on.
const record=$('#record'),sheet=$('.register'),told=[...record.querySelectorAll('.entry')],names=[...record.querySelectorAll('h2')],contents=[...record.querySelectorAll('.chapters a')]
const sought=()=>{const e=document.getElementById(location.hash.slice(1));return record.contains(e)?e:null}
// An address leads to the place that holds what it names.
const place=()=>sections.indexOf(document.getElementById(location.hash.slice(1))?.closest('section'))
let reading=false,from=5,at=-1,lit='',far=0,pointed=-1,held=-1,landed=false,small=16,gutter=0,opener
let index=sought()?5:Math.max(0,place())
// Seconds from one place to the next. The light sets off slowly and the way itself comes to rest: the hand only says where to.
const legs=[0,7.6,6.,5.7,6.3,13.],overture=7
// Every journey goes through a moment of darkness. Whoever leaps over more than one place comes out of it on the last way there.
const cuts=[0,3.5,2.45,2.3,2.55,3.65]
let p=index,pace=0,haste=1,active=-1,clock=0,then=0,seen={},stood=0,leap=-1,dark=0
let art,dirty=true,point=[0,0],foot=9,focus=false
sections.forEach(el=>{el.tabIndex=-1;el.style.outline='none';el.ariaLabel=el.querySelector('h1,h2,p').textContent})
$('.lang')?.addEventListener('click',e=>{e.currentTarget.hash=reading?location.hash.slice(1):sections[index].id})
let move=[0,0],mouse=[0,0],hover=0,over=false
function measure(){
  const mark=$('#period').getBoundingClientRect(),w=canvas.clientWidth,h=canvas.clientHeight
  point=[(mark.x+mark.width*.5-w/2)/Math.min(w,h),(mark.y+mark.height*.69-h/2)/Math.min(w,h)]
  foot=($('#end footer').getBoundingClientRect().top-h/2)/Math.min(w,h)
  small=parseFloat(getComputedStyle(told[0].firstElementChild).fontSize)
  gutter=parseFloat(getComputedStyle(told[0]).paddingLeft)
  dirty=true
}
// What is being read, where its mark is on the thread, and where the words stand that the sky keeps clear of.
function leaf(){
  const w=canvas.clientWidth,h=canvas.clientHeight,m=Math.min(w,h),down=sheet.scrollTop
  const marks=told.map(e=>e.firstElementChild.getBoundingClientRect())
  if(held>=0){
    const y=marks[held].top
    if(y>0&&y<h*.6)landed=true
    else if(landed)held=-1
  }
  const read=held>=0?held:Math.max(0,marks.filter(r=>r.top<h*.42).length-1),n=pointed>=0?pointed:read,mark=marks[n],chapter=told[read].parentElement.id
  if(n!==at){
    at=n
    far=Math.max(far,n)
    told.forEach((e,i)=>{e.classList.toggle('seen',i<=far);e.classList.toggle('past',i<far)})
  }
  if(chapter!==lit){
    lit=chapter
    contents.forEach(a=>a.hash==='#'+chapter?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))
  }
  // On a phone the print stands beside the name of a chapter and goes with it.
  const heads=names.map(e=>{const r=e.getBoundingClientRect();return r.top+r.height/2}),head=heads.reduce((a,b)=>Math.abs(b-h*.16)<Math.abs(a-h*.16)?b:a)
  return {
    at:[(mark.left-gutter+3.5-w/2)/m,(mark.top+down+small*.75-h/2)/m],down:down/m,
    words:[(mark.left+mark.right-w)/2/m,0,mark.width*.65/m,h/m],
    print:[(head-h/2)/m,ease(h*.5,h*.3,head)*ease(-60,30,head)]
  }
}
// A dense screen rounds every step of a layer to its own pixels, unless the layer is turned ever so slightly.
const glide=(word,y)=>word.style.transform=`translateY(${y}px)`+(y?' rotate(.003deg)':'')
function stage(n){
  if(active===n)return
  active=n
  sections.forEach((el,i)=>el.inert=i!==n)
  nav.inert=n<1||n>=5
  if(!nav.inert)$('#next').setAttribute('aria-label',n===4?nav.dataset.closing:nav.dataset.next.replace('{}',sections[n+1].querySelector('h2').textContent))
  if(n>=0&&focus){
    sections[n].focus({preventScroll:true})
    focus=false
  }
}
function paint(){
  let n=Math.round(p),d=p-n
  const shown=ease(-.245,-.012,d)*(1-ease(n===0?.012:.018,n===4?handoff:n===0?.17:.179,d))
  stage(shown>.001?n:-1)
  if(shown>.001){
    const section=sections[n]
    section.style.opacity=shown*(1-dark)
    if(n===0){
      const time=reduce.matches||!art?9:clock
      section.querySelector('h1').style.opacity=ease(2.7,4.7,time)
      section.querySelector('p').style.opacity=ease(3.6,5.4,time)
      section.querySelector('button').style.opacity=ease(4.9,6.6,time)
    }
    if(n===5){
      const lines=section.querySelectorAll('p>span')
      lines.forEach((line,i)=>line.style.opacity=ease(-.133+i*.034,-.068+i*.034,d))
      section.querySelector('footer').style.opacity=ease(-.036,0,d)
    }
    for(const child of section.children){
      if(child.matches('button,footer,div')||n===5)continue
      glide(child,-d*78)
    }
    if(section.matches('.project')){
      Array.from(section.firstElementChild.children).forEach((child,i)=>{
        const enter=ease(-.25+i*.03,-.1+i*.03,d)
        child.style.opacity=enter
        // What can hardly be seen yet cannot be touched either.
        const early=enter*shown<.5
        if(child.href&&child.inert!==early)child.inert=early
        glide(child,(1-enter)*20-Math.max(0,d)*90)
      })
    }
  }
  const time=reduce.matches?9:clock,read=reading?leaf():null
  seen=art?.({p,t:time,mouse,point,foot,hover,record:read,dark:ease(0,1,dark),leap,tired:stood>=3,still:reduce.matches})??{}
  dirty=false
}
function go(n,key=false){
  n=Math.max(0,Math.min(5,n))
  if(location.hash&&n!==index)history.replaceState(null,'',location.href.split('#')[0]+'#'+sections[n].id)
  index=n
  over=false
  focus=key
  leap=Math.abs(n-p)>1.5?n:-1
  if(reduce.matches||!art){p=n;pace=0;leap=-1;stage(n)}
  dirty=true
}
function run(time){
  const gap=time-then,dt=Math.min(.07,Math.max(0,gap)/1000)
  then=time
  // The way waits for its pictures, but on one stretch never for more than three seconds in all.
  if(art&&seen.ready===false)stood+=dt
  else if(!art||p===index&&(p||clock>overture))stood=0
  const tick=art&&seen.ready===false&&stood<3?0:dt
  // Whoever moves on during the overture sees it through, only faster.
  const waits=p===0&&index>0&&clock<overture
  haste+=((waits?4.2:1)-haste)*(1-Math.exp(-dt/.3))
  if(art)clock+=tick*haste
  else clock=0
  if(leap>=0){
    dark=Math.min(1,dark+dt/.6)
    if(dark===1){
      p=leap?leap-1+cuts[leap]/legs[leap]:0
      pace=leap?1:0
      if(!leap)clock=0
      leap=-1
      stood=0
      seen={ready:false}
    }
  }else{
    if(seen.ready!==false||stood>=3)dark=Math.max(0,dark-dt/.6)
    if(p!==index&&!waits){
      const way=Math.sign(index-p),left=Math.abs(index-p)
      pace+=(way*(1+1.6*Math.max(0,left-1))-pace)*(1-Math.exp(-tick/.24))
      p+=pace*tick/legs[pace>0?Math.min(5,Math.floor(p)+1):Math.max(1,Math.ceil(p))]
      p=Math.max(0,Math.min(5,p))
      if((index-p)*way<=0){p=index;pace=0}
    }
  }
  const k=1-Math.exp(-dt*4.7)
  hover+=((over?1:0)-hover)*k
  mouse=mouse.map((v,i)=>v+(move[i]-v)*k)
  if(!reduce.matches||dirty||seen.whole===false)paint()
  if(!reduce.matches&&!document.hidden&&art?.pace(gap))stills()
  if(reading)play(from,from,clock,false)
  else play(p,index,clock,leap>=0)
  requestAnimationFrame(run)
}
function step(delta,key=false){
  const next=index+Math.sign(delta)
  if(p!==index&&Math.sign(index-p)===Math.sign(delta)&&Math.abs(index-p)>.38)return
  go(next,key)
}
let lastWheel=-1000,lastDirection=0
addEventListener('wheel',e=>{
  if(reading||e.ctrlKey)return
  const y=e.deltaY||e.deltaX
  if(Math.abs(y)<.3)return
  const now=performance.now(),direction=Math.sign(y)
  if(now-lastWheel>180||direction!==lastDirection)step(y)
  lastWheel=now
  lastDirection=direction
},{passive:true})
let finger
const title=document.title
// The record is opened and closed by the address alone. It is read in the quiet of the last place; whoever leaves it is back where they were.
function turn(){
  const part=sought(),opening=!!part
  if(part){
    held=told.findIndex(e=>part===e||part.contains(e))
    landed=false
  }
  dirty=true
  if(opening===reading)return
  const here=place(),leave=$('#leave'),was=p
  if(opening){
    from=index
    leave.setAttribute('href','#'+sections[from].id)
    leave.querySelector('span').textContent=leave.dataset[from===5?'end':'way']
    at=pointed=-1
    far=0
    sheet.scrollTop=0
  }
  reading=opening
  page.classList.toggle('reading',opening)
  document.title=opening?record.dataset.title:title
  finger=null
  pace=0
  focus=false
  leap=-1
  p=index=opening?5:here<0?from:here
  dark=0
  if(p!==was&&art){dark=1;stood=0;seen={ready:false}}
  $('main').inert=opening
  ;(opening?$('.bar'):$('header')).append($('.tools'))
  stage(index)
  measure()
  if(opening)part.scrollIntoView({behavior:'instant'})
  paint()
  const link=opening?leave:opener??$(from===5?'footer a[href="#awards"]':'.short')
  link.style.outline=keyed?'':'none'
  link.onblur=()=>link.style.outline=''
  link.focus({preventScroll:true})
}
addEventListener('hashchange',turn)
addEventListener('click',e=>{if(!reading)opener=e.target.closest('a[href^="#"]')},true)
sheet.addEventListener('scroll',()=>dirty=true,{passive:true})
for(const what of ['wheel','touchmove','keydown','pointerdown'])record.addEventListener(what,()=>held=-1,{passive:true})
// The light also goes to what one points at; what only slides under a resting pointer is not meant.
told.forEach((e,i)=>{
  e.onpointermove=q=>{if(q.pointerType==='mouse'&&(q.movementX||q.movementY)){pointed=i;dirty=true}}
  e.onpointerleave=()=>{pointed=-1;dirty=true}
})
// The frame around a link is for those who walk by keys.
let keyed=false
addEventListener('keydown',()=>keyed=true,true)
addEventListener('pointerdown',()=>keyed=false,true)
addEventListener('touchstart',e=>{
  if(reading)return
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
  if(reading){
    if(k==='Escape')$('#leave').click()
    return
  }
  if([' ','Enter'].includes(k)&&e.target.closest('a,button'))return
  if(['ArrowDown','ArrowRight','PageDown',' ','Enter'].includes(k))step(1,true)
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
  // The work one points at shines a little stronger, and so it does for its link.
  const m=Math.min(innerWidth,innerHeight),frame=[innerWidth/m,innerHeight/m],near=index>0&&index<5
  const [x,y]=near?seatOf(index,...frame):[0,0]
  over=near&&(!!e.target.closest?.('.source')||Math.hypot((e.clientX-innerWidth/2)/m-x,(e.clientY-innerHeight/2)/m-y)<1.2*sizeOf(index,...frame))
})
addEventListener('resize',measure)
document.fonts.ready.then(measure)
reduce.addEventListener('change',()=>go(index))
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();stills()})
canvas.addEventListener('webglcontextrestored',restore)
// Where the way cannot be drawn, every place is a picture of it.
function stills(){
  art=null
  page.classList.remove('lit','boot')
  go(index)
}
async function restore(){
  try{
    art=await renderer(canvas,index)
    page.classList.add('lit')
    page.classList.remove('boot')
    dirty=true
  }catch{
    stills()
  }
}
page.classList.add('live','boot')
measure()
stage(index)
turn()
restore()
requestAnimationFrame(run)
