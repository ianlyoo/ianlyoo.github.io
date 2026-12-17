// The opening and the return share a physical surface. A grain leaves its own
// moving sculpture, follows a bent strand, then comes to rest on one of these
// exact line segments. The ridge takes the light only when the grain arrives.
export const engraving=`
uniform vec4 pose,lens;
vec3 etch(vec4 st,float h){
 vec2 uv=st.xy;
 float phase=uv.x*7.+uv.y*2.+t*.18;
 float grain=sin(st.z*17.+t*.18)+cos(13.*uv.y+uv.x*7.+t*.26);
 float body=.22+.45*cos(uv.y*3.-uv.x*2.-t*.14)+.11*sin(phase);
 float crest=.07*grain+.25*st.w+.22*cos(phase*.4+st.w);
 vec3 q=vec3((uv.x+.035)*.92,uv.y+.045,-(body+crest*.25)*lens.w);
 q.z+=h*(.092+.14*st.w+.08*sin(phase));
 q.xy=rot(lens.x)*q.xy;
 q.yz=rot(pose.w)*q.yz;
 q.xz=rot(lens.y)*q.xz;
 q.xy=rot(.032*sin(t*.2))*q.xy;
 float d=1.+q.z*lens.z;
 return vec3(q.xy*pose.z+pose.xy*d+mouse*(d-.55),d);
}
// Departure follows the spiral. A wider sweep of ridges lands together,
// giving the centre a legible silhouette while the outside is in flight.
float departureAt(vec4 s){
 vec2 v=s.xy+vec2(.035,.045);
 float radius=length(v*vec2(1.16,1.));
 float turn=cos(3.*atan(v.y,v.x)+4.*radius-.99);
 return .273+.224*min(1.05,radius)+.018*turn+.03*s.w;
}
float arrivalAt(vec4 s){
 vec2 v=s.xy+vec2(.035,.045);
 float radius=length(v*vec2(1.31,.95));
 return .457+.165*min(1.13,radius)+.005*cos(3.*atan(v.y,v.x)+3.*radius)+.016*s.w;
}
`
const spool=`
uniform sampler2D destinations;
uniform float segments;
vec4 findEnd(uint id,vec4 h){
 uint n=uint(segments);
 uint j=uint(kind)-1u;
 uint a=j*n/4u;
 uint b=(j+1u)*n/4u;
 int k=int(a+id%(b-a))*2;
 ivec2 address=ivec2(k&255,k>>8);
 vec4 start=texelFetch(destinations,address,0);
 vec4 stop=texelFetch(destinations,address+ivec2(1,0),0);
 return mix(start,stop,h.x);
}
// Nineteen courses of silk lead from the mass of each work. Their first
// bends share a tangent. At the far end they comb out into the ridges.
vec2 route(vec2 centre,float x,vec4 ink,float track){
 float fan=track/18.-.5;
 float theta=(.91+.197*fan)*x+.267*sin(PI*x)+.048*fan;
 float w=sin(x*PI);
 float b=.028*sin(14.*x+fan*3.+kind*2.+.34*t);
 float caustic=(.52*sin(7.*x+.13*t+kind)+.54*fan);
 float r=mix(length(centre)*.89,.062+.02*ink.z,x);
 r+=w*(.023*fan+b+.021*sin(7.*x+kind+ink.y));
 vec2 n=normalize(centre);
 vec2 point=rot(theta)*n*r;
 point+=rot(theta+PI*.5)*n*fan*(.046+w*.122*caustic);
 point+=n*(1.-x)*.029*cos(x*8.+track*.37-.23*t);
 return point;
}
vec4 shadeInk(float lane){
 return hash(uint(lane+kind*43.));
}
vec3 pigment(float lane){
 vec3 silk=mix(ice,gold,.115+.79*shadeInk(lane).y);
 if(kind==4.)silk=mix(silk,gold,.64);
 if(kind==3.)silk=mix(silk,silver,.43);
 return silk;
}
`
export const loom=spool+`
void weave(inout vec2 position,inout float depth,inout vec3 energy,inout float diameter,
           uint id,vec4 h,vec4 g,vec3 q){
 float progress=p-4.;
 if(progress<.176)return;
 vec4 mark=findEnd(id,hash(id+601391u));
 float stop=arrivalAt(mark);
 float lane=floor(g.y*19.);
 vec4 ink=shadeInk(lane);
 float delayed=.026*(h.z-.5)+.027*dot(q.xy,normalize(origin.xy));
 float start=min(stop-.078,departureAt(mark)+delayed+.025*(ink.z-.5));
 if(progress<start)return;
 float flight=sat((progress-start)/(stop-start));
 float f=flight*flight*(3.-2.*flight);
 vec3 dest=etch(mark,0.);
 vec2 centre=origin.xy/origin.z;
 vec2 aim=dest.xy/dest.z;
 float wave=sin(f*PI);
 vec2 strand=route(centre,f,ink,lane);
 vec2 flow=mix(position/depth,strand,smoothstep(.0,.275,flight));
 vec2 turn=mix(strand,rot(-.23)*aim,smoothstep(.46,.965,f));
 flow=mix(flow,turn,smoothstep(.42,.6,f));
 flow=mix(flow,aim,smoothstep(.735,1.,f));
 float dust=pow(g.w,11.)+.023;
 flow+=wave*dust*(h.zw-.5)*(.056+.053*ink.w);
 depth=mix(depth,dest.z,f)-.114*wave;
 position=flow*depth;
 float weight=1.-smoothstep(.68,1.045,length((mark.xy+vec2(.035,.045))*vec2(1.18,1.)));
 vec3 thread=pigment(lane);
 float spark=.046+pow(h.z,13.)*.7;
 float phase=.42+.58*sq(cos(f*7.-ink.w*10.));
 float density=min(1.,pow(pixel*.93,1.8));
 vec3 grain=thread*(.13+.43*phase)*spark*density;
 grain*=1.-.79*smoothstep(.54,.81,flight);
 vec3 landed=mix(silver,gold,mark.w*.78)*(.019+pow(h.w,11.)*.178)*weight*density;
 energy=mix(energy,grain,smoothstep(.025,.335,flight));
 energy=mix(energy,landed,smoothstep(.66,.98,flight));
 energy*=mix(1.,weight,smoothstep(.58,.835,flight));
 energy*=1.-smoothstep(stop-.008,stop+.027,progress);
 diameter=mix(diameter,max(1.45,(1.+1.33*h.w)*pixel),wave);
}
`
// A hairline and its drifting satellites. Draw each filament as a strip
// with continuous width even as the camera approaches along its axis.
export const filaments=`
uniform vec3 origin;
uniform float kind;
`+spool+`
out vec3 glint;
out float across;
void main(){
 float lane=float(gl_InstanceID);
 vec4 ink=shadeInk(lane);
 float q=p-4.;
 float phase=kind*.37+ink.z*.44;
 float first=.193+.013*kind+.042*ink.x;
 float tip=smoothstep(first,first+.214,q);
 float back=smoothstep(.398+.061*ink.x,.567+.042*ink.z,q);
 float f=float(gl_VertexID/2)/160.;
 float a=mix(back,tip,f);
 vec2 centre=origin.xy/origin.z;
 vec2 here=route(centre,a,ink,lane);
 vec2 along=route(centre,a+.001,ink,lane)-here;
 vec2 normal=normalize(vec2(-along.y,along.x));
 float w=float(gl_VertexID%2)*2.-1.;
 float beam=pow(.5+.5*cos(a*8.+phase*7.-q*36.),5.);
 float shine=pow(.5+.5*cos(a*16.+phase*17.+t*.37),7.);
 float wire=1.04+ink.x*.77+beam*.37;
 vec2 xy=here+normal*w*wire/max(pixel*880.,480.);
 float cut=smoothstep(0.,.18,f)*(1.-smoothstep(.74,1.,f));
 float power=(.024+.041*ink.w+.067*beam+.097*shine)*cut;
 glint=pigment(lane)*power*smoothstep(.01,.39,tip-back);
 across=w;
 gl_Position=project(xy,1.);
}`
export const fibre=`
in vec3 glint;
in float across;
out vec4 color;
void main(){
 color=vec4(glint*bell(2.48*across),1.);
}`
