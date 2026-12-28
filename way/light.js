import {film} from './heavens.js'
import {seatOf,sizeOf} from './score.js'
// The light is a body in the same space as everything else. While we stay it goes round the thing it looks at, on the way it flies
// ahead of us, and wherever it is sent it sets off in the direction it is flying. Its grains stay where it shed them: that is its tail.
const {sin,cos,min,max,abs,exp,log,hypot,atan2}=Math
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
// Sent somewhere else, it sets off from where it is, in the direction it flies, on a way that meets its new one a moment later. Two things are seen of
// a way: where the light goes on the screen, and its tail, which hangs in the space and is seen from wherever the eye has come to by then. What is a wide
// turn in space may be a hairpin in either. So of all ways between here and there it takes the one that is the least bent in both.
// now, speed: x, y, log of the distance; ahead(s): the same of its new way in s seconds, how fast, and the eye of that moment; shed: its last grains.
const BEAT=1/12,AHEAD=34,TRAIL=22
const curve=(p,k,f)=>{const u=1-f;return u*u*u*(u*u*p[k]+5*u*f*p[k+3]+10*f*f*p[k+6])+f*f*f*(10*u*u*p[k+9]+5*u*f*p[k+12]+f*f*p[k+15])}
const bent=(ax,ay,bx,by)=>{const a=hypot(ax,ay)+1e-6,b=hypot(bx,by)+1e-6,x=ax/a-bx/b,y=ay/a-by/b;return (x*x+y*y)/((a+b)/2+.012)}
export function route(now,speed,ahead,shed,[X,Y]){
  const n=shed.length,W=new Float64Array((n+AHEAD)*3),drawn=new Float64Array(AHEAD*3),E=new Float64Array(AHEAD*13),G=new Float64Array(AHEAD*6),P=new Float64Array(18),Q=new Float64Array(AHEAD*2)
  const hang=(to,o,i,x,y,l)=>{const z=exp(l),e=i*13,r=E[e+12]*z;for(let c=0;c<3;c++)to[o+c]=E[e+9+c]+(E[e+c]*x-E[e+3+c]*y)*r+E[e+6+c]*z}
  shed.forEach((w,i)=>W.set(w,i*3))
  for(let i=0;i<AHEAD;i++){
    const {at,by,eye}=ahead(i*BEAT)
    G.set(at,i*6);G.set(by,i*6+3);E.set([...eye.right,...eye.up,...eye.ahead,...eye.trip,eye.reach],i*13)
    hang(drawn,i*3,i,...at)
  }
  // The two points in the middle of the way are free (a: how far they lie from the plainest way); the others follow from where it comes from and where it goes.
  const lay=(J,a)=>{
    const D=J*BEAT,g=J*6
    for(let c=0;c<3;c++){
      const from=now[c],to=G[g+c],q=from+speed[c]*D/3,r=to-G[g+3+c]*D/3
      P[c]=from;P[3+c]=from+speed[c]*D/5;P[6+c]=.1*from+.6*q+.3*r+a[c];P[9+c]=.3*q+.6*r+.1*to+a[3+c];P[12+c]=to-G[g+3+c]*D/5;P[15+c]=to
    }
  }
  // How much it is bent when it meets the new way after J beats. What is already worse than `enough` need not be known exactly.
  const cost=(J,a,enough=1e9)=>{
    lay(J,a)
    let sum=0,dx=speed[0]*BEAT,dy=speed[1]*BEAT
    for(const v of a)sum+=v*v*2
    Q[0]=now[0];Q[1]=now[1]
    for(let i=1;i<J+4;i++){
      const x=Q[i*2]=i<J?curve(P,0,i/J):G[i*6],y=Q[i*2+1]=i<J?curve(P,1,i/J):G[i*6+1],ex=x-Q[i*2-2],ey=y-Q[i*2-1],l=hypot(ex,ey)
      sum+=bent(dx,dy,ex,ey)+60*max(0,.02-l)+900*max(0,l-.1)**2+30*((ex-dx)**2+(ey-dy)**2)
      if(i<J)sum+=400*max(0,abs(x)-X/2+.03,abs(y)-Y/2+.03)
      dx=ex;dy=ey
    }
    if(sum>enough)return sum
    // its tail, in the eyes of the moments to come
    for(let i=0;i<J;i++)hang(W,(n+i)*3,i,Q[i*2],Q[i*2+1],curve(P,2,i/J))
    for(let i=J*3;i<(J+9)*3;i++)W[n*3+i]=drawn[i]
    for(let k=J+8;k>4&&sum<=enough;k-=3){
      const e=k*13,r=E[e+12]
      let px,py,qx,qy
      for(let j=0;j<TRAIL&&n+k>=j;j++){
        const o=(n+k-j)*3,u=W[o]-E[e+9],v=W[o+1]-E[e+10],w=W[o+2]-E[e+11],z=u*E[e+6]+v*E[e+7]+w*E[e+8]
        if(z<1.5)break
        const x=(u*E[e]+v*E[e+1]+w*E[e+2])/r/z,y=-(u*E[e+3]+v*E[e+4]+w*E[e+5])/r/z
        if(j>1&&abs(qx)<X/2&&abs(qy)<Y/2)sum+=.4*(1-j/TRAIL)*bent(qx-px,qy-py,x-qx,y-qy)
        px=qx;py=qy;qx=x;qy=y
      }
    }
    return sum
  }
  const better=(w,rounds)=>{
    const test=(J,a)=>{const c=cost(J,a,w.c);return c<w.c&&Object.assign(w,{J,a,c})}
    for(;rounds>0&&w.step>.008;rounds--){
      const {a,c}=w
      for(let i=0;i<12;i++){const b=[...w.a];b[i>>1]+=(i&1?-1:1)*(i%6>3?2:1)*w.step;if(test(w.J,b))i|=1}
      for(const J of [w.J-1,w.J+1])if(J>10&&J<26)test(J,w.a)
      // what helped may help once more
      for(let go=1;w.a!==a&&go<5&&test(w.J,w.a.map((v,i)=>v+go*(v-a[i])));go*=2);
      if(c-w.c<.06*w.c)w.step/=2
    }
  }
  // It may go straight there or swing out to any side, at first and later. The most promising ways are followed up.
  const best=(ways,k)=>ways.sort((a,b)=>a.c-b.c).slice(0,k)
  let ways=[]
  for(const J of [12,16,20,24])for(let i=-1;i<24;i++){
    const f=i*.7854,g=f+((i>>3)-1)*1.5708,a=i<0?[0,0,0,0,0,0]:[.5*cos(f),.5*sin(f),0,.5*cos(g),.5*sin(g),0]
    ways.push({J,a,c:cost(J,a),step:.12})
  }
  for(const [k,rounds] of [[12,3],[3,16]]){ways=best(ways,k);ways.forEach(w=>better(w,rounds))}
  const [{J,a}]=best(ways,1)
  lay(J,a)
  return {time:J*BEAT,at:s=>[0,1,2].map(c=>curve(P,c,s/(J*BEAT)))}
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
// is sent after; aim(s): where that was s seconds ago, or will be, as [x, y, distance], and the eye of that moment; along: how far it has come on its
// way, in seconds; life: how many seconds its tail lasts; frame: the size of the picture.
export function lantern(){
  const wake=new Float32Array(KNOTS*4),before=new Float32Array(KNOTS*4)
  let path=[],here,speed=[0,0,0],course,sent,clock=0,flow=0,span=0
  const flat=([x,y,z])=>[x*z,y*z,z]
  const lay=(e,[x,y,z])=>e.trip.map((o,i)=>o+(e.right[i]*x-e.up[i]*y)*e.reach+e.ahead[i]*z)
  const see=(e,w)=>{const d=w.map((v,i)=>v-e.trip[i]),on=a=>a[0]*d[0]+a[1]*d[1]+a[2]*d[2];return [on(e.right)/e.reach,-on(e.up)/e.reach,on(e.ahead)]}
  // place on the screen and distance; the distance is counted in steps of the same look, twice as far after twice as near
  const state=({at:[x,y,z]})=>[x,y,log(z)],pace=(f,s)=>{const a=state(f(s+.02)),b=state(f(s-.02));return b.map((v,i)=>(v-a[i])/.04)}
  return ({t,eye,was=eye,name,aim,along=t,rate=1,life,frame:[X,Y],fresh=false})=>{
    const step=t-clock,dt=max(0,min(.1,step))
    if(!here||fresh||step<-.01||step>1.5){
      path=[]
      for(let s=MEMORY;s>0;s-=1/30){const g=aim(s);path.push([t-s,lay(g.eye??eye,flat(g.at))])}
      here=state(aim(0));speed=pace(aim,0);course=null;span=life;sent=name
    }else if(dt>0){
      if(name!==sent){
        const to=state(aim(0)),v=pace(aim,0),next=here.map((o,i)=>o+speed[i]*dt)
        // whoever is already on the new way just goes on
        if(hypot(next[0]-to[0],next[1]-to[1],.3*(next[2]-to[2]))<.004&&hypot(speed[0]-v[0],speed[1]-v[1])<.06)course=null
        else{
          // its new way sets off slowly (flight.js): after s seconds it has come so far
          const lag=.24*(1-min(1,rate)),far=s=>s-lag*(1-exp(-s/.24)),shed=[]
          for(let s=6;s>0;s--){const q=path.filter(q=>q[0]<=t-dt-s*BEAT+.004).at(-1);if(q)shed.push(q[1])}
          course={...route(here,speed,s=>{const m=far(s),g=aim(-m);return {at:state(g),by:pace(aim,-m),eye:g.eye??eye}},shed,[X,Y]),t:t-dt,along,lag}
        }
        sent=name
      }
      let next
      if(course){
        // it leaves by the clock and arrives with its way
        const {time,lag}=course,past=t-course.t,k=min(1,past/time),f=k*k*(3-2*k),s=past*(1-f)+(along-course.along+lag)*f
        if(s>=time)course=null
        else next=course.at(s)
      }
      next??=state(aim(0))
      speed=next.map((v,i)=>(v-here[i])/dt)
      here=next
      span+=(life-span)*(1-exp(-dt/.6))
      flow+=dt/span
    }
    clock=t
    const far=exp(here[2])
    if(dt>0||!path.length)path.push([t,lay(eye,flat([here[0],here[1],far]))])
    while(path.length>2&&t-path[1][0]>MEMORY)path.shift()
    let k=path.length-1
    for(let j=0;j<KNOTS;j++){
      const then=t-span*(j/(KNOTS-1))**BEND
      while(k>0&&path[k-1][0]>then)k--
      const a=path[max(0,k-1)],b=path[k],f=b[0]>a[0]?max(0,min(1,(then-a[0])/(b[0]-a[0]))):1
      const w=j?a[1].map((v,i)=>v+(b[1][i]-v)*f):path.at(-1)[1]
      wake.set(see(eye,w),j*4);before.set(see(was,w),j*4)
    }
    return {head:[here[0],here[1]],far,wake,before,flow}
  }
}
