// The far space is drawn beforehand by the engine of our film «중력 렌즈», along the very way this page takes, and kept as short clips.
// One picture of a clip holds the colour on top and four small plates below it: what is left of a star, of the work and of the light
// behind that dust, and how near the dust is. The print, the works, the light, the stars and the words are drawn live among them.
const ROOM=18                                            // pictures kept ready on the card
const OPEN=3                                             // clips that may be decoded side by side: a phone allows only a few
// Browsers that cannot play the clips, people who save their data and people who want no motion get one picture for every place.
const plays='VideoDecoder' in self&&!navigator.connection?.saveData&&!matchMedia('(prefers-reduced-motion:reduce)').matches
// On Windows a picture decoded by the graphics card takes a long way round before it can be drawn with; one decoded by the processor does not.
const windows=/Windows/.test(navigator.userAgent)
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
const late=x=>{}
function leaf(gl){
  const tex=gl.createTexture(),T=gl.TEXTURE_2D
  gl.bindTexture(T,tex)
  for(const [n,v] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(T,n,v)
  return tex
}
function pool(gl){
  const slots=Array.from({length:ROOM},()=>({tex:null,who:null,k:-1,used:0})),awake=[],stills={}
  let turn=1,front=null
  return {
    slots,
    // The picture that will be missed the least gives up its place. What is on the screen stays, and the clip on the screen
    // comes before one that is only being made ready.
    put(who,k,frame){
      if(slots.some(s=>s.who===who&&s.k===k))return
      const rank=(w,k)=>w.far(k)+(w===front?0:w===who?8:4e3)
      const worth=s=>s.who?rank(s.who,s.k):1e9
      let best=null
      for(const s of slots)if(s.used<turn&&(!best||worth(s)>worth(best)))best=s
      if(!best||worth(best)<=rank(who,k))return
      gl.bindTexture(gl.TEXTURE_2D,best.tex??=leaf(gl))
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,frame)
      best.who=who;best.k=k;best.used=0
    },
    // The one picture of a place: {tex} once it is here, {none} when it will not come.
    still(name){
      if(!stills[name]){
        const it=stills[name]={}
        fetch(new URL(`space/${name}.webp`,import.meta.url)).then(r=>r.ok?r.blob():Promise.reject(Error(r.status))).then(b=>createImageBitmap(b,{colorSpaceConversion:'none',premultiplyAlpha:'none'})).then(b=>{
          const tex=leaf(gl)
          gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,b)
          b.close();it.tex=tex
        }).catch(e=>{console.warn('space',name,e.message);it.none=true})
      }
      return stills[name]
    },
    show(who,...list){front=who;turn++;for(const s of list)s.used=turn},
    // The clip that has not been needed for the longest time gives its decoder back.
    wake(who){
      const i=awake.indexOf(who)
      if(i>=0)awake.splice(i,1)
      if(awake.push(who)>OPEN)awake.shift().rest()
    }
  }
}
// How fast the clips have been coming in over the last moments.
const line={bytes:0,time:0,last:0,got(n){
  const now=performance.now()/1000,d=Math.min(.6,now-this.last),k=Math.exp(-d/1.5)
  this.bytes=this.bytes*k+n;this.time=this.time*k+d;this.last=now
}}
// from, to: the places at both ends of the clip
async function reel(store,url,from,to){
  const answer=await fetch(url)
  if(!answer.ok)throw Error(url+' '+answer.status)
  const flow=answer.body.getReader(),me={}
  let data=new Uint8Array(1<<20),size=0,whole=0,head,now=0,way=1
  const asked=new Set
  let begun
  const start=new Promise((yes,no)=>begun={yes,no})
  ;(async()=>{
    for(;;){
      const {value,done}=await flow.read()
      if(done)break
      if(size+value.length>data.length){
        const more=new Uint8Array(Math.max(data.length*2,size+value.length))
        more.set(data.subarray(0,size));data=more
      }
      data.set(value,size);size+=value.length
      line.got(value.length)
      if(!head&&size>4){
        const n=new DataView(data.buffer).getUint32(0,true)
        if(size<4+n)continue
        head=JSON.parse(new TextDecoder().decode(data.subarray(4,4+n)))
        // The last group of a long clip lies first in its file, for whoever comes straight to the end of the way.
        let at=4+n
        const list=head.chunks=head.chunks.map(([k,bytes,key])=>({k,bytes,key})),lead=list.length-(head.lead??0)
        for(const c of [...list.slice(lead),...list.slice(0,lead)]){c.at=at;at+=c.bytes}
        whole=at
        begun.yes()
        if(!plays)return flow.cancel()
      }
    }
    if(!head)begun.no(Error('empty '+url))
  })().catch(begun.no)
  await start
  const {fps,frames,group,track}=head,groups=Math.ceil(frames/group)
  // what lies behind us goes first, and what lies ahead stays until its turn
  me.far=k=>{const d=(k-now)*way;return d<-1?1e3-d:Math.abs(d)}
  const setup={codec:head.codec,codedWidth:head.w,codedHeight:head.h*2,description:Uint8Array.from(atob(head.setup),c=>c.charCodeAt(0)),colorSpace:{primaries:'bt709',transfer:'bt709',matrix:'bt709',fullRange:false},...(windows?{hardwareAcceleration:'prefer-software'}:{})}
  let decoder=null,failed=plays?0:9
  me.rest=()=>{if(decoder?.state==='configured')decoder.close();decoder=null;asked.clear()}
  // A browser takes the decoder away from a page that has rested for a while. The next picture asks for a new one.
  function woken(){
    if(decoder?.state==='configured')return true
    if(failed>3)return false
    asked.clear()
    const mine=decoder=new VideoDecoder({
      output(frame){
        failed=0
        // A browser that decodes but cannot hand its pictures to the card flies without them.
        try{if(decoder===mine)store.put(me,Math.round(frame.timestamp*fps/1e6),frame)}catch(e){failed=9;console.warn('space',e.message)}
        frame.close()
      },
      error(e){failed++;delete setup.hardwareAcceleration;if(decoder===mine){decoder=null;asked.clear()}if(failed>3)console.warn('space',e.message)}
    })
    decoder.configure(setup)
    return true
  }
  const part=g=>head.chunks.slice(g*group,(g+1)*group)
  const has=k=>store.slots.some(s=>s.who===me&&s.k===k)
  function ask(g){
    if(g<0||g>=groups||asked.has(g))return
    const list=part(g),last=list.at(-1)
    // pictures we have already passed are not fetched again
    if(size<last.at+last.bytes||list.every(c=>(c.k-now)*way<-1||has(c.k)))return
    if(!woken())return
    store.wake(me)
    asked.add(g)
    for(const c of list)decoder.decode(new EncodedVideoChunk({type:c.key?'key':'delta',timestamp:Math.round(c.k*1e6/fps),data:data.subarray(c.at,c.at+c.bytes)}))
    decoder.flush().then(()=>asked.delete(g),()=>asked.delete(g))
  }
  return {
    ...head,seconds:(frames-1)/fps,plate:head.w>head.h?[head.w/head.h,1]:[1,head.h/head.w],
    row(seconds){
      const f=clamp(seconds*fps,0,frames-1),a=Math.min(Math.floor(f),frames-2)
      return track[a].map((v,i)=>v+(track[a+1][i]-v)*(f-a))
    },
    // Whether what is still missing will be here before its moment, for one who sets out now.
    flows(seconds){return failed>3||size>=whole||line.time<.3||(whole-size)/line.bytes*line.time<((frames-1)/fps-seconds)*.85},
    ready(seconds){return failed>3||has(Math.round(clamp(seconds*fps,0,frames-1)))},
    warm(seconds){ask(Math.floor(clamp(seconds*fps,0,frames-1)/group))},
    // the two pictures around a moment, and the way at that moment
    at(seconds){
      if(failed>3){
        const end=(frames-1)/fps-seconds<.05,s=end||seconds<.05||from===to?store.still(end?to:from):{}
        return {now:s.tex,next:s.tex,between:0,row:this.row(seconds),short:false,none:s.none}
      }
      const f=clamp(seconds*fps,0,frames-1),a=Math.min(Math.floor(f),frames-2),b=a+1
      if(Math.abs(f-now)>1e-4)way=Math.sign(f-now)
      now=f
      const g=Math.floor(a/group),h=Math.floor(b/group)
      if(way>0){ask(g);ask(h);ask(g+1)}else{ask(h);ask(g);ask(g-1)}
      let A=null,B=null
      for(const s of store.slots)if(s.who===me){
        if(Math.abs(s.k-a)<12&&(!A||Math.abs(s.k-a)<Math.abs(A.k-a)))A=s
        if(s.k===b)B=s
      }
      const short=!A||A.k!==a||!B
      late(short)
      const mix=f-a,row=this.row(seconds)
      if(!A)return {row,short}
      if(short)B=A
      store.show(me,A,B)
      return {now:A.tex,next:B.tex,between:A===B?0:mix,row,short}
    }
  }
}
// undefined: on its way; null: not even its first bytes will come
export function space(gl){
  const store=pool(gl),shelf={}
  return (shape,part,begun)=>{
    const name=shape+'-'+part
    if(!shelf[name]){
      const it=shelf[name]={}
      const to=part==='open'?0:+part.slice(3),from=Math.max(0,to-1)
      it.begun=reel(store,new URL(`space/${name}.reel?2`,import.meta.url),shape+'-'+from,shape+'-'+to).then(r=>{it.reel=r},e=>{console.warn('space',e.message);it.reel=null})
    }
    return begun?shelf[name].begun:shelf[name].reel
  }
}
