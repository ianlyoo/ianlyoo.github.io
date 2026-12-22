import {passage,enamel,courses,bands,spans} from './passage.js'
import {drift,shutter} from './drift.js'
import {filaments,fibre} from './weaving.js'
import {strata,nacre,facets,strips} from './cut.js'
import {ground,velvet,groundGrid} from './tide.js'
import {foil,fleck,edgeFragment} from './relief.js'
import {score,ease} from './score.js'
import {figure,sprout} from './figures.js'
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
const mote=`
out vec3 flux;
uniform float distanceFlown;
void main(){
 uint i=uint(gl_VertexID);
 vec4 h=hash(i),g=hash(i+200000u);
 float z=fract(h.z-distanceFlown*.13)*4.;
 vec2 r=(h.xy-.5)*vec2(5.,4.)+.018*vec2(cos(t*.08+g.x*TAU),sin(t*.1+g.y*TAU));
 float road=smoothstep(.025,.98,p)*(1.-smoothstep(3.74,4.,p));
 r+=mouse*.8+head*road*z;
 r*=1.-road*.21;

 vec2 pos=r/max(z,.05);
 float focus=length(pos-head);
 float s=.9+pow(g.w,18.)*2.+max(0.,1.-z)*4.5;
 float b=.006+.35*pow(g.z,10.);
 b*=smoothstep(0.,.35,z)*(1.-smoothstep(3.,4.,z))*(.48+3.*exp(-focus*4.)+sq(sin(p*PI))*(1.73+3.6*road));
 gl_Position=project(r,z);
 gl_PointSize=max(1.6,pixel*s);
 flux=mix(ice,gold,g.x*g.x)*b*(.45+.35*sin(t*g.x*1.75+g.y*12.));
}`
const path=`
uniform vec2 bend, tangent, fork;
vec2 curve(float u) {
 float x=1.-u;
 return head*x*x*x+3.*tangent*u*x*x+3.*bend*u*u*x+fork*u*u*u;
}`
const tail=path+`
out vec3 flux;
uniform float amount;
void main(){
 uint id=uint(gl_VertexID);
 vec4 h=hash(id+9000u), g=hash(id+555500u);
 float w=fract(h.x+t*(.08+.12*h.y));
 float u=w*w;
 vec2 pos=curve(u);
 vec2 a=normalize(curve(u+.001)-pos+vec2(.00001));
 vec2 b=vec2(-a.y,a.x);
 float q=TAU*g.y;
 float width=(.0012+.095*pow(u,1.27))*(.055+pow(h.z,4.)*2.);
 float swirl=sin(u*12.+q-t*.24)+.55*cos(24.*u+12.*g.w-t*.41);
 float offset=width*(swirl+2.*h.w-1.);
 pos+=b*offset;
 float s=(1.+2.5*pow(g.x,5.))*(1.+u*.4);
 gl_PointSize=max(1.7,pixel*s*.79);
 gl_Position=project(pos,1.);
 float light=(.05+2.*pow(g.x,16.))*(1.-smoothstep(.1,1.,u));
 float captions=smoothstep(.65,.82,p)*(1.-smoothstep(3.87,4.01,p));
 if(frame.y>frame.x){
   float stop=1.-smoothstep(.005,.14,sq(sin(PI*p)));
   float veil=smoothstep(-.103,.005,pos.y/frame.y);
   light*=1.-captions*stop*veil;
 }
 flux=mix(silver,mix(ice,gold,g.z*g.z),sat(u*5.))*light*amount;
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
const finishPass=`
in vec2 uv;
out vec4 color;
uniform sampler2D src, air;
uniform float entrance;
float noise(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
void main(){
 vec2 xy=(uv-.5)*frame*vec2(1.,-1.);
 vec2 h=xy-head;
 float l=length(h);
 float grain=noise(gl_FragCoord.xy+fract(t)*129.);
 vec3 c=texture(src,uv).rgb+.26*texture(air,uv).rgb;
 vec3 glow=mix(ice,silver,.54);
 float pupil=1.-finish*.61-entrance*.45;
 float r=l/pupil;
 c+=glow*(.0014/(.00002+r*r*60.)+.021*exp(-r*8.));
 c+=vec3(5.)*bell(r/.0058);
 if(p>4.03){
   float seal=smoothstep(4.03,4.44,p);
   c+=glow*.18*bell(h.y/.00065)*exp(-abs(h.x)*10.)*pupil*seal;
   c+=glow*.12*bell(h.x/.00052)*exp(-abs(h.y)*33.)*pupil*seal;
   c+=glow*.065*bell((h.y-h.x*.39)/.0009)*exp(-abs(h.x)*22.)*pupil*seal;
 }
 float flight=pupil*(1.-smoothstep(4.03,4.44,p));
 c+=glow*.096*bell(r/.018)*flight;
 c+=glow*.11*bell(h.x/.00078)*exp(-abs(h.y)*59.)*flight;
 c+=glow*.087*bell((h.y-h.x*.39)/.001)*exp(-abs(h.x)*49.)*flight;
 c*=1.-smoothstep(.23,.87,length(uv-.5))*.88;
 c=1.-exp(-c*1.36);
 c=pow(max(vec3(0.),c),vec3(.63));
 c+=(grain-.5)*(.014+.035*smoothstep(0.,.5,c.b));
 color=vec4(c,1.);
}`
export async function renderer(canvas){
 const gl=canvas.getContext('webgl2',{antialias:false,depth:false,alpha:false,powerPreference:'high-performance'})
 if(!gl)throw Error('WebGL unavailable')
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
     uniforms.push([name,gl.getUniformLocation(id,name),type])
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
       else gl['uniform'+arg.length+'fv'](loc,arg)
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
 const coords=fetch(new URL('imprint.bin',import.meta.url)).then(r=>r.arrayBuffer())
 const ridge=program(foil,edgeFragment),spark=program(fleck,particles.replaceAll('flux','radiance'))
 const walls=program(strata,nacre), leaves=program(passage,enamel)
 const shorelines=groundGrid(gl), horizon=program(ground,velvet)
 const threads=program(filaments,fibre)
 const skin=`
 uniform float eclipse;
 in vec3 flux;
 out vec4 color;
 void main(){
   vec2 q=gl_PointCoord*2.-1.;
   float w=max(0.,exp(-dot(q,q)*4.5)-.011);
   color=vec4(flux*w,eclipse*w);
 }`
 const art=program(figure,skin), stem=program(sprout,particles)
 const shutterDust=program(drift,shutter)
 const stars=program(mote,particles),stream=program(tail,particles)
 const blur=program(quad,filter),grade=program(quad,finishPass)

 const segments=await coords
 const count=segments.byteLength/16
 const destinations=gl.createTexture()
 gl.bindTexture(gl.TEXTURE_2D,destinations)
 const rows=Math.ceil(count/128)
 const atlas=new Uint16Array(rows*256*4)
 atlas.set(new Uint16Array(segments))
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

 let levels=[]
 function resize(w,h){
   for(const {tex,f} of levels){gl.deleteTexture(tex);gl.deleteFramebuffer(f)}
   levels=Array.from({length:7},(_,i)=>target(Math.max(1,w>>i),Math.max(1,h>>i)))
   canvas.width=w
   canvas.height=h
 }
 gl.blendFunc(gl.ONE,gl.ONE)
 return function paint(p,t,mouse=[0,0],point=[0,0],arrival=0,hover=0,awards=false){
   const W=canvas.clientWidth,H=canvas.clientHeight,scale=Math.min(Math.max(1.15,devicePixelRatio),2300/Math.max(W,H))
   const w=Math.round(W*scale),h=Math.round(H*scale)
   if(!levels.length||canvas.width!==w||canvas.height!==h)resize(w,h)
   const m=Math.min(w,h),X=w/m,Y=h/m,portrait=X<Y
   const sheet=score(X,Y,p,t,point,arrival)
   // The mark that signed the sentence turns in the margin of the record.
   // Keep the light on the moving ridge, outside the reading column.
   const slim=W<850
   const sealAt=slim?[.34*X,(149-H*.5)/Math.min(W,H)]:[-.27*X,.106]
   const extent=slim?Math.min(.33*X,154/Math.min(W,H)):Math.min(.223*X,.39)
   if(awards)sheet.head=[sealAt[0]+extent*.53*Math.sin(t*.17),sealAt[1]-extent*.52*Math.cos(t*.17)]
   const {figures,finish,recall,gather}=sheet
   const o={...sheet,t,p,mouse,frame:[X,Y],pixel:m/880,hover}
   bind(levels[0])
   gl.clear(gl.COLOR_BUFFER_BIT)
   const opening=(1-ease(.48,4.83,t))*(1-ease(0,.48,p))
   const entrance=(portrait?0:1)*(1-ease(1.02,3.57,t))*(1-ease(.025,.35,p))
   const track=ease(.015,.26,p)*(1-ease(3.82,4,p))
   const speed=sheet.speed*track
   const tide=((portrait?.096:.172)+(.061+.222*ease(2.,2.4,p)*(1-ease(2.62,3.,p)))*Math.sin(Math.PI*p)**2+.56*opening)*(1.-.66*entrance)*(1-ease(4.05,4.44,p))
   const pass=ease(.92,1.98,p)+ease(1.98,3.,p)+ease(3.,4.02,p)
   const advance=.026*t+2.7*p+.98*(1-opening)+2.41*pass
   const shore=portrait?(.155+.007*opening-.18*ease(.18,.98,p))*Y:.184-.064*opening+.025*Math.sin(p*3.5)
   if(tide>0){
     gl.disable(gl.BLEND)
     gl.bindVertexArray(shorelines.mesh)
     horizon({...o,tide,advance,shore,opening},shorelines)
     gl.bindVertexArray(null)
   }
   gl.enable(gl.BLEND)
   const density=Math.min(1,(m/960)**1.8)
   function show(fig,layer){
     const n=Math.round(540000-328000*ease(4.105,4.292,p))
     const power=fig.energy*density*1.6*(540000/n)**.57
     const eclipse=p>=1&&p<4?.065*(1-ease(.25,1.,fig.origin[2])):0
     if(eclipse>0)gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)
     art({...layer,...fig,segments:count,destinations,eclipse,energy:power},n,gl.POINTS)
     if(eclipse>0)gl.blendFunc(gl.ONE,gl.ONE)
   }
   // Opaque foreground sweeps occlude the far sculpture as the layers pass.
   for(const fig of figures)if(fig.far)show(fig,{...o,pose:[0,0,1,0],lens:[0,0,1,0]})
   const leg=p-Math.floor(p)
   const flight=p>1&&p<4?ease(.183,.424,leg)*(1-ease(.602,.864,leg)):0
   const cover=entrance+track*.035+speed*(.92-.617*flight)
   if(cover>0){
     gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)
     const focus=[sheet.head[0]*.88,sheet.head[1]*.85]
     const distanceAlong=.085*t+4.28*ease(-.73,3.88,t)+6.57*p+2.48*pass
     walls({...o,distanceAlong,cover,focus,crossing:track},2*(facets+1),gl.TRIANGLE_STRIP,13*strips)
     if(flight>0){
       const travel=Math.floor(p)*31+10.8*ease(.06,.94,leg)
       leaves({...o,flight,travel},2*(spans+1),gl.TRIANGLE_STRIP,courses*2*bands)
     }
     gl.blendFunc(gl.ONE,gl.ONE)
   }
   const wide=Math.min(1.9,X)
   const first=ease(.96,.02,p)
   const macro=1-ease(.3,6.7,t)
   const amount=macro*Math.max(0,1-p)
   const approach=(1-ease(-.15,3.50,t))*first
   const size=portrait?.537:.485
   const altitude=portrait?.159*Y:0
   const delta=portrait?-.018:.227*wide
   const lift=Math.sin(t*.17)*.024
   let pose=[delta-amount*.19,altitude+amount*.01,size+1.56*amount+1.21*approach+p*p*2.46,.29+1.07*amount+p*1.44+lift]
   let lens=[-.27-.74*amount+.43*approach+.55*p,.3+amount*.05+lift*3+approach*.36,.46+.27*amount,.42+amount*.14+.46*approach]
   const returnToPrint=ease(4.381,4.66,p)
   const seal=ease(4.731,4.897,p)
   let light=first*(1.17-.58*amount-.47*approach)*ease(1.67,4.05,t)
   if(awards){
     pose=[...sealAt,extent,-.38+lift*2]
     lens=[-.32,.49+lift*2,.59,.43]
     light=slim?2.94:2.45
   }else if(p>4.15){
     const radius=(portrait?.442:.476)*(.68+.32*returnToPrint)
     const stamp=portrait?.266:.181
     pose=[0,seal*(portrait?-.232*Y:-.236),radius*(1-seal)+stamp*seal,-.98+1.02*returnToPrint+.05*Math.sin(t*.24)]
     lens=[-.59*(1-returnToPrint)-.092,.1+lift,.52,.22]
     light=1.39+seal*(portrait?1.74:2.47)
   }else if(p>.96&&p<=4.15){
     const a=1-ease(3.94,4.15,p)
     const k=Math.sin(Math.PI*p)
     const parity=Math.cos(Math.PI*p)
     const along=.82*parity
     pose=[along,.58*k,1.94+.25*k,1.32+parity*.12-.39*Math.sin(p*Math.PI*.5)]
     lens=[.26*k,1.17*parity+.46*Math.sin(p*Math.PI*.5),.65,.31]
     light=(.084+.061*k*k)*ease(.96,1.6,p)*a
   }
   const relief={...o,pose,lens,light}
   if(light>0&&(p<=4||p>=4.452)){
     gl.bindVertexArray(cut)
     ridge(relief,6,gl.TRIANGLES,segments.byteLength/16)
     spark({...relief,light:relief.light*density},11,gl.POINTS,segments.byteLength/16)
     gl.bindVertexArray(null)
   }
   const distanceFlown=.018*t+6.4*p+2/.13*ease(.04,3.99,p)+10.*pass
   stars({...o,distanceFlown},22000,gl.POINTS)
   if(speed>.001)shutterDust({...o,distanceFlown,speed},6,gl.TRIANGLES,4760)
   for(const fig of figures){
     if(p>4.19&&p<4.67)threads({...o,...fig},322,gl.TRIANGLE_STRIP,19)
     if(!fig.far)show(fig,relief)
     if(fig.branch>0&&recall<1&&(!recall||fig.kind===4)){
       const power=fig.branch*density*(1-recall)*(fig.kind===4?1:.06)
       stem({...o,...fig,energy:power},13000,gl.POINTS)
     }
   }
   if(finish<1)stream({...o,amount:.64*(1.-.98*approach)*(1.-.65*entrance)*(1-finish)**3*Math.sqrt(density)*(1-.37*recall+.35*gather)},40000,gl.POINTS)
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
   grade({...o,entrance,src:levels[0].tex,air:levels[1].tex})
 }
}
