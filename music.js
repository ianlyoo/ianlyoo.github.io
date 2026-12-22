// A quiet chord held on bowed partials. Each visit changes one or two voices.
const chords=[
 [38,45,52,54,61,64],[35,42,52,54,59,62],
 [31,43,50,57,59,66],[33,45,52,57,62,64],
 [35,42,50,54,61,66],[38,45,52,54,57,64]
]
const hz=n=>440*2**((n-69)/12)
export function scoreSound(button){
 let ctx,master,voices=[],on=false,at=0
 function start(){
   ctx=new AudioContext()
   master=ctx.createGain()
   master.gain.value=0
   master.connect(ctx.destination)
   const space=ctx.createConvolver()
   const ir=ctx.createBuffer(2,4*ctx.sampleRate,ctx.sampleRate)
   for(let ch=0;ch<2;ch++){
     const wave=ir.getChannelData(ch)
     for(let i=0;i<wave.length;i++)wave[i]=(Math.random()*2-1)*(1-i/wave.length)**3
   }
   space.buffer=ir
   space.connect(master)
   for(let i=0;i<6;i++){
     const gain=ctx.createGain(),lfo=ctx.createOscillator(),swell=ctx.createGain()
     gain.gain.value=[.14,.064,.047,.034,.022,.012][i]
     lfo.frequency.value=.023+i*.013
     swell.gain.value=gain.gain.value*.42
     lfo.connect(swell).connect(gain.gain)
     lfo.start()
     gain.connect(space)
     gain.connect(master)
     const pair=[-1,1].map(sign=>{
       const osc=ctx.createOscillator(),pan=ctx.createStereoPanner()
       pan.pan.value=sign*(i+1)*.12
       osc.frequency.value=hz(chords[at][i])
       osc.detune.value=sign*(2+i*.75)
       osc.connect(pan).connect(gain)
       osc.start()
       return osc
     })
     voices.push(pair)
   }
 }
 button.addEventListener('click',()=>{
   if(!ctx)start()
   ctx.resume()
   on=!on
   button.setAttribute('aria-pressed',on)
   button.querySelector('span').textContent=button.dataset[on?'on':'off']
   master.gain.setTargetAtTime(on?.46:0,ctx.currentTime,on?.46:.07)
 })
 document.addEventListener('visibilitychange',()=>{
   if(ctx&&on)document.hidden?ctx.suspend():ctx.resume()
 })
 return n=>{
   if(n===at)return
   at=n
   voices.forEach((pair,i)=>pair.forEach(osc=>{
     osc.frequency.setTargetAtTime(hz(chords[n][i]),ctx.currentTime+.09*i,.36)
   }))
 }
}
