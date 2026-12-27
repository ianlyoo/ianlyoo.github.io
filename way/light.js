import {film} from './heavens.js'
import {seatOf,sizeOf} from './score.js'
// The light is a body in the same space as everything else. While we stay it goes round the thing it looks at, on the way it flies
// ahead of us, and wherever it is sent it swings over without a step. Its grains stay where it shed them: that is its tail.
const {sin,cos,min,max,abs,exp}=Math
const spin=(a,x,y)=>[x*cos(a)-y*sin(a),x*sin(a)+y*cos(a)]
// Seconds for one round at every place; and where in its round the light leaves it.
export const lap=[12,10.8,11.6,10.8,6.6,13,4.6],leave=[2.6,2.5,2.4,2.8,.9,0]
// How wide the ring round a work is (in sizes of the work), how far it is tipped towards us, how it leans, how far it climbs and sinks.
const rings=[0,[1.34,.66,-.24,.06],[1.10,-.80,.16,.03],[1.40,.70,-.40,.05]]
// a: how far round since it came. Gives x and y as on the screen and how far away it is; the work itself hangs 9 away.
export function round(n,a,X,Y){
  const [cx,cy]=seatOf(n,X,Y),size=sizeOf(n,X,Y)
  let x,y,z
  if(n===4){
    // It threads the ring of the council: out over its rim, back through its middle, every time a little farther along.
    const along=a*.47-1.9,r=size*(.78+.42*cos(a));
    [x,y]=[r*cos(along),r*sin(along)];z=-size*.48*sin(a);
    [x,z]=spin(.38,x,z);[y,z]=spin(-.28,y,z);[x,y]=spin(.34,x,y)
  }else{
    const [wide,tip,lean,climb]=rings[n],f=a-.26*(cos(a)-1),i=tip+.17*sin(a*.31),u=wide*size*cos(f),v=wide*size*sin(f);
    [x,y]=spin(lean+.24*sin(a*.23),u,v*sin(i));y+=climb*sin(a*.37);z=-v*cos(i)
  }
  const d=1+.85*z
  return [(cx+x)/d,(cy+y)/d,9*d]
}
// Over the print it follows the ridges themselves, now nearer to the heart of the whorl, now nearer to its rim. (weaving.js: etch)
export function glide(a,pose,lens,t,far){
  const wide=.60+.27*sin(a*.382-.5),u=wide*cos(a),v=wide*sin(a),phase=u*7+v*2+t*.18
  let x=(u+.035)*.92,y=v+.045,z=-(.22+.45*cos(v*3-u*2-t*.14)+.11*sin(phase)+.055*cos(phase*.4))*lens[3]-.09;
  [x,y]=spin(lens[0],x,y);[y,z]=spin(pose[3],y,z);[x,z]=spin(lens[1],x,z);[x,y]=spin(.032*sin(t*.2),x,y)
  const d=1+z*lens[2]
  return [x*pose[2]/d+pose[0],y*pose[2]/d+pose[1],d*far]
}
// In the record it hovers at the mark of what is being read, and drawn to the next one it leans out on the way: s is where it is and how fast.
export function beside(a,s,down,slim){
  const r=slim?.019:.0115,[x,y]=spin(-.5+.3*sin(a*.31),1.7*r*cos(a),.7*r*sin(a))
  return [s[0]+x-min(.07,abs(s[3])*.055),s[1]-down+y,9*(1-.05*sin(a))]
}
export function chase(s,to,dt,w=4.6){
  const fall=exp(-w*dt)
  for(const i of [0,1]){const d=s[i]-to[i],c=(s[i+2]+w*d)*dt;s[i]=to[i]+(d+c)*fall;s[i+2]=(s[i+2]-w*c)*fall}
  return s
}
const KNOTS=40,BEND=1.5,MEMORY=11
export const tail=film+`
uniform vec4 wake[${KNOTS}], before[${KNOTS}], core;
uniform vec4 shade;
uniform float amount, inside, flow, depth, shaded;
out vec3 flux;
flat out vec3 drawn;
vec3 at(vec4 k[${KNOTS}],int i,float f){
 vec3 p=k[i].xyz,q=k[i+1].xyz,o=i>0?k[i-1].xyz:2.*p-q,r=i<${KNOTS-2}?k[i+2].xyz:2.*q-p;
 return p+.5*f*(q-o+f*(2.*o-5.*p+4.*q-r+f*(3.*(p-q)+r-o)));
}
void main(){
 uint id=uint(gl_VertexID);
 vec4 h=hash(id+9000u), g=hash(id+555500u);
 // every grain has its own span and stays where it was shed
 float span=max(.03,h.y), u=fract(h.x+flow/span)*span;
 float s=pow(u,${(1/BEND).toFixed(5)})*${KNOTS-1}., e=min(s+.35,${KNOTS-1}.);
 int i=min(int(s),${KNOTS-2}), j=min(int(e),${KNOTS-2});
 vec3 P=at(wake,i,s-float(i)), Q=at(wake,j,e-float(j)), W=at(before,i,s-float(i));
 gl_Position=vec4(2.,2.,0.,1.);gl_PointSize=1.;flux=vec3(0.);drawn=vec3(1.,0.,1.);
 // some of them sink towards the thing the light goes round
 float sunk=core.w*step(.55,g.w)*smoothstep(.04,1.,u)*(.35+.6*h.w);
 P=mix(P,core.xyz,sunk);W=mix(W,core.xyz,sunk);Q=mix(Q,core.xyz,sunk);
 if(P.z<1.2)return;
 vec2 pos=P.xy/P.z, was=W.xy/max(W.z,.6);
 vec2 a=normalize(pos-Q.xy/max(Q.z,.6)+vec2(.00001)), b=vec2(-a.y,a.x);
 float near=9./P.z, q=TAU*g.y;
 float width=(.0012+.095*pow(u,1.27))*(.055+pow(h.z,4.)*2.)*min(near,2.2);
 float swirl=sin(u*12.+q-t*.24)+.55*cos(24.*u+12.*g.w-t*.41);
 pos+=b*width*(swirl+2.*h.w-1.);
 float size=max(1.7,pixel*(1.+2.5*pow(g.x,5.))*(1.+u*.4)*.79*clamp(sqrt(near),.72,1.7));
 // what passes us draws a line
 vec2 past_=(pos-was)*.22*880.*pixel;
 float line=min(1.+length(past_)/size,18.);
 float light=(.05+2.*pow(g.x,16.))*(1.-smoothstep(.1,1.,u))*smoothstep(1.2,3.6,P.z);
 // behind words it fades
 vec2 words=(pos-shade.xy)/shade.zw;
 light*=1.-min(.9,1.8*shaded)*exp(-sq(dot(words,words)));
 light*=mix(1.,.10+.90*past(pos,LIGHT),inside*sq(min(1.,P.z/depth)));
 flux=mix(silver,mix(ice,gold,g.z*g.z),sat(u*5.))*light*amount/sqrt(line);
 drawn=vec3(line>1.02?normalize(past_):vec2(1.,0.),line);
 gl_PointSize=size*line;
 gl_Position=project(pos,1.);
}`
export const grain=`
in vec3 flux;
flat in vec3 drawn;
out vec4 color;
void main(){
 vec2 p=gl_PointCoord*2.-1.;
 p=vec2(dot(p,drawn.xy),dot(p,vec2(-drawn.y,drawn.x))*drawn.z);
 color=vec4(flux*max(0.,exp(-dot(p,p)*4.5)-.011),1.);
}`
// Asked with every picture. eye: how the picture is seen (right, up, ahead, trip, reach); was: how it was seen a moment ago; name: what the light
// is sent after; aim(s): where that was s seconds ago, as [x, y, distance], and the eye of that moment; life: how many seconds its tail lasts.
export function lantern(){
  const wake=new Float32Array(KNOTS*4),before=new Float32Array(KNOTS*4)
  let log=[],here,speed,off,slip,sent,clock=0,flow=0,span=0
  const flat=([x,y,z])=>[x*z,y*z,z]
  const lay=(e,[x,y,z])=>e.trip.map((o,i)=>o+(e.right[i]*x-e.up[i]*y)*e.reach+e.ahead[i]*z)
  const see=(e,w)=>{const d=w.map((v,i)=>v-e.trip[i]),on=a=>a[0]*d[0]+a[1]*d[1]+a[2]*d[2];return [on(e.right)/e.reach,-on(e.up)/e.reach,on(e.ahead)]}
  return ({t,eye,was=eye,name,aim,life,fresh=false})=>{
    const step=t-clock,dt=max(0,min(.1,step)),now=flat(aim(0).at)
    if(!here||fresh||step<-.01||step>1.5){
      log=[]
      for(let s=MEMORY;s>0;s-=1/30){const g=aim(s);log.push([t-s,lay(g.eye??eye,flat(g.at))])}
      here=now;speed=[0,0,0];off=[0,0,0];slip=[0,0,0];span=life;sent=name
    }else if(dt>0){
      const k=1/dt
      if(name!==sent){
        // it was on its way somewhere: from there and at that speed it swings over
        const then=flat(aim(dt).at)
        off=here.map((v,i)=>v+speed[i]*dt-now[i])
        slip=speed.map((v,i)=>v-(now[i]-then[i])*k)
      }else{
        const w=2.7,fall=exp(-w*dt)
        off=off.map((v,i)=>{const a=slip[i]+w*v;slip[i]=(slip[i]-w*a*dt)*fall;return (v+a*dt)*fall})
      }
      const next=now.map((v,i)=>v+off[i])
      next[2]=max(1.5,next[2])
      speed=next.map((v,i)=>(v-here[i])*k)
      here=next
      span+=(life-span)*(1-exp(-dt/.6))
      flow+=dt/span
      sent=name
    }
    clock=t
    if(dt>0||!log.length)log.push([t,lay(eye,here)])
    while(log.length>2&&t-log[1][0]>MEMORY)log.shift()
    let k=log.length-1
    for(let j=0;j<KNOTS;j++){
      const then=t-span*(j/(KNOTS-1))**BEND
      while(k>0&&log[k-1][0]>then)k--
      const a=log[max(0,k-1)],b=log[k],f=b[0]>a[0]?max(0,min(1,(then-a[0])/(b[0]-a[0]))):1
      const w=j?a[1].map((v,i)=>v+(b[1][i]-v)*f):log.at(-1)[1]
      wake.set(see(eye,w),j*4);before.set(see(was,w),j*4)
    }
    return {head:[here[0]/here[2],here[1]/here[2]],far:here[2],wake,before,flow}
  }
}
