import {space} from './space.js?2'
import {film,sky,motes,mote} from './heavens.js'
import {foil,fleck,edgeFragment} from './relief.js'
import {follow,plain,lifted,sizeOf,clamp,ease,mix} from './score.js'
import {figure} from './figures.js'
import {lantern,tail,grain,round,glide,beside,chase,lap,leave} from './light.js?2'
import {plane,put,ring,shares,wander,dawn,strike} from './merge.js'
const common=`
precision highp float;
precision highp int;
uniform vec2 frame, head, mouse;
uniform float t, p, pixel, finish;

#define TAU 6.28318530718
#define PI 3.14159265359
float sq(float x){return x*x;}
float sat(float x){return clamp(x,0.,1.);}
float bell(float x){return exp(-x*x);}
mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
vec4 hash(uint n){
 uvec4 v=n*uvec4(1597334677u,3812015801u,2798796415u,1979697957u)+223412347u;
 v=(v^(v>>16))*2246822519u;
 v=(v^(v>>13))*3266489917u;
 return vec4(v^(v>>16))*(1./4294967296.);
}
vec4 project(vec2 xy,float z){return vec4((xy/frame)*vec2(2.,-2.),0.,z);}
const vec3 ice=vec3(.39,.61,.92);
const vec3 silver=vec3(.78,.89,1.);
const vec3 gold=vec3(1.,.60,.29);
`
const particles=`
in vec3 flux;
out vec4 color;
void main(){
 vec2 p=gl_PointCoord*2.-1.;
 float l=dot(p,p);
 color=vec4(flux*max(0.,exp(-l*4.5)-.011),1.);
}`
const quad=`
out vec2 uv;
void main(){
 uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
 gl_Position=vec4(uv*2.-1.,0.,1.);
}`
const filter=`
in vec2 uv;
out vec4 color;
uniform sampler2D src;
uniform vec2 stepSize;
void main(){
 vec2 d=stepSize;
 vec3 a=texture(src,uv).rgb*4.;
 vec3 b=texture(src,uv+d).rgb+texture(src,uv-d).rgb+texture(src,uv+vec2(-d.x,d.y)).rgb+texture(src,uv+vec2(d.x,-d.y)).rgb;
 vec3 c=texture(src,uv+vec2(d.x,0.)).rgb+texture(src,uv-vec2(d.x,0.)).rgb+texture(src,uv+vec2(0.,d.y)).rgb+texture(src,uv-vec2(0.,d.y)).rgb;
 color=vec4((a+b+2.*c)/16.,1.);
}`
const finishPass=film+`
in vec2 uv;
out vec4 color;
uniform sampler2D src, air;
uniform float lead, inside, shaded, firm, dark, hush, star, flare, far, behind, ember, reach;
uniform vec4 shade, calm;
uniform vec3 sun;
uniform vec2 sway;
void main(){
 vec2 xy=(uv-.5)*frame*vec2(1.,-1.);
 vec2 h=xy-head;
 float l=length(h);
 vec4 speck=hash(uint(gl_FragCoord.x)+uint(gl_FragCoord.y)*8192u+uint(fract(t*7.)*977.)*7919u);
 float grain=.5*(speck.x+speck.y);
 vec3 c=texture(src,uv).rgb+.26*texture(air,uv).rgb;
 vec3 glow=mix(ice,silver,.54);
 float pupil=(1.-finish*.61)*max(lead,.02);
 float seen=mix(1.,.07+.93*past(head,LIGHT),inside)*smoothstep(0.,.05,lead)*(1.-behind);
 float r=l/pupil;
 c+=seen*glow*(.0014/(.00002+r*r*60.)+.021*exp(-r*8.));
 c+=seen*vec3(5.)*bell(r/.0058);
 if(sun.z>0.){
   float s=length(xy-sun.xy),open=sun.z*past(sun.xy,STAR);
   c+=open*vec3(.62,.80,1.)*(2.6*bell(s/.0034)+.10*exp(-s*60.)+.018*exp(-s*11.));
 }
 if(star>0.){
   c+=glow*.18*bell(h.y/.00065)*exp(-abs(h.x)*10.)*pupil*star;
   c+=glow*.12*bell(h.x/.00052)*exp(-abs(h.y)*33.)*pupil*star;
   c+=glow*.065*bell((h.y-h.x*.39)/.0009)*exp(-abs(h.x)*22.)*pupil*star;
 }
 c+=flare*mix(silver,vec3(1.,.78,.50),.6)*(1.1*exp(-l*15.)+.085*exp(-l*4.2)+.8*bell(h.y/.0030)*exp(-abs(h.x)*4.));
 float flight=seen*pupil*max(0.,1.-star);
 c+=glow*.096*bell(r/.018)*flight;
 c+=glow*.11*bell(h.x/.00078)*exp(-abs(h.y)*59.)*flight;
 c+=glow*.087*bell((h.y-h.x*.39)/.001)*exp(-abs(h.x)*49.)*flight;
 c*=1.-smoothstep(.23,.87,length(uv-.5))*.88;
 c=1.-exp(-c*1.36);
 c=pow(max(vec3(0.),c),vec3(.63));
 float live=smoothstep(0.,.5,c.b);
 vec2 at=spot(xy);
 float close=cell(at,NEAR);
 // near dust gives way to the pointer, less and less towards the border of the picture: nothing is read from beyond it
 vec2 slip=sway*close*close/plate,room=mix(at,1.-at,step(slip,vec2(0.)));
 at=(at-slip*min(vec2(1.),room/max(vec2(.1),4.*abs(slip))))*vec2(1.,.5);
 vec3 dust=mix(textureLod(now,at,0.).rgb,textureLod(next,at,0.).rgb,between);
 dust=pow(max(dust,vec3(0.)),vec3(1./.72))*veil;
 // the light shines into the clouds it goes by: on what stands beyond it, through what stands before it
 float mass=1.-cell(spot(xy),STAR),away=mass/max(close*close,.0004);
 vec3 to=vec3(h*reach*min(far,away),away-far);
 dust+=ember*veil*vec3(1.,.74,.44)*mass/(dot(to,to)+6.)*(.02+3.*dust.g)*seen;
 vec2 words=(xy-shade.xy)/shade.zw;
 vec2 thing=(xy-calm.xy)/calm.zw;
 dust*=(1.-shaded*exp(-pow(dot(words,words),2.+2.*firm)))*(1.-hush*exp(-sq(dot(thing,thing))));
 c=1.-(1.-min(c,vec3(1.)))*(1.-dust);
 c+=(grain-.5)*(.016+.030*live+.016*smoothstep(0.,.45,dust.g)*(1.-live));
 color=vec4(c*(1.-dark),1.);
}`
export async function renderer(canvas,place=0){
 const gl=canvas.getContext('webgl2',{antialias:false,depth:false,alpha:false,powerPreference:'high-performance',failIfMajorPerformanceCaveat:true})
 if(!gl)throw Error('WebGL unavailable')
 // A processor pretending to be a graphics chip draws a picture a second: stills serve better.
 let by=gl.getParameter(gl.RENDERER)
 if(/^webkit/i.test(by))by=gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info')?.UNMASKED_RENDERER_WEBGL??gl.RENDERER)
 if(/swiftshader|llvmpipe|software|basic render/i.test(by))throw Error('No graphics chip')
 const hdr=gl.getExtension('EXT_color_buffer_float')||gl.getExtension('EXT_color_buffer_half_float')
 function shader(type,code){
   const s=gl.createShader(type)
   gl.shaderSource(s,'#version 300 es\n'+common+code)
   gl.compileShader(s)
   if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s))
   return s
 }
 function program(v,f){
   let id=gl.createProgram()
   gl.attachShader(id,shader(gl.VERTEX_SHADER,v))
   gl.attachShader(id,shader(gl.FRAGMENT_SHADER,f))
   gl.linkProgram(id)
   if(!gl.getProgramParameter(id,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(id))
   const uniforms=[]
   for(let i=0;i<gl.getProgramParameter(id,gl.ACTIVE_UNIFORMS);i++){
     let {name,type}=gl.getActiveUniform(id,i)
     if(name.startsWith('gl_'))continue
     uniforms.push([name.replace('[0]',''),gl.getUniformLocation(id,name),type])
   }
   return (args,n=3,mode=gl.TRIANGLES,count=0)=>{
     gl.useProgram(id)
     let slot=0
     for(const [name,loc,type] of uniforms){
       const arg=args[name]
       if(type===gl.SAMPLER_2D){
         gl.activeTexture(gl.TEXTURE0+slot)
         gl.bindTexture(gl.TEXTURE_2D,arg)
         gl.uniform1i(loc,slot++)
       }else if(type===gl.FLOAT)gl.uniform1f(loc,arg)
       else gl[{[gl.FLOAT_VEC2]:'uniform2fv',[gl.FLOAT_VEC3]:'uniform3fv',[gl.FLOAT_VEC4]:'uniform4fv'}[type]](loc,arg)
     }
     if(typeof n!=='number')gl.drawElements(gl.TRIANGLES,n.length,gl.UNSIGNED_INT,0)
     else if(count)gl.drawArraysInstanced(mode,0,n,count)
     else gl.drawArrays(mode,0,n)
   }
 }
 function texture(w,h){
   const tex=gl.createTexture(), k=gl.TEXTURE_2D
   gl.bindTexture(k,tex)
   gl.texParameteri(k,gl.TEXTURE_MAG_FILTER,gl.LINEAR)
     gl.texParameteri(k,gl.TEXTURE_MIN_FILTER,gl.LINEAR)
     gl.texParameteri(k,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE)
     gl.texParameteri(k,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)
     gl.texImage2D(k,0,hdr?gl.RGBA16F:gl.RGBA,w,h,0,gl.RGBA,hdr?gl.HALF_FLOAT:gl.UNSIGNED_BYTE,null)
   return tex
 }
 function target(w,h){
   const tex=texture(w,h), f=gl.createFramebuffer()
   gl.bindFramebuffer(gl.FRAMEBUFFER,f)
   gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0)
   return {w,h,tex,f}
 }
 function bind(target){
   gl.bindFramebuffer(gl.FRAMEBUFFER,target.f)
   gl.viewport(0,0,target.w,target.h)
 }
 const coords=fetch(new URL('../imprint.bin',import.meta.url)).then(r=>r.arrayBuffer())
 const ridge=program(foil,edgeFragment),spark=program(fleck,particles.replaceAll('flux','radiance'))
 const skin=`
 uniform float eclipse;
 in vec3 flux;
 out vec4 color;
 void main(){
   vec2 q=gl_PointCoord*2.-1.;
   float w=max(0.,exp(-dot(q,q)*4.5)-.011);
   color=vec4(flux*w,eclipse*w);
 }`
 const art=program(figure,skin)
 const stars=program(sky,particles),dust=program(motes,mote),stream=program(tail,grain)
 const reels=space(gl)
 const blur=program(quad,filter),grade=program(quad,finishPass)

 const segments=await coords
 const count=segments.byteLength/16
 const destinations=gl.createTexture()
 gl.bindTexture(gl.TEXTURE_2D,destinations)
 const rows=Math.ceil(count/128)
 const atlas=new Uint16Array(rows*256*4)
 atlas.set(shares(new Uint16Array(segments)))
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16F,256,rows,0,gl.RGBA,gl.HALF_FLOAT,atlas)
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST)
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST)
 const cut=gl.createVertexArray()
 gl.bindVertexArray(cut)
 const points=gl.createBuffer()
 gl.bindBuffer(gl.ARRAY_BUFFER,points)
 gl.bufferData(gl.ARRAY_BUFFER,segments,gl.STATIC_DRAW)
 for(let i=0;i<2;i++){
   gl.enableVertexAttribArray(i)
   gl.vertexAttribPointer(i,4,gl.HALF_FLOAT,false,16,i*8)
   gl.vertexAttribDivisor(i,1)
 }
 gl.bindVertexArray(null)

 const blank=texture(1,1)
 // The row of a clip of which nothing has come: a quiet sky, and the print where it hangs.
 const blind=(tall,p)=>[1,0,0,0,1,0,0,0,1,0,0,0,tall?.58:.93,0,0,1,0,0,0,1,0,1,18,tall?-.018:.285,tall?.344:-.01,1,0,tall?-.502:-.236,1,0,0,-1,0,1-ease(0,.3,p),0,1]
 let levels=[],last={},detail=1,fly=lantern(),stay={}
 function resize(w,h){
   for(const {tex,f} of levels){gl.deleteTexture(tex);gl.deleteFramebuffer(f)}
   levels=Array.from({length:7},(_,i)=>target(Math.max(1,w>>i),Math.max(1,h>>i)))
   canvas.width=w
   canvas.height=h
 }
 gl.blendFunc(gl.ONE,gl.ONE)
 const spans=[7,7.6,6,5.7,6.3,13],reel=(shape,n,begun)=>!trying&&n>=0&&n<=5?reels(shape,n?'way'+n:'open',begun):null
 let trying=false
 // The first picture of a place is the first one of the way that leads on from it.
 const near=Promise.race([reel(innerWidth<innerHeight?'phone':'desktop',place&&Math.min(5,place+1),true),new Promise(r=>setTimeout(r,9000))])
 // p: the place, 0 to 5, and between them the way; t: seconds since the page began; point: where the light signs the sentence;
 // foot: where the links under it begin; dark: how far the picture has gone into the dark on a leap to the place `leap`; tired: the page has waited long enough on this stretch;
 // still: nothing moves, one picture stands for a place. record: what is being read there, where its mark is, where the words are, and where the print hangs on a phone.
 // Says whether the way may go on (its picture is here) and whether the picture is whole.
 function paint({p,t,mouse=[0,0],point=[0,0],foot=9,hover=0,record=null,dark=0,leap=-1,tired=false,still=false}){
   const W=canvas.clientWidth,H=canvas.clientHeight,scale=Math.min(Math.max(1.15,devicePixelRatio),2300/Math.max(W,H))*detail
   const w=Math.round(W*scale),h=Math.round(H*scale)
   if(!levels.length||canvas.width!==w||canvas.height!==h)resize(w,h)
   const m=Math.min(w,h),X=w/m,Y=h/m,portrait=X<Y,slim=W<850
   // Where we are: the stretch of the way, its clip, the moment in it, and what it says about eye, light and things.
   const shape=portrait?'phone':'desktop',get=n=>reel(shape,n),resting=Number.isInteger(p)&&(p>0||t>=spans[0]||still)
   let n=Math.ceil(p),clip=get(n)
   if(p<=0){if(resting&&get(1)?.ready(0))clip=get(n=1)}
   else if(resting&&n<5&&(!clip||last.n===n+1)&&get(n+1))clip=get(++n)
   const T=spans[n],moment=n?clamp(p-n+1)*T:Math.min(t,T)
   // A stretch whose pictures will not come in time is flown without them, from beginning to end: the same way, through the stars alone.
   if(resting||last.plain?.n!==n)last.plain=null
   if(!resting&&!last.plain&&(tired||last.rest&&clip&&!clip.flows(moment)))last.plain={n,blind:!clip}
   if(last.plain?.blind)clip=undefined
   const seen=last.plain&&clip?{row:clip.row(moment),short:false}:clip?.at(moment),row=seen?.row??blind(portrait,p)
   if(seen?.now)last.seen=seen
   // what lies ahead is fetched when this one is here, and made ready when this one has only a few pictures left; so is the way back
   if(leap>=0)get(leap)
   if(clip||resting){
     if(n?resting||moment>1.2:t>1.2)get(n+1)
     if(moment>T-.2)get(n+1)?.warm(0)
     if(n>1&&moment<.2)get(n-1)?.warm(spans[n-1])
   }
   const dt=clamp(t-(last.t??t)),pace=last.clip!==clip?0:dt>0?(moment-last.moment)/dt:last.pace??0
   const was=clip&&Math.abs(pace)>.001?clip.row(moment-pace*.085):row
   // dust that comes late comes in slowly
   const veil=ease(0,1,last.air=still?+!!seen?.now:clamp((last.air??(seen?.now?1:0))+(seen?.now?dt/1.2:-dt/1.)))
   last={...last,n,clip,moment,t,pace,rest:resting}
   const shown=seen?.now?seen:last.seen
   const shot=clip?.plate??last.plate??[X,Y],zoom=Math.max(1,X/shot[0],Y/shot[1]),plate=shot.map(v=>v*zoom)
   if(clip)last.plate=clip.plate
   const raised=clip?lifted(X,Y,plate,zoom,foot,n,moment,T):0
   const wide=portrait?1:Math.min(X,1.98)/1.6,high=portrait?Y/2.164:1
   // The last journey is in the hands of the light from the dark on. Without its pictures there is only the print.
   const beat=n===5&&moment>=dawn?Math.max(.01,moment):!clip&&p>4?(p-4)*spans[5]:0,disc=beat?plane(row,X,Y):null
   const finish=beat?ease(10.7,12.9,beat):0
   // The print hangs in the space. As the eye passes, it grows, turns and is left behind.
   const lift=Math.sin(t*.17)*.024,by=Math.max(.2,row[25]),unit=beat?15:p<1?portrait?8.5:13:9
   const hung=portrait?[-.018,.159*Y]:[.227*Math.min(1.9,X),0],seat=portrait?[-.018,.344*high]:[.285,-.01]
   const hangs=(r,by)=>[[r[23]+(hung[0]-seat[0])/by,r[24]+(hung[1]-seat[1])/by,(portrait?.537:.485)/by,.29+lift+.5*(1-by)],[-.27,.3+lift*3-.35*(1-by),.46,.42]]
   let [pose,lens]=hangs(row,by)
   // before all that dust the print shines a little stronger than on black
   const glow=portrait?1.9:1.5
   let light=p<1&&row[25]>.2?glow*row[33]*ease(2.7,6.3,t):0,stand=by
   if(beat){
     // It keeps its place in the space: as the eye draws back it grows small between the cliffs.
     const [x,y,z]=disc.mid
     pose=[x/z,y/z,disc.rho/z,.04+.05*Math.sin(t*.24)]
     lens=[-.092,.1+lift,.52,.22]
     light=beat>strike?1.39+ease(.3,1.,z)*(portrait?1.74:2.47):0;stand=z
   }
   // When the record opens, the mark that signed the sentence goes over into its margin, and back when it closes.
   const leaf=last.leaf=record??last.leaf
   last.turned=still||dark===1||last.turned===undefined?+!!record:clamp(last.turned+(record?dt:-dt)/1.4)
   const over=ease(0,1,last.turned),towards=(from,to)=>over?from.map((v,i)=>mix(v,to[i],over)):from
   if(over){
     const edge=Math.min(W,H)
     pose=towards(pose,slim?[.345*X,leaf.print[0]-17/edge,Math.min(.285*X,132/edge),-.38+lift*2]:[-.275*X,.222,Math.min(.2*X,.285),-.38+lift*2])
     lens=towards(lens,[-.32,.49+lift*2,.59,.43])
     light=mix(light,slim?2.94*leaf.print[1]:2.45,over);stand=mix(stand,1,over)
   }
   // Where the light is sent: round the thing we look at, along the way of the clip, or through the last scene, whose sentence it signs.
   const eyeOf=r=>({right:r.slice(0,3),up:r.slice(3,6),ahead:r.slice(6,9),trip:r.slice(9,12),reach:r[12]}),eye=eyeOf(row)
   const place=record?6:resting?Math.round(p):-1,onward=p===last.p?last.onward??1:p<last.p?-1:1,turn=k=>6.2832/(lap[k]??16)
   if(place>=0){
     // whoever comes back finds it going round the other way, as it came
     const back=last.p>place&&last.p<5
     if(stay.n!==place||still)stay={n:place,way:back?-1:1,a:still?1.3:back?leave[place]:0,since:still?t-9:t}
     else stay.a+=stay.way*dt*turn(place)
   }else stay={}
   if(record)stay.s=stay.s&&!still?chase(stay.s,record.at,dt):[...record.at,0,0]
   const near_=(k,a,s=0,[o,l]=[pose,lens])=>k===6?beside(a,stay.s,record.down,slim):k===0?glide(a,o,l,t-s,unit):k===5?[...point,15]:round(k,a,X,Y)
   const flown=m=>{const r=clip.row(m);return {at:[r[13]*wide,r[14]*high,r[22]],eye:eyeOf(r)}}
   const aim=place>=0?s=>({at:near_(place,stay.a-stay.way*s*turn(place),s)}):s=>{
     const m=moment-s*onward
     if(!clip){
       // no pictures: from one thing to the next through the stars
       const f=clamp(p-s*onward/T-Math.floor(p)),i=Math.floor(p),a=near_(i,leave[i]),b=i<4?near_(i+1,0):[...point,15],k=ease(.2,.95,f),u=Math.sin(Math.PI*f)
       return {at:[mix(a[0],b[0],k)+.16*u*(i%2?1:-1),mix(a[1],b[1],k)-.10*Math.sin(6.2832*f),mix(a[2],b[2],k)+26*u*u]}
     }
     if(beat&&m>=dawn){
       const h=Math.min(m,T),r=clip.row(h),[x,y,z]=put(plane(r,X,Y),wander(h)),k=ease(11.1,12.5,h)
       return {at:[mix(x/z,point[0],k),mix(y/z,point[1],k),mix(z*15,15,k)],eye:eyeOf(r)}
     }
     // before the first picture of its way and after the last one it goes round what hangs there
     if(m<0&&n)return {at:near_(n-1,leave[n-1]+m*turn(n-1),s,hangs(clip.row(0),1)),eye:eyeOf(clip.row(0))}
     if(m>T&&n<5)return {at:near_(n,(m-T)*turn(n),s,hangs(clip.row(T),1)),eye:eyeOf(clip.row(T))}
     return flown(clamp(m/T)*T)
   }
   const fresh=still||leap>=0&&dark===1||last.home!==!!beat||last.p!==undefined&&Math.abs(p-last.p)>.4
   const path=fly({t,eye,was:eyeOf(was),name:place>=0?'at'+place:(clip?beat?'home':'way':'plain')+n+onward,aim,along:place>=0?t:moment*onward,rate:place>=0?1:Math.abs(p-last.p)*T/dt,frame:[X,Y],fresh,
     life:record?Math.min(4.5,.2+t-stay.since):place===0?6:place===4?6.4:place===5?1.2:place>0?8.4:n===0?3.2:beat?Math.min(beat<7?2.2:beat<strike?1.5:1.9,.15+beat-dawn):2.7})
   const {head,far}=path
   last.p=p;last.home=!!beat;last.onward=onward
   const figures=beat?clip?ring(disc,X,Y,beat):[]:clip?follow(X,Y,p,row,moment,n||1,T):plain(X,Y,p)
   // Behind words the dust and the stars keep back.
   const near=Math.round(p),words=towards(near===5?portrait?[0,.285,.62,.24]:[0,.083,.52,.14]:portrait?[0,.178*Y,.64,.42]:[(near%2?-.258:.245)*X,0,.27*X,.31],leaf?.words)
   const calmed=over*.88+(1-over)*(near<1?0:(portrait?[0,.5,.55,.35,.45,.30]:[0,.5,.35,.25,.55,.30])[near]*ease(near-(near===5?.12:.24),near-(near===5?.02:.04),p)*(1-ease(near+.02,near+.2,p)))
   const there=!clip?1:beat?ease(dawn,dawn+.7,beat):row[21],basis=mix(n>1||!clip?9:portrait?8.5:13,n===5?15:9,clip?ease(0,T,moment):1)
   const lead=mix(there*Math.min(1.7,Math.max(.40,(basis/far)**.55)),slim?.52:.46,over)
   // What it goes round keeps its shadow, its glow and the grains that sank towards it until the flight has taken them over.
   const about=last.about=place>0&&place<5?place:beat||record||place===0?0:last.about,hub=figures.find(f=>f.kind===about),[hx,hy,hz]=hub?.origin??[0,0,1]
   const calm=(key,to,time)=>last[key]=fresh||last[key]===undefined?to:mix(last[key],to,1-Math.exp(-dt/time))
   const across=hub?Math.hypot(head[0]-hx/hz,head[1]-hy/hz)*hz/sizeOf(about,X,Y):9,flare=beat>strike-.12?ease(strike-.12,strike,beat)*Math.exp(-Math.max(0,beat-strike)*2.4):0
   const o={t,p,mouse,frame:[X,Y],pixel:m/880,hover,dark,finish,beat,head,far,wake:path.wake,before:path.before,flow:path.flow,depth:row[22],
     lamp:[head[0]*far/unit,head[1]*far/unit,far/unit,1.5*ease(26,10,far)],stance:1,fx:[1,0,0],fy:[0,1,0],fz:[0,0,1],stand,
     star:beat?ease(strike,strike+.9,beat)*(1+.17*Math.sin(t*1.3)+.07*Math.sin(t*3.1)):0,flare,behind:.7*ease(1.02,1.14,far/9/hz)*Math.exp(-(across**4)),
     core:[hx*9,hy*9,hz*9,calm('sunk',hub&&place>0?ease(.5,4,t-stay.since):0,.45)],ember:calm('ember',3*(place>=0&&place<5?ease(0,1.6,t-stay.since):0),.4),
     ...disc??{mid:[0,0,1],rho:1,ex:[1,0,0],ey:[0,1,0],ez:[0,0,1]},
     now:shown?.now??blank,next:shown?.next??blank,between:shown?.between??0,veil,plate,lift:raised,inside:clip&&!beat?1:0,lead,whole:0,
     right:row.slice(0,3),up:row.slice(3,6),ahead:row.slice(6,9),reach:row[12],dawn:row[35],shade:words,shaded:calmed,firm:over,
     sway:[5.8*mouse[0]+.05*Math.sin(t*.11),5.8*mouse[1]+.035*Math.cos(t*.09)],
     sun:[row[29]*zoom,row[30]*zoom-raised,row[31]>0&&clip?row[32]*veil*(1-.6*over):0]}
   bind(levels[0])
   gl.clear(gl.COLOR_BUFFER_BIT)
   gl.enable(gl.BLEND)
   const density=Math.min(1,(m/960)**1.8)
   function show(fig,layer){
     const n=beat?212000:540000
     const power=fig.energy*density*1.6*(540000/n)**.57
     const eclipse=!beat&&p>=1?.065*(1-ease(.25,1.,fig.origin[2])):0
     if(eclipse>0)gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)
     art({...layer,...fig,segments:count,destinations,eclipse,energy:power},n,gl.POINTS)
     if(eclipse>0)gl.blendFunc(gl.ONE,gl.ONE)
   }
   const relief={...o,pose,lens,light}
   if(over){
     // The light is with the words. The print keeps the glow of the one that went over it.
     const [x,y,z]=glide(t*.39,pose,lens,t,1)
     relief.head=towards(head,[x,y]);relief.lamp=towards(o.lamp,[x*z,y*z,z,1])
   }
   if(light>0){
     gl.bindVertexArray(cut)
     ridge(relief,6,gl.TRIANGLES,segments.byteLength/16)
     spark({...relief,light:relief.light*density},11,gl.POINTS,segments.byteLength/16)
     gl.bindVertexArray(null)
   }
   // Stars keep back behind the thing that hangs there, and so do the shining pillars behind the book.
   const main=light>0?[pose[0],pose[1],pose[2]*.68,pose[2]*.92,.66*Math.min(1,light/glow),0]:figures.reduce((a,f)=>{const d=f.origin[2],k=.66*Math.min(1,f.energy);return !beat&&d>.3&&k>a[4]?[f.origin[0]/d,f.origin[1]/d,f.aperture*1.25/d,f.aperture*1.5/d,k,f.kind===3?ease(.35,.85,d):0]:a},[0,0,1,1,0,0])
   o.calm=main.slice(0,4)
   o.hush=main[4]*main[5]*(portrait?.95:.5)
   stars({...o,still:main[4]},44000,gl.POINTS)
   const trip=row.slice(9,12),tripWas=was.slice(9,12),fast=Math.hypot(...trip.map((v,i)=>v-tripWas[i]))
   dust({...o,trip,tripWas,rightWas:was.slice(0,3),upWas:was.slice(3,6),aheadWas:was.slice(6,9),rush:o.dawn*(.30+1.5*Math.min(1,fast/2.))},6,gl.TRIANGLES,15000)
   for(const fig of figures)show(fig,relief)
   if(finish<1||over)stream({...o,amount:.64*(p<=0?ease(.6,2.2,t):1)*mix(there*(1-finish)**3,.8,over)*Math.sqrt(density)*(beat>strike?.6:1)},40000,gl.POINTS)
   for(let i=1;i<levels.length;i++){
     gl.disable(gl.BLEND)
     bind(levels[i])
     const a=levels[i-1]
     blur({src:a.tex,stepSize:[.89/a.w,.89/a.h]})
   }
   gl.enable(gl.BLEND)
   for(let i=levels.length-2;i>0;i--){
     bind(levels[i])
     const a=levels[i+1]
     blur({src:a.tex,stepSize:[.9/a.w,.9/a.h]})
   }
   gl.disable(gl.BLEND)
   bind({f:null,w,h})
   grade({...o,src:levels[0].tex,air:levels[1].tex,finish:finish*(1-over),star:o.star*(1-over)})
   return {ready:clip?!seen.short:clip===null||!!last.plain||resting&&p>0,whole:clip===null||!!clip&&!seen.short&&(veil===1||!!seen.none)}
 }
 // Every kind of place is drawn once before the light sets off, so that nothing is left to prepare on the way. The heaviest of
 // them shows how large a picture this machine can carry.
 const one=new Uint8Array(4),drawn=p=>{
   const from=performance.now()
   paint({p,t:8})
   gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,one)
   return performance.now()-from
 }
 trying=true
 for(const p of [.5,3.4,4.6,1.42])if(drawn(p)>600&&drawn(p)>200)throw Error('Too slow to fly')
 const took=Math.min(drawn(1.42),drawn(1.42),drawn(1.42))
 if(took>12)detail=Math.max(.5,Math.sqrt(12/took))
 trying=false
 last={}
 gl.clear(gl.COLOR_BUFFER_BIT)
 await near
 // The size of the picture follows the pace of the page: a little smaller when it falls behind, back up when it has long been easy.
 // If that does not help, the pace is not ours to set. Says when even the smallest picture comes far too late.
 const paces=[]
 let tried=null,settled=false,free=0,enough=6,weary=0
 paint.pace=ms=>{
   weary=ms>90&&(settled||detail<=.5||ms>240)?weary+1:0
   if(weary>30)return true
   if(settled||ms<=0||ms>240||paces.push(ms)<48)return
   paces.sort((a,b)=>a-b)
   const mid=paces[24],slow=paces[40]
   paces.length=0
   if(tried&&mid>tried.mid*.92&&slow>tried.slow*.92){detail=tried.detail;settled=true;return}
   tried=null
   const behind=mid>20||slow>29
   free=behind?0:free+1
   if(behind&&detail>.5){tried={mid,slow,detail};detail=Math.max(.5,detail*.82)}
   else if(detail<1&&free>=enough){free=0;enough*=3;detail=Math.min(1,detail/.82)}
 }
 return paint
}
