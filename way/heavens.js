// What a live drawing needs to know of the clip behind it.
export const film=`
uniform sampler2D now, next;
uniform float between, veil, lift;
uniform vec2 plate;
vec2 spot(vec2 xy){return clamp((xy+vec2(0.,lift))/plate+.5,.002,.998);}
float cell(vec2 uv,vec2 c){
 vec2 q=(uv+c)*vec2(.5,.25)+vec2(0.,.5);
 return mix(textureLod(now,q,0.).g,textureLod(next,q,0.).g,between);
}
// what the dust leaves of something behind it: a star, the work, the light
float past(vec2 xy,vec2 c){return mix(1.,smoothstep(.02,.98,cell(spot(xy),c)),veil);}
#define STAR vec2(0.,0.)
#define WORK vec2(1.,0.)
#define LIGHT vec2(0.,1.)
#define NEAR vec2(1.,1.)
`
const compass=film+`
uniform vec3 right, up, ahead;
uniform float reach, dawn, still, shaded;
uniform vec4 calm, shade;
`
// One sky for every place. It turns with the eye and never comes nearer.
export const sky=compass+`
out vec3 flux;
void main(){
 uint i=uint(gl_VertexID);
 vec4 h=hash(i+71u),g=hash(i+310007u);
 float z=h.x*2.-1.;
 // a little under half of them crowd towards one great circle
 if(g.w<.46)z=(h.x-.5)*.62*(.3+abs(h.x-.5)*1.4);
 float a=h.y*TAU,s=sqrt(max(0.,1.-z*z));
 vec3 d=vec3(s*cos(a),z,s*sin(a));
 d.xy=rot(-.62)*d.xy;
 vec3 v=vec3(dot(d,right),dot(d,up),dot(d,ahead));
 gl_Position=vec4(2.,2.,0.,1.);gl_PointSize=1.;flux=vec3(0.);
 if(v.z<.08)return;
 vec2 at=vec2(v.x,-v.y)/(v.z*reach);
 if(any(greaterThan(abs(at),frame*.52)))return;
 float m=min(3.2,.074*pow(h.z+.0012,-.62));
 float beat=1.+.20*sin(t*(.6+g.x*1.9)+g.y*TAU)*step(.12,m);
 vec3 c=g.z<.55?mix(ice,silver,g.x):g.z<.86?vec3(1.,.96,.90):mix(gold,vec3(1.,.86,.70),g.x);
 // they keep back behind the thing that hangs there and behind the words
 vec2 q=(at-calm.xy)/calm.zw,w=(at-shade.xy)/shade.zw;
 m*=(1.-still*exp(-sq(dot(q,q))))*(1.-1.7*shaded*exp(-sq(dot(w,w))));
 flux=c*m*beat*dawn*past(at,STAR);
 gl_Position=project(at,1.);
 gl_PointSize=max(3.,pixel*(2.9+2.3*sqrt(m)));
}`
// Grains that drift close by. On the way they draw out into lines, along the way itself.
export const motes=compass+`
uniform vec3 rightWas, upWas, aheadWas, trip, tripWas;
uniform float rush;
out vec3 flux;
out vec2 q;
out float span;
void main(){
 vec4 h=hash(uint(gl_InstanceID)+5501u),g=hash(uint(gl_InstanceID)+88001u);
 const float B=64.;
 vec3 p=h.xyz*B+vec3(sin(t*.07+g.x*TAU),cos(t*.06+g.y*TAU),sin(t*.05+g.z*TAU))*.5;
 vec3 r=mod(p-trip+B*.5,B)-B*.5,w=r+trip-tripWas;
 vec3 a=vec3(dot(r,right),dot(r,up),dot(r,ahead)),b=vec3(dot(w,rightWas),dot(w,upWas),dot(w,aheadWas));
 gl_Position=vec4(2.,2.,0.,1.);flux=vec3(0.);q=vec2(0.);span=0.;
 if(a.z<1.2||b.z<1.2)return;
 vec2 A=vec2(a.x,-a.y)/(a.z*reach),C=vec2(b.x,-b.y)/(b.z*reach),along=A-C;
 // half a width of about one pixel; a few are larger
 float len=length(along),thick=max(1.1,pixel*(.8+1.5*pow(g.w,12.)))/(pixel*880.);
 thick=max(thick,.007*pow(g.w,9.)/a.z);
 vec2 n=len>1e-5?along/len:vec2(1.,0.),m=vec2(-n.y,n.x);
 vec2 corner=vec2(float(gl_VertexID==1||gl_VertexID==2||gl_VertexID==4),float(gl_VertexID==2||gl_VertexID>=4))*2.-1.;
 vec2 at=mix(C,A,corner.x*.5+.5)+n*thick*corner.x+m*thick*corner.y;
 span=len/thick;q=vec2(corner.x*(1.+span*.5),corner.y);
 float shown=smoothstep(1.2,4.,a.z)*(1.-smoothstep(B*.30,B*.5,length(r)));
 float b0=.05+2.4*pow(g.z,9.);
 float hid=mix(1.,past(A,STAR),smoothstep(6.,24.,a.z));
 flux=mix(mix(ice,silver,g.x),gold,step(.80,g.y)*.8)*b0*shown*hid*rush/(1.+span*.10);
 gl_Position=project(at,1.);
}`
export const mote=`
in vec3 flux;
in vec2 q;
in float span;
out vec4 color;
void main(){
 // a line that comes out of nothing and is brightest where the grain is now
 float x=q.x/(1.+span*.5),drawn=smoothstep(3.,14.,span);
 vec2 d=vec2(max(abs(q.x)-span*.5,0.),q.y);
 float body=mix(1.,smoothstep(-1.,.35,x)*(1.-smoothstep(.55,1.,x)),drawn);
 color=vec4(flux*body*max(0.,exp(-dot(d,d)*4.5)-.011),1.);
}`
