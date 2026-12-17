// Move past the material of the next work, close enough to see the edge.
// The camera advances through stationary courses. A course has two unequal
// wings, each with a polished lip and a broad, shadowed outer face.
export const courses=19, bands=5, spans=384
export const passage=`
uniform float travel;
out vec4 matter;
out vec3 patina;
out vec2 sideLight;
vec3 cut(float a, float v, float id, float wing, vec4 h, vec4 g){
 float u=a*2.-1.;
 float angle=0.;
 float d=id*.69+wing*.7;
 float radius=.98+.35*h.x+.26*sin(d);
 float slide=.51*sin(.31*travel+.56*id)+.23*cos(.63*travel-.18*id);
 float tilt=sin(.41*id+wing);
 float z=.24*wing+.34*g.y;
 float r=radius+v*(.74+.51*h.z);
 vec2 xy;
 if(p<2.){
   // From a torn trace to the ascending rows of an auditorium.
   float y=u*6.3;
   float rise=y+.57*tilt;
   float arch=1.+.155*sin(y*1.1+d)+.177*cos(.86*y-.67*id)-.016*rise*rise;
   xy=vec2(wing*r*arch+slide,y);
   xy.x+=.32*sin(.93*y+.69*id);
   z+=.35*y*tilt+.68*cos(.78*y+d);
   angle=-.23+.27*sin(.32*id)+.139*u;
 }else if(p<3.){
   // Over the curved edges of unbound leaves.
   float x=u*6.;
   float fold=sqrt(sq(x*.83+.54*tilt)+.18);
   float slope=.47*tilt+.41*wing;
   float page=wing*(r+.066*fold-.065*x*x)+.21*sin(1.63*x+.74*id);
   xy=vec2(x,page+slope*x*.46+.74*slide);
   z+=.63*fold+.57*x*tilt-.22;
   angle=-.33+.44*sin(.42*id-.46);
 }else{
   // The open orbits of the council, seen from within.
   float arc=u*(1.23+.51*g.z)+1.18;
   float radius2=r+.3*u+.18*sin(arc*2.+d)+.2*cos(arc*1.73-.23*id);
   xy=rot(arc)*vec2(wing*radius2,0.)*vec2(1.13,1.27);
   xy+=vec2(.31*slide,.29*sin(.57*id));
   z+=1.31*u+.54*cos(arc+.22*id);
   angle=.54*id+.22*wing-.16*travel;
 }
 xy=rot(angle)*xy;
 z+=id-travel+.274*v+.084*sin(u*8.+id);
 return vec3(xy,z);
}
void main(){
 float id=floor(travel)-2.+float(${courses}-gl_InstanceID/(${bands}*2));
 float wing=gl_InstanceID/${bands}%2==0?1.:-1.;
 uint k=uint(id*2.+max(0.,wing));
 vec4 h=hash(k+471u), g=hash(k+3091u);
 float a=float(gl_VertexID/2)/${spans}.;
 float v=float(gl_InstanceID%${bands}+gl_VertexID%2)/${bands}.;
 vec3 at=cut(a,v,id,wing,h,g);
 float z=at.z;
 vec2 aim=head*.78+mouse*.5;
 vec2 shift=aim*max(0.,z-.83);
 gl_Position=project(at.xy+shift,max(.031,z));
 float r=length(at.xy);
 float front=smoothstep(.36,1.56,z);
 float rear=1.-smoothstep(9.,15.6,z);
 float fall=front*rear*smoothstep(.5,1.16,r);
 // Course boundaries are beyond both sides of the visible frustum.
 fall*=smoothstep(-2.,-.42,id-travel)*(1.-smoothstep(14.3,17.,id-travel));
 float lip=smoothstep(0.,.13,a)*(1.-smoothstep(.82,1.,a));
 float weight=smoothstep(.035,.164,length((at.xy+shift)/max(.04,z)-head));
 matter=vec4(a,v,z,fall*lip*weight);
 float bronze=p<2.?.15+.52*h.w:p<3.?.076+.95*pow(h.w,3.):.42+.55*g.x;
 patina=mix(vec3(.38,.60,.92),vec3(1.,.52,.194),bronze);
 sideLight=vec2(h.z*TAU,g.z*TAU);
}`
export const enamel=`
uniform float flight;
in vec4 matter;
in vec3 patina;
in vec2 sideLight;
out vec4 color;
float fleck(vec2 q){
 vec3 w=fract(q.xyx*vec3(.109,.113,.093));
 w+=dot(w,w.yzx+37.05);
 return fract((w.x+w.y)*w.z);
}
void main(){
 float a=matter.x, v=matter.y, z=matter.z;
 float phase=sideLight.x, rake=sideLight.y;
 float hair=fleck(floor(vec2(a*6128.,v*517.)));
 float wet=pow(.5+.5*sin(a*17.+phase+1.6*sin(7.*a+rake)),3.);
 float echo=pow(.5+.5*sin(a*34.+rake+sin(a*8.)*2.),5.);
 float beam=pow(.5+.5*cos(a*9.+rake+.148*z),4.);
 float lit=.19+.74*wet+.26*echo+.48*beam;
 float v0=v+.0037*sin(26.*a+rake)*sin(21.*v)+.0017*sin(72.*a+phase)*sin(36.*v);
 float track=log(1.+14.*v0)*8.;
 float line=abs(fract(track+.5)-.5);
 float pixelWidth=fwidth(track);
 float engrave=(1.-smoothstep(.007,.067+min(.33,pixelWidth),line))*(1.-smoothstep(.15,.65,pixelWidth));
 // Integrate the fine lines over the exposure as the nearest faces pass.
 float motion=flight*(1.-smoothstep(1.26,5.3,z));
 engrave=mix(engrave,.074,motion*.77);
 float rim=exp(-v*61.);
 float shore=exp(-v*10.);
 float fine=pow(.5+.5*cos(244.*v+.9*sin(34.*a+phase)),6.);
 float scratches=pow(.5+.5*sin(1107.*a+phase+v*6.),7.);
 float grain=.66+.39*hair+.87*pow(hair,13.);
 float strip=engrave*(.069+.435*echo+.153*beam);
 float wash=(.036+.035*fine+.054*scratches)*shore+.007*wet;
 float shadow=(1.-smoothstep(.49,1.,v));
 float edge=1.-smoothstep(.0,.005+fwidth(v),v);
 float depth=.19+.81*exp(-.011*sq(z-3.8));
 float halo=matter.w*flight*depth;
 float hot=(.34*edge+.26*rim+strip*exp(-v*3.8)+wash)*grain*lit;
 vec3 tint=mix(patina,silver,.18+wet*.34);
 color=vec4(tint*hot*shadow*halo*.86,halo*shadow*.94);
}`
