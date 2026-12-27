// The score of the way. Every place has a bed one can stay with for as long as one likes, every journey a cue that runs on the
// clock of its picture. It is on from the start and soft; where a browser lets nothing sound before the first touch or key, it begins
// with that. Nothing begins or ends abruptly.
const spans=[7,7.6,6,5.7,6.3,13]
// Seconds: how much of a bed's round is kept before and after it, so that a decoder that adds a little silence at the front does
// not open the seam; how long each round is; when a place's bed comes in under the cue that led there.
const pre=1,rounds=/*rounds*/[23.9965,28.9995,21.9895,25.992,27.0045,21.002]/*rounds*/,stays=/*stays*/[12,6,4.4,4.1,4.7,17]/*stays*/
// Where the opening phrase begins to speak. Whoever switches the sound on later hears it from there.
const speaks=2.4
// How loud a bed and a cue are played: far below what is read.
const soft={bed:.42,way:.30}
const hush='data:audio/wav;base64,UklGRiwAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQgAAAAAAAAAAAAAAA=='
export function scoreSound(button){
  let ctx,master,on=true,woke=false,stop,ahead=false,bed={},cue={},near=-1,shift=0,pace=0,before=0,then=0
  const shelf={},desk=new OfflineAudioContext(2,1,48000)
  // A round closes without a step: its last moments pass into what is heard just before it begins.
  function close(b,round){
    const n=Math.round(b.sampleRate/4),from=Math.round(pre*b.sampleRate),to=Math.round((pre+round)*b.sampleRate)
    for(let c=0;c<b.numberOfChannels;c++){
      const x=b.getChannelData(c)
      for(let k=0;k<n;k++)x[to-n+k]+=(x[from-n+k]-x[to-n+k])*k/n
    }
    return b
  }
  const load=name=>shelf[name]??=fetch(new URL(`sound/${name}.m4a`,import.meta.url)).then(r=>r.ok?r.arrayBuffer():Promise.reject(Error(r.status))).then(b=>desk.decodeAudioData(b)).then(b=>name.startsWith('bed')?close(b,rounds[name.slice(3)]):b).catch(e=>{console.warn('sound',name,e.message);delete shelf[name]})
  const glide=(level,to,seconds)=>{level.gain.cancelScheduledValues(ctx.currentTime);level.gain.setTargetAtTime(to,ctx.currentTime,seconds/3)}
  function voice(buffer,{from,loop,rise}){
    const source=ctx.createBufferSource(),level=ctx.createGain(),began=ctx.currentTime-from
    source.buffer=buffer
    level.gain.value=0
    source.connect(level).connect(master)
    if(loop){source.loop=true;source.loopStart=pre;source.loopEnd=pre+loop}
    source.start(0,from)
    glide(level,loop?soft.bed:soft.way,rise)
    return {
      time:()=>ctx.currentTime-began,
      end(fall){glide(level,0,fall);source.stop(ctx.currentTime+fall*2.5)}
    }
  }
  // One bed at a time: the old one sinks while the new one rises. -1 is none.
  function lay(n,seconds){
    if(bed.n===n)return
    bed.voice?.end(seconds)
    const mine=bed={n}
    if(n>=0)load('bed'+n).then(b=>{if(b&&bed===mine)mine.voice=voice(b,{from:pre+Math.random()*rounds[n],loop:rounds[n],rise:seconds})})
  }
  // One cue at a time, at the moment its picture shows. When the picture has had to wait, the cue goes back to it.
  function call(name,moment=0,rise=.5,way=0){
    if(cue.name!==name||cue.way!==way){
      cue.voice?.end(1.1)
      const mine=cue={name,way}
      if(name)load(name).then(b=>{if(b&&cue===mine&&mine.moment<b.duration){mine.buffer=b;mine.voice=voice(b,{from:mine.moment,rise})}})
    }
    cue.moment=moment
    if(cue.voice&&Math.abs(pace-1)<.12&&Math.abs(cue.voice.time()-moment)>.35&&moment<cue.buffer.duration){
      cue.voice.end(.3)
      cue.voice=voice(cue.buffer,{from:moment,rise:.3})
    }
  }
  function wake(seconds){
    if(!ctx){
      ctx=new AudioContext({latencyHint:'playback'})
      ctx.onstatechange=show
      master=ctx.createGain()
      master.gain.value=0
      master.connect(ctx.destination)
    }
    clearTimeout(stop)
    ctx.resume().then(()=>{if(on&&!document.hidden){woke||=bed.n===undefined;glide(master,1,seconds)}})
  }
  function rest(then){
    glide(master,0,.5)
    stop=setTimeout(()=>{then?.();ctx.suspend()},1100)
  }
  const sounds=()=>ctx?.state==='running'
  function show(){
    button.setAttribute('aria-pressed',on)
    button.querySelector('span').textContent=button.dataset[on?'on':'off']
    // the bars move while there is something to hear
    button.classList.toggle('heard',on&&sounds())
  }
  // Whoever has switched it off finds it off on the page in the other language too.
  try{on=sessionStorage.sound!=='off'}catch{}
  show()
  // Asked once the page has loaded: a browser that says no would otherwise go on loading it for ever.
  const ask=()=>{if(on)new Audio(hush).play().then(()=>wake(2.5),()=>{})}
  if(document.readyState==='complete')ask()
  else addEventListener('load',ask)
  for(const what of ['pointerdown','pointerup','touchend','keydown'])addEventListener(what,e=>{
    if(on&&!sounds()&&!button.contains(e.target)&&navigator.userActivation?.hasBeenActive!==false)wake(2.5)
  },{capture:true,passive:true})
  button.addEventListener('click',()=>{
    // it was on, but had not been allowed to sound
    if(on&&!sounds()){wake(.9);return}
    on=!on
    try{sessionStorage.sound=on?'on':'off'}catch{}
    show()
    if(on)wake(.9)
    else rest(()=>{bed.voice?.end(.02);cue.voice?.end(.02);bed={};cue={};near=-1})
  })
  document.addEventListener('visibilitychange',()=>{
    if(!on||!ctx)return
    if(document.hidden){clearTimeout(stop);rest()}
    else wake(.9)
  })
  // Called with every picture: where the page is, where it goes, the clock of the opening, and whether it is on its way through the dark.
  return (p,index,clock,leaping)=>{
    // the first journey and its place lie ready before the first touch
    if(on&&!ahead&&clock>3){ahead=true;for(const x of ['bed'+index,index<5?'way'+(index+1):'way0'])load(x)}
    if(!on||!sounds()||bed.n===undefined&&!woke)return
    const n=Math.ceil(p),moving=p!==index,first=woke
    woke=false
    if(leaping){call();lay(-1,1.4);return}
    if(!moving&&!index&&(first||clock<.5))shift=Math.max(0,first?clock-speaks:0)
    const moment=moving?(p-n+1)*spans[n]:clock-shift,now=performance.now()/1000
    pace+=((moment-before)/Math.max(.004,now-then)-pace)*.12
    before=moment;then=now
    if(moving&&index<p){
      // No journey runs backwards in sound. The place we return to comes nearer on a soft breath.
      call('back',0,.3,n)
      lay(n-1,2.2)
    }else{
      if(moving)call('way'+n,moment)
      else if(!index&&moment<stays[0])call('way0',moment,.7)
      const heard=cue.name==='way'+n?moving?moment:cue.voice?.time()??0:99
      if(heard>stays[n])lay(n,first?1.2:2.2)
      // The place left behind goes on sounding until the journey has risen out of it.
      else lay(-1,2.8)
    }
    if(!moving&&near!==index){
      near=index
      for(const x in shelf)if(x.startsWith('bed')&&Math.abs(x.slice(3)-index)>1)delete shelf[x]
      for(const x of ['bed'+index,'back',index<5?'way'+(index+1):'way0','bed'+(index+1)%6])load(x)
    }
  }
}
