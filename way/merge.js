import {clamp,ease,sizeOf} from './score.js'
// The return. We have dived through the heart of the wheel, and out of the dark comes a wheel of his own: the four works stand in a wide ring,
// the light runs round it and wakes them one after the other. Then it draws them in: every work runs out in threads, the threads become the arms
// of one whirl round the light. At the strike the light catches fire in the middle; its wave runs outwards, and where it passes the whirl stands
// still: every thread lies on its ridge, and it is the print.
// All of it lies in the plane of the print, measured in sizes of the print: x to the right, y down, z away from us. s: seconds of the last journey.
export const dawn=3.65,strike=9.25
const {sin,cos,max,min,exp,log,atan2,hypot,PI}=Math
// It is one whirl from the first turn of the ring to the last ridge, faster in the middle than at the rim. A place r from the middle comes to rest
// when the wave gets there (still); x seconds before, it has yet to turn (left); by then the arms are wound up (wound).
const RIM=1.35,PITCH=2.9,FIRST=1.872,LANES=9
const still=r=>strike+.50*r,left=(x,r)=>{x=max(0,x);return x/(x+.10)*(4.5/(.42+r)*(1-exp(-x/1.5))+.10*x)}
const wound=r=>PITCH*log((RIM+.06)/(r+.06)),arm=(r,s)=>wound(r)-left(still(r)-s,r)
const wakes=k=>4.45+.46*(k-1),wide=s=>1.5-.42*ease(5.9,8.4,s)          // when the light passes each work; how wide the ring is
// after the strike it winds out of the middle again, over the ridges it has lit, and comes down to sign the sentence
const keys=[[9.25,0,0,-.02],[9.55,-.02,.08,-.10],[9.85,-.17,-.02,-.20],[10.2,-.02,-.38,-.34],[10.6,.62,-.48,-.46],[11.05,1.06,.24,-.46],[11.6,.66,1.20,-.3],[12.3,.32,1.75,-.2],[13,.2,1.9,-.2]]
function run(s){
  let i=0
  while(i<keys.length-2&&s>keys[i+1][0])i++
  const [a,b]=[keys[i],keys[i+1]],[o,q]=[keys[max(0,i-1)],keys[min(keys.length-1,i+2)]],h=b[0]-a[0],f=clamp((s-a[0])/h)
  return [1,2,3].map(j=>{
    const u=i?(b[j]-o[j])/(b[0]-o[0])*h:0,v=(q[j]-a[j])/(q[0]-a[0])*h,g=f*f,k=g*f
    return (2*k-3*g+1)*a[j]+(k-2*g+f)*u+(3*g-2*k)*b[j]+(k-g)*v
  })
}
// Out of the middle, round the ring, and back into the middle on a narrowing spiral.
export function wander(s){
  if(s>=strike)return run(s)
  const last=wakes(4),x=max(0,s-last),far=1.84*ease(dawn-.1,4.8,s)**.8*(1-ease(last,strike-.05,s)**.85)
  const a=FIRST+arm(wide(s),s)+(s-wakes(1))*PI/2/.46+.62*x*x
  return [far*cos(a),far*sin(a),-.30*far*cos(a+.6)]
}
// How the plane of the print is seen: its middle, its three directions, and how large it is. From the row of the clip.
export function plane(row,X,Y){
  const tall=X<Y,K=row[12],d=max(.02,row[28]),[a,b,c,e,f,g]=row.slice(15,21)
  return {mid:[row[26]*d,row[27]*(tall?Y/2.164:1)*d,d],rho:tall?.266*min(1,Y/1.75):.181,
    ex:[a,-b,K*c],ey:[-e,f,-K*g],ez:[b*g-c*f,-(c*e-a*g),K*(a*f-b*e)]}
}
export const put=({mid,rho,ex,ey,ez},[x,y,z])=>mid.map((m,i)=>m+rho*(ex[i]*x+ey[i]*y+ez[i]*z))
export function ring(at,X,Y,s){
  const figures=[],big=(X<Y?[0,.35,.38,.38,.35]:[0,.38,.45,.46,.39])
  // half way between standing in the ring and looking at us, so that everyone is known at once
  const face=[[1,0,0],[0,1,0],[0,0,1]].map((o,i)=>{const e=at[['ex','ey','ez'][i]],v=o.map((c,j)=>c*.62+e[j]*.38),l=hypot(...v);return v.map(c=>c/l)})
  for(let i=1;i<=4;i++){
    const level=ease(wakes(i)-.22,wakes(i)+.75,s)
    if(!level||s>strike+2.4)continue
    const r=wide(s),a=FIRST+PI/2*(i-1)+arm(r,s),origin=put(at,[r*cos(a),r*sin(a),.12*sin(a*2)])
    figures.push({kind:i,side:i%2?1:-1,aperture:at.rho*big[i]*sizeOf(i,1.6,1)/sizeOf(1,1.6,1),origin,energy:[0,.95,1.05,1.3,1.1][i]*level,turn:.42*(1-level)+.10*(s-wakes(i)),whole:1,fx:face[0],fy:face[1],fz:face[2],stance:.56})
  }
  return figures
}
// Every work gives the ridges that lie on its own arm. The ridges in that order, a quarter of them for each.
export function shares(segments){
  const n=segments.length/8,half=h=>{const e=h>>10&31,m=h&1023;return (h&32768?-1:1)*(e?2**(e-15)*(1+m/1024):m*2**-24)},out=new Uint16Array(segments.length)
  const place=Float64Array.from({length:n},(_,i)=>{
    const u=(half(segments[i*8])+.035)*.92,v=half(segments[i*8+1])+.045,x=u*cos(-.092)-v*sin(-.092),y=u*sin(-.092)+v*cos(-.092)
    const a=(atan2(y,x)-wound(hypot(x,y))-FIRST+PI/4)/(2*PI)
    return a-Math.floor(a)
  })
  Array.from(place.keys()).sort((a,b)=>place[a]-place[b]).forEach((from,to)=>out.set(segments.subarray(from*8,from*8+8),to*8))
  return out
}
// The way of a grain from its work into the print.
export const swirl=`
uniform sampler2D destinations;
uniform float segments, beat, rho, reach;
uniform vec3 mid, ex, ey, ez;
vec4 findEnd(uint id,vec4 h){
 uint n=uint(segments),j=uint(kind)-1u,a=j*n/4u,b=(j+1u)*n/4u;
 int k=int(a+id%(b-a))*2;
 ivec2 address=ivec2(k&255,k>>8);
 return mix(texelFetch(destinations,address,0),texelFetch(destinations,address+ivec2(1,0),0),h.x);
}
vec3 silk(float lane){
 vec4 ink=hash(uint(lane+kind*43.));
 if(kind==1.)return mix(mix(ice,silver,ink.y),vec3(1.,.50,.20),step(.74,ink.x));
 if(kind==2.)return mix(vec3(1.,.84,.62),mix(silver,gold,ink.y),.6);
 if(kind==3.)return mix(ice,silver,.15+.5*ink.y);
 return mix(gold,vec3(1.,.80,.52),ink.y);
}
float still(float r){return ${strike}+.50*r;}
float left(float x,float r){x=max(0.,x);return x/(x+.10)*(4.5/(.42+r)*(1.-exp(-x/1.5))+.10*x);}
float wound(float r){return ${PITCH}*log(${RIM+.06}/(r+.06));}
float arm(float r,float s){return wound(r)-left(still(r)-s,r);}
void weave(inout vec2 position,inout float depth,inout vec3 energy,inout float diameter,uint id,vec4 h,vec4 g,vec3 q,float along){
 if(beat<=0.)return;
 float s=beat;
 vec4 r=hash(id+601391u);
 vec4 mark=findEnd(id,r);
 vec3 e=etch(mark,0.);
 // its place on the print, and on which of the threads of its arm that lies
 vec3 D=vec3((e.xy-pose.xy*e.z-mouse*(e.z-.55))/pose.z,(e.z-1.)*mid.z/(rho*reach));
 float quarter=${FIRST}+1.5707963*(kind-1.);
 float rd=length(D.xy)+1e-4,own=atan(D.y,D.x)-quarter-wound(rd);own-=TAU*floor(own/TAU+.5);
 float lane=clamp(floor((own/1.5707963+.5)*${LANES}.),0.,${LANES-1}.),thread=((lane+.5)/${LANES}.-.5)*1.5707963;
 float from=6.25+.10*(kind-1.)+1.15*pow(along,.85)+.12*(h.z-.5)+.06*sin(lane*2.4);
 float v=sat((s-from)/1.7);
 if(v<=0.)return;
 float freeze=still(rd),x=max(0.,freeze-s),wide=1.5-.42*smoothstep(5.9,8.4,s);
 // where it is on its work: seen from the middle of the ring
 vec3 rel=(vec3(position,depth)-mid)*vec3(1.,1.,1./(reach*reach));
 vec3 B=vec3(dot(rel,ex),dot(rel,ey),dot(rel,ez))/rho;
 float base=quarter+arm(wide,s);
 vec2 eb=vec2(cos(base),sin(base));
 float rb=max(.05,length(B.xy)),db=atan(eb.x*B.y-eb.y*B.x,dot(eb,B.xy));
 // it gathers into its thread, runs inwards along the arm, and stays behind where its ridge will be
 float gather=smoothstep(0.,.36,v),swell=1.+.10*(1.-smoothstep(8.2,9.15,s))-.05*bell((s-${strike}+.10)/.13);
 float Rs=rd*swell,Rl=wide*exp(-4.2*v*v*(1.7-.7*v)),alone=max(1.-smoothstep(.40,1.15,Rl/Rs),smoothstep(.9,1.,v));
 float R=.5*(Rl+Rs+sqrt(sq(Rl-Rs)+.0016*Rs*Rs))*pow(rb/wide,1.-gather);
 float a=quarter+arm(mix(wide,R,gather),s)+mix(thread*.5,own,alone)*gather+db*(1.-gather);
 float loose=1.-exp(-x*2.2);
 vec3 at=vec3(R*cos(a),R*sin(a),mix(mix(B.z,.17*R*sin(lane*1.9+kind*2.1),gather),D.z,alone));
 at+=(r.yzw-.5)*(.010+.10*pow(g.w,8.))*(.3+R)*gather*(1.-alone)+(g.zxw-.5)*(.012+.05*pow(h.w,8.))*loose*alone;
 float past_=s-freeze,spark=step(.975,r.y);
 if(past_>0.&&spark>0.){float fly=(1.-exp(-past_*1.1))*(.25+1.5*h.w);at.xy*=1.+fly/rd*.55;at.z-=fly*(.2+.9*g.z);}
 vec3 P=mid+rho*(ex*at.x+ey*at.y+ez*at.z);
 position=P.xy;depth=P.z;
 float density=min(1.,pow(pixel*.93,1.8));
 float oval=1.-smoothstep(.68,1.045,length((mark.xy+vec2(.035,.045))*vec2(1.18,1.)));
 // the whirl ends in wisps, is brightest along the middle of its arms and towards the light
 float arms=(1.-smoothstep(.60,1.0,rd+.10*sin(lane*2.7+kind)+.05*(h.z-.5)))*(.16+1.05*exp(-sq(own/.42)))*(.62+.5/(.32+rd));
 float beads=.35+.65*sq(.5+.5*sin(9.*log(R)+s*5.+lane*1.7+kind));
 vec3 dye=silk(lane);
 vec3 drawn_=dye*beads*(.050+pow(h.z,13.)*.8)*density;
 vec3 landed=mix(dye,mix(silver,gold,mark.w*.78),smoothstep(8.4,${strike},s))*(.024+pow(h.w,11.)*.2)*density*mix(arms,oval,smoothstep(8.3,9.2,s));
 energy=mix(energy,mix(drawn_,landed*1.7,alone),smoothstep(0.,.16,v));
 energy*=1.+2.5*lamp.w/(1.+sq(length((P-lamp.xyz)*vec3(1.,1.,1.18))/.045));
 energy*=1.+5.*bell(past_/.11);
 if(past_>0.)energy*=spark>0.?exp(-past_*1.7)*5.:1.-smoothstep(.05,.42,past_);
 diameter=mix(diameter,max(1.4,(1.+1.33*h.w)*pixel*clamp(.42/depth,.7,1.7)),smoothstep(0.,.2,v));
}
`
